const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),s=new WeakMap;let o=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const i=this.t;if(e&&void 0===t){const e=void 0!==i&&1===i.length;e&&(t=s.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&s.set(i,t))}return t}toString(){return this.cssText}};const n=(t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new o(s,t,i)},a=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new o("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:r,defineProperty:l,getOwnPropertyDescriptor:c,getOwnPropertyNames:d,getOwnPropertySymbols:h,getPrototypeOf:p}=Object,u=globalThis,g=u.trustedTypes,f=g?g.emptyScript:"",m=u.reactiveElementPolyfillSupport,y=(t,e)=>t,b={toAttribute(t,e){switch(e){case Boolean:t=t?f:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},v=(t,e)=>!r(t,e),_={attribute:!0,type:String,converter:b,reflect:!1,useDefault:!1,hasChanged:v};Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let $=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=_){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&l(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:o}=c(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const n=s?.call(this);o?.call(this,e),this.requestUpdate(t,n,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??_}static _$Ei(){if(this.hasOwnProperty(y("elementProperties")))return;const t=p(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(y("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(y("properties"))){const t=this.properties,e=[...d(t),...h(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(a(t))}else void 0!==t&&e.push(a(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,s)=>{if(e)i.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of s){const s=document.createElement("style"),o=t.litNonce;void 0!==o&&s.setAttribute("nonce",o),s.textContent=e.cssText,i.appendChild(s)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:b).toAttribute(e,i.type);this._$Em=t,null==o?this.removeAttribute(s):this.setAttribute(s,o),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),o="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:b;this._$Em=s;const n=o.fromAttribute(e,t.type);this[s]=n??this._$Ej?.get(s)??n,this._$Em=null}}requestUpdate(t,e,i,s=!1,o){if(void 0!==t){const n=this.constructor;if(!1===s&&(o=this[t]),i??=n.getPropertyOptions(t),!((i.hasChanged??v)(o,e)||i.useDefault&&i.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:o},n){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,n??e??this[t]),!0!==o||void 0!==n)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[y("elementProperties")]=new Map,$[y("finalized")]=new Map,m?.({ReactiveElement:$}),(u.reactiveElementVersions??=[]).push("2.1.2");const x=globalThis,w=t=>t,k=x.trustedTypes,S=k?k.createPolicy("lit-html",{createHTML:t=>t}):void 0,M="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,C="?"+E,L=`<${C}>`,A=document,N=()=>A.createComment(""),T=t=>null===t||"object"!=typeof t&&"function"!=typeof t,P=Array.isArray,z="[ \t\n\f\r]",O=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,R=/-->/g,B=/>/g,j=RegExp(`>|${z}(?:([^\\s"'>=/]+)(${z}*=${z}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),F=/'/g,D=/"/g,I=/^(?:script|style|textarea|title)$/i,W=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),U=W(1),H=W(2),q=Symbol.for("lit-noChange"),J=Symbol.for("lit-nothing"),G=new WeakMap,V=A.createTreeWalker(A,129);function Y(t,e){if(!P(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(e):e}const K=(t,e)=>{const i=t.length-1,s=[];let o,n=2===e?"<svg>":3===e?"<math>":"",a=O;for(let e=0;e<i;e++){const i=t[e];let r,l,c=-1,d=0;for(;d<i.length&&(a.lastIndex=d,l=a.exec(i),null!==l);)d=a.lastIndex,a===O?"!--"===l[1]?a=R:void 0!==l[1]?a=B:void 0!==l[2]?(I.test(l[2])&&(o=RegExp("</"+l[2],"g")),a=j):void 0!==l[3]&&(a=j):a===j?">"===l[0]?(a=o??O,c=-1):void 0===l[1]?c=-2:(c=a.lastIndex-l[2].length,r=l[1],a=void 0===l[3]?j:'"'===l[3]?D:F):a===D||a===F?a=j:a===R||a===B?a=O:(a=j,o=void 0);const h=a===j&&t[e+1].startsWith("/>")?" ":"";n+=a===O?i+L:c>=0?(s.push(r),i.slice(0,c)+M+i.slice(c)+E+h):i+E+(-2===c?e:h)}return[Y(t,n+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class X{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let o=0,n=0;const a=t.length-1,r=this.parts,[l,c]=K(t,e);if(this.el=X.createElement(l,i),V.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=V.nextNode())&&r.length<a;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(M)){const e=c[n++],i=s.getAttribute(t).split(E),a=/([.?@])?(.*)/.exec(e);r.push({type:1,index:o,name:a[2],strings:i,ctor:"."===a[1]?it:"?"===a[1]?st:"@"===a[1]?ot:et}),s.removeAttribute(t)}else t.startsWith(E)&&(r.push({type:6,index:o}),s.removeAttribute(t));if(I.test(s.tagName)){const t=s.textContent.split(E),e=t.length-1;if(e>0){s.textContent=k?k.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],N()),V.nextNode(),r.push({type:2,index:++o});s.append(t[e],N())}}}else if(8===s.nodeType)if(s.data===C)r.push({type:2,index:o});else{let t=-1;for(;-1!==(t=s.data.indexOf(E,t+1));)r.push({type:7,index:o}),t+=E.length-1}o++}}static createElement(t,e){const i=A.createElement("template");return i.innerHTML=t,i}}function Z(t,e,i=t,s){if(e===q)return e;let o=void 0!==s?i._$Co?.[s]:i._$Cl;const n=T(e)?void 0:e._$litDirective$;return o?.constructor!==n&&(o?._$AO?.(!1),void 0===n?o=void 0:(o=new n(t),o._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=o:i._$Cl=o),void 0!==o&&(e=Z(t,o._$AS(t,e.values),o,s)),e}class Q{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??A).importNode(e,!0);V.currentNode=s;let o=V.nextNode(),n=0,a=0,r=i[0];for(;void 0!==r;){if(n===r.index){let e;2===r.type?e=new tt(o,o.nextSibling,this,t):1===r.type?e=new r.ctor(o,r.name,r.strings,this,t):6===r.type&&(e=new nt(o,this,t)),this._$AV.push(e),r=i[++a]}n!==r?.index&&(o=V.nextNode(),n++)}return V.currentNode=A,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class tt{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=J,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Z(this,t,e),T(t)?t===J||null==t||""===t?(this._$AH!==J&&this._$AR(),this._$AH=J):t!==this._$AH&&t!==q&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>P(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==J&&T(this._$AH)?this._$AA.nextSibling.data=t:this.T(A.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=X.createElement(Y(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new Q(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=G.get(t.strings);return void 0===e&&G.set(t.strings,e=new X(t)),e}k(t){P(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const o of t)s===e.length?e.push(i=new tt(this.O(N()),this.O(N()),this,this.options)):i=e[s],i._$AI(o),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=w(t).nextSibling;w(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class et{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,o){this.type=1,this._$AH=J,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=J}_$AI(t,e=this,i,s){const o=this.strings;let n=!1;if(void 0===o)t=Z(this,t,e,0),n=!T(t)||t!==this._$AH&&t!==q,n&&(this._$AH=t);else{const s=t;let a,r;for(t=o[0],a=0;a<o.length-1;a++)r=Z(this,s[i+a],e,a),r===q&&(r=this._$AH[a]),n||=!T(r)||r!==this._$AH[a],r===J?t=J:t!==J&&(t+=(r??"")+o[a+1]),this._$AH[a]=r}n&&!s&&this.j(t)}j(t){t===J?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class it extends et{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===J?void 0:t}}class st extends et{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==J)}}class ot extends et{constructor(t,e,i,s,o){super(t,e,i,s,o),this.type=5}_$AI(t,e=this){if((t=Z(this,t,e,0)??J)===q)return;const i=this._$AH,s=t===J&&i!==J||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,o=t!==J&&(i===J||s);s&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class nt{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Z(this,t)}}const at=x.litHtmlPolyfillSupport;at?.(X,tt),(x.litHtmlVersions??=[]).push("3.3.3");const rt=(t,e,i)=>{const s=i?.renderBefore??e;let o=s._$litPart$;if(void 0===o){const t=i?.renderBefore??null;s._$litPart$=o=new tt(e.insertBefore(N(),t),t,void 0,i??{})}return o._$AI(t),o},lt=globalThis;let ct=class extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=rt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return q}};ct._$litElement$=!0,ct.finalized=!0,lt.litElementHydrateSupport?.({LitElement:ct});const dt=lt.litElementPolyfillSupport;let ht;dt?.({LitElement:ct}),(lt.litElementVersions??=[]).push("4.2.2");const pt=new Map;function ut(t){if(!t)return null;const e=t.trim().toLowerCase();if(pt.has(e))return pt.get(e);let i=null;const s=/^#([0-9a-f]{3,8})$/.exec(e);if(s){let t=s[1];t.length<=4&&(t=[...t].map(t=>t+t).join(""));const e=e=>parseInt(t.slice(e,e+2),16);i=[e(0),e(2),e(4),t.length>=8?e(6)/255:1]}else if(!e.includes("var(")){const t=/^rgba?\(([^)]+)\)$/.exec(e);if(t){const e=t[1].split(/[\s,/]+/).filter(Boolean).map(t=>t.endsWith("%")?parseFloat(t)/100*255:parseFloat(t)),s=t[1].split(/[\s,/]+/).filter(Boolean)[3];i=[e[0],e[1],e[2],void 0===s?1:s.endsWith("%")?parseFloat(s)/100:parseFloat(s)]}else if("undefined"!=typeof document&&(void 0===ht&&(ht=document.createElement("canvas").getContext("2d")),ht)){ht.fillStyle="#010203",ht.fillStyle=e;const t=String(ht.fillStyle);"#010203"===t&&"#010203"!==e||(i=t.startsWith("#")?ut(t):ut(t.replace(/\s+/g,"")))}}return pt.set(e,i),i}function gt(t){const e=t=>{const e=t/255;return e<=.03928?e/12.92:((e+.055)/1.055)**2.4};return.2126*e(t[0])+.7152*e(t[1])+.0722*e(t[2])}const ft=new Map,mt=new Map;const yt=new Map,bt=new Map;function vt(t,e){const i=yt.get(t);if("loading"===i)return void bt.get(t)?.add(e);if(void 0!==i)return i;if("undefined"==typeof Image)return null;yt.set(t,"loading"),bt.set(t,new Set([e]));const s=e=>{yt.set(t,e);const i=bt.get(t);bt.delete(t),i?.forEach(t=>t())},o=new Image;o.crossOrigin="anonymous",o.onload=()=>{try{const t=48,e=document.createElement("canvas");e.width=t,e.height=t;const i=e.getContext("2d",{willReadFrequently:!0});i.drawImage(o,0,0,t,t),s(function(t){const e=new Map;for(let i=0;i<t.length;i+=4){if(t[i+3]<128)continue;const s=t[i],o=t[i+1],n=t[i+2],a=Math.max(s,o,n),r=Math.min(s,o,n),l=(a+r)/510,c=(.15+(a===r?0:(a-r)/(255-Math.abs(a+r-255))))*(l<.08||l>.94?.2:1),d=s>>5<<6|o>>5<<3|n>>5,h=e.get(d)??{n:0,r:0,g:0,b:0,w:0};h.n++,h.r+=s,h.g+=o,h.b+=n,h.w+=c,e.set(d,h)}let i;for(const t of e.values())(!i||t.w>i.w)&&(i=t);if(!i)return null;const s=t=>Math.round(t/i.n).toString(16).padStart(2,"0");return`#${s(i.r)}${s(i.g)}${s(i.b)}`}(i.getImageData(0,0,t,t).data))}catch{s(null)}},o.onerror=()=>s(null),o.src=t}const _t=(t,e,i)=>({key:t,label:e,kind:"color",default:i}),$t=(t,e,i,s,o)=>({key:t,label:e,kind:"px",default:i,min:s,max:o,step:1}),xt=(t=1)=>({key:"opacity",label:"Opacity",kind:"opacity",default:t,min:0,max:1,step:.01}),wt=(t,e,i,s=200)=>({key:t,label:e,kind:"percent",default:i,min:0,max:s,step:1}),kt={drop_shadow:{label:"Drop shadow",params:[_t("color","Colour","rgba(0,0,0,0.5)"),$t("x","X",0,-50,50),$t("y","Y",4,-50,50),$t("blur","Blur",10,0,60),xt(1)]},inner_shadow:{label:"Inner shadow",params:[_t("color","Colour","rgba(0,0,0,0.6)"),$t("x","X",2,-30,30),$t("y","Y",2,-30,30),$t("blur","Blur",4,0,30),xt(1)]},outer_glow:{label:"Outer glow",params:[_t("color","Colour","rgba(255,255,200,0.9)"),$t("size","Size",10,0,60),xt(1)]},inner_glow:{label:"Inner glow",params:[_t("color","Colour","rgba(255,255,255,0.8)"),$t("size","Size",6,0,30),xt(1)]},stroke:{label:"Stroke",params:[_t("color","Colour","#ffffff"),$t("size","Size",2,1,20),xt(1)]},color_overlay:{label:"Colour overlay",params:[_t("color","Colour","#ffd600"),xt(1)]},dominant_color:{label:"Dominant colour fill",params:[_t("fallback","Colour until it's known","#444444"),xt(1)]},gradient_overlay:{label:"Gradient overlay",params:[xt(1)]},bevel_emboss:{label:"Bevel and emboss",params:[$t("size","Size",3,1,20),{key:"depth",label:"Depth",kind:"number",default:3,min:1,max:20,step:.5},{key:"angle",label:"Light angle",kind:"angle",default:225,min:0,max:360,step:1},{key:"altitude",label:"Altitude",kind:"angle",default:40,min:5,max:90,step:1},_t("highlight","Highlight","#ffffff"),xt(.8)]},blur:{label:"Blur",params:[$t("amount","Amount",3,0,40)]},backdrop_blur:{label:"Backdrop blur",params:[$t("amount","Amount",8,0,40)]},brightness:{label:"Brightness",params:[wt("amount","Amount",120,300)]},contrast:{label:"Contrast",params:[wt("amount","Amount",130,300)]},saturation:{label:"Saturation",params:[wt("amount","Amount",150,300)]},hue_rotate:{label:"Hue rotate",params:[{key:"amount",label:"Degrees",kind:"angle",default:90,min:0,max:360,step:1}]},grayscale:{label:"Greyscale",params:[wt("amount","Amount",100,100)]},invert:{label:"Invert",params:[wt("amount","Amount",100,100)]},sepia:{label:"Sepia",params:[wt("amount","Amount",100,100)]}};function St(t){const e={type:t};for(const i of kt[t].params)e[i.key]=i.default;return"gradient_overlay"===t&&(e.gradient={type:"linear",angle:90,colors:["#ff6a00","#ee0979"]}),e}function Mt(t){const e=t.gradient;return e&&Array.isArray(e.colors)?e:{type:"linear",angle:Number(t.angle??90),colors:[String(t.from??"#ff6a00"),String(t.to??"#ee0979")]}}function Et(t,e){const i=kt[t.type]?.params.find(t=>t.key===e),s=t[e];return null==s||""===s?i?.default??0:s}const Ct=new Set(["inner_shadow","inner_glow","color_overlay","dominant_color","gradient_overlay","bevel_emboss"]),Lt=new Set(["drop_shadow","outer_glow","stroke"]);function At(t,e){return e&&!1!==t.enabled&&Lt.has(t.type)&&!!t.blend&&"normal"!==t.blend}function Nt(t,e){return e>=1?t:`color-mix(in srgb, ${t} ${Math.round(1e3*Math.max(0,e))/10}%, transparent)`}function Tt(t,e){const i=e=>Ot(Et(t,e)),s=e=>String(Et(t,e)),o=t=>H`<filter id=${e} x="-50%" y="-50%" width="200%" height="200%" color-interpolation-filters="sRGB">${t}</filter>`;switch(t.type){case"drop_shadow":return o(H`<feGaussianBlur in="SourceAlpha" stdDeviation=${i("blur")/2} result="b" />
        <feOffset in="b" dx=${i("x")} dy=${i("y")} result="o" />
        <feFlood flood-color=${s("color")} flood-opacity=${i("opacity")} result="c" />
        <feComposite in="c" in2="o" operator="in" />`);case"outer_glow":return o(H`<feGaussianBlur in="SourceAlpha" stdDeviation=${i("size")/2} result="b" />
        <feFlood flood-color=${s("color")} flood-opacity=${i("opacity")} result="c" />
        <feComposite in="c" in2="b" operator="in" />`);case"stroke":return o(H`<feMorphology in="SourceAlpha" operator="dilate" radius=${i("size")} result="d" />
        <feFlood flood-color=${s("color")} flood-opacity=${i("opacity")} result="c" />
        <feComposite in="c" in2="d" operator="in" result="s" />
        <feComposite in="s" in2="SourceAlpha" operator="out" />`);default:return}}const Pt=["normal","multiply","screen","overlay","darken","lighten","color-dodge","color-burn","hard-light","soft-light","difference","exclusion","hue","saturation","color","luminosity"];function zt(t,e){return e&&"normal"!==e?H`<feBlend in=${t} in2="SourceGraphic" mode=${String(e)} result="bl" /><feComposite in="bl" in2="SourceAlpha" operator="in" />`:H`<feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in=${t} /></feMerge>`}const Ot=t=>"number"==typeof t?t:parseFloat(String(t))||0,Rt=new Set(["inner_shadow","inner_glow","stroke","color_overlay","dominant_color","gradient_overlay","bevel_emboss"]),Bt=t=>Rt.has(t.type);const jt=t=>t.replace(/'/g,"").replace(/[<>&]/g,"");function Ft(t,e,i){let s=0;for(;s<e.length-1&&e[s+1]<i;)s++;if(i<=e[0])return t[0];if(i>=e[e.length-1])return t[t.length-1];const o=ut(t[s]),n=ut(t[s+1]);if(!o||!n)return t[s];const a=(i-e[s])/(e[s+1]-e[s]||1),r=o.map((t,e)=>t+(n[e]-t)*a);return`rgba(${Math.round(r[0])},${Math.round(r[1])},${Math.round(r[2])},${r[3].toFixed(3)})`}function Dt(t,e,i){const s=e=>Ot(Et(t,e)),o=e=>String(Et(t,e));switch(t.type){case"inner_shadow":case"inner_glow":{const i="inner_glow"===t.type,n=i?0:s("x"),a=i?0:s("y"),r=s(i?"size":"blur");return H`<filter id=${e} x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">
        <feComponentTransfer in="SourceAlpha" result="inv"><feFuncA type="table" tableValues="1 0" /></feComponentTransfer>
        <feOffset in="inv" dx=${n} dy=${a} result="off" />
        <feGaussianBlur in="off" stdDeviation=${r/2} result="b" />
        <feFlood flood-color=${o("color")} flood-opacity=${s("opacity")} result="c" />
        <feComposite in="c" in2="b" operator="in" result="sh" />
        <feComposite in="sh" in2="SourceAlpha" operator="in" result="inner" />
        ${zt("inner",t.blend)}
      </filter>`}case"stroke":return H`<filter id=${e} x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">
        <feMorphology in="SourceAlpha" operator="dilate" radius=${s("size")} result="d" />
        <feFlood flood-color=${o("color")} flood-opacity=${s("opacity")} result="c" />
        <feComposite in="c" in2="d" operator="in" result="s" />
        <feMerge><feMergeNode in="s" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>`;case"dominant_color":case"color_overlay":return H`<filter id=${e} color-interpolation-filters="sRGB">
        <feFlood flood-color=${o("dominant_color"===t.type?"fallback":"color")} flood-opacity=${s("opacity")} result="c" />
        <feComposite in="c" in2="SourceAlpha" operator="in" result="o" />
        ${zt("o",t.blend)}
      </filter>`;case"gradient_overlay":return H`<filter id=${e} x="0" y="0" width="1" height="1" primitiveUnits="objectBoundingBox" color-interpolation-filters="sRGB">
        <feImage href=${function(t,e,i){e=Math.max(1,e),i=Math.max(1,i);const s=t.colors.length?t.colors:["#000","#fff"],o=s.length,n=s.map((e,i)=>"number"==typeof t.stops?.[i]?t.stops[i]:o>1?i/(o-1)*100:0),a=s.map((t,e)=>`<stop offset='${n[e]/100}' stop-color='${jt(t)}'/>`).join("");let r;if("radial"===t.type)r=`<defs><radialGradient id='g' gradientUnits='userSpaceOnUse' cx='${e/2}' cy='${i/2}' r='${Math.hypot(e,i)/2}'>${a}</radialGradient></defs><rect width='${e}' height='${i}' fill='url(#g)'/>`;else if("conic"===t.type){const o=Math.hypot(e,i),a=e/2,l=i/2,c=Number(t.angle??0),d=[];for(let t=0;t<360;t++){const e=t=>{const e=(c+t-90)*Math.PI/180;return`${(a+o*Math.cos(e)).toFixed(2)},${(l+o*Math.sin(e)).toFixed(2)}`};d.push(`<path d='M${a},${l}L${e(t)}L${e(t+1.5)}Z' fill='${jt(Ft(s,n,t/360*100+100/720))}'/>`)}r=d.join("")}else{const s=Number(t.angle??180)*Math.PI/180,o=Math.abs(e*Math.sin(s))+Math.abs(i*Math.cos(s)),n=Math.sin(s)*o/2,l=-Math.cos(s)*o/2;r=`<defs><linearGradient id='g' gradientUnits='userSpaceOnUse' x1='${e/2-n}' y1='${i/2-l}' x2='${e/2+n}' y2='${i/2+l}'>${a}</linearGradient></defs><rect width='${e}' height='${i}' fill='url(#g)'/>`}return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${e}' height='${i}' viewBox='0 0 ${e} ${i}' preserveAspectRatio='none'>${r}</svg>`)}`}(Mt(t),i?.width||100,i?.height||100)} x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="g" />
        <feComponentTransfer in="g" result="ga"><feFuncA type="linear" slope=${s("opacity")} /></feComponentTransfer>
        <feComposite in="ga" in2="SourceAlpha" operator="in" result="o" />
        ${zt("o",t.blend)}
      </filter>`;case"bevel_emboss":return H`<filter id=${e} color-interpolation-filters="sRGB">
        <feGaussianBlur in="SourceAlpha" stdDeviation=${s("size")} result="b" />
        <feSpecularLighting in="b" surfaceScale=${s("depth")} specularConstant="1" specularExponent="18" lighting-color=${o("highlight")} result="spec">
          <feDistantLight azimuth=${s("angle")} elevation=${s("altitude")} />
        </feSpecularLighting>
        <feComposite in="spec" in2="SourceAlpha" operator="in" result="si" />
        <feComponentTransfer in="si" result="sio"><feFuncA type="linear" slope=${s("opacity")} /></feComponentTransfer>
        ${t.blend&&"normal"!==t.blend?zt("sio",t.blend):H`<feComposite in="SourceGraphic" in2="sio" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" />`}
      </filter>`;default:return}}function It(t){if(Array.isArray(t.effects))return t.effects;const e=[];t.tint&&e.push({type:"color_overlay",color:t.tint,opacity:1}),void 0!==t.blur&&0!==Ot(t.blur)&&e.push({type:"blur",amount:Ot(t.blur)});const i=t.shadow;return i&&"none"!==i&&("string"==typeof i?e.push({type:"drop_shadow",css:i}):e.push({type:"drop_shadow",x:Ot(i.x??0),y:Ot(i.y??4),blur:Ot(i.blur??8),color:i.color??"rgba(0,0,0,0.4)"})),void 0!==t.backdrop_blur&&0!==Ot(t.backdrop_blur)&&e.push({type:"backdrop_blur",amount:Ot(t.backdrop_blur)}),e}const Wt=["sun","mon","tue","wed","thu","fri","sat"];function Ut(t){const e=/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(t.trim());if(e)return 60*Number(e[1])+Number(e[2])+(e[3]?Number(e[3])/60:0)}const Ht=t=>"undefined"!=typeof window&&"function"==typeof window.matchMedia&&window.matchMedia(t).matches;function qt(t){return null==t?[]:(Array.isArray(t)?t:[t]).map(t=>String(t))}function Jt(t,e){if(null==e||""===e)return;if("number"==typeof e)return e;const i=Number(e);if(!Number.isNaN(i))return i;const s=t.states[e]?.state,o=Number(s);return void 0===s||Number.isNaN(o)?void 0:o}function Gt(t){return qt(t).flatMap(t=>t.split(",")).map(t=>t.trim()).filter(Boolean)}function Vt(t,e,i){const s=t.states[e],o=t.states[i];if(!s)return!1;if("zone.home"===i&&"home"===s.state)return!0;if(o&&s.state===o.attributes?.friendly_name)return!0;if(s.state===i.replace(/^zone\./,""))return!0;const n=Number(s.attributes?.latitude),a=Number(s.attributes?.longitude),r=Number(o?.attributes?.latitude),l=Number(o?.attributes?.longitude),c=Number(o?.attributes?.radius??100);if(![n,a,r,l].every(Number.isFinite))return!1;const d=Math.PI/180,h=Math.sin((r-n)*d/2)**2+Math.cos(n*d)*Math.cos(r*d)*Math.sin((l-a)*d/2)**2;return 12742e3*Math.asin(Math.sqrt(h))<=c+Number(s.attributes?.gps_accuracy??0)}function Yt(t){if(null==t||""===t)return 0;if("number"==typeof t)return 1e3*t;if("object"==typeof t){const e=t;return 1e3*(60*(60*(e.hours??0)+(e.minutes??0))+(e.seconds??0))}const e=/^(-)?(\d+):(\d{2})(?::(\d{2}))?$/.exec(String(t).trim());return e?(e[1]?-1:1)*(60*(60*Number(e[2])+Number(e[3]))+Number(e[4]??0))*1e3:1e3*Number(t)||0}function Kt(t,e,i){const s=t.states["sun.sun"],o=Date.parse(String(s?.attributes?.["sunrise"===e?"next_rising":"next_setting"]??""));if(Number.isNaN(o))return;return new Date(o).toDateString()===i.toDateString()?o:o-864e5}const Xt=new Map,Zt="layer-card-template";function Qt(t,e){const i=String(t.value_template??"");if(!i)return!1;if(!Xt.has(i)){Xt.set(i,void 0);const t=e.connection;t?.subscribeMessage?.(t=>{if(!t||!("result"in t))return;const e=function(t){if("boolean"==typeof t)return t;if("number"==typeof t)return 0!==t;const e=String(t??"").trim().toLowerCase();if(["true","yes","on","enable"].includes(e))return!0;const i=Number(e);return""!==e&&!Number.isNaN(i)&&0!==i}(t.result);Xt.get(i)!==e&&(Xt.set(i,e),"undefined"!=typeof window&&window.dispatchEvent(new Event(Zt)))},{type:"render_template",template:i})?.catch(()=>{})}return!0===Xt.get(i)}function te(t,e){const i=function(t,e){const i="string"==typeof t.entity_id?t.entity_id:void 0;if(i&&e.states[i])return i;const s=e.entities??{},o=Object.values(s),n=i?o.find(t=>t.id===i):void 0;if(n)return n.entity_id;const a=t.domain?`${t.domain}.`:"",r=o.filter(e=>e.device_id&&e.device_id===t.device_id&&e.entity_id.startsWith(a));return r.find(t=>e.states[t.entity_id])?.entity_id??r[0]?.entity_id}(t,e),s=i?e.states[i]:void 0;if(!s)return!1;const o=String(t.type??""),n=i=>{const s=Number(i);return null!=i&&""!==i&&!Number.isNaN(s)&&((void 0===t.above||s>Number(Jt(e,t.above)))&&(void 0===t.below||s<Number(Jt(e,t.below))))},a=i.split(".")[0];if("is_position"===o)return n(s.attributes?.current_position);if("is_tilt_position"===o)return n(s.attributes?.current_tilt_position);if("is_hvac_mode"===o)return s.state===t.hvac_mode;if("is_preset_mode"===o)return s.attributes?.preset_mode===t.preset_mode;if("is_mode"===o)return s.attributes?.mode===t.mode;if("selected_option"===o)return s.state===t.option;if("is_value"===o||"sensor"===a||"number"===a||"input_number"===a)return n(s.state);if("binary_sensor"===a)return/^is_(no|not)_|^is_off$/.test(o)?"off"===s.state:"on"===s.state;if("is_not_home"===o)return"not_home"===s.state;const r=/^is_(not_)?(.+)$/.exec(o);if(!r)return!1;const l=r[2];return r[1]?s.state!==l:s.state===l}function ee(t,e,i=Ht,s=()=>new Date){const o=t.entity_id||t.entity;switch(t.condition){case"numeric_state":{const i=function(t,e,i){if(!e)return;const s=t.states[e];if(s){if(i){const t=s.attributes?.[i];return null==t?void 0:String(t)}return s.state}}(e,o,t.attribute),s=Number(i);if(void 0===i||""===i||Number.isNaN(s))return!1;const n=Jt(e,t.above),a=Jt(e,t.below);return(void 0===t.above||void 0!==n&&s>n)&&(void 0===t.below||void 0!==a&&s<a)}case"screen":return!!t.media_query&&i(t.media_query);case"user":return!!e.user&&qt(t.users).includes(e.user.id);case"time":return function(t,e){if(t.weekdays?.length&&!t.weekdays.includes(Wt[e.getDay()]))return!1;const i=60*e.getHours()+e.getMinutes()+e.getSeconds()/60,s=t.after?Ut(t.after):void 0,o=t.before?Ut(t.before):void 0;return void 0!==s&&void 0!==o&&s>o?i>=s||i<o:!(void 0!==s&&i<s||void 0!==o&&i>=o)}(t,s());case"location":{const i=e.user?.id,s=i?Object.values(e.states).find(t=>t.entity_id.startsWith("person.")&&t.attributes?.user_id===i):void 0;if(!s)return!1;if(t.target&&"object"==typeof t.target){const i=function(t,e){const i=new Set(Gt(e.entity_id).filter(t=>t.startsWith("zone."))),s=Object.values(t.entities??{}).filter(t=>t.entity_id.startsWith("zone.")),o=t.areas??{},n=new Set(Gt(e.area_id));for(const t of Gt(e.floor_id))for(const[e,i]of Object.entries(o))i.floor_id===t&&n.add(e);const a=new Set(Gt(e.label_id));for(const t of s)(t.area_id&&n.has(t.area_id)||t.labels?.some(t=>a.has(t)))&&i.add(t.entity_id);return[...i]}(e,t.target),o="active_zone"===t.match_mode?i.some(t=>s.state===e.states[t]?.attributes?.friendly_name||"zone.home"===t&&"home"===s.state):i.some(t=>Vt(e,s.entity_id,t));return!!o||!0===t.away&&"not_home"===s.state}return!!qt(t.locations).includes(s.state)||!0===t.away&&"not_home"===s.state}case"device":return te(t,e);case"sun":return function(t,e,i){const s=i.getTime();if(t.after){const o=Kt(e,String(t.after),i);if(void 0===o||s<o+Yt(t.after_offset))return!1}if(t.before){const o=Kt(e,String(t.before),i);if(void 0===o||s>=o+Yt(t.before_offset))return!1}return!0}(t,e,s());case"zone":{const i=Gt(t.entity_id??t.entity),s=Gt(t.zone);return i.length>0&&s.length>0&&i.every(t=>s.some(i=>Vt(e,t,i)))}case"template":return Qt(t,e);case"and":return!t.conditions||ie(t.conditions,e,i,s);case"or":return!t.conditions||t.conditions.some(t=>ee(t,e,i,s));case"not":return!t.conditions||!ie(t.conditions,e,i,s);default:{const i=o?e.states[o]:void 0;let s="unknown";if(i)if(t.attribute){const e=i.attributes?.[t.attribute];s=null==e?"unknown":String(e)}else s=i.state;const n=t.state??t.state_not;if(void 0===n)return!1;const a=qt(n);for(const t of[...a])e.states[t]&&a.push(e.states[t].state);return void 0!==t.state&&null!==t.state?a.includes(s):!a.includes(s)}}}function ie(t,e,i=Ht,s=()=>new Date){return(t??[]).every(t=>ee(t,e,i,s))}function se(t,e=new Set){for(const i of t??[])"screen"===i.condition&&i.media_query&&e.add(i.media_query),i.conditions&&se(i.conditions,e);return e}function oe(t){return(t??[]).some(t=>"time"===t.condition||"sun"===t.condition||oe(t.conditions))}function ne(t,e){for(const i of t??[])if(i){if("location"===i.condition)return!1;if("device"===i.condition||"template"===i.condition)return!1;if("sun"===i.condition&&e.add("sun.sun"),"zone"===i.condition)for(const t of[...Gt(i.zone),...Gt(i.entity_id)])e.add(t);for(const t of[i.entity,i.entity_id])"string"==typeof t&&t&&e.add(t);for(const t of[...qt(i.state),...qt(i.state_not),i.above,i.below])"string"==typeof t&&t.includes(".")&&e.add(t);if(i.conditions&&!ne(i.conditions,e))return!1}return!0}function ae(){const t=window;if(!t.__layerCardBus){const e=new EventTarget;e.active=0,e.selected=-1,e.multi=[],e.cards=new Set;let i={};try{i=JSON.parse(localStorage.getItem("layer-card-view")??"{}")}catch{}e.grid=Number(i.grid)||0,e.rulers=!!i.rulers,e.dashWidth=0,e.widthMode="auto",e.customWidth=1200,e.rects=[],e.canvas={width:0,height:0},e.mode="move",e.showAll=!!i.showAll,e.layout="",t.__layerCardBus=e}return t.__layerCardBus}function re(t,e){ae().dispatchEvent(new CustomEvent(t,{detail:e}))}function le(t,e="%"){if(null==t||""===t)return e;if("number"==typeof t)return"%";const i=t.trim();return"auto"===i?"auto":i.endsWith("px")?"px":"%"}const ce=(t,e)=>Math.round(t/e)*e;function de(t,e,i,s){if("px"===(s??le(i))||e<=0)return`${Math.round(t)}px`;const o=Number(ce(t/e*100,.1).toFixed(1));return"string"==typeof i&&i.trim().endsWith("%")?`${o}%`:o}function he(t,e,i,s){if("auto"===e)return"auto";const o="auto"===le(t)||void 0===t?s:function(t,e,i=0){if(null==t||""===t)return i;if("number"==typeof t)return t/100*e;const s=t.trim();return"auto"===s?i:s.endsWith("px")?parseFloat(s):parseFloat(s)/100*e}(t,i,s);return"px"===e?`${Math.round(o)}px`:Number(ce(o/i*100,.1).toFixed(1))}function pe(t,e,i){const s=[...t],[o]=s.splice(e,1);return s.splice(Math.max(0,Math.min(s.length,i)),0,o),s}function ue(t,e){if(t.length<3)return t;const i="x"===e?"left":"top",s="x"===e?"width":"height",o=t.map((t,e)=>({r:t,i:e})).sort((t,e)=>t.r[i]-e.r[i]),n=o[0].r,a=o[o.length-1].r,r=o.reduce((t,e)=>t+e.r[s],0),l=(a[i]+a[s]-n[i]-r)/(o.length-1),c=[...t];let d=n[i];for(const t of o)c[t.i]={...t.r,[i]:d},d+=t.r[s]+l;return c}const ge=[{id:"iphone",label:"iPhone",width:393,height:852,orientation:"portrait"},{id:"iphone_max",label:"iPhone Pro Max / Plus",width:430,height:932,orientation:"portrait"},{id:"ipad_97",label:'iPad, older 9.7"',width:768,height:1024,orientation:"landscape"},{id:"ipad_102",label:'iPad, 10.2"',width:810,height:1080,orientation:"landscape"},{id:"ipad_11",label:'iPad, newer 11" / Air',width:820,height:1180,orientation:"landscape"},{id:"ipad_pro_13",label:'iPad Pro 12.9" / 13"',width:1024,height:1366,orientation:"landscape"},{id:"hd_16_9",label:"16:9 (1920 × 1080)",width:1080,height:1920,orientation:"landscape"},{id:"4_3",label:"4:3 (1024 × 768)",width:768,height:1024,orientation:"landscape"}];function fe(t,e){const i=Math.min(t.width,t.height),s=Math.max(t.width,t.height);return"portrait"===e?{width:i,height:s}:{width:s,height:i}}const me=["x","y","width","height","rotation","hidden"];function ye(t,e,i){if(!i||!t)return e;const s={},o={};for(const[t,i]of Object.entries(e))(me.includes(t)?s:o)[t]=i;if(!Object.keys(s).length)return e;const n={...t.layouts?.[i]??{},...s};for(const t of Object.keys(n))void 0===n[t]&&delete n[t];return{...o,layouts:{...t.layouts??{},[i]:n}}}function be(t,e){const i=e?t.layouts?.[e]:void 0;return i?{...t,...i}:t}function ve(t,e){const i=e?t.layouts?.find(t=>t.id===e)?.design:void 0,s=i&&i.width>0&&i.height>0?i:t.design,o=Math.max(1,Math.round(Number(s?.pages)||1));return s&&o>1?{...s,height:s.height*o,pages:o}:s}function _e(t){if(!t)return 0;const e=Math.max(1,Math.round(Number(t.pages)||1));return t.height/e}function $e(t,e,i){return"number"==typeof t?Math.round(t*e/i*100)/100:"string"==typeof t&&/^-?[\d.]+%$/.test(t.trim())?Math.round(parseFloat(t)*e/i*100)/100+"%":t}function xe(t){const e=new Map;return t.forEach((t,i)=>{t.id&&(t.folder||t.share)&&e.set(t.id,i)}),e}function we(t){const e=xe(t),i=[],s=new Map;t.forEach((o,n)=>{const a=void 0!==o.parent?e.get(o.parent):void 0;if(void 0===a||a===n||o.share&&t[a].share)i.push(n);else{const t=s.get(a)??[];t.push(n),s.set(a,t)}});const o=new Set,n=t=>{if(!o.has(t)){o.add(t);for(const e of s.get(t)??[])n(e)}};return i.forEach(n),t.forEach((t,e)=>{if(!o.has(e)){for(const[t,i]of s)i.includes(e)&&s.set(t,i.filter(t=>t!==e));i.push(e),n(e)}}),i.sort((t,e)=>t-e),{top:i,kids:s}}function ke(t,e){const{kids:i}=we(t),s=[],o=t=>{for(const n of i.get(t)??[])s.includes(n)||n===e||(s.push(n),o(n))};return o(e),s}let Se,Me,Ee,Ce,Le=0;function Ae(t){return`${t}_${Date.now().toString(36)}${(++Le).toString(36)}`}function Ne(t,e,i){if(!t||!e||!i||i.length<8||!i.some(t=>Number(t)))return;const s=i.map(t=>Number(t)||0),o=s[0]/100*t,n=s[1]/100*e,a=t+s[2]/100*t,r=s[3]/100*e,l=t+s[4]/100*t,c=e+s[5]/100*e,d=s[6]/100*t,h=e+s[7]/100*e,p=o-a+l-d,u=n-r+c-h,g=a-l,f=d-l,m=r-c,y=h-c,b=g*y-f*m;if(!b)return;const v=(p*y-f*u)/b,_=(g*u-p*m)/b,$=d-o+_*d,x=r-n+v*r,w=h-n+_*h,k=t=>Number(t.toFixed(8));return`matrix3d(${k((a-o+v*a)/t)}, ${k(x/t)}, 0, ${k(v/t)}, ${k($/e)}, ${k(w/e)}, 0, ${k(_/e)}, 0, 0, 1, 0, ${k(o)}, ${k(n)}, 0, 1)`}const Te={rectangle:"Rectangle",ellipse:"Ellipse",line:"Line",triangle:"Triangle",polygon:"Polygon",star:"Star"};function Pe(t,e){return void 0===e||e>=1?t:`color-mix(in srgb, ${t} ${Math.round(1e3*Math.max(0,e))/10}%, transparent)`}function ze(t,e){const i=(t?.colors??[]).filter(Boolean).map(t=>Pe(t,e));if(!t||0===i.length)return;if(1===i.length)return i[0];const s=t.stops,o=i.map((t,e)=>s&&"number"==typeof s[e]?`${t} ${s[e]}%`:t).join(", ");return"radial"===t.type?`radial-gradient(circle, ${o})`:"conic"===t.type?`conic-gradient(from ${Number(t.angle??0)}deg, ${o})`:`linear-gradient(${Number(t.angle??180)}deg, ${o})`}function Oe(t){if("triangle"===t.type)return"50,0 100,100 0,100";const e=Math.max(3,Math.min(24,Math.round(Number(t.sides??("star"===t.type?5:6))))),i=[],s="star"===t.type?2*e:e;for(let e=0;e<s;e++){const o="star"===t.type&&e%2?20:50,n=2*Math.PI*e/s-Math.PI/2;i.push(`${(50+o*Math.cos(n)).toFixed(2)},${(50+o*Math.sin(n)).toFixed(2)}`)}return i.join(" ")}let Re=0;const Be=/^-?\d+(\.\d+)?(px|%)$/;function je(t,e){if(null==t||""===t)return e;if("number"==typeof t)return`${t}%`;const i=t.trim();if("auto"===i)return"auto";if(/^-?\d+(\.\d+)?$/.test(i))return`${i}%`;if(Be.test(i))return i;throw new Error(`Invalid length "${t}". Use a number, "NNpx", "NN%" or "auto".`)}function Fe(t){if(null==t||""===t)return;if("number"==typeof t){if(t<=0)throw new Error("aspect_ratio must be positive");return String(t)}const e=t.trim().match(/^(\d+(?:\.\d+)?)\s*[:/x]\s*(\d+(?:\.\d+)?)$/);if(e)return`${e[1]} / ${e[2]}`;if(/^\d+(\.\d+)?$/.test(t.trim()))return t.trim();throw new Error(`Invalid aspect_ratio "${t}". Use e.g. "16:9".`)}const De=["x","y","width","height","rotation","opacity","background","color"],Ie=new Set(["x","y","width","height"]);function We(t){return!!t&&"object"==typeof t&&!Array.isArray(t)&&"string"==typeof t.entity}function Ue(t,e,i){const s=i.states?.[t.entity],o=s?t.attribute?s.attributes?.[t.attribute]:s.state:void 0;if(null==o)return t.default;if(t.map){const e=t.map[String(o)];return void 0!==e?e:t.map.default??t.default}const n="number"==typeof o?o:parseFloat(String(o));if(void 0!==t.min&&void 0!==t.max){if(!isFinite(n))return t.default;const i=t.max===t.min?0:Math.min(1,Math.max(0,(n-t.min)/(t.max-t.min))),s=t.from??t.min,o=t.to??t.max,a=Number((s+i*(o-s)).toFixed(3));return Ie.has(e)&&"px"===t.unit?`${a}px`:a}return Ie.has(e)||"rotation"===e||"opacity"===e?isFinite(n)?Ie.has(e)&&"px"===t.unit?`${n}px`:n:t.default:String(o)}const He=/\{\{\s*(.+?)\s*\}\}/g;const qe=/^(?:states\(\s*['"]([a-z_]+\.[\w]+)['"]\s*\)|([a-z_]+\.[\w]+)(?:\.([\w]+))?)$/,Je=/^(\w+)(?:\((.*)\))?$/,Ge=new Set(["round","unit","upper","lower","title","default","ago","time","date","datetime","number","multiply","divide","add","subtract","abs","map","replace"]);function Ve(t){const e=[];let i="",s="",o=0;for(const n of t){if(s)n===s&&(s="");else if("'"===n||'"'===n)s=n;else if("("===n)o++;else if(")"===n)o--;else if("|"===n&&0===o){e.push(i.trim()),i="";continue}i+=n}return e.push(i.trim()),e}function Ye(t,e){if(t)for(const i of t.matchAll(He)){const[t]=Ve(i[1]),s=qe.exec(t.trim());s&&e.add(s[1]??s[2])}}const Ke=new Map;function Xe(t,e){if(!Ke.has(t)){Ke.set(t,void 0);const i=e?.connection,s=i?.subscribeMessage?.(e=>{if(!e||!("result"in e))return;const i=null===e.result||void 0===e.result?"":String(e.result);Ke.get(t)!==i&&(Ke.set(t,i),"undefined"!=typeof window&&window.dispatchEvent(new Event("layer-card-template")))},{type:"render_template",template:t});s?s.catch(()=>Ke.delete(t)):Ke.delete(t)}return Ke.get(t)??""}function Ze(t){if(t instanceof Date)return t;if("number"==typeof t)return new Date(t>1e12?t:1e3*t);const e=String(t??"").trim();if(!e)return;if(/^\d+(\.\d+)?$/.test(e))return Ze(Number(e));const i=new Date(e);return isNaN(i.getTime())?void 0:i}function Qe(t,e){const i=(t.getTime()-Date.now())/1e3,s=Math.abs(i),o=[["second",1],["minute",60],["hour",3600],["day",86400],["week",604800],["month",2629800],["year",31557600]];let n=o[0];for(const t of o)s>=t[1]&&(n=t);return s<45?new Intl.RelativeTimeFormat(e,{numeric:"auto"}).format(0,"second"):new Intl.RelativeTimeFormat(e,{numeric:"auto"}).format(Math.round(i/n[1]),n[0])}function ti(t){return t?function(t){const e=[];let i="",s="";for(const o of t){if(s)o===s&&(s="");else if("'"===o||'"'===o)s=o;else if(","===o){e.push(i),i="";continue}i+=o}return e.push(i),e}(t).map(t=>t.trim().replace(/^['"]|['"]$/g,"")):[]}function ei(t,e,i=!1){const s=t=>{const e=null==t?"":String(t);return i?e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"):e};if(t.includes("{%")||t.includes("{#"))return Xe(t,e);const o=function(t){return(t?.locale?.language??t?.language)||void 0}(e);return t.replace(He,(t,i)=>{if(!function(t){const[e,...i]=Ve(t);return!("now"!==e&&!qe.test(e))&&i.every(t=>{const e=Je.exec(t);return!!e&&Ge.has(e[1])})}(i))return s(Xe(`{{ ${i} }}`,e));const[n,...a]=Ve(i);let r,l;if("now"===n)l=new Date;else{const t=qe.exec(n),i=t[1]??t[2];r=e?.states?.[i];const s=t[3];l=r?s&&"state"!==s?"last_changed"===s||"last_updated"===s?r[s]:r.attributes?.[s]:r.state:void 0}for(const t of a){const e=Je.exec(t);if(!e)continue;const i=(e[2]??"").trim(),[s,n]=ti(i),a=parseFloat(String(l));switch(e[1]){case"round":isFinite(a)&&(l=a.toFixed(Math.max(0,Number(s)||0)));break;case"number":if(isFinite(a)){const t=void 0===s||""===s?void 0:Math.max(0,Number(s)||0);l=new Intl.NumberFormat(o,void 0===t?{}:{minimumFractionDigits:t,maximumFractionDigits:t}).format(a)}break;case"unit":{const t=r?.attributes?.unit_of_measurement;void 0!==l&&t&&(l=`${l}${"%"===t||String(t).startsWith("°")?"":" "}${t}`);break}case"upper":l=String(l??"").toUpperCase();break;case"lower":l=String(l??"").toLowerCase();break;case"title":l=String(l??"").replace(/\b\w/g,t=>t.toUpperCase());break;case"default":null!=l&&""!==l&&"unavailable"!==l&&"unknown"!==l||(l=s??"");break;case"ago":{const t=Ze(l);t&&(l=Qe(t,o));break}case"time":case"date":case"datetime":{const t=Ze(l);if(!t)break;const i=["short","medium","long","full"].includes(s??"")?s:"time"===e[1]?"short":"medium";l=new Intl.DateTimeFormat(o,"time"===e[1]?{timeStyle:i}:"date"===e[1]?{dateStyle:i}:{dateStyle:i,timeStyle:"short"}).format(t);break}case"multiply":isFinite(a)&&(l=a*Number(s));break;case"divide":isFinite(a)&&Number(s)&&(l=a/Number(s));break;case"add":isFinite(a)&&(l=a+Number(s));break;case"subtract":isFinite(a)&&(l=a-Number(s));break;case"abs":isFinite(a)&&(l=Math.abs(a));break;case"map":{const t=ti(i),e=String(l??"");let s;for(let i=0;i+1<t.length;i+=2)t[i]===e&&(s=t[i+1]);void 0===s&&t.length%2==1&&(s=t[t.length-1]),void 0!==s&&(l=s);break}case"replace":void 0!==s&&(l=String(l??"").split(s).join(n??""))}}return s(l)})}const ii=new Set(["B","STRONG","I","EM","U","S","STRIKE","BR","DIV","P","SPAN","FONT"]),si=new Set(["font-family","font-size","color","font-weight","font-style","text-decoration","text-decoration-line","text-align","background-color","letter-spacing"]);function oi(t){return!!t&&/<\/?(b|strong|i|em|u|s|strike|br|div|p|span|font)\b/i.test(t)}function ni(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ai(t){const e=[];for(const i of t.split(";")){const t=i.indexOf(":");if(t<0)continue;const s=i.slice(0,t).trim().toLowerCase(),o=i.slice(t+1).trim();si.has(s)&&o&&!/url\(|expression|javascript:|[<>]/i.test(o)&&e.push(`${s}: ${o}`)}return e.join("; ")}const ri={1:"10px",2:"13px",3:"16px",4:"18px",5:"24px",6:"32px",7:"48px"};function li(t,e){if(3===t.nodeType)return[e.createTextNode(t.textContent??"")];if(1!==t.nodeType)return[];const i=t,s=[...i.childNodes].flatMap(t=>li(t,e));if(i.dataset?.expr)return[e.createTextNode(`{{ ${i.dataset.expr} }}`)];if(!ii.has(i.tagName))return s;let o=i.tagName.toLowerCase(),n=ai(i.getAttribute("style")??"");if("font"===o){const t=[],e=i.getAttribute("face"),s=i.getAttribute("color"),a=i.getAttribute("size");e&&t.push(`font-family: ${e}`),s&&t.push(`color: ${s}`),a&&ri[a]&&t.push(`font-size: ${ri[a]}`),n=ai([n,...t].filter(Boolean).join("; ")),o="span"}"p"===o&&(o="div");const a=e.createElement(o);n&&a.setAttribute("style",n);for(const t of s)a.appendChild(t);return"span"!==o||n?[a]:s}const ci=new Map;function di(t){const e=ci.get(t);if(void 0!==e)return e;let i;if("undefined"==typeof DOMParser)i=t.replace(/<[^>]*>/g,"");else{const e=(new DOMParser).parseFromString(`<body>${t}</body>`,"text/html"),s=e.createElement("div");for(const t of[...e.body.childNodes].flatMap(t=>li(t,e)))s.appendChild(t);i=s.innerHTML}return ci.size>200&&ci.clear(),ci.set(t,i),i}const hi=["Roboto","Open Sans","Lato","Montserrat","Poppins","Inter","Raleway","Nunito","Oswald","Playfair Display","Merriweather","Source Sans 3","Ubuntu","Rubik","Work Sans","Quicksand","Mulish","Barlow","Bebas Neue","Anton","Archivo","Josefin Sans","Kanit","Fira Sans","PT Serif","Lora","Libre Baskerville","DM Sans","DM Serif Display","Manrope","Space Grotesk","Outfit","Lexend","Comfortaa","Pacifico","Lobster","Dancing Script","Caveat","Shadows Into Light","Permanent Marker","Satisfy","Great Vibes","Righteous","Orbitron","Audiowide","Press Start 2P","VT323","Share Tech Mono","Roboto Mono","JetBrains Mono","Abril Fatface","Alfa Slab One","Teko","Exo 2","Cinzel"],pi=new Set(["system-ui","sans-serif","serif","monospace","cursive","fantasy","arial","helvetica","georgia","times new roman","courier new","verdana","tahoma","trebuchet ms","impact","inherit","initial"]),ui=new Set;function gi(t){const e=t.trim().replace(/^['"]|['"]$/g,"");return!!e&&!e.startsWith("var(")&&!pi.has(e.toLowerCase())}function fi(t){if("undefined"==typeof document)return;const e=[];for(const i of t){const t=i.trim().replace(/^['"]|['"]$/g,"");!t||t.startsWith("var(")||pi.has(t.toLowerCase())||ui.has(t)||(ui.add(t),e.push(t))}if(e.length)for(const t of e){const e=document.createElement("link");e.rel="stylesheet",e.href=`https://fonts.googleapis.com/css2?family=${encodeURIComponent(t).replace(/%20/g,"+")}&display=swap`,document.head.appendChild(e)}}function mi(t,e){const i=[];e&&i.push(e.split(",")[0]);for(const e of(t??"").matchAll(/font-family:\s*([^;"]+|"[^"]+")/gi))i.push(e[1].split(",")[0].replace(/&quot;/g,""));for(const e of(t??"").matchAll(/face="([^"]+)"/gi))i.push(e[1].split(",")[0]);return i}const yi=["x","y","width","height","rotation","opacity","background","color","tint","effects","shadow","blur","backdrop_blur","blend_mode","radius","mask","background_gradient","background_image","background_opacity","background_video","auto_color","text_shadow","skew_x","skew_y","warp","crop","transition","animation","interactive","overflow","hidden","css"];function bi(t,e,i,s,o=!1,n=!1){const a=[],r=(t,e)=>{void 0!==e&&a.push(`${t}: ${e}`)};r("left",je(t.x,"0%")),r("top",je(t.y,"0%")),r("width",je(t.width,"100%"));r("height",je(t.height,"auto")),r("z-index",String(i));const l=vi(t);l&&r("transform",l),void 0!==t.opacity&&null!==t.opacity&&r("opacity",String(Math.min(1,Math.max(0,Number(t.opacity)))));const c=[],d=[];if(It(t).forEach((t,e)=>{if(!1===t.enabled||At(t,n))return;if("backdrop_blur"===t.type)return void d.push(`blur(${Number(Et(t,"amount"))||0}px)`);const i=function(t,e){const i=e=>Ot(Et(t,e));switch(t.type){case"drop_shadow":return"string"==typeof t.css?`drop-shadow(${t.css})`:`drop-shadow(${i("x")}px ${i("y")}px ${i("blur")}px ${Nt(String(Et(t,"color")),i("opacity"))})`;case"outer_glow":return`drop-shadow(0 0 ${i("size")}px ${Nt(String(Et(t,"color")),i("opacity"))})`;case"blur":return`blur(${i("amount")}px)`;case"brightness":return`brightness(${i("amount")}%)`;case"contrast":return`contrast(${i("amount")}%)`;case"saturation":return`saturate(${i("amount")}%)`;case"hue_rotate":return`hue-rotate(${i("amount")}deg)`;case"grayscale":return`grayscale(${i("amount")}%)`;case"invert":return`invert(${i("amount")}%)`;case"sepia":return`sepia(${i("amount")}%)`;case"backdrop_blur":return;default:return Rt.has(t.type)?`url(#${e})`:void 0}}(t,`${s??"lc"}-${e}`);i&&c.push(i)}),c.length&&r("filter",c.join(" ")),d.length&&(r("backdrop-filter",d.join(" ")),r("-webkit-backdrop-filter",d.join(" "))),t.color){r("color",t.color);for(const e of["--primary-text-color","--secondary-text-color","--state-icon-color","--paper-item-icon-color","--ha-card-header-color","--mdc-theme-text-primary-on-background"])r(e,t.color)}let h=t.background;const p=t.background_image,u="number"==typeof t.background_opacity&&t.background_opacity<1?Math.max(0,t.background_opacity):void 0,g=ze(t.background_gradient,p?.url?void 0:u);if(p?.url||t.background_video?.url||t.background_video?.entity?h="transparent-fill":g&&(h=g),"transparent"===h||"none"===h)r("--ha-card-background","transparent"),r("--card-background-color","transparent"),r("--ha-card-box-shadow","none"),r("--ha-card-border-width","0"),r("--ha-card-backdrop-filter","none");else if("transparent-fill"===h)r("--ha-card-background","transparent"),r("--ha-card-backdrop-filter","none");else if(h&&"default"!==h){const t=g?h:Pe(h,u);r("--ha-card-background",t),g||r("--card-background-color",t)}else void 0!==u&&r("--ha-card-background",Pe("var(--card-background-color, #fff)",u));if(t.blend_mode&&"normal"!==t.blend_mode&&r("mix-blend-mode",t.blend_mode),void 0!==t.radius&&""!==t.radius&&0!==t.radius){const e="number"==typeof t.radius?`${t.radius}px`:String(t.radius);r("border-radius",e),r("overflow","hidden"),r("--ha-card-border-radius",e)}if(t.transition&&Number(t.transition)>0){const e=Number(t.transition);r("transition",["left","top","width","height","transform","opacity","filter","color","background"].map(t=>`${t} ${e}ms ease`).join(", "))}const f=Ci(t.animation);if(f&&r("animation",f),f)for(const[e,i]of function(t){if(!t?.type||!Mi[t.type])return[];const e=[],i=e=>void 0!==t[e]&&""!==t[e]&&Number.isFinite(Number(t[e]))?Number(t[e]):void 0,s=i("x"),o=i("y"),n=i("scale"),a=i("angle"),r=i("fade"),l=i("brightness"),c=i("glow_size");void 0!==s&&e.push(["--lc-ax",`${s}%`]);void 0!==o&&e.push(["--lc-ay",`${o}%`]);void 0!==n&&e.push(["--lc-as",String(n)]);void 0!==a&&e.push(["--lc-ar",`${a}deg`]);void 0!==r&&e.push(["--lc-ao",String(Math.max(0,Math.min(1,r)))]);void 0!==l&&e.push(["--lc-ab",String(l)]);void 0!==c&&e.push(["--lc-gs",`${c}px`]);"string"==typeof t.glow_color&&t.glow_color&&e.push(["--lc-gc",t.glow_color]);return e}(t.animation))r(e,i);if(f&&r("will-change","rotate, scale, translate, opacity"),!o){const e=_i(t);e&&a.push(e)}if("difference"===t.auto_color){r("color","#fff");for(const t of["--primary-text-color","--secondary-text-color","--state-icon-color"])r(t,"#fff");t.blend_mode&&"normal"!==t.blend_mode||r("mix-blend-mode","difference")}if(t.text_shadow){r("text-shadow",gt(ut(t.color)??[255,255,255,1])>.5?"0 1px 3px rgba(0,0,0,0.75), 0 0 8px rgba(0,0,0,0.4)":"0 1px 3px rgba(255,255,255,0.8), 0 0 8px rgba(255,255,255,0.45)")}!1===t.interactive&&r("pointer-events","none"),"scroll"===t.overflow?(r("overflow","auto"),r("overscroll-behavior","contain")):"clip"===t.overflow&&r("overflow","hidden"),e&&!t.hidden||r("display","none");let m=a.join("; ");return t.css&&(m+=`; ${t.css}`),m}function vi(t){const e=[];return t.rotation&&e.push(`rotate(${Number(t.rotation)}deg)`),(t.skew_x||t.skew_y)&&e.push(`skew(${Number(t.skew_x??0)}deg, ${Number(t.skew_y??0)}deg)`),e.join(" ")}function _i(t){const e=[],i=function(t){const e=t.crop;if(!e)return;const i=[e.top,e.right,e.bottom,e.left].map(t=>Math.max(0,Math.min(100,Number(t)||0)));if(!i.some(Boolean))return;const s=void 0!==t.radius&&""!==t.radius&&0!==t.radius?` round ${"number"==typeof t.radius?`${t.radius}px`:t.radius}`:"";return`inset(${i.map(t=>`${t}%`).join(" ")}${s})`}(t);i&&e.push(`clip-path: ${i}`);for(const[s,o]of function(t){if(!t||!t.type)return[];const e=t.invert?"transparent":"#000",i=t.invert?"#000":"transparent",s=Number(t.start??50),o=Number(t.end??100),n=t=>[["-webkit-mask-image",t],["mask-image",t]];switch(t.type){case"linear":return n(`linear-gradient(${Number(t.angle??180)}deg, ${e} ${s}%, ${i} ${o}%)`);case"radial":return n(`radial-gradient(closest-side, ${e} ${s}%, ${i} ${o}%)`);case"circle":return[["clip-path","circle(50% at 50% 50%)"]];case"ellipse":return[["clip-path","ellipse(50% 50% at 50% 50%)"]];case"image":return t.url?[...n(`url("${t.url.replace(/"/g,"%22")}")`),["-webkit-mask-size","100% 100%"],["mask-size","100% 100%"],["-webkit-mask-repeat","no-repeat"],["mask-repeat","no-repeat"]]:[]}return[]}(t.mask))i&&"clip-path"===s||e.push(`${s}: ${o}`);return e.join("; ")}function $i(t,e=Date.now(),i){const s=t.background_image;if(!s?.url)return;let o=s.url.includes("{{")?ei(s.url,i):s.url;if(!o)return;const n=Number(s.refresh);n>0&&(o+=`${o.includes("?")?"&":"?"}_lc=${Math.floor(e/(6e4*n))}`);const a="contain"===s.fit?"contain":"stretch"===s.fit?"100% 100%":"tile"===s.fit?"auto":"cover",r="string"==typeof t.background?t.background:void 0,l=ze(t.background_gradient)??(r&&"default"!==r&&"transparent"!==r&&"none"!==r?r:"transparent"),c="number"==typeof t.background_opacity?Math.max(0,Math.min(1,t.background_opacity)):1;return{url:o,fit:`${a} ${"tile"===s.fit?"repeat":"no-repeat"}`,position:s.position||"center",under:l,opacity:c}}const xi={hue:t=>`hue-rotate(${t}deg)`,saturation:t=>`saturate(${t}%)`,grayscale:t=>`grayscale(${t}%)`,invert:t=>`invert(${t}%)`,sepia:t=>`sepia(${t}%)`,brightness:t=>`brightness(${t}%)`,contrast:t=>`contrast(${t}%)`},wi={hue:{label:"Hue shift",amount:90,min:-180,max:180,unit:"°"},colorize:{label:"Colorize",amount:100,min:0,max:100,unit:"%"},saturation:{label:"Saturation",amount:0,min:0,max:300,unit:"%"},grayscale:{label:"Black and white",amount:100,min:0,max:100,unit:"%"},invert:{label:"Invert",amount:100,min:0,max:100,unit:"%"},sepia:{label:"Sepia",amount:100,min:0,max:100,unit:"%"},brightness:{label:"Brightness",amount:80,min:0,max:300,unit:"%"},contrast:{label:"Contrast",amount:130,min:0,max:300,unit:"%"}};function ki(t){return t.id||t.name||void 0}function Si(t,e,i,s,o="lc-fx",n={}){const a=n.showAll||ie(t.visibility,i,s),r=function(t,e){let i;for(const s of De){const o=t[s];if(!We(o))continue;i??={...t};const n=Ue(o,s,e);void 0===n?delete i[s]:i[s]=n}return i??t}(function(t,e,i,s){const o={};for(const e of yi)void 0!==t[e]&&(o[e]=t[e]);const n=s?t.layouts?.[s]:void 0;if(n)for(const[t,e]of Object.entries(n))void 0!==e&&(o[t]=e);const a=new Set;for(const s of t.overrides??[])if(ie(s.conditions,e,i))for(const[t,e]of Object.entries(s.set??{}))a.has(t)||(a.add(t),o[t]=e);return o}(t,i,s,n.layout),i),l=ki(t);!n.showAll&&l&&n.local?.has(l)&&(r.hidden=!n.local.get(l));const c=It(r);c.some(t=>"dominant_color"===t.type)&&(r.effects=c.map(e=>{if("dominant_color"!==e.type)return e;const s=function(t,e){if(!t)return;let i=t;try{const e=new URL(t,"undefined"!=typeof location?location.href:"http://localhost/");if("undefined"==typeof location||e.origin===location.origin||"data:"===e.protocol||"blob:"===e.protocol)return t;i=e.href}catch{return t}for(const s of Object.values(e?.states??{})){const e=s.attributes;if(e?.entity_picture_local&&e.entity_picture&&(e.entity_picture===t||e.entity_picture===i))return e.entity_picture_local}return t}(n.shownPicture||function(t,e,i,s){const o=t=>i?.states?.[t]?.attributes?.entity_picture;if(t.picture?.url)return ei(t.picture.url,i)||void 0;const n=$i(e,s,i);if(n?.url)return n.url;const a=t.card;for(const e of[t.entity,a?.entity,t.control?.entity])if(e&&o(e))return o(e);return a?.image&&ei(a.image,i)||void 0}(t,r,i,n.now),i),o=s?vt(s,n.onPicture??(()=>{})):null;return{...e,type:"color_overlay",color:o||String(Et(e,"fallback")),opacity:Et(e,"opacity")}})),n.color&&(r.color=n.color);const d=r.animation;if(d?.when?.length&&!ie(d.when,i,s)&&(r.animation=void 0),t.picture?.fade_with){const e=function(t,e){if(!t)return 1;const i=e?.states?.[t];if(!i)return 0;if(!["on","open","opening","playing","home","heat","cool","heat_cool","auto","unlocked"].includes(String(i.state)))return 0;const s=Number(i.attributes?.brightness);return Number.isFinite(s)&&s>0?Math.min(1,s/255):1}(t.picture.fade_with,i);r.opacity=(void 0===r.opacity?1:Number(r.opacity))*e,r.transition||(r.transition=600)}const h=!t.folder&&!t.share,p=!!(t.shape||t.text||t.picture||t.control);let u=bi(r,a,e+1,`${o}-${e}`,h,p);t.folder&&(u+="; left: 0; top: 0; width: 100%; height: 100%; isolation: isolate; pointer-events: none",/(^|; )filter:/.test(u)||(u+="; filter: opacity(1)"));const g=t.adjust;if(g){const t=wi[g.type],e=Number(g.amount??t?.amount??100);"colorize"===g.type?u+=`; background: ${Pe(g.color||"#ff9800",e/100)}; mix-blend-mode: color`:xi[g.type]&&(u+=`; backdrop-filter: ${xi[g.type](e)}; -webkit-backdrop-filter: ${xi[g.type](e)}`),u+="; pointer-events: none"}return{visible:a,settings:r,effects:It(r),video:t.video?ei(String(t.video.url??""),i):void 0,videoPlaying:!t.video||ie(t.video.play_when,i,s),bgVideo:r.background_video?.url||r.background_video?.entity?{config:r.background_video,url:ei(String(r.background_video.url??""),i),playing:ie(r.background_video.play_when,i,s)}:void 0,ghosts:It(r).map((t,e)=>({e:t,j:e})).filter(({e:t})=>At(t,p)),style:u,clip:h?_i(r):"",transform:vi(r),bg:$i(r,n.now,i),text:t.text?oi(t.text.content)?di(ei(di(String(t.text.content)),i,!0)):ei(String(t.text.content??""),i):void 0,rich:!!t.text&&oi(t.text.content),picture:t.picture?.url?ei(t.picture.url,i):void 0,autoHeight:!t.folder&&"auto"===je(r.height,"auto")}}const Mi={spin:{label:"Spin",duration:2},spin_reverse:{label:"Spin backwards",duration:2},pulse:{label:"Pulse",duration:1.2,params:{scale:1.08}},breathe:{label:"Breathe (fade in and out)",duration:3,params:{fade:.35}},float:{label:"Float up and down",duration:3,params:{x:0,y:-6}},bounce:{label:"Bounce",duration:1,params:{x:0,y:-15}},shake:{label:"Shake",duration:.5,params:{x:2,y:0}},wobble:{label:"Wobble",duration:1.5,params:{angle:6}},blink:{label:"Blink",duration:1,params:{fade:0}},glow:{label:"Glow pulse",duration:1.5,params:{brightness:1.5,glow_size:12,glow_color:"rgba(255, 255, 255, 0.9)"}},ring:{label:"Ring (like a bell)",duration:1.6,params:{angle:12}},move:{label:"Custom move (you set it)",duration:2,params:{x:0,y:-10,scale:1,angle:0,fade:1}}},Ei={auto:"Automatic",linear:"Steady",ease:"Ease","ease-in":"Speed up","ease-out":"Slow down","ease-in-out":"Smooth",spring:"Springy",steps:"Ticking (steps)"};function Ci(t){if(!t?.type||"none"===t.type||!Mi[t.type])return;const e=Number(t.duration)>0?Number(t.duration):Mi[t.type].duration,i=t.easing&&"auto"!==t.easing?t.easing:t.type.startsWith("spin")?"linear":"ease-in-out",s="spring"===i?"cubic-bezier(0.34, 1.56, 0.64, 1)":"steps"===i?"steps(8, end)":i,o=Number(t.delay)>0?` ${Number(t.delay)}s`:"",n=Number(t.repeat)>0?String(Math.round(Number(t.repeat))):"infinite",a="reverse"===t.direction||"alternate"===t.direction?` ${t.direction}`:"";return`lc-${t.type} ${e}s ${s}${o} ${n}${a}${Number(t.repeat)>0?" both":""}`}function Li(t,e){const i=t?.states?.[e];if(!i)return[["","State"]];const s=t=>{const e="object"==typeof t?JSON.stringify(t):String(t);return e.length>40?`${e.slice(0,40)}…`:e};return[["",`State — ${s(i.state)}`],...Object.entries(i.attributes??{}).map(([t,e])=>[t,`${t} — ${s(e)}`]),...["last_changed","last_updated"].filter(t=>i[t]).map(t=>[t,`${"last_changed"===t?"Last changed":"Last updated"} — ${s(i[t])}`])]}function Ai(t){const e=[];return"number"===t.show?e.push(""!==t.round?`number(${t.round})`:"number"):""!==t.round&&e.push(`round(${t.round})`),t.show&&"number"!==t.show&&e.push(t.show),e.push(...t.extra),t.unit&&e.push("unit"),t.textCase&&e.push(t.textCase),t.fallback&&e.push(`default('${t.fallback.replace(/'/g,"’")}')`),[`${t.entity}${t.attribute?`.${t.attribute}`:""}`,...e].join(" | ")}function Ni(t){const e=function(t){const[e,...i]=Ve(t),s=qe.exec(e);if(s)return{entity:s[1]??s[2],attribute:s[3],filters:i}}(t),i={entity:e?.entity??"",attribute:e?.attribute??"",round:"",unit:!1,textCase:"",fallback:"",show:"",extra:[]};for(const t of e?.filters??[]){const e=/^(\w+)(?:\((.*)\))?$/.exec(t);if(!e)continue;const s=(e[2]??"").trim().replace(/^['"]|['"]$/g,"");"round"===e[1]?i.round=s||"0":"unit"===e[1]?i.unit=!0:"upper"===e[1]||"lower"===e[1]||"title"===e[1]?i.textCase=e[1]:"default"===e[1]?i.fallback=s:"number"===e[1]?(i.show="number",s&&(i.round=s)):["ago","time","date","datetime"].includes(e[1])&&!s?i.show=e[1]:i.extra.push(t)}return i}const Ti=[10,12,14,16,18,20,24,28,32,40,48,64,80,96,128,160,200];class Pi extends ct{constructor(){super(...arguments),this.content="",this.entityIds=[],this._source=!1,this._fonts=!1,this._fontQuery="",this._saveRange=()=>{const t=this._selection(),e=this._root;if(!t||!t.rangeCount||!e)return;const i=t.getRangeAt(0);e.contains(i.commonAncestorContainer)&&(this._range=i.cloneRange())},this._changed=()=>{clearTimeout(this._timer),this._timer=window.setTimeout(()=>this._emit(),250)}}get _root(){return this.renderRoot?.querySelector(".rt")??null}_selection(){const t=this.shadowRoot;return t?.getSelection?.()??document.getSelection()}_restoreRange(){const t=this._root;if(!t)return;t.focus();const e=this._selection();e&&this._range&&(e.removeAllRanges(),e.addRange(this._range))}updated(t){const e=this._root;var i;e&&!this._source&&this.content!==this._last&&(this._last=this.content,e.innerHTML=(oi(i=this.content??"")?di(i):i.split("\n").map(t=>`<div>${ni(t)||"<br>"}</div>`).join("")).replace(/\{\{\s*(.+?)\s*\}\}/g,(t,e)=>`<span class="chip" contenteditable="false" data-expr="${ni(e.replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&lt;/g,"<").replace(/&gt;/g,">"))}"></span>`)),e&&(t.has("hass")||t.has("content"))&&this._labelBlocks()}connectedCallback(){super.connectedCallback(),document.addEventListener("selectionchange",this._saveRange)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("selectionchange",this._saveRange)}_labelBlocks(){for(const t of this._root?.querySelectorAll(".chip")??[]){const e=t.dataset.expr??"",i=Ni(e),s=this.hass?.states?.[i.entity]?.attributes?.friendly_name??i.entity,o=ei(`{{ ${e} }}`,this.hass)||"—";t.textContent!==o&&(t.textContent=o),t.title=`${s} · ${i.attribute||"state"}\n{{ ${e} }}\nClick to change`}}_emit(){const t=this._root;if(!t)return;const e=function(t){const e=di(t.innerHTML);if(/<(b|strong|i|em|u|s|strike|span)\b|style=/i.test(e))return e;const i=document.createElement("div");i.innerHTML=e;const s=[];let o="";for(const t of[...i.childNodes])"DIV"===t.nodeName?(o&&s.push(o),o="",s.push(t.innerHTML.replace(/<br\s*\/?>/gi,"\n").replace(/<[^>]+>/g,"").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&").replace(/&nbsp;/g," "))):"BR"===t.nodeName?(s.push(o),o=""):o+=t.textContent??"";o&&s.push(o);const n=s.join("\n").replace(/\u00a0/g," ");return oi(n)?e:n}(t);this._last=e,this.dispatchEvent(new CustomEvent("content-changed",{detail:e}))}_chipsInRange(){const t=this._range,e=this._root;return t&&e?[...e.querySelectorAll(".chip")].filter(e=>t.intersectsNode(e)):[]}_chipWrap(t){const e=t.parentElement;if(e&&"SPAN"===e.tagName&&e!==this._root&&1===e.childNodes.length)return e;const i=document.createElement("span");return t.replaceWith(i),i.appendChild(t),i}_chipsOn(t,e){if(!t.length)return!1;const i={bold:t=>Number(t.fontWeight)>=600,italic:t=>"italic"===t.fontStyle};if("underline"===e||"strikeThrough"===e){const i="underline"===e?"underline":"line-through";return t.every(t=>this._decoOf(t).has(i))}const s=i[e];return!!s&&t.every(t=>s(getComputedStyle(t)))}_decoOf(t){const e=new Set;for(let i=t;i&&i!==this._root;i=i.parentElement)for(const t of(getComputedStyle(i).textDecorationLine||"").split(" "))t&&"none"!==t&&e.add(t);return e}_formatChips(t,e,i,s=!1){if(!t.length)return;const o=e=>{for(const i of t){const t=this._chipWrap(i),o=new Set((t.style.textDecorationLine||"").split(" ").filter(t=>t&&"none"!==t));if(s){o.delete(e);for(let i=t.parentElement;i&&i!==this._root&&"SPAN"===i.tagName&&(getComputedStyle(i).textDecorationLine||"").includes(e);i=t.parentElement){const s=i.cloneNode(!1);for(;t.nextSibling;)s.appendChild(t.nextSibling);i.after(t),s.childNodes.length&&t.after(s),i.childNodes.length||i.remove();for(const e of["fontWeight","fontStyle","fontFamily","fontSize","color"])i.style[e]&&!t.style[e]&&(t.style[e]=i.style[e]);const n=(i.style.textDecorationLine||"").split(" ").filter(t=>t&&"none"!==t&&t!==e);n.forEach(t=>o.add(t))}}else o.add(e);t.style.textDecorationLine=o.size?[...o].join(" "):""}};switch(e){case"bold":for(const e of t)this._chipWrap(e).style.fontWeight=s?"normal":"bold";break;case"italic":for(const e of t)this._chipWrap(e).style.fontStyle=s?"normal":"italic";break;case"underline":o("underline");break;case"strikeThrough":o("line-through");break;case"foreColor":for(const e of t)this._chipWrap(e).style.color=i??"";break;case"fontName":for(const e of t)this._chipWrap(e).style.fontFamily="inherit"===i?"":i??"";break;case"fontSize":for(const e of t)this._chipWrap(e).style.fontSize=i??"";break;case"removeFormat":for(const e of t){const t=e.parentElement;t&&"SPAN"===t.tagName&&t!==this._root&&1===t.childNodes.length&&t.replaceWith(e)}}}_targetAll(){const t=this._root;if(!t)return;const e=this._range;if(e&&!e.collapsed&&t.contains(e.commonAncestorContainer))return;const i=document.createRange();i.selectNodeContents(t),this._range=i}_cmd(t,e){this._targetAll(),this._restoreRange();const i=this._chipsInRange(),s=this._chipsOn(i,t);document.execCommand("styleWithCSS",!1,"true"),document.execCommand(t,!1,e),this._formatChips(i,t,e,s),this._saveRange(),this._emit()}_fontSize(t){this._targetAll(),this._restoreRange();const e=this._chipsInRange();document.execCommand("styleWithCSS",!1,"true"),document.execCommand("fontSize",!1,"7");const i=this._root;i?.querySelectorAll('[style*="xxx-large"]').forEach(e=>e.style.fontSize=`${t}px`),i?.querySelectorAll('font[size="7"]').forEach(e=>{const i=document.createElement("span");for(i.style.fontSize=`${t}px`;e.firstChild;)i.appendChild(e.firstChild);e.replaceWith(i)}),this._formatChips(e,"fontSize",`${t}px`),this._emit()}_align(t){const e=this._root;if(!e)return;this._restoreRange();const i=this._range,s=[...e.childNodes].filter(t=>!!i&&i.intersectsNode(t));let o;for(const t of[...e.childNodes])"DIV"!==t.nodeName?"BR"!==t.nodeName?(o||(o=document.createElement("div"),t.before(o)),o.appendChild(t)):(o||(o=document.createElement("div"),t.before(o)),t.remove(),o=void 0):o=void 0;let n=[...new Set(s.map(t=>t.parentNode===e?t:t.parentNode).filter(t=>!!t&&"DIV"===t.nodeName))];!n.length&&e.lastElementChild&&(n=[e.lastElementChild]);for(const e of n)e.style.textAlign=t,e.querySelectorAll("[style]").forEach(t=>t.style.removeProperty("text-align"));this._emit()}_font(t){this._fonts=!1,t&&fi([t]),t?this._cmd("fontName",/\s/.test(t)?`'${t}'`:t):this._cmd("fontName","inherit")}_openBlock(t){const e=t?t.offsetTop+t.offsetHeight+46:46;this._block={el:t,at:this._range?.cloneRange(),b:t?Ni(t.dataset.expr??""):{entity:"",attribute:"",round:"",unit:!1,textCase:"",fallback:"",show:"",extra:[]},top:e}}_applyBlock(){const t=this._block;if(!t||!t.b.entity)return;const e=Ai(t.b);if(t.el)t.el.dataset.expr=e;else{const i=document.createElement("span");i.className="chip",i.contentEditable="false",i.dataset.expr=e;const s=this._root;s.focus();let o=t.at;o&&s.contains(o.commonAncestorContainer)||(o=document.createRange(),o.selectNodeContents(s.lastElementChild??s),o.collapse(!1)),o.deleteContents();const n=document.createTextNode(" ");o.insertNode(n),o.insertNode(i);const a=i.previousSibling;a&&(3!==a.nodeType||/\S$/.test(a.textContent??""))&&i.before(document.createTextNode(" ")),o.setStartAfter(n),o.collapse(!0);const r=this._selection();r?.removeAllRanges(),r?.addRange(o)}this._block=void 0,this._labelBlocks(),this._emit()}_removeBlock(){this._block?.el?.remove(),this._block=void 0,this._emit()}_renderBlockMenu(){const t=this._block,e=t.b,i=i=>this._block={...t,b:{...e,...i}},s=e.entity?ei(`{{ ${Ai(e)} }}`,this.hass):"";return U`<div class="pop" @mousedown=${t=>t.stopPropagation()}>
      <label>Entity <input list="rte-ents" .value=${e.entity} placeholder="Search entities…"
        @change=${t=>i({entity:t.target.value.trim(),attribute:""})} /></label>
      <datalist id="rte-ents">${this.entityIds.map(t=>U`<option value=${t}>${this.hass?.states?.[t]?.attributes?.friendly_name??""}</option>`)}</datalist>
      <label>Value <select @change=${t=>i({attribute:t.target.value})}>
        ${Li(this.hass,e.entity).map(([t,i])=>U`<option value=${t} ?selected=${e.attribute===t}>${i}</option>`)}
      </select></label>
      <label>Show as <select @change=${t=>i({show:t.target.value})}>
        ${[["","As it is"],["number","Number in your language (1,234.5)"],["ago","How long ago (5 minutes ago)"],["time","Time"],["date","Date"],["datetime","Date and time"]].map(([t,i])=>U`<option value=${t} ?selected=${e.show===t}>${i}</option>`)}
      </select></label>
      <div class="grid2">
        <label>Round <select @change=${t=>i({round:t.target.value})}>
          ${[["","As is"],["0","Whole number"],["1","1 decimal"],["2","2 decimals"]].map(([t,i])=>U`<option value=${t} ?selected=${e.round===t}>${i}</option>`)}
        </select></label>
        <label>Case <select @change=${t=>i({textCase:t.target.value})}>
          ${[["","As is"],["upper","UPPER"],["lower","lower"],["title","Title Case"]].map(([t,i])=>U`<option value=${t} ?selected=${e.textCase===t}>${i}</option>`)}
        </select></label>
      </div>
      <label class="check"><input type="checkbox" .checked=${e.unit} @change=${t=>i({unit:t.target.checked})} /> Add the unit (°C, W, %…)</label>
      <label>When it has no value, show <input type="text" .value=${e.fallback} placeholder="nothing"
        @change=${t=>i({fallback:t.target.value})} /></label>
      <div class="muted">Shows: <b>${s||"—"}</b></div>
      <div class="row">
        <button class="primary" ?disabled=${!e.entity} @click=${()=>this._applyBlock()}>${t.el?"Done":"Insert"}</button>
        ${t.el?U`<button @click=${()=>this._removeBlock()}>Remove</button>`:J}
        <button @click=${()=>this._block=void 0}>Cancel</button>
      </div>
    </div>`}_renderFonts(){const t=this._fontQuery.toLowerCase(),e=hi.filter(e=>!t||e.toLowerCase().includes(t));return U`<div class="pop fonts" @mousedown=${t=>t.stopPropagation()}>
      <input type="text" placeholder="Search, or type any Google Font name" .value=${this._fontQuery}
        @input=${t=>this._fontQuery=t.target.value}
        @keydown=${t=>"Enter"===t.key&&this._fontQuery.trim()&&this._font(this._fontQuery.trim())} />
      <div class="font-list">
        <button class="font-item" @click=${()=>this._font("")}>Default font</button>
        ${e.map(t=>U`<button class="font-item" style="font-family:'${t}'" @click=${()=>this._font(t)}>${t}</button>`)}
        ${this._fontQuery.trim()&&!e.some(e=>e.toLowerCase()===t)?U`<button class="font-item" style="font-family:'${this._fontQuery.trim()}'" @click=${()=>this._font(this._fontQuery.trim())}>Use “${this._fontQuery.trim()}”</button>`:J}
      </div>
      <div class="muted">Google Fonts load from the internet on each device.</div>
    </div>`}render(){const t=t=>t.preventDefault(),e=(e,i,s,o="")=>U`<button class="tb ${o}" title=${i} @mousedown=${t} @click=${s}>${e}</button>`,i=!!this.baseColor&&gt(ut(this.baseColor)??[0,0,0,1])>.6;return U`
      <div class="toolbar">
        ${e("B","Bold",()=>this._cmd("bold"),"b")}
        ${e("I","Italic",()=>this._cmd("italic"),"i")}
        ${e("U","Underline",()=>this._cmd("underline"),"u")}
        ${e("S","Strikethrough",()=>this._cmd("strikeThrough"),"s")}
        <span class="sep"></span>
        <button class="tb font-btn" title="Font" @mousedown=${t} @click=${()=>{this._fonts=!this._fonts,this._fonts&&fi(hi)}}>Font ▾</button>
        <select class="tb" title="Size" @change=${t=>{const e=Number(t.target.value);t.target.value="",e&&this._fontSize(e)}}><option value="">Size</option>${Ti.map(t=>U`<option value=${t}>${t}px</option>`)}</select>
        <label class="tb colour" title="Colour" @mousedown=${()=>this._saveRange()}>A<input type="color"
          @input=${t=>this._cmd("foreColor",t.target.value)} /></label>
        <span class="sep"></span>
        ${e("⟸","Align the paragraph left",()=>this._align("left"))}
        ${e("≡","Centre the paragraph",()=>this._align("center"))}
        ${e("⟹","Align the paragraph right",()=>this._align("right"))}
        <span class="sep"></span>
        ${e("＋ Value","Insert a value from an entity",()=>this._openBlock(),"value")}
        ${e("⌫","Clear formatting",()=>this._cmd("removeFormat"))}
        <button class="tb src ${this._source?"on":""}" title="Edit the source" @click=${()=>{this._source=!this._source,this._last=void 0}}>&lt;/&gt;</button>
      </div>
      ${this._source?U`<textarea class="source" rows="5" .value=${this.content??""}
            @input=${t=>this.dispatchEvent(new CustomEvent("content-changed",{detail:t.target.value}))}></textarea>`:U`<div class="rt ${i?"dark":""}" contenteditable="true" spellcheck="false"
            style=${this.baseFont?`font-family:${this.baseFont}`:""}
            @input=${this._changed} @blur=${()=>this._emit()} @keyup=${this._saveRange} @mouseup=${this._saveRange}
            @click=${t=>{const e=t.target.closest?.(".chip");e&&this._openBlock(e)}}></div>`}
      ${this._fonts?this._renderFonts():J}
      ${this._block?this._renderBlockMenu():J}
    `}}function zi(t){const e=t.card;if(!e)return;for(const t of["camera_image","camera_entity","entity"]){const i=e[t];if("string"==typeof i&&i.startsWith("camera."))return i}const i=String(e.type??"");if(/webrtc|frigate|advanced-camera|camera/i.test(i)){const t=e.cameras?.[0]?.camera_entity;if(t)return t;if("string"==typeof e.entity)return e.entity}}function Oi(t){const e=t.trim();return/^[\w-]+$/.test(e)||/^rtsps?:\/\//i.test(e)}function Ri(t){const e=t.trim();if(/^[\w-]{11}$/.test(e))return e;const i=/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/.exec(e);return i?.[1]}function Bi(t){if(t.source)return t.source;const e=t.url??"";return Ri(e)&&/youtu/.test(e)?"youtube":t.entity?.startsWith("camera.")?"camera":"url"}Pi.properties={content:{attribute:!1},hass:{attribute:!1},entityIds:{attribute:!1},baseFont:{attribute:!1},baseColor:{attribute:!1},_source:{state:!0},_block:{state:!0},_fonts:{state:!0},_fontQuery:{state:!0}},Pi.styles=n`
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
    .tb.b { font-weight: 700; }
    .tb.i { font-style: italic; }
    .tb.u { text-decoration: underline; }
    .tb.s { text-decoration: line-through; }
    .tb.value { background: #e3f2fd; border-color: #90caf9; }
    .tb.on { background: #e3f2fd; }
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
  `,customElements.get("layer-card-rte")||customElements.define("layer-card-rte",Pi);let ji=0;const Fi=new Map,Di=new Map;class Ii extends ct{constructor(){super(...arguments),this.config={},this.url="",this.playing=!0,this.still=!1,this._src="",this._paused=!1,this._error="",this._resolved="",this._chroma="lc-chroma-"+ ++ji,this._visible=!0,this._box={w:0,h:0},this._live=!1,this._onTab=()=>{this._setLive(),this._sync()},this._ytReady=!1,this._ytBlocked=!1,this._ytTries=0,this._ytListen=()=>{window.clearInterval(this._ytHello),this._ytReady=!1;let t=0;const e=()=>{if(this._ytReady||++t>60)return window.clearInterval(this._ytHello);this._frame?.contentWindow?.postMessage(JSON.stringify({event:"listening",id:this._chroma}),"*")};e(),this._ytHello=window.setInterval(e,250)},this._onMessage=t=>{const e=this._frame;if(!e||!this._yt||t.source!==e.contentWindow)return;let i;try{i="string"==typeof t.data?JSON.parse(t.data):t.data}catch{return}if(!i)return;this._ytReady||(this._ytReady=!0,window.clearInterval(this._ytHello),this._ytPlaying=void 0,this._sync());const s=i.info;if("onError"===i.event)return this._ytError=Number(s),void this.requestUpdate();const o="number"==typeof s&&"onStateChange"===i.event?s:"object"==typeof s?s?.playerState:void 0;"number"==typeof o&&o!==this._ytState&&(this._ytState=o);const n="object"==typeof s?s?.currentTime:void 0;"number"==typeof n&&(this._ytBlocked&&void 0!==this._ytT&&n!==this._ytT&&1===this._ytState&&(this._ytTries=0,this._setBlocked(!1)),this._ytT=n,Di.set(this._yt.id,{t:n,at:performance.now()}))},this._time=()=>{const t=this._video;if(!t)return;this._remember();const e=Number(this.config.start)||0,i=Number(this.config.end)||0;i>e&&t.currentTime>=i&&(!1===this.config.loop?t.pause():t.currentTime=e)},this._tap=t=>{"toggle"===this.config.tap&&(t.stopPropagation(),this._paused=!this._paused)}}_setLive(){!!this.config?.keep_streaming||this._visible&&"hidden"!==document.visibilityState?(window.clearTimeout(this._liveTimer),this._liveTimer=void 0,this._live||void 0!==this._startTimer||(this._startTimer=window.setTimeout(()=>{this._startTimer=void 0,this._live=!0,this.requestUpdate()},250))):void 0!==this._startTimer?(window.clearTimeout(this._startTimer),this._startTimer=void 0):this._live&&void 0===this._liveTimer&&(this._liveTimer=window.setTimeout(()=>{this._liveTimer=void 0,this._live=!1,this.requestUpdate()},5e3))}connectedCallback(){super.connectedCallback(),this._io=new IntersectionObserver(([t])=>{this._visible=t.isIntersecting,this._setLive(),this._sync()}),document.addEventListener("visibilitychange",this._onTab),this.config?.keep_streaming&&this._setLive(),this._io.observe(this),window.addEventListener("message",this._onMessage),this._ro=new ResizeObserver(([t])=>{const e=Math.round(t.contentRect.width),i=Math.round(t.contentRect.height);if(e!==this._box.w||i!==this._box.h){this._box={w:e,h:i};const t=Bi(this.config);"youtube"!==t&&"webrtc"!==t||this.requestUpdate()}}),this._ro.observe(this),this._fitTimer=window.setInterval(()=>this._fitCamera(),1e3)}disconnectedCallback(){super.disconnectedCallback(),this._remember(),this._io?.disconnect(),this._ro?.disconnect(),window.removeEventListener("message",this._onMessage),window.clearInterval(this._fitTimer),window.clearInterval(this._ytHello),window.clearTimeout(this._ytWatch),this._ytBlocked&&this._setBlocked(!1),document.removeEventListener("visibilitychange",this._onTab),window.clearTimeout(this._liveTimer),window.clearTimeout(this._startTimer),this._liveTimer=this._startTimer=void 0}get _fit(){const t=this.config?.fit;return"contain"===t?"contain":"stretch"===t?"fill":"cover"}_fitCamera(){const t=Bi(this.config);if("camera"!==t&&"webrtc"!==t)return;const e=this._fit,i=this.config.position??"center",s=t=>{for(const o of Array.from(t.querySelectorAll("*"))){const t=o.tagName;if("VIDEO"===t||"IMG"===t){const s=o.style;s.objectFit===e&&s.objectPosition===i||(s.setProperty("width","100%","important"),s.setProperty("height","100%","important"),s.setProperty("max-height","none","important"),s.objectFit=e,s.objectPosition=i),"VIDEO"===t&&o.controls&&!this.config.controls&&(o.controls=!1)}else t.includes("-")&&(o.style.display="block",o.style.width="100%",o.style.height="100%");o.shadowRoot&&s(o.shadowRoot)}},o=this.renderRoot?.querySelector("ha-camera-stream, webrtc-camera");o?.shadowRoot&&s(o.shadowRoot),o&&"WEBRTC-CAMERA"===o.tagName&&s(o)}_rtcCard(t){const e=this.config,i={url:t,mode:e.mode||"webrtc,mse,hls,mjpeg",media:e.sound?"video,audio":"video",muted:!e.sound,ui:!!e.controls,background:!0,intersection:0},s=JSON.stringify(i);if(this._rtc?.key!==s){const t=document.createElement("webrtc-camera");try{t.setConfig?.(i)}catch(t){console.warn("layer-card: WebRTC Camera card refused",i,t)}t.style.cssText="display:block;width:100%;height:100%",this._rtc={key:s,el:t}}return this.hass&&this._rtc.el.hass!==this.hass&&(this._rtc.el.hass=this.hass),window.setTimeout(()=>this._fitCamera(),300),this._rtc.el}_frameStyle(){const{w:t,h:e}=this._box,i=this._fit;if(!t||!e||"contain"===i)return"";const s=16/9;if("cover"===i){const i=Math.max(t,e*s),o=Math.max(e,t/s);return`width:${i}px;height:${o}px;left:${(t-i)/2}px;top:${(e-o)/2}px;`}const o=Math.min(t,e*s),n=o/s;return`width:${o}px;height:${n}px;left:${(t-o)/2}px;top:${(e-n)/2}px;transform:scale(${t/o},${e/n});`}get _video(){return this.renderRoot?.querySelector("video")??null}willUpdate(t){if(t.has("url")||t.has("config")){const t=this.url||this.config.url||"";t.startsWith("media-source://")?t!==this._resolved&&(this._resolved=t,this._resolve(t)):this._src=t}}async _resolve(t){const e=this.hass;if(e?.callWS)try{const i=await e.callWS({type:"media_source/resolve_media",media_content_id:t,expires:86400});this._src=i.url,this._error=""}catch(e){this._error=`Can't open ${t.replace("media-source://media_source/","")}: ${e.message??e}`}else this._error="Home Assistant media needs Home Assistant"}updated(){this._setLive(),this._fitCamera();const t=this._video;if(!t)return this._sync();const e=this.config;t.playbackRate=Number(e.speed)>0?Number(e.speed):1,t.muted=!0!==e.sound,this._sync()}get _frame(){return this.renderRoot?.querySelector("iframe")??null}_ytCommand(t,e=[]){this._frame?.contentWindow?.postMessage(JSON.stringify({event:"command",func:t,args:e}),"*")}_ytCheck(){window.clearTimeout(this._ytWatch),this._yt&&this.playing&&this._visible&&!this._ytError&&(this._ytWatch=window.setTimeout(()=>{if(!this._yt||!this.playing||!this._visible||this._ytError)return;const t=1===this._ytState&&void 0!==this._ytT&&this._ytT!==this._ytLastT;this._ytLastT=this._ytT,t?(this._ytTries=0,this._setBlocked(!1)):(this._ytTries++,1===this._ytTries?(this._ytCommand("mute"),this._ytCommand("playVideo")):this._ytTries>=3&&this._setBlocked(!0)),this._ytCheck()},4e3))}_setBlocked(t){this._ytBlocked!==t&&(this._ytBlocked=t,this.requestUpdate(),this.dispatchEvent(new CustomEvent("lc-video-blocked",{detail:{blocked:t},bubbles:!0,composed:!0})))}_sync(){if(this._yt&&this._frame){const t=this.playing&&this._visible;t!==this._ytPlaying&&(this._ytPlaying=t,this._ytCommand(t?"playVideo":"pauseVideo"),this._ytTries=0,t?this._ytCheck():(window.clearTimeout(this._ytWatch),this._setBlocked(!1)))}const t=this._video;if(!t)return;const e=this.playing&&this._visible&&!this._paused;e&&t.paused?t.play().catch(()=>{}):e||t.paused||t.pause()}_remember(){const t=this._video;t&&this._src&&t.currentTime>0&&Fi.set(this._key,{t:t.currentTime,at:performance.now(),dur:t.duration||0,loop:t.loop||!1!==this.config?.loop})}get _key(){return(this._resolved||this._src).replace(/[?&]authSig=[^&]*/,"")}_resume(t){const e=Fi.get(this._key);if(!e||performance.now()-e.at>3e4)return!1;let i=e.t+(this.playing?(performance.now()-e.at)/1e3:0);const s=t.duration||e.dur;return s>0&&(i=e.loop?i%s:Math.min(i,s)),t.currentTime=i,!0}_chromaFilter(){const t=this.config.chroma;if(!t?.color||"none"===t.color)return J;const e=Math.max(1,Number(t.strength??4)),i=("blue"===t.color?`${-e/2} ${-e/2} ${e} 0`:"red"===t.color?`${e} ${-e/2} ${-e/2} 0`:`${-e/2} ${e} ${-e/2} 0`).split(" ").map(t=>String(-Number(t))).join(" ");return U`<svg class="defs" width="0" height="0" aria-hidden="true"><filter id=${this._chroma} color-interpolation-filters="sRGB">
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  ${i} 1" />
    </filter></svg>`}render(){const t=this.config,e="contain"===t.fit?"contain":"stretch"===t.fit?"fill":"cover",i=Bi(t),s=t.chroma?.color&&"none"!==t.chroma.color?`filter:url(#${this._chroma});`:"";if(this._error)return U`<div class="msg">${this._error}</div>`;if("youtube"===i){const e=Ri(this.url||t.url||"");if(!e)return U`<div class="msg">Paste a YouTube link</div>`;const i=`${e}|${t.sound}|${t.controls}|${t.loop}|${t.start}|${t.end}`;if(this._yt?.base!==i){const s=Di.get(e),o=s&&performance.now()-s.at<3e4?Math.floor(s.t+(performance.now()-s.at)/1e3):0,n=Math.max(o,Math.floor(Number(t.start)||0)),a=new URLSearchParams({autoplay:"1",mute:t.sound?"0":"1",controls:t.controls?"1":"0",playsinline:"1",rel:"0",modestbranding:"1",enablejsapi:"1",origin:location.origin,...!1!==t.loop?{loop:"1",playlist:e}:{},...n>0?{start:String(n)}:{},...Number(t.end)>0?{end:String(Math.floor(Number(t.end)))}:{}});this._yt={base:i,id:e,src:`https://www.youtube-nocookie.com/embed/${e}?${a}`},this._ytState=void 0,this._ytT=this._ytLastT=void 0,this._ytBlocked&&queueMicrotask(()=>this._setBlocked(!1)),this._ytError=void 0,this._ytTries=0}const s=this._ytError?101===this._ytError||150===this._ytError?"The video's owner doesn't allow it to play on other sites.":153===this._ytError?"YouTube refused to play it here (error 153).":`YouTube couldn't play this video (error ${this._ytError}).`:"";return U`<iframe class="frame" src=${this._yt.src} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" @load=${this._ytListen}
        allowfullscreen playsinline referrerpolicy="strict-origin-when-cross-origin"
        style="${this._frameStyle()}pointer-events:${t.controls||this._ytBlocked?"auto":"none"}"></iframe>
        ${s?U`<div class="msg yt-note">${s}</div>`:this._ytBlocked?U`<div class="yt-tap">▶ Tap the video to start it</div>`:J}`}if("webrtc"===i){const e=this.url||t.url||"";if(!e)return U`<div class="msg">Type a go2rtc stream name (such as driveway) or paste a stream page address</div>`;if(!this._live)return U``;if(Oi(e))return customElements.get("webrtc-camera")?U`${this._chromaFilter()}<div class="media rtc" style="${s}">${this._rtcCard(e.trim())}</div>`:U`<div class="msg">Stream names play through the WebRTC Camera card. Install it from HACS (AlexxIT/WebRTC), or paste a go2rtc stream page address.</div>`;const i=function(t){let e,i=t.trim();/^[a-z][a-z0-9+.-]*:\/\//i.test(i)||i.startsWith("/")||!/^[\w.-]+(:\d+)?(\/|$)/.test(i)||(i=`http://${i}`);try{e=new URL(i,"undefined"==typeof location?"http://homeassistant.local:8123/":location.href)}catch{return}if(e.origin!==("undefined"==typeof location?"http://homeassistant.local:8123":location.origin)||/^\/(local|api|hacsfiles|media)\//.test(e.pathname))return e.href}(e);return i?U`<iframe class="frame" src=${i} allow="autoplay; fullscreen" style="${this._frameStyle()}pointer-events:${t.controls?"auto":"none"}"></iframe>`:U`<div class="msg">That address opens Home Assistant itself. Use the go2rtc stream page, such as
          http://192.168.1.10:1984/stream.html?src=front&amp;mode=webrtc</div>`}if("camera"===i){const i=t.entity?this.hass?.states?.[t.entity]:void 0;if(!i)return U`<div class="msg">Pick a camera</div>`;if(!this._live)return U``;if(this.still||!this.playing||!customElements.get("ha-camera-stream")){const t=i.attributes?.entity_picture;return U`${this._chromaFilter()}<img class="media" src=${t??""} alt="" style="object-fit:${e};${s}" />`}return U`${this._chromaFilter()}<ha-camera-stream class="media cam" .hass=${this.hass} .stateObj=${i} .muted=${!t.sound} .controls=${!!t.controls}
        style="${s}" @playing=${()=>this._fitCamera()}></ha-camera-stream>`}return/^rtsps?:\/\//i.test(this._src)?U`<div class="msg">Browsers can't play rtsp:// links. Add the camera to Home Assistant (or go2rtc) and pick it as a camera.</div>`:this._src?U`${this._chromaFilter()}<video class="media" src=${this._src} poster=${t.poster??""} playsinline muted
      ?loop=${!1!==t.loop&&!(Number(t.end)>0)} ?controls=${!!t.controls} preload="auto"
      style="object-fit:${e};object-position:${t.position??"center"};${s}"
      @loadedmetadata=${e=>{const i=e.target;!this._resume(i)&&Number(t.start)>0&&(i.currentTime=Number(t.start)),this._sync()}}
      @timeupdate=${this._time} @ended=${()=>!1!==this.config.loop&&this._video&&(this._video.currentTime=Number(t.start)||0,this._sync())}
      @error=${()=>this._src.includes("authSig")&&this._resolved&&this._resolve(this._resolved)}
      @click=${this._tap}></video>`:U`<div class="msg">🎬</div>`}}Ii.properties={config:{attribute:!1},hass:{attribute:!1},url:{},playing:{type:Boolean},still:{type:Boolean},_src:{state:!0},_paused:{state:!0},_error:{state:!0}},Ii.styles=n`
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
  `,customElements.get("layer-card-video")||customElements.define("layer-card-video",Ii);const Wi=(t,e)=>Number.isFinite(Number(t))?Number(t):e;function Ui(t,e,i){if(!e)return;const s=e.entity_id,o=s.split(".")[0],n=e.attributes??{},a=!["off","closed","idle","paused","standby","unavailable","unknown","locked"].includes(e.state),r=()=>{"media_player"===o?i("media_player","media_play_pause",{entity_id:s}):"cover"===o?i("cover","toggle",{entity_id:s}):"lock"===o?i("lock",a?"lock":"unlock",{entity_id:s}):i("homeassistant","toggle",{entity_id:s})},l={on:a,toggle:r},c=t.attribute;if("light"===o&&(!c||"brightness"===c))return{...l,value:a?Math.round(Wi(n.brightness,0)/255*100):0,min:0,max:100,step:t.step??1,unit:"%",set:t=>t<=0?i("light","turn_off",{entity_id:s}):i("light","turn_on",{entity_id:s,brightness_pct:Math.round(t)})};if("fan"===o&&(!c||"percentage"===c))return{...l,value:a?Wi(n.percentage,0):0,min:0,max:100,step:t.step??Wi(n.percentage_step,1),unit:"%",set:t=>i("fan","set_percentage",{entity_id:s,percentage:Math.round(t)})};if("cover"===o&&(!c||"current_position"===c||"position"===c))return{...l,value:Wi(n.current_position,a?100:0),min:0,max:100,step:t.step??1,unit:"%",set:t=>i("cover","set_cover_position",{entity_id:s,position:Math.round(t)})};if("media_player"===o&&(!c||"volume_level"===c))return{...l,value:Math.round(100*Wi(n.volume_level,0)),min:0,max:100,step:t.step??1,unit:"%",set:t=>i("media_player","volume_set",{entity_id:s,volume_level:Math.round(t)/100})};if(!("climate"!==o&&"water_heater"!==o||c&&"temperature"!==c)){const e=n.temperature_unit??"°";return{...l,value:Wi(n.temperature,Wi(n.min_temp,16)),min:t.min??Wi(n.min_temp,7),max:t.max??Wi(n.max_temp,35),step:t.step??Wi(n.target_temp_step,.5),unit:e,set:t=>i(o,"set_temperature",{entity_id:s,temperature:t})}}return"input_number"===o||"number"===o?{...l,value:Wi(e.state,0),min:t.min??Wi(n.min,0),max:t.max??Wi(n.max,100),step:t.step??Wi(n.step,1),unit:n.unit_of_measurement??"",set:t=>i(o,"set_value",{entity_id:s,value:t})}:"sensor"===o||"counter"===o||"input_text"===o&&Number.isFinite(Number(e.state))?{...l,value:Wi(e.state,0),min:t.min??0,max:t.max??("battery"===n.device_class||n.unit_of_measurement,100),step:t.step??1,unit:n.unit_of_measurement??"",set:()=>{}}:c&&c in n&&Number.isFinite(Number(n[c]))?{...l,value:Wi(n[c],0),min:t.min??0,max:t.max??100,step:t.step??1,unit:"",set:()=>{}}:{...l,value:a?1:0,min:0,max:1,step:1,unit:"",set:t=>Boolean(t)!==a?r():void 0}}const Hi={slider:[["classic","Classic"],["pill","Pill"],["flat","Flat"],["neon","Neon"],["line","Line"]],knob:[["arc","Arc"],["ring","Ring"],["dial","Dial"],["segments","Segments"],["neon","Neon"]],toggle:[["switch","Switch"],["ios","iOS"],["square","Square"],["label","Label"],["checkbox","Checkbox"],["neon","Neon"]],button:[["round","Round"],["pill","Pill"],["square","Square"],["glass","Glass"],["neon","Neon"],["flat","Flat"]],stepper:[["pill","Pill"],["buttons","Buttons"],["minimal","Minimal"]],select:[["pill","Pill"],["tabs","Tabs"],["chips","Chips"],["dropdown","Dropdown"]],gauge:[["bar","Bar"],["ring","Ring"],["speedometer","Speedometer"],["battery","Battery"]]};function qi(t,e,i){if(!e)return;const s=e.entity_id,o=s.split(".")[0],n=e.attributes??{},a=t=>Array.isArray(t)?t.map(String):[];let r=[],l=e.state,c=()=>{};return"input_select"===o||"select"===o?(r=a(n.options),c=t=>i(o,"select_option",{entity_id:s,option:t})):"climate"===o?(r=a(n.hvac_modes),c=t=>i("climate","set_hvac_mode",{entity_id:s,hvac_mode:t})):"fan"===o?(r=a(n.preset_modes),l=String(n.preset_mode??""),c=t=>i("fan","set_preset_mode",{entity_id:s,preset_mode:t})):"media_player"===o?(r=a(n.source_list),l=String(n.source??""),c=t=>i("media_player","select_source",{entity_id:s,source:t})):"light"===o?(r=a(n.effect_list),l=String(n.effect??""),c=t=>i("light","turn_on",{entity_id:s,effect:t})):"humidifier"===o?(r=a(n.available_modes),l=String(n.mode??""),c=t=>i("humidifier","set_mode",{entity_id:s,mode:t})):"water_heater"===o&&(r=a(n.operation_list),l=String(n.operation_mode??e.state),c=t=>i("water_heater","set_operation_mode",{entity_id:s,operation_mode:t})),t.options?.length&&(r=t.options.filter(t=>r.includes(t)||!r.length)),{options:r,current:l,pick:c}}const Ji=t=>t?t.charAt(0).toUpperCase()+t.slice(1).replace(/_/g," "):t;class Gi extends ct{constructor(){super(...arguments),this.editing=!1,this._lastSend=0,this._call=(t,e,i)=>{const s=this.hass;s?.callService?.(t,e,i)},this._down=t=>{if(this.editing||0!==t.button)return;const e=this._target;e&&(t.stopPropagation(),"toggle"!==this.config.type?(t.preventDefault(),t.currentTarget.setPointerCapture(t.pointerId),this._pointer=t.pointerId,this._drag=this._valueAt(this._fraction(t),e),this._send(this._drag)):e.toggle())},this._move=t=>{if(this._pointer!==t.pointerId||void 0===this._drag)return;if("mouse"===t.pointerType&&!(1&t.buttons))return this._up(t);const e=this._target;if(!e)return;const i=this._valueAt(this._fraction(t),e);i!==this._drag&&(this._drag=i,this._send(i))},this._wheel=t=>{if(this.editing||void 0!==this._pointer)return;const e=this._target;if(!e)return;const i=Math.abs(t.deltaY)>=Math.abs(t.deltaX)?-t.deltaY:t.deltaX;i&&(t.preventDefault(),t.stopPropagation(),this._nudge(Math.sign(i),"stepper"===this.config.type?void 0:Math.max(e.step||1,(e.max-e.min)/50)))},this._up=t=>{if(void 0===this._pointer||this._pointer!==t.pointerId)return;if(this._pointer=void 0,void 0===this._drag)return;this._send(this._pending??this._drag,!0);const e=this._drag;window.setTimeout(()=>{this._drag===e&&(this._drag=void 0)},1500)},this._key=t=>{if(this.editing)return;const e=this._target;if(!e)return;if("toggle"===this.config.type)return void(" "!==t.key&&"Enter"!==t.key||(t.preventDefault(),t.stopPropagation(),e.toggle()));const i=Math.max(e.step||1,(e.max-e.min)/10),s="stepper"===this.config.type?void 0:Math.max(e.step||1,(e.max-e.min)/100);let o=!0;"ArrowUp"===t.key||"ArrowRight"===t.key?this._nudge(1,s):"ArrowDown"===t.key||"ArrowLeft"===t.key?this._nudge(-1,s):"PageUp"===t.key?this._nudge(1,i):"PageDown"===t.key?this._nudge(-1,i):"Home"===t.key?this._nudge(-1,e.max-e.min):"End"===t.key?this._nudge(1,e.max-e.min):o=!1,o&&(t.preventDefault(),t.stopPropagation())},this._stop=t=>{this.editing||t.stopPropagation()},this._press=t=>{if(this.editing)return;t.stopPropagation();const e=this.config;if("layer-card"===e.action?.action)return void this.dispatchEvent(new CustomEvent("lc-local-action",{detail:e.action,bubbles:!0,composed:!0}));if(e.action)return void this.dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:e.entity,tap_action:e.action},action:"tap"},bubbles:!0,composed:!0}));if(!e.entity)return;const i=e.entity.split(".")[0];"scene"===i||"script"===i?this._call(i,"turn_on",{entity_id:e.entity}):"button"===i||"input_button"===i?this._call(i,"press",{entity_id:e.entity}):"automation"===i?this._call("automation","trigger",{entity_id:e.entity}):this._target?.toggle()}}get _target(){return Ui(this.config,this.hass?.states?.[this.config?.entity],this._call)}_fraction(t){const e=this.getBoundingClientRect(),i=this.config;if("knob"===i.type){const s=e.left+e.width/2,o=e.top+e.height/2,n=Wi(i.start_angle,225),a=Wi(i.sweep,270);let r=180*Math.atan2(t.clientX-s,-(t.clientY-o))/Math.PI;return r=(r-n+720)%360,r>a&&(r=r-a<(360-a)/2?a:0),r/a}return i.vertical?1-(t.clientY-e.top)/e.height:(t.clientX-e.left)/e.width}_valueAt(t,e){const i=e.min+Math.max(0,Math.min(1,t))*(e.max-e.min),s=e.step||1;return Math.round(Math.round(i/s)*s*1e3)/1e3}_send(t,e=!1){const i=this._target;if(!i)return;const s=performance.now();e||s-this._lastSend>250?(this._lastSend=s,this._pending=void 0,i.set(t)):this._pending=t}_nudge(t,e){const i=this._target;if(!i)return;const s=e??(i.step||1),o=this._drag??i.value,n=this._valueAt((o+t*s-i.min)/(i.max-i.min||1),i);n!==o&&(this._drag=n,this._send(n),window.clearTimeout(this._wheelTimer),this._wheelTimer=window.setTimeout(()=>{void 0!==this._pending&&this._send(this._pending,!0);const t=this._drag;window.setTimeout(()=>{this._drag===t&&void 0===this._pointer&&(this._drag=void 0)},1500)},300))}_name(){const t=this.config,e=this.hass?.states?.[t.entity];return t.text||String(e?.attributes?.friendly_name??t.entity??t.type)}_aria(t,e,i){return{tabindex:this.editing?"-1":"0",label:this._name(),min:String(t.min),max:String(t.max),now:String(Math.round(100*e)/100),text:i}}_icon(t){return t?t.startsWith("mdi:")||t.includes(":")&&!/\s/.test(t)&&customElements.get("ha-icon")?U`<ha-icon class="ic" .icon=${t}></ha-icon>`:U`<span class="ic">${t}</span>`:J}render(){const t=this.config;if(!t)return J;const e=this.hass?.states?.[t.entity],i=t.color??"var(--primary-color, #03a9f4)",s=t.track??"rgba(127,127,127,0.35)",o=t.thumb??"#fff",n=`--fill:${i};--track:${s};--thumb:${o}`,a=t.style??Hi[t.type]?.[0]?.[0]??"",r=!!t.icon_only,l=this._icon(t.icon);if("button"===t.type){if(!e&&!t.action)return U`<div class="msg">Pick an entity or an action</div>`;const i=!!e&&!["off","closed","idle","paused","standby","unavailable","unknown","locked","not_home"].includes(e.state)&&!/^(scene|script|button|input_button)\./.test(t.entity),s=t.text??(e?String(e.attributes?.friendly_name??t.entity):"");return U`<button class="hit btn s-${a} ${i?"on":""}" style=${n} @pointerdown=${this._stop} @click=${this._press}
        tabindex=${this.editing?"-1":"0"} aria-label=${r||!s?this._name():J} aria-pressed=${e&&!t.action&&/^(light|switch|fan|input_boolean|siren|humidifier)\./.test(t.entity)?i?"true":"false":J}>
        <span class="btn-in ${r?"io":""}">${this._icon(t.icon)}${s&&!r?U`<span class="tx">${s}</span>`:J}</span>
      </button>`}if("select"===t.type){const i=qi(t,e,this._call);if(!i)return U`<div class="msg">${t.entity?`${t.entity} not found`:"Pick an entity"}</div>`;if(!i.options.length)return U`<div class="msg">${t.entity} has no options to pick from</div>`;const s=t=>!this.editing&&i.pick(t);return"dropdown"===a?U`<select class="hit dd" style=${n} ?disabled=${this.editing} @pointerdown=${this._stop} aria-label=${this._name()}
          @change=${t=>s(t.target.value)}>
          ${i.options.map(t=>U`<option value=${t} ?selected=${t===i.current}>${Ji(t)}</option>`)}
        </select>`:U`<div class="hit seg s-${a}" style=${n} role="radiogroup" aria-label=${this._name()}>
        ${i.options.map(t=>U`<button class="opt ${t===i.current?"on":""}" role="radio" aria-checked=${t===i.current?"true":"false"} tabindex=${this.editing?"-1":"0"} @pointerdown=${this._stop} @click=${e=>{e.stopPropagation(),s(t)}}>${Ji(t)}</button>`)}
      </div>`}const c=this._target;if(!c)return U`<div class="msg">${t.entity?`${t.entity} not found`:"Pick an entity"}</div>`;const d=this._drag??c.value,h=Math.max(0,Math.min(1,c.max>c.min?(d-c.min)/(c.max-c.min):0)),p=`${Math.round(10*d)/10}${c.unit}`,u={down:this._down,move:this._move,up:this._up};if("toggle"===t.type)return U`<div class="hit toggle s-${a} ${c.on?"on":""}" @pointerdown=${u.down} @keydown=${this._key}
          tabindex=${this.editing?"-1":"0"} aria-label=${this._name()}
          style=${n} role="switch" aria-checked=${c.on?"true":"false"}>
        ${"label"!==a||r?J:U`<span class="tl">${c.on?"ON":"OFF"}</span>`}
        ${"checkbox"===a?U`<div class="box">${r&&t.icon?l:c.on?"✓":""}</div>`:U`<div class="knobdot">${r?l:J}</div>`}
      </div>`;if("stepper"===t.type){const t=t=>e=>{e.stopPropagation(),this.editing||this._nudge(t)},[e,i]="minimal"===a?["‹","›"]:["−","+"],s=this._aria(c,d,p);return U`<div class="hit stepper s-${a}" style=${n} @pointerdown=${this._stop} @wheel=${this._wheel} @keydown=${this._key}
        role="spinbutton" tabindex=${s.tabindex} aria-label=${s.label} aria-valuemin=${s.min} aria-valuemax=${s.max} aria-valuenow=${s.now} aria-valuetext=${s.text}>
        <button class="sb" tabindex="-1" @click=${t(-1)} aria-label="Down">${e}</button>
        <span class="sv">${r?l:p}</span>
        <button class="sb" tabindex="-1" @click=${t(1)} aria-label="Up">${i}</button>
      </div>`}if("gauge"===t.type)return U`<div class="hit ro" role="meter" aria-label=${this._name()} aria-valuemin=${c.min} aria-valuemax=${c.max} aria-valuenow=${d} aria-valuetext=${p}>${this._gauge(a,h,p,n,i,s)}</div>`;const g=this._aria(c,d,p);if("knob"===t.type)return U`<div class="hit kb" role="slider" tabindex=${g.tabindex} aria-label=${g.label} aria-valuemin=${g.min} aria-valuemax=${g.max}
      aria-valuenow=${g.now} aria-valuetext=${g.text} @keydown=${this._key}>${this._knob(a,h,p,i,s,o,u)}</div>`;const f=r?t.icon?U`<span class="thumb-ic">${l}</span>`:J:t.label||"line"===a?U`<span class="tip">${p}</span>`:J,m=r?t.icon?U`<span class="inlabel">${l}</span>`:J:t.label?U`<span class="inlabel">${p}</span>`:J,y=Math.max(2,Wi(t.thickness,"pill"===a?40:"line"===a?2:8)),b=100*h+"%";return U`<div class="hit slider s-${a} ${t.vertical?"v":"h"}" style="${n};--t:${y}px;--k:${y>14?.75:"line"===a?6:2.2};--f:${b}"
        @pointerdown=${u.down} @pointermove=${u.move} @pointerup=${u.up} @pointercancel=${u.up} @lostpointercapture=${u.up} @wheel=${this._wheel}
        @keydown=${this._key} role="slider" tabindex=${g.tabindex} aria-label=${g.label} aria-valuemin=${g.min} aria-valuemax=${g.max}
        aria-valuenow=${g.now} aria-valuetext=${g.text} aria-orientation=${t.vertical?"vertical":"horizontal"}>
      <div class="track"><div class="bar"></div></div>
      ${"flat"===a||"pill"===a?J:U`<div class="thumb">${f}</div>`}
      ${"pill"===a||"flat"===a?m:J}
    </div>`}_valOrIcon(t,e,i,s,o){const n=this.config;return n.icon_only?n.icon?H`<foreignObject x=${e-o/2} y=${i-o/2} width=${o} height=${o}><div class="fo" style="--s:${o}">${this._icon(n.icon)}</div></foreignObject>`:J:!1!==n.label?H`<text x=${e} y=${i} text-anchor="middle" dominant-baseline="central" class="val ${s}">${t}</text>`:J}_inl(t){const e=this.config;return e.icon_only?e.icon?U`<span class="inlabel">${this._icon(e.icon)}</span>`:J:!1!==e.label?U`<span class="inlabel">${t}</span>`:J}_arc(t,e,i){const s=e=>{const i=(e-90)*Math.PI/180;return[50+t*Math.cos(i),50+t*Math.sin(i)]},[o,n]=s(e),[a,r]=s(i);return`M ${o} ${n} A ${t} ${t} 0 ${i-e>180?1:0} 1 ${a} ${r}`}_knob(t,e,i,s,o,n,a){const r=this.config,l="ring"===t,c=l?0:Wi(r.start_angle,225),d=l?359.9:Wi(r.sweep,270),h=Math.max(2,Wi(r.thickness,l?6:10)),p=50-h/2-("neon"===t?4:1),u=c+d*e,g=(u-90)*Math.PI/180,[f,m]=[50+p*Math.cos(g),50+p*Math.sin(g)],y="segments"===t?"3 2.2":"",b="segments"===t?"butt":"round";let v;if("dial"===t){const t=Array.from({length:11},(t,i)=>{const n=(c+d*i/10-90)*Math.PI/180;return H`<line x1=${50+44*Math.cos(n)} y1=${50+44*Math.sin(n)} x2=${50+38*Math.cos(n)} y2=${50+38*Math.sin(n)} stroke=${i/10<=e?s:o} stroke-width="2" stroke-linecap="round" />`});v=H`<circle cx="50" cy="50" r="34" fill=${n} stroke="rgba(0,0,0,0.15)" stroke-width="1" />
        ${t}
        <line x1="50" y1="50" x2=${50+26*Math.cos(g)} y2=${50+26*Math.sin(g)} stroke=${s} stroke-width="4" stroke-linecap="round" />
        <circle cx="50" cy="50" r="4" fill=${s} />
        ${this._valOrIcon(i,50,92,"small",14)}`}else v=H`<path d=${this._arc(p,c,c+d-.01)} fill="none" stroke=${o} stroke-width=${h} stroke-linecap=${b} stroke-dasharray=${y} />
        ${e>.001?H`<path class=${"neon"===t?"glow":""} d=${this._arc(p,c,u)} fill="none" stroke=${s} stroke-width=${h} stroke-linecap=${b} stroke-dasharray=${y} />`:J}
        ${l||"segments"===t?J:H`<circle cx=${f} cy=${m} r=${.62*h} fill=${n} stroke="rgba(0,0,0,0.25)" stroke-width="0.6" />`}
        ${this._valOrIcon(i,50,50,l?"big":"",34)}`;return U`<svg class="hit" viewBox="0 0 100 100" style="--fill:${s}" @pointerdown=${a.down} @pointermove=${a.move} @pointerup=${a.up} @pointercancel=${a.up} @lostpointercapture=${a.up} @wheel=${this._wheel}>${v}</svg>`}_gauge(t,e,i,s,o,n){const a=this.config;if("ring"===t||"speedometer"===t){const s="speedometer"===t,r=s?270:0,l=s?180:359.9,c=Math.max(2,Wi(a.thickness,s?12:8)),d=50-c/2-1,h=r+l*e,p=(h-90)*Math.PI/180;return U`<svg class="hit ro" viewBox=${s?"0 0 100 66":"0 0 100 100"}>
        ${H`<path d=${this._arc(d,r,r+l-.01)} fill="none" stroke=${n} stroke-width=${c} stroke-linecap=${s?"butt":"round"} />
          ${e>.001?H`<path d=${this._arc(d,r,h)} fill="none" stroke=${o} stroke-width=${c} stroke-linecap=${s?"butt":"round"} />`:J}
          ${s?H`<line x1="50" y1="50" x2=${50+(d-c)*Math.cos(p)} y2=${50+(d-c)*Math.sin(p)} stroke="currentColor" stroke-width="2.5" stroke-linecap="round" /><circle cx="50" cy="50" r="3.5" fill="currentColor" />`:J}
          ${this._valOrIcon(i,50,s?59:50,s?"small":"big",s?16:34)}`}
      </svg>`}if("battery"===t){const t=a.color?o:e<.2?"#e53935":e<.5?"#fb8c00":"#43a047";return U`<div class="hit ro battery" style=${s}>
        <div class="cell"><div class="level" style="width:${100*e}%;background:${t}"></div>${this._inl(i)}</div>
        <div class="nub"></div>
      </div>`}return U`<div class="hit ro slider s-flat ${a.vertical?"v":"h"}" style="${s};--t:100%;--f:${100*e}%">
      <div class="track"><div class="bar"></div></div>${this._inl(i)}
    </div>`}}Gi.properties={config:{attribute:!1},hass:{attribute:!1},editing:{type:Boolean},_drag:{state:!0}},Gi.styles=n`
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
  `,customElements.get("layer-card-control")||customElements.define("layer-card-control",Gi);let Vi;const Yi=[["💡","light bulb lamp"],["🔆","bright"],["🌙","moon night"],["☀️","sun day"],["⭐","star favourite"],["🔥","fire heat"],["❄️","snow cold cool"],["🌡️","thermometer temperature"],["💧","water drop humidity"],["🌧️","rain"],["⛅","cloud weather"],["🌬️","wind fan"],["🏠","home house"],["🛋️","sofa lounge living"],["🛏️","bed bedroom"],["🛁","bath bathroom"],["🚿","shower"],["🍳","kitchen cooking"],["🧺","laundry"],["🚪","door"],["🪟","window blind"],["🔒","lock locked"],["🔓","unlock unlocked"],["🔑","key"],["🚗","car garage"],["🚲","bike"],["🌳","garden tree"],["🌱","plant"],["🏊","pool"],["🐶","dog pet"],["🐱","cat pet"],["📺","tv television"],["🎵","music note"],["🎧","headphones"],["🔊","speaker volume loud"],["🔇","mute"],["▶️","play"],["⏸️","pause"],["⏹️","stop"],["⏭️","next"],["⏮️","previous"],["🎬","movie film"],["🎮","game"],["📷","camera"],["🔔","bell doorbell alert"],["🚨","alarm siren"],["🛡️","security shield"],["👀","motion eyes"],["🚶","walk person motion"],["⚡","power energy electricity"],["🔋","battery"],["🔌","plug socket"],["☕","coffee"],["🍽️","dinner"],["🧹","clean vacuum"],["⏰","alarm clock time"],["📅","calendar"],["✅","done check"],["❌","cross off"],["⚙️","settings"],["❤️","heart love"],["👍","thumbs up"],["😴","sleep"],["🎉","party"],["🌅","sunrise morning"],["🌇","sunset evening"],["🗑️","bin rubbish trash"],["📦","package delivery"],["✉️","mail post"],["🧊","fridge ice"],["🌀","fan spin"],["💨","air"],["🪴","pot plant"]];class Ki extends ct{constructor(){super(...arguments),this.value="",this.label="Icon",this._open=!1,this._q="",this._tab="mdi"}_set(t){this.value=t,this._open=!1,this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:t},bubbles:!0,composed:!0}))}_toggle(){this._open=!this._open,this._open&&!this._icons&&(Vi??=fetch("https://cdn.jsdelivr.net/gh/wayj84/layer-card@main/templates/mdi-icons.txt").then(t=>t.ok?t.text():Promise.reject(new Error(String(t.status)))).then(t=>t.split("\n").filter(Boolean).map(t=>{const[e,i=""]=t.split("|");return{name:e,words:`${e} ${i}`.toLowerCase()}})).catch(()=>fetch("https://cdn.jsdelivr.net/npm/@mdi/svg@7/meta.json").then(t=>t.json()).then(t=>t.map(t=>({name:t.name,words:[t.name,...t.aliases??[],...t.tags??[]].join(" ").toLowerCase()})))).catch(()=>(Vi=void 0,[])),Vi).then(t=>this._icons=t),this._open&&this.updateComplete.then(()=>this.renderRoot.querySelector("input")?.focus())}_preview(t){return t?t.startsWith("mdi:")?U`<ha-icon .icon=${t}></ha-icon>`:U`<span class="emo">${t}</span>`:U`<span class="none">–</span>`}render(){const t=this._q.trim().toLowerCase();let e;if("emoji"===this._tab){const i=Yi.filter(([e,i])=>!t||i.includes(t)||e===t);e=i.map(([t,e])=>U`<button class="cell ${this.value===t?"on":""}" title=${e} @click=${()=>this._set(t)}><span class="emo">${t}</span></button>`)}else if(this._icons)if(this._icons.length){const i=t.replace(/^mdi:/,"").split(/\s+/).filter(Boolean),s=this._icons.filter(t=>i.every(e=>t.words.includes(e)));i.length&&s.sort((t,e)=>Number(!t.name.startsWith(i[0]))-Number(!e.name.startsWith(i[0])));const o=s.slice(0,240);e=U`${o.map(t=>U`<button class="cell ${this.value===`mdi:${t.name}`?"on":""}" title=${t.name} @click=${()=>this._set(`mdi:${t.name}`)}><ha-icon .icon=${`mdi:${t.name}`}></ha-icon></button>`)}${s.length>o.length?U`<div class="msg">${s.length-o.length} more: type to narrow it down</div>`:J}${s.length?J:U`<div class="msg">No icons match</div>`}`}else e=U`<div class="msg">Couldn't load the icon list (offline?). Type a name like mdi:lightbulb below.</div>`;else e=U`<div class="msg">Loading icons…</div>`;return U`<div class="field">
        <span class="lbl">${this.label}</span>
        <button class="current" @click=${()=>this._toggle()}>${this._preview(this.value)}<span class="name">${this.value||"Choose an icon…"}</span><span class="caret">▾</span></button>
        ${this.value?U`<button class="clear" title="No icon" @click=${()=>this._set("")}>✕</button>`:J}
      </div>
      ${this._open?U`<div class="pop">
            <div class="top">
              <button class="tab ${"mdi"===this._tab?"on":""}" @click=${()=>this._tab="mdi"}>Icons</button>
              <button class="tab ${"emoji"===this._tab?"on":""}" @click=${()=>this._tab="emoji"}>Emoji</button>
              <input type="search" placeholder=${"mdi"===this._tab?"Search: lamp, fan, door…":"Search emoji"} .value=${this._q}
                @input=${t=>this._q=t.target.value}
                @keydown=${t=>{t.stopPropagation(),"Escape"===t.key&&(this._open=!1),"Enter"===t.key&&/^mdi:[\w-]+$/.test(this._q.trim())&&this._set(this._q.trim())}} />
            </div>
            <div class="grid">${e}</div>
          </div>`:J}`}}let Xi;function Zi(){return!!customElements.get("ha-selector")}function Qi(t,e,i,s,o){return t&&Zi()?U`<ha-selector
    class="ha-sel"
    .hass=${t}
    .selector=${e}
    .value=${i}
    .label=${o.label}
    .helper=${o.helper}
    .placeholder=${o.placeholder}
    .required=${!!o.required}
    @value-changed=${t=>{t.stopPropagation(),s(t.detail?.value)}}
    @config-changed=${t=>t.stopPropagation()}
  ></ha-selector>`:o.fallback()}function ts(t,e=!1){return{entity:{...t?.length?{filter:[{domain:t}]}:{},...e?{multiple:!0}:{}}}}Ki.properties={value:{},label:{},_open:{state:!0},_q:{state:!0},_tab:{state:!0},_icons:{state:!0}},Ki.styles=n`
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
  `,customElements.get("layer-card-icon-picker")||customElements.define("layer-card-icon-picker",Ki);const es=/^lc-asset:([\w-]+)$/,is=/^(\/(api\/image\/serve|local|media\/local)\/|media-source:\/\/media_source\/)/,ss=["light","switch","sensor","binary_sensor","media_player","cover","climate","camera","fan","weather","input_boolean","input_number","input_select","input_text","input_datetime","number","select","lock","person","sun","scene","script","automation","vacuum","alarm_control_panel","water_heater","button","device_tracker","zone","calendar","update","image","remote","humidifier","event","todo","valve","lawn_mower","siren","timer","counter"],os=new RegExp(`(?<![\\w./:-])((?:${ss.join("|")})\\.[a-z0-9_]+)(?![\\w(])`,"g");function ns(t,e){if("string"==typeof t)return e(t);if(Array.isArray(t))return t.map(t=>ns(t,e));if(t&&"object"==typeof t){const i={};for(const[s,o]of Object.entries(t))i[s]=ns(o,e);return i}return t}function as(t){const e=new Set;return ns(t,t=>{for(const i of t.matchAll(os))e.add(i[1]);return t}),[...e]}const rs=t=>t.toLowerCase().split(/[^a-z0-9]+/).filter(t=>t.length>1&&!ss.includes(t));function ls(t,e){const i={},s=e?.states??{},o=new Set;for(const e of t){if(s[e.id]){i[e.id]=e.id,o.add(e.id);continue}const t=new Set([...rs(e.id),...rs(e.label??"")]);let n="",a=-1/0;for(const[i,r]of Object.entries(s)){if(!i.startsWith(`${e.domain}.`))continue;const s=r.attributes?.device_class;let l=0;e.device_class&&(l+=s===e.device_class?5:-5);for(const e of[...rs(i),...rs(String(r.attributes?.friendly_name??""))])t.has(e)&&(l+=2);if(o.has(i)){if(e.optional)continue;l-=4}"unavailable"===r.state&&(l-=1),l>a&&(a=l,n=i)}i[e.id]=n,n&&o.add(n)}return i}function cs(t,e,i){const s=t.slots.filter(t=>t.optional&&!e[t.id]).map(t=>t.id);s.length&&(t={...t,config:{...t.config,layers:t.config.layers.filter(t=>!as(t).some(t=>s.includes(t)))}});const o=function(t,e){return ns(t,t=>{const i=es.exec(t);return i?e[i[1]]??"":t})}(t.config,{...Object.fromEntries(Object.entries(t.assets??{}).map(([t,e])=>[t,e.url??e.data??""])),...i}),n=function(t,e){const i=Object.entries(e).filter(([t,e])=>e&&t!==e);if(!i.length)return t;const s=new RegExp(`(?<![\\w./:-])(${i.map(([t])=>t.replace(/\./g,"\\.")).join("|")})(?![\\w(])`,"g"),o=Object.fromEntries(i);return ns(t,t=>t.replace(s,t=>o[t]??t))}(o,e);return{...n,type:"custom:layer-card",layers:n.layers??[]}}function ds(t){const e=t;return!!e&&"object"==typeof e&&1===e.layer_card_design&&!!e.config&&Array.isArray(e.config.layers)}function hs(t,e){return as(t).map(t=>{const i=e?.states?.[t];return{id:t,domain:t.split(".")[0],...i?.attributes?.friendly_name?{label:String(i.attributes.friendly_name)}:{},...i?.attributes?.device_class?{device_class:String(i.attributes.device_class)}:{}}})}function ps(t){return new Promise((e,i)=>{const s=new FileReader;s.onload=()=>e(String(s.result)),s.onerror=()=>i(s.error),s.readAsDataURL(t)})}async function us(t,e){let i=t;if(t.startsWith("media-source://")){if(!e.callWS)throw new Error("no connection");i=(await e.callWS({type:"media_source/resolve_media",media_content_id:t})).url}const s=e.fetchWithAuth&&i.startsWith("/api/")?await e.fetchWithAuth(i):await fetch(i);if(!s.ok)throw new Error(`${s.status}`);return s.blob()}function gs(t,e){const i=/^data:([^;,]*)(;base64)?,(.*)$/s.exec(t.data??"");if(!i)return;const s=i[2]?atob(i[3]):decodeURIComponent(i[3]),o=new Uint8Array(s.length);for(let t=0;t<s.length;t++)o[t]=s.charCodeAt(t);const n=i[1]||t.type||"application/octet-stream";return new File([o],t.name||`${e}.${n.split("/")[1]??"bin"}`,{type:n})}const fs="https://cdn.jsdelivr.net/gh/wayj84/layer-card@main/templates/index.json",ms=(t="rgba(255,255,255,0.16)")=>({shape:{type:"rectangle",fill:t,radius:999},effects:[{type:"backdrop_blur",amount:10}]}),ys=(t,e=14,i=500,s="center")=>({text:{content:t,size:e,weight:i,align:s,valign:"middle",color:"#ffffff",font:"Inter"},interactive:!1}),bs=[{layer_card_design:1,id:"room",name:"Room photo with status pills",description:"Your room photo, a light-on photo that fades in with the light, and tappable status pills.",config:{design:{preset:"custom",width:480,height:300},background_gradient:{type:"linear",angle:160,colors:["#3a3f4b","#16181d"]},layers:[{name:"Room photo",picture:{url:"lc-asset:room",fit:"cover"},x:0,y:0,width:100,height:100,interactive:!1},{name:"Light on",picture:{url:"lc-asset:room_on",fit:"cover",fade_with:"light.room"},x:0,y:0,width:100,height:100,interactive:!1},{name:"Shade",shape:{type:"rectangle",gradient:{type:"linear",angle:180,colors:["#00000000","#000000b0"]}},x:0,y:45,width:100,height:55,interactive:!1},{name:"Room name",...ys("Living room",26,700,"left"),x:5,y:62,width:60,height:14},{name:"Light pill",...ms(),x:5,y:80,width:27,height:12,tap_action:{action:"toggle",entity:"light.room"}},{name:"Light pill on",shape:{type:"rectangle",fill:"#ffc107d9",radius:999},x:5,y:80,width:27,height:12,interactive:!1,transition:300,visibility:[{condition:"state",entity:"light.room",state:"on"}]},{name:"Light text",...ys("💡 {{ light.room }}",14,600),x:5,y:80,width:27,height:12},{name:"Temp pill",...ms(),x:35,y:80,width:27,height:12,tap_action:{action:"more-info",entity:"sensor.room_temperature"}},{name:"Temp text",...ys("🌡 {{ sensor.room_temperature | round(1) | unit }}",14,600),x:35,y:80,width:27,height:12},{name:"Humidity pill",...ms(),x:65,y:80,width:30,height:12,tap_action:{action:"more-info",entity:"sensor.room_humidity"}},{name:"Humidity text",...ys("💧 {{ sensor.room_humidity | round(0) | unit }}",14,600),x:65,y:80,width:30,height:12}]},slots:[{id:"light.room",domain:"light",label:"Room light"},{id:"sensor.room_temperature",domain:"sensor",label:"Room temperature",device_class:"temperature"},{id:"sensor.room_humidity",domain:"sensor",label:"Room humidity",device_class:"humidity"}],assets:{room:{prompt:"Photo of the room (light off)"},room_on:{prompt:"Same photo with the light on (optional)"}}},{layer_card_design:1,id:"music",name:"Music player",description:"Blurred album art behind the cover, title, artist, controls and a volume slider.",config:{design:{preset:"custom",width:480,height:240},background_gradient:{type:"linear",angle:180,colors:["#222","#111"]},layers:[{name:"Blurred art",picture:{url:"{{ media_player.music.entity_picture }}",fit:"cover"},x:-10,y:-20,width:120,height:140,interactive:!1,effects:[{type:"blur",amount:28},{type:"brightness",amount:60}]},{name:"Cover",picture:{url:"{{ media_player.music.entity_picture }}",fit:"cover"},x:4,y:10,width:33,height:66,radius:14,effects:[{type:"drop_shadow",color:"rgba(0,0,0,0.6)",x:0,y:8,blur:24,opacity:1}],tap_action:{action:"more-info",entity:"media_player.music"}},{name:"Title",...ys("{{ media_player.music.media_title | default('Nothing playing') }}",22,700,"left"),x:41,y:10,width:56,height:16},{name:"Artist",...ys("{{ media_player.music.media_artist }}",15,400,"left"),x:41,y:27,width:56,height:12,opacity:.8},{name:"Previous",...ys("⏮",26),interactive:!0,x:41,y:44,width:14,height:20,tap_action:{action:"perform-action",perform_action:"media_player.media_previous_track",target:{entity_id:"media_player.music"}}},{name:"Play / pause",...ys("⏯",34),interactive:!0,x:56,y:42,width:16,height:24,tap_action:{action:"perform-action",perform_action:"media_player.media_play_pause",target:{entity_id:"media_player.music"}}},{name:"Next",...ys("⏭",26),interactive:!0,x:73,y:44,width:14,height:20,tap_action:{action:"perform-action",perform_action:"media_player.media_next_track",target:{entity_id:"media_player.music"}}},{name:"Volume",control:{type:"slider",entity:"media_player.music",color:"#ffffff",track:"rgba(255,255,255,0.25)",thickness:6},x:41,y:72,width:54,height:"12%"}]},slots:[{id:"media_player.music",domain:"media_player",label:"Music player"}],assets:{}},{layer_card_design:1,id:"weather",name:"Weather",description:"Big temperature, the condition with a floating icon, humidity and wind.",config:{design:{preset:"custom",width:480,height:240},background_gradient:{type:"linear",angle:160,colors:["#4a90e2","#1c3d6e"]},layers:[{name:"Sun",...ys("☀️",80),x:62,y:8,width:32,height:50,animation:{type:"float",duration:5},visibility:[{condition:"state",entity:"weather.home",state:["sunny","clear-night","exceptional"]}]},{name:"Cloud",...ys("⛅",80),x:62,y:8,width:32,height:50,animation:{type:"float",duration:6},visibility:[{condition:"state",entity:"weather.home",state:["cloudy","partlycloudy","fog","windy","windy-variant"]}]},{name:"Rain",...ys("🌧",80),x:62,y:8,width:32,height:50,animation:{type:"float",duration:4},visibility:[{condition:"state",entity:"weather.home",state:["rainy","pouring","lightning","lightning-rainy","hail","snowy","snowy-rainy"]}]},{name:"Temperature",...ys("{{ weather.home.temperature | round(0) }}°",72,700,"left"),x:6,y:8,width:55,height:45},{name:"Condition",...ys("{{ weather.home | title }}",20,500,"left"),x:6,y:54,width:60,height:14},{name:"Humidity",...ys("💧 {{ weather.home.humidity }}%",15,500,"left"),x:6,y:76,width:30,height:12,opacity:.85},{name:"Wind",...ys("💨 {{ weather.home.wind_speed | round(0) }} {{ weather.home.wind_speed_unit }}",15,500,"left"),x:38,y:76,width:40,height:12,opacity:.85},{name:"Tap area",shape:{type:"rectangle",fill:"transparent"},x:0,y:0,width:100,height:100,tap_action:{action:"more-info",entity:"weather.home"}}]},slots:[{id:"weather.home",domain:"weather",label:"Weather"}],assets:{}},{layer_card_design:1,id:"blinds",name:"Blinds panel",description:"Three blinds with vertical sliders you drag to set the position.",config:{design:{preset:"custom",width:480,height:300},background_gradient:{type:"linear",angle:180,colors:["#2b2f36","#1a1c20"]},layers:[{name:"Title",...ys("Blinds",22,700,"left"),x:6,y:4,width:60,height:12},...[1,2,3].flatMap(t=>{const e=8+30*(t-1),i=`cover.blind_${t}`;return[{name:`Blind ${t} panel`,...ms("rgba(255,255,255,0.07)"),shape:{type:"rectangle",fill:"rgba(255,255,255,0.07)",radius:18},x:e-3,y:19,width:26,height:76,tap_action:{action:"more-info",entity:i}},{name:`Blind ${t}`,control:{type:"slider",entity:i,vertical:!0,color:"#90caf9",thickness:40,label:!0},x:e+4,y:23,width:12,height:52},{name:`Blind ${t} name`,...ys(`{{ ${i}.friendly_name }}`,12,500),x:e-3,y:78,width:26,height:8},{name:`Blind ${t} state`,...ys(`{{ ${i}.current_position | default('–') }}%`,12,400),x:e-3,y:86,width:26,height:7,opacity:.7}]})]},slots:[1,2,3].map(t=>({id:`cover.blind_${t}`,domain:"cover",label:`Blind ${t}`,optional:t>1})),assets:{}},{layer_card_design:1,id:"security",name:"Cameras and security",description:"Two live cameras, the front door lock and the alarm, with a ring when motion is seen.",config:{design:{preset:"custom",width:480,height:320},background_gradient:{type:"linear",angle:180,colors:["#1b1e22","#0d0f11"]},layers:[{name:"Front camera",video:{source:"camera",entity:"camera.front",fit:"cover"},x:2,y:3,width:47,height:62,radius:12,tap_action:{action:"more-info",entity:"camera.front"}},{name:"Back camera",video:{source:"camera",entity:"camera.back",fit:"cover"},x:51,y:3,width:47,height:62,radius:12,tap_action:{action:"more-info",entity:"camera.back"}},{name:"Motion ring",shape:{type:"rectangle",fill:"transparent",stroke:"#ff5252",stroke_width:4,radius:12},x:2,y:3,width:47,height:62,interactive:!1,animation:{type:"pulse",duration:1,when:[{condition:"state",entity:"binary_sensor.front_motion",state:"on"}]},visibility:[{condition:"state",entity:"binary_sensor.front_motion",state:"on"}]},{name:"Front label",...ys("Front",13,600,"left"),x:4,y:5,width:20,height:9},{name:"Back label",...ys("Back",13,600,"left"),x:53,y:5,width:20,height:9},{name:"Lock pill",...ms(),x:2,y:71,width:47,height:24,tap_action:{action:"more-info",entity:"lock.front_door"},overrides:[{conditions:[{condition:"state",entity:"lock.front_door",state:"unlocked"}],set:{background:"#ff525240"}}]},{name:"Lock text",...ys("🔒 Front door: {{ lock.front_door }}",15,600),x:2,y:71,width:47,height:24},{name:"Alarm pill",...ms(),x:51,y:71,width:47,height:24,tap_action:{action:"more-info",entity:"alarm_control_panel.home"}},{name:"Alarm text",...ys("🛡 Alarm: {{ alarm_control_panel.home }}",15,600),x:51,y:71,width:47,height:24}]},slots:[{id:"camera.front",domain:"camera",label:"Front camera"},{id:"camera.back",domain:"camera",label:"Back camera",optional:!0},{id:"binary_sensor.front_motion",domain:"binary_sensor",label:"Front motion",device_class:"motion",optional:!0},{id:"lock.front_door",domain:"lock",label:"Front door lock",optional:!0},{id:"alarm_control_panel.home",domain:"alarm_control_panel",label:"Alarm",optional:!0}],assets:{}}];let vs;const _s=(t,e,i)=>t.dispatchEvent(new CustomEvent(e,{detail:i,bubbles:!0,composed:!0})),$s=t=>t.stopPropagation(),xs=t=>{const e={...t};for(const t of Object.keys(e))void 0!==e[t]&&""!==e[t]||delete e[t];return e};class ws extends ct{constructor(){super(...arguments),this.workspace=!1,this._selected=-1,this._multi=[],this._note="",this._addMenu=!1,this._panel="settings",this._popTop="",this._pops=(()=>{try{return JSON.parse(localStorage.getItem("layer-card-pops")??"{}")}catch{return{}}})(),this._haReady=!1,this._pickerReady=!1,this._widthMode="auto",this._customWidth=1200,this._dashWidth=0,this._measured=0,this._fxMenu=!1,this._registered=!1,this._templates=bs,this._thumbs=new Map,this._picUrls=new Map,this._galleryOffered=!1,this._addTab="card",this._areaQuery="",this._picked=[],this._open=new Set,this._previews=new Map,this._idCache={n:-1,ids:[]},this._live=!1,this._lastRender=0,this._undo=[],this._redo=[],this._onBusConfig=t=>{const e=t.detail;this._config=e,this._savedJson=JSON.stringify(e),this._publish(),_s(this,"config-changed",{config:e})},this._onBusState=()=>{const t=ae().configJson;if(t&&t!==JSON.stringify(this._config))try{this.setConfig(JSON.parse(t))}catch{}},this._onBusUndo=()=>this.undo(),this._onBusPages=t=>{if(!this.workspace)return;const e=this._config;if(!e?.design)return;const i=ae().layout||void 0,s=ve(e,i)?.pages??1,o=Math.max(1,s+Number(t.detail||0));if(o===s)return;const n=t=>{const{pages:e,...i}=t;return o>1?{...i,pages:o}:i},a=(e.layouts??[]).filter(t=>t.id!==i).map(t=>t.id),r=this._layers.map(t=>{if(t.folder||t.share)return t;if(i){const e=be(t,i);return{...t,...ye(t,{y:$e(e.y,s,o),height:$e(e.height,s,o)},i)}}const e={...t.layouts??{}};for(const i of a){const s={...e[i]??{}};void 0===s.y&&void 0!==t.y&&(s.y=t.y),void 0===s.height&&void 0!==t.height&&(s.height=t.height),Object.keys(s).length&&(e[i]=s)}return xs({...t,y:$e(t.y,s,o),height:$e(t.height,s,o),layouts:Object.keys(e).length?e:void 0})});if(i){const t=(e.layouts??[]).map(t=>t.id===i?{...t,design:n(t.design&&t.design.width>0?t.design:e.design)}:t);this._patchCard({layouts:t})}else this._patchCard({design:n(e.design)});this._setLayers(r)},this._onBusRedo=()=>this.redo(),this._onKey=t=>{if("Escape"===t.key&&(this._modal||this._menu))return t.preventDefault(),t.stopPropagation(),this._menu=void 0,void this._openModal(void 0);if(this._modal)return;if(!("Delete"!==t.key&&"Backspace"!==t.key||t.ctrlKey||t.metaKey||t.altKey)){const e=t.composedPath()[0];if(e&&(e.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)||e.closest?.(".cm-editor")))return;if(this._selected<0&&!this._multi.length)return;return t.preventDefault(),t.stopPropagation(),void this._delete(this._selected)}if(!t.ctrlKey&&!t.metaKey||t.altKey)return;const e=t.key.toLowerCase();if(!["z","y","c","v","d"].includes(e))return;const i=t.composedPath()[0];i&&(i.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(i.tagName)||i.closest?.(".cm-editor"))||("c"!==e&&"v"!==e||""===(window.getSelection()?.toString()??""))&&(t.preventDefault(),t.stopPropagation(),"c"===e?this._copyLayers():"v"===e?this._pasteLayers():"d"===e?this._selected>=0&&this._duplicate(this._selected):"y"===e||t.shiftKey?this.redo():this.undo())},this._onBusContext=t=>{const e=t.detail;e.index>=0&&e.index!==this._selected&&!this._multi.includes(e.index)&&(this._selected=e.index),this._menu=e},this._onBusShare=t=>{const e=t.detail;this._select(e),this._openModal({kind:"share",index:e})},this._onModeReset=t=>{const e=t.detail,i=this._selected;i<0||("transform"===e?this._patchLayer(i,{skew_x:void 0,skew_y:void 0,warp:void 0}):"crop"===e&&this._patchLayer(i,{crop:void 0}))},this._onBusPatch=t=>{const e=t.detail;if(this._config&&-1===e.index)return this._live=!e.commit,void this._commit(xs({...this._config,...e.patch}),e.commit);if(!this._config||!this._layers[e.index])return;this._live=!e.commit;const i=[{index:e.index,patch:e.patch},...e.more??[]].filter(t=>Object.keys(t.patch).length&&this._layers[t.index]);if(i.length){const t=[...this._layers];for(const e of i)t[e.index]=xs({...t[e.index],...e.patch});this._setLayers(t,e.commit)}else e.commit&&this._fireChanged(this._config)},this._onBusSelect=t=>{const e=t.detail;e!==this._selected&&(this._selected=e,"picker"===this._panel&&(this._panel="settings"))},this._onBusMulti=t=>{this._multi=t.detail??[]},this._onBusMeasured=()=>{this._measured++},this._uploading=""}set hass(t){const e=!this._hass;this._hass=t,!e&&this.workspace?this._hassTimer||(this._hassTimer=window.setTimeout(()=>{this._hassTimer=void 0,this.requestUpdate("hass")},1e3)):this.requestUpdate("hass")}_entityIds(){const t=this._hass?.states??{},e=Object.keys(t).length;return e!==this._idCache.n&&(this._idCache={n:e,ids:Object.keys(t).sort()}),this._idCache.ids}_entityList(){return this._entityIds(),this._idCache.list||(this._idCache.list=U`<datalist id="lc-entities">${this._idCache.ids.map(t=>U`<option value=${t}></option>`)}</datalist>`),this._idCache.list}get hass(){return this._hass}setConfig(t){this._config={...t,layers:[...t.layers??[]]},void 0===this._origJson&&(this._origJson=JSON.stringify(t)),this._selected>=this._config.layers.length&&(this._selected=this._config.layers.length-1);const e=JSON.stringify(this._config);void 0!==this._savedJson&&e!==this._savedJson&&this._pushUndo(this._savedJson),this._savedJson=e,this._publish()}shouldUpdate(){const t=performance.now();return this._live&&t-this._lastRender<150?(this._trail||(this._trail=window.setTimeout(()=>{this._trail=void 0,this.requestUpdate()},160)),!1):(this._lastRender=t,!0)}_pushUndo(t){this._undo.push(t),this._undo.length>100&&this._undo.shift(),this._redo=[]}_fireChanged(t){const e=JSON.stringify(t);void 0!==this._savedJson&&e!==this._savedJson&&this._pushUndo(this._savedJson),this._savedJson=e,this._send(t),this.requestUpdate()}_send(t){this.workspace?ae().dispatchEvent(new CustomEvent("config",{detail:t})):_s(this,"config-changed",{config:t})}_restore(t){const e=JSON.parse(t);this._config=e,this._savedJson=t,this._selected>=e.layers.length&&(this._selected=e.layers.length-1),this._publish(),this._send(e),this.requestUpdate()}undo(){const t=this._undo.pop();void 0!==t&&this._config&&(this._redo.push(JSON.stringify(this._config)),this._restore(t))}redo(){const t=this._redo.pop();void 0!==t&&this._config&&(this._undo.push(JSON.stringify(this._config)),this._restore(t))}connectedCallback(){super.connectedCallback(),this._loadHaEditors(),Zi()||(Zi()?Promise.resolve(!0):(Xi??=(async()=>{try{const t=window;if(t.loadCardHelpers){(await t.loadCardHelpers()).createCardElement({type:"tile",entity:"sun.sun"}),await Promise.race([customElements.whenDefined("hui-tile-card"),new Promise(t=>setTimeout(t,3e3))]);const e=customElements.get("hui-tile-card");await(e?.getConfigElement?.())}await Promise.race([customElements.whenDefined("ha-selector"),new Promise(t=>setTimeout(t,5e3))])}catch{}return Zi()})(),Xi)).then(t=>t&&this.requestUpdate());const t=ae();if(!this.workspace)return this._registered||(t.active++,this._registered=!0),t.widthMode=this._widthMode,t.customWidth=this._customWidth,t.addEventListener("config",this._onBusConfig),this._detectDashWidth(),this._timer=window.setInterval(()=>this._detectDashWidth(),2e3),void this._publish();t.selected=this._selected,t.addEventListener("patch",this._onBusPatch),t.addEventListener("select",this._onBusSelect),t.addEventListener("multi",this._onBusMulti),t.addEventListener("measured",this._onBusMeasured),t.addEventListener("state",this._onBusState),t.addEventListener("undo",this._onBusUndo),t.addEventListener("pages",this._onBusPages),t.addEventListener("redo",this._onBusRedo),t.addEventListener("context",this._onBusContext),t.addEventListener("share",this._onBusShare),t.addEventListener("mode-reset",this._onModeReset),window.addEventListener("keydown",this._onKey,!0)}disconnectedCallback(){super.disconnectedCallback();const t=ae();this._registered&&(t.active=Math.max(0,t.active-1),this._registered=!1),t.removeEventListener("config",this._onBusConfig),t.removeEventListener("state",this._onBusState),t.removeEventListener("undo",this._onBusUndo),t.removeEventListener("redo",this._onBusRedo),t.removeEventListener("pages",this._onBusPages),t.removeEventListener("patch",this._onBusPatch),t.removeEventListener("select",this._onBusSelect),t.removeEventListener("multi",this._onBusMulti),t.removeEventListener("measured",this._onBusMeasured),t.removeEventListener("context",this._onBusContext),t.removeEventListener("share",this._onBusShare),t.removeEventListener("mode-reset",this._onModeReset),this.workspace&&(t.gradEdit=void 0,t.layout=""),this._timer&&window.clearInterval(this._timer),window.removeEventListener("keydown",this._onKey,!0),re("state")}_openModal(t){this._modal=t,this._menu=void 0,this._cp=void 0,ae().modal=!!t,!t||"add"!==t.kind&&"change"!==t.kind||(this._picked=[],this._previews.clear())}updated(){if(!this.workspace)return;const t=ae(),e=this._selected,i=this._layers[e];let s;const o=i&&this._fxOpen?.startsWith(`${e}:`)?Number(this._fxOpen.split(":")[1]):-1,n=o>=0?It(i)[o]:void 0;i||!this._config?.background_gradient||this._config.background_image?.url?"gradient_overlay"===n?.type&&!1!==n.enabled?s={index:e,key:`fx:${o}`}:i&&"shape"===this._panel&&i.shape?.gradient?s={index:e,key:"shape"}:i&&"shape"!==this._panel&&"card"!==this._panel&&i.background_gradient&&!i.background_image?.url&&(s={index:e,key:"background"}):s={index:-1,key:"card"},JSON.stringify(s)!==JSON.stringify(t.gradEdit)&&(t.gradEdit=s,re("state"))}_publish(){const t=ae();this._config&&(t.configJson=JSON.stringify(this._config)),this._origJson&&(t.origJson=this._origJson),re("state")}_selection(){return this._multi.length?this._multi:this._selected>=0?[this._selected]:[]}_copyLayers(){const t=this._selection().map(t=>this._layers[t]).filter(Boolean);if(!t.length)return;const e=JSON.stringify({layerCard:1,layers:t});try{localStorage.setItem("layer-card-clipboard",e)}catch{}navigator.clipboard?.writeText(e).catch(()=>{}),this._note=`Copied ${t.length} layer${t.length>1?"s":""}`}_pasteLayers(){let t;try{t=JSON.parse(localStorage.getItem("layer-card-clipboard")??"null")}catch{t=void 0}const e=(t?.layers??[]).filter(t=>t&&(t.card&&t.card.type||t.shape||t.text||t.picture||t.video||t.control||t.adjust||t.folder||t.share));if(!e.length)return void(this._note="Nothing to paste yet: copy a layer first");const i=new Set(this._layers.map(t=>t.name)),s=e.map(t=>{const e=JSON.parse(JSON.stringify(t));return e.name&&i.has(e.name)&&(e.name=`${e.name} copy`),e}),o=[...this._layers,...s];this._setLayers(o);const n=this._layers.length-s.length;this._setMulti(s.length>1?s.map((t,e)=>n+e):[]),this._select(o.length-1),this._note=`Pasted ${s.length} layer${s.length>1?"s":""}`}_styleOf(t){const e={};for(const i of ws.STYLE_KEYS)void 0!==t[i]&&(e[i]=JSON.parse(JSON.stringify(t[i])));return e}_applyStyle(t){const e=this._selection(),i=this._layers.map((i,s)=>{if(!e.includes(s))return i;const o={...i};for(const t of ws.STYLE_KEYS)delete o[t];return xs({...o,...JSON.parse(JSON.stringify(t))})});this._setLayers(i)}_savedStyles(){try{return JSON.parse(localStorage.getItem("layer-card-styles")??"{}")}catch{return{}}}_saveStyles(t){try{localStorage.setItem("layer-card-styles",JSON.stringify(t))}catch{}this.requestUpdate()}_renderStyles(t,e){const i=this._savedStyles(),s=Object.keys(i).sort();return U`<details class="section styles">
      <summary>Styles <span class="muted">copy the look between layers</span></summary>
      <div class="arrange-row">
        <button title="Copy this layer's look" @click=${()=>{this._styleClip=this._styleOf(e),this._note="Style copied"}}>Copy style</button>
        <button ?disabled=${!this._styleClip} title="Give the selected layers the copied look" @click=${()=>this._styleClip&&this._applyStyle(this._styleClip)}>Paste style</button>
      </div>
      <div class="arrange-row">
        <input type="text" class="style-name" placeholder="Name, e.g. Glass panel" />
        <button @click=${t=>{const s=t.target.parentElement?.querySelector(".style-name"),o=s?.value.trim();o&&(this._saveStyles({...i,[o]:this._styleOf(e)}),s&&(s.value=""),this._note=`Saved style "${o}"`)}}>Save style</button>
      </div>
      ${s.length?U`<div class="saved-styles">
            ${s.map(t=>U`<span class="chip">
                <button class="chip-apply" title="Apply to the selected layers" @click=${()=>this._applyStyle(i[t])}>${t}</button>
                <button class="chip-x" title="Forget this style" @click=${()=>{const e={...i};delete e[t],this._saveStyles(e)}}>✕</button>
              </span>`)}
          </div>`:U`<div class="muted">Saved styles are kept in this browser and work in every Layer Card.</div>`}
    </details>`}_setView(t){const e=ae();void 0!==t.grid&&(e.grid=t.grid),void 0!==t.rulers&&(e.rulers=t.rulers);try{localStorage.setItem("layer-card-view",JSON.stringify({grid:e.grid,rulers:e.rulers,showAll:e.showAll}))}catch{}re("state"),this.requestUpdate()}_setMulti(t){const e=t.length>1?[...new Set(t)].sort((t,e)=>t-e):[];this._multi=e,ae().multi=e,re("multi",e)}_arrange(t){const e=ae(),i=this._multi.filter(t=>this._layers[t]&&!this._layers[t].locked&&e.rects[t]?.width);if(i.length<2)return;const s=i.map(t=>e.rects[t]),o="dist-x"===t?ue(s,"x"):"dist-y"===t?ue(s,"y"):function(t,e){if(!t.length)return t;const i=Math.min(...t.map(t=>t.left)),s=Math.max(...t.map(t=>t.left+t.width)),o=Math.min(...t.map(t=>t.top)),n=Math.max(...t.map(t=>t.top+t.height));return t.map(t=>{switch(e){case"left":return{...t,left:i};case"right":return{...t,left:s-t.width};case"hcenter":return{...t,left:(i+s)/2-t.width/2};case"top":return{...t,top:o};case"bottom":return{...t,top:n-t.height};case"vcenter":return{...t,top:(o+n)/2-t.height/2}}})}(s,t),n=[...this._layers];i.forEach((t,i)=>{const a=n[t],r={};o[i].left===s[i].left||We(a.x)||(r.x=de(o[i].left,e.canvas.width,a.x)),o[i].top===s[i].top||We(a.y)||(r.y=de(o[i].top,e.canvas.height,a.y)),n[t]={...a,...r}}),this._setLayers(n)}_wrap(t){const e=this._selection();if(!e.length)return;const i=this._layers,s=Ae("folder"===t?"folder":"space"),o=Math.max(...e),n=i[e[0]]?.parent,a=new Set(i.map(t=>t.name));let r=1;const l="folder"===t?"Folder":"Shared space";for(;a.has(`${l} ${r}`);)r++;const c="folder"===t?{name:`${l} ${r}`,id:s,folder:{}}:(()=>{const t=ae(),i=e.map(e=>t.rects[e]).filter(t=>t&&t.width),o=t.canvas.width||1,n=t.canvas.height||1,a=i.length?Math.min(...i.map(t=>t.left)):0,c=i.length?Math.min(...i.map(t=>t.top)):0,d=i.length?Math.max(...i.map(t=>t.left+t.width)):o,h=i.length?Math.max(...i.map(t=>t.top+t.height)):n,p=(t,e)=>Math.round(t/e*1e3)/10;return{name:`${l} ${r}`,id:s,share:{arrange:"row",gap:8},x:`${p(a,o)}%`,y:`${p(c,n)}%`,width:`${p(d-a,o)}%`,height:`${p(h-c,n)}%`}})();n&&"folder"===t&&(c.parent=n);const d=i.map((t,i)=>e.includes(i)?xs({...t,parent:s,group:void 0}):t);d.splice(o+1,0,c),this._setMulti([]),this._setLayers(d),this._select(o+1),"share"===t&&this._openModal({kind:"share",index:o+1})}_unwrap(){const t=this._selection(),e=this._layers,i=t.filter(t=>e[t]?.folder||e[t]?.share),s=new Set(i.map(t=>e[t].id)),o=e.map((o,n)=>{if(!i.includes(n)){if(o.parent&&s.has(o.parent))return xs({...o,parent:e[i.find(t=>e[t].id===o.parent)].parent});if(t.includes(n)&&o.parent){const t=xe(e).get(o.parent);return xs({...o,parent:void 0!==t?e[t].parent:void 0})}return t.includes(n)&&o.group?xs({...o,group:void 0}):o}}).filter(t=>!!t);this._setMulti([]),this._setLayers(o),this._select(-1)}_setParent(t,e){this._patchLayer(t,{parent:e||void 0,group:void 0})}_renderArrange(){const t=this._multi,e=(t.length?t:[this._selected]).some(t=>this._layers[t]?.group||this._layers[t]?.parent);if(t.length<2&&!e)return U``;const i=(e,i,s,o=2)=>U`<button title=${s} ?disabled=${t.length<o} @click=${()=>this._arrange(e)}>${i}</button>`;return U`<div class="arrange">
      ${t.length>=2?U`<div class="muted">${t.length} layers selected</div>`:J}
      <div class="arrange-row">
        ${i("left","⇤","Align left edges")}${i("hcenter","↔","Align centres across")}${i("right","⇥","Align right edges")}
        ${i("top","⤒","Align top edges")}${i("vcenter","↕","Align middles")}${i("bottom","⤓","Align bottom edges")}
        ${i("dist-x","⋯","Spread out evenly across",3)}${i("dist-y","⋮","Spread out evenly down",3)}
      </div>
      <div class="arrange-row">
        ${t.length>=2?U`<button title="Put them in a folder" @click=${()=>this._wrap("folder")}>📁 Folder</button>`:J}
        ${t.length>=2?U`<button title="Make them share one space" @click=${()=>this._wrap("share")}>▦ Share space</button>`:J}
        ${e?U`<button @click=${()=>this._unwrap()}>Take out</button>`:J}
      </div>
    </div>`}_select(t){this._selected=t,ae().selected=t,re("select",t)}async _loadHaEditors(){try{if((()=>!customElements.get("hui-card-element-editor")||!customElements.get("hui-card-picker"))()&&window.loadCardHelpers){const t=await window.loadCardHelpers();let e=t.createCardElement({type:"vertical-stack",cards:[]}).constructor;e.getConfigElement||(await customElements.whenDefined("hui-vertical-stack-card"),e=customElements.get("hui-vertical-stack-card")),await(e.getConfigElement?.())}}catch{}this._haReady=!!customElements.get("hui-card-element-editor"),this._pickerReady=!!customElements.get("hui-card-picker")}_iconField(t,e){const i=()=>U`<layer-card-icon-picker .value=${t??""} @value-changed=${t=>{t.stopPropagation(),e(t.detail.value)}}></layer-card-icon-picker>`;if(!this._hass||!Zi())return i();const s=!!t&&!t.includes(":");return U`${Qi(this._hass,{icon:{}},s?void 0:t||void 0,t=>e("string"==typeof t?t:""),{label:"Icon",fallback:i})}
      <details class="emoji-pick" ?open=${s}><summary>Emoji or icon grid${s?U` · ${t}`:J}</summary>${i()}</details>`}_actionWhere(t,e,i){const s="layer-card"===e?.action;return U`<div class="seg-row" role="radiogroup" aria-label=${`${t}: what it does`}>
      <button class=${s?"":"on"} role="radio" aria-checked=${s?"false":"true"} @click=${()=>s&&i(void 0)}>Home Assistant action</button>
      <button class=${s?"on":""} role="radio" aria-checked=${s?"true":"false"} @click=${()=>!s&&i({action:"layer-card"})}>In this card</button>
    </div>`}_localActionEditor(t,e){const i=t=>Array.isArray(t)?t.map(String):t?[String(t)]:[],s=i(t.show),o=i(t.hide),n=i(t.toggle),a=[...new Set(this._layers.map(t=>t.id||t.name).filter(t=>!!t))],r=this._config?ve(this._config,ae().layout):void 0,l=r?.pages??1,c=(i,s)=>{const o={...t,[i]:""===s?void 0:Number(s)};void 0===o[i]&&delete o[i],e(o)};return U`<div class="local-action">
      <div class="muted">Show, hide or toggle layers in this card, without a helper in Home Assistant. For a popup, put its layers in a hidden folder and show the folder from a button; a button inside it can hide it again. They reset when the page reloads.</div>
      ${a.length?U`<div class="local-list">${a.map(i=>U`<label class="inline">${i}
              <select @change=${a=>((i,a)=>{const r=(t,e)=>{const s=t.filter(t=>t!==i);return e&&s.push(i),s.length?1===s.length?s[0]:s:void 0},l={...t,show:r(s,"show"===a),hide:r(o,"hide"===a),toggle:r(n,"toggle"===a)};for(const t of Object.keys(l))void 0===l[t]&&delete l[t];e(l)})(i,a.target.value)}>
                ${[["","Leave"],["show","Show"],["hide","Hide"],["toggle","Toggle"]].map(([t,e])=>U`<option value=${t} ?selected=${(t=>s.includes(t)?"show":o.includes(t)?"hide":n.includes(t)?"toggle":"")(i)===t}>${e}</option>`)}
              </select></label>`)}</div>`:U`<div class="muted">Give layers names to show or hide them here.</div>`}
      ${l>1||void 0!==t.page?U`<label>Scroll to page <input type="number" min="1" max=${l} .value=${void 0===t.page?"":String(t.page)} placeholder="stay"
            @change=${t=>c("page",t.target.value)} /></label>`:J}
      <label>Put back after <input type="number" min="0" step="1" .value=${void 0===t.reset_after?"":String(t.reset_after)} placeholder="never"
        @change=${t=>c("reset_after",t.target.value)} /> seconds</label>
    </div>`}_haAction(t,e,i,s){return Qi(this._hass,{ui_action:{}},e,t=>{const e=t;i(e&&"object"==typeof e&&e.action?e:void 0)},{label:t,helper:s,fallback:()=>U``})}_entityField(t,e,i,s,o=""){const n=`lc-ents-${(s??["all"]).join("-")}`;return Qi(this._hass,ts(s),e||void 0,t=>i("string"==typeof t?t:""),{label:t,placeholder:o,fallback:()=>U`<label>${t} <input type="text" list=${n} .value=${e??""} placeholder=${o}
          @change=${t=>i(t.target.value.trim())} /></label>
        <datalist id=${n}>${this._entityIds().filter(t=>!s?.length||s.includes(t.split(".")[0])).map(t=>U`<option value=${t}>${this._hass?.states?.[t]?.attributes?.friendly_name??""}</option>`)}</datalist>`})}get _layers(){return this._config?.layers??[]}_commit(t,e=!0){this._config=t,this._publish(),e&&this._fireChanged(t)}_setLayers(t,e=!0){this._config&&this._commit({...this._config,layers:t},e)}_patchLayer(t,e,i=!0){const s=[...this._layers];e=ye(s[t],e,ae().layout||void 0),s[t]=xs({...s[t],...e}),this._setLayers(s,i)}_patchCard(t){this._config&&this._commit(xs({...this._config,...t}))}_detectDashWidth(){const t=[];for(const e of ae().cards){const i=e.isConnected?e.getBoundingClientRect().width:0;i>0&&t.push({json:e.configJson,w:i})}const e=t.find(t=>t.json===this._origJson)??(1===t.length?t[0]:void 0),i=Math.round(e?.w??0);i!==this._dashWidth&&(this._dashWidth=i,ae().dashWidth=i,re("state"))}_addLayer(){this._multi.length&&this._setMulti([]);const t=[...this._layers,{name:`Layer ${this._layers.length+1}`,card:{type:"markdown",content:"New layer"},x:10,y:10,width:40,height:"auto"}];this._setLayers(t),this._select(t.length-1),this._panel="picker"}_addShape(t,e=!1){this._multi.length&&this._setMulti([]);const i=e?{type:"rectangle",gradient:{type:"linear",angle:180,colors:["#03a9f4","rgba(3,169,244,0)"]}}:"line"===t?{type:t,stroke:"#ffffff",stroke_width:3}:{type:t,fill:"#03a9f4"},s=e||"rectangle"===t,o=[...this._layers,{name:e?"Gradient":Te[t],shape:i,x:s?0:35,y:s?0:30,width:s?100:30,height:"line"===t?4:s?100:40,interactive:!1}];this._setLayers(o),this._select(o.length-1),this._panel="shape"}_gradientEditor(t,e,i=!0){const s=t.colors??[];return U`${i?U`<label>Gradient type <select @change=${i=>e({...t,type:i.target.value})}>
            ${[["linear","Linear"],["radial","Radial"],["conic","Angle"]].map(([e,i])=>U`<option value=${e} ?selected=${(t.type??"linear")===e}>${i}</option>`)}
          </select></label>`:J}
      ${"radial"!==t.type?this._range("Angle",Number(t.angle??180),0,360,1,"°",i=>e({...t,angle:i})):J}
      ${s.map((i,o)=>{const n="number"==typeof t.stops?.[o]?t.stops[o]:s.length>1?Math.round(o/(s.length-1)*100):0;return U`<div class="with-link">
          ${this._colorField(`Colour ${o+1}`,i,i=>e({...t,colors:s.map((t,e)=>e===o?i??"transparent":t)}))}
          <span class="pair stop-pos"><input type="number" class="small" min="0" max="100" .value=${String(n)} title="Where this colour sits (%)"
            @change=${i=>{const n=s.map((e,i)=>"number"==typeof t.stops?.[i]?t.stops[i]:s.length>1?Math.round(i/(s.length-1)*100):0);n[o]=Math.max(0,Math.min(100,Number(i.target.value)||0)),e({...t,stops:n})}} /><span class="muted">%</span></span>
          ${s.length>2?U`<button class="link-btn" title="Remove this colour" @click=${()=>e({...t,colors:s.filter((t,e)=>e!==o),stops:t.stops?.filter((t,e)=>e!==o)})}>✕</button>`:J}
        </div>`})}
      <button @click=${()=>e({...t,colors:[...s,s[s.length-1]??"#ffffff"],stops:t.stops?[...t.stops,100]:void 0})}>+ Colour stop</button>
      <div class="muted">Tip: drag the gradient's ends and colours on the canvas. Click its line to add a colour.</div>`}_renderShapeEditor(t,e){const i=e.shape,s=e=>{const s={...i,...e};for(const t of Object.keys(s))void 0===s[t]&&delete s[t];this._patchLayer(t,{shape:s})},o=i.gradient,n=o?o.type??"linear":"solid",a=o?.colors??[];return U`<div class="section">
      <div class="grid2">
        <label>Shape
          <select @change=${t=>s({type:t.target.value})}>
            ${Object.keys(Te).map(t=>U`<option value=${t} ?selected=${i.type===t}>${Te[t]}</option>`)}
          </select>
        </label>
        <label>Fill
          <select @change=${t=>{const e=t.target.value;s("solid"===e?{gradient:void 0,fill:i.fill??a[0]??"#03a9f4"}:{gradient:{type:e,angle:o?.angle??180,colors:a.length>=2?a:[i.fill??"#03a9f4","rgba(0,0,0,0)"]}})}}>
            ${[["solid","Solid colour"],["linear","Linear gradient"],["radial","Radial gradient"],["conic","Angle gradient"]].map(([t,e])=>U`<option value=${t} ?selected=${n===t}>${e}</option>`)}
          </select>
        </label>
      </div>
      ${o?this._gradientEditor(o,t=>s({gradient:t}),!1):"line"===i.type?J:this._colorField("Fill colour",i.fill,t=>s({fill:t}))}
      ${this._colorField("line"===i.type?"Line colour":"Outline colour",i.stroke,t=>s({stroke:t}))}
      ${this._range("line"===i.type?"Thickness":"Outline width",Number(i.stroke_width??("line"===i.type?2:0)),0,40,1,"px",t=>s({stroke_width:t||void 0}))}
      ${"rectangle"===i.type?this._range("Corner radius",Number(i.radius??0),0,200,1,"px",t=>s({radius:t||void 0})):J}
      ${"polygon"===i.type||"star"===i.type?this._range("star"===i.type?"Points":"Sides",Number(i.sides??("star"===i.type?5:6)),3,24,1,"",t=>s({sides:t})):J}
    </div>`}_toggleLockScale(t){const e=this._layers[t];if(!e)return;if(e.lock_scale)return void this._patchLayer(t,{lock_scale:void 0});const i=ae().rects[t];if(!i||!i.width||!i.height)return void(this._note="Show the layer first, so its size can be measured");const s={lock_scale:{width:Math.round(i.width),height:Math.round(i.height)}};void 0!==e.height&&"auto"!==e.height||(s.height=`${Math.round(i.height)}px`),this._patchLayer(t,s)}_duplicate(t){this._multi.length&&this._setMulti([]);const e=this._layers[t],i=JSON.parse(JSON.stringify(e));i.name=`${i.name??"Layer"} copy`;const s=[...this._layers],o=e.folder||e.share?ke(this._layers,t):[],n=new Map,a=t=>{if(t.id){const e=Ae(t.folder?"folder":"space");n.set(t.id,e),t.id=e}};a(i);const r=o.map(t=>{const e=JSON.parse(JSON.stringify(this._layers[t]));return a(e),e});for(const t of r)t.parent&&n.has(t.parent)&&(t.parent=n.get(t.parent));s.splice(t+1,0,...r,i),this._setLayers(s),this._select(t+1+r.length)}_delete(t){const e=this._multi.length?[...new Set([...this._multi,t])]:[t],i=[...new Set(e.flatMap(t=>[t,...ke(this._layers,t)]))].filter(t=>t>=0);this._multi.length&&this._setMulti([]);const s=this._layers.filter((t,e)=>!i.includes(e));this._setLayers(s),this._select(Math.min(t,s.length-1))}_move(t,e){this._multi.length&&this._setMulti([]),e<0||e>=this._layers.length||t===e||(this._setLayers(pe(this._layers,t,e)),this._select(e))}render(){if(!this._config)return J;if(!this.workspace){const t=this._config.design,e=this._config.layers.length;return U`<div class="launcher">
        <button class="edit-btn" @click=${()=>function(t,e,i){const s=ae();if(!s.configJson||Se?.open)return;Se=document.createElement("dialog"),Se.className="lc-ws",Se.innerHTML=`<style>\n.lc-ws {\n  width: 100vw; height: 100vh; max-width: none; max-height: none; margin: 0;\n  padding: 0; border: none; border-radius: 0; background: #1e1e1e; color: #ddd;\n  font: 13px var(--ha-font-family-body, Roboto, sans-serif);\n}\n.lc-ws::backdrop { background: rgba(0,0,0,.6); }\n.lc-ws .ws { display: grid; height: 100%; grid-template-columns: 44px 1fr var(--lc-side, 400px); grid-template-rows: 40px 1fr 24px; }\n.lc-ws .opts { grid-column: 1 / -1; display: flex; align-items: center; gap: 6px; padding: 0 10px;\n  background: #323232; border-bottom: 1px solid #1a1a1a; }\n.lc-ws .opts .title { font-weight: 500; margin-right: 12px; color: #fff; }\n.lc-ws .opts .spacer { flex: 1; }\n.lc-ws .pv { position: absolute; inset: 0; z-index: 50; background: rgba(20,20,20,.92); display: flex; flex-direction: column;\n  align-items: center; justify-content: center; gap: 14px; }\n.lc-ws .pv-bar { display: flex; align-items: center; gap: 14px; color: #ddd; }\n.lc-ws .pv-phone { position: relative; border: 10px solid #0b0b0b; border-radius: 34px; overflow: hidden; background: #000;\n  box-shadow: 0 0 0 2px #444, 0 20px 60px rgba(0,0,0,.6); box-sizing: content-box; }\n.lc-ws .pv-scroll { position: absolute; inset: 0; overflow-y: auto; overflow-x: hidden; scrollbar-width: none; }\n.lc-ws .pv-scroll::-webkit-scrollbar { display: none; }\n.lc-ws .pv-scroll > layer-card { display: block; width: 100%; }\n.lc-ws button { font: inherit; color: #ddd; background: #3c3c3c; border: 1px solid #222; border-radius: 4px;\n  padding: 4px 10px; cursor: pointer; }\n.lc-ws button:hover { background: #4a4a4a; }\n.lc-ws button.primary { background: var(--primary-color, #03a9f4); color: #fff; border-color: transparent; }\n.lc-ws .zoom-val { min-width: 52px; text-align: center; font-variant-numeric: tabular-nums; }\n.lc-ws .tools { background: #323232; border-right: 1px solid #1a1a1a; display: flex; flex-direction: column;\n  align-items: center; padding-top: 8px; gap: 4px; }\n.lc-ws .tools button { width: 32px; height: 32px; padding: 0; font-size: 16px; background: transparent; border-color: transparent; }\n.lc-ws .tools button.on { background: #555; border-color: #666; }\n.lc-ws .view { position: relative; overflow: hidden; background: #262626; }\n.lc-ws .view > layer-card { position: absolute; inset: 0; color: var(--primary-text-color, #212121); font-size: 14px; }\n.lc-ws .view.hand, .lc-ws .view.hand * { cursor: grab !important; }\n.lc-ws .view.panning, .lc-ws .view.panning * { cursor: grabbing !important; }\n.lc-ws .view.zoom, .lc-ws .view.zoom * { cursor: zoom-in !important; }\n.lc-ws .view.zoom.out, .lc-ws .view.zoom.out * { cursor: zoom-out !important; }\n.lc-ws .side { grid-row: 2 / 4; grid-column: 3; overflow: auto; background: var(--card-background-color, #fff);\n  color: var(--primary-text-color, #212121); border-left: 1px solid #1a1a1a; padding: 8px; }\n.lc-ws .grip { grid-row: 2 / 4; grid-column: 3; justify-self: start; width: 8px; margin-left: -4px; z-index: 6;\n  cursor: col-resize; touch-action: none; }\n.lc-ws .grip:hover, .lc-ws .grip.on { background: var(--primary-color, #03a9f4); opacity: .6; }\n.lc-ws .tools .sep { width: 24px; border-top: 1px solid #555; margin: 4px 0; }\n.lc-ws .keys { position: absolute; inset: 0; z-index: 20; display: none; align-items: center; justify-content: center;\n  background: rgba(0,0,0,.55); }\n.lc-ws .keys.on { display: flex; }\n.lc-ws .keys .sheet { background: #2b2b2b; color: #ddd; border: 1px solid #444; border-radius: 8px; padding: 16px 20px;\n  max-width: 760px; max-height: 80vh; overflow: auto; box-shadow: 0 10px 40px rgba(0,0,0,.5); }\n.lc-ws .keys h3 { margin: 0 0 10px; color: #fff; font-weight: 500; }\n.lc-ws .keys .cols { columns: 2; column-gap: 28px; }\n.lc-ws .keys .k { display: flex; justify-content: space-between; gap: 16px; padding: 3px 0; break-inside: avoid; }\n.lc-ws .keys kbd { background: #444; border: 1px solid #555; border-bottom-width: 2px; border-radius: 4px; padding: 0 6px;\n  font: 12px ui-monospace, monospace; color: #fff; white-space: nowrap; }\n.lc-ws .mode-bar { position: absolute; left: 50%; top: 10px; translate: -50% 0; z-index: 5; display: none;\n  background: #323232; border: 1px solid #555; border-radius: 6px; padding: 4px 6px 4px 12px; gap: 8px; align-items: center; }\n.lc-ws .mode-bar.on { display: flex; }\n.lc-ws .cond-toggle { position: absolute; right: 12px; top: 10px; z-index: 5; display: flex; align-items: center; gap: 8px;\n  background: #323232; border: 1px solid #555; border-radius: 16px; padding: 4px 6px 4px 12px; cursor: pointer; user-select: none; }\n.lc-ws .cond-toggle .sw { width: 30px; height: 16px; border-radius: 8px; background: #666; position: relative; transition: background .15s; }\n.lc-ws .cond-toggle .sw::after { content: ""; position: absolute; left: 2px; top: 2px; width: 12px; height: 12px; border-radius: 50%;\n  background: #fff; transition: left .15s; }\n.lc-ws .cond-toggle.on .sw { background: var(--primary-color, #03a9f4); }\n.lc-ws .cond-toggle.on .sw::after { left: 16px; }\n.lc-ws .status { grid-column: 1 / 3; background: #323232; border-top: 1px solid #1a1a1a; display: flex;\n  align-items: center; gap: 16px; padding: 0 10px; font-size: 12px; color: #aaa; }\n</style><div class="ws">\n    <div class="opts">\n      <span class="title">Layer Card</span>\n      <button data-a="undo" title="Undo (Ctrl+Z)">↶</button>\n      <button data-a="redo" title="Redo (Ctrl+Shift+Z)">↷</button>\n      <span style="width:12px"></span>\n      <button data-a="out" title="Zoom out (Ctrl -)">−</button>\n      <span class="zoom-val">100%</span>\n      <button data-a="in" title="Zoom in (Ctrl +)">+</button>\n      <button data-a="fit" title="Fit on screen (Ctrl 0)">Fit</button>\n      <button data-a="100" title="Actual pixels (Ctrl 1)">100%</button>\n      <span class="spacer"></span>\n      <button data-a="preview" title="Try it like on the device: scroll, tap, pinned layers">▶ Preview</button>\n      <button data-a="keys" title="Keyboard shortcuts (?)">?</button>\n      <button data-a="done" class="primary">Done</button>\n    </div>\n    <div class="tools">\n      <button data-t="move" class="on" title="Move (V)">✥</button>\n      <button data-t="hand" title="Hand (H, or hold Space)">✋</button>\n      <button data-t="zoom" title="Zoom (Z, Alt to zoom out)">🔍</button>\n      <span class="sep"></span>\n      <button data-m="transform" title="Free Transform: slant and perspective (T or Ctrl+T)">⬚</button>\n      <button data-m="crop" title="Crop (C)">⛶</button>\n    </div>\n    <div class="view"><div class="cond-toggle" title="On: layers show or hide by their conditions, as on the dashboard. Off: every layer shows, so you can edit them all."><span class="cond-text"></span><span class="sw"></span></div><div class="mode-bar"><span class="mode-text"></span><button data-a="mode-reset">Reset</button><button data-a="mode-done" class="primary">Done (Enter)</button></div>\n      <div class="keys"><div class="sheet"><h3>Keyboard shortcuts</h3><div class="cols">${[["Move tool","V"],["Hand tool","H, or hold Space"],["Zoom tool","Z (Alt zooms out)"],["Free Transform","T or Ctrl+T"],["Crop","C"],["Finish transform or crop","Enter or Esc"],["Zoom in / out","Ctrl + / Ctrl −"],["Fit on screen","Ctrl 0"],["Actual pixels","Ctrl 1"],["Zoom at the pointer","Ctrl + wheel"],["Scroll","Wheel, Shift + wheel"],["Undo / redo","Ctrl Z / Ctrl Shift Z"],["Copy / paste layers","Ctrl C / Ctrl V"],["Duplicate layer","Ctrl D"],["Delete layer","Delete"],["Nudge 1 px (10 with Shift)","Arrow keys"],["Select several","Shift or Ctrl click"],["Pick one layer of a group","Alt click"],["Keep proportions","Shift + drag a corner"],["Resize from the centre","Alt + drag"],["Snap rotation to 15°","Shift + rotate"],["Turn snapping off","Hold Ctrl"],["Layer menu","Right-click"],["Gradient: add a colour","Click the gradient line"],["Gradient: remove a colour","Drag it off the line"],["This list","?"]].map(([t,e])=>`<div class="k"><span>${t}</span><kbd>${e}</kbd></div>`).join("")}</div></div></div>\n    </div>\n    <div class="side"></div>\n    <div class="grip" title="Drag to make the side panel wider or narrower"></div>\n    <div class="status"><span class="st-zoom"></span><span class="st-hint">Space+drag pans · Ctrl+wheel zooms · wheel scrolls</span></div>\n  </div>`;const o=Se.querySelector(".view"),n=Se.querySelector(".keys"),a=Se.querySelector(".cond-toggle"),r=()=>{a.classList.toggle("on",!s.showAll),a.querySelector(".cond-text").textContent=s.showAll?"Conditions off: showing every layer":"Conditions on"};r(),a.addEventListener("pointerdown",t=>t.stopPropagation(),!0),a.addEventListener("click",()=>{s.showAll=!s.showAll;try{const t=JSON.parse(localStorage.getItem("layer-card-view")??"{}");localStorage.setItem("layer-card-view",JSON.stringify({...t,showAll:s.showAll}))}catch{}r(),re("state")});const l=Se.querySelector(".mode-bar");n.addEventListener("pointerdown",t=>{t.stopPropagation(),n.classList.remove("on")},!0);const c=()=>{const t=s.mode;Se?.querySelectorAll(".tools button[data-m]").forEach(e=>e.classList.toggle("on",e.dataset.m===t)),l.classList.toggle("on","move"!==t);const e=Se?.querySelector(".mode-text");e&&(e.textContent="transform"===t?"Free Transform: drag corners for perspective, edge dots to slant":"crop"===t?"Crop: drag the edges in":"")};s.addEventListener("state",c);const d=t=>{"move"!==t&&ae().selected<0&&(t="move"),s.mode=t,Se.querySelectorAll(".tools button[data-m]").forEach(e=>e.classList.toggle("on",e.dataset.m===t)),l.classList.toggle("on","move"!==t),Se.querySelector(".mode-text").textContent="transform"===t?"Free Transform: drag corners for perspective, edge dots to slant":"crop"===t?"Crop: drag the edges in":"",re("state")};Se.querySelectorAll(".tools button[data-m]").forEach(t=>t.addEventListener("click",()=>d(s.mode===t.dataset.m?"move":t.dataset.m)));const h=()=>{"move"!==s.mode&&s.selected<0&&d("move")};s.addEventListener("select",h);const p=Se.querySelector(".zoom-val"),u=Se.querySelector(".st-zoom");Me=document.createElement("layer-card"),Me.expanded=!0,Me.preview=!0,Me.setConfig(JSON.parse(s.configJson)),t&&(Me.hass=t),o.appendChild(Me),Me.addEventListener("lc-zoom",t=>{const e=`${Math.round(100*t.detail.scale)}%`;p.textContent=e,u.textContent=`Zoom ${e}`}),Ee=document.createElement("layer-card-editor"),Ee.workspace=!0,i&&(Ee.lovelace=i),t&&(Ee.hass=t),Ee.setConfig(JSON.parse(s.configJson)),Se.querySelector(".side").appendChild(Ee);const g=Se.querySelector(".ws"),f=Se.querySelector(".grip"),m=t=>g.style.setProperty("--lc-side",`${Math.round(Math.min(Math.max(t,300),window.innerWidth-360))}px`),y=Number(localStorage.getItem("layer-card-side"));y&&m(y),f.addEventListener("pointerdown",t=>{t.preventDefault(),t.stopPropagation(),f.setPointerCapture(t.pointerId),f.classList.add("on");const e=t=>m(window.innerWidth-t.clientX),i=()=>{f.classList.remove("on"),f.removeEventListener("pointermove",e),f.removeEventListener("pointerup",i);try{localStorage.setItem("layer-card-side",String(parseFloat(g.style.getPropertyValue("--lc-side"))))}catch{}window.dispatchEvent(new Event("resize"))};f.addEventListener("pointermove",e),f.addEventListener("pointerup",i)});let b="move",v=!1,_=!1;const $=t=>{b=t,Se.querySelectorAll(".tools button").forEach(e=>e.classList.toggle("on",e.dataset.t===t)),x()},x=()=>{const t=v?"hand":b;o.classList.toggle("hand","hand"===t),o.classList.toggle("zoom","zoom"===t),o.classList.toggle("out","zoom"===t&&_)};Se.querySelectorAll(".tools button").forEach(t=>t.addEventListener("click",()=>$(t.dataset.t)));const w=t=>{const e=o.getBoundingClientRect();return[t.clientX-e.left,t.clientY-e.top]};let k;o.addEventListener("pointerdown",t=>{const e=v?"hand":b;if("move"!==e||1===t.button){if(t.stopPropagation(),t.preventDefault(),"zoom"===e&&0===t.button){const[e,i]=w(t);return void Me.zoomBy(t.altKey?1/1.5:1.5,e,i)}k={x:t.clientX,y:t.clientY,id:t.pointerId},o.setPointerCapture(t.pointerId),o.classList.add("panning")}},!0),o.addEventListener("pointermove",t=>{k&&t.pointerId===k.id&&(Me.panBy(t.clientX-k.x,t.clientY-k.y),k.x=t.clientX,k.y=t.clientY)});const S=t=>{k&&t.pointerId===k.id&&(k=void 0,o.classList.remove("panning"))};o.addEventListener("pointerup",S),o.addEventListener("pointercancel",S),o.addEventListener("wheel",t=>{if(t.preventDefault(),t.ctrlKey||t.metaKey){const[e,i]=w(t);Me.zoomBy(Math.exp(.0025*-t.deltaY),e,i)}else t.shiftKey?Me.panBy(-t.deltaY,0):Me.panBy(-t.deltaX,-t.deltaY)},{passive:!1});const M=t=>{"in"===t?Me.zoomBy(1.25):"out"===t?Me.zoomBy(.8):"fit"===t?Me.zoomTo(0):"100"===t?Me.zoomTo(1):"undo"===t?s.dispatchEvent(new CustomEvent("undo")):"redo"===t?s.dispatchEvent(new CustomEvent("redo")):"done"===t?Se?.close():"keys"===t?n.classList.toggle("on"):"preview"===t?L():"mode-done"===t?d("move"):"mode-reset"===t&&s.dispatchEvent(new CustomEvent("mode-reset",{detail:s.mode}))};let E;Se.querySelectorAll(".opts button, .mode-bar button").forEach(t=>t.addEventListener("click",()=>M(t.dataset.a)));const C=()=>{E?.remove(),E=void 0},L=()=>{C();const t=JSON.parse(s.configJson??"{}"),e=s.layout||"",i=ve(t,e||void 0),n=i?.width||390,a=i?_e(i):700,r=o.getBoundingClientRect(),l=Math.min((r.width-80)/n,(r.height-110)/a,1.2);E=document.createElement("div"),E.className="pv",E.innerHTML=`<div class="pv-bar"><span>Preview${e?`: ${(t.layouts??[]).find(t=>t.id===e)?.name??e}`:""} · scroll and tap like on the device</span><button class="primary">Done (Esc)</button></div>\n      <div class="pv-phone" style="width:${Math.round(n*l)}px;height:${Math.round(a*l)}px"><div class="pv-scroll"></div></div>`;const c=document.createElement("layer-card");c.forceLayout=e,c.setConfig({...t,fit:"width"});const d=Me?._hass;d&&(c.hass=d),E.querySelector(".pv-scroll").appendChild(c),E.querySelector("button").addEventListener("click",C),E.addEventListener("pointerdown",t=>t.stopPropagation()),E.addEventListener("wheel",t=>t.stopPropagation()),o.appendChild(E)},A=t=>{if(_=t.altKey,E)return void("Escape"===t.key&&(t.preventDefault(),t.stopPropagation(),C()));if((t=>{const e=t.composedPath()[0];return!!e&&(e.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)||!!e.closest?.(".cm-editor"))})(t))return;const e=t.key.toLowerCase();if("?"===t.key)return n.classList.toggle("on"),void t.preventDefault();if(("Enter"===t.key||"Escape"===t.key)&&("move"!==s.mode||n.classList.contains("on")))return t.preventDefault(),t.stopPropagation(),n.classList.remove("on"),void d("move");if((t.ctrlKey||t.metaKey)&&"t"===e)return t.preventDefault(),void d("transform"===s.mode?"move":"transform");if(t.ctrlKey||t.metaKey){const i={"=":"in","+":"in","-":"out",0:"fit",1:"100"};return i[e]&&(t.preventDefault(),t.stopPropagation(),M(i[e])),void x()}if(" "===t.key)return v||(v=!0,x()),void t.preventDefault();"v"===e?$("move"):"h"===e?$("hand"):"z"===e?$("zoom"):"t"!==e||t.altKey?"c"!==e||t.altKey||d("crop"===s.mode?"move":"crop"):d("transform"===s.mode?"move":"transform"),x()},N=t=>{_=t.altKey," "===t.key&&(v=!1),x()};window.addEventListener("keydown",A,!0),window.addEventListener("keyup",N,!0),Ce=()=>{window.removeEventListener("keydown",A,!0),window.removeEventListener("keyup",N,!0),s.removeEventListener("select",h),s.removeEventListener("state",c),s.mode="move"},Se.addEventListener("cancel",t=>{(E||k||"move"!==s.mode||n.classList.contains("on")||s.modal)&&t.preventDefault()}),Se.addEventListener("close",()=>{const t=Se;Ce?.(),Ce=void 0,Se=void 0,Me=void 0,Ee=void 0,t?.remove(),s.dispatchEvent(new CustomEvent("state"))}),Se.addEventListener("config-changed",t=>t.stopPropagation()),Se.addEventListener("keydown",t=>t.stopPropagation()),Se.addEventListener("keyup",t=>t.stopPropagation()),(e??document.body).appendChild(Se),Se.showModal()}(this.hass,this.renderRoot,this.lovelace)}>Edit</button>
        <div class="muted">${e} layer${1===e?"":"s"}${t?U` · canvas ${t.width} × ${t.height} px`:" · fluid canvas"}</div>
      </div>`}return this._galleryOffered||0!==this._config.layers.length?this._galleryOffered=!0:(this._galleryOffered=!0,queueMicrotask(()=>this._openGallery())),U`
      <div class="editor">
        ${this._popped("canvas")?J:U`<div class="canvas-unit">${this._popBtn("canvas")}${this._renderCanvasUnit()}</div>`}
        <div class="panels">
          ${this._popped("layers")?J:this._renderLayersPanel()}
          ${this._renderLayerPanel()}
        </div>
        ${this._renderFloats()}
        ${this._menu?this._renderMenu():J}
        ${this._modal?this._renderModal():J}
      </div>
    `}_renderCanvasUnit(){return U`
        ${this._renderCardSettings()}
        ${this._renderLayouts()}
        ${this._config.design?J:this._renderWidthControl()}
        <div class="view-aids">
          <label class="inline">Grid
            <select @change=${t=>this._setView({grid:Number(t.target.value)})}>
              ${[0,5,10,20,25,50].map(t=>U`<option value=${t} ?selected=${ae().grid===t}>${t?`${t} px`:"Off"}</option>`)}
            </select>
          </label>
          <label class="check"><input type="checkbox" .checked=${ae().rulers}
            @change=${t=>this._setView({rulers:t.target.checked})} /> Rulers</label>
          <span class="muted">Layers snap to the grid while it shows. Hold Ctrl to turn snapping off.</span>
        </div>
        <div class="hint">
          Drag layers on the canvas: drag to move, corners resize (Shift keeps the shape), the round handle rotates
          (Shift snaps to 15°), Alt resizes from the centre, Ctrl turns snapping off, Delete removes the layer, arrow keys nudge.
          Right-click for more, T for Free Transform, C to crop, ? for every shortcut.
        </div>`}_renderWidthControl(){const t="auto"===this._widthMode?this._dashWidth?`Laid out at the dashboard's ${this._dashWidth}px and scaled to fit`:"Card not found on the dashboard, so the preview's own width is used":"fit"===this._widthMode?"Laid out at the preview's own width":`Laid out at ${this._customWidth}px and scaled to fit`,e=t=>{this._widthMode=t,ae().widthMode=t,this._detectDashWidth(),re("state")};return U`<div class="row width-row">
      <label class="inline">Preview width
        <select .value=${this._widthMode} @change=${t=>e(t.target.value)}>
          <option value="auto">Dashboard width</option>
          <option value="fit">Preview width</option>
          <option value="custom">Custom width</option>
        </select>
      </label>
      ${"custom"===this._widthMode?U`<input type="number" class="small" min="100" step="10" .value=${String(this._customWidth)}
            @change=${t=>{this._customWidth=Number(t.target.value)||1200,ae().customWidth=this._customWidth,re("state")}} /><span class="muted">px</span>`:J}
      <span class="muted">${t}</span>
    </div>`}_renderCanvasSettings(){const t=this._config,e=t.design,i=e?e.preset&&ge.some(t=>t.id===e.preset)?e.preset:"custom":"fluid",s=e?.orientation??(e&&e.width>=e.height?"landscape":"portrait"),o=t=>{if("fluid"===t)return this._patchCard({design:void 0,fit:void 0});if("custom"===t)return this._patchCard({design:{preset:"custom",width:e?.width??1280,height:e?.height??800}});const i=ge.find(e=>e.id===t);this._patchCard({design:{preset:i.id,orientation:i.orientation,...fe(i,i.orientation)},aspect_ratio:void 0,height:void 0})},n=t=>{if(!e)return;const i=ge.find(t=>t.id===e.preset),s=i?fe(i,t):{width:"portrait"===t?Math.min(e.width,e.height):Math.max(e.width,e.height),height:"portrait"===t?Math.max(e.width,e.height):Math.min(e.width,e.height)};this._patchCard({design:{...e,orientation:t,...s}})};return U`
      <label>Canvas
        <select @change=${t=>o(t.target.value)}>
          <option value="fluid" ?selected=${"fluid"===i}>Fluid (fills the width)</option>
          ${ge.map(t=>U`<option value=${t.id} ?selected=${i===t.id}>${t.label}</option>`)}
          <option value="custom" ?selected=${"custom"===i}>Custom size</option>
        </select>
      </label>
      ${e?U`${"custom"===i?U`<label>Width (px)
                    <input type="number" min="100" .value=${String(e.width)}
                      @change=${t=>this._patchCard({design:{...e,width:Number(t.target.value)||e.width}})} />
                  </label>
                  <label>Height (px)
                    <input type="number" min="100" .value=${String(e.height)}
                      @change=${t=>this._patchCard({design:{...e,height:Number(t.target.value)||e.height}})} />
                  </label>`:J}
            <label>Orientation
              <select @change=${t=>n(t.target.value)}>
                <option value="landscape" ?selected=${"landscape"===s}>Landscape</option>
                <option value="portrait" ?selected=${"portrait"===s}>Portrait</option>
              </select>
            </label>
            <label>Fit
              <select @change=${t=>this._patchCard({fit:"screen"===t.target.value?"screen":void 0})}>
                <option value="width" ?selected=${"screen"!==t.fit}>Fill the card's width</option>
                <option value="screen" ?selected=${"screen"===t.fit}>Fit the screen (no scrolling)</option>
              </select>
            </label>
            <div class="muted design-size">Designed at ${e.width} × ${e.height} px, scaled as one piece.</div>`:U`<label>Shape
              <input type="text" placeholder="16:9" .value=${String(t.aspect_ratio??"")}
                @change=${t=>this._patchCard({aspect_ratio:t.target.value||void 0})} />
            </label>
            <label>Fixed height
              <input type="text" placeholder="e.g. 320px" .value=${String(t.height??"")}
                @change=${t=>this._patchCard({height:t.target.value||void 0})} />
            </label>`}
      <label class="check"><input type="checkbox" .checked=${!!t.show_outside}
        @change=${t=>this._patchCard({show_outside:t.target.checked||void 0})} />
        Show layers past the edge on the dashboard</label>
      <div class="muted">Off: anything outside the frame (a swaying folder, a glow, a layer hanging over the edge) is cut off at the edge.</div>
    `}_renderCardSettings(){const t=this._config,e=t.background??"default",i=t.background_video?"video":t.background_image?"picture":t.background_gradient?"gradient":"default"===e||"transparent"===e?e:"custom",s=t.background_image;return U`
      <div class="row card-settings">
        <div class="actions design-file">
          <button title="Save this card, with its pictures, in one file" @click=${()=>this._openModal({kind:"export",index:-1})}>⤓ Export design</button>
          <button title="Open a design file someone shared" @click=${()=>this._pickDesignFile()}>⤒ Import design</button>
          <button @click=${()=>this._openGallery()}>✨ Starter designs</button>
        </div>
        ${this._renderCanvasSettings()}
        <label>Card background
          <select @change=${t=>{const e=t.target.value,i={background_gradient:void 0,background_image:void 0,background_video:void 0};"video"===e?this._patchCard({...i,background:void 0,background_video:{source:"url",url:"",fit:"cover"}}):"gradient"===e?this._patchCard({...i,background:void 0,background_gradient:{type:"linear",angle:180,colors:["#3b6ee8","#141e30"]}}):"picture"===e?this._patchCard({...i,background:void 0,background_image:{url:"",fit:"cover"}}):this._patchCard({...i,background:"custom"===e?"#00000080":"default"===e?void 0:e})}}>
            ${[["default","Default"],["transparent","Transparent"],["custom","Colour"],["gradient","Gradient"],["picture","Picture"],["video","Video"]].map(([t,e])=>U`<option value=${t} ?selected=${i===t}>${e}</option>`)}
          </select>
        </label>
        ${"custom"===i?U`<label>Colour <span class="pair"><input type="color" .value=${/^#[0-9a-f]{6}$/i.test(e)?e:"#000000"}
                @input=${t=>this._patchCard({background:t.target.value})} />
              <input type="text" .value=${e} @change=${t=>this._patchCard({background:t.target.value})} /></span></label>`:J}
        ${"transparent"!==i?U`<div class="card-bg-opacity">${this._range("Background opacity",Number(t.background_opacity??1),0,1,.01,"",t=>this._patchCard({background_opacity:t>=1?void 0:t}))}</div>`:J}
      </div>
      ${"video"===i&&t.background_video?U`<div class="card-bg-extra">${this._videoFields(t.background_video,t=>this._patchCard({background_video:t}),"cardbg")}</div>`:J}
      ${"gradient"===i&&t.background_gradient?U`<div class="card-bg-extra">${this._gradientEditor(t.background_gradient,t=>this._patchCard({background_gradient:t}))}
            <div class="muted">The card's gradient handles show on the canvas while no layer is selected (click the empty area around the canvas).</div></div>`:J}
      ${"picture"===i&&s?U`<div class="card-bg-extra">
            ${this._pictureField("Picture",s.url,"/local/wallpaper.jpg or https://…",t=>this._patchCard({background_image:{...s,url:t}}))}
            <div class="grid2">
              <label>Fit <select @change=${t=>this._patchCard({background_image:{...s,fit:t.target.value}})}>
                ${[["cover","Fill (crop)"],["contain","Fit inside"],["stretch","Stretch"],["tile","Tile"]].map(([t,e])=>U`<option value=${t} ?selected=${(s.fit??"cover")===t}>${e}</option>`)}
              </select></label>
              <label>Position <select @change=${t=>this._patchCard({background_image:{...s,position:t.target.value}})}>
                ${["center","top","bottom","left","right","top left","top right","bottom left","bottom right"].map(t=>U`<option value=${t} ?selected=${(s.position??"center")===t}>${t}</option>`)}
              </select></label>
            </div>
            ${this._refreshField(s,t=>this._patchCard({background_image:t}))}
          </div>`:J}
    `}_kindIcon(t){return t.folder?"📁":t.share?"▦":t.adjust?"◐":t.text?"T":t.shape?"◆":t.picture?"🖼":t.video?"🎬":t.control?"🎚":""}_rowClick(t,e){const i=this._layers[e],s=this._selected;if(t.shiftKey||t.ctrlKey||t.metaKey){const t=this._multi.length?this._multi:s>=0?[s]:[],i=t.includes(e)?t.filter(t=>t!==e):[...t,e];this._setMulti(i),this._select(i.includes(e)?e:i[i.length-1]??-1)}else{const s=i.folder&&!t.altKey?ke(this._layers,e):[];this._setMulti(s.length?[e,...s]:i.group&&!t.altKey?this._layers.flatMap((t,e)=>t.group===i.group?[e]:[]):[]),this._select(e)}"picker"===this._panel&&(this._panel="settings")}_renderRow(t,e,i){const s=this._layers[t],o=this._selected,n=!(!s.folder&&!s.share),a=i.kids.get(t)??[],r=!!s.folder?.collapsed||!!s.share&&!!s.share.collapsed;return U`<div
        class="layer-row ${t===o?"selected":""} ${this._multi.includes(t)&&t!==o?"multi":""} ${n?"container":""}"
        style="padding-left:${4+16*e+(s.clip_to_below?18:0)}px"
        @dragover=${t=>t.preventDefault()}
        @drop=${e=>{e.preventDefault();const i=this._dragRow;if(this._dragRow=void 0,void 0===i||i===t)return;const o=this._layers[i],a=!n||o.share&&s.share||ke(this._layers,i).includes(t)?s.parent:s.id;let r=pe(this._layers,i,t);const l=r.indexOf(o);r=r.map((t,e)=>e===l?xs({...t,parent:a,group:void 0}):t),this._setMulti([]),this._setLayers(r),this._select(l)}}
        @click=${e=>{if(e.altKey&&!n)return e.preventDefault(),void this._toggleClip(t);this._rowClick(e,t)}}
        @contextmenu=${e=>{e.preventDefault(),this._multi.includes(t)||this._rowClick(new MouseEvent("click"),t),this._menu={index:t,x:e.clientX,y:e.clientY}}}
      >
        ${n?U`<button class="twisty" title=${r?"Open":"Close"} @click=${e=>{e.stopPropagation(),s.folder?this._patchLayer(t,{folder:{...s.folder,collapsed:!r||void 0}}):this._patchLayer(t,{share:{...s.share,collapsed:!r||void 0}})}}>${r?"▸":"▾"}</button>`:J}
        <span class="grip" title="Drag to reorder, or onto a folder" draggable="true" @dragstart=${()=>this._dragRow=t}>⋮⋮</span>
        ${n||s.adjust||s.text?U`<span class="kind">${this._kindIcon(s)}</span>`:this._thumb(t,s)}
        ${s.clip_to_below?U`<span class="clip-mark" title="Clipped to the layer below. Alt+click to release">↳</span>`:J}
        <span class="name ${s.hidden?"dim":""} ${this._layers[t+1]?.clip_to_below&&this._layers[t+1]?.parent===s.parent?"clip-base":""}"
          title=${this._layers[t+1]?.clip_to_below&&this._layers[t+1]?.parent===s.parent?"Clipping mask: the layers above with ↳ show only inside this one":""}>${s.name??s.card?.type??s.shape?.type??(s.picture?"Picture":s.text?s.text.content.slice(0,24):s.adjust?wi[s.adjust.type]?.label:"Layer")}</span>
        ${s.share?U`<button class="icon" title="Shared space options" @click=${e=>{e.stopPropagation(),this._select(t),this._openModal({kind:"share",index:t})}}>⚙</button>`:J}
        ${s.group?U`<span class="group-tag" title="Group">${s.group}</span>`:J}
        ${n||s.adjust?U`<span class="icon"></span>`:U`<button class="icon clip-btn ${s.clip_to_below?"on":""}" ?disabled=${!s.clip_to_below&&this._clipBase(t)<0}
              title=${s.clip_to_below?"Release clipping mask (Alt+click the row)":this._clipBase(t)>=0?`Clip to ${this._layers[this._clipBase(t)].name??"the layer below"} (Alt+click the row)`:"Nothing below to clip to"}
              @click=${e=>{e.stopPropagation(),this._toggleClip(t)}}>⬎</button>`}
        <button class="icon ${s.hidden?"off":""}" title=${s.hidden?"Show":"Hide"}
          @click=${e=>{e.stopPropagation(),this._patchLayer(t,{hidden:!s.hidden||void 0})}}>
          ${s.hidden?"◌":"◉"}
        </button>
        <button class="icon ${s.locked?"on":""}" title=${s.locked?"Unlock":"Lock"}
          @click=${e=>{e.stopPropagation(),this._patchLayer(t,{locked:!s.locked||void 0})}}>
          ${s.locked?"🔒":"🔓"}
        </button>
        ${n||s.adjust?U`<span class="icon"></span>`:U`<button class="icon ${s.lock_scale?"on":""}" title=${s.lock_scale?"Lock scale is on: resizing zooms the card. Click to turn off":"Lock scale: resizing zooms the card like a picture"}
              @click=${e=>{e.stopPropagation(),this._toggleLockScale(t)}}>
              ${s.lock_scale?"⤡":"↔"}
            </button>`}
      </div>
      ${n&&!r?[...a].reverse().map(t=>this._renderRow(t,e+1,i)):J}`}_addMenuItems(){const t=()=>this._addMenu=!1;return U`<div class="fx-menu add-menu">
      <button @click=${()=>{t(),this._openModal({kind:"add",index:-1})}}>🃏 Card…</button>
      <button title="Ready-made designs you point at your own entities" @click=${()=>{t(),this._openGallery()}}>✨ Starter design…</button>
      <button @click=${()=>{t(),this._addSpecial("picture")}}>🖼 Picture</button>
      <button title="A photo of the room with a light on, that fades in as the light turns on" @click=${()=>{t(),this._addSpecial("lighton")}}>💡 Light-on photo</button>
      <button title="A video: file, YouTube, a camera or a WebRTC stream" @click=${()=>{t(),this._addSpecial("video")}}>🎬 Video</button>
      <button title="A slider drawn by the card that changes an entity: brightness, volume, position…" @click=${()=>{t(),this._addSpecial("control",void 0,"slider")}}>🎚 Slider</button>
      <button title="A round knob (arc) that changes an entity" @click=${()=>{t(),this._addSpecial("control",void 0,"knob")}}>◔ Knob</button>
      <button title="An on/off switch drawn by the card" @click=${()=>{t(),this._addSpecial("control",void 0,"toggle")}}>⏻ Toggle</button>
      <button title="A button that toggles, runs a scene or script, or does any action" @click=${()=>{t(),this._addSpecial("control",void 0,"button")}}>🔘 Button</button>
      <button title="− value + for thermostats, volume and numbers" @click=${()=>{t(),this._addSpecial("control",void 0,"stepper")}}>± Stepper</button>
      <button title="Pick one option: modes, presets, sources, input selects" @click=${()=>{t(),this._addSpecial("control",void 0,"select")}}>☰ Choice</button>
      <button title="Shows a value: temperature, battery, power…" @click=${()=>{t(),this._addSpecial("control",void 0,"gauge")}}>◕ Gauge</button>
      <button @click=${()=>{t(),this._addSpecial("text")}}>T Text</button>
      ${Object.keys(Te).map(e=>U`<button @click=${()=>{t(),this._addShape(e)}}>◆ ${Te[e]}</button>`)}
      <button @click=${()=>{t(),this._addShape("rectangle",!0)}}>◆ Gradient</button>
      ${Object.entries(wi).map(([e,i])=>U`<button @click=${()=>{t(),this._addSpecial("adjust",e)}}>◐ ${i.label}</button>`)}
      <button @click=${()=>{t(),this._addSpecial("folder")}}>📁 Folder</button>
    </div>`}_addSpecial(t,e,i){this._multi.length&&this._setMulti([]);const s=this._layers;let o;if("text"===t)o={name:"Text",text:{content:"Hello",size:32,weight:500},x:10,y:10,width:40,height:15};else if("folder"===t)o={name:`Folder ${s.filter(t=>t.folder).length+1}`,id:Ae("folder"),folder:{}};else if("picture"===t)o={name:"Picture",picture:{url:"",fit:"contain"},x:30,y:25,width:40,height:50};else if("control"===t){const t=i??"slider",e=this._entityIds(),s=t=>e.find(e=>t.test(e)),n="gauge"===t?s(/^sensor\./)??"":"select"===t?s(/^(input_select|select)\./)??s(/^(climate|media_player)\./)??"":"stepper"===t?s(/^(climate|input_number|number|media_player)\./)??s(/^light\./)??"":"button"===t?s(/^(scene|script|light|switch)\./)??"":s(/^light\./)??s(/^(fan|cover|media_player|input_number|switch)\./)??"",a={knob:[18,"30%"],toggle:[10,"9%"],button:[16,"14%"],stepper:[24,"10%"],select:[44,"10%"],gauge:[30,"10%"],slider:[40,"8%"]};o={name:{knob:"Knob",toggle:"Toggle",button:"Button",stepper:"Stepper",select:"Choice",gauge:"Gauge",slider:"Slider"}[t],control:{type:t,entity:n},x:30,y:40,width:a[t][0],height:a[t][1]}}else o="video"===t?{name:"Video",video:{source:"url",url:"",fit:"cover"},x:25,y:20,width:50,height:50}:"lighton"===t?{name:"Light on",picture:{url:"",fit:"cover",fade_with:this._entityIds().find(t=>t.startsWith("light."))??""},x:0,y:0,width:100,height:100,interactive:!1}:{name:wi[e].label,adjust:{type:e,amount:wi[e].amount,..."colorize"===e?{color:"#ff9800"}:{}},x:0,y:0,width:100,height:100};const n=s[this._selected],a=n?.folder?n.id:n?.parent&&s[xe(s).get(n.parent)??-1]?.folder?n.parent:void 0;a&&"folder"!==t&&(o.parent=a);const r=[...s,o];this._setLayers(r),this._select(r.length-1),this._panel="folder"===t?"settings":"shape"}_renderLayersPanel(){const t=this._layers.length,e=this._selected,i=we(this._layers);return U`
      <div class="panel layers">
        <div class="panel-title">Layers <span class="muted">top first</span>${this._popped("layers")?J:this._popBtn("layers")}</div>
        <div class="list">
          ${[...i.top].reverse().map(t=>this._renderRow(t,0,i))}
          ${0===t?U`<div class="muted empty">No layers yet. <button class="link" @click=${()=>this._openGallery()}>✨ Start from a design</button></div>`:J}
        </div>
        <div class="actions">
          <button @click=${()=>this._addMenu=!this._addMenu}>+ Add</button>
          <button ?disabled=${e<0} @click=${()=>this._duplicate(e)}>Duplicate</button>
          <button ?disabled=${e<0||e>=t-1} @click=${()=>this._move(e,e+1)} title="Bring forward">↑</button>
          <button ?disabled=${e<=0} @click=${()=>this._move(e,e-1)} title="Send backward">↓</button>
          <button class="danger" ?disabled=${e<0} @click=${()=>this._delete(e)}>Delete</button>
        </div>
        ${this._addMenu?this._addMenuItems():J}
        <div class="actions">
          <button ?disabled=${e<0} title="Copy the selected layers (Ctrl+C)" @click=${()=>this._copyLayers()}>Copy</button>
          <button title="Paste copied layers on top (Ctrl+V)" @click=${()=>this._pasteLayers()}>Paste</button>
          ${this._note?U`<span class="muted note">${this._note}</span>`:J}
        </div>
        ${this._renderArrange()}
        <div class="muted small-hint">Shift or Ctrl click to select several. Alt+click on the canvas picks the layer underneath; right-click lists every layer under the pointer. Locked layers let clicks through. Drag a layer onto a folder to put it inside.</div>
      </div>
    `}_thumb(t,e){const i=ae(),s=i.rects[t],o=i.canvas.width,n=i.canvas.height;if(!s||!o||!n)return U`<span class="thumb"></span>`;const a=Math.max(14,Math.min(30,Math.round(40*n/o))),r="string"==typeof e.background&&"default"!==e.background?"transparent"===e.background||"none"===e.background?"transparent":e.background:"var(--card-background-color, #fff)",l="number"==typeof e.rotation?e.rotation:0,c="number"==typeof e.opacity?Math.max(.25,e.opacity):1,d=`left:${s.left/o*100}%;top:${s.top/n*100}%;width:${Math.max(4,s.width/o*100)}%;height:${Math.max(6,s.height/n*100)}%;background:${r};transform:rotate(${l}deg);opacity:${c}`;return U`<span class="thumb" style="width:${40}px;height:${a}px"><span class="thumb-layer" style=${d}></span></span>`}_layerTabs(){const t=this._selected,e=this._layers[t];if(!e)return[];const i=be(e,ae().layout||void 0);if(i.folder)return[{key:"settings",label:"Folder",body:()=>this._renderFolderSettings(t,i)}];if(i.share)return[{key:"settings",label:"Shared space",body:()=>U`<div class="section"><button class="primary-btn" @click=${()=>this._openModal({kind:"share",index:t})}>⚙ Shared space options…</button>
          <div class="muted">${(we(this._layers).kids.get(t)??[]).length} layers share this space.</div></div>
          ${this._renderSettings(t,i)}`}];const s={key:"settings",label:"Layer",body:()=>this._renderSettings(t,i)},o=i.control?{label:"Control",body:()=>this._renderControlEditor(t,i)}:i.video?{label:"Video",body:()=>U`<div class="section">${this._videoFields(i.video,e=>this._patchLayer(t,{video:e}),`v${t}`)}</div>`}:i.picture?{label:"Picture",body:()=>this._renderPictureEditor(t,i)}:i.text?{label:"Text",body:()=>this._renderTextEditor(t,i)}:i.adjust?{label:"Adjustment",body:()=>this._renderAdjustEditor(t,i)}:i.shape?{label:"Shape",body:()=>this._renderShapeEditor(t,i)}:{label:"Card",body:()=>this._renderCardTab(t,i)},n={key:"content",...o};return i.shape||!(i.picture||i.text||i.adjust||i.video||i.control)?[s,n]:[n,s]}_renderLayerPanel(){const t=this._layerTabs();if(!t.length)return this._popped("settings")?U`${J}`:U`<div class="panel settings"><div class="muted">Select a layer on the canvas or in the list.</div></div>`;const e=t.filter(t=>!this._popped(t.key));if(!e.length)return U`${J}`;const i="shape"===this._panel||"card"===this._panel,s=e.find(t=>"content"===t.key===i)??e[0],o=t=>{const e=this._layers[this._selected];this._panel="settings"===t?"settings":e?.card&&!e.shape?"card":"shape"};return U`<div class="panel settings">
      <div class="tabs">
        ${e.map(t=>U`<button class=${t===s?"active":""} @click=${()=>o(t.key)}>${t.label}</button>`)}
        ${this.workspace?U`<span class="tab-gap"></span>${this._popBtn(s.key)}`:J}
      </div>
      ${s.body()}
    </div>`}_secBody(t,e,i){switch(t){case"position":return U`<div class="section grid2">
          ${this._lengthField(e,i,"x","X")}
          ${this._lengthField(e,i,"y","Y")}
          ${this._lengthField(e,i,"width","Width")}
          ${this._lengthField(e,i,"height","Height")}
        </div>`;case"transform":return i.folder?this._renderTransform(e,i,!0):this._renderTransform(e,i);case"motion":return this._renderMotion(e,i);case"effects":return this._renderEffects(e,i);case"visibility":return U`<details class="section" ?open=${!!i.visibility?.length||this._popped("sec:visibility")}>
          <summary>Visibility conditions ${i.visibility?.length?U`<span class="badge">${i.visibility.length}</span>`:J}</summary>
          <div class="muted">The layer shows only when all of these pass.</div>
          ${this._conditionsEditor(i.visibility??[],t=>this._patchLayer(e,{visibility:t.length?t:void 0}))}
        </details>`;case"overrides":return U`<details class="section" ?open=${!!i.overrides?.length||this._popped("sec:overrides")}>
          <summary>Conditional overrides ${i.overrides?.length?U`<span class="badge">${i.overrides.length}</span>`:J}</summary>
          <div class="muted">When a rule's conditions pass, its settings replace the ones above. For each setting the first matching rule wins.</div>
          ${(i.overrides??[]).map((t,s)=>this._renderOverride(e,i,t,s))}
          <button @click=${()=>this._patchLayer(e,{overrides:[...i.overrides??[],{conditions:[],set:{opacity:.5}}]})}>+ Add override</button>
        </details>`}return U``}_sec(t,e,i){const s=`sec:${t}`;return this.workspace?this._popped(s)?U`<div class="sec-out">↗ ${ws.SECTIONS[t]} is in its own window
        <button @click=${()=>this._dock(s)}>⤡ Pop in</button></div>`:U`<div class="popable">${this._popBtn(s)}${this._secBody(t,e,i)}</div>`:this._secBody(t,e,i)}_popped(t){return this.workspace&&!!this._pops[t]}_savePops(){try{localStorage.setItem("layer-card-pops",JSON.stringify(this._pops))}catch{}}_popBtn(t){return U`<button class="pop-btn" title="Pop out into its own window" @click=${()=>{const e=Object.keys(this._pops).length;this._pops={...this._pops,[t]:{x:Math.max(60,window.innerWidth-900-30*e),y:80+30*e,w:420,h:Math.min(640,window.innerHeight-140)}},this._savePops()}}>⤢</button>`}_dock(t){const e={...this._pops};delete e[t],this._pops=e,this._savePops()}_float(t,e,i){const s=this._pops[t];return U`<div class="float" data-pop=${t} style="left:${s.x}px;top:${s.y}px;width:${s.w}px;height:${s.h}px;z-index:${this._popTop===t?51:50}"
      @pointerdown=${()=>this._popTop!==t&&(this._popTop=t)}
      @pointerup=${t=>{const e=t.currentTarget;e.offsetWidth===s.w&&e.offsetHeight===s.h||(s.w=e.offsetWidth,s.h=e.offsetHeight,this._savePops())}}>
      <div class="float-bar" @pointerdown=${t=>{if(t.target.closest("button"))return;t.preventDefault();const e=t.currentTarget.parentElement,i=t.clientX-s.x,o=t.clientY-s.y,n=t=>{s.x=Math.min(window.innerWidth-80,Math.max(80-s.w,t.clientX-i)),s.y=Math.min(window.innerHeight-30,Math.max(0,t.clientY-o)),e.style.left=`${s.x}px`,e.style.top=`${s.y}px`},a=()=>{window.removeEventListener("pointermove",n),window.removeEventListener("pointerup",a),this._savePops()};window.addEventListener("pointermove",n),window.addEventListener("pointerup",a)}}>
        <span class="float-title">${e}</span>
        <button title="Put it back in the side panel" @click=${()=>this._dock(t)}>⤡ Pop in</button>
      </div>
      <div class="float-body">${i}</div>
    </div>`}_renderFloats(){if(!this.workspace)return[];const t=[];this._pops.canvas&&t.push(this._float("canvas","Card",this._renderCanvasUnit())),this._pops.layers&&t.push(this._float("layers","Layers",this._renderLayersPanel()));const e=this._layers[this._selected];for(const i of Object.keys(ws.SECTIONS)){const s=`sec:${i}`;if(!this._pops[s])continue;const o=`${ws.SECTIONS[i]}${e?.name?`: ${e.name}`:""}`;t.push(this._float(s,o,e?this._secBody(i,this._selected,be(e,ae().layout||void 0)):U`<div class="muted">Select a layer on the canvas or in the list.</div>`))}const i=this._layerTabs();for(const e of["content","settings"]){if(!this._pops[e])continue;const s=i.find(t=>t.key===e),o=this._layers[this._selected]?.name;t.push(this._float(e,s?`${s.label}${o?`: ${o}`:""}`:"content"===e?"Layer content":"Layer settings",s?s.body():U`<div class="muted">${i.length?"This layer has nothing here.":"Select a layer on the canvas or in the list."}</div>`))}return t}async _upload(t){const e=this._hass;if(!e?.fetchWithAuth)throw new Error("Uploading needs Home Assistant");const i=new FormData;i.append("file",t);const s=await e.fetchWithAuth("/api/image/upload",{method:"POST",body:i});if(!s.ok)throw new Error(413===s.status?"That picture is too big":`Upload failed (${s.status})`);const{id:o}=await s.json();return`/api/image/serve/${o}/original`}_pictureField(t,e,i,s){const o=t+i;return U`<div class="pic-field">
      <label>${t} <input type="text" .value=${e} placeholder=${i}
        @change=${t=>s(t.target.value.trim())} /></label>
      <label class="upload-btn" title="Upload a picture from this device to Home Assistant">
        ${this._uploading===o?"Uploading…":"⤒ Upload"}
        <input type="file" accept="image/*" hidden @change=${t=>{const e=t.target,i=e.files?.[0];e.value="",i&&(this._uploading=o,this._uploadError=void 0,this.requestUpdate(),this._upload(i).then(t=>s(t)).catch(t=>this._uploadError={key:o,text:t.message}).finally(()=>{this._uploading="",this.requestUpdate()}))}} />
      </label>
      <button class="upload-btn" title="Use a picture from an entity, like album art" @click=${()=>{this._picEntity=this._picEntity?.key===o?void 0:{key:o,entity:/\{\{\s*([\w]+\.[\w]+)/.exec(e)?.[1]??""}}}>◉ From entity</button>
    </div>${this._uploadError?.key===o?U`<div class="upload-error">${this._uploadError.text}</div>`:J}
    ${this._picEntity?.key===o?this._picEntityPicker(e,s):J}
    ${e.includes("{{")?U`<div class="muted">Now: ${ei(e,this._hass)||"(no picture right now)"}</div>`:J}`}_picEntityPicker(t,e){const i=this._picEntity,s=/\{\{\s*[\w]+\.[\w]+\.(\w+)/.exec(t)?.[1]??"",o=Li(this._hass,i.entity);return U`<div class="pic-entity">
      ${this._entityField("Entity",i.entity,t=>{this._picEntity={...i,entity:t};const s=this._hass?.states?.[t];s&&"entity_picture"in(s.attributes??{})?e(`{{ ${t}.entity_picture }}`):this.requestUpdate()},void 0,"media_player.living_room")}
      <label>Value <select ?disabled=${!i.entity} @change=${t=>{const s=t.target.value;e(`{{ ${i.entity}${s?`.${s}`:""} }}`)}}>
        <option value="" disabled ?selected=${!t.includes("{{")}>Pick the value that holds the picture…</option>
        ${o.map(([e,i])=>U`<option value=${e} ?selected=${t.includes("{{")&&s===e&&""!==e}>${i}</option>`)}
      </select></label>
      <div class="muted">Album art is usually <b>entity_picture</b>. The picture changes when the value does.</div>
    </div>`}_renderControlEditor(t,e){const i=e.control,s=e=>{const s={...i,...e};for(const t of Object.keys(s))void 0!==s[t]&&""!==s[t]||delete s[t];this._patchLayer(t,{control:s})},o=this._hass?.states?.[i.entity],n=Ui(i,o,()=>{}),a=i.type,r="button"===a?["light","switch","fan","cover","media_player","input_boolean","lock","automation","script","scene","button","input_button","siren","humidifier","climate","vacuum"]:"select"===a?["input_select","select","climate","fan","media_player","light","humidifier","water_heater"]:"gauge"===a?["sensor","counter","input_number","number","light","fan","cover","media_player","climate","water_heater"]:["light","fan","cover","media_player","climate","water_heater","input_number","number","switch","input_boolean","lock","automation","script","siren","humidifier"],l=Hi[a]??[],c="slider"===a||"knob"===a||"stepper"===a||"gauge"===a,d="select"===a?qi(i,o,()=>{}):void 0,h=i.action,p=t=>{if(!t)return s({action:void 0});const e={...h??{},...t};for(const t of Object.keys(e))void 0!==e[t]&&""!==e[t]||delete e[t];s({action:e})};return U`<div class="section">
      <div class="grid2">
        <label>Kind <select @change=${t=>s({type:t.target.value,style:void 0})}>
          ${[["slider","Slider"],["knob","Knob (arc)"],["toggle","Toggle"],["button","Button"],["stepper","Stepper (− +)"],["select","Choice"],["gauge","Gauge (shows a value)"]].map(([t,e])=>U`<option value=${t} ?selected=${a===t}>${e}</option>`)}
        </select></label>
        <label>Style <select @change=${t=>{const e=t.target.value;s({style:e===l[0]?.[0]?void 0:e})}}>
          ${l.map(([t,e])=>U`<option value=${t} ?selected=${(i.style??l[0]?.[0])===t}>${e}</option>`)}
        </select></label>
      </div>
      ${this._entityField("button"===a?"Entity (optional with an action)":"Entity",i.entity,t=>s({entity:t}),r,"gauge"===a?"sensor.lounge_temperature":"select"===a?"input_select.mode":"light.lounge")}
      ${n&&c?U`<div class="muted">${"gauge"===a?"Shows":"Changes"} ${{light:"brightness",fan:"speed",cover:"position",media_player:"volume",climate:"target temperature",water_heater:"temperature",input_number:"the number",number:"the number",sensor:"the reading",counter:"the count"}[i.entity.split(".")[0]]??"on and off"} · now ${Math.round(10*n.value)/10}${n.unit} (${n.min} to ${n.max})</div>`:J}
      ${"select"!==a?U`${this._iconField(i.icon,t=>s({icon:t||void 0}))}
            <label class="check"><input type="checkbox" .checked=${!!i.icon_only}
              @change=${t=>s({icon_only:t.target.checked||void 0})} />
              Icon only (no words or numbers)</label>
            ${i.icon_only&&!i.icon?U`<div class="muted">Pick an icon above to show in their place.</div>`:J}`:J}
      ${"button"===a?U`<div class="grid2">
            <label>Text <input type="text" .value=${i.text??""} placeholder=${o?String(o.attributes?.friendly_name??""):"Goodnight"}
              @change=${t=>s({text:t.target.value})} /></label>
          </div>
          ${this._actionWhere("When tapped",h,t=>s({action:t}))}
          ${"layer-card"===h?.action?this._localActionEditor(h,t=>s({action:t})):Zi()&&this._hass?this._haAction("When tapped",h,t=>s({action:t}),"Leave empty for the default: toggle, run the scene or script, or press."):U`<label>When tapped <select @change=${t=>{const e=t.target.value;p("default"===e?void 0:{action:e})}}>
            ${[["default","Default: toggle, run the scene or script, or press"],["toggle","Toggle"],["more-info","Show more info"],["navigate","Go to a view"],["url","Open a web address"],["perform-action","Run an action or script"],["assist","Open Assist"]].map(([t,e])=>U`<option value=${t} ?selected=${(h?.action??"default")===t}>${e}</option>`)}
          </select></label>
          ${"navigate"===h?.action?U`<label>View path <input type="text" placeholder="/lovelace/lights" .value=${h.navigation_path??""} @change=${t=>p({navigation_path:t.target.value.trim()})} /></label>`:J}
          ${"url"===h?.action?U`<label>Web address <input type="text" placeholder="https://…" .value=${h.url_path??""} @change=${t=>p({url_path:t.target.value.trim()})} /></label>`:J}
          ${"perform-action"===h?.action||"call-service"===h?.action?this._actionPicker(h,p,i.entity):J}`}`:J}
      ${"select"===a&&d?U`<div class="muted">Options: ${d.options.length?d.options.join(", "):"none (this kind of entity has nothing to pick)"}</div>
            <label>Only show <input type="text" .value=${(i.options??[]).join(", ")} placeholder="all of them, or a list like heat, cool, off"
              @change=${t=>{const e=t.target.value.split(",").map(t=>t.trim()).filter(Boolean);s({options:e.length?e:void 0})}} /></label>`:J}
      ${"slider"===a||"gauge"===a&&"bar"===(i.style??"bar")?U`<label class="check"><input type="checkbox" .checked=${!!i.vertical} @change=${t=>s({vertical:t.target.checked||void 0})} /> Up and down</label>`:J}
      ${"knob"!==a||["ring","dial"].includes(i.style??"")?J:U`${this._range("Arc starts at",Number(i.start_angle??225),0,360,1,"°",t=>s({start_angle:225===t?void 0:t}))}
            ${this._range("Arc length",Number(i.sweep??270),30,360,1,"°",t=>s({sweep:270===t?void 0:t}))}`}
      ${"slider"===a||"knob"===a||"gauge"===a&&["ring","speedometer"].includes(i.style??"")?this._range("Thickness",Number(i.thickness??("knob"===a?10:"pill"===i.style?40:8)),2,60,1,"px",t=>s({thickness:t})):J}
      ${"slider"===a||"knob"===a||"gauge"===a?U`<label class="check"><input type="checkbox" .checked=${"slider"===a?!!i.label:!1!==i.label}
            @change=${t=>s({label:"slider"===a?t.target.checked||void 0:!!t.target.checked&&void 0})} /> Show the value</label>`:J}
      ${this._colorField("toggle"===a||"button"===a?"On colour":"select"===a?"Picked colour":"Fill colour",i.color,t=>s({color:t}))}
      ${this._colorField("toggle"===a||"button"===a?"Off colour":"select"===a||"stepper"===a?"Background":"Track colour",i.track,t=>s({track:t}))}
      ${"slider"===a||"knob"===a||"toggle"===a?this._colorField("knob"===a&&"dial"===i.style?"Face colour":"Handle colour",i.thumb,t=>s({thumb:t})):J}
      ${c&&o&&("gauge"===a||/^(input_number|number|climate|water_heater)\./.test(i.entity))?U`<div class="grid2">
            <label>Lowest <input type="number" .value=${void 0===i.min?"":String(i.min)} placeholder=${String(n?.min??"")}
              @change=${t=>s({min:""===t.target.value?void 0:Number(t.target.value)})} /></label>
            <label>Highest <input type="number" .value=${void 0===i.max?"":String(i.max)} placeholder=${String(n?.max??"")}
              @change=${t=>s({max:""===t.target.value?void 0:Number(t.target.value)})} /></label>
          </div>`:J}
      ${"stepper"===a?U`<label>Step <input type="number" .value=${void 0===i.step?"":String(i.step)} placeholder=${String(n?.step??1)}
            @change=${t=>s({step:""===t.target.value?void 0:Number(t.target.value)})} /></label>`:J}
      <div class="muted">Drawn by the card, so it matches your design: give it effects, rotate it, or clip a picture to it. It works on the dashboard; while editing, dragging moves the layer.</div>
    </div>`}async _uploadVideo(t){const e=this._hass;if(!e?.fetchWithAuth)throw new Error("Uploading needs Home Assistant");const i=new FormData;i.append("media_content_id","media-source://media_source/local/."),i.append("file",t);const s=await e.fetchWithAuth("/api/media_source/local_source/upload",{method:"POST",body:i});if(!s.ok)throw new Error(401===s.status||403===s.status?"Only admins can upload media":413===s.status?"That video is too big":`Upload failed (${s.status})`);const{media_content_id:o}=await s.json();return o}_videoFields(t,e,i){const s=Bi(t),o=i=>{const s={...t,...i};for(const t of Object.keys(s))void 0!==s[t]&&""!==s[t]||delete s[t];e(s)},n=this._entityIds().filter(t=>t.startsWith("camera."));return U`
      <label>Video from <select @change=${t=>o({source:t.target.value,url:void 0,entity:void 0})}>
        ${[["url","A file or link (mp4, webm)"],["youtube","YouTube"],["camera","A camera in Home Assistant (RTSP too)"],["webrtc","A WebRTC / go2rtc stream"]].map(([t,e])=>U`<option value=${t} ?selected=${s===t}>${e}</option>`)}
      </select></label>
      ${"camera"===s?U`${Qi(this._hass,ts(["camera"]),t.entity||void 0,t=>o({entity:"string"==typeof t?t:void 0}),{label:"Camera",fallback:()=>U`<label>Camera <select @change=${t=>o({entity:t.target.value})}>
              <option value="" ?selected=${!t.entity}>Pick a camera…</option>
              ${n.map(e=>U`<option value=${e} ?selected=${t.entity===e}>${this._hass?.states?.[e]?.attributes?.friendly_name??e}</option>`)}
            </select></label>`})}
            <div class="muted">Uses Home Assistant's own live stream for the camera. RTSP cameras work this way: add them to Home Assistant (or go2rtc) first, since browsers can't play rtsp:// links.</div>`:U`<div class="pic-field">
            <label>${"youtube"===s?"YouTube link":"webrtc"===s?"Stream name or page address":"Video address"}
              <input type="text" .value=${t.url??""} placeholder=${"youtube"===s?"https://youtu.be/…":"webrtc"===s?"driveway, or http://go2rtc:1984/stream.html?src=front":"/local/clip.mp4, https://… or {{ sensor.x.url }}"}
                @change=${t=>o({url:t.target.value.trim()})} /></label>
            ${"url"===s?U`<label class="upload-btn" title="Upload a video into Home Assistant's media (Media → My media)">
                  ${this._uploading===i?"Uploading…":"⤒ Upload"}<input type="file" accept="video/*" hidden @change=${t=>{const e=t.target,s=e.files?.[0];e.value="",s&&(this._uploading=i,this._uploadError=void 0,this.requestUpdate(),this._uploadVideo(s).then(t=>o({source:"url",url:t})).catch(t=>this._uploadError={key:i,text:t.message}).finally(()=>{this._uploading="",this.requestUpdate()}))}} /></label>`:J}
          </div>
          ${this._uploadError?.key===i?U`<div class="upload-error">${this._uploadError.text}</div>`:J}
          ${"url"===s?U`<div class="muted">Transparent webm videos keep their see-through parts. {{ }} values work, like a picture's address.</div>`:J}
          ${"webrtc"===s?U`<div class="muted">A go2rtc stream name (like driveway) plays through the WebRTC Camera card (HACS), straight into the page: the fastest way. A page address plays in a frame.</div>
                ${Oi(t.url??"")?U`<label>Connect with <select @change=${t=>o({mode:t.target.value||void 0})}>
                      ${[["","Best available (WebRTC, then MSE…)"],["webrtc","WebRTC (lowest delay)"],["mse","MSE (steady, light)"],["hls","HLS (works everywhere, slower)"],["mjpeg","MJPEG (pictures)"]].map(([e,i])=>U`<option value=${e} ?selected=${(t.mode??"")===e}>${i}</option>`)}
                    </select></label>`:J}`:J}
          ${"youtube"===s?U`<div class="muted">Plays muted unless Sound is on (browsers only autoplay muted video). YouTube plays in a frame, so effects that need the video's own pixels (green screen) don't apply.</div>`:J}`}
      <div class="grid2">
        ${"url"===s||"youtube"===s?U`<label class="check"><input type="checkbox" .checked=${!1!==t.loop} @change=${t=>o({loop:!!t.target.checked&&void 0})} /> Loop</label>`:J}
        ${"webrtc"!==s||Oi(t.url??"")?U`<label class="check"><input type="checkbox" .checked=${!!t.sound} @change=${t=>o({sound:t.target.checked||void 0})} /> Sound</label>`:J}
        <label class="check"><input type="checkbox" .checked=${!!t.controls} @change=${t=>o({controls:t.target.checked||void 0})} /> Show controls</label>
        ${"camera"===s||"webrtc"===s?U`<label class="check" title="Off: the stream stops 5 seconds after the layer hides and starts again when it shows"><input type="checkbox" .checked=${!!t.keep_streaming}
              @change=${t=>o({keep_streaming:t.target.checked||void 0})} /> Keep streaming while hidden</label>`:J}
        ${"url"===s?U`<label class="check"><input type="checkbox" .checked=${"toggle"===t.tap} @change=${t=>o({tap:t.target.checked?"toggle":void 0})} /> Tap to play or pause</label>`:J}
      </div>
      <div class="grid2">
        <label>Fit <select @change=${t=>o({fit:t.target.value})}>
          ${[["cover","Fill (crop)"],["contain","Whole video"],["stretch","Stretch"]].map(([e,i])=>U`<option value=${e} ?selected=${(t.fit??"cover")===e}>${i}</option>`)}
        </select></label>
        ${"url"===s?U`<label>Speed <select @change=${t=>o({speed:1===Number(t.target.value)?void 0:Number(t.target.value)})}>
              ${[.25,.5,.75,1,1.25,1.5,2].map(e=>U`<option value=${e} ?selected=${(t.speed??1)===e}>${e}×</option>`)}
            </select></label>`:J}
      </div>
      ${"url"===s||"youtube"===s?U`<div class="grid2">
            <label>Start at (s) <input type="number" min="0" step="0.1" .value=${t.start?String(t.start):""} placeholder="0"
              @change=${t=>o({start:Number(t.target.value)||void 0})} /></label>
            <label>Stop at (s) <input type="number" min="0" step="0.1" .value=${t.end?String(t.end):""} placeholder="the end"
              @change=${t=>o({end:Number(t.target.value)||void 0})} /></label>
          </div>`:J}
      ${"url"===s?this._pictureField("Poster (shows before it plays)",t.poster??"","optional",t=>o({poster:t||void 0})):J}
      ${"url"===s||"camera"===s?U`<div class="grid2">
            <label>Green screen <select @change=${e=>{const i=e.target.value;o({chroma:"none"===i?void 0:{...t.chroma??{},color:i}})}}>
              ${[["none","Off"],["green","Remove green"],["blue","Remove blue"],["red","Remove red"]].map(([e,i])=>U`<option value=${e} ?selected=${(t.chroma?.color??"none")===e}>${i}</option>`)}
            </select></label>
            ${t.chroma?.color?this._range("Strength",Number(t.chroma.strength??4),1,12,.5,"",e=>o({chroma:{...t.chroma,strength:e}})):U`<span></span>`}
          </div>`:J}
      <details class="sub" ?open=${!!t.play_when?.length}>
        <summary>Play only when ${t.play_when?.length?U`<span class="badge">${t.play_when.length}</span>`:J}</summary>
        <div class="muted">For example only while the TV is on, or when motion is seen. Otherwise it pauses. Videos also pause while off screen.</div>
        ${this._conditionsEditor(t.play_when??[],t=>o({play_when:t.length?t:void 0}))}
      </details>`}_renderPictureEditor(t,e){const i=e.picture??{url:""},s=e=>this._patchLayer(t,{picture:{...i,...e}});return U`<div class="section">
      ${this._pictureField("Picture",i.url,"/local/logo.png or https://…",t=>s({url:t}))}
      <div class="muted">Transparent PNGs, SVGs and GIFs keep their see-through parts, so shadows, glows and strokes follow the picture's outline.</div>
      ${this._entityField("Fade in with",i.fade_with,t=>s({fade_with:t||void 0}),["light","switch","fan","cover","media_player","input_boolean","binary_sensor"],"always shown (or pick a light)")}
      ${i.fade_with?U`<div class="muted">Light-on photo: take one photo of the room with this light on and one with it off (same spot, same zoom). Use the off photo as the background and this one here. It fades in with the light's brightness.</div>`:J}
      <div class="grid2">
        <label>Fit <select @change=${t=>s({fit:t.target.value})}>
          ${[["contain","Whole picture"],["cover","Fill (crop)"],["stretch","Stretch"]].map(([t,e])=>U`<option value=${t} ?selected=${(i.fit??"contain")===t}>${e}</option>`)}
        </select></label>
        <label>Position <select @change=${t=>s({position:t.target.value})}>
          ${["center","top","bottom","left","right","top left","top right","bottom left","bottom right"].map(t=>U`<option value=${t} ?selected=${(i.position??"center")===t}>${t}</option>`)}
        </select></label>
      </div>
    </div>`}_renderCardTab(t,e){return U`<div class="section">
        <div class="card-type"><b>${e.card?.type}</b></div>
        ${zi(e)?U`<label class="check"><input type="checkbox" .checked=${!!e.live_in_editor}
                @change=${e=>this._patchLayer(t,{live_in_editor:e.target.checked||void 0})} />
                Keep live video while editing</label>
              <div class="muted">Camera layers show a still snapshot while you edit and pause when off screen, so editing stays smooth.</div>`:J}
        <div class="row">
          <button @click=${()=>this._openModal({kind:"change",index:t})}>⇄ Change card…</button>
          <button title="Edit beside a preview at the layer's size" @click=${()=>this._openModal({kind:"card",index:t})}>✎ Big editor with preview…</button>
        </div>
        ${this._popped("content")?J:U`<div class="muted">Short on room? ⤢ pops this out into its own window.</div>`}
      </div>
      ${this._haReady?U`<div class="section card-inline">${this._renderCardEditor(t,e)}</div>
            <details class="section"><summary>Card YAML</summary>
              ${this._yaml(e.card,e=>e&&"object"==typeof e&&e.type&&this._patchLayer(t,{card:e}))}
            </details>`:U`<div class="section">${this._renderCardEditor(t,e)}</div>`}`}_renderFolderSettings(t,e){const i=Pt;return U`<div class="section">
        <label>Folder name <input type="text" .value=${e.name??""}
          @change=${e=>this._patchLayer(t,{name:e.target.value||void 0})} /></label>
        <div class="muted">Everything in the folder gets these settings. An adjustment layer in a folder only changes the folder.</div>
      </div>
      <div class="section">
        ${this._range("Opacity",Number(e.opacity??1),0,1,.01,"",e=>this._patchLayer(t,{opacity:1===e?void 0:e}))}
        <label>Blend mode
          <select @change=${e=>{const i=e.target.value;this._patchLayer(t,{blend_mode:"normal"===i?void 0:i})}}>${i.map(t=>U`<option value=${t} ?selected=${(e.blend_mode??"normal")===t}>${t.replace("-"," ")}</option>`)}</select>
        </label>
      </div>
      ${this._sec("transform",t,e)}
      ${this._sec("motion",t,e)}
      ${this._sec("effects",t,e)}
      <details class="section" ?open=${!!e.visibility?.length}>
        <summary>Visibility conditions ${e.visibility?.length?U`<span class="badge">${e.visibility.length}</span>`:J}</summary>
        <div class="muted">The whole folder shows only when all of these pass.</div>
        ${this._conditionsEditor(e.visibility??[],e=>this._patchLayer(t,{visibility:e.length?e:void 0}))}
      </details>`}_renderTextEditor(t,e){const i=e.text,s=e=>{const s={...i,...e};for(const t of Object.keys(s))void 0!==s[t]&&""!==s[t]||delete s[t];this._patchLayer(t,{text:s})};return U`<div class="section">
      <layer-card-rte .content=${i.content??""} .hass=${this._hass} .entityIds=${this._entityIds()}
        .baseFont=${i.font} .baseColor=${i.color}
        @content-changed=${t=>s({content:t.detail})}></layer-card-rte>
      <div class="muted">Select text to format it. ＋ Value inserts a live value from an entity; click a value block to change it. Line height and letter spacing below apply to the whole layer.</div>
      ${this._range("Line height",Number(i.line_height??1.2),.6,3,.05,"",t=>s({line_height:t}))}
      ${this._range("Letter spacing",Number(i.letter_spacing??0),-5,40,.5,"px",t=>s({letter_spacing:t||void 0}))}
    </div>`}_renderAdjustEditor(t,e){const i=e.adjust,s=wi[i.type],o=e=>this._patchLayer(t,{adjust:{...i,...e}});return U`<div class="section">
      <label>Adjustment <select @change=${t=>{const e=t.target.value;o({type:e,amount:wi[e].amount,color:"colorize"===e?i.color??"#ff9800":void 0})}}>
        ${Object.entries(wi).map(([t,e])=>U`<option value=${t} ?selected=${i.type===t}>${e.label}</option>`)}
      </select></label>
      ${s?this._range("colorize"===i.type?"Strength":"Amount",Number(i.amount??s.amount),s.min,s.max,1,s.unit,t=>o({amount:t})):J}
      ${"colorize"===i.type?this._colorField("Colour",i.color,t=>o({color:t??"#ff9800"})):J}
      <div class="muted">Changes everything under this layer, inside its box. Put it in a folder to change only that folder.</div>
    </div>`}_lengthField(t,e,i,s){const o=e[i];if(We(o))return this._bindingEditor(t,i,s,o);const n=o,a="height"===i,r=le(n,"height"===i?"auto":"%"),l=ae(),c="x"===i||"width"===i?l.canvas.width:l.canvas.height,d=l.rects[t],h=d?"x"===i?d.left:"y"===i?d.top:"width"===i?d.width:d.height:0,p="auto"===r?"":void 0===n?"width"===i?"100":"0":String(parseFloat(String(n)));return U`<label class="len">${s}
      <span class="pair">
        <input type="number" step="0.1" .value=${p} ?disabled=${"auto"===r}
          @change=${e=>{const s=e.target.value;if(""===s)return;const o="px"===r?`${s}px`:"string"==typeof n?`${s}%`:Number(s);this._patchLayer(t,{[i]:o})}} />
        <select .value=${r} @change=${e=>{const s=e.target.value;this._patchLayer(t,{[i]:he(n,s,c,h)})}}>
          <option value="%" ?selected=${"%"===r}>%</option>
          <option value="px" ?selected=${"px"===r}>px</option>
          ${a?U`<option value="auto" ?selected=${"auto"===r}>auto</option>`:J}
        </select>
      </span>
      ${this._linkBtn(t,i)}
    </label>`}_renderMotion(t,e){const i=e.animation;return U`<div class="section">
      <div class="grid2">
        <label>Animation
          <select @change=${e=>{const i=e.target.value;this._patchLayer(t,{animation:"none"===i?void 0:{type:i}})}}>
            <option value="none" ?selected=${!i}>None</option>
            ${Object.entries(Mi).map(([t,e])=>U`<option value=${t} ?selected=${i?.type===t}>${e.label}</option>`)}
          </select>
        </label>
        <label>Smooth changes
          <span class="pair"><input type="number" min="0" step="50" .value=${e.transition?String(e.transition):""} placeholder="off"
            @change=${e=>{const i=Number(e.target.value);this._patchLayer(t,{transition:i>0?i:void 0})}} /><span class="muted">ms</span></span>
        </label>
      </div>
      ${i&&Mi[i.type]?this._renderAnimTuning(t,i):J}
      ${i&&Mi[i.type]?U`<details class="sub" ?open=${!!i.when?.length}>
            <summary>Play only when ${i.when?.length?U`<span class="badge">${i.when.length}</span>`:J}</summary>
            <div class="muted">For alerts: shake on motion, ring when the doorbell is pressed, glow while the alarm is armed. Empty means always.</div>
            ${this._conditionsEditor(i.when??[],e=>this._patchLayer(t,{animation:{...i,when:e.length?e:void 0}}))}
          </details>`:J}
    </div>`}_renderAnimTuning(t,e){const i=Mi[e.type],s=i.params??{},o=i=>this._patchLayer(t,{animation:{...e,...i}}),n=t=>Number(e[t]??s[t]),a=t=>t in s,r=["x","y","scale","angle","fade","brightness","glow_size","glow_color","delay","easing","direction","repeat"].some(t=>void 0!==e[t])||void 0!==e.duration,l=Number(e.duration??i.duration);return U`
      ${this._range("Loop length (lower is faster)",l,.1,20,.1,"s",t=>o({duration:t}))}
      ${a("x")?this._range("Sideways distance",n("x"),-100,100,1,"%",t=>o({x:t})):J}
      ${a("y")?this._range("Up/down distance (minus is up)",n("y"),-100,100,1,"%",t=>o({y:t})):J}
      ${a("scale")?this._range("Size at the peak",Math.round(100*n("scale")),10,300,1,"%",t=>o({scale:t/100})):J}
      ${a("angle")?this._range("move"===e.type?"Tilt":"Swing",n("angle"),"move"===e.type?-360:0,"move"===e.type?360:90,1,"°",t=>o({angle:t})):J}
      ${a("fade")?this._range("Faintest opacity",Math.round(100*n("fade")),0,100,1,"%",t=>o({fade:t/100})):J}
      ${a("brightness")?this._range("Brightness at the peak",Math.round(100*n("brightness")),100,400,5,"%",t=>o({brightness:t/100})):J}
      ${a("glow_size")?this._range("Glow size",n("glow_size"),0,60,1,"px",t=>o({glow_size:t})):J}
      ${a("glow_color")?U`<label>Glow colour
            <input type="text" .value=${String(e.glow_color??s.glow_color)} @change=${t=>o({glow_color:t.target.value||void 0})} />
          </label>`:J}
      <div class="grid2">
        <label>Movement feel
          <select @change=${t=>{const e=t.target.value;o({easing:"auto"===e?void 0:e})}}>
            ${Object.entries(Ei).map(([t,i])=>U`<option value=${t} ?selected=${(e.easing??"auto")===t}>${i}</option>`)}
          </select>
        </label>
        <label>Direction
          <select @change=${t=>{const e=t.target.value;o({direction:"normal"===e?void 0:e})}}>
            <option value="normal" ?selected=${!e.direction||"normal"===e.direction}>Forwards</option>
            <option value="reverse" ?selected=${"reverse"===e.direction}>Backwards</option>
            <option value="alternate" ?selected=${"alternate"===e.direction}>Back and forth</option>
          </select>
        </label>
        <label>Start delay
          <span class="pair"><input type="number" min="0" step="0.1" .value=${e.delay?String(e.delay):""} placeholder="0"
            @change=${t=>{const e=Number(t.target.value);o({delay:e>0?e:void 0})}} /><span class="muted">s</span></span>
        </label>
        <label>Repeat
          <span class="pair"><input type="number" min="0" step="1" .value=${e.repeat?String(e.repeat):""} placeholder="forever"
            @change=${t=>{const e=Math.round(Number(t.target.value));o({repeat:e>0?e:void 0})}} /><span class="muted">times</span></span>
        </label>
      </div>
      ${r?U`<button @click=${()=>this._patchLayer(t,{animation:{type:e.type,...e.when?{when:e.when}:{}}})}>↺ Reset to default</button>`:J}`}_renderShape(t,e){const i=e.mask,s=e=>this._patchLayer(t,{mask:void 0===e?void 0:{...i??{type:"linear"},...e}});return U`<div class="section">
      <div class="grid2">
        <label>Corner radius
          <span class="pair"><input type="number" min="0" .value=${void 0===e.radius?"":String(parseFloat(String(e.radius)))} placeholder="card default"
            @change=${e=>{const i=e.target.value;this._patchLayer(t,{radius:""===i?void 0:Number(i)})}} /><span class="muted">px</span></span>
        </label>
        <label>Blend mode
          <select @change=${e=>{const i=e.target.value;this._patchLayer(t,{blend_mode:"normal"===i?void 0:i})}}>
            ${["normal","multiply","screen","overlay","darken","lighten","color-dodge","color-burn","hard-light","soft-light","difference","exclusion","hue","saturation","color","luminosity"].map(t=>U`<option value=${t} ?selected=${(e.blend_mode??"normal")===t}>${t.replace("-"," ")}</option>`)}
          </select>
        </label>
      </div>
      <label>Mask
        <select @change=${e=>{const o=e.target.value;"none"===o?s(void 0):this._patchLayer(t,{mask:{...i??{},type:o}})}}>
          ${[["none","None"],["linear","Fade in a direction"],["radial","Fade from the centre"],["circle","Circle"],["ellipse","Ellipse"],["image","Picture (uses its transparency)"]].map(([t,e])=>U`<option value=${t} ?selected=${(i?.type??"none")===t}>${e}</option>`)}
        </select>
      </label>
      ${!i||"linear"!==i.type&&"radial"!==i.type?J:U`${"linear"===i.type?this._range("Direction",Number(i.angle??180),0,360,1,"°",t=>s({angle:t})):J}
            ${this._range("Fade starts",Number(i.start??50),0,100,1,"%",t=>s({start:t}))}
            ${this._range("Fade ends",Number(i.end??100),0,100,1,"%",t=>s({end:t}))}
            <label class="check"><input type="checkbox" .checked=${!!i.invert} @change=${t=>s({invert:t.target.checked||void 0})} /> Invert</label>`}
      ${"image"===i?.type?this._pictureField("Mask picture",i.url??"","/local/mask.png",t=>s({url:t||void 0})):J}
    </div>`}_linkBtn(t,e){return U`<button class="link-btn" title="Follow an entity" @click=${i=>{i.preventDefault(),this._patchLayer(t,{[e]:this._defaultBinding(e)})}}>🔗</button>`}_defaultBinding(t){const e=Object.keys(this._hass?.states??{}),i=e.find(t=>t.startsWith("sensor."))??e[0]??"";if("color"===t||"background"===t){const s=e.find(t=>t.startsWith("light.")||t.startsWith("switch."))??i;return{entity:s,map:{on:"#ffc107",off:"color"===t?"#9e9e9e":"rgba(0,0,0,0.3)"}}}return"rotation"===t?{entity:i,min:0,max:100,from:0,to:360}:"opacity"===t?{entity:i,min:0,max:100,from:.2,to:1}:{entity:i,min:0,max:100,from:0,to:100}}_bindingEditor(t,e,i,s){const o=i=>{const o={...s,...i};for(const t of Object.keys(o))void 0!==o[t]&&""!==o[t]||delete o[t];this._patchLayer(t,{[e]:o})},n=s.map?"map":void 0!==s.min&&void 0!==s.max?"range":"raw",a=t=>""===t?void 0:Number(t),r="x"===e||"y"===e||"width"===e||"height"===e,l=this._entityValue(s);return U`<div class="binding">
      <div class="binding-head">
        <b>${i}</b> follows an entity
        <button class="unlink" title="Stop following the entity" @click=${()=>this._patchLayer(t,{[e]:void 0})}>Unlink</button>
      </div>
      ${this._entityField("Entity",s.entity,t=>o({entity:t}))}
      ${Qi(this._hass,{attribute:{entity_id:s.entity}},s.attribute||void 0,t=>o({attribute:"string"==typeof t&&t||void 0}),{label:"Attribute (optional, empty uses the state)",fallback:()=>U`<label>Attribute (optional) <input type="text" .value=${s.attribute??""} placeholder="state"
        @change=${t=>o({attribute:t.target.value.trim()||void 0})} /></label>`})}
      ${void 0!==l?U`<div class="muted">Now: ${l}</div>`:J}
      <label>How
        <select .value=${n} @change=${t=>{const i=t.target.value,s=this._defaultBinding(e);o("range"===i?{map:void 0,min:s.min??0,max:s.max??100,from:s.from??0,to:s.to??100}:"map"===i?{min:void 0,max:void 0,from:void 0,to:void 0,map:s.map??{on:100,off:0}}:{min:void 0,max:void 0,from:void 0,to:void 0,map:void 0})}}>
          <option value="range" ?selected=${"range"===n}>Map a number range</option>
          <option value="map" ?selected=${"map"===n}>Match states</option>
          <option value="raw" ?selected=${"raw"===n}>Use the value as is</option>
        </select>
      </label>
      ${"range"===n?U`<div class="grid2">
            <label>Entity from <input type="number" step="any" .value=${String(s.min??"")} @change=${t=>o({min:a(t.target.value)})} /></label>
            <label>to <input type="number" step="any" .value=${String(s.max??"")} @change=${t=>o({max:a(t.target.value)})} /></label>
            <label>${i} from <input type="number" step="any" .value=${String(s.from??"")} @change=${t=>o({from:a(t.target.value)})} /></label>
            <label>to <input type="number" step="any" .value=${String(s.to??"")} @change=${t=>o({to:a(t.target.value)})} /></label>
          </div>`:J}
      ${"map"===n?U`<label>One per line, state: value (use <i>default</i> for anything else)
            <textarea rows="3" .value=${Object.entries(s.map??{}).map(([t,e])=>`${t}: ${e}`).join("\n")}
              @change=${t=>{const e={};for(const i of t.target.value.split("\n")){const t=i.indexOf(":");if(t<1)continue;const s=i.slice(0,t).trim(),o=i.slice(t+1).trim();e[s]=""!==o&&isFinite(Number(o))&&!r?Number(o):o}o({map:e})}}></textarea></label>`:J}
      ${r&&"map"!==n?U`<label>Unit <select @change=${t=>o({unit:"px"===t.target.value?"px":void 0})}>
            <option value="%" ?selected=${"px"!==s.unit}>%</option><option value="px" ?selected=${"px"===s.unit}>px</option>
          </select></label>`:J}
      <label>While unavailable <input type="text" .value=${String(s.default??"")} placeholder="leave the setting off"
        @change=${t=>{const e=t.target.value.trim();o({default:""===e?void 0:isFinite(Number(e))?Number(e):e})}} /></label>
    </div>`}_entityValue(t){const e=this._hass?.states?.[t.entity];if(!e)return;const i=t.attribute?e.attributes?.[t.attribute]:e.state;return void 0===i?void 0:String(i)}_setEffects(t,e){this._patchLayer(t,{effects:e,shadow:void 0,blur:void 0,backdrop_blur:void 0,tint:void 0})}_renderEffects(t,e){const i=It(e),s=e=>this._setEffects(t,e),o=(t,e)=>s(i.map((i,s)=>s===t?{...i,...e}:i)),n=Object.keys(kt);return U`<div class="section">
      <div class="fx-head">
        <strong>Effects</strong>
        <span class="muted">applied top to bottom</span>
        <button class="add-fx" @click=${()=>this._fxMenu=!this._fxMenu}>+ Add effect</button>
      </div>
      ${this._fxMenu?U`<div class="fx-menu">
            ${n.map(e=>U`<button @click=${()=>{this._fxMenu=!1,this._fxOpen=`${t}:${i.length}`,s([...i,St(e)])}}>${kt[e].label}</button>`)}
          </div>`:J}
      ${0===i.length?U`<div class="muted">No effects yet.</div>`:J}
      ${i.map((n,a)=>{const r=kt[n.type],l=this._fxOpen===`${t}:${a}`;return U`<div
          class="fx ${!1===n.enabled?"off":""}"
          @dragover=${t=>t.preventDefault()}
          @drop=${t=>{t.preventDefault(),t.stopPropagation(),void 0!==this._dragFx&&this._dragFx!==a&&s(pe(i,this._dragFx,a)),this._dragFx=void 0}}
        >
          <div class="fx-row">
            <span class="grip" title="Drag to reorder" draggable="true"
              @dragstart=${t=>{t.stopPropagation(),this._dragFx=a}}>⋮⋮</span>
            <button class="icon" title=${!1===n.enabled?"Show effect":"Hide effect"}
              @click=${()=>o(a,{enabled:!1===n.enabled&&void 0})}>${!1===n.enabled?"◌":"◉"}</button>
            <span class="name fx-name" @click=${()=>this._fxOpen=l?void 0:`${t}:${a}`}>${l?"▾":"▸"} ${r?.label??n.type}</span>
            <button class="icon" title="Move up" ?disabled=${0===a} @click=${()=>s(pe(i,a,a-1))}>↑</button>
            <button class="icon" title="Move down" ?disabled=${a===i.length-1} @click=${()=>s(pe(i,a,a+1))}>↓</button>
            <button class="icon danger" title="Remove effect" @click=${()=>s(i.filter((t,e)=>e!==a))}>✕</button>
          </div>
          ${l&&r?U`<div class="fx-params">${"gradient_overlay"===n.type?this._gradientEditor(Mt(n),t=>o(a,{gradient:t})):J}
                ${"dominant_color"===n.type?U`<div class="muted">Fills the layer with the strongest colour of the picture it shows (album art, a picture, a camera still), like a music player tinted by the album cover. It follows the picture as it changes.</div>`:J}
                ${r.params.map(t=>this._fxParam(n,t,e=>o(a,{[t.key]:e})))}
                ${Ct.has(n.type)||Lt.has(n.type)&&(e.shape||e.text||e.picture||e.control)?U`<label>Blend mode <select @change=${t=>{const e=t.target.value;o(a,{blend:"normal"===e?void 0:e})}}>${Pt.map(t=>U`<option value=${t} ?selected=${(n.blend??"normal")===t}>${t.replace("-"," ")}</option>`)}</select></label>`:J}</div>`:J}
        </div>`})}
    </div>`}_fxParam(t,e,i){const s=Et(t,e.key);if("color"===e.kind)return this._colorField(e.label,String(s),t=>i(t??e.default));const o="px"===e.kind?"px":"percent"===e.kind?"%":"angle"===e.kind?"°":"";return this._range(e.label,Number(s),e.min??0,e.max??100,e.step??1,o,t=>i(t))}_colorField(t,e,i){const s=e&&/^#[0-9a-f]{6}$/i.test(e)?e:"#000000",o=window.EyeDropper;return U`<label>${t}
      <span class="pair">
        <input type="color" .value=${s} @input=${t=>i(t.target.value)} />
        ${o?U`<button title="Pick a colour from the screen" @click=${async t=>{t.preventDefault();try{const t=await(new o).open();i(t.sRGBHex)}catch{}}}>Dropper</button>`:J}
        <input type="text" placeholder="none" .value=${e??""}
          @change=${t=>i(t.target.value||void 0)} />
        <button ?disabled=${!e} @click=${t=>{t.preventDefault(),i(void 0)}}>Clear</button>
      </span>
    </label>`}_range(t,e,i,s,o,n,a){return U`<label class="range">${t}
      <span class="pair">
        <input type="range" min=${i} max=${s} step=${o} .value=${String(e)}
          @input=${t=>a(Number(t.target.value))} />
        <input type="number" class="small" min=${i} max=${s} step=${o} .value=${String(e)}
          @change=${t=>a(Number(t.target.value))} />
        <span class="muted">${n}</span>
      </span>
    </label>`}_renderSettings(t,e){const i="string"==typeof e.background?e.background:"default",s=e.background_video?"video":e.background_image?"picture":e.background_gradient?"gradient":"default"===i||"transparent"===i?i:"custom";return U`
      <div class="section">
        <label>Name <input type="text" .value=${e.name??""}
          @change=${e=>this._patchLayer(t,{name:e.target.value||void 0})} /></label>
        ${this._parentSelect(t,e)}
        ${this._clipField(t,e)}
        ${e.group?U`<label>Group <input type="text" .value=${e.group} @change=${t=>{const i=t.target.value.trim(),s=e.group;this._setLayers(this._layers.map(t=>t.group===s?xs({...t,group:i||void 0}):t))}} /></label>`:J}
      </div>
      ${ae().layout?U`<div class="layout-note">Editing the <b>${this._config?.layouts?.find(t=>t.id===ae().layout)?.name??ae().layout}</b> layout: position, size, rotation and hiding apply to it only.</div>`:J}
      ${this._sec("position",t,e)}
      <div class="section">
        ${We(e.rotation)?this._bindingEditor(t,"rotation","Rotation",e.rotation):U`<div class="with-link">${this._range("Rotation",Number(e.rotation??0),-180,180,1,"°",e=>this._patchLayer(t,{rotation:e||void 0}))}${this._linkBtn(t,"rotation")}</div>`}
        ${We(e.opacity)?this._bindingEditor(t,"opacity","Opacity",e.opacity):U`<div class="with-link">${this._range("Opacity",Number(e.opacity??1),0,1,.01,"",e=>this._patchLayer(t,{opacity:1===e?void 0:e}))}${this._linkBtn(t,"opacity")}</div>`}
      </div>
      <div class="section">
        ${We(e.background)?this._bindingEditor(t,"background","Background",e.background):U`
        <div class="with-link"><div><label>Background
          <select @change=${e=>{const i=e.target.value,s={background_gradient:void 0,background_image:void 0,background_video:void 0};"video"===i?this._patchLayer(t,{...s,background:void 0,background_video:{source:"url",url:"",fit:"cover"}}):"gradient"===i?this._patchLayer(t,{...s,background:void 0,background_gradient:{type:"linear",angle:180,colors:["#3b6ee8","#141e30"]}}):"picture"===i?this._patchLayer(t,{...s,background:void 0,background_image:{url:"",fit:"cover"}}):this._patchLayer(t,{...s,background:"custom"===i?"rgba(0,0,0,0.3)":"default"===i?void 0:i})}}>
            ${[["default","Card default"],["transparent","Transparent"],["custom","Colour"],["gradient","Gradient"],["picture","Picture"],["video","Video"]].map(([t,e])=>U`<option value=${t} ?selected=${s===t}>${e}</option>`)}
          </select>
        </label>
        ${"video"===s&&e.background_video?this._videoFields(e.background_video,e=>this._patchLayer(t,{background_video:e}),`bg${t}`):J}
        ${"gradient"===s&&e.background_gradient?this._gradientEditor(e.background_gradient,e=>this._patchLayer(t,{background_gradient:e})):J}
        ${"picture"===s&&e.background_image?U`${this._pictureField("Picture",e.background_image.url,"/local/photo.jpg or https://…",i=>this._patchLayer(t,{background_image:{...e.background_image,url:i}}))}
              <div class="grid2">
                <label>Fit <select @change=${i=>this._patchLayer(t,{background_image:{...e.background_image,fit:i.target.value}})}>
                  ${[["cover","Fill (crop)"],["contain","Fit inside"],["stretch","Stretch"],["tile","Tile"]].map(([t,i])=>U`<option value=${t} ?selected=${(e.background_image.fit??"cover")===t}>${i}</option>`)}
                </select></label>
                <label>Position <select @change=${i=>this._patchLayer(t,{background_image:{...e.background_image,position:i.target.value}})}>
                  ${["center","top","bottom","left","right","top left","top right","bottom left","bottom right"].map(t=>U`<option value=${t} ?selected=${(e.background_image.position??"center")===t}>${t}</option>`)}
                </select></label>
              </div>
              ${this._refreshField(e.background_image,e=>this._patchLayer(t,{background_image:e}))}`:J}
        ${"transparent"!==s?this._range("Background opacity",Number(e.background_opacity??1),0,1,.01,"",e=>this._patchLayer(t,{background_opacity:e>=1?void 0:e})):J}
        ${"custom"===s?U`<label>Colour <span class="pair">
              <input type="color" .value=${/^#[0-9a-f]{6}$/i.test(i)?i:"#000000"}
                @input=${e=>this._patchLayer(t,{background:e.target.value})} />
              <input type="text" .value=${i} @change=${e=>this._patchLayer(t,{background:e.target.value})} />
            </span></label>`:J}</div>
        ${this._linkBtn(t,"background")}</div>`}
      </div>
      ${e.shape||e.picture||e.video||e.control||e.adjust?J:U`<div class="section">
        ${We(e.color)?this._bindingEditor(t,"color","Text and icon colour",e.color):U`<div class="with-link">${this._colorField("Text and icon colour",e.color,e=>this._patchLayer(t,{color:e}))}${this._linkBtn(t,"color")}</div>`}
        <div class="grid2">
          <label>Automatic text colour
            <select @change=${e=>{const i=e.target.value;this._patchLayer(t,{auto_color:"auto"===i||("difference"===i?"difference":void 0)})}}>
              <option value="off" ?selected=${!e.auto_color}>Off</option>
              <option value="auto" ?selected=${!0===e.auto_color}>Light or dark from what's behind</option>
              <option value="difference" ?selected=${"difference"===e.auto_color}>Invert against what's behind</option>
            </select>
          </label>
          <label class="check"><input type="checkbox" .checked=${!!e.text_shadow}
            @change=${e=>this._patchLayer(t,{text_shadow:e.target.checked||void 0})} /> Readability shadow</label>
        </div>
        ${!0===e.auto_color?U`<div class="muted">Uses the colours, gradients and pictures of the layers under this one (pictures only when their server allows it).</div>`:J}
        ${"difference"===e.auto_color?U`<div class="muted">Makes the whole layer invert against the layers under it. Best for text layers.</div>`:J}
      </div>`}
      ${this._entityList()}
      ${this._renderShape(t,e)}
      ${this._sec("transform",t,e)}
      ${this._sec("motion",t,e)}
      ${this._sec("effects",t,e)}
      ${this._renderStyles(t,e)}
      <div class="section">
        <label class="check"><input type="checkbox" .checked=${!1!==e.interactive}
          @change=${e=>this._patchLayer(t,{interactive:!!e.target.checked&&void 0})} />
          Taps reach this layer (untick to let taps pass through)</label>
        ${e.folder?J:U`<label class="check" title="On a scrolling page (＋ Add page under the canvas), this layer stays put on screen while the rest scrolls"><input type="checkbox" .checked=${!!e.pinned}
              @change=${e=>this._patchLayer(t,{pinned:e.target.checked||void 0})} />
              📌 Pin to screen (stays put while the page scrolls)</label>`}
        ${e.card?U`<label>When the card is bigger than the layer
              <select @change=${e=>{const i=e.target.value;this._patchLayer(t,{overflow:"visible"===i?void 0:i})}}>
                ${[["visible","Let it spill out"],["scroll","Scroll inside the layer"],["clip","Cut it off"]].map(([t,i])=>U`<option value=${t} ?selected=${(e.overflow??"visible")===t}>${i}</option>`)}
              </select></label>`:J}
      </div>
      ${e.adjust?J:this._renderActions(t,e)}
      ${this._sec("visibility",t,e)}
      ${this._sec("overrides",t,e)}
      <details class="section">
        <summary>Advanced</summary>
        <label>Extra CSS <input type="text" placeholder="e.g. mix-blend-mode: screen" .value=${e.css??""}
          @change=${e=>this._patchLayer(t,{css:e.target.value||void 0})} /></label>
      </details>
    `}_clipBase(t){const e=this._layers[t];if(!e||e.folder||e.share||e.adjust)return-1;for(let i=t-1;i>=0;i--){const t=this._layers[i];if(t?.parent===e.parent&&!t.clip_to_below)return t.folder||t.share||t.adjust?-1:i}return-1}_toggleClip(t){const e=this._layers[t];e&&(e.clip_to_below?this._patchLayer(t,{clip_to_below:void 0}):this._clipBase(t)>=0&&this._patchLayer(t,{clip_to_below:!0}))}_clipField(t,e){const i=this._clipBase(t),s=this._layers[i];if(!s&&!e.clip_to_below)return U``;const o=!(!s||!(s.shape||s.text||s.picture));return U`<label class="check" title="Like Photoshop's clipping mask: a picture, video or gradient only inside a shape, text or picture">
        <input type="checkbox" .checked=${!!e.clip_to_below} @change=${e=>this._patchLayer(t,{clip_to_below:e.target.checked||void 0})} />
        Clip to the layer below${s?U` (<b>${s.name??"layer"}</b>)`:J}</label>
      ${e.clip_to_below&&!o?U`<div class="muted">Clipping works when the layer below is a shape, text or picture.</div>`:J}`}_parentSelect(t,e){const i=this._layers,s=new Set(ke(i,t)),o=i.map((t,e)=>({x:t,j:e})).filter(({x:i,j:o})=>o!==t&&i.id&&(i.folder||i.share&&!e.share)&&!s.has(o));return o.length||e.parent?U`<label>In folder or shared space
      <select @change=${e=>this._setParent(t,e.target.value)}>
        <option value="" ?selected=${!e.parent}>None (top level)</option>
        ${o.map(({x:t})=>U`<option value=${t.id} ?selected=${e.parent===t.id}>${t.folder?"📁":"▦"} ${t.name??t.id}</option>`)}
      </select>
    </label>`:U``}_refreshField(t,e){return U`<label>Load a new picture every
      <span class="pair"><input type="number" min="0" step="1" class="small" placeholder="off" .value=${t.refresh?String(t.refresh):""}
        @change=${i=>{const s=Number(i.target.value);e({...t,refresh:s>0?s:void 0})}} /><span class="muted">minutes (for changing or random pictures; fades to the new one)</span></span>
    </label>`}_renderTransform(t,e,i=!1){const s=e.crop??{},o=!!e.warp?.some(t=>Number(t)),n=(e,i)=>{const o={...s,[e]:i||void 0};for(const t of Object.keys(o))o[t]||delete o[t];this._patchLayer(t,{crop:Object.keys(o).length?o:void 0})},a=t=>{const e=ae();e.mode=e.mode===t?"move":t,re("state"),this.requestUpdate()};return i?U`<details class="section" ?open=${!!(e.rotation||e.skew_x||e.skew_y||o)}>
        <summary>Transform</summary>
        <div class="muted">Turns, slants and adds perspective to everything in the folder as one, around the area its layers fill.</div>
        <div class="row">
          <button class=${"transform"===ae().mode?"active-btn":""} @click=${()=>a("transform")}>⬚ Free Transform on canvas (T)</button>
        </div>
        ${this._range("Rotation",Number(e.rotation??0),-180,180,1,"°",e=>this._patchLayer(t,{rotation:e||void 0}))}
        ${this._range("Slant across",Number(e.skew_x??0),-70,70,.5,"°",e=>this._patchLayer(t,{skew_x:e||void 0}))}
        ${this._range("Slant down",Number(e.skew_y??0),-70,70,.5,"°",e=>this._patchLayer(t,{skew_y:e||void 0}))}
        <div class="row">
          <span class="muted">Perspective: ${o?"set (drag the corners in Free Transform)":"drag the corners in Free Transform"}</span>
          ${o?U`<button @click=${()=>this._patchLayer(t,{warp:void 0})}>Reset perspective</button>`:J}
        </div>
      </details>`:U`<details class="section" ?open=${!!(e.skew_x||e.skew_y||o||e.crop)}>
      <summary>Transform and crop</summary>
      <div class="row">
        <button class=${"transform"===ae().mode?"active-btn":""} @click=${()=>a("transform")}>⬚ Free Transform on canvas (T)</button>
        <button class=${"crop"===ae().mode?"active-btn":""} @click=${()=>a("crop")}>⛶ Crop on canvas (C)</button>
      </div>
      ${this._range("Slant across",Number(e.skew_x??0),-70,70,.5,"°",e=>this._patchLayer(t,{skew_x:e||void 0}))}
      ${this._range("Slant down",Number(e.skew_y??0),-70,70,.5,"°",e=>this._patchLayer(t,{skew_y:e||void 0}))}
      <div class="row">
        <span class="muted">Perspective: ${o?"set (drag the corners in Free Transform)":"drag the corners in Free Transform"}</span>
        ${o?U`<button @click=${()=>this._patchLayer(t,{warp:void 0})}>Reset perspective</button>`:J}
      </div>
      <div class="muted">Crop (% hidden from each edge)</div>
      <div class="grid2 crop-grid">
        ${["top","right","bottom","left"].map(t=>U`<label>${t[0].toUpperCase()+t.slice(1)} <span class="pair"><input type="number" min="0" max="99" step="0.5" .value=${String(s[t]??0)}
            @change=${e=>n(t,Number(e.target.value))} /><span class="muted">%</span></span></label>`)}
      </div>
    </details>`}_actionOptions(){const t=this._hass?.services??{},e=[],i=this._hass?.states??{};for(const t of Object.keys(i).filter(t=>t.startsWith("script.")).sort())e.push({id:t,name:`Script: ${String(i[t].attributes?.friendly_name??t)}`});for(const[s,o]of Object.entries(t).sort(([t],[e])=>t.localeCompare(e)))for(const[t,n]of Object.entries(o).sort(([t],[e])=>t.localeCompare(e))){const o=`${s}.${t}`;"script"===s&&i[o]||e.push({id:o,name:n?.name||t.replace(/_/g," ")})}return e}_actionPicker(t,e,i){const s=String(t.perform_action??t.service??""),o=this._actionOptions(),n=this._hass?.services??{},[a,r]=s.split("."),l=Object.entries(a&&r&&n[a]?.[r]?.fields||{}).filter(([t])=>!t.startsWith("advanced")),c=t.target?.entity_id,d=Array.isArray(c)?c.join(", "):c??"",h=a&&r?n[a]?.[r]:void 0,p=!!a&&(h?"target"in h:"script"!==a&&"scene"!==a),u=i?.includes(".")?i.split(".")[0]:"",g=u?Object.entries(n[u]??{}).sort(([t],[e])=>t.localeCompare(e)):[],f=i?String(this._hass?.states?.[i]?.attributes?.friendly_name??i):"",m=d===i||!d&&s.startsWith(`${u}.`);return U`${g.length?U`<label>Actions for ${f}
            <select @change=${t=>{const s=t.target.value;s&&e({action:"perform-action",perform_action:s,service:void 0,target:s===i?void 0:{entity_id:i}})}}>
              <option value="" ?selected=${!m||!s.startsWith(`${u}.`)}>Pick one…</option>
              ${g.map(([t,e])=>U`<option value=${`${u}.${t}`} ?selected=${m&&s===`${u}.${t}`}>${e?.name||t.replace(/_/g," ")}</option>`)}
            </select>
          </label>
          <div class="muted">Or pick any action below.</div>`:J}
      <label>Action
        <select @change=${t=>{const i=t.target.value;e({action:"perform-action",perform_action:i||void 0,service:void 0,...i.startsWith("script.")||i.startsWith("scene.")?{target:void 0}:{}})}}>
          <option value="" ?selected=${!s}>Pick an action…</option>
          ${s&&!o.some(t=>t.id===s)?U`<option value=${s} selected>${s}</option>`:J}
          ${o.map(t=>U`<option value=${t.id} ?selected=${t.id===s}>${t.name} (${t.id})</option>`)}
        </select>
      </label>
      <label>Or type it <input type="text" list="lc-actions" placeholder="script.goodnight or light.turn_on" .value=${s}
        @change=${t=>e({action:"perform-action",perform_action:t.target.value.trim()||void 0,service:void 0})} /></label>
      <datalist id="lc-actions">${o.map(t=>U`<option value=${t.id}>${t.name}</option>`)}</datalist>
      ${p?U`<label>On <input type="text" list="lc-entities" placeholder=${`e.g. ${a}.kitchen (comma for several)`} .value=${d}
            @change=${t=>{const i=t.target.value.split(",").map(t=>t.trim()).filter(Boolean);e({target:i.length?{entity_id:1===i.length?i[0]:i}:void 0})}} /></label>`:J}
      ${l.length?U`<div class="muted">It takes: ${l.map(([t,e],i)=>U`${i?", ":""}<b>${t}</b>${e?.required?" (needed)":""}`)}</div>`:J}
      <div class="muted">Data (YAML), optional</div>
      ${this._yaml(t.data??{},t=>e({data:t&&"object"==typeof t&&Object.keys(t).length?t:void 0}))}`}_renderActions(t,e){const i=[["tap_action","Tap"],["hold_action","Hold"],["double_tap_action","Double tap"]],s=[["none","Nothing (the card's own)"],["toggle","Toggle"],["more-info","Show more info"],["navigate","Go to a view"],["url","Open a web address"],["perform-action","Run an action or script"],["assist","Open Assist"]],o=i.some(([t])=>e[t]&&"none"!==e[t].action),n=e.entity??e.card?.entity??"";return U`<details class="section" ?open=${o}>
      <summary>Tap actions ${o?U`<span class="badge">on</span>`:J}</summary>
      <div class="muted">Make this layer a button. When set, these take over from the card's own taps.</div>
      ${this._entityField("Entity",n,e=>this._patchLayer(t,{entity:e||void 0}),void 0,"e.g. light.kitchen")}
      ${i.map(([i,o])=>{const a=e[i],r=e=>this._patchLayer(t,{[i]:e}),l=this._actionWhere(o,a,r);if("layer-card"===a?.action)return U`<div class="action-row">${l}${this._localActionEditor(a,r)}</div>`;if(Zi()&&this._hass)return U`<div class="action-row">${l}${this._haAction(o,a,r)}</div>`;const c=e=>{if(!e)return this._patchLayer(t,{[i]:void 0});const s={...a??{action:"none"},...e};for(const t of Object.keys(s))void 0!==s[t]&&""!==s[t]||delete s[t];this._patchLayer(t,{[i]:s})};return U`<div class="action-row">${l}
          <label>${o}
            <select @change=${t=>{const e=t.target.value;c("none"===e?void 0:{action:e})}}>${s.map(([t,e])=>U`<option value=${t} ?selected=${(a?.action??"none")===t}>${e}</option>`)}</select>
          </label>
          ${"navigate"===a?.action?U`<label>View path <input type="text" placeholder="/lovelace/lights" .value=${a.navigation_path??""}
                @change=${t=>c({navigation_path:t.target.value.trim()})} /></label>`:J}
          ${"url"===a?.action?U`<label>Web address <input type="text" placeholder="https://…" .value=${a.url_path??""}
                @change=${t=>c({url_path:t.target.value.trim()})} /></label>`:J}
          ${"perform-action"===a?.action||"call-service"===a?.action?this._actionPicker(a,c,n||void 0):J}
        </div>`})}
    </details>`}_renderLayouts(){const t=this._config,e=t.layouts??[],i=ae().layout,s=t=>{ae().layout=t,re("state"),this.requestUpdate()},o=t=>this._patchCard({layouts:t.length?t:void 0}),n=[["phone","Phone","(max-width: 600px)"],["tablet","Tablet","(min-width: 601px) and (max-width: 1100px)"],["portrait","Portrait screens","(orientation: portrait)"],["wide","Wide screens","(min-width: 1101px)"]],a=e.find(t=>t.id===i);return U`<div class="row layouts-row">
        <label class="inline">Device layout
          <select @change=${t=>{const i=t.target.value;if(i.startsWith("+")){const t=n.find(t=>t[0]===i.slice(1));let a=t[0],r=2;for(;e.some(t=>t.id===a);)a=`${t[0]}${r++}`;o([...e,{id:a,name:t[1],media:t[2]}]),s(a)}else s(i)}}>
            <option value="" ?selected=${!i}>Default</option>
            ${e.map(t=>U`<option value=${t.id} ?selected=${i===t.id}>${t.name??t.id}</option>`)}
            <optgroup label="Add a layout">
              ${n.map(([t,e])=>U`<option value=${`+${t}`}>+ ${e}</option>`)}
            </optgroup>
          </select>
        </label>
        ${a?U`<label class="inline">Used when <input type="text" .value=${a.media??""} title="A CSS media query"
                @change=${t=>o(e.map(e=>e.id===a.id?{...e,media:t.target.value.trim()||void 0}:e))} /></label>
              ${t.design?U`<label class="inline">Canvas <input type="number" class="small" min="100" .value=${String(a.design?.width??t.design.width)}
                      @change=${i=>o(e.map(e=>e.id===a.id?{...e,design:{...e.design??t.design,width:Number(i.target.value)||t.design.width}}:e))} />
                    × <input type="number" class="small" min="100" .value=${String(a.design?.height??t.design.height)}
                      @change=${i=>o(e.map(e=>e.id===a.id?{...e,design:{...e.design??t.design,height:Number(i.target.value)||t.design.height}}:e))} /> px</label>`:J}
              <button class="danger" @click=${()=>{o(e.filter(t=>t.id!==a.id)),this._setLayers(this._layers.map(t=>{if(!t.layouts?.[a.id])return t;const e={...t.layouts};return delete e[a.id],xs({...t,layouts:Object.keys(e).length?e:void 0})})),s("")}}>Remove layout</button>`:U`<span class="muted">${e.length?"Pick a layout to move and resize layers for it.":"Add phone or tablet layouts: one card, laid out per device."}</span>`}
      </div>`}_renderMenu(){const t=this._menu,e=t.index,i=this._layers[e],s=this._selection(),o=()=>this._menu=void 0,n=(t,e,i=!1)=>U`<button ?disabled=${i} @click=${()=>{o(),e()}}>${t}</button>`,a=t=>{ae().mode=t,re("state")},r=this._layers.length,l=Math.min(t.x,window.innerWidth-230),c=t.y>window.innerHeight/2?`bottom:${Math.max(4,window.innerHeight-t.y)}px`:`top:${Math.max(4,t.y)}px`;return U`<div class="menu-back" @pointerdown=${o} @contextmenu=${t=>{t.preventDefault(),o()}}></div>
      <div class="ctx-menu" style="left:${l}px;${c}">
        ${(t.under?.length??0)>1?U`<div class="ctx-title">Layers here</div>
              ${t.under.map(t=>U`<button class=${t===this._selected?"on":""} @click=${()=>{o(),this._setMulti([]),this._select(t)}}>
                ${t===this._selected?"● ":""}${this._layers[t]?.name??this._layers[t]?.card?.type??"Layer"}</button>`)}
              <hr />`:J}
        ${i?U`<div class="ctx-title">${i.name??i.card?.type??"Layer"}${s.length>1?" + "+(s.length-1):""}</div>
              ${i.card?n("Edit card…",()=>this._openModal({kind:"card",index:e})):J}
              ${i.card?n("Change card…",()=>this._openModal({kind:"change",index:e})):J}
              ${i.share?n("Shared space options…",()=>this._openModal({kind:"share",index:e})):J}
              ${n("Duplicate",()=>this._duplicate(e))}
              ${n("Delete",()=>this._delete(e))}
              ${i.clip_to_below?n("Release clipping mask",()=>this._toggleClip(e)):i.folder||i.share||i.adjust?J:n("Create clipping mask",()=>this._toggleClip(e),this._clipBase(e)<0)}
              <hr />
              ${n("Bring to front",()=>this._move(e,r-1),e>=r-1)}
              ${n("Bring forward",()=>this._move(e,e+1),e>=r-1)}
              ${n("Send backward",()=>this._move(e,e-1),e<=0)}
              ${n("Send to back",()=>this._move(e,0),e<=0)}
              <hr />
              ${s.length>1?n("Share space",()=>this._wrap("share")):J}
              ${n(s.length>1?"Put in a new folder":"Put in a folder",()=>this._wrap("folder"))}
              ${i.parent||i.folder||i.share?n(i.folder||i.share?"Remove folder, keep layers":"Take out of folder",()=>this._unwrap()):J}
              ${i.folder||i.share||i.adjust?J:n(i.lock_scale?"Turn lock scale off":"Lock scale",()=>this._toggleLockScale(e))}
              ${n(i.locked?"Unlock":"Lock",()=>this._patchLayer(e,{locked:!i.locked||void 0}))}
              ${n(i.hidden?"Show":"Hide",()=>this._patchLayer(e,{hidden:!i.hidden||void 0}))}
              ${n("Free Transform (T)",()=>a("transform"))}
              ${i.folder?J:n("Crop (C)",()=>a("crop"))}
              <hr />
              ${n("Copy layers",()=>this._copyLayers())}
              ${n("Paste layers",()=>this._pasteLayers())}
              ${n("Copy style",()=>{this._styleClip=this._styleOf(i),this._note="Style copied"})}
              ${n("Paste style",()=>this._styleClip&&this._applyStyle(this._styleClip),!this._styleClip)}`:U`${n("Paste layers",()=>this._pasteLayers())}
              ${n("Add a card…",()=>this._openModal({kind:"add",index:-1}))}
              ${n("Add text",()=>this._addSpecial("text"))}
              ${n("New folder",()=>this._addSpecial("folder"))}`}
      </div>`}_renderModal(){const t=this._modal,e=()=>this._openModal(void 0),i=this._layers[t.index];let s="",o=J;if("card"===t.kind&&i?.card){s=`Edit card: ${i.name??i.card.type}`;const e=ae().rects[t.index],n=Math.round(e?.width||400),a=void 0!==i.height&&"auto"!==i.height&&e?.height?Math.round(e.height):0;o=U`<div class="card-edit">
        <div class="card-edit-form">${this._renderCardEditor(t.index,i)}</div>
        <div class="card-edit-preview">
          <div class="muted">Preview at the layer's size (${n}${a?` × ${a}`:""} px)</div>
          <div class="cp-stage"><div class="cp-box" style="width:${n}px;${a?`height:${a}px;`:""}">${this._cardPreview(i.card)}</div></div>
        </div>
      </div>`}else"add"===t.kind||"change"===t.kind?(s="add"===t.kind?"Add a card":`Change card: ${i?.name??""}`,o=this._renderAddDialog("change"===t.kind?t.index:-1)):"share"===t.kind&&i?.share?(s=`Shared space: ${i.name??""}`,o=this._renderShareDialog(t.index,i)):"designs"===t.kind?(s="Starter designs",o=this._renderGallery()):"design"===t.kind&&this._design?(s=this._design.file.name,o=this._renderDesignForm()):"export"===t.kind?(s="Design file",o=this._renderExport()):queueMicrotask(e);return U`<div class="modal-back" @pointerdown=${t=>t.target===t.currentTarget&&e()}>
      <div class="modal ${"export"===t.kind?"share":t.kind}">
        <div class="modal-head"><b>${s}</b><span class="spacer"></span><button class="primary-btn" @click=${e}>Done</button></div>
        <div class="modal-body">${o}</div>
      </div>
    </div>`}_openGallery(){this._openModal({kind:"designs",index:-1}),(vs??=(async()=>{try{const t=fs.replace(/index\.json$/,""),e=await(await fetch(fs)).json(),i=await Promise.all((e.templates??[]).map(e=>fetch(t+e).then(t=>t.json()).catch(()=>{})));return i.filter(ds).map(t=>({...t,slots:t.slots??[],assets:t.assets??{}}))}catch{return[]}})(),vs).then(t=>{t.length&&(this._templates=function(t){const e=new Map(bs.map(t=>[t.id??t.name,t]));for(const i of t)e.set(i.id??i.name,i);return[...e.values()]}(t),this.requestUpdate())})}_openDesign(t){this._design={file:t,map:ls(t.slots,this._hass),pics:{}},this._openModal({kind:"design",index:-1})}_pickDesignFile(){const t=document.createElement("input");t.type="file",t.accept=".json,application/json",t.onchange=async()=>{const e=t.files?.[0];if(e)try{this._openDesign(function(t,e){let i;try{i=JSON.parse(t)}catch{throw new Error("That file isn't a Layer Card design (not JSON)")}if(ds(i))return{...i,slots:i.slots??[],assets:i.assets??{}};const s=i;if(s&&Array.isArray(s.layers))return{layer_card_design:1,name:"Imported card",config:s,slots:hs(s,e),assets:{}};throw new Error("That file isn't a Layer Card design")}(await e.text(),this._hass))}catch(t){this._note=t.message,this.requestUpdate()}},t.click()}_designThumb(t,e){let i=this._thumbs.get(t);i||(i=document.createElement("layer-card"),i.preview=!0,this._thumbs.set(t,i));const s=JSON.stringify(e);if(i._lcJson!==s){i._lcJson=s;try{i.setConfig?.(JSON.parse(s))}catch{}}return i.hass=this._hass,i}_previewConfig(t,e,i={}){const s={};for(const[t,e]of Object.entries(i))this._picUrls.has(e)||this._picUrls.set(e,URL.createObjectURL(e)),s[t]=this._picUrls.get(e);return cs(t,e,s)}_renderGallery(){return U`<div class="gallery">
      <div class="muted">Pick a design, then choose which of your entities it uses. Previews use your own entities.</div>
      <div class="gallery-grid">
        ${this._templates.map(t=>{const e=`g:${t.id??t.name}`;return U`<button class="design-tile" @click=${()=>this._openDesign(t)}>
            <div class="design-thumb">${this._designThumb(e,this._previewConfig(t,ls(t.slots,this._hass)))}</div>
            <b>${t.name}</b>
            ${t.description?U`<span class="muted">${t.description}</span>`:J}
          </button>`})}
      </div>
      <div class="actions">
        <button @click=${()=>this._pickDesignFile()}>⤒ Open a design file…</button>
        <span class="muted">${this._note||"Made something nice? Export it from the Card tab and share the file."}</span>
      </div>
    </div>`}_renderDesignForm(){const t=this._design,e=t.file,i=e=>{this._design={...t,...e}},s=Object.entries(e.assets??{}).filter(([,t])=>t.prompt),o=Object.values(e.assets??{}).filter(t=>t.data).length,n=0===this._layers.length;return U`<div class="design-form">
      <div class="design-fields">
        ${e.description?U`<div class="muted">${e.description}</div>`:J}
        ${e.slots.length?U`<div class="section-title">Your entities</div>
              ${e.slots.map(e=>this._entityField(`${e.label??e.id}${e.optional?" (optional, leave empty to leave it out)":""}`,t.map[e.id],s=>i({map:{...t.map,[e.id]:s}}),[e.domain],e.id))}`:J}
        ${s.length?U`<div class="section-title">Your pictures</div>
              ${s.map(([e,s])=>U`<label>${s.prompt}
                <span class="row"><label class="upload-btn">${t.pics[e]?`✓ ${t.pics[e].name}`:"⤒ Choose…"}<input type="file" accept="image/*,video/*" hidden
                  @change=${s=>{const o=s.target.files?.[0];o&&i({pics:{...t.pics,[e]:o}})}} /></label></span></label>`)}
              <div class="muted">You can also add or change pictures later in each layer.</div>`:J}
        ${o?U`<div class="muted">${o} picture${1===o?"":"s"} or video${1===o?"":"s"} inside the file will be uploaded to Home Assistant.</div>`:J}
        ${t.error?U`<div class="upload-error">${t.error}</div>`:J}
        <div class="actions">
          ${n?U`<button class="primary-btn" ?disabled=${!!t.busy} @click=${()=>this._applyDesign("replace")}>${t.busy??"Use this design"}</button>`:U`<button class="primary-btn" ?disabled=${!!t.busy} title="Adds the design's layers in a new folder" @click=${()=>this._applyDesign("add")}>${t.busy??"Add on top"}</button>
                <button ?disabled=${!!t.busy} title="Replaces this card's layers and settings" @click=${()=>this._applyDesign("replace")}>Replace this card</button>`}
          <button ?disabled=${!!t.busy} @click=${()=>this._openGallery()}>Back</button>
        </div>
      </div>
      <div class="design-preview">${this._designThumb("design",this._previewConfig(e,t.map,t.pics))}</div>
    </div>`}async _applyDesign(t){const e=this._design;if(e&&this._config){this._design={...e,busy:"Uploading…",error:void 0};try{const i={};for(const[t,s]of Object.entries(e.file.assets??{})){const o=e.pics[t]??(s.data?gs(s,t):void 0);o&&(i[t]=o.type.startsWith("video/")?await this._uploadVideo(o):await this._upload(o))}const s=cs(e.file,e.map,i);if("replace"===t)this._commit(xs({...s,type:this._config.type})),this._select(-1);else{const t=new Set(this._layers.map(t=>t.id).filter(t=>!!t)),i={name:e.file.name,id:Ae("folder"),folder:{}},o=function(t,e){const i={};for(const s of t){if(!s.id||!e.has(s.id))continue;let t=2;for(;e.has(`${s.id}-${t}`);)t++;i[s.id]=`${s.id}-${t}`,e.add(i[s.id])}return t.map(t=>({...t,...t.id&&i[t.id]?{id:i[t.id]}:{},...t.parent&&i[t.parent]?{parent:i[t.parent]}:{}}))}(s.layers,t).map(t=>t.parent?t:{...t,parent:i.id});this._setLayers([...this._layers,i,...o]),this._select(this._layers.length-o.length-1)}this._design=void 0,this._openModal(void 0)}catch(t){this._design={...e,busy:void 0,error:t.message}}}}_renderExport(){const t=this._export??={name:"My design"};return U`<div class="design-fields">
      <div class="muted">Saves the whole card in one file: layers, settings, and the pictures and videos uploaded to Home Assistant. Opening it on another home asks which entities to use.</div>
      <label>Name <input type="text" .value=${t.name} @input=${e=>this._export={...t,name:e.target.value}} /></label>
      <div class="actions">
        <button class="primary-btn" ?disabled=${!!t.busy} @click=${async()=>{this._export={...t,busy:!0,note:void 0};try{const{file:e,skipped:i}=await async function(t,e,i){const{type:s,...o}=t,n=new Map;ns(o,t=>(!is.test(t)||t.includes("{{")||n.has(t)||n.set(t,`${n.size+1}`),t));const a={},r=[],l={};for(const[t,i]of n)try{const s=await us(t,e??{});if(s.size>31457280)throw new Error("too big");a[i]={name:t.split(/[/?#]/).filter(Boolean).pop(),type:s.type,data:await ps(s)},l[t]=`lc-asset:${i}`}catch{r.push(t)}const c=ns(o,t=>l[t]??t);return{file:{layer_card_design:1,name:i,config:c,slots:hs(o,e),assets:a},skipped:r}}(this._config,this._hass,t.name),s=document.createElement("a");s.href=URL.createObjectURL(new Blob([JSON.stringify(e,null,1)],{type:"application/json"})),s.download=`${t.name.trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"design"}.layercard.json`,s.click(),setTimeout(()=>URL.revokeObjectURL(s.href),5e3);const o=Object.keys(e.assets).length;this._export={name:t.name,note:`Saved ${s.download} with ${o} file${1===o?"":"s"} inside and ${e.slots.length} entit${1===e.slots.length?"y":"ies"} to choose on import.`+(i.length?` Couldn't pack: ${i.join(", ")} (kept as links).`:"")}}catch(e){this._export={name:t.name,note:e.message}}}}>${t.busy?"Packing…":"⤓ Download design file"}</button>
        <button @click=${()=>this._pickDesignFile()}>⤒ Open a design file…</button>
      </div>
      ${t.note?U`<div class="muted">${t.note}</div>`:J}
    </div>`}_renderShareDialog(t,e){const i=e.share,s=e=>this._patchLayer(t,{share:{...i,...e}}),o=we(this._layers).kids.get(t)??[],n=this._layers.map((t,e)=>({x:t,j:e})).filter(({x:e,j:i})=>!(i===t||o.includes(i)||e.folder||e.share||e.adjust||ke(this._layers,t).includes(i))),a=i.arrange??"row",r=t=>{const e=this._layers[t].visibility;if(!e?.length)return{mode:"always",entity:"",state:"on"};const i=e[0];return 1===e.length&&"state"===i.condition&&(i.entity||i.entity_id)?{mode:"entity",entity:String(i.entity??i.entity_id),state:String(i.state??"on")}:{mode:"custom",entity:"",state:""}},l=(t,e,i)=>this._patchLayer(t,{visibility:e?[{condition:"state",entity:e,state:i||"on"}]:void 0});return U`<div class="share-dialog">
      <div class="share-arrange">
        ${[["row","▥ Side by side"],["column","☰ Stacked"],["grid","▦ Grid"],["turns","⟳ Take turns"]].map(([t,e])=>U`<button class="choice ${a===t?"on":""}" @click=${()=>s({arrange:t})}>${e}</button>`)}
      </div>
      <div class="grid2">
        ${"turns"===a?this._range("Each shows for",Number(i.interval??5),1,60,1,"s",t=>s({interval:t})):this._range("Gap",Number(i.gap??8),0,64,1,"px",t=>s({gap:t}))}
        ${"row"===a||"column"===a?U`<label>Line up <select @change=${t=>s({align:t.target.value})}>
              ${[["stretch","Fill"],["start","Start"],["center","Centre"],["end","End"]].map(([t,e])=>U`<option value=${t} ?selected=${(i.align??"stretch")===t}>${e}</option>`)}
            </select></label>`:J}
      </div>
      <div class="muted">Members that are hidden give their space to the others. ${"turns"===a?"Members that are showing take turns.":""}</div>
      <div class="member-list">
        <div class="member head"><span>Member</span><span>Show</span><span>Order</span><span></span></div>
        ${o.map((t,e)=>{const i=this._layers[t],s=r(t);return U`<div class="member">
            <span class="name">${this._kindIcon(i)} ${i.name??i.card?.type??"Layer"}</span>
            <span class="show">
              ${"custom"===s.mode?U`<span class="muted">custom conditions</span> <button @click=${()=>l(t,"","")}>Always</button>`:U`<select @change=${e=>{if("always"===e.target.value)l(t,"","");else{const e=Object.keys(this._hass?.states??{}).find(t=>/^(switch|binary_sensor|light|input_boolean|fan)\./.test(t))??"";l(t,s.entity||e||"binary_sensor.example","on")}}}>
                    <option value="always" ?selected=${"always"===s.mode}>Always</option>
                    <option value="entity" ?selected=${"entity"===s.mode}>When an entity is…</option>
                  </select>
                  ${"entity"===s.mode?U`<input type="text" list="lc-entities" .value=${s.entity} @change=${e=>l(t,e.target.value.trim(),s.state)} />
                        <input type="text" class="small" .value=${s.state} title="State, e.g. on" @change=${e=>l(t,s.entity,e.target.value.trim())} />
                        <span class="muted">${this._hass?.states?.[s.entity]?`now ${this._hass.states[s.entity].state}`:""}</span>`:J}`}
            </span>
            <span>
              <button class="icon" ?disabled=${0===e} title="Earlier" @click=${()=>this._swap(t,o[e-1])}>↑</button>
              <button class="icon" ?disabled=${e===o.length-1} title="Later" @click=${()=>this._swap(t,o[e+1])}>↓</button>
            </span>
            <button class="icon" title="Take out of the shared space" @click=${()=>this._setParent(t,"")}>✕</button>
          </div>`})}
        ${0===o.length?U`<div class="muted">No members yet.</div>`:J}
      </div>
      ${n.length?U`<label>Add a member <select @change=${t=>{const i=Number(t.target.value);i>=0&&this._setParent(i,e.id)}}>
            <option value="-1">Pick a layer…</option>
            ${n.map(({x:t,j:e})=>U`<option value=${e}>${t.name??t.card?.type??`Layer ${e+1}`}</option>`)}
          </select></label>`:J}
      ${this._entityList()}
    </div>`}_useCards(t,e){if(!t.length)return;if(e>=0)return this._patchLayer(e,{card:t[0]}),void this._openModal({kind:"card",index:e});this._multi.length&&this._setMulti([]);const i=this._layers,s=i[this._selected],o=s?.folder?s.id:void 0,n=t.map((t,e)=>{const i=t.entity,s={name:String(i?this._hass?.states?.[i]?.attributes?.friendly_name??i:t.type),card:t,x:10+4*e,y:10+6*e,width:40,height:"auto"};return o&&(s.parent=o),s}),a=[...i,...n];this._setLayers(a),n.length>1&&this._setMulti(n.map((t,e)=>i.length+e)),this._select(a.length-1),this._panel="settings",1===n.length?this._openModal({kind:"card",index:a.length-1}):this._openModal(void 0)}_cardPreview(t){const e=JSON.stringify(t),i=this._cp;if(i&&i.type===t.type){if(i.json!==e){i.json=e;try{i.el.setConfig?.(JSON.parse(e))}catch{}}return i.el.hass=this._hass,i.el}const s=document.createElement("div");return s.className="preview-wait",s.textContent="Loading preview…",this._cp={el:s,type:String(t.type),json:e},(async()=>{try{const i=(await window.loadCardHelpers()).createCardElement(JSON.parse(e));i.hass=this._hass,i.preview=!0,i.addEventListener("ll-rebuild",t=>{t.stopPropagation(),this._cp=void 0,this.requestUpdate()}),this._cp?.el===s&&(this._cp={el:i,type:String(t.type),json:e})}catch{s.textContent="No preview for this card"}this.requestUpdate()})(),s}_preview(t){const e=JSON.stringify(t);let i=this._previews.get(e);return i?(i.hass=this._hass,i):(i=document.createElement("div"),i.className="preview-wait",i.textContent="Loading preview…",this._previews.set(e,i),(async()=>{try{const i=(await window.loadCardHelpers()).createCardElement(t);i.hass=this._hass,i.preview=!0,this._previews.set(e,i)}catch{i.textContent="No preview"}this.requestUpdate()})(),i)}_suggestions(t){if(!t.length)return[];const e=this._hass?.states??{},i=t=>e[t]&&isFinite(parseFloat(e[t].state))&&!!e[t].attributes?.unit_of_measurement,s=[];if(1===t.length){const e=t[0],o=e.split(".")[0];s.push({label:"Tile",cards:[{type:"tile",entity:e}]});const n={light:{type:"light",entity:e},climate:{type:"thermostat",entity:e},water_heater:{type:"thermostat",entity:e},humidifier:{type:"humidifier",entity:e},media_player:{type:"media-control",entity:e},camera:{type:"picture-entity",entity:e},weather:{type:"weather-forecast",entity:e,forecast_type:"daily"},alarm_control_panel:{type:"alarm-panel",entity:e},plant:{type:"plant-status",entity:e},todo:{type:"todo-list",entity:e},calendar:{type:"calendar",entities:[e]},person:{type:"entity",entity:e},image:{type:"picture-entity",entity:e}};return n[o]&&s.push({label:String(n[o].type).replace(/-/g," "),cards:[n[o]]}),i(e)&&(s.push({label:"Gauge",cards:[{type:"gauge",entity:e}]}),s.push({label:"Sensor",cards:[{type:"sensor",entity:e,graph:"line"}]}),s.push({label:"History graph",cards:[{type:"history-graph",entities:[e]}]})),["light","switch","input_boolean","fan","script","scene","lock","cover","button","input_button"].includes(o)&&s.push({label:"Button",cards:[{type:"button",entity:e}]}),s.push({label:"Entity",cards:[{type:"entity",entity:e}]}),s}s.push({label:"Entities list",cards:[{type:"entities",entities:t}]}),s.push({label:"Glance",cards:[{type:"glance",entities:t}]}),s.push({label:`A tile for each (${t.length} layers)`,cards:t.map(t=>({type:"tile",entity:t}))});const o=t.filter(i);return o.length&&s.push({label:"History graph",cards:[{type:"history-graph",entities:o}]}),s.push({label:"Tiles in a grid",cards:[{type:"grid",columns:Math.min(4,t.length),square:!1,cards:t.map(t=>({type:"tile",entity:t}))}]}),s}_entityTree(){const t=this._hass,e=`${this._entityIds().length}|${this._areaQuery}`;if(this._treeCache?.key===e&&this._treeCache.regs===t?.entities)return this._treeCache.tree;const i=this._buildTree();return this._treeCache={key:e,tree:i,regs:t?.entities},i}_buildTree(){const t=this._hass??{},e=this._areaQuery.trim().toLowerCase(),i=t.areas??{},s=t.devices??{},o=t.entities??{},n=/^(input_\w+|counter|timer|schedule|template|group|utility_meter|threshold|derivative|min_max)$/,a=new Map,r=(t,e,i,s,o)=>{let n=a.get(t);n||a.set(t,n={id:t,name:e,devices:new Map});let r=n.devices.get(i);r||n.devices.set(i,r={id:i,name:s,ents:[]}),r.ents.push(o)};for(const a of Object.keys(t.states??{}).sort()){const l=o[a];if(l&&(l.hidden||l.hidden_by||l.entity_category))continue;const c=l?.device_id?s[l.device_id]:void 0,d=l?.area_id??c?.area_id,h=d?i[d]:void 0,p=String(t.states[a].attributes?.friendly_name??a),u=c?c.name_by_user||c.name||"Device":"";e&&![a,p,u,h?.name??""].some(t=>t.toLowerCase().includes(e))||(h?r(`area:${d}`,h.name,c?`dev:${l.device_id}`:"dev:-",u||"Other",a):c?r("service"===c.entry_type?"un:services":"un:devices","service"===c.entry_type?"Unassigned: services":"Unassigned: devices",`dev:${l.device_id}`,u,a):n.test(a.split(".")[0])?r("un:helpers","Unassigned: helpers","dev:-","",a):r("un:entities","Unassigned: entities","dev:-","",a))}const l=[...a.values()].map(t=>({id:t.id,name:t.name,devices:[...t.devices.values()].sort((t,e)=>t.name.localeCompare(e.name))}));return l.sort((t,e)=>(t.id.startsWith("un:")?1:0)-(e.id.startsWith("un:")?1:0)||t.name.localeCompare(e.name))}_renderAddDialog(t){const e=this._addTab;return U`<div class="tabs add-tabs">
        <button class=${"entity"===e?"active":""} @click=${()=>this._addTab="entity"}>By entity</button>
        <button class=${"card"===e?"active":""} @click=${()=>this._addTab="card"}>By card</button>
      </div>
      ${"entity"===e?this._renderByEntity(t):this._renderByCard(t)}`}_renderByCard(t){const e=e=>{const i=e.trim();if(!i)return;const s=Object.keys(this._hass?.states??{}),o={type:i};if("custom:layer-card"===i)o.layers=[];else if("markdown"===i)o.content="New layer";else if(["vertical-stack","horizontal-stack","grid"].includes(i))o.cards=[];else if(["tile","entity","button","gauge","sensor","light","thermostat","media-control","picture-entity","weather-forecast"].includes(i)&&s.length){const t={light:"light.",thermostat:"climate.","media-control":"media_player.","weather-forecast":"weather.",gauge:"sensor.",sensor:"sensor.","picture-entity":"camera."};o.entity=s.find(e=>e.startsWith(t[i]??""))??s[0]}else["entities","glance","history-graph"].includes(i)&&s.length&&(o.entities=s.slice(0,3));this._useCards([o],t)};return U`<div class="by-card">
      <div class="quick-grid">${[["tile","Tile"],["entity","Entity"],["entities","Entities"],["button","Button"],["glance","Glance"],["gauge","Gauge"],["sensor","Sensor"],["history-graph","History graph"],["picture","Picture"],["picture-entity","Picture entity"],["markdown","Markdown"],["clock","Clock"],["weather-forecast","Weather"],["thermostat","Thermostat"],["light","Light"],["media-control","Media"],["map","Map"],["iframe","Web page"],["vertical-stack","Vertical stack"],["horizontal-stack","Horizontal stack"],["grid","Grid"],["custom:layer-card","Layer Card"]].map(([t,i])=>U`<button @click=${()=>e(t)}>${i}</button>`)}</div>
      <div class="pair">
        <input type="text" list="lc-custom-types" placeholder="Any card type, e.g. custom:mushroom-template-card" class="type-input"
          @keydown=${t=>"Enter"===t.key&&e(t.target.value)} />
        <datalist id="lc-custom-types">
          ${(window.customCards??[]).map(t=>U`<option value=${`custom:${String(t.type)}`}>${String(t.name??t.type)}</option>`)}
        </datalist>
        <button @click=${t=>e(t.target.parentElement?.querySelector(".type-input")?.value??"")}>Use</button>
      </div>
      ${this._pickerReady&&this.lovelace?U`<hui-card-picker
            .hass=${this._hass}
            .lovelace=${this.lovelace}
            @config-changed=${e=>{e.stopPropagation(),e.detail?.config&&this._useCards([e.detail.config],t)}}
          ></hui-card-picker>`:U`<div class="muted">Home Assistant's card gallery isn't available here; pick a type above.</div>`}
    </div>`}_renderByEntity(t){return customElements.get("hui-suggestion-picker")?U`<hui-suggestion-picker
        class="ha-suggest"
        .hass=${this._hass}
        @suggestion-picked=${e=>{e.stopPropagation(),e.detail?.config&&this._useCards([e.detail.config],t)}}
        @browse-cards=${t=>{t.stopPropagation(),this._addTab="card"}}
      ></hui-suggestion-picker>`:this._renderOwnByEntity(t)}_renderOwnByEntity(t){const e=this._entityTree(),i=this._hass?.states??{},s=this._picked[0],o=t=>{const e=new Set(this._open);e.has(t)?e.delete(t):e.add(t),this._open=e},n=!!this._areaQuery.trim(),a=s?this._suggestions([s]):[],r=t=>customElements.get("state-badge")?U`<state-badge .hass=${this._hass} .stateObj=${i[t]}></state-badge>`:U`<span class="dot"></span>`,l=t=>String(i[t]?.attributes?.friendly_name??t);return U`<div class="by-entity">
      <div class="ent-side">
        <input type="search" class="ent-search" placeholder="Search entities" .value=${this._areaQuery}
          @input=${t=>this._areaQuery=t.target.value} />
        <div class="ent-tree">
          ${0===e.length?U`<div class="muted pad">No entities found.</div>`:J}
          ${e.map(t=>{const e=n||this._open.has(t.id),i=t.devices.reduce((t,e)=>t+e.ents.length,0);return U`<div class="area">
              <button class="tree-row area-head" @click=${()=>o(t.id)}>
                <span class="chev ${e?"open":""}">›</span><span class="tname">${t.name}</span><span class="count">${i}</span>
              </button>
              ${e?t.devices.map(e=>{const i="dev:-"===e.id,a=n||i||this._open.has(`${t.id}|${e.id}`);return U`${i?J:U`<button class="tree-row dev-head" @click=${()=>o(`${t.id}|${e.id}`)}>
                            <span class="chev ${a?"open":""}">›</span><span class="tname">${e.name}</span><span class="count">${e.ents.length}</span>
                          </button>`}
                      ${a?e.ents.map(t=>U`<button class="tree-row ent ${i?"flat":""} ${s===t?"sel":""}" @click=${()=>this._picked=[t]}>
                              ${r(t)}<span class="ent-text"><span class="tname">${l(t)}</span><span class="ent-id">${t}</span></span>
                            </button>`):J}`}):J}
            </div>`})}
        </div>
      </div>
      <div class="suggest">
        ${s?U`<div class="picked">${r(s)}<div class="ent-text"><b>${l(s)}</b><span class="ent-id">${s}</span></div>
                <button class="link" @click=${()=>this._picked=[]}>✕</button></div>
              <div class="sec-title">Suggested cards</div>
              <div class="sugg-grid">
                ${a.map(e=>U`<button class="sugg" @click=${()=>this._useCards(e.cards,t)}>
                    <div class="sugg-preview">${this._preview(e.cards[0])}</div>
                    <div class="sugg-label">${e.label}</div>
                  </button>`)}
              </div>
              <div class="browse">Didn't find the card you want? <button class="link" @click=${()=>this._addTab="card"}>Browse all cards</button></div>`:U`<div class="empty-sugg">
              <h3>Pick an entity</h3>
              <div class="muted">Choose an entity on the left to see cards that suit it.</div>
              <button class="link" @click=${()=>this._addTab="card"}>Browse all cards</button>
            </div>`}
      </div>
    </div>`}_swap(t,e){const i=[...this._layers];[i[t],i[e]]=[i[e],i[t]],this._setLayers(i)}_renderOverride(t,e,i,s){const o=o=>{const n=[...e.overrides??[]];null===o?n.splice(s,1):n[s]={...i,...o},this._patchLayer(t,{overrides:n.length?n:void 0})};return U`<div class="override">
      <div class="override-head">
        <strong>Rule ${s+1}</strong>
        <button class="danger" @click=${()=>o(null)}>Remove</button>
      </div>
      <div class="muted">When</div>
      ${this._conditionsEditor(i.conditions??[],t=>o({conditions:t}))}
      <div class="muted">Set (YAML), e.g. opacity, blur, rotation, x, background</div>
      ${this._yaml(i.set??{},t=>o({set:t??{}}))}
    </div>`}_conditionsEditor(t,e){return customElements.get("ha-card-conditions-editor")?U`<ha-card-conditions-editor
        .hass=${this._hass}
        .conditions=${t}
        @value-changed=${t=>{t.stopPropagation(),e(t.detail.value)}}
      ></ha-card-conditions-editor>`:this._yaml(t,t=>e(Array.isArray(t)?t:[]))}_yaml(t,e){return customElements.get("ha-yaml-editor")?U`<ha-yaml-editor
        .hass=${this._hass}
        .defaultValue=${t}
        @value-changed=${t=>{t.stopPropagation(),!1!==t.detail.isValid&&e(t.detail.value)}}
      ></ha-yaml-editor>`:U`<textarea
      .value=${JSON.stringify(t,null,2)}
      @change=${t=>{try{e(JSON.parse(t.target.value))}catch{}}}
    ></textarea>`}_renderCardEditor(t,e){return this._haReady?U`<hui-card-element-editor
        .hass=${this._hass}
        .lovelace=${this.lovelace}
        .value=${e.card}
        @config-changed=${e=>{e.stopPropagation(),e.detail?.config&&this._patchLayer(t,{card:e.detail.config})}}
        @GUImode-changed=${$s}
      ></hui-card-element-editor>`:U`<div class="muted">Home Assistant's card editor isn't available here, so edit this layer's card as YAML.</div>
      ${this._yaml(e.card,e=>e&&"object"==typeof e&&e.type&&this._patchLayer(t,{card:e}))}`}_renderPicker(t){const e=e=>{const i=e.trim();if(!i)return;const s="custom:layer-card"===i?{type:i,layers:[]}:{type:i};this._patchLayer(t,{card:s}),this._panel="card"};return U`
      <div class="quick">
        <div class="muted">Pick a card type, or type any card's type (custom cards start with custom:)</div>
        <div class="row">
          ${["tile","entity","button","picture","picture-entity","markdown","clock","weather-forecast","gauge","sensor"].map(t=>U`<button @click=${()=>e(t)}>${t}</button>`)}
        </div>
        <div class="pair">
          <input type="text" list="lc-custom-types" placeholder="e.g. custom:mushroom-template-card"
            @keydown=${t=>"Enter"===t.key&&e(t.target.value)} />
          <datalist id="lc-custom-types">
            ${(window.customCards??[]).map(t=>U`<option value=${`custom:${String(t.type)}`}>${String(t.name??t.type)}</option>`)}
          </datalist>
          <button @click=${t=>e(t.target.previousElementSibling?.previousElementSibling?.value??"")}>Use</button>
        </div>
      </div>
      ${this._pickerReady&&this.lovelace?U`<hui-card-picker
            .hass=${this._hass}
            .lovelace=${this.lovelace}
            @config-changed=${e=>{e.stopPropagation(),e.detail?.config&&(this._patchLayer(t,{card:e.detail.config}),this._panel="card")}}
          ></hui-card-picker>`:J}
    `}}ws.properties={hass:{attribute:!1},lovelace:{attribute:!1},workspace:{type:Boolean,reflect:!0},_picEntity:{state:!0},_config:{state:!0},_selected:{state:!0},_multi:{state:!0},_note:{state:!0},_addMenu:{state:!0},_panel:{state:!0},_pops:{state:!0},_popTop:{state:!0},_haReady:{state:!0},_pickerReady:{state:!0},_dashWidth:{state:!0},_widthMode:{state:!0},_customWidth:{state:!0},_measured:{state:!0},_fxMenu:{state:!0},_fxOpen:{state:!0},_menu:{state:!0},_modal:{state:!0},_addTab:{state:!0},_areaQuery:{state:!0},_picked:{state:!0},_open:{state:!0}},ws.STYLE_KEYS=["opacity","background","background_gradient","background_image","color","tint","effects","shadow","blur","backdrop_blur","blend_mode","radius","mask","transition","animation"],ws.SECTIONS={position:"Position and size",transform:"Transform",motion:"Motion",effects:"Effects",visibility:"Visibility conditions",overrides:"Conditional overrides"},ws.styles=n`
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
    input[type="text"],
    input[type="number"],
    select,
    textarea {
      font: inherit;
      font-size: 13px;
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
  `,customElements.get("layer-card-editor")||customElements.define("layer-card-editor",ws);const ks=["nw","n","ne","e","se","s","sw","w"];class Ss extends ct{constructor(){super(...arguments),this.layers=[],this.rects=[],this.W=0,this.H=0,this.scale=1,this.selected=-1,this.multi=[],this.grid=0,this.rulers=!1,this.mode="move",this._removing=-1,this._guides={x:[],y:[]},this._move=t=>{if(this._op&&t.pointerId===this._op.id)return void this._op.move(t);const e=this._drag;if(!e||t.pointerId!==e.pointerId)return;const i=this.scale||1,s=(t.clientX-e.startX)/i,o=(t.clientY-e.startY)/i,n=e.rect,a=e.layer,{W:r,H:l}=this,c={},d=12;if("move"===e.mode){let d=n.left+s,h=n.top+o;const p=t.ctrlKey||t.metaKey;if(this.grid>0&&!p){const t=this.grid;d=Math.round(d/t)*t,h=Math.round(h/t)*t,this._guides={x:[],y:[]}}else if(p)this._guides={x:[],y:[]};else{const t=[0,r/2,r],s=[0,l/2,l],o=new Set([e.index,...e.others.map(t=>t.index)]);this.rects.forEach((e,i)=>{!o.has(i)&&e.width&&(t.push(e.left,e.left+e.width/2,e.left+e.width),s.push(e.top,e.top+e.height/2,e.top+e.height))});const a=function(t,e,i,s){const o=(t,e)=>{let i,o=0,n=s+1;for(const s of t)for(const t of e){const e=Math.abs(t-s);e<n&&(n=e,o=t-s,i=t)}return n<=s?{delta:o,guide:i}:{delta:0,guide:void 0}},n=o([t.left,t.left+t.width/2,t.left+t.width],e),a=o([t.top,t.top+t.height/2,t.top+t.height],i);return{left:t.left+n.delta,top:t.top+a.delta,guidesX:void 0===n.guide?[]:[n.guide],guidesY:void 0===a.guide?[]:[a.guide]}}({left:d,top:h,width:n.width,height:n.height},t,s,6/i);d=a.left,h=a.top,this._guides={x:a.guidesX,y:a.guidesY}}c.x=de(d,r,a.x),c.y=de(h,l,a.y),this._readout={left:d,top:h+n.height,text:`x ${Math.round(d)}  y ${Math.round(h)} px`};const u=d-n.left,g=h-n.top,f=e.others.map(t=>({index:t.index,patch:this._strip(t.index,{x:de(t.rect.left+u,r,t.layer.x),y:de(t.rect.top+g,l,t.layer.y)})}));return void this._emit("lc-patch",{index:e.index,patch:c,commit:!1,more:f})}if("rotate"===e.mode){const e=this.renderRoot.querySelector(".overlay").getBoundingClientRect(),s=e.left+(n.left+n.width/2)*i,o=e.top+(n.top+n.height/2)*i;c.rotation=function(t,e,i,s,o){let n=180*Math.atan2(s-e,i-t)/Math.PI+90;return n>180&&(n-=360),o&&(n=Math.round(n/o)*o),Math.round(n)}(s,o,t.clientX,t.clientY,t.shiftKey?15:void 0),this._readout={left:n.left,top:n.top+n.height,text:`${Math.round(Number(c.rotation))}°`}}else{let{left:i,top:h,width:p,height:u}=n;const g=Number(a.rotation??0)*Math.PI/180,f=Math.cos(g),m=Math.sin(g),y=g?s*f+o*m:s,b=g?-s*m+o*f:o;if(e.mode.includes("e")&&(p=Math.max(d,n.width+y)),e.mode.includes("s")&&(u=Math.max(d,n.height+b)),e.mode.includes("w")&&(p=Math.max(d,n.width-y),i=n.left+n.width-p),e.mode.includes("n")&&(u=Math.max(d,n.height-b),h=n.top+n.height-u),t.altKey&&(e.mode.includes("e")&&(p=Math.max(d,n.width+2*y)),e.mode.includes("w")&&(p=Math.max(d,n.width-2*y)),e.mode.includes("s")&&(u=Math.max(d,n.height+2*b)),e.mode.includes("n")&&(u=Math.max(d,n.height-2*b))),this.grid>0&&!t.ctrlKey&&!t.metaKey&&!t.altKey&&!t.shiftKey&&!g){const t=this.grid,s=e=>Math.round(e/t)*t;if(e.mode.includes("e")&&(p=Math.max(d,s(i+p)-i)),e.mode.includes("s")&&(u=Math.max(d,s(h+u)-h)),e.mode.includes("w")){const t=n.left+n.width;i=s(i),p=Math.max(d,t-i)}if(e.mode.includes("n")){const t=n.top+n.height;h=s(h),u=Math.max(d,t-h)}}if(t.shiftKey&&2===e.mode.length&&n.height>0){const t=n.width/n.height;p/u>t?p=u*t:u=p/t,e.mode.includes("w")&&(i=n.left+n.width-p),e.mode.includes("n")&&(h=n.top+n.height-u)}if(t.altKey&&(i=n.left+(n.width-p)/2,h=n.top+(n.height-u)/2),g){const t=i+p/2-(n.left+n.width/2),e=h+u/2-(n.top+n.height/2);i=n.left+n.width/2+t*f-e*m-p/2,h=n.top+n.height/2+t*m+e*f-u/2}if(this._readout={left:i,top:h+u,text:`${Math.round(p)} × ${Math.round(u)} px`},i!==n.left&&(c.x=de(i,r,a.x)),h!==n.top&&(c.y=de(h,l,a.y)),p!==n.width&&(c.width=de(p,r,a.width??"100%")),u!==n.height){const t=le(a.height,"auto");c.height=de(u,l,a.height,"auto"===t?"px":t)}}this._emit("lc-patch",{index:e.index,patch:c,commit:!1})},this._up=t=>{if(this._op&&t.pointerId===this._op.id){const t=this._op;return this._op=void 0,this._readout=void 0,void t.end()}const e=this._drag;e&&t.pointerId===e.pointerId&&(this._drag=void 0,this._guides={x:[],y:[]},this._readout=void 0,this._emit("lc-patch",{index:e.index,patch:{},commit:!0,more:e.others.map(t=>({index:t.index,patch:{}}))}))},this._key=t=>{const e=this.selected,i=this.layers[e];if(!i||i.locked)return;const s=t.shiftKey?10:1,o=(t,e)=>{if("px"===le(t))return`${Math.round(parseFloat(String(t))+e)}px`;const i="number"==typeof t?t:parseFloat(String(t??0))||0,s=Number((i+e).toFixed(1));return"string"==typeof t?`${s}%`:s},n={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[t.key];if(!n)return;t.preventDefault(),t.stopPropagation();const a=t=>n[0]?{x:o(t.x,n[0]*s)}:{y:o(t.y,n[1]*s)},r=this.multi.filter(t=>t!==e&&this.layers[t]&&!this.layers[t].locked).map(t=>({index:t,patch:this._strip(t,a(this.layers[t]))}));this._emit("lc-patch",{index:e,patch:a(i),commit:!0,more:r})}}_emit(t,e){if("lc-patch"===t){const t=e,i=this.layers[t.index]?._bound;if(i?.length){const s={...t.patch};for(const t of i)delete s[t];e={...t,patch:s}}}this.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}_select(t){t!==this.selected&&(this.selected=t,this._emit("lc-select",t))}_setMulti(t){const e=t.length>1?[...new Set(t)].sort((t,e)=>t-e):[];JSON.stringify(e)!==JSON.stringify(this.multi)&&(this.multi=e,this._emit("lc-multi",e))}_under(t,e){const i=this.renderRoot,s=i.elementsFromPoint?.(t,e)??[],o=[];for(const t of s){const e=t.classList?.contains("box")?Number(t.dataset.i):NaN;Number.isInteger(e)&&!o.includes(e)&&o.push(e)}return o.sort((t,e)=>e-t)}_start(t,e,i){if(t.stopPropagation(),t.preventDefault(),"move"===i&&t.altKey&&!t.shiftKey&&!t.ctrlKey&&!t.metaKey){const i=this._under(t.clientX,t.clientY);if(i.length>1){const t=i.indexOf(this.selected);e=i[t<0?0:(t+1)%i.length]}}if("move"===i&&(t.shiftKey||t.ctrlKey||t.metaKey)){const t=this.multi.length?this.multi:this.selected>=0?[this.selected]:[],i=t.includes(e)?t.filter(t=>t!==e):[...t,e];return this._setMulti(i),void this._select(i.includes(e)?e:i[i.length-1]??-1)}if("move"===i&&!this.multi.includes(e)){const i=this.layers[e]?.group;this._setMulti(i&&!t.altKey?this.layers.flatMap((t,e)=>t.group===i?[e]:[]):[])}this._select(e),this.renderRoot.querySelector(".overlay")?.focus();const s=this.layers[e];if(!s||s.locked)return;this.renderRoot.querySelector(".overlay").setPointerCapture(t.pointerId);const o="move"===i?this.multi.filter(t=>t!==e&&this.layers[t]&&!this.layers[t].locked&&this.rects[t]?.width).map(t=>({index:t,rect:{...this.rects[t]},layer:{...this.layers[t]}})):[];this._drag={index:e,mode:i,startX:t.clientX,startY:t.clientY,rect:{...this.rects[e]},layer:{...s},pointerId:t.pointerId,others:o}}_strip(t,e){const i=this.layers[t]?._bound;if(!i?.length)return e;const s={...e};for(const t of i)delete s[t];return s}_local(t,e){const i=this.scale||1,s=this.renderRoot.querySelector(".overlay").getBoundingClientRect(),o=-1===e?{left:0,top:0,width:this.W,height:this.H}:this.rects[e],n=(t.clientX-s.left)/i-(o.left+o.width/2),a=(t.clientY-s.top)/i-(o.top+o.height/2),r=Number(this.layers[e]?.rotation??0)*Math.PI/180,l=Math.cos(r),c=Math.sin(r);return[n*l+a*c,-n*c+a*l]}_beginOp(t,e,i,s){t.stopPropagation(),t.preventDefault();this.renderRoot.querySelector(".overlay").setPointerCapture(t.pointerId),this._op={id:t.pointerId,move:t=>{const s=i(this._local(t,e),t);s&&this._emit("lc-patch",{index:e,patch:s,commit:!1})},end:()=>{const t=s?.()??{};this._emit("lc-patch",{index:e,patch:t,commit:!0})}}}_skewTan(t){const e=t=>Math.tan((Number(t)||0)*Math.PI/180);return[e(t.skew_x),e(t.skew_y)]}_renderTransform(t,e,i){const s=i.width,o=i.height,n=(e.warp??[]).map(t=>Number(t)||0),[a,r]=this._skewTan(e),l=(t,e)=>[t+a*e+s/2,r*t+e+o/2],c=[[-s/2,-o/2],[s/2,-o/2],[s/2,o/2],[-s/2,o/2]].map(([t,e],i)=>l(t+(n[2*i]??0)/100*s,e+(n[2*i+1]??0)/100*o)),d=[["n",0,-o/2],["e",s/2,0],["s",0,o/2],["w",-s/2,0]],h=(e,l)=>{const c=this._local(e,t),d=[...Array(8)].map((t,e)=>n[e]??0),h=1-a*r||1;this._beginOp(e,t,([t,e])=>{const n=t-c[0],p=e-c[1],u=(n-a*p)/h,g=(p-r*n)/h,f=[...d];return f[2*l]=Math.round(10*(d[2*l]+u/s*100))/10,f[2*l+1]=Math.round(10*(d[2*l+1]+g/o*100))/10,this._readout={left:i.left,top:i.top+i.height,text:"Perspective: drag corners · Enter to finish"},{warp:f}})},p=(n,l)=>{const c=this._local(n,t);this._beginOp(n,t,([t,n],d)=>{const h=t-c[0],p=n-c[1],u=t=>{let e=180*Math.atan(t)/Math.PI;return d.shiftKey&&(e=15*Math.round(e/15)),Math.max(-70,Math.min(70,Math.round(10*e)/10))};let g;return g="n"===l?{skew_x:u(a-h/(o/2))}:"s"===l?{skew_x:u(a+h/(o/2))}:"e"===l?{skew_y:u(r+p/(s/2))}:{skew_y:u(r-p/(s/2))},this._readout={left:i.left,top:i.top+i.height,text:`Slant ${g.skew_x??e.skew_x??0}° × ${g.skew_y??e.skew_y??0}°`},g})};return U`<svg class="tx-outline" width=${s} height=${o}><polygon points=${c.map(t=>t.join(",")).join(" ")}></polygon></svg>
      ${c.map(([t,e],i)=>U`<span class="txh corner" style="left:${t}px;top:${e}px" title="Drag for perspective" @pointerdown=${t=>h(t,i)}></span>`)}
      ${d.map(([t,e,i])=>{const[s,o]=l(e,i);return U`<span class="txh slant ${t}" style="left:${s}px;top:${o}px" title="Drag to slant" @pointerdown=${e=>p(e,t)}></span>`})}`}_renderCrop(t,e,i){const s={top:0,right:0,bottom:0,left:0,...e.crop??{}},o=i.width,n=i.height,a=(e,a)=>{const r=this._local(e,t),l={...s};this._beginOp(e,t,([t,e])=>{const s=(t-r[0])/o*100,c=(e-r[1])/n*100,d={...l},h=(t,e)=>Math.round(10*Math.max(0,Math.min(e,t)))/10;return"top"===a&&(d.top=h(l.top+c,99-l.bottom)),"bottom"===a&&(d.bottom=h(l.bottom-c,99-l.top)),"left"===a&&(d.left=h(l.left+s,99-l.right)),"right"===a&&(d.right=h(l.right-s,99-l.left)),this._readout={left:i.left,top:i.top+i.height,text:`Crop ${d.top}% ${d.right}% ${d.bottom}% ${d.left}%`},{crop:d}})},r=s.left/100*o,l=s.top/100*n,c=o-s.right/100*o,d=n-s.bottom/100*n;return U`<div class="dim" style="left:0;top:0;width:${o}px;height:${l}px"></div>
      <div class="dim" style="left:0;top:${d}px;width:${o}px;height:${n-d}px"></div>
      <div class="dim" style="left:0;top:${l}px;width:${r}px;height:${d-l}px"></div>
      <div class="dim" style="left:${c}px;top:${l}px;width:${o-c}px;height:${d-l}px"></div>
      <div class="crop-frame" style="left:${r}px;top:${l}px;width:${c-r}px;height:${d-l}px"></div>
      <span class="croph h" style="left:${(r+c)/2}px;top:${l}px" @pointerdown=${t=>a(t,"top")}></span>
      <span class="croph h" style="left:${(r+c)/2}px;top:${d}px" @pointerdown=${t=>a(t,"bottom")}></span>
      <span class="croph v" style="left:${r}px;top:${(l+d)/2}px" @pointerdown=${t=>a(t,"left")}></span>
      <span class="croph v" style="left:${c}px;top:${(l+d)/2}px" @pointerdown=${t=>a(t,"right")}></span>`}_gradTarget(t){const e=this.gradEdit.key;if("card"===e)return{g:this.cardGradient,send:t=>({background_gradient:t})};if(!t)return{send:()=>({})};if("shape"===e)return{g:t.shape?.gradient,send:e=>({shape:{...t.shape,gradient:e}})};if(e.startsWith("fx:")){const i=Number(e.slice(3)),s=It(t),o=s[i];return o&&"gradient_overlay"===o.type?{g:Mt(o),send:t=>({effects:s.map((e,s)=>s===i?{...e,gradient:t}:e)})}:{send:()=>({})}}return{g:t.background_gradient,send:t=>({background_gradient:t})}}_renderGradient(t,e,i){const{g:s,send:o}=this._gradTarget(e);if(!s||(s.colors??[]).length<1)return J;const n=i.width,a=i.height,r=s.colors.length,l=s.colors.map((t,e)=>"number"==typeof s.stops?.[e]?s.stops[e]:r>1?e/(r-1)*100:0),c=(t,e)=>{const i=t.map((t,e)=>e).sort((t,i)=>e[t]-e[i]);return{colors:i.map(e=>t[e]),stops:i.map(t=>e[t])}};let d,h;const p="conic"===s.type,u="radial"===s.type;let g=0,f=0,m=0,y=0;const b=Math.max(12,.35*Math.min(n,a)),v=Number(s.angle??(p?0:180));if(p)h=t=>{const e=(v+3.6*t-90)*Math.PI/180;return[n/2+b*Math.cos(e),a/2+b*Math.sin(e)]},d=([t,e])=>{const i=(180*Math.atan2(t,-e)/Math.PI-v+720)%360;return{pos:Math.round(i/3.6*10)/10,dist:Math.abs(Math.hypot(t,e)-b)}};else{if(u)m=Math.sqrt(n*n+a*a)/2;else{const t=v*Math.PI/180,e=Math.abs(n*Math.sin(t))+Math.abs(a*Math.cos(t));m=Math.sin(t)*e/2,y=-Math.cos(t)*e/2,g=-m,f=-y}h=t=>[g+(m-g)*t/100+n/2,f+(y-f)*t/100+a/2],d=([t,e])=>{const i=m-g,s=y-f,o=((t-g)*i+(e-f)*s)/(i*i+s*s||1),n=Math.abs((t-g)*s-(e-f)*i)/Math.sqrt(i*i+s*s||1);return{pos:Math.round(10*Math.max(0,Math.min(100,100*o)))/10,dist:n}}}const _=(e,n)=>{this._beginOp(e,t,([t,e],a)=>{const r="end"===n?t:-t,l="end"===n?e:-e;let c=(180*Math.atan2(r,-l)/Math.PI+360)%360;return c=a.shiftKey?15*Math.round(c/15):Math.round(c),this._readout={left:i.left,top:i.top+i.height,text:`Angle ${c}°`},o({...s,angle:c})})},$=(e,n,a,r)=>{let l={colors:a,stops:r};const h=40/(this.scale||1);this._beginOp(e,t,t=>{const{pos:e,dist:a}=d(t),r=[...l.stops];return r[n]=e,l={colors:l.colors,stops:r},this._removing=a>h&&l.colors.length>2?n:-1,this._readout={left:i.left,top:i.top+i.height,text:this._removing>=0?"Let go to remove this colour":`${e}%`},o({...s,colors:l.colors,stops:r})},()=>{let t=l.colors,e=l.stops;return this._removing===n&&(t=t.filter((t,e)=>e!==n),e=e.filter((t,e)=>e!==n)),this._removing=-1,o({...s,...c(t,e)})})},x=e=>{const{pos:i}=d(this._local(e,t));let n=0;l.forEach((t,e)=>{Math.abs(t-i)<Math.abs(l[n]-i)&&(n=e)});const a=[...s.colors,s.colors[n]],r=[...l,i];$(e,a.length-1,a,r),this._emit("lc-patch",{index:t,patch:o({...s,colors:a,stops:r}),commit:!1})},w=s.colors.map((t,e)=>{const[i,o]=h(l[e]);return U`<span class="gstop ${this._removing===e?"removing":""}" title="Drag along the ${p?"ring":"line"}; drag away to remove"
        style="left:${i}px;top:${o}px;background:${t}" @pointerdown=${t=>$(t,e,[...s.colors],[...l])}></span>`}),k=18/(this.scale||1);if(p){const t=(v-90)*Math.PI/180,e=n/2+(b+k)*Math.cos(t),i=a/2+(b+k)*Math.sin(t);return U`<svg class="grad-line" width=${n} height=${a}>
          <circle cx=${n/2} cy=${a/2} r=${b} class="shadow"></circle>
          <circle cx=${n/2} cy=${a/2} r=${b}></circle>
          <line x1=${n/2} y1=${a/2} x2=${e} y2=${i}></line>
          <circle cx=${n/2} cy=${a/2} r=${b} class="hit" @pointerdown=${x}><title>Click to add a colour</title></circle>
        </svg>
        <span class="gend" title="Drag to turn the gradient" style="left:${e}px;top:${i}px" @pointerdown=${t=>_(t,"end")}></span>
        ${w}`}const[S,M]=h(0),[E,C]=h(100),L=Math.hypot(E-S,C-M)||1,A=(E-S)/L,N=(C-M)/L;return U`<svg class="grad-line" width=${n} height=${a}>
        <line x1=${S} y1=${M} x2=${E} y2=${C} class="shadow"></line>
        <line x1=${S} y1=${M} x2=${E} y2=${C}></line>
        <line x1=${S} y1=${M} x2=${E} y2=${C} class="hit" @pointerdown=${x}><title>Click to add a colour</title></line>
      </svg>
      ${u?J:U`<span class="gend" title="Drag to turn the gradient" style="left:${S-A*k}px;top:${M-N*k}px" @pointerdown=${t=>_(t,"start")}></span>
        <span class="gend" title="Drag to turn the gradient" style="left:${E+A*k}px;top:${C+N*k}px" @pointerdown=${t=>_(t,"end")}></span>`}
      ${w}`}_renderRulers(){const t=this.scale||1,e=[10,25,50,100,200,250,500].find(e=>e*t>=45)??1e3,i=[];for(let t=0;t<=this.W;t+=e)i.push(t);const s=[];for(let t=0;t<=this.H;t+=e)s.push(t);const o=this.rects[this.selected];return U`<div class="ruler top">
        ${i.map(t=>U`<span class="tick" style="left:${t}px"><i>${t}</i></span>`)}
        ${o?U`<span class="mark" style="left:${o.left}px;width:${o.width}px"></span>`:J}
      </div>
      <div class="ruler left">
        ${s.map(t=>U`<span class="tick" style="top:${t}px"><i>${t}</i></span>`)}
        ${o?U`<span class="mark" style="top:${o.top}px;height:${o.height}px"></span>`:J}
      </div>`}render(){const t=1/(this.scale||1);return U`<div
      class="overlay"
      tabindex="0"
      style="width:${this.W}px;height:${this.H}px;--inv:${t}"
      @pointermove=${this._move}
      @pointerup=${this._up}
      @pointercancel=${this._up}
      @keydown=${this._key}
      @pointerdown=${t=>{2!==t.button&&(this._setMulti([]),this._select(-1))}}
      @contextmenu=${t=>{t.preventDefault(),this._emit("lc-context",{index:-1,x:t.clientX,y:t.clientY,under:this._under(t.clientX,t.clientY)})}}
    >
      ${this.layers.map((t,e)=>{const i=this.rects[e];if(!i||!i.width)return J;const s=e===this.selected;return!t.folder||s&&"transform"===this.mode?!s&&"transform"===this.mode&&this.layers[this.selected]?.folder?J:U`<div
          class="box ${s?"selected":""} ${this.multi.includes(e)?"multi":""} ${t.locked?"locked":""}"
          data-i=${e}
          style="left:${i.left}px;top:${i.top}px;width:${i.width}px;height:${i.height}px;z-index:${t.folder?1e4:s?9e3:e+1};transform:rotate(${Number(t.rotation??0)}deg)"
          title=${t.name??t.card?.type??t.shape?.type??(t.text?"Text":t.adjust?"Adjustment":"Layer")}
          @pointerdown=${t=>2!==t.button&&this._start(t,e,"move")}
          @contextmenu=${t=>{t.preventDefault(),t.stopPropagation(),this.multi.includes(e)||(this._setMulti([]),this._select(e)),this._emit("lc-context",{index:e,x:t.clientX,y:t.clientY,under:this._under(t.clientX,t.clientY)})}}
        >
          ${t.share?U`<button class="gear" title="Shared space options" @pointerdown=${t=>t.stopPropagation()}
                @click=${t=>{t.stopPropagation(),this._emit("lc-share",e)}}>⚙</button>`:J}
          ${s&&!t.locked&&"transform"===this.mode?this._renderTransform(e,t,i):J}
          ${s&&!t.locked&&"crop"===this.mode?this._renderCrop(e,t,i):J}
          ${s&&!t.locked&&"move"===this.mode&&this.gradEdit?.index===e?this._renderGradient(e,t,i):J}
          ${s&&!t.locked&&"move"===this.mode?U`${ks.map(t=>U`<span class="handle ${t}" @pointerdown=${i=>this._start(i,e,t)}></span>`)}${t._bound?.includes("rotation")?J:U`<span class="rotate" @pointerdown=${t=>this._start(t,e,"rotate")}></span>`}`:J}
          ${s?U`<span class="tag">${t.name??t.card?.type??t.shape?.type}</span>`:J}
        </div>`:J})}
      ${-1===this.gradEdit?.index&&"move"===this.mode&&this.W&&this.H?U`<div class="card-grad" style="width:${this.W}px;height:${this.H}px">${this._renderGradient(-1,void 0,{left:0,top:0,width:this.W,height:this.H})}</div>`:J}
      ${this.grid>0?U`<div class="grid" style="background-size:${this.grid}px ${this.grid}px"></div>`:J}
      ${this.rulers?this._renderRulers():J}
      ${this._readout?U`<div class="readout" style="left:${this._readout.left}px;top:${this._readout.top}px">${this._readout.text}</div>`:J}
      ${this._guides.x.map(t=>U`<div class="guide v" style="left:${t}px"></div>`)}
      ${this._guides.y.map(t=>U`<div class="guide h" style="top:${t}px"></div>`)}
    </div>`}}Ss.properties={layers:{attribute:!1},rects:{attribute:!1},W:{type:Number},H:{type:Number},scale:{type:Number},selected:{type:Number},multi:{attribute:!1},grid:{type:Number},rulers:{type:Boolean},mode:{},gradEdit:{attribute:!1},cardGradient:{attribute:!1},_removing:{state:!0},_readout:{state:!0},_guides:{state:!0}},Ss.styles=n`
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
  `,customElements.get("layer-card-overlay")||customElements.define("layer-card-overlay",Ss);class Ms extends ct{constructor(){super(...arguments),this.url="",this.fit="cover no-repeat",this.position="center",this.under="transparent",this._shown="",this._next="",this._fading=!1,this._loading=""}willUpdate(t){if(!t.has("url")||this.url===this._shown||this.url===this._loading)return;if(!this._shown)return void(this._shown=this.url);const e=this.url;this._loading=e;const i=new Image,s=()=>{this._loading===e&&(this._loading="",this._next=e,this._fading=!1,requestAnimationFrame(()=>requestAnimationFrame(()=>this._fading=!0)),window.setTimeout(()=>{this._next===e&&(this._shown=e,this._next="",this._fading=!1)},1100))};i.onload=s,i.onerror=s,i.src=e}_bg(t){return`background: url("${t.replace(/"/g,"%22")}") ${this.position} / ${this.fit}, ${this.under}`}render(){return U`<div class="pic" style=${this._bg(this._shown)}></div>
      ${this._next?U`<div class="pic next ${this._fading?"in":""}" style=${this._bg(this._next)}></div>`:""}`}}Ms.properties={url:{},fit:{},position:{},under:{},_shown:{state:!0},_next:{state:!0},_fading:{state:!0}},Ms.styles=n`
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
  `,customElements.get("layer-card-bg")||customElements.define("layer-card-bg",Ms);let Es,Cs=!1,Ls=0;const As=Element.prototype.getBoundingClientRect,Ns=Element.prototype.getClientRects;function Ts(t,e){const i=t.map(t=>t.style.getPropertyValue("transform")),s=t.map(t=>t.style.getPropertyPriority("transform"));Ls++;try{for(const e of t)e.style.setProperty("transform","none","important");return e()}finally{t.forEach((t,e)=>{i[e]?t.style.setProperty("transform",i[e],s[e]):t.style.removeProperty("transform")}),Ls--}}function Ps(t,e){const i=getComputedStyle(t),s=i.transform;if(!s||"none"===s)return new DOMMatrix;const o=new DOMMatrix(s),n=Ts(e,()=>As.call(t)),a=t.offsetWidth?n.width/t.offsetWidth:1,[r,l]=i.transformOrigin.split(" ").map(t=>parseFloat(t)||0),c=n.left+r*a,d=n.top+l*a;return(new DOMMatrix).translate(c,d).scale(a).multiply(o).scale(1/a).translate(-c,-d)}function zs(t,e,i){if(!Es)return;const s=Es.inverse.transformPoint(new DOMPoint(e,i)),o=s.x/(s.w||1),n=s.y/(s.w||1),a=o-e,r=n-i,l=t;for(const[e,i]of[["clientX",o],["clientY",n],["x",o],["y",n],["pageX",l.pageX+a],["pageY",l.pageY+r]])Object.defineProperty(t,e,{value:i,configurable:!0})}function Os(t){if(Es=void 0,t.button>0)return;const e=t.composedPath();if(e.some(t=>t instanceof HTMLElement&&("LAYER-CARD-OVERLAY"===t.tagName||t.classList?.contains("tap"))))return;const i=function(t){const e=[];for(const i of t)i instanceof HTMLElement&&i.classList.contains("tf")&&e.unshift(i);return e}(e);if(!i.length)return;let s=new DOMMatrix;for(const t of i)s=s.multiply(Ps(t,i));s.isIdentity||(Es={chain:i,inverse:s.inverse(),pointerId:t.pointerId},zs(t,t.clientX,t.clientY))}function Rs(t){Es&&("pointerId"in t&&t.pointerId!==Es.pointerId||zs(t,t.clientX,t.clientY))}function Bs(t){if(!Es)return;if("pointerId"in t&&t.pointerId!==Es.pointerId)return;zs(t,t.clientX,t.clientY);const e=Es;setTimeout(()=>{Es===e&&(Es=void 0)},0)}function js(t,e){let i=t;for(;i;){if(e.includes(i))return!0;i=i.assignedSlot??i.parentNode??i.host??null}return!1}const Fs=t=>`url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(t)}")`;const Ds=new Map,Is=new Map;function Ws(t){const e=new Uint8Array(t);let i="";for(let t=0;t<e.length;t+=32768)i+=String.fromCharCode(...e.subarray(t,t+32768));return btoa(i)}async function Us(t){const e=await fetch(`https://fonts.googleapis.com/css2?family=${encodeURIComponent(t).replace(/%20/g,"+")}:wght@400;700&display=swap`).then(e=>e.ok?e:fetch(`https://fonts.googleapis.com/css2?family=${encodeURIComponent(t).replace(/%20/g,"+")}&display=swap`)),i=await e.text(),s=i.split(/(?=\/\*)/).filter(t=>/\/\*\s*latin\s*\*\//.test(t));let o="";for(const t of s.length?s:[i]){const e=/url\((https:[^)]+)\)/.exec(t);if(!e)continue;const i=await(await fetch(e[1])).arrayBuffer();o+=t.replace(e[1],`data:font/woff2;base64,${Ws(i)}`)}return o}const Hs=2;class qs{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}}class Js extends qs{constructor(t){if(super(t),this.it=J,t.type!==Hs)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===J||null==t)return this._t=void 0,this.it=t;if(t===q)return t;if("string"!=typeof t)throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;const e=[t];return e.raw=e,this._t={_$litType$:this.constructor.resultType,strings:e,values:[]}}}Js.directiveName="unsafeHTML",Js.resultType=1;const Gs=(t=>(...e)=>({_$litDirective$:t,values:e}))(Js);function Vs(t){return[`font-size:${Number(t.size??24)}px`,`font-weight:${t.weight??400}`,t.font?`font-family:${t.font}`:"",t.color?`color:${t.color}`:"",`text-align:${t.align??"left"}`,"justify-content:"+("center"===t.align?"center":"right"===t.align?"flex-end":"flex-start"),"align-items:"+("middle"===t.valign?"center":"bottom"===t.valign?"flex-end":"flex-start"),t.line_height?`line-height:${t.line_height}`:"",t.letter_spacing?`letter-spacing:${t.letter_spacing}px`:""].filter(Boolean).join(";")}const Ys="0.20.42";function Ks(t){if(!t||"object"!=typeof t)throw new Error("Invalid configuration");const e=t;if(!Array.isArray(e.layers))throw new Error("layer-card needs a `layers` list");return e.layers.forEach((t,e)=>{if(!t||"object"!=typeof t)throw new Error(`Layer ${e+1} is not an object`);if(t.shape){if("object"!=typeof t.shape||!t.shape.type)throw new Error(`Layer ${e+1}: \`shape\` needs a \`type\``)}else if(t.folder||t.share||t.adjust||t.text||t.picture||t.video||t.control);else if(!t.card||"object"!=typeof t.card||!t.card.type)throw new Error(`Layer ${e+1}${t.name?` (${t.name})`:""} needs a \`card\` with a \`type\`, or a \`shape\``);if(t.overrides&&!Array.isArray(t.overrides))throw new Error(`Layer ${e+1}: \`overrides\` must be a list`);if(t.visibility&&!Array.isArray(t.visibility))throw new Error(`Layer ${e+1}: \`visibility\` must be a list`)}),Fe(e.aspect_ratio),je(e.height),e}let Xs=0;function Zs(t){return!!(Number(t.rotation)||Number(t.skew_x)||Number(t.skew_y)||Array.isArray(t.warp)&&t.warp.some(t=>Number(t)))}class Qs extends ct{constructor(){super(...arguments),this.preview=!1,this.expanded=!1,this._views=[],this._viewKey="",this._slots=[],this._media=[],this._matcher=t=>window.matchMedia(t).matches,this._editing=!1,this._inEditor=!1,this._selected=-1,this._multi=[],this._rects=[],this._scale=1,this._canvasH=0,this._layoutW=0,this._offsetX=0,this._expandBaseW=0,this._offsetY=0,this._zoom=0,this._panX=0,this._panY=0,this._fit=1,this._fxPrefix="lc-fx"+ ++Xs,this._configJson="",this._editorOpen=!1,this._showAll=ae().showAll,this._offscreen=!1,this._onTemplate=()=>{this._config&&this._recompute(!1)},this._onVisibility=()=>this._setOffscreen("hidden"===document.visibilityState||this._outOfView),this._outOfView=!1,this._onVideoBlocked=t=>{t.stopPropagation();const e=!!t.detail?.blocked,i=this.renderRoot;for(const s of t.composedPath())s instanceof HTMLElement&&s.getRootNode()===i&&("LAYER-CARD-VIDEO"===s.tagName||s.classList.contains("layer"))&&s.classList.toggle("lc-raise",e&&!this._editing)},this._onBusSelect=t=>{this._editing&&(this._selected=t.detail)},this._onBusMulti=t=>{this._editing&&(this._multi=t.detail??[])},this._onOverlayMulti=t=>{t.stopPropagation();const e=t.detail;this._multi=e,ae().multi=e,re("multi",e)},this._onBusState=()=>{const t=ae().active>0;if(t!==this._editorOpen&&(this._editorOpen=t,this._config?.layers.some(t=>zi(t))&&this.requestUpdate()),ae().showAll!==this._showAll){this._showAll=ae().showAll;for(const t of this._slots)t.el&&(t.el.preview=this._childPreview());this.expanded&&this._recompute(!0)}if(this.expanded){const t=ae();if(0===t.active)return void Se?.close();if(t.configJson&&t.configJson!==this._configJson)try{this.setConfig(JSON.parse(t.configJson))}catch{}}this._checkEditing(),this._editing&&(this._measureEdit(),this.requestUpdate())},this._layout=()=>{const t=this._config;if(!t)return;const e=this._design(),i=this.clientWidth;let s=0,o=1,n=0,a=0;if(this.expanded){const t=this.clientHeight||this._availHeight(),r=48,l=!!(e&&e.width>0&&e.height>0);s=l?e.width:this._wantedWidth()||this._expandBaseW||ae().canvas.width||i-2*r,this._expandBaseW||(this._expandBaseW=s);const c=l?_e(e):this._canvasH;let d=Math.min((i-2*r)/s,c>0?(t-2*r)/c:1/0);(!isFinite(d)||d<=0)&&(d=1),this._fit=d,o=this._zoom>0?this._zoom:d,n=(i-s*o)/2+this._panX,a=Math.max(r/2,(t-c*o)/2)+this._panY}else if(e&&e.width>0&&e.height>0)s=e.width,o=function(t,e,i,s="width"){if(t.width<=0||t.height<=0||e<=0)return 1;const o=e/t.width;return"screen"===s&&i>0?Math.min(o,i/t.height):o}({width:e.width,height:_e(e)},i,this._availHeight(),t.fit??"width"),n=Math.max(0,(i-e.width*o)/2);else if(this._inEditor){const t=this._wantedWidth();t&&i&&(s=t,o=Math.min(1,i/t))}s!==this._layoutW&&(this._layoutW=s),Math.abs(o-this._scale)>5e-4&&(this._scale=o),Math.abs(n-this._offsetX)>.5&&(this._offsetX=n),Math.abs(a-this._offsetY)>.5&&(this._offsetY=a),this.expanded&&Math.abs(o-this._lastZoomSent)>5e-4&&(this._lastZoomSent=o,this.dispatchEvent(new CustomEvent("lc-zoom",{detail:{scale:o,fit:0===this._zoom}})));const r=this.renderRoot?.querySelector(".canvas");r&&r.clientHeight!==this._canvasH&&(this._canvasH=r.clientHeight)},this._lastZoomSent=0,this._onOverlayPatch=t=>{t.stopPropagation();let e=t.detail;if(!this._config)return;if(-1===e.index)return this._config={...this._config,...e.patch},this._configJson=JSON.stringify(this._config),ae().configJson=this._configJson,this._recompute(!0),void re("patch",e);const i=this._layoutId();if(i){const t=this._config.layers;e={...e,patch:ye(t[e.index],e.patch,i),more:e.more?.map(e=>({index:e.index,patch:ye(t[e.index],e.patch,i)}))}}const s=[{index:e.index,patch:e.patch},...e.more??[]].filter(t=>Object.keys(t.patch).length&&this._config.layers[t.index]);if(s.length){const t=[...this._config.layers];for(const e of s)t[e.index]={...t[e.index],...e.patch};this._config={...this._config,layers:t},this._configJson=JSON.stringify(this._config),ae().configJson=this._configJson,this._recompute(!0)}re("patch",e)},this._onOverlaySelect=t=>{t.stopPropagation();const e=t.detail;this._selected=e,ae().selected=e,re("select",e)},this._pinFrame=0,this._scrollers=new Set,this._onScroll=()=>{this._pinFrame||(this._pinFrame=requestAnimationFrame(()=>{this._pinFrame=0,this._applyPins()}))},this._shownPics=new Map,this._onPicture=()=>{this._recompute(!1),this.requestUpdate()},this._size={w:0,h:0},this._editMode=!1,this._checkEditMode=()=>{const t=!this.preview&&new URLSearchParams(window.location.search).has("edit");t!==this._editMode&&(this._editMode=t)},this._scaleRo=new ResizeObserver(t=>{for(const e of t){const t=e.target,i=t.querySelector(":scope > .scale-box, :scope > .clip > .scale-box"),s=Number(t.dataset.bw),o=Number(t.dataset.bh);i&&s&&o&&(i.style.transform=`scale(${t.clientWidth/s}, ${t.clientHeight/o})`)}}),this._local=new Map,this._onLocalAction=t=>{t.stopPropagation(),this._editing||this.runLocalAction(t.detail)},this._clipping=-1,this._clipBoxes=new Map,this._sizes=new Map,this._folderBoxes=new Map,this._folderRo=new ResizeObserver(()=>this._measureFolders()),this._warpRo=new ResizeObserver(t=>{let e=!1;for(const i of t){const t=i.target,s=Number(t.dataset.layer),o=t.offsetWidth,n=t.offsetHeight,a=this._sizes.get(s);a&&a.w===o&&a.h===n||(this._sizes.set(s,{w:o,h:n}),e=!0)}e&&this.requestUpdate()})}static getConfigElement(){return document.createElement("layer-card-editor")}static getStubConfig(){return{aspect_ratio:"16:9",layers:[{name:"Background",card:{type:"markdown",content:" "},x:0,y:0,width:100,height:100},{name:"Clock",card:{type:"clock"},x:5,y:10,width:40,height:"auto",background:"transparent",shadow:{x:0,y:4,blur:12,color:"rgba(0,0,0,0.4)"}}]}}setConfig(t){const e=Ks(t);this._config=e,this._configJson=JSON.stringify(e),this._deps=this._collectDeps(e),this._checkEditing(),this._syncSlots(),this._listenMedia(),this._recompute(!0)}set hass(t){const e=this._hass;this._hass=t,this._inEditor&&!this.expanded&&Se?.open&&function(t){t&&(Me&&(Me.hass=t),Ee&&(Ee.hass=t))}(t),this._slots.forEach((e,i)=>{e.el&&!1!==this._views[i]?.visible&&(e.el.hass=t)}),this._depsChanged(e,t)&&this._recompute(!1)}get configJson(){return this._configJson}_collectDeps(t){const e=new Set;for(const i of t.layers){if(!ne(i.visibility,e))return;for(const t of i.overrides??[]){if(!ne(t.conditions,e))return;for(const i of Object.values(t.set??{}))We(i)&&e.add(i.entity)}for(const t of De){const s=i[t];We(s)&&e.add(s.entity)}Ye(i.text?.content,e),Ye(i.picture?.url,e),Ye(i.background_image?.url,e),Ye(i.video?.url,e),Ye(i.background_video?.url,e);for(const t of[i.picture?.fade_with,i.video?.entity,i.background_video?.entity,i.control?.entity])t&&e.add(t);for(const t of[...i.video?.play_when??[],...i.background_video?.play_when??[],...i.animation?.when??[]])for(const i of[t.entity,t.entity_id])"string"==typeof i&&e.add(i)}return Ye(t.background_image?.url,e),Ye(t.background_video?.url,e),t.background_video?.entity&&e.add(t.background_video.entity),[...e]}_depsChanged(t,e){if(!t||!this._deps||t.user!==e.user)return!0;for(const i of this._deps)if(t.states[i]!==e.states[i])return!0;return!1}get hass(){return this._hass}getCardSize(){const t=this._config?.height;return"string"==typeof t&&t.endsWith("px")?Math.max(1,Math.ceil(parseFloat(t)/50)):6}getGridOptions(){return{columns:12,rows:"auto",min_columns:3}}_childPreview(){return this.preview&&ae().showAll}_camerasPaused(){return this._offscreen||this._editorOpen&&!0===this._config?.layers.some(t=>zi(t)&&!0!==t.live_in_editor)}_setOffscreen(t){t!==this._offscreen&&(this._offscreen=t,this._config?.layers.some(t=>zi(t))&&this.requestUpdate())}connectedCallback(){super.connectedCallback(),this.addEventListener("lc-video-blocked",this._onVideoBlocked),this.addEventListener("lc-local-action",this._onLocalAction),this._editorOpen=ae().active>0,this._io||"undefined"==typeof IntersectionObserver||(this._io=new IntersectionObserver(([t])=>{this._outOfView=!t.isIntersecting,this._onVisibility()}),this._io.observe(this)),document.addEventListener("visibilitychange",this._onVisibility),window.addEventListener("resize",this._layout),this._hostRo||(this._hostRo=new ResizeObserver(()=>this._layout()),this._hostRo.observe(this)),this._checkEditMode(),window.addEventListener("location-changed",this._checkEditMode),window.addEventListener("popstate",this._checkEditMode),window.addEventListener(Zt,this._onTemplate),this._listenMedia();const t=ae();this.preview||t.cards.add(this),t.addEventListener("select",this._onBusSelect),t.addEventListener("multi",this._onBusMulti),t.addEventListener("state",this._onBusState),this._checkEditing()}disconnectedCallback(){super.disconnectedCallback(),this._unlistenScroll(),window.clearInterval(this._picTimer),this._picTimer=void 0,this._io?.disconnect(),this._io=void 0,document.removeEventListener("visibilitychange",this._onVisibility),window.removeEventListener("resize",this._layout),this._hostRo?.disconnect(),this._hostRo=void 0,window.removeEventListener("location-changed",this._checkEditMode),window.removeEventListener("popstate",this._checkEditMode),window.removeEventListener(Zt,this._onTemplate),this._sizeRo?.disconnect(),this._sizeRo=void 0,this._unlistenMedia();const t=ae();t.cards.delete(this),t.removeEventListener("select",this._onBusSelect),t.removeEventListener("multi",this._onBusMulti),t.removeEventListener("state",this._onBusState),this._stopEditTimer(),this._pageDefs?.remove(),this._pageDefs=void 0}_checkEditing(){const t=ae(),e=!!this.preview&&t.active>0&&!!this._config&&t.configJson===this._configJson;e!==this._inEditor&&(this._inEditor=e,this._layout());const i=e&&this.expanded;i!==this._editing&&(this._editing=i,i?(this._selected=t.selected,this._multi=t.multi,this._editTimer=window.setInterval(()=>this._measureEdit(),1e3)):this._stopEditTimer(),this._layout())}_stopEditTimer(){this._editTimer&&window.clearInterval(this._editTimer),this._editTimer=void 0}_wantedWidth(){const t=ae();return"custom"===t.widthMode?Math.max(100,t.customWidth):"auto"===t.widthMode?t.dashWidth:0}_availHeight(){const t=parseFloat(getComputedStyle(this).getPropertyValue("--header-height"))||56;return window.innerHeight-t-16}zoomTo(t,e,i){if(!this.expanded)return;if(t<=0)return this._zoom=0,this._panX=0,this._panY=0,void this._layout();t=Math.min(32,Math.max(.05,t));const s=this._scale||1,o=this.clientWidth,n=this.clientHeight,a=e??o/2,r=i??n/2,l=(a-this._offsetX)/s,c=(r-this._offsetY)/s,d=this._design()?.height||this._canvasH;this._zoom=t,this._panX=a-l*t-(o-this._layoutW*t)/2,this._panY=r-c*t-(n-d*t)/2,this._layout()}zoomBy(t,e,i){this.zoomTo((this._scale||1)*t,e,i)}panBy(t,e){this.expanded&&(0===this._zoom&&(this._zoom=this._scale),this._panX+=t,this._panY+=e,this._layout())}get zoom(){return this._scale}get fitZoom(){return this._fit}_measureEdit(){if(!this._editing)return;const t=this.renderRoot?.querySelector(".canvas");if(!t)return;this._layout();const e=this._config?.layers??[],i=xe(e),s={left:0,top:0,width:0,height:0},o=e.map((o,n)=>{if(o.folder){const t=this._folderBox(n);return t?{left:t.x,top:t.y,width:t.w,height:t.h}:s}const a=void 0!==o.parent?i.get(o.parent):void 0;if(void 0!==a&&e[a]?.share&&!o.share)return s;const r=this.renderRoot?.querySelector(`.layer[data-layer="${n}"]`);if(!r||"none"===r.style.display||!r.offsetParent)return s;let l=r.offsetLeft,c=r.offsetTop,d=r.offsetParent;for(;d&&d!==t&&d.classList.contains("layer");)l+=d.offsetLeft,c+=d.offsetTop,d=d.offsetParent;return{left:l,top:c,width:r.offsetWidth,height:r.offsetHeight}});JSON.stringify(o)!==JSON.stringify(this._rects)&&(this._rects=o);const n=ae(),a={width:t.clientWidth,height:t.clientHeight};JSON.stringify(n.rects)===JSON.stringify(o)&&JSON.stringify(n.canvas)===JSON.stringify(a)||(n.rects=o,n.canvas=a,re("measured"))}_overlayLayers(){const t=this._layoutId();return(this._config?.layers??[]).map((e,i)=>{const s=be(e,t),o=De.filter(t=>We(s[t]));if(!o.length)return s;const n=this._views[i]?.settings??{},a={...s,_bound:o};for(const t of o)a[t]=n[t];return a})}_scrolled(){let t=window.scrollY||0,e=this,i=0;for(;e&&i++<200;){const i=e.parentElement??(e.getRootNode().host||null);i instanceof HTMLElement&&i.scrollTop>0&&(t+=i.scrollTop),e=i}return t}_listenScroll(){const t=new Set([window]);let e=this,i=0;for(;e&&i++<200;){const i=e.parentElement??(e.getRootNode().host||null);if(i instanceof HTMLElement){const e=getComputedStyle(i).overflowY;"auto"!==e&&"scroll"!==e&&"overlay"!==e||t.add(i)}e=i}for(const e of this._scrollers)t.has(e)||e.removeEventListener("scroll",this._onScroll);for(const e of t)this._scrollers.has(e)||e.addEventListener("scroll",this._onScroll,{passive:!0});this._scrollers=t}_unlistenScroll(){for(const t of this._scrollers)t.removeEventListener("scroll",this._onScroll);this._scrollers.clear()}_applyPins(){const t=this._config?.layers??[];if(!t.some(t=>t.pinned))return;const e=this.expanded||this._editing||this._inEditor,i=this._scale||1,s=e?0:this._scrolled()/i,o=this.renderRoot?.querySelector(".canvas"),n=o?.clientHeight??0;t.forEach((t,e)=>{if(!t.pinned||t.folder)return;const i=Array.from(this.renderRoot?.querySelectorAll(`.layer[data-layer="${e}"]`)??[]),o=i.find(t=>!t.classList.contains("ghost"));if(!o)return;const a=o.offsetTop-(parseFloat(o.style.marginTop)||0),r=Math.max(0,n-(a+o.offsetHeight)),l=Math.min(s,r);for(const t of i)t.style.marginTop=l>0?`${l}px`:""})}_scanPictures(){const t=this._config?.layers??[];let e=!1;t.forEach((t,i)=>{if(!(t.effects??[]).some(t=>"dominant_color"===t.type&&!1!==t.enabled))return void(this._shownPics.delete(i)&&(e=!0));const s=this.renderRoot?.querySelector(`.layer[data-layer="${i}"]:not(.ghost)`),o=s?function(t){let e,i=0;const s=(t,i)=>{if(!t||t.startsWith("data:image/svg"))return;const s=i.getBoundingClientRect(),o=s.width*s.height;o>64&&(!e||o>e.area)&&(e={url:t,area:o})},o=t=>{for(const e of Array.from(t.children)){if(++i>3e3)return;if(!e.classList?.contains("ghost")){if(e instanceof HTMLImageElement)s(e.currentSrc||e.src,e);else if(e instanceof HTMLVideoElement)s(e.poster,e);else if(e instanceof HTMLElement){const t=e.style.backgroundImage||(e.getBoundingClientRect().width>40?getComputedStyle(e).backgroundImage:""),i=t&&"none"!==t?/url\(["']?([^"')]+)["']?\)/.exec(t):null;i&&s(i[1],e)}e.shadowRoot&&o(e.shadowRoot),o(e)}}};return o(t),e?.url}(s):void 0;o!==this._shownPics.get(i)&&(o?this._shownPics.set(i,o):this._shownPics.delete(i),e=!0)}),e&&this._onPicture()}_recompute(t){if(!this._config)return;const e=this._hass??{states:{}};let i;try{const t=this._layoutId(),s=Date.now(),o=this.expanded&&ae().showAll,n=this._onPicture,a=this._shownPics;i=this._config.layers.map((i,r)=>Si(i,r,e,this._matcher,this._fxPrefix,{layout:t,now:s,showAll:o,onPicture:n,shownPicture:a.get(r),local:this._local})),this._config.layers.forEach((r,l)=>{if(!0!==r.auto_color)return;const c=this._autoColor(l,i);c&&(i[l]=Si(r,l,e,this._matcher,this._fxPrefix,{layout:t,now:s,color:c,showAll:o,onPicture:n,shownPicture:a.get(l),local:this._local}))})}catch(t){return this._error=t.message,void this.requestUpdate()}this._error=void 0;const s=JSON.stringify(i.map(t=>[t.visible,t.style,t.clip,t.effects,t.bg,t.text,t.picture,t.video,t.videoPlaying,t.bgVideo]));(t||s!==this._viewKey)&&(this._viewKey=s,this._hass&&i.forEach((e,i)=>{const s=this._slots[i]?.el;e.visible&&s&&(t||!1===this._views[i]?.visible)&&(s.hass=this._hass)}),this._views=i)}_getHelpers(){return this._helpers||(this._helpers=window.loadCardHelpers?window.loadCardHelpers():Promise.reject(new Error("Home Assistant card helpers are not available"))),this._helpers}_syncSlots(){const t=this._config?.layers??[],e=new Map;for(const t of this._slots){const i=e.get(t.key)??[];i.push(t),e.set(t.key,i)}this._slots=t.map(t=>{if(!t.card)return{key:"none"};const i=JSON.stringify(t.card),s=e.get(i)?.shift();if(s)return s;const o={key:i};return this._createChild(o,t),o})}async _createChild(t,e){try{const i=(await this._getHelpers()).createCardElement(e.card);this._hass&&(i.hass=this._hass),i.preview=this._childPreview(),i.addEventListener("ll-rebuild",i=>{i.stopPropagation(),this._createChild(t,e)},{once:!0}),t.el=i}catch(i){const s=document.createElement("div");s.className="child-error",s.textContent=`Layer "${e.name??e.card?.type}": ${i.message}`,t.el=s}this.requestUpdate()}_listenMedia(){if(this._unlistenMedia(),!this._config||!this.isConnected||"function"!=typeof window.matchMedia)return;const t=new Set;let e=!1;for(const i of this._config.layers){se(i.visibility,t),e||=oe(i.visibility);for(const s of i.overrides??[])se(s.conditions,t),e||=oe(s.conditions)}for(const e of this._config.layouts??[])e.media&&t.add(e.media);e||=this._config.layers.some(t=>function(t){if(!t)return!1;for(const e of t.matchAll(He)){const[t,...i]=Ve(e[1]);if("now"===t||i.some(t=>/^ago\b/.test(t)))return!0}return!1}(t.text?.content));const i=this._config.layers.some(t=>"turns"===t.share?.arrange),s=this._config.layers.some(t=>Number(t.background_image?.refresh)>0)||Number(this._config.background_image?.refresh)>0;if(i||e||s){let t=0;this._clockTimer=window.setInterval(()=>{t++,i&&this.requestUpdate(),t%30==0&&this._recompute(!1)},1e3)}for(const e of t){const t=window.matchMedia(e),i=()=>{this._recompute(!1),this._layout()};t.addEventListener("change",i),this._media.push({mql:t,fn:i})}}_unlistenMedia(){for(const{mql:t,fn:e}of this._media)t.removeEventListener("change",e);this._media=[],this._clockTimer&&window.clearInterval(this._clockTimer),this._clockTimer=void 0}_syncPageDefs(){const t=this.isConnected&&this._views.some(t=>t.effects.some(t=>!1!==t.enabled&&Bt(t)));if(!t)return this._pageDefs?.remove(),void(this._pageDefs=void 0);this._pageDefs||(this._pageDefs=document.createElementNS("http://www.w3.org/2000/svg","svg"),this._pageDefs.setAttribute("aria-hidden","true"),this._pageDefs.setAttribute("width","0"),this._pageDefs.setAttribute("height","0"),this._pageDefs.style.cssText="position:absolute;width:0;height:0;overflow:hidden",document.body.appendChild(this._pageDefs)),rt(H`${this._views.map((t,e)=>[t.effects.map((t,i)=>!1!==t.enabled?Dt(t,`${this._fxPrefix}-${e}-${i}`,this._fxSize(e))??J:J),t.ghosts.map(({e:t,j:i})=>Tt(t,`${this._fxPrefix}-${e}-g${i}`)??J)])}`,this._pageDefs)}updated(t){const e=!!this._config?.layers.some(t=>t.pinned);e?this._listenScroll():this._unlistenScroll(),e&&this._applyPins();const i=(this._config?.layers??[]).some(t=>(t.effects??[]).some(t=>"dominant_color"===t.type));if(i&&!this._picTimer?(this._picTimer=window.setInterval(()=>this._scanPictures(),2e3),requestAnimationFrame(()=>this._scanPictures())):!i&&this._picTimer&&(window.clearInterval(this._picTimer),this._picTimer=void 0),this.renderRoot?.querySelectorAll(".scale-locked").forEach(t=>this._scaleRo.observe(t)),this.renderRoot?.querySelectorAll(".warped, .gradfx").forEach(t=>this._warpRo.observe(t)),this._measureClips(),this._syncPageDefs(),!this._sizeRo){const t=this.renderRoot?.querySelector(".canvas");t&&(this._sizeRo=new ResizeObserver(([t])=>{const e=Math.round(t.contentRect.width),i=Math.round(t.contentRect.height);e===this._size.w&&i===this._size.h||(this._size={w:e,h:i})}),this._sizeRo.observe(t))}if(t.has("preview")){this.preview?ae().cards.delete(this):this.isConnected&&ae().cards.add(this);for(const t of this._slots)t.el&&(t.el.preview=this._childPreview());this._checkEditing()}requestAnimationFrame(()=>this._measureFolders()),this._editing?requestAnimationFrame(()=>this._measureEdit()):requestAnimationFrame(()=>this._layout())}_layoutId(){const t=this._config?.layouts;if(t?.length){if(void 0!==this.forceLayout)return this.forceLayout||void 0;if(this.preview&&ae().active>0)return ae().layout||void 0;for(const e of t)if(e.media&&this._matcher(e.media))return e.id}}_design(){return this._config?ve(this._config,this._layoutId()):void 0}_autoColor(t,e){const i=this._config,s=this._design(),o=s?.width||this._size.w||1e3,n=s?.height||this._size.h||600,a=(t,e,i)=>{if("number"==typeof t)return t/100*e;const s=String(t??"");return s.endsWith("px")?parseFloat(s):s.endsWith("%")?parseFloat(s)/100*e:i},r=t=>{const i=e[t].settings;return{x:a(i.x,o,0),y:a(i.y,n,0),w:a(i.width,o,o),h:a(i.height,n,40)}},l=r(t),c=l.x+l.w/2,d=l.y+Math.min(l.h,40)/2,h=xe(i.layers);let p;const u=t=>(p??=getComputedStyle(this)).getPropertyValue(t).trim(),g=()=>this._recompute(!0),f=t=>{const e=(t?.colors??[]).map(ut).filter(t=>!!t&&t[3]>.3);return e.length?e.reduce((t,e)=>t+gt(e),0)/e.length:void 0},m=(t,e,i)=>{if(i?.url)return function(t,e){const i=ft.get(t);if("loading"===i)return void mt.get(t)?.add(e);if(void 0!==i)return i;if("undefined"==typeof Image)return null;ft.set(t,"loading"),mt.set(t,new Set([e]));const s=()=>{const e=mt.get(t);mt.delete(t),e?.forEach(t=>t())},o=new Image;o.crossOrigin="anonymous",o.onload=()=>{try{const e=document.createElement("canvas");e.width=16,e.height=16;const i=e.getContext("2d");i.drawImage(o,0,0,16,16);const s=i.getImageData(0,0,16,16).data;let n=0;for(let t=0;t<s.length;t+=4)n+=gt([s[t],s[t+1],s[t+2]]);ft.set(t,n/(s.length/4))}catch{ft.set(t,null)}s()},o.onerror=()=>{ft.set(t,null),s()},o.src=t}(i.url,g)??null;if(e)return f(e);if("string"==typeof t&&"default"!==t){if("transparent"===t||"none"===t)return;const e=ut(t);return e&&e[3]>.4?gt(e):void 0}};for(let s=t-1;s>=0;s--){const t=i.layers[s],o=e[s];if(!o?.visible||o.settings.hidden||t.folder||t.adjust||t.text||t.share)continue;const n=void 0!==t.parent?h.get(t.parent):void 0;if(void 0!==n&&i.layers[n]?.share)continue;const a=r(s);if(c<a.x||c>a.x+a.w||d<a.y||d>a.y+a.h)continue;let l;if(t.shape)l=t.shape.gradient?f(t.shape.gradient):gt(ut(t.shape.fill??"#03a9f4")??[3,169,244,1]);else if(l=m(o.settings.background,o.settings.background_gradient,o.settings.background_image),void 0===l&&(void 0===o.settings.background||"default"===o.settings.background)){const t=ut(u("--ha-card-background")||u("--card-background-color")||"#ffffff");l=t?gt(t):void 0}if(null===l)return;if(void 0!==l)return l>.3?"#141414":"#ffffff"}let y=m(i.background,i.background_gradient,i.background_image);if(null!==y){if(void 0===y){const t=ut("transparent"===i.background?u("--primary-background-color")||"#fafafa":u("--ha-card-background")||u("--card-background-color")||"#ffffff");y=t?gt(t):1}return y>.3?"#141414":"#ffffff"}}runLocalAction(t){const e=t=>Array.isArray(t)?t.map(String):null==t||""===t?[]:[String(t)],i=new Map(this._local),s=this._config?.layers??[],o=t=>{if(this._local.has(t))return this._local.get(t);const e=s.find(e=>ki(e)===t);return!!e&&!e.hidden};for(const i of e(t.hide))this._local.set(i,!1);for(const i of e(t.show))this._local.set(i,!0);for(const i of e(t.toggle))this._local.set(i,!o(i));void 0!==t.page&&this._scrollToPage(Number(t.page));const n=Number(t.reset_after);n>0&&(window.clearTimeout(this._localTimer),this._localTimer=window.setTimeout(()=>{this._local=i,this._recompute(!0),this.requestUpdate()},1e3*n)),this._recompute(!0),this.requestUpdate()}_scrollToPage(t){const e=ve(this._config,this._layoutId()),i=e?.pages??1,s=this.renderRoot?.querySelector(".canvas");if(!s||!e)return;const o=Math.max(1,Math.min(i,Math.round(t)||1)),n=s.getBoundingClientRect(),a=n.top+n.height/i*(o-1);let r=this,l=0;for(;r&&l++<200;){const t=r.parentElement??(r.getRootNode().host||null);if(t instanceof HTMLElement&&/auto|scroll|overlay/.test(getComputedStyle(t).overflowY)&&t.scrollHeight>t.clientHeight)return void t.scrollBy({top:a-t.getBoundingClientRect().top,behavior:"smooth"});r=t}window.scrollBy({top:a,behavior:"smooth"})}_fireAction(t,e){const i=this._config?.layers[t];if(!i)return;const s=i[`${e}_action`];if("layer-card"===s?.action)return this.runLocalAction(s);const o={entity:i.entity??i.card?.entity,tap_action:i.tap_action,hold_action:i.hold_action,double_tap_action:i.double_tap_action};this.dispatchEvent(new CustomEvent("hass-action",{detail:{config:o,action:e},bubbles:!0,composed:!0}))}_actionLabel(t){const e=t.entity??t.card?.entity,i=e?this._hass?.states?.[e]?.attributes?.friendly_name:void 0;return String(t.name||i||e||"Button")}_tapDown(t,e){const i=this._config.layers[e],s=this._tapState?.i===e?this._tapState:void 0,o={i:e,held:!1,last:s?.last??0,pending:s?.pending};this._tapState=o,i.hold_action&&"none"!==i.hold_action.action&&(o.timer=window.setTimeout(()=>{o.held=!0,this._fireAction(e,"hold")},500)),t.stopPropagation()}_tapUp(t,e){const i=this._tapState;if(t.stopPropagation(),!i||i.i!==e)return;if(i.timer&&window.clearTimeout(i.timer),i.held)return;const s=this._config.layers[e];if(!(s.double_tap_action&&"none"!==s.double_tap_action.action))return void this._fireAction(e,"tap");const o=performance.now();if(i.pending&&o-i.last<250)return window.clearTimeout(i.pending),i.pending=void 0,i.last=0,void this._fireAction(e,"double_tap");i.last=o,i.pending=window.setTimeout(()=>{i.pending=void 0,this._fireAction(e,"tap")},250)}_clipBase(t){const e=this._config?.layers??[];for(let i=t-1;i>=0;i--)if(e[i]&&e[i].parent===e[t].parent&&!e[i].clip_to_below)return i;return-1}_clipMask(t){const e=this._clipBase(t),i=this._config?.layers[e],s=this._views[e],o=this._clipBoxes.get(t);if(!(i&&s&&o&&o.w&&o.h))return;let n;if(i.shape)n=function(t,e,i){let s;if("rectangle"===t.type)s=`<rect width='${e}' height='${i}' rx='${Math.min(Number(t.radius??0),e/2,i/2)}'/>`;else if("ellipse"===t.type)s=`<ellipse cx='${e/2}' cy='${i/2}' rx='${e/2}' ry='${i/2}'/>`;else if("line"===t.type){const o=Math.max(1,Number(t.stroke_width??0)||2);s=`<rect y='${(i-o)/2}' width='${e}' height='${o}' rx='${o/2}'/>`}else{const o=Oe(t).split(" ").map(t=>{const[s,o]=t.split(",").map(Number);return`${(s/100*e).toFixed(2)},${(o/100*i).toFixed(2)}`}).join(" ");s=`<polygon points='${o}'/>`}return`${Fs(`<svg xmlns='http://www.w3.org/2000/svg' width='${e}' height='${i}' viewBox='0 0 ${e} ${i}'>${s}</svg>`)} 0 0 / 100% 100% no-repeat`}(i.shape,o.w,o.h);else if(i.picture&&s.picture)n=function(t,e){const i="cover"===t.fit?"cover":"stretch"===t.fit?"100% 100%":"contain";return`url("${e.replace(/"/g,"%22")}") ${t.position??"center"} / ${i} no-repeat`}(i.picture,s.picture);else if(i.text){const t=function(t,e){let i="";for(const s of t){const t=s.trim().replace(/^['"]|['"]$/g,"");if(!gi(t))continue;const o=Ds.get(t);null===o&&Is.get(t)?.add(e),void 0===o?(Ds.set(t,null),Is.set(t,new Set([e])),Us(t).then(e=>{Ds.set(t,e);for(const e of Is.get(t)??[])e();Is.delete(t)}).catch(e=>{console.warn("layer-card: font for clipping mask",t,e),Ds.set(t,"")})):o&&(i+=o)}return i}(mi(i.text.content,i.text.font),()=>this.requestUpdate());n=function(t,e,i,s,o){const n=document.createElement("div");n.innerHTML=t;const a=(new XMLSerializer).serializeToString(n).replace(/^<div[^>]*>/,"").replace(/<\/div>$/,""),r=`<svg xmlns='http://www.w3.org/2000/svg' width='${s}' height='${o}'><foreignObject width='100%' height='100%'><div xmlns='http://www.w3.org/1999/xhtml' style='position:absolute;inset:0;display:flex;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.2;font-family:Roboto,sans-serif;${e.replace(/'/g,"&quot;")}'><style>${i.replace(/</g,"")} *{color:#000 !important;text-shadow:none !important}</style><div style='width:100%'>${a}</div></div></foreignObject></svg>`;return`${Fs(r)} 0 0 / 100% 100% no-repeat`}(s.text??"",Vs(i.text),t,o.w,o.h)}if(!n)return;const a=s.transform||"none";let r="none";try{"none"!==a&&(r=new DOMMatrix(a).inverse().toString())}catch{}return{...o,mask:n,t:a,inv:r}}_measureClips(){const t=this._config?.layers??[];let e=!1;const i=new Set;t.forEach((t,s)=>{if(!t.clip_to_below)return;const o=this._clipBase(s),n=o>=0?this.renderRoot?.querySelector(`.layer[data-layer="${o}"]`):null;if(!n||!n.offsetParent)return;i.add(s);const a=n.offsetParent,r={x:n.offsetLeft,y:n.offsetTop,w:n.offsetWidth,h:n.offsetHeight,pw:a.clientWidth,ph:a.clientHeight};JSON.stringify(r)!==JSON.stringify(this._clipBoxes.get(s))&&(this._clipBoxes.set(s,r),e=!0),this._warpRo.observe(n)});for(const t of[...this._clipBoxes.keys()])i.has(t)||(this._clipBoxes.delete(t),e=!0);e&&this.requestUpdate()}_fxSize(t){const e=this._sizes.get(t);return e?{width:e.w,height:e.h}:this._rects[t]}_folderBox(t){const e=this._config?.layers??[];let i=1/0,s=1/0,o=-1/0,n=-1/0;for(const a of ke(e,t)){if(e[a]?.folder)continue;const t=this.renderRoot?.querySelector(`.layer[data-layer="${a}"]`);if(!t||"none"===t.style.display||!t.offsetParent)continue;let r=t.offsetLeft,l=t.offsetTop,c=t.offsetParent;for(;c&&c.classList.contains("layer");)r+=c.offsetLeft,l+=c.offsetTop,c=c.offsetParent;i=Math.min(i,r),s=Math.min(s,l),o=Math.max(o,r+t.offsetWidth),n=Math.max(n,l+t.offsetHeight)}return o>i&&n>s?{x:i,y:s,w:o-i,h:n-s}:void 0}_measureFolders(){const t=this._config?.layers??[];let e=!1;const i=new Set;t.forEach((s,o)=>{const n=this._views[o]?.settings;if(!s.folder||!n||!Zs(n)&&!Ci(n.animation))return;i.add(o);for(const e of ke(t,o)){const t=this.renderRoot?.querySelector(`.layer[data-layer="${e}"]`);t&&this._folderRo.observe(t)}const a=this._folderBox(o),r=this._folderBoxes.get(o);JSON.stringify(a)!==JSON.stringify(r)&&(a?this._folderBoxes.set(o,a):this._folderBoxes.delete(o),e=!0)});for(const t of[...this._folderBoxes.keys()])i.has(t)||(this._folderBoxes.delete(t),e=!0);e&&this.requestUpdate()}_renderLayer(t,e,i){const s=this._config.layers[t],o=this._views[t];if(!s||!o)return J;if(s.clip_to_below&&this._clipping!==t&&!i){const s=this._clipMask(t);if(s){this._clipping=t;const n=this._renderLayer(t,e,i);return this._clipping=-1,U`<div class="cm" data-clip=${t} style="left:${s.x}px;top:${s.y}px;width:${s.w}px;height:${s.h}px;z-index:${t+1};transform:${s.t};-webkit-mask:${s.mask};mask:${s.mask}${o.visible&&!o.settings.hidden?"":";display:none"}">
          <div class="cm-in" style="left:${-s.x}px;top:${-s.y}px;width:${s.pw}px;height:${s.ph}px;transform-origin:${s.x+s.w/2}px ${s.y+s.h/2}px;transform:${s.inv}">${n}</div>
        </div>`}}let n=o.style;i&&(n+="turns"===i.arrange?"; left: 0; top: 0; width: 100%; height: 100%":"; position: relative; left: auto; top: auto; width: auto; height: auto; flex: 1 1 0; min-width: 0; min-height: 0",i.shown||(n+="; display: none"));const a=o.settings.warp;let r=!1;if(!s.folder&&a?.some(t=>Number(t))){r=!0;const e=this._sizes.get(t),i=e?Ne(e.w,e.h,a):void 0;i&&(n+=`; transform: ${o.transform} translate(${-e.w/2}px, ${-e.h/2}px) ${i} translate(${e.w/2}px, ${e.h/2}px)`)}const l=e.kids.get(t)??[];if(s.folder){const i=this._folderBoxes.get(t);if(i&&Zs(o.settings)){const t=i.x+i.w/2,e=i.y+i.h/2,s=a?.some(t=>Number(t))?Ne(i.w,i.h,a):void 0;n+=`; transform-origin: ${t}px ${e}px; transform: ${`${o.transform}${s?` translate(${-i.w/2}px, ${-i.h/2}px) ${s} translate(${i.w/2}px, ${i.h/2}px)`:""}`.trim()||"none"}`}else i&&(n+=`; transform-origin: ${i.x+i.w/2}px ${i.y+i.h/2}px`),n+="; transform: none";const s=!!i&&Zs(o.settings);return U`<div class="layer folder ${s?"tf":""}" data-layer=${t} style=${n}>${l.map(t=>this._renderLayer(t,e))}</div>`}const c=o.bgVideo?U`<layer-card-video class="lc-bg" .config=${o.bgVideo.config} .hass=${this._hass} url=${o.bgVideo.url} .playing=${o.bgVideo.playing}
          .still=${this._camerasPaused()} style="opacity:${o.settings.background_opacity??1}"></layer-card-video>`:o.bg?U`<layer-card-bg class="lc-bg" .url=${o.bg.url} .fit=${o.bg.fit} .position=${o.bg.position} .under=${o.bg.under} style="opacity:${o.bg.opacity}"></layer-card-bg>`:J,d=!this._editing&&[s.tap_action,s.hold_action,s.double_tap_action].some(t=>t&&"none"!==t.action),h=d?U`<div class="tap" role="button" tabindex="0" aria-label=${this._actionLabel(s)}
          @keydown=${e=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),e.stopPropagation(),this._fireAction(t,s.tap_action&&"none"!==s.tap_action.action?"tap":s.hold_action&&"none"!==s.hold_action.action?"hold":"double_tap"))}}
          @pointerdown=${e=>this._tapDown(e,t)} @pointerup=${e=>this._tapUp(e,t)}
          @click=${t=>t.stopPropagation()} @contextmenu=${t=>s.hold_action&&t.preventDefault()}></div>`:J,p=o.effects.some(t=>"gradient_overlay"===t.type&&!1!==t.enabled),u=`layer ${r?"warped":""} ${p?"gradfx":""} ${r||o.transform?"tf":""}`;if(s.share){const i=s.share,a=i.arrange??"row",r=l.filter(t=>this._views[t]?.visible&&!this._views[t]?.settings.hidden);let d=-1;if("turns"===a&&r.length&&(d=r[Math.floor(Date.now()/1e3/Math.max(1,Number(i.interval)||5))%r.length]),o.visible&&!o.settings.hidden){const t=Number(i.gap??8),e=i.align&&"stretch"!==i.align?"; align-items: "+("start"===i.align?"flex-start":"end"===i.align?"flex-end":"center"):"";if("row"===a||"column"===a)n+=`; display: flex; flex-direction: ${a}; gap: ${t}px${e}`;else if("grid"===a){const e=Math.max(1,Math.ceil(Math.sqrt(r.length)));n+=`; display: grid; grid-template-columns: repeat(${e}, minmax(0, 1fr)); grid-template-rows: repeat(${Math.max(1,Math.ceil(r.length/e))}, minmax(0, 1fr)); gap: ${t}px`}}return U`<div class="${u} share ${a}" data-layer=${t} style=${n}>${c}${l.map(t=>this._renderLayer(t,e,{arrange:a,shown:"turns"!==a||t===d}))}${h}</div>`}let g=J;if(s.shape)g=function(t){const e=ze(t.gradient)??t.fill??"#03a9f4",i=Math.max(0,Number(t.stroke_width??0)),s=t.stroke??"transparent";if("rectangle"===t.type||"ellipse"===t.type){const o="ellipse"===t.type?"50%":`${Number(t.radius??0)}px`;return U`<div class="shape" style="background:${e};border-radius:${o};${i?`border:${i}px solid ${s};`:""}"></div>`}if("line"===t.type)return U`<div class="shape" style="display:flex;align-items:center"><div style="width:100%;height:${Math.max(1,i||2)}px;background:${t.gradient?e:t.stroke??t.fill??"#fff"};border-radius:${Math.max(1,i||2)}px"></div></div>`;const o=Oe(t);if(t.gradient){const t=o.split(" ").map(t=>t.split(",").map(t=>`${t}%`).join(" ")).join(", ");return U`<div class="shape" style="background:${e};clip-path:polygon(${t})"></div>`}const n="lc-shape-"+ ++Re;return U`<svg class="shape" viewBox="0 0 100 100" preserveAspectRatio="none" aria-labelledby=${n}>
    ${H`<polygon points=${o} fill=${e} stroke=${s} stroke-width=${i} vector-effect="non-scaling-stroke" stroke-linejoin="round"></polygon>`}
  </svg>`}(s.shape);else if(s.picture){const t=s.picture,e="cover"===t.fit?"cover":"stretch"===t.fit?"fill":"contain";g=o.picture?U`<img class="picture" src=${o.picture} alt=${s.name??""} draggable="false" style="object-fit:${e};object-position:${t.position??"center"}" />`:U`<div class="picture empty">🖼</div>`}else if(s.control)g=U`<layer-card-control .config=${s.control} .hass=${this._hass} .editing=${this._editing}></layer-card-control>`;else if(s.video)g=U`<layer-card-video class="video" .config=${s.video} .hass=${this._hass} url=${o.video??""} .playing=${o.videoPlaying}
        .still=${"camera"===s.video.source&&this._camerasPaused()&&!0!==s.live_in_editor}></layer-card-video>`;else if(s.text){const t=s.text,e=Vs(t);fi(mi(t.content,t.font)),g=U`<div class="text" style=${e}>${o.rich?U`<div class="rt-body">${Gs(o.text??"")}</div>`:o.text}</div>`}else if(s.card){const e=zi(s);if(e&&this._camerasPaused()){const t=this._offscreen?void 0:this._hass?.states?.[e]?.attributes?.entity_picture;g=U`<div class="cam-snap">${t?U`<img src=${t} alt="" />`:J}${this._offscreen?J:U`<span class="cam-tag">📷 snapshot while editing</span>`}</div>`}else g=this._slots[t]?.el??J}const f=t=>o.clip?U`<div class="clip" style=${o.clip}>${t}</div>`:t,m=s.lock_scale;if(m&&m.width>0&&m.height>0)return U`<div class="${u} fill scale-locked" data-layer=${t} data-bw=${m.width} data-bh=${m.height}
          style=${n.replace(/(^|; )height: auto/,"$1height: "+m.height+"px")}
        >${f(U`${c}<div class="scale-box" style="width:${m.width}px;height:${m.height}px">${g}</div>`)}${h}</div>`;const y=U`<div class="${u} ${o.autoHeight&&!i?"auto-height":"fill"} ${s.adjust?"adjust":""}" data-layer=${t} style=${n}>${f(U`${c}${g}`)}${h}</div>`;if(!o.ghosts.length||!o.visible)return y;const b=n.split(";").filter(t=>!/^\s*(filter|mix-blend-mode|backdrop-filter|-webkit-backdrop-filter)\s*:/.test(t)).join(";"),v=o.ghosts.map(({e:e,j:s})=>U`<div class="${u} ghost ${o.autoHeight&&!i?"auto-height":"fill"}" aria-hidden="true"
        style="${b}; filter: url(#${this._fxPrefix}-${t}-g${s}); mix-blend-mode: ${String(e.blend)}; pointer-events: none">${f(g)}</div>`);return U`${v}${y}`}render(){if(!this._config)return J;if(this._error)return U`<ha-card><div class="config-error">${this._error}</div></ha-card>`;const t=this._config,e=Fe(t.aspect_ratio),i=je(t.height),s=this._design(),o=s&&s.width>0&&s.height>0?`height: ${s.height}px`:i&&"auto"!==i?`height: ${i}`:`aspect-ratio: ${e??"16 / 9"}`,n=t.background,a="number"==typeof t.background_opacity&&t.background_opacity<1?t.background_opacity:void 0,r=$i(t,void 0,this._hass),l=ze(t.background_gradient,a),c=r||t.background_video?.url||t.background_video?.entity?"background: transparent":l?`background: ${l}`:"transparent"===n||"none"===n?"--ha-card-background: transparent; --card-background-color: transparent; --ha-card-box-shadow: none; --ha-card-border-width: 0":n&&"default"!==n?void 0!==a?`background: ${Pe(n,a)}`:`--ha-card-background: ${n}`:void 0!==a?`background: ${Pe("var(--ha-card-background, var(--card-background-color, #fff))",a)}`:"",d=we(t.layers),h=this._layoutW>0,p=this.expanded,u=h?`width:${this._layoutW}px;transform:scale(${this._scale});${p?"":`margin-left:${this._offsetX}px;`}--inv:${1/(this._scale||1)}`:"";let g=h&&this._canvasH?`; height:${Math.ceil(this._canvasH*this._scale)}px`:"";p&&h&&(g+=`; width:${this._layoutW*this._scale}px; position:absolute; left:${this._offsetX}px; top:${this._offsetY}px`);const f=s&&s.width>0&&s.height>0?s:void 0;return U`
      <ha-card style=${c+g} class="${this._editing?"editing":""} ${this._inEditor?"in-editor":""} ${p?"workspace":""} ${t.show_outside?"spill":""}">
        <div class="scaler ${h?"scaled":""}" style=${u}>
        <div class="canvas" style=${o}>
          ${this._views.some(t=>t.ghosts.length||t.effects.some(t=>!1!==t.enabled&&Bt(t)))?U`<svg class="defs" width="0" height="0" aria-hidden="true">
                ${this._views.map((t,e)=>[t.effects.map((t,i)=>!1!==t.enabled?Dt(t,`${this._fxPrefix}-${e}-${i}`,this._fxSize(e))??J:J),t.ghosts.map(({e:t,j:i})=>Tt(t,`${this._fxPrefix}-${e}-g${i}`)??J)])}
              </svg>`:J}
          ${t.background_video&&(t.background_video.url||t.background_video.entity)?U`<layer-card-video class="card-bg" .config=${t.background_video} .hass=${this._hass}
                url=${ei(String(t.background_video.url??""),this._hass)}
                .playing=${ie(t.background_video.play_when,this._hass,this._matcher)} .still=${this._camerasPaused()}
                style="opacity:${"number"==typeof t.background_opacity?t.background_opacity:1}"></layer-card-video>`:J}
          ${r?U`<layer-card-bg class="card-bg" .url=${r.url} .fit=${r.fit} .position=${r.position} .under=${r.under} style="opacity:${r.opacity}"></layer-card-bg>`:J}
          ${d.top.map(t=>this._renderLayer(t,d))}
          ${this._inEditor&&f?U`<div class="frame"><span class="frame-label">${f.width} × ${_e(f)} px${(f.pages??1)>1?` · ${f.pages} pages`:""}</span>
                ${Array.from({length:(f.pages??1)-1},(t,e)=>U`<div class="page-line" style="top:${100*(e+1)/(f.pages??1)}%"><span>Page ${e+2}</span></div>`)}
                ${p?U`<div class="page-ctl" @pointerdown=${t=>t.stopPropagation()}>
                      <button title="Make the page one screen taller, for a scrolling page" @click=${()=>ae().dispatchEvent(new CustomEvent("pages",{detail:1}))}>＋ Add page</button>
                      ${(f.pages??1)>1?U`<button title="Remove the last page" @click=${()=>ae().dispatchEvent(new CustomEvent("pages",{detail:-1}))}>－ Remove page</button>`:J}
                    </div>`:J}
              </div>`:J}
          ${this._editMode&&this._size.w?U`<div class="size-label">${this._size.w} × ${this._size.h} px</div>`:J}
        </div>
        ${this._editing?U`<layer-card-overlay
              .layers=${this._overlayLayers()}
              .rects=${this._rects}
              .W=${this._rects.length?this.renderRoot?.querySelector(".canvas")?.clientWidth??0:0}
              .H=${this._canvasH}
              .scale=${this._scale}
              .selected=${this._selected}
              .multi=${this._multi}
              .grid=${ae().grid}
              .rulers=${ae().rulers}
              .mode=${ae().mode}
              .gradEdit=${ae().gradEdit}
              .cardGradient=${this._config?.background_gradient}
              @lc-multi=${this._onOverlayMulti}
              @lc-patch=${this._onOverlayPatch}
              @lc-select=${this._onOverlaySelect}
              @lc-context=${t=>{t.stopPropagation(),re("context",t.detail)}}
              @lc-share=${t=>{t.stopPropagation(),re("share",t.detail)}}
            ></layer-card-overlay>`:J}
        </div>
      </ha-card>
    `}}Qs.properties={preview:{type:Boolean,reflect:!0},expanded:{type:Boolean,reflect:!0},_config:{state:!0},_views:{state:!0},_size:{state:!0},_editMode:{state:!0},_editing:{state:!0},_inEditor:{state:!0},_selected:{state:!0},_multi:{state:!0},_rects:{state:!0},_scale:{state:!0},_canvasH:{state:!0},_offsetX:{state:!0},_offsetY:{state:!0}},Qs.styles=n`
    :host {
      display: block;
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
  `,customElements.get("layer-card")||(customElements.define("layer-card",Qs),function(){if(Cs||"undefined"==typeof window)return;Cs=!0;const t={capture:!0,passive:!0};window.addEventListener("pointerdown",Os,t),window.addEventListener("pointermove",Rs,t),window.addEventListener("pointerup",Bs,t),window.addEventListener("pointercancel",Bs,t);for(const e of["mousedown","mousemove","mouseup","click"])window.addEventListener(e,Rs,t);Element.prototype.getBoundingClientRect=function(){const t=Es;return t&&!Ls&&js(this,t.chain)?Ts(t.chain,()=>As.call(this)):As.call(this)},Element.prototype.getClientRects=function(){const t=Es;return t&&!Ls&&js(this,t.chain)?Ts(t.chain,()=>Ns.call(this)):Ns.call(this)}}(),window.customCards=window.customCards??[],window.customCards.push({type:"layer-card",name:"Layer Card",description:"Stack cards on top of each other as layers, with opacity, shadow, blur, rotation and conditions.",preview:!0,documentationURL:"https://github.com/wayj84/layer-card"}),console.info(`%c LAYER-CARD %c ${Ys} `,"color: white; background: #3b6ee8; font-weight: 700","color: #3b6ee8"));export{Ys as CARD_VERSION,Qs as LayerCard,Ks as validateConfig};
