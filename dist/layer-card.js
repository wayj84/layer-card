const e=globalThis,t=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),s=new WeakMap;let o=class{constructor(e,t,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const i=this.t;if(t&&void 0===e){const t=void 0!==i&&1===i.length;t&&(e=s.get(i)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&s.set(i,e))}return e}toString(){return this.cssText}};const a=(e,...t)=>{const s=1===e.length?e[0]:t.reduce((t,i,s)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[s+1],e[0]);return new o(s,e,i)},n=t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return(e=>new o("string"==typeof e?e:e+"",void 0,i))(t)})(e):e,{is:r,defineProperty:l,getOwnPropertyDescriptor:c,getOwnPropertyNames:d,getOwnPropertySymbols:h,getPrototypeOf:p}=Object,u=globalThis,g=u.trustedTypes,m=g?g.emptyScript:"",f=u.reactiveElementPolyfillSupport,v=(e,t)=>e,b={toAttribute(e,t){switch(t){case Boolean:e=e?m:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},y=(e,t)=>!r(e,t),_={attribute:!0,type:String,converter:b,reflect:!1,useDefault:!1,hasChanged:y};Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=_){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(e,i,t);void 0!==s&&l(this.prototype,e,s)}}static getPropertyDescriptor(e,t,i){const{get:s,set:o}=c(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:s,set(t){const a=s?.call(this);o?.call(this,t),this.requestUpdate(e,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??_}static _$Ei(){if(this.hasOwnProperty(v("elementProperties")))return;const e=p(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(v("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(v("properties"))){const e=this.properties,t=[...d(e),...h(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(n(e))}else void 0!==e&&t.push(n(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,s)=>{if(t)i.adoptedStyleSheets=s.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const t of s){const s=document.createElement("style"),o=e.litNonce;void 0!==o&&s.setAttribute("nonce",o),s.textContent=t.cssText,i.appendChild(s)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),s=this.constructor._$Eu(e,i);if(void 0!==s&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:b).toAttribute(t,i.type);this._$Em=e,null==o?this.removeAttribute(s):this.setAttribute(s,o),this._$Em=null}}_$AK(e,t){const i=this.constructor,s=i._$Eh.get(e);if(void 0!==s&&this._$Em!==s){const e=i.getPropertyOptions(s),o="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:b;this._$Em=s;const a=o.fromAttribute(t,e.type);this[s]=a??this._$Ej?.get(s)??a,this._$Em=null}}requestUpdate(e,t,i,s=!1,o){if(void 0!==e){const a=this.constructor;if(!1===s&&(o=this[e]),i??=a.getPropertyOptions(e),!((i.hasChanged??y)(o,t)||i.useDefault&&i.reflect&&o===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:s,wrapped:o},a){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==o||void 0!==a)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===s&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,s=this[t];!0!==e||this._$AL.has(t)||void 0===s||this.C(t,void 0,i,s)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[v("elementProperties")]=new Map,x[v("finalized")]=new Map,f?.({ReactiveElement:x}),(u.reactiveElementVersions??=[]).push("2.1.2");const w=globalThis,$=e=>e,k=w.trustedTypes,S=k?k.createPolicy("lit-html",{createHTML:e=>e}):void 0,M="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,C="?"+E,L=`<${C}>`,A=document,T=()=>A.createComment(""),N=e=>null===e||"object"!=typeof e&&"function"!=typeof e,z=Array.isArray,P="[ \t\n\f\r]",O=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,R=/-->/g,j=/>/g,B=RegExp(`>|${P}(?:([^\\s"'>=/]+)(${P}*=${P}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),F=/'/g,D=/"/g,I=/^(?:script|style|textarea|title)$/i,q=e=>(t,...i)=>({_$litType$:e,strings:t,values:i}),W=q(1),H=q(2),U=Symbol.for("lit-noChange"),J=Symbol.for("lit-nothing"),V=new WeakMap,Y=A.createTreeWalker(A,129);function G(e,t){if(!z(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(t):t}const K=(e,t)=>{const i=e.length-1,s=[];let o,a=2===t?"<svg>":3===t?"<math>":"",n=O;for(let t=0;t<i;t++){const i=e[t];let r,l,c=-1,d=0;for(;d<i.length&&(n.lastIndex=d,l=n.exec(i),null!==l);)d=n.lastIndex,n===O?"!--"===l[1]?n=R:void 0!==l[1]?n=j:void 0!==l[2]?(I.test(l[2])&&(o=RegExp("</"+l[2],"g")),n=B):void 0!==l[3]&&(n=B):n===B?">"===l[0]?(n=o??O,c=-1):void 0===l[1]?c=-2:(c=n.lastIndex-l[2].length,r=l[1],n=void 0===l[3]?B:'"'===l[3]?D:F):n===D||n===F?n=B:n===R||n===j?n=O:(n=B,o=void 0);const h=n===B&&e[t+1].startsWith("/>")?" ":"";a+=n===O?i+L:c>=0?(s.push(r),i.slice(0,c)+M+i.slice(c)+E+h):i+E+(-2===c?t:h)}return[G(e,a+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),s]};class X{constructor({strings:e,_$litType$:t},i){let s;this.parts=[];let o=0,a=0;const n=e.length-1,r=this.parts,[l,c]=K(e,t);if(this.el=X.createElement(l,i),Y.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(s=Y.nextNode())&&r.length<n;){if(1===s.nodeType){if(s.hasAttributes())for(const e of s.getAttributeNames())if(e.endsWith(M)){const t=c[a++],i=s.getAttribute(e).split(E),n=/([.?@])?(.*)/.exec(t);r.push({type:1,index:o,name:n[2],strings:i,ctor:"."===n[1]?ie:"?"===n[1]?se:"@"===n[1]?oe:te}),s.removeAttribute(e)}else e.startsWith(E)&&(r.push({type:6,index:o}),s.removeAttribute(e));if(I.test(s.tagName)){const e=s.textContent.split(E),t=e.length-1;if(t>0){s.textContent=k?k.emptyScript:"";for(let i=0;i<t;i++)s.append(e[i],T()),Y.nextNode(),r.push({type:2,index:++o});s.append(e[t],T())}}}else if(8===s.nodeType)if(s.data===C)r.push({type:2,index:o});else{let e=-1;for(;-1!==(e=s.data.indexOf(E,e+1));)r.push({type:7,index:o}),e+=E.length-1}o++}}static createElement(e,t){const i=A.createElement("template");return i.innerHTML=e,i}}function Z(e,t,i=e,s){if(t===U)return t;let o=void 0!==s?i._$Co?.[s]:i._$Cl;const a=N(t)?void 0:t._$litDirective$;return o?.constructor!==a&&(o?._$AO?.(!1),void 0===a?o=void 0:(o=new a(e),o._$AT(e,i,s)),void 0!==s?(i._$Co??=[])[s]=o:i._$Cl=o),void 0!==o&&(t=Z(e,o._$AS(e,t.values),o,s)),t}class Q{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,s=(e?.creationScope??A).importNode(t,!0);Y.currentNode=s;let o=Y.nextNode(),a=0,n=0,r=i[0];for(;void 0!==r;){if(a===r.index){let t;2===r.type?t=new ee(o,o.nextSibling,this,e):1===r.type?t=new r.ctor(o,r.name,r.strings,this,e):6===r.type&&(t=new ae(o,this,e)),this._$AV.push(t),r=i[++n]}a!==r?.index&&(o=Y.nextNode(),a++)}return Y.currentNode=A,s}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class ee{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,s){this.type=2,this._$AH=J,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Z(this,e,t),N(e)?e===J||null==e||""===e?(this._$AH!==J&&this._$AR(),this._$AH=J):e!==this._$AH&&e!==U&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>z(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==J&&N(this._$AH)?this._$AA.nextSibling.data=e:this.T(A.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,s="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=X.createElement(G(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(t);else{const e=new Q(s,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=V.get(e.strings);return void 0===t&&V.set(e.strings,t=new X(e)),t}k(e){z(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,s=0;for(const o of e)s===t.length?t.push(i=new ee(this.O(T()),this.O(T()),this,this.options)):i=t[s],i._$AI(o),s++;s<t.length&&(this._$AR(i&&i._$AB.nextSibling,s),t.length=s)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=$(e).nextSibling;$(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class te{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,s,o){this.type=1,this._$AH=J,this._$AN=void 0,this.element=e,this.name=t,this._$AM=s,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=J}_$AI(e,t=this,i,s){const o=this.strings;let a=!1;if(void 0===o)e=Z(this,e,t,0),a=!N(e)||e!==this._$AH&&e!==U,a&&(this._$AH=e);else{const s=e;let n,r;for(e=o[0],n=0;n<o.length-1;n++)r=Z(this,s[i+n],t,n),r===U&&(r=this._$AH[n]),a||=!N(r)||r!==this._$AH[n],r===J?e=J:e!==J&&(e+=(r??"")+o[n+1]),this._$AH[n]=r}a&&!s&&this.j(e)}j(e){e===J?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class ie extends te{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===J?void 0:e}}class se extends te{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==J)}}class oe extends te{constructor(e,t,i,s,o){super(e,t,i,s,o),this.type=5}_$AI(e,t=this){if((e=Z(this,e,t,0)??J)===U)return;const i=this._$AH,s=e===J&&i!==J||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,o=e!==J&&(i===J||s);s&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class ae{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){Z(this,e)}}const ne=w.litHtmlPolyfillSupport;ne?.(X,ee),(w.litHtmlVersions??=[]).push("3.3.3");const re=(e,t,i)=>{const s=i?.renderBefore??t;let o=s._$litPart$;if(void 0===o){const e=i?.renderBefore??null;s._$litPart$=o=new ee(t.insertBefore(T(),e),e,void 0,i??{})}return o._$AI(e),o},le=globalThis;let ce=class extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=re(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return U}};ce._$litElement$=!0,ce.finalized=!0,le.litElementHydrateSupport?.({LitElement:ce});const de=le.litElementPolyfillSupport;let he;de?.({LitElement:ce}),(le.litElementVersions??=[]).push("4.2.2");const pe=new Map;function ue(e){if(!e)return null;const t=e.trim().toLowerCase();if(pe.has(t))return pe.get(t);let i=null;const s=/^#([0-9a-f]{3,8})$/.exec(t);if(s){let e=s[1];e.length<=4&&(e=[...e].map(e=>e+e).join(""));const t=t=>parseInt(e.slice(t,t+2),16);i=[t(0),t(2),t(4),e.length>=8?t(6)/255:1]}else if(!t.includes("var(")){const e=/^rgba?\(([^)]+)\)$/.exec(t);if(e){const t=e[1].split(/[\s,/]+/).filter(Boolean).map(e=>e.endsWith("%")?parseFloat(e)/100*255:parseFloat(e)),s=e[1].split(/[\s,/]+/).filter(Boolean)[3];i=[t[0],t[1],t[2],void 0===s?1:s.endsWith("%")?parseFloat(s)/100:parseFloat(s)]}else if("undefined"!=typeof document&&(void 0===he&&(he=document.createElement("canvas").getContext("2d")),he)){he.fillStyle="#010203",he.fillStyle=t;const e=String(he.fillStyle);"#010203"===e&&"#010203"!==t||(i=e.startsWith("#")?ue(e):ue(e.replace(/\s+/g,"")))}}return pe.set(t,i),i}function ge(e){const t=e=>{const t=e/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4};return.2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}const me=new Map,fe=new Map;const ve=new Map,be=new Map;function ye(e,t){const i=ve.get(e);if("loading"===i)return void be.get(e)?.add(t);if(void 0!==i)return i;if("undefined"==typeof Image)return null;ve.set(e,"loading"),be.set(e,new Set([t]));const s=t=>{ve.set(e,t);const i=be.get(e);be.delete(e),i?.forEach(e=>e())},o=new Image;o.crossOrigin="anonymous",o.onload=()=>{try{const e=48,t=document.createElement("canvas");t.width=e,t.height=e;const i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(o,0,0,e,e),s(function(e){const t=new Map;for(let i=0;i<e.length;i+=4){if(e[i+3]<128)continue;const s=e[i],o=e[i+1],a=e[i+2],n=Math.max(s,o,a),r=Math.min(s,o,a),l=(n+r)/510,c=(.15+(n===r?0:(n-r)/(255-Math.abs(n+r-255))))*(l<.08||l>.94?.2:1),d=s>>5<<6|o>>5<<3|a>>5,h=t.get(d)??{n:0,r:0,g:0,b:0,w:0};h.n++,h.r+=s,h.g+=o,h.b+=a,h.w+=c,t.set(d,h)}let i;for(const e of t.values())(!i||e.w>i.w)&&(i=e);if(!i)return null;const s=e=>Math.round(e/i.n).toString(16).padStart(2,"0");return`#${s(i.r)}${s(i.g)}${s(i.b)}`}(i.getImageData(0,0,e,e).data))}catch{s(null)}},o.onerror=()=>s(null),o.src=e}const _e=(e,t,i)=>({key:e,label:t,kind:"color",default:i}),xe=(e,t,i,s,o)=>({key:e,label:t,kind:"px",default:i,min:s,max:o,step:1}),we=(e=1)=>({key:"opacity",label:"Opacity",kind:"opacity",default:e,min:0,max:1,step:.01}),$e=(e,t,i,s=200)=>({key:e,label:t,kind:"percent",default:i,min:0,max:s,step:1}),ke={drop_shadow:{label:"Drop shadow",params:[_e("color","Colour","rgba(0,0,0,0.5)"),xe("x","X",0,-50,50),xe("y","Y",4,-50,50),xe("blur","Blur",10,0,60),we(1)]},inner_shadow:{label:"Inner shadow",params:[_e("color","Colour","rgba(0,0,0,0.6)"),xe("x","X",2,-30,30),xe("y","Y",2,-30,30),xe("blur","Blur",4,0,30),we(1)]},outer_glow:{label:"Outer glow",params:[_e("color","Colour","rgba(255,255,200,0.9)"),xe("size","Size",10,0,60),we(1)]},inner_glow:{label:"Inner glow",params:[_e("color","Colour","rgba(255,255,255,0.8)"),xe("size","Size",6,0,30),we(1)]},stroke:{label:"Stroke",params:[_e("color","Colour","#ffffff"),xe("size","Size",2,1,20),we(1)]},color_overlay:{label:"Colour overlay",params:[_e("color","Colour","#ffd600"),we(1)]},dominant_color:{label:"Dominant colour fill",params:[_e("fallback","Colour until it's known","#444444"),we(1)]},gradient_overlay:{label:"Gradient overlay",params:[we(1)]},bevel_emboss:{label:"Bevel and emboss",params:[xe("size","Size",3,1,20),{key:"depth",label:"Depth",kind:"number",default:3,min:1,max:20,step:.5},{key:"angle",label:"Light angle",kind:"angle",default:225,min:0,max:360,step:1},{key:"altitude",label:"Altitude",kind:"angle",default:40,min:5,max:90,step:1},_e("highlight","Highlight","#ffffff"),we(.8)]},blur:{label:"Blur",params:[xe("amount","Amount",3,0,40)]},backdrop_blur:{label:"Backdrop blur",params:[xe("amount","Amount",8,0,40)]},brightness:{label:"Brightness",params:[$e("amount","Amount",120,300)]},contrast:{label:"Contrast",params:[$e("amount","Amount",130,300)]},saturation:{label:"Saturation",params:[$e("amount","Amount",150,300)]},hue_rotate:{label:"Hue rotate",params:[{key:"amount",label:"Degrees",kind:"angle",default:90,min:0,max:360,step:1}]},grayscale:{label:"Greyscale",params:[$e("amount","Amount",100,100)]},invert:{label:"Invert",params:[$e("amount","Amount",100,100)]},sepia:{label:"Sepia",params:[$e("amount","Amount",100,100)]}};function Se(e){const t={type:e};for(const i of ke[e].params)t[i.key]=i.default;return"gradient_overlay"===e&&(t.gradient={type:"linear",angle:90,colors:["#ff6a00","#ee0979"]}),t}function Me(e){const t=e.gradient;return t&&Array.isArray(t.colors)?t:{type:"linear",angle:Number(e.angle??90),colors:[String(e.from??"#ff6a00"),String(e.to??"#ee0979")]}}function Ee(e,t){const i=ke[e.type]?.params.find(e=>e.key===t),s=e[t];return null==s||""===s?i?.default??0:s}const Ce=new Set(["inner_shadow","inner_glow","color_overlay","dominant_color","gradient_overlay","bevel_emboss"]),Le=new Set(["drop_shadow","outer_glow","stroke"]);function Ae(e,t){return t&&!1!==e.enabled&&Le.has(e.type)&&!!e.blend&&"normal"!==e.blend}function Te(e,t){return t>=1?e:`color-mix(in srgb, ${e} ${Math.round(1e3*Math.max(0,t))/10}%, transparent)`}function Ne(e,t){const i=t=>Oe(Ee(e,t)),s=t=>String(Ee(e,t)),o=e=>H`<filter id=${t} x="-50%" y="-50%" width="200%" height="200%" color-interpolation-filters="sRGB">${e}</filter>`;switch(e.type){case"drop_shadow":return o(H`<feGaussianBlur in="SourceAlpha" stdDeviation=${i("blur")/2} result="b" />
        <feOffset in="b" dx=${i("x")} dy=${i("y")} result="o" />
        <feFlood flood-color=${s("color")} flood-opacity=${i("opacity")} result="c" />
        <feComposite in="c" in2="o" operator="in" />`);case"outer_glow":return o(H`<feGaussianBlur in="SourceAlpha" stdDeviation=${i("size")/2} result="b" />
        <feFlood flood-color=${s("color")} flood-opacity=${i("opacity")} result="c" />
        <feComposite in="c" in2="b" operator="in" />`);case"stroke":return o(H`<feMorphology in="SourceAlpha" operator="dilate" radius=${i("size")} result="d" />
        <feFlood flood-color=${s("color")} flood-opacity=${i("opacity")} result="c" />
        <feComposite in="c" in2="d" operator="in" result="s" />
        <feComposite in="s" in2="SourceAlpha" operator="out" />`);default:return}}const ze=["normal","multiply","screen","overlay","darken","lighten","color-dodge","color-burn","hard-light","soft-light","difference","exclusion","hue","saturation","color","luminosity"];function Pe(e,t){return t&&"normal"!==t?H`<feBlend in=${e} in2="SourceGraphic" mode=${String(t)} result="bl" /><feComposite in="bl" in2="SourceAlpha" operator="in" />`:H`<feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in=${e} /></feMerge>`}const Oe=e=>"number"==typeof e?e:parseFloat(String(e))||0,Re=new Set(["inner_shadow","inner_glow","stroke","color_overlay","dominant_color","gradient_overlay","bevel_emboss"]),je=e=>Re.has(e.type);const Be=e=>e.replace(/'/g,"").replace(/[<>&]/g,"");function Fe(e,t,i){let s=0;for(;s<t.length-1&&t[s+1]<i;)s++;if(i<=t[0])return e[0];if(i>=t[t.length-1])return e[e.length-1];const o=ue(e[s]),a=ue(e[s+1]);if(!o||!a)return e[s];const n=(i-t[s])/(t[s+1]-t[s]||1),r=o.map((e,t)=>e+(a[t]-e)*n);return`rgba(${Math.round(r[0])},${Math.round(r[1])},${Math.round(r[2])},${r[3].toFixed(3)})`}function De(e,t,i){const s=t=>Oe(Ee(e,t)),o=t=>String(Ee(e,t));switch(e.type){case"inner_shadow":case"inner_glow":{const i="inner_glow"===e.type,a=i?0:s("x"),n=i?0:s("y"),r=s(i?"size":"blur");return H`<filter id=${t} x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">
        <feComponentTransfer in="SourceAlpha" result="inv"><feFuncA type="table" tableValues="1 0" /></feComponentTransfer>
        <feOffset in="inv" dx=${a} dy=${n} result="off" />
        <feGaussianBlur in="off" stdDeviation=${r/2} result="b" />
        <feFlood flood-color=${o("color")} flood-opacity=${s("opacity")} result="c" />
        <feComposite in="c" in2="b" operator="in" result="sh" />
        <feComposite in="sh" in2="SourceAlpha" operator="in" result="inner" />
        ${Pe("inner",e.blend)}
      </filter>`}case"stroke":return H`<filter id=${t} x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">
        <feMorphology in="SourceAlpha" operator="dilate" radius=${s("size")} result="d" />
        <feFlood flood-color=${o("color")} flood-opacity=${s("opacity")} result="c" />
        <feComposite in="c" in2="d" operator="in" result="s" />
        <feMerge><feMergeNode in="s" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>`;case"dominant_color":case"color_overlay":return H`<filter id=${t} color-interpolation-filters="sRGB">
        <feFlood flood-color=${o("dominant_color"===e.type?"fallback":"color")} flood-opacity=${s("opacity")} result="c" />
        <feComposite in="c" in2="SourceAlpha" operator="in" result="o" />
        ${Pe("o",e.blend)}
      </filter>`;case"gradient_overlay":return H`<filter id=${t} x="0" y="0" width="1" height="1" primitiveUnits="objectBoundingBox" color-interpolation-filters="sRGB">
        <feImage href=${function(e,t,i){t=Math.max(1,t),i=Math.max(1,i);const s=e.colors.length?e.colors:["#000","#fff"],o=s.length,a=s.map((t,i)=>"number"==typeof e.stops?.[i]?e.stops[i]:o>1?i/(o-1)*100:0),n=s.map((e,t)=>`<stop offset='${a[t]/100}' stop-color='${Be(e)}'/>`).join("");let r;if("radial"===e.type)r=`<defs><radialGradient id='g' gradientUnits='userSpaceOnUse' cx='${t/2}' cy='${i/2}' r='${Math.hypot(t,i)/2}'>${n}</radialGradient></defs><rect width='${t}' height='${i}' fill='url(#g)'/>`;else if("conic"===e.type){const o=Math.hypot(t,i),n=t/2,l=i/2,c=Number(e.angle??0),d=[];for(let e=0;e<360;e++){const t=e=>{const t=(c+e-90)*Math.PI/180;return`${(n+o*Math.cos(t)).toFixed(2)},${(l+o*Math.sin(t)).toFixed(2)}`};d.push(`<path d='M${n},${l}L${t(e)}L${t(e+1.5)}Z' fill='${Be(Fe(s,a,e/360*100+100/720))}'/>`)}r=d.join("")}else{const s=Number(e.angle??180)*Math.PI/180,o=Math.abs(t*Math.sin(s))+Math.abs(i*Math.cos(s)),a=Math.sin(s)*o/2,l=-Math.cos(s)*o/2;r=`<defs><linearGradient id='g' gradientUnits='userSpaceOnUse' x1='${t/2-a}' y1='${i/2-l}' x2='${t/2+a}' y2='${i/2+l}'>${n}</linearGradient></defs><rect width='${t}' height='${i}' fill='url(#g)'/>`}return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${t}' height='${i}' viewBox='0 0 ${t} ${i}' preserveAspectRatio='none'>${r}</svg>`)}`}(Me(e),i?.width||100,i?.height||100)} x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="g" />
        <feComponentTransfer in="g" result="ga"><feFuncA type="linear" slope=${s("opacity")} /></feComponentTransfer>
        <feComposite in="ga" in2="SourceAlpha" operator="in" result="o" />
        ${Pe("o",e.blend)}
      </filter>`;case"bevel_emboss":return H`<filter id=${t} color-interpolation-filters="sRGB">
        <feGaussianBlur in="SourceAlpha" stdDeviation=${s("size")} result="b" />
        <feSpecularLighting in="b" surfaceScale=${s("depth")} specularConstant="1" specularExponent="18" lighting-color=${o("highlight")} result="spec">
          <feDistantLight azimuth=${s("angle")} elevation=${s("altitude")} />
        </feSpecularLighting>
        <feComposite in="spec" in2="SourceAlpha" operator="in" result="si" />
        <feComponentTransfer in="si" result="sio"><feFuncA type="linear" slope=${s("opacity")} /></feComponentTransfer>
        ${e.blend&&"normal"!==e.blend?Pe("sio",e.blend):H`<feComposite in="SourceGraphic" in2="sio" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" />`}
      </filter>`;default:return}}function Ie(e){if(Array.isArray(e.effects))return e.effects;const t=[];e.tint&&t.push({type:"color_overlay",color:e.tint,opacity:1}),void 0!==e.blur&&0!==Oe(e.blur)&&t.push({type:"blur",amount:Oe(e.blur)});const i=e.shadow;return i&&"none"!==i&&("string"==typeof i?t.push({type:"drop_shadow",css:i}):t.push({type:"drop_shadow",x:Oe(i.x??0),y:Oe(i.y??4),blur:Oe(i.blur??8),color:i.color??"rgba(0,0,0,0.4)"})),void 0!==e.backdrop_blur&&0!==Oe(e.backdrop_blur)&&t.push({type:"backdrop_blur",amount:Oe(e.backdrop_blur)}),t}const qe=["sun","mon","tue","wed","thu","fri","sat"];function We(e){const t=/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(e.trim());if(t)return 60*Number(t[1])+Number(t[2])+(t[3]?Number(t[3])/60:0)}const He=e=>"undefined"!=typeof window&&"function"==typeof window.matchMedia&&window.matchMedia(e).matches;function Ue(e){return null==e?[]:(Array.isArray(e)?e:[e]).map(e=>String(e))}function Je(e,t){if(null==t||""===t)return;if("number"==typeof t)return t;const i=Number(t);if(!Number.isNaN(i))return i;const s=e.states[t]?.state,o=Number(s);return void 0===s||Number.isNaN(o)?void 0:o}function Ve(e){return Ue(e).flatMap(e=>e.split(",")).map(e=>e.trim()).filter(Boolean)}function Ye(e,t,i){const s=e.states[t],o=e.states[i];if(!s)return!1;if("zone.home"===i&&"home"===s.state)return!0;if(o&&s.state===o.attributes?.friendly_name)return!0;if(s.state===i.replace(/^zone\./,""))return!0;const a=Number(s.attributes?.latitude),n=Number(s.attributes?.longitude),r=Number(o?.attributes?.latitude),l=Number(o?.attributes?.longitude),c=Number(o?.attributes?.radius??100);if(![a,n,r,l].every(Number.isFinite))return!1;const d=Math.PI/180,h=Math.sin((r-a)*d/2)**2+Math.cos(a*d)*Math.cos(r*d)*Math.sin((l-n)*d/2)**2;return 12742e3*Math.asin(Math.sqrt(h))<=c+Number(s.attributes?.gps_accuracy??0)}function Ge(e){if(null==e||""===e)return 0;if("number"==typeof e)return 1e3*e;if("object"==typeof e){const t=e;return 1e3*(60*(60*(t.hours??0)+(t.minutes??0))+(t.seconds??0))}const t=/^(-)?(\d+):(\d{2})(?::(\d{2}))?$/.exec(String(e).trim());return t?(t[1]?-1:1)*(60*(60*Number(t[2])+Number(t[3]))+Number(t[4]??0))*1e3:1e3*Number(e)||0}function Ke(e,t,i){const s=e.states["sun.sun"],o=Date.parse(String(s?.attributes?.["sunrise"===t?"next_rising":"next_setting"]??""));if(Number.isNaN(o))return;return new Date(o).toDateString()===i.toDateString()?o:o-864e5}const Xe=new Map,Ze="layer-card-template";function Qe(e,t){const i=String(e.value_template??"");if(!i)return!1;if(!Xe.has(i)){Xe.set(i,void 0);const e=t.connection;e?.subscribeMessage?.(e=>{if(!e||!("result"in e))return;const t=function(e){if("boolean"==typeof e)return e;if("number"==typeof e)return 0!==e;const t=String(e??"").trim().toLowerCase();if(["true","yes","on","enable"].includes(t))return!0;const i=Number(t);return""!==t&&!Number.isNaN(i)&&0!==i}(e.result);Xe.get(i)!==t&&(Xe.set(i,t),"undefined"!=typeof window&&window.dispatchEvent(new Event(Ze)))},{type:"render_template",template:i})?.catch(()=>{})}return!0===Xe.get(i)}function et(e,t){const i=function(e,t){const i="string"==typeof e.entity_id?e.entity_id:void 0;if(i&&t.states[i])return i;const s=t.entities??{},o=Object.values(s),a=i?o.find(e=>e.id===i):void 0;if(a)return a.entity_id;const n=e.domain?`${e.domain}.`:"",r=o.filter(t=>t.device_id&&t.device_id===e.device_id&&t.entity_id.startsWith(n));return r.find(e=>t.states[e.entity_id])?.entity_id??r[0]?.entity_id}(e,t),s=i?t.states[i]:void 0;if(!s)return!1;const o=String(e.type??""),a=i=>{const s=Number(i);return null!=i&&""!==i&&!Number.isNaN(s)&&((void 0===e.above||s>Number(Je(t,e.above)))&&(void 0===e.below||s<Number(Je(t,e.below))))},n=i.split(".")[0];if("is_position"===o)return a(s.attributes?.current_position);if("is_tilt_position"===o)return a(s.attributes?.current_tilt_position);if("is_hvac_mode"===o)return s.state===e.hvac_mode;if("is_preset_mode"===o)return s.attributes?.preset_mode===e.preset_mode;if("is_mode"===o)return s.attributes?.mode===e.mode;if("selected_option"===o)return s.state===e.option;if("is_value"===o||"sensor"===n||"number"===n||"input_number"===n)return a(s.state);if("binary_sensor"===n)return/^is_(no|not)_|^is_off$/.test(o)?"off"===s.state:"on"===s.state;if("is_not_home"===o)return"not_home"===s.state;const r=/^is_(not_)?(.+)$/.exec(o);if(!r)return!1;const l=r[2];return r[1]?s.state!==l:s.state===l}function tt(e,t,i=He,s=()=>new Date){const o=e.entity_id||e.entity;switch(e.condition){case"numeric_state":{const i=function(e,t,i){if(!t)return;const s=e.states[t];if(s){if(i){const e=s.attributes?.[i];return null==e?void 0:String(e)}return s.state}}(t,o,e.attribute),s=Number(i);if(void 0===i||""===i||Number.isNaN(s))return!1;const a=Je(t,e.above),n=Je(t,e.below);return(void 0===e.above||void 0!==a&&s>a)&&(void 0===e.below||void 0!==n&&s<n)}case"screen":return!!e.media_query&&i(e.media_query);case"user":return!!t.user&&Ue(e.users).includes(t.user.id);case"time":return function(e,t){if(e.weekdays?.length&&!e.weekdays.includes(qe[t.getDay()]))return!1;const i=60*t.getHours()+t.getMinutes()+t.getSeconds()/60,s=e.after?We(e.after):void 0,o=e.before?We(e.before):void 0;return void 0!==s&&void 0!==o&&s>o?i>=s||i<o:!(void 0!==s&&i<s||void 0!==o&&i>=o)}(e,s());case"location":{const i=t.user?.id,s=i?Object.values(t.states).find(e=>e.entity_id.startsWith("person.")&&e.attributes?.user_id===i):void 0;if(!s)return!1;if(e.target&&"object"==typeof e.target){const i=function(e,t){const i=new Set(Ve(t.entity_id).filter(e=>e.startsWith("zone."))),s=Object.values(e.entities??{}).filter(e=>e.entity_id.startsWith("zone.")),o=e.areas??{},a=new Set(Ve(t.area_id));for(const e of Ve(t.floor_id))for(const[t,i]of Object.entries(o))i.floor_id===e&&a.add(t);const n=new Set(Ve(t.label_id));for(const e of s)(e.area_id&&a.has(e.area_id)||e.labels?.some(e=>n.has(e)))&&i.add(e.entity_id);return[...i]}(t,e.target),o="active_zone"===e.match_mode?i.some(e=>s.state===t.states[e]?.attributes?.friendly_name||"zone.home"===e&&"home"===s.state):i.some(e=>Ye(t,s.entity_id,e));return!!o||!0===e.away&&"not_home"===s.state}return!!Ue(e.locations).includes(s.state)||!0===e.away&&"not_home"===s.state}case"device":return et(e,t);case"sun":return function(e,t,i){const s=i.getTime();if(e.after){const o=Ke(t,String(e.after),i);if(void 0===o||s<o+Ge(e.after_offset))return!1}if(e.before){const o=Ke(t,String(e.before),i);if(void 0===o||s>=o+Ge(e.before_offset))return!1}return!0}(e,t,s());case"zone":{const i=Ve(e.entity_id??e.entity),s=Ve(e.zone);return i.length>0&&s.length>0&&i.every(e=>s.some(i=>Ye(t,e,i)))}case"template":return Qe(e,t);case"and":return!e.conditions||it(e.conditions,t,i,s);case"or":return!e.conditions||e.conditions.some(e=>tt(e,t,i,s));case"not":return!e.conditions||!it(e.conditions,t,i,s);default:{const i=o?t.states[o]:void 0;let s="unknown";if(i)if(e.attribute){const t=i.attributes?.[e.attribute];s=null==t?"unknown":String(t)}else s=i.state;const a=e.state??e.state_not;if(void 0===a)return!1;const n=Ue(a);for(const e of[...n])t.states[e]&&n.push(t.states[e].state);return void 0!==e.state&&null!==e.state?n.includes(s):!n.includes(s)}}}function it(e,t,i=He,s=()=>new Date){return(e??[]).every(e=>tt(e,t,i,s))}function st(e,t=new Set){for(const i of e??[])"screen"===i.condition&&i.media_query&&t.add(i.media_query),i.conditions&&st(i.conditions,t);return t}function ot(e){return(e??[]).some(e=>"time"===e.condition||"sun"===e.condition||ot(e.conditions))}function at(e,t){for(const i of e??[])if(i){if("location"===i.condition)return!1;if("device"===i.condition||"template"===i.condition)return!1;if("sun"===i.condition&&t.add("sun.sun"),"zone"===i.condition)for(const e of[...Ve(i.zone),...Ve(i.entity_id)])t.add(e);for(const e of[i.entity,i.entity_id])"string"==typeof e&&e&&t.add(e);for(const e of[...Ue(i.state),...Ue(i.state_not),i.above,i.below])"string"==typeof e&&e.includes(".")&&t.add(e);if(i.conditions&&!at(i.conditions,t))return!1}return!0}function nt(){const e=window;if(!e.__layerCardBus){const t=new EventTarget;t.active=0,t.selected=-1,t.multi=[],t.cards=new Set;let i={};try{i=JSON.parse(localStorage.getItem("layer-card-view")??"{}")}catch{}t.grid=Number(i.grid)||0,t.rulers=!!i.rulers,t.dashWidth=0,t.widthMode="auto",t.customWidth=1200,t.rects=[],t.canvas={width:0,height:0},t.mode="move",t.showAll=!!i.showAll,t.layout="",t.scene="",e.__layerCardBus=t}return e.__layerCardBus}function rt(e,t){nt().dispatchEvent(new CustomEvent(e,{detail:t}))}function lt(e,t="%"){if(null==e||""===e)return t;if("number"==typeof e)return"%";const i=e.trim();return"auto"===i?"auto":i.endsWith("px")?"px":"%"}const ct=(e,t)=>Math.round(e/t)*t;function dt(e,t,i,s){if("px"===(s??lt(i))||t<=0)return`${Math.round(e)}px`;const o=Number(ct(e/t*100,.1).toFixed(1));return"string"==typeof i&&i.trim().endsWith("%")?`${o}%`:o}function ht(e,t,i,s){if("auto"===t)return"auto";const o="auto"===lt(e)||void 0===e?s:function(e,t,i=0){if(null==e||""===e)return i;if("number"==typeof e)return e/100*t;const s=e.trim();return"auto"===s?i:s.endsWith("px")?parseFloat(s):parseFloat(s)/100*t}(e,i,s);return"px"===t?`${Math.round(o)}px`:Number(ct(o/i*100,.1).toFixed(1))}function pt(e,t,i){const s=[...e],[o]=s.splice(t,1);return s.splice(Math.max(0,Math.min(s.length,i)),0,o),s}function ut(e,t){if(e.length<3)return e;const i="x"===t?"left":"top",s="x"===t?"width":"height",o=e.map((e,t)=>({r:e,i:t})).sort((e,t)=>e.r[i]-t.r[i]),a=o[0].r,n=o[o.length-1].r,r=o.reduce((e,t)=>e+t.r[s],0),l=(n[i]+n[s]-a[i]-r)/(o.length-1),c=[...e];let d=a[i];for(const e of o)c[e.i]={...e.r,[i]:d},d+=e.r[s]+l;return c}const gt=[{id:"iphone",label:"iPhone",width:393,height:852,orientation:"portrait"},{id:"iphone_max",label:"iPhone Pro Max / Plus",width:430,height:932,orientation:"portrait"},{id:"ipad_97",label:'iPad, older 9.7"',width:768,height:1024,orientation:"landscape"},{id:"ipad_102",label:'iPad, 10.2"',width:810,height:1080,orientation:"landscape"},{id:"ipad_11",label:'iPad, newer 11" / Air',width:820,height:1180,orientation:"landscape"},{id:"ipad_pro_13",label:'iPad Pro 12.9" / 13"',width:1024,height:1366,orientation:"landscape"},{id:"hd_16_9",label:"16:9 (1920 × 1080)",width:1080,height:1920,orientation:"landscape"},{id:"4_3",label:"4:3 (1024 × 768)",width:768,height:1024,orientation:"landscape"}];function mt(e,t){const i=Math.min(e.width,e.height),s=Math.max(e.width,e.height);return"portrait"===t?{width:i,height:s}:{width:s,height:i}}function ft(e,t,i,s="width"){if(e.width<=0||e.height<=0||t<=0)return 1;const o=t/e.width;return"screen"===s&&i>0?Math.min(o,i/e.height):o}const vt=["x","y","width","height","rotation","hidden"];function bt(e,t,i){if(!i||!e)return t;const s={},o={};for(const[e,i]of Object.entries(t))(vt.includes(e)?s:o)[e]=i;if(!Object.keys(s).length)return t;const a={...e.layouts?.[i]??{},...s};for(const e of Object.keys(a))void 0===a[e]&&delete a[e];return{...o,layouts:{...e.layouts??{},[i]:a}}}function yt(e,t){const i=t?e.layouts?.[t]:void 0;return i?{...e,...i}:e}const _t=["x","y","width","height","rotation","opacity","hidden","background","color","radius","blur"];function xt(e,t,i){if(!i||!e)return t;const s={},o={};for(const[e,i]of Object.entries(t))(_t.includes(e)?s:o)[e]=i;if(!Object.keys(s).length)return t;const a={...e.scenes?.[i]??{},...s};for(const e of Object.keys(a))void 0===a[e]&&delete a[e];const n={...e.scenes??{},[i]:a};return Object.keys(a).length||delete n[i],{...o,scenes:Object.keys(n).length?n:void 0}}function wt(e,t){const i=t?e.scenes?.[t]:void 0;return i?{...e,...i}:e}function $t(e,t){const i=t?e.layouts?.find(e=>e.id===t)?.design:void 0,s=i&&i.width>0&&i.height>0?i:e.design,o=Math.max(1,Math.round(Number(s?.pages)||1)),a=Math.max(1,Math.round(Number(s?.pages_across)||1));return s&&(o>1||a>1)?{...s,height:s.height*o,width:s.width*a,pages:o,pages_across:a}:s}function kt(e){return e?e.width/Math.max(1,Math.round(Number(e.pages_across)||1)):0}function St(e){if(!e)return 0;const t=Math.max(1,Math.round(Number(e.pages)||1));return e.height/t}function Mt(e,t,i){return"number"==typeof e?Math.round(e*t/i*100)/100:"string"==typeof e&&/^-?[\d.]+%$/.test(e.trim())?Math.round(parseFloat(e)*t/i*100)/100+"%":e}function Et(e){const t=new Map;return e.forEach((e,i)=>{e.id&&(e.folder||e.share)&&t.set(e.id,i)}),t}function Ct(e){const t=Et(e),i=[],s=new Map;e.forEach((o,a)=>{const n=void 0!==o.parent?t.get(o.parent):void 0;if(void 0===n||n===a||o.share&&e[n].share)i.push(a);else{const e=s.get(n)??[];e.push(a),s.set(n,e)}});const o=new Set,a=e=>{if(!o.has(e)){o.add(e);for(const t of s.get(e)??[])a(t)}};return i.forEach(a),e.forEach((e,t)=>{if(!o.has(t)){for(const[e,i]of s)i.includes(t)&&s.set(e,i.filter(e=>e!==t));i.push(t),a(t)}}),i.sort((e,t)=>e-t),{top:i,kids:s}}function Lt(e,t){const{kids:i}=Ct(e),s=[],o=e=>{for(const a of i.get(e)??[])s.includes(a)||a===t||(s.push(a),o(a))};return o(t),s}let At=0;function Tt(e){return`${e}_${Date.now().toString(36)}${(++At).toString(36)}`}function Nt(e,t,i){if(!e||!t||!i||i.length<8||!i.some(e=>Number(e)))return;const s=i.map(e=>Number(e)||0),o=s[0]/100*e,a=s[1]/100*t,n=e+s[2]/100*e,r=s[3]/100*t,l=e+s[4]/100*e,c=t+s[5]/100*t,d=s[6]/100*e,h=t+s[7]/100*t,p=o-n+l-d,u=a-r+c-h,g=n-l,m=d-l,f=r-c,v=h-c,b=g*v-m*f;if(!b)return;const y=(p*v-m*u)/b,_=(g*u-p*f)/b,x=d-o+_*d,w=r-a+y*r,$=h-a+_*h,k=e=>Number(e.toFixed(8));return`matrix3d(${k((n-o+y*n)/e)}, ${k(w/e)}, 0, ${k(y/e)}, ${k(x/t)}, ${k($/t)}, 0, ${k(_/t)}, 0, 0, 1, 0, ${k(o)}, ${k(a)}, 0, 1)`}function zt(e){if(!e||"undefined"==typeof performance||!performance.getEntriesByName)return 0;try{const t=new URL(e,location.href).href,i=performance.getEntriesByName(t)[0];return i&&(i.decodedBodySize||i.encodedBodySize||i.transferSize)||0}catch{return 0}}const Pt=e=>`${(e/1048576).toFixed(1)} MB`;function Ot(e){const t=(e.layers??[]).map((e,t)=>{const i=function(e){let t=1;const i=[];let s;const o=Array.isArray(e.effects)?e.effects:[],a=o.filter(e=>e&&"backdrop_blur"===e.type).length+(/backdrop-filter/.test(String(e.css??""))?1:0);a&&(t+=6*a,i.push(a>1?`${a} background blurs`:"background blur"),s="Background blur redraws whatever is behind on every change. A see-through colour looks close and costs little.");const n=o.filter(e=>e&&/blur|shadow|glow|stroke/.test(String(e.type))&&"backdrop_blur"!==e.type).length;if(n&&(t+=1.5*n,i.push(`${n} effect${n>1?"s":""}`)),e.video){const o=/camera|webrtc|go2rtc|youtube/.test(String(e.video.source??""));t+=o?10:8,i.push(o?"live stream":"video"),s??="Videos and streams keep the tablet busy all the time. Hide them with a condition when nobody's looking."}e.background_video&&(t+=8,i.push("video background"));const r=e.picture?.url??e.background_image?.url;if(r){const e=zt(r);t+=1+Math.min(10,e/524288),e>1572864?(i.push(`picture ${Pt(e)}`),s??=`This picture is ${Pt(e)}. Saving it at the screen's size (about 1.5 MB or less) loads faster and uses less memory.`):i.push("picture")}if(e.animation&&e.animation.type&&"none"!==e.animation.type){const s="infinite"===e.animation.repeat||/pulse|spin|float|glow|breathe|shimmer/.test(String(e.animation.type));t+=s?3:1,i.push(s?"looping animation":"animation")}return e.blend_mode&&"normal"!==e.blend_mode&&(t+=1,i.push(`${e.blend_mode} blend`)),e.card&&(t+=1.5),{cost:t,why:i,tip:s}}(e);return{index:t,name:e.name??`Layer ${t+1}`,...i}});let i=t.reduce((e,t)=>e+t.cost,0);e.background_video&&(i+=8);const s=zt(e.background_image?.url);i+=e.background_image?1+Math.min(10,s/524288):0;return{score:i,level:i<45?"light":i<90?"medium":"heavy",items:t.filter(e=>e.why.length).sort((e,t)=>t.cost-e.cost)}}const Rt=["#ffffff","#000000","#03a9f4","#ff9800","#4caf50","#f44336","#9c27b0","#ffeb3b","transparent"];function jt(e){const{dialog:t,view:i}=e,s=nt(),o=window.matchMedia("(max-width: 700px)"),a=window.matchMedia("(pointer: coarse)"),n=t.querySelector(".pmenu"),r=t.querySelector(".pm-back"),l=t.querySelector(".p-strip"),c=t.querySelector(".p-title"),d=t.querySelector(".p-hint"),h=t.querySelector(".p-ht");let p="",u="move",g=!1;const m=()=>t.classList.contains("phone"),f=()=>{const e=(()=>{try{return JSON.parse(s.configJson??"null")??void 0}catch{return}})()?.layers?.[s.selected];return e?wt(yt(e,s.layout||void 0),s.scene||void 0):void 0},v=(e,t=!0)=>s.dispatchEvent(new CustomEvent("set-layer",{detail:{patch:e,commit:t}})),b=e=>s.dispatchEvent(new CustomEvent("menu",{detail:e}));let y=0;const _=(e,t)=>{if(t)try{if(localStorage.getItem(`layer-card-hint-${t}`))return;localStorage.setItem(`layer-card-hint-${t}`,"1")}catch{}d.textContent=e,d.classList.add("on"),clearTimeout(y),y=window.setTimeout(()=>d.classList.remove("on"),3200)},x=i=>{p=i,t.classList.toggle("page-open",!!i&&m());const s=e.editor();s&&(m()?s.setAttribute("sheet",i||"layers"):s.removeAttribute("sheet")),h.textContent="layers"===i?"Layers":"add"===i?"Add":"settings"===i?f()?.name??"Settings":"","add"!==i&&b("close-popups")},w=e=>null==e||""===e?"–":"number"==typeof e?Math.round(10*e)/10+"%":String(e),$=(e,t)=>{if("string"==typeof e&&/px$/.test(e))return`${Math.max(1,Math.round(parseFloat(e)+4*t))}px`;const i="number"==typeof e?e:parseFloat(String(e??0))||0,s=Math.max(.5,Math.round(10*(i+t))/10);return"string"==typeof e?`${s}%`:s},k=e=>e.text?"text":e.shape?"shape":e.control?"control":e.picture?"picture":e.card?"card":"other",S=(e,t)=>{const i=document.createElement("div");i.className="sw";for(const s of Rt){const o=document.createElement("button");o.style.background="transparent"===s?"repeating-conic-gradient(#888 0 25%, #ccc 0 50%) 0 0 / 10px 10px":s,o.title=s,(e??"").toLowerCase()===s&&o.classList.add("on"),o.addEventListener("click",()=>t(s)),i.appendChild(o)}const s=document.createElement("label");s.title="Any colour";const o=document.createElement("input");return o.type="color",o.value=/^#[0-9a-f]{6}$/i.test(e??"")?e:"#03a9f4",o.addEventListener("input",()=>t(o.value)),s.appendChild(o),i.appendChild(s),i},M=(e,t,i,s,o)=>{const a=document.createElement("input");return a.type="range",a.min=String(e),a.max=String(t),a.step=String(i),a.value=String(s),a.addEventListener("input",()=>o(Number(a.value),!1)),a.addEventListener("change",()=>o(Number(a.value),!0)),a},E=e=>{const t=document.createElement("div");return t.innerHTML=e,t.firstElementChild},C=e=>E(`<div class="lbl">${e}</div>`),L=(e,t,i="pb")=>{const s=document.createElement("button");return s.className=i,s.textContent=e,s.addEventListener("click",t),s},A=()=>{const i=f();if(l.textContent="",t.querySelectorAll(".p-chips [data-chip]").forEach(e=>e.classList.toggle("on",e.dataset.chip===u)),i)if("move"===u){const t=E(`<div class="row"><div class="num"><small>X</small><b class="vx">${w(i.x)}</b></div><div class="num"><small>Y</small><b class="vy">${w(i.y)}</b></div></div>`);l.appendChild(t);const s=E('<div class="row"></div>');for(const[t,i]of[["ArrowLeft","◀"],["ArrowUp","▲"],["ArrowDown","▼"],["ArrowRight","▶"]])s.appendChild(L(i,()=>e.card()?.nudge(t,g)));const o=L(g?"10 px":"1 px",()=>{g=!g,o.textContent=g?"10 px":"1 px"});o.classList.add("wide"),s.appendChild(o),l.appendChild(s),l.appendChild(E('<div class="muted">Drag anywhere on the canvas to move it, finer than your finger.</div>'))}else if("size"===u){for(const e of["width","height"]){const t=E('<div class="row"></div>'),s=E(`<div class="num"><small>${"width"===e?"Width":"Height"}</small><b class="v${e[0]}">${w(i[e])}</b></div>`);t.appendChild(L("−",()=>v({[e]:$(f()?.[e],-1)}))),t.appendChild(s),t.appendChild(L("+",()=>v({[e]:$(f()?.[e],1)}))),l.appendChild(t)}l.appendChild(C(`Rotation <span class="vr">${Math.round(Number(i.rotation??0))}°</span>`)),l.appendChild(M(-180,180,1,Number(i.rotation??0),(e,t)=>v({rotation:e||void 0},t)))}else if("style"===u){const e=k(i);if("text"===e){l.appendChild(C("Text colour")),l.appendChild(S(i.text?.color,e=>v({text:{...f().text,color:e}}))),l.appendChild(C("Size")),l.appendChild(M(8,160,1,Number(i.text?.size??24),(e,t)=>v({text:{...f().text,size:e}},t)));const e=E('<div class="row"></div>'),t=Number(i.text?.weight??400)>=600||"bold"===i.text?.weight,s=L("B  Bold",()=>v({text:{...f().text,weight:t?400:700}}));s.classList.add("wide"),t&&s.classList.add("on"),e.appendChild(s);for(const[t,s]of[["left","⟸"],["center","≡"],["right","⟹"]]){const o=L(s,()=>v({text:{...f().text,align:t}}));(i.text?.align??"left")===t&&o.classList.add("on"),e.appendChild(o)}l.appendChild(e)}else"shape"===e?(l.appendChild(C("Fill")),l.appendChild(S(i.shape?.fill,e=>v({shape:{...f().shape,fill:e,gradient:void 0}})))):"control"===e?(l.appendChild(C("Colour")),l.appendChild(S(i.control?.color,e=>v({control:{...f().control,color:e}})))):(l.appendChild(C("Background")),l.appendChild(S("string"==typeof i.background?i.background:void 0,e=>v({background:"transparent"===e?void 0:e}))));if("text"!==e){const t="shape"===e&&"rectangle"===(i.shape?.type??"rectangle"),s=t?Number(i.shape?.radius??0):parseFloat(String(i.radius??0))||0;l.appendChild(C("Corners")),l.appendChild(M(0,80,1,s,(e,i)=>v(t?{shape:{...f().shape,radius:e||void 0}}:{radius:e||void 0},i)))}l.appendChild(C("Opacity")),l.appendChild(M(0,1,.01,Number(i.opacity??1),(e,t)=>v({opacity:e>=1?void 0:e},t)))}else if("entity"===u){const t=k(i),o="control"===t?i.control?.entity:"card"===t?i.card?.entity:i.entity;if("text"===t)l.appendChild(E('<div class="muted">Text shows live values: double-tap the text, then ＋ Value.</div>')),l.appendChild(L("✎ Edit the text",()=>s.dispatchEvent(new CustomEvent("edit-text-request",{detail:{index:s.selected,selectAll:!1}})),"pb wide"));else if("control"===t||"card"===t||i.entity){const i=e=>{const i=f();v("control"===t?{control:{...i.control,entity:e}}:"card"===t?{card:{...i.card,entity:e}}:{entity:e||void 0})},s=e.hass();if(s&&customElements.get("ha-selector")){const e=document.createElement("ha-selector");e.className="ent",e.hass=s,e.selector={entity:{}},e.value=o,e.label="Entity",e.addEventListener("value-changed",e=>{e.stopPropagation(),i(String(e.detail?.value??""))}),l.appendChild(e)}else{const e=document.createElement("select"),t=o?.split(".")[0],a=Object.keys(s?.states??{}).filter(e=>!t||e.startsWith(`${t}.`)).sort();e.innerHTML=a.map(e=>`<option value="${e}" ${e===o?"selected":""}>${String(s?.states[e]?.attributes?.friendly_name??e).replace(/</g,"&lt;")}</option>`).join(""),e.addEventListener("change",()=>i(e.value)),l.appendChild(e)}}else l.appendChild(E('<div class="muted">This layer doesn\'t follow an entity. You can show it only when an entity is on, in All settings › When.</div>')),l.appendChild(L("⋯ All settings",()=>x("settings"),"pb wide"))}else if("tap"===u){const e=i.tap_action?.action??"none",t=i.control?.entity??i.card?.entity??i.entity;l.appendChild(C("When tapped"));const s=E('<div class="row"></div>'),o=[["none","Nothing"],["toggle","Toggle"],["more-info","More info"]];for(const[i,a]of o){const o=L(a,()=>v({tap_action:"none"===i?void 0:{action:i,...t?{entity:t}:{}}}),"pb wide");e===i&&o.classList.add("on"),s.appendChild(o)}l.appendChild(s);const a=!["none","toggle","more-info"].includes(e);l.appendChild(L(a?`${e}… (change in All settings)`:"Other: open a page, a popup, a scene…",()=>x("settings"),"pb wide"))}},T=()=>{const e=s.selected>=0;t.classList.toggle("has-sel",e&&m());const i=f();c.textContent=e?i?.name??"Layer":"Layer Card";const o=t.querySelector('.p-acts [data-p="lock"]');o?.classList.toggle("on",!!i?.locked),o&&(o.lastChild.textContent=i?.locked?"Locked":"Lock")};let N=0;let z=-1;const P=()=>{if(T(),m()){if(s.selected>=0&&s.selected!==z){u="move",A(),"layers"!==p&&"add"!==p||x("");const t=s.selected;window.setTimeout(()=>{0===N&&s.selected===t&&(t=>{const i=e.card(),o=s.rects[t];if(!i||!o?.width||!o.height)return;let a=i.viewInfo;const n=o.width*a.scale,r=o.height*a.scale;if(n<120||r<40){const e=Math.min(4,Math.max(a.scale,Math.min(.55*a.viewW/o.width,.4*a.viewH/o.height)));i.zoomTo(e),a=i.viewInfo}const l=a.offsetX+(o.left+o.width/2)*a.scale,c=a.offsetY+(o.top+o.height/2)*a.scale;(!(l>40&&l<a.viewW-40&&c>40&&c<a.viewH-40)||n<120||r<40)&&i.panBy(a.viewW/2-l,.45*a.viewH-c)})(t)},260),_("Tip: drag anywhere on the canvas to move it","remote-drag")}else s.selected>=0&&A();s.selected<0&&"settings"===p&&x(""),z=s.selected}},O=()=>{T(),m()&&s.selected>=0&&(()=>{const e=f();if(!e)return;const t=(e,t)=>{const i=l.querySelector(e);i&&(i.textContent=t)};t(".vx",w(e.x)),t(".vy",w(e.y)),t(".vw",w(e.width)),t(".vh",w(e.height)),t(".vr",`${Math.round(Number(e.rotation??0))}°`)})()},R=()=>{n.classList.remove("on"),r.classList.remove("on")};n.innerHTML=[...t.querySelectorAll(".menubar > .m")].map(e=>`<h4>${e.querySelector(":scope > button").textContent??""}</h4>${[...e.querySelectorAll(".menu button")].map(e=>e.outerHTML).join("")}`).join(""),r.addEventListener("pointerdown",R),n.querySelectorAll("button[data-a]").forEach(t=>t.addEventListener("click",()=>{R(),e.act(t.dataset.a)}));t.querySelectorAll("[data-p]").forEach(t=>t.addEventListener("click",i=>{i.stopPropagation(),(t=>{if("menu"===t){const t=e.flags();n.querySelectorAll("button.tg").forEach(e=>e.classList.toggle("on",!!t[e.dataset.a])),n.classList.add("on"),r.classList.add("on")}else"back"===t?x(""):"layers"===t?x("layers"):"settings"===t?x("settings"):"add"===t?(x("add"),b("add")):"card"===t?e.act("view-page"):"scenes"===t?e.act("scenes"):"lock"===t?v({locked:!f()?.locked||void 0}):b(t)})(t.dataset.p)})),t.querySelectorAll(".p-chips [data-chip]").forEach(e=>e.addEventListener("click",()=>{u=e.dataset.chip,A()}));const j=new Map;let B,F;const D=()=>{const[e,t]=[...j.values()];return{d:Math.hypot(e.x-t.x,e.y-t.y),x:(e.x+t.x)/2,y:(e.y+t.y)/2}},I=(e,t)=>e.composedPath().some(e=>t.some(t=>e?.classList?.contains?.(t))),q=e=>{const t=e.composedPath().find(e=>e?.classList?.contains?.("box"));return void 0!==t?.dataset?.i?Number(t.dataset.i):-1},W=t=>{if("touch"===t.pointerType&&(N=Math.max(0,N-1)),j.has(t.pointerId))if(j.delete(t.pointerId),B)t.stopPropagation(),j.size<2&&(B=void 0);else if(F&&t.pointerId===F.id){const i=!F.moved&&"pointerup"===t.type,{remote:o,box:a}=F;F=void 0,o||t.stopPropagation(),i&&(o&&e.card()?.cancelDrag(),a>=0?(s.selected=a,s.dispatchEvent(new CustomEvent("select",{detail:a}))):b("deselect"))}},H=e=>e.preventDefault(),U=e=>{e.touches.length>1&&e.preventDefault()};t.addEventListener("gesturestart",H),t.addEventListener("gesturechange",H),t.addEventListener("touchmove",U,{passive:!1}),i.addEventListener("pointerdown",t=>{if("touch"===t.pointerType)if(N++,j.set(t.pointerId,{x:t.clientX,y:t.clientY}),2===j.size)t.stopPropagation(),t.preventDefault(),e.card()?.cancelDrag(),F=void 0,B=D();else if(1===j.size&&m()&&!(e=>I(e,["handle","rotate","mode-bar","pv","gear","lc-text-edit"])||(s.selected>=0?I(e,["selected"]):I(e,["box"])))(t)){t.stopPropagation(),t.preventDefault();const i=s.selected>=0&&!!e.card()?.remoteDrag(t,.5);F={id:t.pointerId,x:t.clientX,y:t.clientY,moved:!1,remote:i,box:q(t)}}},!0),i.addEventListener("pointermove",t=>{if(j.has(t.pointerId))if(j.set(t.pointerId,{x:t.clientX,y:t.clientY}),B&&j.size>=2){t.stopPropagation();const s=D(),o=i.getBoundingClientRect();B.d>0&&s.d>0&&e.card()?.zoomTo(e.card().viewInfo.scale*s.d/B.d,s.x-o.left,s.y-o.top),e.card()?.panBy(s.x-B.x,s.y-B.y),B=s}else if(F&&t.pointerId===F.id){const i=t.clientX-F.x,s=t.clientY-F.y;if(!F.moved&&Math.hypot(i,s)<8)return void(F.remote||t.stopPropagation());if(F.moved=!0,F.remote)return;t.stopPropagation(),e.card()?.panBy(i,s),F.x=t.clientX,F.y=t.clientY}},!0),i.addEventListener("pointerup",W,!0),i.addEventListener("pointercancel",W,!0);const J=()=>{t.classList.toggle("touch",a.matches||o.matches);const i=m();t.classList.toggle("phone",o.matches),i!==o.matches&&(x(""),requestAnimationFrame(()=>{const t=e.card();t?.zoomTo(0);const i=t?.viewInfo;if(t&&i&&o.matches&&i.canvasW){const e=Math.min((i.viewW-16)/i.canvasW,(i.viewH-24)/i.canvasH);e>i.scale&&t.zoomTo(e)}})),T(),m()&&(A(),_("Tap a layer · pinch to zoom · two fingers to pan","phone-intro"))};return s.addEventListener("select",P),s.addEventListener("config-json",O),s.addEventListener("state",O),o.addEventListener("change",J),a.addEventListener("change",J),J(),()=>{o.removeEventListener("change",J),a.removeEventListener("change",J),s.removeEventListener("select",P),s.removeEventListener("config-json",O),s.removeEventListener("state",O),clearTimeout(y),t.removeEventListener("gesturestart",H),t.removeEventListener("gesturechange",H),t.removeEventListener("touchmove",U)}}let Bt,Ft,Dt,It;const qt={rectangle:"Rectangle",ellipse:"Ellipse",line:"Line",triangle:"Triangle",polygon:"Polygon",star:"Star"};function Wt(e,t){return void 0===t||t>=1?e:`color-mix(in srgb, ${e} ${Math.round(1e3*Math.max(0,t))/10}%, transparent)`}function Ht(e,t){const i=(e?.colors??[]).filter(Boolean).map(e=>Wt(e,t));if(!e||0===i.length)return;if(1===i.length)return i[0];const s=e.stops,o=i.map((e,t)=>s&&"number"==typeof s[t]?`${e} ${s[t]}%`:e).join(", ");return"radial"===e.type?`radial-gradient(circle, ${o})`:"conic"===e.type?`conic-gradient(from ${Number(e.angle??0)}deg, ${o})`:`linear-gradient(${Number(e.angle??180)}deg, ${o})`}function Ut(e){if("triangle"===e.type)return"50,0 100,100 0,100";const t=Math.max(3,Math.min(24,Math.round(Number(e.sides??("star"===e.type?5:6))))),i=[],s="star"===e.type?2*t:t;for(let t=0;t<s;t++){const o="star"===e.type&&t%2?20:50,a=2*Math.PI*t/s-Math.PI/2;i.push(`${(50+o*Math.cos(a)).toFixed(2)},${(50+o*Math.sin(a)).toFixed(2)}`)}return i.join(" ")}let Jt=0;const Vt=/^-?\d+(\.\d+)?(px|%)$/;function Yt(e,t){if(null==e||""===e)return t;if("number"==typeof e)return`${e}%`;const i=e.trim();if("auto"===i)return"auto";if(/^-?\d+(\.\d+)?$/.test(i))return`${i}%`;if(Vt.test(i))return i;throw new Error(`Invalid length "${e}". Use a number, "NNpx", "NN%" or "auto".`)}function Gt(e){if(null==e||""===e)return;if("number"==typeof e){if(e<=0)throw new Error("aspect_ratio must be positive");return String(e)}const t=e.trim().match(/^(\d+(?:\.\d+)?)\s*[:/x]\s*(\d+(?:\.\d+)?)$/);if(t)return`${t[1]} / ${t[2]}`;if(/^\d+(\.\d+)?$/.test(e.trim()))return e.trim();throw new Error(`Invalid aspect_ratio "${e}". Use e.g. "16:9".`)}const Kt=["x","y","width","height","rotation","opacity","background","color"],Xt=new Set(["x","y","width","height"]);function Zt(e){return!!e&&"object"==typeof e&&!Array.isArray(e)&&"string"==typeof e.entity}function Qt(e,t,i){const s=i.states?.[e.entity],o=s?e.attribute?s.attributes?.[e.attribute]:s.state:void 0;if(null==o)return e.default;if(e.map){const t=e.map[String(o)];return void 0!==t?t:e.map.default??e.default}const a="number"==typeof o?o:parseFloat(String(o));if(void 0!==e.min&&void 0!==e.max){if(!isFinite(a))return e.default;const i=e.max===e.min?0:Math.min(1,Math.max(0,(a-e.min)/(e.max-e.min))),s=e.from??e.min,o=e.to??e.max,n=Number((s+i*(o-s)).toFixed(3));return Xt.has(t)&&"px"===e.unit?`${n}px`:n}return Xt.has(t)||"rotation"===t||"opacity"===t?isFinite(a)?Xt.has(t)&&"px"===e.unit?`${a}px`:a:e.default:String(o)}const ei=/\{\{\s*(.+?)\s*\}\}/g;const ti=/^(?:states\(\s*['"]([a-z_]+\.[\w]+)['"]\s*\)|([a-z_]+\.[\w]+)(?:\.([\w]+))?)$/,ii=/^(\w+)(?:\((.*)\))?$/,si=new Set(["round","unit","upper","lower","title","default","ago","time","date","datetime","number","multiply","divide","add","subtract","abs","map","replace"]);function oi(e){const t=[];let i="",s="",o=0;for(const a of e){if(s)a===s&&(s="");else if("'"===a||'"'===a)s=a;else if("("===a)o++;else if(")"===a)o--;else if("|"===a&&0===o){t.push(i.trim()),i="";continue}i+=a}return t.push(i.trim()),t}function ai(e,t){if(e)for(const i of e.matchAll(ei)){const[e]=oi(i[1]),s=ti.exec(e.trim());s&&t.add(s[1]??s[2])}}const ni=new Map;function ri(e,t){if(!ni.has(e)){ni.set(e,void 0);const i=t?.connection,s=i?.subscribeMessage?.(t=>{if(!t||!("result"in t))return;const i=null===t.result||void 0===t.result?"":String(t.result);ni.get(e)!==i&&(ni.set(e,i),"undefined"!=typeof window&&window.dispatchEvent(new Event("layer-card-template")))},{type:"render_template",template:e});s?s.catch(()=>ni.delete(e)):ni.delete(e)}return ni.get(e)??""}function li(e){if(e instanceof Date)return e;if("number"==typeof e)return new Date(e>1e12?e:1e3*e);const t=String(e??"").trim();if(!t)return;if(/^\d+(\.\d+)?$/.test(t))return li(Number(t));const i=new Date(t);return isNaN(i.getTime())?void 0:i}function ci(e,t){const i=(e.getTime()-Date.now())/1e3,s=Math.abs(i),o=[["second",1],["minute",60],["hour",3600],["day",86400],["week",604800],["month",2629800],["year",31557600]];let a=o[0];for(const e of o)s>=e[1]&&(a=e);return s<45?new Intl.RelativeTimeFormat(t,{numeric:"auto"}).format(0,"second"):new Intl.RelativeTimeFormat(t,{numeric:"auto"}).format(Math.round(i/a[1]),a[0])}function di(e){return e?function(e){const t=[];let i="",s="";for(const o of e){if(s)o===s&&(s="");else if("'"===o||'"'===o)s=o;else if(","===o){t.push(i),i="";continue}i+=o}return t.push(i),t}(e).map(e=>e.trim().replace(/^['"]|['"]$/g,"")):[]}function hi(e,t,i=!1){const s=e=>{const t=null==e?"":String(e);return i?t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"):t};if(e.includes("{%")||e.includes("{#"))return ri(e,t);const o=function(e){return(e?.locale?.language??e?.language)||void 0}(t);return e.replace(ei,(e,i)=>{if(!function(e){const[t,...i]=oi(e);return!("now"!==t&&!ti.test(t))&&i.every(e=>{const t=ii.exec(e);return!!t&&si.has(t[1])})}(i))return s(ri(`{{ ${i} }}`,t));const[a,...n]=oi(i);let r,l;if("now"===a)l=new Date;else{const e=ti.exec(a),i=e[1]??e[2];r=t?.states?.[i];const s=e[3];l=r?s&&"state"!==s?"last_changed"===s||"last_updated"===s?r[s]:r.attributes?.[s]:r.state:void 0}for(const e of n){const t=ii.exec(e);if(!t)continue;const i=(t[2]??"").trim(),[s,a]=di(i),n=parseFloat(String(l));switch(t[1]){case"round":isFinite(n)&&(l=n.toFixed(Math.max(0,Number(s)||0)));break;case"number":if(isFinite(n)){const e=void 0===s||""===s?void 0:Math.max(0,Number(s)||0);l=new Intl.NumberFormat(o,void 0===e?{}:{minimumFractionDigits:e,maximumFractionDigits:e}).format(n)}break;case"unit":{const e=r?.attributes?.unit_of_measurement;void 0!==l&&e&&(l=`${l}${"%"===e||String(e).startsWith("°")?"":" "}${e}`);break}case"upper":l=String(l??"").toUpperCase();break;case"lower":l=String(l??"").toLowerCase();break;case"title":l=String(l??"").replace(/\b\w/g,e=>e.toUpperCase());break;case"default":null!=l&&""!==l&&"unavailable"!==l&&"unknown"!==l||(l=s??"");break;case"ago":{const e=li(l);e&&(l=ci(e,o));break}case"time":case"date":case"datetime":{const e=li(l);if(!e)break;const i=["short","medium","long","full"].includes(s??"")?s:"time"===t[1]?"short":"medium";l=new Intl.DateTimeFormat(o,"time"===t[1]?{timeStyle:i}:"date"===t[1]?{dateStyle:i}:{dateStyle:i,timeStyle:"short"}).format(e);break}case"multiply":isFinite(n)&&(l=n*Number(s));break;case"divide":isFinite(n)&&Number(s)&&(l=n/Number(s));break;case"add":isFinite(n)&&(l=n+Number(s));break;case"subtract":isFinite(n)&&(l=n-Number(s));break;case"abs":isFinite(n)&&(l=Math.abs(n));break;case"map":{const e=di(i),t=String(l??"");let s;for(let i=0;i+1<e.length;i+=2)e[i]===t&&(s=e[i+1]);void 0===s&&e.length%2==1&&(s=e[e.length-1]),void 0!==s&&(l=s);break}case"replace":void 0!==s&&(l=String(l??"").split(s).join(a??""))}}return s(l)})}const pi=new Set(["B","STRONG","I","EM","U","S","STRIKE","BR","DIV","P","SPAN","FONT"]),ui=new Set(["font-family","font-size","color","font-weight","font-style","text-decoration","text-decoration-line","text-align","background-color","letter-spacing"]);function gi(e){return!!e&&/<\/?(b|strong|i|em|u|s|strike|br|div|p|span|font)\b/i.test(e)}function mi(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function fi(e){const t=[];for(const i of e.split(";")){const e=i.indexOf(":");if(e<0)continue;const s=i.slice(0,e).trim().toLowerCase(),o=i.slice(e+1).trim();ui.has(s)&&o&&!/url\(|expression|javascript:|[<>]/i.test(o)&&t.push(`${s}: ${o}`)}return t.join("; ")}const vi={1:"10px",2:"13px",3:"16px",4:"18px",5:"24px",6:"32px",7:"48px"};function bi(e,t){if(3===e.nodeType)return[t.createTextNode(e.textContent??"")];if(1!==e.nodeType)return[];const i=e,s=[...i.childNodes].flatMap(e=>bi(e,t));if(i.dataset?.expr)return[t.createTextNode(`{{ ${i.dataset.expr} }}`)];if(!pi.has(i.tagName))return s;let o=i.tagName.toLowerCase(),a=fi(i.getAttribute("style")??"");if("font"===o){const e=[],t=i.getAttribute("face"),s=i.getAttribute("color"),n=i.getAttribute("size");t&&e.push(`font-family: ${t}`),s&&e.push(`color: ${s}`),n&&vi[n]&&e.push(`font-size: ${vi[n]}`),a=fi([a,...e].filter(Boolean).join("; ")),o="span"}"p"===o&&(o="div");const n=t.createElement(o);a&&n.setAttribute("style",a);for(const e of s)n.appendChild(e);return"span"!==o||a?[n]:s}const yi=new Map;function _i(e){const t=yi.get(e);if(void 0!==t)return t;let i;if("undefined"==typeof DOMParser)i=e.replace(/<[^>]*>/g,"");else{const t=(new DOMParser).parseFromString(`<body>${e}</body>`,"text/html"),s=t.createElement("div");for(const e of[...t.body.childNodes].flatMap(e=>bi(e,t)))s.appendChild(e);i=s.innerHTML}return yi.size>200&&yi.clear(),yi.set(e,i),i}const xi=["Roboto","Open Sans","Lato","Montserrat","Poppins","Inter","Raleway","Nunito","Oswald","Playfair Display","Merriweather","Source Sans 3","Ubuntu","Rubik","Work Sans","Quicksand","Mulish","Barlow","Bebas Neue","Anton","Archivo","Josefin Sans","Kanit","Fira Sans","PT Serif","Lora","Libre Baskerville","DM Sans","DM Serif Display","Manrope","Space Grotesk","Outfit","Lexend","Comfortaa","Pacifico","Lobster","Dancing Script","Caveat","Shadows Into Light","Permanent Marker","Satisfy","Great Vibes","Righteous","Orbitron","Audiowide","Press Start 2P","VT323","Share Tech Mono","Roboto Mono","JetBrains Mono","Abril Fatface","Alfa Slab One","Teko","Exo 2","Cinzel"],wi=new Set(["system-ui","sans-serif","serif","monospace","cursive","fantasy","arial","helvetica","georgia","times new roman","courier new","verdana","tahoma","trebuchet ms","impact","inherit","initial"]),$i=new Set;function ki(e){const t=e.trim().replace(/^['"]|['"]$/g,"");return!!t&&!t.startsWith("var(")&&!wi.has(t.toLowerCase())}function Si(e){if("undefined"==typeof document)return;const t=[];for(const i of e){const e=i.trim().replace(/^['"]|['"]$/g,"");!e||e.startsWith("var(")||wi.has(e.toLowerCase())||$i.has(e)||($i.add(e),t.push(e))}if(t.length)for(const e of t){const t=document.createElement("link");t.rel="stylesheet",t.href=`https://fonts.googleapis.com/css2?family=${encodeURIComponent(e).replace(/%20/g,"+")}&display=swap`,document.head.appendChild(t)}}function Mi(e,t){const i=[];t&&i.push(t.split(",")[0]);for(const t of(e??"").matchAll(/font-family:\s*([^;"]+|"[^"]+")/gi))i.push(t[1].split(",")[0].replace(/&quot;/g,""));for(const t of(e??"").matchAll(/face="([^"]+)"/gi))i.push(t[1].split(",")[0]);return i}const Ei=["x","y","width","height","rotation","opacity","background","color","tint","effects","shadow","blur","backdrop_blur","blend_mode","radius","mask","background_gradient","background_image","background_opacity","background_video","auto_color","text_shadow","skew_x","skew_y","warp","crop","transition","animation","interactive","overflow","hidden","css"];function Ci(e,t,i,s,o=!1,a=!1){const n=[],r=(e,t)=>{void 0!==t&&n.push(`${e}: ${t}`)};r("left",Yt(e.x,"0%")),r("top",Yt(e.y,"0%")),r("width",Yt(e.width,"100%"));r("height",Yt(e.height,"auto")),r("z-index",String(i)),r("--lc-i",String(i-1));const l=Li(e);l&&r("transform",l),void 0!==e.opacity&&null!==e.opacity&&r("opacity",String(Math.min(1,Math.max(0,Number(e.opacity)))));const c=[],d=[];if(Ie(e).forEach((e,t)=>{if(!1===e.enabled||Ae(e,a))return;if("backdrop_blur"===e.type)return void d.push(`blur(${Number(Ee(e,"amount"))||0}px)`);const i=function(e,t){const i=t=>Oe(Ee(e,t));switch(e.type){case"drop_shadow":return"string"==typeof e.css?`drop-shadow(${e.css})`:`drop-shadow(${i("x")}px ${i("y")}px ${i("blur")}px ${Te(String(Ee(e,"color")),i("opacity"))})`;case"outer_glow":return`drop-shadow(0 0 ${i("size")}px ${Te(String(Ee(e,"color")),i("opacity"))})`;case"blur":return`blur(${i("amount")}px)`;case"brightness":return`brightness(${i("amount")}%)`;case"contrast":return`contrast(${i("amount")}%)`;case"saturation":return`saturate(${i("amount")}%)`;case"hue_rotate":return`hue-rotate(${i("amount")}deg)`;case"grayscale":return`grayscale(${i("amount")}%)`;case"invert":return`invert(${i("amount")}%)`;case"sepia":return`sepia(${i("amount")}%)`;case"backdrop_blur":return;default:return Re.has(e.type)?`url(#${t})`:void 0}}(e,`${s??"lc"}-${t}`);i&&c.push(i)}),c.length&&r("filter",c.join(" ")),d.length&&(r("backdrop-filter",d.join(" ")),r("-webkit-backdrop-filter",d.join(" "))),e.font){const t=/[,'"]|^var\(/.test(e.font)?e.font:`'${e.font}', var(--ha-font-family-body, Roboto, sans-serif)`;r("font-family",t);for(const e of["--ha-font-family-body","--ha-font-family-heading","--paper-font-common-base_-_font-family","--mdc-typography-font-family","--primary-font-family"])r(e,t)}if("number"==typeof e.font_scale&&e.font_scale>0&&1!==e.font_scale){const t=e.font_scale,i=[["xs",10],["s",12],["m",14],["l",16],["xl",20],["2xl",24],["3xl",28],["4xl",32],["5xl",40]];for(const[e,s]of i)r(`--ha-font-size-${e}`,Math.round(s*t*10)/10+"px");r("--lc-font-scale",String(t))}if(e.color){r("color",e.color);for(const t of["--primary-text-color","--secondary-text-color","--state-icon-color","--paper-item-icon-color","--ha-card-header-color","--mdc-theme-text-primary-on-background"])r(t,e.color)}let h=e.background;const p=e.background_image,u="number"==typeof e.background_opacity&&e.background_opacity<1?Math.max(0,e.background_opacity):void 0,g=Ht(e.background_gradient,p?.url?void 0:u);if(p?.url||e.background_video?.url||e.background_video?.entity?h="transparent-fill":g&&(h=g),"transparent"===h||"none"===h)r("--ha-card-background","transparent"),r("--card-background-color","transparent"),r("--ha-card-box-shadow","none"),r("--ha-card-border-width","0"),r("--ha-card-backdrop-filter","none");else if("transparent-fill"===h)r("--ha-card-background","transparent"),r("--ha-card-backdrop-filter","none");else if(h&&"default"!==h){const e=g?h:Wt(h,u);r("--ha-card-background",e),g||r("--card-background-color",e)}else void 0!==u&&r("--ha-card-background",Wt("var(--card-background-color, #fff)",u));if(e.blend_mode&&"normal"!==e.blend_mode&&r("mix-blend-mode",e.blend_mode),void 0!==e.radius&&""!==e.radius&&0!==e.radius){const t="number"==typeof e.radius?`${e.radius}px`:String(e.radius);r("border-radius",t),r("overflow","hidden"),r("--ha-card-border-radius",t)}if(e.transition&&Number(e.transition)>0){const t=Number(e.transition);r("transition",["left","top","width","height","transform","opacity","filter","color","background"].map(e=>`${e} ${t}ms ease`).join(", "))}const m=Bi(e.animation);if(m&&r("animation",m),m)for(const[t,i]of function(e){if(!e?.type||!Ri[e.type])return[];const t=[],i=t=>void 0!==e[t]&&""!==e[t]&&Number.isFinite(Number(e[t]))?Number(e[t]):void 0,s=i("x"),o=i("y"),a=i("scale"),n=i("angle"),r=i("fade"),l=i("brightness"),c=i("glow_size");void 0!==s&&t.push(["--lc-ax",`${s}%`]);void 0!==o&&t.push(["--lc-ay",`${o}%`]);void 0!==a&&t.push(["--lc-as",String(a)]);void 0!==n&&t.push(["--lc-ar",`${n}deg`]);void 0!==r&&t.push(["--lc-ao",String(Math.max(0,Math.min(1,r)))]);void 0!==l&&t.push(["--lc-ab",String(l)]);void 0!==c&&t.push(["--lc-gs",`${c}px`]);"string"==typeof e.glow_color&&e.glow_color&&t.push(["--lc-gc",e.glow_color]);return t}(e.animation))r(t,i);if(m&&r("will-change","rotate, scale, translate, opacity"),!o){const t=Ai(e);t&&n.push(t)}if("difference"===e.auto_color){r("color","#fff");for(const e of["--primary-text-color","--secondary-text-color","--state-icon-color"])r(e,"#fff");e.blend_mode&&"normal"!==e.blend_mode||r("mix-blend-mode","difference")}if(e.text_shadow){r("text-shadow",ge(ue(e.color)??[255,255,255,1])>.5?"0 1px 3px rgba(0,0,0,0.75), 0 0 8px rgba(0,0,0,0.4)":"0 1px 3px rgba(255,255,255,0.8), 0 0 8px rgba(255,255,255,0.45)")}!1===e.interactive&&r("pointer-events","none"),"scroll"===e.overflow?(r("overflow","auto"),r("overscroll-behavior","contain")):"clip"===e.overflow&&r("overflow","hidden"),t&&!e.hidden||r("display","none");let f=n.join("; ");return e.css&&(f+=`; ${e.css}`),f}function Li(e){const t=[];return e.rotation&&t.push(`rotate(${Number(e.rotation)}deg)`),(e.skew_x||e.skew_y)&&t.push(`skew(${Number(e.skew_x??0)}deg, ${Number(e.skew_y??0)}deg)`),t.join(" ")}function Ai(e){const t=[],i=function(e){const t=e.crop;if(!t)return;const i=[t.top,t.right,t.bottom,t.left].map(e=>Math.max(0,Math.min(100,Number(e)||0)));if(!i.some(Boolean))return;const s=void 0!==e.radius&&""!==e.radius&&0!==e.radius?` round ${"number"==typeof e.radius?`${e.radius}px`:e.radius}`:"";return`inset(${i.map(e=>`${e}%`).join(" ")}${s})`}(e);i&&t.push(`clip-path: ${i}`);for(const[s,o]of function(e){if(!e||!e.type)return[];const t=e.invert?"transparent":"#000",i=e.invert?"#000":"transparent",s=Number(e.start??50),o=Number(e.end??100),a=e=>[["-webkit-mask-image",e],["mask-image",e]];switch(e.type){case"linear":return a(`linear-gradient(${Number(e.angle??180)}deg, ${t} ${s}%, ${i} ${o}%)`);case"radial":return a(`radial-gradient(closest-side, ${t} ${s}%, ${i} ${o}%)`);case"circle":return[["clip-path","circle(50% at 50% 50%)"]];case"ellipse":return[["clip-path","ellipse(50% 50% at 50% 50%)"]];case"image":return e.url?[...a(`url("${e.url.replace(/"/g,"%22")}")`),["-webkit-mask-size","100% 100%"],["mask-size","100% 100%"],["-webkit-mask-repeat","no-repeat"],["mask-repeat","no-repeat"]]:[]}return[]}(e.mask))i&&"clip-path"===s||t.push(`${s}: ${o}`);return t.join("; ")}function Ti(e,t=Date.now(),i){const s=e.background_image;if(!s?.url)return;let o=s.url.includes("{{")?hi(s.url,i):s.url;if(!o)return;const a=Number(s.refresh);a>0&&(o+=`${o.includes("?")?"&":"?"}_lc=${Math.floor(t/(6e4*a))}`);const n="contain"===s.fit?"contain":"stretch"===s.fit?"100% 100%":"tile"===s.fit?"auto":"cover",r="string"==typeof e.background?e.background:void 0,l=Ht(e.background_gradient)??(r&&"default"!==r&&"transparent"!==r&&"none"!==r?r:"transparent"),c="number"==typeof e.background_opacity?Math.max(0,Math.min(1,e.background_opacity)):1;return{url:o,fit:`${n} ${"tile"===s.fit?"repeat":"no-repeat"}`,position:s.position||"center",under:l,opacity:c}}const Ni={hue:e=>`hue-rotate(${e}deg)`,saturation:e=>`saturate(${e}%)`,grayscale:e=>`grayscale(${e}%)`,invert:e=>`invert(${e}%)`,sepia:e=>`sepia(${e}%)`,brightness:e=>`brightness(${e}%)`,contrast:e=>`contrast(${e}%)`},zi={hue:{label:"Hue shift",amount:90,min:-180,max:180,unit:"°"},colorize:{label:"Colorize",amount:100,min:0,max:100,unit:"%"},saturation:{label:"Saturation",amount:0,min:0,max:300,unit:"%"},grayscale:{label:"Black and white",amount:100,min:0,max:100,unit:"%"},invert:{label:"Invert",amount:100,min:0,max:100,unit:"%"},sepia:{label:"Sepia",amount:100,min:0,max:100,unit:"%"},brightness:{label:"Brightness",amount:80,min:0,max:300,unit:"%"},contrast:{label:"Contrast",amount:130,min:0,max:300,unit:"%"}};function Pi(e){return e.id||e.name||void 0}function Oi(e,t,i,s,o="lc-fx",a={}){const n=a.showAll||it(e.visibility,i,s),r=function(e,t){let i;for(const s of Kt){const o=e[s];if(!Zt(o))continue;i??={...e};const a=Qt(o,s,t);void 0===a?delete i[s]:i[s]=a}return i??e}(function(e,t,i,s,o){const a={};for(const t of Ei)void 0!==e[t]&&(a[t]=e[t]);const n=s?e.layouts?.[s]:void 0;if(n)for(const[e,t]of Object.entries(n))void 0!==t&&(a[e]=t);const r=o?e.scenes?.[o]:void 0;if(r)for(const[e,t]of Object.entries(r))void 0!==t&&(a[e]=t);const l=new Set;for(const s of e.overrides??[])if(it(s.conditions,t,i))for(const[e,t]of Object.entries(s.set??{}))l.has(e)||(l.add(e),a[e]=t);return a}(e,i,s,a.layout,a.scene),i),l=Pi(e);!a.showAll&&l&&a.local?.has(l)&&(r.hidden=!a.local.get(l)),a.fadeHidden&&r.hidden&&(r.hidden=void 0,r.opacity=0);const c=Ie(r);c.some(e=>"dominant_color"===e.type)&&(r.effects=c.map(t=>{if("dominant_color"!==t.type)return t;const s=function(e,t){if(!e)return;let i=e;try{const t=new URL(e,"undefined"!=typeof location?location.href:"http://localhost/");if("undefined"==typeof location||t.origin===location.origin||"data:"===t.protocol||"blob:"===t.protocol)return e;i=t.href}catch{return e}for(const s of Object.values(t?.states??{})){const t=s.attributes;if(t?.entity_picture_local&&t.entity_picture&&(t.entity_picture===e||t.entity_picture===i))return t.entity_picture_local}return e}(a.shownPicture||function(e,t,i,s){const o=e=>i?.states?.[e]?.attributes?.entity_picture;if(e.picture?.url)return hi(e.picture.url,i)||void 0;const a=Ti(t,s,i);if(a?.url)return a.url;const n=e.card;for(const t of[e.entity,n?.entity,e.control?.entity])if(t&&o(t))return o(t);return n?.image&&hi(n.image,i)||void 0}(e,r,i,a.now),i),o=s?ye(s,a.onPicture??(()=>{})):null;return{...t,type:"color_overlay",color:o||String(Ee(t,"fallback")),opacity:Ee(t,"opacity")}})),a.color&&(r.color=a.color);const d=r.animation;if(d?.when?.length&&!it(d.when,i,s)&&(r.animation=void 0),e.picture?.fade_with){const t=function(e,t){if(!e)return 1;const i=t?.states?.[e];if(!i)return 0;if(!["on","open","opening","playing","home","heat","cool","heat_cool","auto","unlocked"].includes(String(i.state)))return 0;const s=Number(i.attributes?.brightness);return Number.isFinite(s)&&s>0?Math.min(1,s/255):1}(e.picture.fade_with,i);r.opacity=(void 0===r.opacity?1:Number(r.opacity))*t,r.transition||(r.transition=600)}const h=!e.folder&&!e.share,p=!!(e.shape||e.text||e.picture||e.control);let u=Ci(r,n,t+1,`${o}-${t}`,h,p);e.folder&&(u+="; left: 0; top: 0; width: 100%; height: 100%; isolation: isolate; pointer-events: none",/(^|; )filter:/.test(u)||(u+="; filter: opacity(1)"));const g=e.adjust;if(g){const e=zi[g.type],t=Number(g.amount??e?.amount??100);"colorize"===g.type?u+=`; background: ${Wt(g.color||"#ff9800",t/100)}; mix-blend-mode: color`:Ni[g.type]&&(u+=`; backdrop-filter: ${Ni[g.type](t)}; -webkit-backdrop-filter: ${Ni[g.type](t)}`),u+="; pointer-events: none"}return{visible:n,settings:r,effects:Ie(r),video:e.video?hi(String(e.video.url??""),i):void 0,videoPlaying:!e.video||it(e.video.play_when,i,s),bgVideo:r.background_video?.url||r.background_video?.entity?{config:r.background_video,url:hi(String(r.background_video.url??""),i),playing:it(r.background_video.play_when,i,s)}:void 0,ghosts:Ie(r).map((e,t)=>({e:e,j:t})).filter(({e:e})=>Ae(e,p)),style:u,clip:h?Ai(r):"",transform:Li(r),bg:Ti(r,a.now,i),text:e.text?gi(e.text.content)?_i(hi(_i(String(e.text.content)),i,!0)):hi(String(e.text.content??""),i):void 0,rich:!!e.text&&gi(e.text.content),picture:e.picture?.url?hi(e.picture.url,i):void 0,autoHeight:!e.folder&&"auto"===Yt(r.height,"auto")}}const Ri={spin:{label:"Spin",duration:2},spin_reverse:{label:"Spin backwards",duration:2},pulse:{label:"Pulse",duration:1.2,params:{scale:1.08}},breathe:{label:"Breathe (fade in and out)",duration:3,params:{fade:.35}},float:{label:"Float up and down",duration:3,params:{x:0,y:-6}},bounce:{label:"Bounce",duration:1,params:{x:0,y:-15}},shake:{label:"Shake",duration:.5,params:{x:2,y:0}},wobble:{label:"Wobble",duration:1.5,params:{angle:6}},blink:{label:"Blink",duration:1,params:{fade:0}},glow:{label:"Glow pulse",duration:1.5,params:{brightness:1.5,glow_size:12,glow_color:"rgba(255, 255, 255, 0.9)"}},ring:{label:"Ring (like a bell)",duration:1.6,params:{angle:12}},move:{label:"Custom move (you set it)",duration:2,params:{x:0,y:-10,scale:1,angle:0,fade:1}}},ji={auto:"Automatic",linear:"Steady",ease:"Ease","ease-in":"Speed up","ease-out":"Slow down","ease-in-out":"Smooth",spring:"Springy",steps:"Ticking (steps)"};function Bi(e){if(!e?.type||"none"===e.type||!Ri[e.type])return;const t=Number(e.duration)>0?Number(e.duration):Ri[e.type].duration,i=e.easing&&"auto"!==e.easing?e.easing:e.type.startsWith("spin")?"linear":"ease-in-out",s="spring"===i?"cubic-bezier(0.34, 1.56, 0.64, 1)":"steps"===i?"steps(8, end)":i,o=Number(e.delay)>0?` ${Number(e.delay)}s`:"",a=Number(e.repeat)>0?String(Math.round(Number(e.repeat))):"infinite",n="reverse"===e.direction||"alternate"===e.direction?` ${e.direction}`:"";return`lc-${e.type} ${t}s ${s}${o} ${a}${n}${Number(e.repeat)>0?" both":""}`}let Fi;function Di(){return!!customElements.get("ha-selector")}function Ii(e,t,i,s,o){return e&&Di()?W`<ha-selector
    class="ha-sel"
    .hass=${e}
    .selector=${t}
    .value=${i}
    .label=${o.label}
    .helper=${o.helper}
    .placeholder=${o.placeholder}
    .required=${!!o.required}
    @value-changed=${e=>{e.stopPropagation(),s(e.detail?.value)}}
    @config-changed=${e=>e.stopPropagation()}
  ></ha-selector>`:o.fallback()}function qi(e,t=!1,i){return{entity:{...e?.length?{filter:[{domain:e}]}:{},...t?{multiple:!0}:{},...i?{include_entities:i}:{}}}}function Wi(e,t){const i=e?.states?.[t];if(!i)return[["","State"]];const s=e=>{const t="object"==typeof e?JSON.stringify(e):String(e);return t.length>40?`${t.slice(0,40)}…`:t};return[["",`State — ${s(i.state)}`],...Object.entries(i.attributes??{}).map(([e,t])=>[e,`${e} — ${s(t)}`]),...["last_changed","last_updated"].filter(e=>i[e]).map(e=>[e,`${"last_changed"===e?"Last changed":"Last updated"} — ${s(i[e])}`])]}function Hi(e){const t=[];return"number"===e.show?t.push(""!==e.round?`number(${e.round})`:"number"):""!==e.round&&t.push(`round(${e.round})`),e.show&&"number"!==e.show&&t.push(e.show),t.push(...e.extra),e.unit&&t.push("unit"),e.textCase&&t.push(e.textCase),e.fallback&&t.push(`default('${e.fallback.replace(/'/g,"’")}')`),[`${e.entity}${e.attribute?`.${e.attribute}`:""}`,...t].join(" | ")}function Ui(e){const t=function(e){const[t,...i]=oi(e),s=ti.exec(t);if(s)return{entity:s[1]??s[2],attribute:s[3],filters:i}}(e),i={entity:t?.entity??"",attribute:t?.attribute??"",round:"",unit:!1,textCase:"",fallback:"",show:"",extra:[]};for(const e of t?.filters??[]){const t=/^(\w+)(?:\((.*)\))?$/.exec(e);if(!t)continue;const s=(t[2]??"").trim().replace(/^['"]|['"]$/g,"");"round"===t[1]?i.round=s||"0":"unit"===t[1]?i.unit=!0:"upper"===t[1]||"lower"===t[1]||"title"===t[1]?i.textCase=t[1]:"default"===t[1]?i.fallback=s:"number"===t[1]?(i.show="number",s&&(i.round=s)):["ago","time","date","datetime"].includes(t[1])&&!s?i.show=t[1]:i.extra.push(e)}return i}const Ji=[10,12,14,16,18,20,24,28,32,40,48,64,80,96,128,160,200];class Vi extends ce{constructor(){super(...arguments),this.content="",this.entityIds=[],this.inline=!1,this.boxStyle="",this.textCss="",this.selectAll=!1,this._source=!1,this._focused=!1,this._fonts=!1,this._fontQuery="",this._saveRange=()=>{const e=this._selection(),t=this._root;if(!e||!e.rangeCount||!t)return;const i=e.getRangeAt(0);t.contains(i.commonAncestorContainer)&&(this._range=i.cloneRange())},this._changed=()=>{clearTimeout(this._timer),this._timer=window.setTimeout(()=>this._emit(),250)}}get _root(){return this.renderRoot?.querySelector(".rt")??null}_selection(){const e=this.shadowRoot;return e?.getSelection?.()??document.getSelection()}_restoreRange(){const e=this._root;if(!e)return;e.focus();const t=this._selection();t&&this._range&&(t.removeAllRanges(),t.addRange(this._range))}updated(e){const t=this._root;var i;if(t&&!this._source&&this.content!==this._last&&(this._last=this.content,t.innerHTML=(gi(i=this.content??"")?_i(i):i.split("\n").map(e=>`<div>${mi(e)||"<br>"}</div>`).join("")).replace(/\{\{\s*(.+?)\s*\}\}/g,(e,t)=>`<span class="chip" contenteditable="false" data-expr="${mi(t.replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&lt;/g,"<").replace(/&gt;/g,">"))}"></span>`)),t&&(e.has("hass")||e.has("content"))&&this._labelBlocks(),t&&this.inline&&!this._focused){this._focused=!0,t.focus();const e=this._selection(),i=document.createRange();i.selectNodeContents(t),this.selectAll||i.collapse(!1),e?.removeAllRanges(),e?.addRange(i)}}get popupOpen(){return!!this._block||this._fonts}closePopup(){this._block=void 0,this._fonts=!1}flush(){clearTimeout(this._timer),this._source||this._emit()}connectedCallback(){super.connectedCallback(),document.addEventListener("selectionchange",this._saveRange)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("selectionchange",this._saveRange)}_labelBlocks(){for(const e of this._root?.querySelectorAll(".chip")??[]){const t=e.dataset.expr??"",i=Ui(t),s=this.hass?.states?.[i.entity]?.attributes?.friendly_name??i.entity,o=hi(`{{ ${t} }}`,this.hass)||"—";e.textContent!==o&&(e.textContent=o),e.title=`${s} · ${i.attribute||"state"}\n{{ ${t} }}\nClick to change`}}_emit(){const e=this._root;if(!e)return;const t=function(e){const t=_i(e.innerHTML);if(/<(b|strong|i|em|u|s|strike|span)\b|style=/i.test(t))return t;const i=document.createElement("div");i.innerHTML=t;const s=[];let o="";for(const e of[...i.childNodes])"DIV"===e.nodeName?(o&&s.push(o),o="",s.push(e.innerHTML.replace(/<br\s*\/?>/gi,"\n").replace(/<[^>]+>/g,"").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&").replace(/&nbsp;/g," "))):"BR"===e.nodeName?(s.push(o),o=""):o+=e.textContent??"";o&&s.push(o);const a=s.join("\n").replace(/\u00a0/g," ");return gi(a)?t:a}(e);this._last=t,this.dispatchEvent(new CustomEvent("content-changed",{detail:t}))}_chipsInRange(){const e=this._range,t=this._root;return e&&t?[...t.querySelectorAll(".chip")].filter(t=>e.intersectsNode(t)):[]}_chipWrap(e){const t=e.parentElement;if(t&&"SPAN"===t.tagName&&t!==this._root&&1===t.childNodes.length)return t;const i=document.createElement("span");return e.replaceWith(i),i.appendChild(e),i}_chipsOn(e,t){if(!e.length)return!1;const i={bold:e=>Number(e.fontWeight)>=600,italic:e=>"italic"===e.fontStyle};if("underline"===t||"strikeThrough"===t){const i="underline"===t?"underline":"line-through";return e.every(e=>this._decoOf(e).has(i))}const s=i[t];return!!s&&e.every(e=>s(getComputedStyle(e)))}_decoOf(e){const t=new Set;for(let i=e;i&&i!==this._root;i=i.parentElement)for(const e of(getComputedStyle(i).textDecorationLine||"").split(" "))e&&"none"!==e&&t.add(e);return t}_formatChips(e,t,i,s=!1){if(!e.length)return;const o=t=>{for(const i of e){const e=this._chipWrap(i),o=new Set((e.style.textDecorationLine||"").split(" ").filter(e=>e&&"none"!==e));if(s){o.delete(t);for(let i=e.parentElement;i&&i!==this._root&&"SPAN"===i.tagName&&(getComputedStyle(i).textDecorationLine||"").includes(t);i=e.parentElement){const s=i.cloneNode(!1);for(;e.nextSibling;)s.appendChild(e.nextSibling);i.after(e),s.childNodes.length&&e.after(s),i.childNodes.length||i.remove();for(const t of["fontWeight","fontStyle","fontFamily","fontSize","color"])i.style[t]&&!e.style[t]&&(e.style[t]=i.style[t]);const a=(i.style.textDecorationLine||"").split(" ").filter(e=>e&&"none"!==e&&e!==t);a.forEach(e=>o.add(e))}}else o.add(t);e.style.textDecorationLine=o.size?[...o].join(" "):""}};switch(t){case"bold":for(const t of e)this._chipWrap(t).style.fontWeight=s?"normal":"bold";break;case"italic":for(const t of e)this._chipWrap(t).style.fontStyle=s?"normal":"italic";break;case"underline":o("underline");break;case"strikeThrough":o("line-through");break;case"foreColor":for(const t of e)this._chipWrap(t).style.color=i??"";break;case"fontName":for(const t of e)this._chipWrap(t).style.fontFamily="inherit"===i?"":i??"";break;case"fontSize":for(const t of e)this._chipWrap(t).style.fontSize=i??"";break;case"removeFormat":for(const t of e){const e=t.parentElement;e&&"SPAN"===e.tagName&&e!==this._root&&1===e.childNodes.length&&e.replaceWith(t)}}}_targetAll(){const e=this._root;if(!e)return;const t=this._range;if(t&&!t.collapsed&&e.contains(t.commonAncestorContainer))return;const i=document.createRange();i.selectNodeContents(e),this._range=i}_cmd(e,t){this._targetAll(),this._restoreRange();const i=this._chipsInRange(),s=this._chipsOn(i,e);document.execCommand("styleWithCSS",!1,"true"),document.execCommand(e,!1,t),this._formatChips(i,e,t,s),this._saveRange(),this._emit()}_fontSize(e){this._targetAll(),this._restoreRange();const t=this._chipsInRange();document.execCommand("styleWithCSS",!1,"true"),document.execCommand("fontSize",!1,"7");const i=this._root;i?.querySelectorAll('[style*="xxx-large"]').forEach(t=>t.style.fontSize=`${e}px`),i?.querySelectorAll('font[size="7"]').forEach(t=>{const i=document.createElement("span");for(i.style.fontSize=`${e}px`;t.firstChild;)i.appendChild(t.firstChild);t.replaceWith(i)}),this._formatChips(t,"fontSize",`${e}px`),this._emit()}_align(e){const t=this._root;if(!t)return;this._restoreRange();const i=this._range,s=[...t.childNodes].filter(e=>!!i&&i.intersectsNode(e));let o;for(const e of[...t.childNodes])"DIV"!==e.nodeName?"BR"!==e.nodeName?(o||(o=document.createElement("div"),e.before(o)),o.appendChild(e)):(o||(o=document.createElement("div"),e.before(o)),e.remove(),o=void 0):o=void 0;let a=[...new Set(s.map(e=>e.parentNode===t?e:e.parentNode).filter(e=>!!e&&"DIV"===e.nodeName))];!a.length&&t.lastElementChild&&(a=[t.lastElementChild]);for(const t of a)t.style.textAlign=e,t.querySelectorAll("[style]").forEach(e=>e.style.removeProperty("text-align"));this._emit()}_font(e){this._fonts=!1,e&&Si([e]),e?this._cmd("fontName",/\s/.test(e)?`'${e}'`:e):this._cmd("fontName","inherit")}_openBlock(e){const t=e?e.offsetTop+e.offsetHeight+46:46;this._block={el:e,at:this._range?.cloneRange(),b:e?Ui(e.dataset.expr??""):{entity:"",attribute:"",round:"",unit:!1,textCase:"",fallback:"",show:"",extra:[]},top:t}}_applyBlock(){const e=this._block;if(!e||!e.b.entity)return;const t=Hi(e.b);if(e.el)e.el.dataset.expr=t;else{const i=document.createElement("span");i.className="chip",i.contentEditable="false",i.dataset.expr=t;const s=this._root;s.focus();let o=e.at;o&&s.contains(o.commonAncestorContainer)||(o=document.createRange(),o.selectNodeContents(s.lastElementChild??s),o.collapse(!1)),o.deleteContents();const a=document.createTextNode(" ");o.insertNode(a),o.insertNode(i);const n=i.previousSibling;n&&(3!==n.nodeType||/\S$/.test(n.textContent??""))&&i.before(document.createTextNode(" ")),o.setStartAfter(a),o.collapse(!0);const r=this._selection();r?.removeAllRanges(),r?.addRange(o)}this._block=void 0,this._labelBlocks(),this._emit()}_removeBlock(){this._block?.el?.remove(),this._block=void 0,this._emit()}_renderBlockMenu(){const e=this._block,t=e.b,i=i=>this._block={...e,b:{...t,...i}},s=t.entity?hi(`{{ ${Hi(t)} }}`,this.hass):"";return W`<div class="pop" @mousedown=${e=>e.stopPropagation()}>
      ${this.inline?W`<div class="dlg-title">${e.el?"Change the value":"Insert a value"}</div>`:J}
      ${Ii(this.hass,qi(),t.entity||void 0,e=>i({entity:"string"==typeof e?e:"",attribute:""}),{label:"Entity",fallback:()=>W`<label>Entity <input list="rte-ents" .value=${t.entity} placeholder="Search entities…"
            @change=${e=>i({entity:e.target.value.trim(),attribute:""})} /></label>
          <datalist id="rte-ents">${this.entityIds.map(e=>W`<option value=${e}>${this.hass?.states?.[e]?.attributes?.friendly_name??""}</option>`)}</datalist>`})}
      <label>Value <select @change=${e=>i({attribute:e.target.value})}>
        ${Wi(this.hass,t.entity).map(([e,i])=>W`<option value=${e} ?selected=${t.attribute===e}>${i}</option>`)}
      </select></label>
      <label>Show as <select @change=${e=>i({show:e.target.value})}>
        ${[["","As it is"],["number","Number in your language (1,234.5)"],["ago","How long ago (5 minutes ago)"],["time","Time"],["date","Date"],["datetime","Date and time"]].map(([e,i])=>W`<option value=${e} ?selected=${t.show===e}>${i}</option>`)}
      </select></label>
      <div class="grid2">
        <label>Round <select @change=${e=>i({round:e.target.value})}>
          ${[["","As is"],["0","Whole number"],["1","1 decimal"],["2","2 decimals"]].map(([e,i])=>W`<option value=${e} ?selected=${t.round===e}>${i}</option>`)}
        </select></label>
        <label>Case <select @change=${e=>i({textCase:e.target.value})}>
          ${[["","As is"],["upper","UPPER"],["lower","lower"],["title","Title Case"]].map(([e,i])=>W`<option value=${e} ?selected=${t.textCase===e}>${i}</option>`)}
        </select></label>
      </div>
      <label class="check"><input type="checkbox" .checked=${t.unit} @change=${e=>i({unit:e.target.checked})} /> Add the unit (°C, W, %…)</label>
      <label>When it has no value, show <input type="text" .value=${t.fallback} placeholder="nothing"
        @change=${e=>i({fallback:e.target.value})} /></label>
      <div class="muted">Shows: <b>${s||"—"}</b></div>
      <div class="row">
        <button class="primary" ?disabled=${!t.entity} @click=${()=>this._applyBlock()}>${e.el?"Done":"Insert"}</button>
        ${e.el?W`<button @click=${()=>this._removeBlock()}>Remove</button>`:J}
        <button @click=${()=>this._block=void 0}>Cancel</button>
      </div>
    </div>`}_renderFonts(){const e=this._fontQuery.toLowerCase(),t=xi.filter(t=>!e||t.toLowerCase().includes(e));return W`<div class="pop fonts" @mousedown=${e=>e.stopPropagation()}>
      ${this.inline?W`<div class="dlg-title">Font</div>`:J}
      <input type="text" placeholder="Search, or type any Google Font name" .value=${this._fontQuery}
        @input=${e=>this._fontQuery=e.target.value}
        @keydown=${e=>"Enter"===e.key&&this._fontQuery.trim()&&this._font(this._fontQuery.trim())} />
      <div class="font-list">
        <button class="font-item" @click=${()=>this._font("")}>Default font</button>
        ${t.map(e=>W`<button class="font-item" style="font-family:'${e}'" @click=${()=>this._font(e)}>${e}</button>`)}
        ${this._fontQuery.trim()&&!t.some(t=>t.toLowerCase()===e)?W`<button class="font-item" style="font-family:'${this._fontQuery.trim()}'" @click=${()=>this._font(this._fontQuery.trim())}>Use “${this._fontQuery.trim()}”</button>`:J}
      </div>
      <div class="muted">Google Fonts load from the internet on each device.</div>
    </div>`}render(){const e=e=>e.preventDefault(),t=(t,i,s,o="")=>W`<button class="tb ${o}" title=${i} @mousedown=${e} @click=${s}>${t}</button>`,i=!!this.baseColor&&ge(ue(this.baseColor)??[0,0,0,1])>.6;return W`
      <div class="toolbar">
        ${t("B","Bold",()=>this._cmd("bold"),"b")}
        ${t("I","Italic",()=>this._cmd("italic"),"i")}
        ${t("U","Underline",()=>this._cmd("underline"),"u")}
        ${t("S","Strikethrough",()=>this._cmd("strikeThrough"),"s")}
        <span class="sep"></span>
        <button class="tb font-btn" title="Font" @mousedown=${e} @click=${()=>{this._fonts=!this._fonts,this._fonts&&Si(xi)}}>Font ▾</button>
        <select class="tb" title="Size" @change=${e=>{const t=Number(e.target.value);e.target.value="",t&&this._fontSize(t)}}><option value="">Size</option>${Ji.map(e=>W`<option value=${e}>${e}px</option>`)}</select>
        <label class="tb colour" title="Colour" @mousedown=${()=>this._saveRange()}>A<input type="color"
          @input=${e=>this._cmd("foreColor",e.target.value)} /></label>
        <span class="sep"></span>
        ${t("⟸","Align the paragraph left",()=>this._align("left"))}
        ${t("≡","Centre the paragraph",()=>this._align("center"))}
        ${t("⟹","Align the paragraph right",()=>this._align("right"))}
        <span class="sep"></span>
        ${t("＋ Value","Insert a value from an entity",()=>this._openBlock(),"value")}
        ${t("⌫","Clear formatting",()=>this._cmd("removeFormat"))}
        <button class="tb src ${this._source?"on":""}" title="Edit the source" @click=${()=>{this._source=!this._source,this._last=void 0}}>&lt;/&gt;</button>
      </div>
      ${this._source?W`<textarea class="source" rows="5" .value=${this.content??""}
            @input=${e=>this.dispatchEvent(new CustomEvent("content-changed",{detail:e.target.value}))}></textarea>`:W`<div class="rt ${i?"dark":""}" contenteditable="true" spellcheck="false"
            style=${this.inline?`${this.textCss};${this.boxStyle}`:this.baseFont?`font-family:${this.baseFont}`:""}
            @input=${this._changed} @blur=${()=>this._emit()} @keyup=${this._saveRange} @mouseup=${this._saveRange}
            @click=${e=>{const t=e.target.closest?.(".chip");t&&this._openBlock(t)}}></div>`}
      ${this.inline&&(this._fonts||this._block)?W`<div class="dlg-back" @mousedown=${e=>{e.preventDefault(),this.closePopup()}}></div>`:J}
      ${this._fonts?this._renderFonts():J}
      ${this._block?this._renderBlockMenu():J}
    `}}function Yi(e){const t=e.card;if(!t)return;for(const e of["camera_image","camera_entity","entity"]){const i=t[e];if("string"==typeof i&&i.startsWith("camera."))return i}const i=String(t.type??"");if(/webrtc|frigate|advanced-camera|camera/i.test(i)){const e=t.cameras?.[0]?.camera_entity;if(e)return e;if("string"==typeof t.entity)return t.entity}}function Gi(e){const t=e.trim();return/^[\w-]+$/.test(t)||/^rtsps?:\/\//i.test(t)}function Ki(e){const t=e.trim();if(/^[\w-]{11}$/.test(t))return t;const i=/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/.exec(t);return i?.[1]}function Xi(e){if(e.source)return e.source;const t=e.url??"";return Ki(t)&&/youtu/.test(t)?"youtube":e.entity?.startsWith("camera.")?"camera":"url"}Vi.properties={content:{attribute:!1},hass:{attribute:!1},entityIds:{attribute:!1},baseFont:{attribute:!1},baseColor:{attribute:!1},inline:{type:Boolean,reflect:!0},boxStyle:{attribute:!1},textCss:{attribute:!1},selectAll:{attribute:!1},_source:{state:!0},_block:{state:!0},_fonts:{state:!0},_fontQuery:{state:!0}},Vi.styles=a`
    :host {
      display: block;
      position: relative;
    }
    .toolbar {
      display: flex;
      flex-wrap: wrap;
      gap: 3px;
      align-items: center;
      margin-bottom: 4px;
    }
    .tb {
      min-width: 28px;
      height: 28px;
      padding: 0 6px;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 5px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #222);
      cursor: pointer;
      font: inherit;
      font-size: 13px;
      box-sizing: border-box;
    }
    /* On the canvas: the box is the layer itself; the toolbar floats above it. */
    :host([inline]) .toolbar {
      position: absolute;
      bottom: 100%;
      left: 0;
      margin-bottom: 10px;
      flex-wrap: nowrap;
      padding: 4px;
      border-radius: 10px;
      background: #2b2b2b;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
      white-space: nowrap;
      z-index: 2;
    }
    :host([inline]) .tb {
      background: #3a3a3a;
      border-color: #4a4a4a;
      color: #eee;
    }
    :host([inline]) .tb.value {
      background: #0d47a1;
      border-color: #1976d2;
      color: #fff;
    }
    :host([inline]) .sep {
      background: #555;
    }
    :host([inline]) .rt {
      position: absolute;
      min-height: 0;
      max-height: none;
      overflow: visible;
      border: none;
      border-radius: 0;
      padding: 0;
      background: transparent;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      outline: 1px dashed rgba(3, 169, 244, 0.9);
      outline-offset: 2px;
      caret-color: #03a9f4;
    }
    :host([inline]) .rt:focus {
      border: none;
    }
    /* On the canvas, the value and font windows are dialogs in the middle of the screen, never off it. */
    :host([inline]) .pop {
      position: fixed;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      width: min(420px, 92vw);
      max-height: 84vh;
      overflow: auto;
      margin: 0;
      padding: 16px;
      z-index: 11;
      box-sizing: border-box;
      background: #2b2b2b;
      color: #e0e0e0;
      border-color: #444;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6);
    }
    :host([inline]) .pop input,
    :host([inline]) .pop select {
      background: #1f1f1f;
      color: #e0e0e0;
      border: 1px solid #444;
      border-radius: 6px;
    }
    :host([inline]) .pop option {
      background: #1f1f1f;
      color: #e0e0e0;
    }
    :host([inline]) .pop button:not(.primary):not(.font-item) {
      background: #3a3a3a;
      color: #e0e0e0;
      border: 1px solid #4a4a4a;
      border-radius: 5px;
    }
    .dlg-back {
      position: fixed;
      inset: 0;
      z-index: 10;
      background: rgba(0, 0, 0, 0.35);
    }
    .dlg-title {
      font-weight: 600;
      font-size: 15px;
      margin-bottom: 4px;
    }
    :host([inline]) .source {
      position: absolute;
      top: 0;
      left: 0;
      width: 320px;
    }
    .tb.b { font-weight: 700; }
    .tb.i { font-style: italic; }
    .tb.u { text-decoration: underline; }
    .tb.s { text-decoration: line-through; }
    .tb.value { background: #e3f2fd; border-color: #90caf9; color: #0d47a1; }
    .tb.on { background: #e3f2fd; color: #0d47a1; }
    select.tb option { background: var(--card-background-color, #fff); color: var(--primary-text-color, #222); }
    .colour {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      font-weight: 700;
    }
    .colour input {
      width: 18px;
      height: 18px;
      padding: 0;
      border: none;
      background: none;
    }
    .sep {
      width: 1px;
      height: 20px;
      background: var(--divider-color, #ccc);
      margin: 0 2px;
    }
    .rt {
      min-height: 80px;
      max-height: 320px;
      overflow: auto;
      padding: 8px 10px;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 6px;
      background: #fff;
      color: #222;
      font-size: 16px;
      line-height: 1.35;
      outline: none;
      white-space: pre-wrap;
    }
    .rt.dark {
      background: #2b2b2b;
      color: #f5f5f5;
    }
    .rt:focus {
      border-color: var(--primary-color, #03a9f4);
    }
    .chip {
      display: inline;
      padding: 0 3px;
      border-radius: 4px;
      background: rgba(30, 136, 229, 0.18);
      box-shadow: inset 0 0 0 1px rgba(30, 136, 229, 0.7);
      cursor: pointer;
      user-select: none;
      white-space: nowrap;
    }
    .chip::before {
      content: "⚡";
      font-size: 0.7em;
      margin-right: 1px;
      opacity: 0.7;
    }
    .source {
      width: 100%;
      box-sizing: border-box;
      font-family: monospace;
      font-size: 12px;
    }
    .pop {
      margin-top: 6px;
      border: 1px solid var(--divider-color, #ccc);
      display: grid;
      gap: 6px;
      padding: 10px;
      border-radius: 8px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #222);
      box-shadow: 0 8px 28px rgba(0, 0, 0, 0.3);
    }
    .pop label {
      display: grid;
      gap: 2px;
      font-size: 12px;
    }
    .pop label.check {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .pop input[type="text"],
    .pop input:not([type]),
    .pop select {
      padding: 5px;
      font: inherit;
    }
    .grid2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6px;
    }
    .row {
      display: flex;
      gap: 6px;
    }
    .row button {
      padding: 5px 12px;
      cursor: pointer;
    }
    .row .primary {
      background: var(--primary-color, #03a9f4);
      color: #fff;
      border: none;
      border-radius: 5px;
    }
    .muted {
      font-size: 12px;
      opacity: 0.7;
    }
    .fonts .font-list {
      max-height: 260px;
      overflow: auto;
      display: grid;
    }
    .font-item {
      text-align: left;
      padding: 6px 8px;
      font-size: 18px;
      border: none;
      background: none;
      cursor: pointer;
      color: inherit;
    }
    .font-item:hover {
      background: rgba(127, 127, 127, 0.15);
    }
  `,customElements.get("layer-card-rte")||customElements.define("layer-card-rte",Vi);let Zi=0;const Qi=new Map,es=new Map;class ts extends ce{constructor(){super(...arguments),this.config={},this.url="",this.playing=!0,this.still=!1,this._src="",this._paused=!1,this._error="",this._resolved="",this._chroma="lc-chroma-"+ ++Zi,this._visible=!0,this._box={w:0,h:0},this._live=!1,this._onTab=()=>{this._setLive(),this._sync()},this._ytReady=!1,this._ytBlocked=!1,this._ytTries=0,this._ytListen=()=>{window.clearInterval(this._ytHello),this._ytReady=!1;let e=0;const t=()=>{if(this._ytReady||++e>60)return window.clearInterval(this._ytHello);this._frame?.contentWindow?.postMessage(JSON.stringify({event:"listening",id:this._chroma}),"*")};t(),this._ytHello=window.setInterval(t,250)},this._onMessage=e=>{const t=this._frame;if(!t||!this._yt||e.source!==t.contentWindow)return;let i;try{i="string"==typeof e.data?JSON.parse(e.data):e.data}catch{return}if(!i)return;this._ytReady||(this._ytReady=!0,window.clearInterval(this._ytHello),this._ytPlaying=void 0,this._sync());const s=i.info;if("onError"===i.event)return this._ytError=Number(s),void this.requestUpdate();const o="number"==typeof s&&"onStateChange"===i.event?s:"object"==typeof s?s?.playerState:void 0;"number"==typeof o&&o!==this._ytState&&(this._ytState=o);const a="object"==typeof s?s?.currentTime:void 0;"number"==typeof a&&(this._ytBlocked&&void 0!==this._ytT&&a!==this._ytT&&1===this._ytState&&(this._ytTries=0,this._setBlocked(!1)),this._ytT=a,es.set(this._yt.id,{t:a,at:performance.now()}))},this._time=()=>{const e=this._video;if(!e)return;this._remember();const t=Number(this.config.start)||0,i=Number(this.config.end)||0;i>t&&e.currentTime>=i&&(!1===this.config.loop?e.pause():e.currentTime=t)},this._tap=e=>{"toggle"===this.config.tap&&(e.stopPropagation(),this._paused=!this._paused)}}_setLive(){!!this.config?.keep_streaming||this._visible&&"hidden"!==document.visibilityState?(window.clearTimeout(this._liveTimer),this._liveTimer=void 0,this._live||void 0!==this._startTimer||(this._startTimer=window.setTimeout(()=>{this._startTimer=void 0,this._live=!0,this.requestUpdate()},250))):void 0!==this._startTimer?(window.clearTimeout(this._startTimer),this._startTimer=void 0):this._live&&void 0===this._liveTimer&&(this._liveTimer=window.setTimeout(()=>{this._liveTimer=void 0,this._live=!1,this.requestUpdate()},5e3))}connectedCallback(){super.connectedCallback(),this._io=new IntersectionObserver(([e])=>{this._visible=e.isIntersecting,this._setLive(),this._sync()}),document.addEventListener("visibilitychange",this._onTab),this.config?.keep_streaming&&this._setLive(),this._io.observe(this),window.addEventListener("message",this._onMessage),this._ro=new ResizeObserver(([e])=>{const t=Math.round(e.contentRect.width),i=Math.round(e.contentRect.height);if(t!==this._box.w||i!==this._box.h){this._box={w:t,h:i};const e=Xi(this.config);"youtube"!==e&&"webrtc"!==e||this.requestUpdate()}}),this._ro.observe(this),this._fitTimer=window.setInterval(()=>this._fitCamera(),1e3)}disconnectedCallback(){super.disconnectedCallback(),this._remember(),this._io?.disconnect(),this._ro?.disconnect(),window.removeEventListener("message",this._onMessage),window.clearInterval(this._fitTimer),window.clearInterval(this._ytHello),window.clearTimeout(this._ytWatch),this._ytBlocked&&this._setBlocked(!1),document.removeEventListener("visibilitychange",this._onTab),window.clearTimeout(this._liveTimer),window.clearTimeout(this._startTimer),this._liveTimer=this._startTimer=void 0}get _fit(){const e=this.config?.fit;return"contain"===e?"contain":"stretch"===e?"fill":"cover"}_fitCamera(){const e=Xi(this.config);if("camera"!==e&&"webrtc"!==e)return;const t=this._fit,i=this.config.position??"center",s=e=>{for(const o of Array.from(e.querySelectorAll("*"))){const e=o.tagName;if("VIDEO"===e||"IMG"===e){const s=o.style;s.objectFit===t&&s.objectPosition===i||(s.setProperty("width","100%","important"),s.setProperty("height","100%","important"),s.setProperty("max-height","none","important"),s.objectFit=t,s.objectPosition=i),"VIDEO"===e&&o.controls&&!this.config.controls&&(o.controls=!1)}else e.includes("-")&&(o.style.display="block",o.style.width="100%",o.style.height="100%");o.shadowRoot&&s(o.shadowRoot)}},o=this.renderRoot?.querySelector("ha-camera-stream, webrtc-camera");o?.shadowRoot&&s(o.shadowRoot),o&&"WEBRTC-CAMERA"===o.tagName&&s(o)}_rtcCard(e){const t=this.config,i={url:e,mode:t.mode||"webrtc,mse,hls,mjpeg",media:t.sound?"video,audio":"video",muted:!t.sound,ui:!!t.controls,background:!0,intersection:0},s=JSON.stringify(i);if(this._rtc?.key!==s){const e=document.createElement("webrtc-camera");try{e.setConfig?.(i)}catch(e){console.warn("layer-card: WebRTC Camera card refused",i,e)}e.style.cssText="display:block;width:100%;height:100%",this._rtc={key:s,el:e}}return this.hass&&this._rtc.el.hass!==this.hass&&(this._rtc.el.hass=this.hass),window.setTimeout(()=>this._fitCamera(),300),this._rtc.el}_frameStyle(){const{w:e,h:t}=this._box,i=this._fit;if(!e||!t||"contain"===i)return"";const s=16/9;if("cover"===i){const i=Math.max(e,t*s),o=Math.max(t,e/s);return`width:${i}px;height:${o}px;left:${(e-i)/2}px;top:${(t-o)/2}px;`}const o=Math.min(e,t*s),a=o/s;return`width:${o}px;height:${a}px;left:${(e-o)/2}px;top:${(t-a)/2}px;transform:scale(${e/o},${t/a});`}get _video(){return this.renderRoot?.querySelector("video")??null}willUpdate(e){if(e.has("url")||e.has("config")){const e=this.url||this.config.url||"";e.startsWith("media-source://")?e!==this._resolved&&(this._resolved=e,this._resolve(e)):this._src=e}}async _resolve(e){const t=this.hass;if(t?.callWS)try{const i=await t.callWS({type:"media_source/resolve_media",media_content_id:e,expires:86400});this._src=i.url,this._error=""}catch(t){this._error=`Can't open ${e.replace("media-source://media_source/","")}: ${t.message??t}`}else this._error="Home Assistant media needs Home Assistant"}updated(){this._setLive(),this._fitCamera();const e=this._video;if(!e)return this._sync();const t=this.config;e.playbackRate=Number(t.speed)>0?Number(t.speed):1,e.muted=!0!==t.sound,this._sync()}get _frame(){return this.renderRoot?.querySelector("iframe")??null}_ytCommand(e,t=[]){this._frame?.contentWindow?.postMessage(JSON.stringify({event:"command",func:e,args:t}),"*")}_ytCheck(){window.clearTimeout(this._ytWatch),this._yt&&this.playing&&this._visible&&!this._ytError&&(this._ytWatch=window.setTimeout(()=>{if(!this._yt||!this.playing||!this._visible||this._ytError)return;const e=1===this._ytState&&void 0!==this._ytT&&this._ytT!==this._ytLastT;this._ytLastT=this._ytT,e?(this._ytTries=0,this._setBlocked(!1)):(this._ytTries++,1===this._ytTries?(this._ytCommand("mute"),this._ytCommand("playVideo")):this._ytTries>=3&&this._setBlocked(!0)),this._ytCheck()},4e3))}_setBlocked(e){this._ytBlocked!==e&&(this._ytBlocked=e,this.requestUpdate(),this.dispatchEvent(new CustomEvent("lc-video-blocked",{detail:{blocked:e},bubbles:!0,composed:!0})))}_sync(){if(this._yt&&this._frame){const e=this.playing&&this._visible;e!==this._ytPlaying&&(this._ytPlaying=e,this._ytCommand(e?"playVideo":"pauseVideo"),this._ytTries=0,e?this._ytCheck():(window.clearTimeout(this._ytWatch),this._setBlocked(!1)))}const e=this._video;if(!e)return;const t=this.playing&&this._visible&&!this._paused;t&&e.paused?e.play().catch(()=>{}):t||e.paused||e.pause()}_remember(){const e=this._video;e&&this._src&&e.currentTime>0&&Qi.set(this._key,{t:e.currentTime,at:performance.now(),dur:e.duration||0,loop:e.loop||!1!==this.config?.loop})}get _key(){return(this._resolved||this._src).replace(/[?&]authSig=[^&]*/,"")}_resume(e){const t=Qi.get(this._key);if(!t||performance.now()-t.at>3e4)return!1;let i=t.t+(this.playing?(performance.now()-t.at)/1e3:0);const s=e.duration||t.dur;return s>0&&(i=t.loop?i%s:Math.min(i,s)),e.currentTime=i,!0}_chromaFilter(){const e=this.config.chroma;if(!e?.color||"none"===e.color)return J;const t=Math.max(1,Number(e.strength??4)),i=("blue"===e.color?`${-t/2} ${-t/2} ${t} 0`:"red"===e.color?`${t} ${-t/2} ${-t/2} 0`:`${-t/2} ${t} ${-t/2} 0`).split(" ").map(e=>String(-Number(e))).join(" ");return W`<svg class="defs" width="0" height="0" aria-hidden="true"><filter id=${this._chroma} color-interpolation-filters="sRGB">
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  ${i} 1" />
    </filter></svg>`}render(){const e=this.config,t="contain"===e.fit?"contain":"stretch"===e.fit?"fill":"cover",i=Xi(e),s=e.chroma?.color&&"none"!==e.chroma.color?`filter:url(#${this._chroma});`:"";if(this._error)return W`<div class="msg">${this._error}</div>`;if("youtube"===i){const t=Ki(this.url||e.url||"");if(!t)return W`<div class="msg">Paste a YouTube link</div>`;const i=`${t}|${e.sound}|${e.controls}|${e.loop}|${e.start}|${e.end}`;if(this._yt?.base!==i){const s=es.get(t),o=s&&performance.now()-s.at<3e4?Math.floor(s.t+(performance.now()-s.at)/1e3):0,a=Math.max(o,Math.floor(Number(e.start)||0)),n=new URLSearchParams({autoplay:"1",mute:e.sound?"0":"1",controls:e.controls?"1":"0",playsinline:"1",rel:"0",modestbranding:"1",enablejsapi:"1",origin:location.origin,...!1!==e.loop?{loop:"1",playlist:t}:{},...a>0?{start:String(a)}:{},...Number(e.end)>0?{end:String(Math.floor(Number(e.end)))}:{}});this._yt={base:i,id:t,src:`https://www.youtube-nocookie.com/embed/${t}?${n}`},this._ytState=void 0,this._ytT=this._ytLastT=void 0,this._ytBlocked&&queueMicrotask(()=>this._setBlocked(!1)),this._ytError=void 0,this._ytTries=0}const s=this._ytError?101===this._ytError||150===this._ytError?"The video's owner doesn't allow it to play on other sites.":153===this._ytError?"YouTube refused to play it here (error 153).":`YouTube couldn't play this video (error ${this._ytError}).`:"";return W`<iframe class="frame" src=${this._yt.src} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" @load=${this._ytListen}
        allowfullscreen playsinline referrerpolicy="strict-origin-when-cross-origin"
        style="${this._frameStyle()}pointer-events:${e.controls||this._ytBlocked?"auto":"none"}"></iframe>
        ${s?W`<div class="msg yt-note">${s}</div>`:this._ytBlocked?W`<div class="yt-tap">▶ Tap the video to start it</div>`:J}`}if("webrtc"===i){const t=this.url||e.url||"";if(!t)return W`<div class="msg">Type a go2rtc stream name (such as driveway) or paste a stream page address</div>`;if(!this._live)return W``;if(Gi(t))return customElements.get("webrtc-camera")?W`${this._chromaFilter()}<div class="media rtc" style="${s}">${this._rtcCard(t.trim())}</div>`:W`<div class="msg">Stream names play through the WebRTC Camera card. Install it from HACS (AlexxIT/WebRTC), or paste a go2rtc stream page address.</div>`;const i=function(e){let t,i=e.trim();/^[a-z][a-z0-9+.-]*:\/\//i.test(i)||i.startsWith("/")||!/^[\w.-]+(:\d+)?(\/|$)/.test(i)||(i=`http://${i}`);try{t=new URL(i,"undefined"==typeof location?"http://homeassistant.local:8123/":location.href)}catch{return}if(t.origin!==("undefined"==typeof location?"http://homeassistant.local:8123":location.origin)||/^\/(local|api|hacsfiles|media)\//.test(t.pathname))return t.href}(t);return i?W`<iframe class="frame" src=${i} allow="autoplay; fullscreen" style="${this._frameStyle()}pointer-events:${e.controls?"auto":"none"}"></iframe>`:W`<div class="msg">That address opens Home Assistant itself. Use the go2rtc stream page, such as
          http://192.168.1.10:1984/stream.html?src=front&amp;mode=webrtc</div>`}if("camera"===i){const i=e.entity?this.hass?.states?.[e.entity]:void 0;if(!i)return W`<div class="msg">Pick a camera</div>`;if(!this._live)return W``;if(this.still||!this.playing||!customElements.get("ha-camera-stream")){const e=i.attributes?.entity_picture;return W`${this._chromaFilter()}<img class="media" src=${e??""} alt="" style="object-fit:${t};${s}" />`}return W`${this._chromaFilter()}<ha-camera-stream class="media cam" .hass=${this.hass} .stateObj=${i} .muted=${!e.sound} .controls=${!!e.controls}
        style="${s}" @playing=${()=>this._fitCamera()}></ha-camera-stream>`}return/^rtsps?:\/\//i.test(this._src)?W`<div class="msg">Browsers can't play rtsp:// links. Add the camera to Home Assistant (or go2rtc) and pick it as a camera.</div>`:this._src?W`${this._chromaFilter()}<video class="media" src=${this._src} poster=${e.poster??""} playsinline muted
      ?loop=${!1!==e.loop&&!(Number(e.end)>0)} ?controls=${!!e.controls} preload="auto"
      style="object-fit:${t};object-position:${e.position??"center"};${s}"
      @loadedmetadata=${t=>{const i=t.target;!this._resume(i)&&Number(e.start)>0&&(i.currentTime=Number(e.start)),this._sync()}}
      @timeupdate=${this._time} @ended=${()=>!1!==this.config.loop&&this._video&&(this._video.currentTime=Number(e.start)||0,this._sync())}
      @error=${()=>this._src.includes("authSig")&&this._resolved&&this._resolve(this._resolved)}
      @click=${this._tap}></video>`:W`<div class="msg">🎬</div>`}}ts.properties={config:{attribute:!1},hass:{attribute:!1},url:{},playing:{type:Boolean},still:{type:Boolean},_src:{state:!0},_paused:{state:!0},_error:{state:!0}},ts.styles=a`
    :host {
      display: block;
      position: relative;
      width: 100%;
      height: 100%;
      overflow: hidden;
    }
    .media,
    .frame {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      border: 0;
      display: block;
    }
    .cam {
      --video-max-height: 100%;
    }
    .yt-tap {
      position: absolute;
      left: 50%;
      bottom: 12%;
      translate: -50% 0;
      padding: 6px 14px;
      border-radius: 16px;
      background: rgba(0, 0, 0, 0.65);
      color: #fff;
      font: 500 14px var(--ha-font-family-body, sans-serif);
      pointer-events: none;
      white-space: nowrap;
    }
    .msg.yt-note {
      position: absolute;
      inset: auto 0 0 0;
      pointer-events: none;
    }
    .msg {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 8px;
      font-size: 13px;
      color: #fff;
      background: rgba(0, 0, 0, 0.45);
    }
    .defs {
      position: absolute;
      width: 0;
      height: 0;
    }
  `,customElements.get("layer-card-video")||customElements.define("layer-card-video",ts);const is=(e,t)=>Number.isFinite(Number(e))?Number(e):t;function ss(e,t,i){if(!t)return;const s=t.entity_id,o=s.split(".")[0],a=t.attributes??{},n=!["off","closed","idle","paused","standby","unavailable","unknown","locked"].includes(t.state),r=()=>{"media_player"===o?i("media_player","media_play_pause",{entity_id:s}):"cover"===o?i("cover","toggle",{entity_id:s}):"lock"===o?i("lock",n?"lock":"unlock",{entity_id:s}):i("homeassistant","toggle",{entity_id:s})},l={on:n,toggle:r},c=e.attribute;if("light"===o&&(!c||"brightness"===c))return{...l,value:n?Math.round(is(a.brightness,0)/255*100):0,min:0,max:100,step:e.step??1,unit:"%",set:e=>e<=0?i("light","turn_off",{entity_id:s}):i("light","turn_on",{entity_id:s,brightness_pct:Math.round(e)})};if("fan"===o&&(!c||"percentage"===c))return{...l,value:n?is(a.percentage,0):0,min:0,max:100,step:e.step??is(a.percentage_step,1),unit:"%",set:e=>i("fan","set_percentage",{entity_id:s,percentage:Math.round(e)})};if("cover"===o&&(!c||"current_position"===c||"position"===c))return{...l,value:is(a.current_position,n?100:0),min:0,max:100,step:e.step??1,unit:"%",set:e=>i("cover","set_cover_position",{entity_id:s,position:Math.round(e)})};if("media_player"===o&&(!c||"volume_level"===c))return{...l,value:Math.round(100*is(a.volume_level,0)),min:0,max:100,step:e.step??1,unit:"%",set:e=>i("media_player","volume_set",{entity_id:s,volume_level:Math.round(e)/100})};if(!("climate"!==o&&"water_heater"!==o||c&&"temperature"!==c)){const t=a.temperature_unit??"°";return{...l,value:is(a.temperature,is(a.min_temp,16)),min:e.min??is(a.min_temp,7),max:e.max??is(a.max_temp,35),step:e.step??is(a.target_temp_step,.5),unit:t,set:e=>i(o,"set_temperature",{entity_id:s,temperature:e})}}return"input_number"===o||"number"===o?{...l,value:is(t.state,0),min:e.min??is(a.min,0),max:e.max??is(a.max,100),step:e.step??is(a.step,1),unit:a.unit_of_measurement??"",set:e=>i(o,"set_value",{entity_id:s,value:e})}:"sensor"===o||"counter"===o||"input_text"===o&&Number.isFinite(Number(t.state))?{...l,value:is(t.state,0),min:e.min??0,max:e.max??("battery"===a.device_class||a.unit_of_measurement,100),step:e.step??1,unit:a.unit_of_measurement??"",set:()=>{}}:c&&c in a&&Number.isFinite(Number(a[c]))?{...l,value:is(a[c],0),min:e.min??0,max:e.max??100,step:e.step??1,unit:"",set:()=>{}}:{...l,value:n?1:0,min:0,max:1,step:1,unit:"",set:e=>Boolean(e)!==n?r():void 0}}const os={slider:[["classic","Classic"],["pill","Pill"],["flat","Flat"],["neon","Neon"],["line","Line"]],knob:[["arc","Arc"],["ring","Ring"],["dial","Dial"],["segments","Segments"],["neon","Neon"]],toggle:[["switch","Switch"],["ios","iOS"],["square","Square"],["label","Label"],["checkbox","Checkbox"],["neon","Neon"]],button:[["round","Round"],["pill","Pill"],["square","Square"],["glass","Glass"],["neon","Neon"],["flat","Flat"]],stepper:[["pill","Pill"],["buttons","Buttons"],["minimal","Minimal"]],select:[["pill","Pill"],["tabs","Tabs"],["chips","Chips"],["dropdown","Dropdown"]],gauge:[["bar","Bar"],["ring","Ring"],["speedometer","Speedometer"],["battery","Battery"]]};function as(e,t,i){if(!t)return;const s=t.entity_id,o=s.split(".")[0],a=t.attributes??{},n=e=>Array.isArray(e)?e.map(String):[];let r=[],l=t.state,c=()=>{};return"input_select"===o||"select"===o?(r=n(a.options),c=e=>i(o,"select_option",{entity_id:s,option:e})):"climate"===o?(r=n(a.hvac_modes),c=e=>i("climate","set_hvac_mode",{entity_id:s,hvac_mode:e})):"fan"===o?(r=n(a.preset_modes),l=String(a.preset_mode??""),c=e=>i("fan","set_preset_mode",{entity_id:s,preset_mode:e})):"media_player"===o?(r=n(a.source_list),l=String(a.source??""),c=e=>i("media_player","select_source",{entity_id:s,source:e})):"light"===o?(r=n(a.effect_list),l=String(a.effect??""),c=e=>i("light","turn_on",{entity_id:s,effect:e})):"humidifier"===o?(r=n(a.available_modes),l=String(a.mode??""),c=e=>i("humidifier","set_mode",{entity_id:s,mode:e})):"water_heater"===o&&(r=n(a.operation_list),l=String(a.operation_mode??t.state),c=e=>i("water_heater","set_operation_mode",{entity_id:s,operation_mode:e})),e.options?.length&&(r=e.options.filter(e=>r.includes(e)||!r.length)),{options:r,current:l,pick:c}}const ns=e=>e?e.charAt(0).toUpperCase()+e.slice(1).replace(/_/g," "):e;class rs extends ce{constructor(){super(...arguments),this.editing=!1,this._lastSend=0,this._call=(e,t,i)=>{const s=this.hass;s?.callService?.(e,t,i)},this._down=e=>{if(this.editing||0!==e.button)return;const t=this._target;t&&(e.stopPropagation(),"toggle"!==this.config.type?(e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),this._pointer=e.pointerId,this._drag=this._valueAt(this._fraction(e),t),this._send(this._drag)):t.toggle())},this._move=e=>{if(this._pointer!==e.pointerId||void 0===this._drag)return;if("mouse"===e.pointerType&&!(1&e.buttons))return this._up(e);const t=this._target;if(!t)return;const i=this._valueAt(this._fraction(e),t);i!==this._drag&&(this._drag=i,this._send(i))},this._wheel=e=>{if(this.editing||void 0!==this._pointer)return;const t=this._target;if(!t)return;const i=Math.abs(e.deltaY)>=Math.abs(e.deltaX)?-e.deltaY:e.deltaX;i&&(e.preventDefault(),e.stopPropagation(),this._nudge(Math.sign(i),"stepper"===this.config.type?void 0:Math.max(t.step||1,(t.max-t.min)/50)))},this._up=e=>{if(void 0===this._pointer||this._pointer!==e.pointerId)return;if(this._pointer=void 0,void 0===this._drag)return;this._send(this._pending??this._drag,!0);const t=this._drag;window.setTimeout(()=>{this._drag===t&&(this._drag=void 0)},1500)},this._key=e=>{if(this.editing)return;const t=this._target;if(!t)return;if("toggle"===this.config.type)return void(" "!==e.key&&"Enter"!==e.key||(e.preventDefault(),e.stopPropagation(),t.toggle()));const i=Math.max(t.step||1,(t.max-t.min)/10),s="stepper"===this.config.type?void 0:Math.max(t.step||1,(t.max-t.min)/100);let o=!0;"ArrowUp"===e.key||"ArrowRight"===e.key?this._nudge(1,s):"ArrowDown"===e.key||"ArrowLeft"===e.key?this._nudge(-1,s):"PageUp"===e.key?this._nudge(1,i):"PageDown"===e.key?this._nudge(-1,i):"Home"===e.key?this._nudge(-1,t.max-t.min):"End"===e.key?this._nudge(1,t.max-t.min):o=!1,o&&(e.preventDefault(),e.stopPropagation())},this._stop=e=>{this.editing||e.stopPropagation()},this._press=e=>{if(this.editing)return;e.stopPropagation();const t=this.config;if("layer-card"===t.action?.action)return void this.dispatchEvent(new CustomEvent("lc-local-action",{detail:t.action,bubbles:!0,composed:!0}));if(t.action)return void this.dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:t.entity,tap_action:t.action},action:"tap"},bubbles:!0,composed:!0}));if(!t.entity)return;const i=t.entity.split(".")[0];"scene"===i||"script"===i?this._call(i,"turn_on",{entity_id:t.entity}):"button"===i||"input_button"===i?this._call(i,"press",{entity_id:t.entity}):"automation"===i?this._call("automation","trigger",{entity_id:t.entity}):this._target?.toggle()}}get _target(){return ss(this.config,this.hass?.states?.[this.config?.entity],this._call)}_fraction(e){const t=this.getBoundingClientRect(),i=this.config;if("knob"===i.type){const s=t.left+t.width/2,o=t.top+t.height/2,a=is(i.start_angle,225),n=is(i.sweep,270);let r=180*Math.atan2(e.clientX-s,-(e.clientY-o))/Math.PI;return r=(r-a+720)%360,r>n&&(r=r-n<(360-n)/2?n:0),r/n}return i.vertical?1-(e.clientY-t.top)/t.height:(e.clientX-t.left)/t.width}_valueAt(e,t){const i=t.min+Math.max(0,Math.min(1,e))*(t.max-t.min),s=t.step||1;return Math.round(Math.round(i/s)*s*1e3)/1e3}_send(e,t=!1){const i=this._target;if(!i)return;const s=performance.now();t||s-this._lastSend>250?(this._lastSend=s,this._pending=void 0,i.set(e)):this._pending=e}_nudge(e,t){const i=this._target;if(!i)return;const s=t??(i.step||1),o=this._drag??i.value,a=this._valueAt((o+e*s-i.min)/(i.max-i.min||1),i);a!==o&&(this._drag=a,this._send(a),window.clearTimeout(this._wheelTimer),this._wheelTimer=window.setTimeout(()=>{void 0!==this._pending&&this._send(this._pending,!0);const e=this._drag;window.setTimeout(()=>{this._drag===e&&void 0===this._pointer&&(this._drag=void 0)},1500)},300))}_name(){const e=this.config,t=this.hass?.states?.[e.entity];return e.text||String(t?.attributes?.friendly_name??e.entity??e.type)}_aria(e,t,i){return{tabindex:this.editing?"-1":"0",label:this._name(),min:String(e.min),max:String(e.max),now:String(Math.round(100*t)/100),text:i}}_icon(e){return e?e.startsWith("mdi:")||e.includes(":")&&!/\s/.test(e)&&customElements.get("ha-icon")?W`<ha-icon class="ic" .icon=${e}></ha-icon>`:W`<span class="ic">${e}</span>`:J}render(){const e=this.config;if(!e)return J;const t=this.hass?.states?.[e.entity],i=e.color??"var(--primary-color, #03a9f4)",s=e.track??"rgba(127,127,127,0.35)",o=e.thumb??"#fff",a=`--fill:${i};--track:${s};--thumb:${o}`,n=e.style??os[e.type]?.[0]?.[0]??"",r=!!e.icon_only,l=this._icon(e.icon);if("button"===e.type){if(!t&&!e.action)return W`<div class="msg">Pick an entity or an action</div>`;const i=!!t&&!["off","closed","idle","paused","standby","unavailable","unknown","locked","not_home"].includes(t.state)&&!/^(scene|script|button|input_button)\./.test(e.entity),s=e.text??(t?String(t.attributes?.friendly_name??e.entity):"");return W`<button class="hit btn s-${n} ${i?"on":""}" style=${a} @pointerdown=${this._stop} @click=${this._press}
        tabindex=${this.editing?"-1":"0"} aria-label=${r||!s?this._name():J} aria-pressed=${t&&!e.action&&/^(light|switch|fan|input_boolean|siren|humidifier)\./.test(e.entity)?i?"true":"false":J}>
        <span class="btn-in ${r?"io":""}">${this._icon(e.icon)}${s&&!r?W`<span class="tx">${s}</span>`:J}</span>
      </button>`}if("select"===e.type){const i=as(e,t,this._call);if(!i)return W`<div class="msg">${e.entity?`${e.entity} not found`:"Pick an entity"}</div>`;if(!i.options.length)return W`<div class="msg">${e.entity} has no options to pick from</div>`;const s=e=>!this.editing&&i.pick(e);return"dropdown"===n?W`<select class="hit dd" style=${a} ?disabled=${this.editing} @pointerdown=${this._stop} aria-label=${this._name()}
          @change=${e=>s(e.target.value)}>
          ${i.options.map(e=>W`<option value=${e} ?selected=${e===i.current}>${ns(e)}</option>`)}
        </select>`:W`<div class="hit seg s-${n}" style=${a} role="radiogroup" aria-label=${this._name()}>
        ${i.options.map(e=>W`<button class="opt ${e===i.current?"on":""}" role="radio" aria-checked=${e===i.current?"true":"false"} tabindex=${this.editing?"-1":"0"} @pointerdown=${this._stop} @click=${t=>{t.stopPropagation(),s(e)}}>${ns(e)}</button>`)}
      </div>`}const c=this._target;if(!c)return W`<div class="msg">${e.entity?`${e.entity} not found`:"Pick an entity"}</div>`;const d=this._drag??c.value,h=Math.max(0,Math.min(1,c.max>c.min?(d-c.min)/(c.max-c.min):0)),p=`${Math.round(10*d)/10}${c.unit}`,u={down:this._down,move:this._move,up:this._up};if("toggle"===e.type)return W`<div class="hit toggle s-${n} ${c.on?"on":""}" @pointerdown=${u.down} @keydown=${this._key}
          tabindex=${this.editing?"-1":"0"} aria-label=${this._name()}
          style=${a} role="switch" aria-checked=${c.on?"true":"false"}>
        ${"label"!==n||r?J:W`<span class="tl">${c.on?"ON":"OFF"}</span>`}
        ${"checkbox"===n?W`<div class="box">${r&&e.icon?l:c.on?"✓":""}</div>`:W`<div class="knobdot">${r?l:J}</div>`}
      </div>`;if("stepper"===e.type){const e=e=>t=>{t.stopPropagation(),this.editing||this._nudge(e)},[t,i]="minimal"===n?["‹","›"]:["−","+"],s=this._aria(c,d,p);return W`<div class="hit stepper s-${n}" style=${a} @pointerdown=${this._stop} @wheel=${this._wheel} @keydown=${this._key}
        role="spinbutton" tabindex=${s.tabindex} aria-label=${s.label} aria-valuemin=${s.min} aria-valuemax=${s.max} aria-valuenow=${s.now} aria-valuetext=${s.text}>
        <button class="sb" tabindex="-1" @click=${e(-1)} aria-label="Down">${t}</button>
        <span class="sv">${r?l:p}</span>
        <button class="sb" tabindex="-1" @click=${e(1)} aria-label="Up">${i}</button>
      </div>`}if("gauge"===e.type)return W`<div class="hit ro" role="meter" aria-label=${this._name()} aria-valuemin=${c.min} aria-valuemax=${c.max} aria-valuenow=${d} aria-valuetext=${p}>${this._gauge(n,h,p,a,i,s)}</div>`;const g=this._aria(c,d,p);if("knob"===e.type)return W`<div class="hit kb" role="slider" tabindex=${g.tabindex} aria-label=${g.label} aria-valuemin=${g.min} aria-valuemax=${g.max}
      aria-valuenow=${g.now} aria-valuetext=${g.text} @keydown=${this._key}>${this._knob(n,h,p,i,s,o,u)}</div>`;const m=r?e.icon?W`<span class="thumb-ic">${l}</span>`:J:e.label||"line"===n?W`<span class="tip">${p}</span>`:J,f=r?e.icon?W`<span class="inlabel">${l}</span>`:J:e.label?W`<span class="inlabel">${p}</span>`:J,v=Math.max(2,is(e.thickness,"pill"===n?40:"line"===n?2:8)),b=100*h+"%";return W`<div class="hit slider s-${n} ${e.vertical?"v":"h"}" style="${a};--t:${v}px;--k:${v>14?.75:"line"===n?6:2.2};--f:${b}"
        @pointerdown=${u.down} @pointermove=${u.move} @pointerup=${u.up} @pointercancel=${u.up} @lostpointercapture=${u.up} @wheel=${this._wheel}
        @keydown=${this._key} role="slider" tabindex=${g.tabindex} aria-label=${g.label} aria-valuemin=${g.min} aria-valuemax=${g.max}
        aria-valuenow=${g.now} aria-valuetext=${g.text} aria-orientation=${e.vertical?"vertical":"horizontal"}>
      <div class="track"><div class="bar"></div></div>
      ${"flat"===n||"pill"===n?J:W`<div class="thumb">${m}</div>`}
      ${"pill"===n||"flat"===n?f:J}
    </div>`}_valOrIcon(e,t,i,s,o){const a=this.config;return a.icon_only?a.icon?H`<foreignObject x=${t-o/2} y=${i-o/2} width=${o} height=${o}><div class="fo" style="--s:${o}">${this._icon(a.icon)}</div></foreignObject>`:J:!1!==a.label?H`<text x=${t} y=${i} text-anchor="middle" dominant-baseline="central" class="val ${s}">${e}</text>`:J}_inl(e){const t=this.config;return t.icon_only?t.icon?W`<span class="inlabel">${this._icon(t.icon)}</span>`:J:!1!==t.label?W`<span class="inlabel">${e}</span>`:J}_arc(e,t,i){const s=t=>{const i=(t-90)*Math.PI/180;return[50+e*Math.cos(i),50+e*Math.sin(i)]},[o,a]=s(t),[n,r]=s(i);return`M ${o} ${a} A ${e} ${e} 0 ${i-t>180?1:0} 1 ${n} ${r}`}_knob(e,t,i,s,o,a,n){const r=this.config,l="ring"===e,c=l?0:is(r.start_angle,225),d=l?359.9:is(r.sweep,270),h=Math.max(2,is(r.thickness,l?6:10)),p=50-h/2-("neon"===e?4:1),u=c+d*t,g=(u-90)*Math.PI/180,[m,f]=[50+p*Math.cos(g),50+p*Math.sin(g)],v="segments"===e?"3 2.2":"",b="segments"===e?"butt":"round";let y;if("dial"===e){const e=Array.from({length:11},(e,i)=>{const a=(c+d*i/10-90)*Math.PI/180;return H`<line x1=${50+44*Math.cos(a)} y1=${50+44*Math.sin(a)} x2=${50+38*Math.cos(a)} y2=${50+38*Math.sin(a)} stroke=${i/10<=t?s:o} stroke-width="2" stroke-linecap="round" />`});y=H`<circle cx="50" cy="50" r="34" fill=${a} stroke="rgba(0,0,0,0.15)" stroke-width="1" />
        ${e}
        <line x1="50" y1="50" x2=${50+26*Math.cos(g)} y2=${50+26*Math.sin(g)} stroke=${s} stroke-width="4" stroke-linecap="round" />
        <circle cx="50" cy="50" r="4" fill=${s} />
        ${this._valOrIcon(i,50,92,"small",14)}`}else y=H`<path d=${this._arc(p,c,c+d-.01)} fill="none" stroke=${o} stroke-width=${h} stroke-linecap=${b} stroke-dasharray=${v} />
        ${t>.001?H`<path class=${"neon"===e?"glow":""} d=${this._arc(p,c,u)} fill="none" stroke=${s} stroke-width=${h} stroke-linecap=${b} stroke-dasharray=${v} />`:J}
        ${l||"segments"===e?J:H`<circle cx=${m} cy=${f} r=${.62*h} fill=${a} stroke="rgba(0,0,0,0.25)" stroke-width="0.6" />`}
        ${this._valOrIcon(i,50,50,l?"big":"",34)}`;return W`<svg class="hit" viewBox="0 0 100 100" style="--fill:${s}" @pointerdown=${n.down} @pointermove=${n.move} @pointerup=${n.up} @pointercancel=${n.up} @lostpointercapture=${n.up} @wheel=${this._wheel}>${y}</svg>`}_gauge(e,t,i,s,o,a){const n=this.config;if("ring"===e||"speedometer"===e){const s="speedometer"===e,r=s?270:0,l=s?180:359.9,c=Math.max(2,is(n.thickness,s?12:8)),d=50-c/2-1,h=r+l*t,p=(h-90)*Math.PI/180;return W`<svg class="hit ro" viewBox=${s?"0 0 100 66":"0 0 100 100"}>
        ${H`<path d=${this._arc(d,r,r+l-.01)} fill="none" stroke=${a} stroke-width=${c} stroke-linecap=${s?"butt":"round"} />
          ${t>.001?H`<path d=${this._arc(d,r,h)} fill="none" stroke=${o} stroke-width=${c} stroke-linecap=${s?"butt":"round"} />`:J}
          ${s?H`<line x1="50" y1="50" x2=${50+(d-c)*Math.cos(p)} y2=${50+(d-c)*Math.sin(p)} stroke="currentColor" stroke-width="2.5" stroke-linecap="round" /><circle cx="50" cy="50" r="3.5" fill="currentColor" />`:J}
          ${this._valOrIcon(i,50,s?59:50,s?"small":"big",s?16:34)}`}
      </svg>`}if("battery"===e){const e=n.color?o:t<.2?"#e53935":t<.5?"#fb8c00":"#43a047";return W`<div class="hit ro battery" style=${s}>
        <div class="cell"><div class="level" style="width:${100*t}%;background:${e}"></div>${this._inl(i)}</div>
        <div class="nub"></div>
      </div>`}return W`<div class="hit ro slider s-flat ${n.vertical?"v":"h"}" style="${s};--t:100%;--f:${100*t}%">
      <div class="track"><div class="bar"></div></div>${this._inl(i)}
    </div>`}}rs.properties={config:{attribute:!1},hass:{attribute:!1},editing:{type:Boolean},_drag:{state:!0}},rs.styles=a`
    :host {
      display: block;
      position: absolute;
      inset: 0;
      touch-action: none;
      user-select: none;
      color: inherit;
      container-type: size;
    }
    .hit:focus-visible,
    .opt:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
    .hit.kb {
      cursor: default;
    }
    .hit {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      cursor: pointer;
      box-sizing: border-box;
    }
    .ro {
      cursor: default;
      pointer-events: none;
    }
    .msg {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      font-size: 12px;
      opacity: 0.7;
    }
    .val {
      font-size: 16px;
      font-weight: 600;
      fill: currentColor;
    }
    .val.big {
      font-size: 22px;
    }
    .val.small {
      font-size: 11px;
    }
    .glow {
      filter: drop-shadow(0 0 3px var(--fill)) drop-shadow(0 0 6px var(--fill));
    }
    /* sliders */
    .slider .track {
      position: absolute;
      background: var(--track);
      border-radius: var(--t);
      overflow: hidden;
    }
    .slider .bar {
      position: absolute;
      background: var(--fill);
    }
    .slider.h .track {
      left: 0;
      right: 0;
      top: calc(50% - var(--t) / 2);
      height: var(--t);
    }
    .slider.h .bar {
      left: 0;
      top: 0;
      bottom: 0;
      width: var(--f);
    }
    .slider.v .track {
      top: 0;
      bottom: 0;
      left: calc(50% - var(--t) / 2);
      width: var(--t);
    }
    .slider.v .bar {
      left: 0;
      right: 0;
      bottom: 0;
      height: var(--f);
    }
    .thumb {
      position: absolute;
      /* Thin tracks get a bigger round handle; thick ones a handle inside the track. */
      width: calc(var(--t) * var(--k, 2.2));
      height: calc(var(--t) * var(--k, 2.2));
      border-radius: 50%;
      background: var(--thumb);
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
      translate: -50% -50%;
    }
    .slider.h .thumb {
      left: var(--f);
      top: 50%;
    }
    .slider.v .thumb {
      left: 50%;
      top: calc(100% - var(--f));
    }
    .slider.s-pill.h .track {
      top: 0;
      height: 100%;
      border-radius: min(999px, 50cqh);
    }
    .slider.s-pill.v .track {
      left: 0;
      width: 100%;
      border-radius: min(999px, 50cqw);
    }
    .slider.s-pill .bar {
      border-radius: inherit;
    }
    .slider.s-pill.h .bar {
      min-width: 100cqh;
    }
    .slider.s-pill.v .bar {
      min-height: 100cqw;
    }
    .slider.s-flat .track {
      border-radius: 0;
    }
    .slider.s-flat.h .track {
      top: 0;
      height: 100%;
    }
    .slider.s-flat.v .track {
      left: 0;
      width: 100%;
    }
    .slider.s-neon .bar {
      box-shadow: 0 0 6px var(--fill), 0 0 14px var(--fill);
    }
    .slider.s-neon .track {
      overflow: visible;
    }
    .slider.s-neon .thumb {
      box-shadow: 0 0 8px var(--fill);
    }
    .slider.s-line .thumb {
      width: 12px;
      height: 12px;
    }
    .inlabel {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      font-size: clamp(10px, 40cqh, 22px);
      pointer-events: none;
    }
    .fo {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: currentColor;
      font-size: calc(var(--s) * 0.7px);
      --mdc-icon-size: calc(var(--s) * 0.8px);
      pointer-events: none;
    }
    .knobdot,
    .box {
      display: flex;
      align-items: center;
      justify-content: center;
      container-type: size;
      overflow: hidden;
    }
    .knobdot .ic,
    .box .ic {
      color: var(--fill);
      font-size: 58cqmin;
      line-height: 1;
      --mdc-icon-size: 70cqmin;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .thumb {
      container-type: size;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .thumb-ic {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 80%;
      height: 80%;
      color: var(--fill);
      --mdc-icon-size: 75cqmin;
      font-size: 62cqmin;
      line-height: 1;
      pointer-events: none;
    }
    .inlabel .ic {
      --mdc-icon-size: 1.4em;
    }
    .btn-in.io .ic {
      font-size: 1.6em;
      --mdc-icon-size: 1.6em;
    }
    .tip {
      position: absolute;
      bottom: 120%;
      left: 50%;
      translate: -50% 0;
      font-size: 12px;
      white-space: nowrap;
      padding: 1px 5px;
      border-radius: 4px;
      background: rgba(0, 0, 0, 0.6);
      color: #fff;
    }
    /* toggles */
    .toggle {
      border-radius: 999px;
      background: var(--track);
      transition: background 0.2s, box-shadow 0.2s;
    }
    .toggle.on {
      background: var(--fill);
    }
    .knobdot {
      position: absolute;
      top: 8%;
      bottom: 8%;
      aspect-ratio: 1;
      left: 4%;
      border-radius: 50%;
      background: var(--thumb);
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
      transition: left 0.2s, translate 0.2s;
    }
    .toggle.on .knobdot {
      left: 96%;
      translate: -100% 0;
    }
    .toggle.s-ios .knobdot {
      top: 4%;
      bottom: 4%;
      left: 2%;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);
    }
    .toggle.s-ios.on .knobdot {
      left: 98%;
    }
    .toggle.s-ios.on {
      background: var(--fill, #34c759);
    }
    .toggle.s-square,
    .toggle.s-square .knobdot {
      border-radius: 6px;
    }
    .toggle.s-neon.on {
      box-shadow: 0 0 8px var(--fill), 0 0 18px var(--fill);
    }
    .tl {
      position: absolute;
      top: 0;
      bottom: 0;
      display: flex;
      align-items: center;
      font-weight: 700;
      font-size: clamp(8px, 38cqh, 18px);
      color: #fff;
      right: 12%;
    }
    .toggle.on .tl {
      right: auto;
      left: 12%;
    }
    .toggle.s-checkbox {
      background: none;
      border-radius: 0;
    }
    .box {
      position: absolute;
      height: min(100cqh, 100cqw);
      aspect-ratio: 1;
      left: 50%;
      top: 50%;
      translate: -50% -50%;
      box-sizing: border-box;
      border: 2px solid var(--track);
      border-radius: 18%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: min(70cqh, 70cqw);
      font-weight: 700;
      color: #fff;
      transition: background 0.2s;
    }
    .toggle.on .box {
      background: var(--fill);
      border-color: var(--fill);
    }
    /* buttons */
    .btn {
      font: inherit;
      color: inherit;
      border: none;
      padding: 0;
      background: var(--track);
      border-radius: 14px;
      transition: background 0.2s, box-shadow 0.2s, transform 0.1s;
    }
    .btn:active {
      transform: scale(0.95);
    }
    .btn.on {
      background: var(--fill);
    }
    .btn-in {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.4em;
      width: 100%;
      height: 100%;
      font-size: clamp(10px, 30cqh, 24px);
      font-weight: 600;
    }
    .btn .ic {
      font-size: 1.3em;
      --mdc-icon-size: 1.3em;
      line-height: 1;
    }
    .btn.s-round {
      width: min(100cqw, 100cqh);
      height: min(100cqw, 100cqh);
      left: 50%;
      top: 50%;
      translate: -50% -50%;
      border-radius: 50%;
    }
    .btn.s-pill {
      border-radius: 999px;
    }
    .btn.s-square {
      border-radius: 6px;
    }
    .btn.s-glass {
      background: rgba(255, 255, 255, 0.15);
      border: 1px solid rgba(255, 255, 255, 0.35);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
    }
    .btn.s-glass.on {
      background: color-mix(in srgb, var(--fill) 55%, transparent);
    }
    .btn.s-neon {
      background: transparent;
      border: 2px solid var(--fill);
      color: var(--fill);
    }
    .btn.s-neon.on {
      box-shadow: 0 0 8px var(--fill), 0 0 18px var(--fill), inset 0 0 8px var(--fill);
    }
    .btn.s-flat {
      background: transparent;
    }
    .btn.s-flat.on {
      color: var(--fill);
    }
    /* steppers */
    .stepper {
      display: flex;
      align-items: center;
      justify-content: space-between;
      cursor: default;
    }
    .sb {
      font: inherit;
      color: inherit;
      border: none;
      background: transparent;
      cursor: pointer;
      height: 100%;
      aspect-ratio: 1;
      font-size: clamp(12px, 50cqh, 32px);
      font-weight: 600;
      line-height: 1;
      padding: 0;
    }
    .sv {
      flex: 1;
      text-align: center;
      font-weight: 600;
      font-size: clamp(10px, 40cqh, 26px);
      white-space: nowrap;
    }
    .stepper.s-pill {
      background: var(--track);
      border-radius: 999px;
    }
    .stepper.s-pill .sb:active,
    .stepper.s-buttons .sb:active {
      background: var(--fill);
    }
    .stepper.s-pill .sb {
      border-radius: 999px;
    }
    .stepper.s-buttons .sb {
      background: var(--track);
      border-radius: 50%;
    }
    /* choices */
    .seg {
      display: flex;
      align-items: stretch;
      cursor: default;
    }
    .opt {
      flex: 1;
      font: inherit;
      color: inherit;
      border: none;
      background: transparent;
      cursor: pointer;
      font-size: clamp(9px, 32cqh, 16px);
      font-weight: 500;
      padding: 0 4px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      transition: background 0.2s, color 0.2s;
    }
    .seg.s-pill {
      background: var(--track);
      border-radius: 999px;
      padding: 3px;
    }
    .seg.s-pill .opt {
      border-radius: 999px;
    }
    .seg.s-pill .opt.on,
    .seg.s-chips .opt.on {
      background: var(--fill);
      color: #fff;
    }
    .seg.s-tabs .opt {
      border-bottom: 2px solid var(--track);
    }
    .seg.s-tabs .opt.on {
      border-bottom: 3px solid var(--fill);
      font-weight: 700;
    }
    .seg.s-chips {
      gap: 6px;
    }
    .seg.s-chips .opt {
      background: var(--track);
      border-radius: 999px;
    }
    .dd {
      font: inherit;
      color: inherit;
      background: var(--track);
      border: none;
      border-radius: 8px;
      padding: 0 8px;
      font-size: clamp(10px, 40cqh, 18px);
    }
    /* The open list uses the theme's card colours: the control's own text colour can be white on a white list. */
    .dd option {
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #222);
    }
    /* battery */
    .battery {
      display: flex;
      align-items: center;
      padding: 4%;
    }
    .cell {
      position: relative;
      flex: 1;
      height: 100%;
      border: 2px solid currentColor;
      border-radius: 6px;
      padding: 3px;
      box-sizing: border-box;
      overflow: hidden;
    }
    .level {
      height: 100%;
      border-radius: 3px;
    }
    .nub {
      width: 5%;
      height: 35%;
      background: currentColor;
      border-radius: 0 3px 3px 0;
    }
  `,customElements.get("layer-card-control")||customElements.define("layer-card-control",rs);let ls;const cs=[["💡","light bulb lamp"],["🔆","bright"],["🌙","moon night"],["☀️","sun day"],["⭐","star favourite"],["🔥","fire heat"],["❄️","snow cold cool"],["🌡️","thermometer temperature"],["💧","water drop humidity"],["🌧️","rain"],["⛅","cloud weather"],["🌬️","wind fan"],["🏠","home house"],["🛋️","sofa lounge living"],["🛏️","bed bedroom"],["🛁","bath bathroom"],["🚿","shower"],["🍳","kitchen cooking"],["🧺","laundry"],["🚪","door"],["🪟","window blind"],["🔒","lock locked"],["🔓","unlock unlocked"],["🔑","key"],["🚗","car garage"],["🚲","bike"],["🌳","garden tree"],["🌱","plant"],["🏊","pool"],["🐶","dog pet"],["🐱","cat pet"],["📺","tv television"],["🎵","music note"],["🎧","headphones"],["🔊","speaker volume loud"],["🔇","mute"],["▶️","play"],["⏸️","pause"],["⏹️","stop"],["⏭️","next"],["⏮️","previous"],["🎬","movie film"],["🎮","game"],["📷","camera"],["🔔","bell doorbell alert"],["🚨","alarm siren"],["🛡️","security shield"],["👀","motion eyes"],["🚶","walk person motion"],["⚡","power energy electricity"],["🔋","battery"],["🔌","plug socket"],["☕","coffee"],["🍽️","dinner"],["🧹","clean vacuum"],["⏰","alarm clock time"],["📅","calendar"],["✅","done check"],["❌","cross off"],["⚙️","settings"],["❤️","heart love"],["👍","thumbs up"],["😴","sleep"],["🎉","party"],["🌅","sunrise morning"],["🌇","sunset evening"],["🗑️","bin rubbish trash"],["📦","package delivery"],["✉️","mail post"],["🧊","fridge ice"],["🌀","fan spin"],["💨","air"],["🪴","pot plant"]];class ds extends ce{constructor(){super(...arguments),this.value="",this.label="Icon",this._open=!1,this._q="",this._tab="mdi"}_set(e){this.value=e,this._open=!1,this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:e},bubbles:!0,composed:!0}))}_toggle(){this._open=!this._open,this._open&&!this._icons&&(ls??=fetch("https://cdn.jsdelivr.net/gh/wayj84/layer-card@main/templates/mdi-icons.txt").then(e=>e.ok?e.text():Promise.reject(new Error(String(e.status)))).then(e=>e.split("\n").filter(Boolean).map(e=>{const[t,i=""]=e.split("|");return{name:t,words:`${t} ${i}`.toLowerCase()}})).catch(()=>fetch("https://cdn.jsdelivr.net/npm/@mdi/svg@7/meta.json").then(e=>e.json()).then(e=>e.map(e=>({name:e.name,words:[e.name,...e.aliases??[],...e.tags??[]].join(" ").toLowerCase()})))).catch(()=>(ls=void 0,[])),ls).then(e=>this._icons=e),this._open&&this.updateComplete.then(()=>this.renderRoot.querySelector("input")?.focus())}_preview(e){return e?e.startsWith("mdi:")?W`<ha-icon .icon=${e}></ha-icon>`:W`<span class="emo">${e}</span>`:W`<span class="none">–</span>`}render(){const e=this._q.trim().toLowerCase();let t;if("emoji"===this._tab){const i=cs.filter(([t,i])=>!e||i.includes(e)||t===e);t=i.map(([e,t])=>W`<button class="cell ${this.value===e?"on":""}" title=${t} @click=${()=>this._set(e)}><span class="emo">${e}</span></button>`)}else if(this._icons)if(this._icons.length){const i=e.replace(/^mdi:/,"").split(/\s+/).filter(Boolean),s=this._icons.filter(e=>i.every(t=>e.words.includes(t)));i.length&&s.sort((e,t)=>Number(!e.name.startsWith(i[0]))-Number(!t.name.startsWith(i[0])));const o=s.slice(0,240);t=W`${o.map(e=>W`<button class="cell ${this.value===`mdi:${e.name}`?"on":""}" title=${e.name} @click=${()=>this._set(`mdi:${e.name}`)}><ha-icon .icon=${`mdi:${e.name}`}></ha-icon></button>`)}${s.length>o.length?W`<div class="msg">${s.length-o.length} more: type to narrow it down</div>`:J}${s.length?J:W`<div class="msg">No icons match</div>`}`}else t=W`<div class="msg">Couldn't load the icon list (offline?). Type a name like mdi:lightbulb below.</div>`;else t=W`<div class="msg">Loading icons…</div>`;return W`<div class="field">
        <span class="lbl">${this.label}</span>
        <button class="current" @click=${()=>this._toggle()}>${this._preview(this.value)}<span class="name">${this.value||"Choose an icon…"}</span><span class="caret">▾</span></button>
        ${this.value?W`<button class="clear" title="No icon" @click=${()=>this._set("")}>✕</button>`:J}
      </div>
      ${this._open?W`<div class="pop">
            <div class="top">
              <button class="tab ${"mdi"===this._tab?"on":""}" @click=${()=>this._tab="mdi"}>Icons</button>
              <button class="tab ${"emoji"===this._tab?"on":""}" @click=${()=>this._tab="emoji"}>Emoji</button>
              <input type="search" placeholder=${"mdi"===this._tab?"Search: lamp, fan, door…":"Search emoji"} .value=${this._q}
                @input=${e=>this._q=e.target.value}
                @keydown=${e=>{e.stopPropagation(),"Escape"===e.key&&(this._open=!1),"Enter"===e.key&&/^mdi:[\w-]+$/.test(this._q.trim())&&this._set(this._q.trim())}} />
            </div>
            <div class="grid">${t}</div>
          </div>`:J}`}}function hs(e){const t=(e,t,i)=>"number"==typeof e?Math.round(100*(e+t))/100:"string"==typeof e&&/^-?[\d.]+%$/.test(e.trim())?Math.round(100*(parseFloat(e)+t))/100+"%":"string"==typeof e&&/^-?[\d.]+px$/.test(e.trim())?`${parseFloat(e)+i}px`:e;return e.folder||e.share||void 0===e.x&&void 0===e.y?e:{...e,x:t(e.x??0,2,16),y:t(e.y??0,2,16)}}ds.properties={value:{},label:{},_open:{state:!0},_q:{state:!0},_tab:{state:!0},_icons:{state:!0}},ds.styles=a`
    :host {
      display: block;
      position: relative;
    }
    .field {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }
    .lbl {
      width: 100%;
      font-size: 12px;
      opacity: 0.8;
    }
    button {
      font: inherit;
      color: inherit;
      cursor: pointer;
    }
    .current {
      flex: 1;
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: 34px;
      padding: 2px 8px;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 6px;
      background: var(--card-background-color, #fff);
      text-align: left;
    }
    .name {
      flex: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: 13px;
    }
    .caret {
      opacity: 0.6;
    }
    .clear {
      border: none;
      background: none;
      opacity: 0.7;
    }
    ha-icon {
      --mdc-icon-size: 24px;
      width: 24px;
      height: 24px;
    }
    .emo {
      font-size: 20px;
      line-height: 1;
    }
    .none {
      width: 24px;
      text-align: center;
      opacity: 0.5;
    }
    .pop {
      position: absolute;
      z-index: 50;
      left: 0;
      right: 0;
      top: 100%;
      margin-top: 4px;
      min-width: 280px;
      background: var(--card-background-color, #fff);
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 10px;
      box-shadow: 0 8px 28px rgba(0, 0, 0, 0.35);
      padding: 8px;
    }
    .top {
      display: flex;
      gap: 4px;
      margin-bottom: 6px;
    }
    .tab {
      border: none;
      background: var(--secondary-background-color, #eee);
      border-radius: 6px;
      padding: 4px 10px;
      font-size: 12px;
    }
    .tab.on {
      background: var(--primary-color, #03a9f4);
      color: #fff;
    }
    input {
      flex: 1;
      min-width: 0;
      font: inherit;
      font-size: 13px;
      padding: 4px 8px;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 6px;
      background: var(--card-background-color, #fff);
      color: inherit;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(40px, 1fr));
      gap: 4px;
      max-height: 260px;
      overflow: auto;
    }
    .cell {
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid transparent;
      border-radius: 6px;
      background: none;
    }
    .cell:hover {
      background: var(--secondary-background-color, #eee);
    }
    .cell.on {
      border-color: var(--primary-color, #03a9f4);
    }
    .msg {
      grid-column: 1 / -1;
      font-size: 12px;
      opacity: 0.7;
      padding: 6px;
    }
  `,customElements.get("layer-card-icon-picker")||customElements.define("layer-card-icon-picker",ds);const ps=e=>Math.round(100*e)/100,us=e=>!!e&&"object"==typeof e&&!Array.isArray(e);function gs(e,t,i=[],s=[]){if(us(e)&&us(t))for(const o of new Set([...Object.keys(e),...Object.keys(t)]))gs(e[o],t[o],[...i,o],s);else JSON.stringify(e)!==JSON.stringify(t)&&s.push({path:i,value:t});return s}const ms=new Set(["name","id","parent","x","y","layouts","folder","share","entity","url","content","card"]),fs=["text","control","shape","picture","video","adjust","card"];function vs(e,t,i){const s=JSON.parse(JSON.stringify(e));for(const{path:e,value:o}of gs(t,i)){if(!e.length||ms.has(e[0])||e.length>1&&ms.has(e[e.length-1]))continue;if(fs.includes(e[0])&&void 0===s[e[0]])continue;let t=s;for(const i of e.slice(0,-1))us(t[i])||(t[i]={}),t=t[i];const i=e[e.length-1];void 0===o?delete t[i]:t[i]=JSON.parse(JSON.stringify(o))}return s}const bs={Title:{size:44,weight:600,line_height:1.1},Heading:{size:28,weight:600,line_height:1.15},Body:{size:16,weight:400,line_height:1.35},Caption:{size:12,weight:500,line_height:1.3,letter_spacing:.5}},ys="layer_card_prefs",_s="layer-card-prefs";let xs,ws=!1;const $s=new Set;function ks(){return xs||(xs=function(){try{const e=JSON.parse(localStorage.getItem(_s)??"null");if(e)return e;const t=JSON.parse(localStorage.getItem("layer-card-styles")??"null");return t?{styles:t}:{}}catch{return{}}}()),xs}function Ss(e,t){xs={...ks(),...t};for(const e of Object.keys(xs))void 0===xs[e]&&delete xs[e];try{localStorage.setItem(_s,JSON.stringify(xs))}catch{}$s.forEach(e=>e());const i=e?.connection;i?.sendMessagePromise?.({type:"frontend/set_user_data",key:ys,value:xs})?.catch(()=>{})}function Ms(){return{...bs,...ks().text_styles??{}}}function Es(e,t=0){const i=" ".repeat(t),s=e=>{if(null==e)return"null";if("number"==typeof e||"boolean"==typeof e)return String(e);const t=String(e);return""===t?'""':/^[\s]|[\s]$|^[-?:,[\]{}#&*!|>'"%@`]|: |\s#|^(true|false|null|yes|no|on|off|~)$|^[-+]?[\d.]+(e[-+]?\d+)?$|\n/i.test(t)?JSON.stringify(t):t};if(Array.isArray(e))return e.length?e.map(e=>{if(e&&"object"==typeof e&&!Array.isArray(e)&&Object.keys(e).length){const s=Es(e,t+2).replace(/^\s+/,"");return`${i}- ${s}`}return Array.isArray(e)&&e.length?`${i}-\n${Es(e,t+2)}`:`${i}- ${e&&"object"==typeof e?Array.isArray(e)?"[]":"{}":s(e)}`}).join("\n"):"[]";if(e&&"object"==typeof e){const o=Object.keys(e).filter(t=>void 0!==e[t]);return o.length?o.map(o=>{const a=e[o],n=s(o);return a&&"object"==typeof a&&(Array.isArray(a)?a.length:Object.keys(a).length)?`${i}${n}:\n${Es(a,t+2)}`:"string"==typeof a&&a.includes("\n")?`${i}${n}: |-\n${a.split("\n").map(e=>`${i}  ${e}`).join("\n")}`:`${i}${n}: ${a&&"object"==typeof a?Array.isArray(a)?"[]":"{}":s(a)}`}).join("\n"):"{}"}return i+s(e)}let Cs;async function Ls(e,t,i,s){const o=await function(){const e=window;return Cs??=e.loadCardHelpers?e.loadCardHelpers().catch(()=>{}):Promise.resolve(void 0),Cs}();if(!o)return 120;const a=o.createCardElement(e);i&&(a.hass=i);const n=document.createElement("div");n.style.cssText=`width:${t}px;position:absolute;left:0;top:0;`,n.appendChild(a),s.appendChild(n);let r=0;for(let e=0;e<20;e++){await new Promise(e=>setTimeout(e,50));const t=n.getBoundingClientRect().height;if(t>0&&Math.abs(t-r)<1&&e>3)break;r=t}if(r<10)try{const e=await(a.getCardSize?.());e&&(r=50*e)}catch{}return n.remove(),Math.max(40,Math.round(r||120))}async function As(e,t,i,s,o,a,n){const r=Array.isArray(e.cards)?e.cards:[];if("vertical-stack"===e.type&&r.length){let e=i;for(const i of r)e+=await As(i,t,e,s,o,a,n)+8;return e-i-8}if("horizontal-stack"===e.type&&r.length){const e=(s-8*(r.length-1))/r.length;let l=0;for(let s=0;s<r.length;s++)l=Math.max(l,await As(r[s],t+s*(e+8),i,e,o,a,n));return l}if("grid"===e.type&&r.length){const l=Math.max(1,Math.min(r.length,Number(e.columns)||3)),c=(s-8*(l-1))/l,d=!1!==e.square;let h=i;for(let e=0;e*l<r.length;e++){let i=0;const s=n.length;for(let s=0;s<l&&e*l+s<r.length;s++){const p=d?c:await As(r[e*l+s],t+s*(c+8),h,c,o,a,n);d&&n.push({card:r[e*l+s],x:t+s*(c+8),y:h,w:c,h:c}),i=Math.max(i,p)}for(let e=s;e<n.length;e++)n[e].y!==h||d||(n[e].h=Math.max(n[e].h,i));h+=i+8}return h-i-8}const l=await Ls(e,s,o,a);return n.push({card:e,x:t,y:i,w:s,h:l}),l}async function Ts(e,t,i,s,o){const a=Array.isArray(e.sections)?e.sections:void 0;if(a?.length){const n=Math.max(1,Math.min(a.length,Number(e.max_columns)||4,Math.floor(t/320)||1)),r=(t-16*(n-1))/n,l=new Array(n).fill(0);for(const e of a){const t=l.indexOf(Math.min(...l)),a=t*(r+16);let n=l[t];const c=Array.isArray(e.cards)?e.cards:[];let d=0,h=0;const p=(r-88)/12;for(const e of c){const t=e.grid_options??{},r="full"===t.columns?12:Math.max(1,Math.min(12,Number(t.columns)||("heading"===e.type?12:"tile"===e.type?6:12)));d+r>12&&(n+=h+8,d=0,h=0);const l=r*p+8*(r-1),c=Number(t.rows),u=c?56*c+8*(c-1):await As(e,a+d*(p+8),n,l,i,s,o);c&&o.push({card:e,x:a+d*(p+8),y:n,w:l,h:u}),h=Math.max(h,u),d+=r}l[t]=n+h+24}return Math.max(...l)}const n=Array.isArray(e.cards)?e.cards:[];if("panel"===e.type&&n[0])return As(n[0],0,0,t,i,s,o);const r=Math.max(1,Math.min(n.length,Math.floor(t/400)||1)),l=(t-8*(r-1))/r,c=new Array(r).fill(0);for(const e of n){const t=c.indexOf(Math.min(...c));c[t]+=await As(e,t*(l+8),c[t],l,i,s,o)+8}return Math.max(...c)}async function Ns(e,t,i){const s=document.createElement("div");s.style.cssText="position:fixed;left:-10000px;top:0;visibility:hidden;pointer-events:none;",document.body.appendChild(s);const o=[];let a=0;try{const n=e&&"object"==typeof e&&Array.isArray(e.views)?e.views:void 0,r=n?.[0]??e;Array.isArray(r)?a=await Ts({cards:r},t,i,s,o):!function(e){return!!e&&"object"==typeof e&&!Array.isArray(e)&&(Array.isArray(e.sections)||Array.isArray(e.cards)&&!e.type?.toString().includes("stack")&&"grid"!==e.type)}(r)?r&&"object"==typeof r&&(a=await As(r,0,0,t,i,s,o)):a=await Ts(r,t,i,s,o)}finally{s.remove()}const n=o.map((e,t)=>({name:String(e.card.name??e.card.title??e.card.entity??e.card.heading??`${e.card.type??"card"} ${t+1}`).replace(/^custom:/,""),card:e.card,x:`${Math.round(e.x)}px`,y:`${Math.round(e.y)}px`,width:`${Math.round(e.w)}px`,height:`${Math.round(e.h)}px`}));return{layers:n,height:Math.round(a)}}const zs="https://cdn.jsdelivr.net/npm/ag-psd@34.2.5/+esm",Ps={multiply:"multiply",screen:"screen",overlay:"overlay",darken:"darken",lighten:"lighten","color dodge":"color-dodge","color burn":"color-burn","hard light":"hard-light","soft light":"soft-light",difference:"difference",exclusion:"exclusion",hue:"hue",saturation:"saturation",color:"color",luminosity:"luminosity"},Os=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,"0");function Rs(e){if(e)return void 0!==e.fr?`#${Os(255*e.fr)}${Os(255*(e.fg??0))}${Os(255*(e.fb??0))}`:void 0!==e.r?`#${Os(e.r)}${Os(e.g??0)}${Os(e.b??0)}`:void 0}function js(e){if(!e)return{};const[t,i=""]=e.split("-"),s=i.toLowerCase(),o=/black|heavy/.test(s)?900:/extrabold|ultrabold/.test(s)?800:/semibold|demibold/.test(s)?600:/bold/.test(s)?700:/medium/.test(s)?500:/extralight|ultralight/.test(s)?200:/light/.test(s)?300:/thin/.test(s)?100:void 0;return{font:t.replace(/MT$|PS$/,"").replace(/([a-z])([A-Z])/g,"$1 $2").trim()||void 0,weight:o}}const Bs=e=>new Promise((t,i)=>e.toBlob(e=>e?t(e):i(new Error("Couldn't save a layer as a picture")),"image/png"));async function Fs(e,t,i=!0){const s=(t??await async function(){const e=window.__layerCardPsdLib??zs;try{const t=await(import(e)),i="function"==typeof t.readPsd?t:t.default;if(!i||"function"!=typeof i.readPsd)throw new Error("bad module");return i}catch{throw new Error("Couldn't load the PSD reader (it comes from cdn.jsdelivr.net). Check the internet connection and try again.")}}()).readPsd(e,{skipThumbnail:!0,skipCompositeImageData:!0,skipLinkedFilesData:!0}),o=[];let a=0;const n=async(e,t)=>{for(const s of e){const e=s.name||"Layer",r=void 0!==s.opacity&&s.opacity<1?Math.round(100*s.opacity)/100:void 0;if(s.children){const i="psd_"+ ++a;o.push({kind:"folder",id:i,name:e,parent:t,hidden:s.hidden||void 0,opacity:r}),await n(s.children,i);continue}const l={left:s.left??0,top:s.top??0,width:(s.right??0)-(s.left??0),height:(s.bottom??0)-(s.top??0)};if(!(l.width<=0||l.height<=0)){if(i&&s.text?.text?.trim()){const i=s.text.style??{},a=Math.abs(s.text.transform?.[3]??1)||1,n=s.text.paragraphStyle?.justification;o.push({kind:"text",name:e,parent:t,rect:l,text:s.text.text.replace(/\r/g,"\n").trim(),size:i.fontSize?Math.round(i.fontSize*a):void 0,color:Rs(i.fillColor),...js(i.font?.name),...i.fauxBold?{weight:700}:{},align:"center"===n?"center":"right"===n?"right":void 0,hidden:s.hidden||void 0,opacity:r});continue}s.canvas&&o.push({kind:"picture",name:e,parent:t,rect:l,blob:await Bs(s.canvas),ext:"png",hidden:s.hidden||void 0,opacity:r,blend:Ps[s.blendMode??""]})}}};return await n(s.children??[]),{width:s.width,height:s.height,items:o}}const Ds="http://www.w3.org/2000/svg";async function Is(e,t,i,s=2){const o=URL.createObjectURL(new Blob([e],{type:"image/svg+xml"}));try{const e=new Image;await new Promise((t,i)=>{e.onload=()=>t(),e.onerror=()=>i(new Error("Couldn't draw part of the SVG")),e.src=o});const a=Math.min(s,4096/Math.max(t,i,1)),n=document.createElement("canvas");return n.width=Math.max(1,Math.round(t*a)),n.height=Math.max(1,Math.round(i*a)),n.getContext("2d").drawImage(e,0,0,n.width,n.height),await Bs(n)}finally{URL.revokeObjectURL(o)}}const qs=["light","switch","fan","cover","climate","media_player","lock","scene","script","sensor","binary_sensor","weather","vacuum","camera","input_boolean","input_number","number","select","input_select","person","alarm_control_panel"];const Ws=new Set(["name","x","y","width","height","rotation","opacity","background","background_gradient","color","radius","shadow","backdrop_blur","blend_mode","text","shape","control","card","entity","tap_action","animation","text_shadow"]),Hs=["text","shape","control","card"];const Us=(e,t,i,s)=>{const o="number"==typeof e?e:parseFloat(String(e??""));return Number.isFinite(o)?Math.round(10*Math.min(i,Math.max(t,o)))/10:s};function Js(e,t){const i=function(e){if(e&&"object"==typeof e)return e;const t=String(e??""),i=/```(?:json)?\s*([\s\S]*?)```/.exec(t),s=i?i[1]:t,o=s.indexOf("{"),a=s.lastIndexOf("}");if(o<0||a<=o)throw new Error("The AI didn't answer with a design. Try again or describe it differently.");try{return JSON.parse(s.slice(o,a+1))}catch{throw new Error("The AI's answer wasn't valid JSON. Try again.")}}(e),s=[],o=e=>!("string"!=typeof e||t&&!t.states[e]),a=[],n=Array.isArray(i.layers)?i.layers:[];for(const e of n){if(!e||"object"!=typeof e)continue;const t=e,i=Hs.find(e=>t[e]&&"object"==typeof t[e]);if(!i)continue;const n={};for(const[e,i]of Object.entries(t))Ws.has(e)&&(n[e]=i);for(const e of Hs)e!==i&&delete n[e];const r=Us(t.x,-20,100,0),l=Us(t.y,-20,100,0);n.x=r,n.y=l,n.width=Us(t.width,.5,140,20),n.height=Us(t.height,.5,140,10),void 0!==n.opacity&&(n.opacity=Us(n.opacity,0,1,1)),void 0!==n.rotation&&(n.rotation=Us(n.rotation,-360,360,0)),"string"!=typeof n.name&&(n.name="text"===i?"Text":"shape"===i?"Panel":"control"===i?"Control":"Card");const c="control"===i?n.control.entity:"card"===i?n.card.entity:void 0;if("control"===i||"card"===i){if("card"===i&&"string"!=typeof n.card.type)continue;if("control"===i&&"string"!=typeof n.control.type)continue;if(void 0!==c&&!o(c)){s.push(`Left out "${n.name}": ${String(c)} isn't in this home.`);continue}if("control"===i&&void 0===c)continue}if("text"===i){const e=n.text;if("string"!=typeof e.content)continue;e.content=e.content.replace(/\{\{\s*([a-z_]+\.\w+)[^}]*\}\}/g,(e,t)=>o(t)||o(t.split(".").slice(0,2).join("."))?e:(s.push(`Removed a value from ${t} in "${n.name}" (not in this home).`),""))}void 0===n.entity||o(n.entity)||delete n.entity;const d=n.tap_action;d&&("object"!=typeof d||void 0!==d.entity&&!o(d.entity))&&delete n.tap_action,a.push(n)}if(!a.length)throw new Error("The AI's design had no layers Layer Card can use. Try describing it in more detail.");const r="string"==typeof i.background&&i.background.length<300?i.background:void 0;return{name:"string"==typeof i.name?i.name.slice(0,60):"AI design",config:{...r?{background:r}:{},layers:a},notes:s}}const Vs=/^lc-asset:([\w-]+)$/,Ys=/^(\/(api\/image\/serve|local|media\/local)\/|media-source:\/\/media_source\/)/,Gs=["light","switch","sensor","binary_sensor","media_player","cover","climate","camera","fan","weather","input_boolean","input_number","input_select","input_text","input_datetime","number","select","lock","person","sun","scene","script","automation","vacuum","alarm_control_panel","water_heater","button","device_tracker","zone","calendar","update","image","remote","humidifier","event","todo","valve","lawn_mower","siren","timer","counter"],Ks=new RegExp(`(?<![\\w./:-])((?:${Gs.join("|")})\\.[a-z0-9_]+)(?![\\w(])`,"g");function Xs(e,t){if("string"==typeof e)return t(e);if(Array.isArray(e))return e.map(e=>Xs(e,t));if(e&&"object"==typeof e){const i={};for(const[s,o]of Object.entries(e))i[s]=Xs(o,t);return i}return e}function Zs(e){const t=new Set;return Xs(e,e=>{for(const i of e.matchAll(Ks))t.add(i[1]);return e}),[...t]}function Qs(e,t){const i=Object.entries(t).filter(([e,t])=>t&&e!==t);if(!i.length)return e;const s=new RegExp(`(?<![\\w./:-])(${i.map(([e])=>e.replace(/\./g,"\\.")).join("|")})(?![\\w(])`,"g"),o=Object.fromEntries(i);return Xs(e,e=>e.replace(s,e=>o[e]??e))}function eo(e,t){const i={};for(const s of e){if(!s.id||!t.has(s.id))continue;let e=2;for(;t.has(`${s.id}-${e}`);)e++;i[s.id]=`${s.id}-${e}`,t.add(i[s.id])}return e.map(e=>({...e,...e.id&&i[e.id]?{id:i[e.id]}:{},...e.parent&&i[e.parent]?{parent:i[e.parent]}:{}}))}const to=e=>e.toLowerCase().split(/[^a-z0-9]+/).filter(e=>e.length>1&&!Gs.includes(e));function io(e,t,i,s=!1){const o={},a=t?.states??{},n=new Set,r=new Set(i?to(String(t?.areas?.[i]?.name??i)):[]);for(const l of e){if(a[l.id]&&!i){o[l.id]=l.id,n.add(l.id);continue}const e=new Set([...to(l.id),...to(l.label??"")]);let c="",d=-1/0;for(const[o,h]of Object.entries(a)){if(!o.startsWith(`${l.domain}.`))continue;const a=h.attributes?.device_class;let p=0;l.device_class&&(p+=a===l.device_class?5:-5);for(const t of[...to(o),...to(String(h.attributes?.friendly_name??""))])e.has(t)&&!r.has(t)&&(p+=2);if(i&&(p+=so(o,t)===i?12:-12),s&&o===l.id&&(p-=20),n.has(o)){if(l.optional)continue;p-=4}"unavailable"===h.state&&(p-=1),p>d&&(d=p,c=o)}o[l.id]=c,c&&n.add(c)}return o}function so(e,t){const i=t,s=i?.entities?.[e];if(s)return s.area_id??(s.device_id?i?.devices?.[s.device_id]?.area_id??void 0:void 0)??void 0}function oo(e,t,i){const s=e.slots.filter(e=>e.optional&&!t[e.id]).map(e=>e.id);s.length&&(e={...e,config:{...e.config,layers:e.config.layers.filter(e=>!Zs(e).some(e=>s.includes(e)))}});const o=function(e,t){return Xs(e,e=>{const i=Vs.exec(e);return i?t[i[1]]??"":e})}(e.config,{...Object.fromEntries(Object.entries(e.assets??{}).map(([e,t])=>[e,t.url??t.data??""])),...i}),a=Qs(o,t);return{...a,type:"custom:layer-card",layers:a.layers??[]}}function ao(e){const t=e;return!!t&&"object"==typeof t&&1===t.layer_card_design&&!!t.config&&Array.isArray(t.config.layers)}function no(e,t){return Zs(e).map(e=>{const i=t?.states?.[e];return{id:e,domain:e.split(".")[0],...i?.attributes?.friendly_name?{label:String(i.attributes.friendly_name)}:{},...i?.attributes?.device_class?{device_class:String(i.attributes.device_class)}:{}}})}function ro(e){return new Promise((t,i)=>{const s=new FileReader;s.onload=()=>t(String(s.result)),s.onerror=()=>i(s.error),s.readAsDataURL(e)})}async function lo(e,t){let i=e;if(e.startsWith("media-source://")){if(!t.callWS)throw new Error("no connection");i=(await t.callWS({type:"media_source/resolve_media",media_content_id:e})).url}const s=t.fetchWithAuth&&i.startsWith("/api/")?await t.fetchWithAuth(i):await fetch(i);if(!s.ok)throw new Error(`${s.status}`);return s.blob()}function co(e,t){const i=/^data:([^;,]*)(;base64)?,(.*)$/s.exec(e.data??"");if(!i)return;const s=i[2]?atob(i[3]):decodeURIComponent(i[3]),o=new Uint8Array(s.length);for(let e=0;e<s.length;e++)o[e]=s.charCodeAt(e);const a=i[1]||e.type||"application/octet-stream";return new File([o],e.name||`${t}.${a.split("/")[1]??"bin"}`,{type:a})}const ho="https://cdn.jsdelivr.net/gh/wayj84/layer-card@main/templates/index.json",po=(e="rgba(255,255,255,0.16)")=>({shape:{type:"rectangle",fill:e,radius:999},effects:[{type:"backdrop_blur",amount:10}]}),uo=(e,t=14,i=500,s="center")=>({text:{content:e,size:t,weight:i,align:s,valign:"middle",color:"#ffffff",font:"Inter"},interactive:!1}),go=[{layer_card_design:1,id:"room",name:"Room photo with status pills",description:"Your room photo, a light-on photo that fades in with the light, and tappable status pills.",config:{design:{preset:"custom",width:480,height:300},background_gradient:{type:"linear",angle:160,colors:["#3a3f4b","#16181d"]},layers:[{name:"Room photo",picture:{url:"lc-asset:room",fit:"cover"},x:0,y:0,width:100,height:100,interactive:!1},{name:"Light on",picture:{url:"lc-asset:room_on",fit:"cover",fade_with:"light.room"},x:0,y:0,width:100,height:100,interactive:!1},{name:"Shade",shape:{type:"rectangle",gradient:{type:"linear",angle:180,colors:["#00000000","#000000b0"]}},x:0,y:45,width:100,height:55,interactive:!1},{name:"Room name",...uo("Living room",26,700,"left"),x:5,y:62,width:60,height:14},{name:"Light pill",...po(),x:5,y:80,width:27,height:12,tap_action:{action:"toggle",entity:"light.room"}},{name:"Light pill on",shape:{type:"rectangle",fill:"#ffc107d9",radius:999},x:5,y:80,width:27,height:12,interactive:!1,transition:300,visibility:[{condition:"state",entity:"light.room",state:"on"}]},{name:"Light text",...uo("💡 {{ light.room }}",14,600),x:5,y:80,width:27,height:12},{name:"Temp pill",...po(),x:35,y:80,width:27,height:12,tap_action:{action:"more-info",entity:"sensor.room_temperature"}},{name:"Temp text",...uo("🌡 {{ sensor.room_temperature | round(1) | unit }}",14,600),x:35,y:80,width:27,height:12},{name:"Humidity pill",...po(),x:65,y:80,width:30,height:12,tap_action:{action:"more-info",entity:"sensor.room_humidity"}},{name:"Humidity text",...uo("💧 {{ sensor.room_humidity | round(0) | unit }}",14,600),x:65,y:80,width:30,height:12}]},slots:[{id:"light.room",domain:"light",label:"Room light"},{id:"sensor.room_temperature",domain:"sensor",label:"Room temperature",device_class:"temperature"},{id:"sensor.room_humidity",domain:"sensor",label:"Room humidity",device_class:"humidity"}],assets:{room:{prompt:"Photo of the room (light off)"},room_on:{prompt:"Same photo with the light on (optional)"}}},{layer_card_design:1,id:"music",name:"Music player",description:"Blurred album art behind the cover, title, artist, controls and a volume slider.",config:{design:{preset:"custom",width:480,height:240},background_gradient:{type:"linear",angle:180,colors:["#222","#111"]},layers:[{name:"Blurred art",picture:{url:"{{ media_player.music.entity_picture }}",fit:"cover"},x:-10,y:-20,width:120,height:140,interactive:!1,effects:[{type:"blur",amount:28},{type:"brightness",amount:60}]},{name:"Cover",picture:{url:"{{ media_player.music.entity_picture }}",fit:"cover"},x:4,y:10,width:33,height:66,radius:14,effects:[{type:"drop_shadow",color:"rgba(0,0,0,0.6)",x:0,y:8,blur:24,opacity:1}],tap_action:{action:"more-info",entity:"media_player.music"}},{name:"Title",...uo("{{ media_player.music.media_title | default('Nothing playing') }}",22,700,"left"),x:41,y:10,width:56,height:16},{name:"Artist",...uo("{{ media_player.music.media_artist }}",15,400,"left"),x:41,y:27,width:56,height:12,opacity:.8},{name:"Previous",...uo("⏮",26),interactive:!0,x:41,y:44,width:14,height:20,tap_action:{action:"perform-action",perform_action:"media_player.media_previous_track",target:{entity_id:"media_player.music"}}},{name:"Play / pause",...uo("⏯",34),interactive:!0,x:56,y:42,width:16,height:24,tap_action:{action:"perform-action",perform_action:"media_player.media_play_pause",target:{entity_id:"media_player.music"}}},{name:"Next",...uo("⏭",26),interactive:!0,x:73,y:44,width:14,height:20,tap_action:{action:"perform-action",perform_action:"media_player.media_next_track",target:{entity_id:"media_player.music"}}},{name:"Volume",control:{type:"slider",entity:"media_player.music",color:"#ffffff",track:"rgba(255,255,255,0.25)",thickness:6},x:41,y:72,width:54,height:"12%"}]},slots:[{id:"media_player.music",domain:"media_player",label:"Music player"}],assets:{}},{layer_card_design:1,id:"weather",name:"Weather",description:"Big temperature, the condition with a floating icon, humidity and wind.",config:{design:{preset:"custom",width:480,height:240},background_gradient:{type:"linear",angle:160,colors:["#4a90e2","#1c3d6e"]},layers:[{name:"Sun",...uo("☀️",80),x:62,y:8,width:32,height:50,animation:{type:"float",duration:5},visibility:[{condition:"state",entity:"weather.home",state:["sunny","clear-night","exceptional"]}]},{name:"Cloud",...uo("⛅",80),x:62,y:8,width:32,height:50,animation:{type:"float",duration:6},visibility:[{condition:"state",entity:"weather.home",state:["cloudy","partlycloudy","fog","windy","windy-variant"]}]},{name:"Rain",...uo("🌧",80),x:62,y:8,width:32,height:50,animation:{type:"float",duration:4},visibility:[{condition:"state",entity:"weather.home",state:["rainy","pouring","lightning","lightning-rainy","hail","snowy","snowy-rainy"]}]},{name:"Temperature",...uo("{{ weather.home.temperature | round(0) }}°",72,700,"left"),x:6,y:8,width:55,height:45},{name:"Condition",...uo("{{ weather.home | title }}",20,500,"left"),x:6,y:54,width:60,height:14},{name:"Humidity",...uo("💧 {{ weather.home.humidity }}%",15,500,"left"),x:6,y:76,width:30,height:12,opacity:.85},{name:"Wind",...uo("💨 {{ weather.home.wind_speed | round(0) }} {{ weather.home.wind_speed_unit }}",15,500,"left"),x:38,y:76,width:40,height:12,opacity:.85},{name:"Tap area",shape:{type:"rectangle",fill:"transparent"},x:0,y:0,width:100,height:100,tap_action:{action:"more-info",entity:"weather.home"}}]},slots:[{id:"weather.home",domain:"weather",label:"Weather"}],assets:{}},{layer_card_design:1,id:"blinds",name:"Blinds panel",description:"Three blinds with vertical sliders you drag to set the position.",config:{design:{preset:"custom",width:480,height:300},background_gradient:{type:"linear",angle:180,colors:["#2b2f36","#1a1c20"]},layers:[{name:"Title",...uo("Blinds",22,700,"left"),x:6,y:4,width:60,height:12},...[1,2,3].flatMap(e=>{const t=8+30*(e-1),i=`cover.blind_${e}`;return[{name:`Blind ${e} panel`,...po("rgba(255,255,255,0.07)"),shape:{type:"rectangle",fill:"rgba(255,255,255,0.07)",radius:18},x:t-3,y:19,width:26,height:76,tap_action:{action:"more-info",entity:i}},{name:`Blind ${e}`,control:{type:"slider",entity:i,vertical:!0,color:"#90caf9",thickness:40,label:!0},x:t+4,y:23,width:12,height:52},{name:`Blind ${e} name`,...uo(`{{ ${i}.friendly_name }}`,12,500),x:t-3,y:78,width:26,height:8},{name:`Blind ${e} state`,...uo(`{{ ${i}.current_position | default('–') }}%`,12,400),x:t-3,y:86,width:26,height:7,opacity:.7}]})]},slots:[1,2,3].map(e=>({id:`cover.blind_${e}`,domain:"cover",label:`Blind ${e}`,optional:e>1})),assets:{}},{layer_card_design:1,id:"security",name:"Cameras and security",description:"Two live cameras, the front door lock and the alarm, with a ring when motion is seen.",config:{design:{preset:"custom",width:480,height:320},background_gradient:{type:"linear",angle:180,colors:["#1b1e22","#0d0f11"]},layers:[{name:"Front camera",video:{source:"camera",entity:"camera.front",fit:"cover"},x:2,y:3,width:47,height:62,radius:12,tap_action:{action:"more-info",entity:"camera.front"}},{name:"Back camera",video:{source:"camera",entity:"camera.back",fit:"cover"},x:51,y:3,width:47,height:62,radius:12,tap_action:{action:"more-info",entity:"camera.back"}},{name:"Motion ring",shape:{type:"rectangle",fill:"transparent",stroke:"#ff5252",stroke_width:4,radius:12},x:2,y:3,width:47,height:62,interactive:!1,animation:{type:"pulse",duration:1,when:[{condition:"state",entity:"binary_sensor.front_motion",state:"on"}]},visibility:[{condition:"state",entity:"binary_sensor.front_motion",state:"on"}]},{name:"Front label",...uo("Front",13,600,"left"),x:4,y:5,width:20,height:9},{name:"Back label",...uo("Back",13,600,"left"),x:53,y:5,width:20,height:9},{name:"Lock pill",...po(),x:2,y:71,width:47,height:24,tap_action:{action:"more-info",entity:"lock.front_door"},overrides:[{conditions:[{condition:"state",entity:"lock.front_door",state:"unlocked"}],set:{background:"#ff525240"}}]},{name:"Lock text",...uo("🔒 Front door: {{ lock.front_door }}",15,600),x:2,y:71,width:47,height:24},{name:"Alarm pill",...po(),x:51,y:71,width:47,height:24,tap_action:{action:"more-info",entity:"alarm_control_panel.home"}},{name:"Alarm text",...uo("🛡 Alarm: {{ alarm_control_panel.home }}",15,600),x:51,y:71,width:47,height:24}]},slots:[{id:"camera.front",domain:"camera",label:"Front camera"},{id:"camera.back",domain:"camera",label:"Back camera",optional:!0},{id:"binary_sensor.front_motion",domain:"binary_sensor",label:"Front motion",device_class:"motion",optional:!0},{id:"lock.front_door",domain:"lock",label:"Front door lock",optional:!0},{id:"alarm_control_panel.home",domain:"alarm_control_panel",label:"Alarm",optional:!0}],assets:{}}];let mo;const fo=(e,t,i)=>e.dispatchEvent(new CustomEvent(t,{detail:i,bubbles:!0,composed:!0})),vo=e=>e.stopPropagation(),bo=[{id:"phone",label:"Phone",icon:"📱",presets:[{id:"iphone",label:"iPhone",w:393,h:852,rotate:!0},{id:"iphone_max",label:"iPhone Pro Max / Plus",w:430,h:932,rotate:!0},{id:"iphone_se",label:"iPhone SE / mini",w:375,h:667,rotate:!0},{id:"android",label:"Android phone",w:412,h:915,rotate:!0},{id:"pixel_fold",label:"Foldable, open",w:840,h:900,rotate:!0}]},{id:"tablet",label:"Tablet",icon:"📟",presets:[{id:"ipad_11",label:'iPad 11" / Air',w:1180,h:820,rotate:!0},{id:"ipad_102",label:'iPad 10.2"',w:1080,h:810,rotate:!0},{id:"ipad_97",label:'iPad 9.7" (older)',w:1024,h:768,rotate:!0},{id:"ipad_pro_13",label:'iPad Pro 13"',w:1366,h:1024,rotate:!0},{id:"ipad_mini",label:"iPad mini",w:1133,h:744,rotate:!0},{id:"android_tab",label:"Android / Fire HD 10",w:1280,h:800,rotate:!0}]},{id:"wall",label:"Wall panel & TV",icon:"🖼",presets:[{id:"panel_7",label:'7" wall panel',w:1024,h:600,rotate:!0},{id:"panel_10",label:'10" wall panel',w:1280,h:800,rotate:!0},{id:"hd_16_9",label:"TV / monitor 16:9",w:1920,h:1080},{id:"4_3",label:"4:3 screen",w:1024,h:768,rotate:!0},{id:"ultrawide",label:"Ultrawide 21:9",w:2560,h:1080}]},{id:"desktop",label:"Computer",icon:"💻",presets:[{id:"laptop",label:"Laptop",w:1440,h:900},{id:"laptop_s",label:"Small laptop",w:1280,h:800},{id:"desktop_hd",label:"Desktop 1080p",w:1920,h:1080},{id:"macbook",label:"MacBook Air",w:1470,h:956}]},{id:"card",label:"Dashboard card",icon:"▦",presets:[{id:"square",label:"Square",w:400,h:400},{id:"tile",label:"Tile",w:400,h:200},{id:"wide",label:"Wide card",w:800,h:400},{id:"banner",label:"Banner",w:1200,h:300},{id:"tall",label:"Tall card",w:400,h:800},{id:"column",label:"Sidebar column",w:360,h:1200}]}],yo=[["","Theme","var(--card-background-color, #fff)"],["transparent","Transparent","repeating-conic-gradient(#888 0 25%, #ccc 0 50%) 0 0 / 10px 10px"],["#111111","Dark","#111"],["#ffffff","White","#fff"]],_o=[["g:night","Night",["#0f2027","#203a43","#2c5364"]],["g:dusk","Dusk",["#41295a","#2f0743"]],["g:ocean","Ocean",["#1e3c72","#2a5298"]],["g:warm","Warm",["#3a1c1c","#8e3e1e"]],["g:mint","Mint",["#d4fc79","#96e6a1"]]],xo=e=>{const t={...e};for(const e of Object.keys(t))void 0!==t[e]&&""!==t[e]||delete t[e];return t};class wo extends ce{constructor(){super(...arguments),this.workspace=!1,this._selected=-1,this._multi=[],this._note="",this._addMenu=!1,this._panel="settings",this._sub="layer",this._yamlText="",this._yamlBusy="",this._swapEnts={map:{},area:""},this._myDesigns=[],this._renaming=-1,this._viewSec="size",this._popTop="",this._pops=(()=>{try{return JSON.parse(localStorage.getItem("layer-card-pops")??"{}")}catch{return{}}})(),this._haReady=!1,this._pickerReady=!1,this._widthMode="auto",this._customWidth=1200,this._dashWidth=0,this._measured=0,this._fxMenu=!1,this._registered=!1,this._ai={text:"",area:"",entity:"",mode:"replace"},this._new={cat:"tablet",preset:"ipad_11",orientation:"landscape",width:1180,height:820,fit:"width",movement:"static",pages:2,across:2,snap:!0,dots:!0,background:"",color:"#1e2a38",grid:0,start:"blank"},this._templates=go,this._thumbs=new Map,this._picUrls=new Map,this._galleryOffered=!1,this._addTab="card",this._areaQuery="",this._picked=[],this._open=new Set,this._previews=new Map,this._idCache={n:-1,ids:[]},this._live=!1,this._lastRender=0,this._undo=[],this._redo=[],this._onBusConfig=e=>{const t=e.detail;this._config=t,this._savedJson=JSON.stringify(t),this._publish(),fo(this,"config-changed",{config:t})},this._onBusState=()=>{const e=nt().configJson;if(e&&e!==JSON.stringify(this._config))try{this.setConfig(JSON.parse(e))}catch{}},this._onBusUndo=()=>this.undo(),this._onBusPages=e=>{if(!this.workspace)return;const t=this._config;if(!t?.design)return;const i=nt().layout||void 0,s=$t(t,i)?.pages??1,o=Math.max(1,s+Number(e.detail||0));if(o===s)return;const a=e=>{const{pages:t,...i}=e;return o>1?{...i,pages:o}:i},n=(t.layouts??[]).filter(e=>e.id!==i).map(e=>e.id),r=this._layers.map(e=>{if(e.folder||e.share)return e;if(i){const t=yt(e,i);return{...e,...bt(e,{y:Mt(t.y,s,o),height:Mt(t.height,s,o)},i)}}const t={...e.layouts??{}};for(const i of n){const s={...t[i]??{}};void 0===s.y&&void 0!==e.y&&(s.y=e.y),void 0===s.height&&void 0!==e.height&&(s.height=e.height),Object.keys(s).length&&(t[i]=s)}return xo({...e,y:Mt(e.y,s,o),height:Mt(e.height,s,o),layouts:Object.keys(t).length?t:void 0})});if(i){const e=(t.layouts??[]).map(e=>e.id===i?{...e,design:a(e.design&&e.design.width>0?e.design:t.design)}:e);this._patchCard({layouts:e})}else this._patchCard({design:a(t.design)});this._setLayers(r)},this._onBusRedo=()=>this.redo(),this._onKey=e=>{if("Escape"===e.key&&(this._modal||this._menu))return e.preventDefault(),e.stopPropagation(),this._menu=void 0,void this._openModal(void 0);if(this._modal)return;if(!("Delete"!==e.key&&"Backspace"!==e.key||e.ctrlKey||e.metaKey||e.altKey)){const t=e.composedPath()[0];if(t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.closest?.(".cm-editor")))return;if(this._selected<0&&!this._multi.length)return;return e.preventDefault(),e.stopPropagation(),void this._delete(this._selected)}if(!e.ctrlKey&&!e.metaKey||e.altKey)return;const t=e.key.toLowerCase();if(!["z","y","c","v","d","a"].includes(t))return;const i=e.composedPath()[0];i&&(i.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(i.tagName)||i.closest?.(".cm-editor"))||("c"!==t&&"v"!==t||""===(window.getSelection()?.toString()??""))&&(e.preventDefault(),e.stopPropagation(),"c"===t?this._copyLayers():"v"===t?this._pasteLayers():"d"===t?this._duplicateSelection():"a"===t?this._selectAll():"y"===t||e.shiftKey?this.redo():this.undo())},this._onBusContext=e=>{const t=e.detail;t.index>=0&&t.index!==this._selected&&!this._multi.includes(t.index)&&(this._selected=t.index),this._menu=t},this._onBusShare=e=>{const t=e.detail;this._select(t),this._openModal({kind:"share",index:t})},this._onModeReset=e=>{const t=e.detail,i=this._selected;i<0||("transform"===t?this._patchLayer(i,{skew_x:void 0,skew_y:void 0,warp:void 0}):"crop"===t&&this._patchLayer(i,{crop:void 0}))},this._onSetLayer=e=>{if(!this.workspace||this._selected<0)return;const t=e.detail;this._patchLayer(this._selected,t.patch,!1!==t.commit)},this._onBusPatch=e=>{const t=e.detail;if(this._config&&-1===t.index)return this._live=!t.commit,void this._commit(xo({...this._config,...t.patch}),t.commit);if(!this._config||!this._layers[t.index])return;this._live=!t.commit;const i=[{index:t.index,patch:t.patch},...t.more??[]].filter(e=>Object.keys(e.patch).length&&this._layers[e.index]);if(i.length){const e=[...this._layers];for(const t of i)e[t.index]=xo({...e[t.index],...t.patch});this._setLayers(e,t.commit)}else t.commit&&this._fireChanged(this._config)},this._onBusSelect=e=>{const t=e.detail;t!==this._selected&&(this._selected=t,"picker"===this._panel&&(this._panel="settings"))},this._onBusMulti=e=>{this._multi=e.detail??[]},this._gap=16,this._onBusMeasured=()=>{this._measured++},this._devicePick=new Map,this._fanOut=!1,this._fanCap={handleEvent:()=>this._markFanOut(),capture:!0},this._markFanOut=()=>{this._fanOut=!0,window.clearTimeout(this._fanTimer),this._fanTimer=window.setTimeout(()=>this._fanOut=!1,0)},this._onMenu=e=>{const t=e.detail,i=nt();switch(t){case"gallery":return this._openGallery();case"ai":return this._openModal({kind:"ai",index:-1});case"new":return this._openModal({kind:"new",index:-1});case"import-layers":return this._pickLayeredFile();case"import-design":return this._pickDesignFile();case"import-yaml":return this._yamlText="",this._openModal({kind:"yaml",index:-1});case"import-picture":return this._importPicture();case"export":return this._openModal({kind:"export",index:-1});case"save-design":return this._openModal({kind:"save-design",index:-1});case"copy-yaml":{const e=`type: custom:layer-card\n${Es(Object.fromEntries(Object.entries(this._config??{}).filter(([e])=>"type"!==e)))}\n`;return void navigator.clipboard?.writeText(e).then(()=>this._note="Card YAML copied",()=>this._note="The browser blocked the clipboard")}case"copy":return this._copyLayers();case"paste":return this._pasteLayers();case"duplicate":return this._duplicateSelection();case"delete":return this._selected>=0||this._multi.length?this._delete(this._selected):void 0;case"select-all":return this._selectAll();case"repeat":return this._openRepeat();case"swap":return this._openSwap();case"deselect":return this._setMulti([]),this._select(-1);case"view-page":return this._openView("size");case"scenes":return this._openView("scenes");case"close-popups":return this._addMenu=!1,void(this._menu=void 0);case"forward":return this._selected>=0&&this._selected<this._layers.length-1?this._move(this._selected,this._selected+1):void 0;case"backward":return this._selected>0?this._move(this._selected,this._selected-1):void 0;case"add":return this._addAt={top:Math.max(60,.3*window.innerHeight),right:8},void(this._addMenu=!0);case"grid":return this._setView({grid:i.grid?0:ks().grid||10});case"rulers":return this._setView({rulers:!i.rulers});case"config":return this._openView("editing");case"config-look":return this._openView("look");case"config-styles":return this._openView("styles");case"tips":return this._openModal({kind:"tips",index:-1});case"perf":return this._openModal({kind:"perf",index:-1})}},this._repeat={ents:[],dir:"x",gap:16,cols:3},this._addFind="",this._onEditText=e=>{this.workspace&&(this._inline=e.detail,nt().modal=!0,window.addEventListener("keydown",this._inlineKey,!0),this.updateComplete.then(()=>{const e=this.renderRoot.querySelector(".inline-text layer-card-rte");e?.shadowRoot?.querySelector("[contenteditable]")?.focus()}))},this._inlineKey=e=>{if("Escape"!==e.key)return;e.preventDefault(),e.stopPropagation();const t=this.renderRoot.querySelector(".inline-text layer-card-rte");if(t?.popupOpen)return t.closePopup?.();this._closeInline()},this._recent=(()=>{try{return JSON.parse(localStorage.getItem("layer-card-recent")??"[]")}catch{return[]}})(),this._layersH=Number(localStorage.getItem("layer-card-layers-h"))||260,this._dragSplit=e=>{e.preventDefault();const t=e.currentTarget;t.setPointerCapture(e.pointerId);const i=e.clientY,s=this._layersH,o=e=>{this._layersH=Math.max(120,Math.min(window.innerHeight-260,s+e.clientY-i)),this.requestUpdate()},a=()=>{t.removeEventListener("pointermove",o),t.removeEventListener("pointerup",a);try{localStorage.setItem("layer-card-layers-h",String(this._layersH))}catch{}};t.addEventListener("pointermove",o),t.addEventListener("pointerup",a)},this._uploading=""}set hass(e){const t=!this._hass;this._hass=e,t&&e&&async function(e){if(ws||!e)return ks();ws=!0;const t=e.connection;try{const e=await(t?.sendMessagePromise?.({type:"frontend/get_user_data",key:ys}));if(e?.value&&"object"==typeof e.value){xs={...ks(),...e.value};try{localStorage.setItem(_s,JSON.stringify(xs))}catch{}$s.forEach(e=>e())}}catch{}return ks()}(e).then(()=>this.requestUpdate()),!t&&this.workspace?this._hassTimer||(this._hassTimer=window.setTimeout(()=>{this._hassTimer=void 0,this.requestUpdate("hass")},1e3)):this.requestUpdate("hass")}_entityIds(){const e=this._hass?.states??{},t=Object.keys(e).length;return t!==this._idCache.n&&(this._idCache={n:t,ids:Object.keys(e).sort()}),this._idCache.ids}_entityList(){return this._entityIds(),this._idCache.list||(this._idCache.list=W`<datalist id="lc-entities">${this._idCache.ids.map(e=>W`<option value=${e}></option>`)}</datalist>`),this._idCache.list}get hass(){return this._hass}setConfig(e){this._config={...e,layers:[...e.layers??[]]},void 0===this._origJson&&(this._origJson=JSON.stringify(e)),this._selected>=this._config.layers.length&&(this._selected=this._config.layers.length-1);const t=JSON.stringify(this._config);void 0!==this._savedJson&&t!==this._savedJson&&this._pushUndo(this._savedJson),this._savedJson=t,this._publish()}shouldUpdate(){const e=performance.now();return this._live&&e-this._lastRender<150?(this._trail||(this._trail=window.setTimeout(()=>{this._trail=void 0,this.requestUpdate()},160)),!1):(this._lastRender=e,!0)}_pushUndo(e){this._undo.push(e),this._undo.length>100&&this._undo.shift(),this._redo=[]}_fireChanged(e){const t=JSON.stringify(e);void 0!==this._savedJson&&t!==this._savedJson&&this._pushUndo(this._savedJson),this._savedJson=t,this._send(e),this.requestUpdate()}_send(e){this.workspace?nt().dispatchEvent(new CustomEvent("config",{detail:e})):fo(this,"config-changed",{config:e})}_restore(e){const t=JSON.parse(e);this._config=t,this._savedJson=e,this._selected>=t.layers.length&&(this._selected=t.layers.length-1),this._publish(),this._send(t),this.requestUpdate()}undo(){const e=this._undo.pop();void 0!==e&&this._config&&(this._redo.push(JSON.stringify(this._config)),this._restore(e))}redo(){const e=this._redo.pop();void 0!==e&&this._config&&(this._undo.push(JSON.stringify(this._config)),this._restore(e))}connectedCallback(){super.connectedCallback(),this._loadHaEditors(),Di()||(Di()?Promise.resolve(!0):(Fi??=(async()=>{try{const e=window;if(e.loadCardHelpers){(await e.loadCardHelpers()).createCardElement({type:"tile",entity:"sun.sun"}),await Promise.race([customElements.whenDefined("hui-tile-card"),new Promise(e=>setTimeout(e,3e3))]);const t=customElements.get("hui-tile-card");await(t?.getConfigElement?.())}await Promise.race([customElements.whenDefined("ha-selector"),new Promise(e=>setTimeout(e,5e3))])}catch{}return Di()})(),Fi)).then(e=>e&&this.requestUpdate());const e=nt();if(!this.workspace)return this._registered||(e.active++,this._registered=!0),e.widthMode=this._widthMode,e.customWidth=this._customWidth,e.addEventListener("config",this._onBusConfig),this._detectDashWidth(),this._timer=window.setInterval(()=>this._detectDashWidth(),2e3),void this._publish();e.selected=this._selected,e.addEventListener("patch",this._onBusPatch),e.addEventListener("set-layer",this._onSetLayer),e.addEventListener("select",this._onBusSelect),e.addEventListener("multi",this._onBusMulti),e.addEventListener("measured",this._onBusMeasured),e.addEventListener("state",this._onBusState),e.addEventListener("undo",this._onBusUndo),e.addEventListener("pages",this._onBusPages),e.addEventListener("redo",this._onBusRedo),e.addEventListener("context",this._onBusContext),e.addEventListener("share",this._onBusShare),e.addEventListener("edit-text",this._onEditText),e.addEventListener("mode-reset",this._onModeReset),e.addEventListener("menu",this._onMenu),window.addEventListener("keydown",this._onKey,!0)}disconnectedCallback(){super.disconnectedCallback();const e=nt();this._registered&&(e.active=Math.max(0,e.active-1),this._registered=!1),e.removeEventListener("config",this._onBusConfig),e.removeEventListener("state",this._onBusState),e.removeEventListener("undo",this._onBusUndo),e.removeEventListener("redo",this._onBusRedo),e.removeEventListener("pages",this._onBusPages),e.removeEventListener("patch",this._onBusPatch),e.removeEventListener("set-layer",this._onSetLayer),e.removeEventListener("select",this._onBusSelect),e.removeEventListener("multi",this._onBusMulti),e.removeEventListener("measured",this._onBusMeasured),e.removeEventListener("context",this._onBusContext),e.removeEventListener("share",this._onBusShare),e.removeEventListener("mode-reset",this._onModeReset),e.removeEventListener("menu",this._onMenu),e.removeEventListener("edit-text",this._onEditText),this.workspace&&(e.gradEdit=void 0,e.layout="",e.scene=""),this._timer&&window.clearInterval(this._timer),window.removeEventListener("keydown",this._onKey,!0),rt("state")}_openModal(e){this._modal=e,this._menu=void 0,this._cp=void 0,nt().modal=!!e,!e||"add"!==e.kind&&"change"!==e.kind||(this._picked=[],this._previews.clear())}updated(){if(!this.workspace)return;const e=nt(),t=this._selected,i=this._layers[t];let s;const o=i&&this._fxOpen?.startsWith(`${t}:`)?Number(this._fxOpen.split(":")[1]):-1,a=o>=0?Ie(i)[o]:void 0;i||!this._config?.background_gradient||this._config.background_image?.url?"gradient_overlay"===a?.type&&!1!==a.enabled?s={index:t,key:`fx:${o}`}:i&&"shape"===this._panel&&i.shape?.gradient?s={index:t,key:"shape"}:i&&"shape"!==this._panel&&"card"!==this._panel&&i.background_gradient&&!i.background_image?.url&&(s={index:t,key:"background"}):s={index:-1,key:"card"},JSON.stringify(s)!==JSON.stringify(e.gradEdit)&&(e.gradEdit=s,rt("state"))}_publish(){const e=nt();this._config&&(e.configJson=JSON.stringify(this._config)),this._origJson&&(e.origJson=this._origJson),rt("state")}_selection(){return this._multi.length?this._multi:this._selected>=0?[this._selected]:[]}_copyLayers(){const e=this._selection().map(e=>this._layers[e]).filter(Boolean);if(!e.length)return;const t=JSON.stringify({layerCard:1,layers:e});try{localStorage.setItem("layer-card-clipboard",t)}catch{}navigator.clipboard?.writeText(t).catch(()=>{}),this._note=`Copied ${e.length} layer${e.length>1?"s":""}`}_pasteLayers(){let e;try{e=JSON.parse(localStorage.getItem("layer-card-clipboard")??"null")}catch{e=void 0}const t=(e?.layers??[]).filter(e=>e&&(e.card&&e.card.type||e.shape||e.text||e.picture||e.video||e.control||e.adjust||e.folder||e.share));if(!t.length)return void(this._note="Nothing to paste yet: copy a layer first");const i=new Set(this._layers.map(e=>e.name)),s=new Set(this._layers.map(e=>e.id).filter(e=>!!e)),o=new Set(t.map(e=>e.id).filter(Boolean)),a=eo(t.map(e=>JSON.parse(JSON.stringify(e))),s).map((e,s)=>{const a=t[s],n=!a.parent||!o.has(a.parent);n&&a.parent&&!this._layers.some(e=>e.id===a.parent)&&delete e.parent;const r=!!a.name&&i.has(a.name);return r&&(e.name=`${e.name} copy`),n&&r?hs(e):e}),n=[...this._layers,...a];this._setLayers(n);const r=this._layers.length-a.length;this._setMulti(a.length>1?a.map((e,t)=>r+t):[]),this._select(n.length-1),this._note=`Pasted ${a.length} layer${a.length>1?"s":""}`}_styleOf(e){const t={};for(const i of wo.STYLE_KEYS)void 0!==e[i]&&(t[i]=JSON.parse(JSON.stringify(e[i])));return t}_applyStyle(e){const t=this._selection(),i=this._layers.map((i,s)=>{if(!t.includes(s))return i;const o={...i};for(const e of wo.STYLE_KEYS)delete o[e];return xo({...o,...JSON.parse(JSON.stringify(e))})});this._setLayers(i)}_savedStyles(){return ks().styles??{}}_saveStyles(e){Ss(this._hass,{styles:e}),this.requestUpdate()}_renderStyles(e,t){const i=this._savedStyles(),s=Object.keys(i).sort();return W`<details class="section styles">
      <summary>Styles <span class="muted">copy the look between layers</span></summary>
      <div class="arrange-row">
        <button title="Copy this layer's look" @click=${()=>{this._styleClip=this._styleOf(t),this._note="Style copied"}}>Copy style</button>
        <button ?disabled=${!this._styleClip} title="Give the selected layers the copied look" @click=${()=>this._styleClip&&this._applyStyle(this._styleClip)}>Paste style</button>
      </div>
      <div class="arrange-row">
        <input type="text" class="style-name" placeholder="Name, e.g. Glass panel" />
        <button @click=${e=>{const s=e.target.parentElement?.querySelector(".style-name"),o=s?.value.trim();o&&(this._saveStyles({...i,[o]:this._styleOf(t)}),s&&(s.value=""),this._note=`Saved style "${o}"`)}}>Save style</button>
      </div>
      ${s.length?W`<div class="saved-styles">
            ${s.map(e=>W`<span class="chip">
                <button class="chip-apply" title="Apply to the selected layers" @click=${()=>this._applyStyle(i[e])}>${e}</button>
                <button class="chip-x" title="Forget this style" @click=${()=>{const t={...i};delete t[e],this._saveStyles(t)}}>✕</button>
              </span>`)}
          </div>`:W`<div class="muted">Saved styles are kept in this browser and work in every Layer Card.</div>`}
    </details>`}_setView(e){const t=nt();void 0!==e.grid&&(t.grid=e.grid),void 0!==e.rulers&&(t.rulers=e.rulers);try{localStorage.setItem("layer-card-view",JSON.stringify({grid:t.grid,rulers:t.rulers,showAll:t.showAll}))}catch{}rt("state"),this.requestUpdate()}_setMulti(e){const t=e.length>1?[...new Set(e)].sort((e,t)=>e-t):[];this._multi=t,nt().multi=t,rt("multi",t)}_arrange(e){const t=nt(),i=this._multi.filter(e=>this._layers[e]&&!this._layers[e].locked&&t.rects[e]?.width);if(i.length<2)return;const s=i.map(e=>t.rects[e]),o="dist-x"===e?ut(s,"x"):"dist-y"===e?ut(s,"y"):function(e,t){if(!e.length)return e;const i=Math.min(...e.map(e=>e.left)),s=Math.max(...e.map(e=>e.left+e.width)),o=Math.min(...e.map(e=>e.top)),a=Math.max(...e.map(e=>e.top+e.height));return e.map(e=>{switch(t){case"left":return{...e,left:i};case"right":return{...e,left:s-e.width};case"hcenter":return{...e,left:(i+s)/2-e.width/2};case"top":return{...e,top:o};case"bottom":return{...e,top:a-e.height};case"vcenter":return{...e,top:(o+a)/2-e.height/2}}})}(s,e),a=[...this._layers];i.forEach((e,i)=>{const n=a[e],r={};o[i].left===s[i].left||Zt(n.x)||(r.x=dt(o[i].left,t.canvas.width,n.x)),o[i].top===s[i].top||Zt(n.y)||(r.y=dt(o[i].top,t.canvas.height,n.y)),a[e]={...n,...r}}),this._setLayers(a)}_lineUp(e){const t=nt(),i=this._multi.filter(e=>this._layers[e]&&!this._layers[e].locked&&t.rects[e]?.width);if(i.length<2)return;const s="x"===e?"left":"top",o="x"===e?"width":"height";i.sort((e,i)=>t.rects[e][s]-t.rects[i][s]);const a=t.rects[i[0]];let n=a[s]+a[o]+this._gap;const r=[...this._layers];for(const s of i.slice(1)){const i=t.rects[s],l=r[s],c={};"x"===e?(Zt(l.x)||(c.x=dt(n,t.canvas.width,l.x)),Zt(l.y)||(c.y=dt(a.top,t.canvas.height,l.y))):(Zt(l.y)||(c.y=dt(n,t.canvas.height,l.y)),Zt(l.x)||(c.x=dt(a.left,t.canvas.width,l.x))),r[s]={...l,...c},n+=i[o]+this._gap}this._setLayers(r)}_wrap(e){const t=this._selection();if(!t.length)return;const i=this._layers,s=Tt("folder"===e?"folder":"space"),o=Math.max(...t),a=i[t[0]]?.parent,n=new Set(i.map(e=>e.name));let r=1;const l="folder"===e?"Folder":"Shared space";for(;n.has(`${l} ${r}`);)r++;const c="folder"===e?{name:`${l} ${r}`,id:s,folder:{}}:(()=>{const e=nt(),i=t.map(t=>e.rects[t]).filter(e=>e&&e.width),o=e.canvas.width||1,a=e.canvas.height||1,n=i.length?Math.min(...i.map(e=>e.left)):0,c=i.length?Math.min(...i.map(e=>e.top)):0,d=i.length?Math.max(...i.map(e=>e.left+e.width)):o,h=i.length?Math.max(...i.map(e=>e.top+e.height)):a,p=(e,t)=>Math.round(e/t*1e3)/10;return{name:`${l} ${r}`,id:s,share:{arrange:"row",gap:8},x:`${p(n,o)}%`,y:`${p(c,a)}%`,width:`${p(d-n,o)}%`,height:`${p(h-c,a)}%`}})();a&&"folder"===e&&(c.parent=a);const d=i.map((e,i)=>t.includes(i)?xo({...e,parent:s,group:void 0}):e);d.splice(o+1,0,c),this._setMulti([]),this._setLayers(d),this._select(o+1),"share"===e&&this._openModal({kind:"share",index:o+1})}_unwrap(){const e=this._selection(),t=this._layers,i=e.filter(e=>t[e]?.folder||t[e]?.share),s=new Set(i.map(e=>t[e].id)),o=t.map((o,a)=>{if(!i.includes(a)){if(o.parent&&s.has(o.parent))return xo({...o,parent:t[i.find(e=>t[e].id===o.parent)].parent});if(e.includes(a)&&o.parent){const e=Et(t).get(o.parent);return xo({...o,parent:void 0!==e?t[e].parent:void 0})}return e.includes(a)&&o.group?xo({...o,group:void 0}):o}}).filter(e=>!!e);this._setMulti([]),this._setLayers(o),this._select(-1)}_setParent(e,t){this._patchLayer(e,{parent:t||void 0,group:void 0})}_renderArrange(){const e=this._multi,t=(e.length?e:[this._selected]).some(e=>this._layers[e]?.group||this._layers[e]?.parent);if(e.length<2&&!t)return W``;const i=(t,i,s,o=2)=>W`<button title=${s} ?disabled=${e.length<o} @click=${()=>this._arrange(t)}>${i}</button>`;return W`<div class="arrange">
      ${e.length>=2?W`<div class="muted">${e.length} layers selected</div>`:J}
      <div class="arrange-row">
        ${i("left","⇤","Align left edges")}${i("hcenter","↔","Align centres across")}${i("right","⇥","Align right edges")}
        ${i("top","⤒","Align top edges")}${i("vcenter","↕","Align middles")}${i("bottom","⤓","Align bottom edges")}
        ${i("dist-x","⋯","Spread out evenly across",3)}${i("dist-y","⋮","Spread out evenly down",3)}
      </div>
      ${e.length>=2?W`<div class="arrange-row gap-row">
            <span class="muted">Line up with a gap of</span>
            <input type="number" min="0" max="400" .value=${String(this._gap)} @change=${e=>this._gap=Math.max(0,Number(e.target.value)||0)} /> px
            <button title="One after another across, the same gap between each" @click=${()=>this._lineUp("x")}>▤ Row</button>
            <button title="One under another, the same gap between each" @click=${()=>this._lineUp("y")}>▥ Column</button>
          </div>`:J}
      <div class="arrange-row">
        ${e.length>=2?W`<button title="Put them in a folder" @click=${()=>this._wrap("folder")}>📁 Folder</button>`:J}
        ${e.length>=2?W`<button title="Make them share one space" @click=${()=>this._wrap("share")}>▦ Share space</button>`:J}
        ${t?W`<button @click=${()=>this._unwrap()}>Take out</button>`:J}
      </div>
    </div>`}_select(e){this._selected=e,nt().selected=e,rt("select",e)}async _loadHaEditors(){try{if((()=>!customElements.get("hui-card-element-editor")||!customElements.get("hui-card-picker"))()&&window.loadCardHelpers){const e=await window.loadCardHelpers();let t=e.createCardElement({type:"vertical-stack",cards:[]}).constructor;t.getConfigElement||(await customElements.whenDefined("hui-vertical-stack-card"),t=customElements.get("hui-vertical-stack-card")),await(t.getConfigElement?.())}}catch{}this._haReady=!!customElements.get("hui-card-element-editor"),this._pickerReady=!!customElements.get("hui-card-picker")}_iconField(e,t){const i=()=>W`<layer-card-icon-picker .value=${e??""} @value-changed=${e=>{e.stopPropagation(),t(e.detail.value)}}></layer-card-icon-picker>`;if(!this._hass||!Di())return i();const s=!!e&&!e.includes(":");return W`${Ii(this._hass,{icon:{}},s?void 0:e||void 0,e=>t("string"==typeof e?e:""),{label:"Icon",fallback:i})}
      <details class="emoji-pick" ?open=${s}><summary>Emoji or icon grid${s?W` · ${e}`:J}</summary>${i()}</details>`}_actionWhere(e,t,i){const s="layer-card"===t?.action;return W`<div class="seg-row" role="radiogroup" aria-label=${`${e}: what it does`}>
      <button class=${s?"":"on"} role="radio" aria-checked=${s?"false":"true"} @click=${()=>s&&i(void 0)}>Home Assistant action</button>
      <button class=${s?"on":""} role="radio" aria-checked=${s?"true":"false"} @click=${()=>!s&&i({action:"layer-card"})}>In this card</button>
    </div>`}_localActionEditor(e,t){const i=e=>Array.isArray(e)?e.map(String):e?[String(e)]:[],s=i(e.show),o=i(e.hide),a=i(e.toggle),n=[...new Set(this._layers.map(e=>e.id||e.name).filter(e=>!!e))],r=this._config?$t(this._config,nt().layout):void 0,l=r?.pages??1,c=(i,s)=>{const o={...e,[i]:""===s?void 0:Number(s)};void 0===o[i]&&delete o[i],t(o)};return W`<div class="local-action">
      <div class="muted">Show, hide or toggle layers in this card, without a helper in Home Assistant. For a popup, put its layers in a hidden folder and show the folder from a button; a button inside it can hide it again. They reset when the page reloads.</div>
      ${n.length?W`<div class="local-list">${n.map(i=>W`<label class="inline">${i}
              <select @change=${n=>((i,n)=>{const r=(e,t)=>{const s=e.filter(e=>e!==i);return t&&s.push(i),s.length?1===s.length?s[0]:s:void 0},l={...e,show:r(s,"show"===n),hide:r(o,"hide"===n),toggle:r(a,"toggle"===n)};for(const e of Object.keys(l))void 0===l[e]&&delete l[e];t(l)})(i,n.target.value)}>
                ${[["","Leave"],["show","Show"],["hide","Hide"],["toggle","Toggle"]].map(([e,t])=>W`<option value=${e} ?selected=${(e=>s.includes(e)?"show":o.includes(e)?"hide":a.includes(e)?"toggle":"")(i)===e}>${t}</option>`)}
              </select></label>`)}</div>`:W`<div class="muted">Give layers names to show or hide them here.</div>`}
      ${l>1||void 0!==e.page?W`<label>Scroll to page <input type="number" min="1" max=${l} .value=${void 0===e.page?"":String(e.page)} placeholder="stay"
            @change=${e=>c("page",e.target.value)} /></label>`:J}
      ${this._config?.scenes?.length?W`<label>Switch scene <select @change=${i=>{const s=i.target.value,o={...e,scene:"-"===s?void 0:s};void 0===o.scene&&delete o.scene,t(o)}}>
            <option value="-" ?selected=${void 0===e.scene}>Stay</option>
            <option value="" ?selected=${""===e.scene}>Base</option>
            ${this._config.scenes.map(t=>W`<option value=${t.id} ?selected=${e.scene===t.id}>${t.name??t.id}</option>`)}
            <option value="next" ?selected=${"next"===e.scene}>Next scene (go round)</option>
          </select></label>`:J}
      <label>Put back after <input type="number" min="0" step="1" .value=${void 0===e.reset_after?"":String(e.reset_after)} placeholder="never"
        @change=${e=>c("reset_after",e.target.value)} /> seconds</label>
    </div>`}_haAction(e,t,i,s){return Ii(this._hass,{ui_action:{}},t,e=>{const t=e;i(t&&"object"==typeof t&&t.action?t:void 0)},{label:e,helper:s,fallback:()=>W``})}_deviceEntities(e){const t=this._devicePick.get(e);if(!t)return;const i=this._hass?.entities??{};return Object.keys(i).filter(e=>i[e]?.device_id===t)}_deviceField(e,t){const i=this._hass?.devices??{};if(!Object.keys(i).length)return W``;const s=this._hass?.entities??{},o=this._devicePick.get(e)??(t?s[t]?.device_id:void 0)??"",a=t=>{"string"==typeof t&&t?this._devicePick.set(e,t):this._devicePick.delete(e),this.requestUpdate()};return Ii(this._hass,{device:{}},o||void 0,a,{label:"Device (optional, narrows the list)",fallback:()=>W`<label>Device (optional, narrows the list) <select @change=${e=>a(e.target.value)}>
          <option value="">Any device</option>
          ${Object.entries(i).map(([e,t])=>[e,t.name_by_user||t.name||e]).sort((e,t)=>e[1].localeCompare(t[1])).map(([e,t])=>W`<option value=${e} ?selected=${e===o}>${t}</option>`)}</select></label>`})}_entityField(e,t,i,s,o="",a){const n=`lc-ents-${(s??["all"]).join("-")}${a?`-${a.length}`:""}`;return Ii(this._hass,qi(s,!1,a),t||void 0,e=>i("string"==typeof e?e:""),{label:e,placeholder:o,fallback:()=>W`<label>${e} <input type="text" list=${n} .value=${t??""} placeholder=${o}
          @change=${e=>i(e.target.value.trim())} /></label>
        <datalist id=${n}>${this._entityIds().filter(e=>(!s?.length||s.includes(e.split(".")[0]))&&(!a||a.includes(e))).map(e=>W`<option value=${e}>${this._hass?.states?.[e]?.attributes?.friendly_name??""}</option>`)}</datalist>`})}get _layers(){return this._config?.layers??[]}_commit(e,t=!0){this._config=e,this._publish(),t&&this._fireChanged(e)}_setLayers(e,t=!0){this._config&&this._commit({...this._config,layers:e},t)}_patchLayer(e,t,i=!0){const s=[...this._layers],o=s[e];if(t=nt().scene?xt(s[e],t,nt().scene):bt(s[e],t,nt().layout||void 0),s[e]=xo({...s[e],...t}),this._fanOut&&e===this._selected&&this._multi.length>1)for(const t of this._multi)t!==e&&s[t]&&!s[t].locked&&(s[t]=xo(vs(s[t],o,s[e])));this._setLayers(s,i)}_patchCard(e){this._config&&this._commit(xo({...this._config,...e}))}_detectDashWidth(){const e=[];for(const t of nt().cards){const i=t.isConnected?t.getBoundingClientRect().width:0;i>0&&e.push({json:t.configJson,w:i})}const t=e.find(e=>e.json===this._origJson)??(1===e.length?e[0]:void 0),i=Math.round(t?.w??0);i!==this._dashWidth&&(this._dashWidth=i,nt().dashWidth=i,rt("state"))}_addLayer(){this._multi.length&&this._setMulti([]);const e=[...this._layers,{name:`Layer ${this._layers.length+1}`,card:{type:"markdown",content:"New layer"},x:10,y:10,width:40,height:"auto"}];this._setLayers(e),this._select(e.length-1),this._panel="picker"}_addShape(e,t=!1){this._multi.length&&this._setMulti([]);const i=t?{type:"rectangle",gradient:{type:"linear",angle:180,colors:["#03a9f4","rgba(3,169,244,0)"]}}:"line"===e?{type:e,stroke:"#ffffff",stroke_width:3}:{type:e,fill:"#03a9f4"},s=t||"rectangle"===e,o=[...this._layers,{name:t?"Gradient":qt[e],shape:i,x:s?0:35,y:s?0:30,width:s?100:30,height:"line"===e?4:s?100:40,interactive:!1}];this._setLayers(o),this._select(o.length-1),this._panel="shape"}_gradientEditor(e,t,i=!0){const s=e.colors??[];return W`${i?W`<label>Gradient type <select @change=${i=>t({...e,type:i.target.value})}>
            ${[["linear","Linear"],["radial","Radial"],["conic","Angle"]].map(([t,i])=>W`<option value=${t} ?selected=${(e.type??"linear")===t}>${i}</option>`)}
          </select></label>`:J}
      ${"radial"!==e.type?this._range("Angle",Number(e.angle??180),0,360,1,"°",i=>t({...e,angle:i})):J}
      ${s.map((i,o)=>{const a="number"==typeof e.stops?.[o]?e.stops[o]:s.length>1?Math.round(o/(s.length-1)*100):0;return W`<div class="with-link">
          ${this._colorField(`Colour ${o+1}`,i,i=>t({...e,colors:s.map((e,t)=>t===o?i??"transparent":e)}))}
          <span class="pair stop-pos"><input type="number" class="small" min="0" max="100" .value=${String(a)} title="Where this colour sits (%)"
            @change=${i=>{const a=s.map((t,i)=>"number"==typeof e.stops?.[i]?e.stops[i]:s.length>1?Math.round(i/(s.length-1)*100):0);a[o]=Math.max(0,Math.min(100,Number(i.target.value)||0)),t({...e,stops:a})}} /><span class="muted">%</span></span>
          ${s.length>2?W`<button class="link-btn" title="Remove this colour" @click=${()=>t({...e,colors:s.filter((e,t)=>t!==o),stops:e.stops?.filter((e,t)=>t!==o)})}>✕</button>`:J}
        </div>`})}
      <button @click=${()=>t({...e,colors:[...s,s[s.length-1]??"#ffffff"],stops:e.stops?[...e.stops,100]:void 0})}>+ Colour stop</button>
      <div class="muted">Tip: drag the gradient's ends and colours on the canvas. Click its line to add a colour.</div>`}_renderShapeEditor(e,t){const i=t.shape,s=t=>{const s={...i,...t};for(const e of Object.keys(s))void 0===s[e]&&delete s[e];this._patchLayer(e,{shape:s})},o=i.gradient,a=o?o.type??"linear":"solid",n=o?.colors??[];return W`<div class="section">
      <div class="grid2">
        <label>Shape
          <select @change=${e=>s({type:e.target.value})}>
            ${Object.keys(qt).map(e=>W`<option value=${e} ?selected=${i.type===e}>${qt[e]}</option>`)}
          </select>
        </label>
        <label>Fill
          <select @change=${e=>{const t=e.target.value;s("solid"===t?{gradient:void 0,fill:i.fill??n[0]??"#03a9f4"}:{gradient:{type:t,angle:o?.angle??180,colors:n.length>=2?n:[i.fill??"#03a9f4","rgba(0,0,0,0)"]}})}}>
            ${[["solid","Solid colour"],["linear","Linear gradient"],["radial","Radial gradient"],["conic","Angle gradient"]].map(([e,t])=>W`<option value=${e} ?selected=${a===e}>${t}</option>`)}
          </select>
        </label>
      </div>
      ${o?this._gradientEditor(o,e=>s({gradient:e}),!1):"line"===i.type?J:this._colorField("Fill colour",i.fill,e=>s({fill:e}))}
      ${this._colorField("line"===i.type?"Line colour":"Outline colour",i.stroke,e=>s({stroke:e}))}
      ${this._range("line"===i.type?"Thickness":"Outline width",Number(i.stroke_width??("line"===i.type?2:0)),0,40,1,"px",e=>s({stroke_width:e||void 0}))}
      ${"rectangle"===i.type?this._range("Corner radius",Number(i.radius??0),0,200,1,"px",e=>s({radius:e||void 0})):J}
      ${"polygon"===i.type||"star"===i.type?this._range("star"===i.type?"Points":"Sides",Number(i.sides??("star"===i.type?5:6)),3,24,1,"",e=>s({sides:e})):J}
    </div>`}_toggleLockScale(e){const t=this._layers[e];if(!t)return;if(t.lock_scale)return void this._patchLayer(e,{lock_scale:void 0});const i=nt().rects[e];if(!i||!i.width||!i.height)return void(this._note="Show the layer first, so its size can be measured");const s={lock_scale:{width:Math.round(i.width),height:Math.round(i.height)}};void 0!==t.height&&"auto"!==t.height||(s.height=`${Math.round(i.height)}px`),this._patchLayer(e,s)}_duplicate(e){this._multi.length&&this._setMulti([]);const t=this._layers[e],i=JSON.parse(JSON.stringify(t));i.name=`${i.name??"Layer"} copy`;const s=[...this._layers],o=t.folder||t.share?Lt(this._layers,e):[],a=new Map,n=e=>{if(e.id){const t=Tt(e.folder?"folder":"space");a.set(e.id,t),e.id=t}};n(i),Object.assign(i,hs(i));const r=o.map(e=>{const t=JSON.parse(JSON.stringify(this._layers[e]));return n(t),t});for(const e of r)e.parent&&a.has(e.parent)&&(e.parent=a.get(e.parent));s.splice(e+1,0,...r,i),this._setLayers(s),this._select(e+1+r.length)}_delete(e){const t=this._multi.length?[...new Set([...this._multi,e])]:[e],i=[...new Set(t.flatMap(e=>[e,...Lt(this._layers,e)]))].filter(e=>e>=0);this._multi.length&&this._setMulti([]);const s=this._layers.filter((e,t)=>!i.includes(t));this._setLayers(s),this._select(Math.min(e,s.length-1))}_move(e,t){this._multi.length&&this._setMulti([]),t<0||t>=this._layers.length||e===t||(this._setLayers(pt(this._layers,e,t)),this._select(t))}render(){if(!this._config)return J;if(!this.workspace){const e=this._config.design,t=this._config.layers.length;return W`<div class="launcher">
        <button class="edit-btn" @click=${()=>function(e,t,i){const s=nt();if(!s.configJson||Bt?.open)return;Bt=document.createElement("dialog"),Bt.className="lc-ws",Bt.innerHTML=`<style>\n.lc-ws {\n  width: 100vw; height: 100vh; max-width: none; max-height: none; margin: 0;\n  padding: 0; border: none; border-radius: 0; background: #1e1e1e; color: #ddd;\n  font: 13px var(--ha-font-family-body, Roboto, sans-serif);\n}\n.lc-ws::backdrop { background: rgba(0,0,0,.6); }\n.lc-ws .ws { display: grid; height: 100%; grid-template-columns: 44px 1fr var(--lc-side, 400px); grid-template-rows: 40px 1fr 30px; }\n.lc-ws .opts { grid-column: 1 / -1; display: flex; align-items: center; gap: 6px; padding: 0 10px;\n  background: #323232; border-bottom: 1px solid #1a1a1a; }\n.lc-ws .opts .title { font-weight: 500; margin-right: 12px; color: #fff; }\n.lc-ws .opts .spacer { flex: 1; }\n.lc-ws .pv { position: absolute; inset: 0; z-index: 50; background: rgba(20,20,20,.92); display: flex; flex-direction: column;\n  align-items: center; justify-content: center; gap: 14px; }\n.lc-ws .pv-bar { display: flex; align-items: center; gap: 14px; color: #ddd; }\n.lc-ws .pv-phone { position: relative; border: 10px solid #0b0b0b; border-radius: 34px; overflow: hidden; background: #000;\n  box-shadow: 0 0 0 2px #444, 0 20px 60px rgba(0,0,0,.6); box-sizing: content-box; }\n.lc-ws .pv-scroll { position: absolute; inset: 0; overflow-y: auto; overflow-x: hidden; scrollbar-width: none; }\n.lc-ws .pv-scroll::-webkit-scrollbar { display: none; }\n.lc-ws .pv-scroll > layer-card { display: block; width: 100%; }\n.lc-ws button { font: inherit; color: #ddd; background: #3c3c3c; border: 1px solid #222; border-radius: 4px;\n  padding: 4px 10px; cursor: pointer; }\n.lc-ws button:hover { background: #4a4a4a; }\n.lc-ws button.primary { background: var(--primary-color, #03a9f4); color: #fff; border-color: transparent; }\n.lc-ws .zoom-val { min-width: 52px; text-align: center; font-variant-numeric: tabular-nums; }\n.lc-ws .tools { background: #323232; border-right: 1px solid #1a1a1a; display: flex; flex-direction: column;\n  align-items: center; padding-top: 8px; gap: 4px; }\n.lc-ws .tools button { width: 32px; height: 32px; padding: 0; font-size: 16px; background: transparent; border-color: transparent; }\n.lc-ws .tools button.on { background: #555; border-color: #666; }\n.lc-ws .view { position: relative; overflow: hidden; background: #262626; }\n.lc-ws .view > layer-card { position: absolute; inset: 0; color: var(--primary-text-color, #212121); font-size: 14px; }\n.lc-ws .view.hand, .lc-ws .view.hand * { cursor: grab !important; }\n.lc-ws .view.panning, .lc-ws .view.panning * { cursor: grabbing !important; }\n.lc-ws .view.zoom, .lc-ws .view.zoom * { cursor: zoom-in !important; }\n.lc-ws .view.zoom.out, .lc-ws .view.zoom.out * { cursor: zoom-out !important; }\n.lc-ws .side { grid-row: 2; grid-column: 3; overflow: hidden; display: flex; flex-direction: column; min-height: 0;\n  background: #2b2b2b; color: #ddd; border-left: 1px solid #1a1a1a;\n  --card-background-color: #2b2b2b; --primary-text-color: #e0e0e0; --secondary-text-color: #9e9e9e; --divider-color: #3a3a3a;\n  --primary-background-color: #1f1f1f; --secondary-background-color: #252525; --input-fill-color: #1f1f1f;\n  --mdc-text-field-fill-color: #1f1f1f; --mdc-select-fill-color: #1f1f1f; --mdc-text-field-ink-color: #e0e0e0;\n  --mdc-text-field-label-ink-color: #9e9e9e; --mdc-select-ink-color: #e0e0e0; --mdc-select-label-ink-color: #9e9e9e;\n  --code-editor-background-color: #1f1f1f; --sidebar-background-color: #252525; --ha-card-background: #2b2b2b;\n  color-scheme: dark;\n  /* Home Assistant's own pickers and menus: dark surfaces to go with the light text, whatever the HA theme. */\n  --mdc-theme-surface: #2b2b2b; --mdc-theme-on-surface: #e0e0e0; --mdc-theme-text-primary-on-background: #e0e0e0;\n  --mdc-theme-text-secondary-on-background: #9e9e9e; --mdc-theme-text-hint-on-background: #8a8a8a; --mdc-theme-text-icon-on-background: #bdbdbd;\n  --mdc-theme-background: #1f1f1f; --mdc-ripple-color: #fff; --paper-item-icon-color: #bdbdbd; --state-icon-color: #bdbdbd;\n  --ha-color-surface-default: #2b2b2b; --ha-color-surface-low: #252525; --ha-color-surface-lower: #1f1f1f;\n  --ha-color-text-primary: #e0e0e0; --ha-color-text-secondary: #9e9e9e; --ha-color-text-disabled: #6e6e6e;\n  --ha-color-on-neutral-quiet: #e0e0e0; --ha-color-on-neutral-normal: #e0e0e0; --ha-color-on-neutral-loud: #fff;\n  --ha-color-fill-neutral-quiet-resting: #333; --ha-color-fill-neutral-quiet-hover: #3d3d3d; --ha-color-fill-neutral-quiet-active: #474747;\n  --ha-color-fill-neutral-normal-resting: #3a3a3a; --ha-color-fill-neutral-normal-hover: #444; --ha-color-fill-neutral-normal-active: #4e4e4e;\n  --ha-color-fill-neutral-loud-resting: #5a5a5a; --ha-color-fill-neutral-loud-hover: #646464; --ha-color-fill-neutral-loud-active: #6e6e6e;\n  --ha-color-border-neutral-quiet: #3a3a3a; --ha-color-border-neutral-normal: #4a4a4a; --ha-color-border-neutral-loud: #6a6a6a;\n  --wa-color-surface-default: #2b2b2b; --wa-color-surface-raised: #333; --wa-color-surface-lowered: #1f1f1f; --wa-color-surface-border: #4a4a4a;\n  --wa-color-text-normal: #e0e0e0; --wa-color-text-quiet: #9e9e9e;\n  --wa-color-neutral-fill-quiet: #333; --wa-color-neutral-fill-normal: #3a3a3a; --wa-color-neutral-on-quiet: #e0e0e0; --wa-color-neutral-on-normal: #e0e0e0;\n  --wa-color-neutral-border-quiet: #3a3a3a; --wa-color-neutral-border-normal: #4a4a4a;\n  /* Form fields: HA's picker fields (entity, icon, device…) and inputs read these for their filled background. */\n  --ha-color-form-background: #1f1f1f; --ha-color-form-background-hover: #262626; --ha-color-form-background-disabled: #2a2a2a;\n  --ha-dialog-surface-background: #2b2b2b; --input-ink-color: #e0e0e0; --input-label-ink-color: #9e9e9e;\n  --input-idle-line-color: #5a5a5a; --input-hover-line-color: #8a8a8a; --input-disabled-fill-color: #2a2a2a;\n  --wa-form-control-background-color: #1f1f1f; --wa-form-control-value-color: #e0e0e0; --wa-form-control-label-color: #9e9e9e;\n  --wa-form-control-placeholder-color: #8a8a8a; --wa-form-control-border-color: #4a4a4a; }\n.lc-ws select option, .lc-ws select optgroup { background: #2b2b2b; color: #e0e0e0; }\n.lc-ws .side-ed { flex: 1; min-height: 0; display: flex; flex-direction: column; }\n.lc-ws .side-ed > layer-card-editor { flex: 1; min-height: 0; display: flex; flex-direction: column; }\n.lc-ws .nav { border-bottom: 6px solid #1a1a1a; padding: 8px 12px 10px; flex: none; }\n.lc-ws .nav-head { display: flex; align-items: center; justify-content: space-between; font-weight: 600; color: #fff; font-size: 13px; }\n.lc-ws .nav-head button { background: transparent; border: none; padding: 2px 6px; color: #aaa; }\n.lc-ws .nav-box { position: relative; height: 120px; margin-top: 8px; background: #1f1f1f; border-radius: 6px; overflow: hidden; cursor: pointer; touch-action: none; }\n.lc-ws .nav-box canvas { position: absolute; inset: 0; width: 100%; height: 100%; }\n.lc-ws .nav-zoom { display: flex; align-items: center; gap: 8px; margin-top: 8px; color: #aaa; font-size: 12px; }\n.lc-ws .nav-zoom input { flex: 1; accent-color: #ddd; }\n.lc-ws .nav.folded .nav-box, .lc-ws .nav.folded .nav-zoom { display: none; }\n.lc-ws .menubar { display: flex; align-items: center; gap: 2px; }\n.lc-ws .menubar > .m { position: relative; }\n.lc-ws .menubar > .m > button { background: transparent; border-color: transparent; padding: 5px 10px; }\n.lc-ws .menubar > .m.open > button, .lc-ws .menubar > .m > button:hover { background: #4a4a4a; color: #fff; }\n.lc-ws .menu { position: absolute; left: 0; top: calc(100% + 4px); z-index: 60; min-width: 240px; display: none; flex-direction: column;\n  background: #383838; border: 1px solid #1a1a1a; border-radius: 6px; padding: 5px 0; box-shadow: 0 10px 30px rgba(0,0,0,.6); }\n.lc-ws .m.open .menu { display: flex; }\n.lc-ws .menu button { display: flex; justify-content: space-between; gap: 24px; background: transparent; border: none; border-radius: 0;\n  padding: 7px 16px; text-align: left; color: #ddd; }\n.lc-ws .menu button:hover { background: var(--primary-color, #03a9f4); color: #fff; }\n.lc-ws .menu button .k { color: #999; }\n.lc-ws .menu button:hover .k { color: #fff; }\n.lc-ws .menu button.on::before { content: "✓ "; }\n.lc-ws .menu hr { border: none; border-top: 1px solid #4a4a4a; margin: 5px 0; width: 100%; }\n.lc-ws .opts .vsep { width: 1px; height: 22px; background: #555; margin: 0 6px; }\n.lc-ws .opts .ver { color: #888; margin-right: 6px; font-size: 12px; }\n.lc-ws .grip { grid-row: 2; grid-column: 3; justify-self: start; width: 8px; margin-left: -4px; z-index: 6;\n  cursor: col-resize; touch-action: none; }\n.lc-ws .grip:hover, .lc-ws .grip.on { background: var(--primary-color, #03a9f4); opacity: .6; }\n.lc-ws .tools .sep { width: 24px; border-top: 1px solid #555; margin: 4px 0; }\n.lc-ws .keys { position: absolute; inset: 0; z-index: 20; display: none; align-items: center; justify-content: center;\n  background: rgba(0,0,0,.55); }\n.lc-ws .keys.on { display: flex; }\n.lc-ws .keys .sheet { background: #2b2b2b; color: #ddd; border: 1px solid #444; border-radius: 8px; padding: 16px 20px;\n  max-width: 760px; max-height: 80vh; overflow: auto; box-shadow: 0 10px 40px rgba(0,0,0,.5); }\n.lc-ws .keys h3 { margin: 0 0 10px; color: #fff; font-weight: 500; }\n.lc-ws .keys .cols { columns: 2; column-gap: 28px; }\n.lc-ws .keys .k { display: flex; justify-content: space-between; gap: 16px; padding: 3px 0; break-inside: avoid; }\n.lc-ws .keys kbd { background: #444; border: 1px solid #555; border-bottom-width: 2px; border-radius: 4px; padding: 0 6px;\n  font: 12px ui-monospace, monospace; color: #fff; white-space: nowrap; }\n.lc-ws .mode-bar { position: absolute; left: 50%; top: 10px; translate: -50% 0; z-index: 5; display: none;\n  background: #323232; border: 1px solid #555; border-radius: 6px; padding: 4px 6px 4px 12px; gap: 8px; align-items: center; }\n.lc-ws .mode-bar.on { display: flex; }\n.lc-ws .cond-toggle { position: absolute; right: 12px; top: 10px; z-index: 5; display: flex; align-items: center; gap: 8px;\n  background: #323232; border: 1px solid #555; border-radius: 16px; padding: 4px 6px 4px 12px; cursor: pointer; user-select: none; }\n.lc-ws .cond-toggle .sw { width: 30px; height: 16px; border-radius: 8px; background: #666; position: relative; transition: background .15s; }\n.lc-ws .cond-toggle .sw::after { content: ""; position: absolute; left: 2px; top: 2px; width: 12px; height: 12px; border-radius: 50%;\n  background: #fff; transition: left .15s; }\n.lc-ws .cond-toggle.on .sw { background: var(--primary-color, #03a9f4); }\n.lc-ws .cond-toggle.on .sw::after { left: 16px; }\n.lc-ws .status { grid-column: 1 / -1; background: #323232; border-top: 1px solid #1a1a1a; display: flex;\n  align-items: center; gap: 16px; padding: 0 10px; font-size: 12px; color: #aaa; }\n.lc-ws .status button { padding: 2px 10px; font-size: 12px; }\n.lc-ws .status .perf { border-radius: 4px; }\n.lc-ws .status .perf.light { background: #24391f; color: #9ccc65; border-color: #2f4a28; }\n.lc-ws .status .perf.medium { background: #3d3418; color: #ffca28; border-color: #5a4a1a; }\n.lc-ws .status .perf.heavy { background: #3d1f1f; color: #ef9a9a; border-color: #5a2828; }\n.lc-ws .status .st-hint { color: #888; }\n.lc-ws .status .spacer { flex: 1; }\n\n\n.lc-ws .pm-btn, .lc-ws .p-title, .lc-ws .p-prev, .lc-ws .pbar, .lc-ws .pmenu, .lc-ws .pm-back, .lc-ws .p-head, .lc-ws .p-hint { display: none; }\n.lc-ws.touch .view { touch-action: none; }\n.lc-ws.touch { --lc-touch: 1.25; --lc-touch-hit: 1; }\n/* Clear the iPhone's status bar and notch at the top, and use the height the browser really shows. */\n.lc-ws.phone { --lc-st: var(--lc-safe-top, max(60px, calc(env(safe-area-inset-top, 0px) + 12px))); height: 100vh; height: 100dvh; }\n.lc-ws.phone .ws { grid-template-columns: minmax(0, 1fr); grid-template-rows: 48px 1fr auto; position: relative;\n  box-sizing: border-box; padding-top: var(--lc-st); background: #323232; }\n.lc-ws.phone .tools, .lc-ws.phone .grip, .lc-ws.phone .status, .lc-ws.phone .menubar, .lc-ws.phone .opts .title,\n.lc-ws.phone .opts .vsep, .lc-ws.phone .opts [data-a="in"], .lc-ws.phone .opts [data-a="out"], .lc-ws.phone .opts [data-a="100"],\n.lc-ws.phone .opts [data-a="fit"], .lc-ws.phone .opts .zoom-val, .lc-ws.phone .opts .spacer,\n.lc-ws.phone .opts .ver, .lc-ws.phone .nav, .lc-ws.phone .cond-toggle { display: none !important; }\n.lc-ws.phone .opts { gap: 6px; padding: 0 8px; min-width: 0; }\n.lc-ws.phone .pbar, .lc-ws.phone .view { min-width: 0; }\n.lc-ws.phone .opts button { min-width: 38px; height: 36px; border-radius: 18px; padding: 0 10px; background: #3a3a3a; border: none; font-size: 16px; }\n.lc-ws.phone .opts button.primary { background: var(--primary-color, #03a9f4); font-weight: 600; font-size: 14px; padding: 0 14px; }\n.lc-ws.phone .pm-btn, .lc-ws.phone .p-prev { display: inline-block; }\n.lc-ws.phone .p-title { display: block; flex: 1; min-width: 0; text-align: center; font-weight: 600; font-size: 15px; color: #fff;\n  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.lc-ws.phone .view { grid-row: 2; grid-column: 1; }\n/* Pages: the layers list, adding, every setting. They cover the canvas and the bottom bar. */\n.lc-ws.phone .side { position: absolute; left: 0; right: 0; top: 100%; bottom: auto; height: calc(100% - 48px - var(--lc-st)); z-index: 40;\n  border-left: none; transition: top .2s ease; }\n.lc-ws.phone.page-open .side { top: calc(48px + var(--lc-st)); }\n.lc-ws.phone .p-head { display: flex; align-items: center; gap: 8px; height: 48px; flex: none; padding: 0 8px; border-bottom: 1px solid #1a1a1a; }\n.lc-ws .p-head button { height: 36px; border-radius: 18px; border: none; background: #3a3a3a; padding: 0 14px; font-size: 15px; }\n.lc-ws .p-head .p-ht { flex: 1; text-align: center; font-weight: 600; font-size: 16px; color: #fff; margin-right: 60px; }\n/* The bottom bar. */\n.lc-ws.phone .pbar { display: block; grid-row: 3; grid-column: 1; background: #1f1f1f; border-top: 1px solid #333; z-index: 31;\n  padding: 6px 8px calc(6px + env(safe-area-inset-bottom)); }\n.lc-ws .p-tabs, .lc-ws .p-acts { display: flex; justify-content: space-around; }\n.lc-ws .p-tabs button, .lc-ws .p-acts button { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 3px; background: transparent;\n  border: none; border-radius: 10px; font-size: 11px; color: #aaa; padding: 6px 0; min-height: 50px; }\n.lc-ws .p-tabs .ic, .lc-ws .p-acts .ic { font-size: 21px; line-height: 22px; }\n.lc-ws .p-acts button.on { color: var(--primary-color, #03a9f4); }\n.lc-ws .p-acts button:disabled { opacity: .35; }\n.lc-ws .p-sel { display: none; }\n.lc-ws.has-sel .p-sel { display: block; }\n.lc-ws.has-sel .p-tabs { display: none; }\n.lc-ws .p-chips { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; padding: 2px 0 8px; }\n.lc-ws .p-chips::-webkit-scrollbar { display: none; }\n.lc-ws .p-chips button { flex: none; height: 34px; border-radius: 17px; padding: 0 14px; border: none; background: #333; font-size: 14px; color: #ddd; }\n.lc-ws .p-chips button.on { background: var(--primary-color, #03a9f4); color: #fff; }\n.lc-ws .p-strip { background: #2a2a2a; border-radius: 16px; padding: 12px; margin-bottom: 6px; display: flex; flex-direction: column; gap: 10px; }\n.lc-ws .p-strip .lbl { font-size: 11px; color: #9a9a9a; text-transform: uppercase; letter-spacing: .05em; }\n.lc-ws .p-strip .row { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }\n.lc-ws .p-strip .num { flex: 1; min-width: 70px; background: #383838; border-radius: 10px; height: 40px; display: flex; align-items: center;\n  justify-content: space-between; padding: 0 10px; font-variant-numeric: tabular-nums; }\n.lc-ws .p-strip .num small { color: #9a9a9a; }\n.lc-ws .p-strip .num b { font-weight: 600; color: #fff; }\n.lc-ws .p-strip .pb { min-width: 44px; height: 40px; border-radius: 10px; border: none; background: #444; font-size: 17px; padding: 0 10px; }\n.lc-ws .p-strip .pb.on { background: var(--primary-color, #03a9f4); color: #fff; }\n.lc-ws .p-strip .pb.wide { flex: 1; font-size: 14px; }\n.lc-ws .p-strip input[type="range"] { width: 100%; height: 30px; accent-color: var(--primary-color, #03a9f4); }\n.lc-ws .p-strip .sw { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }\n.lc-ws .p-strip .sw button { width: 34px; height: 34px; border-radius: 17px; border: 2px solid #2a2a2a; padding: 0; box-shadow: 0 0 0 1px #555; }\n.lc-ws .p-strip .sw button.on { border-color: #fff; }\n.lc-ws .p-strip .sw label { width: 34px; height: 34px; border-radius: 17px; overflow: hidden; position: relative;\n  background: conic-gradient(red, yellow, lime, cyan, blue, magenta, red); box-shadow: 0 0 0 1px #555; }\n.lc-ws .p-strip .sw input[type="color"] { position: absolute; inset: 0; opacity: 0; width: 100%; height: 100%; }\n.lc-ws .p-strip .ent { flex: 1; min-width: 0; }\n.lc-ws .p-strip select { flex: 1; height: 40px; border-radius: 10px; background: #383838; color: #eee; border: none; font-size: 15px; padding: 0 8px; }\n.lc-ws .p-strip .muted { color: #9a9a9a; font-size: 13px; }\n.lc-ws.phone .p-hint { display: block; position: absolute; left: 50%; top: calc(58px + var(--lc-st)); translate: -50% 0; z-index: 35; pointer-events: none;\n  background: rgba(0,0,0,.78); color: #fff; padding: 7px 14px; border-radius: 16px; font-size: 13px; white-space: nowrap;\n  opacity: 0; transition: opacity .3s; }\n.lc-ws.phone .p-hint.on { opacity: 1; }\n/* The ⋯ menu. */\n.lc-ws.phone .pm-back.on { display: block; position: absolute; inset: 0; z-index: 70; background: rgba(0,0,0,.5); }\n.lc-ws.phone .pmenu.on { display: flex; flex-direction: column; position: absolute; left: 0; top: 0; bottom: 0; width: min(300px, 84vw); z-index: 71; padding-top: calc(8px + var(--lc-st)) !important;\n  background: #2b2b2b; overflow-y: auto; box-shadow: 10px 0 30px rgba(0,0,0,.5); padding: 8px 0 20px; }\n.lc-ws .pmenu h4 { margin: 12px 16px 4px; font-size: 11px; text-transform: uppercase; letter-spacing: .08em; color: #888; font-weight: 600; }\n.lc-ws .pmenu button { background: transparent; border: none; border-radius: 0; text-align: left; padding: 12px 16px; font-size: 15px;\n  display: flex; justify-content: space-between; }\n.lc-ws .pmenu button .k { display: none; }\n.lc-ws .pmenu button.on::after { content: "✓"; color: var(--primary-color, #03a9f4); }\n.lc-ws.phone .mode-bar { top: 8px; }\n\n</style><div class="ws">\n    <div class="opts">\n      <button class="pm-btn" data-p="menu" title="Menu">⋯</button>\n      <span class="title">Layer Card</span>\n      <div class="menubar">\n        <div class="m" data-menu="file"><button>File</button><div class="menu">\n          <button data-a="new">New…</button>\n          <hr><button data-a="ai">✨ Describe it (AI builder)…</button>\n          <button data-a="gallery">Starter designs…</button>\n          <button data-a="import-design">Import design file…</button>\n          <button data-a="import-yaml">Paste YAML (card or view)…</button>\n          <button data-a="import-picture">Picture…</button>\n          <button data-a="import-layers">Photoshop or Figma (PSD, SVG)…</button>\n          <hr><button data-a="export">Export design…</button>\n          <button data-a="save-design">Save selection as my design…</button>\n          <hr><button data-a="copy-yaml">Copy card YAML</button>\n        </div></div>\n        <div class="m" data-menu="edit"><button>Edit</button><div class="menu">\n          <button data-a="undo">Undo <span class="k">Ctrl Z</span></button>\n          <button data-a="redo">Redo <span class="k">Ctrl Shift Z</span></button>\n          <hr><button data-a="copy">Copy <span class="k">Ctrl C</span></button>\n          <button data-a="paste">Paste <span class="k">Ctrl V</span></button>\n          <button data-a="duplicate">Duplicate <span class="k">Ctrl D</span></button>\n          <button data-a="delete">Delete <span class="k">Del</span></button>\n          <hr><button data-a="select-all">Select all <span class="k">Ctrl A</span></button>\n          <button data-a="deselect">Deselect <span class="k">Esc</span></button>\n          <hr><button data-a="repeat">Repeat for each entity…</button>\n          <button data-a="swap">Swap entities (another room)…</button>\n        </div></div>\n        <div class="m" data-menu="view"><button>View</button><div class="menu">\n          <button data-a="view-page">This card's view settings…</button>\n          <button data-a="scenes">Scenes (Magic Move)…</button>\n          <hr><button data-a="grid" class="tg">Grid</button>\n          <button data-a="rulers" class="tg">Rulers</button>\n          <button data-a="navigator" class="tg">Navigator</button>\n          <button data-a="conditions" class="tg">Show layers by their conditions</button>\n          <hr><button data-a="fit">Fit on screen <span class="k">Ctrl 0</span></button>\n          <button data-a="100">Actual pixels <span class="k">Ctrl 1</span></button>\n          <button data-a="preview">Preview <span class="k">P</span></button>\n        </div></div>\n        <div class="m" data-menu="config"><button>Config</button><div class="menu">\n          <button data-a="config">Preferences…</button>\n          <button data-a="config-look">Default look for new layers…</button>\n          <button data-a="config-styles">Saved styles and fonts…</button>\n        </div></div>\n        <div class="m" data-menu="help"><button>Help</button><div class="menu">\n          <button data-a="keys">Keyboard shortcuts <span class="k">?</span></button>\n          <button data-a="guide">Guide (opens GitHub)</button>\n          <button data-a="tips">Canvas tips</button>\n        </div></div>\n      </div>\n      <span class="vsep"></span>\n      <button data-a="undo" title="Undo (Ctrl+Z)">↶</button>\n      <button data-a="redo" title="Redo (Ctrl+Shift+Z)">↷</button>\n      <span style="width:8px"></span>\n      <button data-a="out" title="Zoom out (Ctrl -)">−</button>\n      <span class="zoom-val">100%</span>\n      <button data-a="in" title="Zoom in (Ctrl +)">+</button>\n      <button data-a="fit" title="Fit on screen (Ctrl 0)">Fit</button>\n      <button data-a="100" title="Actual pixels (Ctrl 1)">100%</button>\n      <span class="spacer"></span>\n      <span class="p-title">Layer Card</span><button class="p-prev" data-a="preview" title="Preview">▶</button>\n      <span class="ver"></span>\n      <button data-a="done" class="primary">Done</button>\n    </div>\n    <div class="tools">\n      <button data-t="move" class="on" title="Move (V)">✥</button>\n      <button data-t="hand" title="Hand (H, or hold Space)">✋</button>\n      <button data-t="zoom" title="Zoom (Z, Alt to zoom out)">🔍</button>\n      <span class="sep"></span>\n      <button data-m="transform" title="Free Transform: slant and perspective (T or Ctrl+T)">⬚</button>\n      <button data-m="crop" title="Crop (C)">⛶</button>\n    </div>\n    <div class="view"><div class="cond-toggle" title="On: layers show or hide by their conditions, as on the dashboard. Off: every layer shows, so you can edit them all."><span class="cond-text"></span><span class="sw"></span></div><div class="mode-bar"><span class="mode-text"></span><button data-a="mode-reset">Reset</button><button data-a="mode-done" class="primary">Done (Enter)</button></div>\n      <div class="keys"><div class="sheet"><h3>Keyboard shortcuts</h3><div class="cols">${[["Move tool","V"],["Hand tool","H, or hold Space"],["Zoom tool","Z (Alt zooms out)"],["Free Transform","T or Ctrl+T"],["Crop","C"],["Finish transform or crop","Enter or Esc"],["Zoom in / out","Ctrl + / Ctrl −"],["Fit on screen","Ctrl 0"],["Actual pixels","Ctrl 1"],["Zoom at the pointer","Ctrl + wheel"],["Scroll","Wheel, Shift + wheel"],["Undo / redo","Ctrl Z / Ctrl Shift Z"],["Copy / paste layers","Ctrl C / Ctrl V"],["Duplicate layer","Ctrl D"],["Delete layer","Delete"],["Nudge 1 px (10 with Shift)","Arrow keys"],["Select several","Shift or Ctrl click"],["Pick one layer of a group","Alt click"],["Keep proportions","Shift + drag a corner"],["Resize from the centre","Alt + drag"],["Snap rotation to 15°","Shift + rotate"],["Turn snapping off","Hold Ctrl"],["Layer menu","Right-click"],["Gradient: add a colour","Click the gradient line"],["Gradient: remove a colour","Drag it off the line"],["This list","?"]].map(([e,t])=>`<div class="k"><span>${e}</span><kbd>${t}</kbd></div>`).join("")}</div></div></div>\n    </div>\n    <div class="side"><div class="p-head"><button data-p="back">‹ Canvas</button><span class="p-ht"></span></div>\n      <div class="nav"><div class="nav-head"><span>Navigator</span><button data-a="navigator" title="Fold or open the navigator">▾</button></div>\n        <div class="nav-box" title="Drag the red box to move around; click to jump there"><canvas></canvas></div>\n        <div class="nav-zoom"><span class="nav-pct">100%</span><span>▴</span><input type="range" min="-3" max="3" step="0.01" title="Zoom" /><span style="font-size:15px">▲</span></div>\n      </div>\n      <div class="side-ed"></div>\n    </div>\n    <div class="grip" title="Drag to make the side panel wider or narrower"></div>\n    \n  <div class="pbar">\n    <div class="p-tabs">\n      <button data-p="layers"><span class="ic">☰</span>Layers</button>\n      <button data-p="add"><span class="ic">＋</span>Add</button>\n      <button data-p="card"><span class="ic">⚙</span>Card</button>\n      <button data-p="scenes"><span class="ic">🎬</span>Scenes</button>\n    </div>\n    <div class="p-sel">\n      <div class="p-chips">\n        <button data-chip="move">Move</button><button data-chip="size">Size</button><button data-chip="style">Style</button>\n        <button data-chip="entity">Entity</button><button data-chip="tap">Tap</button><button data-p="settings">⋯ All settings</button>\n      </div>\n      <div class="p-strip"></div>\n      <div class="p-acts">\n        <button data-p="duplicate"><span class="ic">⧉</span>Copy</button>\n        <button data-p="forward"><span class="ic">⬆</span>Forward</button>\n        <button data-p="backward"><span class="ic">⬇</span>Back</button>\n        <button data-p="lock"><span class="ic">🔒</span>Lock</button>\n        <button data-p="delete"><span class="ic">🗑</span>Delete</button>\n        <button data-p="deselect"><span class="ic">✕</span>Done</button>\n      </div>\n    </div>\n  </div>\n  <div class="p-hint"></div>\n  <div class="pm-back"></div><div class="pmenu"></div>\n    <div class="status"><button class="perf light" data-a="perf" title="How hard a wall tablet works to show this card. Click for the heaviest layers">● Performance: Light</button>\n      <span class="st-size"></span><span class="st-layers"></span><span class="st-hint">Space+drag pans · Ctrl+wheel zooms · wheel scrolls</span>\n      <span class="spacer"></span><span class="st-zoom"></span><button data-a="preview" title="Try it like on the device: scroll, tap, pinned layers">▶ Preview</button></div>\n  </div>`;const o=Bt.querySelector(".view"),a=Bt.querySelector(".keys"),n=Bt.querySelector(".cond-toggle"),r=()=>{n.classList.toggle("on",!s.showAll),n.querySelector(".cond-text").textContent=s.showAll?"Conditions off: showing every layer":"Conditions on"};r(),n.addEventListener("pointerdown",e=>e.stopPropagation(),!0),n.addEventListener("click",()=>{s.showAll=!s.showAll;try{const e=JSON.parse(localStorage.getItem("layer-card-view")??"{}");localStorage.setItem("layer-card-view",JSON.stringify({...e,showAll:s.showAll}))}catch{}r(),rt("state")});const l=Bt.querySelector(".mode-bar");a.addEventListener("pointerdown",e=>{e.stopPropagation(),a.classList.remove("on")},!0);const c=()=>{const e=s.mode;Bt?.querySelectorAll(".tools button[data-m]").forEach(t=>t.classList.toggle("on",t.dataset.m===e)),l.classList.toggle("on","move"!==e);const t=Bt?.querySelector(".mode-text");t&&(t.textContent="transform"===e?"Free Transform: drag corners for perspective, edge dots to slant":"crop"===e?"Crop: drag the edges in":"")};s.addEventListener("state",c);const d=e=>{"move"!==e&&nt().selected<0&&(e="move"),s.mode=e,Bt.querySelectorAll(".tools button[data-m]").forEach(t=>t.classList.toggle("on",t.dataset.m===e)),l.classList.toggle("on","move"!==e),Bt.querySelector(".mode-text").textContent="transform"===e?"Free Transform: drag corners for perspective, edge dots to slant":"crop"===e?"Crop: drag the edges in":"",rt("state")};Bt.querySelectorAll(".tools button[data-m]").forEach(e=>e.addEventListener("click",()=>d(s.mode===e.dataset.m?"move":e.dataset.m)));const h=()=>{"move"!==s.mode&&s.selected<0&&d("move")};s.addEventListener("select",h);const p=Bt.querySelector(".zoom-val"),u=Bt.querySelector(".st-zoom");Ft=document.createElement("layer-card"),Ft.expanded=!0,Ft.preview=!0,Ft.setConfig(JSON.parse(s.configJson)),e&&(Ft.hass=e),o.appendChild(Ft),Ft.addEventListener("lc-zoom",e=>{const t=`${Math.round(100*e.detail.scale)}%`;p.textContent=t,u.textContent=t}),Dt=document.createElement("layer-card-editor"),Dt.workspace=!0,i&&(Dt.lovelace=i),e&&(Dt.hass=e),Dt.setConfig(JSON.parse(s.configJson)),Bt.querySelector(".side-ed").appendChild(Dt);const g=Bt.querySelector(".ws"),m=Bt.querySelector(".grip"),f=e=>g.style.setProperty("--lc-side",`${Math.round(Math.min(Math.max(e,300),window.innerWidth-360))}px`),v=Number(localStorage.getItem("layer-card-side"));v&&f(v),m.addEventListener("pointerdown",e=>{e.preventDefault(),e.stopPropagation(),m.setPointerCapture(e.pointerId),m.classList.add("on");const t=e=>f(window.innerWidth-e.clientX),i=()=>{m.classList.remove("on"),m.removeEventListener("pointermove",t),m.removeEventListener("pointerup",i);try{localStorage.setItem("layer-card-side",String(parseFloat(g.style.getPropertyValue("--lc-side"))))}catch{}window.dispatchEvent(new Event("resize"))};m.addEventListener("pointermove",t),m.addEventListener("pointerup",i)});let b="move",y=!1,_=!1;const x=e=>{b=e,Bt.querySelectorAll(".tools button").forEach(t=>t.classList.toggle("on",t.dataset.t===e)),w()},w=()=>{const e=y?"hand":b;o.classList.toggle("hand","hand"===e),o.classList.toggle("zoom","zoom"===e),o.classList.toggle("out","zoom"===e&&_)};Bt.querySelectorAll(".tools button").forEach(e=>e.addEventListener("click",()=>x(e.dataset.t)));const $=e=>{const t=o.getBoundingClientRect();return[e.clientX-t.left,e.clientY-t.top]};let k;o.addEventListener("pointerdown",e=>{const t=y?"hand":b;if("move"!==t||1===e.button){if(e.stopPropagation(),e.preventDefault(),"zoom"===t&&0===e.button){const[t,i]=$(e);return void Ft.zoomBy(e.altKey?1/1.5:1.5,t,i)}k={x:e.clientX,y:e.clientY,id:e.pointerId},o.setPointerCapture(e.pointerId),o.classList.add("panning")}},!0),o.addEventListener("pointermove",e=>{k&&e.pointerId===k.id&&(Ft.panBy(e.clientX-k.x,e.clientY-k.y),k.x=e.clientX,k.y=e.clientY)});const S=e=>{k&&e.pointerId===k.id&&(k=void 0,o.classList.remove("panning"))};o.addEventListener("pointerup",S),o.addEventListener("pointercancel",S),o.addEventListener("wheel",e=>{if(e.preventDefault(),e.ctrlKey||e.metaKey){const[t,i]=$(e);Ft.zoomBy(Math.exp(.0025*-e.deltaY),t,i)}else e.shiftKey?Ft.panBy(-e.deltaY,0):Ft.panBy(-e.deltaX,-e.deltaY)},{passive:!1});const M=e=>{if("in"===e)Ft.zoomBy(1.25);else if("out"===e)Ft.zoomBy(.8);else if("fit"===e)Ft.zoomTo(0);else if("100"===e)Ft.zoomTo(1);else if("undo"===e)s.dispatchEvent(new CustomEvent("undo"));else if("redo"===e)s.dispatchEvent(new CustomEvent("redo"));else if("done"===e)Bt?.close();else if("keys"===e)a.classList.toggle("on");else if("preview"===e)G();else if("mode-done"===e)d("move");else if("mode-reset"===e)s.dispatchEvent(new CustomEvent("mode-reset",{detail:s.mode}));else if("navigator"===e){O=!O,A.classList.toggle("folded",!O);try{localStorage.setItem("layer-card-nav",O?"1":"0")}catch{}L(),F()}else"conditions"===e?n.click():"guide"===e?window.open("https://github.com/wayj84/layer-card#readme","_blank","noopener"):s.dispatchEvent(new CustomEvent("menu",{detail:e}));L()};Bt.querySelectorAll(".opts button[data-a], .mode-bar button, .status button, .nav-head button").forEach(e=>e.addEventListener("click",t=>{t.stopPropagation(),C(),M(e.dataset.a)}));const E=[...Bt.querySelectorAll(".menubar > .m")],C=()=>E.forEach(e=>e.classList.remove("open")),L=()=>{const e={grid:s.grid>0,rulers:s.rulers,navigator:O,conditions:!s.showAll};Bt?.querySelectorAll(".menu button.tg").forEach(t=>t.classList.toggle("on",!!e[t.dataset.a]))};E.forEach(e=>{const t=e.querySelector(":scope > button");t.addEventListener("click",t=>{t.stopPropagation();const i=e.classList.contains("open");C(),i||(L(),e.classList.add("open"))}),t.addEventListener("pointerenter",()=>{E.some(e=>e.classList.contains("open"))&&!e.classList.contains("open")&&(C(),L(),e.classList.add("open"))})}),Bt.addEventListener("pointerdown",e=>{e.composedPath().some(e=>e?.classList?.contains?.("m"))||C()},!0),Bt.querySelector(".ver").textContent=`v${window.__layerCardVersion??""}`;const A=Bt.querySelector(".nav"),T=A.querySelector(".nav-box"),N=A.querySelector("canvas"),z=A.querySelector(".nav-zoom input"),P=A.querySelector(".nav-pct");let O="0"!==localStorage.getItem("layer-card-nav");A.classList.toggle("folded",!O);const R=new Map,j=e=>{let t=R.get(e);return t||(t=new Image,t.onload=()=>F(),t.src=e,R.set(e,t)),t.complete&&t.naturalWidth?t:void 0},B=()=>{const e=Ft?.viewInfo,t=T.clientWidth,i=T.clientHeight;if(!(e&&e.canvasW&&e.canvasH&&t&&i))return;const s=Math.min((t-12)/e.canvasW,(i-12)/e.canvasH);return{v:e,k:s,x0:(t-e.canvasW*s)/2,y0:(i-e.canvasH*s)/2,W:t,H:i}},F=()=>{if(!O||!Bt)return;const e=B(),t=window.devicePixelRatio||1;N.width=Math.round(T.clientWidth*t),N.height=Math.round(T.clientHeight*t);const i=N.getContext("2d");if(!i||!e)return;i.scale(t,t);const{v:o,k:a,x0:n,y0:r}=e;let l;try{l=JSON.parse(s.configJson??"null")}catch{l=void 0}const c=e=>"string"!=typeof e||/^(default|transparent|none)$/.test(e)?void 0:e;i.fillStyle=c(l?.background)??l?.background_gradient?.colors?.[0]??"#3a3a3a",i.fillRect(n,r,o.canvasW*a,o.canvasH*a);const d=l?.background_image?.url?j(l.background_image.url):void 0;d&&i.drawImage(d,n,r,o.canvasW*a,o.canvasH*a),(l?.layers??[]).forEach((e,t)=>{const o=s.rects[t];if(!o||!o.width||!o.height||e.hidden||e.folder||e.adjust)return;const l=n+o.left*a,d=r+o.top*a,h=o.width*a,p=o.height*a,u=e.picture?.url&&!/\{\{/.test(e.picture.url)?j(e.picture.url):void 0;if(u)return void i.drawImage(u,l,d,h,p);const g=c(e.shape?.fill)??e.shape?.gradient?.colors?.[0]??c(e.background);e.text?(i.fillStyle=c(e.text.color)??c(e.color)??"rgba(255,255,255,.8)",i.fillRect(l,d+.3*p,.8*h,Math.max(1.5,.4*p))):(i.fillStyle=g??"rgba(255,255,255,.16)",i.fillRect(l,d,h,p))});const h=Math.max(0,-o.offsetX/o.scale),p=Math.max(0,-o.offsetY/o.scale),u=Math.min(o.canvasW,-o.offsetX/o.scale+o.viewW/o.scale)-h,g=Math.min(o.canvasH,-o.offsetY/o.scale+o.viewH/o.scale)-p;i.strokeStyle="#e53935",i.lineWidth=2,u>0&&g>0&&i.strokeRect(n+h*a+1,r+p*a+1,Math.max(2,u*a-2),Math.max(2,g*a-2)),z.value=String(Math.log2(o.scale)),P.textContent=`${Math.round(100*o.scale)}%`},D=e=>{const t=B();if(!t||!Ft)return;const i=T.getBoundingClientRect(),s=(e.clientX-i.left-t.x0)/t.k,o=(e.clientY-i.top-t.y0)/t.k,{v:a}=t;Ft.panBy(a.viewW/2-s*a.scale-a.offsetX,a.viewH/2-o*a.scale-a.offsetY)};T.addEventListener("pointerdown",e=>{e.preventDefault(),T.setPointerCapture(e.pointerId),D(e);const t=e=>D(e),i=()=>{T.removeEventListener("pointermove",t),T.removeEventListener("pointerup",i)};T.addEventListener("pointermove",t),T.addEventListener("pointerup",i)}),z.addEventListener("input",()=>Ft?.zoomTo(2**Number(z.value)));const I=Bt.querySelector(".st-size"),q=Bt.querySelector(".st-layers"),W=Bt.querySelector(".perf"),H=()=>{if(!Bt)return;let e;try{e=JSON.parse(s.configJson??"null")}catch{e=void 0}const t=e?$t(e,s.layout||void 0):void 0,i=s.layout?(e?.layouts??[]).find(e=>e.id===s.layout)?.name??s.layout:"",o=t?(t.pages??1)*(t.pages_across??1):1,a="map"===e?.movement?"map":(t?.pages_across??1)>1?"across":"down";I.textContent=t?`${kt(t)} × ${St(t)} px${o>1?" · "+("map"===a?`${t.pages_across??1}×${t.pages??1} screens`:`${o} pages ${a}`):""}${i?` · ${i}`:""}`:`Fluid · ${Math.round(s.canvas.width)} × ${Math.round(s.canvas.height)} px`;const n=e?.layers?.length??0,r=s.multi.length||(s.selected>=0?1:0);q.textContent=`${n} layer${1===n?"":"s"}${r?` · ${r} selected`:""}`;const l=e?Ot(e):void 0;l&&(W.className=`perf ${l.level}`,W.textContent="● Performance: "+("light"===l.level?"Light":"medium"===l.level?"Medium":"Heavy")),F()},U=()=>H();["select","multi","measured","state","config-json"].forEach(e=>s.addEventListener(e,U)),Ft.addEventListener("lc-view",()=>F());const J=new ResizeObserver(()=>F());let V;J.observe(T),requestAnimationFrame(()=>H());const Y=()=>{V?.remove(),V=void 0},G=()=>{Y();const e=JSON.parse(s.configJson??"{}"),t=s.layout||"",i=$t(e,t||void 0),a=i?.width||390,n=i?St(i):700,r=o.getBoundingClientRect(),l=Math.min((r.width-80)/a,(r.height-110)/n,1.2);V=document.createElement("div"),V.className="pv",V.innerHTML=`<div class="pv-bar"><span>Preview${t?`: ${(e.layouts??[]).find(e=>e.id===t)?.name??t}`:""} · scroll and tap like on the device</span><button class="primary">Done (Esc)</button></div>\n      <div class="pv-phone" style="width:${Math.round(a*l)}px;height:${Math.round(n*l)}px"><div class="pv-scroll"></div></div>`;const c=document.createElement("layer-card");c.forceLayout=t,c.setConfig({...e,fit:"width"});const d=Ft?._hass;d&&(c.hass=d),V.querySelector(".pv-scroll").appendChild(c),V.querySelector("button").addEventListener("click",Y),V.addEventListener("pointerdown",e=>e.stopPropagation()),V.addEventListener("wheel",e=>e.stopPropagation()),o.appendChild(V)},K=jt({dialog:Bt,view:o,card:()=>Ft,editor:()=>Dt,hass:()=>Ft?.hass,act:e=>M(e),flags:()=>({grid:s.grid>0,rulers:s.rulers,navigator:O,conditions:!s.showAll})}),X=e=>{if(_=e.altKey,V)return void("Escape"===e.key&&(e.preventDefault(),e.stopPropagation(),Y()));if("Escape"===e.key&&E.some(e=>e.classList.contains("open")))return e.preventDefault(),e.stopPropagation(),void C();if((e=>{const t=e.composedPath()[0];return!!t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||!!t.closest?.(".cm-editor"))})(e))return;const t=e.key.toLowerCase();if("?"===e.key)return a.classList.toggle("on"),void e.preventDefault();if(("Enter"===e.key||"Escape"===e.key)&&("move"!==s.mode||a.classList.contains("on")))return e.preventDefault(),e.stopPropagation(),a.classList.remove("on"),void d("move");if((e.ctrlKey||e.metaKey)&&"t"===t)return e.preventDefault(),void d("transform"===s.mode?"move":"transform");if(e.ctrlKey||e.metaKey){const i={"=":"in","+":"in","-":"out",0:"fit",1:"100"};return i[t]&&(e.preventDefault(),e.stopPropagation(),M(i[t])),void w()}if(" "===e.key)return y||(y=!0,w()),void e.preventDefault();"v"===t?x("move"):"h"===t?x("hand"):"z"===t?x("zoom"):"t"!==t||e.altKey?"c"!==t||e.altKey||d("crop"===s.mode?"move":"crop"):d("transform"===s.mode?"move":"transform"),w()},Z=e=>{_=e.altKey," "===e.key&&(y=!1),w()};window.addEventListener("keydown",X,!0),window.addEventListener("keyup",Z,!0),It=()=>{window.removeEventListener("keydown",X,!0),window.removeEventListener("keyup",Z,!0),s.removeEventListener("select",h),s.removeEventListener("state",c),["select","multi","measured","state","config-json"].forEach(e=>s.removeEventListener(e,U)),J.disconnect(),K(),s.mode="move"},Bt.addEventListener("cancel",e=>{(V||k||"move"!==s.mode||a.classList.contains("on")||s.modal||E.some(e=>e.classList.contains("open")))&&e.preventDefault()}),Bt.addEventListener("close",()=>{const e=Bt;It?.(),It=void 0,Bt=void 0,Ft=void 0,Dt=void 0,e?.remove(),s.dispatchEvent(new CustomEvent("state"))}),Bt.addEventListener("config-changed",e=>e.stopPropagation()),Bt.addEventListener("keydown",e=>e.stopPropagation()),Bt.addEventListener("keyup",e=>e.stopPropagation()),(t??document.body).appendChild(Bt),Bt.showModal()}(this.hass,this.renderRoot,this.lovelace)}>Edit</button>
        <div class="muted">${t} layer${1===t?"":"s"}${e?W` · canvas ${e.width} × ${e.height} px`:" · fluid canvas"}</div>
      </div>`}return this._galleryOffered||0!==this._config.layers.length?this._galleryOffered=!0:(this._galleryOffered=!0,queueMicrotask(()=>this._openGallery())),W`
      <div class="editor">
        <div class="panels">
          ${this._popped("layers")?J:this._renderLayersPanel()}
          ${this._renderLayerPanel()}
        </div>
        ${this._renderFloats()}
        ${this._menu?this._renderMenu():J}
        ${this._modal?this._renderModal():J}
        ${this._inline?this._renderInlineText():J}
      </div>
    `}_renderInlineText(){const e=this._inline,t=this._layers[e.index];if(!t?.text)return queueMicrotask(()=>this._closeInline()),W``;const i=t.text,s=e.scale,o=e.w*s,a=e.h*s,n=e.cx-o/2,r=e.cy-a/2,l=`left:${(o-e.w)/2}px;top:${(a-e.h)/2}px;width:${e.w}px;height:${e.h}px;transform:scale(${s}) rotate(${e.rotation}deg);transform-origin:center`;return W`<div class="inline-back" @pointerdown=${()=>this._closeInline()}></div>
      <div class="inline-text" style="left:${n}px;top:${r}px;width:${o}px;height:${a}px"
        @keydown=${e=>{"Escape"!==e.key&&e.stopPropagation()}}>
        <layer-card-rte inline .content=${i.content??""} .hass=${this._hass} .entityIds=${this._entityIds()}
          .baseFont=${i.font} .baseColor=${i.color} .textCss=${e.css} .boxStyle=${l} .selectAll=${e.selectAll}
          @content-changed=${t=>{const i=this._layers[e.index]?.text;i&&i.content!==t.detail&&this._patchLayer(e.index,{text:{...i,content:t.detail}})}}></layer-card-rte>
      </div>`}_renderCanvasUnit(){return W`
        ${this._renderCardSettings()}
        ${this._renderLayouts()}
        ${this._config.design?J:this._renderWidthControl()}
        <div class="view-aids">
          <label class="inline">Grid
            <select @change=${e=>this._setView({grid:Number(e.target.value)})}>
              ${[0,5,10,20,25,50].map(e=>W`<option value=${e} ?selected=${nt().grid===e}>${e?`${e} px`:"Off"}</option>`)}
            </select>
          </label>
          <label class="check"><input type="checkbox" .checked=${nt().rulers}
            @change=${e=>this._setView({rulers:e.target.checked})} /> Rulers</label>
          <span class="muted">Layers snap to the grid while it shows. Hold Ctrl to turn snapping off.</span>
        </div>
        <div class="hint">
          Drag layers on the canvas: drag to move, corners resize (Shift keeps the shape), the round handle rotates
          (Shift snaps to 15°), Alt resizes from the centre, Ctrl turns snapping off, Delete removes the layer, arrow keys nudge.
          Right-click for more, T for Free Transform, C to crop, ? for every shortcut.
        </div>`}_renderWidthControl(){const e="auto"===this._widthMode?this._dashWidth?`Laid out at the dashboard's ${this._dashWidth}px and scaled to fit`:"Card not found on the dashboard, so the preview's own width is used":"fit"===this._widthMode?"Laid out at the preview's own width":`Laid out at ${this._customWidth}px and scaled to fit`,t=e=>{this._widthMode=e,nt().widthMode=e,this._detectDashWidth(),rt("state")};return W`<div class="row width-row">
      <label class="inline">Preview width
        <select .value=${this._widthMode} @change=${e=>t(e.target.value)}>
          <option value="auto">Dashboard width</option>
          <option value="fit">Preview width</option>
          <option value="custom">Custom width</option>
        </select>
      </label>
      ${"custom"===this._widthMode?W`<input type="number" class="small" min="100" step="10" .value=${String(this._customWidth)}
            @change=${e=>{this._customWidth=Number(e.target.value)||1200,nt().customWidth=this._customWidth,rt("state")}} /><span class="muted">px</span>`:J}
      <span class="muted">${e}</span>
    </div>`}_renderCanvasSettings(){const e=this._config,t=e.design,i=t?t.preset&&gt.some(e=>e.id===t.preset)?t.preset:"custom":"fluid",s=t?.orientation??(t&&t.width>=t.height?"landscape":"portrait"),o=e=>{if("fluid"===e)return this._patchCard({design:void 0,fit:void 0});if("custom"===e)return this._patchCard({design:{preset:"custom",width:t?.width??1280,height:t?.height??800}});const i=gt.find(t=>t.id===e);this._patchCard({design:{preset:i.id,orientation:i.orientation,...mt(i,i.orientation)},aspect_ratio:void 0,height:void 0})},a=e=>{if(!t)return;const i=gt.find(e=>e.id===t.preset),s=i?mt(i,e):{width:"portrait"===e?Math.min(t.width,t.height):Math.max(t.width,t.height),height:"portrait"===e?Math.max(t.width,t.height):Math.min(t.width,t.height)};this._patchCard({design:{...t,orientation:e,...s}})};return W`
      <label>Canvas
        <select @change=${e=>o(e.target.value)}>
          <option value="fluid" ?selected=${"fluid"===i}>Fluid (fills the width)</option>
          ${gt.map(e=>W`<option value=${e.id} ?selected=${i===e.id}>${e.label}</option>`)}
          <option value="custom" ?selected=${"custom"===i}>Custom size</option>
        </select>
      </label>
      ${t?W`${"custom"===i?W`<label>Width (px)
                    <input type="number" min="100" .value=${String(t.width)}
                      @change=${e=>this._patchCard({design:{...t,width:Number(e.target.value)||t.width}})} />
                  </label>
                  <label>Height (px)
                    <input type="number" min="100" .value=${String(t.height)}
                      @change=${e=>this._patchCard({design:{...t,height:Number(e.target.value)||t.height}})} />
                  </label>`:J}
            <label>Orientation
              <select @change=${e=>a(e.target.value)}>
                <option value="landscape" ?selected=${"landscape"===s}>Landscape</option>
                <option value="portrait" ?selected=${"portrait"===s}>Portrait</option>
              </select>
            </label>
            <label>Fit
              <select @change=${e=>this._patchCard({fit:"screen"===e.target.value?"screen":void 0})}>
                <option value="width" ?selected=${"screen"!==e.fit}>Fill the card's width</option>
                <option value="screen" ?selected=${"screen"===e.fit}>Fit the screen (no scrolling)</option>
              </select>
            </label>
            <div class="muted design-size">Designed at ${t.width} × ${t.height} px, scaled as one piece.</div>`:W`<label>Shape
              <input type="text" placeholder="16:9" .value=${String(e.aspect_ratio??"")}
                @change=${e=>this._patchCard({aspect_ratio:e.target.value||void 0})} />
            </label>
            <label>Fixed height
              <input type="text" placeholder="e.g. 320px" .value=${String(e.height??"")}
                @change=${e=>this._patchCard({height:e.target.value||void 0})} />
            </label>`}
      <label class="check"><input type="checkbox" .checked=${!!e.show_outside}
        @change=${e=>this._patchCard({show_outside:e.target.checked||void 0})} />
        Show layers past the edge on the dashboard</label>
      <div class="muted">Off: anything outside the frame (a swaying folder, a glow, a layer hanging over the edge) is cut off at the edge.</div>
    `}_selectAll(){const e=this._layers.map((e,t)=>t).filter(e=>!this._layers[e].locked);e.length&&(this._setMulti(e.length>1?e:[]),this._select(e[e.length-1]))}_importPicture(){const e=document.createElement("input");e.type="file",e.accept="image/*",e.onchange=async()=>{const t=e.files?.[0];if(!t)return;const i=await this._uploadPicture(t);if(!i)return;const s=new Image;s.onload=()=>{const e=nt().canvas.width||1e3,o=nt().canvas.height||600,a=Math.min(.6*e/s.naturalWidth,.6*o/s.naturalHeight,1),n=s.naturalWidth*a*100/e,r=s.naturalHeight*a*100/o,l={name:t.name.replace(/\.[^.]+$/,""),picture:{url:i,fit:"contain"},x:ps((100-n)/2),y:ps((100-r)/2),width:ps(n),height:ps(r)};this._insertLayer(l)},s.onerror=()=>this._insertLayer({name:t.name,picture:{url:i,fit:"contain"},x:30,y:25,width:40,height:50}),s.src=i},e.click()}async _uploadPicture(e){try{this._note="Uploading…";const t=await this._upload(e);return this._note="",t}catch(e){return void(this._note=`Upload failed: ${e.message}`)}}_insertLayer(e,t="shape"){this._multi.length&&this._setMulti([]);const i=this._layers,s=i[this._selected],o=s?.folder?s.id:s?.parent&&i[Et(i).get(s.parent)??-1]?.folder?s.parent:void 0;o&&!e.folder&&(e.parent=o);let a=e;for(let e=0;e<12&&!a.folder&&i.some(e=>e.parent===a.parent&&!e.folder&&String(e.x)===String(a.x)&&String(e.y)===String(a.y));e++)a=hs(a);const n=[...i,this._withLook(a)];this._setLayers(n),this._select(n.length-1),this._panel=t}_withLook(e){const t=ks().look;if(!t)return e;const i={...e};return i.text&&(i.text={...i.text},t.font&&!i.text.font&&(i.text.font=t.font),t.text_color&&!i.text.color&&(i.text.color=t.text_color)),i.control&&(t.accent&&void 0===i.control.color&&(i.control={...i.control,color:t.accent}),t.background&&void 0===i.background&&(i.background=t.background),t.text_color&&void 0===i.color&&(i.color=t.text_color),t.font&&void 0===i.font&&(i.font=t.font)),i.shape&&t.accent&&i.shape.fill&&!i.shape.gradient&&(i.shape={...i.shape,fill:t.accent}),i.card&&(t.background&&void 0===i.background&&(i.background=t.background),t.text_color&&void 0===i.color&&(i.color=t.text_color),t.font&&void 0===i.font&&(i.font=t.font)),void 0!==t.radius&&void 0===i.radius&&(i.card||i.picture||i.video)&&(i.radius=t.radius),!t.shadow||i.adjust||i.folder||i.effects&&i.effects.length||(i.effects=[{type:"drop_shadow",x:0,y:4,blur:14,color:"rgba(0,0,0,0.35)"}]),i}_fontField(e,t,i){const s=ks().fonts??[],o="lc-font-list";return W`<label>${e} <input type="text" list=${o} placeholder="Theme font" .value=${t??""}
        style=${t?`font-family:'${t}'`:""}
        @change=${e=>{const t=e.target.value.trim();t&&Si([t]),i(t||void 0)}} /></label>
      <datalist id=${o}>${[...s,...xi.filter(e=>!s.includes(e))].map(e=>W`<option value=${e}></option>`)}</datalist>`}_renderYamlImport(){const e=this._yamlText,t="string"==typeof e?(()=>{try{return e.trim()?JSON.parse(e):void 0}catch{return}})():e,i=!!t&&"object"==typeof t;return W`<div class="yaml-import">
      <div class="muted">Paste the YAML of a card (a grid, a stack, anything), a list of cards, or a whole view from a dashboard's raw configuration editor.</div>
      ${customElements.get("ha-yaml-editor")?W`<ha-yaml-editor .hass=${this._hass} @value-changed=${e=>{e.stopPropagation(),this._yamlText=!1===e.detail.isValid?"":e.detail.value}}></ha-yaml-editor>`:W`<textarea rows="12" placeholder='{"type": "grid", "cards": [...]}' @input=${e=>this._yamlText=e.target.value}></textarea>
            <div class="muted">Home Assistant's YAML editor isn't here, so paste JSON.</div>`}
      <div class="actions">
        <button class="primary-btn" ?disabled=${!i||!!this._yamlBusy} title="One layer for each card, laid out like on the dashboard, in a new folder"
          @click=${()=>this._runDeconstruct(t)}>${this._yamlBusy||"⧉ Deconstruct into layers"}</button>
        <button ?disabled=${!i||!!this._yamlBusy||Array.isArray(t)||!t?.type} title="Keep it as one card in one layer"
          @click=${()=>{this._insertLayer({name:String(t.type).replace(/^custom:/,""),card:t,x:5,y:5,width:90,height:"auto"},"card"),this._openModal(void 0)}}>Add as one card</button>
      </div>
    </div>`}async _runDeconstruct(e){const t=nt(),i=this._config?.design,s=i?.width||t.canvas.width||1e3,o=i?.height||t.canvas.height||600;this._yamlBusy="Measuring each card…";try{const{layers:t,height:i}=await Ns(e,s,this._hass);if(!t.length)return this._yamlBusy="",void(this._note="No cards found in that YAML");const a=Math.min(1,o/Math.max(1,i)),n=(e,t)=>ps(parseFloat(e)*a*100/t),r={name:"Deconstructed",id:Tt("folder"),folder:{}},l=t.map(e=>({...e,parent:r.id,x:n(String(e.x),s),y:n(String(e.y),o),width:n(String(e.width),s),height:n(String(e.height),o)}));this._setMulti([]);const c=[...this._layers,r,...l];this._setLayers(c),this._select(this._layers.length-l.length-1),this._note=`${l.length} cards, each in its own layer${a<1?` (shrunk to ${Math.round(100*a)}% to fit)`:""}`,this._openModal(void 0)}catch(e){this._note=`Couldn't take it apart: ${e.message}`}this._yamlBusy=""}async _loadMyDesigns(){const e=this._hass?.connection;try{const t=await(e?.sendMessagePromise?.({type:"frontend/get_user_data",key:"layer_card_designs"}));Array.isArray(t?.value)&&(this._myDesigns=t.value)}catch{try{this._myDesigns=JSON.parse(localStorage.getItem("layer-card-designs")??"[]")}catch{}}}_storeMyDesigns(e){this._myDesigns=e;try{localStorage.setItem("layer-card-designs",JSON.stringify(e))}catch{}const t=this._hass?.connection;t?.sendMessagePromise?.({type:"frontend/set_user_data",key:"layer_card_designs",value:e})?.catch(()=>{})}_renderSaveDesign(){const e=this._selection(),t=!e.length,i=t?this._layers.map((e,t)=>t):[...new Set(e.flatMap(e=>[e,...Lt(this._layers,e)]))].sort((e,t)=>e-t),s=Zs(i.map(e=>this._layers[e]));return W`<div class="save-design">
      <div class="muted">${t?"The whole card":`${i.length} selected layer${1===i.length?"":"s"}`} will be saved to your designs, in your Home Assistant account.
        When you use it again you pick the entities for it${s.length?W` (it uses ${s.length}: ${s.slice(0,4).join(", ")}${s.length>4?"…":""})`:""}.</div>
      <label>Name <input type="text" class="dname" placeholder="e.g. Room status pills" /></label>
      <label>Description <input type="text" class="ddesc" placeholder="optional" /></label>
      <div class="actions"><button class="primary-btn" @click=${e=>{const s=e.target.closest(".save-design"),o=s.querySelector(".dname").value.trim()||"My design",a=s.querySelector(".ddesc").value.trim(),n=JSON.parse(JSON.stringify(i.map(e=>this._layers[e]))),r=new Set(n.map(e=>e.id).filter(Boolean));for(const e of n)e.parent&&!r.has(e.parent)&&delete e.parent;const l=t?{...this._config,layers:n}:{type:"custom:layer-card",design:this._config.design,layers:n},{type:c,...d}=l,h={layer_card_design:1,id:`my-${Date.now().toString(36)}`,name:o,description:a||void 0,config:d,slots:no(d,this._hass),assets:{}};this._storeMyDesigns([h,...this._myDesigns.filter(e=>e.name!==o)]),this._note=`Saved “${o}” to your designs`,this._openModal(void 0)}}>Save</button></div>
    </div>`}_openRepeat(){this._selected<0?this._note="Select the layer to repeat first: a slider, button or card that uses one entity.":(this._repeat={...this._repeat,ents:[]},this._openModal({kind:"repeat",index:this._selected}))}_renderRepeat(){const e=this._modal?.index??-1,t=this._layers[e];if(!t)return W`<div class="muted">Select a layer first.</div>`;const i=Zs([t,...Lt(this._layers,e).map(e=>this._layers[e])]),s=i[0];if(!s)return W`<div class="muted">This layer doesn't use an entity, so there is nothing to repeat it for.</div>`;const o=s.split(".")[0],a=this._repeat,n=e=>this._repeat={...a,...e},r=Object.values(this._hass?.areas??{}),l=this._entityIds().filter(e=>e.startsWith(`${o}.`)&&e!==s);return W`<div class="swap">
      <div class="muted">Makes a copy of “${t.name??"this layer"}” for each entity you pick, pointed at it, lined up after the original. ${i.length>1?`Only ${s} changes; its other entities stay.`:""}</div>
      ${r.length?W`<label>Every ${o.replace(/_/g," ")} in a room <select @change=${e=>{const t=e.target.value;t&&n({ents:l.filter(e=>so(e,this._hass)===t)})}}><option value="">Pick a room…</option>${r.map(e=>W`<option value=${e.area_id}>${e.name}</option>`)}</select></label>`:J}
      ${Ii(this._hass,qi([o],!0),a.ents,e=>n({ents:Array.isArray(e)?e:[]}),{label:"Entities",fallback:()=>W`<div class="rep-list">${l.map(e=>W`<label class="check"><input type="checkbox" .checked=${a.ents.includes(e)}
            @change=${t=>n({ents:t.target.checked?[...a.ents,e]:a.ents.filter(t=>t!==e)})} />
            ${this._hass?.states?.[e]?.attributes?.friendly_name??e}</label>`)}</div>`})}
      <div class="grid2">
        <label>Lay them out <select @change=${e=>n({dir:e.target.value})}>
          <option value="x" ?selected=${"x"===a.dir}>In a row</option><option value="y" ?selected=${"y"===a.dir}>In a column</option><option value="grid" ?selected=${"grid"===a.dir}>In a grid</option></select></label>
        <label>Gap (px) <input type="number" min="0" .value=${String(a.gap)} @change=${e=>n({gap:Math.max(0,Number(e.target.value)||0)})} /></label>
        ${"grid"===a.dir?W`<label>Columns <input type="number" min="1" max="12" .value=${String(a.cols)} @change=${e=>n({cols:Math.max(1,Number(e.target.value)||1)})} /></label>`:J}
      </div>
      <div class="row-btns"><button class="primary-btn" ?disabled=${!a.ents.length} @click=${()=>this._runRepeat(e,s)}>Make ${a.ents.length||""} ${1===a.ents.length?"copy":"copies"}</button></div>
    </div>`}_runRepeat(e,t){const i=this._repeat,s=nt(),o=this._layers,a=s.rects[e],n=s.canvas.width||1,r=s.canvas.height||1,l=[e,...Lt(o,e)],c=[],d=new Set(o.map(e=>e.name)),h=new Set(o.flatMap(e=>e.id?[e.id]:[]));i.ents.forEach((e,s)=>{const p=s+1,u="grid"===i.dir?p%i.cols:0,g="grid"===i.dir?Math.floor(p/i.cols):0,m=a?("x"===i.dir?p:"grid"===i.dir?u:0)*(a.width+i.gap):0,f=a?("y"===i.dir?p:"grid"===i.dir?g:0)*(a.height+i.gap):0;eo(l.map(i=>Qs(JSON.parse(JSON.stringify(o[i])),{[t]:e})),h).forEach((t,i)=>{if(0===i){const i=this._hass?.states?.[e]?.attributes?.friendly_name??e;let s=i;for(let e=2;d.has(s);e++)s=`${i} ${e}`;d.add(s),t.name=s,a&&!Zt(t.x)&&(t.x=dt(a.left+m,n,t.x)),a&&!Zt(t.y)&&(t.y=dt(a.top+f,r,t.y))}c.push(t)})});const p=Math.max(...l)+1,u=[...o.slice(0,p),...c,...o.slice(p)];this._setLayers(u),this._openModal(void 0),this._note=`Made ${i.ents.length} ${1===i.ents.length?"copy":"copies"}. Tip: line them up again with Row or Column when they're selected.`}_openSwap(){this._swapEnts={map:{},area:""},this._openModal({kind:"swap",index:-1})}_renderSwap(){const e=this._selection(),t=e.length?[...new Set(e.flatMap(e=>[e,...Lt(this._layers,e)]))]:this._layers.map((e,t)=>t),i=Zs(t.map(e=>this._layers[e])),s=Object.values(this._hass?.areas??{}),o=this._swapEnts.map,a=e=>{const s=no({layers:t.map(e=>this._layers[e])},this._hass),o=io(s.map(e=>({...e,id:e.id})),this._hass,e,!0);this._swapEnts={area:e,map:Object.fromEntries(i.map(e=>[e,o[e]&&o[e]!==e?o[e]:""]))}};return W`<div class="swap">
      <div class="muted">${e.length?"The selected layers":"The whole card"} use these entities. Pick a room to match them all at once, or choose each one.</div>
      ${s.length?W`<label>Match in room <select @change=${e=>a(e.target.value)}>
            <option value="">Choose a room…</option>${s.map(e=>W`<option value=${e.area_id} ?selected=${this._swapEnts.area===e.area_id}>${e.name}</option>`)}</select></label>`:J}
      <div class="swap-list">${i.map(e=>W`<div class="swap-row"><span class="ent-id" title=${e}>${String(this._hass?.states?.[e]?.attributes?.friendly_name??e)}</span><span>→</span>
        ${this._entityField("",o[e]||void 0,t=>this._swapEnts={...this._swapEnts,map:{...o,[e]:t}},[e.split(".")[0]],e)}</div>`)}</div>
      <div class="actions">
        <button class="primary-btn" ?disabled=${!Object.values(o).some(Boolean)} @click=${()=>{const e=Object.fromEntries(Object.entries(o).filter(([,e])=>e)),i=new Set(t);this._setLayers(this._layers.map((t,s)=>i.has(s)?Qs(t,e):t)),this._note=`Swapped ${Object.keys(e).length} entit${1===Object.keys(e).length?"y":"ies"}`,this._openModal(void 0)}}>Swap</button>
        <button title="Duplicate the selected layers first, then swap the copy" ?disabled=${!e.length||!Object.values(o).some(Boolean)} @click=${()=>{const e=Object.fromEntries(Object.entries(o).filter(([,e])=>e)),i=this._layers.length;this._duplicateSelection();const s=new Set(this._layers.map((e,t)=>t).filter(e=>e>=t.reduce((e,t)=>Math.max(e,t),0)+1&&e<t.reduce((e,t)=>Math.max(e,t),0)+1+(this._layers.length-i)));this._setLayers(this._layers.map((t,i)=>s.has(i)?Qs(t,e):t)),this._openModal(void 0)}}>Copy for that room</button>
      </div>
    </div>`}_renderViewWindow(){const e=this._viewSec,t=(t,i)=>W`<button class="vnav ${e===t?"on":""}" @click=${()=>this._viewSec=t}>${i}</button>`;let i,s="";switch(e){case"size":s="Size and devices",i=W`<div class="vsec">${this._renderCanvasSettings()}</div>
          ${this._config.design?J:W`<div class="vsec">${this._renderWidthControl()}</div>`}
          <div class="vsec"><div class="vsub">Device layouts</div>${this._renderLayouts()}</div>`;break;case"scenes":s="Scenes: Magic Move",i=this._renderScenes();break;case"background":s="Background",i=W`<div class="vsec">${this._renderCardSettings()}</div>`;break;case"movement":s="Movement",i=this._renderMovement();break;case"weight":s="Performance",i=this._renderPerf();break;case"editing":s="Editing",i=this._renderPrefsEditing();break;case"look":s="Default look for new layers",i=this._renderPrefsLook();break;default:s="Saved styles and fonts",i=this._renderPrefsStyles()}return W`<div class="vwin">
      <div class="vside">
        <div class="vgroup">View <span class="muted">this card</span></div>
        ${t("size","Size and devices")}${t("background","Background")}${t("movement","Movement")}${t("scenes","Scenes (Magic Move)")}${t("weight","Performance")}
        <div class="vgroup">Config <span class="muted">you, every card</span></div>
        ${t("editing","Editing")}${t("look","New layer look")}${t("styles","Styles and fonts")}
      </div>
      <div class="vmain"><h3>${s}</h3>${i}</div>
    </div>`}_renderMovement(){const e=this._config,t=e.design,i=e.movement??(t?.pages&&t.pages>1?"vertical":"static"),s=(e,i)=>{if(!t)return;const s=Math.max(1,t.pages??1),o=Math.max(1,t.pages_across??1);this._rescaleLayers(o/i,s/e,{...t,pages:e>1?e:void 0,pages_across:i>1?i:void 0})},o=i=>{if(!t&&"static"!==i)return this._note="Pick a canvas size first (Size and devices): scrolling and map style need a fixed size.",void(this._viewSec="size");const o=Math.max(1,t?.pages??1),a=Math.max(1,t?.pages_across??1);"static"===i?s(1,1):"vertical"===i?s(Math.max(2,o),1):"horizontal"===i?s(1,Math.max(2,a)):"map"===i&&o*a<2&&s(2,2),this._patchCard({movement:"static"===i||"vertical"===i&&!e.movement?"static"===i?void 0:"vertical":i})},a=Math.max(1,t?.pages??1),n=Math.max(1,t?.pages_across??1),r=e.map??{},l=e=>{const t={...r,...e};for(const e of Object.keys(t))void 0!==t[e]&&""!==t[e]||delete t[e];this._patchCard({map:Object.keys(t).length?t:void 0})},c=(e,t,i,s,o)=>W`<label>${e} <input type="number" min=${i} max=${s} .value=${String(t)} @change=${e=>o(Math.max(i,Math.min(s,Math.round(Number(e.target.value)||i))))} /></label>`;return W`<div class="vsec"><div class="vsub">How the card moves</div>
        <div class="move-opts">${[["static","▣","Static","Fits the screen, no movement"],["vertical","⇕","Vertical scroll","Pages stack downward"],["horizontal","⇔","Horizontal scroll","Pages side by side, swipe"],["map","✥","Map style","Pinch, zoom and drag anywhere"]].map(([e,t,s,a])=>W`<button class="move-opt ${i===e?"on":""}" @click=${()=>o(e)}>
          <span class="mi">${t}</span><b>${s}</b><span class="muted">${a}</span></button>`)}</div>
        ${t?J:W`<div class="muted">Scrolling and map style need a fixed canvas size: choose one under Size and devices.</div>`}
      </div>
      ${"vertical"===i&&t?W`<div class="vsec"><div class="vsub">Vertical scroll</div><div class="grid2">
            ${c("Pages down",a,2,20,e=>s(e,1))}
            <label>Settle on whole pages <select @change=${e=>this._patchCard({pages_snap:"on"===e.target.value||void 0})}>
              <option value="off" ?selected=${!e.pages_snap}>Off: scroll freely</option><option value="on" ?selected=${!!e.pages_snap}>On, like phone home screens</option></select></label>
            ${this._dotsField(e)}</div>
            <div class="muted">Each page is one screen: ${t.width} × ${t.height} px. Pinned layers stay put while it scrolls.</div></div>`:J}
      ${"horizontal"===i&&t?W`<div class="vsec"><div class="vsub">Horizontal scroll</div><div class="grid2">
            ${c("Pages across",n,2,20,e=>s(a,e))}
            ${c("Rows of pages",a,1,10,e=>s(e,n))}
            <label>Settle on whole pages <select @change=${e=>this._patchCard({pages_snap:"off"!==e.target.value&&void 0})}>
              <option value="on" ?selected=${!1!==e.pages_snap}>On, like phone home screens</option><option value="off" ?selected=${!1===e.pages_snap}>Off: scroll freely</option></select></label>
            ${this._dotsField(e)}</div>
            ${this._pageGrid(a,n)}</div>`:J}
      ${"map"===i&&t?W`<div class="vsec"><div class="vsub">Map style</div><div class="grid2">
            ${c("Screens across",n,1,20,e=>s(a,e))}
            ${c("Screens down",a,1,20,e=>s(e,n))}
            ${c("Smallest zoom (%)",r.min_zoom??100,10,100,e=>l({min_zoom:100===e?void 0:e}))}
            ${c("Biggest zoom (%)",r.max_zoom??400,100,1e3,e=>l({max_zoom:400===e?void 0:e}))}
            <label>Start at <select @change=${e=>l({start:"center"===e.target.value?"center":void 0})}>
              <option value="fit" ?selected=${"center"!==r.start}>The whole canvas</option><option value="center" ?selected=${"center"===r.start}>The middle, one screen</option></select></label>
            <label>Double-tap <select @change=${e=>l({double_tap:e.target.value})}>
              ${[["zoom","Zoom in"],["reset","Back to the start"],["none","Nothing"]].map(([e,t])=>W`<option value=${e} ?selected=${(r.double_tap??"zoom")===e}>${t}</option>`)}</select></label>
            <label>Spring back after <select @change=${e=>l({spring_back:Number(e.target.value)||void 0})}>
              ${[0,10,30,60,300].map(e=>W`<option value=${e} ?selected=${(r.spring_back??0)===e}>${e?e<60?`${e} s`:e/60+" min":"Never"}</option>`)}</select></label>
            <label>Mini map <select @change=${e=>l({minimap:e.target.value})}>
              ${[["none","None"],["bottom-right","Bottom right"],["bottom-left","Bottom left"],["top-right","Top right"],["top-left","Top left"]].map(([e,t])=>W`<option value=${e} ?selected=${(r.minimap??"none")===e}>${t}</option>`)}</select></label>
          </div>
          <div class="muted">Taps on controls still work. Pinned layers stay where they are on screen while the rest moves.</div></div>`:J}`}_dotsField(e){return W`<label>Page dots <select @change=${e=>this._patchCard({page_dots:e.target.value||void 0})}>
      ${[["","None"],["bottom","Bottom"],["top","Top"],["right","Right side"]].map(([t,i])=>W`<option value=${t} ?selected=${(e.page_dots??"")===t}>${i}</option>`)}</select></label>`}_pageGrid(e,t){return W`<div class="page-grid" style="grid-template-columns:repeat(${t},44px)">
      ${Array.from({length:e*t},(e,t)=>W`<span class=${0===t?"first":""}>${t+1}</span>`)}</div>`}_resizeCanvas(e,t,i){const s=this._config?.design;s&&this._rescaleLayers(s.width/e,s.height/t,{...s,...i,width:e,height:t})}_rescaleLayers(e,t,i){const s=this._config,o=(e,t)=>"number"==typeof e?Math.round(e*t*100)/100:"string"==typeof e&&/^-?[\d.]+%$/.test(e.trim())?Math.round(parseFloat(e)*t*100)/100+"%":e,a=s.layers.map(i=>{if(i.parent||i.folder||i.share)return i;const s={...i};return 1!==e&&void 0!==s.x&&(s.x=o(s.x,e)),1!==e&&void 0!==s.width&&(s.width=o(s.width,e)),1!==t&&void 0!==s.y&&(s.y=o(s.y,t)),1!==t&&void 0!==s.height&&"auto"!==s.height&&(s.height=o(s.height,t)),s}),n={...i};for(const e of Object.keys(n))void 0===n[e]&&delete n[e];this._commit(xo({...s,design:n,layers:a}))}_renderPerf(){const e=Ot(this._config),t=Math.min(100,e.score/120*100),i="light"===e.level?"Light":"medium"===e.level?"Medium":"Heavy";return W`<div class="vsec">
      <div class="perf-bar"><span class=${e.level} style="width:${t}%"></span></div>
      <p><b>${i}.</b> ${"light"===e.level?"A wall tablet shows this card easily.":"medium"===e.level?"Fine on most tablets. Older ones may stutter while it changes.":"Older or cheaper tablets will struggle. Start with the layers at the top of the list."}</p>
      ${e.items.length?W`<div class="perf-list">${e.items.slice(0,8).map(e=>W`<div class="perf-item">
            <button class="link" @click=${()=>{this._setMulti([]),this._select(e.index),this._openModal(void 0)}}>${e.name}</button>
            <span class="muted">${e.why.join(" · ")}</span>
            ${e.tip?W`<div class="perf-tip">${e.tip}</div>`:J}
          </div>`)}</div>`:W`<div class="muted">Nothing heavy in this card.</div>`}
      <div class="muted">Picture sizes count once the browser has loaded them.</div>
    </div>`}_renderPrefsEditing(){const e=ks(),t=nt();return W`<div class="vsec grid2">
        <label>Grid <select @change=${e=>{const t=Number(e.target.value);this._setView({grid:t}),t&&Ss(this._hass,{grid:t})}}>${[0,5,10,20,25,50].map(e=>W`<option value=${e} ?selected=${t.grid===e}>${e?`${e} px`:"Off"}</option>`)}</select></label>
        <label class="check"><input type="checkbox" .checked=${t.rulers} @change=${e=>this._setView({rulers:e.target.checked})} /> Rulers</label>
        <label>New positions and sizes in <select @change=${e=>Ss(this._hass,{units:"px"===e.target.value?"px":void 0})}>
          <option value="%" ?selected=${"px"!==e.units}>% (follow the card's size)</option><option value="px" ?selected=${"px"===e.units}>px (fixed)</option></select></label>
      </div>
      <div class="muted">Layers snap to the grid while it shows; hold Ctrl to drag without snapping. These settings are saved in your Home Assistant account, so they follow you to every device.</div>`}_renderPrefsLook(){const e=ks().look??{},t=t=>{const i={...e,...t};for(const e of Object.keys(i))void 0!==i[e]&&""!==i[e]||delete i[e];Ss(this._hass,{look:i}),this.requestUpdate()},i=Ms(),s=(e,t)=>{Ss(this._hass,{text_styles:{...ks().text_styles??{},[e]:{...i[e],...t}}}),this.requestUpdate()};return W`<div class="vsec">
        <div class="muted">New text, controls and shapes start with these, so you don't style each one.</div>
        <div class="grid2">
          ${this._fontField("Font",e.font,e=>t({font:e}))}
          ${this._colorField("Text colour",e.text_color,e=>t({text_color:e}))}
          ${this._colorField("Accent (controls, shapes)",e.accent,e=>t({accent:e}))}
          ${this._colorField("Background of controls and cards",e.background,e=>t({background:e}))}
          <label>Corner radius <input type="number" min="0" max="100" placeholder="theme" .value=${void 0===e.radius?"":String(e.radius)}
            @change=${e=>{const i=e.target.value;t({radius:""===i?void 0:Number(i)})}} /></label>
          <label class="check"><input type="checkbox" .checked=${!!e.shadow} @change=${e=>t({shadow:e.target.checked||void 0})} /> Soft shadow</label>
        </div>
      </div>
      <div class="vsec"><div class="vsub">Text styles <span class="muted">one click on a text layer</span></div>
        <div class="ts-table">
          <span class="muted">Style</span><span class="muted">Size</span><span class="muted">Weight</span><span class="muted">Font</span>
          ${Object.entries(i).map(([t,i])=>W`<b>${t}</b>
            <input type="number" min="6" max="400" .value=${String(i.size)} @change=${e=>s(t,{size:Number(e.target.value)||i.size})} />
            <select @change=${e=>s(t,{weight:Number(e.target.value)})}>${[300,400,500,600,700,800].map(e=>W`<option value=${e} ?selected=${i.weight===e}>${e}</option>`)}</select>
            <span class="muted">${i.font??e.font??"theme"}</span>`)}
        </div>
      </div>`}_renderPrefsStyles(){const e=this._savedStyles(),t=ks().fonts??[];return W`<div class="vsec"><div class="vsub">Saved styles</div>
        ${Object.keys(e).length?W`<div class="saved-styles">${Object.keys(e).sort().map(t=>W`<span class="chip"><span class="chip-apply">${t}</span>
              <button class="chip-x" title="Forget this style" @click=${()=>{const i={...e};delete i[t],this._saveStyles(i),this.requestUpdate()}}>✕</button></span>`)}</div>`:W`<div class="muted">None yet. Select a layer, open its Effects tab, and use Styles › Save style.</div>`}
      </div>
      <div class="vsec"><div class="vsub">Favourite fonts <span class="muted">shown first in every font list</span></div>
        <div class="saved-styles">${t.map(e=>W`<span class="chip"><span class="chip-apply" style="font-family:${e}">${e}</span>
          <button class="chip-x" @click=${()=>Ss(this._hass,{fonts:t.filter(t=>t!==e)})}>✕</button></span>`)}</div>
        ${this._fontField("Add a font",void 0,e=>e&&!t.includes(e)&&Ss(this._hass,{fonts:[...t,e]}))}
      </div>`}_renderTips(){return W`<div class="tips">
      <p><b>Move</b>: drag a layer. <b>Resize</b>: drag a corner (Shift keeps the shape, Alt resizes from the centre). <b>Rotate</b>: the round handle (Shift snaps to 15°).</p>
      <p>Hold <b>Ctrl</b> to drag without snapping. <b>Arrow keys</b> nudge 1 px, with Shift 10 px. <b>Delete</b> removes.</p>
      <p><b>Right-click</b> a layer for its menu. <b>Alt+click</b> picks the layer underneath; locked layers let clicks through.</p>
      <p><b>T</b> Free Transform (slant and perspective), <b>C</b> crop, <b>Space</b>+drag pans, <b>Ctrl</b>+wheel zooms.</p>
      <p>In the layers list: drag ⋮⋮ to reorder or drop onto a folder, double-click a name to rename it, Shift or Ctrl click to select several.</p>
    </div>`}_renderCardSettings(){const e=this._config,t=e.background??"default",i=e.background_video?"video":e.background_image?"picture":e.background_gradient?"gradient":"default"===t||"transparent"===t?t:"custom",s=e.background_image;return W`
      <div class="row card-settings">
        <label>Card background
          <select @change=${e=>{const t=e.target.value,i={background_gradient:void 0,background_image:void 0,background_video:void 0};"video"===t?this._patchCard({...i,background:void 0,background_video:{source:"url",url:"",fit:"cover"}}):"gradient"===t?this._patchCard({...i,background:void 0,background_gradient:{type:"linear",angle:180,colors:["#3b6ee8","#141e30"]}}):"picture"===t?this._patchCard({...i,background:void 0,background_image:{url:"",fit:"cover"}}):this._patchCard({...i,background:"custom"===t?"#00000080":"default"===t?void 0:t})}}>
            ${[["default","Default"],["transparent","Transparent"],["custom","Colour"],["gradient","Gradient"],["picture","Picture"],["video","Video"]].map(([e,t])=>W`<option value=${e} ?selected=${i===e}>${t}</option>`)}
          </select>
        </label>
        ${"custom"===i?W`<label>Colour <span class="pair"><input type="color" .value=${/^#[0-9a-f]{6}$/i.test(t)?t:"#000000"}
                @input=${e=>this._patchCard({background:e.target.value})} />
              <input type="text" .value=${t} @change=${e=>this._patchCard({background:e.target.value})} /></span></label>`:J}
        ${"transparent"!==i?W`<div class="card-bg-opacity">${this._range("Background opacity",Number(e.background_opacity??1),0,1,.01,"",e=>this._patchCard({background_opacity:e>=1?void 0:e}))}</div>`:J}
      </div>
      ${"video"===i&&e.background_video?W`<div class="card-bg-extra">${this._videoFields(e.background_video,e=>this._patchCard({background_video:e}),"cardbg")}</div>`:J}
      ${"gradient"===i&&e.background_gradient?W`<div class="card-bg-extra">${this._gradientEditor(e.background_gradient,e=>this._patchCard({background_gradient:e}))}
            <div class="muted">The card's gradient handles show on the canvas while no layer is selected (click the empty area around the canvas).</div></div>`:J}
      ${"picture"===i&&s?W`<div class="card-bg-extra">
            ${this._pictureField("Picture",s.url,"/local/wallpaper.jpg or https://…",e=>this._patchCard({background_image:{...s,url:e}}))}
            <div class="grid2">
              <label>Fit <select @change=${e=>this._patchCard({background_image:{...s,fit:e.target.value}})}>
                ${[["cover","Fill (crop)"],["contain","Fit inside"],["stretch","Stretch"],["tile","Tile"]].map(([e,t])=>W`<option value=${e} ?selected=${(s.fit??"cover")===e}>${t}</option>`)}
              </select></label>
              <label>Position <select @change=${e=>this._patchCard({background_image:{...s,position:e.target.value}})}>
                ${["center","top","bottom","left","right","top left","top right","bottom left","bottom right"].map(e=>W`<option value=${e} ?selected=${(s.position??"center")===e}>${e}</option>`)}
              </select></label>
            </div>
            ${this._refreshField(s,e=>this._patchCard({background_image:e}))}
          </div>`:J}
    `}_kindIcon(e){return e.folder?"📁":e.share?"▦":e.adjust?"◐":e.text?"T":e.shape?"◆":e.picture?"🖼":e.video?"🎬":e.control?"🎚":""}_rowClick(e,t){const i=this._layers[t],s=this._selected;if(e.shiftKey||e.ctrlKey||e.metaKey){const e=this._multi.length?this._multi:s>=0?[s]:[],i=e.includes(t)?e.filter(e=>e!==t):[...e,t];this._setMulti(i),this._select(i.includes(t)?t:i[i.length-1]??-1)}else{const s=i.folder&&!e.altKey?Lt(this._layers,t):[];this._setMulti(s.length?[t,...s]:i.group&&!e.altKey?this._layers.flatMap((e,t)=>e.group===i.group?[t]:[]):[]),this._select(t)}"picker"===this._panel&&(this._panel="settings")}_renderRow(e,t,i){const s=this._layers[e],o=this._selected,a=!(!s.folder&&!s.share),n=i.kids.get(e)??[],r=!!s.folder?.collapsed||!!s.share&&!!s.share.collapsed;return W`<div
        class="layer-row ${e===o?"selected":""} ${this._multi.includes(e)&&e!==o?"multi":""} ${a?"container":""}"
        style="padding-left:${4+16*t+(s.clip_to_below?18:0)}px"
        @dragover=${e=>e.preventDefault()}
        @drop=${t=>{t.preventDefault();const i=this._dragRow;if(this._dragRow=void 0,void 0===i||i===e)return;const o=this._layers[i],n=!a||o.share&&s.share||Lt(this._layers,i).includes(e)?s.parent:s.id;let r=pt(this._layers,i,e);const l=r.indexOf(o);r=r.map((e,t)=>t===l?xo({...e,parent:n,group:void 0}):e),this._setMulti([]),this._setLayers(r),this._select(l)}}
        @click=${t=>{if(t.altKey&&!a)return t.preventDefault(),void this._toggleClip(e);this._rowClick(t,e)}}
        @contextmenu=${t=>{t.preventDefault(),this._multi.includes(e)||this._rowClick(new MouseEvent("click"),e),this._menu={index:e,x:t.clientX,y:t.clientY}}}
      >
        ${a?W`<button class="twisty" title=${r?"Open":"Close"} @click=${t=>{t.stopPropagation(),s.folder?this._patchLayer(e,{folder:{...s.folder,collapsed:!r||void 0}}):this._patchLayer(e,{share:{...s.share,collapsed:!r||void 0}})}}>${r?"▸":"▾"}</button>`:J}
        <span class="grip" title="Drag to reorder, or onto a folder" draggable="true" @dragstart=${()=>this._dragRow=e}>⋮⋮</span>
        ${a||s.adjust||s.text?W`<span class="kind">${this._kindIcon(s)}</span>`:this._thumb(e,s)}
        ${s.clip_to_below?W`<span class="clip-mark" title="Clipped to the layer below. Alt+click to release">↳</span>`:J}
        ${this._renaming===e?W`<input class="rename" .value=${s.name??""} @click=${e=>e.stopPropagation()}
              @keydown=${e=>{e.stopPropagation(),"Enter"===e.key?e.target.blur():"Escape"===e.key&&(this._renaming=-1)}}
              @blur=${t=>{if(this._renaming!==e)return;const i=t.target.value.trim();this._renaming=-1,i!==(s.name??"")&&this._patchLayer(e,{name:i||void 0})}} />`:J}
        <span class="name ${s.hidden?"dim":""} ${this._renaming===e?"gone":""}" @dblclick=${t=>{t.stopPropagation(),this._renaming=e,this.updateComplete.then(()=>{const e=this.renderRoot.querySelector("input.rename");e?.focus(),e?.select()})}} ${this._layers[e+1]?.clip_to_below&&this._layers[e+1]?.parent===s.parent?"clip-base":""}"
          title=${this._layers[e+1]?.clip_to_below&&this._layers[e+1]?.parent===s.parent?"Clipping mask: the layers above with ↳ show only inside this one":""}>${s.name??s.card?.type??s.shape?.type??(s.picture?"Picture":s.text?s.text.content.slice(0,24):s.adjust?zi[s.adjust.type]?.label:"Layer")}</span>
        ${s.share?W`<button class="icon" title="Shared space options" @click=${t=>{t.stopPropagation(),this._select(e),this._openModal({kind:"share",index:e})}}>⚙</button>`:J}
        ${s.group?W`<span class="group-tag" title="Group">${s.group}</span>`:J}
        ${a||s.adjust?W`<span class="icon"></span>`:W`<button class="icon clip-btn ${s.clip_to_below?"on":""}" ?disabled=${!s.clip_to_below&&this._clipBase(e)<0}
              title=${s.clip_to_below?"Release clipping mask (Alt+click the row)":this._clipBase(e)>=0?`Clip to ${this._layers[this._clipBase(e)].name??"the layer below"} (Alt+click the row)`:"Nothing below to clip to"}
              @click=${t=>{t.stopPropagation(),this._toggleClip(e)}}>⬎</button>`}
        <button class="icon ${s.hidden?"off":""}" title=${s.hidden?"Show":"Hide"}
          @click=${t=>{t.stopPropagation(),this._patchLayer(e,{hidden:!s.hidden||void 0})}}>
          ${s.hidden?"◌":"◉"}
        </button>
        <button class="icon ${s.locked?"on":""}" title=${s.locked?"Unlock":"Lock"}
          @click=${t=>{t.stopPropagation(),this._patchLayer(e,{locked:!s.locked||void 0})}}>
          ${s.locked?"🔒":"🔓"}
        </button>
        ${a||s.adjust?W`<span class="icon"></span>`:W`<button class="icon ${s.lock_scale?"on":""}" title=${s.lock_scale?"Lock scale is on: resizing zooms the card. Click to turn off":"Lock scale: resizing zooms the card like a picture"}
              @click=${t=>{t.stopPropagation(),this._toggleLockScale(e)}}>
              ${s.lock_scale?"⤡":"↔"}
            </button>`}
      </div>
      ${a&&!r?[...n].reverse().map(e=>this._renderRow(e,t+1,i)):J}`}_closeInline(){this.renderRoot.querySelector(".inline-text layer-card-rte")?.flush?.(),this._inline=void 0,rt("edit-text-end"),window.removeEventListener("keydown",this._inlineKey,!0),nt().modal=!!this._modal}_addEntries(){const e=e=>()=>this._addSpecial("control",void 0,e);return[{group:"Controls",key:"control:slider",icon:"🎚",label:"Slider",tip:"Brightness, volume, position…",run:e("slider")},{group:"Controls",key:"control:knob",icon:"◔",label:"Knob",tip:"A round arc that changes a level",run:e("knob")},{group:"Controls",key:"control:toggle",icon:"⏻",label:"Toggle",tip:"On and off",run:e("toggle")},{group:"Controls",key:"control:button",icon:"🔘",label:"Button",tip:"Toggles, runs a scene or script, any action",run:e("button")},{group:"Controls",key:"control:stepper",icon:"±",label:"Stepper",tip:"− value + for thermostats and numbers",run:e("stepper")},{group:"Controls",key:"control:select",icon:"☰",label:"Choice",tip:"Modes, presets, sources",run:e("select")},{group:"Controls",key:"control:gauge",icon:"◕",label:"Gauge",tip:"Shows a value: temperature, battery, power",run:e("gauge")},{group:"Cards",key:"card",icon:"🃏",label:"Card…",tip:"Any Home Assistant card",run:()=>this._openModal({kind:"add",index:-1})},{group:"Cards",key:"design",icon:"✨",label:"Starter design…",tip:"Ready-made designs for your own entities",run:()=>this._openGallery()},{group:"Cards",key:"yaml",icon:"⧉",label:"Paste YAML…",tip:"Add a card, or take a grid or view apart into layers",run:()=>this._openModal({kind:"yaml",index:-1})},{group:"Text and pictures",key:"text",icon:"T",label:"Text",run:()=>this._addSpecial("text")},{group:"Text and pictures",key:"picture",icon:"🖼",label:"Picture",run:()=>this._addSpecial("picture")},{group:"Text and pictures",key:"lighton",icon:"💡",label:"Light-on photo",tip:"Fades in as a light turns on",run:()=>this._addSpecial("lighton")},{group:"Text and pictures",key:"video",icon:"🎬",label:"Video",tip:"File, YouTube, camera or WebRTC",run:()=>this._addSpecial("video")},...Object.keys(qt).map(e=>({group:"Shapes",key:`shape:${e}`,icon:"◆",label:qt[e],run:()=>this._addShape(e)})),{group:"Shapes",key:"shape:gradient",icon:"◆",label:"Gradient",run:()=>this._addShape("rectangle",!0)},...Object.entries(zi).map(([e,t])=>({group:"Adjustments",key:`adjust:${e}`,icon:"◐",label:t.label,run:()=>this._addSpecial("adjust",e)})),{group:"Organise",key:"folder",icon:"📁",label:"Folder",run:()=>this._addSpecial("folder")}]}_addMenuItems(){const e=()=>{this._addMenu=!1,this._addFind=""},t=this._addEntries(),i=this._addFind.trim().toLowerCase(),s=i?t.filter(e=>`${e.label} ${e.tip??""} ${e.group}`.toLowerCase().includes(i)):t,o=t=>{e(),this._remember(t.key),t.run()},a=e=>W`<button title=${e.tip??""} @click=${()=>o(e)}><span class="am-ic">${e.icon}</span>${e.label}</button>`,n=i?[]:this._recent.map(e=>t.find(t=>t.key===e)).filter(e=>!!e),r=[...new Set(s.map(e=>e.group))],l=this.workspace&&this._addAt?`top:${this._addAt.top}px;right:${this._addAt.right}px`:"";return W`${this.workspace?W`<div class="am-back" @pointerdown=${e}></div>`:J}<div class="fx-menu add-menu" style=${l}>
      <input class="am-find" type="search" placeholder="Find: slider, text, blur…" .value=${this._addFind}
        @input=${e=>this._addFind=e.target.value}
        @keydown=${t=>{t.stopPropagation(),"Enter"===t.key&&s[0]&&o(s[0]),"Escape"===t.key&&(t.preventDefault(),e())}} />
      ${n.length?W`<div class="am-group">Recent</div><div class="am-row">${n.map(a)}</div>`:J}
      ${r.map(e=>W`<div class="am-group">${e}</div><div class="am-row">${s.filter(t=>t.group===e).map(a)}</div>`)}
      ${s.length?J:W`<div class="muted" style="padding:6px">Nothing called that.</div>`}
    </div>`}_addSpecial(e,t,i){this._multi.length&&this._setMulti([]);const s=this._layers;let o;if("text"===e)o={name:"Text",text:{content:"Hello",size:32,weight:500},x:10,y:10,width:40,height:15};else if("folder"===e)o={name:`Folder ${s.filter(e=>e.folder).length+1}`,id:Tt("folder"),folder:{}};else if("picture"===e)o={name:"Picture",picture:{url:"",fit:"contain"},x:30,y:25,width:40,height:50};else if("control"===e){const e=i??"slider",t=this._rankedEntities(),s=e=>t.find(t=>e.test(t)),a="gauge"===e?s(/^sensor\./)??"":"select"===e?s(/^(input_select|select)\./)??s(/^(climate|media_player)\./)??"":"stepper"===e?s(/^(climate|input_number|number|media_player)\./)??s(/^light\./)??"":"button"===e?s(/^(scene|script|light|switch)\./)??"":s(/^light\./)??s(/^(fan|cover|media_player|input_number|switch)\./)??"",n={knob:[18,"30%"],toggle:[10,"9%"],button:[16,"14%"],stepper:[24,"10%"],select:[44,"10%"],gauge:[30,"10%"],slider:[40,"8%"]};o={name:{knob:"Knob",toggle:"Toggle",button:"Button",stepper:"Stepper",select:"Choice",gauge:"Gauge",slider:"Slider"}[e],control:{type:e,entity:a},x:30,y:40,width:n[e][0],height:n[e][1]}}else o="video"===e?{name:"Video",video:{source:"url",url:"",fit:"cover"},x:25,y:20,width:50,height:50}:"lighton"===e?{name:"Light on",picture:{url:"",fit:"cover",fade_with:this._entityIds().find(e=>e.startsWith("light."))??""},x:0,y:0,width:100,height:100,interactive:!1}:{name:zi[t].label,adjust:{type:t,amount:zi[t].amount,..."colorize"===t?{color:"#ff9800"}:{}},x:0,y:0,width:100,height:100};if(this._insertLayer(o,"folder"===e?"settings":"shape"),"text"===e&&this.workspace){const e=this._layers.length-1;window.setTimeout(()=>nt().dispatchEvent(new CustomEvent("edit-text-request",{detail:{index:e,selectAll:!0}})),250)}}_cardArea(){const e=new Map;for(const t of this._layers){const i=t.entity??t.control?.entity??t.card?.entity,s=i?so(i,this._hass):void 0;s&&e.set(s,(e.get(s)??0)+1)}let t;for(const[i,s]of e)(!t||s>(e.get(t)??0))&&(t=i);return t}_rankedEntities(){const e=this._cardArea(),t=new Set(this._layers.map(e=>e.entity??e.control?.entity).filter(Boolean)),i=i=>(e&&so(i,this._hass)===e?0:2)+(t.has(i)?1:0);return this._entityIds().map((e,t)=>[e,i(e),t]).sort((e,t)=>e[1]-t[1]||e[2]-t[2]).map(([e])=>e)}_remember(e){if("control"!==e&&"adjust"!==e){this._recent=[e,...this._recent.filter(t=>t!==e)].slice(0,4);try{localStorage.setItem("layer-card-recent",JSON.stringify(this._recent))}catch{}}}_renderLayersPanel(){const e=this._layers.length,t=this._selected,i=Ct(this._layers),s=t>=0||this._multi.length>0;return W`
      <div class="panel layers" style=${this.workspace?`height:${this._layersH}px`:""}>
        <div class="panel-title">
          <span>Layers</span>
          <span class="head-actions">
            <button class="add-btn" title="Add a layer" @click=${e=>{const t=e.currentTarget.getBoundingClientRect();this._addAt={top:t.bottom+4,right:window.innerWidth-t.right},this._addMenu=!this._addMenu,this._addMenu&&this.updateComplete.then(()=>this.renderRoot.querySelector(".am-find")?.focus())}}>+ Add ▾</button>
            <button class="icon-btn" ?disabled=${!s} title="Duplicate (Ctrl+D)" @click=${()=>this._duplicateSelection()}>⧉</button>
            <button class="icon-btn" ?disabled=${!s} title="Put the selected layers in a folder" @click=${()=>this._folderSelection()}>📁</button>
            <button class="icon-btn danger" ?disabled=${!s} title="Delete (Del)" @click=${()=>this._delete(t)}>🗑</button>
            ${this._popped("layers")?J:this._popBtn("layers")}
          </span>
        </div>
        ${this._addMenu?this._addMenuItems():J}
        <div class="list">
          ${[...i.top].reverse().map(e=>this._renderRow(e,0,i))}
          ${0===e?W`<div class="muted empty">No layers yet. <button class="link" @click=${()=>this._openGallery()}>✨ Start from a design</button></div>`:J}
        </div>
        ${this._note?W`<div class="muted note">${this._note}</div>`:J}
        ${this._renderArrange()}
      </div>
      ${this.workspace&&!this._popped("layers")?W`<div class="split" title="Drag to give the layers more or less room" @pointerdown=${this._dragSplit}></div>`:J}
    `}_duplicateSelection(){const e=this._selection();if(!e.length)return;const t=[...new Set(e.flatMap(e=>[e,...Lt(this._layers,e)]))].sort((e,t)=>e-t),i=new Set(t.map(e=>this._layers[e].id).filter(Boolean)),s=new Set(this._layers.map(e=>e.id).filter(e=>!!e)),o=eo(t.map(e=>JSON.parse(JSON.stringify(this._layers[e]))),s).map((e,s)=>{const o=this._layers[t[s]],a=!o.parent||!i.has(o.parent);return a&&(e.name=`${e.name??"Layer"} copy`),a?hs(e):e}),a=t[t.length-1]+1,n=[...this._layers.slice(0,a),...o,...this._layers.slice(a)];this._setLayers(n);const r=o.map((e,t)=>a+t);this._setMulti(r.length>1?r:[]),this._select(r[r.length-1])}_folderSelection(){this._multi.length>=2?this._wrap("folder"):this._selected>=0&&(this._setMulti([this._selected]),this._wrap("folder"))}_thumb(e,t){const i=nt(),s=i.rects[e],o=i.canvas.width,a=i.canvas.height;if(!s||!o||!a)return W`<span class="thumb"></span>`;const n=Math.max(14,Math.min(30,Math.round(40*a/o))),r="string"==typeof t.background&&"default"!==t.background?"transparent"===t.background||"none"===t.background?"transparent":t.background:"var(--card-background-color, #fff)",l="number"==typeof t.rotation?t.rotation:0,c="number"==typeof t.opacity?Math.max(.25,t.opacity):1,d=`left:${s.left/o*100}%;top:${s.top/a*100}%;width:${Math.max(4,s.width/o*100)}%;height:${Math.max(6,s.height/a*100)}%;background:${r};transform:rotate(${l}deg);opacity:${c}`;return W`<span class="thumb" style="width:${40}px;height:${n}px"><span class="thumb-layer" style=${d}></span></span>`}_layerTabs(){const e=this._selected,t=this._layers[e];if(!t)return[];const i=wt(yt(t,nt().layout||void 0),nt().scene||void 0);if(i.folder)return[{key:"settings",label:"Folder",body:()=>this._renderFolderSettings(e,i)}];if(i.share)return[{key:"settings",label:"Shared space",body:()=>W`<div class="section"><button class="primary-btn" @click=${()=>this._openModal({kind:"share",index:e})}>⚙ Shared space options…</button>
          <div class="muted">${(Ct(this._layers).kids.get(e)??[]).length} layers share this space.</div></div>
          ${this._renderSettings(e,i)}`}];const s={key:"settings",label:"Layer",body:()=>this._renderSettings(e,i)},o=i.control?{label:"Control",body:()=>this._renderControlEditor(e,i)}:i.video?{label:"Video",body:()=>W`<div class="section">${this._videoFields(i.video,t=>this._patchLayer(e,{video:t}),`v${e}`)}</div>`}:i.picture?{label:"Picture",body:()=>this._renderPictureEditor(e,i)}:i.text?{label:"Text",body:()=>this._renderTextEditor(e,i)}:i.adjust?{label:"Adjustment",body:()=>this._renderAdjustEditor(e,i)}:i.shape?{label:"Shape",body:()=>this._renderShapeEditor(e,i)}:{label:"Card",body:()=>this._renderCardTab(e,i)},a={key:"content",...o};return i.shape||!(i.picture||i.text||i.adjust||i.video||i.control)?[s,a]:[a,s]}_renderLayerPanel(){const e=this._layerTabs();if(!e.length)return this._popped("settings")?W`${J}`:this._renderCardSummary();const t=e.filter(e=>!this._popped(e.key));if(!t.length)return W`${J}`;const i=this._selected,s=this._layers[i],o="shape"===this._panel||"card"===this._panel,a=t.find(e=>"content"===e.key),n=t.find(e=>"settings"===e.key),r=!(!s?.folder&&!s?.share),l=[],c=e=>()=>{this._panel="settings",this._sub=e},d=e=>e?W` <span class="tab-badge">${e}</span>`:J;if(a&&l.push({id:"content",label:a.label,pop:"content",on:o||!n,go:()=>this._panel=s?.card&&!s.shape?"card":"shape",body:a.body}),n)if(r)l.push({id:"layer",label:n.label,pop:"settings",on:!o||!a,go:c("layer"),body:n.body});else{const e=Array.isArray(s?.effects)?s.effects.length:0,t=(s?.visibility?.length??0)+(s?.overrides?.length??0),n=["tap_action","hold_action","double_tap_action"].filter(e=>s?.[e]).length,r=[["layer","Layer"],["effects",W`Effects${d(e)}`]];s?.adjust||r.push(["actions",W`Actions${d(n)}`]),r.push(["when",W`When${d(t)}`]);for(const[e,t]of r)l.push({id:e,label:t,pop:"settings",on:!(o&&a||this._sub!==e),go:c(e),body:()=>this._renderSettings(i,wt(yt(s,nt().layout||void 0),nt().scene||void 0),e)})}const h=l.find(e=>e.on)??l[0];return W`<div class="panel settings">
      <div class="tabs">
        ${l.map(e=>W`<button class=${e===h?"active":""} @click=${e.go}>${e.label}</button>`)}
        ${this.workspace?W`<span class="tab-gap"></span>${this._popBtn(h.pop)}`:J}
      </div>
      ${this._multi.length>1?W`<div class="multi-note">Editing ${this._multi.length} layers: changes here go to all of them (names, places and entities stay their own).</div>`:J}
      <div class="tab-body" @change=${this._fanCap} @input=${this._fanCap} @value-changed=${this._fanCap} @click=${this._fanCap}
        @pointerdown=${this._fanCap} @keydown=${this._fanCap}>${h.body()}</div>
    </div>`}_renderCardSummary(){const e=this._config,t=e.design,i=e.layers.length,s=e.movement??(t?.pages&&t.pages>1?"vertical":"static");return W`<div class="panel settings card-summary">
      <div class="sum-title">Card</div>
      <div class="sum-grid">
        <span class="muted">Canvas</span><span>${t?`${t.width} × ${t.height} px`:"Fluid (fills the width)"}</span>
        <span class="muted">Layers</span><span>${i}</span>
        <span class="muted">Movement</span><span>${{static:"Static",vertical:"Vertical scroll",horizontal:"Horizontal scroll",map:"Map style"}[s]??s}</span>
        <span class="muted">Layouts</span><span>${(e.layouts??[]).length?(e.layouts??[]).map(e=>e.name).join(", "):"One for every device"}</span>
      </div>
      <div class="actions">
        <button class="primary-btn" @click=${()=>this._openView("size")}>View settings…</button>
        <button @click=${()=>this._openView("background")}>Background…</button>
      </div>
      <div class="muted small-hint">Select a layer on the canvas or in the list to change it.</div>
    </div>`}_openView(e){this._viewSec=e,this._openModal({kind:"view",index:-1})}_secBody(e,t,i){switch(e){case"position":return W`<div class="section grid2">
          ${this._lengthField(t,i,"x","X")}
          ${this._lengthField(t,i,"y","Y")}
          ${this._lengthField(t,i,"width","Width")}
          ${this._lengthField(t,i,"height","Height")}
        </div>`;case"transform":return i.folder?this._renderTransform(t,i,!0):this._renderTransform(t,i);case"motion":return this._renderMotion(t,i);case"effects":return this._renderEffects(t,i);case"visibility":return W`<details class="section" ?open=${!!i.visibility?.length||this._popped("sec:visibility")||"when"===this._sub}>
          <summary>Visibility conditions ${i.visibility?.length?W`<span class="badge">${i.visibility.length}</span>`:J}</summary>
          <div class="muted">The layer shows only when all of these pass.</div>
          ${this._conditionsEditor(i.visibility??[],e=>this._patchLayer(t,{visibility:e.length?e:void 0}))}
        </details>`;case"overrides":return W`<details class="section" ?open=${!!i.overrides?.length||this._popped("sec:overrides")||"when"===this._sub}>
          <summary>Conditional overrides ${i.overrides?.length?W`<span class="badge">${i.overrides.length}</span>`:J}</summary>
          <div class="muted">When a rule's conditions pass, its settings replace the ones above. For each setting the first matching rule wins.</div>
          ${(i.overrides??[]).map((e,s)=>this._renderOverride(t,i,e,s))}
          <button @click=${()=>this._patchLayer(t,{overrides:[...i.overrides??[],{conditions:[],set:{opacity:.5}}]})}>+ Add override</button>
        </details>`}return W``}_sec(e,t,i){const s=`sec:${e}`;return this.workspace?this._popped(s)?W`<div class="sec-out">↗ ${wo.SECTIONS[e]} is in its own window
        <button @click=${()=>this._dock(s)}>⤡ Pop in</button></div>`:W`<div class="popable">${this._popBtn(s)}${this._secBody(e,t,i)}</div>`:this._secBody(e,t,i)}_popped(e){return this.workspace&&!!this._pops[e]}_savePops(){try{localStorage.setItem("layer-card-pops",JSON.stringify(this._pops))}catch{}}_popBtn(e){return W`<button class="pop-btn" title="Pop out into its own window" @click=${()=>{const t=Object.keys(this._pops).length;this._pops={...this._pops,[e]:{x:Math.max(60,window.innerWidth-900-30*t),y:80+30*t,w:420,h:Math.min(640,window.innerHeight-140)}},this._savePops()}}>⤢</button>`}_dock(e){const t={...this._pops};delete t[e],this._pops=t,this._savePops()}_float(e,t,i){const s=this._pops[e];return W`<div class="float" data-pop=${e} style="left:${s.x}px;top:${s.y}px;width:${s.w}px;height:${s.h}px;z-index:${this._popTop===e?51:50}"
      @pointerdown=${()=>this._popTop!==e&&(this._popTop=e)}
      @pointerup=${e=>{const t=e.currentTarget;t.offsetWidth===s.w&&t.offsetHeight===s.h||(s.w=t.offsetWidth,s.h=t.offsetHeight,this._savePops())}}>
      <div class="float-bar" @pointerdown=${e=>{if(e.target.closest("button"))return;e.preventDefault();const t=e.currentTarget.parentElement,i=e.clientX-s.x,o=e.clientY-s.y,a=e=>{s.x=Math.min(window.innerWidth-80,Math.max(80-s.w,e.clientX-i)),s.y=Math.min(window.innerHeight-30,Math.max(0,e.clientY-o)),t.style.left=`${s.x}px`,t.style.top=`${s.y}px`},n=()=>{window.removeEventListener("pointermove",a),window.removeEventListener("pointerup",n),this._savePops()};window.addEventListener("pointermove",a),window.addEventListener("pointerup",n)}}>
        <span class="float-title">${t}</span>
        <button title="Put it back in the side panel" @click=${()=>this._dock(e)}>⤡ Pop in</button>
      </div>
      <div class="float-body">${i}</div>
    </div>`}_renderFloats(){if(!this.workspace)return[];const e=[];this._pops.layers&&e.push(this._float("layers","Layers",this._renderLayersPanel()));const t=this._layers[this._selected];for(const i of Object.keys(wo.SECTIONS)){const s=`sec:${i}`;if(!this._pops[s])continue;const o=`${wo.SECTIONS[i]}${t?.name?`: ${t.name}`:""}`;e.push(this._float(s,o,t?this._secBody(i,this._selected,wt(yt(t,nt().layout||void 0),nt().scene||void 0)):W`<div class="muted">Select a layer on the canvas or in the list.</div>`))}const i=this._layerTabs();for(const t of["content","settings"]){if(!this._pops[t])continue;const s=i.find(e=>e.key===t),o=this._layers[this._selected]?.name;e.push(this._float(t,s?`${s.label}${o?`: ${o}`:""}`:"content"===t?"Layer content":"Layer settings",s?s.body():W`<div class="muted">${i.length?"This layer has nothing here.":"Select a layer on the canvas or in the list."}</div>`))}return e}async _upload(e){const t=this._hass;if(!t?.fetchWithAuth)throw new Error("Uploading needs Home Assistant");const i=new FormData;i.append("file",e);const s=await t.fetchWithAuth("/api/image/upload",{method:"POST",body:i});if(!s.ok)throw new Error(413===s.status?"That picture is too big":`Upload failed (${s.status})`);const{id:o}=await s.json();return`/api/image/serve/${o}/original`}_pictureField(e,t,i,s){const o=e+i;return W`<div class="pic-field">
      <label>${e} <input type="text" .value=${t} placeholder=${i}
        @change=${e=>s(e.target.value.trim())} /></label>
      <label class="upload-btn" title="Upload a picture from this device to Home Assistant">
        ${this._uploading===o?"Uploading…":"⤒ Upload"}
        <input type="file" accept="image/*" hidden @change=${e=>{const t=e.target,i=t.files?.[0];t.value="",i&&(this._uploading=o,this._uploadError=void 0,this.requestUpdate(),this._upload(i).then(e=>s(e)).catch(e=>this._uploadError={key:o,text:e.message}).finally(()=>{this._uploading="",this.requestUpdate()}))}} />
      </label>
      <button class="upload-btn" title="Use a picture from an entity, like album art" @click=${()=>{this._picEntity=this._picEntity?.key===o?void 0:{key:o,entity:/\{\{\s*([\w]+\.[\w]+)/.exec(t)?.[1]??""}}}>◉ From entity</button>
    </div>${this._uploadError?.key===o?W`<div class="upload-error">${this._uploadError.text}</div>`:J}
    ${this._picEntity?.key===o?this._picEntityPicker(t,s):J}
    ${t.includes("{{")?W`<div class="muted">Now: ${hi(t,this._hass)||"(no picture right now)"}</div>`:J}`}_picEntityPicker(e,t){const i=this._picEntity,s=/\{\{\s*[\w]+\.[\w]+\.(\w+)/.exec(e)?.[1]??"",o=Wi(this._hass,i.entity);return W`<div class="pic-entity">
      ${this._entityField("Entity",i.entity,e=>{this._picEntity={...i,entity:e};const s=this._hass?.states?.[e];s&&"entity_picture"in(s.attributes??{})?t(`{{ ${e}.entity_picture }}`):this.requestUpdate()},void 0,"media_player.living_room")}
      <label>Value <select ?disabled=${!i.entity} @change=${e=>{const s=e.target.value;t(`{{ ${i.entity}${s?`.${s}`:""} }}`)}}>
        <option value="" disabled ?selected=${!e.includes("{{")}>Pick the value that holds the picture…</option>
        ${o.map(([t,i])=>W`<option value=${t} ?selected=${e.includes("{{")&&s===t&&""!==t}>${i}</option>`)}
      </select></label>
      <div class="muted">Album art is usually <b>entity_picture</b>. The picture changes when the value does.</div>
    </div>`}_renderControlEditor(e,t){const i=t.control,s=t=>{const s={...i,...t};for(const e of Object.keys(s))void 0!==s[e]&&""!==s[e]||delete s[e];this._patchLayer(e,{control:s})},o=this._hass?.states?.[i.entity],a=ss(i,o,()=>{}),n=i.type,r="toggle"===n?["light","switch","fan","input_boolean","lock","automation","siren","humidifier","media_player","cover","valve","remote","climate","water_heater","vacuum"]:"slider"===n||"knob"===n||"stepper"===n?["light","fan","cover","media_player","climate","water_heater","input_number","number","humidifier","valve"]:"button"===n?["light","switch","fan","cover","media_player","input_boolean","lock","automation","script","scene","button","input_button","siren","humidifier","climate","vacuum"]:"select"===n?["input_select","select","climate","fan","media_player","light","humidifier","water_heater"]:"gauge"===n?["sensor","counter","input_number","number","light","fan","cover","media_player","climate","water_heater"]:["light","fan","cover","media_player","climate","water_heater","input_number","number","switch","input_boolean","lock","automation","script","siren","humidifier"],l=os[n]??[],c="slider"===n||"knob"===n||"stepper"===n||"gauge"===n,d="select"===n?as(i,o,()=>{}):void 0,h=i.action,p=e=>{if(!e)return s({action:void 0});const t={...h??{},...e};for(const e of Object.keys(t))void 0!==t[e]&&""!==t[e]||delete t[e];s({action:t})};return W`<div class="section">
      <div class="grid2">
        <label>Kind <select @change=${e=>s({type:e.target.value,style:void 0})}>
          ${[["slider","Slider"],["knob","Knob (arc)"],["toggle","Toggle"],["button","Button"],["stepper","Stepper (− +)"],["select","Choice"],["gauge","Gauge (shows a value)"]].map(([e,t])=>W`<option value=${e} ?selected=${n===e}>${t}</option>`)}
        </select></label>
        <label>Style <select @change=${e=>{const t=e.target.value;s({style:t===l[0]?.[0]?void 0:t})}}>
          ${l.map(([e,t])=>W`<option value=${e} ?selected=${(i.style??l[0]?.[0])===e}>${t}</option>`)}
        </select></label>
      </div>
      ${this._deviceField(e,i.entity)}
      ${this._entityField("button"===n?"Entity (optional with an action)":"Entity",i.entity,e=>s({entity:e}),r,"gauge"===n?"sensor.lounge_temperature":"select"===n?"input_select.mode":"light.lounge",this._deviceEntities(e))}
      <div class="muted">${{toggle:"Shows things that switch on and off.",slider:"Shows things with a level: brightness, volume, position, temperature.",knob:"Shows things with a level: brightness, volume, position, temperature.",stepper:"Shows things with a level you step up and down.",button:"Shows things you can press, switch or run.",select:"Shows things with a list of choices.",gauge:"Shows things with a reading or level."}[n]??""}</div>
      ${a&&c?W`<div class="muted">${"gauge"===n?"Shows":"Changes"} ${{light:"brightness",fan:"speed",cover:"position",media_player:"volume",climate:"target temperature",water_heater:"temperature",input_number:"the number",number:"the number",sensor:"the reading",counter:"the count"}[i.entity.split(".")[0]]??"on and off"} · now ${Math.round(10*a.value)/10}${a.unit} (${a.min} to ${a.max})</div>`:J}
      ${"select"!==n?W`${this._iconField(i.icon,e=>s({icon:e||void 0}))}
            <label class="check"><input type="checkbox" .checked=${!!i.icon_only}
              @change=${e=>s({icon_only:e.target.checked||void 0})} />
              Icon only (no words or numbers)</label>
            ${i.icon_only&&!i.icon?W`<div class="muted">Pick an icon above to show in their place.</div>`:J}`:J}
      ${"button"===n?W`<div class="grid2">
            <label>Text <input type="text" .value=${i.text??""} placeholder=${o?String(o.attributes?.friendly_name??""):"Goodnight"}
              @change=${e=>s({text:e.target.value})} /></label>
          </div>
          ${this._actionWhere("When tapped",h,e=>s({action:e}))}
          ${"layer-card"===h?.action?this._localActionEditor(h,e=>s({action:e})):Di()&&this._hass?this._haAction("When tapped",h,e=>s({action:e}),"Leave empty for the default: toggle, run the scene or script, or press."):W`<label>When tapped <select @change=${e=>{const t=e.target.value;p("default"===t?void 0:{action:t})}}>
            ${[["default","Default: toggle, run the scene or script, or press"],["toggle","Toggle"],["more-info","Show more info"],["navigate","Go to a view"],["url","Open a web address"],["perform-action","Run an action or script"],["assist","Open Assist"]].map(([e,t])=>W`<option value=${e} ?selected=${(h?.action??"default")===e}>${t}</option>`)}
          </select></label>
          ${"navigate"===h?.action?W`<label>View path <input type="text" placeholder="/lovelace/lights" .value=${h.navigation_path??""} @change=${e=>p({navigation_path:e.target.value.trim()})} /></label>`:J}
          ${"url"===h?.action?W`<label>Web address <input type="text" placeholder="https://…" .value=${h.url_path??""} @change=${e=>p({url_path:e.target.value.trim()})} /></label>`:J}
          ${"perform-action"===h?.action||"call-service"===h?.action?this._actionPicker(h,p,i.entity):J}`}`:J}
      ${"select"===n&&d?W`<div class="muted">Options: ${d.options.length?d.options.join(", "):"none (this kind of entity has nothing to pick)"}</div>
            <label>Only show <input type="text" .value=${(i.options??[]).join(", ")} placeholder="all of them, or a list like heat, cool, off"
              @change=${e=>{const t=e.target.value.split(",").map(e=>e.trim()).filter(Boolean);s({options:t.length?t:void 0})}} /></label>`:J}
      ${"slider"===n||"gauge"===n&&"bar"===(i.style??"bar")?W`<label class="check"><input type="checkbox" .checked=${!!i.vertical} @change=${e=>s({vertical:e.target.checked||void 0})} /> Up and down</label>`:J}
      ${"knob"!==n||["ring","dial"].includes(i.style??"")?J:W`${this._range("Arc starts at",Number(i.start_angle??225),0,360,1,"°",e=>s({start_angle:225===e?void 0:e}))}
            ${this._range("Arc length",Number(i.sweep??270),30,360,1,"°",e=>s({sweep:270===e?void 0:e}))}`}
      ${"slider"===n||"knob"===n||"gauge"===n&&["ring","speedometer"].includes(i.style??"")?this._range("Thickness",Number(i.thickness??("knob"===n?10:"pill"===i.style?40:8)),2,60,1,"px",e=>s({thickness:e})):J}
      ${"slider"===n||"knob"===n||"gauge"===n?W`<label class="check"><input type="checkbox" .checked=${"slider"===n?!!i.label:!1!==i.label}
            @change=${e=>s({label:"slider"===n?e.target.checked||void 0:!!e.target.checked&&void 0})} /> Show the value</label>`:J}
      ${this._colorField("toggle"===n||"button"===n?"On colour":"select"===n?"Picked colour":"Fill colour",i.color,e=>s({color:e}))}
      ${this._colorField("toggle"===n||"button"===n?"Off colour":"select"===n||"stepper"===n?"Background":"Track colour",i.track,e=>s({track:e}))}
      ${"slider"===n||"knob"===n||"toggle"===n?this._colorField("knob"===n&&"dial"===i.style?"Face colour":"Handle colour",i.thumb,e=>s({thumb:e})):J}
      ${c&&o&&("gauge"===n||/^(input_number|number|climate|water_heater)\./.test(i.entity))?W`<div class="grid2">
            <label>Lowest <input type="number" .value=${void 0===i.min?"":String(i.min)} placeholder=${String(a?.min??"")}
              @change=${e=>s({min:""===e.target.value?void 0:Number(e.target.value)})} /></label>
            <label>Highest <input type="number" .value=${void 0===i.max?"":String(i.max)} placeholder=${String(a?.max??"")}
              @change=${e=>s({max:""===e.target.value?void 0:Number(e.target.value)})} /></label>
          </div>`:J}
      ${"stepper"===n?W`<label>Step <input type="number" .value=${void 0===i.step?"":String(i.step)} placeholder=${String(a?.step??1)}
            @change=${e=>s({step:""===e.target.value?void 0:Number(e.target.value)})} /></label>`:J}
      <div class="muted">Drawn by the card, so it matches your design: give it effects, rotate it, or clip a picture to it. It works on the dashboard; while editing, dragging moves the layer.</div>
    </div>`}async _uploadVideo(e){const t=this._hass;if(!t?.fetchWithAuth)throw new Error("Uploading needs Home Assistant");const i=new FormData;i.append("media_content_id","media-source://media_source/local/."),i.append("file",e);const s=await t.fetchWithAuth("/api/media_source/local_source/upload",{method:"POST",body:i});if(!s.ok)throw new Error(401===s.status||403===s.status?"Only admins can upload media":413===s.status?"That video is too big":`Upload failed (${s.status})`);const{media_content_id:o}=await s.json();return o}_videoFields(e,t,i){const s=Xi(e),o=i=>{const s={...e,...i};for(const e of Object.keys(s))void 0!==s[e]&&""!==s[e]||delete s[e];t(s)},a=this._entityIds().filter(e=>e.startsWith("camera."));return W`
      <label>Video from <select @change=${e=>o({source:e.target.value,url:void 0,entity:void 0})}>
        ${[["url","A file or link (mp4, webm)"],["youtube","YouTube"],["camera","A camera in Home Assistant (RTSP too)"],["webrtc","A WebRTC / go2rtc stream"]].map(([e,t])=>W`<option value=${e} ?selected=${s===e}>${t}</option>`)}
      </select></label>
      ${"camera"===s?W`${Ii(this._hass,qi(["camera"]),e.entity||void 0,e=>o({entity:"string"==typeof e?e:void 0}),{label:"Camera",fallback:()=>W`<label>Camera <select @change=${e=>o({entity:e.target.value})}>
              <option value="" ?selected=${!e.entity}>Pick a camera…</option>
              ${a.map(t=>W`<option value=${t} ?selected=${e.entity===t}>${this._hass?.states?.[t]?.attributes?.friendly_name??t}</option>`)}
            </select></label>`})}
            <div class="muted">Uses Home Assistant's own live stream for the camera. RTSP cameras work this way: add them to Home Assistant (or go2rtc) first, since browsers can't play rtsp:// links.</div>`:W`<div class="pic-field">
            <label>${"youtube"===s?"YouTube link":"webrtc"===s?"Stream name or page address":"Video address"}
              <input type="text" .value=${e.url??""} placeholder=${"youtube"===s?"https://youtu.be/…":"webrtc"===s?"driveway, or http://go2rtc:1984/stream.html?src=front":"/local/clip.mp4, https://… or {{ sensor.x.url }}"}
                @change=${e=>o({url:e.target.value.trim()})} /></label>
            ${"url"===s?W`<label class="upload-btn" title="Upload a video into Home Assistant's media (Media → My media)">
                  ${this._uploading===i?"Uploading…":"⤒ Upload"}<input type="file" accept="video/*" hidden @change=${e=>{const t=e.target,s=t.files?.[0];t.value="",s&&(this._uploading=i,this._uploadError=void 0,this.requestUpdate(),this._uploadVideo(s).then(e=>o({source:"url",url:e})).catch(e=>this._uploadError={key:i,text:e.message}).finally(()=>{this._uploading="",this.requestUpdate()}))}} /></label>`:J}
          </div>
          ${this._uploadError?.key===i?W`<div class="upload-error">${this._uploadError.text}</div>`:J}
          ${"url"===s?W`<div class="muted">Transparent webm videos keep their see-through parts. {{ }} values work, like a picture's address.</div>`:J}
          ${"webrtc"===s?W`<div class="muted">A go2rtc stream name (like driveway) plays through the WebRTC Camera card (HACS), straight into the page: the fastest way. A page address plays in a frame.</div>
                ${Gi(e.url??"")?W`<label>Connect with <select @change=${e=>o({mode:e.target.value||void 0})}>
                      ${[["","Best available (WebRTC, then MSE…)"],["webrtc","WebRTC (lowest delay)"],["mse","MSE (steady, light)"],["hls","HLS (works everywhere, slower)"],["mjpeg","MJPEG (pictures)"]].map(([t,i])=>W`<option value=${t} ?selected=${(e.mode??"")===t}>${i}</option>`)}
                    </select></label>`:J}`:J}
          ${"youtube"===s?W`<div class="muted">Plays muted unless Sound is on (browsers only autoplay muted video). YouTube plays in a frame, so effects that need the video's own pixels (green screen) don't apply.</div>`:J}`}
      <div class="grid2">
        ${"url"===s||"youtube"===s?W`<label class="check"><input type="checkbox" .checked=${!1!==e.loop} @change=${e=>o({loop:!!e.target.checked&&void 0})} /> Loop</label>`:J}
        ${"webrtc"!==s||Gi(e.url??"")?W`<label class="check"><input type="checkbox" .checked=${!!e.sound} @change=${e=>o({sound:e.target.checked||void 0})} /> Sound</label>`:J}
        <label class="check"><input type="checkbox" .checked=${!!e.controls} @change=${e=>o({controls:e.target.checked||void 0})} /> Show controls</label>
        ${"camera"===s||"webrtc"===s?W`<label class="check" title="Off: the stream stops 5 seconds after the layer hides and starts again when it shows"><input type="checkbox" .checked=${!!e.keep_streaming}
              @change=${e=>o({keep_streaming:e.target.checked||void 0})} /> Keep streaming while hidden</label>`:J}
        ${"url"===s?W`<label class="check"><input type="checkbox" .checked=${"toggle"===e.tap} @change=${e=>o({tap:e.target.checked?"toggle":void 0})} /> Tap to play or pause</label>`:J}
      </div>
      <div class="grid2">
        <label>Fit <select @change=${e=>o({fit:e.target.value})}>
          ${[["cover","Fill (crop)"],["contain","Whole video"],["stretch","Stretch"]].map(([t,i])=>W`<option value=${t} ?selected=${(e.fit??"cover")===t}>${i}</option>`)}
        </select></label>
        ${"url"===s?W`<label>Speed <select @change=${e=>o({speed:1===Number(e.target.value)?void 0:Number(e.target.value)})}>
              ${[.25,.5,.75,1,1.25,1.5,2].map(t=>W`<option value=${t} ?selected=${(e.speed??1)===t}>${t}×</option>`)}
            </select></label>`:J}
      </div>
      ${"url"===s||"youtube"===s?W`<div class="grid2">
            <label>Start at (s) <input type="number" min="0" step="0.1" .value=${e.start?String(e.start):""} placeholder="0"
              @change=${e=>o({start:Number(e.target.value)||void 0})} /></label>
            <label>Stop at (s) <input type="number" min="0" step="0.1" .value=${e.end?String(e.end):""} placeholder="the end"
              @change=${e=>o({end:Number(e.target.value)||void 0})} /></label>
          </div>`:J}
      ${"url"===s?this._pictureField("Poster (shows before it plays)",e.poster??"","optional",e=>o({poster:e||void 0})):J}
      ${"url"===s||"camera"===s?W`<div class="grid2">
            <label>Green screen <select @change=${t=>{const i=t.target.value;o({chroma:"none"===i?void 0:{...e.chroma??{},color:i}})}}>
              ${[["none","Off"],["green","Remove green"],["blue","Remove blue"],["red","Remove red"]].map(([t,i])=>W`<option value=${t} ?selected=${(e.chroma?.color??"none")===t}>${i}</option>`)}
            </select></label>
            ${e.chroma?.color?this._range("Strength",Number(e.chroma.strength??4),1,12,.5,"",t=>o({chroma:{...e.chroma,strength:t}})):W`<span></span>`}
          </div>`:J}
      <details class="sub" ?open=${!!e.play_when?.length}>
        <summary>Play only when ${e.play_when?.length?W`<span class="badge">${e.play_when.length}</span>`:J}</summary>
        <div class="muted">For example only while the TV is on, or when motion is seen. Otherwise it pauses. Videos also pause while off screen.</div>
        ${this._conditionsEditor(e.play_when??[],e=>o({play_when:e.length?e:void 0}))}
      </details>`}_renderPictureEditor(e,t){const i=t.picture??{url:""},s=t=>this._patchLayer(e,{picture:{...i,...t}});return W`<div class="section">
      ${this._pictureField("Picture",i.url,"/local/logo.png or https://…",e=>s({url:e}))}
      <div class="muted">Transparent PNGs, SVGs and GIFs keep their see-through parts, so shadows, glows and strokes follow the picture's outline.</div>
      ${this._entityField("Fade in with",i.fade_with,e=>s({fade_with:e||void 0}),["light","switch","fan","cover","media_player","input_boolean","binary_sensor"],"always shown (or pick a light)")}
      ${i.fade_with?W`<div class="muted">Light-on photo: take one photo of the room with this light on and one with it off (same spot, same zoom). Use the off photo as the background and this one here. It fades in with the light's brightness.</div>`:J}
      <div class="grid2">
        <label>Fit <select @change=${e=>s({fit:e.target.value})}>
          ${[["contain","Whole picture"],["cover","Fill (crop)"],["stretch","Stretch"]].map(([e,t])=>W`<option value=${e} ?selected=${(i.fit??"contain")===e}>${t}</option>`)}
        </select></label>
        <label>Position <select @change=${e=>s({position:e.target.value})}>
          ${["center","top","bottom","left","right","top left","top right","bottom left","bottom right"].map(e=>W`<option value=${e} ?selected=${(i.position??"center")===e}>${e}</option>`)}
        </select></label>
      </div>
    </div>`}_renderCardTab(e,t){return W`<div class="section">
        <div class="card-type"><b>${t.card?.type}</b></div>
        ${Yi(t)?W`<label class="check"><input type="checkbox" .checked=${!!t.live_in_editor}
                @change=${t=>this._patchLayer(e,{live_in_editor:t.target.checked||void 0})} />
                Keep live video while editing</label>
              <div class="muted">Camera layers show a still snapshot while you edit and pause when off screen, so editing stays smooth.</div>`:J}
        <div class="row">
          <button @click=${()=>this._openModal({kind:"change",index:e})}>⇄ Change card…</button>
          <button title="Edit beside a preview at the layer's size" @click=${()=>this._openModal({kind:"card",index:e})}>✎ Big editor with preview…</button>
        </div>
        ${this._popped("content")?J:W`<div class="muted">Short on room? ⤢ pops this out into its own window.</div>`}
      </div>
      ${this._haReady?W`<div class="section card-inline">${this._renderCardEditor(e,t)}</div>
            <details class="section"><summary>Card YAML</summary>
              ${this._yaml(t.card,t=>t&&"object"==typeof t&&t.type&&this._patchLayer(e,{card:t}))}
            </details>`:W`<div class="section">${this._renderCardEditor(e,t)}</div>`}`}_renderFolderSettings(e,t){const i=ze;return W`<div class="section">
        <label>Folder name <input type="text" .value=${t.name??""}
          @change=${t=>this._patchLayer(e,{name:t.target.value||void 0})} /></label>
        <div class="muted">Everything in the folder gets these settings. An adjustment layer in a folder only changes the folder.</div>
      </div>
      <div class="section">
        ${this._range("Opacity",Number(t.opacity??1),0,1,.01,"",t=>this._patchLayer(e,{opacity:1===t?void 0:t}))}
        <label>Blend mode
          <select @change=${t=>{const i=t.target.value;this._patchLayer(e,{blend_mode:"normal"===i?void 0:i})}}>${i.map(e=>W`<option value=${e} ?selected=${(t.blend_mode??"normal")===e}>${e.replace("-"," ")}</option>`)}</select>
        </label>
      </div>
      ${this._sec("transform",e,t)}
      ${this._sec("motion",e,t)}
      ${this._sec("effects",e,t)}
      <details class="section" ?open=${!!t.visibility?.length}>
        <summary>Visibility conditions ${t.visibility?.length?W`<span class="badge">${t.visibility.length}</span>`:J}</summary>
        <div class="muted">The whole folder shows only when all of these pass.</div>
        ${this._conditionsEditor(t.visibility??[],t=>this._patchLayer(e,{visibility:t.length?t:void 0}))}
      </details>`}_renderTextEditor(e,t){const i=t.text,s=t=>{const s={...i,...t};for(const e of Object.keys(s))void 0!==s[e]&&""!==s[e]||delete s[e];this._patchLayer(e,{text:s})},o=Ms(),a=e=>{const t=e.trim();if(this._styleName=void 0,!t)return;const s={size:Number(i.size??24),weight:Number(i.weight??400),font:i.font,line_height:i.line_height,letter_spacing:i.letter_spacing};Ss(this._hass,{text_styles:{...ks().text_styles??{},[t]:s}}),this._note=`Saved the text style “${t}”: it's on every text layer now.`,this.requestUpdate()},n=(e,t,i)=>W`<span class="seg">${t.map(([t,s,o])=>W`<button class=${e===t?"on":""} title=${o} @click=${()=>i(t)}>${s}</button>`)}</span>`;return W`<div class="section text-tab">
      <div class="style-chips">
        ${Object.entries(o).map(([e,t])=>W`<button class="chip ${(e=>Number(i.size??24)===e.size&&Number(i.weight??400)===e.weight&&(i.font??"")===(e.font??""))(t)?"on":""}" title="${t.size}px, weight ${t.weight}${t.font?`, ${t.font}`:""}"
          @click=${()=>s({size:t.size,weight:t.weight,font:t.font,line_height:t.line_height,letter_spacing:t.letter_spacing})}>${e}</button>`)}
        ${void 0===this._styleName?W`<button class="chip add" title="Save this layer's size, weight and font as a style for every text layer" @click=${()=>this._styleName=""}>＋ Save</button>`:W`<input class="chip-name" placeholder="Style name, Enter saves" .value=${this._styleName}
              @keydown=${e=>{e.stopPropagation(),"Enter"===e.key&&a(e.target.value),"Escape"===e.key&&(e.preventDefault(),this._styleName=void 0)}} @blur=${e=>a(e.target.value)} />`}
      </div>
      <layer-card-rte .content=${i.content??""} .hass=${this._hass} .entityIds=${this._entityIds()}
        .baseFont=${i.font} .baseColor=${i.color}
        @content-changed=${e=>s({content:e.detail})}></layer-card-rte>
      <div class="muted">Select words to format just those. ＋ Value inserts a live value from an entity. The settings below are for the whole layer.</div>
      <div class="typo-grid">
        ${this._fontField("Font",i.font,e=>s({font:e}))}
        <label>Weight <select @change=${e=>s({weight:Number(e.target.value)})}>
          ${[[100,"Thin"],[300,"Light"],[400,"Regular"],[500,"Medium"],[600,"Semibold"],[700,"Bold"],[900,"Black"]].map(([e,t])=>W`<option value=${e} ?selected=${Number(i.weight??400)===e}>${t}</option>`)}</select></label>
        <label>Size (px) <input type="number" min="4" max="600" .value=${String(i.size??24)} @change=${e=>s({size:Math.max(4,Number(e.target.value)||24)})} /></label>
        <label>Line height <input type="number" min="0.6" max="3" step="0.05" .value=${String(i.line_height??1.2)} @change=${e=>s({line_height:Number(e.target.value)||void 0})} /></label>
        <label>Letter spacing (px) <input type="number" min="-5" max="40" step="0.5" .value=${String(i.letter_spacing??0)} @change=${e=>s({letter_spacing:Number(e.target.value)||void 0})} /></label>
        <label>Capitals <select @change=${e=>s({transform:e.target.value||void 0})}>
          ${[["","As typed"],["uppercase","UPPER"],["lowercase","lower"],["capitalize","Each Word"]].map(([e,t])=>W`<option value=${e} ?selected=${(i.transform??"")===e}>${t}</option>`)}</select></label>
      </div>
      ${this._colorField("Colour",i.color,e=>s({color:e}))}
      <div class="align-row">
        <span class="muted">Align</span>
        ${n(i.align??"left",[["left","⯇","Left"],["center","≡","Centre"],["right","⯈","Right"]],e=>s({align:"left"===e?void 0:e}))}
        <span class="muted">In the box</span>
        ${n(i.valign??"top",[["top","⤒","Top"],["middle","↕","Middle"],["bottom","⤓","Bottom"]],e=>s({valign:"top"===e?void 0:e}))}
      </div>
      <div class="grid2">
        <label class="check"><input type="checkbox" .checked=${"shrink"===i.fit} @change=${e=>s({fit:e.target.checked?"shrink":void 0})} />
          Shrink to fit the box</label>
        <label>Padding (px) <input type="number" min="0" max="200" .value=${String(i.padding??0)} @change=${e=>s({padding:Number(e.target.value)||void 0})} /></label>
      </div>
    </div>`}_renderAdjustEditor(e,t){const i=t.adjust,s=zi[i.type],o=t=>this._patchLayer(e,{adjust:{...i,...t}});return W`<div class="section">
      <label>Adjustment <select @change=${e=>{const t=e.target.value;o({type:t,amount:zi[t].amount,color:"colorize"===t?i.color??"#ff9800":void 0})}}>
        ${Object.entries(zi).map(([e,t])=>W`<option value=${e} ?selected=${i.type===e}>${t.label}</option>`)}
      </select></label>
      ${s?this._range("colorize"===i.type?"Strength":"Amount",Number(i.amount??s.amount),s.min,s.max,1,s.unit,e=>o({amount:e})):J}
      ${"colorize"===i.type?this._colorField("Colour",i.color,e=>o({color:e??"#ff9800"})):J}
      <div class="muted">Changes everything under this layer, inside its box. Put it in a folder to change only that folder.</div>
    </div>`}_lengthField(e,t,i,s){const o=t[i];if(Zt(o))return this._bindingEditor(e,i,s,o);const a=o,n="height"===i,r=lt(a,"height"===i?"auto":"%"),l=nt(),c="x"===i||"width"===i?l.canvas.width:l.canvas.height,d=l.rects[e],h=d?"x"===i?d.left:"y"===i?d.top:"width"===i?d.width:d.height:0,p="auto"===r?"":void 0===a?"width"===i?"100":"0":String(parseFloat(String(a)));return W`<label class="len">${s}
      <span class="pair">
        <input type="number" step="0.1" .value=${p} ?disabled=${"auto"===r}
          @change=${t=>{const s=t.target.value;if(""===s)return;const o="px"===r?`${s}px`:"string"==typeof a?`${s}%`:Number(s);this._patchLayer(e,{[i]:o})}} />
        <select .value=${r} @change=${t=>{const s=t.target.value;this._patchLayer(e,{[i]:ht(a,s,c,h)})}}>
          <option value="%" ?selected=${"%"===r}>%</option>
          <option value="px" ?selected=${"px"===r}>px</option>
          ${n?W`<option value="auto" ?selected=${"auto"===r}>auto</option>`:J}
        </select>
      </span>
      ${this._linkBtn(e,i)}
    </label>`}_renderMotion(e,t){const i=t.animation;return W`<div class="section">
      <div class="grid2">
        <label>Animation
          <select @change=${t=>{const i=t.target.value;this._patchLayer(e,{animation:"none"===i?void 0:{type:i}})}}>
            <option value="none" ?selected=${!i}>None</option>
            ${Object.entries(Ri).map(([e,t])=>W`<option value=${e} ?selected=${i?.type===e}>${t.label}</option>`)}
          </select>
        </label>
        <label>Smooth changes
          <span class="pair"><input type="number" min="0" step="50" .value=${t.transition?String(t.transition):""} placeholder="off"
            @change=${t=>{const i=Number(t.target.value);this._patchLayer(e,{transition:i>0?i:void 0})}} /><span class="muted">ms</span></span>
        </label>
      </div>
      ${i&&Ri[i.type]?this._renderAnimTuning(e,i):J}
      ${i&&Ri[i.type]?W`<details class="sub" ?open=${!!i.when?.length}>
            <summary>Play only when ${i.when?.length?W`<span class="badge">${i.when.length}</span>`:J}</summary>
            <div class="muted">For alerts: shake on motion, ring when the doorbell is pressed, glow while the alarm is armed. Empty means always.</div>
            ${this._conditionsEditor(i.when??[],t=>this._patchLayer(e,{animation:{...i,when:t.length?t:void 0}}))}
          </details>`:J}
    </div>`}_renderAnimTuning(e,t){const i=Ri[t.type],s=i.params??{},o=i=>this._patchLayer(e,{animation:{...t,...i}}),a=e=>Number(t[e]??s[e]),n=e=>e in s,r=["x","y","scale","angle","fade","brightness","glow_size","glow_color","delay","easing","direction","repeat"].some(e=>void 0!==t[e])||void 0!==t.duration,l=Number(t.duration??i.duration);return W`
      ${this._range("Loop length (lower is faster)",l,.1,20,.1,"s",e=>o({duration:e}))}
      ${n("x")?this._range("Sideways distance",a("x"),-100,100,1,"%",e=>o({x:e})):J}
      ${n("y")?this._range("Up/down distance (minus is up)",a("y"),-100,100,1,"%",e=>o({y:e})):J}
      ${n("scale")?this._range("Size at the peak",Math.round(100*a("scale")),10,300,1,"%",e=>o({scale:e/100})):J}
      ${n("angle")?this._range("move"===t.type?"Tilt":"Swing",a("angle"),"move"===t.type?-360:0,"move"===t.type?360:90,1,"°",e=>o({angle:e})):J}
      ${n("fade")?this._range("Faintest opacity",Math.round(100*a("fade")),0,100,1,"%",e=>o({fade:e/100})):J}
      ${n("brightness")?this._range("Brightness at the peak",Math.round(100*a("brightness")),100,400,5,"%",e=>o({brightness:e/100})):J}
      ${n("glow_size")?this._range("Glow size",a("glow_size"),0,60,1,"px",e=>o({glow_size:e})):J}
      ${n("glow_color")?W`<label>Glow colour
            <input type="text" .value=${String(t.glow_color??s.glow_color)} @change=${e=>o({glow_color:e.target.value||void 0})} />
          </label>`:J}
      <div class="grid2">
        <label>Movement feel
          <select @change=${e=>{const t=e.target.value;o({easing:"auto"===t?void 0:t})}}>
            ${Object.entries(ji).map(([e,i])=>W`<option value=${e} ?selected=${(t.easing??"auto")===e}>${i}</option>`)}
          </select>
        </label>
        <label>Direction
          <select @change=${e=>{const t=e.target.value;o({direction:"normal"===t?void 0:t})}}>
            <option value="normal" ?selected=${!t.direction||"normal"===t.direction}>Forwards</option>
            <option value="reverse" ?selected=${"reverse"===t.direction}>Backwards</option>
            <option value="alternate" ?selected=${"alternate"===t.direction}>Back and forth</option>
          </select>
        </label>
        <label>Start delay
          <span class="pair"><input type="number" min="0" step="0.1" .value=${t.delay?String(t.delay):""} placeholder="0"
            @change=${e=>{const t=Number(e.target.value);o({delay:t>0?t:void 0})}} /><span class="muted">s</span></span>
        </label>
        <label>Repeat
          <span class="pair"><input type="number" min="0" step="1" .value=${t.repeat?String(t.repeat):""} placeholder="forever"
            @change=${e=>{const t=Math.round(Number(e.target.value));o({repeat:t>0?t:void 0})}} /><span class="muted">times</span></span>
        </label>
      </div>
      ${r?W`<button @click=${()=>this._patchLayer(e,{animation:{type:t.type,...t.when?{when:t.when}:{}}})}>↺ Reset to default</button>`:J}`}_renderShape(e,t){const i=t.mask,s=t=>this._patchLayer(e,{mask:void 0===t?void 0:{...i??{type:"linear"},...t}});return W`<div class="section">
      <div class="grid2">
        <label>Corner radius
          <span class="pair"><input type="number" min="0" .value=${void 0===t.radius?"":String(parseFloat(String(t.radius)))} placeholder="card default"
            @change=${t=>{const i=t.target.value;this._patchLayer(e,{radius:""===i?void 0:Number(i)})}} /><span class="muted">px</span></span>
        </label>
        <label>Blend mode
          <select @change=${t=>{const i=t.target.value;this._patchLayer(e,{blend_mode:"normal"===i?void 0:i})}}>
            ${["normal","multiply","screen","overlay","darken","lighten","color-dodge","color-burn","hard-light","soft-light","difference","exclusion","hue","saturation","color","luminosity"].map(e=>W`<option value=${e} ?selected=${(t.blend_mode??"normal")===e}>${e.replace("-"," ")}</option>`)}
          </select>
        </label>
      </div>
      <label>Mask
        <select @change=${t=>{const o=t.target.value;"none"===o?s(void 0):this._patchLayer(e,{mask:{...i??{},type:o}})}}>
          ${[["none","None"],["linear","Fade in a direction"],["radial","Fade from the centre"],["circle","Circle"],["ellipse","Ellipse"],["image","Picture (uses its transparency)"]].map(([e,t])=>W`<option value=${e} ?selected=${(i?.type??"none")===e}>${t}</option>`)}
        </select>
      </label>
      ${!i||"linear"!==i.type&&"radial"!==i.type?J:W`${"linear"===i.type?this._range("Direction",Number(i.angle??180),0,360,1,"°",e=>s({angle:e})):J}
            ${this._range("Fade starts",Number(i.start??50),0,100,1,"%",e=>s({start:e}))}
            ${this._range("Fade ends",Number(i.end??100),0,100,1,"%",e=>s({end:e}))}
            <label class="check"><input type="checkbox" .checked=${!!i.invert} @change=${e=>s({invert:e.target.checked||void 0})} /> Invert</label>`}
      ${"image"===i?.type?this._pictureField("Mask picture",i.url??"","/local/mask.png",e=>s({url:e||void 0})):J}
    </div>`}_linkBtn(e,t){return W`<button class="link-btn" title="Follow an entity" @click=${i=>{i.preventDefault(),this._patchLayer(e,{[t]:this._defaultBinding(t)})}}>🔗</button>`}_defaultBinding(e){const t=Object.keys(this._hass?.states??{}),i=t.find(e=>e.startsWith("sensor."))??t[0]??"";if("color"===e||"background"===e){const s=t.find(e=>e.startsWith("light.")||e.startsWith("switch."))??i;return{entity:s,map:{on:"#ffc107",off:"color"===e?"#9e9e9e":"rgba(0,0,0,0.3)"}}}return"rotation"===e?{entity:i,min:0,max:100,from:0,to:360}:"opacity"===e?{entity:i,min:0,max:100,from:.2,to:1}:{entity:i,min:0,max:100,from:0,to:100}}_bindingEditor(e,t,i,s){const o=i=>{const o={...s,...i};for(const e of Object.keys(o))void 0!==o[e]&&""!==o[e]||delete o[e];this._patchLayer(e,{[t]:o})},a=s.map?"map":void 0!==s.min&&void 0!==s.max?"range":"raw",n=e=>""===e?void 0:Number(e),r="x"===t||"y"===t||"width"===t||"height"===t,l=this._entityValue(s);return W`<div class="binding">
      <div class="binding-head">
        <b>${i}</b> follows an entity
        <button class="unlink" title="Stop following the entity" @click=${()=>this._patchLayer(e,{[t]:void 0})}>Unlink</button>
      </div>
      ${this._entityField("Entity",s.entity,e=>o({entity:e}))}
      ${Ii(this._hass,{attribute:{entity_id:s.entity}},s.attribute||void 0,e=>o({attribute:"string"==typeof e&&e||void 0}),{label:"Attribute (optional, empty uses the state)",fallback:()=>W`<label>Attribute (optional) <input type="text" .value=${s.attribute??""} placeholder="state"
        @change=${e=>o({attribute:e.target.value.trim()||void 0})} /></label>`})}
      ${void 0!==l?W`<div class="muted">Now: ${l}</div>`:J}
      <label>How
        <select .value=${a} @change=${e=>{const i=e.target.value,s=this._defaultBinding(t);o("range"===i?{map:void 0,min:s.min??0,max:s.max??100,from:s.from??0,to:s.to??100}:"map"===i?{min:void 0,max:void 0,from:void 0,to:void 0,map:s.map??{on:100,off:0}}:{min:void 0,max:void 0,from:void 0,to:void 0,map:void 0})}}>
          <option value="range" ?selected=${"range"===a}>Map a number range</option>
          <option value="map" ?selected=${"map"===a}>Match states</option>
          <option value="raw" ?selected=${"raw"===a}>Use the value as is</option>
        </select>
      </label>
      ${"range"===a?W`<div class="grid2">
            <label>Entity from <input type="number" step="any" .value=${String(s.min??"")} @change=${e=>o({min:n(e.target.value)})} /></label>
            <label>to <input type="number" step="any" .value=${String(s.max??"")} @change=${e=>o({max:n(e.target.value)})} /></label>
            <label>${i} from <input type="number" step="any" .value=${String(s.from??"")} @change=${e=>o({from:n(e.target.value)})} /></label>
            <label>to <input type="number" step="any" .value=${String(s.to??"")} @change=${e=>o({to:n(e.target.value)})} /></label>
          </div>`:J}
      ${"map"===a?W`<label>One per line, state: value (use <i>default</i> for anything else)
            <textarea rows="3" .value=${Object.entries(s.map??{}).map(([e,t])=>`${e}: ${t}`).join("\n")}
              @change=${e=>{const t={};for(const i of e.target.value.split("\n")){const e=i.indexOf(":");if(e<1)continue;const s=i.slice(0,e).trim(),o=i.slice(e+1).trim();t[s]=""!==o&&isFinite(Number(o))&&!r?Number(o):o}o({map:t})}}></textarea></label>`:J}
      ${r&&"map"!==a?W`<label>Unit <select @change=${e=>o({unit:"px"===e.target.value?"px":void 0})}>
            <option value="%" ?selected=${"px"!==s.unit}>%</option><option value="px" ?selected=${"px"===s.unit}>px</option>
          </select></label>`:J}
      <label>While unavailable <input type="text" .value=${String(s.default??"")} placeholder="leave the setting off"
        @change=${e=>{const t=e.target.value.trim();o({default:""===t?void 0:isFinite(Number(t))?Number(t):t})}} /></label>
    </div>`}_entityValue(e){const t=this._hass?.states?.[e.entity];if(!t)return;const i=e.attribute?t.attributes?.[e.attribute]:t.state;return void 0===i?void 0:String(i)}_setEffects(e,t){this._patchLayer(e,{effects:t,shadow:void 0,blur:void 0,backdrop_blur:void 0,tint:void 0})}_renderEffects(e,t){const i=Ie(t),s=t=>this._setEffects(e,t),o=(e,t)=>s(i.map((i,s)=>s===e?{...i,...t}:i)),a=Object.keys(ke);return W`<div class="section">
      <div class="fx-head">
        <strong>Effects</strong>
        <span class="muted">applied top to bottom</span>
        <button class="add-fx" @click=${()=>this._fxMenu=!this._fxMenu}>+ Add effect</button>
      </div>
      ${this._fxMenu?W`<div class="fx-menu">
            ${a.map(t=>W`<button @click=${()=>{this._fxMenu=!1,this._fxOpen=`${e}:${i.length}`,s([...i,Se(t)])}}>${ke[t].label}</button>`)}
          </div>`:J}
      ${0===i.length?W`<div class="muted">No effects yet.</div>`:J}
      ${i.map((a,n)=>{const r=ke[a.type],l=this._fxOpen===`${e}:${n}`;return W`<div
          class="fx ${!1===a.enabled?"off":""}"
          @dragover=${e=>e.preventDefault()}
          @drop=${e=>{e.preventDefault(),e.stopPropagation(),void 0!==this._dragFx&&this._dragFx!==n&&s(pt(i,this._dragFx,n)),this._dragFx=void 0}}
        >
          <div class="fx-row">
            <span class="grip" title="Drag to reorder" draggable="true"
              @dragstart=${e=>{e.stopPropagation(),this._dragFx=n}}>⋮⋮</span>
            <button class="icon" title=${!1===a.enabled?"Show effect":"Hide effect"}
              @click=${()=>o(n,{enabled:!1===a.enabled&&void 0})}>${!1===a.enabled?"◌":"◉"}</button>
            <span class="name fx-name" @click=${()=>this._fxOpen=l?void 0:`${e}:${n}`}>${l?"▾":"▸"} ${r?.label??a.type}</span>
            <button class="icon" title="Move up" ?disabled=${0===n} @click=${()=>s(pt(i,n,n-1))}>↑</button>
            <button class="icon" title="Move down" ?disabled=${n===i.length-1} @click=${()=>s(pt(i,n,n+1))}>↓</button>
            <button class="icon danger" title="Remove effect" @click=${()=>s(i.filter((e,t)=>t!==n))}>✕</button>
          </div>
          ${l&&r?W`<div class="fx-params">${"gradient_overlay"===a.type?this._gradientEditor(Me(a),e=>o(n,{gradient:e})):J}
                ${"dominant_color"===a.type?W`<div class="muted">Fills the layer with the strongest colour of the picture it shows (album art, a picture, a camera still), like a music player tinted by the album cover. It follows the picture as it changes.</div>`:J}
                ${r.params.map(e=>this._fxParam(a,e,t=>o(n,{[e.key]:t})))}
                ${Ce.has(a.type)||Le.has(a.type)&&(t.shape||t.text||t.picture||t.control)?W`<label>Blend mode <select @change=${e=>{const t=e.target.value;o(n,{blend:"normal"===t?void 0:t})}}>${ze.map(e=>W`<option value=${e} ?selected=${(a.blend??"normal")===e}>${e.replace("-"," ")}</option>`)}</select></label>`:J}</div>`:J}
        </div>`})}
    </div>`}_fxParam(e,t,i){const s=Ee(e,t.key);if("color"===t.kind)return this._colorField(t.label,String(s),e=>i(e??t.default));const o="px"===t.kind?"px":"percent"===t.kind?"%":"angle"===t.kind?"°":"";return this._range(t.label,Number(s),t.min??0,t.max??100,t.step??1,o,e=>i(e))}_colorField(e,t,i){const s=t&&/^#[0-9a-f]{6}$/i.test(t)?t:"#000000",o=window.EyeDropper;return W`<label>${e}
      <span class="pair">
        <input type="color" .value=${s} @input=${e=>i(e.target.value)} />
        ${o?W`<button title="Pick a colour from the screen" @click=${async e=>{e.preventDefault();try{const e=await(new o).open();i(e.sRGBHex)}catch{}}}>Dropper</button>`:J}
        <input type="text" placeholder="none" .value=${t??""}
          @change=${e=>i(e.target.value||void 0)} />
        <button ?disabled=${!t} @click=${e=>{e.preventDefault(),i(void 0)}}>Clear</button>
      </span>
    </label>`}_range(e,t,i,s,o,a,n){return W`<label class="range">${e}
      <span class="pair">
        <input type="range" min=${i} max=${s} step=${o} .value=${String(t)}
          @input=${e=>n(Number(e.target.value))} />
        <input type="number" class="small" min=${i} max=${s} step=${o} .value=${String(t)}
          @change=${e=>n(Number(e.target.value))} />
        <span class="muted">${a}</span>
      </span>
    </label>`}_renderSettings(e,t,i="all"){if("effects"===i)return W`${this._sec("effects",e,t)}${this._renderStyles(e,t)}`;if("actions"===i)return t.adjust?W``:this._renderActions(e,t,!0);if("when"===i)return W`${this._sec("visibility",e,t)}${this._sec("overrides",e,t)}`;const s="string"==typeof t.background?t.background:"default",o=t.background_video?"video":t.background_image?"picture":t.background_gradient?"gradient":"default"===s||"transparent"===s?s:"custom";return W`
      <div class="section">
        <label>Name <input type="text" .value=${t.name??""}
          @change=${t=>this._patchLayer(e,{name:t.target.value||void 0})} /></label>
        ${this._parentSelect(e,t)}
        ${this._clipField(e,t)}
        ${t.group?W`<label>Group <input type="text" .value=${t.group} @change=${e=>{const i=e.target.value.trim(),s=t.group;this._setLayers(this._layers.map(e=>e.group===s?xo({...e,group:i||void 0}):e))}} /></label>`:J}
      </div>
      ${nt().scene?W`<div class="layout-note">Editing the <b>${this._config?.scenes?.find(e=>e.id===nt().scene)?.name??nt().scene}</b> scene: position, size, rotation, opacity, colour and hiding apply to it only.
            <button class="link" @click=${()=>this._setScene("")}>Back to base</button></div>`:J}
      ${nt().layout?W`<div class="layout-note">Editing the <b>${this._config?.layouts?.find(e=>e.id===nt().layout)?.name??nt().layout}</b> layout: position, size, rotation and hiding apply to it only.</div>`:J}
      ${this._sec("position",e,t)}
      <div class="section">
        ${Zt(t.rotation)?this._bindingEditor(e,"rotation","Rotation",t.rotation):W`<div class="with-link">${this._range("Rotation",Number(t.rotation??0),-180,180,1,"°",t=>this._patchLayer(e,{rotation:t||void 0}))}${this._linkBtn(e,"rotation")}</div>`}
        ${Zt(t.opacity)?this._bindingEditor(e,"opacity","Opacity",t.opacity):W`<div class="with-link">${this._range("Opacity",Number(t.opacity??1),0,1,.01,"",t=>this._patchLayer(e,{opacity:1===t?void 0:t}))}${this._linkBtn(e,"opacity")}</div>`}
      </div>
      <div class="section">
        ${Zt(t.background)?this._bindingEditor(e,"background","Background",t.background):W`
        <div class="with-link"><div><label>Background
          <select @change=${t=>{const i=t.target.value,s={background_gradient:void 0,background_image:void 0,background_video:void 0};"video"===i?this._patchLayer(e,{...s,background:void 0,background_video:{source:"url",url:"",fit:"cover"}}):"gradient"===i?this._patchLayer(e,{...s,background:void 0,background_gradient:{type:"linear",angle:180,colors:["#3b6ee8","#141e30"]}}):"picture"===i?this._patchLayer(e,{...s,background:void 0,background_image:{url:"",fit:"cover"}}):this._patchLayer(e,{...s,background:"custom"===i?"rgba(0,0,0,0.3)":"default"===i?void 0:i})}}>
            ${[["default","Card default"],["transparent","Transparent"],["custom","Colour"],["gradient","Gradient"],["picture","Picture"],["video","Video"]].map(([e,t])=>W`<option value=${e} ?selected=${o===e}>${t}</option>`)}
          </select>
        </label>
        ${"video"===o&&t.background_video?this._videoFields(t.background_video,t=>this._patchLayer(e,{background_video:t}),`bg${e}`):J}
        ${"gradient"===o&&t.background_gradient?this._gradientEditor(t.background_gradient,t=>this._patchLayer(e,{background_gradient:t})):J}
        ${"picture"===o&&t.background_image?W`${this._pictureField("Picture",t.background_image.url,"/local/photo.jpg or https://…",i=>this._patchLayer(e,{background_image:{...t.background_image,url:i}}))}
              <div class="grid2">
                <label>Fit <select @change=${i=>this._patchLayer(e,{background_image:{...t.background_image,fit:i.target.value}})}>
                  ${[["cover","Fill (crop)"],["contain","Fit inside"],["stretch","Stretch"],["tile","Tile"]].map(([e,i])=>W`<option value=${e} ?selected=${(t.background_image.fit??"cover")===e}>${i}</option>`)}
                </select></label>
                <label>Position <select @change=${i=>this._patchLayer(e,{background_image:{...t.background_image,position:i.target.value}})}>
                  ${["center","top","bottom","left","right","top left","top right","bottom left","bottom right"].map(e=>W`<option value=${e} ?selected=${(t.background_image.position??"center")===e}>${e}</option>`)}
                </select></label>
              </div>
              ${this._refreshField(t.background_image,t=>this._patchLayer(e,{background_image:t}))}`:J}
        ${"transparent"!==o?this._range("Background opacity",Number(t.background_opacity??1),0,1,.01,"",t=>this._patchLayer(e,{background_opacity:t>=1?void 0:t})):J}
        ${"custom"===o?W`<label>Colour <span class="pair">
              <input type="color" .value=${/^#[0-9a-f]{6}$/i.test(s)?s:"#000000"}
                @input=${t=>this._patchLayer(e,{background:t.target.value})} />
              <input type="text" .value=${s} @change=${t=>this._patchLayer(e,{background:t.target.value})} />
            </span></label>`:J}</div>
        ${this._linkBtn(e,"background")}</div>`}
      </div>
      ${t.shape||t.picture||t.video||t.control||t.adjust?J:W`<div class="section">
        ${Zt(t.color)?this._bindingEditor(e,"color","Text and icon colour",t.color):W`<div class="with-link">${this._colorField("Text and icon colour",t.color,t=>this._patchLayer(e,{color:t}))}${this._linkBtn(e,"color")}</div>`}
        <div class="grid2">
          <label>Automatic text colour
            <select @change=${t=>{const i=t.target.value;this._patchLayer(e,{auto_color:"auto"===i||("difference"===i?"difference":void 0)})}}>
              <option value="off" ?selected=${!t.auto_color}>Off</option>
              <option value="auto" ?selected=${!0===t.auto_color}>Light or dark from what's behind</option>
              <option value="difference" ?selected=${"difference"===t.auto_color}>Invert against what's behind</option>
            </select>
          </label>
          <label class="check"><input type="checkbox" .checked=${!!t.text_shadow}
            @change=${t=>this._patchLayer(e,{text_shadow:t.target.checked||void 0})} /> Readability shadow</label>
        </div>
        ${!0===t.auto_color?W`<div class="muted">Uses the colours, gradients and pictures of the layers under this one (pictures only when their server allows it).</div>`:J}
        ${"difference"===t.auto_color?W`<div class="muted">Makes the whole layer invert against the layers under it. Best for text layers.</div>`:J}
      </div>`}
      ${t.card||t.control?W`<div class="section grid2">
            ${this._fontField("Font",t.font,t=>this._patchLayer(e,{font:t}))}
            ${t.card?W`<label>Text size <select @change=${t=>{const i=Number(t.target.value);this._patchLayer(e,{font_scale:1===i?void 0:i})}}>
                  ${[.75,.85,1,1.15,1.3,1.5,2].map(e=>W`<option value=${e} ?selected=${(t.font_scale??1)===e}>${Math.round(100*e)}%</option>`)}</select></label>`:J}
          </div>`:J}
      ${this._entityList()}
      ${this._renderShape(e,t)}
      ${this._sec("transform",e,t)}
      ${this._sec("motion",e,t)}
      ${(e=>"all"===i||i===e)("effects")&&"all"===i?W`${this._sec("effects",e,t)}${this._renderStyles(e,t)}`:J}
      <div class="section">
        <label class="check"><input type="checkbox" .checked=${!1!==t.interactive}
          @change=${t=>this._patchLayer(e,{interactive:!!t.target.checked&&void 0})} />
          Taps reach this layer (untick to let taps pass through)</label>
        ${t.folder?J:W`<label class="check" title="On a scrolling page (＋ Add page under the canvas), this layer stays put on screen while the rest scrolls"><input type="checkbox" .checked=${!!t.pinned}
              @change=${t=>this._patchLayer(e,{pinned:t.target.checked||void 0})} />
              📌 Pin to screen (stays put while the page scrolls)</label>`}
        ${t.card?W`<label>When the card is bigger than the layer
              <select @change=${t=>{const i=t.target.value;this._patchLayer(e,{overflow:"visible"===i?void 0:i})}}>
                ${[["visible","Let it spill out"],["scroll","Scroll inside the layer"],["clip","Cut it off"]].map(([e,i])=>W`<option value=${e} ?selected=${(t.overflow??"visible")===e}>${i}</option>`)}
              </select></label>`:J}
      </div>
      ${t.adjust||"all"!==i?J:this._renderActions(e,t)}
      ${"all"===i?W`${this._sec("visibility",e,t)}${this._sec("overrides",e,t)}`:J}
      <details class="section">
        <summary>Advanced</summary>
        <label>Extra CSS <input type="text" placeholder="e.g. mix-blend-mode: screen" .value=${t.css??""}
          @change=${t=>this._patchLayer(e,{css:t.target.value||void 0})} /></label>
      </details>
    `}_clipBase(e){const t=this._layers[e];if(!t||t.folder||t.share||t.adjust)return-1;for(let i=e-1;i>=0;i--){const e=this._layers[i];if(e?.parent===t.parent&&!e.clip_to_below)return e.folder||e.share||e.adjust?-1:i}return-1}_toggleClip(e){const t=this._layers[e];t&&(t.clip_to_below?this._patchLayer(e,{clip_to_below:void 0}):this._clipBase(e)>=0&&this._patchLayer(e,{clip_to_below:!0}))}_clipField(e,t){const i=this._clipBase(e),s=this._layers[i];if(!s&&!t.clip_to_below)return W``;const o=!(!s||!(s.shape||s.text||s.picture));return W`<label class="check" title="Like Photoshop's clipping mask: a picture, video or gradient only inside a shape, text or picture">
        <input type="checkbox" .checked=${!!t.clip_to_below} @change=${t=>this._patchLayer(e,{clip_to_below:t.target.checked||void 0})} />
        Clip to the layer below${s?W` (<b>${s.name??"layer"}</b>)`:J}</label>
      ${t.clip_to_below&&!o?W`<div class="muted">Clipping works when the layer below is a shape, text or picture.</div>`:J}`}_parentSelect(e,t){const i=this._layers,s=new Set(Lt(i,e)),o=i.map((e,t)=>({x:e,j:t})).filter(({x:i,j:o})=>o!==e&&i.id&&(i.folder||i.share&&!t.share)&&!s.has(o));return o.length||t.parent?W`<label>In folder or shared space
      <select @change=${t=>this._setParent(e,t.target.value)}>
        <option value="" ?selected=${!t.parent}>None (top level)</option>
        ${o.map(({x:e})=>W`<option value=${e.id} ?selected=${t.parent===e.id}>${e.folder?"📁":"▦"} ${e.name??e.id}</option>`)}
      </select>
    </label>`:W``}_refreshField(e,t){return W`<label>Load a new picture every
      <span class="pair"><input type="number" min="0" step="1" class="small" placeholder="off" .value=${e.refresh?String(e.refresh):""}
        @change=${i=>{const s=Number(i.target.value);t({...e,refresh:s>0?s:void 0})}} /><span class="muted">minutes (for changing or random pictures; fades to the new one)</span></span>
    </label>`}_renderTransform(e,t,i=!1){const s=t.crop??{},o=!!t.warp?.some(e=>Number(e)),a=(t,i)=>{const o={...s,[t]:i||void 0};for(const e of Object.keys(o))o[e]||delete o[e];this._patchLayer(e,{crop:Object.keys(o).length?o:void 0})},n=e=>{const t=nt();t.mode=t.mode===e?"move":e,rt("state"),this.requestUpdate()};return i?W`<details class="section" ?open=${!!(t.rotation||t.skew_x||t.skew_y||o)}>
        <summary>Transform</summary>
        <div class="muted">Turns, slants and adds perspective to everything in the folder as one, around the area its layers fill.</div>
        <div class="row">
          <button class=${"transform"===nt().mode?"active-btn":""} @click=${()=>n("transform")}>⬚ Free Transform on canvas (T)</button>
        </div>
        ${this._range("Rotation",Number(t.rotation??0),-180,180,1,"°",t=>this._patchLayer(e,{rotation:t||void 0}))}
        ${this._range("Slant across",Number(t.skew_x??0),-70,70,.5,"°",t=>this._patchLayer(e,{skew_x:t||void 0}))}
        ${this._range("Slant down",Number(t.skew_y??0),-70,70,.5,"°",t=>this._patchLayer(e,{skew_y:t||void 0}))}
        <div class="row">
          <span class="muted">Perspective: ${o?"set (drag the corners in Free Transform)":"drag the corners in Free Transform"}</span>
          ${o?W`<button @click=${()=>this._patchLayer(e,{warp:void 0})}>Reset perspective</button>`:J}
        </div>
      </details>`:W`<details class="section" ?open=${!!(t.skew_x||t.skew_y||o||t.crop)}>
      <summary>Transform and crop</summary>
      <div class="row">
        <button class=${"transform"===nt().mode?"active-btn":""} @click=${()=>n("transform")}>⬚ Free Transform on canvas (T)</button>
        <button class=${"crop"===nt().mode?"active-btn":""} @click=${()=>n("crop")}>⛶ Crop on canvas (C)</button>
      </div>
      ${this._range("Slant across",Number(t.skew_x??0),-70,70,.5,"°",t=>this._patchLayer(e,{skew_x:t||void 0}))}
      ${this._range("Slant down",Number(t.skew_y??0),-70,70,.5,"°",t=>this._patchLayer(e,{skew_y:t||void 0}))}
      <div class="row">
        <span class="muted">Perspective: ${o?"set (drag the corners in Free Transform)":"drag the corners in Free Transform"}</span>
        ${o?W`<button @click=${()=>this._patchLayer(e,{warp:void 0})}>Reset perspective</button>`:J}
      </div>
      <div class="muted">Crop (% hidden from each edge)</div>
      <div class="grid2 crop-grid">
        ${["top","right","bottom","left"].map(e=>W`<label>${e[0].toUpperCase()+e.slice(1)} <span class="pair"><input type="number" min="0" max="99" step="0.5" .value=${String(s[e]??0)}
            @change=${t=>a(e,Number(t.target.value))} /><span class="muted">%</span></span></label>`)}
      </div>
    </details>`}_actionOptions(){const e=this._hass?.services??{},t=[],i=this._hass?.states??{};for(const e of Object.keys(i).filter(e=>e.startsWith("script.")).sort())t.push({id:e,name:`Script: ${String(i[e].attributes?.friendly_name??e)}`});for(const[s,o]of Object.entries(e).sort(([e],[t])=>e.localeCompare(t)))for(const[e,a]of Object.entries(o).sort(([e],[t])=>e.localeCompare(t))){const o=`${s}.${e}`;"script"===s&&i[o]||t.push({id:o,name:a?.name||e.replace(/_/g," ")})}return t}_actionPicker(e,t,i){const s=String(e.perform_action??e.service??""),o=this._actionOptions(),a=this._hass?.services??{},[n,r]=s.split("."),l=Object.entries(n&&r&&a[n]?.[r]?.fields||{}).filter(([e])=>!e.startsWith("advanced")),c=e.target?.entity_id,d=Array.isArray(c)?c.join(", "):c??"",h=n&&r?a[n]?.[r]:void 0,p=!!n&&(h?"target"in h:"script"!==n&&"scene"!==n),u=i?.includes(".")?i.split(".")[0]:"",g=u?Object.entries(a[u]??{}).sort(([e],[t])=>e.localeCompare(t)):[],m=i?String(this._hass?.states?.[i]?.attributes?.friendly_name??i):"",f=d===i||!d&&s.startsWith(`${u}.`);return W`${g.length?W`<label>Actions for ${m}
            <select @change=${e=>{const s=e.target.value;s&&t({action:"perform-action",perform_action:s,service:void 0,target:s===i?void 0:{entity_id:i}})}}>
              <option value="" ?selected=${!f||!s.startsWith(`${u}.`)}>Pick one…</option>
              ${g.map(([e,t])=>W`<option value=${`${u}.${e}`} ?selected=${f&&s===`${u}.${e}`}>${t?.name||e.replace(/_/g," ")}</option>`)}
            </select>
          </label>
          <div class="muted">Or pick any action below.</div>`:J}
      <label>Action
        <select @change=${e=>{const i=e.target.value;t({action:"perform-action",perform_action:i||void 0,service:void 0,...i.startsWith("script.")||i.startsWith("scene.")?{target:void 0}:{}})}}>
          <option value="" ?selected=${!s}>Pick an action…</option>
          ${s&&!o.some(e=>e.id===s)?W`<option value=${s} selected>${s}</option>`:J}
          ${o.map(e=>W`<option value=${e.id} ?selected=${e.id===s}>${e.name} (${e.id})</option>`)}
        </select>
      </label>
      <label>Or type it <input type="text" list="lc-actions" placeholder="script.goodnight or light.turn_on" .value=${s}
        @change=${e=>t({action:"perform-action",perform_action:e.target.value.trim()||void 0,service:void 0})} /></label>
      <datalist id="lc-actions">${o.map(e=>W`<option value=${e.id}>${e.name}</option>`)}</datalist>
      ${p?W`<label>On <input type="text" list="lc-entities" placeholder=${`e.g. ${n}.kitchen (comma for several)`} .value=${d}
            @change=${e=>{const i=e.target.value.split(",").map(e=>e.trim()).filter(Boolean);t({target:i.length?{entity_id:1===i.length?i[0]:i}:void 0})}} /></label>`:J}
      ${l.length?W`<div class="muted">It takes: ${l.map(([e,t],i)=>W`${i?", ":""}<b>${e}</b>${t?.required?" (needed)":""}`)}</div>`:J}
      <div class="muted">Data (YAML), optional</div>
      ${this._yaml(e.data??{},e=>t({data:e&&"object"==typeof e&&Object.keys(e).length?e:void 0}))}`}_renderActions(e,t,i=!1){const s=[["tap_action","Tap"],["hold_action","Hold"],["double_tap_action","Double tap"]],o=[["none","Nothing (the card's own)"],["toggle","Toggle"],["more-info","Show more info"],["navigate","Go to a view"],["url","Open a web address"],["perform-action","Run an action or script"],["assist","Open Assist"]],a=s.some(([e])=>t[e]&&"none"!==t[e].action),n=t.entity??t.card?.entity??"";return W`<details class="section" ?open=${a||i}>
      <summary>Tap actions ${a?W`<span class="badge">on</span>`:J}</summary>
      <div class="muted">Make this layer a button. When set, these take over from the card's own taps.</div>
      ${this._entityField("Entity",n,t=>this._patchLayer(e,{entity:t||void 0}),void 0,"e.g. light.kitchen")}
      ${s.map(([i,s])=>{const a=t[i],r=t=>this._patchLayer(e,{[i]:t}),l=this._actionWhere(s,a,r);if("layer-card"===a?.action)return W`<div class="action-row">${l}${this._localActionEditor(a,r)}</div>`;if(Di()&&this._hass)return W`<div class="action-row">${l}${this._haAction(s,a,r)}</div>`;const c=t=>{if(!t)return this._patchLayer(e,{[i]:void 0});const s={...a??{action:"none"},...t};for(const e of Object.keys(s))void 0!==s[e]&&""!==s[e]||delete s[e];this._patchLayer(e,{[i]:s})};return W`<div class="action-row">${l}
          <label>${s}
            <select @change=${e=>{const t=e.target.value;c("none"===t?void 0:{action:t})}}>${o.map(([e,t])=>W`<option value=${e} ?selected=${(a?.action??"none")===e}>${t}</option>`)}</select>
          </label>
          ${"navigate"===a?.action?W`<label>View path <input type="text" placeholder="/lovelace/lights" .value=${a.navigation_path??""}
                @change=${e=>c({navigation_path:e.target.value.trim()})} /></label>`:J}
          ${"url"===a?.action?W`<label>Web address <input type="text" placeholder="https://…" .value=${a.url_path??""}
                @change=${e=>c({url_path:e.target.value.trim()})} /></label>`:J}
          ${"perform-action"===a?.action||"call-service"===a?.action?this._actionPicker(a,c,n||void 0):J}
        </div>`})}
    </details>`}_setScene(e){nt().scene=e,rt("state"),this.requestUpdate()}_renderScenes(){const e=this._config,t=e.scenes??[],i=nt().scene,s=e.magic_move??{},o=e=>this._patchCard({scenes:e.length?e:void 0}),a=t.find(e=>e.id===i),n=e=>{let i=t.length+1,s=`scene${i}`;for(;t.some(e=>e.id===s);)s="scene"+ ++i;o([...t,{id:s,name:e}]),this._setScene(s)};return W`<div class="vsec scenes">
      <div class="muted">A scene is another arrangement of the same layers: day and night, movie mode, someone arriving. Pick a scene and move, resize,
        recolour, fade or hide layers; when the scene changes on the dashboard, every layer glides to its new place.</div>
      <div class="scene-list">
        <button class="choice ${i?"":"on"}" @click=${()=>this._setScene("")}>Base</button>
        ${t.map(e=>W`<button class="choice ${i===e.id?"on":""}" @click=${()=>this._setScene(e.id)}>${e.name??e.id}</button>`)}
        <button @click=${()=>n(t.length?`Scene ${t.length+1}`:"Night")}>＋ Add scene</button>
      </div>
      ${t.length?W`<div class="muted">Click between scenes to watch the move on the canvas.</div>`:J}
      ${a?W`<label>Name <input type="text" .value=${a.name??""} @change=${e=>o(t.map(t=>t.id===a.id?{...t,name:e.target.value||void 0}:t))} /></label>
            <div class="vsub">Shows by itself when</div>
            <div class="muted">Leave empty to show it only from a tap: give a layer the action “In this card › Switch scene”.</div>
            ${this._conditionsEditor(a.when??[],e=>o(t.map(t=>t.id===a.id?xo({...t,when:e.length?e:void 0}):t)))}
            <div class="actions">
              <button @click=${()=>{this._setLayers(this._layers.map(e=>{if(!e.scenes?.[a.id])return e;const t={...e.scenes};return delete t[a.id],xo({...e,scenes:Object.keys(t).length?t:void 0})}))}}>Reset to base</button>
              <button class="danger" @click=${()=>{o(t.filter(e=>e.id!==a.id)),this._setLayers(this._layers.map(e=>{if(!e.scenes?.[a.id])return e;const t={...e.scenes};return delete t[a.id],xo({...e,scenes:Object.keys(t).length?t:void 0})})),this._setScene("")}}>Remove scene</button>
            </div>`:J}
      ${t.length?W`<div class="vsub">The move</div>
            <div class="scene-move">
              <label>Time <input type="number" min="0" max="5000" step="50" .value=${String(s.duration??700)}
                @change=${e=>this._patchCard({magic_move:xo({...s,duration:Number(e.target.value)})})} /> ms</label>
              <label>Feel <select @change=${e=>this._patchCard({magic_move:xo({...s,easing:e.target.value||void 0})})}>
                ${[["","Smooth (default)"],["ease-in-out","Ease in and out"],["linear","Steady"],["cubic-bezier(.34,1.56,.64,1)","Spring"],["cubic-bezier(.7,0,.3,1)","Snappy"]].map(([e,t])=>W`<option value=${e} ?selected=${(s.easing??"")===e}>${t}</option>`)}</select></label>
              <label>One after another <input type="number" min="0" max="500" step="10" .value=${String(s.stagger??0)}
                @change=${e=>this._patchCard({magic_move:xo({...s,stagger:Number(e.target.value)||void 0})})} /> ms apart</label>
            </div>`:J}
    </div>`}_renderLayouts(){const e=this._config,t=e.layouts??[],i=nt().layout,s=e=>{nt().layout=e,rt("state"),this.requestUpdate()},o=e=>this._patchCard({layouts:e.length?e:void 0}),a=[["phone","Phone","(max-width: 600px)"],["tablet","Tablet","(min-width: 601px) and (max-width: 1100px)"],["portrait","Portrait screens","(orientation: portrait)"],["wide","Wide screens","(min-width: 1101px)"]],n=t.find(e=>e.id===i);return W`<div class="row layouts-row">
        <label class="inline">Device layout
          <select @change=${e=>{const i=e.target.value;if(i.startsWith("+")){const e=a.find(e=>e[0]===i.slice(1));let n=e[0],r=2;for(;t.some(e=>e.id===n);)n=`${e[0]}${r++}`;o([...t,{id:n,name:e[1],media:e[2]}]),s(n)}else s(i)}}>
            <option value="" ?selected=${!i}>Default</option>
            ${t.map(e=>W`<option value=${e.id} ?selected=${i===e.id}>${e.name??e.id}</option>`)}
            <optgroup label="Add a layout">
              ${a.map(([e,t])=>W`<option value=${`+${e}`}>+ ${t}</option>`)}
            </optgroup>
          </select>
        </label>
        ${n?W`<label class="inline">Used when <input type="text" .value=${n.media??""} title="A CSS media query"
                @change=${e=>o(t.map(t=>t.id===n.id?{...t,media:e.target.value.trim()||void 0}:t))} /></label>
              ${e.design?W`<label class="inline">Canvas <input type="number" class="small" min="100" .value=${String(n.design?.width??e.design.width)}
                      @change=${i=>o(t.map(t=>t.id===n.id?{...t,design:{...t.design??e.design,width:Number(i.target.value)||e.design.width}}:t))} />
                    × <input type="number" class="small" min="100" .value=${String(n.design?.height??e.design.height)}
                      @change=${i=>o(t.map(t=>t.id===n.id?{...t,design:{...t.design??e.design,height:Number(i.target.value)||e.design.height}}:t))} /> px</label>`:J}
              <button class="danger" @click=${()=>{o(t.filter(e=>e.id!==n.id)),this._setLayers(this._layers.map(e=>{if(!e.layouts?.[n.id])return e;const t={...e.layouts};return delete t[n.id],xo({...e,layouts:Object.keys(t).length?t:void 0})})),s("")}}>Remove layout</button>`:W`<span class="muted">${t.length?"Pick a layout to move and resize layers for it.":"Add phone or tablet layouts: one card, laid out per device."}</span>`}
      </div>`}_renderMenu(){const e=this._menu,t=e.index,i=this._layers[t],s=this._selection(),o=()=>this._menu=void 0,a=(e,t,i=!1)=>W`<button ?disabled=${i} @click=${()=>{o(),t()}}>${e}</button>`,n=e=>{nt().mode=e,rt("state")},r=this._layers.length,l=Math.min(e.x,window.innerWidth-230),c=e.y>window.innerHeight/2?`bottom:${Math.max(4,window.innerHeight-e.y)}px`:`top:${Math.max(4,e.y)}px`;return W`<div class="menu-back" @pointerdown=${o} @contextmenu=${e=>{e.preventDefault(),o()}}></div>
      <div class="ctx-menu" style="left:${l}px;${c}">
        ${(e.under?.length??0)>1?W`<div class="ctx-title">Layers here</div>
              ${e.under.map(e=>W`<button class=${e===this._selected?"on":""} @click=${()=>{o(),this._setMulti([]),this._select(e)}}>
                ${e===this._selected?"● ":""}${this._layers[e]?.name??this._layers[e]?.card?.type??"Layer"}</button>`)}
              <hr />`:J}
        ${i?W`<div class="ctx-title">${i.name??i.card?.type??"Layer"}${s.length>1?" + "+(s.length-1):""}</div>
              ${i.card?a("Edit card…",()=>this._openModal({kind:"card",index:t})):J}
              ${i.card?a("Change card…",()=>this._openModal({kind:"change",index:t})):J}
              ${i.share?a("Shared space options…",()=>this._openModal({kind:"share",index:t})):J}
              ${a("Duplicate",()=>this._duplicate(t))}
              ${a("Delete",()=>this._delete(t))}
              ${i.clip_to_below?a("Release clipping mask",()=>this._toggleClip(t)):i.folder||i.share||i.adjust?J:a("Create clipping mask",()=>this._toggleClip(t),this._clipBase(t)<0)}
              <hr />
              ${a("Bring to front",()=>this._move(t,r-1),t>=r-1)}
              ${a("Bring forward",()=>this._move(t,t+1),t>=r-1)}
              ${a("Send backward",()=>this._move(t,t-1),t<=0)}
              ${a("Send to back",()=>this._move(t,0),t<=0)}
              <hr />
              ${s.length>1?a("Share space",()=>this._wrap("share")):J}
              ${a(s.length>1?"Put in a new folder":"Put in a folder",()=>this._wrap("folder"))}
              ${i.parent||i.folder||i.share?a(i.folder||i.share?"Remove folder, keep layers":"Take out of folder",()=>this._unwrap()):J}
              ${i.folder||i.share||i.adjust?J:a(i.lock_scale?"Turn lock scale off":"Lock scale",()=>this._toggleLockScale(t))}
              ${a(i.locked?"Unlock":"Lock",()=>this._patchLayer(t,{locked:!i.locked||void 0}))}
              ${a(i.hidden?"Show":"Hide",()=>this._patchLayer(t,{hidden:!i.hidden||void 0}))}
              ${a("Free Transform (T)",()=>n("transform"))}
              ${i.folder?J:a("Crop (C)",()=>n("crop"))}
              <hr />
              ${a("Copy layers",()=>this._copyLayers())}
              ${a("Paste layers",()=>this._pasteLayers())}
              ${a("Copy style",()=>{this._styleClip=this._styleOf(i),this._note="Style copied"})}
              ${a("Paste style",()=>this._styleClip&&this._applyStyle(this._styleClip),!this._styleClip)}`:W`${a("Paste layers",()=>this._pasteLayers())}
              ${a("Add a card…",()=>this._openModal({kind:"add",index:-1}))}
              ${a("Add text",()=>this._addSpecial("text"))}
              ${a("New folder",()=>this._addSpecial("folder"))}`}
      </div>`}_renderModal(){const e=this._modal,t=()=>this._openModal(void 0),i=this._layers[e.index];let s="",o=J;if("card"===e.kind&&i?.card){s=`Edit card: ${i.name??i.card.type}`;const t=nt().rects[e.index],a=Math.round(t?.width||400),n=void 0!==i.height&&"auto"!==i.height&&t?.height?Math.round(t.height):0;o=W`<div class="card-edit">
        <div class="card-edit-form">${this._renderCardEditor(e.index,i)}</div>
        <div class="card-edit-preview">
          <div class="muted">Preview at the layer's size (${a}${n?` × ${n}`:""} px)</div>
          <div class="cp-stage"><div class="cp-box" style="width:${a}px;${n?`height:${n}px;`:""}">${this._cardPreview(i.card)}</div></div>
        </div>
      </div>`}else"add"===e.kind||"change"===e.kind?(s="add"===e.kind?"Add a card":`Change card: ${i?.name??""}`,o=this._renderAddDialog("change"===e.kind?e.index:-1)):"share"===e.kind&&i?.share?(s=`Shared space: ${i.name??""}`,o=this._renderShareDialog(e.index,i)):"import-layers"===e.kind&&this._imp?(s=`Import layers: ${this._imp.file.name}`,o=this._renderImportLayers()):"new"===e.kind?(s="New card",o=this._renderNew()):"ai"===e.kind?(s="✨ Describe it: AI builder",o=this._renderAi()):"designs"===e.kind?(s="Starter designs",o=this._renderGallery()):"design"===e.kind&&this._design?(s=this._design.file.name,o=this._renderDesignForm()):"export"===e.kind?(s="Design file",o=this._renderExport()):"view"===e.kind?(s="View and Config",o=this._renderViewWindow()):"perf"===e.kind?(s="Performance",o=this._renderPerf()):"tips"===e.kind?(s="Canvas tips",o=this._renderTips()):"yaml"===e.kind?(s="Paste YAML: a card or a whole view",o=this._renderYamlImport()):"repeat"===e.kind?(s="Repeat for each entity",o=this._renderRepeat()):"swap"===e.kind?(s="Swap entities",o=this._renderSwap()):"save-design"===e.kind?(s="Save as my design",o=this._renderSaveDesign()):queueMicrotask(t);return W`<div class="modal-back" @pointerdown=${e=>e.target===e.currentTarget&&t()}>
      <div class="modal ${"export"===e.kind?"share":e.kind}">
        <div class="modal-head"><b>${s}</b><span class="spacer"></span><button class="primary-btn" @click=${t}>Done</button></div>
        <div class="modal-body">${o}</div>
      </div>
    </div>`}_openGallery(){this._openModal({kind:"designs",index:-1}),this._loadMyDesigns(),(mo??=(async()=>{try{const e=ho.replace(/index\.json$/,""),t=await(await fetch(ho)).json(),i=await Promise.all((t.templates??[]).map(t=>fetch(e+t).then(e=>e.json()).catch(()=>{})));return i.filter(ao).map(e=>({...e,slots:e.slots??[],assets:e.assets??{}}))}catch{return[]}})(),mo).then(e=>{e.length&&(this._templates=function(e){const t=new Map(go.map(e=>[e.id??e.name,e]));for(const i of e)t.set(i.id??i.name,i);return[...t.values()]}(e),this.requestUpdate())})}_openDesign(e){this._design={file:e,map:io(e.slots,this._hass),pics:{}},this._openModal({kind:"design",index:-1})}_pickDesignFile(){const e=document.createElement("input");e.type="file",e.accept=".json,application/json",e.onchange=async()=>{const t=e.files?.[0];if(t)try{this._openDesign(function(e,t){let i;try{i=JSON.parse(e)}catch{throw new Error("That file isn't a Layer Card design (not JSON)")}if(ao(i))return{...i,slots:i.slots??[],assets:i.assets??{}};const s=i;if(s&&Array.isArray(s.layers))return{layer_card_design:1,name:"Imported card",config:s,slots:no(s,t),assets:{}};throw new Error("That file isn't a Layer Card design")}(await t.text(),this._hass))}catch(e){this._note=e.message,this.requestUpdate()}},e.click()}_designThumb(e,t){let i=this._thumbs.get(e);i||(i=document.createElement("layer-card"),i.preview=!0,this._thumbs.set(e,i));const s=JSON.stringify(t);if(i._lcJson!==s){i._lcJson=s;try{i.setConfig?.(JSON.parse(s))}catch{}}return i.hass=this._hass,i}_previewConfig(e,t,i={}){const s={};for(const[e,t]of Object.entries(i))this._picUrls.has(t)||this._picUrls.set(t,URL.createObjectURL(t)),s[e]=this._picUrls.get(t);return oo(e,t,s)}_renderGallery(){const e=(e,t,i)=>W`<div class="design-tile-wrap">
        <button class="design-tile" @click=${()=>this._openDesign(e)}>
          <div class="design-thumb">${this._designThumb(t,this._previewConfig(e,io(e.slots,this._hass)))}</div>
          <b>${e.name}</b>
          ${e.description?W`<span class="muted">${e.description}</span>`:J}
        </button>
        ${W`<button class="tile-del" title="Remove from my designs" @click=${()=>this._storeMyDesigns(this._myDesigns.filter(t=>t!==e))}>✕</button>`}
      </div>`;return W`<div class="gallery">
      <button class="ai-start" @click=${()=>this._openModal({kind:"ai",index:-1})}>✨ <b>Describe it</b> <span class="muted">and the AI builds it with your entities</span></button>
      ${this._myDesigns.length?W`<div class="section-title">My designs</div>
            <div class="gallery-grid">${this._myDesigns.map(t=>e(t,`m:${t.id??t.name}`))}</div>
            <div class="section-title">Starter designs</div>`:J}
      <div class="muted">Pick a design, then choose which of your entities it uses. Previews use your own entities.</div>
      <div class="gallery-grid">
        ${this._templates.map(e=>{const t=`g:${e.id??e.name}`;return W`<button class="design-tile" @click=${()=>this._openDesign(e)}>
            <div class="design-thumb">${this._designThumb(t,this._previewConfig(e,io(e.slots,this._hass)))}</div>
            <b>${e.name}</b>
            ${e.description?W`<span class="muted">${e.description}</span>`:J}
          </button>`})}
      </div>
      <div class="actions">
        <button @click=${()=>this._pickDesignFile()}>⤒ Open a design file…</button>
        <span class="muted">${this._note||"Made something nice? File › Export shares it as a file, File › Save as my design keeps it here."}</span>
      </div>
    </div>`}_renderDesignForm(){const e=this._design,t=e.file,i=t=>{this._design={...e,...t}},s=Object.entries(t.assets??{}).filter(([,e])=>e.prompt),o=Object.values(t.assets??{}).filter(e=>e.data).length,a=0===this._layers.length;return W`<div class="design-form">
      <div class="design-fields">
        ${t.description?W`<div class="muted">${t.description}</div>`:J}
        ${t.slots.length&&Object.keys(this._hass?.areas??{}).length?W`<label>For the room <select @change=${e=>{const s=e.target.value;i({map:io(t.slots,this._hass,s||void 0)})}}><option value="">Any room</option>
              ${Object.values(this._hass.areas).map(e=>W`<option value=${e.area_id}>${e.name}</option>`)}</select></label>`:J}
        ${t.slots.length?W`<div class="section-title">Your entities</div>
              ${t.slots.map(t=>this._entityField(`${t.label??t.id}${t.optional?" (optional, leave empty to leave it out)":""}`,e.map[t.id],s=>i({map:{...e.map,[t.id]:s}}),[t.domain],t.id))}`:J}
        ${s.length?W`<div class="section-title">Your pictures</div>
              ${s.map(([t,s])=>W`<label>${s.prompt}
                <span class="row"><label class="upload-btn">${e.pics[t]?`✓ ${e.pics[t].name}`:"⤒ Choose…"}<input type="file" accept="image/*,video/*" hidden
                  @change=${s=>{const o=s.target.files?.[0];o&&i({pics:{...e.pics,[t]:o}})}} /></label></span></label>`)}
              <div class="muted">You can also add or change pictures later in each layer.</div>`:J}
        ${o?W`<div class="muted">${o} picture${1===o?"":"s"} or video${1===o?"":"s"} inside the file will be uploaded to Home Assistant.</div>`:J}
        ${e.error?W`<div class="upload-error">${e.error}</div>`:J}
        <div class="actions">
          ${a?W`<button class="primary-btn" ?disabled=${!!e.busy} @click=${()=>this._applyDesign("replace")}>${e.busy??"Use this design"}</button>`:W`<button class="primary-btn" ?disabled=${!!e.busy} title="Adds the design's layers in a new folder" @click=${()=>this._applyDesign("add")}>${e.busy??"Add on top"}</button>
                <button ?disabled=${!!e.busy} title="Replaces this card's layers and settings" @click=${()=>this._applyDesign("replace")}>Replace this card</button>`}
          <button ?disabled=${!!e.busy} @click=${()=>this._openGallery()}>Back</button>
        </div>
      </div>
      <div class="design-preview">${this._designThumb("design",this._previewConfig(t,e.map,e.pics))}</div>
    </div>`}_renderNew(){const e=this._new,t=t=>this._new={...e,...t},i=bo.find(t=>t.id===e.cat)??bo[0],s=i=>{const s=Math.min(e.width,e.height),o=Math.max(e.width,e.height);t({orientation:i,width:"portrait"===i?s:o,height:"portrait"===i?o:s})},o=t=>{const i=gt.find(t=>t.id===e.preset),s=Math.max(1,Math.round(e.pages)||1),o=xo({preset:i?i.id:void 0,orientation:i?e.orientation:void 0,width:Math.max(100,Math.round(e.width)||800),height:Math.max(100,Math.round(e.height)||600),pages:("vertical"===e.movement||"map"===e.movement)&&s>1?s:void 0,pages_across:("horizontal"===e.movement||"map"===e.movement)&&e.across>1?e.across:void 0}),a="custom"===e.background?e.color:e.background,n=_o.find(e=>e[0]===a),r=xo({type:this._config?.type??"custom:layer-card",design:o,fit:"screen"===e.fit?"screen":void 0,movement:"static"===e.movement?void 0:e.movement,pages_snap:!(!e.snap||"static"===e.movement||"map"===e.movement)||void 0,page_dots:e.dots&&"static"!==e.movement&&"map"!==e.movement?"horizontal"===e.movement?"bottom":"right":void 0,background:n?void 0:a||void 0,background_gradient:n?{angle:160,colors:n[2]}:void 0,layers:[]});this._commit(r),nt().layout="",nt().scene="",e.grid!==nt().grid&&this._setView({grid:e.grid}),this._setMulti([]),this._select(-1),this._note=this._layers.length?"":"New card. Undo (Ctrl+Z) brings the old one back.",this._openModal(void 0),rt("state");const l=e.start;"gallery"===l?this._openGallery():"ai"===l?this._openModal({kind:"ai",index:-1}):"yaml"===l?(this._yamlText="",this._openModal({kind:"yaml",index:-1})):"psd"===l?this._pickLayeredFile():"picture"===l&&this._importPicture()};return W`<div class="new-doc">
      <div class="nd-cats">
        ${bo.map(e=>W`<button class="vnav ${e.id===i.id?"on":""}" @click=${()=>t({cat:e.id})}>${e.icon} ${e.label}</button>`)}
      </div>
      <div class="nd-presets">
        <div class="vsub">${i.label}</div>
        <div class="np-grid">
          ${i.presets.map(i=>W`<button class="np ${e.preset===i.id?"on":""}" @click=${()=>(i=>{const s=i.w>=i.h?"landscape":"portrait",o=i.rotate&&e.orientation!==s;t({preset:i.id,width:o?i.h:i.w,height:o?i.w:i.h,orientation:o?e.orientation:s})})(i)}>
            <span class="np-art">${((e,t)=>{const i=34/Math.max(e,t);return W`<span class="np-box" style="width:${Math.round(e*i)}px;height:${Math.round(t*i)}px"></span>`})(i.w,i.h)}</span><b>${i.label}</b><span class="muted">${i.w} × ${i.h} px</span></button>`)}
        </div>
      </div>
      <div class="nd-side">
        <div class="vsub">Size</div>
        <div class="nd-row">
          <label>Width <input type="number" min="100" .value=${String(e.width)} @change=${e=>t({preset:"",width:Number(e.target.value)})} /></label>
          <label>Height <input type="number" min="100" .value=${String(e.height)} @change=${e=>t({preset:"",height:Number(e.target.value)})} /></label>
        </div>
        <div class="nd-row seg">
          <button class="choice ${e.width<e.height?"on":""}" title="Portrait" @click=${()=>s("portrait")}>▯ Portrait</button>
          <button class="choice ${e.width>=e.height?"on":""}" title="Landscape" @click=${()=>s("landscape")}>▭ Landscape</button>
        </div>
        <label>On the dashboard <select @change=${e=>t({fit:e.target.value})}>
          <option value="width" ?selected=${"width"===e.fit}>Fill the card's width</option>
          <option value="screen" ?selected=${"screen"===e.fit}>Fit the whole screen (no scrolling)</option></select></label>

        <div class="vsub">Movement</div>
        <div class="nd-moves">
          ${[["static","Static","One screen, fits"],["vertical","Scroll down","Pages one under another"],["horizontal","Swipe across","Pages side by side"],["map","Map","Pinch, zoom and drag"]].map(([i,s,o])=>W`<button class="choice ${e.movement===i?"on":""}" title=${o} @click=${()=>t({movement:i})}><b>${s}</b><span class="muted">${o}</span></button>`)}
        </div>
        ${"static"!==e.movement?W`<div class="nd-row">
              ${"vertical"===e.movement||"map"===e.movement?W`<label>Pages down <input type="number" min="1" max="20" .value=${String(e.pages)} @change=${e=>t({pages:Number(e.target.value)})} /></label>`:J}
              ${"horizontal"===e.movement||"map"===e.movement?W`<label>Pages across <input type="number" min="1" max="20" .value=${String(e.across)} @change=${e=>t({across:Number(e.target.value)})} /></label>`:J}
            </div>
            ${"map"!==e.movement?W`<label class="check"><input type="checkbox" .checked=${e.snap} @change=${e=>t({snap:e.target.checked})} /> Snap to each page</label>
                  <label class="check"><input type="checkbox" .checked=${e.dots} @change=${e=>t({dots:e.target.checked})} /> Page dots</label>`:J}`:J}

        <div class="vsub">Background</div>
        <div class="nd-bgs">
          ${yo.map(([i,s,o])=>W`<button class="nd-bg ${e.background===i?"on":""}" title=${s} @click=${()=>t({background:i})}>
            <span class="sw" style="background:${o}"></span>${s}</button>`)}
          ${_o.map(([i,s,o])=>W`<button class="nd-bg ${e.background===i?"on":""}" title=${s} @click=${()=>t({background:i})}>
            <span class="sw" style="background:linear-gradient(160deg, ${o.join(", ")})"></span>${s}</button>`)}
          <label class="nd-bg ${"custom"===e.background?"on":""}"><input type="color" .value=${e.color} @input=${e=>t({background:"custom",color:e.target.value})} /> Colour…</label>
        </div>

        <div class="vsub">Editing</div>
        <label>Grid <select @change=${e=>t({grid:Number(e.target.value)})}>
          ${[0,5,10,20,25,50].map(t=>W`<option value=${t} ?selected=${e.grid===t}>${t?`${t} px`:"Off"}</option>`)}</select></label>

        <div class="vsub">Start with</div>
        <div class="nd-starts">
          ${[["blank","Blank"],["gallery","Starter design"],["ai","✨ Describe it (AI)"],["psd","Photoshop or Figma file"],["picture","A picture"],["yaml","Paste YAML"]].map(([i,s])=>W`<button class="choice ${e.start===i?"on":""}" @click=${()=>t({start:i})}>${s}</button>`)}
        </div>
        ${this._layers.length?W`<div class="muted">This card's ${this._layers.length} layers go. Undo brings them back.</div>`:J}
        <div class="actions"><button class="primary-btn" @click=${()=>o()}>Create</button></div>
      </div>
    </div>`}_pickLayeredFile(){const e=document.createElement("input");e.type="file",e.accept=".psd,.svg,image/svg+xml,image/vnd.adobe.photoshop",e.onchange=()=>{const t=e.files?.[0];if(!t)return;const i=!this._layers.length;this._imp={file:t,busy:"Reading the file…",canvas:i||!this._config?.design,folder:!i,text:!0},this._openModal({kind:"import-layers",index:-1}),this._readLayered()},e.click()}async _readLayered(){const e=this._imp;if(e)try{const t=/\.svg$/i.test(e.file.name)||"image/svg+xml"===e.file.type?await async function(e){const t=(new DOMParser).parseFromString(e,"image/svg+xml"),i=t.documentElement;if("svg"!==i.nodeName||t.querySelector("parsererror"))throw new Error("This isn't an SVG file Layer Card can read.");const s=(i.getAttribute("viewBox")??"").split(/[\s,]+/).map(Number),o=4===s.length&&s[2]>0?s[2]:parseFloat(i.getAttribute("width")??"")||1e3,a=4===s.length&&s[3]>0?s[3]:parseFloat(i.getAttribute("height")??"")||1e3,n=4===s.length?s[0]:0,r=4===s.length?s[1]:0,l=document.createElementNS(Ds,"svg");l.setAttribute("viewBox",`${n} ${r} ${o} ${a}`),l.setAttribute("width",String(o)),l.setAttribute("height",String(a)),l.setAttribute("style","position:fixed;left:-99999px;top:0;visibility:hidden");for(const e of[...i.childNodes])l.appendChild(document.importNode(e,!0));document.body.appendChild(l);try{const e=[...l.querySelectorAll(":scope > defs, :scope > style")].map(e=>e.outerHTML).join(""),t=e=>[...e.children].filter(e=>!/^(defs|style|title|desc|metadata|clipPath|mask|linearGradient|radialGradient|filter|pattern|symbol)$/i.test(e.localName));let i=t(l);const s={};for(let e=0;e<4;e++){const e=i.filter(e=>"g"===e.localName);if(!(1===e.length&&i.length<=2&&t(e[0]).length>1))break;{const o=e[0];o.getAttribute("clip-path")&&(s.clip=o.getAttribute("clip-path"));const a=i.filter(e=>e!==o);if(i=[...a,...t(o)],o.getAttribute("transform"))break}}const c=l.getBoundingClientRect(),d=o/(c.width||o),h=a/(c.height||a),p=[];let u=0;for(const t of i){const i=t.getBoundingClientRect?.();if(!i||i.width<=0||i.height<=0)continue;const s={left:(i.left-c.left)*d,top:(i.top-c.top)*h,width:i.width*d,height:i.height*h},o=t.getAttribute("id")?.replace(/_\d+$/,"").replace(/_/g," ")||t.getAttribute("data-name")||`${"g"===t.localName?"Group":t.localName} ${++u}`;if("text"===t.localName&&t.textContent?.trim()){const e=getComputedStyle(t);p.push({kind:"text",name:t.textContent.trim().slice(0,30),rect:s,text:t.textContent.trim(),size:Math.round(parseFloat(e.fontSize)||16),color:t.getAttribute("fill")??void 0,font:e.fontFamily.split(",")[0].replace(/["']/g,"").trim()||void 0,weight:Number(e.fontWeight)||void 0});continue}const a=1,l=n+s.left-a,g=r+s.top-a,m=s.width+2*a,f=s.height+2*a,v=`<svg xmlns="${Ds}" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${l} ${g} ${m} ${f}" width="${m}" height="${f}">${e}${t.outerHTML}</svg>`;p.push({kind:"picture",name:o,rect:{left:s.left-a,top:s.top-a,width:m,height:f},blob:await Is(v,m,f),ext:"png"})}return{width:o,height:a,items:p}}finally{l.remove()}}(await e.file.text()):await Fs(await e.file.arrayBuffer(),void 0,e.text);if(!t.items.length)throw new Error("No layers found in this file.");this._imp={...e,result:t,busy:void 0,error:void 0}}catch(t){this._imp={...e,busy:void 0,error:t.message}}}_renderImportLayers(){const e=this._imp,t=t=>this._imp={...e,...t},i=e.result,s=e=>i?.items.filter(t=>t.kind===e).length??0,o=!/\.svg$/i.test(e.file.name);return W`<div class="design-fields ai-form">
      <div class="muted">Each layer of the file becomes a layer here, in the same place. Pictures are uploaded to Home Assistant.
        ${o?"":"From Figma: select the frame, Export › SVG. Untick “Outline text” to keep text editable."}</div>
      ${e.busy?W`<div>${e.busy}</div>`:J}
      ${e.error?W`<div class="warn">${e.error}</div>`:J}
      ${i?W`<div><b>${i.width} × ${i.height} px</b> · ${s("picture")} pictures, ${s("text")} text, ${s("folder")} groups</div>
            <label class="check"><input type="checkbox" .checked=${e.canvas} @change=${e=>t({canvas:e.target.checked})} />
              Make the canvas ${i.width} × ${i.height} px, the file's size</label>
            <label class="check"><input type="checkbox" .checked=${e.folder} @change=${e=>t({folder:e.target.checked})} />
              Put everything in a folder</label>
            ${o?W`<label class="check"><input type="checkbox" .checked=${e.text} @change=${t=>{this._imp={...e,text:t.target.checked,result:void 0,busy:"Reading the file…"},this._readLayered()}} /> Keep text as text (editable, can show live values)</label>`:J}
            <div class="actions"><button class="primary-btn" ?disabled=${!!e.busy} @click=${()=>this._importLayered()}>${e.busy?"Working…":"Import layers"}</button></div>`:J}
    </div>`}async _importLayered(){const e=this._imp,t=e?.result;if(!e||!t||!this._config)return;const i=t.items.filter(e=>"picture"===e.kind);try{const s=$t(this._config,nt().layout||void 0),o=e.canvas?t.width:s?.width??(nt().canvas.width||t.width),a=e.canvas?t.height:s?.height??(nt().canvas.height||t.height),n=Math.min(o/t.width,a/t.height),r=(o-t.width*n)/2,l=(a-t.height*n)/2,c=e=>({x:ps(100*(r+e.left*n)/o),y:ps(100*(l+e.top*n)/a),width:ps(e.width*n*100/o),height:ps(e.height*n*100/a)}),d=new Set(this._layers.map(e=>e.id).filter(e=>!!e)),h=new Map,p=e=>e?h.get(e):void 0,u=[];let g;e.folder&&(g=Tt("folder"),u.push({name:e.file.name.replace(/\.[^.]+$/,""),id:g,folder:{}}));let m=0;for(const s of t.items){const t=p(s.parent)??g,o={name:s.name,...t?{parent:t}:{},...s.hidden?{hidden:!0}:{},...void 0!==s.opacity?{opacity:s.opacity}:{}};if("folder"===s.kind){let e=Tt("folder");for(;d.has(e);)e=Tt("folder");h.set(s.id,e),u.push({...o,id:e,folder:{}})}else if("picture"===s.kind){this._imp={...e,busy:`Uploading ${++m} of ${i.length}…`};const t=await this._upload(new File([s.blob],`${s.name.replace(/[^\w-]+/g,"_").slice(0,40)||"layer"}.${s.ext}`,{type:s.blob.type||"image/png"}));u.push({...o,...c(s.rect),picture:{url:t,fit:"stretch"},...s.blend?{blend_mode:s.blend}:{}})}else u.push({...o,...c(s.rect),text:xo({content:s.text,size:s.size?Math.max(6,Math.round(s.size*n)):void 0,color:s.color,font:s.font,weight:s.weight,align:s.align,valign:"top"})})}let f={...this._config,layers:[...this._layers,...u]};e.canvas&&(f={...f,design:{...this._config.design??{},width:t.width,height:t.height,preset:void 0,orientation:void 0}}),this._commit(xo(f)),this._imp=void 0,this._openModal(void 0),this._note=`Imported ${u.length} layers. Undo (Ctrl+Z) takes them out again.`}catch(t){this._imp={...e,busy:void 0,error:t.message}}}_renderAi(){const e=this._ai,t=t=>this._ai={...e,...t},i=(s=this._hass,Object.keys(s?.states??{}).filter(e=>e.startsWith("ai_task.")));var s;const o=Object.values(this._hass?.areas??{}),a=["A living room remote: big title, the lights as toggles, a brightness slider, temperature and humidity, dark glass panels","Wall tablet home screen: time-style heading, weather, who is home, and a row of scene buttons","Minimal bedroom card: lamp toggles, blinds slider, climate knob, soft warm colours"];return W`<div class="design-fields ai-form">
      <div class="muted">Say what you want and Home Assistant's AI Task builds it with your real entities. You can change everything afterwards, and Undo puts the card back.</div>
      ${i.length?J:W`<div class="warn">No AI Task is set up in Home Assistant yet. Add an AI integration (OpenAI, Google Gemini, Anthropic, Ollama…) and pick it under Settings › System › General › AI suggestions, then come back.</div>`}
      <label>What should it look like?
        <textarea rows="5" .value=${e.text} placeholder="e.g. ${a[0]}" @input=${e=>this._ai={...this._ai,text:e.target.value}}></textarea>
      </label>
      <div class="ai-ideas">${a.map(e=>W`<button class="chip" @click=${()=>t({text:e})}>${e.split(":")[0]}</button>`)}</div>
      ${o.length?W`<label>Use the entities in <select .value=${e.area} @change=${e=>t({area:e.target.value})}>
            <option value="">The whole home</option>${o.map(t=>W`<option value=${t.area_id} ?selected=${e.area===t.area_id}>${t.name}</option>`)}</select></label>`:J}
      ${i.length>1?Ii(this._hass,qi(["ai_task"]),e.entity,e=>t({entity:String(e??"")}),{label:"AI Task (empty = Home Assistant's default)",fallback:()=>W`<label>AI Task <select @change=${e=>t({entity:e.target.value})}>
              <option value="">Default</option>${i.map(t=>W`<option value=${t} ?selected=${e.entity===t}>${t}</option>`)}</select></label>`}):J}
      <div class="ai-mode">
        <label class="check"><input type="radio" name="ai-mode" .checked=${"replace"===e.mode} @change=${()=>t({mode:"replace"})} /> Replace this card's layers</label>
        <label class="check"><input type="radio" name="ai-mode" .checked=${"add"===e.mode} @change=${()=>t({mode:"add"})} /> Add on top, in a folder</label>
      </div>
      <div class="actions">
        <button class="primary-btn" ?disabled=${!!e.busy||!e.text.trim()||!i.length} @click=${()=>this._runAi()}>${e.busy?"Designing… (can take a minute)":"✨ Build it"}</button>
      </div>
      ${e.error?W`<div class="warn">${e.error}</div>`:J}
      ${e.notes?.length?W`<div class="muted">${e.notes.map(e=>W`<div>${e}</div>`)}</div>`:J}
    </div>`}async _runAi(){const e=this._ai;if(this._config){this._ai={...e,busy:!0,error:void 0,notes:void 0};try{const t=$t(this._config,nt().layout||void 0),i={width:t?.width??Math.round(nt().canvas.width||800),height:t?.height??Math.round(nt().canvas.height||600)},s=function(e,t,i){const s=t.map(e=>`${e.id} | ${e.name} | ${e.state}${e.unit?` ${e.unit}`:""}${e.area?` | ${e.area}`:""}`).join("\n");return`You design a Home Assistant dashboard card for "Layer Card", a canvas of layers placed in percent.\nCanvas: ${i.width} x ${i.height} px. Return ONLY one JSON object, no prose, no code fences:\n{"name": string, "background": css colour or gradient, "layers": [layer, ...]}\nLayers are listed bottom first. Every layer has "name", and "x", "y", "width", "height" as numbers in percent of the canvas\n(0-100, x/y = top-left corner). Optional on any layer: "radius" (px), "opacity" (0-1), "background" (css colour),\n"backdrop_blur" (px), "shadow" ("0 4px 12px rgba(0,0,0,.3)"), "color" (text colour), "tap_action" ({"action":"toggle"|"more-info","entity":id}).\nEach layer is exactly ONE of:\n- text: {"text": {"content": string, "size": px, "weight": 300-800, "color": css, "align": "left"|"center"|"right", "valign": "top"|"middle"|"bottom"}}\n  Live values in content: {{ sensor.x | round(1) | unit }}, {{ light.x }} for the state, {{ climate.x.temperature }} for an attribute.\n- shape: {"shape": {"type": "rectangle"|"ellipse"|"line", "fill": css, "radius": px, "gradient": {"angle": deg, "colors": [css, css]}}}\n- control: {"control": {"type": "toggle"|"slider"|"knob"|"button"|"stepper"|"gauge", "entity": id, "text": label, "icon": "mdi:name", "color": css}}\n  toggle/button: on/off things (light, switch, fan, input_boolean, scene, script). slider/knob: light brightness, cover position, fan speed,\n  climate temperature, media volume, number. gauge: numeric sensors.\n- card: {"card": {"type": "tile"|"thermostat"|"media-control"|"weather-forecast"|"entity"|"picture-entity", "entity": id}} for richer cards.\nRules: use ONLY entity ids from the list below, never invent one. Keep text readable against what is behind it.\nLeave margins (about 4%), align things on a clear grid, group related items on panels (a rounded rectangle under them).\nA good card has a heading, a few clear groups and no clutter. Pick a coherent palette.\nEntities (id | name | state | room):\n${s||"(none)"}\n\nRequest: ${e}`}(e.text.trim(),function(e,t,i=150){if(!e)return[];const s=e,o=e=>{const t=s.entities?.[e];return t?.area_id??(t?.device_id?s.devices?.[t.device_id]?.area_id??void 0:void 0)??void 0},a=[];for(const[i,n]of Object.entries(e.states)){const e=i.split(".")[0],r=qs.indexOf(e);if(r<0)continue;const l=s.entities?.[i];if(l?.hidden||l?.entity_category)continue;const c=o(i);if(t&&c!==t)continue;const d=n.attributes.unit_of_measurement;a.push({id:i,name:String(n.attributes.friendly_name??i),state:String(n.state).slice(0,30),unit:d,area:c?s.areas?.[c]?.name??c:void 0,rank:r})}return a.sort((e,t)=>e.rank-t.rank||e.id.localeCompare(t.id)),a.slice(0,i).map(({rank:e,...t})=>t)}(this._hass,e.area||void 0),i),o=await async function(e,t,i){const s=e?.connection;if(!s?.sendMessagePromise)throw new Error("Not connected to Home Assistant.");const o=await s.sendMessagePromise({type:"call_service",domain:"ai_task",service:"generate_data",service_data:{task_name:"Layer Card design",instructions:t,...i?{entity_id:i}:{}},return_response:!0}),a=o?.response?.data;if(void 0===a)throw new Error("The AI Task gave no answer.");return a}(this._hass,s,e.entity||void 0),{name:a,config:n,notes:r}=Js(o,this._hass);if("replace"===e.mode)this._commit(xo({...this._config,...n.background?{background:n.background}:{},layers:n.layers})),this._select(-1);else{const e={name:a,id:Tt("folder"),folder:{}};this._setLayers([...this._layers,e,...n.layers.map(t=>({...t,parent:e.id}))])}this._ai={...this._ai,busy:!1,notes:[`Built “${a}” with ${n.layers.length} layers.`,...r]},r.length||this._openModal(void 0),this._note=`✨ Built “${a}”. Undo (Ctrl+Z) puts the card back.`}catch(e){this._ai={...this._ai,busy:!1,error:e.message}}}}async _applyDesign(e){const t=this._design;if(t&&this._config){this._design={...t,busy:"Uploading…",error:void 0};try{const i={};for(const[e,s]of Object.entries(t.file.assets??{})){const o=t.pics[e]??(s.data?co(s,e):void 0);o&&(i[e]=o.type.startsWith("video/")?await this._uploadVideo(o):await this._upload(o))}const s=oo(t.file,t.map,i);if("replace"===e)this._commit(xo({...s,type:this._config.type})),this._select(-1);else{const e=new Set(this._layers.map(e=>e.id).filter(e=>!!e)),i={name:t.file.name,id:Tt("folder"),folder:{}},o=eo(s.layers,e).map(e=>e.parent?e:{...e,parent:i.id});this._setLayers([...this._layers,i,...o]),this._select(this._layers.length-o.length-1)}this._design=void 0,this._openModal(void 0)}catch(e){this._design={...t,busy:void 0,error:e.message}}}}_renderExport(){const e=this._export??={name:"My design"};return W`<div class="design-fields">
      <div class="muted">Saves the whole card in one file: layers, settings, and the pictures and videos uploaded to Home Assistant. Opening it on another home asks which entities to use.</div>
      <label>Name <input type="text" .value=${e.name} @input=${t=>this._export={...e,name:t.target.value}} /></label>
      <div class="actions">
        <button class="primary-btn" ?disabled=${!!e.busy} @click=${async()=>{this._export={...e,busy:!0,note:void 0};try{const{file:t,skipped:i}=await async function(e,t,i){const{type:s,...o}=e,a=new Map;Xs(o,e=>(!Ys.test(e)||e.includes("{{")||a.has(e)||a.set(e,`${a.size+1}`),e));const n={},r=[],l={};for(const[e,i]of a)try{const s=await lo(e,t??{});if(s.size>31457280)throw new Error("too big");n[i]={name:e.split(/[/?#]/).filter(Boolean).pop(),type:s.type,data:await ro(s)},l[e]=`lc-asset:${i}`}catch{r.push(e)}const c=Xs(o,e=>l[e]??e);return{file:{layer_card_design:1,name:i,config:c,slots:no(o,t),assets:n},skipped:r}}(this._config,this._hass,e.name),s=document.createElement("a");s.href=URL.createObjectURL(new Blob([JSON.stringify(t,null,1)],{type:"application/json"})),s.download=`${e.name.trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"design"}.layercard.json`,s.click(),setTimeout(()=>URL.revokeObjectURL(s.href),5e3);const o=Object.keys(t.assets).length;this._export={name:e.name,note:`Saved ${s.download} with ${o} file${1===o?"":"s"} inside and ${t.slots.length} entit${1===t.slots.length?"y":"ies"} to choose on import.`+(i.length?` Couldn't pack: ${i.join(", ")} (kept as links).`:"")}}catch(t){this._export={name:e.name,note:t.message}}}}>${e.busy?"Packing…":"⤓ Download design file"}</button>
        <button @click=${()=>this._pickDesignFile()}>⤒ Open a design file…</button>
      </div>
      ${e.note?W`<div class="muted">${e.note}</div>`:J}
    </div>`}_renderShareDialog(e,t){const i=t.share,s=t=>this._patchLayer(e,{share:{...i,...t}}),o=Ct(this._layers).kids.get(e)??[],a=this._layers.map((e,t)=>({x:e,j:t})).filter(({x:t,j:i})=>!(i===e||o.includes(i)||t.folder||t.share||t.adjust||Lt(this._layers,e).includes(i))),n=i.arrange??"row",r=e=>{const t=this._layers[e].visibility;if(!t?.length)return{mode:"always",entity:"",state:"on"};const i=t[0];return 1===t.length&&"state"===i.condition&&(i.entity||i.entity_id)?{mode:"entity",entity:String(i.entity??i.entity_id),state:String(i.state??"on")}:{mode:"custom",entity:"",state:""}},l=(e,t,i)=>this._patchLayer(e,{visibility:t?[{condition:"state",entity:t,state:i||"on"}]:void 0});return W`<div class="share-dialog">
      <div class="share-arrange">
        ${[["row","▥ Side by side"],["column","☰ Stacked"],["grid","▦ Grid"],["turns","⟳ Take turns"]].map(([e,t])=>W`<button class="choice ${n===e?"on":""}" @click=${()=>s({arrange:e})}>${t}</button>`)}
      </div>
      <div class="grid2">
        ${"turns"===n?this._range("Each shows for",Number(i.interval??5),1,60,1,"s",e=>s({interval:e})):this._range("Gap",Number(i.gap??8),0,64,1,"px",e=>s({gap:e}))}
        ${"row"===n||"column"===n?W`<label>Line up <select @change=${e=>s({align:e.target.value})}>
              ${[["stretch","Fill"],["start","Start"],["center","Centre"],["end","End"]].map(([e,t])=>W`<option value=${e} ?selected=${(i.align??"stretch")===e}>${t}</option>`)}
            </select></label>`:J}
      </div>
      <div class="muted">Members that are hidden give their space to the others. ${"turns"===n?"Members that are showing take turns.":""}</div>
      <div class="member-list">
        <div class="member head"><span>Member</span><span>Show</span><span>Order</span><span></span></div>
        ${o.map((e,t)=>{const i=this._layers[e],s=r(e);return W`<div class="member">
            <span class="name">${this._kindIcon(i)} ${i.name??i.card?.type??"Layer"}</span>
            <span class="show">
              ${"custom"===s.mode?W`<span class="muted">custom conditions</span> <button @click=${()=>l(e,"","")}>Always</button>`:W`<select @change=${t=>{if("always"===t.target.value)l(e,"","");else{const t=Object.keys(this._hass?.states??{}).find(e=>/^(switch|binary_sensor|light|input_boolean|fan)\./.test(e))??"";l(e,s.entity||t||"binary_sensor.example","on")}}}>
                    <option value="always" ?selected=${"always"===s.mode}>Always</option>
                    <option value="entity" ?selected=${"entity"===s.mode}>When an entity is…</option>
                  </select>
                  ${"entity"===s.mode?W`${this._entityField("",s.entity,t=>l(e,t,s.state))}
                        <input type="text" class="small" .value=${s.state} title="State, e.g. on" @change=${t=>l(e,s.entity,t.target.value.trim())} />
                        <span class="muted">${this._hass?.states?.[s.entity]?`now ${this._hass.states[s.entity].state}`:""}</span>`:J}`}
            </span>
            <span>
              <button class="icon" ?disabled=${0===t} title="Earlier" @click=${()=>this._swap(e,o[t-1])}>↑</button>
              <button class="icon" ?disabled=${t===o.length-1} title="Later" @click=${()=>this._swap(e,o[t+1])}>↓</button>
            </span>
            <button class="icon" title="Take out of the shared space" @click=${()=>this._setParent(e,"")}>✕</button>
          </div>`})}
        ${0===o.length?W`<div class="muted">No members yet.</div>`:J}
      </div>
      ${a.length?W`<label>Add a member <select @change=${e=>{const i=Number(e.target.value);i>=0&&this._setParent(i,t.id)}}>
            <option value="-1">Pick a layer…</option>
            ${a.map(({x:e,j:t})=>W`<option value=${t}>${e.name??e.card?.type??`Layer ${t+1}`}</option>`)}
          </select></label>`:J}
      ${this._entityList()}
    </div>`}_useCards(e,t){if(!e.length)return;if(t>=0)return this._patchLayer(t,{card:e[0]}),void this._openModal({kind:"card",index:t});this._multi.length&&this._setMulti([]);const i=this._layers,s=i[this._selected],o=s?.folder?s.id:void 0,a=e.map((e,t)=>{const i=e.entity,s={name:String(i?this._hass?.states?.[i]?.attributes?.friendly_name??i:e.type),card:e,x:10+4*t,y:10+6*t,width:40,height:"auto"};return o&&(s.parent=o),s}),n=[...i,...a];this._setLayers(n),a.length>1&&this._setMulti(a.map((e,t)=>i.length+t)),this._select(n.length-1),this._panel="settings",1===a.length?this._openModal({kind:"card",index:n.length-1}):this._openModal(void 0)}_cardPreview(e){const t=JSON.stringify(e),i=this._cp;if(i&&i.type===e.type){if(i.json!==t){i.json=t;try{i.el.setConfig?.(JSON.parse(t))}catch{}}return i.el.hass=this._hass,i.el}const s=document.createElement("div");return s.className="preview-wait",s.textContent="Loading preview…",this._cp={el:s,type:String(e.type),json:t},(async()=>{try{const i=(await window.loadCardHelpers()).createCardElement(JSON.parse(t));i.hass=this._hass,i.preview=!0,i.addEventListener("ll-rebuild",e=>{e.stopPropagation(),this._cp=void 0,this.requestUpdate()}),this._cp?.el===s&&(this._cp={el:i,type:String(e.type),json:t})}catch{s.textContent="No preview for this card"}this.requestUpdate()})(),s}_preview(e){const t=JSON.stringify(e);let i=this._previews.get(t);return i?(i.hass=this._hass,i):(i=document.createElement("div"),i.className="preview-wait",i.textContent="Loading preview…",this._previews.set(t,i),(async()=>{try{const i=(await window.loadCardHelpers()).createCardElement(e);i.hass=this._hass,i.preview=!0,this._previews.set(t,i)}catch{i.textContent="No preview"}this.requestUpdate()})(),i)}_suggestions(e){if(!e.length)return[];const t=this._hass?.states??{},i=e=>t[e]&&isFinite(parseFloat(t[e].state))&&!!t[e].attributes?.unit_of_measurement,s=[];if(1===e.length){const t=e[0],o=t.split(".")[0];s.push({label:"Tile",cards:[{type:"tile",entity:t}]});const a={light:{type:"light",entity:t},climate:{type:"thermostat",entity:t},water_heater:{type:"thermostat",entity:t},humidifier:{type:"humidifier",entity:t},media_player:{type:"media-control",entity:t},camera:{type:"picture-entity",entity:t},weather:{type:"weather-forecast",entity:t,forecast_type:"daily"},alarm_control_panel:{type:"alarm-panel",entity:t},plant:{type:"plant-status",entity:t},todo:{type:"todo-list",entity:t},calendar:{type:"calendar",entities:[t]},person:{type:"entity",entity:t},image:{type:"picture-entity",entity:t}};return a[o]&&s.push({label:String(a[o].type).replace(/-/g," "),cards:[a[o]]}),i(t)&&(s.push({label:"Gauge",cards:[{type:"gauge",entity:t}]}),s.push({label:"Sensor",cards:[{type:"sensor",entity:t,graph:"line"}]}),s.push({label:"History graph",cards:[{type:"history-graph",entities:[t]}]})),["light","switch","input_boolean","fan","script","scene","lock","cover","button","input_button"].includes(o)&&s.push({label:"Button",cards:[{type:"button",entity:t}]}),s.push({label:"Entity",cards:[{type:"entity",entity:t}]}),s}s.push({label:"Entities list",cards:[{type:"entities",entities:e}]}),s.push({label:"Glance",cards:[{type:"glance",entities:e}]}),s.push({label:`A tile for each (${e.length} layers)`,cards:e.map(e=>({type:"tile",entity:e}))});const o=e.filter(i);return o.length&&s.push({label:"History graph",cards:[{type:"history-graph",entities:o}]}),s.push({label:"Tiles in a grid",cards:[{type:"grid",columns:Math.min(4,e.length),square:!1,cards:e.map(e=>({type:"tile",entity:e}))}]}),s}_entityTree(){const e=this._hass,t=`${this._entityIds().length}|${this._areaQuery}`;if(this._treeCache?.key===t&&this._treeCache.regs===e?.entities)return this._treeCache.tree;const i=this._buildTree();return this._treeCache={key:t,tree:i,regs:e?.entities},i}_buildTree(){const e=this._hass??{},t=this._areaQuery.trim().toLowerCase(),i=e.areas??{},s=e.devices??{},o=e.entities??{},a=/^(input_\w+|counter|timer|schedule|template|group|utility_meter|threshold|derivative|min_max)$/,n=new Map,r=(e,t,i,s,o)=>{let a=n.get(e);a||n.set(e,a={id:e,name:t,devices:new Map});let r=a.devices.get(i);r||a.devices.set(i,r={id:i,name:s,ents:[]}),r.ents.push(o)};for(const n of Object.keys(e.states??{}).sort()){const l=o[n];if(l&&(l.hidden||l.hidden_by||l.entity_category))continue;const c=l?.device_id?s[l.device_id]:void 0,d=l?.area_id??c?.area_id,h=d?i[d]:void 0,p=String(e.states[n].attributes?.friendly_name??n),u=c?c.name_by_user||c.name||"Device":"";t&&![n,p,u,h?.name??""].some(e=>e.toLowerCase().includes(t))||(h?r(`area:${d}`,h.name,c?`dev:${l.device_id}`:"dev:-",u||"Other",n):c?r("service"===c.entry_type?"un:services":"un:devices","service"===c.entry_type?"Unassigned: services":"Unassigned: devices",`dev:${l.device_id}`,u,n):a.test(n.split(".")[0])?r("un:helpers","Unassigned: helpers","dev:-","",n):r("un:entities","Unassigned: entities","dev:-","",n))}const l=[...n.values()].map(e=>({id:e.id,name:e.name,devices:[...e.devices.values()].sort((e,t)=>e.name.localeCompare(t.name))}));return l.sort((e,t)=>(e.id.startsWith("un:")?1:0)-(t.id.startsWith("un:")?1:0)||e.name.localeCompare(t.name))}_renderAddDialog(e){const t=this._addTab;return W`<div class="tabs add-tabs">
        <button class=${"entity"===t?"active":""} @click=${()=>this._addTab="entity"}>By entity</button>
        <button class=${"card"===t?"active":""} @click=${()=>this._addTab="card"}>By card</button>
      </div>
      ${"entity"===t?this._renderByEntity(e):this._renderByCard(e)}`}_renderByCard(e){const t=t=>{const i=t.trim();if(!i)return;const s=Object.keys(this._hass?.states??{}),o={type:i};if("custom:layer-card"===i)o.layers=[];else if("markdown"===i)o.content="New layer";else if(["vertical-stack","horizontal-stack","grid"].includes(i))o.cards=[];else if(["tile","entity","button","gauge","sensor","light","thermostat","media-control","picture-entity","weather-forecast"].includes(i)&&s.length){const e={light:"light.",thermostat:"climate.","media-control":"media_player.","weather-forecast":"weather.",gauge:"sensor.",sensor:"sensor.","picture-entity":"camera."};o.entity=s.find(t=>t.startsWith(e[i]??""))??s[0]}else["entities","glance","history-graph"].includes(i)&&s.length&&(o.entities=s.slice(0,3));this._useCards([o],e)};return W`<div class="by-card">
      <div class="quick-grid">${[["tile","Tile"],["entity","Entity"],["entities","Entities"],["button","Button"],["glance","Glance"],["gauge","Gauge"],["sensor","Sensor"],["history-graph","History graph"],["picture","Picture"],["picture-entity","Picture entity"],["markdown","Markdown"],["clock","Clock"],["weather-forecast","Weather"],["thermostat","Thermostat"],["light","Light"],["media-control","Media"],["map","Map"],["iframe","Web page"],["vertical-stack","Vertical stack"],["horizontal-stack","Horizontal stack"],["grid","Grid"],["custom:layer-card","Layer Card"]].map(([e,i])=>W`<button @click=${()=>t(e)}>${i}</button>`)}</div>
      <div class="pair">
        <input type="text" list="lc-custom-types" placeholder="Any card type, e.g. custom:mushroom-template-card" class="type-input"
          @keydown=${e=>"Enter"===e.key&&t(e.target.value)} />
        <datalist id="lc-custom-types">
          ${(window.customCards??[]).map(e=>W`<option value=${`custom:${String(e.type)}`}>${String(e.name??e.type)}</option>`)}
        </datalist>
        <button @click=${e=>t(e.target.parentElement?.querySelector(".type-input")?.value??"")}>Use</button>
      </div>
      ${this._pickerReady&&this.lovelace?W`<hui-card-picker
            .hass=${this._hass}
            .lovelace=${this.lovelace}
            @config-changed=${t=>{t.stopPropagation(),t.detail?.config&&this._useCards([t.detail.config],e)}}
          ></hui-card-picker>`:W`<div class="muted">Home Assistant's card gallery isn't available here; pick a type above.</div>`}
    </div>`}_renderByEntity(e){return customElements.get("hui-suggestion-picker")?W`<hui-suggestion-picker
        class="ha-suggest"
        .hass=${this._hass}
        @suggestion-picked=${t=>{t.stopPropagation(),t.detail?.config&&this._useCards([t.detail.config],e)}}
        @browse-cards=${e=>{e.stopPropagation(),this._addTab="card"}}
      ></hui-suggestion-picker>`:this._renderOwnByEntity(e)}_renderOwnByEntity(e){const t=this._entityTree(),i=this._hass?.states??{},s=this._picked[0],o=e=>{const t=new Set(this._open);t.has(e)?t.delete(e):t.add(e),this._open=t},a=!!this._areaQuery.trim(),n=s?this._suggestions([s]):[],r=e=>customElements.get("state-badge")?W`<state-badge .hass=${this._hass} .stateObj=${i[e]}></state-badge>`:W`<span class="dot"></span>`,l=e=>String(i[e]?.attributes?.friendly_name??e);return W`<div class="by-entity">
      <div class="ent-side">
        <input type="search" class="ent-search" placeholder="Search entities" .value=${this._areaQuery}
          @input=${e=>this._areaQuery=e.target.value} />
        <div class="ent-tree">
          ${0===t.length?W`<div class="muted pad">No entities found.</div>`:J}
          ${t.map(e=>{const t=a||this._open.has(e.id),i=e.devices.reduce((e,t)=>e+t.ents.length,0);return W`<div class="area">
              <button class="tree-row area-head" @click=${()=>o(e.id)}>
                <span class="chev ${t?"open":""}">›</span><span class="tname">${e.name}</span><span class="count">${i}</span>
              </button>
              ${t?e.devices.map(t=>{const i="dev:-"===t.id,n=a||i||this._open.has(`${e.id}|${t.id}`);return W`${i?J:W`<button class="tree-row dev-head" @click=${()=>o(`${e.id}|${t.id}`)}>
                            <span class="chev ${n?"open":""}">›</span><span class="tname">${t.name}</span><span class="count">${t.ents.length}</span>
                          </button>`}
                      ${n?t.ents.map(e=>W`<button class="tree-row ent ${i?"flat":""} ${s===e?"sel":""}" @click=${()=>this._picked=[e]}>
                              ${r(e)}<span class="ent-text"><span class="tname">${l(e)}</span><span class="ent-id">${e}</span></span>
                            </button>`):J}`}):J}
            </div>`})}
        </div>
      </div>
      <div class="suggest">
        ${s?W`<div class="picked">${r(s)}<div class="ent-text"><b>${l(s)}</b><span class="ent-id">${s}</span></div>
                <button class="link" @click=${()=>this._picked=[]}>✕</button></div>
              <div class="sec-title">Suggested cards</div>
              <div class="sugg-grid">
                ${n.map(t=>W`<button class="sugg" @click=${()=>this._useCards(t.cards,e)}>
                    <div class="sugg-preview">${this._preview(t.cards[0])}</div>
                    <div class="sugg-label">${t.label}</div>
                  </button>`)}
              </div>
              <div class="browse">Didn't find the card you want? <button class="link" @click=${()=>this._addTab="card"}>Browse all cards</button></div>`:W`<div class="empty-sugg">
              <h3>Pick an entity</h3>
              <div class="muted">Choose an entity on the left to see cards that suit it.</div>
              <button class="link" @click=${()=>this._addTab="card"}>Browse all cards</button>
            </div>`}
      </div>
    </div>`}_swap(e,t){const i=[...this._layers];[i[e],i[t]]=[i[t],i[e]],this._setLayers(i)}_renderOverride(e,t,i,s){const o=o=>{const a=[...t.overrides??[]];null===o?a.splice(s,1):a[s]={...i,...o},this._patchLayer(e,{overrides:a.length?a:void 0})};return W`<div class="override">
      <div class="override-head">
        <strong>Rule ${s+1}</strong>
        <button class="danger" @click=${()=>o(null)}>Remove</button>
      </div>
      <div class="muted">When</div>
      ${this._conditionsEditor(i.conditions??[],e=>o({conditions:e}))}
      <div class="muted">Set (YAML), e.g. opacity, blur, rotation, x, background</div>
      ${this._yaml(i.set??{},e=>o({set:e??{}}))}
    </div>`}_conditionsEditor(e,t){return customElements.get("ha-card-conditions-editor")?W`<ha-card-conditions-editor
        .hass=${this._hass}
        .conditions=${e}
        @value-changed=${e=>{e.stopPropagation(),t(e.detail.value)}}
      ></ha-card-conditions-editor>`:this._yaml(e,e=>t(Array.isArray(e)?e:[]))}_yaml(e,t){return customElements.get("ha-yaml-editor")?W`<ha-yaml-editor
        .hass=${this._hass}
        .defaultValue=${e}
        @value-changed=${e=>{e.stopPropagation(),!1!==e.detail.isValid&&t(e.detail.value)}}
      ></ha-yaml-editor>`:W`<textarea
      .value=${JSON.stringify(e,null,2)}
      @change=${e=>{try{t(JSON.parse(e.target.value))}catch{}}}
    ></textarea>`}_renderCardEditor(e,t){return this._haReady?W`<hui-card-element-editor
        .hass=${this._hass}
        .lovelace=${this.lovelace}
        .value=${t.card}
        @config-changed=${t=>{t.stopPropagation(),t.detail?.config&&this._patchLayer(e,{card:t.detail.config})}}
        @GUImode-changed=${vo}
      ></hui-card-element-editor>`:W`<div class="muted">Home Assistant's card editor isn't available here, so edit this layer's card as YAML.</div>
      ${this._yaml(t.card,t=>t&&"object"==typeof t&&t.type&&this._patchLayer(e,{card:t}))}`}_renderPicker(e){const t=t=>{const i=t.trim();if(!i)return;const s="custom:layer-card"===i?{type:i,layers:[]}:{type:i};this._patchLayer(e,{card:s}),this._panel="card"};return W`
      <div class="quick">
        <div class="muted">Pick a card type, or type any card's type (custom cards start with custom:)</div>
        <div class="row">
          ${["tile","entity","button","picture","picture-entity","markdown","clock","weather-forecast","gauge","sensor"].map(e=>W`<button @click=${()=>t(e)}>${e}</button>`)}
        </div>
        <div class="pair">
          <input type="text" list="lc-custom-types" placeholder="e.g. custom:mushroom-template-card"
            @keydown=${e=>"Enter"===e.key&&t(e.target.value)} />
          <datalist id="lc-custom-types">
            ${(window.customCards??[]).map(e=>W`<option value=${`custom:${String(e.type)}`}>${String(e.name??e.type)}</option>`)}
          </datalist>
          <button @click=${e=>t(e.target.previousElementSibling?.previousElementSibling?.value??"")}>Use</button>
        </div>
      </div>
      ${this._pickerReady&&this.lovelace?W`<hui-card-picker
            .hass=${this._hass}
            .lovelace=${this.lovelace}
            @config-changed=${t=>{t.stopPropagation(),t.detail?.config&&(this._patchLayer(e,{card:t.detail.config}),this._panel="card")}}
          ></hui-card-picker>`:J}
    `}}wo.properties={hass:{attribute:!1},lovelace:{attribute:!1},workspace:{type:Boolean,reflect:!0},sheet:{type:String,reflect:!0},_picEntity:{state:!0},_config:{state:!0},_selected:{state:!0},_multi:{state:!0},_note:{state:!0},_addMenu:{state:!0},_addFind:{state:!0},_inline:{state:!0},_styleName:{state:!0},_panel:{state:!0},_sub:{state:!0},_yamlText:{state:!0},_yamlBusy:{state:!0},_swapEnts:{state:!0},_myDesigns:{state:!0},_renaming:{state:!0},_viewSec:{state:!0},_pops:{state:!0},_popTop:{state:!0},_haReady:{state:!0},_pickerReady:{state:!0},_dashWidth:{state:!0},_widthMode:{state:!0},_customWidth:{state:!0},_measured:{state:!0},_fxMenu:{state:!0},_fxOpen:{state:!0},_menu:{state:!0},_ai:{state:!0},_imp:{state:!0},_new:{state:!0},_modal:{state:!0},_addTab:{state:!0},_areaQuery:{state:!0},_picked:{state:!0},_open:{state:!0}},wo.STYLE_KEYS=["opacity","background","background_gradient","background_image","color","tint","effects","shadow","blur","backdrop_blur","blend_mode","radius","mask","transition","animation"],wo.SECTIONS={position:"Position and size",transform:"Transform",motion:"Motion",effects:"Effects",visibility:"Visibility conditions",overrides:"Conditional overrides"},wo.styles=a`
    .popable {
      position: relative;
    }
    .popable > .pop-btn {
      position: absolute;
      top: -9px;
      right: 2px;
      z-index: 2;
      padding: 0 5px;
      font-size: 12px;
      opacity: 0.55;
    }
    .popable:hover > .pop-btn {
      opacity: 1;
    }
    .clip-base {
      text-decoration: underline;
      text-underline-offset: 3px;
    }
    .clip-btn:not(.on) {
      opacity: 0.35;
    }
    .clip-btn.on {
      color: var(--primary-color, #03a9f4);
    }
    .clip-mark {
      margin-right: 4px;
      color: var(--primary-color, #03a9f4);
      font-weight: 700;
    }
    .sec-out {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 8px;
      border: 1px dashed var(--divider-color, #ccc);
      border-radius: 6px;
      font-size: 12px;
      color: var(--secondary-text-color, #777);
    }
    .sec-out button {
      margin-left: auto;
    }
    .canvas-unit {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .canvas-unit > .pop-btn {
      position: absolute;
      right: 0;
      top: 0;
      z-index: 1;
    }
    .tabs .tab-gap {
      flex: 1;
    }
    .pop-btn {
      margin-left: auto;
      padding: 2px 8px;
      cursor: pointer;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 5px;
      background: var(--secondary-background-color, #f3f3f3);
      color: inherit;
      font-size: 14px;
      line-height: 1.2;
    }
    .panel-title {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .float {
      box-sizing: border-box;
      position: fixed;
      z-index: 50;
      display: flex;
      flex-direction: column;
      min-width: 260px;
      min-height: 120px;
      max-width: 96vw;
      max-height: 94vh;
      resize: both;
      overflow: hidden;
      border-radius: 8px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);
      border: 1px solid #444;
    }
    .float-bar {
      flex: none;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 8px 6px 12px;
      background: #323232;
      color: #fff;
      cursor: move;
      user-select: none;
      touch-action: none;
    }
    .float-title {
      flex: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-weight: 500;
    }
    .float-bar button {
      cursor: pointer;
      padding: 3px 8px;
      border-radius: 4px;
      border: 1px solid #222;
      background: #4a4a4a;
      color: #fff;
      font: inherit;
      font-size: 12px;
    }
    .float-body {
      flex: 1;
      overflow: auto;
      padding: 8px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .float-body > .panel {
      border: none;
      padding: 0;
    }
    .pic-field {
      display: flex;
      gap: 6px;
      align-items: flex-end;
    }
    .pic-field > label:first-child {
      flex: 1;
      min-width: 0;
    }
    .pic-field {
      flex-wrap: wrap;
    }
    .pic-entity {
      display: grid;
      gap: 6px;
      padding: 8px;
      margin-top: 4px;
      border-radius: 6px;
      background: var(--secondary-background-color, #f3f3f3);
    }
    .upload-error {
      color: var(--error-color, #db4437);
      font-size: 12px;
    }
    .upload-btn {
      flex: none;
      cursor: pointer;
      padding: 6px 10px;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 6px;
      background: var(--secondary-background-color, #f3f3f3);
      white-space: nowrap;
      font-size: 13px;
    }
    :host {
      display: block;
      --lc-accent: var(--primary-color, #03a9f4);
    }
    .editor {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .stage {
      position: relative;
      user-select: none;
      overflow: hidden;
    }
    .scaler {
      position: absolute;
      left: 0;
      top: 0;
      transform-origin: 0 0;
    }
    .scaler > layer-card {
      display: block;
      width: 100%;
    }
    .handle,
    .rotate,
    .tag {
      scale: var(--inv, 1);
    }
    .width-row {
      align-items: center;
      margin-top: 0;
    }
    label.inline {
      flex-direction: row;
      align-items: center;
      gap: 6px;
    }
    .scaler > layer-card {
      pointer-events: none;
    }
    .overlay {
      position: absolute;
      outline: none;
      touch-action: none;
    }
    .box {
      position: absolute;
      box-sizing: border-box;
      border: calc(1px * var(--inv, 1)) dashed rgba(127, 127, 127, 0.6);
      cursor: move;
      transform-origin: center center;
    }
    .box:hover {
      border-color: var(--lc-accent);
    }
    .box.locked {
      cursor: default;
      border-style: dotted;
    }
    .box.selected {
      border: calc(2px * var(--inv, 1)) solid var(--lc-accent);
    }
    .handle {
      position: absolute;
      width: 10px;
      height: 10px;
      background: var(--card-background-color, #fff);
      border: 2px solid var(--lc-accent);
      box-sizing: border-box;
      border-radius: 2px;
    }
    .handle.nw { left: -6px; top: -6px; cursor: nwse-resize; }
    .handle.n { left: calc(50% - 5px); top: -6px; cursor: ns-resize; }
    .handle.ne { right: -6px; top: -6px; cursor: nesw-resize; }
    .handle.e { right: -6px; top: calc(50% - 5px); cursor: ew-resize; }
    .handle.se { right: -6px; bottom: -6px; cursor: nwse-resize; }
    .handle.s { left: calc(50% - 5px); bottom: -6px; cursor: ns-resize; }
    .handle.sw { left: -6px; bottom: -6px; cursor: nesw-resize; }
    .handle.w { left: -6px; top: calc(50% - 5px); cursor: ew-resize; }
    .rotate {
      position: absolute;
      left: calc(50% - 6px);
      top: -30px;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      border: 2px solid var(--lc-accent);
      background: var(--card-background-color, #fff);
      box-sizing: border-box;
      cursor: grab;
    }
    .rotate::after {
      content: "";
      position: absolute;
      left: 3px;
      top: 10px;
      width: 2px;
      height: 16px;
      background: var(--lc-accent);
    }
    .tag {
      position: absolute;
      left: -2px;
      bottom: 100%;
      margin-bottom: 2px;
      font-size: 11px;
      padding: 1px 6px;
      border-radius: 4px;
      background: var(--lc-accent);
      color: var(--text-primary-color, #fff);
      white-space: nowrap;
      pointer-events: none;
    }
    .guide {
      position: absolute;
      background: #ff4081;
      pointer-events: none;
    }
    .guide.v { top: 0; bottom: 0; width: 1px; }
    .guide.h { left: 0; right: 0; height: 1px; }
    .hint,
    .muted {
      color: var(--secondary-text-color, #777);
      font-size: 12px;
    }
    :host([workspace]) .panels {
      flex-direction: column;
      align-items: stretch;
    }
    :host([workspace]) .panel {
      flex: none;
      width: 100%;
    }
    .panel,
    .grid2 > *,
    .pair > input,
    .pair > select {
      min-width: 0;
    }
    .panels {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      align-items: flex-start;
    }
    .panel {
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 8px;
      padding: 8px;
      box-sizing: border-box;
    }
    .panel.layers {
      flex: 1 1 200px;
    }
    .panel.settings {
      flex: 2 1 300px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .panel-title {
      font-weight: 600;
      margin-bottom: 6px;
    }
    .layer-row {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 4px 6px;
      border-radius: 6px;
      cursor: pointer;
    }
    .layer-row:hover {
      background: rgba(127, 127, 127, 0.1);
    }
    .layer-row.selected {
      background: rgba(3, 169, 244, 0.15);
      outline: 1px solid var(--lc-accent);
    }
    .grip {
      cursor: grab;
      color: var(--secondary-text-color, #999);
      letter-spacing: -2px;
    }
    .name {
      flex: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .dim {
      opacity: 0.5;
    }
    .icon {
      border: none;
      background: none;
      padding: 2px 4px;
      cursor: pointer;
      color: inherit;
      font-size: 13px;
    }
    .icon.off {
      opacity: 0.5;
    }
    .actions,
    .tabs,
    .row {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 8px;
    }
    .tabs {
      margin-top: 0;
    }
    button {
      font: inherit;
      font-size: 13px;
      padding: 4px 10px;
      border-radius: 6px;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #222);
      cursor: pointer;
    }
    button:disabled {
      opacity: 0.4;
      cursor: default;
    }
    button.active {
      border-color: var(--lc-accent);
      color: var(--lc-accent);
      font-weight: 600;
    }
    button.danger {
      color: var(--error-color, #db4437);
    }
    label {
      display: flex;
      flex-direction: column;
      gap: 2px;
      font-size: 12px;
      color: var(--secondary-text-color, #666);
    }
    label.check {
      flex-direction: row;
      align-items: center;
      gap: 6px;
      color: var(--primary-text-color, #222);
      font-size: 13px;
    }
    .card-settings label {
      flex: 1 1 120px;
    }
    .top-actions {
      display: flex;
      gap: 8px;
      margin: 8px 0;
    }
    .top-actions .icon-btn {
      padding: 8px 12px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
      background: transparent;
      color: var(--primary-text-color);
      font: 500 13px var(--ha-font-family-body, sans-serif);
      cursor: pointer;
    }
    .top-actions .icon-btn:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .big-view {
      display: block;
      flex: 1;
      padding: 10px;
      border-radius: 8px;
      border: 1px solid var(--primary-color, #03a9f4);
      background: transparent;
      color: var(--primary-color, #03a9f4);
      font: 500 14px var(--ha-font-family-body, sans-serif);
      cursor: pointer;
    }
    .link-btn {
      border: none;
      background: transparent;
      cursor: pointer;
      font-size: 13px;
      padding: 0 4px;
      opacity: 0.55;
    }
    label.len {
      position: relative;
    }
    label.len .link-btn {
      position: absolute;
      right: 0;
      top: 0;
    }
    .layer-row .icon.on {
      color: var(--primary-color, #03a9f4);
    }
    .link-btn:hover {
      opacity: 1;
    }
    .with-link {
      display: flex;
      align-items: flex-start;
      gap: 4px;
    }
    .with-link > :first-child {
      flex: 1;
    }
    .binding {
      grid-column: 1 / -1;
      border: 1px solid var(--primary-color, #03a9f4);
      border-radius: 8px;
      padding: 8px 10px;
      margin: 6px 0;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .binding-head {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 13px;
    }
    .binding-head .unlink {
      margin-left: auto;
      font-size: 12px;
      cursor: pointer;
    }
    .binding textarea {
      width: 100%;
      box-sizing: border-box;
      font-family: monospace;
    }
    .layer-row.multi {
      background: rgba(3, 169, 244, 0.12);
    }
    .group-tag {
      font-size: 10px;
      padding: 1px 6px;
      border-radius: 8px;
      background: var(--secondary-background-color, #eee);
      color: var(--secondary-text-color);
      white-space: nowrap;
    }
    .arrange {
      margin-top: 8px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .arrange-row {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
    }
    .arrange-row button {
      min-width: 32px;
      padding: 4px 8px;
      cursor: pointer;
    }
    .small-hint {
      font-size: 11px;
      margin-top: 6px;
    }
    .view-aids {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 12px;
      margin: 4px 0 8px;
      font-size: 13px;
    }
    .saved-styles {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 6px;
    }
    .chip {
      display: inline-flex;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
      border-radius: 14px;
      overflow: hidden;
    }
    .chip button {
      border: none;
      background: transparent;
      padding: 3px 8px;
      cursor: pointer;
      color: var(--primary-text-color);
    }
    .chip .chip-x {
      opacity: 0.5;
      padding: 3px 6px;
    }
    .style-name {
      flex: 1;
    }
    .note {
      align-self: center;
      font-size: 12px;
    }
    .thumb {
      position: relative;
      display: inline-block;
      flex: none;
      width: 40px;
      height: 24px;
      border-radius: 3px;
      overflow: hidden;
      background: repeating-conic-gradient(rgba(127, 127, 127, 0.25) 0 25%, transparent 0 50%) 0 0 / 8px 8px;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
    }
    .thumb-layer {
      position: absolute;
      box-sizing: border-box;
      border: 1px solid var(--primary-color, #03a9f4);
      border-radius: 1px;
    }
    .layer-row .twisty {
      border: none;
      background: none;
      padding: 0 2px;
      cursor: pointer;
      color: inherit;
      font-size: 12px;
    }
    .layer-row .kind {
      display: inline-flex;
      width: 40px;
      justify-content: center;
      font-weight: 700;
      opacity: 0.8;
    }
    .layer-row.container .name {
      font-weight: 500;
    }
    .scene-list {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin: 10px 0;
    }
    .scene-move {
      display: flex;
      flex-wrap: wrap;
      gap: 8px 18px;
    }
    .scene-move input[type="number"] {
      width: 70px;
    }
    .layout-note {
      padding: 6px 10px;
      border-radius: 6px;
      background: color-mix(in srgb, var(--lc-accent) 15%, transparent);
      font-size: 13px;
    }
    .layouts-row {
      align-items: center;
    }
    .card-bg-extra {
      border-left: 3px solid color-mix(in srgb, var(--lc-accent) 40%, transparent);
      padding-left: 10px;
    }
    .active-btn {
      background: var(--lc-accent) !important;
      color: #fff !important;
    }
    .primary-btn {
      background: var(--lc-accent);
      color: var(--text-primary-color, #fff);
      border: none;
      border-radius: 6px;
      padding: 6px 14px;
      cursor: pointer;
      font: inherit;
    }
    .stop-pos {
      flex: 0 0 auto;
      align-self: end;
    }
    .action-row {
      border-top: 1px solid var(--divider-color, #e0e0e0);
      padding-top: 6px;
      margin-top: 6px;
    }
    .menu-back {
      position: fixed;
      inset: 0;
      z-index: 1000;
    }
    .ctx-menu {
      position: fixed;
      z-index: 1001;
      min-width: 210px;
      max-height: calc(100vh - 16px);
      overflow: auto;
      display: flex;
      flex-direction: column;
      padding: 4px;
      border-radius: 8px;
      background: #2b2b2b;
      color: #eee;
      border: 1px solid #444;
      box-shadow: 0 8px 28px rgba(0, 0, 0, 0.45);
      font-size: 13px;
    }
    .ctx-menu button {
      text-align: left;
      background: none;
      border: none;
      color: inherit;
      padding: 6px 12px;
      border-radius: 4px;
      cursor: pointer;
      font: inherit;
    }
    .ctx-menu button:hover:not(:disabled) {
      background: var(--lc-accent);
      color: #fff;
    }
    .ctx-menu button:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .ctx-menu hr {
      border: none;
      border-top: 1px solid #444;
      margin: 4px 0;
      width: 100%;
    }
    .ctx-title {
      padding: 4px 12px 6px;
      color: #aaa;
      font-size: 12px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .modal-back {
      position: fixed;
      inset: 0;
      z-index: 2000;
      background: rgba(0, 0, 0, 0.55);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .modal {
      width: min(1100px, 94vw);
      height: min(86vh, 900px);
      display: flex;
      flex-direction: column;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      border-radius: 12px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
      overflow: hidden;
    }
    .gallery {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .gallery-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      gap: 14px;
    }
    .design-tile {
      display: flex;
      flex-direction: column;
      gap: 6px;
      text-align: left;
      padding: 10px;
      border-radius: 12px;
      border: 1px solid var(--divider-color, #e0e0e0);
      background: var(--secondary-background-color, #f5f5f5);
      color: inherit;
      cursor: pointer;
      font: inherit;
    }
    .design-tile:hover {
      border-color: var(--primary-color, #03a9f4);
    }
    .design-thumb {
      pointer-events: none;
      border-radius: 8px;
      overflow: hidden;
      background: #0002;
    }
    .design-form {
      display: grid;
      grid-template-columns: minmax(260px, 1fr) minmax(300px, 1.4fr);
      gap: 18px;
      align-items: start;
    }
    .design-fields {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .design-fields label {
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .design-preview {
      pointer-events: none;
      border-radius: 10px;
      overflow: hidden;
    }
    .design-file {
      width: 100%;
    }
    button.link {
      background: none;
      border: none;
      color: var(--primary-color, #03a9f4);
      cursor: pointer;
      padding: 0;
      font: inherit;
    }
    .modal.share {
      width: min(760px, 94vw);
      height: auto;
      max-height: 86vh;
    }
    .modal-head {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 16px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      font-size: 16px;
    }
    .modal-head .spacer {
      flex: 1;
    }
    .modal-body {
      flex: 1;
      overflow: auto;
      padding: 12px 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      min-height: 0;
    }
    .quick-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
      gap: 6px;
    }
    .quick-grid button {
      padding: 10px 6px;
    }
    .by-entity {
      display: grid;
      grid-template-columns: 320px 1fr;
      gap: 0;
      flex: 1;
      min-height: 0;
      margin: -12px -16px;
    }
    .seg-row {
      display: flex;
      gap: 0;
      margin: 6px 0;
    }
    .seg-row button {
      flex: 1;
      padding: 4px 8px;
      border: 1px solid var(--divider-color, #ccc);
      background: transparent;
      color: inherit;
      cursor: pointer;
      font: inherit;
    }
    .seg-row button:first-child {
      border-radius: 4px 0 0 4px;
    }
    .seg-row button:last-child {
      border-radius: 0 4px 4px 0;
    }
    .seg-row button.on {
      background: var(--primary-color, #03a9f4);
      color: #fff;
      border-color: transparent;
    }
    .local-list {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4px 12px;
      margin: 6px 0;
    }
    hui-suggestion-picker.ha-suggest {
      flex: 1;
      min-height: 0;
      margin: -12px -16px;
    }
    .ent-side {
      display: flex;
      flex-direction: column;
      min-height: 0;
      border-right: 1px solid var(--divider-color, #e0e0e0);
    }
    .ent-search {
      margin: 12px;
      padding: 10px 12px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--secondary-background-color, #f5f5f5);
      color: inherit;
      font: inherit;
    }
    .ent-tree,
    .suggest {
      overflow: auto;
      min-height: 0;
    }
    .ent-tree {
      padding: 0 8px 12px;
    }
    .suggest {
      padding: 16px;
    }
    .tree-row {
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      border: none;
      background: none;
      color: inherit;
      font: inherit;
      text-align: left;
      padding: 6px 8px;
      border-radius: 8px;
      cursor: pointer;
    }
    .tree-row:hover {
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.1));
    }
    .tree-row .tname {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .tree-row .count {
      font-size: 12px;
      opacity: 0.6;
    }
    .chev {
      display: inline-block;
      width: 12px;
      transition: transform 0.15s;
      opacity: 0.7;
    }
    .chev.open {
      transform: rotate(90deg);
    }
    .area-head {
      font-weight: 500;
    }
    .dev-head {
      padding-left: 24px;
    }
    .ent {
      padding-left: 40px;
    }
    .ent.flat {
      padding-left: 24px;
    }
    .ent.sel {
      background: color-mix(in srgb, var(--lc-accent) 18%, transparent);
    }
    .ent-text {
      display: flex;
      flex-direction: column;
      min-width: 0;
      flex: 1;
    }
    .ent-id {
      font-size: 11px;
      opacity: 0.6;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .dot {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: color-mix(in srgb, var(--lc-accent) 25%, transparent);
      flex: 0 0 auto;
    }
    .picked {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 10px;
      border-radius: 10px;
      background: var(--secondary-background-color, #f5f5f5);
    }
    .sec-title {
      margin: 16px 0 8px;
      font-size: 14px;
      font-weight: 500;
      opacity: 0.8;
    }
    .sugg-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 12px;
    }
    .sugg {
      display: flex;
      flex-direction: column;
      gap: 8px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 12px;
      padding: 10px;
      cursor: pointer;
      background: none;
      color: inherit;
      font: inherit;
      text-align: left;
    }
    .sugg:hover {
      border-color: var(--lc-accent);
      box-shadow: 0 0 0 1px var(--lc-accent);
    }
    .sugg-label {
      font-size: 13px;
      font-weight: 500;
      text-transform: capitalize;
    }
    .sugg-preview {
      pointer-events: none;
      max-height: 240px;
      overflow: hidden;
    }
    .browse {
      margin-top: 16px;
      opacity: 0.8;
    }
    .preview-wait {
      padding: 20px;
      text-align: center;
      opacity: 0.6;
    }
    .empty-sugg {
      padding: 60px 10px;
      text-align: center;
    }
    .pad {
      padding: 8px;
    }
    button.link {
      background: none;
      border: none;
      color: var(--lc-accent);
      cursor: pointer;
      padding: 0 4px;
      font: inherit;
    }
    .share-arrange {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 6px;
    }
    .choice {
      padding: 12px 6px;
      border-radius: 8px;
      cursor: pointer;
    }
    .choice.on {
      background: var(--lc-accent);
      color: #fff;
    }
    .member-list {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .member {
      display: grid;
      grid-template-columns: 1.2fr 2.4fr auto auto;
      gap: 8px;
      align-items: center;
      padding: 4px 0;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
    }
    .member.head {
      font-size: 12px;
      opacity: 0.7;
    }
    .member .show {
      display: flex;
      gap: 4px;
      align-items: center;
      flex-wrap: wrap;
    }
    .member .show input {
      min-width: 0;
      flex: 1;
    }
    .member .show input.small {
      flex: 0 0 60px;
    }
    .card-edit {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 16px;
      flex: 1;
      min-height: 0;
    }
    .card-edit-form {
      overflow: auto;
      min-height: 0;
    }
    .card-edit-preview {
      display: flex;
      flex-direction: column;
      gap: 6px;
      min-height: 0;
    }
    .cp-stage {
      flex: 1;
      overflow: auto;
      padding: 16px;
      border-radius: 10px;
      background: var(--primary-background-color, #f0f0f0);
      background-image: linear-gradient(45deg, rgba(127, 127, 127, 0.12) 25%, transparent 25%, transparent 75%, rgba(127, 127, 127, 0.12) 75%),
        linear-gradient(45deg, rgba(127, 127, 127, 0.12) 25%, transparent 25%, transparent 75%, rgba(127, 127, 127, 0.12) 75%);
      background-size: 20px 20px;
      background-position: 0 0, 10px 10px;
    }
    .cp-box {
      max-width: 100%;
      margin: 0 auto;
    }
    .cp-box > * {
      display: block;
      height: 100%;
    }
    @media (max-width: 800px) {
      .card-edit {
        grid-template-columns: 1fr;
      }
    }
    .card-type {
      margin-bottom: 6px;
    }
    .launcher {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
      padding: 24px 8px;
    }
    .edit-btn {
      width: 100%;
      padding: 14px;
      font: 500 16px var(--ha-font-family-body, sans-serif);
      border: none;
      border-radius: 10px;
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
      cursor: pointer;
    }
    .design-size {
      flex: 1 1 100%;
    }
    .pair {
      display: flex;
      gap: 6px;
      align-items: center;
    }
    /* A drop-down's list uses the field's colours, so it stays readable on a dark panel. */
    select option,
    select optgroup {
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #222);
    }
    input[type="text"],
    input[type="number"],
    select,
    textarea {
      font: inherit;
      font-size: 13px;
      color-scheme: inherit;
      padding: 4px 6px;
      border-radius: 6px;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #222);
      min-width: 0;
    }
    .pair input[type="number"] {
      flex: 1;
      width: 70px;
    }
    .pair input.small {
      flex: 0 0 64px;
    }
    .pair input[type="range"] {
      flex: 1;
    }
    textarea {
      width: 100%;
      min-height: 80px;
      font-family: monospace;
    }
    .section {
      display: flex;
      flex-direction: column;
      gap: 6px;
      border-top: 1px solid var(--divider-color, #eee);
      padding-top: 8px;
    }
    .grid2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
    summary {
      cursor: pointer;
      font-weight: 600;
      font-size: 13px;
    }
    .badge {
      display: inline-block;
      min-width: 16px;
      padding: 0 5px;
      border-radius: 8px;
      background: var(--lc-accent);
      color: #fff;
      font-size: 11px;
      text-align: center;
    }
    .override {
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 6px;
      padding: 6px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .override-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .empty {
      padding: 8px;
    }
    .fx-head {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .fx-head .add-fx {
      margin-left: auto;
    }
    .fx-menu {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      padding: 6px;
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 6px;
    }
    .fx {
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 6px;
      padding: 2px 6px;
    }
    .fx.off .fx-name {
      opacity: 0.5;
    }
    .fx-row {
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .fx-name {
      cursor: pointer;
      font-size: 13px;
    }
    .fx-params {
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding: 6px 0 4px 20px;
    }
    .icon.danger {
      color: var(--error-color, #db4437);
    }
    .quick {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin-bottom: 8px;
    }
    .quick .pair input {
      flex: 1;
    }

    .warn {
      background: rgba(255, 152, 0, 0.14);
      border: 1px solid rgba(255, 152, 0, 0.45);
      border-radius: 6px;
      padding: 8px 10px;
      font-size: 13px;
    }
    .ai-form textarea {
      width: 100%;
      box-sizing: border-box;
      font: inherit;
      padding: 8px;
      border-radius: 6px;
      resize: vertical;
    }
    .modal.new {
      width: min(1100px, 96vw);
    }
    .modal.new .modal-body {
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }
    .nd-presets {
      overflow: auto;
      min-height: 0;
    }
    .nd-side .actions {
      position: sticky;
      bottom: 0;
      padding: 10px 0 2px;
      background: var(--card-background-color, #2b2b2b);
    }
    :host([sheet]) .modal.new .modal-body {
      overflow: auto;
      display: block;
    }
    .new-doc {
      flex: 1;
      min-height: 0;
      display: grid;
      grid-template-columns: 170px 1fr 320px;
      gap: 18px;
      min-height: 0;
    }
    .nd-cats {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .np-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 10px;
    }
    .np {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      padding: 12px 8px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, #444);
      background: transparent;
      color: inherit;
      font: inherit;
      cursor: pointer;
      text-align: center;
    }
    .np.on {
      border-color: var(--primary-color, #03a9f4);
      box-shadow: 0 0 0 1px var(--primary-color, #03a9f4) inset;
    }
    .np-art {
      height: 40px;
      display: flex;
      align-items: center;
    }
    .np-box {
      display: inline-block;
      border: 2px solid currentColor;
      border-radius: 3px;
      opacity: 0.7;
    }
    .nd-side {
      display: flex;
      flex-direction: column;
      gap: 8px;
      border-left: 1px solid var(--divider-color, #444);
      padding-left: 18px;
      overflow: auto;
    }
    .nd-row {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
    }
    .nd-row input[type="number"] {
      width: 80px;
    }
    .nd-moves {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6px;
    }
    .nd-moves .choice {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      text-align: left;
      gap: 2px;
    }
    .nd-bgs,
    .nd-starts {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .nd-bg {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 8px;
      border-radius: 6px;
      border: 1px solid var(--divider-color, #444);
      background: transparent;
      color: inherit;
      font: inherit;
      font-size: 12px;
      cursor: pointer;
    }
    .nd-bg.on {
      border-color: var(--primary-color, #03a9f4);
    }
    .nd-bg .sw {
      width: 16px;
      height: 16px;
      border-radius: 4px;
      border: 1px solid rgba(127, 127, 127, 0.5);
    }
    .nd-bg input[type="color"] {
      width: 20px;
      height: 18px;
      padding: 0;
      border: none;
      background: none;
    }
    :host([sheet]) .new-doc {
      grid-template-columns: 1fr;
    }
    :host([sheet]) .nd-cats {
      flex-direction: row;
      flex-wrap: wrap;
    }
    :host([sheet]) .nd-side {
      border-left: none;
      padding-left: 0;
    }
    .new-presets {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .new-size {
      display: flex;
      flex-wrap: wrap;
      gap: 8px 18px;
      align-items: flex-end;
    }
    .new-size input[type="number"] {
      width: 80px;
    }
    .ai-mode {
      display: flex;
      flex-wrap: wrap;
      gap: 6px 18px;
    }
    .ai-mode label {
      display: inline-flex !important;
      flex-direction: row !important;
      align-items: center;
      gap: 6px;
    }
    .ai-start {
      align-self: flex-start;
      padding: 8px 14px;
      border-radius: 8px;
      border: 1px solid var(--primary-color, #03a9f4);
      background: transparent;
      color: inherit;
      font: inherit;
      cursor: pointer;
    }
    .ai-ideas {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .ai-ideas .chip {
      cursor: pointer;
    }

    /* ---------- phone: the side panel is a bottom sheet with one part showing (v1.0) ---------- */
    :host([sheet="add"]) .panel.settings,
    :host([sheet="add"]) .panel.layers > :not(.add-menu):not(.am-back),
    :host([sheet="layers"]) .panel.settings,
    :host([sheet="layers"]) .card-settings,
    :host([sheet="settings"]) .panel.layers,
    :host([sheet]) .split {
      display: none !important;
    }
    :host([sheet="layers"]) .panel.layers {
      flex: 1 !important;
      height: auto !important;
    }
    :host([sheet]) .add-menu {
      left: 0 !important;
      right: 0 !important;
      width: auto !important;
      top: calc(96px + var(--lc-st, 0px)) !important;
      bottom: 0 !important;
      max-height: none;
      border-radius: 0;
      padding: 10px 14px 30px;
      box-sizing: border-box;
      overflow: auto;
      min-width: 0;
    }
    :host([sheet]) .ctx-menu {
      left: 8px !important;
      right: 8px !important;
      top: auto !important;
      bottom: 66px !important;
      max-height: 60vh;
      overflow: auto;
      border-radius: 14px;
    }
    :host([sheet]) .ctx-menu button {
      padding: 10px 14px;
      font-size: 15px;
    }
    :host([sheet]) .layer-row {
      min-height: 50px;
      font-size: 15px;
    }
    :host([sheet]) .layer-row .grip {
      display: none;
    }
    :host([sheet]) .am-back {
      display: none;
    }
    :host([sheet]) .am-row button {
      min-height: 54px;
      font-size: 14px;
    }
    :host([sheet]) .am-row {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    }
    :host([sheet]) .am-row button {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    :host([sheet]) button,
    :host([sheet]) select,
    :host([sheet]) input:not([type="checkbox"]):not([type="radio"]):not([type="range"]) {
      min-height: 34px;
    }
    :host([sheet]) .modal {
      width: 100vw !important;
      max-width: 100vw !important;
      max-height: 92vh !important;
      border-radius: 14px 14px 0 0 !important;
      align-self: flex-end;
    }

    /* ---------- workspace side panel (v0.50) ---------- */
    :host([workspace]) {
      display: flex;
      flex-direction: column;
      min-height: 0;
      height: 100%;
      font-size: 13px;
    }
    :host([workspace]) .editor {
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
      gap: 0;
    }
    :host([workspace]) .panels {
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
      gap: 0;
    }
    :host([workspace]) .panel {
      border: none;
      border-radius: 0;
      margin: 0;
      background: transparent;
    }
    :host([workspace]) .panel.layers {
      flex: none;
      display: flex;
      flex-direction: column;
      min-height: 0;
      padding: 8px 12px 6px;
      box-sizing: border-box;
    }
    :host([workspace]) .panel.layers .list {
      flex: 1;
      min-height: 0;
      overflow: auto;
    }
    :host([workspace]) .panel.layers .panel-title {
      justify-content: space-between;
      font-weight: 600;
      font-size: 13px;
      margin-bottom: 6px;
    }
    .head-actions {
      display: flex;
      gap: 4px;
      align-items: center;
    }
    .head-actions button {
      cursor: pointer;
      padding: 3px 8px;
      border-radius: 4px;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--secondary-background-color, #f3f3f3);
      color: inherit;
      font: inherit;
      font-size: 12px;
    }
    .head-actions button:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .head-actions .danger {
      color: #e57373;
    }
    .split {
      flex: none;
      height: 6px;
      background: #1a1a1a;
      cursor: row-resize;
      touch-action: none;
    }
    .split:hover {
      background: var(--primary-color, #03a9f4);
    }
    :host([workspace]) .panel.settings {
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
      padding: 0;
    }
    :host([workspace]) .panel.settings > .tabs {
      flex: none;
      padding: 6px 12px 0;
      gap: 2px;
      border-bottom: 1px solid var(--divider-color, #ccc);
      margin: 0;
    }
    :host([workspace]) .panel.settings > .tabs > button:not(.pop-btn) {
      border: none;
      border-bottom: 2px solid transparent;
      border-radius: 0;
      background: transparent;
      padding: 8px 10px;
      color: var(--secondary-text-color, #777);
    }
    :host([workspace]) .panel.settings > .tabs > button.active {
      color: var(--primary-text-color, #212121);
      border-bottom-color: var(--primary-color, #03a9f4);
    }
    .tab-badge {
      font-size: 10px;
      padding: 0 5px;
      border-radius: 8px;
      background: var(--primary-color, #03a9f4);
      color: #fff;
    }
    .add-menu {
      max-height: 60vh;
      overflow: auto;
      min-width: 280px;
    }
    .inline-back {
      position: fixed;
      inset: 0;
      z-index: 70;
    }
    .inline-text {
      position: fixed;
      z-index: 71;
    }
    .inline-text > layer-card-rte {
      position: absolute;
      inset: 0;
    }
    .am-back {
      position: fixed;
      inset: 0;
      z-index: 59;
    }
    :host([workspace]) .add-menu {
      position: fixed;
      z-index: 60;
      width: 340px;
      max-height: 70vh;
      background: #2b2b2b;
      border-color: #444;
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);
      display: block;
    }
    .add-menu .am-find {
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 4px;
    }
    .am-group {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      opacity: 0.6;
      padding: 6px 6px 2px;
    }
    .am-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
    }
    .am-row button {
      justify-content: flex-start;
      text-align: left;
    }
    .am-ic {
      display: inline-block;
      width: 20px;
      text-align: center;
      margin-right: 4px;
    }
    .gap-row input {
      width: 56px;
    }
    .rep-list {
      max-height: 200px;
      overflow: auto;
    }
    .style-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-bottom: 8px;
    }
    .chip {
      border-radius: 99px;
      padding: 3px 12px;
    }
    .chip.on {
      background: var(--primary-color, #03a9f4);
      color: #fff;
      border-color: transparent;
    }
    .chip.add {
      opacity: 0.8;
      border-style: dashed;
    }
    .typo-grid {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 6px 10px;
      margin: 8px 0;
    }
    .typo-grid > :first-child {
      grid-column: span 3;
    }
    .align-row {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      margin: 8px 0;
    }
    .seg {
      display: inline-flex;
    }
    .seg button {
      border-radius: 0;
      min-width: 32px;
    }
    .seg button:first-child {
      border-radius: 6px 0 0 6px;
    }
    .seg button:last-child {
      border-radius: 0 6px 6px 0;
    }
    .seg button.on {
      background: var(--primary-color, #03a9f4);
      color: #fff;
    }
    .design-tile-wrap {
      position: relative;
      display: flex;
    }
    .design-tile-wrap > .design-tile {
      flex: 1;
    }
    .tile-del {
      position: absolute;
      top: 6px;
      right: 6px;
      padding: 2px 7px;
      border-radius: 50%;
    }
    .multi-note {
      margin: 8px 12px 0;
      padding: 6px 10px;
      border-radius: 6px;
      font-size: 12px;
      background: rgba(3, 169, 244, 0.15);
      color: var(--primary-text-color);
    }
    :host([workspace]) .tab-body {
      flex: 1;
      min-height: 0;
      overflow: auto;
      padding: 10px 14px 24px;
    }
    :host([workspace]) .tab-body .section {
      padding: 12px 0;
      border-bottom: 1px solid var(--divider-color, #ddd);
    }
    :host([workspace]) .tab-body .section:last-child {
      border-bottom: none;
    }
    .layer-row .grip {
      opacity: 0.7;
      cursor: grab;
      padding: 0 2px;
      font-size: 13px;
      letter-spacing: -3px;
    }
    .layer-row:hover .grip {
      opacity: 1;
    }
    .layer-row input.rename {
      flex: 1;
      min-width: 0;
      font: inherit;
      padding: 2px 6px;
      border: 1px solid var(--primary-color, #03a9f4);
      border-radius: 3px;
      background: var(--primary-background-color, #fff);
      color: inherit;
    }
    .layer-row .name.gone {
      display: none;
    }
    .card-summary {
      padding: 14px !important;
    }
    .card-summary .sum-title {
      font-weight: 600;
      font-size: 14px;
      margin-bottom: 10px;
    }
    .sum-grid {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: 6px 14px;
      margin-bottom: 14px;
    }
    .vwin {
      display: grid;
      grid-template-columns: 190px 1fr;
      min-height: 60vh;
      gap: 0;
    }
    .vside {
      display: flex;
      flex-direction: column;
      gap: 2px;
      border-right: 1px solid var(--divider-color, #ddd);
      padding-right: 10px;
    }
    .vgroup {
      font-weight: 600;
      margin: 10px 0 4px;
    }
    .vgroup:first-child {
      margin-top: 0;
    }
    .vnav {
      text-align: left;
      padding: 7px 10px;
      border: none;
      border-radius: 5px;
      background: transparent;
      color: inherit;
      font: inherit;
      cursor: pointer;
    }
    .vnav.on {
      background: var(--primary-color, #03a9f4);
      color: #fff;
    }
    .vmain {
      padding: 0 4px 0 22px;
      min-width: 0;
    }
    .vmain h3 {
      margin: 0 0 12px;
      font-weight: 600;
    }
    .vsec {
      padding: 0 0 16px;
      margin-bottom: 16px;
      border-bottom: 1px solid var(--divider-color, #ddd);
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .vsec.grid2 {
      display: grid;
    }
    .vsub {
      font-weight: 600;
    }
    .move-opts {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 10px;
    }
    .move-opt {
      display: flex;
      flex-direction: column;
      gap: 4px;
      align-items: flex-start;
      text-align: left;
      padding: 12px;
      border-radius: 8px;
      border: 1.5px solid var(--divider-color, #ccc);
      background: var(--secondary-background-color, #f6f6f6);
      color: inherit;
      font: inherit;
      cursor: pointer;
    }
    .move-opt.on {
      border-color: var(--primary-color, #03a9f4);
      background: rgba(3, 169, 244, 0.14);
    }
    .move-opt .mi {
      font-size: 20px;
    }
    .page-grid {
      display: grid;
      gap: 6px;
    }
    .page-grid span {
      height: 30px;
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--secondary-background-color, #eee);
      font-size: 12px;
    }
    .page-grid span.first {
      background: var(--primary-color, #03a9f4);
      color: #fff;
    }
    .perf-bar {
      height: 10px;
      border-radius: 5px;
      background: var(--secondary-background-color, #eee);
      overflow: hidden;
    }
    .perf-bar span {
      display: block;
      height: 100%;
    }
    .perf-bar .light {
      background: #66bb6a;
    }
    .perf-bar .medium {
      background: #ffb300;
    }
    .perf-bar .heavy {
      background: #e53935;
    }
    .perf-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .perf-item {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 10px;
      align-items: baseline;
    }
    .perf-tip {
      flex-basis: 100%;
      font-size: 12px;
      color: var(--secondary-text-color, #777);
    }
    .ts-table {
      display: grid;
      grid-template-columns: 90px 80px 90px 1fr;
      gap: 6px 10px;
      align-items: center;
    }
    .swap-row {
      display: grid;
      grid-template-columns: 1fr auto 1.4fr;
      gap: 8px;
      align-items: center;
    }
    .swap-list {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin: 10px 0;
    }
    .yaml-import textarea {
      width: 100%;
      box-sizing: border-box;
      font-family: ui-monospace, monospace;
    }
    .tips p {
      margin: 0 0 10px;
    }
    .modal.view {
      width: min(980px, 94vw);
    }
    .modal.repeat,
    .modal.swap,
    .modal.save-design,
    .modal.yaml {
      width: min(720px, 94vw);
      height: auto;
      max-height: 86vh;
    }
  `,customElements.get("layer-card-editor")||customElements.define("layer-card-editor",wo);const $o=["nw","n","ne","e","se","s","sw","w"];class ko extends ce{constructor(){super(...arguments),this.layers=[],this.rects=[],this.W=0,this.H=0,this.scale=1,this.selected=-1,this.multi=[],this.grid=0,this.rulers=!1,this.mode="move",this._removing=-1,this._guides={x:[],y:[]},this._press=0,this._move=e=>{if(this._op&&e.pointerId===this._op.id)return void this._op.move(e);const t=this._drag;if(!t||e.pointerId!==t.pointerId)return;const i=this.scale||1;if(!t.moved){if(Math.hypot(e.clientX-t.startX,e.clientY-t.startY)<("touch"===e.pointerType?8:1))return;t.moved=!0,clearTimeout(this._press)}const s=(e.clientX-t.startX)*(t.factor??1)/i,o=(e.clientY-t.startY)*(t.factor??1)/i,a=t.rect,n=t.layer,{W:r,H:l}=this,c={},d=12;if("move"===t.mode){let d=a.left+s,h=a.top+o;const p=e.ctrlKey||e.metaKey;if(this.grid>0&&!p){const e=this.grid;d=Math.round(d/e)*e,h=Math.round(h/e)*e,this._guides={x:[],y:[]}}else if(p)this._guides={x:[],y:[]};else{const e=[0,r/2,r],s=[0,l/2,l],o=new Set([t.index,...t.others.map(e=>e.index)]);this.rects.forEach((t,i)=>{!o.has(i)&&t.width&&(e.push(t.left,t.left+t.width/2,t.left+t.width),s.push(t.top,t.top+t.height/2,t.top+t.height))});const n=function(e,t,i,s){const o=(e,t)=>{let i,o=0,a=s+1;for(const s of e)for(const e of t){const t=Math.abs(e-s);t<a&&(a=t,o=e-s,i=e)}return a<=s?{delta:o,guide:i}:{delta:0,guide:void 0}},a=o([e.left,e.left+e.width/2,e.left+e.width],t),n=o([e.top,e.top+e.height/2,e.top+e.height],i);return{left:e.left+a.delta,top:e.top+n.delta,guidesX:void 0===a.guide?[]:[a.guide],guidesY:void 0===n.guide?[]:[n.guide]}}({left:d,top:h,width:a.width,height:a.height},e,s,6/i);d=n.left,h=n.top,this._guides={x:n.guidesX,y:n.guidesY}}c.x=dt(d,r,n.x),c.y=dt(h,l,n.y),this._readout={left:d,top:h+a.height,text:`x ${Math.round(d)}  y ${Math.round(h)} px`};const u=d-a.left,g=h-a.top,m=t.others.map(e=>({index:e.index,patch:this._strip(e.index,{x:dt(e.rect.left+u,r,e.layer.x),y:dt(e.rect.top+g,l,e.layer.y)})}));return void this._emit("lc-patch",{index:t.index,patch:c,commit:!1,more:m})}if("rotate"===t.mode){const t=this.renderRoot.querySelector(".overlay").getBoundingClientRect(),s=t.left+(a.left+a.width/2)*i,o=t.top+(a.top+a.height/2)*i;c.rotation=function(e,t,i,s,o){let a=180*Math.atan2(s-t,i-e)/Math.PI+90;return a>180&&(a-=360),o&&(a=Math.round(a/o)*o),Math.round(a)}(s,o,e.clientX,e.clientY,e.shiftKey?15:void 0),this._readout={left:a.left,top:a.top+a.height,text:`${Math.round(Number(c.rotation))}°`}}else{let{left:i,top:h,width:p,height:u}=a;const g=Number(n.rotation??0)*Math.PI/180,m=Math.cos(g),f=Math.sin(g),v=g?s*m+o*f:s,b=g?-s*f+o*m:o;if(t.mode.includes("e")&&(p=Math.max(d,a.width+v)),t.mode.includes("s")&&(u=Math.max(d,a.height+b)),t.mode.includes("w")&&(p=Math.max(d,a.width-v),i=a.left+a.width-p),t.mode.includes("n")&&(u=Math.max(d,a.height-b),h=a.top+a.height-u),e.altKey&&(t.mode.includes("e")&&(p=Math.max(d,a.width+2*v)),t.mode.includes("w")&&(p=Math.max(d,a.width-2*v)),t.mode.includes("s")&&(u=Math.max(d,a.height+2*b)),t.mode.includes("n")&&(u=Math.max(d,a.height-2*b))),this.grid>0&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.shiftKey&&!g){const e=this.grid,s=t=>Math.round(t/e)*e;if(t.mode.includes("e")&&(p=Math.max(d,s(i+p)-i)),t.mode.includes("s")&&(u=Math.max(d,s(h+u)-h)),t.mode.includes("w")){const e=a.left+a.width;i=s(i),p=Math.max(d,e-i)}if(t.mode.includes("n")){const e=a.top+a.height;h=s(h),u=Math.max(d,e-h)}}if(e.shiftKey&&2===t.mode.length&&a.height>0){const e=a.width/a.height;p/u>e?p=u*e:u=p/e,t.mode.includes("w")&&(i=a.left+a.width-p),t.mode.includes("n")&&(h=a.top+a.height-u)}if(e.altKey&&(i=a.left+(a.width-p)/2,h=a.top+(a.height-u)/2),g){const e=i+p/2-(a.left+a.width/2),t=h+u/2-(a.top+a.height/2);i=a.left+a.width/2+e*m-t*f-p/2,h=a.top+a.height/2+e*f+t*m-u/2}if(this._readout={left:i,top:h+u,text:`${Math.round(p)} × ${Math.round(u)} px`},i!==a.left&&(c.x=dt(i,r,n.x)),h!==a.top&&(c.y=dt(h,l,n.y)),p!==a.width&&(c.width=dt(p,r,n.width??"100%")),u!==a.height){const e=lt(n.height,"auto");c.height=dt(u,l,n.height,"auto"===e?"px":e)}}this._emit("lc-patch",{index:t.index,patch:c,commit:!1})},this._up=e=>{if(this._op&&e.pointerId===this._op.id){const e=this._op;return this._op=void 0,this._readout=void 0,void e.end()}const t=this._drag;t&&e.pointerId===t.pointerId&&(clearTimeout(this._press),this._drag=void 0,this._guides={x:[],y:[]},this._readout=void 0,this._emit("lc-patch",{index:t.index,patch:{},commit:!0,more:t.others.map(e=>({index:e.index,patch:{}}))}))},this._key=e=>{const t=this.selected,i=this.layers[t];if(!i||i.locked)return;const s=e.shiftKey?10:1,o=(e,t)=>{if("px"===lt(e))return`${Math.round(parseFloat(String(e))+t)}px`;const i="number"==typeof e?e:parseFloat(String(e??0))||0,s=Number((i+t).toFixed(1));return"string"==typeof e?`${s}%`:s},a={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!a)return;e.preventDefault(),e.stopPropagation();const n=e=>a[0]?{x:o(e.x,a[0]*s)}:{y:o(e.y,a[1]*s)},r=this.multi.filter(e=>e!==t&&this.layers[e]&&!this.layers[e].locked).map(e=>({index:e,patch:this._strip(e,n(this.layers[e]))}));this._emit("lc-patch",{index:t,patch:n(i),commit:!0,more:r})}}_emit(e,t){if("lc-patch"===e){const e=t,i=this.layers[e.index]?._bound;if(i?.length){const s={...e.patch};for(const e of i)delete s[e];t={...e,patch:s}}}this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}_select(e){e!==this.selected&&(this.selected=e,this._emit("lc-select",e))}_setMulti(e){const t=e.length>1?[...new Set(e)].sort((e,t)=>e-t):[];JSON.stringify(t)!==JSON.stringify(this.multi)&&(this.multi=t,this._emit("lc-multi",t))}_under(e,t){const i=this.renderRoot,s=i.elementsFromPoint?.(e,t)??[],o=[];for(const e of s){const t=e.classList?.contains("box")?Number(e.dataset.i):NaN;Number.isInteger(t)&&!o.includes(t)&&o.push(t)}return o.sort((e,t)=>t-e)}_start(e,t,i){if(e.stopPropagation(),e.preventDefault(),"move"===i&&e.altKey&&!e.shiftKey&&!e.ctrlKey&&!e.metaKey){const i=this._under(e.clientX,e.clientY);if(i.length>1){const e=i.indexOf(this.selected);t=i[e<0?0:(e+1)%i.length]}}if("move"===i&&(e.shiftKey||e.ctrlKey||e.metaKey)){const e=this.multi.length?this.multi:this.selected>=0?[this.selected]:[],i=e.includes(t)?e.filter(e=>e!==t):[...e,t];return this._setMulti(i),void this._select(i.includes(t)?t:i[i.length-1]??-1)}if("move"===i&&!this.multi.includes(t)){const i=this.layers[t]?.group;this._setMulti(i&&!e.altKey?this.layers.flatMap((e,t)=>e.group===i?[t]:[]):[])}this._select(t),this.renderRoot.querySelector(".overlay")?.focus();const s=this.layers[t];if(!s||s.locked)return;this.renderRoot.querySelector(".overlay").setPointerCapture(e.pointerId);const o="move"===i?this.multi.filter(e=>e!==t&&this.layers[e]&&!this.layers[e].locked&&this.rects[e]?.width).map(e=>({index:e,rect:{...this.rects[e]},layer:{...this.layers[e]}})):[];if(this._drag={index:t,mode:i,startX:e.clientX,startY:e.clientY,rect:{...this.rects[t]},layer:{...s},pointerId:e.pointerId,others:o},clearTimeout(this._press),"touch"===e.pointerType&&"move"===i){const i=e.clientX,s=e.clientY,o=e.pointerId;this._press=window.setTimeout(()=>{const e=this._drag;if(!e||e.index!==t||e.moved)return;this.cancelDrag();const a=e=>{e.stopPropagation(),e.preventDefault()};window.addEventListener("click",a,{capture:!0,once:!0});const n=e=>{e.pointerId===o&&(window.removeEventListener("pointerup",n,!0),window.removeEventListener("pointercancel",n,!0),setTimeout(()=>window.removeEventListener("click",a,{capture:!0}),250))};window.addEventListener("pointerup",n,!0),window.addEventListener("pointercancel",n,!0),this._emit("lc-context",{index:t,x:i,y:s,under:this._under(i,s)})},550)}}cancelDrag(){clearTimeout(this._press);const e=this._drag;if(!e)return;this._drag=void 0,this._guides={x:[],y:[]},this._readout=void 0;const t=e=>({x:e.x,y:e.y,width:e.width,height:e.height,rotation:e.rotation});e.moved&&(this._emit("lc-patch",{index:e.index,patch:t(e.layer),commit:!1}),e.others.forEach(e=>this._emit("lc-patch",{index:e.index,patch:t(e.layer),commit:!1})))}_strip(e,t){const i=this.layers[e]?._bound;if(!i?.length)return t;const s={...t};for(const e of i)delete s[e];return s}remoteDrag(e,t=.5){const i=this.selected,s=this.layers[i],o=this.rects[i];if(!s||s.locked||!o?.width)return!1;this.renderRoot.querySelector(".overlay")?.setPointerCapture(e.pointerId);const a=this.multi.filter(e=>e!==i&&this.layers[e]&&!this.layers[e].locked&&this.rects[e]?.width).map(e=>({index:e,rect:{...this.rects[e]},layer:{...this.layers[e]}}));return this._drag={index:i,mode:"move",startX:e.clientX,startY:e.clientY,rect:{...o},layer:{...s},pointerId:e.pointerId,others:a,factor:t},!0}get dragging(){return!!this._drag?.moved}nudge(e,t=!1){this._key({key:e,shiftKey:t,preventDefault(){},stopPropagation(){}})}_local(e,t){const i=this.scale||1,s=this.renderRoot.querySelector(".overlay").getBoundingClientRect(),o=-1===t?{left:0,top:0,width:this.W,height:this.H}:this.rects[t],a=(e.clientX-s.left)/i-(o.left+o.width/2),n=(e.clientY-s.top)/i-(o.top+o.height/2),r=Number(this.layers[t]?.rotation??0)*Math.PI/180,l=Math.cos(r),c=Math.sin(r);return[a*l+n*c,-a*c+n*l]}_beginOp(e,t,i,s){e.stopPropagation(),e.preventDefault();this.renderRoot.querySelector(".overlay").setPointerCapture(e.pointerId),this._op={id:e.pointerId,move:e=>{const s=i(this._local(e,t),e);s&&this._emit("lc-patch",{index:t,patch:s,commit:!1})},end:()=>{const e=s?.()??{};this._emit("lc-patch",{index:t,patch:e,commit:!0})}}}_skewTan(e){const t=e=>Math.tan((Number(e)||0)*Math.PI/180);return[t(e.skew_x),t(e.skew_y)]}_renderTransform(e,t,i){const s=i.width,o=i.height,a=(t.warp??[]).map(e=>Number(e)||0),[n,r]=this._skewTan(t),l=(e,t)=>[e+n*t+s/2,r*e+t+o/2],c=[[-s/2,-o/2],[s/2,-o/2],[s/2,o/2],[-s/2,o/2]].map(([e,t],i)=>l(e+(a[2*i]??0)/100*s,t+(a[2*i+1]??0)/100*o)),d=[["n",0,-o/2],["e",s/2,0],["s",0,o/2],["w",-s/2,0]],h=(t,l)=>{const c=this._local(t,e),d=[...Array(8)].map((e,t)=>a[t]??0),h=1-n*r||1;this._beginOp(t,e,([e,t])=>{const a=e-c[0],p=t-c[1],u=(a-n*p)/h,g=(p-r*a)/h,m=[...d];return m[2*l]=Math.round(10*(d[2*l]+u/s*100))/10,m[2*l+1]=Math.round(10*(d[2*l+1]+g/o*100))/10,this._readout={left:i.left,top:i.top+i.height,text:"Perspective: drag corners · Enter to finish"},{warp:m}})},p=(a,l)=>{const c=this._local(a,e);this._beginOp(a,e,([e,a],d)=>{const h=e-c[0],p=a-c[1],u=e=>{let t=180*Math.atan(e)/Math.PI;return d.shiftKey&&(t=15*Math.round(t/15)),Math.max(-70,Math.min(70,Math.round(10*t)/10))};let g;return g="n"===l?{skew_x:u(n-h/(o/2))}:"s"===l?{skew_x:u(n+h/(o/2))}:"e"===l?{skew_y:u(r+p/(s/2))}:{skew_y:u(r-p/(s/2))},this._readout={left:i.left,top:i.top+i.height,text:`Slant ${g.skew_x??t.skew_x??0}° × ${g.skew_y??t.skew_y??0}°`},g})};return W`<svg class="tx-outline" width=${s} height=${o}><polygon points=${c.map(e=>e.join(",")).join(" ")}></polygon></svg>
      ${c.map(([e,t],i)=>W`<span class="txh corner" style="left:${e}px;top:${t}px" title="Drag for perspective" @pointerdown=${e=>h(e,i)}></span>`)}
      ${d.map(([e,t,i])=>{const[s,o]=l(t,i);return W`<span class="txh slant ${e}" style="left:${s}px;top:${o}px" title="Drag to slant" @pointerdown=${t=>p(t,e)}></span>`})}`}_renderCrop(e,t,i){const s={top:0,right:0,bottom:0,left:0,...t.crop??{}},o=i.width,a=i.height,n=(t,n)=>{const r=this._local(t,e),l={...s};this._beginOp(t,e,([e,t])=>{const s=(e-r[0])/o*100,c=(t-r[1])/a*100,d={...l},h=(e,t)=>Math.round(10*Math.max(0,Math.min(t,e)))/10;return"top"===n&&(d.top=h(l.top+c,99-l.bottom)),"bottom"===n&&(d.bottom=h(l.bottom-c,99-l.top)),"left"===n&&(d.left=h(l.left+s,99-l.right)),"right"===n&&(d.right=h(l.right-s,99-l.left)),this._readout={left:i.left,top:i.top+i.height,text:`Crop ${d.top}% ${d.right}% ${d.bottom}% ${d.left}%`},{crop:d}})},r=s.left/100*o,l=s.top/100*a,c=o-s.right/100*o,d=a-s.bottom/100*a;return W`<div class="dim" style="left:0;top:0;width:${o}px;height:${l}px"></div>
      <div class="dim" style="left:0;top:${d}px;width:${o}px;height:${a-d}px"></div>
      <div class="dim" style="left:0;top:${l}px;width:${r}px;height:${d-l}px"></div>
      <div class="dim" style="left:${c}px;top:${l}px;width:${o-c}px;height:${d-l}px"></div>
      <div class="crop-frame" style="left:${r}px;top:${l}px;width:${c-r}px;height:${d-l}px"></div>
      <span class="croph h" style="left:${(r+c)/2}px;top:${l}px" @pointerdown=${e=>n(e,"top")}></span>
      <span class="croph h" style="left:${(r+c)/2}px;top:${d}px" @pointerdown=${e=>n(e,"bottom")}></span>
      <span class="croph v" style="left:${r}px;top:${(l+d)/2}px" @pointerdown=${e=>n(e,"left")}></span>
      <span class="croph v" style="left:${c}px;top:${(l+d)/2}px" @pointerdown=${e=>n(e,"right")}></span>`}_gradTarget(e){const t=this.gradEdit.key;if("card"===t)return{g:this.cardGradient,send:e=>({background_gradient:e})};if(!e)return{send:()=>({})};if("shape"===t)return{g:e.shape?.gradient,send:t=>({shape:{...e.shape,gradient:t}})};if(t.startsWith("fx:")){const i=Number(t.slice(3)),s=Ie(e),o=s[i];return o&&"gradient_overlay"===o.type?{g:Me(o),send:e=>({effects:s.map((t,s)=>s===i?{...t,gradient:e}:t)})}:{send:()=>({})}}return{g:e.background_gradient,send:e=>({background_gradient:e})}}_renderGradient(e,t,i){const{g:s,send:o}=this._gradTarget(t);if(!s||(s.colors??[]).length<1)return J;const a=i.width,n=i.height,r=s.colors.length,l=s.colors.map((e,t)=>"number"==typeof s.stops?.[t]?s.stops[t]:r>1?t/(r-1)*100:0),c=(e,t)=>{const i=e.map((e,t)=>t).sort((e,i)=>t[e]-t[i]);return{colors:i.map(t=>e[t]),stops:i.map(e=>t[e])}};let d,h;const p="conic"===s.type,u="radial"===s.type;let g=0,m=0,f=0,v=0;const b=Math.max(12,.35*Math.min(a,n)),y=Number(s.angle??(p?0:180));if(p)h=e=>{const t=(y+3.6*e-90)*Math.PI/180;return[a/2+b*Math.cos(t),n/2+b*Math.sin(t)]},d=([e,t])=>{const i=(180*Math.atan2(e,-t)/Math.PI-y+720)%360;return{pos:Math.round(i/3.6*10)/10,dist:Math.abs(Math.hypot(e,t)-b)}};else{if(u)f=Math.sqrt(a*a+n*n)/2;else{const e=y*Math.PI/180,t=Math.abs(a*Math.sin(e))+Math.abs(n*Math.cos(e));f=Math.sin(e)*t/2,v=-Math.cos(e)*t/2,g=-f,m=-v}h=e=>[g+(f-g)*e/100+a/2,m+(v-m)*e/100+n/2],d=([e,t])=>{const i=f-g,s=v-m,o=((e-g)*i+(t-m)*s)/(i*i+s*s||1),a=Math.abs((e-g)*s-(t-m)*i)/Math.sqrt(i*i+s*s||1);return{pos:Math.round(10*Math.max(0,Math.min(100,100*o)))/10,dist:a}}}const _=(t,a)=>{this._beginOp(t,e,([e,t],n)=>{const r="end"===a?e:-e,l="end"===a?t:-t;let c=(180*Math.atan2(r,-l)/Math.PI+360)%360;return c=n.shiftKey?15*Math.round(c/15):Math.round(c),this._readout={left:i.left,top:i.top+i.height,text:`Angle ${c}°`},o({...s,angle:c})})},x=(t,a,n,r)=>{let l={colors:n,stops:r};const h=40/(this.scale||1);this._beginOp(t,e,e=>{const{pos:t,dist:n}=d(e),r=[...l.stops];return r[a]=t,l={colors:l.colors,stops:r},this._removing=n>h&&l.colors.length>2?a:-1,this._readout={left:i.left,top:i.top+i.height,text:this._removing>=0?"Let go to remove this colour":`${t}%`},o({...s,colors:l.colors,stops:r})},()=>{let e=l.colors,t=l.stops;return this._removing===a&&(e=e.filter((e,t)=>t!==a),t=t.filter((e,t)=>t!==a)),this._removing=-1,o({...s,...c(e,t)})})},w=t=>{const{pos:i}=d(this._local(t,e));let a=0;l.forEach((e,t)=>{Math.abs(e-i)<Math.abs(l[a]-i)&&(a=t)});const n=[...s.colors,s.colors[a]],r=[...l,i];x(t,n.length-1,n,r),this._emit("lc-patch",{index:e,patch:o({...s,colors:n,stops:r}),commit:!1})},$=s.colors.map((e,t)=>{const[i,o]=h(l[t]);return W`<span class="gstop ${this._removing===t?"removing":""}" title="Drag along the ${p?"ring":"line"}; drag away to remove"
        style="left:${i}px;top:${o}px;background:${e}" @pointerdown=${e=>x(e,t,[...s.colors],[...l])}></span>`}),k=18/(this.scale||1);if(p){const e=(y-90)*Math.PI/180,t=a/2+(b+k)*Math.cos(e),i=n/2+(b+k)*Math.sin(e);return W`<svg class="grad-line" width=${a} height=${n}>
          <circle cx=${a/2} cy=${n/2} r=${b} class="shadow"></circle>
          <circle cx=${a/2} cy=${n/2} r=${b}></circle>
          <line x1=${a/2} y1=${n/2} x2=${t} y2=${i}></line>
          <circle cx=${a/2} cy=${n/2} r=${b} class="hit" @pointerdown=${w}><title>Click to add a colour</title></circle>
        </svg>
        <span class="gend" title="Drag to turn the gradient" style="left:${t}px;top:${i}px" @pointerdown=${e=>_(e,"end")}></span>
        ${$}`}const[S,M]=h(0),[E,C]=h(100),L=Math.hypot(E-S,C-M)||1,A=(E-S)/L,T=(C-M)/L;return W`<svg class="grad-line" width=${a} height=${n}>
        <line x1=${S} y1=${M} x2=${E} y2=${C} class="shadow"></line>
        <line x1=${S} y1=${M} x2=${E} y2=${C}></line>
        <line x1=${S} y1=${M} x2=${E} y2=${C} class="hit" @pointerdown=${w}><title>Click to add a colour</title></line>
      </svg>
      ${u?J:W`<span class="gend" title="Drag to turn the gradient" style="left:${S-A*k}px;top:${M-T*k}px" @pointerdown=${e=>_(e,"start")}></span>
        <span class="gend" title="Drag to turn the gradient" style="left:${E+A*k}px;top:${C+T*k}px" @pointerdown=${e=>_(e,"end")}></span>`}
      ${$}`}_renderRulers(){const e=this.scale||1,t=[10,25,50,100,200,250,500].find(t=>t*e>=45)??1e3,i=[];for(let e=0;e<=this.W;e+=t)i.push(e);const s=[];for(let e=0;e<=this.H;e+=t)s.push(e);const o=this.rects[this.selected];return W`<div class="ruler top">
        ${i.map(e=>W`<span class="tick" style="left:${e}px"><i>${e}</i></span>`)}
        ${o?W`<span class="mark" style="left:${o.left}px;width:${o.width}px"></span>`:J}
      </div>
      <div class="ruler left">
        ${s.map(e=>W`<span class="tick" style="top:${e}px"><i>${e}</i></span>`)}
        ${o?W`<span class="mark" style="top:${o.top}px;height:${o.height}px"></span>`:J}
      </div>`}render(){const e=1/(this.scale||1);return W`<div
      class="overlay"
      tabindex="0"
      style="width:${this.W}px;height:${this.H}px;--inv:${e}"
      @pointermove=${this._move}
      @pointerup=${this._up}
      @pointercancel=${this._up}
      @keydown=${this._key}
      @pointerdown=${e=>{2!==e.button&&(this._setMulti([]),this._select(-1))}}
      @contextmenu=${e=>{e.preventDefault(),this._emit("lc-context",{index:-1,x:e.clientX,y:e.clientY,under:this._under(e.clientX,e.clientY)})}}
    >
      ${this.layers.map((e,t)=>{const i=this.rects[t];if(!i||!i.width)return J;const s=t===this.selected;return!e.folder||s&&"transform"===this.mode?!s&&"transform"===this.mode&&this.layers[this.selected]?.folder?J:W`<div
          class="box ${s?"selected":""} ${this.multi.includes(t)?"multi":""} ${e.locked?"locked":""}"
          data-i=${t}
          style="left:${i.left}px;top:${i.top}px;width:${i.width}px;height:${i.height}px;z-index:${e.folder?1e4:s?9e3:t+1};transform:rotate(${Number(e.rotation??0)}deg)"
          title=${e.name??e.card?.type??e.shape?.type??(e.text?"Text":e.adjust?"Adjustment":"Layer")}
          @pointerdown=${e=>2!==e.button&&this._start(e,t,"move")}
          @contextmenu=${e=>{e.preventDefault(),e.stopPropagation(),this.multi.includes(t)||(this._setMulti([]),this._select(t)),this._emit("lc-context",{index:t,x:e.clientX,y:e.clientY,under:this._under(e.clientX,e.clientY)})}}
        >
          ${e.share?W`<button class="gear" title="Shared space options" @pointerdown=${e=>e.stopPropagation()}
                @click=${e=>{e.stopPropagation(),this._emit("lc-share",t)}}>⚙</button>`:J}
          ${s&&!e.locked&&"transform"===this.mode?this._renderTransform(t,e,i):J}
          ${s&&!e.locked&&"crop"===this.mode?this._renderCrop(t,e,i):J}
          ${s&&!e.locked&&"move"===this.mode&&this.gradEdit?.index===t?this._renderGradient(t,e,i):J}
          ${s&&!e.locked&&"move"===this.mode?W`${$o.map(e=>W`<span class="handle ${e}" @pointerdown=${i=>this._start(i,t,e)}></span>`)}${e._bound?.includes("rotation")?J:W`<span class="rotate" @pointerdown=${e=>this._start(e,t,"rotate")}></span>`}`:J}
          ${s?W`<span class="tag">${e.name??e.card?.type??e.shape?.type}</span>`:J}
        </div>`:J})}
      ${-1===this.gradEdit?.index&&"move"===this.mode&&this.W&&this.H?W`<div class="card-grad" style="width:${this.W}px;height:${this.H}px">${this._renderGradient(-1,void 0,{left:0,top:0,width:this.W,height:this.H})}</div>`:J}
      ${this.grid>0?W`<div class="grid" style="background-size:${this.grid}px ${this.grid}px"></div>`:J}
      ${this.rulers?this._renderRulers():J}
      ${this._readout?W`<div class="readout" style="left:${this._readout.left}px;top:${this._readout.top}px">${this._readout.text}</div>`:J}
      ${this._guides.x.map(e=>W`<div class="guide v" style="left:${e}px"></div>`)}
      ${this._guides.y.map(e=>W`<div class="guide h" style="top:${e}px"></div>`)}
    </div>`}}ko.properties={layers:{attribute:!1},rects:{attribute:!1},W:{type:Number},H:{type:Number},scale:{type:Number},selected:{type:Number},multi:{attribute:!1},grid:{type:Number},rulers:{type:Boolean},mode:{},gradEdit:{attribute:!1},cardGradient:{attribute:!1},_removing:{state:!0},_readout:{state:!0},_guides:{state:!0}},ko.styles=a`
    :host {
      position: absolute;
      left: 0;
      top: 0;
      z-index: 10001;
      --lc-accent: var(--primary-color, #03a9f4);
    }
    .overlay {
      position: relative;
      outline: none;
      touch-action: none;
      user-select: none;
    }
    .grid {
      position: absolute;
      inset: 0;
      pointer-events: none;
      background-image: linear-gradient(to right, rgba(127, 127, 127, 0.25) calc(1px * var(--inv, 1)), transparent 0),
        linear-gradient(to bottom, rgba(127, 127, 127, 0.25) calc(1px * var(--inv, 1)), transparent 0);
    }
    .ruler {
      position: absolute;
      pointer-events: none;
      background: rgba(30, 30, 30, 0.75);
      color: #fff;
      overflow: hidden;
    }
    .ruler.top {
      left: 0;
      right: 0;
      top: calc(-16px * var(--inv, 1));
      height: calc(16px * var(--inv, 1));
    }
    .ruler.left {
      top: 0;
      bottom: 0;
      left: calc(-16px * var(--inv, 1));
      width: calc(16px * var(--inv, 1));
    }
    .ruler .tick {
      position: absolute;
      border-left: calc(1px * var(--inv, 1)) solid rgba(255, 255, 255, 0.6);
      height: 100%;
    }
    .ruler.left .tick {
      border-left: none;
      border-top: calc(1px * var(--inv, 1)) solid rgba(255, 255, 255, 0.6);
      width: 100%;
      height: auto;
    }
    .ruler i {
      position: absolute;
      font: normal calc(9px * var(--inv, 1)) sans-serif;
      left: calc(2px * var(--inv, 1));
      top: 0;
    }
    .ruler.left i {
      writing-mode: vertical-rl;
      transform: rotate(180deg);
      left: 0;
      top: calc(2px * var(--inv, 1));
    }
    .ruler .mark {
      position: absolute;
      background: var(--lc-accent);
      opacity: 0.6;
    }
    .ruler.top .mark {
      top: 0;
      height: 100%;
    }
    .ruler.left .mark {
      left: 0;
      width: 100%;
    }
    .readout {
      position: absolute;
      z-index: 100000;
      margin-top: calc(6px * var(--inv, 1));
      padding: calc(2px * var(--inv, 1)) calc(6px * var(--inv, 1));
      border-radius: calc(4px * var(--inv, 1));
      background: rgba(0, 0, 0, 0.8);
      color: #fff;
      font: calc(11px * var(--inv, 1)) sans-serif;
      white-space: nowrap;
      pointer-events: none;
    }
    .box {
      position: absolute;
      box-sizing: border-box;
      /* Clean view: only the selected layer shows its box; others show a hint on hover. */
      border: calc(1px * var(--inv, 1)) solid transparent;
      cursor: move;
      transform-origin: center center;
    }
    .box:hover {
      border-color: color-mix(in srgb, var(--lc-accent) 60%, transparent);
    }
    .box.locked {
      cursor: default;
      border-style: dotted;
    }
    /* Locked layers let clicks through to the layers under them (select them in the list). */
    .box.locked:not(.selected) {
      pointer-events: none;
    }
    .box.multi {
      border: calc(2px * var(--inv, 1)) dashed var(--lc-accent);
    }
    .box.selected {
      border: calc(2px * var(--inv, 1)) solid var(--lc-accent);
    }
    .handle,
    .rotate,
    .tag {
      scale: var(--inv, 1);
    }
    /* Touch screens: bigger handles to grab (the workspace sets --lc-touch). */
    .handle,
    .rotate {
      scale: calc(var(--inv, 1) * var(--lc-touch, 1));
    }
    .handle {
      position: absolute;
      width: 10px;
      height: 10px;
      background: var(--card-background-color, #fff);
      border: 2px solid var(--lc-accent);
      box-sizing: border-box;
      border-radius: 2px;
    }
    .handle.nw { left: -6px; top: -6px; cursor: nwse-resize; transform-origin: 100% 100%; }
    .handle.n { left: calc(50% - 5px); top: -6px; cursor: ns-resize; transform-origin: 50% 100%; }
    .handle.ne { right: -6px; top: -6px; cursor: nesw-resize; transform-origin: 0 100%; }
    .handle.e { right: -6px; top: calc(50% - 5px); cursor: ew-resize; transform-origin: 0 50%; }
    .handle.se { right: -6px; bottom: -6px; cursor: nwse-resize; transform-origin: 0 0; }
    .handle.s { left: calc(50% - 5px); bottom: -6px; cursor: ns-resize; transform-origin: 50% 0; }
    .handle.sw { left: -6px; bottom: -6px; cursor: nesw-resize; transform-origin: 100% 0; }
    .handle.w { left: -6px; top: calc(50% - 5px); cursor: ew-resize; transform-origin: 100% 50%; }
    .rotate {
      position: absolute;
      left: calc(50% - 6px);
      top: -30px;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      border: 2px solid var(--lc-accent);
      background: var(--card-background-color, #fff);
      box-sizing: border-box;
      cursor: grab;
      transform-origin: 50% 100%;
    }
    .rotate::after {
      content: "";
      position: absolute;
      left: 3px;
      top: 10px;
      width: 2px;
      height: 16px;
      background: var(--lc-accent);
    }
    .tag {
      position: absolute;
      left: -2px;
      bottom: 100%;
      margin-bottom: 2px;
      font-size: 11px;
      padding: 1px 6px;
      border-radius: 4px;
      background: var(--lc-accent);
      color: var(--text-primary-color, #fff);
      white-space: nowrap;
      pointer-events: none;
      transform-origin: 0 100%;
      font-family: var(--ha-font-family-body, sans-serif);
    }
    .gear {
      position: absolute;
      right: 4px;
      top: 4px;
      z-index: 3;
      scale: var(--inv, 1);
      transform-origin: 100% 0;
      width: 26px;
      height: 26px;
      border-radius: 50%;
      border: none;
      background: var(--lc-accent);
      color: #fff;
      font-size: 15px;
      line-height: 26px;
      padding: 0;
      cursor: pointer;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
    }
    .tx-outline,
    .grad-line {
      position: absolute;
      left: 0;
      top: 0;
      overflow: visible;
      pointer-events: none;
    }
    .tx-outline polygon {
      fill: none;
      stroke: var(--lc-accent);
      stroke-width: calc(1.5px * var(--inv, 1));
      stroke-dasharray: calc(5px * var(--inv, 1));
    }
    .txh,
    .croph,
    .gend,
    .gstop {
      position: absolute;
      box-sizing: border-box;
      translate: -50% -50%;
      scale: var(--inv, 1);
      z-index: 2;
    }
    .txh {
      width: 12px;
      height: 12px;
      background: #fff;
      border: 2px solid var(--lc-accent);
    }
    .txh.corner {
      cursor: crosshair;
    }
    .txh.slant {
      border-radius: 50%;
      background: var(--lc-accent);
    }
    .txh.slant.n,
    .txh.slant.s {
      cursor: ew-resize;
    }
    .txh.slant.e,
    .txh.slant.w {
      cursor: ns-resize;
    }
    .dim {
      position: absolute;
      background: rgba(0, 0, 0, 0.45);
      pointer-events: none;
    }
    .crop-frame {
      position: absolute;
      box-sizing: border-box;
      border: calc(1.5px * var(--inv, 1)) dashed #fff;
      outline: calc(1px * var(--inv, 1)) solid rgba(0, 0, 0, 0.5);
      pointer-events: none;
    }
    .croph {
      background: #fff;
      border: 1px solid #000;
    }
    .croph.h {
      width: 28px;
      height: 6px;
      cursor: ns-resize;
    }
    .croph.v {
      width: 6px;
      height: 28px;
      cursor: ew-resize;
    }
    .card-grad {
      position: absolute;
      left: 0;
      top: 0;
      z-index: 9999;
      pointer-events: none;
    }
    .card-grad > * {
      pointer-events: auto;
    }
    .card-grad > svg {
      pointer-events: none;
    }
    .grad-line circle {
      fill: none;
      stroke: #fff;
      stroke-width: calc(2px * var(--inv, 1));
    }
    .grad-line circle.shadow {
      stroke: rgba(0, 0, 0, 0.6);
      stroke-width: calc(4px * var(--inv, 1));
    }
    .grad-line circle.hit {
      stroke: transparent;
      stroke-width: calc(14px * var(--inv, 1));
      pointer-events: stroke;
      cursor: copy;
    }
    .grad-line line {
      stroke: #fff;
      stroke-width: calc(2px * var(--inv, 1));
    }
    .grad-line line.shadow {
      stroke: rgba(0, 0, 0, 0.6);
      stroke-width: calc(4px * var(--inv, 1));
    }
    .grad-line line.hit {
      stroke: transparent;
      stroke-width: calc(14px * var(--inv, 1));
      pointer-events: stroke;
      cursor: copy;
    }
    .gend {
      width: 14px;
      height: 14px;
      border-radius: 50%;
      border: 2px solid #fff;
      background: rgba(0, 0, 0, 0.5);
      cursor: grab;
    }
    .gstop {
      width: 16px;
      height: 16px;
      border-radius: 3px;
      border: 2px solid #fff;
      box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.6);
      cursor: ew-resize;
    }
    .gstop.removing {
      opacity: 0.35;
    }
    .guide {
      position: absolute;
      background: #ff4081;
      pointer-events: none;
    }
    .guide.v { top: 0; bottom: 0; width: calc(1px * var(--inv, 1)); }
    .guide.h { left: 0; right: 0; height: calc(1px * var(--inv, 1)); }
  `,customElements.get("layer-card-overlay")||customElements.define("layer-card-overlay",ko);class So extends ce{constructor(){super(...arguments),this.url="",this.fit="cover no-repeat",this.position="center",this.under="transparent",this._shown="",this._next="",this._fading=!1,this._loading=""}willUpdate(e){if(!e.has("url")||this.url===this._shown||this.url===this._loading)return;if(!this._shown)return void(this._shown=this.url);const t=this.url;this._loading=t;const i=new Image,s=()=>{this._loading===t&&(this._loading="",this._next=t,this._fading=!1,requestAnimationFrame(()=>requestAnimationFrame(()=>this._fading=!0)),window.setTimeout(()=>{this._next===t&&(this._shown=t,this._next="",this._fading=!1)},1100))};i.onload=s,i.onerror=s,i.src=t}_bg(e){return`background: url("${e.replace(/"/g,"%22")}") ${this.position} / ${this.fit}, ${this.under}`}render(){return W`<div class="pic" style=${this._bg(this._shown)}></div>
      ${this._next?W`<div class="pic next ${this._fading?"in":""}" style=${this._bg(this._next)}></div>`:""}`}}So.properties={url:{},fit:{},position:{},under:{},_shown:{state:!0},_next:{state:!0},_fading:{state:!0}},So.styles=a`
    :host {
      display: block;
      position: absolute;
      inset: 0;
      pointer-events: none;
      overflow: hidden;
      border-radius: inherit;
    }
    .pic {
      position: absolute;
      inset: 0;
    }
    .next {
      opacity: 0;
      transition: opacity 1s ease;
    }
    .next.in {
      opacity: 1;
    }
  `,customElements.get("layer-card-bg")||customElements.define("layer-card-bg",So);let Mo,Eo=!1,Co=0;const Lo=Element.prototype.getBoundingClientRect,Ao=Element.prototype.getClientRects;function To(e,t){const i=e.map(e=>e.style.getPropertyValue("transform")),s=e.map(e=>e.style.getPropertyPriority("transform"));Co++;try{for(const t of e)t.style.setProperty("transform","none","important");return t()}finally{e.forEach((e,t)=>{i[t]?e.style.setProperty("transform",i[t],s[t]):e.style.removeProperty("transform")}),Co--}}function No(e,t){const i=getComputedStyle(e),s=i.transform;if(!s||"none"===s)return new DOMMatrix;const o=new DOMMatrix(s),a=To(t,()=>Lo.call(e)),n=e.offsetWidth?a.width/e.offsetWidth:1,[r,l]=i.transformOrigin.split(" ").map(e=>parseFloat(e)||0),c=a.left+r*n,d=a.top+l*n;return(new DOMMatrix).translate(c,d).scale(n).multiply(o).scale(1/n).translate(-c,-d)}function zo(e,t,i){if(!Mo)return;const s=Mo.inverse.transformPoint(new DOMPoint(t,i)),o=s.x/(s.w||1),a=s.y/(s.w||1),n=o-t,r=a-i,l=e;for(const[t,i]of[["clientX",o],["clientY",a],["x",o],["y",a],["pageX",l.pageX+n],["pageY",l.pageY+r]])Object.defineProperty(e,t,{value:i,configurable:!0})}function Po(e){if(Mo=void 0,e.button>0)return;const t=e.composedPath();if(t.some(e=>e instanceof HTMLElement&&("LAYER-CARD-OVERLAY"===e.tagName||e.classList?.contains("tap"))))return;const i=function(e){const t=[];for(const i of e)i instanceof HTMLElement&&i.classList.contains("tf")&&t.unshift(i);return t}(t);if(!i.length)return;let s=new DOMMatrix;for(const e of i)s=s.multiply(No(e,i));s.isIdentity||(Mo={chain:i,inverse:s.inverse(),pointerId:e.pointerId},zo(e,e.clientX,e.clientY))}function Oo(e){Mo&&("pointerId"in e&&e.pointerId!==Mo.pointerId||zo(e,e.clientX,e.clientY))}function Ro(e){if(!Mo)return;if("pointerId"in e&&e.pointerId!==Mo.pointerId)return;zo(e,e.clientX,e.clientY);const t=Mo;setTimeout(()=>{Mo===t&&(Mo=void 0)},0)}function jo(e,t){let i=e;for(;i;){if(t.includes(i))return!0;i=i.assignedSlot??i.parentNode??i.host??null}return!1}const Bo=e=>`url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}")`;const Fo=new Map,Do=new Map;function Io(e){const t=new Uint8Array(e);let i="";for(let e=0;e<t.length;e+=32768)i+=String.fromCharCode(...t.subarray(e,e+32768));return btoa(i)}async function qo(e){const t=await fetch(`https://fonts.googleapis.com/css2?family=${encodeURIComponent(e).replace(/%20/g,"+")}:wght@400;700&display=swap`).then(t=>t.ok?t:fetch(`https://fonts.googleapis.com/css2?family=${encodeURIComponent(e).replace(/%20/g,"+")}&display=swap`)),i=await t.text(),s=i.split(/(?=\/\*)/).filter(e=>/\/\*\s*latin\s*\*\//.test(e));let o="";for(const e of s.length?s:[i]){const t=/url\((https:[^)]+)\)/.exec(e);if(!t)continue;const i=await(await fetch(t[1])).arrayBuffer();o+=e.replace(t[1],`data:font/woff2;base64,${Io(i)}`)}return o}const Wo=2;class Ho{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}}class Uo extends Ho{constructor(e){if(super(e),this.it=J,e.type!==Wo)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===J||null==e)return this._t=void 0,this.it=e;if(e===U)return e;if("string"!=typeof e)throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.it)return this._t;this.it=e;const t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}}Uo.directiveName="unsafeHTML",Uo.resultType=1;const Jo=(e=>(...t)=>({_$litDirective$:e,values:t}))(Uo);function Vo(e,t){const i=e.vw/e.pw,s=Math.min(e.vw/e.cw,e.vh/e.ch);return{min:Math.min(s,i*(t?.min_zoom??100)/100),max:Math.max(s,i*(t?.max_zoom??400)/100),fit:s,one:i}}function Yo(e,t,i){const{min:s,max:o}=Vo(t,i),a=Math.min(o,Math.max(s,e.s)),n=t.cw*a,r=t.ch*a;return{s:a,x:n<=t.vw?(t.vw-n)/2:Math.min(0,Math.max(t.vw-n,e.x)),y:r<=t.vh?(t.vh-r)/2:Math.min(0,Math.max(t.vh-r,e.y))}}function Go(e,t){const{fit:i,one:s}=Vo(e,t),o="center"===t?.start?s:i;return Yo({s:o,x:(e.vw-e.cw*o)/2,y:(e.vh-e.ch*o)/2},e,t)}function Ko(e,t,i,s,o,a){const n=e.s*t;return Yo({s:n,x:i-(i-e.x)/e.s*n,y:s-(s-e.y)/e.s*n},o,a)}function Xo(e){return[`font-size:${Number(e.size??24)}px`,`font-weight:${e.weight??400}`,e.font?`font-family:${e.font}`:"",e.color?`color:${e.color}`:"",`text-align:${e.align??"left"}`,"justify-content:"+("center"===e.align?"center":"right"===e.align?"flex-end":"flex-start"),"align-items:"+("middle"===e.valign?"center":"bottom"===e.valign?"flex-end":"flex-start"),e.line_height?`line-height:${e.line_height}`:"",e.letter_spacing?`letter-spacing:${e.letter_spacing}px`:"",e.transform?`text-transform:${e.transform}`:"",e.padding?`padding:${e.padding}px;box-sizing:border-box`:""].filter(Boolean).join(";")}const Zo="1.2.2";function Qo(e){if(!e||"object"!=typeof e)throw new Error("Invalid configuration");const t=e;if(!Array.isArray(t.layers))throw new Error("layer-card needs a `layers` list");return t.layers.forEach((e,t)=>{if(!e||"object"!=typeof e)throw new Error(`Layer ${t+1} is not an object`);if(e.shape){if("object"!=typeof e.shape||!e.shape.type)throw new Error(`Layer ${t+1}: \`shape\` needs a \`type\``)}else if(e.folder||e.share||e.adjust||e.text||e.picture||e.video||e.control);else if(!e.card||"object"!=typeof e.card||!e.card.type)throw new Error(`Layer ${t+1}${e.name?` (${e.name})`:""} needs a \`card\` with a \`type\`, or a \`shape\``);if(e.overrides&&!Array.isArray(e.overrides))throw new Error(`Layer ${t+1}: \`overrides\` must be a list`);if(e.visibility&&!Array.isArray(e.visibility))throw new Error(`Layer ${t+1}: \`visibility\` must be a list`)}),Gt(t.aspect_ratio),Yt(t.height),t}let ea=0;function ta(e){return!!(Number(e.rotation)||Number(e.skew_x)||Number(e.skew_y)||Array.isArray(e.warp)&&e.warp.some(e=>Number(e)))}class ia extends ce{constructor(){super(...arguments),this.preview=!1,this.expanded=!1,this._scene=null,this._views=[],this._viewKey="",this._slots=[],this._media=[],this._matcher=e=>window.matchMedia(e).matches,this._editing=!1,this._inEditor=!1,this._selected=-1,this._multi=[],this._rects=[],this._scale=1,this._canvasH=0,this._layoutW=0,this._offsetX=0,this._expandBaseW=0,this._offsetY=0,this._zoom=0,this._panX=0,this._panY=0,this._fit=1,this._fxPrefix="lc-fx"+ ++ea,this._configJson="",this._editorOpen=!1,this._showAll=nt().showAll,this._offscreen=!1,this._onTemplate=()=>{this._config&&this._recompute(!1)},this._onVisibility=()=>this._setOffscreen("hidden"===document.visibilityState||this._outOfView),this._outOfView=!1,this._onVideoBlocked=e=>{e.stopPropagation();const t=!!e.detail?.blocked,i=this.renderRoot;for(const s of e.composedPath())s instanceof HTMLElement&&s.getRootNode()===i&&("LAYER-CARD-VIDEO"===s.tagName||s.classList.contains("layer"))&&s.classList.toggle("lc-raise",t&&!this._editing)},this._onBusSelect=e=>{this._editing&&(this._selected=e.detail)},this._onBusMulti=e=>{this._editing&&(this._multi=e.detail??[])},this._onOverlayMulti=e=>{e.stopPropagation();const t=e.detail;this._multi=t,nt().multi=t,rt("multi",t)},this._onBusState=()=>{this.preview&&this._config?.scenes?.length&&(nt().scene||void 0)!==(this._scene??void 0)&&this._recompute(!0);const e=nt().active>0;if(e!==this._editorOpen&&(this._editorOpen=e,this._config?.layers.some(e=>Yi(e))&&this.requestUpdate()),nt().showAll!==this._showAll){this._showAll=nt().showAll;for(const e of this._slots)e.el&&(e.el.preview=this._childPreview());this.expanded&&this._recompute(!0)}if(this.expanded){const e=nt();if(0===e.active)return void Bt?.close();if(e.configJson&&e.configJson!==this._configJson)try{this.setConfig(JSON.parse(e.configJson))}catch{}}this._checkEditing(),this._editing&&(this._measureEdit(),this.requestUpdate())},this._layout=()=>{const e=this._config;if(!e)return;const t=this._design(),i=this.clientWidth;let s=0,o=1,a=0,n=0;if(this.expanded){const e=this.clientHeight||this._availHeight(),r=48,l=!!(t&&t.width>0&&t.height>0);s=l?t.width:this._wantedWidth()||this._expandBaseW||nt().canvas.width||i-2*r,this._expandBaseW||(this._expandBaseW=s);const c=l?St(t):this._canvasH;let d=Math.min((i-2*r)/s,c>0?(e-2*r)/c:1/0);(!isFinite(d)||d<=0)&&(d=1),this._fit=d,o=this._zoom>0?this._zoom:d,a=(i-s*o)/2+this._panX,n=Math.max(r/2,(e-c*o)/2)+this._panY}else if(t&&t.width>0&&t.height>0){s=t.width;const n=this._moveMode(),r=ft({width:kt(t),height:St(t)},i,this._availHeight(),e.fit??"width");if("map"===n&&i>0){const s={w:i,h:Math.round(St(t)*r)};s.w===this._vp.w&&s.h===this._vp.h||(this._vp=s);const n=this._mapBox();n&&(this._mapView=this._mapView&&this._mapTouched?Yo(this._mapView,n,e.map):Go(n,e.map)),o=this._mapView?.s??r,a=0}else if("horizontal"===n&&i>0){o=r,a=0;const e={w:i,h:Math.round(t.height*r)};e.w===this._vp.w&&e.h===this._vp.h||(this._vp=e)}else o=ft({width:t.width,height:St(t)},i,this._availHeight(),e.fit??"width"),a=Math.max(0,(i-t.width*o)/2)}else if(this._inEditor){const e=this._wantedWidth();e&&i&&(s=e,o=Math.min(1,i/e))}if(s!==this._layoutW&&(this._layoutW=s),Math.abs(o-this._scale)>5e-4&&(this._scale=o),Math.abs(a-this._offsetX)>.5&&(this._offsetX=a),Math.abs(n-this._offsetY)>.5&&(this._offsetY=n),this.expanded&&Math.abs(o-this._lastZoomSent)>5e-4&&(this._lastZoomSent=o,this.dispatchEvent(new CustomEvent("lc-zoom",{detail:{scale:o,fit:0===this._zoom}}))),this.expanded){const e=`${o.toFixed(4)}|${Math.round(a)}|${Math.round(n)}|${i}|${this.clientHeight}|${this._canvasH}`;e!==this._lastViewSent&&(this._lastViewSent=e,this.dispatchEvent(new CustomEvent("lc-view")))}const r=this.renderRoot?.querySelector(".canvas");r&&r.clientHeight!==this._canvasH&&(this._canvasH=r.clientHeight)},this._lastZoomSent=0,this._lastViewSent="",this._vp={w:0,h:0},this._roFrame=0,this._mapTouched=!1,this._hPage=0,this._vPage=0,this._onHScroll=e=>{const t=e.currentTarget,i=this._vp.w||t.clientWidth,s=i?Math.round(t.scrollLeft/i):0;s!==this._hPage&&(this._hPage=s),this.renderRoot?.querySelectorAll(".dots span").forEach((e,t)=>e.classList.toggle("on",t===s)),this._applyPins()},this._onOverlayPatch=e=>{e.stopPropagation();let t=e.detail;if(!this._config)return;if(-1===t.index)return this._config={...this._config,...t.patch},this._configJson=JSON.stringify(this._config),nt().configJson=this._configJson,this._recompute(!0),void rt("patch",t);const i=this._layoutId(),s=this.preview&&nt().scene||void 0;if(s){const e=this._config.layers;t={...t,patch:xt(e[t.index],t.patch,s),more:t.more?.map(t=>({index:t.index,patch:xt(e[t.index],t.patch,s)}))}}else if(i){const e=this._config.layers;t={...t,patch:bt(e[t.index],t.patch,i),more:t.more?.map(t=>({index:t.index,patch:bt(e[t.index],t.patch,i)}))}}const o=[{index:t.index,patch:t.patch},...t.more??[]].filter(e=>Object.keys(e.patch).length&&this._config.layers[e.index]);if(o.length){const e=[...this._config.layers];for(const t of o)e[t.index]={...e[t.index],...t.patch};this._config={...this._config,layers:e},this._configJson=JSON.stringify(this._config),nt().configJson=this._configJson,this._recompute(!0)}rt("patch",t)},this._onOverlayDbl=e=>{const t=this._selected,i=this._config?.layers[t];if(!i?.text||!this.expanded)return;const s=this.renderRoot?.querySelector(`.layer[data-layer="${t}"]:not(.ghost)`),o=s?.getBoundingClientRect();!o||e.clientX<o.left-4||e.clientX>o.right+4||e.clientY<o.top-4||e.clientY>o.bottom+4||(e.stopPropagation(),this._startTextEdit(t,!1))},this._typing=-1,this._onTextRequest=e=>{const t=e.detail;this.expanded&&requestAnimationFrame(()=>this._startTextEdit(t.index,!!t.selectAll))},this._onTextEnd=()=>{this._typing<0||(this._typing=-1,this.renderRoot?.querySelectorAll(".text.typing").forEach(e=>e.classList.remove("typing")))},this._onOverlaySelect=e=>{e.stopPropagation();const t=e.detail;this._selected=t,nt().selected=t,rt("select",t)},this._pinFrame=0,this._scrollers=new Set,this._onScroll=()=>{this._pinFrame||(this._pinFrame=requestAnimationFrame(()=>{this._pinFrame=0,this._vertical(),this._applyPins()}))},this._shownPics=new Map,this._onPicture=()=>{this._recompute(!1),this.requestUpdate()},this._size={w:0,h:0},this._editMode=!1,this._checkEditMode=()=>{const e=!this.preview&&new URLSearchParams(window.location.search).has("edit");e!==this._editMode&&(this._editMode=e)},this._scaleRo=new ResizeObserver(e=>{for(const t of e){const e=t.target,i=e.querySelector(":scope > .scale-box, :scope > .clip > .scale-box"),s=Number(e.dataset.bw),o=Number(e.dataset.bh);i&&s&&o&&(i.style.transform=`scale(${e.clientWidth/s}, ${e.clientHeight/o})`)}}),this._local=new Map,this._onLocalAction=e=>{e.stopPropagation(),this._editing||this.runLocalAction(e.detail)},this._clipping=-1,this._clipBoxes=new Map,this._sizes=new Map,this._folderBoxes=new Map,this._folderRo=new ResizeObserver(()=>this._measureFolders()),this._warpRo=new ResizeObserver(e=>{let t=!1;for(const i of e){const e=i.target,s=Number(e.dataset.layer),o=e.offsetWidth,a=e.offsetHeight,n=this._sizes.get(s);n&&n.w===o&&n.h===a||(this._sizes.set(s,{w:o,h:a}),t=!0)}t&&this.requestUpdate()})}static getConfigElement(){return document.createElement("layer-card-editor")}static getStubConfig(){return{aspect_ratio:"16:9",layers:[{name:"Background",card:{type:"markdown",content:" "},x:0,y:0,width:100,height:100},{name:"Clock",card:{type:"clock"},x:5,y:10,width:40,height:"auto",background:"transparent",shadow:{x:0,y:4,blur:12,color:"rgba(0,0,0,0.4)"}}]}}setConfig(e){const t=Qo(e);this._config=t,this._configJson=JSON.stringify(t),this._deps=this._collectDeps(t),this._checkEditing(),this._syncSlots(),this._listenMedia(),this._recompute(!0)}set hass(e){const t=this._hass;this._hass=e,this._inEditor&&!this.expanded&&Bt?.open&&function(e){e&&(Ft&&(Ft.hass=e),Dt&&(Dt.hass=e))}(e),this._slots.forEach((t,i)=>{t.el&&!1!==this._views[i]?.visible&&(t.el.hass=e)}),this._depsChanged(t,e)&&this._recompute(!1)}get configJson(){return this._configJson}_collectDeps(e){const t=new Set;for(const i of e.layers){if(!at(i.visibility,t))return;for(const e of i.overrides??[]){if(!at(e.conditions,t))return;for(const i of Object.values(e.set??{}))Zt(i)&&t.add(i.entity)}for(const e of Kt){const s=i[e];Zt(s)&&t.add(s.entity)}ai(i.text?.content,t),ai(i.picture?.url,t),ai(i.background_image?.url,t),ai(i.video?.url,t),ai(i.background_video?.url,t);for(const e of[i.picture?.fade_with,i.video?.entity,i.background_video?.entity,i.control?.entity])e&&t.add(e);for(const e of[...i.video?.play_when??[],...i.background_video?.play_when??[],...i.animation?.when??[]])for(const i of[e.entity,e.entity_id])"string"==typeof i&&t.add(i)}return ai(e.background_image?.url,t),ai(e.background_video?.url,t),e.background_video?.entity&&t.add(e.background_video.entity),[...t]}_depsChanged(e,t){if(!e||!this._deps||e.user!==t.user)return!0;for(const i of this._deps)if(e.states[i]!==t.states[i])return!0;return!1}get hass(){return this._hass}getCardSize(){const e=this._config?.height;return"string"==typeof e&&e.endsWith("px")?Math.max(1,Math.ceil(parseFloat(e)/50)):6}getGridOptions(){return{columns:12,rows:"auto",min_columns:3}}_childPreview(){return this.preview&&nt().showAll}_camerasPaused(){return this._offscreen||this._editorOpen&&!0===this._config?.layers.some(e=>Yi(e)&&!0!==e.live_in_editor)}_setOffscreen(e){e!==this._offscreen&&(this._offscreen=e,this._config?.layers.some(e=>Yi(e))&&this.requestUpdate())}connectedCallback(){super.connectedCallback(),this.addEventListener("lc-video-blocked",this._onVideoBlocked),this.addEventListener("lc-local-action",this._onLocalAction),this._mapOff??=function(e){const t={pts:new Map,moved:!1,lastTap:-1/0,lastX:0,lastY:0};let i=-1/0;const s=t=>{const i=e.viewport()?.getBoundingClientRect();return{x:t.clientX-(i?.left??0),y:t.clientY-(i?.top??0)}},o=t=>{const i=e.viewport();return!!i&&t.composedPath().includes(i)&&!t.composedPath().some(e=>e instanceof HTMLElement&&e.classList?.contains("map-ui"))},a=()=>{const i=[...t.pts.values()],s=e.get();if(i.length>=2){const e=Math.hypot(i[0].x-i[1].x,i[0].y-i[1].y)||1;t.start={v:s,x:0,y:0,d:e,cx:(i[0].x+i[1].x)/2,cy:(i[0].y+i[1].y)/2}}else t.start=1===i.length?{v:s,x:i[0].x,y:i[0].y,d:0,cx:0,cy:0}:void 0},n=i=>{e.box()&&o(i)&&("mouse"!==i.pointerType||0===i.button)&&(t.pts.set(i.pointerId,s(i)),1===t.pts.size&&(t.moved=!1),a(),t.pts.size>=2&&(t.moved=!0,e.cancelTap()))},r=i=>{if(!t.pts.has(i.pointerId)||!t.start)return;t.pts.set(i.pointerId,s(i));const o=e.box();if(!o)return;const a=[...t.pts.values()],n=t.start;if(a.length>=2&&n.d){const t=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1,s=(a[0].x+a[1].x)/2,r=(a[0].y+a[1].y)/2,l=n.v.s*(t/n.d),c=(n.cx-n.v.x)/n.v.s,d=(n.cy-n.v.y)/n.v.s;return e.set(Yo({s:l,x:s-c*l,y:r-d*l},o,e.cfg())),void i.preventDefault()}const r=a[0].x-n.x,l=a[0].y-n.y;if(t.moved||!(Math.hypot(r,l)<8)){if(!t.moved){t.moved=!0,e.cancelTap();try{e.el.setPointerCapture(i.pointerId)}catch{}}e.set(Yo({s:n.v.s,x:n.v.x+r,y:n.v.y+l},o,e.cfg())),i.preventDefault()}},l=o=>{if(!t.pts.has(o.pointerId))return;const n=s(o);if(t.pts.delete(o.pointerId),t.moved)o.stopPropagation(),i=performance.now();else if(0===t.pts.size){const i=o.composedPath().some(e=>e instanceof HTMLElement&&(e.classList?.contains("tap")||"LAYER-CARD-CONTROL"===e.tagName)),s=performance.now();if(!i&&s-t.lastTap<300&&Math.hypot(n.x-t.lastX,n.y-t.lastY)<30){t.lastTap=0;const i=e.box(),s=e.cfg()?.double_tap??"zoom";if(i&&"none"!==s){const t=e.get(),{max:o}=Vo(i,e.cfg());"reset"===s||t.s>=.98*o?e.set(Go(i,e.cfg()),!0):e.set(Ko(t,2,n.x,n.y,i,e.cfg()),!0)}}else t.lastTap=s,t.lastX=n.x,t.lastY=n.y}0===t.pts.size?(t.start=void 0,e.idle()):a()},c=e=>{performance.now()-i<400&&(e.stopPropagation(),e.preventDefault())},d=t=>{if(!t.ctrlKey||!o(t))return;const i=e.box();if(!i)return;t.preventDefault();const a=s(t);e.set(Ko(e.get(),Math.exp(.01*-t.deltaY),a.x,a.y,i,e.cfg())),e.idle()},h=e.el;return h.addEventListener("pointerdown",n,!0),h.addEventListener("pointermove",r,!0),h.addEventListener("pointerup",l,!0),h.addEventListener("pointercancel",l,!0),h.addEventListener("click",c,!0),h.addEventListener("wheel",d,{passive:!1,capture:!0}),()=>{h.removeEventListener("pointerdown",n,!0),h.removeEventListener("pointermove",r,!0),h.removeEventListener("pointerup",l,!0),h.removeEventListener("pointercancel",l,!0),h.removeEventListener("click",c,!0),h.removeEventListener("wheel",d,!0)}}({el:this,viewport:()=>"map"===this._moveMode()?this.renderRoot?.querySelector("ha-card"):null,box:()=>"map"===this._moveMode()?this._mapBox():void 0,cfg:()=>this._config?.map,get:()=>this._mapView??{s:this._scale||1,x:0,y:0},set:(e,t)=>this._setMapView(e,t),cancelTap:()=>{const e=this._tapState;e?.timer&&window.clearTimeout(e.timer),e?.pending&&window.clearTimeout(e.pending),this._tapState=void 0},idle:()=>this._mapIdle()}),this._editorOpen=nt().active>0,this._io||"undefined"==typeof IntersectionObserver||(this._io=new IntersectionObserver(([e])=>{this._outOfView=!e.isIntersecting,this._onVisibility()}),this._io.observe(this)),document.addEventListener("visibilitychange",this._onVisibility),window.addEventListener("resize",this._layout),this._hostRo||(this._hostRo=new ResizeObserver(()=>{cancelAnimationFrame(this._roFrame),this._roFrame=requestAnimationFrame(()=>this._layout())}),this._hostRo.observe(this)),this._checkEditMode(),window.addEventListener("location-changed",this._checkEditMode),window.addEventListener("popstate",this._checkEditMode),window.addEventListener(Ze,this._onTemplate),this._listenMedia();const e=nt();this.preview||e.cards.add(this),e.addEventListener("select",this._onBusSelect),e.addEventListener("multi",this._onBusMulti),e.addEventListener("state",this._onBusState),e.addEventListener("edit-text-request",this._onTextRequest),e.addEventListener("edit-text-end",this._onTextEnd),this._checkEditing()}disconnectedCallback(){super.disconnectedCallback(),this._mapOff?.(),this._mapOff=void 0,window.clearTimeout(this._springTimer),window.clearTimeout(this._snapTimer),this._unlistenScroll(),window.clearInterval(this._picTimer),this._picTimer=void 0,this._io?.disconnect(),this._io=void 0,document.removeEventListener("visibilitychange",this._onVisibility),window.removeEventListener("resize",this._layout),this._hostRo?.disconnect(),this._hostRo=void 0,window.removeEventListener("location-changed",this._checkEditMode),window.removeEventListener("popstate",this._checkEditMode),window.removeEventListener(Ze,this._onTemplate),this._sizeRo?.disconnect(),this._sizeRo=void 0,this._unlistenMedia();const e=nt();e.cards.delete(this),e.removeEventListener("select",this._onBusSelect),e.removeEventListener("multi",this._onBusMulti),e.removeEventListener("state",this._onBusState),e.removeEventListener("edit-text-request",this._onTextRequest),e.removeEventListener("edit-text-end",this._onTextEnd),this._stopEditTimer(),this._pageDefs?.remove(),this._pageDefs=void 0}_checkEditing(){const e=nt(),t=!!this.preview&&e.active>0&&!!this._config&&e.configJson===this._configJson;t!==this._inEditor&&(this._inEditor=t,this._layout());const i=t&&this.expanded;i!==this._editing&&(this._editing=i,i?(this._selected=e.selected,this._multi=e.multi,this._editTimer=window.setInterval(()=>this._measureEdit(),1e3)):this._stopEditTimer(),this._layout())}_stopEditTimer(){this._editTimer&&window.clearInterval(this._editTimer),this._editTimer=void 0}_wantedWidth(){const e=nt();return"custom"===e.widthMode?Math.max(100,e.customWidth):"auto"===e.widthMode?e.dashWidth:0}_availHeight(){const e=parseFloat(getComputedStyle(this).getPropertyValue("--header-height"))||56;return window.innerHeight-e-16}_moveMode(){const e=this._config;if(!e||this.expanded||this._inEditor||this._editing)return;const t=this._design();if(!t||!(t.width>0&&t.height>0))return;const i=e.movement??((t.pages??1)>1?"vertical":void 0);return"horizontal"===i?(t.pages_across??1)>1?"horizontal":void 0:"vertical"===i?(t.pages??1)>1?"vertical":void 0:"map"===i?"map":void 0}_mapBox(){const e=this._design();if(e&&this._vp.w&&this._vp.h)return{vw:this._vp.w,vh:this._vp.h,cw:e.width,ch:e.height,pw:kt(e),ph:St(e)}}_setMapView(e,t=!1){this._mapView=e,this._mapTouched=!0,this._scale=e.s,window.clearTimeout(this._springTimer),this._applyMap(t)}_applyMap(e=!1){const t=this._mapView,i=this.renderRoot?.querySelector(".scaler");if(!t||!i)return;i.style.transition=e?"transform 0.35s ease":"",i.style.transform=`translate(${t.x}px, ${t.y}px) scale(${t.s})`,e&&window.setTimeout(()=>i.style.transition="",400);const s=this._mapBox(),o=this.renderRoot?.querySelector(".mm-view");if(o&&s){const e=Math.max(0,-t.x/t.s/s.cw),i=Math.max(0,-t.y/t.s/s.ch);o.style.left=100*e+"%",o.style.top=100*i+"%",o.style.width=100*Math.min(1-e,s.vw/t.s/s.cw)+"%",o.style.height=100*Math.min(1-i,s.vh/t.s/s.ch)+"%"}const a=this.renderRoot?.querySelector(".map-reset");if(a&&s){const e=Go(s,this._config?.map);a.classList.toggle("off",Math.abs(e.s-t.s)<.001&&Math.abs(e.x-t.x)<1&&Math.abs(e.y-t.y)<1)}this._applyPins()}_mapIdle(){window.clearTimeout(this._springTimer);const e=Number(this._config?.map?.spring_back)||0;e>0&&(this._springTimer=window.setTimeout(()=>this._mapReset(),1e3*e))}_mapReset(){const e=this._mapBox();e&&(this._setMapView(Go(e,this._config?.map),!0),this._mapTouched=!1)}_mapZoom(e){const t=this._mapBox();t&&this._mapView&&(this._setMapView(Ko(this._mapView,e,t.vw/2,t.vh/2,t,this._config?.map),!0),this._mapIdle())}_goHPage(e){const t=this.renderRoot?.querySelector(".hscroller");if(!t)return;const i=e*(this._vp.w||t.clientWidth);t.scrollTo({left:i,behavior:"smooth"}),window.setTimeout(()=>{Math.abs(t.scrollLeft-i)>2&&t.scrollTo({left:i})},700)}_vertical(){const e=this._config,t=this._design(),i=this.renderRoot?.querySelector(".canvas");if(!e||!t||!i||"vertical"!==this._moveMode())return;const s=t.pages??1,o=i.getBoundingClientRect(),a=o.height/s,n=parseFloat(getComputedStyle(this).getPropertyValue("--header-height"))||56,r=Math.max(0,Math.min(s-1,Math.round((n-o.top)/a)));this._vPage=r;const l=this.renderRoot?.querySelector(".dots");if(l){l.querySelectorAll("span").forEach((e,t)=>e.classList.toggle("on",t===r));const t=Math.max(0,n-o.top),i=Math.min(o.height,window.innerHeight-o.top),s=e.page_dots,a="top"===s?t+8:"bottom"===s?i-24:(t+i)/2;l.style.top=`${Math.max(0,Math.min(o.height-16,a))}px`}e.pages_snap&&(window.clearTimeout(this._snapTimer),this._snapTimer=window.setTimeout(()=>{const e=i.getBoundingClientRect();if(e.top>n+2||e.bottom<window.innerHeight-2)return;const t=Math.max(0,Math.min(s-1,Math.round((n-e.top)/(e.height/s))));Math.abs(e.top+t*(e.height/s)-n)>4&&this._scrollToPage(t+1)},180))}get viewInfo(){const e=this._design(),t=e&&e.width>0&&e.height>0?e.height:this._canvasH;return{scale:this._scale||1,offsetX:this._offsetX,offsetY:this._offsetY,viewW:this.clientWidth,viewH:this.clientHeight,canvasW:this._layoutW,canvasH:t}}zoomTo(e,t,i){if(!this.expanded)return;if(e<=0)return this._zoom=0,this._panX=0,this._panY=0,void this._layout();e=Math.min(32,Math.max(.05,e));const s=this._scale||1,o=this.clientWidth,a=this.clientHeight,n=t??o/2,r=i??a/2,l=(n-this._offsetX)/s,c=(r-this._offsetY)/s,d=this._design(),h=d&&d.width>0&&d.height>0?St(d):this._canvasH;this._zoom=e,this._panX=n-l*e-(o-this._layoutW*e)/2,this._panY=r-c*e-Math.max(24,(a-h*e)/2),this._layout()}remoteDrag(e,t=.5){return this._overlayEl()?.remoteDrag(e,t)??!1}_overlayEl(){return this.renderRoot?.querySelector("layer-card-overlay")}cancelDrag(){this._overlayEl()?.cancelDrag()}nudge(e,t=!1){this._overlayEl()?.nudge(e,t)}zoomBy(e,t,i){this.zoomTo((this._scale||1)*e,t,i)}panBy(e,t){this.expanded&&(0===this._zoom&&(this._zoom=this._scale),this._panX+=e,this._panY+=t,this._layout())}get zoom(){return this._scale}get fitZoom(){return this._fit}_measureEdit(){if(!this._editing)return;const e=this.renderRoot?.querySelector(".canvas");if(!e)return;this._layout();const t=this._config?.layers??[],i=Et(t),s={left:0,top:0,width:0,height:0},o=t.map((o,a)=>{if(o.folder){const e=this._folderBox(a);return e?{left:e.x,top:e.y,width:e.w,height:e.h}:s}const n=void 0!==o.parent?i.get(o.parent):void 0;if(void 0!==n&&t[n]?.share&&!o.share)return s;const r=this.renderRoot?.querySelector(`.layer[data-layer="${a}"]`);if(!r||"none"===r.style.display||!r.offsetParent)return s;let l=r.offsetLeft,c=r.offsetTop,d=r.offsetParent;for(;d&&d!==e&&d.classList.contains("layer");)l+=d.offsetLeft,c+=d.offsetTop,d=d.offsetParent;return{left:l,top:c,width:r.offsetWidth,height:r.offsetHeight}});JSON.stringify(o)!==JSON.stringify(this._rects)&&(this._rects=o);const a=nt(),n={width:e.clientWidth,height:e.clientHeight};JSON.stringify(a.rects)===JSON.stringify(o)&&JSON.stringify(a.canvas)===JSON.stringify(n)||(a.rects=o,a.canvas=n,rt("measured"))}_startTextEdit(e,t){const i=this.renderRoot?.querySelector(`.layer[data-layer="${e}"]:not(.ghost)`),s=i?.querySelector(".text");if(!i||!s)return;const o=i.getBoundingClientRect(),a=getComputedStyle(s),n=[`font-family:${a.fontFamily}`,`font-size:${a.fontSize}`,`font-weight:${a.fontWeight}`,`font-style:${a.fontStyle}`,`color:${a.color}`,`line-height:${a.lineHeight}`,`letter-spacing:${a.letterSpacing}`,`text-align:${a.textAlign}`,`text-transform:${a.textTransform}`,`padding:${a.padding}`,`white-space:${a.whiteSpace}`,`overflow-wrap:${a.overflowWrap}`,"justify-content:"+("center"===a.alignItems?"center":"flex-end"===a.alignItems?"flex-end":"flex-start"),`text-shadow:${a.textShadow}`].join(";"),r=Number(this._config?.layers[e]?.rotation)||0;this._typing=e,s.classList.add("typing"),rt("edit-text",{index:e,selectAll:t,cx:o.left+o.width/2,cy:o.top+o.height/2,w:s.offsetWidth,h:s.offsetHeight,scale:this._scale||1,rotation:Zt(r)?0:r,css:n})}_overlayLayers(){const e=this._layoutId(),t=this._sceneId();return(this._config?.layers??[]).map((i,s)=>{const o=wt(yt(i,e),t),a=Kt.filter(e=>Zt(o[e]));if(!a.length)return o;const n=this._views[s]?.settings??{},r={...o,_bound:a};for(const e of a)r[e]=n[e];return r})}_scrolled(){let e=window.scrollY||0,t=this,i=0;for(;t&&i++<200;){const i=t.parentElement??(t.getRootNode().host||null);i instanceof HTMLElement&&i.scrollTop>0&&(e+=i.scrollTop),t=i}return e}_listenScroll(){const e=new Set([window]);let t=this,i=0;for(;t&&i++<200;){const i=t.parentElement??(t.getRootNode().host||null);if(i instanceof HTMLElement){const t=getComputedStyle(i).overflowY;"auto"!==t&&"scroll"!==t&&"overlay"!==t||e.add(i)}t=i}for(const t of this._scrollers)e.has(t)||t.removeEventListener("scroll",this._onScroll);for(const t of e)this._scrollers.has(t)||t.addEventListener("scroll",this._onScroll,{passive:!0});this._scrollers=e}_unlistenScroll(){for(const e of this._scrollers)e.removeEventListener("scroll",this._onScroll);this._scrollers.clear()}_applyPins(){const e=this._config?.layers??[];if(!e.some(e=>e.pinned))return;const t=this._moveMode();if("map"===t||"horizontal"===t)return void this._applyPinsMoving(t);const i=this.expanded||this._editing||this._inEditor,s=this._scale||1,o=i?0:this._scrolled()/s,a=this.renderRoot?.querySelector(".canvas"),n=a?.clientHeight??0;e.forEach((e,t)=>{if(!e.pinned||e.folder)return;const i=Array.from(this.renderRoot?.querySelectorAll(`.layer[data-layer="${t}"]`)??[]),s=i.find(e=>!e.classList.contains("ghost"));if(!s)return;const a=s.offsetTop-(parseFloat(s.style.marginTop)||0),r=Math.max(0,n-(a+s.offsetHeight)),l=Math.min(o,r);for(const e of i)e.style.marginTop=l>0?`${l}px`:""})}_applyPinsMoving(e){const t=this._config?.layers??[],i=this._mapBox(),s=this._mapView,o="map"===e&&i?Go(i,this._config?.map):void 0,a=this.renderRoot?.querySelector(".hscroller"),n="horizontal"===e&&a?a.scrollLeft/(this._scale||1):0;t.forEach((t,i)=>{if(!t.pinned||t.folder)return;const a=Array.from(this.renderRoot?.querySelectorAll(`.layer[data-layer="${i}"]`)??[]);for(const t of a){if(t.style.marginTop="","horizontal"===e){t.style.translate=n?`${n}px 0px`:"";continue}if(!s||!o)continue;const i=t.offsetLeft+t.offsetWidth/2,a=t.offsetTop+t.offsetHeight/2,r=(o.x+o.s*i-s.x)/s.s-i,l=(o.y+o.s*a-s.y)/s.s-a;t.style.translate=`${r}px ${l}px`,t.style.scale=String(o.s/s.s)}})}_shrinkText(){const e=this.renderRoot?.querySelectorAll(".text.shrink");if(e?.length)for(const t of e){const e=Number(t.dataset.size)||24;t.style.fontSize=`${e}px`;for(let i=0;i<4;i++){const i=Math.max(t.scrollHeight/Math.max(1,t.clientHeight),t.scrollWidth/Math.max(1,t.clientWidth));if(i<=1.01)break;const s=parseFloat(t.style.fontSize)||e;t.style.fontSize=`${Math.max(6,Math.floor(s/i*.98))}px`}}}_scanPictures(){const e=this._config?.layers??[];let t=!1;e.forEach((e,i)=>{if(!(e.effects??[]).some(e=>"dominant_color"===e.type&&!1!==e.enabled))return void(this._shownPics.delete(i)&&(t=!0));const s=this.renderRoot?.querySelector(`.layer[data-layer="${i}"]:not(.ghost)`),o=s?function(e){let t,i=0;const s=(e,i)=>{if(!e||e.startsWith("data:image/svg"))return;const s=i.getBoundingClientRect(),o=s.width*s.height;o>64&&(!t||o>t.area)&&(t={url:e,area:o})},o=e=>{for(const t of Array.from(e.children)){if(++i>3e3)return;if(!t.classList?.contains("ghost")){if(t instanceof HTMLImageElement)s(t.currentSrc||t.src,t);else if(t instanceof HTMLVideoElement)s(t.poster,t);else if(t instanceof HTMLElement){const e=t.style.backgroundImage||(t.getBoundingClientRect().width>40?getComputedStyle(t).backgroundImage:""),i=e&&"none"!==e?/url\(["']?([^"')]+)["']?\)/.exec(e):null;i&&s(i[1],t)}t.shadowRoot&&o(t.shadowRoot),o(t)}}};return o(e),t?.url}(s):void 0;o!==this._shownPics.get(i)&&(o?this._shownPics.set(i,o):this._shownPics.delete(i),t=!0)}),t&&this._onPicture()}_recompute(e){if(!this._config)return;const t=this._hass??{states:{}};let i;try{const e=this._layoutId(),s=Date.now(),o=this.expanded&&nt().showAll,a=this._onPicture,n=this._shownPics,r=this._sceneId();null!==this._scene&&(this._scene??void 0)!==r&&this._views.length&&this._startMorph(),this._scene=r??void 0;const l=this._morph&&s<this._morph.until?this._morph.shown:void 0,c=(i,c,d)=>Oi(i,c,t,this._matcher,this._fxPrefix,{layout:e,scene:r,fadeHidden:l?.has(c),now:s,color:d,showAll:o,onPicture:a,shownPicture:n.get(c),local:this._local});i=this._config.layers.map((e,t)=>c(e,t)),this._config.layers.forEach((e,t)=>{if(!0!==e.auto_color)return;const s=this._autoColor(t,i);s&&(i[t]=c(e,t,s))})}catch(e){return this._error=e.message,void this.requestUpdate()}this._error=void 0;const s=JSON.stringify(i.map(e=>[e.visible,e.style,e.clip,e.effects,e.bg,e.text,e.picture,e.video,e.videoPlaying,e.bgVideo]));(e||s!==this._viewKey)&&(this._viewKey=s,this._hass&&i.forEach((t,i)=>{const s=this._slots[i]?.el;t.visible&&s&&(e||!1===this._views[i]?.visible)&&(s.hass=this._hass)}),this._views=i)}_getHelpers(){return this._helpers||(this._helpers=window.loadCardHelpers?window.loadCardHelpers():Promise.reject(new Error("Home Assistant card helpers are not available"))),this._helpers}_syncSlots(){const e=this._config?.layers??[],t=new Map;for(const e of this._slots){const i=t.get(e.key)??[];i.push(e),t.set(e.key,i)}this._slots=e.map(e=>{if(!e.card)return{key:"none"};const i=JSON.stringify(e.card),s=t.get(i)?.shift();if(s)return s;const o={key:i};return this._createChild(o,e),o})}async _createChild(e,t){try{const i=(await this._getHelpers()).createCardElement(t.card);this._hass&&(i.hass=this._hass),i.preview=this._childPreview(),i.addEventListener("ll-rebuild",i=>{i.stopPropagation(),this._createChild(e,t)},{once:!0}),e.el=i}catch(i){const s=document.createElement("div");s.className="child-error",s.textContent=`Layer "${t.name??t.card?.type}": ${i.message}`,e.el=s}this.requestUpdate()}_listenMedia(){if(this._unlistenMedia(),!this._config||!this.isConnected||"function"!=typeof window.matchMedia)return;const e=new Set;let t=!1;for(const i of this._config.layers){st(i.visibility,e),t||=ot(i.visibility);for(const s of i.overrides??[])st(s.conditions,e),t||=ot(s.conditions)}for(const t of this._config.layouts??[])t.media&&e.add(t.media);t||=this._config.layers.some(e=>function(e){if(!e)return!1;for(const t of e.matchAll(ei)){const[e,...i]=oi(t[1]);if("now"===e||i.some(e=>/^ago\b/.test(e)))return!0}return!1}(e.text?.content));const i=this._config.layers.some(e=>"turns"===e.share?.arrange),s=this._config.layers.some(e=>Number(e.background_image?.refresh)>0)||Number(this._config.background_image?.refresh)>0;if(i||t||s){let e=0;this._clockTimer=window.setInterval(()=>{e++,i&&this.requestUpdate(),e%30==0&&this._recompute(!1)},1e3)}for(const t of e){const e=window.matchMedia(t),i=()=>{this._recompute(!1),this._layout()};e.addEventListener("change",i),this._media.push({mql:e,fn:i})}}_unlistenMedia(){for(const{mql:e,fn:t}of this._media)e.removeEventListener("change",t);this._media=[],this._clockTimer&&window.clearInterval(this._clockTimer),this._clockTimer=void 0}_syncPageDefs(){const e=this.isConnected&&this._views.some(e=>e.effects.some(e=>!1!==e.enabled&&je(e)));if(!e)return this._pageDefs?.remove(),void(this._pageDefs=void 0);this._pageDefs||(this._pageDefs=document.createElementNS("http://www.w3.org/2000/svg","svg"),this._pageDefs.setAttribute("aria-hidden","true"),this._pageDefs.setAttribute("width","0"),this._pageDefs.setAttribute("height","0"),this._pageDefs.style.cssText="position:absolute;width:0;height:0;overflow:hidden",document.body.appendChild(this._pageDefs)),re(H`${this._views.map((e,t)=>[e.effects.map((e,i)=>!1!==e.enabled?De(e,`${this._fxPrefix}-${t}-${i}`,this._fxSize(t))??J:J),e.ghosts.map(({e:e,j:i})=>Ne(e,`${this._fxPrefix}-${t}-g${i}`)??J)])}`,this._pageDefs)}updated(e){const t="vertical"===this._moveMode()&&!!(this._config?.page_dots&&"none"!==this._config.page_dots||this._config?.pages_snap),i=!!this._config?.layers.some(e=>e.pinned);i||t?this._listenScroll():this._unlistenScroll(),i&&this._applyPins(),t&&this._vertical();const s=(this._config?.layers??[]).some(e=>(e.effects??[]).some(e=>"dominant_color"===e.type));if(s&&!this._picTimer?(this._picTimer=window.setInterval(()=>this._scanPictures(),2e3),requestAnimationFrame(()=>this._scanPictures())):!s&&this._picTimer&&(window.clearInterval(this._picTimer),this._picTimer=void 0),this.renderRoot?.querySelectorAll(".scale-locked").forEach(e=>this._scaleRo.observe(e)),this.renderRoot?.querySelectorAll(".warped, .gradfx").forEach(e=>this._warpRo.observe(e)),this._measureClips(),this._syncPageDefs(),this._shrinkText(),"map"===this._moveMode()&&this._applyMap(),!this._sizeRo){const e=this.renderRoot?.querySelector(".canvas");e&&(this._sizeRo=new ResizeObserver(([e])=>{const t=Math.round(e.contentRect.width),i=Math.round(e.contentRect.height);t===this._size.w&&i===this._size.h||(this._size={w:t,h:i})}),this._sizeRo.observe(e))}if(e.has("preview")){this.preview?nt().cards.delete(this):this.isConnected&&nt().cards.add(this);for(const e of this._slots)e.el&&(e.el.preview=this._childPreview());this._checkEditing()}requestAnimationFrame(()=>this._measureFolders()),this._editing?requestAnimationFrame(()=>this._measureEdit()):requestAnimationFrame(()=>this._layout())}_sceneId(){const e=this._config?.scenes;if(!e?.length)return;if(this.preview&&nt().active>0)return nt().scene||void 0;if(void 0!==this._pickedScene)return this._pickedScene||void 0;const t=this._hass??{states:{}};for(const i of e)if(i.when?.length&&it(i.when,t,this._matcher))return i.id}pickScene(e){const t=this._config?.scenes??[];if("next"===e){const i=["",...t.map(e=>e.id)],s=this._sceneId()??"";e=i[(i.indexOf(s)+1)%i.length]}this._pickedScene=e,this._recompute(!0)}_mm(){const e=this._config?.magic_move??{};return{dur:Math.max(0,Number(e.duration??700)),ease:e.easing||"cubic-bezier(.4,0,.2,1)",stagger:Math.max(0,Number(e.stagger??0))}}_startMorph(){const{dur:e,stagger:t}=this._mm();this._morph&&window.clearTimeout(this._morph.timer);const i=new Set;this._views.forEach((e,t)=>e.visible&&!e.settings.hidden&&i.add(t));const s=e+t*(this._config?.layers.length??0);this._morph={until:Date.now()+s,shown:i,timer:window.setTimeout(()=>{this._morph=void 0,this._recompute(!0)},s+30)},this.updateComplete.then(()=>{this._views.forEach((s,o)=>{if(i.has(o)||!s.visible||s.settings.hidden)return;const a=this.renderRoot?.querySelector(`.layer[data-layer="${o}"]`);a?.animate?.([{opacity:0},{}],{duration:e,delay:t*o,easing:this._mm().ease,fill:"backwards"})})})}_layoutId(){const e=this._config?.layouts;if(e?.length){if(void 0!==this.forceLayout)return this.forceLayout||void 0;if(this.preview&&nt().active>0)return nt().layout||void 0;for(const t of e)if(t.media&&this._matcher(t.media))return t.id}}_design(){return this._config?$t(this._config,this._layoutId()):void 0}_autoColor(e,t){const i=this._config,s=this._design(),o=s?.width||this._size.w||1e3,a=s?.height||this._size.h||600,n=(e,t,i)=>{if("number"==typeof e)return e/100*t;const s=String(e??"");return s.endsWith("px")?parseFloat(s):s.endsWith("%")?parseFloat(s)/100*t:i},r=e=>{const i=t[e].settings;return{x:n(i.x,o,0),y:n(i.y,a,0),w:n(i.width,o,o),h:n(i.height,a,40)}},l=r(e),c=l.x+l.w/2,d=l.y+Math.min(l.h,40)/2,h=Et(i.layers);let p;const u=e=>(p??=getComputedStyle(this)).getPropertyValue(e).trim(),g=()=>this._recompute(!0),m=e=>{const t=(e?.colors??[]).map(ue).filter(e=>!!e&&e[3]>.3);return t.length?t.reduce((e,t)=>e+ge(t),0)/t.length:void 0},f=(e,t,i)=>{if(i?.url)return function(e,t){const i=me.get(e);if("loading"===i)return void fe.get(e)?.add(t);if(void 0!==i)return i;if("undefined"==typeof Image)return null;me.set(e,"loading"),fe.set(e,new Set([t]));const s=()=>{const t=fe.get(e);fe.delete(e),t?.forEach(e=>e())},o=new Image;o.crossOrigin="anonymous",o.onload=()=>{try{const t=document.createElement("canvas");t.width=16,t.height=16;const i=t.getContext("2d");i.drawImage(o,0,0,16,16);const s=i.getImageData(0,0,16,16).data;let a=0;for(let e=0;e<s.length;e+=4)a+=ge([s[e],s[e+1],s[e+2]]);me.set(e,a/(s.length/4))}catch{me.set(e,null)}s()},o.onerror=()=>{me.set(e,null),s()},o.src=e}(i.url,g)??null;if(t)return m(t);if("string"==typeof e&&"default"!==e){if("transparent"===e||"none"===e)return;const t=ue(e);return t&&t[3]>.4?ge(t):void 0}};for(let s=e-1;s>=0;s--){const e=i.layers[s],o=t[s];if(!o?.visible||o.settings.hidden||e.folder||e.adjust||e.text||e.share)continue;const a=void 0!==e.parent?h.get(e.parent):void 0;if(void 0!==a&&i.layers[a]?.share)continue;const n=r(s);if(c<n.x||c>n.x+n.w||d<n.y||d>n.y+n.h)continue;let l;if(e.shape)l=e.shape.gradient?m(e.shape.gradient):ge(ue(e.shape.fill??"#03a9f4")??[3,169,244,1]);else if(l=f(o.settings.background,o.settings.background_gradient,o.settings.background_image),void 0===l&&(void 0===o.settings.background||"default"===o.settings.background)){const e=ue(u("--ha-card-background")||u("--card-background-color")||"#ffffff");l=e?ge(e):void 0}if(null===l)return;if(void 0!==l)return l>.3?"#141414":"#ffffff"}let v=f(i.background,i.background_gradient,i.background_image);if(null!==v){if(void 0===v){const e=ue("transparent"===i.background?u("--primary-background-color")||"#fafafa":u("--ha-card-background")||u("--card-background-color")||"#ffffff");v=e?ge(e):1}return v>.3?"#141414":"#ffffff"}}runLocalAction(e){const t=e=>Array.isArray(e)?e.map(String):null==e||""===e?[]:[String(e)],i=new Map(this._local),s=this._config?.layers??[],o=e=>{if(this._local.has(e))return this._local.get(e);const t=s.find(t=>Pi(t)===e);return!!t&&!t.hidden};for(const i of t(e.hide))this._local.set(i,!1);for(const i of t(e.show))this._local.set(i,!0);for(const i of t(e.toggle))this._local.set(i,!o(i));if(void 0!==e.page&&this._scrollToPage(Number(e.page)),void 0!==e.scene&&"next"!==e.scene&&(this._pickedScene=String(e.scene)),"next"===e.scene)return void this.pickScene("next");const a=Number(e.reset_after);a>0&&(window.clearTimeout(this._localTimer),this._localTimer=window.setTimeout(()=>{this._local=i,this._recompute(!0),this.requestUpdate()},1e3*a)),this._recompute(!0),this.requestUpdate()}_scrollToPage(e){const t=$t(this._config,this._layoutId()),i=t?.pages??1,s=this.renderRoot?.querySelector(".canvas");if(!s||!t)return;const o=Math.max(1,Math.min(i,Math.round(e)||1)),a=s.getBoundingClientRect(),n=a.top+a.height/i*(o-1);let r=this,l=0;for(;r&&l++<200;){const e=r.parentElement??(r.getRootNode().host||null);if(e instanceof HTMLElement&&/auto|scroll|overlay/.test(getComputedStyle(e).overflowY)&&e.scrollHeight>e.clientHeight)return void e.scrollBy({top:n-e.getBoundingClientRect().top,behavior:"smooth"});r=e}window.scrollBy({top:n,behavior:"smooth"})}_fireAction(e,t){const i=this._config?.layers[e];if(!i)return;const s=i[`${t}_action`];if("layer-card"===s?.action)return this.runLocalAction(s);const o={entity:i.entity??i.card?.entity,tap_action:i.tap_action,hold_action:i.hold_action,double_tap_action:i.double_tap_action};this.dispatchEvent(new CustomEvent("hass-action",{detail:{config:o,action:t},bubbles:!0,composed:!0}))}_actionLabel(e){const t=e.entity??e.card?.entity,i=t?this._hass?.states?.[t]?.attributes?.friendly_name:void 0;return String(e.name||i||t||"Button")}_tapDown(e,t){const i=this._config.layers[t],s=this._tapState?.i===t?this._tapState:void 0,o={i:t,held:!1,last:s?.last??0,pending:s?.pending};this._tapState=o,i.hold_action&&"none"!==i.hold_action.action&&(o.timer=window.setTimeout(()=>{o.held=!0,this._fireAction(t,"hold")},500)),e.stopPropagation()}_tapUp(e,t){const i=this._tapState;if(e.stopPropagation(),!i||i.i!==t)return;if(i.timer&&window.clearTimeout(i.timer),i.held)return;const s=this._config.layers[t];if(!(s.double_tap_action&&"none"!==s.double_tap_action.action))return void this._fireAction(t,"tap");const o=performance.now();if(i.pending&&o-i.last<250)return window.clearTimeout(i.pending),i.pending=void 0,i.last=0,void this._fireAction(t,"double_tap");i.last=o,i.pending=window.setTimeout(()=>{i.pending=void 0,this._fireAction(t,"tap")},250)}_clipBase(e){const t=this._config?.layers??[];for(let i=e-1;i>=0;i--)if(t[i]&&t[i].parent===t[e].parent&&!t[i].clip_to_below)return i;return-1}_clipMask(e){const t=this._clipBase(e),i=this._config?.layers[t],s=this._views[t],o=this._clipBoxes.get(e);if(!(i&&s&&o&&o.w&&o.h))return;let a;if(i.shape)a=function(e,t,i){let s;if("rectangle"===e.type)s=`<rect width='${t}' height='${i}' rx='${Math.min(Number(e.radius??0),t/2,i/2)}'/>`;else if("ellipse"===e.type)s=`<ellipse cx='${t/2}' cy='${i/2}' rx='${t/2}' ry='${i/2}'/>`;else if("line"===e.type){const o=Math.max(1,Number(e.stroke_width??0)||2);s=`<rect y='${(i-o)/2}' width='${t}' height='${o}' rx='${o/2}'/>`}else{const o=Ut(e).split(" ").map(e=>{const[s,o]=e.split(",").map(Number);return`${(s/100*t).toFixed(2)},${(o/100*i).toFixed(2)}`}).join(" ");s=`<polygon points='${o}'/>`}return`${Bo(`<svg xmlns='http://www.w3.org/2000/svg' width='${t}' height='${i}' viewBox='0 0 ${t} ${i}'>${s}</svg>`)} 0 0 / 100% 100% no-repeat`}(i.shape,o.w,o.h);else if(i.picture&&s.picture)a=function(e,t){const i="cover"===e.fit?"cover":"stretch"===e.fit?"100% 100%":"contain";return`url("${t.replace(/"/g,"%22")}") ${e.position??"center"} / ${i} no-repeat`}(i.picture,s.picture);else if(i.text){const e=function(e,t){let i="";for(const s of e){const e=s.trim().replace(/^['"]|['"]$/g,"");if(!ki(e))continue;const o=Fo.get(e);null===o&&Do.get(e)?.add(t),void 0===o?(Fo.set(e,null),Do.set(e,new Set([t])),qo(e).then(t=>{Fo.set(e,t);for(const t of Do.get(e)??[])t();Do.delete(e)}).catch(t=>{console.warn("layer-card: font for clipping mask",e,t),Fo.set(e,"")})):o&&(i+=o)}return i}(Mi(i.text.content,i.text.font),()=>this.requestUpdate());a=function(e,t,i,s,o){const a=document.createElement("div");a.innerHTML=e;const n=(new XMLSerializer).serializeToString(a).replace(/^<div[^>]*>/,"").replace(/<\/div>$/,""),r=`<svg xmlns='http://www.w3.org/2000/svg' width='${s}' height='${o}'><foreignObject width='100%' height='100%'><div xmlns='http://www.w3.org/1999/xhtml' style='position:absolute;inset:0;display:flex;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.2;font-family:Roboto,sans-serif;${t.replace(/'/g,"&quot;")}'><style>${i.replace(/</g,"")} *{color:#000 !important;text-shadow:none !important}</style><div style='width:100%'>${n}</div></div></foreignObject></svg>`;return`${Bo(r)} 0 0 / 100% 100% no-repeat`}(s.text??"",Xo(i.text),e,o.w,o.h)}if(!a)return;const n=s.transform||"none";let r="none";try{"none"!==n&&(r=new DOMMatrix(n).inverse().toString())}catch{}return{...o,mask:a,t:n,inv:r}}_measureClips(){const e=this._config?.layers??[];let t=!1;const i=new Set;e.forEach((e,s)=>{if(!e.clip_to_below)return;const o=this._clipBase(s),a=o>=0?this.renderRoot?.querySelector(`.layer[data-layer="${o}"]`):null;if(!a||!a.offsetParent)return;i.add(s);const n=a.offsetParent,r={x:a.offsetLeft,y:a.offsetTop,w:a.offsetWidth,h:a.offsetHeight,pw:n.clientWidth,ph:n.clientHeight};JSON.stringify(r)!==JSON.stringify(this._clipBoxes.get(s))&&(this._clipBoxes.set(s,r),t=!0),this._warpRo.observe(a)});for(const e of[...this._clipBoxes.keys()])i.has(e)||(this._clipBoxes.delete(e),t=!0);t&&this.requestUpdate()}_fxSize(e){const t=this._sizes.get(e);return t?{width:t.w,height:t.h}:this._rects[e]}_folderBox(e){const t=this._config?.layers??[];let i=1/0,s=1/0,o=-1/0,a=-1/0;for(const n of Lt(t,e)){if(t[n]?.folder)continue;const e=this.renderRoot?.querySelector(`.layer[data-layer="${n}"]`);if(!e||"none"===e.style.display||!e.offsetParent)continue;let r=e.offsetLeft,l=e.offsetTop,c=e.offsetParent;for(;c&&c.classList.contains("layer");)r+=c.offsetLeft,l+=c.offsetTop,c=c.offsetParent;i=Math.min(i,r),s=Math.min(s,l),o=Math.max(o,r+e.offsetWidth),a=Math.max(a,l+e.offsetHeight)}return o>i&&a>s?{x:i,y:s,w:o-i,h:a-s}:void 0}_measureFolders(){const e=this._config?.layers??[];let t=!1;const i=new Set;e.forEach((s,o)=>{const a=this._views[o]?.settings;if(!s.folder||!a||!ta(a)&&!Bi(a.animation))return;i.add(o);for(const t of Lt(e,o)){const e=this.renderRoot?.querySelector(`.layer[data-layer="${t}"]`);e&&this._folderRo.observe(e)}const n=this._folderBox(o),r=this._folderBoxes.get(o);JSON.stringify(n)!==JSON.stringify(r)&&(n?this._folderBoxes.set(o,n):this._folderBoxes.delete(o),t=!0)});for(const e of[...this._folderBoxes.keys()])i.has(e)||(this._folderBoxes.delete(e),t=!0);t&&this.requestUpdate()}_renderLayer(e,t,i){const s=this._config.layers[e],o=this._views[e];if(!s||!o)return J;if(s.clip_to_below&&this._clipping!==e&&!i){const s=this._clipMask(e);if(s){this._clipping=e;const a=this._renderLayer(e,t,i);return this._clipping=-1,W`<div class="cm" data-clip=${e} style="left:${s.x}px;top:${s.y}px;width:${s.w}px;height:${s.h}px;z-index:${e+1};transform:${s.t};-webkit-mask:${s.mask};mask:${s.mask}${o.visible&&!o.settings.hidden?"":";display:none"}">
          <div class="cm-in" style="left:${-s.x}px;top:${-s.y}px;width:${s.pw}px;height:${s.ph}px;transform-origin:${s.x+s.w/2}px ${s.y+s.h/2}px;transform:${s.inv}">${a}</div>
        </div>`}}let a=o.style;i&&(a+="turns"===i.arrange?"; left: 0; top: 0; width: 100%; height: 100%":"; position: relative; left: auto; top: auto; width: auto; height: auto; flex: 1 1 0; min-width: 0; min-height: 0",i.shown||(a+="; display: none"));const n=o.settings.warp;let r=!1;if(!s.folder&&n?.some(e=>Number(e))){r=!0;const t=this._sizes.get(e),i=t?Nt(t.w,t.h,n):void 0;i&&(a+=`; transform: ${o.transform} translate(${-t.w/2}px, ${-t.h/2}px) ${i} translate(${t.w/2}px, ${t.h/2}px)`)}const l=t.kids.get(e)??[];if(s.folder){const i=this._folderBoxes.get(e);if(i&&ta(o.settings)){const e=i.x+i.w/2,t=i.y+i.h/2,s=n?.some(e=>Number(e))?Nt(i.w,i.h,n):void 0;a+=`; transform-origin: ${e}px ${t}px; transform: ${`${o.transform}${s?` translate(${-i.w/2}px, ${-i.h/2}px) ${s} translate(${i.w/2}px, ${i.h/2}px)`:""}`.trim()||"none"}`}else i&&(a+=`; transform-origin: ${i.x+i.w/2}px ${i.y+i.h/2}px`),a+="; transform: none";const s=!!i&&ta(o.settings);return W`<div class="layer folder ${s?"tf":""}" data-layer=${e} style=${a}>${l.map(e=>this._renderLayer(e,t))}</div>`}const c=o.bgVideo?W`<layer-card-video class="lc-bg" .config=${o.bgVideo.config} .hass=${this._hass} url=${o.bgVideo.url} .playing=${o.bgVideo.playing}
          .still=${this._camerasPaused()} style="opacity:${o.settings.background_opacity??1}"></layer-card-video>`:o.bg?W`<layer-card-bg class="lc-bg" .url=${o.bg.url} .fit=${o.bg.fit} .position=${o.bg.position} .under=${o.bg.under} style="opacity:${o.bg.opacity}"></layer-card-bg>`:J,d=!this._editing&&[s.tap_action,s.hold_action,s.double_tap_action].some(e=>e&&"none"!==e.action),h=d?W`<div class="tap" role="button" tabindex="0" aria-label=${this._actionLabel(s)}
          @keydown=${t=>{"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),t.stopPropagation(),this._fireAction(e,s.tap_action&&"none"!==s.tap_action.action?"tap":s.hold_action&&"none"!==s.hold_action.action?"hold":"double_tap"))}}
          @pointerdown=${t=>this._tapDown(t,e)} @pointerup=${t=>this._tapUp(t,e)}
          @click=${e=>e.stopPropagation()} @contextmenu=${e=>s.hold_action&&e.preventDefault()}></div>`:J,p=o.effects.some(e=>"gradient_overlay"===e.type&&!1!==e.enabled),u=`layer ${r?"warped":""} ${p?"gradfx":""} ${r||o.transform?"tf":""}`;if(s.share){const i=s.share,n=i.arrange??"row",r=l.filter(e=>this._views[e]?.visible&&!this._views[e]?.settings.hidden);let d=-1;if("turns"===n&&r.length&&(d=r[Math.floor(Date.now()/1e3/Math.max(1,Number(i.interval)||5))%r.length]),o.visible&&!o.settings.hidden){const e=Number(i.gap??8),t=i.align&&"stretch"!==i.align?"; align-items: "+("start"===i.align?"flex-start":"end"===i.align?"flex-end":"center"):"";if("row"===n||"column"===n)a+=`; display: flex; flex-direction: ${n}; gap: ${e}px${t}`;else if("grid"===n){const t=Math.max(1,Math.ceil(Math.sqrt(r.length)));a+=`; display: grid; grid-template-columns: repeat(${t}, minmax(0, 1fr)); grid-template-rows: repeat(${Math.max(1,Math.ceil(r.length/t))}, minmax(0, 1fr)); gap: ${e}px`}}return W`<div class="${u} share ${n}" data-layer=${e} style=${a}>${c}${l.map(e=>this._renderLayer(e,t,{arrange:n,shown:"turns"!==n||e===d}))}${h}</div>`}let g=J;if("string"==typeof s.font&&s.font&&Si([s.font]),s.shape)g=function(e){const t=Ht(e.gradient)??e.fill??"#03a9f4",i=Math.max(0,Number(e.stroke_width??0)),s=e.stroke??"transparent";if("rectangle"===e.type||"ellipse"===e.type){const o="ellipse"===e.type?"50%":`${Number(e.radius??0)}px`;return W`<div class="shape" style="background:${t};border-radius:${o};${i?`border:${i}px solid ${s};`:""}"></div>`}if("line"===e.type)return W`<div class="shape" style="display:flex;align-items:center"><div style="width:100%;height:${Math.max(1,i||2)}px;background:${e.gradient?t:e.stroke??e.fill??"#fff"};border-radius:${Math.max(1,i||2)}px"></div></div>`;const o=Ut(e);if(e.gradient){const e=o.split(" ").map(e=>e.split(",").map(e=>`${e}%`).join(" ")).join(", ");return W`<div class="shape" style="background:${t};clip-path:polygon(${e})"></div>`}const a="lc-shape-"+ ++Jt;return W`<svg class="shape" viewBox="0 0 100 100" preserveAspectRatio="none" aria-labelledby=${a}>
    ${H`<polygon points=${o} fill=${t} stroke=${s} stroke-width=${i} vector-effect="non-scaling-stroke" stroke-linejoin="round"></polygon>`}
  </svg>`}(s.shape);else if(s.picture){const e=s.picture,t="cover"===e.fit?"cover":"stretch"===e.fit?"fill":"contain";g=o.picture?W`<img class="picture" src=${o.picture} alt=${s.name??""} draggable="false" style="object-fit:${t};object-position:${e.position??"center"}" />`:W`<div class="picture empty">🖼</div>`}else if(s.control)g=W`<layer-card-control .config=${s.control} .hass=${this._hass} .editing=${this._editing}></layer-card-control>`;else if(s.video)g=W`<layer-card-video class="video" .config=${s.video} .hass=${this._hass} url=${o.video??""} .playing=${o.videoPlaying}
        .still=${"camera"===s.video.source&&this._camerasPaused()&&!0!==s.live_in_editor}></layer-card-video>`;else if(s.text){const t=s.text,i=Xo(t);Si(Mi(t.content,t.font)),g=W`<div class="text ${"shrink"===t.fit?"shrink":""} ${this._typing===e?"typing":""}" data-size=${Number(t.size??24)} style=${i}>${o.rich?W`<div class="rt-body">${Jo(o.text??"")}</div>`:o.text}</div>`}else if(s.card){const t=Yi(s);if(t&&this._camerasPaused()){const e=this._offscreen?void 0:this._hass?.states?.[t]?.attributes?.entity_picture;g=W`<div class="cam-snap">${e?W`<img src=${e} alt="" />`:J}${this._offscreen?J:W`<span class="cam-tag">📷 snapshot while editing</span>`}</div>`}else g=this._slots[e]?.el??J}const m=e=>o.clip?W`<div class="clip" style=${o.clip}>${e}</div>`:e,f=s.lock_scale;if(f&&f.width>0&&f.height>0)return W`<div class="${u} fill scale-locked" data-layer=${e} data-bw=${f.width} data-bh=${f.height}
          style=${a.replace(/(^|; )height: auto/,"$1height: "+f.height+"px")}
        >${m(W`${c}<div class="scale-box" style="width:${f.width}px;height:${f.height}px">${g}</div>`)}${h}</div>`;const v=W`<div class="${u} ${o.autoHeight&&!i?"auto-height":"fill"} ${s.adjust?"adjust":""}" data-layer=${e} style=${a}>${m(W`${c}${g}`)}${h}</div>`;if(!o.ghosts.length||!o.visible)return v;const b=a.split(";").filter(e=>!/^\s*(filter|mix-blend-mode|backdrop-filter|-webkit-backdrop-filter)\s*:/.test(e)).join(";"),y=o.ghosts.map(({e:t,j:s})=>W`<div class="${u} ghost ${o.autoHeight&&!i?"auto-height":"fill"}" aria-hidden="true"
        style="${b}; filter: url(#${this._fxPrefix}-${e}-g${s}); mix-blend-mode: ${String(t.blend)}; pointer-events: none">${m(g)}</div>`);return W`${y}${v}`}_moveWrap(e,t){const i=this._config,s=this._design(),o=i.page_dots&&"none"!==i.page_dots?i.page_dots:void 0,a=(e,t,i)=>o&&e>1?W`<div class="dots map-ui dots-${o}">${Array.from({length:e},(e,s)=>W`<span class=${s===t?"on":""} @click=${e=>{e.stopPropagation(),i(s)}}></span>`)}</div>`:J;if("horizontal"===e&&s){const e=s.pages_across??1,o=this._vp.w;return W`<div class="hscroller ${!1===i.pages_snap?"":"snap"}" @scroll=${this._onHScroll}>
          ${t}
          <div class="hspace" style="width:${o*e}px"></div>
          ${Array.from({length:e},(e,t)=>W`<div class="snap-pt" style="left:${t*o}px;width:${o}px"></div>`)}
        </div>
        ${a(e,this._hPage,e=>this._goHPage(e))}`}if("vertical"===e&&s)return W`${t}${a(s.pages??1,this._vPage,e=>this._scrollToPage(e+1))}`;if("map"===e&&s){const e=i.map?.minimap&&"none"!==i.map.minimap?i.map.minimap:void 0,o=e=>e.stopPropagation();return W`${t}
        ${e?W`<div class="minimap map-ui mm-${e}" style="aspect-ratio:${s.width} / ${s.height}"><div class="mm-view"></div></div>`:J}
        <div class="map-btns map-ui ${"bottom-left"===e?"right":""}" @pointerdown=${o} @pointerup=${o}>
          <button aria-label="Zoom in" @click=${()=>this._mapZoom(1.5)}>＋</button>
          <button aria-label="Zoom out" @click=${()=>this._mapZoom(1/1.5)}>－</button>
          <button class="map-reset off" aria-label="Back to the start" @click=${()=>this._mapReset()}>⤢</button>
        </div>`}return t}render(){if(!this._config)return J;if(this._error)return W`<ha-card><div class="config-error">${this._error}</div></ha-card>`;const e=this._config,t=Gt(e.aspect_ratio),i=Yt(e.height),s=this._design(),o=s&&s.width>0&&s.height>0?`height: ${s.height}px`:i&&"auto"!==i?`height: ${i}`:`aspect-ratio: ${t??"16 / 9"}`,a=e.background,n="number"==typeof e.background_opacity&&e.background_opacity<1?e.background_opacity:void 0,r=Ti(e,void 0,this._hass),l=Ht(e.background_gradient,n),c=r||e.background_video?.url||e.background_video?.entity?"background: transparent":l?`background: ${l}`:"transparent"===a||"none"===a?"--ha-card-background: transparent; --card-background-color: transparent; --ha-card-box-shadow: none; --ha-card-border-width: 0":a&&"default"!==a?void 0!==n?`background: ${Wt(a,n)}`:`--ha-card-background: ${a}`:void 0!==n?`background: ${Wt("var(--ha-card-background, var(--card-background-color, #fff))",n)}`:"",d=Ct(e.layers),h=this._layoutW>0,p=this.expanded,u=this._moveMode(),g="map"===u?this._mapView:void 0,m=g?`width:${this._layoutW}px;transform:translate(${g.x}px, ${g.y}px) scale(${g.s});--inv:${1/g.s}`:h?`width:${this._layoutW}px;transform:scale(${this._scale});${p||"horizontal"===u?"":`margin-left:${this._offsetX}px;`}--inv:${1/(this._scale||1)}`:"";let f="map"!==u&&"horizontal"!==u||!this._vp.h?h&&this._canvasH?`; height:${Math.ceil(this._canvasH*this._scale)}px`:"":`; height:${this._vp.h}px`;p&&h&&(f+=`; width:${this._layoutW*this._scale}px; position:absolute; left:${this._offsetX}px; top:${this._offsetY}px`);const v=s&&s.width>0&&s.height>0?s:void 0;return W`
      <ha-card style=${c+f} class="${u?`move-${u}`:""} ${this._editing?"editing":""} ${this._inEditor?"in-editor":""} ${p?"workspace":""} ${e.show_outside?"spill":""}">
        ${this._moveWrap(u,W`        <div class="scaler ${h?"scaled":""}" style=${m}>
        <div class="canvas ${this._morph?"morph":""}" style=${o+(this._morph?`;--lc-mm-d:${this._mm().dur}ms;--lc-mm-e:${this._mm().ease};--lc-mm-s:${this._mm().stagger}ms`:"")}>
          ${this._views.some(e=>e.ghosts.length||e.effects.some(e=>!1!==e.enabled&&je(e)))?W`<svg class="defs" width="0" height="0" aria-hidden="true">
                ${this._views.map((e,t)=>[e.effects.map((e,i)=>!1!==e.enabled?De(e,`${this._fxPrefix}-${t}-${i}`,this._fxSize(t))??J:J),e.ghosts.map(({e:e,j:i})=>Ne(e,`${this._fxPrefix}-${t}-g${i}`)??J)])}
              </svg>`:J}
          ${e.background_video&&(e.background_video.url||e.background_video.entity)?W`<layer-card-video class="card-bg" .config=${e.background_video} .hass=${this._hass}
                url=${hi(String(e.background_video.url??""),this._hass)}
                .playing=${it(e.background_video.play_when,this._hass,this._matcher)} .still=${this._camerasPaused()}
                style="opacity:${"number"==typeof e.background_opacity?e.background_opacity:1}"></layer-card-video>`:J}
          ${r?W`<layer-card-bg class="card-bg" .url=${r.url} .fit=${r.fit} .position=${r.position} .under=${r.under} style="opacity:${r.opacity}"></layer-card-bg>`:J}
          ${d.top.map(e=>this._renderLayer(e,d))}
          ${this._inEditor&&v?W`<div class="frame"><span class="frame-label">${kt(v)} × ${St(v)} px${(v.pages??1)*(v.pages_across??1)>1?` · ${(v.pages??1)*(v.pages_across??1)} ${"map"===e.movement?"screens":"pages"}`:""}</span>
                ${Array.from({length:(v.pages??1)-1},(e,t)=>W`<div class="page-line" style="top:${100*(t+1)/(v.pages??1)}%"><span>${(v.pages_across??1)>1?"":`Page ${t+2}`}</span></div>`)}
                ${Array.from({length:(v.pages_across??1)-1},(e,t)=>W`<div class="page-line across" style="left:${100*(t+1)/(v.pages_across??1)}%"></div>`)}
                ${p?W`<div class="page-ctl" @pointerdown=${e=>e.stopPropagation()}>
                      <button title="Make the page one screen taller, for a scrolling page" @click=${()=>nt().dispatchEvent(new CustomEvent("pages",{detail:1}))}>＋ Add page</button>
                      ${(v.pages??1)>1?W`<button title="Remove the last page" @click=${()=>nt().dispatchEvent(new CustomEvent("pages",{detail:-1}))}>－ Remove page</button>`:J}
                    </div>`:J}
              </div>`:J}
          ${this._editMode&&this._size.w?W`<div class="size-label">${this._size.w} × ${this._size.h} px</div>`:J}
        </div>
        ${this._editing?W`<layer-card-overlay
              .layers=${this._overlayLayers()}
              .rects=${this._rects}
              .W=${this._rects.length?this.renderRoot?.querySelector(".canvas")?.clientWidth??0:0}
              .H=${this._canvasH}
              .scale=${this._scale}
              .selected=${this._selected}
              .multi=${this._multi}
              .grid=${nt().grid}
              .rulers=${nt().rulers}
              .mode=${nt().mode}
              .gradEdit=${nt().gradEdit}
              .cardGradient=${this._config?.background_gradient}
              @lc-multi=${this._onOverlayMulti}
              @lc-patch=${this._onOverlayPatch}
              @lc-select=${this._onOverlaySelect}
              @dblclick=${this._onOverlayDbl}
              @lc-context=${e=>{e.stopPropagation(),rt("context",e.detail)}}
              @lc-share=${e=>{e.stopPropagation(),rt("share",e.detail)}}
            ></layer-card-overlay>`:J}
        </div>`)}
      </ha-card>
    `}}ia.properties={preview:{type:Boolean,reflect:!0},expanded:{type:Boolean,reflect:!0},_config:{state:!0},_views:{state:!0},_size:{state:!0},_editMode:{state:!0},_editing:{state:!0},_inEditor:{state:!0},_selected:{state:!0},_multi:{state:!0},_rects:{state:!0},_scale:{state:!0},_canvasH:{state:!0},_offsetX:{state:!0},_offsetY:{state:!0}},ia.styles=a`
    :host {
      display: block;
    }
    /* Magic Move: layers glide to their places in the new scene. */
    .canvas.morph .layer {
      transition-property: left, top, width, height, transform, opacity, color, background-color, background, border-radius, filter !important;
      transition-duration: var(--lc-mm-d, 700ms) !important;
      transition-timing-function: var(--lc-mm-e, ease) !important;
      transition-delay: calc(var(--lc-mm-s, 0ms) * var(--lc-i, 0)) !important;
    }
    ha-card {
      display: block;
      overflow: hidden;
      height: 100%;
    }
    ha-card.editing {
      overflow: visible;
      position: relative;
    }
    .expand-btn {
      position: absolute;
      top: -14px;
      right: 8px;
      z-index: 10001;
      padding: 3px 10px;
      border-radius: 12px;
      border: none;
      font: 500 12px var(--ha-font-family-body, sans-serif);
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
      cursor: pointer;
    }
    :host([expanded]) {
      position: relative;
      width: 100%;
      height: 100%;
      overflow: hidden;
    }
    :host([expanded]) ha-card {
      box-shadow: 0 6px 30px rgba(0, 0, 0, 0.35);
    }
    /* The dashboard and HA's preview cut layers off at the frame (unless show_outside); the workspace shows the pasteboard. */
    ha-card:not(.workspace):not(.spill) .canvas {
      overflow: hidden;
    }
    .frame {
      position: absolute;
      inset: 0;
      z-index: 9999;
      pointer-events: none;
      outline: calc(1px * var(--inv, 1)) solid var(--primary-color, #03a9f4);
    }
    ha-card.workspace .frame {
      box-shadow: 0 0 0 100000px rgba(38, 38, 38, 0.62);
    }
    .frame-label {
      position: absolute;
      left: 0;
      bottom: 100%;
      margin-bottom: calc(4px * var(--inv, 1));
      font: calc(11px * var(--inv, 1)) / 1.2 var(--ha-font-family-body, sans-serif);
      color: var(--primary-color, #03a9f4);
      white-space: nowrap;
    }
    .page-line {
      position: absolute;
      left: 0;
      right: 0;
      border-top: calc(2px * var(--inv, 1)) dashed rgba(3, 169, 244, 0.7);
    }
    .page-line.across {
      top: 0;
      bottom: 0;
      right: auto;
      border-top: none;
      border-left: calc(2px * var(--inv, 1)) dashed rgba(3, 169, 244, 0.7);
    }
    .page-line span:empty {
      display: none;
    }
    .page-line span {
      position: absolute;
      right: 0;
      top: 0;
      padding: calc(2px * var(--inv, 1)) calc(6px * var(--inv, 1));
      font: calc(11px * var(--inv, 1)) / 1.2 var(--ha-font-family-body, sans-serif);
      color: #fff;
      background: rgba(3, 169, 244, 0.8);
      border-radius: 0 0 0 calc(4px * var(--inv, 1));
    }
    ha-card:not(.workspace) .page-line {
      display: none;
    }
    .page-ctl {
      position: absolute;
      top: 100%;
      left: 50%;
      translate: -50% 0;
      margin-top: calc(10px * var(--inv, 1));
      display: flex;
      gap: calc(8px * var(--inv, 1));
      pointer-events: auto;
    }
    .page-ctl button {
      font: 500 calc(13px * var(--inv, 1)) / 1 var(--ha-font-family-body, sans-serif);
      padding: calc(7px * var(--inv, 1)) calc(14px * var(--inv, 1));
      border-radius: calc(16px * var(--inv, 1));
      border: none;
      background: #3a3a3a;
      color: #eee;
      cursor: pointer;
      white-space: nowrap;
    }
    .page-ctl button:hover {
      background: var(--primary-color, #03a9f4);
      color: #fff;
    }
    ha-card:not(.workspace) .frame-label {
      display: none;
    }
    ha-card.workspace .frame-label {
      color: #ddd;
    }
    .scaler {
      position: relative;
      width: 100%;
    }
    .scaler.scaled {
      transform-origin: 0 0;
    }
    /* Horizontal pages: the card is a sideways scroller; map style: a fixed viewport the canvas moves in. */
    ha-card.move-horizontal,
    ha-card.move-map {
      position: relative;
      overflow: hidden;
    }
    ha-card.move-map {
      touch-action: none;
      user-select: none;
    }
    ha-card.move-map .scaler {
      transform-origin: 0 0;
      will-change: transform;
    }
    .hscroller {
      position: relative;
      width: 100%;
      height: 100%;
      overflow-x: auto;
      overflow-y: hidden;
      scrollbar-width: none;
      overscroll-behavior-x: contain;
    }
    .hscroller::-webkit-scrollbar {
      display: none;
    }
    .hscroller.snap {
      scroll-snap-type: x mandatory;
    }
    .hscroller > .scaler {
      position: absolute;
      top: 0;
      left: 0;
    }
    .hspace {
      height: 1px;
    }
    .snap-pt {
      position: absolute;
      top: 0;
      height: 1px;
      scroll-snap-align: start;
      pointer-events: none;
    }
    .dots {
      position: absolute;
      z-index: 10000;
      display: flex;
      gap: 7px;
      padding: 5px 8px;
      border-radius: 99px;
      background: rgba(0, 0, 0, 0.25);
      left: 50%;
      transform: translateX(-50%);
    }
    .dots-bottom {
      bottom: 8px;
    }
    .dots-top {
      top: 8px;
    }
    .dots-right {
      right: 8px;
      left: auto;
      transform: translateY(-50%);
      flex-direction: column;
      top: 50%;
    }
    ha-card.move-vertical .dots {
      bottom: auto;
    }
    ha-card.move-vertical .dots-right {
      transform: translateY(-50%);
    }
    .dots span {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.5);
      cursor: pointer;
    }
    .dots span.on {
      background: #fff;
    }
    .minimap {
      position: absolute;
      z-index: 10000;
      width: 90px;
      background: rgba(0, 0, 0, 0.35);
      border: 1px solid rgba(255, 255, 255, 0.5);
      border-radius: 4px;
      pointer-events: none;
    }
    .mm-bottom-right {
      right: 8px;
      bottom: 8px;
    }
    .mm-bottom-left {
      left: 8px;
      bottom: 8px;
    }
    .mm-top-right {
      right: 8px;
      top: 8px;
    }
    .mm-top-left {
      left: 8px;
      top: 8px;
    }
    .mm-view {
      position: absolute;
      border: 1.5px solid #ff5252;
      box-sizing: border-box;
    }
    .map-btns {
      position: absolute;
      z-index: 10000;
      left: 8px;
      bottom: 8px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .map-btns.right {
      left: auto;
      right: 8px;
    }
    .map-btns button {
      width: 30px;
      height: 30px;
      border: none;
      border-radius: 6px;
      background: rgba(0, 0, 0, 0.45);
      color: #fff;
      font-size: 16px;
      cursor: pointer;
    }
    .map-btns button.off {
      display: none;
    }
    .canvas {
      position: relative;
      width: 100%;
    }
    .layer {
      position: absolute;
      box-sizing: border-box;
      transform-origin: center center;
    }
    .layer > .clip {
      position: absolute;
      inset: 0;
      border-radius: inherit;
    }
    .layer.auto-height > .clip {
      position: relative;
    }
    .layer.fill > *,
    .layer.fill > .clip > * {
      display: block;
      width: 100%;
      height: 100%;
      --ha-card-height: 100%;
    }
    .layer > .picture,
    .layer > .clip > .picture {
      display: block;
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      user-select: none;
    }
    .layer.auto-height > .picture,
    .layer.auto-height > .clip > .picture {
      position: relative;
      height: auto;
    }
    .picture.empty {
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 32px;
      border: 2px dashed rgba(127, 127, 127, 0.5);
      border-radius: 8px;
      box-sizing: border-box;
    }
    .layer > .shape,
    .layer > .clip > .shape {
      display: block;
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      box-sizing: border-box;
    }
    .layer > .lc-bg,
    .layer > .clip > .lc-bg {
      position: absolute;
      inset: 0;
      z-index: -1;
      border-radius: var(--ha-card-border-radius, 12px);
    }
    .card-bg {
      z-index: 0;
    }
    layer-card-video.card-bg,
    layer-card-video.lc-bg {
      position: absolute;
      inset: 0;
      width: auto;
      height: auto;
      pointer-events: none;
      border-radius: inherit;
    }
    layer-card-video.lc-bg {
      z-index: -1;
    }
    .lc-raise,
    layer-card-video.lc-raise {
      z-index: 100000 !important;
      pointer-events: auto !important;
    }
    .layer > layer-card-video.video,
    .layer > .clip > layer-card-video.video {
      position: absolute;
      inset: 0;
      width: auto;
      height: auto;
    }
    .layer > .tap {
      position: absolute;
      inset: 0;
      z-index: 5;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
      border-radius: inherit;
    }
    .layer > .tap:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
    /* People who ask their system for less motion get no looping animations or long transitions. */
    @media (prefers-reduced-motion: reduce) {
      .layer,
      .layer * {
        animation-duration: 0.001s !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.001s !important;
      }
    }
    .layer.folder > .layer {
      pointer-events: auto;
    }
    .layer.share.turns > .layer {
      position: absolute;
    }
    .layer.share > .layer.auto-height,
    .layer.share > .layer {
      box-sizing: border-box;
    }
    .layer > .text,
    .layer > .clip > .text {
      display: flex;
      position: absolute;
      inset: 0;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      line-height: 1.2;
      font-family: var(--ha-font-family-body, Roboto, sans-serif);
      color: var(--primary-text-color);
    }
    .cam-snap {
      position: relative;
      overflow: hidden;
      border-radius: var(--ha-card-border-radius, 12px);
      background: #000;
      min-height: 60px;
    }
    .cam-snap img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .layer.auto-height .cam-snap img {
      height: auto;
      aspect-ratio: 16 / 9;
    }
    .cam-tag {
      position: absolute;
      left: 8px;
      bottom: 8px;
      padding: 2px 8px;
      border-radius: 10px;
      font: 11px var(--ha-font-family-body, sans-serif);
      background: rgba(0, 0, 0, 0.6);
      color: #fff;
    }
    .rt-body {
      width: 100%;
    }
    .rt-body > div {
      min-height: 1em;
    }
    .layer.auto-height > .text,
    .cm {
      position: absolute;
      transform-origin: center;
      pointer-events: none;
    }
    .cm-in {
      position: absolute;
    }
    .cm-in > * {
      pointer-events: auto;
    }
    .text.typing {
      visibility: hidden;
    }
    .layer.auto-height > .clip > .text {
      position: relative;
    }
    .layer.scale-locked > .scale-box,
    .layer.scale-locked > .clip > .scale-box {
      transform-origin: 0 0;
    }
    .layer.scale-locked > .scale-box > * {
      display: block;
      width: 100%;
      height: 100%;
      --ha-card-height: 100%;
    }
    .layer.auto-height > * {
      display: block;
      width: 100%;
    }
    ha-card.editing .layer {
      transition: none !important;
    }
    @keyframes lc-spin {
      to {
        rotate: 360deg;
      }
    }
    @keyframes lc-spin_reverse {
      to {
        rotate: -360deg;
      }
    }
    @keyframes lc-pulse {
      0%, 100% {
        scale: 1;
      }
      50% {
        scale: var(--lc-as, 1.08);
      }
    }
    @keyframes lc-breathe {
      0%, 100% {
        opacity: 1;
      }
      50% {
        opacity: var(--lc-ao, 0.35);
      }
    }
    @keyframes lc-float {
      0%, 100% {
        translate: 0 0;
      }
      50% {
        translate: var(--lc-ax, 0%) var(--lc-ay, -6%);
      }
    }
    @keyframes lc-bounce {
      0%, 100% {
        translate: 0 0;
        animation-timing-function: cubic-bezier(0.3, 0, 0.7, 0);
      }
      50% {
        translate: var(--lc-ax, 0%) var(--lc-ay, -15%);
        animation-timing-function: cubic-bezier(0.3, 1, 0.7, 1);
      }
    }
    @keyframes lc-shake {
      0%, 100% {
        translate: 0 0;
      }
      25% {
        translate: calc(-1 * var(--lc-ax, 2%)) calc(-1 * var(--lc-ay, 0%));
      }
      75% {
        translate: var(--lc-ax, 2%) var(--lc-ay, 0%);
      }
    }
    @keyframes lc-wobble {
      0%, 100% {
        rotate: 0deg;
      }
      25% {
        rotate: calc(-1 * var(--lc-ar, 6deg));
      }
      75% {
        rotate: var(--lc-ar, 6deg);
      }
    }
    @keyframes lc-glow {
      0%, 100% {
        filter: brightness(1);
      }
      50% {
        filter: brightness(var(--lc-ab, 1.5)) drop-shadow(0 0 var(--lc-gs, 12px) var(--lc-gc, rgba(255, 255, 255, 0.9)));
      }
    }
    @keyframes lc-ring {
      0%, 40%, 100% {
        rotate: 0deg;
      }
      5%, 15%, 25% {
        rotate: calc(-1 * var(--lc-ar, 12deg));
      }
      10%, 20%, 30% {
        rotate: var(--lc-ar, 12deg);
      }
    }
    @keyframes lc-blink {
      0%, 49% {
        opacity: 1;
      }
      50%, 100% {
        opacity: var(--lc-ao, 0);
      }
    }
    @keyframes lc-move {
      0%, 100% {
        translate: 0 0;
        scale: 1;
        rotate: 0deg;
        opacity: 1;
      }
      50% {
        translate: var(--lc-ax, 0%) var(--lc-ay, -10%);
        scale: var(--lc-as, 1);
        rotate: var(--lc-ar, 0deg);
        opacity: var(--lc-ao, 1);
      }
    }
    .defs {
      position: absolute;
      width: 0;
      height: 0;
    }
    .size-label {
      position: absolute;
      right: 6px;
      bottom: 6px;
      z-index: 10000;
      padding: 2px 8px;
      border-radius: 10px;
      font-size: 12px;
      font-family: var(--ha-font-family-body, sans-serif);
      background: rgba(0, 0, 0, 0.65);
      color: #fff;
      pointer-events: none;
    }
    .config-error,
    .child-error {
      padding: 12px 16px;
      color: var(--error-color, #db4437);
      font-size: 14px;
    }
  `,customElements.get("layer-card")||(customElements.define("layer-card",ia),function(){if(Eo||"undefined"==typeof window)return;Eo=!0;const e={capture:!0,passive:!0};window.addEventListener("pointerdown",Po,e),window.addEventListener("pointermove",Oo,e),window.addEventListener("pointerup",Ro,e),window.addEventListener("pointercancel",Ro,e);for(const t of["mousedown","mousemove","mouseup","click"])window.addEventListener(t,Oo,e);Element.prototype.getBoundingClientRect=function(){const e=Mo;return e&&!Co&&jo(this,e.chain)?To(e.chain,()=>Lo.call(this)):Lo.call(this)},Element.prototype.getClientRects=function(){const e=Mo;return e&&!Co&&jo(this,e.chain)?To(e.chain,()=>Ao.call(this)):Ao.call(this)}}(),window.customCards=window.customCards??[],window.customCards.push({type:"layer-card",name:"Layer Card",description:"Stack cards on top of each other as layers, with opacity, shadow, blur, rotation and conditions.",preview:!0,documentationURL:"https://github.com/wayj84/layer-card"}),window.__layerCardVersion=Zo,console.info(`%c LAYER-CARD %c ${Zo} `,"color: white; background: #3b6ee8; font-weight: 700","color: #3b6ee8"));export{Zo as CARD_VERSION,ia as LayerCard,Qo as validateConfig};
