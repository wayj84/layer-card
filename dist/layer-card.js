const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),s=new WeakMap;let o=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const i=this.t;if(e&&void 0===t){const e=void 0!==i&&1===i.length;e&&(t=s.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&s.set(i,t))}return t}toString(){return this.cssText}};const a=(t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new o(s,t,i)},n=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new o("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:r,defineProperty:l,getOwnPropertyDescriptor:c,getOwnPropertyNames:d,getOwnPropertySymbols:h,getPrototypeOf:p}=Object,u=globalThis,g=u.trustedTypes,m=g?g.emptyScript:"",f=u.reactiveElementPolyfillSupport,v=(t,e)=>t,b={toAttribute(t,e){switch(e){case Boolean:t=t?m:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},y=(t,e)=>!r(t,e),_={attribute:!0,type:String,converter:b,reflect:!1,useDefault:!1,hasChanged:y};Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=_){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&l(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:o}=c(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const a=s?.call(this);o?.call(this,e),this.requestUpdate(t,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??_}static _$Ei(){if(this.hasOwnProperty(v("elementProperties")))return;const t=p(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(v("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(v("properties"))){const t=this.properties,e=[...d(t),...h(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(n(t))}else void 0!==t&&e.push(n(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,s)=>{if(e)i.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of s){const s=document.createElement("style"),o=t.litNonce;void 0!==o&&s.setAttribute("nonce",o),s.textContent=e.cssText,i.appendChild(s)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:b).toAttribute(e,i.type);this._$Em=t,null==o?this.removeAttribute(s):this.setAttribute(s,o),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),o="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:b;this._$Em=s;const a=o.fromAttribute(e,t.type);this[s]=a??this._$Ej?.get(s)??a,this._$Em=null}}requestUpdate(t,e,i,s=!1,o){if(void 0!==t){const a=this.constructor;if(!1===s&&(o=this[t]),i??=a.getPropertyOptions(t),!((i.hasChanged??y)(o,e)||i.useDefault&&i.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:o},a){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??e??this[t]),!0!==o||void 0!==a)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[v("elementProperties")]=new Map,x[v("finalized")]=new Map,f?.({ReactiveElement:x}),(u.reactiveElementVersions??=[]).push("2.1.2");const w=globalThis,$=t=>t,k=w.trustedTypes,S=k?k.createPolicy("lit-html",{createHTML:t=>t}):void 0,M="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,C="?"+E,L=`<${C}>`,A=document,T=()=>A.createComment(""),N=t=>null===t||"object"!=typeof t&&"function"!=typeof t,z=Array.isArray,P="[ \t\n\f\r]",O=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,R=/-->/g,j=/>/g,B=RegExp(`>|${P}(?:([^\\s"'>=/]+)(${P}*=${P}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),F=/'/g,D=/"/g,I=/^(?:script|style|textarea|title)$/i,q=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),W=q(1),H=q(2),U=Symbol.for("lit-noChange"),J=Symbol.for("lit-nothing"),V=new WeakMap,Y=A.createTreeWalker(A,129);function G(t,e){if(!z(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(e):e}const K=(t,e)=>{const i=t.length-1,s=[];let o,a=2===e?"<svg>":3===e?"<math>":"",n=O;for(let e=0;e<i;e++){const i=t[e];let r,l,c=-1,d=0;for(;d<i.length&&(n.lastIndex=d,l=n.exec(i),null!==l);)d=n.lastIndex,n===O?"!--"===l[1]?n=R:void 0!==l[1]?n=j:void 0!==l[2]?(I.test(l[2])&&(o=RegExp("</"+l[2],"g")),n=B):void 0!==l[3]&&(n=B):n===B?">"===l[0]?(n=o??O,c=-1):void 0===l[1]?c=-2:(c=n.lastIndex-l[2].length,r=l[1],n=void 0===l[3]?B:'"'===l[3]?D:F):n===D||n===F?n=B:n===R||n===j?n=O:(n=B,o=void 0);const h=n===B&&t[e+1].startsWith("/>")?" ":"";a+=n===O?i+L:c>=0?(s.push(r),i.slice(0,c)+M+i.slice(c)+E+h):i+E+(-2===c?e:h)}return[G(t,a+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class X{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let o=0,a=0;const n=t.length-1,r=this.parts,[l,c]=K(t,e);if(this.el=X.createElement(l,i),Y.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=Y.nextNode())&&r.length<n;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(M)){const e=c[a++],i=s.getAttribute(t).split(E),n=/([.?@])?(.*)/.exec(e);r.push({type:1,index:o,name:n[2],strings:i,ctor:"."===n[1]?it:"?"===n[1]?st:"@"===n[1]?ot:et}),s.removeAttribute(t)}else t.startsWith(E)&&(r.push({type:6,index:o}),s.removeAttribute(t));if(I.test(s.tagName)){const t=s.textContent.split(E),e=t.length-1;if(e>0){s.textContent=k?k.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],T()),Y.nextNode(),r.push({type:2,index:++o});s.append(t[e],T())}}}else if(8===s.nodeType)if(s.data===C)r.push({type:2,index:o});else{let t=-1;for(;-1!==(t=s.data.indexOf(E,t+1));)r.push({type:7,index:o}),t+=E.length-1}o++}}static createElement(t,e){const i=A.createElement("template");return i.innerHTML=t,i}}function Z(t,e,i=t,s){if(e===U)return e;let o=void 0!==s?i._$Co?.[s]:i._$Cl;const a=N(e)?void 0:e._$litDirective$;return o?.constructor!==a&&(o?._$AO?.(!1),void 0===a?o=void 0:(o=new a(t),o._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=o:i._$Cl=o),void 0!==o&&(e=Z(t,o._$AS(t,e.values),o,s)),e}class Q{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??A).importNode(e,!0);Y.currentNode=s;let o=Y.nextNode(),a=0,n=0,r=i[0];for(;void 0!==r;){if(a===r.index){let e;2===r.type?e=new tt(o,o.nextSibling,this,t):1===r.type?e=new r.ctor(o,r.name,r.strings,this,t):6===r.type&&(e=new at(o,this,t)),this._$AV.push(e),r=i[++n]}a!==r?.index&&(o=Y.nextNode(),a++)}return Y.currentNode=A,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class tt{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=J,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Z(this,t,e),N(t)?t===J||null==t||""===t?(this._$AH!==J&&this._$AR(),this._$AH=J):t!==this._$AH&&t!==U&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>z(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==J&&N(this._$AH)?this._$AA.nextSibling.data=t:this.T(A.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=X.createElement(G(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new Q(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=V.get(t.strings);return void 0===e&&V.set(t.strings,e=new X(t)),e}k(t){z(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const o of t)s===e.length?e.push(i=new tt(this.O(T()),this.O(T()),this,this.options)):i=e[s],i._$AI(o),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=$(t).nextSibling;$(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class et{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,o){this.type=1,this._$AH=J,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=J}_$AI(t,e=this,i,s){const o=this.strings;let a=!1;if(void 0===o)t=Z(this,t,e,0),a=!N(t)||t!==this._$AH&&t!==U,a&&(this._$AH=t);else{const s=t;let n,r;for(t=o[0],n=0;n<o.length-1;n++)r=Z(this,s[i+n],e,n),r===U&&(r=this._$AH[n]),a||=!N(r)||r!==this._$AH[n],r===J?t=J:t!==J&&(t+=(r??"")+o[n+1]),this._$AH[n]=r}a&&!s&&this.j(t)}j(t){t===J?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class it extends et{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===J?void 0:t}}class st extends et{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==J)}}class ot extends et{constructor(t,e,i,s,o){super(t,e,i,s,o),this.type=5}_$AI(t,e=this){if((t=Z(this,t,e,0)??J)===U)return;const i=this._$AH,s=t===J&&i!==J||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,o=t!==J&&(i===J||s);s&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class at{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Z(this,t)}}const nt=w.litHtmlPolyfillSupport;nt?.(X,tt),(w.litHtmlVersions??=[]).push("3.3.3");const rt=(t,e,i)=>{const s=i?.renderBefore??e;let o=s._$litPart$;if(void 0===o){const t=i?.renderBefore??null;s._$litPart$=o=new tt(e.insertBefore(T(),t),t,void 0,i??{})}return o._$AI(t),o},lt=globalThis;let ct=class extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=rt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return U}};ct._$litElement$=!0,ct.finalized=!0,lt.litElementHydrateSupport?.({LitElement:ct});const dt=lt.litElementPolyfillSupport;let ht;dt?.({LitElement:ct}),(lt.litElementVersions??=[]).push("4.2.2");const pt=new Map;function ut(t){if(!t)return null;const e=t.trim().toLowerCase();if(pt.has(e))return pt.get(e);let i=null;const s=/^#([0-9a-f]{3,8})$/.exec(e);if(s){let t=s[1];t.length<=4&&(t=[...t].map(t=>t+t).join(""));const e=e=>parseInt(t.slice(e,e+2),16);i=[e(0),e(2),e(4),t.length>=8?e(6)/255:1]}else if(!e.includes("var(")){const t=/^rgba?\(([^)]+)\)$/.exec(e);if(t){const e=t[1].split(/[\s,/]+/).filter(Boolean).map(t=>t.endsWith("%")?parseFloat(t)/100*255:parseFloat(t)),s=t[1].split(/[\s,/]+/).filter(Boolean)[3];i=[e[0],e[1],e[2],void 0===s?1:s.endsWith("%")?parseFloat(s)/100:parseFloat(s)]}else if("undefined"!=typeof document&&(void 0===ht&&(ht=document.createElement("canvas").getContext("2d")),ht)){ht.fillStyle="#010203",ht.fillStyle=e;const t=String(ht.fillStyle);"#010203"===t&&"#010203"!==e||(i=t.startsWith("#")?ut(t):ut(t.replace(/\s+/g,"")))}}return pt.set(e,i),i}function gt(t){const e=t=>{const e=t/255;return e<=.03928?e/12.92:((e+.055)/1.055)**2.4};return.2126*e(t[0])+.7152*e(t[1])+.0722*e(t[2])}const mt=new Map,ft=new Map;const vt=new Map,bt=new Map;function yt(t,e){const i=vt.get(t);if("loading"===i)return void bt.get(t)?.add(e);if(void 0!==i)return i;if("undefined"==typeof Image)return null;vt.set(t,"loading"),bt.set(t,new Set([e]));const s=e=>{vt.set(t,e);const i=bt.get(t);bt.delete(t),i?.forEach(t=>t())},o=new Image;o.crossOrigin="anonymous",o.onload=()=>{try{const t=48,e=document.createElement("canvas");e.width=t,e.height=t;const i=e.getContext("2d",{willReadFrequently:!0});i.drawImage(o,0,0,t,t),s(function(t){const e=new Map;for(let i=0;i<t.length;i+=4){if(t[i+3]<128)continue;const s=t[i],o=t[i+1],a=t[i+2],n=Math.max(s,o,a),r=Math.min(s,o,a),l=(n+r)/510,c=(.15+(n===r?0:(n-r)/(255-Math.abs(n+r-255))))*(l<.08||l>.94?.2:1),d=s>>5<<6|o>>5<<3|a>>5,h=e.get(d)??{n:0,r:0,g:0,b:0,w:0};h.n++,h.r+=s,h.g+=o,h.b+=a,h.w+=c,e.set(d,h)}let i;for(const t of e.values())(!i||t.w>i.w)&&(i=t);if(!i)return null;const s=t=>Math.round(t/i.n).toString(16).padStart(2,"0");return`#${s(i.r)}${s(i.g)}${s(i.b)}`}(i.getImageData(0,0,t,t).data))}catch{s(null)}},o.onerror=()=>s(null),o.src=t}const _t=(t,e,i)=>({key:t,label:e,kind:"color",default:i}),xt=(t,e,i,s,o)=>({key:t,label:e,kind:"px",default:i,min:s,max:o,step:1}),wt=(t=1)=>({key:"opacity",label:"Opacity",kind:"opacity",default:t,min:0,max:1,step:.01}),$t=(t,e,i,s=200)=>({key:t,label:e,kind:"percent",default:i,min:0,max:s,step:1}),kt={drop_shadow:{label:"Drop shadow",params:[_t("color","Colour","rgba(0,0,0,0.5)"),xt("x","X",0,-50,50),xt("y","Y",4,-50,50),xt("blur","Blur",10,0,60),wt(1)]},inner_shadow:{label:"Inner shadow",params:[_t("color","Colour","rgba(0,0,0,0.6)"),xt("x","X",2,-30,30),xt("y","Y",2,-30,30),xt("blur","Blur",4,0,30),wt(1)]},outer_glow:{label:"Outer glow",params:[_t("color","Colour","rgba(255,255,200,0.9)"),xt("size","Size",10,0,60),wt(1)]},inner_glow:{label:"Inner glow",params:[_t("color","Colour","rgba(255,255,255,0.8)"),xt("size","Size",6,0,30),wt(1)]},stroke:{label:"Stroke",params:[_t("color","Colour","#ffffff"),xt("size","Size",2,1,20),wt(1)]},color_overlay:{label:"Colour overlay",params:[_t("color","Colour","#ffd600"),wt(1)]},dominant_color:{label:"Dominant colour fill",params:[_t("fallback","Colour until it's known","#444444"),wt(1)]},gradient_overlay:{label:"Gradient overlay",params:[wt(1)]},bevel_emboss:{label:"Bevel and emboss",params:[xt("size","Size",3,1,20),{key:"depth",label:"Depth",kind:"number",default:3,min:1,max:20,step:.5},{key:"angle",label:"Light angle",kind:"angle",default:225,min:0,max:360,step:1},{key:"altitude",label:"Altitude",kind:"angle",default:40,min:5,max:90,step:1},_t("highlight","Highlight","#ffffff"),wt(.8)]},blur:{label:"Blur",params:[xt("amount","Amount",3,0,40)]},backdrop_blur:{label:"Backdrop blur",params:[xt("amount","Amount",8,0,40)]},brightness:{label:"Brightness",params:[$t("amount","Amount",120,300)]},contrast:{label:"Contrast",params:[$t("amount","Amount",130,300)]},saturation:{label:"Saturation",params:[$t("amount","Amount",150,300)]},hue_rotate:{label:"Hue rotate",params:[{key:"amount",label:"Degrees",kind:"angle",default:90,min:0,max:360,step:1}]},grayscale:{label:"Greyscale",params:[$t("amount","Amount",100,100)]},invert:{label:"Invert",params:[$t("amount","Amount",100,100)]},sepia:{label:"Sepia",params:[$t("amount","Amount",100,100)]}};function St(t){const e={type:t};for(const i of kt[t].params)e[i.key]=i.default;return"gradient_overlay"===t&&(e.gradient={type:"linear",angle:90,colors:["#ff6a00","#ee0979"]}),e}function Mt(t){const e=t.gradient;return e&&Array.isArray(e.colors)?e:{type:"linear",angle:Number(t.angle??90),colors:[String(t.from??"#ff6a00"),String(t.to??"#ee0979")]}}function Et(t,e){const i=kt[t.type]?.params.find(t=>t.key===e),s=t[e];return null==s||""===s?i?.default??0:s}const Ct=new Set(["inner_shadow","inner_glow","color_overlay","dominant_color","gradient_overlay","bevel_emboss"]),Lt=new Set(["drop_shadow","outer_glow","stroke"]);function At(t,e){return e&&!1!==t.enabled&&Lt.has(t.type)&&!!t.blend&&"normal"!==t.blend}function Tt(t,e){return e>=1?t:`color-mix(in srgb, ${t} ${Math.round(1e3*Math.max(0,e))/10}%, transparent)`}function Nt(t,e){const i=e=>Ot(Et(t,e)),s=e=>String(Et(t,e)),o=t=>H`<filter id=${e} x="-50%" y="-50%" width="200%" height="200%" color-interpolation-filters="sRGB">${t}</filter>`;switch(t.type){case"drop_shadow":return o(H`<feGaussianBlur in="SourceAlpha" stdDeviation=${i("blur")/2} result="b" />
        <feOffset in="b" dx=${i("x")} dy=${i("y")} result="o" />
        <feFlood flood-color=${s("color")} flood-opacity=${i("opacity")} result="c" />
        <feComposite in="c" in2="o" operator="in" />`);case"outer_glow":return o(H`<feGaussianBlur in="SourceAlpha" stdDeviation=${i("size")/2} result="b" />
        <feFlood flood-color=${s("color")} flood-opacity=${i("opacity")} result="c" />
        <feComposite in="c" in2="b" operator="in" />`);case"stroke":return o(H`<feMorphology in="SourceAlpha" operator="dilate" radius=${i("size")} result="d" />
        <feFlood flood-color=${s("color")} flood-opacity=${i("opacity")} result="c" />
        <feComposite in="c" in2="d" operator="in" result="s" />
        <feComposite in="s" in2="SourceAlpha" operator="out" />`);default:return}}const zt=["normal","multiply","screen","overlay","darken","lighten","color-dodge","color-burn","hard-light","soft-light","difference","exclusion","hue","saturation","color","luminosity"];function Pt(t,e){return e&&"normal"!==e?H`<feBlend in=${t} in2="SourceGraphic" mode=${String(e)} result="bl" /><feComposite in="bl" in2="SourceAlpha" operator="in" />`:H`<feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in=${t} /></feMerge>`}const Ot=t=>"number"==typeof t?t:parseFloat(String(t))||0,Rt=new Set(["inner_shadow","inner_glow","stroke","color_overlay","dominant_color","gradient_overlay","bevel_emboss"]),jt=t=>Rt.has(t.type);const Bt=t=>t.replace(/'/g,"").replace(/[<>&]/g,"");function Ft(t,e,i){let s=0;for(;s<e.length-1&&e[s+1]<i;)s++;if(i<=e[0])return t[0];if(i>=e[e.length-1])return t[t.length-1];const o=ut(t[s]),a=ut(t[s+1]);if(!o||!a)return t[s];const n=(i-e[s])/(e[s+1]-e[s]||1),r=o.map((t,e)=>t+(a[e]-t)*n);return`rgba(${Math.round(r[0])},${Math.round(r[1])},${Math.round(r[2])},${r[3].toFixed(3)})`}function Dt(t,e,i){const s=e=>Ot(Et(t,e)),o=e=>String(Et(t,e));switch(t.type){case"inner_shadow":case"inner_glow":{const i="inner_glow"===t.type,a=i?0:s("x"),n=i?0:s("y"),r=s(i?"size":"blur");return H`<filter id=${e} x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">
        <feComponentTransfer in="SourceAlpha" result="inv"><feFuncA type="table" tableValues="1 0" /></feComponentTransfer>
        <feOffset in="inv" dx=${a} dy=${n} result="off" />
        <feGaussianBlur in="off" stdDeviation=${r/2} result="b" />
        <feFlood flood-color=${o("color")} flood-opacity=${s("opacity")} result="c" />
        <feComposite in="c" in2="b" operator="in" result="sh" />
        <feComposite in="sh" in2="SourceAlpha" operator="in" result="inner" />
        ${Pt("inner",t.blend)}
      </filter>`}case"stroke":return H`<filter id=${e} x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">
        <feMorphology in="SourceAlpha" operator="dilate" radius=${s("size")} result="d" />
        <feFlood flood-color=${o("color")} flood-opacity=${s("opacity")} result="c" />
        <feComposite in="c" in2="d" operator="in" result="s" />
        <feMerge><feMergeNode in="s" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>`;case"dominant_color":case"color_overlay":return H`<filter id=${e} color-interpolation-filters="sRGB">
        <feFlood flood-color=${o("dominant_color"===t.type?"fallback":"color")} flood-opacity=${s("opacity")} result="c" />
        <feComposite in="c" in2="SourceAlpha" operator="in" result="o" />
        ${Pt("o",t.blend)}
      </filter>`;case"gradient_overlay":return H`<filter id=${e} x="0" y="0" width="1" height="1" primitiveUnits="objectBoundingBox" color-interpolation-filters="sRGB">
        <feImage href=${function(t,e,i){e=Math.max(1,e),i=Math.max(1,i);const s=t.colors.length?t.colors:["#000","#fff"],o=s.length,a=s.map((e,i)=>"number"==typeof t.stops?.[i]?t.stops[i]:o>1?i/(o-1)*100:0),n=s.map((t,e)=>`<stop offset='${a[e]/100}' stop-color='${Bt(t)}'/>`).join("");let r;if("radial"===t.type)r=`<defs><radialGradient id='g' gradientUnits='userSpaceOnUse' cx='${e/2}' cy='${i/2}' r='${Math.hypot(e,i)/2}'>${n}</radialGradient></defs><rect width='${e}' height='${i}' fill='url(#g)'/>`;else if("conic"===t.type){const o=Math.hypot(e,i),n=e/2,l=i/2,c=Number(t.angle??0),d=[];for(let t=0;t<360;t++){const e=t=>{const e=(c+t-90)*Math.PI/180;return`${(n+o*Math.cos(e)).toFixed(2)},${(l+o*Math.sin(e)).toFixed(2)}`};d.push(`<path d='M${n},${l}L${e(t)}L${e(t+1.5)}Z' fill='${Bt(Ft(s,a,t/360*100+100/720))}'/>`)}r=d.join("")}else{const s=Number(t.angle??180)*Math.PI/180,o=Math.abs(e*Math.sin(s))+Math.abs(i*Math.cos(s)),a=Math.sin(s)*o/2,l=-Math.cos(s)*o/2;r=`<defs><linearGradient id='g' gradientUnits='userSpaceOnUse' x1='${e/2-a}' y1='${i/2-l}' x2='${e/2+a}' y2='${i/2+l}'>${n}</linearGradient></defs><rect width='${e}' height='${i}' fill='url(#g)'/>`}return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${e}' height='${i}' viewBox='0 0 ${e} ${i}' preserveAspectRatio='none'>${r}</svg>`)}`}(Mt(t),i?.width||100,i?.height||100)} x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="g" />
        <feComponentTransfer in="g" result="ga"><feFuncA type="linear" slope=${s("opacity")} /></feComponentTransfer>
        <feComposite in="ga" in2="SourceAlpha" operator="in" result="o" />
        ${Pt("o",t.blend)}
      </filter>`;case"bevel_emboss":return H`<filter id=${e} color-interpolation-filters="sRGB">
        <feGaussianBlur in="SourceAlpha" stdDeviation=${s("size")} result="b" />
        <feSpecularLighting in="b" surfaceScale=${s("depth")} specularConstant="1" specularExponent="18" lighting-color=${o("highlight")} result="spec">
          <feDistantLight azimuth=${s("angle")} elevation=${s("altitude")} />
        </feSpecularLighting>
        <feComposite in="spec" in2="SourceAlpha" operator="in" result="si" />
        <feComponentTransfer in="si" result="sio"><feFuncA type="linear" slope=${s("opacity")} /></feComponentTransfer>
        ${t.blend&&"normal"!==t.blend?Pt("sio",t.blend):H`<feComposite in="SourceGraphic" in2="sio" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" />`}
      </filter>`;default:return}}function It(t){if(Array.isArray(t.effects))return t.effects;const e=[];t.tint&&e.push({type:"color_overlay",color:t.tint,opacity:1}),void 0!==t.blur&&0!==Ot(t.blur)&&e.push({type:"blur",amount:Ot(t.blur)});const i=t.shadow;return i&&"none"!==i&&("string"==typeof i?e.push({type:"drop_shadow",css:i}):e.push({type:"drop_shadow",x:Ot(i.x??0),y:Ot(i.y??4),blur:Ot(i.blur??8),color:i.color??"rgba(0,0,0,0.4)"})),void 0!==t.backdrop_blur&&0!==Ot(t.backdrop_blur)&&e.push({type:"backdrop_blur",amount:Ot(t.backdrop_blur)}),e}const qt=["sun","mon","tue","wed","thu","fri","sat"];function Wt(t){const e=/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(t.trim());if(e)return 60*Number(e[1])+Number(e[2])+(e[3]?Number(e[3])/60:0)}const Ht=t=>"undefined"!=typeof window&&"function"==typeof window.matchMedia&&window.matchMedia(t).matches;function Ut(t){return null==t?[]:(Array.isArray(t)?t:[t]).map(t=>String(t))}function Jt(t,e){if(null==e||""===e)return;if("number"==typeof e)return e;const i=Number(e);if(!Number.isNaN(i))return i;const s=t.states[e]?.state,o=Number(s);return void 0===s||Number.isNaN(o)?void 0:o}function Vt(t){return Ut(t).flatMap(t=>t.split(",")).map(t=>t.trim()).filter(Boolean)}function Yt(t,e,i){const s=t.states[e],o=t.states[i];if(!s)return!1;if("zone.home"===i&&"home"===s.state)return!0;if(o&&s.state===o.attributes?.friendly_name)return!0;if(s.state===i.replace(/^zone\./,""))return!0;const a=Number(s.attributes?.latitude),n=Number(s.attributes?.longitude),r=Number(o?.attributes?.latitude),l=Number(o?.attributes?.longitude),c=Number(o?.attributes?.radius??100);if(![a,n,r,l].every(Number.isFinite))return!1;const d=Math.PI/180,h=Math.sin((r-a)*d/2)**2+Math.cos(a*d)*Math.cos(r*d)*Math.sin((l-n)*d/2)**2;return 12742e3*Math.asin(Math.sqrt(h))<=c+Number(s.attributes?.gps_accuracy??0)}function Gt(t){if(null==t||""===t)return 0;if("number"==typeof t)return 1e3*t;if("object"==typeof t){const e=t;return 1e3*(60*(60*(e.hours??0)+(e.minutes??0))+(e.seconds??0))}const e=/^(-)?(\d+):(\d{2})(?::(\d{2}))?$/.exec(String(t).trim());return e?(e[1]?-1:1)*(60*(60*Number(e[2])+Number(e[3]))+Number(e[4]??0))*1e3:1e3*Number(t)||0}function Kt(t,e,i){const s=t.states["sun.sun"],o=Date.parse(String(s?.attributes?.["sunrise"===e?"next_rising":"next_setting"]??""));if(Number.isNaN(o))return;return new Date(o).toDateString()===i.toDateString()?o:o-864e5}const Xt=new Map,Zt="layer-card-template";function Qt(t,e){const i=String(t.value_template??"");if(!i)return!1;if(!Xt.has(i)){Xt.set(i,void 0);const t=e.connection;t?.subscribeMessage?.(t=>{if(!t||!("result"in t))return;const e=function(t){if("boolean"==typeof t)return t;if("number"==typeof t)return 0!==t;const e=String(t??"").trim().toLowerCase();if(["true","yes","on","enable"].includes(e))return!0;const i=Number(e);return""!==e&&!Number.isNaN(i)&&0!==i}(t.result);Xt.get(i)!==e&&(Xt.set(i,e),"undefined"!=typeof window&&window.dispatchEvent(new Event(Zt)))},{type:"render_template",template:i})?.catch(()=>{})}return!0===Xt.get(i)}function te(t,e){const i=function(t,e){const i="string"==typeof t.entity_id?t.entity_id:void 0;if(i&&e.states[i])return i;const s=e.entities??{},o=Object.values(s),a=i?o.find(t=>t.id===i):void 0;if(a)return a.entity_id;const n=t.domain?`${t.domain}.`:"",r=o.filter(e=>e.device_id&&e.device_id===t.device_id&&e.entity_id.startsWith(n));return r.find(t=>e.states[t.entity_id])?.entity_id??r[0]?.entity_id}(t,e),s=i?e.states[i]:void 0;if(!s)return!1;const o=String(t.type??""),a=i=>{const s=Number(i);return null!=i&&""!==i&&!Number.isNaN(s)&&((void 0===t.above||s>Number(Jt(e,t.above)))&&(void 0===t.below||s<Number(Jt(e,t.below))))},n=i.split(".")[0];if("is_position"===o)return a(s.attributes?.current_position);if("is_tilt_position"===o)return a(s.attributes?.current_tilt_position);if("is_hvac_mode"===o)return s.state===t.hvac_mode;if("is_preset_mode"===o)return s.attributes?.preset_mode===t.preset_mode;if("is_mode"===o)return s.attributes?.mode===t.mode;if("selected_option"===o)return s.state===t.option;if("is_value"===o||"sensor"===n||"number"===n||"input_number"===n)return a(s.state);if("binary_sensor"===n)return/^is_(no|not)_|^is_off$/.test(o)?"off"===s.state:"on"===s.state;if("is_not_home"===o)return"not_home"===s.state;const r=/^is_(not_)?(.+)$/.exec(o);if(!r)return!1;const l=r[2];return r[1]?s.state!==l:s.state===l}function ee(t,e,i=Ht,s=()=>new Date){const o=t.entity_id||t.entity;switch(t.condition){case"numeric_state":{const i=function(t,e,i){if(!e)return;const s=t.states[e];if(s){if(i){const t=s.attributes?.[i];return null==t?void 0:String(t)}return s.state}}(e,o,t.attribute),s=Number(i);if(void 0===i||""===i||Number.isNaN(s))return!1;const a=Jt(e,t.above),n=Jt(e,t.below);return(void 0===t.above||void 0!==a&&s>a)&&(void 0===t.below||void 0!==n&&s<n)}case"screen":return!!t.media_query&&i(t.media_query);case"user":return!!e.user&&Ut(t.users).includes(e.user.id);case"time":return function(t,e){if(t.weekdays?.length&&!t.weekdays.includes(qt[e.getDay()]))return!1;const i=60*e.getHours()+e.getMinutes()+e.getSeconds()/60,s=t.after?Wt(t.after):void 0,o=t.before?Wt(t.before):void 0;return void 0!==s&&void 0!==o&&s>o?i>=s||i<o:!(void 0!==s&&i<s||void 0!==o&&i>=o)}(t,s());case"location":{const i=e.user?.id,s=i?Object.values(e.states).find(t=>t.entity_id.startsWith("person.")&&t.attributes?.user_id===i):void 0;if(!s)return!1;if(t.target&&"object"==typeof t.target){const i=function(t,e){const i=new Set(Vt(e.entity_id).filter(t=>t.startsWith("zone."))),s=Object.values(t.entities??{}).filter(t=>t.entity_id.startsWith("zone.")),o=t.areas??{},a=new Set(Vt(e.area_id));for(const t of Vt(e.floor_id))for(const[e,i]of Object.entries(o))i.floor_id===t&&a.add(e);const n=new Set(Vt(e.label_id));for(const t of s)(t.area_id&&a.has(t.area_id)||t.labels?.some(t=>n.has(t)))&&i.add(t.entity_id);return[...i]}(e,t.target),o="active_zone"===t.match_mode?i.some(t=>s.state===e.states[t]?.attributes?.friendly_name||"zone.home"===t&&"home"===s.state):i.some(t=>Yt(e,s.entity_id,t));return!!o||!0===t.away&&"not_home"===s.state}return!!Ut(t.locations).includes(s.state)||!0===t.away&&"not_home"===s.state}case"device":return te(t,e);case"sun":return function(t,e,i){const s=i.getTime();if(t.after){const o=Kt(e,String(t.after),i);if(void 0===o||s<o+Gt(t.after_offset))return!1}if(t.before){const o=Kt(e,String(t.before),i);if(void 0===o||s>=o+Gt(t.before_offset))return!1}return!0}(t,e,s());case"zone":{const i=Vt(t.entity_id??t.entity),s=Vt(t.zone);return i.length>0&&s.length>0&&i.every(t=>s.some(i=>Yt(e,t,i)))}case"template":return Qt(t,e);case"and":return!t.conditions||ie(t.conditions,e,i,s);case"or":return!t.conditions||t.conditions.some(t=>ee(t,e,i,s));case"not":return!t.conditions||!ie(t.conditions,e,i,s);default:{const i=o?e.states[o]:void 0;let s="unknown";if(i)if(t.attribute){const e=i.attributes?.[t.attribute];s=null==e?"unknown":String(e)}else s=i.state;const a=t.state??t.state_not;if(void 0===a)return!1;const n=Ut(a);for(const t of[...n])e.states[t]&&n.push(e.states[t].state);return void 0!==t.state&&null!==t.state?n.includes(s):!n.includes(s)}}}function ie(t,e,i=Ht,s=()=>new Date){return(t??[]).every(t=>ee(t,e,i,s))}function se(t,e=new Set){for(const i of t??[])"screen"===i.condition&&i.media_query&&e.add(i.media_query),i.conditions&&se(i.conditions,e);return e}function oe(t){return(t??[]).some(t=>"time"===t.condition||"sun"===t.condition||oe(t.conditions))}function ae(t,e){for(const i of t??[])if(i){if("location"===i.condition)return!1;if("device"===i.condition||"template"===i.condition)return!1;if("sun"===i.condition&&e.add("sun.sun"),"zone"===i.condition)for(const t of[...Vt(i.zone),...Vt(i.entity_id)])e.add(t);for(const t of[i.entity,i.entity_id])"string"==typeof t&&t&&e.add(t);for(const t of[...Ut(i.state),...Ut(i.state_not),i.above,i.below])"string"==typeof t&&t.includes(".")&&e.add(t);if(i.conditions&&!ae(i.conditions,e))return!1}return!0}function ne(){const t=window;if(!t.__layerCardBus){const e=new EventTarget;e.active=0,e.selected=-1,e.multi=[],e.cards=new Set;let i={};try{i=JSON.parse(localStorage.getItem("layer-card-view")??"{}")}catch{}e.grid=Number(i.grid)||0,e.rulers=!!i.rulers,e.dashWidth=0,e.widthMode="auto",e.customWidth=1200,e.rects=[],e.canvas={width:0,height:0},e.mode="move",e.showAll=!!i.showAll,e.layout="",e.scene="",t.__layerCardBus=e}return t.__layerCardBus}function re(t,e){ne().dispatchEvent(new CustomEvent(t,{detail:e}))}function le(t,e="%"){if(null==t||""===t)return e;if("number"==typeof t)return"%";const i=t.trim();return"auto"===i?"auto":i.endsWith("px")?"px":"%"}const ce=(t,e)=>Math.round(t/e)*e;function de(t,e,i,s){if("px"===(s??le(i))||e<=0)return`${Math.round(t)}px`;const o=Number(ce(t/e*100,.1).toFixed(1));return"string"==typeof i&&i.trim().endsWith("%")?`${o}%`:o}function he(t,e,i,s){if("auto"===e)return"auto";const o="auto"===le(t)||void 0===t?s:function(t,e,i=0){if(null==t||""===t)return i;if("number"==typeof t)return t/100*e;const s=t.trim();return"auto"===s?i:s.endsWith("px")?parseFloat(s):parseFloat(s)/100*e}(t,i,s);return"px"===e?`${Math.round(o)}px`:Number(ce(o/i*100,.1).toFixed(1))}function pe(t,e,i){const s=[...t],[o]=s.splice(e,1);return s.splice(Math.max(0,Math.min(s.length,i)),0,o),s}function ue(t,e){if(t.length<3)return t;const i="x"===e?"left":"top",s="x"===e?"width":"height",o=t.map((t,e)=>({r:t,i:e})).sort((t,e)=>t.r[i]-e.r[i]),a=o[0].r,n=o[o.length-1].r,r=o.reduce((t,e)=>t+e.r[s],0),l=(n[i]+n[s]-a[i]-r)/(o.length-1),c=[...t];let d=a[i];for(const t of o)c[t.i]={...t.r,[i]:d},d+=t.r[s]+l;return c}const ge=[{id:"iphone",label:"iPhone",width:393,height:852,orientation:"portrait"},{id:"iphone_max",label:"iPhone Pro Max / Plus",width:430,height:932,orientation:"portrait"},{id:"ipad_97",label:'iPad, older 9.7"',width:768,height:1024,orientation:"landscape"},{id:"ipad_102",label:'iPad, 10.2"',width:810,height:1080,orientation:"landscape"},{id:"ipad_11",label:'iPad, newer 11" / Air',width:820,height:1180,orientation:"landscape"},{id:"ipad_pro_13",label:'iPad Pro 12.9" / 13"',width:1024,height:1366,orientation:"landscape"},{id:"hd_16_9",label:"16:9 (1920 × 1080)",width:1080,height:1920,orientation:"landscape"},{id:"4_3",label:"4:3 (1024 × 768)",width:768,height:1024,orientation:"landscape"}];function me(t,e){const i=Math.min(t.width,t.height),s=Math.max(t.width,t.height);return"portrait"===e?{width:i,height:s}:{width:s,height:i}}function fe(t,e,i,s="width"){if(t.width<=0||t.height<=0||e<=0)return 1;const o=e/t.width;return"screen"===s&&i>0?Math.min(o,i/t.height):o}const ve=["x","y","width","height","rotation","hidden"];function be(t,e,i){if(!i||!t)return e;const s={},o={};for(const[t,i]of Object.entries(e))(ve.includes(t)?s:o)[t]=i;if(!Object.keys(s).length)return e;const a={...t.layouts?.[i]??{},...s};for(const t of Object.keys(a))void 0===a[t]&&delete a[t];return{...o,layouts:{...t.layouts??{},[i]:a}}}function ye(t,e){const i=e?t.layouts?.[e]:void 0;return i?{...t,...i}:t}const _e=["x","y","width","height","rotation","opacity","hidden","background","color","radius","blur"];function xe(t,e,i){if(!i||!t)return e;const s={},o={};for(const[t,i]of Object.entries(e))(_e.includes(t)?s:o)[t]=i;if(!Object.keys(s).length)return e;const a={...t.scenes?.[i]??{},...s};for(const t of Object.keys(a))void 0===a[t]&&delete a[t];const n={...t.scenes??{},[i]:a};return Object.keys(a).length||delete n[i],{...o,scenes:Object.keys(n).length?n:void 0}}function we(t,e){const i=e?t.scenes?.[e]:void 0;return i?{...t,...i}:t}function $e(t,e){const i=e?t.layouts?.find(t=>t.id===e)?.design:void 0,s=i&&i.width>0&&i.height>0?i:t.design,o=Math.max(1,Math.round(Number(s?.pages)||1)),a=Math.max(1,Math.round(Number(s?.pages_across)||1));return s&&(o>1||a>1)?{...s,height:s.height*o,width:s.width*a,pages:o,pages_across:a}:s}function ke(t){return t?t.width/Math.max(1,Math.round(Number(t.pages_across)||1)):0}function Se(t){if(!t)return 0;const e=Math.max(1,Math.round(Number(t.pages)||1));return t.height/e}function Me(t,e,i){return"number"==typeof t?Math.round(t*e/i*100)/100:"string"==typeof t&&/^-?[\d.]+%$/.test(t.trim())?Math.round(parseFloat(t)*e/i*100)/100+"%":t}function Ee(t){const e=new Map;return t.forEach((t,i)=>{t.id&&(t.folder||t.share)&&e.set(t.id,i)}),e}function Ce(t){const e=Ee(t),i=[],s=new Map;t.forEach((o,a)=>{const n=void 0!==o.parent?e.get(o.parent):void 0;if(void 0===n||n===a||o.share&&t[n].share)i.push(a);else{const t=s.get(n)??[];t.push(a),s.set(n,t)}});const o=new Set,a=t=>{if(!o.has(t)){o.add(t);for(const e of s.get(t)??[])a(e)}};return i.forEach(a),t.forEach((t,e)=>{if(!o.has(e)){for(const[t,i]of s)i.includes(e)&&s.set(t,i.filter(t=>t!==e));i.push(e),a(e)}}),i.sort((t,e)=>t-e),{top:i,kids:s}}function Le(t,e){const{kids:i}=Ce(t),s=[],o=t=>{for(const a of i.get(t)??[])s.includes(a)||a===e||(s.push(a),o(a))};return o(e),s}let Ae=0;function Te(t){return`${t}_${Date.now().toString(36)}${(++Ae).toString(36)}`}function Ne(t,e,i){if(!t||!e||!i||i.length<8||!i.some(t=>Number(t)))return;const s=i.map(t=>Number(t)||0),o=s[0]/100*t,a=s[1]/100*e,n=t+s[2]/100*t,r=s[3]/100*e,l=t+s[4]/100*t,c=e+s[5]/100*e,d=s[6]/100*t,h=e+s[7]/100*e,p=o-n+l-d,u=a-r+c-h,g=n-l,m=d-l,f=r-c,v=h-c,b=g*v-m*f;if(!b)return;const y=(p*v-m*u)/b,_=(g*u-p*f)/b,x=d-o+_*d,w=r-a+y*r,$=h-a+_*h,k=t=>Number(t.toFixed(8));return`matrix3d(${k((n-o+y*n)/t)}, ${k(w/t)}, 0, ${k(y/t)}, ${k(x/e)}, ${k($/e)}, 0, ${k(_/e)}, 0, 0, 1, 0, ${k(o)}, ${k(a)}, 0, 1)`}function ze(t){if(!t||"undefined"==typeof performance||!performance.getEntriesByName)return 0;try{const e=new URL(t,location.href).href,i=performance.getEntriesByName(e)[0];return i&&(i.decodedBodySize||i.encodedBodySize||i.transferSize)||0}catch{return 0}}const Pe=t=>`${(t/1048576).toFixed(1)} MB`;function Oe(t){const e=(t.layers??[]).map((t,e)=>{const i=function(t){let e=1;const i=[];let s;const o=Array.isArray(t.effects)?t.effects:[],a=o.filter(t=>t&&"backdrop_blur"===t.type).length+(/backdrop-filter/.test(String(t.css??""))?1:0);a&&(e+=6*a,i.push(a>1?`${a} background blurs`:"background blur"),s="Background blur redraws whatever is behind on every change. A see-through colour looks close and costs little.");const n=o.filter(t=>t&&/blur|shadow|glow|stroke/.test(String(t.type))&&"backdrop_blur"!==t.type).length;if(n&&(e+=1.5*n,i.push(`${n} effect${n>1?"s":""}`)),t.video){const o=/camera|webrtc|go2rtc|youtube/.test(String(t.video.source??""));e+=o?10:8,i.push(o?"live stream":"video"),s??="Videos and streams keep the tablet busy all the time. Hide them with a condition when nobody's looking."}t.background_video&&(e+=8,i.push("video background"));const r=t.picture?.url??t.background_image?.url;if(r){const t=ze(r);e+=1+Math.min(10,t/524288),t>1572864?(i.push(`picture ${Pe(t)}`),s??=`This picture is ${Pe(t)}. Saving it at the screen's size (about 1.5 MB or less) loads faster and uses less memory.`):i.push("picture")}if(t.animation&&t.animation.type&&"none"!==t.animation.type){const s="infinite"===t.animation.repeat||/pulse|spin|float|glow|breathe|shimmer/.test(String(t.animation.type));e+=s?3:1,i.push(s?"looping animation":"animation")}return t.blend_mode&&"normal"!==t.blend_mode&&(e+=1,i.push(`${t.blend_mode} blend`)),t.card&&(e+=1.5),{cost:e,why:i,tip:s}}(t);return{index:e,name:t.name??`Layer ${e+1}`,...i}});let i=e.reduce((t,e)=>t+e.cost,0);t.background_video&&(i+=8);const s=ze(t.background_image?.url);i+=t.background_image?1+Math.min(10,s/524288):0;return{score:i,level:i<45?"light":i<90?"medium":"heavy",items:e.filter(t=>t.why.length).sort((t,e)=>e.cost-t.cost)}}const Re=["#ffffff","#000000","#03a9f4","#ff9800","#4caf50","#f44336","#9c27b0","#ffeb3b","transparent"];function je(t){const{dialog:e,view:i}=t,s=ne(),o=window.matchMedia("(max-width: 700px)"),a=window.matchMedia("(pointer: coarse)"),n=e.querySelector(".pmenu"),r=e.querySelector(".pm-back"),l=e.querySelector(".p-strip"),c=e.querySelector(".p-title"),d=e.querySelector(".p-hint"),h=e.querySelector(".p-ht");let p="",u="move",g=!1;const m=()=>e.classList.contains("phone"),f=()=>{const t=(()=>{try{return JSON.parse(s.configJson??"null")??void 0}catch{return}})()?.layers?.[s.selected];return t?we(ye(t,s.layout||void 0),s.scene||void 0):void 0},v=(t,e=!0)=>s.dispatchEvent(new CustomEvent("set-layer",{detail:{patch:t,commit:e}})),b=t=>s.dispatchEvent(new CustomEvent("menu",{detail:t}));let y=0;const _=(t,e)=>{if(e)try{if(localStorage.getItem(`layer-card-hint-${e}`))return;localStorage.setItem(`layer-card-hint-${e}`,"1")}catch{}d.textContent=t,d.classList.add("on"),clearTimeout(y),y=window.setTimeout(()=>d.classList.remove("on"),3200)},x=i=>{p=i,e.classList.toggle("page-open",!!i&&m());const s=t.editor();s&&(m()?s.setAttribute("sheet",i||"layers"):s.removeAttribute("sheet")),h.textContent="layers"===i?"Layers":"add"===i?"Add":"settings"===i?f()?.name??"Settings":"","add"!==i&&b("close-popups")},w=t=>null==t||""===t?"–":"number"==typeof t?Math.round(10*t)/10+"%":String(t),$=(t,e)=>{if("string"==typeof t&&/px$/.test(t))return`${Math.max(1,Math.round(parseFloat(t)+4*e))}px`;const i="number"==typeof t?t:parseFloat(String(t??0))||0,s=Math.max(.5,Math.round(10*(i+e))/10);return"string"==typeof t?`${s}%`:s},k=t=>t.text?"text":t.shape?"shape":t.control?"control":t.picture?"picture":t.card?"card":"other",S=(t,e)=>{const i=document.createElement("div");i.className="sw";for(const s of Re){const o=document.createElement("button");o.style.background="transparent"===s?"repeating-conic-gradient(#888 0 25%, #ccc 0 50%) 0 0 / 10px 10px":s,o.title=s,(t??"").toLowerCase()===s&&o.classList.add("on"),o.addEventListener("click",()=>e(s)),i.appendChild(o)}const s=document.createElement("label");s.title="Any colour";const o=document.createElement("input");return o.type="color",o.value=/^#[0-9a-f]{6}$/i.test(t??"")?t:"#03a9f4",o.addEventListener("input",()=>e(o.value)),s.appendChild(o),i.appendChild(s),i},M=(t,e,i,s,o)=>{const a=document.createElement("input");return a.type="range",a.min=String(t),a.max=String(e),a.step=String(i),a.value=String(s),a.addEventListener("input",()=>o(Number(a.value),!1)),a.addEventListener("change",()=>o(Number(a.value),!0)),a},E=t=>{const e=document.createElement("div");return e.innerHTML=t,e.firstElementChild},C=t=>E(`<div class="lbl">${t}</div>`),L=(t,e,i="pb")=>{const s=document.createElement("button");return s.className=i,s.textContent=t,s.addEventListener("click",e),s},A=()=>{const i=f();if(l.textContent="",e.querySelectorAll(".p-chips [data-chip]").forEach(t=>t.classList.toggle("on",t.dataset.chip===u)),i)if("move"===u){const e=E(`<div class="row"><div class="num"><small>X</small><b class="vx">${w(i.x)}</b></div><div class="num"><small>Y</small><b class="vy">${w(i.y)}</b></div></div>`);l.appendChild(e);const s=E('<div class="row"></div>');for(const[e,i]of[["ArrowLeft","◀"],["ArrowUp","▲"],["ArrowDown","▼"],["ArrowRight","▶"]])s.appendChild(L(i,()=>t.card()?.nudge(e,g)));const o=L(g?"10 px":"1 px",()=>{g=!g,o.textContent=g?"10 px":"1 px"});o.classList.add("wide"),s.appendChild(o),l.appendChild(s),l.appendChild(E('<div class="muted">Drag anywhere on the canvas to move it, finer than your finger.</div>'))}else if("size"===u){for(const t of["width","height"]){const e=E('<div class="row"></div>'),s=E(`<div class="num"><small>${"width"===t?"Width":"Height"}</small><b class="v${t[0]}">${w(i[t])}</b></div>`);e.appendChild(L("−",()=>v({[t]:$(f()?.[t],-1)}))),e.appendChild(s),e.appendChild(L("+",()=>v({[t]:$(f()?.[t],1)}))),l.appendChild(e)}l.appendChild(C(`Rotation <span class="vr">${Math.round(Number(i.rotation??0))}°</span>`)),l.appendChild(M(-180,180,1,Number(i.rotation??0),(t,e)=>v({rotation:t||void 0},e)))}else if("style"===u){const t=k(i);if("text"===t){l.appendChild(C("Text colour")),l.appendChild(S(i.text?.color,t=>v({text:{...f().text,color:t}}))),l.appendChild(C("Size")),l.appendChild(M(8,160,1,Number(i.text?.size??24),(t,e)=>v({text:{...f().text,size:t}},e)));const t=E('<div class="row"></div>'),e=Number(i.text?.weight??400)>=600||"bold"===i.text?.weight,s=L("B  Bold",()=>v({text:{...f().text,weight:e?400:700}}));s.classList.add("wide"),e&&s.classList.add("on"),t.appendChild(s);for(const[e,s]of[["left","⟸"],["center","≡"],["right","⟹"]]){const o=L(s,()=>v({text:{...f().text,align:e}}));(i.text?.align??"left")===e&&o.classList.add("on"),t.appendChild(o)}l.appendChild(t)}else"shape"===t?(l.appendChild(C("Fill")),l.appendChild(S(i.shape?.fill,t=>v({shape:{...f().shape,fill:t,gradient:void 0}})))):"control"===t?(l.appendChild(C("Colour")),l.appendChild(S(i.control?.color,t=>v({control:{...f().control,color:t}})))):(l.appendChild(C("Background")),l.appendChild(S("string"==typeof i.background?i.background:void 0,t=>v({background:"transparent"===t?void 0:t}))));if("text"!==t){const e="shape"===t&&"rectangle"===(i.shape?.type??"rectangle"),s=e?Number(i.shape?.radius??0):parseFloat(String(i.radius??0))||0;l.appendChild(C("Corners")),l.appendChild(M(0,80,1,s,(t,i)=>v(e?{shape:{...f().shape,radius:t||void 0}}:{radius:t||void 0},i)))}l.appendChild(C("Opacity")),l.appendChild(M(0,1,.01,Number(i.opacity??1),(t,e)=>v({opacity:t>=1?void 0:t},e)))}else if("entity"===u){const e=k(i),o="control"===e?i.control?.entity:"card"===e?i.card?.entity:i.entity;if("text"===e)l.appendChild(E('<div class="muted">Text shows live values: double-tap the text, then ＋ Value.</div>')),l.appendChild(L("✎ Edit the text",()=>s.dispatchEvent(new CustomEvent("edit-text-request",{detail:{index:s.selected,selectAll:!1}})),"pb wide"));else if("control"===e||"card"===e||i.entity){const i=t=>{const i=f();v("control"===e?{control:{...i.control,entity:t}}:"card"===e?{card:{...i.card,entity:t}}:{entity:t||void 0})},s=t.hass();if(s&&customElements.get("ha-selector")){const t=document.createElement("ha-selector");t.className="ent",t.hass=s,t.selector={entity:{}},t.value=o,t.label="Entity",t.addEventListener("value-changed",t=>{t.stopPropagation(),i(String(t.detail?.value??""))}),l.appendChild(t)}else{const t=document.createElement("select"),e=o?.split(".")[0],a=Object.keys(s?.states??{}).filter(t=>!e||t.startsWith(`${e}.`)).sort();t.innerHTML=a.map(t=>`<option value="${t}" ${t===o?"selected":""}>${String(s?.states[t]?.attributes?.friendly_name??t).replace(/</g,"&lt;")}</option>`).join(""),t.addEventListener("change",()=>i(t.value)),l.appendChild(t)}}else l.appendChild(E('<div class="muted">This layer doesn\'t follow an entity. You can show it only when an entity is on, in All settings › When.</div>')),l.appendChild(L("⋯ All settings",()=>x("settings"),"pb wide"))}else if("tap"===u){const t=i.tap_action?.action??"none",e=i.control?.entity??i.card?.entity??i.entity;l.appendChild(C("When tapped"));const s=E('<div class="row"></div>'),o=[["none","Nothing"],["toggle","Toggle"],["more-info","More info"]];for(const[i,a]of o){const o=L(a,()=>v({tap_action:"none"===i?void 0:{action:i,...e?{entity:e}:{}}}),"pb wide");t===i&&o.classList.add("on"),s.appendChild(o)}l.appendChild(s);const a=!["none","toggle","more-info"].includes(t);l.appendChild(L(a?`${t}… (change in All settings)`:"Other: open a page, a popup, a scene…",()=>x("settings"),"pb wide"))}},T=()=>{const t=s.selected>=0;e.classList.toggle("has-sel",t&&m());const i=f();c.textContent=t?i?.name??"Layer":"Layer Card";const o=e.querySelector('.p-acts [data-p="lock"]');o?.classList.toggle("on",!!i?.locked),o&&(o.lastChild.textContent=i?.locked?"Locked":"Lock")};let N=0;let z=-1;const P=()=>{if(T(),m()){if(s.selected>=0&&s.selected!==z){u="move",A(),"layers"!==p&&"add"!==p||x("");const e=s.selected;window.setTimeout(()=>{0===N&&s.selected===e&&(e=>{const i=t.card(),o=s.rects[e];if(!i||!o?.width||!o.height)return;let a=i.viewInfo;const n=o.width*a.scale,r=o.height*a.scale;if(n<120||r<40){const t=Math.min(4,Math.max(a.scale,Math.min(.55*a.viewW/o.width,.4*a.viewH/o.height)));i.zoomTo(t),a=i.viewInfo}const l=a.offsetX+(o.left+o.width/2)*a.scale,c=a.offsetY+(o.top+o.height/2)*a.scale;(!(l>40&&l<a.viewW-40&&c>40&&c<a.viewH-40)||n<120||r<40)&&i.panBy(a.viewW/2-l,.45*a.viewH-c)})(e)},260),_("Tip: drag anywhere on the canvas to move it","remote-drag")}else s.selected>=0&&A();s.selected<0&&"settings"===p&&x(""),z=s.selected}},O=()=>{T(),m()&&s.selected>=0&&(()=>{const t=f();if(!t)return;const e=(t,e)=>{const i=l.querySelector(t);i&&(i.textContent=e)};e(".vx",w(t.x)),e(".vy",w(t.y)),e(".vw",w(t.width)),e(".vh",w(t.height)),e(".vr",`${Math.round(Number(t.rotation??0))}°`)})()},R=()=>{n.classList.remove("on"),r.classList.remove("on")};n.innerHTML=[...e.querySelectorAll(".menubar > .m")].map(t=>`<h4>${t.querySelector(":scope > button").textContent??""}</h4>${[...t.querySelectorAll(".menu button")].map(t=>t.outerHTML).join("")}`).join(""),r.addEventListener("pointerdown",R),n.querySelectorAll("button[data-a]").forEach(e=>e.addEventListener("click",()=>{R(),t.act(e.dataset.a)}));e.querySelectorAll("[data-p]").forEach(e=>e.addEventListener("click",i=>{i.stopPropagation(),(e=>{if("menu"===e){const e=t.flags();n.querySelectorAll("button.tg").forEach(t=>t.classList.toggle("on",!!e[t.dataset.a])),n.classList.add("on"),r.classList.add("on")}else"back"===e?x(""):"layers"===e?x("layers"):"settings"===e?x("settings"):"add"===e?(x("add"),b("add")):"card"===e?t.act("view-page"):"scenes"===e?t.act("scenes"):"lock"===e?v({locked:!f()?.locked||void 0}):b(e)})(e.dataset.p)})),e.querySelectorAll(".p-chips [data-chip]").forEach(t=>t.addEventListener("click",()=>{u=t.dataset.chip,A()}));const j=new Map;let B,F;const D=()=>{const[t,e]=[...j.values()];return{d:Math.hypot(t.x-e.x,t.y-e.y),x:(t.x+e.x)/2,y:(t.y+e.y)/2}},I=(t,e)=>t.composedPath().some(t=>e.some(e=>t?.classList?.contains?.(e))),q=t=>{const e=t.composedPath().find(t=>t?.classList?.contains?.("box"));return void 0!==e?.dataset?.i?Number(e.dataset.i):-1},W=e=>{if("touch"===e.pointerType&&(N=Math.max(0,N-1)),j.has(e.pointerId))if(j.delete(e.pointerId),B)e.stopPropagation(),j.size<2&&(B=void 0);else if(F&&e.pointerId===F.id){const i=!F.moved&&"pointerup"===e.type,{remote:o,box:a}=F;F=void 0,o||e.stopPropagation(),i&&(o&&t.card()?.cancelDrag(),a>=0?(s.selected=a,s.dispatchEvent(new CustomEvent("select",{detail:a}))):b("deselect"))}};i.addEventListener("pointerdown",e=>{if("touch"===e.pointerType)if(N++,j.set(e.pointerId,{x:e.clientX,y:e.clientY}),2===j.size)e.stopPropagation(),e.preventDefault(),t.card()?.cancelDrag(),F=void 0,B=D();else if(1===j.size&&m()&&!(t=>I(t,["handle","rotate","mode-bar","pv","gear","lc-text-edit"])||(s.selected>=0?I(t,["selected"]):I(t,["box"])))(e)){e.stopPropagation(),e.preventDefault();const i=s.selected>=0&&!!t.card()?.remoteDrag(e,.5);F={id:e.pointerId,x:e.clientX,y:e.clientY,moved:!1,remote:i,box:q(e)}}},!0),i.addEventListener("pointermove",e=>{if(j.has(e.pointerId))if(j.set(e.pointerId,{x:e.clientX,y:e.clientY}),B&&j.size>=2){e.stopPropagation();const s=D(),o=i.getBoundingClientRect();B.d>0&&s.d>0&&t.card()?.zoomTo(t.card().viewInfo.scale*s.d/B.d,s.x-o.left,s.y-o.top),t.card()?.panBy(s.x-B.x,s.y-B.y),B=s}else if(F&&e.pointerId===F.id){const i=e.clientX-F.x,s=e.clientY-F.y;if(!F.moved&&Math.hypot(i,s)<8)return void(F.remote||e.stopPropagation());if(F.moved=!0,F.remote)return;e.stopPropagation(),t.card()?.panBy(i,s),F.x=e.clientX,F.y=e.clientY}},!0),i.addEventListener("pointerup",W,!0),i.addEventListener("pointercancel",W,!0);const H=()=>{e.classList.toggle("touch",a.matches||o.matches);const i=m();e.classList.toggle("phone",o.matches),i!==o.matches&&(x(""),requestAnimationFrame(()=>{const e=t.card();e?.zoomTo(0);const i=e?.viewInfo;if(e&&i&&o.matches&&i.canvasW){const t=Math.min((i.viewW-16)/i.canvasW,(i.viewH-24)/i.canvasH);t>i.scale&&e.zoomTo(t)}})),T(),m()&&(A(),_("Tap a layer · pinch to zoom · two fingers to pan","phone-intro"))};return s.addEventListener("select",P),s.addEventListener("config-json",O),s.addEventListener("state",O),o.addEventListener("change",H),a.addEventListener("change",H),H(),()=>{o.removeEventListener("change",H),a.removeEventListener("change",H),s.removeEventListener("select",P),s.removeEventListener("config-json",O),s.removeEventListener("state",O),clearTimeout(y)}}let Be,Fe,De,Ie;const qe={rectangle:"Rectangle",ellipse:"Ellipse",line:"Line",triangle:"Triangle",polygon:"Polygon",star:"Star"};function We(t,e){return void 0===e||e>=1?t:`color-mix(in srgb, ${t} ${Math.round(1e3*Math.max(0,e))/10}%, transparent)`}function He(t,e){const i=(t?.colors??[]).filter(Boolean).map(t=>We(t,e));if(!t||0===i.length)return;if(1===i.length)return i[0];const s=t.stops,o=i.map((t,e)=>s&&"number"==typeof s[e]?`${t} ${s[e]}%`:t).join(", ");return"radial"===t.type?`radial-gradient(circle, ${o})`:"conic"===t.type?`conic-gradient(from ${Number(t.angle??0)}deg, ${o})`:`linear-gradient(${Number(t.angle??180)}deg, ${o})`}function Ue(t){if("triangle"===t.type)return"50,0 100,100 0,100";const e=Math.max(3,Math.min(24,Math.round(Number(t.sides??("star"===t.type?5:6))))),i=[],s="star"===t.type?2*e:e;for(let e=0;e<s;e++){const o="star"===t.type&&e%2?20:50,a=2*Math.PI*e/s-Math.PI/2;i.push(`${(50+o*Math.cos(a)).toFixed(2)},${(50+o*Math.sin(a)).toFixed(2)}`)}return i.join(" ")}let Je=0;const Ve=/^-?\d+(\.\d+)?(px|%)$/;function Ye(t,e){if(null==t||""===t)return e;if("number"==typeof t)return`${t}%`;const i=t.trim();if("auto"===i)return"auto";if(/^-?\d+(\.\d+)?$/.test(i))return`${i}%`;if(Ve.test(i))return i;throw new Error(`Invalid length "${t}". Use a number, "NNpx", "NN%" or "auto".`)}function Ge(t){if(null==t||""===t)return;if("number"==typeof t){if(t<=0)throw new Error("aspect_ratio must be positive");return String(t)}const e=t.trim().match(/^(\d+(?:\.\d+)?)\s*[:/x]\s*(\d+(?:\.\d+)?)$/);if(e)return`${e[1]} / ${e[2]}`;if(/^\d+(\.\d+)?$/.test(t.trim()))return t.trim();throw new Error(`Invalid aspect_ratio "${t}". Use e.g. "16:9".`)}const Ke=["x","y","width","height","rotation","opacity","background","color"],Xe=new Set(["x","y","width","height"]);function Ze(t){return!!t&&"object"==typeof t&&!Array.isArray(t)&&"string"==typeof t.entity}function Qe(t,e,i){const s=i.states?.[t.entity],o=s?t.attribute?s.attributes?.[t.attribute]:s.state:void 0;if(null==o)return t.default;if(t.map){const e=t.map[String(o)];return void 0!==e?e:t.map.default??t.default}const a="number"==typeof o?o:parseFloat(String(o));if(void 0!==t.min&&void 0!==t.max){if(!isFinite(a))return t.default;const i=t.max===t.min?0:Math.min(1,Math.max(0,(a-t.min)/(t.max-t.min))),s=t.from??t.min,o=t.to??t.max,n=Number((s+i*(o-s)).toFixed(3));return Xe.has(e)&&"px"===t.unit?`${n}px`:n}return Xe.has(e)||"rotation"===e||"opacity"===e?isFinite(a)?Xe.has(e)&&"px"===t.unit?`${a}px`:a:t.default:String(o)}const ti=/\{\{\s*(.+?)\s*\}\}/g;const ei=/^(?:states\(\s*['"]([a-z_]+\.[\w]+)['"]\s*\)|([a-z_]+\.[\w]+)(?:\.([\w]+))?)$/,ii=/^(\w+)(?:\((.*)\))?$/,si=new Set(["round","unit","upper","lower","title","default","ago","time","date","datetime","number","multiply","divide","add","subtract","abs","map","replace"]);function oi(t){const e=[];let i="",s="",o=0;for(const a of t){if(s)a===s&&(s="");else if("'"===a||'"'===a)s=a;else if("("===a)o++;else if(")"===a)o--;else if("|"===a&&0===o){e.push(i.trim()),i="";continue}i+=a}return e.push(i.trim()),e}function ai(t,e){if(t)for(const i of t.matchAll(ti)){const[t]=oi(i[1]),s=ei.exec(t.trim());s&&e.add(s[1]??s[2])}}const ni=new Map;function ri(t,e){if(!ni.has(t)){ni.set(t,void 0);const i=e?.connection,s=i?.subscribeMessage?.(e=>{if(!e||!("result"in e))return;const i=null===e.result||void 0===e.result?"":String(e.result);ni.get(t)!==i&&(ni.set(t,i),"undefined"!=typeof window&&window.dispatchEvent(new Event("layer-card-template")))},{type:"render_template",template:t});s?s.catch(()=>ni.delete(t)):ni.delete(t)}return ni.get(t)??""}function li(t){if(t instanceof Date)return t;if("number"==typeof t)return new Date(t>1e12?t:1e3*t);const e=String(t??"").trim();if(!e)return;if(/^\d+(\.\d+)?$/.test(e))return li(Number(e));const i=new Date(e);return isNaN(i.getTime())?void 0:i}function ci(t,e){const i=(t.getTime()-Date.now())/1e3,s=Math.abs(i),o=[["second",1],["minute",60],["hour",3600],["day",86400],["week",604800],["month",2629800],["year",31557600]];let a=o[0];for(const t of o)s>=t[1]&&(a=t);return s<45?new Intl.RelativeTimeFormat(e,{numeric:"auto"}).format(0,"second"):new Intl.RelativeTimeFormat(e,{numeric:"auto"}).format(Math.round(i/a[1]),a[0])}function di(t){return t?function(t){const e=[];let i="",s="";for(const o of t){if(s)o===s&&(s="");else if("'"===o||'"'===o)s=o;else if(","===o){e.push(i),i="";continue}i+=o}return e.push(i),e}(t).map(t=>t.trim().replace(/^['"]|['"]$/g,"")):[]}function hi(t,e,i=!1){const s=t=>{const e=null==t?"":String(t);return i?e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"):e};if(t.includes("{%")||t.includes("{#"))return ri(t,e);const o=function(t){return(t?.locale?.language??t?.language)||void 0}(e);return t.replace(ti,(t,i)=>{if(!function(t){const[e,...i]=oi(t);return!("now"!==e&&!ei.test(e))&&i.every(t=>{const e=ii.exec(t);return!!e&&si.has(e[1])})}(i))return s(ri(`{{ ${i} }}`,e));const[a,...n]=oi(i);let r,l;if("now"===a)l=new Date;else{const t=ei.exec(a),i=t[1]??t[2];r=e?.states?.[i];const s=t[3];l=r?s&&"state"!==s?"last_changed"===s||"last_updated"===s?r[s]:r.attributes?.[s]:r.state:void 0}for(const t of n){const e=ii.exec(t);if(!e)continue;const i=(e[2]??"").trim(),[s,a]=di(i),n=parseFloat(String(l));switch(e[1]){case"round":isFinite(n)&&(l=n.toFixed(Math.max(0,Number(s)||0)));break;case"number":if(isFinite(n)){const t=void 0===s||""===s?void 0:Math.max(0,Number(s)||0);l=new Intl.NumberFormat(o,void 0===t?{}:{minimumFractionDigits:t,maximumFractionDigits:t}).format(n)}break;case"unit":{const t=r?.attributes?.unit_of_measurement;void 0!==l&&t&&(l=`${l}${"%"===t||String(t).startsWith("°")?"":" "}${t}`);break}case"upper":l=String(l??"").toUpperCase();break;case"lower":l=String(l??"").toLowerCase();break;case"title":l=String(l??"").replace(/\b\w/g,t=>t.toUpperCase());break;case"default":null!=l&&""!==l&&"unavailable"!==l&&"unknown"!==l||(l=s??"");break;case"ago":{const t=li(l);t&&(l=ci(t,o));break}case"time":case"date":case"datetime":{const t=li(l);if(!t)break;const i=["short","medium","long","full"].includes(s??"")?s:"time"===e[1]?"short":"medium";l=new Intl.DateTimeFormat(o,"time"===e[1]?{timeStyle:i}:"date"===e[1]?{dateStyle:i}:{dateStyle:i,timeStyle:"short"}).format(t);break}case"multiply":isFinite(n)&&(l=n*Number(s));break;case"divide":isFinite(n)&&Number(s)&&(l=n/Number(s));break;case"add":isFinite(n)&&(l=n+Number(s));break;case"subtract":isFinite(n)&&(l=n-Number(s));break;case"abs":isFinite(n)&&(l=Math.abs(n));break;case"map":{const t=di(i),e=String(l??"");let s;for(let i=0;i+1<t.length;i+=2)t[i]===e&&(s=t[i+1]);void 0===s&&t.length%2==1&&(s=t[t.length-1]),void 0!==s&&(l=s);break}case"replace":void 0!==s&&(l=String(l??"").split(s).join(a??""))}}return s(l)})}const pi=new Set(["B","STRONG","I","EM","U","S","STRIKE","BR","DIV","P","SPAN","FONT"]),ui=new Set(["font-family","font-size","color","font-weight","font-style","text-decoration","text-decoration-line","text-align","background-color","letter-spacing"]);function gi(t){return!!t&&/<\/?(b|strong|i|em|u|s|strike|br|div|p|span|font)\b/i.test(t)}function mi(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function fi(t){const e=[];for(const i of t.split(";")){const t=i.indexOf(":");if(t<0)continue;const s=i.slice(0,t).trim().toLowerCase(),o=i.slice(t+1).trim();ui.has(s)&&o&&!/url\(|expression|javascript:|[<>]/i.test(o)&&e.push(`${s}: ${o}`)}return e.join("; ")}const vi={1:"10px",2:"13px",3:"16px",4:"18px",5:"24px",6:"32px",7:"48px"};function bi(t,e){if(3===t.nodeType)return[e.createTextNode(t.textContent??"")];if(1!==t.nodeType)return[];const i=t,s=[...i.childNodes].flatMap(t=>bi(t,e));if(i.dataset?.expr)return[e.createTextNode(`{{ ${i.dataset.expr} }}`)];if(!pi.has(i.tagName))return s;let o=i.tagName.toLowerCase(),a=fi(i.getAttribute("style")??"");if("font"===o){const t=[],e=i.getAttribute("face"),s=i.getAttribute("color"),n=i.getAttribute("size");e&&t.push(`font-family: ${e}`),s&&t.push(`color: ${s}`),n&&vi[n]&&t.push(`font-size: ${vi[n]}`),a=fi([a,...t].filter(Boolean).join("; ")),o="span"}"p"===o&&(o="div");const n=e.createElement(o);a&&n.setAttribute("style",a);for(const t of s)n.appendChild(t);return"span"!==o||a?[n]:s}const yi=new Map;function _i(t){const e=yi.get(t);if(void 0!==e)return e;let i;if("undefined"==typeof DOMParser)i=t.replace(/<[^>]*>/g,"");else{const e=(new DOMParser).parseFromString(`<body>${t}</body>`,"text/html"),s=e.createElement("div");for(const t of[...e.body.childNodes].flatMap(t=>bi(t,e)))s.appendChild(t);i=s.innerHTML}return yi.size>200&&yi.clear(),yi.set(t,i),i}const xi=["Roboto","Open Sans","Lato","Montserrat","Poppins","Inter","Raleway","Nunito","Oswald","Playfair Display","Merriweather","Source Sans 3","Ubuntu","Rubik","Work Sans","Quicksand","Mulish","Barlow","Bebas Neue","Anton","Archivo","Josefin Sans","Kanit","Fira Sans","PT Serif","Lora","Libre Baskerville","DM Sans","DM Serif Display","Manrope","Space Grotesk","Outfit","Lexend","Comfortaa","Pacifico","Lobster","Dancing Script","Caveat","Shadows Into Light","Permanent Marker","Satisfy","Great Vibes","Righteous","Orbitron","Audiowide","Press Start 2P","VT323","Share Tech Mono","Roboto Mono","JetBrains Mono","Abril Fatface","Alfa Slab One","Teko","Exo 2","Cinzel"],wi=new Set(["system-ui","sans-serif","serif","monospace","cursive","fantasy","arial","helvetica","georgia","times new roman","courier new","verdana","tahoma","trebuchet ms","impact","inherit","initial"]),$i=new Set;function ki(t){const e=t.trim().replace(/^['"]|['"]$/g,"");return!!e&&!e.startsWith("var(")&&!wi.has(e.toLowerCase())}function Si(t){if("undefined"==typeof document)return;const e=[];for(const i of t){const t=i.trim().replace(/^['"]|['"]$/g,"");!t||t.startsWith("var(")||wi.has(t.toLowerCase())||$i.has(t)||($i.add(t),e.push(t))}if(e.length)for(const t of e){const e=document.createElement("link");e.rel="stylesheet",e.href=`https://fonts.googleapis.com/css2?family=${encodeURIComponent(t).replace(/%20/g,"+")}&display=swap`,document.head.appendChild(e)}}function Mi(t,e){const i=[];e&&i.push(e.split(",")[0]);for(const e of(t??"").matchAll(/font-family:\s*([^;"]+|"[^"]+")/gi))i.push(e[1].split(",")[0].replace(/&quot;/g,""));for(const e of(t??"").matchAll(/face="([^"]+)"/gi))i.push(e[1].split(",")[0]);return i}const Ei=["x","y","width","height","rotation","opacity","background","color","tint","effects","shadow","blur","backdrop_blur","blend_mode","radius","mask","background_gradient","background_image","background_opacity","background_video","auto_color","text_shadow","skew_x","skew_y","warp","crop","transition","animation","interactive","overflow","hidden","css"];function Ci(t,e,i,s,o=!1,a=!1){const n=[],r=(t,e)=>{void 0!==e&&n.push(`${t}: ${e}`)};r("left",Ye(t.x,"0%")),r("top",Ye(t.y,"0%")),r("width",Ye(t.width,"100%"));r("height",Ye(t.height,"auto")),r("z-index",String(i)),r("--lc-i",String(i-1));const l=Li(t);l&&r("transform",l),void 0!==t.opacity&&null!==t.opacity&&r("opacity",String(Math.min(1,Math.max(0,Number(t.opacity)))));const c=[],d=[];if(It(t).forEach((t,e)=>{if(!1===t.enabled||At(t,a))return;if("backdrop_blur"===t.type)return void d.push(`blur(${Number(Et(t,"amount"))||0}px)`);const i=function(t,e){const i=e=>Ot(Et(t,e));switch(t.type){case"drop_shadow":return"string"==typeof t.css?`drop-shadow(${t.css})`:`drop-shadow(${i("x")}px ${i("y")}px ${i("blur")}px ${Tt(String(Et(t,"color")),i("opacity"))})`;case"outer_glow":return`drop-shadow(0 0 ${i("size")}px ${Tt(String(Et(t,"color")),i("opacity"))})`;case"blur":return`blur(${i("amount")}px)`;case"brightness":return`brightness(${i("amount")}%)`;case"contrast":return`contrast(${i("amount")}%)`;case"saturation":return`saturate(${i("amount")}%)`;case"hue_rotate":return`hue-rotate(${i("amount")}deg)`;case"grayscale":return`grayscale(${i("amount")}%)`;case"invert":return`invert(${i("amount")}%)`;case"sepia":return`sepia(${i("amount")}%)`;case"backdrop_blur":return;default:return Rt.has(t.type)?`url(#${e})`:void 0}}(t,`${s??"lc"}-${e}`);i&&c.push(i)}),c.length&&r("filter",c.join(" ")),d.length&&(r("backdrop-filter",d.join(" ")),r("-webkit-backdrop-filter",d.join(" "))),t.font){const e=/[,'"]|^var\(/.test(t.font)?t.font:`'${t.font}', var(--ha-font-family-body, Roboto, sans-serif)`;r("font-family",e);for(const t of["--ha-font-family-body","--ha-font-family-heading","--paper-font-common-base_-_font-family","--mdc-typography-font-family","--primary-font-family"])r(t,e)}if("number"==typeof t.font_scale&&t.font_scale>0&&1!==t.font_scale){const e=t.font_scale,i=[["xs",10],["s",12],["m",14],["l",16],["xl",20],["2xl",24],["3xl",28],["4xl",32],["5xl",40]];for(const[t,s]of i)r(`--ha-font-size-${t}`,Math.round(s*e*10)/10+"px");r("--lc-font-scale",String(e))}if(t.color){r("color",t.color);for(const e of["--primary-text-color","--secondary-text-color","--state-icon-color","--paper-item-icon-color","--ha-card-header-color","--mdc-theme-text-primary-on-background"])r(e,t.color)}let h=t.background;const p=t.background_image,u="number"==typeof t.background_opacity&&t.background_opacity<1?Math.max(0,t.background_opacity):void 0,g=He(t.background_gradient,p?.url?void 0:u);if(p?.url||t.background_video?.url||t.background_video?.entity?h="transparent-fill":g&&(h=g),"transparent"===h||"none"===h)r("--ha-card-background","transparent"),r("--card-background-color","transparent"),r("--ha-card-box-shadow","none"),r("--ha-card-border-width","0"),r("--ha-card-backdrop-filter","none");else if("transparent-fill"===h)r("--ha-card-background","transparent"),r("--ha-card-backdrop-filter","none");else if(h&&"default"!==h){const t=g?h:We(h,u);r("--ha-card-background",t),g||r("--card-background-color",t)}else void 0!==u&&r("--ha-card-background",We("var(--card-background-color, #fff)",u));if(t.blend_mode&&"normal"!==t.blend_mode&&r("mix-blend-mode",t.blend_mode),void 0!==t.radius&&""!==t.radius&&0!==t.radius){const e="number"==typeof t.radius?`${t.radius}px`:String(t.radius);r("border-radius",e),r("overflow","hidden"),r("--ha-card-border-radius",e)}if(t.transition&&Number(t.transition)>0){const e=Number(t.transition);r("transition",["left","top","width","height","transform","opacity","filter","color","background"].map(t=>`${t} ${e}ms ease`).join(", "))}const m=Bi(t.animation);if(m&&r("animation",m),m)for(const[e,i]of function(t){if(!t?.type||!Ri[t.type])return[];const e=[],i=e=>void 0!==t[e]&&""!==t[e]&&Number.isFinite(Number(t[e]))?Number(t[e]):void 0,s=i("x"),o=i("y"),a=i("scale"),n=i("angle"),r=i("fade"),l=i("brightness"),c=i("glow_size");void 0!==s&&e.push(["--lc-ax",`${s}%`]);void 0!==o&&e.push(["--lc-ay",`${o}%`]);void 0!==a&&e.push(["--lc-as",String(a)]);void 0!==n&&e.push(["--lc-ar",`${n}deg`]);void 0!==r&&e.push(["--lc-ao",String(Math.max(0,Math.min(1,r)))]);void 0!==l&&e.push(["--lc-ab",String(l)]);void 0!==c&&e.push(["--lc-gs",`${c}px`]);"string"==typeof t.glow_color&&t.glow_color&&e.push(["--lc-gc",t.glow_color]);return e}(t.animation))r(e,i);if(m&&r("will-change","rotate, scale, translate, opacity"),!o){const e=Ai(t);e&&n.push(e)}if("difference"===t.auto_color){r("color","#fff");for(const t of["--primary-text-color","--secondary-text-color","--state-icon-color"])r(t,"#fff");t.blend_mode&&"normal"!==t.blend_mode||r("mix-blend-mode","difference")}if(t.text_shadow){r("text-shadow",gt(ut(t.color)??[255,255,255,1])>.5?"0 1px 3px rgba(0,0,0,0.75), 0 0 8px rgba(0,0,0,0.4)":"0 1px 3px rgba(255,255,255,0.8), 0 0 8px rgba(255,255,255,0.45)")}!1===t.interactive&&r("pointer-events","none"),"scroll"===t.overflow?(r("overflow","auto"),r("overscroll-behavior","contain")):"clip"===t.overflow&&r("overflow","hidden"),e&&!t.hidden||r("display","none");let f=n.join("; ");return t.css&&(f+=`; ${t.css}`),f}function Li(t){const e=[];return t.rotation&&e.push(`rotate(${Number(t.rotation)}deg)`),(t.skew_x||t.skew_y)&&e.push(`skew(${Number(t.skew_x??0)}deg, ${Number(t.skew_y??0)}deg)`),e.join(" ")}function Ai(t){const e=[],i=function(t){const e=t.crop;if(!e)return;const i=[e.top,e.right,e.bottom,e.left].map(t=>Math.max(0,Math.min(100,Number(t)||0)));if(!i.some(Boolean))return;const s=void 0!==t.radius&&""!==t.radius&&0!==t.radius?` round ${"number"==typeof t.radius?`${t.radius}px`:t.radius}`:"";return`inset(${i.map(t=>`${t}%`).join(" ")}${s})`}(t);i&&e.push(`clip-path: ${i}`);for(const[s,o]of function(t){if(!t||!t.type)return[];const e=t.invert?"transparent":"#000",i=t.invert?"#000":"transparent",s=Number(t.start??50),o=Number(t.end??100),a=t=>[["-webkit-mask-image",t],["mask-image",t]];switch(t.type){case"linear":return a(`linear-gradient(${Number(t.angle??180)}deg, ${e} ${s}%, ${i} ${o}%)`);case"radial":return a(`radial-gradient(closest-side, ${e} ${s}%, ${i} ${o}%)`);case"circle":return[["clip-path","circle(50% at 50% 50%)"]];case"ellipse":return[["clip-path","ellipse(50% 50% at 50% 50%)"]];case"image":return t.url?[...a(`url("${t.url.replace(/"/g,"%22")}")`),["-webkit-mask-size","100% 100%"],["mask-size","100% 100%"],["-webkit-mask-repeat","no-repeat"],["mask-repeat","no-repeat"]]:[]}return[]}(t.mask))i&&"clip-path"===s||e.push(`${s}: ${o}`);return e.join("; ")}function Ti(t,e=Date.now(),i){const s=t.background_image;if(!s?.url)return;let o=s.url.includes("{{")?hi(s.url,i):s.url;if(!o)return;const a=Number(s.refresh);a>0&&(o+=`${o.includes("?")?"&":"?"}_lc=${Math.floor(e/(6e4*a))}`);const n="contain"===s.fit?"contain":"stretch"===s.fit?"100% 100%":"tile"===s.fit?"auto":"cover",r="string"==typeof t.background?t.background:void 0,l=He(t.background_gradient)??(r&&"default"!==r&&"transparent"!==r&&"none"!==r?r:"transparent"),c="number"==typeof t.background_opacity?Math.max(0,Math.min(1,t.background_opacity)):1;return{url:o,fit:`${n} ${"tile"===s.fit?"repeat":"no-repeat"}`,position:s.position||"center",under:l,opacity:c}}const Ni={hue:t=>`hue-rotate(${t}deg)`,saturation:t=>`saturate(${t}%)`,grayscale:t=>`grayscale(${t}%)`,invert:t=>`invert(${t}%)`,sepia:t=>`sepia(${t}%)`,brightness:t=>`brightness(${t}%)`,contrast:t=>`contrast(${t}%)`},zi={hue:{label:"Hue shift",amount:90,min:-180,max:180,unit:"°"},colorize:{label:"Colorize",amount:100,min:0,max:100,unit:"%"},saturation:{label:"Saturation",amount:0,min:0,max:300,unit:"%"},grayscale:{label:"Black and white",amount:100,min:0,max:100,unit:"%"},invert:{label:"Invert",amount:100,min:0,max:100,unit:"%"},sepia:{label:"Sepia",amount:100,min:0,max:100,unit:"%"},brightness:{label:"Brightness",amount:80,min:0,max:300,unit:"%"},contrast:{label:"Contrast",amount:130,min:0,max:300,unit:"%"}};function Pi(t){return t.id||t.name||void 0}function Oi(t,e,i,s,o="lc-fx",a={}){const n=a.showAll||ie(t.visibility,i,s),r=function(t,e){let i;for(const s of Ke){const o=t[s];if(!Ze(o))continue;i??={...t};const a=Qe(o,s,e);void 0===a?delete i[s]:i[s]=a}return i??t}(function(t,e,i,s,o){const a={};for(const e of Ei)void 0!==t[e]&&(a[e]=t[e]);const n=s?t.layouts?.[s]:void 0;if(n)for(const[t,e]of Object.entries(n))void 0!==e&&(a[t]=e);const r=o?t.scenes?.[o]:void 0;if(r)for(const[t,e]of Object.entries(r))void 0!==e&&(a[t]=e);const l=new Set;for(const s of t.overrides??[])if(ie(s.conditions,e,i))for(const[t,e]of Object.entries(s.set??{}))l.has(t)||(l.add(t),a[t]=e);return a}(t,i,s,a.layout,a.scene),i),l=Pi(t);!a.showAll&&l&&a.local?.has(l)&&(r.hidden=!a.local.get(l)),a.fadeHidden&&r.hidden&&(r.hidden=void 0,r.opacity=0);const c=It(r);c.some(t=>"dominant_color"===t.type)&&(r.effects=c.map(e=>{if("dominant_color"!==e.type)return e;const s=function(t,e){if(!t)return;let i=t;try{const e=new URL(t,"undefined"!=typeof location?location.href:"http://localhost/");if("undefined"==typeof location||e.origin===location.origin||"data:"===e.protocol||"blob:"===e.protocol)return t;i=e.href}catch{return t}for(const s of Object.values(e?.states??{})){const e=s.attributes;if(e?.entity_picture_local&&e.entity_picture&&(e.entity_picture===t||e.entity_picture===i))return e.entity_picture_local}return t}(a.shownPicture||function(t,e,i,s){const o=t=>i?.states?.[t]?.attributes?.entity_picture;if(t.picture?.url)return hi(t.picture.url,i)||void 0;const a=Ti(e,s,i);if(a?.url)return a.url;const n=t.card;for(const e of[t.entity,n?.entity,t.control?.entity])if(e&&o(e))return o(e);return n?.image&&hi(n.image,i)||void 0}(t,r,i,a.now),i),o=s?yt(s,a.onPicture??(()=>{})):null;return{...e,type:"color_overlay",color:o||String(Et(e,"fallback")),opacity:Et(e,"opacity")}})),a.color&&(r.color=a.color);const d=r.animation;if(d?.when?.length&&!ie(d.when,i,s)&&(r.animation=void 0),t.picture?.fade_with){const e=function(t,e){if(!t)return 1;const i=e?.states?.[t];if(!i)return 0;if(!["on","open","opening","playing","home","heat","cool","heat_cool","auto","unlocked"].includes(String(i.state)))return 0;const s=Number(i.attributes?.brightness);return Number.isFinite(s)&&s>0?Math.min(1,s/255):1}(t.picture.fade_with,i);r.opacity=(void 0===r.opacity?1:Number(r.opacity))*e,r.transition||(r.transition=600)}const h=!t.folder&&!t.share,p=!!(t.shape||t.text||t.picture||t.control);let u=Ci(r,n,e+1,`${o}-${e}`,h,p);t.folder&&(u+="; left: 0; top: 0; width: 100%; height: 100%; isolation: isolate; pointer-events: none",/(^|; )filter:/.test(u)||(u+="; filter: opacity(1)"));const g=t.adjust;if(g){const t=zi[g.type],e=Number(g.amount??t?.amount??100);"colorize"===g.type?u+=`; background: ${We(g.color||"#ff9800",e/100)}; mix-blend-mode: color`:Ni[g.type]&&(u+=`; backdrop-filter: ${Ni[g.type](e)}; -webkit-backdrop-filter: ${Ni[g.type](e)}`),u+="; pointer-events: none"}return{visible:n,settings:r,effects:It(r),video:t.video?hi(String(t.video.url??""),i):void 0,videoPlaying:!t.video||ie(t.video.play_when,i,s),bgVideo:r.background_video?.url||r.background_video?.entity?{config:r.background_video,url:hi(String(r.background_video.url??""),i),playing:ie(r.background_video.play_when,i,s)}:void 0,ghosts:It(r).map((t,e)=>({e:t,j:e})).filter(({e:t})=>At(t,p)),style:u,clip:h?Ai(r):"",transform:Li(r),bg:Ti(r,a.now,i),text:t.text?gi(t.text.content)?_i(hi(_i(String(t.text.content)),i,!0)):hi(String(t.text.content??""),i):void 0,rich:!!t.text&&gi(t.text.content),picture:t.picture?.url?hi(t.picture.url,i):void 0,autoHeight:!t.folder&&"auto"===Ye(r.height,"auto")}}const Ri={spin:{label:"Spin",duration:2},spin_reverse:{label:"Spin backwards",duration:2},pulse:{label:"Pulse",duration:1.2,params:{scale:1.08}},breathe:{label:"Breathe (fade in and out)",duration:3,params:{fade:.35}},float:{label:"Float up and down",duration:3,params:{x:0,y:-6}},bounce:{label:"Bounce",duration:1,params:{x:0,y:-15}},shake:{label:"Shake",duration:.5,params:{x:2,y:0}},wobble:{label:"Wobble",duration:1.5,params:{angle:6}},blink:{label:"Blink",duration:1,params:{fade:0}},glow:{label:"Glow pulse",duration:1.5,params:{brightness:1.5,glow_size:12,glow_color:"rgba(255, 255, 255, 0.9)"}},ring:{label:"Ring (like a bell)",duration:1.6,params:{angle:12}},move:{label:"Custom move (you set it)",duration:2,params:{x:0,y:-10,scale:1,angle:0,fade:1}}},ji={auto:"Automatic",linear:"Steady",ease:"Ease","ease-in":"Speed up","ease-out":"Slow down","ease-in-out":"Smooth",spring:"Springy",steps:"Ticking (steps)"};function Bi(t){if(!t?.type||"none"===t.type||!Ri[t.type])return;const e=Number(t.duration)>0?Number(t.duration):Ri[t.type].duration,i=t.easing&&"auto"!==t.easing?t.easing:t.type.startsWith("spin")?"linear":"ease-in-out",s="spring"===i?"cubic-bezier(0.34, 1.56, 0.64, 1)":"steps"===i?"steps(8, end)":i,o=Number(t.delay)>0?` ${Number(t.delay)}s`:"",a=Number(t.repeat)>0?String(Math.round(Number(t.repeat))):"infinite",n="reverse"===t.direction||"alternate"===t.direction?` ${t.direction}`:"";return`lc-${t.type} ${e}s ${s}${o} ${a}${n}${Number(t.repeat)>0?" both":""}`}let Fi;function Di(){return!!customElements.get("ha-selector")}function Ii(t,e,i,s,o){return t&&Di()?W`<ha-selector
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
  ></ha-selector>`:o.fallback()}function qi(t,e=!1,i){return{entity:{...t?.length?{filter:[{domain:t}]}:{},...e?{multiple:!0}:{},...i?{include_entities:i}:{}}}}function Wi(t,e){const i=t?.states?.[e];if(!i)return[["","State"]];const s=t=>{const e="object"==typeof t?JSON.stringify(t):String(t);return e.length>40?`${e.slice(0,40)}…`:e};return[["",`State — ${s(i.state)}`],...Object.entries(i.attributes??{}).map(([t,e])=>[t,`${t} — ${s(e)}`]),...["last_changed","last_updated"].filter(t=>i[t]).map(t=>[t,`${"last_changed"===t?"Last changed":"Last updated"} — ${s(i[t])}`])]}function Hi(t){const e=[];return"number"===t.show?e.push(""!==t.round?`number(${t.round})`:"number"):""!==t.round&&e.push(`round(${t.round})`),t.show&&"number"!==t.show&&e.push(t.show),e.push(...t.extra),t.unit&&e.push("unit"),t.textCase&&e.push(t.textCase),t.fallback&&e.push(`default('${t.fallback.replace(/'/g,"’")}')`),[`${t.entity}${t.attribute?`.${t.attribute}`:""}`,...e].join(" | ")}function Ui(t){const e=function(t){const[e,...i]=oi(t),s=ei.exec(e);if(s)return{entity:s[1]??s[2],attribute:s[3],filters:i}}(t),i={entity:e?.entity??"",attribute:e?.attribute??"",round:"",unit:!1,textCase:"",fallback:"",show:"",extra:[]};for(const t of e?.filters??[]){const e=/^(\w+)(?:\((.*)\))?$/.exec(t);if(!e)continue;const s=(e[2]??"").trim().replace(/^['"]|['"]$/g,"");"round"===e[1]?i.round=s||"0":"unit"===e[1]?i.unit=!0:"upper"===e[1]||"lower"===e[1]||"title"===e[1]?i.textCase=e[1]:"default"===e[1]?i.fallback=s:"number"===e[1]?(i.show="number",s&&(i.round=s)):["ago","time","date","datetime"].includes(e[1])&&!s?i.show=e[1]:i.extra.push(t)}return i}const Ji=[10,12,14,16,18,20,24,28,32,40,48,64,80,96,128,160,200];class Vi extends ct{constructor(){super(...arguments),this.content="",this.entityIds=[],this.inline=!1,this.boxStyle="",this.textCss="",this.selectAll=!1,this._source=!1,this._focused=!1,this._fonts=!1,this._fontQuery="",this._saveRange=()=>{const t=this._selection(),e=this._root;if(!t||!t.rangeCount||!e)return;const i=t.getRangeAt(0);e.contains(i.commonAncestorContainer)&&(this._range=i.cloneRange())},this._changed=()=>{clearTimeout(this._timer),this._timer=window.setTimeout(()=>this._emit(),250)}}get _root(){return this.renderRoot?.querySelector(".rt")??null}_selection(){const t=this.shadowRoot;return t?.getSelection?.()??document.getSelection()}_restoreRange(){const t=this._root;if(!t)return;t.focus();const e=this._selection();e&&this._range&&(e.removeAllRanges(),e.addRange(this._range))}updated(t){const e=this._root;var i;if(e&&!this._source&&this.content!==this._last&&(this._last=this.content,e.innerHTML=(gi(i=this.content??"")?_i(i):i.split("\n").map(t=>`<div>${mi(t)||"<br>"}</div>`).join("")).replace(/\{\{\s*(.+?)\s*\}\}/g,(t,e)=>`<span class="chip" contenteditable="false" data-expr="${mi(e.replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&lt;/g,"<").replace(/&gt;/g,">"))}"></span>`)),e&&(t.has("hass")||t.has("content"))&&this._labelBlocks(),e&&this.inline&&!this._focused){this._focused=!0,e.focus();const t=this._selection(),i=document.createRange();i.selectNodeContents(e),this.selectAll||i.collapse(!1),t?.removeAllRanges(),t?.addRange(i)}}get popupOpen(){return!!this._block||this._fonts}closePopup(){this._block=void 0,this._fonts=!1}flush(){clearTimeout(this._timer),this._source||this._emit()}connectedCallback(){super.connectedCallback(),document.addEventListener("selectionchange",this._saveRange)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("selectionchange",this._saveRange)}_labelBlocks(){for(const t of this._root?.querySelectorAll(".chip")??[]){const e=t.dataset.expr??"",i=Ui(e),s=this.hass?.states?.[i.entity]?.attributes?.friendly_name??i.entity,o=hi(`{{ ${e} }}`,this.hass)||"—";t.textContent!==o&&(t.textContent=o),t.title=`${s} · ${i.attribute||"state"}\n{{ ${e} }}\nClick to change`}}_emit(){const t=this._root;if(!t)return;const e=function(t){const e=_i(t.innerHTML);if(/<(b|strong|i|em|u|s|strike|span)\b|style=/i.test(e))return e;const i=document.createElement("div");i.innerHTML=e;const s=[];let o="";for(const t of[...i.childNodes])"DIV"===t.nodeName?(o&&s.push(o),o="",s.push(t.innerHTML.replace(/<br\s*\/?>/gi,"\n").replace(/<[^>]+>/g,"").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&").replace(/&nbsp;/g," "))):"BR"===t.nodeName?(s.push(o),o=""):o+=t.textContent??"";o&&s.push(o);const a=s.join("\n").replace(/\u00a0/g," ");return gi(a)?e:a}(t);this._last=e,this.dispatchEvent(new CustomEvent("content-changed",{detail:e}))}_chipsInRange(){const t=this._range,e=this._root;return t&&e?[...e.querySelectorAll(".chip")].filter(e=>t.intersectsNode(e)):[]}_chipWrap(t){const e=t.parentElement;if(e&&"SPAN"===e.tagName&&e!==this._root&&1===e.childNodes.length)return e;const i=document.createElement("span");return t.replaceWith(i),i.appendChild(t),i}_chipsOn(t,e){if(!t.length)return!1;const i={bold:t=>Number(t.fontWeight)>=600,italic:t=>"italic"===t.fontStyle};if("underline"===e||"strikeThrough"===e){const i="underline"===e?"underline":"line-through";return t.every(t=>this._decoOf(t).has(i))}const s=i[e];return!!s&&t.every(t=>s(getComputedStyle(t)))}_decoOf(t){const e=new Set;for(let i=t;i&&i!==this._root;i=i.parentElement)for(const t of(getComputedStyle(i).textDecorationLine||"").split(" "))t&&"none"!==t&&e.add(t);return e}_formatChips(t,e,i,s=!1){if(!t.length)return;const o=e=>{for(const i of t){const t=this._chipWrap(i),o=new Set((t.style.textDecorationLine||"").split(" ").filter(t=>t&&"none"!==t));if(s){o.delete(e);for(let i=t.parentElement;i&&i!==this._root&&"SPAN"===i.tagName&&(getComputedStyle(i).textDecorationLine||"").includes(e);i=t.parentElement){const s=i.cloneNode(!1);for(;t.nextSibling;)s.appendChild(t.nextSibling);i.after(t),s.childNodes.length&&t.after(s),i.childNodes.length||i.remove();for(const e of["fontWeight","fontStyle","fontFamily","fontSize","color"])i.style[e]&&!t.style[e]&&(t.style[e]=i.style[e]);const a=(i.style.textDecorationLine||"").split(" ").filter(t=>t&&"none"!==t&&t!==e);a.forEach(t=>o.add(t))}}else o.add(e);t.style.textDecorationLine=o.size?[...o].join(" "):""}};switch(e){case"bold":for(const e of t)this._chipWrap(e).style.fontWeight=s?"normal":"bold";break;case"italic":for(const e of t)this._chipWrap(e).style.fontStyle=s?"normal":"italic";break;case"underline":o("underline");break;case"strikeThrough":o("line-through");break;case"foreColor":for(const e of t)this._chipWrap(e).style.color=i??"";break;case"fontName":for(const e of t)this._chipWrap(e).style.fontFamily="inherit"===i?"":i??"";break;case"fontSize":for(const e of t)this._chipWrap(e).style.fontSize=i??"";break;case"removeFormat":for(const e of t){const t=e.parentElement;t&&"SPAN"===t.tagName&&t!==this._root&&1===t.childNodes.length&&t.replaceWith(e)}}}_targetAll(){const t=this._root;if(!t)return;const e=this._range;if(e&&!e.collapsed&&t.contains(e.commonAncestorContainer))return;const i=document.createRange();i.selectNodeContents(t),this._range=i}_cmd(t,e){this._targetAll(),this._restoreRange();const i=this._chipsInRange(),s=this._chipsOn(i,t);document.execCommand("styleWithCSS",!1,"true"),document.execCommand(t,!1,e),this._formatChips(i,t,e,s),this._saveRange(),this._emit()}_fontSize(t){this._targetAll(),this._restoreRange();const e=this._chipsInRange();document.execCommand("styleWithCSS",!1,"true"),document.execCommand("fontSize",!1,"7");const i=this._root;i?.querySelectorAll('[style*="xxx-large"]').forEach(e=>e.style.fontSize=`${t}px`),i?.querySelectorAll('font[size="7"]').forEach(e=>{const i=document.createElement("span");for(i.style.fontSize=`${t}px`;e.firstChild;)i.appendChild(e.firstChild);e.replaceWith(i)}),this._formatChips(e,"fontSize",`${t}px`),this._emit()}_align(t){const e=this._root;if(!e)return;this._restoreRange();const i=this._range,s=[...e.childNodes].filter(t=>!!i&&i.intersectsNode(t));let o;for(const t of[...e.childNodes])"DIV"!==t.nodeName?"BR"!==t.nodeName?(o||(o=document.createElement("div"),t.before(o)),o.appendChild(t)):(o||(o=document.createElement("div"),t.before(o)),t.remove(),o=void 0):o=void 0;let a=[...new Set(s.map(t=>t.parentNode===e?t:t.parentNode).filter(t=>!!t&&"DIV"===t.nodeName))];!a.length&&e.lastElementChild&&(a=[e.lastElementChild]);for(const e of a)e.style.textAlign=t,e.querySelectorAll("[style]").forEach(t=>t.style.removeProperty("text-align"));this._emit()}_font(t){this._fonts=!1,t&&Si([t]),t?this._cmd("fontName",/\s/.test(t)?`'${t}'`:t):this._cmd("fontName","inherit")}_openBlock(t){const e=t?t.offsetTop+t.offsetHeight+46:46;this._block={el:t,at:this._range?.cloneRange(),b:t?Ui(t.dataset.expr??""):{entity:"",attribute:"",round:"",unit:!1,textCase:"",fallback:"",show:"",extra:[]},top:e}}_applyBlock(){const t=this._block;if(!t||!t.b.entity)return;const e=Hi(t.b);if(t.el)t.el.dataset.expr=e;else{const i=document.createElement("span");i.className="chip",i.contentEditable="false",i.dataset.expr=e;const s=this._root;s.focus();let o=t.at;o&&s.contains(o.commonAncestorContainer)||(o=document.createRange(),o.selectNodeContents(s.lastElementChild??s),o.collapse(!1)),o.deleteContents();const a=document.createTextNode(" ");o.insertNode(a),o.insertNode(i);const n=i.previousSibling;n&&(3!==n.nodeType||/\S$/.test(n.textContent??""))&&i.before(document.createTextNode(" ")),o.setStartAfter(a),o.collapse(!0);const r=this._selection();r?.removeAllRanges(),r?.addRange(o)}this._block=void 0,this._labelBlocks(),this._emit()}_removeBlock(){this._block?.el?.remove(),this._block=void 0,this._emit()}_renderBlockMenu(){const t=this._block,e=t.b,i=i=>this._block={...t,b:{...e,...i}},s=e.entity?hi(`{{ ${Hi(e)} }}`,this.hass):"";return W`<div class="pop" @mousedown=${t=>t.stopPropagation()}>
      ${this.inline?W`<div class="dlg-title">${t.el?"Change the value":"Insert a value"}</div>`:J}
      ${Ii(this.hass,qi(),e.entity||void 0,t=>i({entity:"string"==typeof t?t:"",attribute:""}),{label:"Entity",fallback:()=>W`<label>Entity <input list="rte-ents" .value=${e.entity} placeholder="Search entities…"
            @change=${t=>i({entity:t.target.value.trim(),attribute:""})} /></label>
          <datalist id="rte-ents">${this.entityIds.map(t=>W`<option value=${t}>${this.hass?.states?.[t]?.attributes?.friendly_name??""}</option>`)}</datalist>`})}
      <label>Value <select @change=${t=>i({attribute:t.target.value})}>
        ${Wi(this.hass,e.entity).map(([t,i])=>W`<option value=${t} ?selected=${e.attribute===t}>${i}</option>`)}
      </select></label>
      <label>Show as <select @change=${t=>i({show:t.target.value})}>
        ${[["","As it is"],["number","Number in your language (1,234.5)"],["ago","How long ago (5 minutes ago)"],["time","Time"],["date","Date"],["datetime","Date and time"]].map(([t,i])=>W`<option value=${t} ?selected=${e.show===t}>${i}</option>`)}
      </select></label>
      <div class="grid2">
        <label>Round <select @change=${t=>i({round:t.target.value})}>
          ${[["","As is"],["0","Whole number"],["1","1 decimal"],["2","2 decimals"]].map(([t,i])=>W`<option value=${t} ?selected=${e.round===t}>${i}</option>`)}
        </select></label>
        <label>Case <select @change=${t=>i({textCase:t.target.value})}>
          ${[["","As is"],["upper","UPPER"],["lower","lower"],["title","Title Case"]].map(([t,i])=>W`<option value=${t} ?selected=${e.textCase===t}>${i}</option>`)}
        </select></label>
      </div>
      <label class="check"><input type="checkbox" .checked=${e.unit} @change=${t=>i({unit:t.target.checked})} /> Add the unit (°C, W, %…)</label>
      <label>When it has no value, show <input type="text" .value=${e.fallback} placeholder="nothing"
        @change=${t=>i({fallback:t.target.value})} /></label>
      <div class="muted">Shows: <b>${s||"—"}</b></div>
      <div class="row">
        <button class="primary" ?disabled=${!e.entity} @click=${()=>this._applyBlock()}>${t.el?"Done":"Insert"}</button>
        ${t.el?W`<button @click=${()=>this._removeBlock()}>Remove</button>`:J}
        <button @click=${()=>this._block=void 0}>Cancel</button>
      </div>
    </div>`}_renderFonts(){const t=this._fontQuery.toLowerCase(),e=xi.filter(e=>!t||e.toLowerCase().includes(t));return W`<div class="pop fonts" @mousedown=${t=>t.stopPropagation()}>
      ${this.inline?W`<div class="dlg-title">Font</div>`:J}
      <input type="text" placeholder="Search, or type any Google Font name" .value=${this._fontQuery}
        @input=${t=>this._fontQuery=t.target.value}
        @keydown=${t=>"Enter"===t.key&&this._fontQuery.trim()&&this._font(this._fontQuery.trim())} />
      <div class="font-list">
        <button class="font-item" @click=${()=>this._font("")}>Default font</button>
        ${e.map(t=>W`<button class="font-item" style="font-family:'${t}'" @click=${()=>this._font(t)}>${t}</button>`)}
        ${this._fontQuery.trim()&&!e.some(e=>e.toLowerCase()===t)?W`<button class="font-item" style="font-family:'${this._fontQuery.trim()}'" @click=${()=>this._font(this._fontQuery.trim())}>Use “${this._fontQuery.trim()}”</button>`:J}
      </div>
      <div class="muted">Google Fonts load from the internet on each device.</div>
    </div>`}render(){const t=t=>t.preventDefault(),e=(e,i,s,o="")=>W`<button class="tb ${o}" title=${i} @mousedown=${t} @click=${s}>${e}</button>`,i=!!this.baseColor&&gt(ut(this.baseColor)??[0,0,0,1])>.6;return W`
      <div class="toolbar">
        ${e("B","Bold",()=>this._cmd("bold"),"b")}
        ${e("I","Italic",()=>this._cmd("italic"),"i")}
        ${e("U","Underline",()=>this._cmd("underline"),"u")}
        ${e("S","Strikethrough",()=>this._cmd("strikeThrough"),"s")}
        <span class="sep"></span>
        <button class="tb font-btn" title="Font" @mousedown=${t} @click=${()=>{this._fonts=!this._fonts,this._fonts&&Si(xi)}}>Font ▾</button>
        <select class="tb" title="Size" @change=${t=>{const e=Number(t.target.value);t.target.value="",e&&this._fontSize(e)}}><option value="">Size</option>${Ji.map(t=>W`<option value=${t}>${t}px</option>`)}</select>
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
      ${this._source?W`<textarea class="source" rows="5" .value=${this.content??""}
            @input=${t=>this.dispatchEvent(new CustomEvent("content-changed",{detail:t.target.value}))}></textarea>`:W`<div class="rt ${i?"dark":""}" contenteditable="true" spellcheck="false"
            style=${this.inline?`${this.textCss};${this.boxStyle}`:this.baseFont?`font-family:${this.baseFont}`:""}
            @input=${this._changed} @blur=${()=>this._emit()} @keyup=${this._saveRange} @mouseup=${this._saveRange}
            @click=${t=>{const e=t.target.closest?.(".chip");e&&this._openBlock(e)}}></div>`}
      ${this.inline&&(this._fonts||this._block)?W`<div class="dlg-back" @mousedown=${t=>{t.preventDefault(),this.closePopup()}}></div>`:J}
      ${this._fonts?this._renderFonts():J}
      ${this._block?this._renderBlockMenu():J}
    `}}function Yi(t){const e=t.card;if(!e)return;for(const t of["camera_image","camera_entity","entity"]){const i=e[t];if("string"==typeof i&&i.startsWith("camera."))return i}const i=String(e.type??"");if(/webrtc|frigate|advanced-camera|camera/i.test(i)){const t=e.cameras?.[0]?.camera_entity;if(t)return t;if("string"==typeof e.entity)return e.entity}}function Gi(t){const e=t.trim();return/^[\w-]+$/.test(e)||/^rtsps?:\/\//i.test(e)}function Ki(t){const e=t.trim();if(/^[\w-]{11}$/.test(e))return e;const i=/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/.exec(e);return i?.[1]}function Xi(t){if(t.source)return t.source;const e=t.url??"";return Ki(e)&&/youtu/.test(e)?"youtube":t.entity?.startsWith("camera.")?"camera":"url"}Vi.properties={content:{attribute:!1},hass:{attribute:!1},entityIds:{attribute:!1},baseFont:{attribute:!1},baseColor:{attribute:!1},inline:{type:Boolean,reflect:!0},boxStyle:{attribute:!1},textCss:{attribute:!1},selectAll:{attribute:!1},_source:{state:!0},_block:{state:!0},_fonts:{state:!0},_fontQuery:{state:!0}},Vi.styles=a`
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
  `,customElements.get("layer-card-rte")||customElements.define("layer-card-rte",Vi);let Zi=0;const Qi=new Map,ts=new Map;class es extends ct{constructor(){super(...arguments),this.config={},this.url="",this.playing=!0,this.still=!1,this._src="",this._paused=!1,this._error="",this._resolved="",this._chroma="lc-chroma-"+ ++Zi,this._visible=!0,this._box={w:0,h:0},this._live=!1,this._onTab=()=>{this._setLive(),this._sync()},this._ytReady=!1,this._ytBlocked=!1,this._ytTries=0,this._ytListen=()=>{window.clearInterval(this._ytHello),this._ytReady=!1;let t=0;const e=()=>{if(this._ytReady||++t>60)return window.clearInterval(this._ytHello);this._frame?.contentWindow?.postMessage(JSON.stringify({event:"listening",id:this._chroma}),"*")};e(),this._ytHello=window.setInterval(e,250)},this._onMessage=t=>{const e=this._frame;if(!e||!this._yt||t.source!==e.contentWindow)return;let i;try{i="string"==typeof t.data?JSON.parse(t.data):t.data}catch{return}if(!i)return;this._ytReady||(this._ytReady=!0,window.clearInterval(this._ytHello),this._ytPlaying=void 0,this._sync());const s=i.info;if("onError"===i.event)return this._ytError=Number(s),void this.requestUpdate();const o="number"==typeof s&&"onStateChange"===i.event?s:"object"==typeof s?s?.playerState:void 0;"number"==typeof o&&o!==this._ytState&&(this._ytState=o);const a="object"==typeof s?s?.currentTime:void 0;"number"==typeof a&&(this._ytBlocked&&void 0!==this._ytT&&a!==this._ytT&&1===this._ytState&&(this._ytTries=0,this._setBlocked(!1)),this._ytT=a,ts.set(this._yt.id,{t:a,at:performance.now()}))},this._time=()=>{const t=this._video;if(!t)return;this._remember();const e=Number(this.config.start)||0,i=Number(this.config.end)||0;i>e&&t.currentTime>=i&&(!1===this.config.loop?t.pause():t.currentTime=e)},this._tap=t=>{"toggle"===this.config.tap&&(t.stopPropagation(),this._paused=!this._paused)}}_setLive(){!!this.config?.keep_streaming||this._visible&&"hidden"!==document.visibilityState?(window.clearTimeout(this._liveTimer),this._liveTimer=void 0,this._live||void 0!==this._startTimer||(this._startTimer=window.setTimeout(()=>{this._startTimer=void 0,this._live=!0,this.requestUpdate()},250))):void 0!==this._startTimer?(window.clearTimeout(this._startTimer),this._startTimer=void 0):this._live&&void 0===this._liveTimer&&(this._liveTimer=window.setTimeout(()=>{this._liveTimer=void 0,this._live=!1,this.requestUpdate()},5e3))}connectedCallback(){super.connectedCallback(),this._io=new IntersectionObserver(([t])=>{this._visible=t.isIntersecting,this._setLive(),this._sync()}),document.addEventListener("visibilitychange",this._onTab),this.config?.keep_streaming&&this._setLive(),this._io.observe(this),window.addEventListener("message",this._onMessage),this._ro=new ResizeObserver(([t])=>{const e=Math.round(t.contentRect.width),i=Math.round(t.contentRect.height);if(e!==this._box.w||i!==this._box.h){this._box={w:e,h:i};const t=Xi(this.config);"youtube"!==t&&"webrtc"!==t||this.requestUpdate()}}),this._ro.observe(this),this._fitTimer=window.setInterval(()=>this._fitCamera(),1e3)}disconnectedCallback(){super.disconnectedCallback(),this._remember(),this._io?.disconnect(),this._ro?.disconnect(),window.removeEventListener("message",this._onMessage),window.clearInterval(this._fitTimer),window.clearInterval(this._ytHello),window.clearTimeout(this._ytWatch),this._ytBlocked&&this._setBlocked(!1),document.removeEventListener("visibilitychange",this._onTab),window.clearTimeout(this._liveTimer),window.clearTimeout(this._startTimer),this._liveTimer=this._startTimer=void 0}get _fit(){const t=this.config?.fit;return"contain"===t?"contain":"stretch"===t?"fill":"cover"}_fitCamera(){const t=Xi(this.config);if("camera"!==t&&"webrtc"!==t)return;const e=this._fit,i=this.config.position??"center",s=t=>{for(const o of Array.from(t.querySelectorAll("*"))){const t=o.tagName;if("VIDEO"===t||"IMG"===t){const s=o.style;s.objectFit===e&&s.objectPosition===i||(s.setProperty("width","100%","important"),s.setProperty("height","100%","important"),s.setProperty("max-height","none","important"),s.objectFit=e,s.objectPosition=i),"VIDEO"===t&&o.controls&&!this.config.controls&&(o.controls=!1)}else t.includes("-")&&(o.style.display="block",o.style.width="100%",o.style.height="100%");o.shadowRoot&&s(o.shadowRoot)}},o=this.renderRoot?.querySelector("ha-camera-stream, webrtc-camera");o?.shadowRoot&&s(o.shadowRoot),o&&"WEBRTC-CAMERA"===o.tagName&&s(o)}_rtcCard(t){const e=this.config,i={url:t,mode:e.mode||"webrtc,mse,hls,mjpeg",media:e.sound?"video,audio":"video",muted:!e.sound,ui:!!e.controls,background:!0,intersection:0},s=JSON.stringify(i);if(this._rtc?.key!==s){const t=document.createElement("webrtc-camera");try{t.setConfig?.(i)}catch(t){console.warn("layer-card: WebRTC Camera card refused",i,t)}t.style.cssText="display:block;width:100%;height:100%",this._rtc={key:s,el:t}}return this.hass&&this._rtc.el.hass!==this.hass&&(this._rtc.el.hass=this.hass),window.setTimeout(()=>this._fitCamera(),300),this._rtc.el}_frameStyle(){const{w:t,h:e}=this._box,i=this._fit;if(!t||!e||"contain"===i)return"";const s=16/9;if("cover"===i){const i=Math.max(t,e*s),o=Math.max(e,t/s);return`width:${i}px;height:${o}px;left:${(t-i)/2}px;top:${(e-o)/2}px;`}const o=Math.min(t,e*s),a=o/s;return`width:${o}px;height:${a}px;left:${(t-o)/2}px;top:${(e-a)/2}px;transform:scale(${t/o},${e/a});`}get _video(){return this.renderRoot?.querySelector("video")??null}willUpdate(t){if(t.has("url")||t.has("config")){const t=this.url||this.config.url||"";t.startsWith("media-source://")?t!==this._resolved&&(this._resolved=t,this._resolve(t)):this._src=t}}async _resolve(t){const e=this.hass;if(e?.callWS)try{const i=await e.callWS({type:"media_source/resolve_media",media_content_id:t,expires:86400});this._src=i.url,this._error=""}catch(e){this._error=`Can't open ${t.replace("media-source://media_source/","")}: ${e.message??e}`}else this._error="Home Assistant media needs Home Assistant"}updated(){this._setLive(),this._fitCamera();const t=this._video;if(!t)return this._sync();const e=this.config;t.playbackRate=Number(e.speed)>0?Number(e.speed):1,t.muted=!0!==e.sound,this._sync()}get _frame(){return this.renderRoot?.querySelector("iframe")??null}_ytCommand(t,e=[]){this._frame?.contentWindow?.postMessage(JSON.stringify({event:"command",func:t,args:e}),"*")}_ytCheck(){window.clearTimeout(this._ytWatch),this._yt&&this.playing&&this._visible&&!this._ytError&&(this._ytWatch=window.setTimeout(()=>{if(!this._yt||!this.playing||!this._visible||this._ytError)return;const t=1===this._ytState&&void 0!==this._ytT&&this._ytT!==this._ytLastT;this._ytLastT=this._ytT,t?(this._ytTries=0,this._setBlocked(!1)):(this._ytTries++,1===this._ytTries?(this._ytCommand("mute"),this._ytCommand("playVideo")):this._ytTries>=3&&this._setBlocked(!0)),this._ytCheck()},4e3))}_setBlocked(t){this._ytBlocked!==t&&(this._ytBlocked=t,this.requestUpdate(),this.dispatchEvent(new CustomEvent("lc-video-blocked",{detail:{blocked:t},bubbles:!0,composed:!0})))}_sync(){if(this._yt&&this._frame){const t=this.playing&&this._visible;t!==this._ytPlaying&&(this._ytPlaying=t,this._ytCommand(t?"playVideo":"pauseVideo"),this._ytTries=0,t?this._ytCheck():(window.clearTimeout(this._ytWatch),this._setBlocked(!1)))}const t=this._video;if(!t)return;const e=this.playing&&this._visible&&!this._paused;e&&t.paused?t.play().catch(()=>{}):e||t.paused||t.pause()}_remember(){const t=this._video;t&&this._src&&t.currentTime>0&&Qi.set(this._key,{t:t.currentTime,at:performance.now(),dur:t.duration||0,loop:t.loop||!1!==this.config?.loop})}get _key(){return(this._resolved||this._src).replace(/[?&]authSig=[^&]*/,"")}_resume(t){const e=Qi.get(this._key);if(!e||performance.now()-e.at>3e4)return!1;let i=e.t+(this.playing?(performance.now()-e.at)/1e3:0);const s=t.duration||e.dur;return s>0&&(i=e.loop?i%s:Math.min(i,s)),t.currentTime=i,!0}_chromaFilter(){const t=this.config.chroma;if(!t?.color||"none"===t.color)return J;const e=Math.max(1,Number(t.strength??4)),i=("blue"===t.color?`${-e/2} ${-e/2} ${e} 0`:"red"===t.color?`${e} ${-e/2} ${-e/2} 0`:`${-e/2} ${e} ${-e/2} 0`).split(" ").map(t=>String(-Number(t))).join(" ");return W`<svg class="defs" width="0" height="0" aria-hidden="true"><filter id=${this._chroma} color-interpolation-filters="sRGB">
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  ${i} 1" />
    </filter></svg>`}render(){const t=this.config,e="contain"===t.fit?"contain":"stretch"===t.fit?"fill":"cover",i=Xi(t),s=t.chroma?.color&&"none"!==t.chroma.color?`filter:url(#${this._chroma});`:"";if(this._error)return W`<div class="msg">${this._error}</div>`;if("youtube"===i){const e=Ki(this.url||t.url||"");if(!e)return W`<div class="msg">Paste a YouTube link</div>`;const i=`${e}|${t.sound}|${t.controls}|${t.loop}|${t.start}|${t.end}`;if(this._yt?.base!==i){const s=ts.get(e),o=s&&performance.now()-s.at<3e4?Math.floor(s.t+(performance.now()-s.at)/1e3):0,a=Math.max(o,Math.floor(Number(t.start)||0)),n=new URLSearchParams({autoplay:"1",mute:t.sound?"0":"1",controls:t.controls?"1":"0",playsinline:"1",rel:"0",modestbranding:"1",enablejsapi:"1",origin:location.origin,...!1!==t.loop?{loop:"1",playlist:e}:{},...a>0?{start:String(a)}:{},...Number(t.end)>0?{end:String(Math.floor(Number(t.end)))}:{}});this._yt={base:i,id:e,src:`https://www.youtube-nocookie.com/embed/${e}?${n}`},this._ytState=void 0,this._ytT=this._ytLastT=void 0,this._ytBlocked&&queueMicrotask(()=>this._setBlocked(!1)),this._ytError=void 0,this._ytTries=0}const s=this._ytError?101===this._ytError||150===this._ytError?"The video's owner doesn't allow it to play on other sites.":153===this._ytError?"YouTube refused to play it here (error 153).":`YouTube couldn't play this video (error ${this._ytError}).`:"";return W`<iframe class="frame" src=${this._yt.src} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" @load=${this._ytListen}
        allowfullscreen playsinline referrerpolicy="strict-origin-when-cross-origin"
        style="${this._frameStyle()}pointer-events:${t.controls||this._ytBlocked?"auto":"none"}"></iframe>
        ${s?W`<div class="msg yt-note">${s}</div>`:this._ytBlocked?W`<div class="yt-tap">▶ Tap the video to start it</div>`:J}`}if("webrtc"===i){const e=this.url||t.url||"";if(!e)return W`<div class="msg">Type a go2rtc stream name (such as driveway) or paste a stream page address</div>`;if(!this._live)return W``;if(Gi(e))return customElements.get("webrtc-camera")?W`${this._chromaFilter()}<div class="media rtc" style="${s}">${this._rtcCard(e.trim())}</div>`:W`<div class="msg">Stream names play through the WebRTC Camera card. Install it from HACS (AlexxIT/WebRTC), or paste a go2rtc stream page address.</div>`;const i=function(t){let e,i=t.trim();/^[a-z][a-z0-9+.-]*:\/\//i.test(i)||i.startsWith("/")||!/^[\w.-]+(:\d+)?(\/|$)/.test(i)||(i=`http://${i}`);try{e=new URL(i,"undefined"==typeof location?"http://homeassistant.local:8123/":location.href)}catch{return}if(e.origin!==("undefined"==typeof location?"http://homeassistant.local:8123":location.origin)||/^\/(local|api|hacsfiles|media)\//.test(e.pathname))return e.href}(e);return i?W`<iframe class="frame" src=${i} allow="autoplay; fullscreen" style="${this._frameStyle()}pointer-events:${t.controls?"auto":"none"}"></iframe>`:W`<div class="msg">That address opens Home Assistant itself. Use the go2rtc stream page, such as
          http://192.168.1.10:1984/stream.html?src=front&amp;mode=webrtc</div>`}if("camera"===i){const i=t.entity?this.hass?.states?.[t.entity]:void 0;if(!i)return W`<div class="msg">Pick a camera</div>`;if(!this._live)return W``;if(this.still||!this.playing||!customElements.get("ha-camera-stream")){const t=i.attributes?.entity_picture;return W`${this._chromaFilter()}<img class="media" src=${t??""} alt="" style="object-fit:${e};${s}" />`}return W`${this._chromaFilter()}<ha-camera-stream class="media cam" .hass=${this.hass} .stateObj=${i} .muted=${!t.sound} .controls=${!!t.controls}
        style="${s}" @playing=${()=>this._fitCamera()}></ha-camera-stream>`}return/^rtsps?:\/\//i.test(this._src)?W`<div class="msg">Browsers can't play rtsp:// links. Add the camera to Home Assistant (or go2rtc) and pick it as a camera.</div>`:this._src?W`${this._chromaFilter()}<video class="media" src=${this._src} poster=${t.poster??""} playsinline muted
      ?loop=${!1!==t.loop&&!(Number(t.end)>0)} ?controls=${!!t.controls} preload="auto"
      style="object-fit:${e};object-position:${t.position??"center"};${s}"
      @loadedmetadata=${e=>{const i=e.target;!this._resume(i)&&Number(t.start)>0&&(i.currentTime=Number(t.start)),this._sync()}}
      @timeupdate=${this._time} @ended=${()=>!1!==this.config.loop&&this._video&&(this._video.currentTime=Number(t.start)||0,this._sync())}
      @error=${()=>this._src.includes("authSig")&&this._resolved&&this._resolve(this._resolved)}
      @click=${this._tap}></video>`:W`<div class="msg">🎬</div>`}}es.properties={config:{attribute:!1},hass:{attribute:!1},url:{},playing:{type:Boolean},still:{type:Boolean},_src:{state:!0},_paused:{state:!0},_error:{state:!0}},es.styles=a`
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
  `,customElements.get("layer-card-video")||customElements.define("layer-card-video",es);const is=(t,e)=>Number.isFinite(Number(t))?Number(t):e;function ss(t,e,i){if(!e)return;const s=e.entity_id,o=s.split(".")[0],a=e.attributes??{},n=!["off","closed","idle","paused","standby","unavailable","unknown","locked"].includes(e.state),r=()=>{"media_player"===o?i("media_player","media_play_pause",{entity_id:s}):"cover"===o?i("cover","toggle",{entity_id:s}):"lock"===o?i("lock",n?"lock":"unlock",{entity_id:s}):i("homeassistant","toggle",{entity_id:s})},l={on:n,toggle:r},c=t.attribute;if("light"===o&&(!c||"brightness"===c))return{...l,value:n?Math.round(is(a.brightness,0)/255*100):0,min:0,max:100,step:t.step??1,unit:"%",set:t=>t<=0?i("light","turn_off",{entity_id:s}):i("light","turn_on",{entity_id:s,brightness_pct:Math.round(t)})};if("fan"===o&&(!c||"percentage"===c))return{...l,value:n?is(a.percentage,0):0,min:0,max:100,step:t.step??is(a.percentage_step,1),unit:"%",set:t=>i("fan","set_percentage",{entity_id:s,percentage:Math.round(t)})};if("cover"===o&&(!c||"current_position"===c||"position"===c))return{...l,value:is(a.current_position,n?100:0),min:0,max:100,step:t.step??1,unit:"%",set:t=>i("cover","set_cover_position",{entity_id:s,position:Math.round(t)})};if("media_player"===o&&(!c||"volume_level"===c))return{...l,value:Math.round(100*is(a.volume_level,0)),min:0,max:100,step:t.step??1,unit:"%",set:t=>i("media_player","volume_set",{entity_id:s,volume_level:Math.round(t)/100})};if(!("climate"!==o&&"water_heater"!==o||c&&"temperature"!==c)){const e=a.temperature_unit??"°";return{...l,value:is(a.temperature,is(a.min_temp,16)),min:t.min??is(a.min_temp,7),max:t.max??is(a.max_temp,35),step:t.step??is(a.target_temp_step,.5),unit:e,set:t=>i(o,"set_temperature",{entity_id:s,temperature:t})}}return"input_number"===o||"number"===o?{...l,value:is(e.state,0),min:t.min??is(a.min,0),max:t.max??is(a.max,100),step:t.step??is(a.step,1),unit:a.unit_of_measurement??"",set:t=>i(o,"set_value",{entity_id:s,value:t})}:"sensor"===o||"counter"===o||"input_text"===o&&Number.isFinite(Number(e.state))?{...l,value:is(e.state,0),min:t.min??0,max:t.max??("battery"===a.device_class||a.unit_of_measurement,100),step:t.step??1,unit:a.unit_of_measurement??"",set:()=>{}}:c&&c in a&&Number.isFinite(Number(a[c]))?{...l,value:is(a[c],0),min:t.min??0,max:t.max??100,step:t.step??1,unit:"",set:()=>{}}:{...l,value:n?1:0,min:0,max:1,step:1,unit:"",set:t=>Boolean(t)!==n?r():void 0}}const os={slider:[["classic","Classic"],["pill","Pill"],["flat","Flat"],["neon","Neon"],["line","Line"]],knob:[["arc","Arc"],["ring","Ring"],["dial","Dial"],["segments","Segments"],["neon","Neon"]],toggle:[["switch","Switch"],["ios","iOS"],["square","Square"],["label","Label"],["checkbox","Checkbox"],["neon","Neon"]],button:[["round","Round"],["pill","Pill"],["square","Square"],["glass","Glass"],["neon","Neon"],["flat","Flat"]],stepper:[["pill","Pill"],["buttons","Buttons"],["minimal","Minimal"]],select:[["pill","Pill"],["tabs","Tabs"],["chips","Chips"],["dropdown","Dropdown"]],gauge:[["bar","Bar"],["ring","Ring"],["speedometer","Speedometer"],["battery","Battery"]]};function as(t,e,i){if(!e)return;const s=e.entity_id,o=s.split(".")[0],a=e.attributes??{},n=t=>Array.isArray(t)?t.map(String):[];let r=[],l=e.state,c=()=>{};return"input_select"===o||"select"===o?(r=n(a.options),c=t=>i(o,"select_option",{entity_id:s,option:t})):"climate"===o?(r=n(a.hvac_modes),c=t=>i("climate","set_hvac_mode",{entity_id:s,hvac_mode:t})):"fan"===o?(r=n(a.preset_modes),l=String(a.preset_mode??""),c=t=>i("fan","set_preset_mode",{entity_id:s,preset_mode:t})):"media_player"===o?(r=n(a.source_list),l=String(a.source??""),c=t=>i("media_player","select_source",{entity_id:s,source:t})):"light"===o?(r=n(a.effect_list),l=String(a.effect??""),c=t=>i("light","turn_on",{entity_id:s,effect:t})):"humidifier"===o?(r=n(a.available_modes),l=String(a.mode??""),c=t=>i("humidifier","set_mode",{entity_id:s,mode:t})):"water_heater"===o&&(r=n(a.operation_list),l=String(a.operation_mode??e.state),c=t=>i("water_heater","set_operation_mode",{entity_id:s,operation_mode:t})),t.options?.length&&(r=t.options.filter(t=>r.includes(t)||!r.length)),{options:r,current:l,pick:c}}const ns=t=>t?t.charAt(0).toUpperCase()+t.slice(1).replace(/_/g," "):t;class rs extends ct{constructor(){super(...arguments),this.editing=!1,this._lastSend=0,this._call=(t,e,i)=>{const s=this.hass;s?.callService?.(t,e,i)},this._down=t=>{if(this.editing||0!==t.button)return;const e=this._target;e&&(t.stopPropagation(),"toggle"!==this.config.type?(t.preventDefault(),t.currentTarget.setPointerCapture(t.pointerId),this._pointer=t.pointerId,this._drag=this._valueAt(this._fraction(t),e),this._send(this._drag)):e.toggle())},this._move=t=>{if(this._pointer!==t.pointerId||void 0===this._drag)return;if("mouse"===t.pointerType&&!(1&t.buttons))return this._up(t);const e=this._target;if(!e)return;const i=this._valueAt(this._fraction(t),e);i!==this._drag&&(this._drag=i,this._send(i))},this._wheel=t=>{if(this.editing||void 0!==this._pointer)return;const e=this._target;if(!e)return;const i=Math.abs(t.deltaY)>=Math.abs(t.deltaX)?-t.deltaY:t.deltaX;i&&(t.preventDefault(),t.stopPropagation(),this._nudge(Math.sign(i),"stepper"===this.config.type?void 0:Math.max(e.step||1,(e.max-e.min)/50)))},this._up=t=>{if(void 0===this._pointer||this._pointer!==t.pointerId)return;if(this._pointer=void 0,void 0===this._drag)return;this._send(this._pending??this._drag,!0);const e=this._drag;window.setTimeout(()=>{this._drag===e&&(this._drag=void 0)},1500)},this._key=t=>{if(this.editing)return;const e=this._target;if(!e)return;if("toggle"===this.config.type)return void(" "!==t.key&&"Enter"!==t.key||(t.preventDefault(),t.stopPropagation(),e.toggle()));const i=Math.max(e.step||1,(e.max-e.min)/10),s="stepper"===this.config.type?void 0:Math.max(e.step||1,(e.max-e.min)/100);let o=!0;"ArrowUp"===t.key||"ArrowRight"===t.key?this._nudge(1,s):"ArrowDown"===t.key||"ArrowLeft"===t.key?this._nudge(-1,s):"PageUp"===t.key?this._nudge(1,i):"PageDown"===t.key?this._nudge(-1,i):"Home"===t.key?this._nudge(-1,e.max-e.min):"End"===t.key?this._nudge(1,e.max-e.min):o=!1,o&&(t.preventDefault(),t.stopPropagation())},this._stop=t=>{this.editing||t.stopPropagation()},this._press=t=>{if(this.editing)return;t.stopPropagation();const e=this.config;if("layer-card"===e.action?.action)return void this.dispatchEvent(new CustomEvent("lc-local-action",{detail:e.action,bubbles:!0,composed:!0}));if(e.action)return void this.dispatchEvent(new CustomEvent("hass-action",{detail:{config:{entity:e.entity,tap_action:e.action},action:"tap"},bubbles:!0,composed:!0}));if(!e.entity)return;const i=e.entity.split(".")[0];"scene"===i||"script"===i?this._call(i,"turn_on",{entity_id:e.entity}):"button"===i||"input_button"===i?this._call(i,"press",{entity_id:e.entity}):"automation"===i?this._call("automation","trigger",{entity_id:e.entity}):this._target?.toggle()}}get _target(){return ss(this.config,this.hass?.states?.[this.config?.entity],this._call)}_fraction(t){const e=this.getBoundingClientRect(),i=this.config;if("knob"===i.type){const s=e.left+e.width/2,o=e.top+e.height/2,a=is(i.start_angle,225),n=is(i.sweep,270);let r=180*Math.atan2(t.clientX-s,-(t.clientY-o))/Math.PI;return r=(r-a+720)%360,r>n&&(r=r-n<(360-n)/2?n:0),r/n}return i.vertical?1-(t.clientY-e.top)/e.height:(t.clientX-e.left)/e.width}_valueAt(t,e){const i=e.min+Math.max(0,Math.min(1,t))*(e.max-e.min),s=e.step||1;return Math.round(Math.round(i/s)*s*1e3)/1e3}_send(t,e=!1){const i=this._target;if(!i)return;const s=performance.now();e||s-this._lastSend>250?(this._lastSend=s,this._pending=void 0,i.set(t)):this._pending=t}_nudge(t,e){const i=this._target;if(!i)return;const s=e??(i.step||1),o=this._drag??i.value,a=this._valueAt((o+t*s-i.min)/(i.max-i.min||1),i);a!==o&&(this._drag=a,this._send(a),window.clearTimeout(this._wheelTimer),this._wheelTimer=window.setTimeout(()=>{void 0!==this._pending&&this._send(this._pending,!0);const t=this._drag;window.setTimeout(()=>{this._drag===t&&void 0===this._pointer&&(this._drag=void 0)},1500)},300))}_name(){const t=this.config,e=this.hass?.states?.[t.entity];return t.text||String(e?.attributes?.friendly_name??t.entity??t.type)}_aria(t,e,i){return{tabindex:this.editing?"-1":"0",label:this._name(),min:String(t.min),max:String(t.max),now:String(Math.round(100*e)/100),text:i}}_icon(t){return t?t.startsWith("mdi:")||t.includes(":")&&!/\s/.test(t)&&customElements.get("ha-icon")?W`<ha-icon class="ic" .icon=${t}></ha-icon>`:W`<span class="ic">${t}</span>`:J}render(){const t=this.config;if(!t)return J;const e=this.hass?.states?.[t.entity],i=t.color??"var(--primary-color, #03a9f4)",s=t.track??"rgba(127,127,127,0.35)",o=t.thumb??"#fff",a=`--fill:${i};--track:${s};--thumb:${o}`,n=t.style??os[t.type]?.[0]?.[0]??"",r=!!t.icon_only,l=this._icon(t.icon);if("button"===t.type){if(!e&&!t.action)return W`<div class="msg">Pick an entity or an action</div>`;const i=!!e&&!["off","closed","idle","paused","standby","unavailable","unknown","locked","not_home"].includes(e.state)&&!/^(scene|script|button|input_button)\./.test(t.entity),s=t.text??(e?String(e.attributes?.friendly_name??t.entity):"");return W`<button class="hit btn s-${n} ${i?"on":""}" style=${a} @pointerdown=${this._stop} @click=${this._press}
        tabindex=${this.editing?"-1":"0"} aria-label=${r||!s?this._name():J} aria-pressed=${e&&!t.action&&/^(light|switch|fan|input_boolean|siren|humidifier)\./.test(t.entity)?i?"true":"false":J}>
        <span class="btn-in ${r?"io":""}">${this._icon(t.icon)}${s&&!r?W`<span class="tx">${s}</span>`:J}</span>
      </button>`}if("select"===t.type){const i=as(t,e,this._call);if(!i)return W`<div class="msg">${t.entity?`${t.entity} not found`:"Pick an entity"}</div>`;if(!i.options.length)return W`<div class="msg">${t.entity} has no options to pick from</div>`;const s=t=>!this.editing&&i.pick(t);return"dropdown"===n?W`<select class="hit dd" style=${a} ?disabled=${this.editing} @pointerdown=${this._stop} aria-label=${this._name()}
          @change=${t=>s(t.target.value)}>
          ${i.options.map(t=>W`<option value=${t} ?selected=${t===i.current}>${ns(t)}</option>`)}
        </select>`:W`<div class="hit seg s-${n}" style=${a} role="radiogroup" aria-label=${this._name()}>
        ${i.options.map(t=>W`<button class="opt ${t===i.current?"on":""}" role="radio" aria-checked=${t===i.current?"true":"false"} tabindex=${this.editing?"-1":"0"} @pointerdown=${this._stop} @click=${e=>{e.stopPropagation(),s(t)}}>${ns(t)}</button>`)}
      </div>`}const c=this._target;if(!c)return W`<div class="msg">${t.entity?`${t.entity} not found`:"Pick an entity"}</div>`;const d=this._drag??c.value,h=Math.max(0,Math.min(1,c.max>c.min?(d-c.min)/(c.max-c.min):0)),p=`${Math.round(10*d)/10}${c.unit}`,u={down:this._down,move:this._move,up:this._up};if("toggle"===t.type)return W`<div class="hit toggle s-${n} ${c.on?"on":""}" @pointerdown=${u.down} @keydown=${this._key}
          tabindex=${this.editing?"-1":"0"} aria-label=${this._name()}
          style=${a} role="switch" aria-checked=${c.on?"true":"false"}>
        ${"label"!==n||r?J:W`<span class="tl">${c.on?"ON":"OFF"}</span>`}
        ${"checkbox"===n?W`<div class="box">${r&&t.icon?l:c.on?"✓":""}</div>`:W`<div class="knobdot">${r?l:J}</div>`}
      </div>`;if("stepper"===t.type){const t=t=>e=>{e.stopPropagation(),this.editing||this._nudge(t)},[e,i]="minimal"===n?["‹","›"]:["−","+"],s=this._aria(c,d,p);return W`<div class="hit stepper s-${n}" style=${a} @pointerdown=${this._stop} @wheel=${this._wheel} @keydown=${this._key}
        role="spinbutton" tabindex=${s.tabindex} aria-label=${s.label} aria-valuemin=${s.min} aria-valuemax=${s.max} aria-valuenow=${s.now} aria-valuetext=${s.text}>
        <button class="sb" tabindex="-1" @click=${t(-1)} aria-label="Down">${e}</button>
        <span class="sv">${r?l:p}</span>
        <button class="sb" tabindex="-1" @click=${t(1)} aria-label="Up">${i}</button>
      </div>`}if("gauge"===t.type)return W`<div class="hit ro" role="meter" aria-label=${this._name()} aria-valuemin=${c.min} aria-valuemax=${c.max} aria-valuenow=${d} aria-valuetext=${p}>${this._gauge(n,h,p,a,i,s)}</div>`;const g=this._aria(c,d,p);if("knob"===t.type)return W`<div class="hit kb" role="slider" tabindex=${g.tabindex} aria-label=${g.label} aria-valuemin=${g.min} aria-valuemax=${g.max}
      aria-valuenow=${g.now} aria-valuetext=${g.text} @keydown=${this._key}>${this._knob(n,h,p,i,s,o,u)}</div>`;const m=r?t.icon?W`<span class="thumb-ic">${l}</span>`:J:t.label||"line"===n?W`<span class="tip">${p}</span>`:J,f=r?t.icon?W`<span class="inlabel">${l}</span>`:J:t.label?W`<span class="inlabel">${p}</span>`:J,v=Math.max(2,is(t.thickness,"pill"===n?40:"line"===n?2:8)),b=100*h+"%";return W`<div class="hit slider s-${n} ${t.vertical?"v":"h"}" style="${a};--t:${v}px;--k:${v>14?.75:"line"===n?6:2.2};--f:${b}"
        @pointerdown=${u.down} @pointermove=${u.move} @pointerup=${u.up} @pointercancel=${u.up} @lostpointercapture=${u.up} @wheel=${this._wheel}
        @keydown=${this._key} role="slider" tabindex=${g.tabindex} aria-label=${g.label} aria-valuemin=${g.min} aria-valuemax=${g.max}
        aria-valuenow=${g.now} aria-valuetext=${g.text} aria-orientation=${t.vertical?"vertical":"horizontal"}>
      <div class="track"><div class="bar"></div></div>
      ${"flat"===n||"pill"===n?J:W`<div class="thumb">${m}</div>`}
      ${"pill"===n||"flat"===n?f:J}
    </div>`}_valOrIcon(t,e,i,s,o){const a=this.config;return a.icon_only?a.icon?H`<foreignObject x=${e-o/2} y=${i-o/2} width=${o} height=${o}><div class="fo" style="--s:${o}">${this._icon(a.icon)}</div></foreignObject>`:J:!1!==a.label?H`<text x=${e} y=${i} text-anchor="middle" dominant-baseline="central" class="val ${s}">${t}</text>`:J}_inl(t){const e=this.config;return e.icon_only?e.icon?W`<span class="inlabel">${this._icon(e.icon)}</span>`:J:!1!==e.label?W`<span class="inlabel">${t}</span>`:J}_arc(t,e,i){const s=e=>{const i=(e-90)*Math.PI/180;return[50+t*Math.cos(i),50+t*Math.sin(i)]},[o,a]=s(e),[n,r]=s(i);return`M ${o} ${a} A ${t} ${t} 0 ${i-e>180?1:0} 1 ${n} ${r}`}_knob(t,e,i,s,o,a,n){const r=this.config,l="ring"===t,c=l?0:is(r.start_angle,225),d=l?359.9:is(r.sweep,270),h=Math.max(2,is(r.thickness,l?6:10)),p=50-h/2-("neon"===t?4:1),u=c+d*e,g=(u-90)*Math.PI/180,[m,f]=[50+p*Math.cos(g),50+p*Math.sin(g)],v="segments"===t?"3 2.2":"",b="segments"===t?"butt":"round";let y;if("dial"===t){const t=Array.from({length:11},(t,i)=>{const a=(c+d*i/10-90)*Math.PI/180;return H`<line x1=${50+44*Math.cos(a)} y1=${50+44*Math.sin(a)} x2=${50+38*Math.cos(a)} y2=${50+38*Math.sin(a)} stroke=${i/10<=e?s:o} stroke-width="2" stroke-linecap="round" />`});y=H`<circle cx="50" cy="50" r="34" fill=${a} stroke="rgba(0,0,0,0.15)" stroke-width="1" />
        ${t}
        <line x1="50" y1="50" x2=${50+26*Math.cos(g)} y2=${50+26*Math.sin(g)} stroke=${s} stroke-width="4" stroke-linecap="round" />
        <circle cx="50" cy="50" r="4" fill=${s} />
        ${this._valOrIcon(i,50,92,"small",14)}`}else y=H`<path d=${this._arc(p,c,c+d-.01)} fill="none" stroke=${o} stroke-width=${h} stroke-linecap=${b} stroke-dasharray=${v} />
        ${e>.001?H`<path class=${"neon"===t?"glow":""} d=${this._arc(p,c,u)} fill="none" stroke=${s} stroke-width=${h} stroke-linecap=${b} stroke-dasharray=${v} />`:J}
        ${l||"segments"===t?J:H`<circle cx=${m} cy=${f} r=${.62*h} fill=${a} stroke="rgba(0,0,0,0.25)" stroke-width="0.6" />`}
        ${this._valOrIcon(i,50,50,l?"big":"",34)}`;return W`<svg class="hit" viewBox="0 0 100 100" style="--fill:${s}" @pointerdown=${n.down} @pointermove=${n.move} @pointerup=${n.up} @pointercancel=${n.up} @lostpointercapture=${n.up} @wheel=${this._wheel}>${y}</svg>`}_gauge(t,e,i,s,o,a){const n=this.config;if("ring"===t||"speedometer"===t){const s="speedometer"===t,r=s?270:0,l=s?180:359.9,c=Math.max(2,is(n.thickness,s?12:8)),d=50-c/2-1,h=r+l*e,p=(h-90)*Math.PI/180;return W`<svg class="hit ro" viewBox=${s?"0 0 100 66":"0 0 100 100"}>
        ${H`<path d=${this._arc(d,r,r+l-.01)} fill="none" stroke=${a} stroke-width=${c} stroke-linecap=${s?"butt":"round"} />
          ${e>.001?H`<path d=${this._arc(d,r,h)} fill="none" stroke=${o} stroke-width=${c} stroke-linecap=${s?"butt":"round"} />`:J}
          ${s?H`<line x1="50" y1="50" x2=${50+(d-c)*Math.cos(p)} y2=${50+(d-c)*Math.sin(p)} stroke="currentColor" stroke-width="2.5" stroke-linecap="round" /><circle cx="50" cy="50" r="3.5" fill="currentColor" />`:J}
          ${this._valOrIcon(i,50,s?59:50,s?"small":"big",s?16:34)}`}
      </svg>`}if("battery"===t){const t=n.color?o:e<.2?"#e53935":e<.5?"#fb8c00":"#43a047";return W`<div class="hit ro battery" style=${s}>
        <div class="cell"><div class="level" style="width:${100*e}%;background:${t}"></div>${this._inl(i)}</div>
        <div class="nub"></div>
      </div>`}return W`<div class="hit ro slider s-flat ${n.vertical?"v":"h"}" style="${s};--t:100%;--f:${100*e}%">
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
  `,customElements.get("layer-card-control")||customElements.define("layer-card-control",rs);let ls;const cs=[["💡","light bulb lamp"],["🔆","bright"],["🌙","moon night"],["☀️","sun day"],["⭐","star favourite"],["🔥","fire heat"],["❄️","snow cold cool"],["🌡️","thermometer temperature"],["💧","water drop humidity"],["🌧️","rain"],["⛅","cloud weather"],["🌬️","wind fan"],["🏠","home house"],["🛋️","sofa lounge living"],["🛏️","bed bedroom"],["🛁","bath bathroom"],["🚿","shower"],["🍳","kitchen cooking"],["🧺","laundry"],["🚪","door"],["🪟","window blind"],["🔒","lock locked"],["🔓","unlock unlocked"],["🔑","key"],["🚗","car garage"],["🚲","bike"],["🌳","garden tree"],["🌱","plant"],["🏊","pool"],["🐶","dog pet"],["🐱","cat pet"],["📺","tv television"],["🎵","music note"],["🎧","headphones"],["🔊","speaker volume loud"],["🔇","mute"],["▶️","play"],["⏸️","pause"],["⏹️","stop"],["⏭️","next"],["⏮️","previous"],["🎬","movie film"],["🎮","game"],["📷","camera"],["🔔","bell doorbell alert"],["🚨","alarm siren"],["🛡️","security shield"],["👀","motion eyes"],["🚶","walk person motion"],["⚡","power energy electricity"],["🔋","battery"],["🔌","plug socket"],["☕","coffee"],["🍽️","dinner"],["🧹","clean vacuum"],["⏰","alarm clock time"],["📅","calendar"],["✅","done check"],["❌","cross off"],["⚙️","settings"],["❤️","heart love"],["👍","thumbs up"],["😴","sleep"],["🎉","party"],["🌅","sunrise morning"],["🌇","sunset evening"],["🗑️","bin rubbish trash"],["📦","package delivery"],["✉️","mail post"],["🧊","fridge ice"],["🌀","fan spin"],["💨","air"],["🪴","pot plant"]];class ds extends ct{constructor(){super(...arguments),this.value="",this.label="Icon",this._open=!1,this._q="",this._tab="mdi"}_set(t){this.value=t,this._open=!1,this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:t},bubbles:!0,composed:!0}))}_toggle(){this._open=!this._open,this._open&&!this._icons&&(ls??=fetch("https://cdn.jsdelivr.net/gh/wayj84/layer-card@main/templates/mdi-icons.txt").then(t=>t.ok?t.text():Promise.reject(new Error(String(t.status)))).then(t=>t.split("\n").filter(Boolean).map(t=>{const[e,i=""]=t.split("|");return{name:e,words:`${e} ${i}`.toLowerCase()}})).catch(()=>fetch("https://cdn.jsdelivr.net/npm/@mdi/svg@7/meta.json").then(t=>t.json()).then(t=>t.map(t=>({name:t.name,words:[t.name,...t.aliases??[],...t.tags??[]].join(" ").toLowerCase()})))).catch(()=>(ls=void 0,[])),ls).then(t=>this._icons=t),this._open&&this.updateComplete.then(()=>this.renderRoot.querySelector("input")?.focus())}_preview(t){return t?t.startsWith("mdi:")?W`<ha-icon .icon=${t}></ha-icon>`:W`<span class="emo">${t}</span>`:W`<span class="none">–</span>`}render(){const t=this._q.trim().toLowerCase();let e;if("emoji"===this._tab){const i=cs.filter(([e,i])=>!t||i.includes(t)||e===t);e=i.map(([t,e])=>W`<button class="cell ${this.value===t?"on":""}" title=${e} @click=${()=>this._set(t)}><span class="emo">${t}</span></button>`)}else if(this._icons)if(this._icons.length){const i=t.replace(/^mdi:/,"").split(/\s+/).filter(Boolean),s=this._icons.filter(t=>i.every(e=>t.words.includes(e)));i.length&&s.sort((t,e)=>Number(!t.name.startsWith(i[0]))-Number(!e.name.startsWith(i[0])));const o=s.slice(0,240);e=W`${o.map(t=>W`<button class="cell ${this.value===`mdi:${t.name}`?"on":""}" title=${t.name} @click=${()=>this._set(`mdi:${t.name}`)}><ha-icon .icon=${`mdi:${t.name}`}></ha-icon></button>`)}${s.length>o.length?W`<div class="msg">${s.length-o.length} more: type to narrow it down</div>`:J}${s.length?J:W`<div class="msg">No icons match</div>`}`}else e=W`<div class="msg">Couldn't load the icon list (offline?). Type a name like mdi:lightbulb below.</div>`;else e=W`<div class="msg">Loading icons…</div>`;return W`<div class="field">
        <span class="lbl">${this.label}</span>
        <button class="current" @click=${()=>this._toggle()}>${this._preview(this.value)}<span class="name">${this.value||"Choose an icon…"}</span><span class="caret">▾</span></button>
        ${this.value?W`<button class="clear" title="No icon" @click=${()=>this._set("")}>✕</button>`:J}
      </div>
      ${this._open?W`<div class="pop">
            <div class="top">
              <button class="tab ${"mdi"===this._tab?"on":""}" @click=${()=>this._tab="mdi"}>Icons</button>
              <button class="tab ${"emoji"===this._tab?"on":""}" @click=${()=>this._tab="emoji"}>Emoji</button>
              <input type="search" placeholder=${"mdi"===this._tab?"Search: lamp, fan, door…":"Search emoji"} .value=${this._q}
                @input=${t=>this._q=t.target.value}
                @keydown=${t=>{t.stopPropagation(),"Escape"===t.key&&(this._open=!1),"Enter"===t.key&&/^mdi:[\w-]+$/.test(this._q.trim())&&this._set(this._q.trim())}} />
            </div>
            <div class="grid">${e}</div>
          </div>`:J}`}}function hs(t){const e=(t,e,i)=>"number"==typeof t?Math.round(100*(t+e))/100:"string"==typeof t&&/^-?[\d.]+%$/.test(t.trim())?Math.round(100*(parseFloat(t)+e))/100+"%":"string"==typeof t&&/^-?[\d.]+px$/.test(t.trim())?`${parseFloat(t)+i}px`:t;return t.folder||t.share||void 0===t.x&&void 0===t.y?t:{...t,x:e(t.x??0,2,16),y:e(t.y??0,2,16)}}ds.properties={value:{},label:{},_open:{state:!0},_q:{state:!0},_tab:{state:!0},_icons:{state:!0}},ds.styles=a`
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
  `,customElements.get("layer-card-icon-picker")||customElements.define("layer-card-icon-picker",ds);const ps=t=>Math.round(100*t)/100,us=t=>!!t&&"object"==typeof t&&!Array.isArray(t);function gs(t,e,i=[],s=[]){if(us(t)&&us(e))for(const o of new Set([...Object.keys(t),...Object.keys(e)]))gs(t[o],e[o],[...i,o],s);else JSON.stringify(t)!==JSON.stringify(e)&&s.push({path:i,value:e});return s}const ms=new Set(["name","id","parent","x","y","layouts","folder","share","entity","url","content","card"]),fs=["text","control","shape","picture","video","adjust","card"];function vs(t,e,i){const s=JSON.parse(JSON.stringify(t));for(const{path:t,value:o}of gs(e,i)){if(!t.length||ms.has(t[0])||t.length>1&&ms.has(t[t.length-1]))continue;if(fs.includes(t[0])&&void 0===s[t[0]])continue;let e=s;for(const i of t.slice(0,-1))us(e[i])||(e[i]={}),e=e[i];const i=t[t.length-1];void 0===o?delete e[i]:e[i]=JSON.parse(JSON.stringify(o))}return s}const bs={Title:{size:44,weight:600,line_height:1.1},Heading:{size:28,weight:600,line_height:1.15},Body:{size:16,weight:400,line_height:1.35},Caption:{size:12,weight:500,line_height:1.3,letter_spacing:.5}},ys="layer_card_prefs",_s="layer-card-prefs";let xs,ws=!1;const $s=new Set;function ks(){return xs||(xs=function(){try{const t=JSON.parse(localStorage.getItem(_s)??"null");if(t)return t;const e=JSON.parse(localStorage.getItem("layer-card-styles")??"null");return e?{styles:e}:{}}catch{return{}}}()),xs}function Ss(t,e){xs={...ks(),...e};for(const t of Object.keys(xs))void 0===xs[t]&&delete xs[t];try{localStorage.setItem(_s,JSON.stringify(xs))}catch{}$s.forEach(t=>t());const i=t?.connection;i?.sendMessagePromise?.({type:"frontend/set_user_data",key:ys,value:xs})?.catch(()=>{})}function Ms(){return{...bs,...ks().text_styles??{}}}function Es(t,e=0){const i=" ".repeat(e),s=t=>{if(null==t)return"null";if("number"==typeof t||"boolean"==typeof t)return String(t);const e=String(t);return""===e?'""':/^[\s]|[\s]$|^[-?:,[\]{}#&*!|>'"%@`]|: |\s#|^(true|false|null|yes|no|on|off|~)$|^[-+]?[\d.]+(e[-+]?\d+)?$|\n/i.test(e)?JSON.stringify(e):e};if(Array.isArray(t))return t.length?t.map(t=>{if(t&&"object"==typeof t&&!Array.isArray(t)&&Object.keys(t).length){const s=Es(t,e+2).replace(/^\s+/,"");return`${i}- ${s}`}return Array.isArray(t)&&t.length?`${i}-\n${Es(t,e+2)}`:`${i}- ${t&&"object"==typeof t?Array.isArray(t)?"[]":"{}":s(t)}`}).join("\n"):"[]";if(t&&"object"==typeof t){const o=Object.keys(t).filter(e=>void 0!==t[e]);return o.length?o.map(o=>{const a=t[o],n=s(o);return a&&"object"==typeof a&&(Array.isArray(a)?a.length:Object.keys(a).length)?`${i}${n}:\n${Es(a,e+2)}`:"string"==typeof a&&a.includes("\n")?`${i}${n}: |-\n${a.split("\n").map(t=>`${i}  ${t}`).join("\n")}`:`${i}${n}: ${a&&"object"==typeof a?Array.isArray(a)?"[]":"{}":s(a)}`}).join("\n"):"{}"}return i+s(t)}let Cs;async function Ls(t,e,i,s){const o=await function(){const t=window;return Cs??=t.loadCardHelpers?t.loadCardHelpers().catch(()=>{}):Promise.resolve(void 0),Cs}();if(!o)return 120;const a=o.createCardElement(t);i&&(a.hass=i);const n=document.createElement("div");n.style.cssText=`width:${e}px;position:absolute;left:0;top:0;`,n.appendChild(a),s.appendChild(n);let r=0;for(let t=0;t<20;t++){await new Promise(t=>setTimeout(t,50));const e=n.getBoundingClientRect().height;if(e>0&&Math.abs(e-r)<1&&t>3)break;r=e}if(r<10)try{const t=await(a.getCardSize?.());t&&(r=50*t)}catch{}return n.remove(),Math.max(40,Math.round(r||120))}async function As(t,e,i,s,o,a,n){const r=Array.isArray(t.cards)?t.cards:[];if("vertical-stack"===t.type&&r.length){let t=i;for(const i of r)t+=await As(i,e,t,s,o,a,n)+8;return t-i-8}if("horizontal-stack"===t.type&&r.length){const t=(s-8*(r.length-1))/r.length;let l=0;for(let s=0;s<r.length;s++)l=Math.max(l,await As(r[s],e+s*(t+8),i,t,o,a,n));return l}if("grid"===t.type&&r.length){const l=Math.max(1,Math.min(r.length,Number(t.columns)||3)),c=(s-8*(l-1))/l,d=!1!==t.square;let h=i;for(let t=0;t*l<r.length;t++){let i=0;const s=n.length;for(let s=0;s<l&&t*l+s<r.length;s++){const p=d?c:await As(r[t*l+s],e+s*(c+8),h,c,o,a,n);d&&n.push({card:r[t*l+s],x:e+s*(c+8),y:h,w:c,h:c}),i=Math.max(i,p)}for(let t=s;t<n.length;t++)n[t].y!==h||d||(n[t].h=Math.max(n[t].h,i));h+=i+8}return h-i-8}const l=await Ls(t,s,o,a);return n.push({card:t,x:e,y:i,w:s,h:l}),l}async function Ts(t,e,i,s,o){const a=Array.isArray(t.sections)?t.sections:void 0;if(a?.length){const n=Math.max(1,Math.min(a.length,Number(t.max_columns)||4,Math.floor(e/320)||1)),r=(e-16*(n-1))/n,l=new Array(n).fill(0);for(const t of a){const e=l.indexOf(Math.min(...l)),a=e*(r+16);let n=l[e];const c=Array.isArray(t.cards)?t.cards:[];let d=0,h=0;const p=(r-88)/12;for(const t of c){const e=t.grid_options??{},r="full"===e.columns?12:Math.max(1,Math.min(12,Number(e.columns)||("heading"===t.type?12:"tile"===t.type?6:12)));d+r>12&&(n+=h+8,d=0,h=0);const l=r*p+8*(r-1),c=Number(e.rows),u=c?56*c+8*(c-1):await As(t,a+d*(p+8),n,l,i,s,o);c&&o.push({card:t,x:a+d*(p+8),y:n,w:l,h:u}),h=Math.max(h,u),d+=r}l[e]=n+h+24}return Math.max(...l)}const n=Array.isArray(t.cards)?t.cards:[];if("panel"===t.type&&n[0])return As(n[0],0,0,e,i,s,o);const r=Math.max(1,Math.min(n.length,Math.floor(e/400)||1)),l=(e-8*(r-1))/r,c=new Array(r).fill(0);for(const t of n){const e=c.indexOf(Math.min(...c));c[e]+=await As(t,e*(l+8),c[e],l,i,s,o)+8}return Math.max(...c)}async function Ns(t,e,i){const s=document.createElement("div");s.style.cssText="position:fixed;left:-10000px;top:0;visibility:hidden;pointer-events:none;",document.body.appendChild(s);const o=[];let a=0;try{const n=t&&"object"==typeof t&&Array.isArray(t.views)?t.views:void 0,r=n?.[0]??t;Array.isArray(r)?a=await Ts({cards:r},e,i,s,o):!function(t){return!!t&&"object"==typeof t&&!Array.isArray(t)&&(Array.isArray(t.sections)||Array.isArray(t.cards)&&!t.type?.toString().includes("stack")&&"grid"!==t.type)}(r)?r&&"object"==typeof r&&(a=await As(r,0,0,e,i,s,o)):a=await Ts(r,e,i,s,o)}finally{s.remove()}const n=o.map((t,e)=>({name:String(t.card.name??t.card.title??t.card.entity??t.card.heading??`${t.card.type??"card"} ${e+1}`).replace(/^custom:/,""),card:t.card,x:`${Math.round(t.x)}px`,y:`${Math.round(t.y)}px`,width:`${Math.round(t.w)}px`,height:`${Math.round(t.h)}px`}));return{layers:n,height:Math.round(a)}}const zs="https://cdn.jsdelivr.net/npm/ag-psd@34.2.5/+esm",Ps={multiply:"multiply",screen:"screen",overlay:"overlay",darken:"darken",lighten:"lighten","color dodge":"color-dodge","color burn":"color-burn","hard light":"hard-light","soft light":"soft-light",difference:"difference",exclusion:"exclusion",hue:"hue",saturation:"saturation",color:"color",luminosity:"luminosity"},Os=t=>Math.round(Math.max(0,Math.min(255,t))).toString(16).padStart(2,"0");function Rs(t){if(t)return void 0!==t.fr?`#${Os(255*t.fr)}${Os(255*(t.fg??0))}${Os(255*(t.fb??0))}`:void 0!==t.r?`#${Os(t.r)}${Os(t.g??0)}${Os(t.b??0)}`:void 0}function js(t){if(!t)return{};const[e,i=""]=t.split("-"),s=i.toLowerCase(),o=/black|heavy/.test(s)?900:/extrabold|ultrabold/.test(s)?800:/semibold|demibold/.test(s)?600:/bold/.test(s)?700:/medium/.test(s)?500:/extralight|ultralight/.test(s)?200:/light/.test(s)?300:/thin/.test(s)?100:void 0;return{font:e.replace(/MT$|PS$/,"").replace(/([a-z])([A-Z])/g,"$1 $2").trim()||void 0,weight:o}}const Bs=t=>new Promise((e,i)=>t.toBlob(t=>t?e(t):i(new Error("Couldn't save a layer as a picture")),"image/png"));async function Fs(t,e,i=!0){const s=(e??await async function(){const t=window.__layerCardPsdLib??zs;try{const e=await(import(t)),i="function"==typeof e.readPsd?e:e.default;if(!i||"function"!=typeof i.readPsd)throw new Error("bad module");return i}catch{throw new Error("Couldn't load the PSD reader (it comes from cdn.jsdelivr.net). Check the internet connection and try again.")}}()).readPsd(t,{skipThumbnail:!0,skipCompositeImageData:!0,skipLinkedFilesData:!0}),o=[];let a=0;const n=async(t,e)=>{for(const s of t){const t=s.name||"Layer",r=void 0!==s.opacity&&s.opacity<1?Math.round(100*s.opacity)/100:void 0;if(s.children){const i="psd_"+ ++a;o.push({kind:"folder",id:i,name:t,parent:e,hidden:s.hidden||void 0,opacity:r}),await n(s.children,i);continue}const l={left:s.left??0,top:s.top??0,width:(s.right??0)-(s.left??0),height:(s.bottom??0)-(s.top??0)};if(!(l.width<=0||l.height<=0)){if(i&&s.text?.text?.trim()){const i=s.text.style??{},a=Math.abs(s.text.transform?.[3]??1)||1,n=s.text.paragraphStyle?.justification;o.push({kind:"text",name:t,parent:e,rect:l,text:s.text.text.replace(/\r/g,"\n").trim(),size:i.fontSize?Math.round(i.fontSize*a):void 0,color:Rs(i.fillColor),...js(i.font?.name),...i.fauxBold?{weight:700}:{},align:"center"===n?"center":"right"===n?"right":void 0,hidden:s.hidden||void 0,opacity:r});continue}s.canvas&&o.push({kind:"picture",name:t,parent:e,rect:l,blob:await Bs(s.canvas),ext:"png",hidden:s.hidden||void 0,opacity:r,blend:Ps[s.blendMode??""]})}}};return await n(s.children??[]),{width:s.width,height:s.height,items:o}}const Ds="http://www.w3.org/2000/svg";async function Is(t,e,i,s=2){const o=URL.createObjectURL(new Blob([t],{type:"image/svg+xml"}));try{const t=new Image;await new Promise((e,i)=>{t.onload=()=>e(),t.onerror=()=>i(new Error("Couldn't draw part of the SVG")),t.src=o});const a=Math.min(s,4096/Math.max(e,i,1)),n=document.createElement("canvas");return n.width=Math.max(1,Math.round(e*a)),n.height=Math.max(1,Math.round(i*a)),n.getContext("2d").drawImage(t,0,0,n.width,n.height),await Bs(n)}finally{URL.revokeObjectURL(o)}}const qs=["light","switch","fan","cover","climate","media_player","lock","scene","script","sensor","binary_sensor","weather","vacuum","camera","input_boolean","input_number","number","select","input_select","person","alarm_control_panel"];const Ws=new Set(["name","x","y","width","height","rotation","opacity","background","background_gradient","color","radius","shadow","backdrop_blur","blend_mode","text","shape","control","card","entity","tap_action","animation","text_shadow"]),Hs=["text","shape","control","card"];const Us=(t,e,i,s)=>{const o="number"==typeof t?t:parseFloat(String(t??""));return Number.isFinite(o)?Math.round(10*Math.min(i,Math.max(e,o)))/10:s};function Js(t,e){const i=function(t){if(t&&"object"==typeof t)return t;const e=String(t??""),i=/```(?:json)?\s*([\s\S]*?)```/.exec(e),s=i?i[1]:e,o=s.indexOf("{"),a=s.lastIndexOf("}");if(o<0||a<=o)throw new Error("The AI didn't answer with a design. Try again or describe it differently.");try{return JSON.parse(s.slice(o,a+1))}catch{throw new Error("The AI's answer wasn't valid JSON. Try again.")}}(t),s=[],o=t=>!("string"!=typeof t||e&&!e.states[t]),a=[],n=Array.isArray(i.layers)?i.layers:[];for(const t of n){if(!t||"object"!=typeof t)continue;const e=t,i=Hs.find(t=>e[t]&&"object"==typeof e[t]);if(!i)continue;const n={};for(const[t,i]of Object.entries(e))Ws.has(t)&&(n[t]=i);for(const t of Hs)t!==i&&delete n[t];const r=Us(e.x,-20,100,0),l=Us(e.y,-20,100,0);n.x=r,n.y=l,n.width=Us(e.width,.5,140,20),n.height=Us(e.height,.5,140,10),void 0!==n.opacity&&(n.opacity=Us(n.opacity,0,1,1)),void 0!==n.rotation&&(n.rotation=Us(n.rotation,-360,360,0)),"string"!=typeof n.name&&(n.name="text"===i?"Text":"shape"===i?"Panel":"control"===i?"Control":"Card");const c="control"===i?n.control.entity:"card"===i?n.card.entity:void 0;if("control"===i||"card"===i){if("card"===i&&"string"!=typeof n.card.type)continue;if("control"===i&&"string"!=typeof n.control.type)continue;if(void 0!==c&&!o(c)){s.push(`Left out "${n.name}": ${String(c)} isn't in this home.`);continue}if("control"===i&&void 0===c)continue}if("text"===i){const t=n.text;if("string"!=typeof t.content)continue;t.content=t.content.replace(/\{\{\s*([a-z_]+\.\w+)[^}]*\}\}/g,(t,e)=>o(e)||o(e.split(".").slice(0,2).join("."))?t:(s.push(`Removed a value from ${e} in "${n.name}" (not in this home).`),""))}void 0===n.entity||o(n.entity)||delete n.entity;const d=n.tap_action;d&&("object"!=typeof d||void 0!==d.entity&&!o(d.entity))&&delete n.tap_action,a.push(n)}if(!a.length)throw new Error("The AI's design had no layers Layer Card can use. Try describing it in more detail.");const r="string"==typeof i.background&&i.background.length<300?i.background:void 0;return{name:"string"==typeof i.name?i.name.slice(0,60):"AI design",config:{...r?{background:r}:{},layers:a},notes:s}}const Vs=/^lc-asset:([\w-]+)$/,Ys=/^(\/(api\/image\/serve|local|media\/local)\/|media-source:\/\/media_source\/)/,Gs=["light","switch","sensor","binary_sensor","media_player","cover","climate","camera","fan","weather","input_boolean","input_number","input_select","input_text","input_datetime","number","select","lock","person","sun","scene","script","automation","vacuum","alarm_control_panel","water_heater","button","device_tracker","zone","calendar","update","image","remote","humidifier","event","todo","valve","lawn_mower","siren","timer","counter"],Ks=new RegExp(`(?<![\\w./:-])((?:${Gs.join("|")})\\.[a-z0-9_]+)(?![\\w(])`,"g");function Xs(t,e){if("string"==typeof t)return e(t);if(Array.isArray(t))return t.map(t=>Xs(t,e));if(t&&"object"==typeof t){const i={};for(const[s,o]of Object.entries(t))i[s]=Xs(o,e);return i}return t}function Zs(t){const e=new Set;return Xs(t,t=>{for(const i of t.matchAll(Ks))e.add(i[1]);return t}),[...e]}function Qs(t,e){const i=Object.entries(e).filter(([t,e])=>e&&t!==e);if(!i.length)return t;const s=new RegExp(`(?<![\\w./:-])(${i.map(([t])=>t.replace(/\./g,"\\.")).join("|")})(?![\\w(])`,"g"),o=Object.fromEntries(i);return Xs(t,t=>t.replace(s,t=>o[t]??t))}function to(t,e){const i={};for(const s of t){if(!s.id||!e.has(s.id))continue;let t=2;for(;e.has(`${s.id}-${t}`);)t++;i[s.id]=`${s.id}-${t}`,e.add(i[s.id])}return t.map(t=>({...t,...t.id&&i[t.id]?{id:i[t.id]}:{},...t.parent&&i[t.parent]?{parent:i[t.parent]}:{}}))}const eo=t=>t.toLowerCase().split(/[^a-z0-9]+/).filter(t=>t.length>1&&!Gs.includes(t));function io(t,e,i,s=!1){const o={},a=e?.states??{},n=new Set,r=new Set(i?eo(String(e?.areas?.[i]?.name??i)):[]);for(const l of t){if(a[l.id]&&!i){o[l.id]=l.id,n.add(l.id);continue}const t=new Set([...eo(l.id),...eo(l.label??"")]);let c="",d=-1/0;for(const[o,h]of Object.entries(a)){if(!o.startsWith(`${l.domain}.`))continue;const a=h.attributes?.device_class;let p=0;l.device_class&&(p+=a===l.device_class?5:-5);for(const e of[...eo(o),...eo(String(h.attributes?.friendly_name??""))])t.has(e)&&!r.has(e)&&(p+=2);if(i&&(p+=so(o,e)===i?12:-12),s&&o===l.id&&(p-=20),n.has(o)){if(l.optional)continue;p-=4}"unavailable"===h.state&&(p-=1),p>d&&(d=p,c=o)}o[l.id]=c,c&&n.add(c)}return o}function so(t,e){const i=e,s=i?.entities?.[t];if(s)return s.area_id??(s.device_id?i?.devices?.[s.device_id]?.area_id??void 0:void 0)??void 0}function oo(t,e,i){const s=t.slots.filter(t=>t.optional&&!e[t.id]).map(t=>t.id);s.length&&(t={...t,config:{...t.config,layers:t.config.layers.filter(t=>!Zs(t).some(t=>s.includes(t)))}});const o=function(t,e){return Xs(t,t=>{const i=Vs.exec(t);return i?e[i[1]]??"":t})}(t.config,{...Object.fromEntries(Object.entries(t.assets??{}).map(([t,e])=>[t,e.url??e.data??""])),...i}),a=Qs(o,e);return{...a,type:"custom:layer-card",layers:a.layers??[]}}function ao(t){const e=t;return!!e&&"object"==typeof e&&1===e.layer_card_design&&!!e.config&&Array.isArray(e.config.layers)}function no(t,e){return Zs(t).map(t=>{const i=e?.states?.[t];return{id:t,domain:t.split(".")[0],...i?.attributes?.friendly_name?{label:String(i.attributes.friendly_name)}:{},...i?.attributes?.device_class?{device_class:String(i.attributes.device_class)}:{}}})}function ro(t){return new Promise((e,i)=>{const s=new FileReader;s.onload=()=>e(String(s.result)),s.onerror=()=>i(s.error),s.readAsDataURL(t)})}async function lo(t,e){let i=t;if(t.startsWith("media-source://")){if(!e.callWS)throw new Error("no connection");i=(await e.callWS({type:"media_source/resolve_media",media_content_id:t})).url}const s=e.fetchWithAuth&&i.startsWith("/api/")?await e.fetchWithAuth(i):await fetch(i);if(!s.ok)throw new Error(`${s.status}`);return s.blob()}function co(t,e){const i=/^data:([^;,]*)(;base64)?,(.*)$/s.exec(t.data??"");if(!i)return;const s=i[2]?atob(i[3]):decodeURIComponent(i[3]),o=new Uint8Array(s.length);for(let t=0;t<s.length;t++)o[t]=s.charCodeAt(t);const a=i[1]||t.type||"application/octet-stream";return new File([o],t.name||`${e}.${a.split("/")[1]??"bin"}`,{type:a})}const ho="https://cdn.jsdelivr.net/gh/wayj84/layer-card@main/templates/index.json",po=(t="rgba(255,255,255,0.16)")=>({shape:{type:"rectangle",fill:t,radius:999},effects:[{type:"backdrop_blur",amount:10}]}),uo=(t,e=14,i=500,s="center")=>({text:{content:t,size:e,weight:i,align:s,valign:"middle",color:"#ffffff",font:"Inter"},interactive:!1}),go=[{layer_card_design:1,id:"room",name:"Room photo with status pills",description:"Your room photo, a light-on photo that fades in with the light, and tappable status pills.",config:{design:{preset:"custom",width:480,height:300},background_gradient:{type:"linear",angle:160,colors:["#3a3f4b","#16181d"]},layers:[{name:"Room photo",picture:{url:"lc-asset:room",fit:"cover"},x:0,y:0,width:100,height:100,interactive:!1},{name:"Light on",picture:{url:"lc-asset:room_on",fit:"cover",fade_with:"light.room"},x:0,y:0,width:100,height:100,interactive:!1},{name:"Shade",shape:{type:"rectangle",gradient:{type:"linear",angle:180,colors:["#00000000","#000000b0"]}},x:0,y:45,width:100,height:55,interactive:!1},{name:"Room name",...uo("Living room",26,700,"left"),x:5,y:62,width:60,height:14},{name:"Light pill",...po(),x:5,y:80,width:27,height:12,tap_action:{action:"toggle",entity:"light.room"}},{name:"Light pill on",shape:{type:"rectangle",fill:"#ffc107d9",radius:999},x:5,y:80,width:27,height:12,interactive:!1,transition:300,visibility:[{condition:"state",entity:"light.room",state:"on"}]},{name:"Light text",...uo("💡 {{ light.room }}",14,600),x:5,y:80,width:27,height:12},{name:"Temp pill",...po(),x:35,y:80,width:27,height:12,tap_action:{action:"more-info",entity:"sensor.room_temperature"}},{name:"Temp text",...uo("🌡 {{ sensor.room_temperature | round(1) | unit }}",14,600),x:35,y:80,width:27,height:12},{name:"Humidity pill",...po(),x:65,y:80,width:30,height:12,tap_action:{action:"more-info",entity:"sensor.room_humidity"}},{name:"Humidity text",...uo("💧 {{ sensor.room_humidity | round(0) | unit }}",14,600),x:65,y:80,width:30,height:12}]},slots:[{id:"light.room",domain:"light",label:"Room light"},{id:"sensor.room_temperature",domain:"sensor",label:"Room temperature",device_class:"temperature"},{id:"sensor.room_humidity",domain:"sensor",label:"Room humidity",device_class:"humidity"}],assets:{room:{prompt:"Photo of the room (light off)"},room_on:{prompt:"Same photo with the light on (optional)"}}},{layer_card_design:1,id:"music",name:"Music player",description:"Blurred album art behind the cover, title, artist, controls and a volume slider.",config:{design:{preset:"custom",width:480,height:240},background_gradient:{type:"linear",angle:180,colors:["#222","#111"]},layers:[{name:"Blurred art",picture:{url:"{{ media_player.music.entity_picture }}",fit:"cover"},x:-10,y:-20,width:120,height:140,interactive:!1,effects:[{type:"blur",amount:28},{type:"brightness",amount:60}]},{name:"Cover",picture:{url:"{{ media_player.music.entity_picture }}",fit:"cover"},x:4,y:10,width:33,height:66,radius:14,effects:[{type:"drop_shadow",color:"rgba(0,0,0,0.6)",x:0,y:8,blur:24,opacity:1}],tap_action:{action:"more-info",entity:"media_player.music"}},{name:"Title",...uo("{{ media_player.music.media_title | default('Nothing playing') }}",22,700,"left"),x:41,y:10,width:56,height:16},{name:"Artist",...uo("{{ media_player.music.media_artist }}",15,400,"left"),x:41,y:27,width:56,height:12,opacity:.8},{name:"Previous",...uo("⏮",26),interactive:!0,x:41,y:44,width:14,height:20,tap_action:{action:"perform-action",perform_action:"media_player.media_previous_track",target:{entity_id:"media_player.music"}}},{name:"Play / pause",...uo("⏯",34),interactive:!0,x:56,y:42,width:16,height:24,tap_action:{action:"perform-action",perform_action:"media_player.media_play_pause",target:{entity_id:"media_player.music"}}},{name:"Next",...uo("⏭",26),interactive:!0,x:73,y:44,width:14,height:20,tap_action:{action:"perform-action",perform_action:"media_player.media_next_track",target:{entity_id:"media_player.music"}}},{name:"Volume",control:{type:"slider",entity:"media_player.music",color:"#ffffff",track:"rgba(255,255,255,0.25)",thickness:6},x:41,y:72,width:54,height:"12%"}]},slots:[{id:"media_player.music",domain:"media_player",label:"Music player"}],assets:{}},{layer_card_design:1,id:"weather",name:"Weather",description:"Big temperature, the condition with a floating icon, humidity and wind.",config:{design:{preset:"custom",width:480,height:240},background_gradient:{type:"linear",angle:160,colors:["#4a90e2","#1c3d6e"]},layers:[{name:"Sun",...uo("☀️",80),x:62,y:8,width:32,height:50,animation:{type:"float",duration:5},visibility:[{condition:"state",entity:"weather.home",state:["sunny","clear-night","exceptional"]}]},{name:"Cloud",...uo("⛅",80),x:62,y:8,width:32,height:50,animation:{type:"float",duration:6},visibility:[{condition:"state",entity:"weather.home",state:["cloudy","partlycloudy","fog","windy","windy-variant"]}]},{name:"Rain",...uo("🌧",80),x:62,y:8,width:32,height:50,animation:{type:"float",duration:4},visibility:[{condition:"state",entity:"weather.home",state:["rainy","pouring","lightning","lightning-rainy","hail","snowy","snowy-rainy"]}]},{name:"Temperature",...uo("{{ weather.home.temperature | round(0) }}°",72,700,"left"),x:6,y:8,width:55,height:45},{name:"Condition",...uo("{{ weather.home | title }}",20,500,"left"),x:6,y:54,width:60,height:14},{name:"Humidity",...uo("💧 {{ weather.home.humidity }}%",15,500,"left"),x:6,y:76,width:30,height:12,opacity:.85},{name:"Wind",...uo("💨 {{ weather.home.wind_speed | round(0) }} {{ weather.home.wind_speed_unit }}",15,500,"left"),x:38,y:76,width:40,height:12,opacity:.85},{name:"Tap area",shape:{type:"rectangle",fill:"transparent"},x:0,y:0,width:100,height:100,tap_action:{action:"more-info",entity:"weather.home"}}]},slots:[{id:"weather.home",domain:"weather",label:"Weather"}],assets:{}},{layer_card_design:1,id:"blinds",name:"Blinds panel",description:"Three blinds with vertical sliders you drag to set the position.",config:{design:{preset:"custom",width:480,height:300},background_gradient:{type:"linear",angle:180,colors:["#2b2f36","#1a1c20"]},layers:[{name:"Title",...uo("Blinds",22,700,"left"),x:6,y:4,width:60,height:12},...[1,2,3].flatMap(t=>{const e=8+30*(t-1),i=`cover.blind_${t}`;return[{name:`Blind ${t} panel`,...po("rgba(255,255,255,0.07)"),shape:{type:"rectangle",fill:"rgba(255,255,255,0.07)",radius:18},x:e-3,y:19,width:26,height:76,tap_action:{action:"more-info",entity:i}},{name:`Blind ${t}`,control:{type:"slider",entity:i,vertical:!0,color:"#90caf9",thickness:40,label:!0},x:e+4,y:23,width:12,height:52},{name:`Blind ${t} name`,...uo(`{{ ${i}.friendly_name }}`,12,500),x:e-3,y:78,width:26,height:8},{name:`Blind ${t} state`,...uo(`{{ ${i}.current_position | default('–') }}%`,12,400),x:e-3,y:86,width:26,height:7,opacity:.7}]})]},slots:[1,2,3].map(t=>({id:`cover.blind_${t}`,domain:"cover",label:`Blind ${t}`,optional:t>1})),assets:{}},{layer_card_design:1,id:"security",name:"Cameras and security",description:"Two live cameras, the front door lock and the alarm, with a ring when motion is seen.",config:{design:{preset:"custom",width:480,height:320},background_gradient:{type:"linear",angle:180,colors:["#1b1e22","#0d0f11"]},layers:[{name:"Front camera",video:{source:"camera",entity:"camera.front",fit:"cover"},x:2,y:3,width:47,height:62,radius:12,tap_action:{action:"more-info",entity:"camera.front"}},{name:"Back camera",video:{source:"camera",entity:"camera.back",fit:"cover"},x:51,y:3,width:47,height:62,radius:12,tap_action:{action:"more-info",entity:"camera.back"}},{name:"Motion ring",shape:{type:"rectangle",fill:"transparent",stroke:"#ff5252",stroke_width:4,radius:12},x:2,y:3,width:47,height:62,interactive:!1,animation:{type:"pulse",duration:1,when:[{condition:"state",entity:"binary_sensor.front_motion",state:"on"}]},visibility:[{condition:"state",entity:"binary_sensor.front_motion",state:"on"}]},{name:"Front label",...uo("Front",13,600,"left"),x:4,y:5,width:20,height:9},{name:"Back label",...uo("Back",13,600,"left"),x:53,y:5,width:20,height:9},{name:"Lock pill",...po(),x:2,y:71,width:47,height:24,tap_action:{action:"more-info",entity:"lock.front_door"},overrides:[{conditions:[{condition:"state",entity:"lock.front_door",state:"unlocked"}],set:{background:"#ff525240"}}]},{name:"Lock text",...uo("🔒 Front door: {{ lock.front_door }}",15,600),x:2,y:71,width:47,height:24},{name:"Alarm pill",...po(),x:51,y:71,width:47,height:24,tap_action:{action:"more-info",entity:"alarm_control_panel.home"}},{name:"Alarm text",...uo("🛡 Alarm: {{ alarm_control_panel.home }}",15,600),x:51,y:71,width:47,height:24}]},slots:[{id:"camera.front",domain:"camera",label:"Front camera"},{id:"camera.back",domain:"camera",label:"Back camera",optional:!0},{id:"binary_sensor.front_motion",domain:"binary_sensor",label:"Front motion",device_class:"motion",optional:!0},{id:"lock.front_door",domain:"lock",label:"Front door lock",optional:!0},{id:"alarm_control_panel.home",domain:"alarm_control_panel",label:"Alarm",optional:!0}],assets:{}}];let mo;const fo=(t,e,i)=>t.dispatchEvent(new CustomEvent(e,{detail:i,bubbles:!0,composed:!0})),vo=t=>t.stopPropagation(),bo=[{id:"phone",label:"Phone",icon:"📱",presets:[{id:"iphone",label:"iPhone",w:393,h:852,rotate:!0},{id:"iphone_max",label:"iPhone Pro Max / Plus",w:430,h:932,rotate:!0},{id:"iphone_se",label:"iPhone SE / mini",w:375,h:667,rotate:!0},{id:"android",label:"Android phone",w:412,h:915,rotate:!0},{id:"pixel_fold",label:"Foldable, open",w:840,h:900,rotate:!0}]},{id:"tablet",label:"Tablet",icon:"📟",presets:[{id:"ipad_11",label:'iPad 11" / Air',w:1180,h:820,rotate:!0},{id:"ipad_102",label:'iPad 10.2"',w:1080,h:810,rotate:!0},{id:"ipad_97",label:'iPad 9.7" (older)',w:1024,h:768,rotate:!0},{id:"ipad_pro_13",label:'iPad Pro 13"',w:1366,h:1024,rotate:!0},{id:"ipad_mini",label:"iPad mini",w:1133,h:744,rotate:!0},{id:"android_tab",label:"Android / Fire HD 10",w:1280,h:800,rotate:!0}]},{id:"wall",label:"Wall panel & TV",icon:"🖼",presets:[{id:"panel_7",label:'7" wall panel',w:1024,h:600,rotate:!0},{id:"panel_10",label:'10" wall panel',w:1280,h:800,rotate:!0},{id:"hd_16_9",label:"TV / monitor 16:9",w:1920,h:1080},{id:"4_3",label:"4:3 screen",w:1024,h:768,rotate:!0},{id:"ultrawide",label:"Ultrawide 21:9",w:2560,h:1080}]},{id:"desktop",label:"Computer",icon:"💻",presets:[{id:"laptop",label:"Laptop",w:1440,h:900},{id:"laptop_s",label:"Small laptop",w:1280,h:800},{id:"desktop_hd",label:"Desktop 1080p",w:1920,h:1080},{id:"macbook",label:"MacBook Air",w:1470,h:956}]},{id:"card",label:"Dashboard card",icon:"▦",presets:[{id:"square",label:"Square",w:400,h:400},{id:"tile",label:"Tile",w:400,h:200},{id:"wide",label:"Wide card",w:800,h:400},{id:"banner",label:"Banner",w:1200,h:300},{id:"tall",label:"Tall card",w:400,h:800},{id:"column",label:"Sidebar column",w:360,h:1200}]}],yo=[["","Theme","var(--card-background-color, #fff)"],["transparent","Transparent","repeating-conic-gradient(#888 0 25%, #ccc 0 50%) 0 0 / 10px 10px"],["#111111","Dark","#111"],["#ffffff","White","#fff"]],_o=[["g:night","Night",["#0f2027","#203a43","#2c5364"]],["g:dusk","Dusk",["#41295a","#2f0743"]],["g:ocean","Ocean",["#1e3c72","#2a5298"]],["g:warm","Warm",["#3a1c1c","#8e3e1e"]],["g:mint","Mint",["#d4fc79","#96e6a1"]]],xo=t=>{const e={...t};for(const t of Object.keys(e))void 0!==e[t]&&""!==e[t]||delete e[t];return e};class wo extends ct{constructor(){super(...arguments),this.workspace=!1,this._selected=-1,this._multi=[],this._note="",this._addMenu=!1,this._panel="settings",this._sub="layer",this._yamlText="",this._yamlBusy="",this._swapEnts={map:{},area:""},this._myDesigns=[],this._renaming=-1,this._viewSec="size",this._popTop="",this._pops=(()=>{try{return JSON.parse(localStorage.getItem("layer-card-pops")??"{}")}catch{return{}}})(),this._haReady=!1,this._pickerReady=!1,this._widthMode="auto",this._customWidth=1200,this._dashWidth=0,this._measured=0,this._fxMenu=!1,this._registered=!1,this._ai={text:"",area:"",entity:"",mode:"replace"},this._new={cat:"tablet",preset:"ipad_11",orientation:"landscape",width:1180,height:820,fit:"width",movement:"static",pages:2,across:2,snap:!0,dots:!0,background:"",color:"#1e2a38",grid:0,start:"blank"},this._templates=go,this._thumbs=new Map,this._picUrls=new Map,this._galleryOffered=!1,this._addTab="card",this._areaQuery="",this._picked=[],this._open=new Set,this._previews=new Map,this._idCache={n:-1,ids:[]},this._live=!1,this._lastRender=0,this._undo=[],this._redo=[],this._onBusConfig=t=>{const e=t.detail;this._config=e,this._savedJson=JSON.stringify(e),this._publish(),fo(this,"config-changed",{config:e})},this._onBusState=()=>{const t=ne().configJson;if(t&&t!==JSON.stringify(this._config))try{this.setConfig(JSON.parse(t))}catch{}},this._onBusUndo=()=>this.undo(),this._onBusPages=t=>{if(!this.workspace)return;const e=this._config;if(!e?.design)return;const i=ne().layout||void 0,s=$e(e,i)?.pages??1,o=Math.max(1,s+Number(t.detail||0));if(o===s)return;const a=t=>{const{pages:e,...i}=t;return o>1?{...i,pages:o}:i},n=(e.layouts??[]).filter(t=>t.id!==i).map(t=>t.id),r=this._layers.map(t=>{if(t.folder||t.share)return t;if(i){const e=ye(t,i);return{...t,...be(t,{y:Me(e.y,s,o),height:Me(e.height,s,o)},i)}}const e={...t.layouts??{}};for(const i of n){const s={...e[i]??{}};void 0===s.y&&void 0!==t.y&&(s.y=t.y),void 0===s.height&&void 0!==t.height&&(s.height=t.height),Object.keys(s).length&&(e[i]=s)}return xo({...t,y:Me(t.y,s,o),height:Me(t.height,s,o),layouts:Object.keys(e).length?e:void 0})});if(i){const t=(e.layouts??[]).map(t=>t.id===i?{...t,design:a(t.design&&t.design.width>0?t.design:e.design)}:t);this._patchCard({layouts:t})}else this._patchCard({design:a(e.design)});this._setLayers(r)},this._onBusRedo=()=>this.redo(),this._onKey=t=>{if("Escape"===t.key&&(this._modal||this._menu))return t.preventDefault(),t.stopPropagation(),this._menu=void 0,void this._openModal(void 0);if(this._modal)return;if(!("Delete"!==t.key&&"Backspace"!==t.key||t.ctrlKey||t.metaKey||t.altKey)){const e=t.composedPath()[0];if(e&&(e.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)||e.closest?.(".cm-editor")))return;if(this._selected<0&&!this._multi.length)return;return t.preventDefault(),t.stopPropagation(),void this._delete(this._selected)}if(!t.ctrlKey&&!t.metaKey||t.altKey)return;const e=t.key.toLowerCase();if(!["z","y","c","v","d","a"].includes(e))return;const i=t.composedPath()[0];i&&(i.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(i.tagName)||i.closest?.(".cm-editor"))||("c"!==e&&"v"!==e||""===(window.getSelection()?.toString()??""))&&(t.preventDefault(),t.stopPropagation(),"c"===e?this._copyLayers():"v"===e?this._pasteLayers():"d"===e?this._duplicateSelection():"a"===e?this._selectAll():"y"===e||t.shiftKey?this.redo():this.undo())},this._onBusContext=t=>{const e=t.detail;e.index>=0&&e.index!==this._selected&&!this._multi.includes(e.index)&&(this._selected=e.index),this._menu=e},this._onBusShare=t=>{const e=t.detail;this._select(e),this._openModal({kind:"share",index:e})},this._onModeReset=t=>{const e=t.detail,i=this._selected;i<0||("transform"===e?this._patchLayer(i,{skew_x:void 0,skew_y:void 0,warp:void 0}):"crop"===e&&this._patchLayer(i,{crop:void 0}))},this._onSetLayer=t=>{if(!this.workspace||this._selected<0)return;const e=t.detail;this._patchLayer(this._selected,e.patch,!1!==e.commit)},this._onBusPatch=t=>{const e=t.detail;if(this._config&&-1===e.index)return this._live=!e.commit,void this._commit(xo({...this._config,...e.patch}),e.commit);if(!this._config||!this._layers[e.index])return;this._live=!e.commit;const i=[{index:e.index,patch:e.patch},...e.more??[]].filter(t=>Object.keys(t.patch).length&&this._layers[t.index]);if(i.length){const t=[...this._layers];for(const e of i)t[e.index]=xo({...t[e.index],...e.patch});this._setLayers(t,e.commit)}else e.commit&&this._fireChanged(this._config)},this._onBusSelect=t=>{const e=t.detail;e!==this._selected&&(this._selected=e,"picker"===this._panel&&(this._panel="settings"))},this._onBusMulti=t=>{this._multi=t.detail??[]},this._gap=16,this._onBusMeasured=()=>{this._measured++},this._devicePick=new Map,this._fanOut=!1,this._fanCap={handleEvent:()=>this._markFanOut(),capture:!0},this._markFanOut=()=>{this._fanOut=!0,window.clearTimeout(this._fanTimer),this._fanTimer=window.setTimeout(()=>this._fanOut=!1,0)},this._onMenu=t=>{const e=t.detail,i=ne();switch(e){case"gallery":return this._openGallery();case"ai":return this._openModal({kind:"ai",index:-1});case"new":return this._openModal({kind:"new",index:-1});case"import-layers":return this._pickLayeredFile();case"import-design":return this._pickDesignFile();case"import-yaml":return this._yamlText="",this._openModal({kind:"yaml",index:-1});case"import-picture":return this._importPicture();case"export":return this._openModal({kind:"export",index:-1});case"save-design":return this._openModal({kind:"save-design",index:-1});case"copy-yaml":{const t=`type: custom:layer-card\n${Es(Object.fromEntries(Object.entries(this._config??{}).filter(([t])=>"type"!==t)))}\n`;return void navigator.clipboard?.writeText(t).then(()=>this._note="Card YAML copied",()=>this._note="The browser blocked the clipboard")}case"copy":return this._copyLayers();case"paste":return this._pasteLayers();case"duplicate":return this._duplicateSelection();case"delete":return this._selected>=0||this._multi.length?this._delete(this._selected):void 0;case"select-all":return this._selectAll();case"repeat":return this._openRepeat();case"swap":return this._openSwap();case"deselect":return this._setMulti([]),this._select(-1);case"view-page":return this._openView("size");case"scenes":return this._openView("scenes");case"close-popups":return this._addMenu=!1,void(this._menu=void 0);case"forward":return this._selected>=0&&this._selected<this._layers.length-1?this._move(this._selected,this._selected+1):void 0;case"backward":return this._selected>0?this._move(this._selected,this._selected-1):void 0;case"add":return this._addAt={top:Math.max(60,.3*window.innerHeight),right:8},void(this._addMenu=!0);case"grid":return this._setView({grid:i.grid?0:ks().grid||10});case"rulers":return this._setView({rulers:!i.rulers});case"config":return this._openView("editing");case"config-look":return this._openView("look");case"config-styles":return this._openView("styles");case"tips":return this._openModal({kind:"tips",index:-1});case"perf":return this._openModal({kind:"perf",index:-1})}},this._repeat={ents:[],dir:"x",gap:16,cols:3},this._addFind="",this._onEditText=t=>{this.workspace&&(this._inline=t.detail,ne().modal=!0,window.addEventListener("keydown",this._inlineKey,!0),this.updateComplete.then(()=>{const t=this.renderRoot.querySelector(".inline-text layer-card-rte");t?.shadowRoot?.querySelector("[contenteditable]")?.focus()}))},this._inlineKey=t=>{if("Escape"!==t.key)return;t.preventDefault(),t.stopPropagation();const e=this.renderRoot.querySelector(".inline-text layer-card-rte");if(e?.popupOpen)return e.closePopup?.();this._closeInline()},this._recent=(()=>{try{return JSON.parse(localStorage.getItem("layer-card-recent")??"[]")}catch{return[]}})(),this._layersH=Number(localStorage.getItem("layer-card-layers-h"))||260,this._dragSplit=t=>{t.preventDefault();const e=t.currentTarget;e.setPointerCapture(t.pointerId);const i=t.clientY,s=this._layersH,o=t=>{this._layersH=Math.max(120,Math.min(window.innerHeight-260,s+t.clientY-i)),this.requestUpdate()},a=()=>{e.removeEventListener("pointermove",o),e.removeEventListener("pointerup",a);try{localStorage.setItem("layer-card-layers-h",String(this._layersH))}catch{}};e.addEventListener("pointermove",o),e.addEventListener("pointerup",a)},this._uploading=""}set hass(t){const e=!this._hass;this._hass=t,e&&t&&async function(t){if(ws||!t)return ks();ws=!0;const e=t.connection;try{const t=await(e?.sendMessagePromise?.({type:"frontend/get_user_data",key:ys}));if(t?.value&&"object"==typeof t.value){xs={...ks(),...t.value};try{localStorage.setItem(_s,JSON.stringify(xs))}catch{}$s.forEach(t=>t())}}catch{}return ks()}(t).then(()=>this.requestUpdate()),!e&&this.workspace?this._hassTimer||(this._hassTimer=window.setTimeout(()=>{this._hassTimer=void 0,this.requestUpdate("hass")},1e3)):this.requestUpdate("hass")}_entityIds(){const t=this._hass?.states??{},e=Object.keys(t).length;return e!==this._idCache.n&&(this._idCache={n:e,ids:Object.keys(t).sort()}),this._idCache.ids}_entityList(){return this._entityIds(),this._idCache.list||(this._idCache.list=W`<datalist id="lc-entities">${this._idCache.ids.map(t=>W`<option value=${t}></option>`)}</datalist>`),this._idCache.list}get hass(){return this._hass}setConfig(t){this._config={...t,layers:[...t.layers??[]]},void 0===this._origJson&&(this._origJson=JSON.stringify(t)),this._selected>=this._config.layers.length&&(this._selected=this._config.layers.length-1);const e=JSON.stringify(this._config);void 0!==this._savedJson&&e!==this._savedJson&&this._pushUndo(this._savedJson),this._savedJson=e,this._publish()}shouldUpdate(){const t=performance.now();return this._live&&t-this._lastRender<150?(this._trail||(this._trail=window.setTimeout(()=>{this._trail=void 0,this.requestUpdate()},160)),!1):(this._lastRender=t,!0)}_pushUndo(t){this._undo.push(t),this._undo.length>100&&this._undo.shift(),this._redo=[]}_fireChanged(t){const e=JSON.stringify(t);void 0!==this._savedJson&&e!==this._savedJson&&this._pushUndo(this._savedJson),this._savedJson=e,this._send(t),this.requestUpdate()}_send(t){this.workspace?ne().dispatchEvent(new CustomEvent("config",{detail:t})):fo(this,"config-changed",{config:t})}_restore(t){const e=JSON.parse(t);this._config=e,this._savedJson=t,this._selected>=e.layers.length&&(this._selected=e.layers.length-1),this._publish(),this._send(e),this.requestUpdate()}undo(){const t=this._undo.pop();void 0!==t&&this._config&&(this._redo.push(JSON.stringify(this._config)),this._restore(t))}redo(){const t=this._redo.pop();void 0!==t&&this._config&&(this._undo.push(JSON.stringify(this._config)),this._restore(t))}connectedCallback(){super.connectedCallback(),this._loadHaEditors(),Di()||(Di()?Promise.resolve(!0):(Fi??=(async()=>{try{const t=window;if(t.loadCardHelpers){(await t.loadCardHelpers()).createCardElement({type:"tile",entity:"sun.sun"}),await Promise.race([customElements.whenDefined("hui-tile-card"),new Promise(t=>setTimeout(t,3e3))]);const e=customElements.get("hui-tile-card");await(e?.getConfigElement?.())}await Promise.race([customElements.whenDefined("ha-selector"),new Promise(t=>setTimeout(t,5e3))])}catch{}return Di()})(),Fi)).then(t=>t&&this.requestUpdate());const t=ne();if(!this.workspace)return this._registered||(t.active++,this._registered=!0),t.widthMode=this._widthMode,t.customWidth=this._customWidth,t.addEventListener("config",this._onBusConfig),this._detectDashWidth(),this._timer=window.setInterval(()=>this._detectDashWidth(),2e3),void this._publish();t.selected=this._selected,t.addEventListener("patch",this._onBusPatch),t.addEventListener("set-layer",this._onSetLayer),t.addEventListener("select",this._onBusSelect),t.addEventListener("multi",this._onBusMulti),t.addEventListener("measured",this._onBusMeasured),t.addEventListener("state",this._onBusState),t.addEventListener("undo",this._onBusUndo),t.addEventListener("pages",this._onBusPages),t.addEventListener("redo",this._onBusRedo),t.addEventListener("context",this._onBusContext),t.addEventListener("share",this._onBusShare),t.addEventListener("edit-text",this._onEditText),t.addEventListener("mode-reset",this._onModeReset),t.addEventListener("menu",this._onMenu),window.addEventListener("keydown",this._onKey,!0)}disconnectedCallback(){super.disconnectedCallback();const t=ne();this._registered&&(t.active=Math.max(0,t.active-1),this._registered=!1),t.removeEventListener("config",this._onBusConfig),t.removeEventListener("state",this._onBusState),t.removeEventListener("undo",this._onBusUndo),t.removeEventListener("redo",this._onBusRedo),t.removeEventListener("pages",this._onBusPages),t.removeEventListener("patch",this._onBusPatch),t.removeEventListener("set-layer",this._onSetLayer),t.removeEventListener("select",this._onBusSelect),t.removeEventListener("multi",this._onBusMulti),t.removeEventListener("measured",this._onBusMeasured),t.removeEventListener("context",this._onBusContext),t.removeEventListener("share",this._onBusShare),t.removeEventListener("mode-reset",this._onModeReset),t.removeEventListener("menu",this._onMenu),t.removeEventListener("edit-text",this._onEditText),this.workspace&&(t.gradEdit=void 0,t.layout="",t.scene=""),this._timer&&window.clearInterval(this._timer),window.removeEventListener("keydown",this._onKey,!0),re("state")}_openModal(t){this._modal=t,this._menu=void 0,this._cp=void 0,ne().modal=!!t,!t||"add"!==t.kind&&"change"!==t.kind||(this._picked=[],this._previews.clear())}updated(){if(!this.workspace)return;const t=ne(),e=this._selected,i=this._layers[e];let s;const o=i&&this._fxOpen?.startsWith(`${e}:`)?Number(this._fxOpen.split(":")[1]):-1,a=o>=0?It(i)[o]:void 0;i||!this._config?.background_gradient||this._config.background_image?.url?"gradient_overlay"===a?.type&&!1!==a.enabled?s={index:e,key:`fx:${o}`}:i&&"shape"===this._panel&&i.shape?.gradient?s={index:e,key:"shape"}:i&&"shape"!==this._panel&&"card"!==this._panel&&i.background_gradient&&!i.background_image?.url&&(s={index:e,key:"background"}):s={index:-1,key:"card"},JSON.stringify(s)!==JSON.stringify(t.gradEdit)&&(t.gradEdit=s,re("state"))}_publish(){const t=ne();this._config&&(t.configJson=JSON.stringify(this._config)),this._origJson&&(t.origJson=this._origJson),re("state")}_selection(){return this._multi.length?this._multi:this._selected>=0?[this._selected]:[]}_copyLayers(){const t=this._selection().map(t=>this._layers[t]).filter(Boolean);if(!t.length)return;const e=JSON.stringify({layerCard:1,layers:t});try{localStorage.setItem("layer-card-clipboard",e)}catch{}navigator.clipboard?.writeText(e).catch(()=>{}),this._note=`Copied ${t.length} layer${t.length>1?"s":""}`}_pasteLayers(){let t;try{t=JSON.parse(localStorage.getItem("layer-card-clipboard")??"null")}catch{t=void 0}const e=(t?.layers??[]).filter(t=>t&&(t.card&&t.card.type||t.shape||t.text||t.picture||t.video||t.control||t.adjust||t.folder||t.share));if(!e.length)return void(this._note="Nothing to paste yet: copy a layer first");const i=new Set(this._layers.map(t=>t.name)),s=new Set(this._layers.map(t=>t.id).filter(t=>!!t)),o=new Set(e.map(t=>t.id).filter(Boolean)),a=to(e.map(t=>JSON.parse(JSON.stringify(t))),s).map((t,s)=>{const a=e[s],n=!a.parent||!o.has(a.parent);n&&a.parent&&!this._layers.some(t=>t.id===a.parent)&&delete t.parent;const r=!!a.name&&i.has(a.name);return r&&(t.name=`${t.name} copy`),n&&r?hs(t):t}),n=[...this._layers,...a];this._setLayers(n);const r=this._layers.length-a.length;this._setMulti(a.length>1?a.map((t,e)=>r+e):[]),this._select(n.length-1),this._note=`Pasted ${a.length} layer${a.length>1?"s":""}`}_styleOf(t){const e={};for(const i of wo.STYLE_KEYS)void 0!==t[i]&&(e[i]=JSON.parse(JSON.stringify(t[i])));return e}_applyStyle(t){const e=this._selection(),i=this._layers.map((i,s)=>{if(!e.includes(s))return i;const o={...i};for(const t of wo.STYLE_KEYS)delete o[t];return xo({...o,...JSON.parse(JSON.stringify(t))})});this._setLayers(i)}_savedStyles(){return ks().styles??{}}_saveStyles(t){Ss(this._hass,{styles:t}),this.requestUpdate()}_renderStyles(t,e){const i=this._savedStyles(),s=Object.keys(i).sort();return W`<details class="section styles">
      <summary>Styles <span class="muted">copy the look between layers</span></summary>
      <div class="arrange-row">
        <button title="Copy this layer's look" @click=${()=>{this._styleClip=this._styleOf(e),this._note="Style copied"}}>Copy style</button>
        <button ?disabled=${!this._styleClip} title="Give the selected layers the copied look" @click=${()=>this._styleClip&&this._applyStyle(this._styleClip)}>Paste style</button>
      </div>
      <div class="arrange-row">
        <input type="text" class="style-name" placeholder="Name, e.g. Glass panel" />
        <button @click=${t=>{const s=t.target.parentElement?.querySelector(".style-name"),o=s?.value.trim();o&&(this._saveStyles({...i,[o]:this._styleOf(e)}),s&&(s.value=""),this._note=`Saved style "${o}"`)}}>Save style</button>
      </div>
      ${s.length?W`<div class="saved-styles">
            ${s.map(t=>W`<span class="chip">
                <button class="chip-apply" title="Apply to the selected layers" @click=${()=>this._applyStyle(i[t])}>${t}</button>
                <button class="chip-x" title="Forget this style" @click=${()=>{const e={...i};delete e[t],this._saveStyles(e)}}>✕</button>
              </span>`)}
          </div>`:W`<div class="muted">Saved styles are kept in this browser and work in every Layer Card.</div>`}
    </details>`}_setView(t){const e=ne();void 0!==t.grid&&(e.grid=t.grid),void 0!==t.rulers&&(e.rulers=t.rulers);try{localStorage.setItem("layer-card-view",JSON.stringify({grid:e.grid,rulers:e.rulers,showAll:e.showAll}))}catch{}re("state"),this.requestUpdate()}_setMulti(t){const e=t.length>1?[...new Set(t)].sort((t,e)=>t-e):[];this._multi=e,ne().multi=e,re("multi",e)}_arrange(t){const e=ne(),i=this._multi.filter(t=>this._layers[t]&&!this._layers[t].locked&&e.rects[t]?.width);if(i.length<2)return;const s=i.map(t=>e.rects[t]),o="dist-x"===t?ue(s,"x"):"dist-y"===t?ue(s,"y"):function(t,e){if(!t.length)return t;const i=Math.min(...t.map(t=>t.left)),s=Math.max(...t.map(t=>t.left+t.width)),o=Math.min(...t.map(t=>t.top)),a=Math.max(...t.map(t=>t.top+t.height));return t.map(t=>{switch(e){case"left":return{...t,left:i};case"right":return{...t,left:s-t.width};case"hcenter":return{...t,left:(i+s)/2-t.width/2};case"top":return{...t,top:o};case"bottom":return{...t,top:a-t.height};case"vcenter":return{...t,top:(o+a)/2-t.height/2}}})}(s,t),a=[...this._layers];i.forEach((t,i)=>{const n=a[t],r={};o[i].left===s[i].left||Ze(n.x)||(r.x=de(o[i].left,e.canvas.width,n.x)),o[i].top===s[i].top||Ze(n.y)||(r.y=de(o[i].top,e.canvas.height,n.y)),a[t]={...n,...r}}),this._setLayers(a)}_lineUp(t){const e=ne(),i=this._multi.filter(t=>this._layers[t]&&!this._layers[t].locked&&e.rects[t]?.width);if(i.length<2)return;const s="x"===t?"left":"top",o="x"===t?"width":"height";i.sort((t,i)=>e.rects[t][s]-e.rects[i][s]);const a=e.rects[i[0]];let n=a[s]+a[o]+this._gap;const r=[...this._layers];for(const s of i.slice(1)){const i=e.rects[s],l=r[s],c={};"x"===t?(Ze(l.x)||(c.x=de(n,e.canvas.width,l.x)),Ze(l.y)||(c.y=de(a.top,e.canvas.height,l.y))):(Ze(l.y)||(c.y=de(n,e.canvas.height,l.y)),Ze(l.x)||(c.x=de(a.left,e.canvas.width,l.x))),r[s]={...l,...c},n+=i[o]+this._gap}this._setLayers(r)}_wrap(t){const e=this._selection();if(!e.length)return;const i=this._layers,s=Te("folder"===t?"folder":"space"),o=Math.max(...e),a=i[e[0]]?.parent,n=new Set(i.map(t=>t.name));let r=1;const l="folder"===t?"Folder":"Shared space";for(;n.has(`${l} ${r}`);)r++;const c="folder"===t?{name:`${l} ${r}`,id:s,folder:{}}:(()=>{const t=ne(),i=e.map(e=>t.rects[e]).filter(t=>t&&t.width),o=t.canvas.width||1,a=t.canvas.height||1,n=i.length?Math.min(...i.map(t=>t.left)):0,c=i.length?Math.min(...i.map(t=>t.top)):0,d=i.length?Math.max(...i.map(t=>t.left+t.width)):o,h=i.length?Math.max(...i.map(t=>t.top+t.height)):a,p=(t,e)=>Math.round(t/e*1e3)/10;return{name:`${l} ${r}`,id:s,share:{arrange:"row",gap:8},x:`${p(n,o)}%`,y:`${p(c,a)}%`,width:`${p(d-n,o)}%`,height:`${p(h-c,a)}%`}})();a&&"folder"===t&&(c.parent=a);const d=i.map((t,i)=>e.includes(i)?xo({...t,parent:s,group:void 0}):t);d.splice(o+1,0,c),this._setMulti([]),this._setLayers(d),this._select(o+1),"share"===t&&this._openModal({kind:"share",index:o+1})}_unwrap(){const t=this._selection(),e=this._layers,i=t.filter(t=>e[t]?.folder||e[t]?.share),s=new Set(i.map(t=>e[t].id)),o=e.map((o,a)=>{if(!i.includes(a)){if(o.parent&&s.has(o.parent))return xo({...o,parent:e[i.find(t=>e[t].id===o.parent)].parent});if(t.includes(a)&&o.parent){const t=Ee(e).get(o.parent);return xo({...o,parent:void 0!==t?e[t].parent:void 0})}return t.includes(a)&&o.group?xo({...o,group:void 0}):o}}).filter(t=>!!t);this._setMulti([]),this._setLayers(o),this._select(-1)}_setParent(t,e){this._patchLayer(t,{parent:e||void 0,group:void 0})}_renderArrange(){const t=this._multi,e=(t.length?t:[this._selected]).some(t=>this._layers[t]?.group||this._layers[t]?.parent);if(t.length<2&&!e)return W``;const i=(e,i,s,o=2)=>W`<button title=${s} ?disabled=${t.length<o} @click=${()=>this._arrange(e)}>${i}</button>`;return W`<div class="arrange">
      ${t.length>=2?W`<div class="muted">${t.length} layers selected</div>`:J}
      <div class="arrange-row">
        ${i("left","⇤","Align left edges")}${i("hcenter","↔","Align centres across")}${i("right","⇥","Align right edges")}
        ${i("top","⤒","Align top edges")}${i("vcenter","↕","Align middles")}${i("bottom","⤓","Align bottom edges")}
        ${i("dist-x","⋯","Spread out evenly across",3)}${i("dist-y","⋮","Spread out evenly down",3)}
      </div>
      ${t.length>=2?W`<div class="arrange-row gap-row">
            <span class="muted">Line up with a gap of</span>
            <input type="number" min="0" max="400" .value=${String(this._gap)} @change=${t=>this._gap=Math.max(0,Number(t.target.value)||0)} /> px
            <button title="One after another across, the same gap between each" @click=${()=>this._lineUp("x")}>▤ Row</button>
            <button title="One under another, the same gap between each" @click=${()=>this._lineUp("y")}>▥ Column</button>
          </div>`:J}
      <div class="arrange-row">
        ${t.length>=2?W`<button title="Put them in a folder" @click=${()=>this._wrap("folder")}>📁 Folder</button>`:J}
        ${t.length>=2?W`<button title="Make them share one space" @click=${()=>this._wrap("share")}>▦ Share space</button>`:J}
        ${e?W`<button @click=${()=>this._unwrap()}>Take out</button>`:J}
      </div>
    </div>`}_select(t){this._selected=t,ne().selected=t,re("select",t)}async _loadHaEditors(){try{if((()=>!customElements.get("hui-card-element-editor")||!customElements.get("hui-card-picker"))()&&window.loadCardHelpers){const t=await window.loadCardHelpers();let e=t.createCardElement({type:"vertical-stack",cards:[]}).constructor;e.getConfigElement||(await customElements.whenDefined("hui-vertical-stack-card"),e=customElements.get("hui-vertical-stack-card")),await(e.getConfigElement?.())}}catch{}this._haReady=!!customElements.get("hui-card-element-editor"),this._pickerReady=!!customElements.get("hui-card-picker")}_iconField(t,e){const i=()=>W`<layer-card-icon-picker .value=${t??""} @value-changed=${t=>{t.stopPropagation(),e(t.detail.value)}}></layer-card-icon-picker>`;if(!this._hass||!Di())return i();const s=!!t&&!t.includes(":");return W`${Ii(this._hass,{icon:{}},s?void 0:t||void 0,t=>e("string"==typeof t?t:""),{label:"Icon",fallback:i})}
      <details class="emoji-pick" ?open=${s}><summary>Emoji or icon grid${s?W` · ${t}`:J}</summary>${i()}</details>`}_actionWhere(t,e,i){const s="layer-card"===e?.action;return W`<div class="seg-row" role="radiogroup" aria-label=${`${t}: what it does`}>
      <button class=${s?"":"on"} role="radio" aria-checked=${s?"false":"true"} @click=${()=>s&&i(void 0)}>Home Assistant action</button>
      <button class=${s?"on":""} role="radio" aria-checked=${s?"true":"false"} @click=${()=>!s&&i({action:"layer-card"})}>In this card</button>
    </div>`}_localActionEditor(t,e){const i=t=>Array.isArray(t)?t.map(String):t?[String(t)]:[],s=i(t.show),o=i(t.hide),a=i(t.toggle),n=[...new Set(this._layers.map(t=>t.id||t.name).filter(t=>!!t))],r=this._config?$e(this._config,ne().layout):void 0,l=r?.pages??1,c=(i,s)=>{const o={...t,[i]:""===s?void 0:Number(s)};void 0===o[i]&&delete o[i],e(o)};return W`<div class="local-action">
      <div class="muted">Show, hide or toggle layers in this card, without a helper in Home Assistant. For a popup, put its layers in a hidden folder and show the folder from a button; a button inside it can hide it again. They reset when the page reloads.</div>
      ${n.length?W`<div class="local-list">${n.map(i=>W`<label class="inline">${i}
              <select @change=${n=>((i,n)=>{const r=(t,e)=>{const s=t.filter(t=>t!==i);return e&&s.push(i),s.length?1===s.length?s[0]:s:void 0},l={...t,show:r(s,"show"===n),hide:r(o,"hide"===n),toggle:r(a,"toggle"===n)};for(const t of Object.keys(l))void 0===l[t]&&delete l[t];e(l)})(i,n.target.value)}>
                ${[["","Leave"],["show","Show"],["hide","Hide"],["toggle","Toggle"]].map(([t,e])=>W`<option value=${t} ?selected=${(t=>s.includes(t)?"show":o.includes(t)?"hide":a.includes(t)?"toggle":"")(i)===t}>${e}</option>`)}
              </select></label>`)}</div>`:W`<div class="muted">Give layers names to show or hide them here.</div>`}
      ${l>1||void 0!==t.page?W`<label>Scroll to page <input type="number" min="1" max=${l} .value=${void 0===t.page?"":String(t.page)} placeholder="stay"
            @change=${t=>c("page",t.target.value)} /></label>`:J}
      ${this._config?.scenes?.length?W`<label>Switch scene <select @change=${i=>{const s=i.target.value,o={...t,scene:"-"===s?void 0:s};void 0===o.scene&&delete o.scene,e(o)}}>
            <option value="-" ?selected=${void 0===t.scene}>Stay</option>
            <option value="" ?selected=${""===t.scene}>Base</option>
            ${this._config.scenes.map(e=>W`<option value=${e.id} ?selected=${t.scene===e.id}>${e.name??e.id}</option>`)}
            <option value="next" ?selected=${"next"===t.scene}>Next scene (go round)</option>
          </select></label>`:J}
      <label>Put back after <input type="number" min="0" step="1" .value=${void 0===t.reset_after?"":String(t.reset_after)} placeholder="never"
        @change=${t=>c("reset_after",t.target.value)} /> seconds</label>
    </div>`}_haAction(t,e,i,s){return Ii(this._hass,{ui_action:{}},e,t=>{const e=t;i(e&&"object"==typeof e&&e.action?e:void 0)},{label:t,helper:s,fallback:()=>W``})}_deviceEntities(t){const e=this._devicePick.get(t);if(!e)return;const i=this._hass?.entities??{};return Object.keys(i).filter(t=>i[t]?.device_id===e)}_deviceField(t,e){const i=this._hass?.devices??{};if(!Object.keys(i).length)return W``;const s=this._hass?.entities??{},o=this._devicePick.get(t)??(e?s[e]?.device_id:void 0)??"",a=e=>{"string"==typeof e&&e?this._devicePick.set(t,e):this._devicePick.delete(t),this.requestUpdate()};return Ii(this._hass,{device:{}},o||void 0,a,{label:"Device (optional, narrows the list)",fallback:()=>W`<label>Device (optional, narrows the list) <select @change=${t=>a(t.target.value)}>
          <option value="">Any device</option>
          ${Object.entries(i).map(([t,e])=>[t,e.name_by_user||e.name||t]).sort((t,e)=>t[1].localeCompare(e[1])).map(([t,e])=>W`<option value=${t} ?selected=${t===o}>${e}</option>`)}</select></label>`})}_entityField(t,e,i,s,o="",a){const n=`lc-ents-${(s??["all"]).join("-")}${a?`-${a.length}`:""}`;return Ii(this._hass,qi(s,!1,a),e||void 0,t=>i("string"==typeof t?t:""),{label:t,placeholder:o,fallback:()=>W`<label>${t} <input type="text" list=${n} .value=${e??""} placeholder=${o}
          @change=${t=>i(t.target.value.trim())} /></label>
        <datalist id=${n}>${this._entityIds().filter(t=>(!s?.length||s.includes(t.split(".")[0]))&&(!a||a.includes(t))).map(t=>W`<option value=${t}>${this._hass?.states?.[t]?.attributes?.friendly_name??""}</option>`)}</datalist>`})}get _layers(){return this._config?.layers??[]}_commit(t,e=!0){this._config=t,this._publish(),e&&this._fireChanged(t)}_setLayers(t,e=!0){this._config&&this._commit({...this._config,layers:t},e)}_patchLayer(t,e,i=!0){const s=[...this._layers],o=s[t];if(e=ne().scene?xe(s[t],e,ne().scene):be(s[t],e,ne().layout||void 0),s[t]=xo({...s[t],...e}),this._fanOut&&t===this._selected&&this._multi.length>1)for(const e of this._multi)e!==t&&s[e]&&!s[e].locked&&(s[e]=xo(vs(s[e],o,s[t])));this._setLayers(s,i)}_patchCard(t){this._config&&this._commit(xo({...this._config,...t}))}_detectDashWidth(){const t=[];for(const e of ne().cards){const i=e.isConnected?e.getBoundingClientRect().width:0;i>0&&t.push({json:e.configJson,w:i})}const e=t.find(t=>t.json===this._origJson)??(1===t.length?t[0]:void 0),i=Math.round(e?.w??0);i!==this._dashWidth&&(this._dashWidth=i,ne().dashWidth=i,re("state"))}_addLayer(){this._multi.length&&this._setMulti([]);const t=[...this._layers,{name:`Layer ${this._layers.length+1}`,card:{type:"markdown",content:"New layer"},x:10,y:10,width:40,height:"auto"}];this._setLayers(t),this._select(t.length-1),this._panel="picker"}_addShape(t,e=!1){this._multi.length&&this._setMulti([]);const i=e?{type:"rectangle",gradient:{type:"linear",angle:180,colors:["#03a9f4","rgba(3,169,244,0)"]}}:"line"===t?{type:t,stroke:"#ffffff",stroke_width:3}:{type:t,fill:"#03a9f4"},s=e||"rectangle"===t,o=[...this._layers,{name:e?"Gradient":qe[t],shape:i,x:s?0:35,y:s?0:30,width:s?100:30,height:"line"===t?4:s?100:40,interactive:!1}];this._setLayers(o),this._select(o.length-1),this._panel="shape"}_gradientEditor(t,e,i=!0){const s=t.colors??[];return W`${i?W`<label>Gradient type <select @change=${i=>e({...t,type:i.target.value})}>
            ${[["linear","Linear"],["radial","Radial"],["conic","Angle"]].map(([e,i])=>W`<option value=${e} ?selected=${(t.type??"linear")===e}>${i}</option>`)}
          </select></label>`:J}
      ${"radial"!==t.type?this._range("Angle",Number(t.angle??180),0,360,1,"°",i=>e({...t,angle:i})):J}
      ${s.map((i,o)=>{const a="number"==typeof t.stops?.[o]?t.stops[o]:s.length>1?Math.round(o/(s.length-1)*100):0;return W`<div class="with-link">
          ${this._colorField(`Colour ${o+1}`,i,i=>e({...t,colors:s.map((t,e)=>e===o?i??"transparent":t)}))}
          <span class="pair stop-pos"><input type="number" class="small" min="0" max="100" .value=${String(a)} title="Where this colour sits (%)"
            @change=${i=>{const a=s.map((e,i)=>"number"==typeof t.stops?.[i]?t.stops[i]:s.length>1?Math.round(i/(s.length-1)*100):0);a[o]=Math.max(0,Math.min(100,Number(i.target.value)||0)),e({...t,stops:a})}} /><span class="muted">%</span></span>
          ${s.length>2?W`<button class="link-btn" title="Remove this colour" @click=${()=>e({...t,colors:s.filter((t,e)=>e!==o),stops:t.stops?.filter((t,e)=>e!==o)})}>✕</button>`:J}
        </div>`})}
      <button @click=${()=>e({...t,colors:[...s,s[s.length-1]??"#ffffff"],stops:t.stops?[...t.stops,100]:void 0})}>+ Colour stop</button>
      <div class="muted">Tip: drag the gradient's ends and colours on the canvas. Click its line to add a colour.</div>`}_renderShapeEditor(t,e){const i=e.shape,s=e=>{const s={...i,...e};for(const t of Object.keys(s))void 0===s[t]&&delete s[t];this._patchLayer(t,{shape:s})},o=i.gradient,a=o?o.type??"linear":"solid",n=o?.colors??[];return W`<div class="section">
      <div class="grid2">
        <label>Shape
          <select @change=${t=>s({type:t.target.value})}>
            ${Object.keys(qe).map(t=>W`<option value=${t} ?selected=${i.type===t}>${qe[t]}</option>`)}
          </select>
        </label>
        <label>Fill
          <select @change=${t=>{const e=t.target.value;s("solid"===e?{gradient:void 0,fill:i.fill??n[0]??"#03a9f4"}:{gradient:{type:e,angle:o?.angle??180,colors:n.length>=2?n:[i.fill??"#03a9f4","rgba(0,0,0,0)"]}})}}>
            ${[["solid","Solid colour"],["linear","Linear gradient"],["radial","Radial gradient"],["conic","Angle gradient"]].map(([t,e])=>W`<option value=${t} ?selected=${a===t}>${e}</option>`)}
          </select>
        </label>
      </div>
      ${o?this._gradientEditor(o,t=>s({gradient:t}),!1):"line"===i.type?J:this._colorField("Fill colour",i.fill,t=>s({fill:t}))}
      ${this._colorField("line"===i.type?"Line colour":"Outline colour",i.stroke,t=>s({stroke:t}))}
      ${this._range("line"===i.type?"Thickness":"Outline width",Number(i.stroke_width??("line"===i.type?2:0)),0,40,1,"px",t=>s({stroke_width:t||void 0}))}
      ${"rectangle"===i.type?this._range("Corner radius",Number(i.radius??0),0,200,1,"px",t=>s({radius:t||void 0})):J}
      ${"polygon"===i.type||"star"===i.type?this._range("star"===i.type?"Points":"Sides",Number(i.sides??("star"===i.type?5:6)),3,24,1,"",t=>s({sides:t})):J}
    </div>`}_toggleLockScale(t){const e=this._layers[t];if(!e)return;if(e.lock_scale)return void this._patchLayer(t,{lock_scale:void 0});const i=ne().rects[t];if(!i||!i.width||!i.height)return void(this._note="Show the layer first, so its size can be measured");const s={lock_scale:{width:Math.round(i.width),height:Math.round(i.height)}};void 0!==e.height&&"auto"!==e.height||(s.height=`${Math.round(i.height)}px`),this._patchLayer(t,s)}_duplicate(t){this._multi.length&&this._setMulti([]);const e=this._layers[t],i=JSON.parse(JSON.stringify(e));i.name=`${i.name??"Layer"} copy`;const s=[...this._layers],o=e.folder||e.share?Le(this._layers,t):[],a=new Map,n=t=>{if(t.id){const e=Te(t.folder?"folder":"space");a.set(t.id,e),t.id=e}};n(i),Object.assign(i,hs(i));const r=o.map(t=>{const e=JSON.parse(JSON.stringify(this._layers[t]));return n(e),e});for(const t of r)t.parent&&a.has(t.parent)&&(t.parent=a.get(t.parent));s.splice(t+1,0,...r,i),this._setLayers(s),this._select(t+1+r.length)}_delete(t){const e=this._multi.length?[...new Set([...this._multi,t])]:[t],i=[...new Set(e.flatMap(t=>[t,...Le(this._layers,t)]))].filter(t=>t>=0);this._multi.length&&this._setMulti([]);const s=this._layers.filter((t,e)=>!i.includes(e));this._setLayers(s),this._select(Math.min(t,s.length-1))}_move(t,e){this._multi.length&&this._setMulti([]),e<0||e>=this._layers.length||t===e||(this._setLayers(pe(this._layers,t,e)),this._select(e))}render(){if(!this._config)return J;if(!this.workspace){const t=this._config.design,e=this._config.layers.length;return W`<div class="launcher">
        <button class="edit-btn" @click=${()=>function(t,e,i){const s=ne();if(!s.configJson||Be?.open)return;Be=document.createElement("dialog"),Be.className="lc-ws",Be.innerHTML=`<style>\n.lc-ws {\n  width: 100vw; height: 100vh; max-width: none; max-height: none; margin: 0;\n  padding: 0; border: none; border-radius: 0; background: #1e1e1e; color: #ddd;\n  font: 13px var(--ha-font-family-body, Roboto, sans-serif);\n}\n.lc-ws::backdrop { background: rgba(0,0,0,.6); }\n.lc-ws .ws { display: grid; height: 100%; grid-template-columns: 44px 1fr var(--lc-side, 400px); grid-template-rows: 40px 1fr 30px; }\n.lc-ws .opts { grid-column: 1 / -1; display: flex; align-items: center; gap: 6px; padding: 0 10px;\n  background: #323232; border-bottom: 1px solid #1a1a1a; }\n.lc-ws .opts .title { font-weight: 500; margin-right: 12px; color: #fff; }\n.lc-ws .opts .spacer { flex: 1; }\n.lc-ws .pv { position: absolute; inset: 0; z-index: 50; background: rgba(20,20,20,.92); display: flex; flex-direction: column;\n  align-items: center; justify-content: center; gap: 14px; }\n.lc-ws .pv-bar { display: flex; align-items: center; gap: 14px; color: #ddd; }\n.lc-ws .pv-phone { position: relative; border: 10px solid #0b0b0b; border-radius: 34px; overflow: hidden; background: #000;\n  box-shadow: 0 0 0 2px #444, 0 20px 60px rgba(0,0,0,.6); box-sizing: content-box; }\n.lc-ws .pv-scroll { position: absolute; inset: 0; overflow-y: auto; overflow-x: hidden; scrollbar-width: none; }\n.lc-ws .pv-scroll::-webkit-scrollbar { display: none; }\n.lc-ws .pv-scroll > layer-card { display: block; width: 100%; }\n.lc-ws button { font: inherit; color: #ddd; background: #3c3c3c; border: 1px solid #222; border-radius: 4px;\n  padding: 4px 10px; cursor: pointer; }\n.lc-ws button:hover { background: #4a4a4a; }\n.lc-ws button.primary { background: var(--primary-color, #03a9f4); color: #fff; border-color: transparent; }\n.lc-ws .zoom-val { min-width: 52px; text-align: center; font-variant-numeric: tabular-nums; }\n.lc-ws .tools { background: #323232; border-right: 1px solid #1a1a1a; display: flex; flex-direction: column;\n  align-items: center; padding-top: 8px; gap: 4px; }\n.lc-ws .tools button { width: 32px; height: 32px; padding: 0; font-size: 16px; background: transparent; border-color: transparent; }\n.lc-ws .tools button.on { background: #555; border-color: #666; }\n.lc-ws .view { position: relative; overflow: hidden; background: #262626; }\n.lc-ws .view > layer-card { position: absolute; inset: 0; color: var(--primary-text-color, #212121); font-size: 14px; }\n.lc-ws .view.hand, .lc-ws .view.hand * { cursor: grab !important; }\n.lc-ws .view.panning, .lc-ws .view.panning * { cursor: grabbing !important; }\n.lc-ws .view.zoom, .lc-ws .view.zoom * { cursor: zoom-in !important; }\n.lc-ws .view.zoom.out, .lc-ws .view.zoom.out * { cursor: zoom-out !important; }\n.lc-ws .side { grid-row: 2; grid-column: 3; overflow: hidden; display: flex; flex-direction: column; min-height: 0;\n  background: #2b2b2b; color: #ddd; border-left: 1px solid #1a1a1a;\n  --card-background-color: #2b2b2b; --primary-text-color: #e0e0e0; --secondary-text-color: #9e9e9e; --divider-color: #3a3a3a;\n  --primary-background-color: #1f1f1f; --secondary-background-color: #252525; --input-fill-color: #1f1f1f;\n  --mdc-text-field-fill-color: #1f1f1f; --mdc-select-fill-color: #1f1f1f; --mdc-text-field-ink-color: #e0e0e0;\n  --mdc-text-field-label-ink-color: #9e9e9e; --mdc-select-ink-color: #e0e0e0; --mdc-select-label-ink-color: #9e9e9e;\n  --code-editor-background-color: #1f1f1f; --sidebar-background-color: #252525; --ha-card-background: #2b2b2b;\n  color-scheme: dark;\n  /* Home Assistant's own pickers and menus: dark surfaces to go with the light text, whatever the HA theme. */\n  --mdc-theme-surface: #2b2b2b; --mdc-theme-on-surface: #e0e0e0; --mdc-theme-text-primary-on-background: #e0e0e0;\n  --mdc-theme-text-secondary-on-background: #9e9e9e; --mdc-theme-text-hint-on-background: #8a8a8a; --mdc-theme-text-icon-on-background: #bdbdbd;\n  --mdc-theme-background: #1f1f1f; --mdc-ripple-color: #fff; --paper-item-icon-color: #bdbdbd; --state-icon-color: #bdbdbd;\n  --ha-color-surface-default: #2b2b2b; --ha-color-surface-low: #252525; --ha-color-surface-lower: #1f1f1f;\n  --ha-color-text-primary: #e0e0e0; --ha-color-text-secondary: #9e9e9e; --ha-color-text-disabled: #6e6e6e;\n  --ha-color-on-neutral-quiet: #e0e0e0; --ha-color-on-neutral-normal: #e0e0e0; --ha-color-on-neutral-loud: #fff;\n  --ha-color-fill-neutral-quiet-resting: #333; --ha-color-fill-neutral-quiet-hover: #3d3d3d; --ha-color-fill-neutral-quiet-active: #474747;\n  --ha-color-fill-neutral-normal-resting: #3a3a3a; --ha-color-fill-neutral-normal-hover: #444; --ha-color-fill-neutral-normal-active: #4e4e4e;\n  --ha-color-fill-neutral-loud-resting: #5a5a5a; --ha-color-fill-neutral-loud-hover: #646464; --ha-color-fill-neutral-loud-active: #6e6e6e;\n  --ha-color-border-neutral-quiet: #3a3a3a; --ha-color-border-neutral-normal: #4a4a4a; --ha-color-border-neutral-loud: #6a6a6a;\n  --wa-color-surface-default: #2b2b2b; --wa-color-surface-raised: #333; --wa-color-surface-lowered: #1f1f1f; --wa-color-surface-border: #4a4a4a;\n  --wa-color-text-normal: #e0e0e0; --wa-color-text-quiet: #9e9e9e;\n  --wa-color-neutral-fill-quiet: #333; --wa-color-neutral-fill-normal: #3a3a3a; --wa-color-neutral-on-quiet: #e0e0e0; --wa-color-neutral-on-normal: #e0e0e0;\n  --wa-color-neutral-border-quiet: #3a3a3a; --wa-color-neutral-border-normal: #4a4a4a;\n  /* Form fields: HA's picker fields (entity, icon, device…) and inputs read these for their filled background. */\n  --ha-color-form-background: #1f1f1f; --ha-color-form-background-hover: #262626; --ha-color-form-background-disabled: #2a2a2a;\n  --ha-dialog-surface-background: #2b2b2b; --input-ink-color: #e0e0e0; --input-label-ink-color: #9e9e9e;\n  --input-idle-line-color: #5a5a5a; --input-hover-line-color: #8a8a8a; --input-disabled-fill-color: #2a2a2a;\n  --wa-form-control-background-color: #1f1f1f; --wa-form-control-value-color: #e0e0e0; --wa-form-control-label-color: #9e9e9e;\n  --wa-form-control-placeholder-color: #8a8a8a; --wa-form-control-border-color: #4a4a4a; }\n.lc-ws select option, .lc-ws select optgroup { background: #2b2b2b; color: #e0e0e0; }\n.lc-ws .side-ed { flex: 1; min-height: 0; display: flex; flex-direction: column; }\n.lc-ws .side-ed > layer-card-editor { flex: 1; min-height: 0; display: flex; flex-direction: column; }\n.lc-ws .nav { border-bottom: 6px solid #1a1a1a; padding: 8px 12px 10px; flex: none; }\n.lc-ws .nav-head { display: flex; align-items: center; justify-content: space-between; font-weight: 600; color: #fff; font-size: 13px; }\n.lc-ws .nav-head button { background: transparent; border: none; padding: 2px 6px; color: #aaa; }\n.lc-ws .nav-box { position: relative; height: 120px; margin-top: 8px; background: #1f1f1f; border-radius: 6px; overflow: hidden; cursor: pointer; touch-action: none; }\n.lc-ws .nav-box canvas { position: absolute; inset: 0; width: 100%; height: 100%; }\n.lc-ws .nav-zoom { display: flex; align-items: center; gap: 8px; margin-top: 8px; color: #aaa; font-size: 12px; }\n.lc-ws .nav-zoom input { flex: 1; accent-color: #ddd; }\n.lc-ws .nav.folded .nav-box, .lc-ws .nav.folded .nav-zoom { display: none; }\n.lc-ws .menubar { display: flex; align-items: center; gap: 2px; }\n.lc-ws .menubar > .m { position: relative; }\n.lc-ws .menubar > .m > button { background: transparent; border-color: transparent; padding: 5px 10px; }\n.lc-ws .menubar > .m.open > button, .lc-ws .menubar > .m > button:hover { background: #4a4a4a; color: #fff; }\n.lc-ws .menu { position: absolute; left: 0; top: calc(100% + 4px); z-index: 60; min-width: 240px; display: none; flex-direction: column;\n  background: #383838; border: 1px solid #1a1a1a; border-radius: 6px; padding: 5px 0; box-shadow: 0 10px 30px rgba(0,0,0,.6); }\n.lc-ws .m.open .menu { display: flex; }\n.lc-ws .menu button { display: flex; justify-content: space-between; gap: 24px; background: transparent; border: none; border-radius: 0;\n  padding: 7px 16px; text-align: left; color: #ddd; }\n.lc-ws .menu button:hover { background: var(--primary-color, #03a9f4); color: #fff; }\n.lc-ws .menu button .k { color: #999; }\n.lc-ws .menu button:hover .k { color: #fff; }\n.lc-ws .menu button.on::before { content: "✓ "; }\n.lc-ws .menu hr { border: none; border-top: 1px solid #4a4a4a; margin: 5px 0; width: 100%; }\n.lc-ws .opts .vsep { width: 1px; height: 22px; background: #555; margin: 0 6px; }\n.lc-ws .opts .ver { color: #888; margin-right: 6px; font-size: 12px; }\n.lc-ws .grip { grid-row: 2; grid-column: 3; justify-self: start; width: 8px; margin-left: -4px; z-index: 6;\n  cursor: col-resize; touch-action: none; }\n.lc-ws .grip:hover, .lc-ws .grip.on { background: var(--primary-color, #03a9f4); opacity: .6; }\n.lc-ws .tools .sep { width: 24px; border-top: 1px solid #555; margin: 4px 0; }\n.lc-ws .keys { position: absolute; inset: 0; z-index: 20; display: none; align-items: center; justify-content: center;\n  background: rgba(0,0,0,.55); }\n.lc-ws .keys.on { display: flex; }\n.lc-ws .keys .sheet { background: #2b2b2b; color: #ddd; border: 1px solid #444; border-radius: 8px; padding: 16px 20px;\n  max-width: 760px; max-height: 80vh; overflow: auto; box-shadow: 0 10px 40px rgba(0,0,0,.5); }\n.lc-ws .keys h3 { margin: 0 0 10px; color: #fff; font-weight: 500; }\n.lc-ws .keys .cols { columns: 2; column-gap: 28px; }\n.lc-ws .keys .k { display: flex; justify-content: space-between; gap: 16px; padding: 3px 0; break-inside: avoid; }\n.lc-ws .keys kbd { background: #444; border: 1px solid #555; border-bottom-width: 2px; border-radius: 4px; padding: 0 6px;\n  font: 12px ui-monospace, monospace; color: #fff; white-space: nowrap; }\n.lc-ws .mode-bar { position: absolute; left: 50%; top: 10px; translate: -50% 0; z-index: 5; display: none;\n  background: #323232; border: 1px solid #555; border-radius: 6px; padding: 4px 6px 4px 12px; gap: 8px; align-items: center; }\n.lc-ws .mode-bar.on { display: flex; }\n.lc-ws .cond-toggle { position: absolute; right: 12px; top: 10px; z-index: 5; display: flex; align-items: center; gap: 8px;\n  background: #323232; border: 1px solid #555; border-radius: 16px; padding: 4px 6px 4px 12px; cursor: pointer; user-select: none; }\n.lc-ws .cond-toggle .sw { width: 30px; height: 16px; border-radius: 8px; background: #666; position: relative; transition: background .15s; }\n.lc-ws .cond-toggle .sw::after { content: ""; position: absolute; left: 2px; top: 2px; width: 12px; height: 12px; border-radius: 50%;\n  background: #fff; transition: left .15s; }\n.lc-ws .cond-toggle.on .sw { background: var(--primary-color, #03a9f4); }\n.lc-ws .cond-toggle.on .sw::after { left: 16px; }\n.lc-ws .status { grid-column: 1 / -1; background: #323232; border-top: 1px solid #1a1a1a; display: flex;\n  align-items: center; gap: 16px; padding: 0 10px; font-size: 12px; color: #aaa; }\n.lc-ws .status button { padding: 2px 10px; font-size: 12px; }\n.lc-ws .status .perf { border-radius: 4px; }\n.lc-ws .status .perf.light { background: #24391f; color: #9ccc65; border-color: #2f4a28; }\n.lc-ws .status .perf.medium { background: #3d3418; color: #ffca28; border-color: #5a4a1a; }\n.lc-ws .status .perf.heavy { background: #3d1f1f; color: #ef9a9a; border-color: #5a2828; }\n.lc-ws .status .st-hint { color: #888; }\n.lc-ws .status .spacer { flex: 1; }\n\n\n.lc-ws .pm-btn, .lc-ws .p-title, .lc-ws .p-prev, .lc-ws .pbar, .lc-ws .pmenu, .lc-ws .pm-back, .lc-ws .p-head, .lc-ws .p-hint { display: none; }\n.lc-ws.touch .view { touch-action: none; }\n.lc-ws.touch { --lc-touch: 1.25; --lc-touch-hit: 1; }\n/* Clear the iPhone's status bar and notch at the top, and use the height the browser really shows. */\n.lc-ws.phone { --lc-st: var(--lc-safe-top, max(60px, calc(env(safe-area-inset-top, 0px) + 12px))); height: 100vh; height: 100dvh; }\n.lc-ws.phone .ws { grid-template-columns: minmax(0, 1fr); grid-template-rows: 48px 1fr auto; position: relative;\n  box-sizing: border-box; padding-top: var(--lc-st); background: #323232; }\n.lc-ws.phone .tools, .lc-ws.phone .grip, .lc-ws.phone .status, .lc-ws.phone .menubar, .lc-ws.phone .opts .title,\n.lc-ws.phone .opts .vsep, .lc-ws.phone .opts [data-a="in"], .lc-ws.phone .opts [data-a="out"], .lc-ws.phone .opts [data-a="100"],\n.lc-ws.phone .opts [data-a="fit"], .lc-ws.phone .opts .zoom-val, .lc-ws.phone .opts .spacer,\n.lc-ws.phone .opts .ver, .lc-ws.phone .nav, .lc-ws.phone .cond-toggle { display: none !important; }\n.lc-ws.phone .opts { gap: 6px; padding: 0 8px; min-width: 0; }\n.lc-ws.phone .pbar, .lc-ws.phone .view { min-width: 0; }\n.lc-ws.phone .opts button { min-width: 38px; height: 36px; border-radius: 18px; padding: 0 10px; background: #3a3a3a; border: none; font-size: 16px; }\n.lc-ws.phone .opts button.primary { background: var(--primary-color, #03a9f4); font-weight: 600; font-size: 14px; padding: 0 14px; }\n.lc-ws.phone .pm-btn, .lc-ws.phone .p-prev { display: inline-block; }\n.lc-ws.phone .p-title { display: block; flex: 1; min-width: 0; text-align: center; font-weight: 600; font-size: 15px; color: #fff;\n  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.lc-ws.phone .view { grid-row: 2; grid-column: 1; }\n/* Pages: the layers list, adding, every setting. They cover the canvas and the bottom bar. */\n.lc-ws.phone .side { position: absolute; left: 0; right: 0; top: 100%; bottom: auto; height: calc(100% - 48px - var(--lc-st)); z-index: 40;\n  border-left: none; transition: top .2s ease; }\n.lc-ws.phone.page-open .side { top: calc(48px + var(--lc-st)); }\n.lc-ws.phone .p-head { display: flex; align-items: center; gap: 8px; height: 48px; flex: none; padding: 0 8px; border-bottom: 1px solid #1a1a1a; }\n.lc-ws .p-head button { height: 36px; border-radius: 18px; border: none; background: #3a3a3a; padding: 0 14px; font-size: 15px; }\n.lc-ws .p-head .p-ht { flex: 1; text-align: center; font-weight: 600; font-size: 16px; color: #fff; margin-right: 60px; }\n/* The bottom bar. */\n.lc-ws.phone .pbar { display: block; grid-row: 3; grid-column: 1; background: #1f1f1f; border-top: 1px solid #333; z-index: 31;\n  padding: 6px 8px calc(6px + env(safe-area-inset-bottom)); }\n.lc-ws .p-tabs, .lc-ws .p-acts { display: flex; justify-content: space-around; }\n.lc-ws .p-tabs button, .lc-ws .p-acts button { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 3px; background: transparent;\n  border: none; border-radius: 10px; font-size: 11px; color: #aaa; padding: 6px 0; min-height: 50px; }\n.lc-ws .p-tabs .ic, .lc-ws .p-acts .ic { font-size: 21px; line-height: 22px; }\n.lc-ws .p-acts button.on { color: var(--primary-color, #03a9f4); }\n.lc-ws .p-acts button:disabled { opacity: .35; }\n.lc-ws .p-sel { display: none; }\n.lc-ws.has-sel .p-sel { display: block; }\n.lc-ws.has-sel .p-tabs { display: none; }\n.lc-ws .p-chips { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; padding: 2px 0 8px; }\n.lc-ws .p-chips::-webkit-scrollbar { display: none; }\n.lc-ws .p-chips button { flex: none; height: 34px; border-radius: 17px; padding: 0 14px; border: none; background: #333; font-size: 14px; color: #ddd; }\n.lc-ws .p-chips button.on { background: var(--primary-color, #03a9f4); color: #fff; }\n.lc-ws .p-strip { background: #2a2a2a; border-radius: 16px; padding: 12px; margin-bottom: 6px; display: flex; flex-direction: column; gap: 10px; }\n.lc-ws .p-strip .lbl { font-size: 11px; color: #9a9a9a; text-transform: uppercase; letter-spacing: .05em; }\n.lc-ws .p-strip .row { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }\n.lc-ws .p-strip .num { flex: 1; min-width: 70px; background: #383838; border-radius: 10px; height: 40px; display: flex; align-items: center;\n  justify-content: space-between; padding: 0 10px; font-variant-numeric: tabular-nums; }\n.lc-ws .p-strip .num small { color: #9a9a9a; }\n.lc-ws .p-strip .num b { font-weight: 600; color: #fff; }\n.lc-ws .p-strip .pb { min-width: 44px; height: 40px; border-radius: 10px; border: none; background: #444; font-size: 17px; padding: 0 10px; }\n.lc-ws .p-strip .pb.on { background: var(--primary-color, #03a9f4); color: #fff; }\n.lc-ws .p-strip .pb.wide { flex: 1; font-size: 14px; }\n.lc-ws .p-strip input[type="range"] { width: 100%; height: 30px; accent-color: var(--primary-color, #03a9f4); }\n.lc-ws .p-strip .sw { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }\n.lc-ws .p-strip .sw button { width: 34px; height: 34px; border-radius: 17px; border: 2px solid #2a2a2a; padding: 0; box-shadow: 0 0 0 1px #555; }\n.lc-ws .p-strip .sw button.on { border-color: #fff; }\n.lc-ws .p-strip .sw label { width: 34px; height: 34px; border-radius: 17px; overflow: hidden; position: relative;\n  background: conic-gradient(red, yellow, lime, cyan, blue, magenta, red); box-shadow: 0 0 0 1px #555; }\n.lc-ws .p-strip .sw input[type="color"] { position: absolute; inset: 0; opacity: 0; width: 100%; height: 100%; }\n.lc-ws .p-strip .ent { flex: 1; min-width: 0; }\n.lc-ws .p-strip select { flex: 1; height: 40px; border-radius: 10px; background: #383838; color: #eee; border: none; font-size: 15px; padding: 0 8px; }\n.lc-ws .p-strip .muted { color: #9a9a9a; font-size: 13px; }\n.lc-ws.phone .p-hint { display: block; position: absolute; left: 50%; top: calc(58px + var(--lc-st)); translate: -50% 0; z-index: 35; pointer-events: none;\n  background: rgba(0,0,0,.78); color: #fff; padding: 7px 14px; border-radius: 16px; font-size: 13px; white-space: nowrap;\n  opacity: 0; transition: opacity .3s; }\n.lc-ws.phone .p-hint.on { opacity: 1; }\n/* The ⋯ menu. */\n.lc-ws.phone .pm-back.on { display: block; position: absolute; inset: 0; z-index: 70; background: rgba(0,0,0,.5); }\n.lc-ws.phone .pmenu.on { display: flex; flex-direction: column; position: absolute; left: 0; top: 0; bottom: 0; width: min(300px, 84vw); z-index: 71; padding-top: calc(8px + var(--lc-st)) !important;\n  background: #2b2b2b; overflow-y: auto; box-shadow: 10px 0 30px rgba(0,0,0,.5); padding: 8px 0 20px; }\n.lc-ws .pmenu h4 { margin: 12px 16px 4px; font-size: 11px; text-transform: uppercase; letter-spacing: .08em; color: #888; font-weight: 600; }\n.lc-ws .pmenu button { background: transparent; border: none; border-radius: 0; text-align: left; padding: 12px 16px; font-size: 15px;\n  display: flex; justify-content: space-between; }\n.lc-ws .pmenu button .k { display: none; }\n.lc-ws .pmenu button.on::after { content: "✓"; color: var(--primary-color, #03a9f4); }\n.lc-ws.phone .mode-bar { top: 8px; }\n\n</style><div class="ws">\n    <div class="opts">\n      <button class="pm-btn" data-p="menu" title="Menu">⋯</button>\n      <span class="title">Layer Card</span>\n      <div class="menubar">\n        <div class="m" data-menu="file"><button>File</button><div class="menu">\n          <button data-a="new">New…</button>\n          <hr><button data-a="ai">✨ Describe it (AI builder)…</button>\n          <button data-a="gallery">Starter designs…</button>\n          <button data-a="import-design">Import design file…</button>\n          <button data-a="import-yaml">Paste YAML (card or view)…</button>\n          <button data-a="import-picture">Picture…</button>\n          <button data-a="import-layers">Photoshop or Figma (PSD, SVG)…</button>\n          <hr><button data-a="export">Export design…</button>\n          <button data-a="save-design">Save selection as my design…</button>\n          <hr><button data-a="copy-yaml">Copy card YAML</button>\n        </div></div>\n        <div class="m" data-menu="edit"><button>Edit</button><div class="menu">\n          <button data-a="undo">Undo <span class="k">Ctrl Z</span></button>\n          <button data-a="redo">Redo <span class="k">Ctrl Shift Z</span></button>\n          <hr><button data-a="copy">Copy <span class="k">Ctrl C</span></button>\n          <button data-a="paste">Paste <span class="k">Ctrl V</span></button>\n          <button data-a="duplicate">Duplicate <span class="k">Ctrl D</span></button>\n          <button data-a="delete">Delete <span class="k">Del</span></button>\n          <hr><button data-a="select-all">Select all <span class="k">Ctrl A</span></button>\n          <button data-a="deselect">Deselect <span class="k">Esc</span></button>\n          <hr><button data-a="repeat">Repeat for each entity…</button>\n          <button data-a="swap">Swap entities (another room)…</button>\n        </div></div>\n        <div class="m" data-menu="view"><button>View</button><div class="menu">\n          <button data-a="view-page">This card's view settings…</button>\n          <button data-a="scenes">Scenes (Magic Move)…</button>\n          <hr><button data-a="grid" class="tg">Grid</button>\n          <button data-a="rulers" class="tg">Rulers</button>\n          <button data-a="navigator" class="tg">Navigator</button>\n          <button data-a="conditions" class="tg">Show layers by their conditions</button>\n          <hr><button data-a="fit">Fit on screen <span class="k">Ctrl 0</span></button>\n          <button data-a="100">Actual pixels <span class="k">Ctrl 1</span></button>\n          <button data-a="preview">Preview <span class="k">P</span></button>\n        </div></div>\n        <div class="m" data-menu="config"><button>Config</button><div class="menu">\n          <button data-a="config">Preferences…</button>\n          <button data-a="config-look">Default look for new layers…</button>\n          <button data-a="config-styles">Saved styles and fonts…</button>\n        </div></div>\n        <div class="m" data-menu="help"><button>Help</button><div class="menu">\n          <button data-a="keys">Keyboard shortcuts <span class="k">?</span></button>\n          <button data-a="guide">Guide (opens GitHub)</button>\n          <button data-a="tips">Canvas tips</button>\n        </div></div>\n      </div>\n      <span class="vsep"></span>\n      <button data-a="undo" title="Undo (Ctrl+Z)">↶</button>\n      <button data-a="redo" title="Redo (Ctrl+Shift+Z)">↷</button>\n      <span style="width:8px"></span>\n      <button data-a="out" title="Zoom out (Ctrl -)">−</button>\n      <span class="zoom-val">100%</span>\n      <button data-a="in" title="Zoom in (Ctrl +)">+</button>\n      <button data-a="fit" title="Fit on screen (Ctrl 0)">Fit</button>\n      <button data-a="100" title="Actual pixels (Ctrl 1)">100%</button>\n      <span class="spacer"></span>\n      <span class="p-title">Layer Card</span><button class="p-prev" data-a="preview" title="Preview">▶</button>\n      <span class="ver"></span>\n      <button data-a="done" class="primary">Done</button>\n    </div>\n    <div class="tools">\n      <button data-t="move" class="on" title="Move (V)">✥</button>\n      <button data-t="hand" title="Hand (H, or hold Space)">✋</button>\n      <button data-t="zoom" title="Zoom (Z, Alt to zoom out)">🔍</button>\n      <span class="sep"></span>\n      <button data-m="transform" title="Free Transform: slant and perspective (T or Ctrl+T)">⬚</button>\n      <button data-m="crop" title="Crop (C)">⛶</button>\n    </div>\n    <div class="view"><div class="cond-toggle" title="On: layers show or hide by their conditions, as on the dashboard. Off: every layer shows, so you can edit them all."><span class="cond-text"></span><span class="sw"></span></div><div class="mode-bar"><span class="mode-text"></span><button data-a="mode-reset">Reset</button><button data-a="mode-done" class="primary">Done (Enter)</button></div>\n      <div class="keys"><div class="sheet"><h3>Keyboard shortcuts</h3><div class="cols">${[["Move tool","V"],["Hand tool","H, or hold Space"],["Zoom tool","Z (Alt zooms out)"],["Free Transform","T or Ctrl+T"],["Crop","C"],["Finish transform or crop","Enter or Esc"],["Zoom in / out","Ctrl + / Ctrl −"],["Fit on screen","Ctrl 0"],["Actual pixels","Ctrl 1"],["Zoom at the pointer","Ctrl + wheel"],["Scroll","Wheel, Shift + wheel"],["Undo / redo","Ctrl Z / Ctrl Shift Z"],["Copy / paste layers","Ctrl C / Ctrl V"],["Duplicate layer","Ctrl D"],["Delete layer","Delete"],["Nudge 1 px (10 with Shift)","Arrow keys"],["Select several","Shift or Ctrl click"],["Pick one layer of a group","Alt click"],["Keep proportions","Shift + drag a corner"],["Resize from the centre","Alt + drag"],["Snap rotation to 15°","Shift + rotate"],["Turn snapping off","Hold Ctrl"],["Layer menu","Right-click"],["Gradient: add a colour","Click the gradient line"],["Gradient: remove a colour","Drag it off the line"],["This list","?"]].map(([t,e])=>`<div class="k"><span>${t}</span><kbd>${e}</kbd></div>`).join("")}</div></div></div>\n    </div>\n    <div class="side"><div class="p-head"><button data-p="back">‹ Canvas</button><span class="p-ht"></span></div>\n      <div class="nav"><div class="nav-head"><span>Navigator</span><button data-a="navigator" title="Fold or open the navigator">▾</button></div>\n        <div class="nav-box" title="Drag the red box to move around; click to jump there"><canvas></canvas></div>\n        <div class="nav-zoom"><span class="nav-pct">100%</span><span>▴</span><input type="range" min="-3" max="3" step="0.01" title="Zoom" /><span style="font-size:15px">▲</span></div>\n      </div>\n      <div class="side-ed"></div>\n    </div>\n    <div class="grip" title="Drag to make the side panel wider or narrower"></div>\n    \n  <div class="pbar">\n    <div class="p-tabs">\n      <button data-p="layers"><span class="ic">☰</span>Layers</button>\n      <button data-p="add"><span class="ic">＋</span>Add</button>\n      <button data-p="card"><span class="ic">⚙</span>Card</button>\n      <button data-p="scenes"><span class="ic">🎬</span>Scenes</button>\n    </div>\n    <div class="p-sel">\n      <div class="p-chips">\n        <button data-chip="move">Move</button><button data-chip="size">Size</button><button data-chip="style">Style</button>\n        <button data-chip="entity">Entity</button><button data-chip="tap">Tap</button><button data-p="settings">⋯ All settings</button>\n      </div>\n      <div class="p-strip"></div>\n      <div class="p-acts">\n        <button data-p="duplicate"><span class="ic">⧉</span>Copy</button>\n        <button data-p="forward"><span class="ic">⬆</span>Forward</button>\n        <button data-p="backward"><span class="ic">⬇</span>Back</button>\n        <button data-p="lock"><span class="ic">🔒</span>Lock</button>\n        <button data-p="delete"><span class="ic">🗑</span>Delete</button>\n        <button data-p="deselect"><span class="ic">✕</span>Done</button>\n      </div>\n    </div>\n  </div>\n  <div class="p-hint"></div>\n  <div class="pm-back"></div><div class="pmenu"></div>\n    <div class="status"><button class="perf light" data-a="perf" title="How hard a wall tablet works to show this card. Click for the heaviest layers">● Performance: Light</button>\n      <span class="st-size"></span><span class="st-layers"></span><span class="st-hint">Space+drag pans · Ctrl+wheel zooms · wheel scrolls</span>\n      <span class="spacer"></span><span class="st-zoom"></span><button data-a="preview" title="Try it like on the device: scroll, tap, pinned layers">▶ Preview</button></div>\n  </div>`;const o=Be.querySelector(".view"),a=Be.querySelector(".keys"),n=Be.querySelector(".cond-toggle"),r=()=>{n.classList.toggle("on",!s.showAll),n.querySelector(".cond-text").textContent=s.showAll?"Conditions off: showing every layer":"Conditions on"};r(),n.addEventListener("pointerdown",t=>t.stopPropagation(),!0),n.addEventListener("click",()=>{s.showAll=!s.showAll;try{const t=JSON.parse(localStorage.getItem("layer-card-view")??"{}");localStorage.setItem("layer-card-view",JSON.stringify({...t,showAll:s.showAll}))}catch{}r(),re("state")});const l=Be.querySelector(".mode-bar");a.addEventListener("pointerdown",t=>{t.stopPropagation(),a.classList.remove("on")},!0);const c=()=>{const t=s.mode;Be?.querySelectorAll(".tools button[data-m]").forEach(e=>e.classList.toggle("on",e.dataset.m===t)),l.classList.toggle("on","move"!==t);const e=Be?.querySelector(".mode-text");e&&(e.textContent="transform"===t?"Free Transform: drag corners for perspective, edge dots to slant":"crop"===t?"Crop: drag the edges in":"")};s.addEventListener("state",c);const d=t=>{"move"!==t&&ne().selected<0&&(t="move"),s.mode=t,Be.querySelectorAll(".tools button[data-m]").forEach(e=>e.classList.toggle("on",e.dataset.m===t)),l.classList.toggle("on","move"!==t),Be.querySelector(".mode-text").textContent="transform"===t?"Free Transform: drag corners for perspective, edge dots to slant":"crop"===t?"Crop: drag the edges in":"",re("state")};Be.querySelectorAll(".tools button[data-m]").forEach(t=>t.addEventListener("click",()=>d(s.mode===t.dataset.m?"move":t.dataset.m)));const h=()=>{"move"!==s.mode&&s.selected<0&&d("move")};s.addEventListener("select",h);const p=Be.querySelector(".zoom-val"),u=Be.querySelector(".st-zoom");Fe=document.createElement("layer-card"),Fe.expanded=!0,Fe.preview=!0,Fe.setConfig(JSON.parse(s.configJson)),t&&(Fe.hass=t),o.appendChild(Fe),Fe.addEventListener("lc-zoom",t=>{const e=`${Math.round(100*t.detail.scale)}%`;p.textContent=e,u.textContent=e}),De=document.createElement("layer-card-editor"),De.workspace=!0,i&&(De.lovelace=i),t&&(De.hass=t),De.setConfig(JSON.parse(s.configJson)),Be.querySelector(".side-ed").appendChild(De);const g=Be.querySelector(".ws"),m=Be.querySelector(".grip"),f=t=>g.style.setProperty("--lc-side",`${Math.round(Math.min(Math.max(t,300),window.innerWidth-360))}px`),v=Number(localStorage.getItem("layer-card-side"));v&&f(v),m.addEventListener("pointerdown",t=>{t.preventDefault(),t.stopPropagation(),m.setPointerCapture(t.pointerId),m.classList.add("on");const e=t=>f(window.innerWidth-t.clientX),i=()=>{m.classList.remove("on"),m.removeEventListener("pointermove",e),m.removeEventListener("pointerup",i);try{localStorage.setItem("layer-card-side",String(parseFloat(g.style.getPropertyValue("--lc-side"))))}catch{}window.dispatchEvent(new Event("resize"))};m.addEventListener("pointermove",e),m.addEventListener("pointerup",i)});let b="move",y=!1,_=!1;const x=t=>{b=t,Be.querySelectorAll(".tools button").forEach(e=>e.classList.toggle("on",e.dataset.t===t)),w()},w=()=>{const t=y?"hand":b;o.classList.toggle("hand","hand"===t),o.classList.toggle("zoom","zoom"===t),o.classList.toggle("out","zoom"===t&&_)};Be.querySelectorAll(".tools button").forEach(t=>t.addEventListener("click",()=>x(t.dataset.t)));const $=t=>{const e=o.getBoundingClientRect();return[t.clientX-e.left,t.clientY-e.top]};let k;o.addEventListener("pointerdown",t=>{const e=y?"hand":b;if("move"!==e||1===t.button){if(t.stopPropagation(),t.preventDefault(),"zoom"===e&&0===t.button){const[e,i]=$(t);return void Fe.zoomBy(t.altKey?1/1.5:1.5,e,i)}k={x:t.clientX,y:t.clientY,id:t.pointerId},o.setPointerCapture(t.pointerId),o.classList.add("panning")}},!0),o.addEventListener("pointermove",t=>{k&&t.pointerId===k.id&&(Fe.panBy(t.clientX-k.x,t.clientY-k.y),k.x=t.clientX,k.y=t.clientY)});const S=t=>{k&&t.pointerId===k.id&&(k=void 0,o.classList.remove("panning"))};o.addEventListener("pointerup",S),o.addEventListener("pointercancel",S),o.addEventListener("wheel",t=>{if(t.preventDefault(),t.ctrlKey||t.metaKey){const[e,i]=$(t);Fe.zoomBy(Math.exp(.0025*-t.deltaY),e,i)}else t.shiftKey?Fe.panBy(-t.deltaY,0):Fe.panBy(-t.deltaX,-t.deltaY)},{passive:!1});const M=t=>{if("in"===t)Fe.zoomBy(1.25);else if("out"===t)Fe.zoomBy(.8);else if("fit"===t)Fe.zoomTo(0);else if("100"===t)Fe.zoomTo(1);else if("undo"===t)s.dispatchEvent(new CustomEvent("undo"));else if("redo"===t)s.dispatchEvent(new CustomEvent("redo"));else if("done"===t)Be?.close();else if("keys"===t)a.classList.toggle("on");else if("preview"===t)G();else if("mode-done"===t)d("move");else if("mode-reset"===t)s.dispatchEvent(new CustomEvent("mode-reset",{detail:s.mode}));else if("navigator"===t){O=!O,A.classList.toggle("folded",!O);try{localStorage.setItem("layer-card-nav",O?"1":"0")}catch{}L(),F()}else"conditions"===t?n.click():"guide"===t?window.open("https://github.com/wayj84/layer-card#readme","_blank","noopener"):s.dispatchEvent(new CustomEvent("menu",{detail:t}));L()};Be.querySelectorAll(".opts button[data-a], .mode-bar button, .status button, .nav-head button").forEach(t=>t.addEventListener("click",e=>{e.stopPropagation(),C(),M(t.dataset.a)}));const E=[...Be.querySelectorAll(".menubar > .m")],C=()=>E.forEach(t=>t.classList.remove("open")),L=()=>{const t={grid:s.grid>0,rulers:s.rulers,navigator:O,conditions:!s.showAll};Be?.querySelectorAll(".menu button.tg").forEach(e=>e.classList.toggle("on",!!t[e.dataset.a]))};E.forEach(t=>{const e=t.querySelector(":scope > button");e.addEventListener("click",e=>{e.stopPropagation();const i=t.classList.contains("open");C(),i||(L(),t.classList.add("open"))}),e.addEventListener("pointerenter",()=>{E.some(t=>t.classList.contains("open"))&&!t.classList.contains("open")&&(C(),L(),t.classList.add("open"))})}),Be.addEventListener("pointerdown",t=>{t.composedPath().some(t=>t?.classList?.contains?.("m"))||C()},!0),Be.querySelector(".ver").textContent=`v${window.__layerCardVersion??""}`;const A=Be.querySelector(".nav"),T=A.querySelector(".nav-box"),N=A.querySelector("canvas"),z=A.querySelector(".nav-zoom input"),P=A.querySelector(".nav-pct");let O="0"!==localStorage.getItem("layer-card-nav");A.classList.toggle("folded",!O);const R=new Map,j=t=>{let e=R.get(t);return e||(e=new Image,e.onload=()=>F(),e.src=t,R.set(t,e)),e.complete&&e.naturalWidth?e:void 0},B=()=>{const t=Fe?.viewInfo,e=T.clientWidth,i=T.clientHeight;if(!(t&&t.canvasW&&t.canvasH&&e&&i))return;const s=Math.min((e-12)/t.canvasW,(i-12)/t.canvasH);return{v:t,k:s,x0:(e-t.canvasW*s)/2,y0:(i-t.canvasH*s)/2,W:e,H:i}},F=()=>{if(!O||!Be)return;const t=B(),e=window.devicePixelRatio||1;N.width=Math.round(T.clientWidth*e),N.height=Math.round(T.clientHeight*e);const i=N.getContext("2d");if(!i||!t)return;i.scale(e,e);const{v:o,k:a,x0:n,y0:r}=t;let l;try{l=JSON.parse(s.configJson??"null")}catch{l=void 0}const c=t=>"string"!=typeof t||/^(default|transparent|none)$/.test(t)?void 0:t;i.fillStyle=c(l?.background)??l?.background_gradient?.colors?.[0]??"#3a3a3a",i.fillRect(n,r,o.canvasW*a,o.canvasH*a);const d=l?.background_image?.url?j(l.background_image.url):void 0;d&&i.drawImage(d,n,r,o.canvasW*a,o.canvasH*a),(l?.layers??[]).forEach((t,e)=>{const o=s.rects[e];if(!o||!o.width||!o.height||t.hidden||t.folder||t.adjust)return;const l=n+o.left*a,d=r+o.top*a,h=o.width*a,p=o.height*a,u=t.picture?.url&&!/\{\{/.test(t.picture.url)?j(t.picture.url):void 0;if(u)return void i.drawImage(u,l,d,h,p);const g=c(t.shape?.fill)??t.shape?.gradient?.colors?.[0]??c(t.background);t.text?(i.fillStyle=c(t.text.color)??c(t.color)??"rgba(255,255,255,.8)",i.fillRect(l,d+.3*p,.8*h,Math.max(1.5,.4*p))):(i.fillStyle=g??"rgba(255,255,255,.16)",i.fillRect(l,d,h,p))});const h=Math.max(0,-o.offsetX/o.scale),p=Math.max(0,-o.offsetY/o.scale),u=Math.min(o.canvasW,-o.offsetX/o.scale+o.viewW/o.scale)-h,g=Math.min(o.canvasH,-o.offsetY/o.scale+o.viewH/o.scale)-p;i.strokeStyle="#e53935",i.lineWidth=2,u>0&&g>0&&i.strokeRect(n+h*a+1,r+p*a+1,Math.max(2,u*a-2),Math.max(2,g*a-2)),z.value=String(Math.log2(o.scale)),P.textContent=`${Math.round(100*o.scale)}%`},D=t=>{const e=B();if(!e||!Fe)return;const i=T.getBoundingClientRect(),s=(t.clientX-i.left-e.x0)/e.k,o=(t.clientY-i.top-e.y0)/e.k,{v:a}=e;Fe.panBy(a.viewW/2-s*a.scale-a.offsetX,a.viewH/2-o*a.scale-a.offsetY)};T.addEventListener("pointerdown",t=>{t.preventDefault(),T.setPointerCapture(t.pointerId),D(t);const e=t=>D(t),i=()=>{T.removeEventListener("pointermove",e),T.removeEventListener("pointerup",i)};T.addEventListener("pointermove",e),T.addEventListener("pointerup",i)}),z.addEventListener("input",()=>Fe?.zoomTo(2**Number(z.value)));const I=Be.querySelector(".st-size"),q=Be.querySelector(".st-layers"),W=Be.querySelector(".perf"),H=()=>{if(!Be)return;let t;try{t=JSON.parse(s.configJson??"null")}catch{t=void 0}const e=t?$e(t,s.layout||void 0):void 0,i=s.layout?(t?.layouts??[]).find(t=>t.id===s.layout)?.name??s.layout:"",o=e?(e.pages??1)*(e.pages_across??1):1,a="map"===t?.movement?"map":(e?.pages_across??1)>1?"across":"down";I.textContent=e?`${ke(e)} × ${Se(e)} px${o>1?" · "+("map"===a?`${e.pages_across??1}×${e.pages??1} screens`:`${o} pages ${a}`):""}${i?` · ${i}`:""}`:`Fluid · ${Math.round(s.canvas.width)} × ${Math.round(s.canvas.height)} px`;const n=t?.layers?.length??0,r=s.multi.length||(s.selected>=0?1:0);q.textContent=`${n} layer${1===n?"":"s"}${r?` · ${r} selected`:""}`;const l=t?Oe(t):void 0;l&&(W.className=`perf ${l.level}`,W.textContent="● Performance: "+("light"===l.level?"Light":"medium"===l.level?"Medium":"Heavy")),F()},U=()=>H();["select","multi","measured","state","config-json"].forEach(t=>s.addEventListener(t,U)),Fe.addEventListener("lc-view",()=>F());const J=new ResizeObserver(()=>F());let V;J.observe(T),requestAnimationFrame(()=>H());const Y=()=>{V?.remove(),V=void 0},G=()=>{Y();const t=JSON.parse(s.configJson??"{}"),e=s.layout||"",i=$e(t,e||void 0),a=i?.width||390,n=i?Se(i):700,r=o.getBoundingClientRect(),l=Math.min((r.width-80)/a,(r.height-110)/n,1.2);V=document.createElement("div"),V.className="pv",V.innerHTML=`<div class="pv-bar"><span>Preview${e?`: ${(t.layouts??[]).find(t=>t.id===e)?.name??e}`:""} · scroll and tap like on the device</span><button class="primary">Done (Esc)</button></div>\n      <div class="pv-phone" style="width:${Math.round(a*l)}px;height:${Math.round(n*l)}px"><div class="pv-scroll"></div></div>`;const c=document.createElement("layer-card");c.forceLayout=e,c.setConfig({...t,fit:"width"});const d=Fe?._hass;d&&(c.hass=d),V.querySelector(".pv-scroll").appendChild(c),V.querySelector("button").addEventListener("click",Y),V.addEventListener("pointerdown",t=>t.stopPropagation()),V.addEventListener("wheel",t=>t.stopPropagation()),o.appendChild(V)},K=je({dialog:Be,view:o,card:()=>Fe,editor:()=>De,hass:()=>Fe?.hass,act:t=>M(t),flags:()=>({grid:s.grid>0,rulers:s.rulers,navigator:O,conditions:!s.showAll})}),X=t=>{if(_=t.altKey,V)return void("Escape"===t.key&&(t.preventDefault(),t.stopPropagation(),Y()));if("Escape"===t.key&&E.some(t=>t.classList.contains("open")))return t.preventDefault(),t.stopPropagation(),void C();if((t=>{const e=t.composedPath()[0];return!!e&&(e.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)||!!e.closest?.(".cm-editor"))})(t))return;const e=t.key.toLowerCase();if("?"===t.key)return a.classList.toggle("on"),void t.preventDefault();if(("Enter"===t.key||"Escape"===t.key)&&("move"!==s.mode||a.classList.contains("on")))return t.preventDefault(),t.stopPropagation(),a.classList.remove("on"),void d("move");if((t.ctrlKey||t.metaKey)&&"t"===e)return t.preventDefault(),void d("transform"===s.mode?"move":"transform");if(t.ctrlKey||t.metaKey){const i={"=":"in","+":"in","-":"out",0:"fit",1:"100"};return i[e]&&(t.preventDefault(),t.stopPropagation(),M(i[e])),void w()}if(" "===t.key)return y||(y=!0,w()),void t.preventDefault();"v"===e?x("move"):"h"===e?x("hand"):"z"===e?x("zoom"):"t"!==e||t.altKey?"c"!==e||t.altKey||d("crop"===s.mode?"move":"crop"):d("transform"===s.mode?"move":"transform"),w()},Z=t=>{_=t.altKey," "===t.key&&(y=!1),w()};window.addEventListener("keydown",X,!0),window.addEventListener("keyup",Z,!0),Ie=()=>{window.removeEventListener("keydown",X,!0),window.removeEventListener("keyup",Z,!0),s.removeEventListener("select",h),s.removeEventListener("state",c),["select","multi","measured","state","config-json"].forEach(t=>s.removeEventListener(t,U)),J.disconnect(),K(),s.mode="move"},Be.addEventListener("cancel",t=>{(V||k||"move"!==s.mode||a.classList.contains("on")||s.modal||E.some(t=>t.classList.contains("open")))&&t.preventDefault()}),Be.addEventListener("close",()=>{const t=Be;Ie?.(),Ie=void 0,Be=void 0,Fe=void 0,De=void 0,t?.remove(),s.dispatchEvent(new CustomEvent("state"))}),Be.addEventListener("config-changed",t=>t.stopPropagation()),Be.addEventListener("keydown",t=>t.stopPropagation()),Be.addEventListener("keyup",t=>t.stopPropagation()),(e??document.body).appendChild(Be),Be.showModal()}(this.hass,this.renderRoot,this.lovelace)}>Edit</button>
        <div class="muted">${e} layer${1===e?"":"s"}${t?W` · canvas ${t.width} × ${t.height} px`:" · fluid canvas"}</div>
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
    `}_renderInlineText(){const t=this._inline,e=this._layers[t.index];if(!e?.text)return queueMicrotask(()=>this._closeInline()),W``;const i=e.text,s=t.scale,o=t.w*s,a=t.h*s,n=t.cx-o/2,r=t.cy-a/2,l=`left:${(o-t.w)/2}px;top:${(a-t.h)/2}px;width:${t.w}px;height:${t.h}px;transform:scale(${s}) rotate(${t.rotation}deg);transform-origin:center`;return W`<div class="inline-back" @pointerdown=${()=>this._closeInline()}></div>
      <div class="inline-text" style="left:${n}px;top:${r}px;width:${o}px;height:${a}px"
        @keydown=${t=>{"Escape"!==t.key&&t.stopPropagation()}}>
        <layer-card-rte inline .content=${i.content??""} .hass=${this._hass} .entityIds=${this._entityIds()}
          .baseFont=${i.font} .baseColor=${i.color} .textCss=${t.css} .boxStyle=${l} .selectAll=${t.selectAll}
          @content-changed=${e=>{const i=this._layers[t.index]?.text;i&&i.content!==e.detail&&this._patchLayer(t.index,{text:{...i,content:e.detail}})}}></layer-card-rte>
      </div>`}_renderCanvasUnit(){return W`
        ${this._renderCardSettings()}
        ${this._renderLayouts()}
        ${this._config.design?J:this._renderWidthControl()}
        <div class="view-aids">
          <label class="inline">Grid
            <select @change=${t=>this._setView({grid:Number(t.target.value)})}>
              ${[0,5,10,20,25,50].map(t=>W`<option value=${t} ?selected=${ne().grid===t}>${t?`${t} px`:"Off"}</option>`)}
            </select>
          </label>
          <label class="check"><input type="checkbox" .checked=${ne().rulers}
            @change=${t=>this._setView({rulers:t.target.checked})} /> Rulers</label>
          <span class="muted">Layers snap to the grid while it shows. Hold Ctrl to turn snapping off.</span>
        </div>
        <div class="hint">
          Drag layers on the canvas: drag to move, corners resize (Shift keeps the shape), the round handle rotates
          (Shift snaps to 15°), Alt resizes from the centre, Ctrl turns snapping off, Delete removes the layer, arrow keys nudge.
          Right-click for more, T for Free Transform, C to crop, ? for every shortcut.
        </div>`}_renderWidthControl(){const t="auto"===this._widthMode?this._dashWidth?`Laid out at the dashboard's ${this._dashWidth}px and scaled to fit`:"Card not found on the dashboard, so the preview's own width is used":"fit"===this._widthMode?"Laid out at the preview's own width":`Laid out at ${this._customWidth}px and scaled to fit`,e=t=>{this._widthMode=t,ne().widthMode=t,this._detectDashWidth(),re("state")};return W`<div class="row width-row">
      <label class="inline">Preview width
        <select .value=${this._widthMode} @change=${t=>e(t.target.value)}>
          <option value="auto">Dashboard width</option>
          <option value="fit">Preview width</option>
          <option value="custom">Custom width</option>
        </select>
      </label>
      ${"custom"===this._widthMode?W`<input type="number" class="small" min="100" step="10" .value=${String(this._customWidth)}
            @change=${t=>{this._customWidth=Number(t.target.value)||1200,ne().customWidth=this._customWidth,re("state")}} /><span class="muted">px</span>`:J}
      <span class="muted">${t}</span>
    </div>`}_renderCanvasSettings(){const t=this._config,e=t.design,i=e?e.preset&&ge.some(t=>t.id===e.preset)?e.preset:"custom":"fluid",s=e?.orientation??(e&&e.width>=e.height?"landscape":"portrait"),o=t=>{if("fluid"===t)return this._patchCard({design:void 0,fit:void 0});if("custom"===t)return this._patchCard({design:{preset:"custom",width:e?.width??1280,height:e?.height??800}});const i=ge.find(e=>e.id===t);this._patchCard({design:{preset:i.id,orientation:i.orientation,...me(i,i.orientation)},aspect_ratio:void 0,height:void 0})},a=t=>{if(!e)return;const i=ge.find(t=>t.id===e.preset),s=i?me(i,t):{width:"portrait"===t?Math.min(e.width,e.height):Math.max(e.width,e.height),height:"portrait"===t?Math.max(e.width,e.height):Math.min(e.width,e.height)};this._patchCard({design:{...e,orientation:t,...s}})};return W`
      <label>Canvas
        <select @change=${t=>o(t.target.value)}>
          <option value="fluid" ?selected=${"fluid"===i}>Fluid (fills the width)</option>
          ${ge.map(t=>W`<option value=${t.id} ?selected=${i===t.id}>${t.label}</option>`)}
          <option value="custom" ?selected=${"custom"===i}>Custom size</option>
        </select>
      </label>
      ${e?W`${"custom"===i?W`<label>Width (px)
                    <input type="number" min="100" .value=${String(e.width)}
                      @change=${t=>this._patchCard({design:{...e,width:Number(t.target.value)||e.width}})} />
                  </label>
                  <label>Height (px)
                    <input type="number" min="100" .value=${String(e.height)}
                      @change=${t=>this._patchCard({design:{...e,height:Number(t.target.value)||e.height}})} />
                  </label>`:J}
            <label>Orientation
              <select @change=${t=>a(t.target.value)}>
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
            <div class="muted design-size">Designed at ${e.width} × ${e.height} px, scaled as one piece.</div>`:W`<label>Shape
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
    `}_selectAll(){const t=this._layers.map((t,e)=>e).filter(t=>!this._layers[t].locked);t.length&&(this._setMulti(t.length>1?t:[]),this._select(t[t.length-1]))}_importPicture(){const t=document.createElement("input");t.type="file",t.accept="image/*",t.onchange=async()=>{const e=t.files?.[0];if(!e)return;const i=await this._uploadPicture(e);if(!i)return;const s=new Image;s.onload=()=>{const t=ne().canvas.width||1e3,o=ne().canvas.height||600,a=Math.min(.6*t/s.naturalWidth,.6*o/s.naturalHeight,1),n=s.naturalWidth*a*100/t,r=s.naturalHeight*a*100/o,l={name:e.name.replace(/\.[^.]+$/,""),picture:{url:i,fit:"contain"},x:ps((100-n)/2),y:ps((100-r)/2),width:ps(n),height:ps(r)};this._insertLayer(l)},s.onerror=()=>this._insertLayer({name:e.name,picture:{url:i,fit:"contain"},x:30,y:25,width:40,height:50}),s.src=i},t.click()}async _uploadPicture(t){try{this._note="Uploading…";const e=await this._upload(t);return this._note="",e}catch(t){return void(this._note=`Upload failed: ${t.message}`)}}_insertLayer(t,e="shape"){this._multi.length&&this._setMulti([]);const i=this._layers,s=i[this._selected],o=s?.folder?s.id:s?.parent&&i[Ee(i).get(s.parent)??-1]?.folder?s.parent:void 0;o&&!t.folder&&(t.parent=o);let a=t;for(let t=0;t<12&&!a.folder&&i.some(t=>t.parent===a.parent&&!t.folder&&String(t.x)===String(a.x)&&String(t.y)===String(a.y));t++)a=hs(a);const n=[...i,this._withLook(a)];this._setLayers(n),this._select(n.length-1),this._panel=e}_withLook(t){const e=ks().look;if(!e)return t;const i={...t};return i.text&&(i.text={...i.text},e.font&&!i.text.font&&(i.text.font=e.font),e.text_color&&!i.text.color&&(i.text.color=e.text_color)),i.control&&(e.accent&&void 0===i.control.color&&(i.control={...i.control,color:e.accent}),e.background&&void 0===i.background&&(i.background=e.background),e.text_color&&void 0===i.color&&(i.color=e.text_color),e.font&&void 0===i.font&&(i.font=e.font)),i.shape&&e.accent&&i.shape.fill&&!i.shape.gradient&&(i.shape={...i.shape,fill:e.accent}),i.card&&(e.background&&void 0===i.background&&(i.background=e.background),e.text_color&&void 0===i.color&&(i.color=e.text_color),e.font&&void 0===i.font&&(i.font=e.font)),void 0!==e.radius&&void 0===i.radius&&(i.card||i.picture||i.video)&&(i.radius=e.radius),!e.shadow||i.adjust||i.folder||i.effects&&i.effects.length||(i.effects=[{type:"drop_shadow",x:0,y:4,blur:14,color:"rgba(0,0,0,0.35)"}]),i}_fontField(t,e,i){const s=ks().fonts??[],o="lc-font-list";return W`<label>${t} <input type="text" list=${o} placeholder="Theme font" .value=${e??""}
        style=${e?`font-family:'${e}'`:""}
        @change=${t=>{const e=t.target.value.trim();e&&Si([e]),i(e||void 0)}} /></label>
      <datalist id=${o}>${[...s,...xi.filter(t=>!s.includes(t))].map(t=>W`<option value=${t}></option>`)}</datalist>`}_renderYamlImport(){const t=this._yamlText,e="string"==typeof t?(()=>{try{return t.trim()?JSON.parse(t):void 0}catch{return}})():t,i=!!e&&"object"==typeof e;return W`<div class="yaml-import">
      <div class="muted">Paste the YAML of a card (a grid, a stack, anything), a list of cards, or a whole view from a dashboard's raw configuration editor.</div>
      ${customElements.get("ha-yaml-editor")?W`<ha-yaml-editor .hass=${this._hass} @value-changed=${t=>{t.stopPropagation(),this._yamlText=!1===t.detail.isValid?"":t.detail.value}}></ha-yaml-editor>`:W`<textarea rows="12" placeholder='{"type": "grid", "cards": [...]}' @input=${t=>this._yamlText=t.target.value}></textarea>
            <div class="muted">Home Assistant's YAML editor isn't here, so paste JSON.</div>`}
      <div class="actions">
        <button class="primary-btn" ?disabled=${!i||!!this._yamlBusy} title="One layer for each card, laid out like on the dashboard, in a new folder"
          @click=${()=>this._runDeconstruct(e)}>${this._yamlBusy||"⧉ Deconstruct into layers"}</button>
        <button ?disabled=${!i||!!this._yamlBusy||Array.isArray(e)||!e?.type} title="Keep it as one card in one layer"
          @click=${()=>{this._insertLayer({name:String(e.type).replace(/^custom:/,""),card:e,x:5,y:5,width:90,height:"auto"},"card"),this._openModal(void 0)}}>Add as one card</button>
      </div>
    </div>`}async _runDeconstruct(t){const e=ne(),i=this._config?.design,s=i?.width||e.canvas.width||1e3,o=i?.height||e.canvas.height||600;this._yamlBusy="Measuring each card…";try{const{layers:e,height:i}=await Ns(t,s,this._hass);if(!e.length)return this._yamlBusy="",void(this._note="No cards found in that YAML");const a=Math.min(1,o/Math.max(1,i)),n=(t,e)=>ps(parseFloat(t)*a*100/e),r={name:"Deconstructed",id:Te("folder"),folder:{}},l=e.map(t=>({...t,parent:r.id,x:n(String(t.x),s),y:n(String(t.y),o),width:n(String(t.width),s),height:n(String(t.height),o)}));this._setMulti([]);const c=[...this._layers,r,...l];this._setLayers(c),this._select(this._layers.length-l.length-1),this._note=`${l.length} cards, each in its own layer${a<1?` (shrunk to ${Math.round(100*a)}% to fit)`:""}`,this._openModal(void 0)}catch(t){this._note=`Couldn't take it apart: ${t.message}`}this._yamlBusy=""}async _loadMyDesigns(){const t=this._hass?.connection;try{const e=await(t?.sendMessagePromise?.({type:"frontend/get_user_data",key:"layer_card_designs"}));Array.isArray(e?.value)&&(this._myDesigns=e.value)}catch{try{this._myDesigns=JSON.parse(localStorage.getItem("layer-card-designs")??"[]")}catch{}}}_storeMyDesigns(t){this._myDesigns=t;try{localStorage.setItem("layer-card-designs",JSON.stringify(t))}catch{}const e=this._hass?.connection;e?.sendMessagePromise?.({type:"frontend/set_user_data",key:"layer_card_designs",value:t})?.catch(()=>{})}_renderSaveDesign(){const t=this._selection(),e=!t.length,i=e?this._layers.map((t,e)=>e):[...new Set(t.flatMap(t=>[t,...Le(this._layers,t)]))].sort((t,e)=>t-e),s=Zs(i.map(t=>this._layers[t]));return W`<div class="save-design">
      <div class="muted">${e?"The whole card":`${i.length} selected layer${1===i.length?"":"s"}`} will be saved to your designs, in your Home Assistant account.
        When you use it again you pick the entities for it${s.length?W` (it uses ${s.length}: ${s.slice(0,4).join(", ")}${s.length>4?"…":""})`:""}.</div>
      <label>Name <input type="text" class="dname" placeholder="e.g. Room status pills" /></label>
      <label>Description <input type="text" class="ddesc" placeholder="optional" /></label>
      <div class="actions"><button class="primary-btn" @click=${t=>{const s=t.target.closest(".save-design"),o=s.querySelector(".dname").value.trim()||"My design",a=s.querySelector(".ddesc").value.trim(),n=JSON.parse(JSON.stringify(i.map(t=>this._layers[t]))),r=new Set(n.map(t=>t.id).filter(Boolean));for(const t of n)t.parent&&!r.has(t.parent)&&delete t.parent;const l=e?{...this._config,layers:n}:{type:"custom:layer-card",design:this._config.design,layers:n},{type:c,...d}=l,h={layer_card_design:1,id:`my-${Date.now().toString(36)}`,name:o,description:a||void 0,config:d,slots:no(d,this._hass),assets:{}};this._storeMyDesigns([h,...this._myDesigns.filter(t=>t.name!==o)]),this._note=`Saved “${o}” to your designs`,this._openModal(void 0)}}>Save</button></div>
    </div>`}_openRepeat(){this._selected<0?this._note="Select the layer to repeat first: a slider, button or card that uses one entity.":(this._repeat={...this._repeat,ents:[]},this._openModal({kind:"repeat",index:this._selected}))}_renderRepeat(){const t=this._modal?.index??-1,e=this._layers[t];if(!e)return W`<div class="muted">Select a layer first.</div>`;const i=Zs([e,...Le(this._layers,t).map(t=>this._layers[t])]),s=i[0];if(!s)return W`<div class="muted">This layer doesn't use an entity, so there is nothing to repeat it for.</div>`;const o=s.split(".")[0],a=this._repeat,n=t=>this._repeat={...a,...t},r=Object.values(this._hass?.areas??{}),l=this._entityIds().filter(t=>t.startsWith(`${o}.`)&&t!==s);return W`<div class="swap">
      <div class="muted">Makes a copy of “${e.name??"this layer"}” for each entity you pick, pointed at it, lined up after the original. ${i.length>1?`Only ${s} changes; its other entities stay.`:""}</div>
      ${r.length?W`<label>Every ${o.replace(/_/g," ")} in a room <select @change=${t=>{const e=t.target.value;e&&n({ents:l.filter(t=>so(t,this._hass)===e)})}}><option value="">Pick a room…</option>${r.map(t=>W`<option value=${t.area_id}>${t.name}</option>`)}</select></label>`:J}
      ${Ii(this._hass,qi([o],!0),a.ents,t=>n({ents:Array.isArray(t)?t:[]}),{label:"Entities",fallback:()=>W`<div class="rep-list">${l.map(t=>W`<label class="check"><input type="checkbox" .checked=${a.ents.includes(t)}
            @change=${e=>n({ents:e.target.checked?[...a.ents,t]:a.ents.filter(e=>e!==t)})} />
            ${this._hass?.states?.[t]?.attributes?.friendly_name??t}</label>`)}</div>`})}
      <div class="grid2">
        <label>Lay them out <select @change=${t=>n({dir:t.target.value})}>
          <option value="x" ?selected=${"x"===a.dir}>In a row</option><option value="y" ?selected=${"y"===a.dir}>In a column</option><option value="grid" ?selected=${"grid"===a.dir}>In a grid</option></select></label>
        <label>Gap (px) <input type="number" min="0" .value=${String(a.gap)} @change=${t=>n({gap:Math.max(0,Number(t.target.value)||0)})} /></label>
        ${"grid"===a.dir?W`<label>Columns <input type="number" min="1" max="12" .value=${String(a.cols)} @change=${t=>n({cols:Math.max(1,Number(t.target.value)||1)})} /></label>`:J}
      </div>
      <div class="row-btns"><button class="primary-btn" ?disabled=${!a.ents.length} @click=${()=>this._runRepeat(t,s)}>Make ${a.ents.length||""} ${1===a.ents.length?"copy":"copies"}</button></div>
    </div>`}_runRepeat(t,e){const i=this._repeat,s=ne(),o=this._layers,a=s.rects[t],n=s.canvas.width||1,r=s.canvas.height||1,l=[t,...Le(o,t)],c=[],d=new Set(o.map(t=>t.name)),h=new Set(o.flatMap(t=>t.id?[t.id]:[]));i.ents.forEach((t,s)=>{const p=s+1,u="grid"===i.dir?p%i.cols:0,g="grid"===i.dir?Math.floor(p/i.cols):0,m=a?("x"===i.dir?p:"grid"===i.dir?u:0)*(a.width+i.gap):0,f=a?("y"===i.dir?p:"grid"===i.dir?g:0)*(a.height+i.gap):0;to(l.map(i=>Qs(JSON.parse(JSON.stringify(o[i])),{[e]:t})),h).forEach((e,i)=>{if(0===i){const i=this._hass?.states?.[t]?.attributes?.friendly_name??t;let s=i;for(let t=2;d.has(s);t++)s=`${i} ${t}`;d.add(s),e.name=s,a&&!Ze(e.x)&&(e.x=de(a.left+m,n,e.x)),a&&!Ze(e.y)&&(e.y=de(a.top+f,r,e.y))}c.push(e)})});const p=Math.max(...l)+1,u=[...o.slice(0,p),...c,...o.slice(p)];this._setLayers(u),this._openModal(void 0),this._note=`Made ${i.ents.length} ${1===i.ents.length?"copy":"copies"}. Tip: line them up again with Row or Column when they're selected.`}_openSwap(){this._swapEnts={map:{},area:""},this._openModal({kind:"swap",index:-1})}_renderSwap(){const t=this._selection(),e=t.length?[...new Set(t.flatMap(t=>[t,...Le(this._layers,t)]))]:this._layers.map((t,e)=>e),i=Zs(e.map(t=>this._layers[t])),s=Object.values(this._hass?.areas??{}),o=this._swapEnts.map,a=t=>{const s=no({layers:e.map(t=>this._layers[t])},this._hass),o=io(s.map(t=>({...t,id:t.id})),this._hass,t,!0);this._swapEnts={area:t,map:Object.fromEntries(i.map(t=>[t,o[t]&&o[t]!==t?o[t]:""]))}};return W`<div class="swap">
      <div class="muted">${t.length?"The selected layers":"The whole card"} use these entities. Pick a room to match them all at once, or choose each one.</div>
      ${s.length?W`<label>Match in room <select @change=${t=>a(t.target.value)}>
            <option value="">Choose a room…</option>${s.map(t=>W`<option value=${t.area_id} ?selected=${this._swapEnts.area===t.area_id}>${t.name}</option>`)}</select></label>`:J}
      <div class="swap-list">${i.map(t=>W`<div class="swap-row"><span class="ent-id" title=${t}>${String(this._hass?.states?.[t]?.attributes?.friendly_name??t)}</span><span>→</span>
        ${this._entityField("",o[t]||void 0,e=>this._swapEnts={...this._swapEnts,map:{...o,[t]:e}},[t.split(".")[0]],t)}</div>`)}</div>
      <div class="actions">
        <button class="primary-btn" ?disabled=${!Object.values(o).some(Boolean)} @click=${()=>{const t=Object.fromEntries(Object.entries(o).filter(([,t])=>t)),i=new Set(e);this._setLayers(this._layers.map((e,s)=>i.has(s)?Qs(e,t):e)),this._note=`Swapped ${Object.keys(t).length} entit${1===Object.keys(t).length?"y":"ies"}`,this._openModal(void 0)}}>Swap</button>
        <button title="Duplicate the selected layers first, then swap the copy" ?disabled=${!t.length||!Object.values(o).some(Boolean)} @click=${()=>{const t=Object.fromEntries(Object.entries(o).filter(([,t])=>t)),i=this._layers.length;this._duplicateSelection();const s=new Set(this._layers.map((t,e)=>e).filter(t=>t>=e.reduce((t,e)=>Math.max(t,e),0)+1&&t<e.reduce((t,e)=>Math.max(t,e),0)+1+(this._layers.length-i)));this._setLayers(this._layers.map((e,i)=>s.has(i)?Qs(e,t):e)),this._openModal(void 0)}}>Copy for that room</button>
      </div>
    </div>`}_renderViewWindow(){const t=this._viewSec,e=(e,i)=>W`<button class="vnav ${t===e?"on":""}" @click=${()=>this._viewSec=e}>${i}</button>`;let i,s="";switch(t){case"size":s="Size and devices",i=W`<div class="vsec">${this._renderCanvasSettings()}</div>
          ${this._config.design?J:W`<div class="vsec">${this._renderWidthControl()}</div>`}
          <div class="vsec"><div class="vsub">Device layouts</div>${this._renderLayouts()}</div>`;break;case"scenes":s="Scenes: Magic Move",i=this._renderScenes();break;case"background":s="Background",i=W`<div class="vsec">${this._renderCardSettings()}</div>`;break;case"movement":s="Movement",i=this._renderMovement();break;case"weight":s="Performance",i=this._renderPerf();break;case"editing":s="Editing",i=this._renderPrefsEditing();break;case"look":s="Default look for new layers",i=this._renderPrefsLook();break;default:s="Saved styles and fonts",i=this._renderPrefsStyles()}return W`<div class="vwin">
      <div class="vside">
        <div class="vgroup">View <span class="muted">this card</span></div>
        ${e("size","Size and devices")}${e("background","Background")}${e("movement","Movement")}${e("scenes","Scenes (Magic Move)")}${e("weight","Performance")}
        <div class="vgroup">Config <span class="muted">you, every card</span></div>
        ${e("editing","Editing")}${e("look","New layer look")}${e("styles","Styles and fonts")}
      </div>
      <div class="vmain"><h3>${s}</h3>${i}</div>
    </div>`}_renderMovement(){const t=this._config,e=t.design,i=t.movement??(e?.pages&&e.pages>1?"vertical":"static"),s=(t,i)=>{if(!e)return;const s=Math.max(1,e.pages??1),o=Math.max(1,e.pages_across??1);this._rescaleLayers(o/i,s/t,{...e,pages:t>1?t:void 0,pages_across:i>1?i:void 0})},o=i=>{if(!e&&"static"!==i)return this._note="Pick a canvas size first (Size and devices): scrolling and map style need a fixed size.",void(this._viewSec="size");const o=Math.max(1,e?.pages??1),a=Math.max(1,e?.pages_across??1);"static"===i?s(1,1):"vertical"===i?s(Math.max(2,o),1):"horizontal"===i?s(1,Math.max(2,a)):"map"===i&&o*a<2&&s(2,2),this._patchCard({movement:"static"===i||"vertical"===i&&!t.movement?"static"===i?void 0:"vertical":i})},a=Math.max(1,e?.pages??1),n=Math.max(1,e?.pages_across??1),r=t.map??{},l=t=>{const e={...r,...t};for(const t of Object.keys(e))void 0!==e[t]&&""!==e[t]||delete e[t];this._patchCard({map:Object.keys(e).length?e:void 0})},c=(t,e,i,s,o)=>W`<label>${t} <input type="number" min=${i} max=${s} .value=${String(e)} @change=${t=>o(Math.max(i,Math.min(s,Math.round(Number(t.target.value)||i))))} /></label>`;return W`<div class="vsec"><div class="vsub">How the card moves</div>
        <div class="move-opts">${[["static","▣","Static","Fits the screen, no movement"],["vertical","⇕","Vertical scroll","Pages stack downward"],["horizontal","⇔","Horizontal scroll","Pages side by side, swipe"],["map","✥","Map style","Pinch, zoom and drag anywhere"]].map(([t,e,s,a])=>W`<button class="move-opt ${i===t?"on":""}" @click=${()=>o(t)}>
          <span class="mi">${e}</span><b>${s}</b><span class="muted">${a}</span></button>`)}</div>
        ${e?J:W`<div class="muted">Scrolling and map style need a fixed canvas size: choose one under Size and devices.</div>`}
      </div>
      ${"vertical"===i&&e?W`<div class="vsec"><div class="vsub">Vertical scroll</div><div class="grid2">
            ${c("Pages down",a,2,20,t=>s(t,1))}
            <label>Settle on whole pages <select @change=${t=>this._patchCard({pages_snap:"on"===t.target.value||void 0})}>
              <option value="off" ?selected=${!t.pages_snap}>Off: scroll freely</option><option value="on" ?selected=${!!t.pages_snap}>On, like phone home screens</option></select></label>
            ${this._dotsField(t)}</div>
            <div class="muted">Each page is one screen: ${e.width} × ${e.height} px. Pinned layers stay put while it scrolls.</div></div>`:J}
      ${"horizontal"===i&&e?W`<div class="vsec"><div class="vsub">Horizontal scroll</div><div class="grid2">
            ${c("Pages across",n,2,20,t=>s(a,t))}
            ${c("Rows of pages",a,1,10,t=>s(t,n))}
            <label>Settle on whole pages <select @change=${t=>this._patchCard({pages_snap:"off"!==t.target.value&&void 0})}>
              <option value="on" ?selected=${!1!==t.pages_snap}>On, like phone home screens</option><option value="off" ?selected=${!1===t.pages_snap}>Off: scroll freely</option></select></label>
            ${this._dotsField(t)}</div>
            ${this._pageGrid(a,n)}</div>`:J}
      ${"map"===i&&e?W`<div class="vsec"><div class="vsub">Map style</div><div class="grid2">
            ${c("Screens across",n,1,20,t=>s(a,t))}
            ${c("Screens down",a,1,20,t=>s(t,n))}
            ${c("Smallest zoom (%)",r.min_zoom??100,10,100,t=>l({min_zoom:100===t?void 0:t}))}
            ${c("Biggest zoom (%)",r.max_zoom??400,100,1e3,t=>l({max_zoom:400===t?void 0:t}))}
            <label>Start at <select @change=${t=>l({start:"center"===t.target.value?"center":void 0})}>
              <option value="fit" ?selected=${"center"!==r.start}>The whole canvas</option><option value="center" ?selected=${"center"===r.start}>The middle, one screen</option></select></label>
            <label>Double-tap <select @change=${t=>l({double_tap:t.target.value})}>
              ${[["zoom","Zoom in"],["reset","Back to the start"],["none","Nothing"]].map(([t,e])=>W`<option value=${t} ?selected=${(r.double_tap??"zoom")===t}>${e}</option>`)}</select></label>
            <label>Spring back after <select @change=${t=>l({spring_back:Number(t.target.value)||void 0})}>
              ${[0,10,30,60,300].map(t=>W`<option value=${t} ?selected=${(r.spring_back??0)===t}>${t?t<60?`${t} s`:t/60+" min":"Never"}</option>`)}</select></label>
            <label>Mini map <select @change=${t=>l({minimap:t.target.value})}>
              ${[["none","None"],["bottom-right","Bottom right"],["bottom-left","Bottom left"],["top-right","Top right"],["top-left","Top left"]].map(([t,e])=>W`<option value=${t} ?selected=${(r.minimap??"none")===t}>${e}</option>`)}</select></label>
          </div>
          <div class="muted">Taps on controls still work. Pinned layers stay where they are on screen while the rest moves.</div></div>`:J}`}_dotsField(t){return W`<label>Page dots <select @change=${t=>this._patchCard({page_dots:t.target.value||void 0})}>
      ${[["","None"],["bottom","Bottom"],["top","Top"],["right","Right side"]].map(([e,i])=>W`<option value=${e} ?selected=${(t.page_dots??"")===e}>${i}</option>`)}</select></label>`}_pageGrid(t,e){return W`<div class="page-grid" style="grid-template-columns:repeat(${e},44px)">
      ${Array.from({length:t*e},(t,e)=>W`<span class=${0===e?"first":""}>${e+1}</span>`)}</div>`}_resizeCanvas(t,e,i){const s=this._config?.design;s&&this._rescaleLayers(s.width/t,s.height/e,{...s,...i,width:t,height:e})}_rescaleLayers(t,e,i){const s=this._config,o=(t,e)=>"number"==typeof t?Math.round(t*e*100)/100:"string"==typeof t&&/^-?[\d.]+%$/.test(t.trim())?Math.round(parseFloat(t)*e*100)/100+"%":t,a=s.layers.map(i=>{if(i.parent||i.folder||i.share)return i;const s={...i};return 1!==t&&void 0!==s.x&&(s.x=o(s.x,t)),1!==t&&void 0!==s.width&&(s.width=o(s.width,t)),1!==e&&void 0!==s.y&&(s.y=o(s.y,e)),1!==e&&void 0!==s.height&&"auto"!==s.height&&(s.height=o(s.height,e)),s}),n={...i};for(const t of Object.keys(n))void 0===n[t]&&delete n[t];this._commit(xo({...s,design:n,layers:a}))}_renderPerf(){const t=Oe(this._config),e=Math.min(100,t.score/120*100),i="light"===t.level?"Light":"medium"===t.level?"Medium":"Heavy";return W`<div class="vsec">
      <div class="perf-bar"><span class=${t.level} style="width:${e}%"></span></div>
      <p><b>${i}.</b> ${"light"===t.level?"A wall tablet shows this card easily.":"medium"===t.level?"Fine on most tablets. Older ones may stutter while it changes.":"Older or cheaper tablets will struggle. Start with the layers at the top of the list."}</p>
      ${t.items.length?W`<div class="perf-list">${t.items.slice(0,8).map(t=>W`<div class="perf-item">
            <button class="link" @click=${()=>{this._setMulti([]),this._select(t.index),this._openModal(void 0)}}>${t.name}</button>
            <span class="muted">${t.why.join(" · ")}</span>
            ${t.tip?W`<div class="perf-tip">${t.tip}</div>`:J}
          </div>`)}</div>`:W`<div class="muted">Nothing heavy in this card.</div>`}
      <div class="muted">Picture sizes count once the browser has loaded them.</div>
    </div>`}_renderPrefsEditing(){const t=ks(),e=ne();return W`<div class="vsec grid2">
        <label>Grid <select @change=${t=>{const e=Number(t.target.value);this._setView({grid:e}),e&&Ss(this._hass,{grid:e})}}>${[0,5,10,20,25,50].map(t=>W`<option value=${t} ?selected=${e.grid===t}>${t?`${t} px`:"Off"}</option>`)}</select></label>
        <label class="check"><input type="checkbox" .checked=${e.rulers} @change=${t=>this._setView({rulers:t.target.checked})} /> Rulers</label>
        <label>New positions and sizes in <select @change=${t=>Ss(this._hass,{units:"px"===t.target.value?"px":void 0})}>
          <option value="%" ?selected=${"px"!==t.units}>% (follow the card's size)</option><option value="px" ?selected=${"px"===t.units}>px (fixed)</option></select></label>
      </div>
      <div class="muted">Layers snap to the grid while it shows; hold Ctrl to drag without snapping. These settings are saved in your Home Assistant account, so they follow you to every device.</div>`}_renderPrefsLook(){const t=ks().look??{},e=e=>{const i={...t,...e};for(const t of Object.keys(i))void 0!==i[t]&&""!==i[t]||delete i[t];Ss(this._hass,{look:i}),this.requestUpdate()},i=Ms(),s=(t,e)=>{Ss(this._hass,{text_styles:{...ks().text_styles??{},[t]:{...i[t],...e}}}),this.requestUpdate()};return W`<div class="vsec">
        <div class="muted">New text, controls and shapes start with these, so you don't style each one.</div>
        <div class="grid2">
          ${this._fontField("Font",t.font,t=>e({font:t}))}
          ${this._colorField("Text colour",t.text_color,t=>e({text_color:t}))}
          ${this._colorField("Accent (controls, shapes)",t.accent,t=>e({accent:t}))}
          ${this._colorField("Background of controls and cards",t.background,t=>e({background:t}))}
          <label>Corner radius <input type="number" min="0" max="100" placeholder="theme" .value=${void 0===t.radius?"":String(t.radius)}
            @change=${t=>{const i=t.target.value;e({radius:""===i?void 0:Number(i)})}} /></label>
          <label class="check"><input type="checkbox" .checked=${!!t.shadow} @change=${t=>e({shadow:t.target.checked||void 0})} /> Soft shadow</label>
        </div>
      </div>
      <div class="vsec"><div class="vsub">Text styles <span class="muted">one click on a text layer</span></div>
        <div class="ts-table">
          <span class="muted">Style</span><span class="muted">Size</span><span class="muted">Weight</span><span class="muted">Font</span>
          ${Object.entries(i).map(([e,i])=>W`<b>${e}</b>
            <input type="number" min="6" max="400" .value=${String(i.size)} @change=${t=>s(e,{size:Number(t.target.value)||i.size})} />
            <select @change=${t=>s(e,{weight:Number(t.target.value)})}>${[300,400,500,600,700,800].map(t=>W`<option value=${t} ?selected=${i.weight===t}>${t}</option>`)}</select>
            <span class="muted">${i.font??t.font??"theme"}</span>`)}
        </div>
      </div>`}_renderPrefsStyles(){const t=this._savedStyles(),e=ks().fonts??[];return W`<div class="vsec"><div class="vsub">Saved styles</div>
        ${Object.keys(t).length?W`<div class="saved-styles">${Object.keys(t).sort().map(e=>W`<span class="chip"><span class="chip-apply">${e}</span>
              <button class="chip-x" title="Forget this style" @click=${()=>{const i={...t};delete i[e],this._saveStyles(i),this.requestUpdate()}}>✕</button></span>`)}</div>`:W`<div class="muted">None yet. Select a layer, open its Effects tab, and use Styles › Save style.</div>`}
      </div>
      <div class="vsec"><div class="vsub">Favourite fonts <span class="muted">shown first in every font list</span></div>
        <div class="saved-styles">${e.map(t=>W`<span class="chip"><span class="chip-apply" style="font-family:${t}">${t}</span>
          <button class="chip-x" @click=${()=>Ss(this._hass,{fonts:e.filter(e=>e!==t)})}>✕</button></span>`)}</div>
        ${this._fontField("Add a font",void 0,t=>t&&!e.includes(t)&&Ss(this._hass,{fonts:[...e,t]}))}
      </div>`}_renderTips(){return W`<div class="tips">
      <p><b>Move</b>: drag a layer. <b>Resize</b>: drag a corner (Shift keeps the shape, Alt resizes from the centre). <b>Rotate</b>: the round handle (Shift snaps to 15°).</p>
      <p>Hold <b>Ctrl</b> to drag without snapping. <b>Arrow keys</b> nudge 1 px, with Shift 10 px. <b>Delete</b> removes.</p>
      <p><b>Right-click</b> a layer for its menu. <b>Alt+click</b> picks the layer underneath; locked layers let clicks through.</p>
      <p><b>T</b> Free Transform (slant and perspective), <b>C</b> crop, <b>Space</b>+drag pans, <b>Ctrl</b>+wheel zooms.</p>
      <p>In the layers list: drag ⋮⋮ to reorder or drop onto a folder, double-click a name to rename it, Shift or Ctrl click to select several.</p>
    </div>`}_renderCardSettings(){const t=this._config,e=t.background??"default",i=t.background_video?"video":t.background_image?"picture":t.background_gradient?"gradient":"default"===e||"transparent"===e?e:"custom",s=t.background_image;return W`
      <div class="row card-settings">
        <label>Card background
          <select @change=${t=>{const e=t.target.value,i={background_gradient:void 0,background_image:void 0,background_video:void 0};"video"===e?this._patchCard({...i,background:void 0,background_video:{source:"url",url:"",fit:"cover"}}):"gradient"===e?this._patchCard({...i,background:void 0,background_gradient:{type:"linear",angle:180,colors:["#3b6ee8","#141e30"]}}):"picture"===e?this._patchCard({...i,background:void 0,background_image:{url:"",fit:"cover"}}):this._patchCard({...i,background:"custom"===e?"#00000080":"default"===e?void 0:e})}}>
            ${[["default","Default"],["transparent","Transparent"],["custom","Colour"],["gradient","Gradient"],["picture","Picture"],["video","Video"]].map(([t,e])=>W`<option value=${t} ?selected=${i===t}>${e}</option>`)}
          </select>
        </label>
        ${"custom"===i?W`<label>Colour <span class="pair"><input type="color" .value=${/^#[0-9a-f]{6}$/i.test(e)?e:"#000000"}
                @input=${t=>this._patchCard({background:t.target.value})} />
              <input type="text" .value=${e} @change=${t=>this._patchCard({background:t.target.value})} /></span></label>`:J}
        ${"transparent"!==i?W`<div class="card-bg-opacity">${this._range("Background opacity",Number(t.background_opacity??1),0,1,.01,"",t=>this._patchCard({background_opacity:t>=1?void 0:t}))}</div>`:J}
      </div>
      ${"video"===i&&t.background_video?W`<div class="card-bg-extra">${this._videoFields(t.background_video,t=>this._patchCard({background_video:t}),"cardbg")}</div>`:J}
      ${"gradient"===i&&t.background_gradient?W`<div class="card-bg-extra">${this._gradientEditor(t.background_gradient,t=>this._patchCard({background_gradient:t}))}
            <div class="muted">The card's gradient handles show on the canvas while no layer is selected (click the empty area around the canvas).</div></div>`:J}
      ${"picture"===i&&s?W`<div class="card-bg-extra">
            ${this._pictureField("Picture",s.url,"/local/wallpaper.jpg or https://…",t=>this._patchCard({background_image:{...s,url:t}}))}
            <div class="grid2">
              <label>Fit <select @change=${t=>this._patchCard({background_image:{...s,fit:t.target.value}})}>
                ${[["cover","Fill (crop)"],["contain","Fit inside"],["stretch","Stretch"],["tile","Tile"]].map(([t,e])=>W`<option value=${t} ?selected=${(s.fit??"cover")===t}>${e}</option>`)}
              </select></label>
              <label>Position <select @change=${t=>this._patchCard({background_image:{...s,position:t.target.value}})}>
                ${["center","top","bottom","left","right","top left","top right","bottom left","bottom right"].map(t=>W`<option value=${t} ?selected=${(s.position??"center")===t}>${t}</option>`)}
              </select></label>
            </div>
            ${this._refreshField(s,t=>this._patchCard({background_image:t}))}
          </div>`:J}
    `}_kindIcon(t){return t.folder?"📁":t.share?"▦":t.adjust?"◐":t.text?"T":t.shape?"◆":t.picture?"🖼":t.video?"🎬":t.control?"🎚":""}_rowClick(t,e){const i=this._layers[e],s=this._selected;if(t.shiftKey||t.ctrlKey||t.metaKey){const t=this._multi.length?this._multi:s>=0?[s]:[],i=t.includes(e)?t.filter(t=>t!==e):[...t,e];this._setMulti(i),this._select(i.includes(e)?e:i[i.length-1]??-1)}else{const s=i.folder&&!t.altKey?Le(this._layers,e):[];this._setMulti(s.length?[e,...s]:i.group&&!t.altKey?this._layers.flatMap((t,e)=>t.group===i.group?[e]:[]):[]),this._select(e)}"picker"===this._panel&&(this._panel="settings")}_renderRow(t,e,i){const s=this._layers[t],o=this._selected,a=!(!s.folder&&!s.share),n=i.kids.get(t)??[],r=!!s.folder?.collapsed||!!s.share&&!!s.share.collapsed;return W`<div
        class="layer-row ${t===o?"selected":""} ${this._multi.includes(t)&&t!==o?"multi":""} ${a?"container":""}"
        style="padding-left:${4+16*e+(s.clip_to_below?18:0)}px"
        @dragover=${t=>t.preventDefault()}
        @drop=${e=>{e.preventDefault();const i=this._dragRow;if(this._dragRow=void 0,void 0===i||i===t)return;const o=this._layers[i],n=!a||o.share&&s.share||Le(this._layers,i).includes(t)?s.parent:s.id;let r=pe(this._layers,i,t);const l=r.indexOf(o);r=r.map((t,e)=>e===l?xo({...t,parent:n,group:void 0}):t),this._setMulti([]),this._setLayers(r),this._select(l)}}
        @click=${e=>{if(e.altKey&&!a)return e.preventDefault(),void this._toggleClip(t);this._rowClick(e,t)}}
        @contextmenu=${e=>{e.preventDefault(),this._multi.includes(t)||this._rowClick(new MouseEvent("click"),t),this._menu={index:t,x:e.clientX,y:e.clientY}}}
      >
        ${a?W`<button class="twisty" title=${r?"Open":"Close"} @click=${e=>{e.stopPropagation(),s.folder?this._patchLayer(t,{folder:{...s.folder,collapsed:!r||void 0}}):this._patchLayer(t,{share:{...s.share,collapsed:!r||void 0}})}}>${r?"▸":"▾"}</button>`:J}
        <span class="grip" title="Drag to reorder, or onto a folder" draggable="true" @dragstart=${()=>this._dragRow=t}>⋮⋮</span>
        ${a||s.adjust||s.text?W`<span class="kind">${this._kindIcon(s)}</span>`:this._thumb(t,s)}
        ${s.clip_to_below?W`<span class="clip-mark" title="Clipped to the layer below. Alt+click to release">↳</span>`:J}
        ${this._renaming===t?W`<input class="rename" .value=${s.name??""} @click=${t=>t.stopPropagation()}
              @keydown=${t=>{t.stopPropagation(),"Enter"===t.key?t.target.blur():"Escape"===t.key&&(this._renaming=-1)}}
              @blur=${e=>{if(this._renaming!==t)return;const i=e.target.value.trim();this._renaming=-1,i!==(s.name??"")&&this._patchLayer(t,{name:i||void 0})}} />`:J}
        <span class="name ${s.hidden?"dim":""} ${this._renaming===t?"gone":""}" @dblclick=${e=>{e.stopPropagation(),this._renaming=t,this.updateComplete.then(()=>{const t=this.renderRoot.querySelector("input.rename");t?.focus(),t?.select()})}} ${this._layers[t+1]?.clip_to_below&&this._layers[t+1]?.parent===s.parent?"clip-base":""}"
          title=${this._layers[t+1]?.clip_to_below&&this._layers[t+1]?.parent===s.parent?"Clipping mask: the layers above with ↳ show only inside this one":""}>${s.name??s.card?.type??s.shape?.type??(s.picture?"Picture":s.text?s.text.content.slice(0,24):s.adjust?zi[s.adjust.type]?.label:"Layer")}</span>
        ${s.share?W`<button class="icon" title="Shared space options" @click=${e=>{e.stopPropagation(),this._select(t),this._openModal({kind:"share",index:t})}}>⚙</button>`:J}
        ${s.group?W`<span class="group-tag" title="Group">${s.group}</span>`:J}
        ${a||s.adjust?W`<span class="icon"></span>`:W`<button class="icon clip-btn ${s.clip_to_below?"on":""}" ?disabled=${!s.clip_to_below&&this._clipBase(t)<0}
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
        ${a||s.adjust?W`<span class="icon"></span>`:W`<button class="icon ${s.lock_scale?"on":""}" title=${s.lock_scale?"Lock scale is on: resizing zooms the card. Click to turn off":"Lock scale: resizing zooms the card like a picture"}
              @click=${e=>{e.stopPropagation(),this._toggleLockScale(t)}}>
              ${s.lock_scale?"⤡":"↔"}
            </button>`}
      </div>
      ${a&&!r?[...n].reverse().map(t=>this._renderRow(t,e+1,i)):J}`}_closeInline(){this.renderRoot.querySelector(".inline-text layer-card-rte")?.flush?.(),this._inline=void 0,re("edit-text-end"),window.removeEventListener("keydown",this._inlineKey,!0),ne().modal=!!this._modal}_addEntries(){const t=t=>()=>this._addSpecial("control",void 0,t);return[{group:"Controls",key:"control:slider",icon:"🎚",label:"Slider",tip:"Brightness, volume, position…",run:t("slider")},{group:"Controls",key:"control:knob",icon:"◔",label:"Knob",tip:"A round arc that changes a level",run:t("knob")},{group:"Controls",key:"control:toggle",icon:"⏻",label:"Toggle",tip:"On and off",run:t("toggle")},{group:"Controls",key:"control:button",icon:"🔘",label:"Button",tip:"Toggles, runs a scene or script, any action",run:t("button")},{group:"Controls",key:"control:stepper",icon:"±",label:"Stepper",tip:"− value + for thermostats and numbers",run:t("stepper")},{group:"Controls",key:"control:select",icon:"☰",label:"Choice",tip:"Modes, presets, sources",run:t("select")},{group:"Controls",key:"control:gauge",icon:"◕",label:"Gauge",tip:"Shows a value: temperature, battery, power",run:t("gauge")},{group:"Cards",key:"card",icon:"🃏",label:"Card…",tip:"Any Home Assistant card",run:()=>this._openModal({kind:"add",index:-1})},{group:"Cards",key:"design",icon:"✨",label:"Starter design…",tip:"Ready-made designs for your own entities",run:()=>this._openGallery()},{group:"Cards",key:"yaml",icon:"⧉",label:"Paste YAML…",tip:"Add a card, or take a grid or view apart into layers",run:()=>this._openModal({kind:"yaml",index:-1})},{group:"Text and pictures",key:"text",icon:"T",label:"Text",run:()=>this._addSpecial("text")},{group:"Text and pictures",key:"picture",icon:"🖼",label:"Picture",run:()=>this._addSpecial("picture")},{group:"Text and pictures",key:"lighton",icon:"💡",label:"Light-on photo",tip:"Fades in as a light turns on",run:()=>this._addSpecial("lighton")},{group:"Text and pictures",key:"video",icon:"🎬",label:"Video",tip:"File, YouTube, camera or WebRTC",run:()=>this._addSpecial("video")},...Object.keys(qe).map(t=>({group:"Shapes",key:`shape:${t}`,icon:"◆",label:qe[t],run:()=>this._addShape(t)})),{group:"Shapes",key:"shape:gradient",icon:"◆",label:"Gradient",run:()=>this._addShape("rectangle",!0)},...Object.entries(zi).map(([t,e])=>({group:"Adjustments",key:`adjust:${t}`,icon:"◐",label:e.label,run:()=>this._addSpecial("adjust",t)})),{group:"Organise",key:"folder",icon:"📁",label:"Folder",run:()=>this._addSpecial("folder")}]}_addMenuItems(){const t=()=>{this._addMenu=!1,this._addFind=""},e=this._addEntries(),i=this._addFind.trim().toLowerCase(),s=i?e.filter(t=>`${t.label} ${t.tip??""} ${t.group}`.toLowerCase().includes(i)):e,o=e=>{t(),this._remember(e.key),e.run()},a=t=>W`<button title=${t.tip??""} @click=${()=>o(t)}><span class="am-ic">${t.icon}</span>${t.label}</button>`,n=i?[]:this._recent.map(t=>e.find(e=>e.key===t)).filter(t=>!!t),r=[...new Set(s.map(t=>t.group))],l=this.workspace&&this._addAt?`top:${this._addAt.top}px;right:${this._addAt.right}px`:"";return W`${this.workspace?W`<div class="am-back" @pointerdown=${t}></div>`:J}<div class="fx-menu add-menu" style=${l}>
      <input class="am-find" type="search" placeholder="Find: slider, text, blur…" .value=${this._addFind}
        @input=${t=>this._addFind=t.target.value}
        @keydown=${e=>{e.stopPropagation(),"Enter"===e.key&&s[0]&&o(s[0]),"Escape"===e.key&&(e.preventDefault(),t())}} />
      ${n.length?W`<div class="am-group">Recent</div><div class="am-row">${n.map(a)}</div>`:J}
      ${r.map(t=>W`<div class="am-group">${t}</div><div class="am-row">${s.filter(e=>e.group===t).map(a)}</div>`)}
      ${s.length?J:W`<div class="muted" style="padding:6px">Nothing called that.</div>`}
    </div>`}_addSpecial(t,e,i){this._multi.length&&this._setMulti([]);const s=this._layers;let o;if("text"===t)o={name:"Text",text:{content:"Hello",size:32,weight:500},x:10,y:10,width:40,height:15};else if("folder"===t)o={name:`Folder ${s.filter(t=>t.folder).length+1}`,id:Te("folder"),folder:{}};else if("picture"===t)o={name:"Picture",picture:{url:"",fit:"contain"},x:30,y:25,width:40,height:50};else if("control"===t){const t=i??"slider",e=this._rankedEntities(),s=t=>e.find(e=>t.test(e)),a="gauge"===t?s(/^sensor\./)??"":"select"===t?s(/^(input_select|select)\./)??s(/^(climate|media_player)\./)??"":"stepper"===t?s(/^(climate|input_number|number|media_player)\./)??s(/^light\./)??"":"button"===t?s(/^(scene|script|light|switch)\./)??"":s(/^light\./)??s(/^(fan|cover|media_player|input_number|switch)\./)??"",n={knob:[18,"30%"],toggle:[10,"9%"],button:[16,"14%"],stepper:[24,"10%"],select:[44,"10%"],gauge:[30,"10%"],slider:[40,"8%"]};o={name:{knob:"Knob",toggle:"Toggle",button:"Button",stepper:"Stepper",select:"Choice",gauge:"Gauge",slider:"Slider"}[t],control:{type:t,entity:a},x:30,y:40,width:n[t][0],height:n[t][1]}}else o="video"===t?{name:"Video",video:{source:"url",url:"",fit:"cover"},x:25,y:20,width:50,height:50}:"lighton"===t?{name:"Light on",picture:{url:"",fit:"cover",fade_with:this._entityIds().find(t=>t.startsWith("light."))??""},x:0,y:0,width:100,height:100,interactive:!1}:{name:zi[e].label,adjust:{type:e,amount:zi[e].amount,..."colorize"===e?{color:"#ff9800"}:{}},x:0,y:0,width:100,height:100};if(this._insertLayer(o,"folder"===t?"settings":"shape"),"text"===t&&this.workspace){const t=this._layers.length-1;window.setTimeout(()=>ne().dispatchEvent(new CustomEvent("edit-text-request",{detail:{index:t,selectAll:!0}})),250)}}_cardArea(){const t=new Map;for(const e of this._layers){const i=e.entity??e.control?.entity??e.card?.entity,s=i?so(i,this._hass):void 0;s&&t.set(s,(t.get(s)??0)+1)}let e;for(const[i,s]of t)(!e||s>(t.get(e)??0))&&(e=i);return e}_rankedEntities(){const t=this._cardArea(),e=new Set(this._layers.map(t=>t.entity??t.control?.entity).filter(Boolean)),i=i=>(t&&so(i,this._hass)===t?0:2)+(e.has(i)?1:0);return this._entityIds().map((t,e)=>[t,i(t),e]).sort((t,e)=>t[1]-e[1]||t[2]-e[2]).map(([t])=>t)}_remember(t){if("control"!==t&&"adjust"!==t){this._recent=[t,...this._recent.filter(e=>e!==t)].slice(0,4);try{localStorage.setItem("layer-card-recent",JSON.stringify(this._recent))}catch{}}}_renderLayersPanel(){const t=this._layers.length,e=this._selected,i=Ce(this._layers),s=e>=0||this._multi.length>0;return W`
      <div class="panel layers" style=${this.workspace?`height:${this._layersH}px`:""}>
        <div class="panel-title">
          <span>Layers</span>
          <span class="head-actions">
            <button class="add-btn" title="Add a layer" @click=${t=>{const e=t.currentTarget.getBoundingClientRect();this._addAt={top:e.bottom+4,right:window.innerWidth-e.right},this._addMenu=!this._addMenu,this._addMenu&&this.updateComplete.then(()=>this.renderRoot.querySelector(".am-find")?.focus())}}>+ Add ▾</button>
            <button class="icon-btn" ?disabled=${!s} title="Duplicate (Ctrl+D)" @click=${()=>this._duplicateSelection()}>⧉</button>
            <button class="icon-btn" ?disabled=${!s} title="Put the selected layers in a folder" @click=${()=>this._folderSelection()}>📁</button>
            <button class="icon-btn danger" ?disabled=${!s} title="Delete (Del)" @click=${()=>this._delete(e)}>🗑</button>
            ${this._popped("layers")?J:this._popBtn("layers")}
          </span>
        </div>
        ${this._addMenu?this._addMenuItems():J}
        <div class="list">
          ${[...i.top].reverse().map(t=>this._renderRow(t,0,i))}
          ${0===t?W`<div class="muted empty">No layers yet. <button class="link" @click=${()=>this._openGallery()}>✨ Start from a design</button></div>`:J}
        </div>
        ${this._note?W`<div class="muted note">${this._note}</div>`:J}
        ${this._renderArrange()}
      </div>
      ${this.workspace&&!this._popped("layers")?W`<div class="split" title="Drag to give the layers more or less room" @pointerdown=${this._dragSplit}></div>`:J}
    `}_duplicateSelection(){const t=this._selection();if(!t.length)return;const e=[...new Set(t.flatMap(t=>[t,...Le(this._layers,t)]))].sort((t,e)=>t-e),i=new Set(e.map(t=>this._layers[t].id).filter(Boolean)),s=new Set(this._layers.map(t=>t.id).filter(t=>!!t)),o=to(e.map(t=>JSON.parse(JSON.stringify(this._layers[t]))),s).map((t,s)=>{const o=this._layers[e[s]],a=!o.parent||!i.has(o.parent);return a&&(t.name=`${t.name??"Layer"} copy`),a?hs(t):t}),a=e[e.length-1]+1,n=[...this._layers.slice(0,a),...o,...this._layers.slice(a)];this._setLayers(n);const r=o.map((t,e)=>a+e);this._setMulti(r.length>1?r:[]),this._select(r[r.length-1])}_folderSelection(){this._multi.length>=2?this._wrap("folder"):this._selected>=0&&(this._setMulti([this._selected]),this._wrap("folder"))}_thumb(t,e){const i=ne(),s=i.rects[t],o=i.canvas.width,a=i.canvas.height;if(!s||!o||!a)return W`<span class="thumb"></span>`;const n=Math.max(14,Math.min(30,Math.round(40*a/o))),r="string"==typeof e.background&&"default"!==e.background?"transparent"===e.background||"none"===e.background?"transparent":e.background:"var(--card-background-color, #fff)",l="number"==typeof e.rotation?e.rotation:0,c="number"==typeof e.opacity?Math.max(.25,e.opacity):1,d=`left:${s.left/o*100}%;top:${s.top/a*100}%;width:${Math.max(4,s.width/o*100)}%;height:${Math.max(6,s.height/a*100)}%;background:${r};transform:rotate(${l}deg);opacity:${c}`;return W`<span class="thumb" style="width:${40}px;height:${n}px"><span class="thumb-layer" style=${d}></span></span>`}_layerTabs(){const t=this._selected,e=this._layers[t];if(!e)return[];const i=we(ye(e,ne().layout||void 0),ne().scene||void 0);if(i.folder)return[{key:"settings",label:"Folder",body:()=>this._renderFolderSettings(t,i)}];if(i.share)return[{key:"settings",label:"Shared space",body:()=>W`<div class="section"><button class="primary-btn" @click=${()=>this._openModal({kind:"share",index:t})}>⚙ Shared space options…</button>
          <div class="muted">${(Ce(this._layers).kids.get(t)??[]).length} layers share this space.</div></div>
          ${this._renderSettings(t,i)}`}];const s={key:"settings",label:"Layer",body:()=>this._renderSettings(t,i)},o=i.control?{label:"Control",body:()=>this._renderControlEditor(t,i)}:i.video?{label:"Video",body:()=>W`<div class="section">${this._videoFields(i.video,e=>this._patchLayer(t,{video:e}),`v${t}`)}</div>`}:i.picture?{label:"Picture",body:()=>this._renderPictureEditor(t,i)}:i.text?{label:"Text",body:()=>this._renderTextEditor(t,i)}:i.adjust?{label:"Adjustment",body:()=>this._renderAdjustEditor(t,i)}:i.shape?{label:"Shape",body:()=>this._renderShapeEditor(t,i)}:{label:"Card",body:()=>this._renderCardTab(t,i)},a={key:"content",...o};return i.shape||!(i.picture||i.text||i.adjust||i.video||i.control)?[s,a]:[a,s]}_renderLayerPanel(){const t=this._layerTabs();if(!t.length)return this._popped("settings")?W`${J}`:this._renderCardSummary();const e=t.filter(t=>!this._popped(t.key));if(!e.length)return W`${J}`;const i=this._selected,s=this._layers[i],o="shape"===this._panel||"card"===this._panel,a=e.find(t=>"content"===t.key),n=e.find(t=>"settings"===t.key),r=!(!s?.folder&&!s?.share),l=[],c=t=>()=>{this._panel="settings",this._sub=t},d=t=>t?W` <span class="tab-badge">${t}</span>`:J;if(a&&l.push({id:"content",label:a.label,pop:"content",on:o||!n,go:()=>this._panel=s?.card&&!s.shape?"card":"shape",body:a.body}),n)if(r)l.push({id:"layer",label:n.label,pop:"settings",on:!o||!a,go:c("layer"),body:n.body});else{const t=Array.isArray(s?.effects)?s.effects.length:0,e=(s?.visibility?.length??0)+(s?.overrides?.length??0),n=["tap_action","hold_action","double_tap_action"].filter(t=>s?.[t]).length,r=[["layer","Layer"],["effects",W`Effects${d(t)}`]];s?.adjust||r.push(["actions",W`Actions${d(n)}`]),r.push(["when",W`When${d(e)}`]);for(const[t,e]of r)l.push({id:t,label:e,pop:"settings",on:!(o&&a||this._sub!==t),go:c(t),body:()=>this._renderSettings(i,we(ye(s,ne().layout||void 0),ne().scene||void 0),t)})}const h=l.find(t=>t.on)??l[0];return W`<div class="panel settings">
      <div class="tabs">
        ${l.map(t=>W`<button class=${t===h?"active":""} @click=${t.go}>${t.label}</button>`)}
        ${this.workspace?W`<span class="tab-gap"></span>${this._popBtn(h.pop)}`:J}
      </div>
      ${this._multi.length>1?W`<div class="multi-note">Editing ${this._multi.length} layers: changes here go to all of them (names, places and entities stay their own).</div>`:J}
      <div class="tab-body" @change=${this._fanCap} @input=${this._fanCap} @value-changed=${this._fanCap} @click=${this._fanCap}
        @pointerdown=${this._fanCap} @keydown=${this._fanCap}>${h.body()}</div>
    </div>`}_renderCardSummary(){const t=this._config,e=t.design,i=t.layers.length,s=t.movement??(e?.pages&&e.pages>1?"vertical":"static");return W`<div class="panel settings card-summary">
      <div class="sum-title">Card</div>
      <div class="sum-grid">
        <span class="muted">Canvas</span><span>${e?`${e.width} × ${e.height} px`:"Fluid (fills the width)"}</span>
        <span class="muted">Layers</span><span>${i}</span>
        <span class="muted">Movement</span><span>${{static:"Static",vertical:"Vertical scroll",horizontal:"Horizontal scroll",map:"Map style"}[s]??s}</span>
        <span class="muted">Layouts</span><span>${(t.layouts??[]).length?(t.layouts??[]).map(t=>t.name).join(", "):"One for every device"}</span>
      </div>
      <div class="actions">
        <button class="primary-btn" @click=${()=>this._openView("size")}>View settings…</button>
        <button @click=${()=>this._openView("background")}>Background…</button>
      </div>
      <div class="muted small-hint">Select a layer on the canvas or in the list to change it.</div>
    </div>`}_openView(t){this._viewSec=t,this._openModal({kind:"view",index:-1})}_secBody(t,e,i){switch(t){case"position":return W`<div class="section grid2">
          ${this._lengthField(e,i,"x","X")}
          ${this._lengthField(e,i,"y","Y")}
          ${this._lengthField(e,i,"width","Width")}
          ${this._lengthField(e,i,"height","Height")}
        </div>`;case"transform":return i.folder?this._renderTransform(e,i,!0):this._renderTransform(e,i);case"motion":return this._renderMotion(e,i);case"effects":return this._renderEffects(e,i);case"visibility":return W`<details class="section" ?open=${!!i.visibility?.length||this._popped("sec:visibility")||"when"===this._sub}>
          <summary>Visibility conditions ${i.visibility?.length?W`<span class="badge">${i.visibility.length}</span>`:J}</summary>
          <div class="muted">The layer shows only when all of these pass.</div>
          ${this._conditionsEditor(i.visibility??[],t=>this._patchLayer(e,{visibility:t.length?t:void 0}))}
        </details>`;case"overrides":return W`<details class="section" ?open=${!!i.overrides?.length||this._popped("sec:overrides")||"when"===this._sub}>
          <summary>Conditional overrides ${i.overrides?.length?W`<span class="badge">${i.overrides.length}</span>`:J}</summary>
          <div class="muted">When a rule's conditions pass, its settings replace the ones above. For each setting the first matching rule wins.</div>
          ${(i.overrides??[]).map((t,s)=>this._renderOverride(e,i,t,s))}
          <button @click=${()=>this._patchLayer(e,{overrides:[...i.overrides??[],{conditions:[],set:{opacity:.5}}]})}>+ Add override</button>
        </details>`}return W``}_sec(t,e,i){const s=`sec:${t}`;return this.workspace?this._popped(s)?W`<div class="sec-out">↗ ${wo.SECTIONS[t]} is in its own window
        <button @click=${()=>this._dock(s)}>⤡ Pop in</button></div>`:W`<div class="popable">${this._popBtn(s)}${this._secBody(t,e,i)}</div>`:this._secBody(t,e,i)}_popped(t){return this.workspace&&!!this._pops[t]}_savePops(){try{localStorage.setItem("layer-card-pops",JSON.stringify(this._pops))}catch{}}_popBtn(t){return W`<button class="pop-btn" title="Pop out into its own window" @click=${()=>{const e=Object.keys(this._pops).length;this._pops={...this._pops,[t]:{x:Math.max(60,window.innerWidth-900-30*e),y:80+30*e,w:420,h:Math.min(640,window.innerHeight-140)}},this._savePops()}}>⤢</button>`}_dock(t){const e={...this._pops};delete e[t],this._pops=e,this._savePops()}_float(t,e,i){const s=this._pops[t];return W`<div class="float" data-pop=${t} style="left:${s.x}px;top:${s.y}px;width:${s.w}px;height:${s.h}px;z-index:${this._popTop===t?51:50}"
      @pointerdown=${()=>this._popTop!==t&&(this._popTop=t)}
      @pointerup=${t=>{const e=t.currentTarget;e.offsetWidth===s.w&&e.offsetHeight===s.h||(s.w=e.offsetWidth,s.h=e.offsetHeight,this._savePops())}}>
      <div class="float-bar" @pointerdown=${t=>{if(t.target.closest("button"))return;t.preventDefault();const e=t.currentTarget.parentElement,i=t.clientX-s.x,o=t.clientY-s.y,a=t=>{s.x=Math.min(window.innerWidth-80,Math.max(80-s.w,t.clientX-i)),s.y=Math.min(window.innerHeight-30,Math.max(0,t.clientY-o)),e.style.left=`${s.x}px`,e.style.top=`${s.y}px`},n=()=>{window.removeEventListener("pointermove",a),window.removeEventListener("pointerup",n),this._savePops()};window.addEventListener("pointermove",a),window.addEventListener("pointerup",n)}}>
        <span class="float-title">${e}</span>
        <button title="Put it back in the side panel" @click=${()=>this._dock(t)}>⤡ Pop in</button>
      </div>
      <div class="float-body">${i}</div>
    </div>`}_renderFloats(){if(!this.workspace)return[];const t=[];this._pops.layers&&t.push(this._float("layers","Layers",this._renderLayersPanel()));const e=this._layers[this._selected];for(const i of Object.keys(wo.SECTIONS)){const s=`sec:${i}`;if(!this._pops[s])continue;const o=`${wo.SECTIONS[i]}${e?.name?`: ${e.name}`:""}`;t.push(this._float(s,o,e?this._secBody(i,this._selected,we(ye(e,ne().layout||void 0),ne().scene||void 0)):W`<div class="muted">Select a layer on the canvas or in the list.</div>`))}const i=this._layerTabs();for(const e of["content","settings"]){if(!this._pops[e])continue;const s=i.find(t=>t.key===e),o=this._layers[this._selected]?.name;t.push(this._float(e,s?`${s.label}${o?`: ${o}`:""}`:"content"===e?"Layer content":"Layer settings",s?s.body():W`<div class="muted">${i.length?"This layer has nothing here.":"Select a layer on the canvas or in the list."}</div>`))}return t}async _upload(t){const e=this._hass;if(!e?.fetchWithAuth)throw new Error("Uploading needs Home Assistant");const i=new FormData;i.append("file",t);const s=await e.fetchWithAuth("/api/image/upload",{method:"POST",body:i});if(!s.ok)throw new Error(413===s.status?"That picture is too big":`Upload failed (${s.status})`);const{id:o}=await s.json();return`/api/image/serve/${o}/original`}_pictureField(t,e,i,s){const o=t+i;return W`<div class="pic-field">
      <label>${t} <input type="text" .value=${e} placeholder=${i}
        @change=${t=>s(t.target.value.trim())} /></label>
      <label class="upload-btn" title="Upload a picture from this device to Home Assistant">
        ${this._uploading===o?"Uploading…":"⤒ Upload"}
        <input type="file" accept="image/*" hidden @change=${t=>{const e=t.target,i=e.files?.[0];e.value="",i&&(this._uploading=o,this._uploadError=void 0,this.requestUpdate(),this._upload(i).then(t=>s(t)).catch(t=>this._uploadError={key:o,text:t.message}).finally(()=>{this._uploading="",this.requestUpdate()}))}} />
      </label>
      <button class="upload-btn" title="Use a picture from an entity, like album art" @click=${()=>{this._picEntity=this._picEntity?.key===o?void 0:{key:o,entity:/\{\{\s*([\w]+\.[\w]+)/.exec(e)?.[1]??""}}}>◉ From entity</button>
    </div>${this._uploadError?.key===o?W`<div class="upload-error">${this._uploadError.text}</div>`:J}
    ${this._picEntity?.key===o?this._picEntityPicker(e,s):J}
    ${e.includes("{{")?W`<div class="muted">Now: ${hi(e,this._hass)||"(no picture right now)"}</div>`:J}`}_picEntityPicker(t,e){const i=this._picEntity,s=/\{\{\s*[\w]+\.[\w]+\.(\w+)/.exec(t)?.[1]??"",o=Wi(this._hass,i.entity);return W`<div class="pic-entity">
      ${this._entityField("Entity",i.entity,t=>{this._picEntity={...i,entity:t};const s=this._hass?.states?.[t];s&&"entity_picture"in(s.attributes??{})?e(`{{ ${t}.entity_picture }}`):this.requestUpdate()},void 0,"media_player.living_room")}
      <label>Value <select ?disabled=${!i.entity} @change=${t=>{const s=t.target.value;e(`{{ ${i.entity}${s?`.${s}`:""} }}`)}}>
        <option value="" disabled ?selected=${!t.includes("{{")}>Pick the value that holds the picture…</option>
        ${o.map(([e,i])=>W`<option value=${e} ?selected=${t.includes("{{")&&s===e&&""!==e}>${i}</option>`)}
      </select></label>
      <div class="muted">Album art is usually <b>entity_picture</b>. The picture changes when the value does.</div>
    </div>`}_renderControlEditor(t,e){const i=e.control,s=e=>{const s={...i,...e};for(const t of Object.keys(s))void 0!==s[t]&&""!==s[t]||delete s[t];this._patchLayer(t,{control:s})},o=this._hass?.states?.[i.entity],a=ss(i,o,()=>{}),n=i.type,r="toggle"===n?["light","switch","fan","input_boolean","lock","automation","siren","humidifier","media_player","cover","valve","remote","climate","water_heater","vacuum"]:"slider"===n||"knob"===n||"stepper"===n?["light","fan","cover","media_player","climate","water_heater","input_number","number","humidifier","valve"]:"button"===n?["light","switch","fan","cover","media_player","input_boolean","lock","automation","script","scene","button","input_button","siren","humidifier","climate","vacuum"]:"select"===n?["input_select","select","climate","fan","media_player","light","humidifier","water_heater"]:"gauge"===n?["sensor","counter","input_number","number","light","fan","cover","media_player","climate","water_heater"]:["light","fan","cover","media_player","climate","water_heater","input_number","number","switch","input_boolean","lock","automation","script","siren","humidifier"],l=os[n]??[],c="slider"===n||"knob"===n||"stepper"===n||"gauge"===n,d="select"===n?as(i,o,()=>{}):void 0,h=i.action,p=t=>{if(!t)return s({action:void 0});const e={...h??{},...t};for(const t of Object.keys(e))void 0!==e[t]&&""!==e[t]||delete e[t];s({action:e})};return W`<div class="section">
      <div class="grid2">
        <label>Kind <select @change=${t=>s({type:t.target.value,style:void 0})}>
          ${[["slider","Slider"],["knob","Knob (arc)"],["toggle","Toggle"],["button","Button"],["stepper","Stepper (− +)"],["select","Choice"],["gauge","Gauge (shows a value)"]].map(([t,e])=>W`<option value=${t} ?selected=${n===t}>${e}</option>`)}
        </select></label>
        <label>Style <select @change=${t=>{const e=t.target.value;s({style:e===l[0]?.[0]?void 0:e})}}>
          ${l.map(([t,e])=>W`<option value=${t} ?selected=${(i.style??l[0]?.[0])===t}>${e}</option>`)}
        </select></label>
      </div>
      ${this._deviceField(t,i.entity)}
      ${this._entityField("button"===n?"Entity (optional with an action)":"Entity",i.entity,t=>s({entity:t}),r,"gauge"===n?"sensor.lounge_temperature":"select"===n?"input_select.mode":"light.lounge",this._deviceEntities(t))}
      <div class="muted">${{toggle:"Shows things that switch on and off.",slider:"Shows things with a level: brightness, volume, position, temperature.",knob:"Shows things with a level: brightness, volume, position, temperature.",stepper:"Shows things with a level you step up and down.",button:"Shows things you can press, switch or run.",select:"Shows things with a list of choices.",gauge:"Shows things with a reading or level."}[n]??""}</div>
      ${a&&c?W`<div class="muted">${"gauge"===n?"Shows":"Changes"} ${{light:"brightness",fan:"speed",cover:"position",media_player:"volume",climate:"target temperature",water_heater:"temperature",input_number:"the number",number:"the number",sensor:"the reading",counter:"the count"}[i.entity.split(".")[0]]??"on and off"} · now ${Math.round(10*a.value)/10}${a.unit} (${a.min} to ${a.max})</div>`:J}
      ${"select"!==n?W`${this._iconField(i.icon,t=>s({icon:t||void 0}))}
            <label class="check"><input type="checkbox" .checked=${!!i.icon_only}
              @change=${t=>s({icon_only:t.target.checked||void 0})} />
              Icon only (no words or numbers)</label>
            ${i.icon_only&&!i.icon?W`<div class="muted">Pick an icon above to show in their place.</div>`:J}`:J}
      ${"button"===n?W`<div class="grid2">
            <label>Text <input type="text" .value=${i.text??""} placeholder=${o?String(o.attributes?.friendly_name??""):"Goodnight"}
              @change=${t=>s({text:t.target.value})} /></label>
          </div>
          ${this._actionWhere("When tapped",h,t=>s({action:t}))}
          ${"layer-card"===h?.action?this._localActionEditor(h,t=>s({action:t})):Di()&&this._hass?this._haAction("When tapped",h,t=>s({action:t}),"Leave empty for the default: toggle, run the scene or script, or press."):W`<label>When tapped <select @change=${t=>{const e=t.target.value;p("default"===e?void 0:{action:e})}}>
            ${[["default","Default: toggle, run the scene or script, or press"],["toggle","Toggle"],["more-info","Show more info"],["navigate","Go to a view"],["url","Open a web address"],["perform-action","Run an action or script"],["assist","Open Assist"]].map(([t,e])=>W`<option value=${t} ?selected=${(h?.action??"default")===t}>${e}</option>`)}
          </select></label>
          ${"navigate"===h?.action?W`<label>View path <input type="text" placeholder="/lovelace/lights" .value=${h.navigation_path??""} @change=${t=>p({navigation_path:t.target.value.trim()})} /></label>`:J}
          ${"url"===h?.action?W`<label>Web address <input type="text" placeholder="https://…" .value=${h.url_path??""} @change=${t=>p({url_path:t.target.value.trim()})} /></label>`:J}
          ${"perform-action"===h?.action||"call-service"===h?.action?this._actionPicker(h,p,i.entity):J}`}`:J}
      ${"select"===n&&d?W`<div class="muted">Options: ${d.options.length?d.options.join(", "):"none (this kind of entity has nothing to pick)"}</div>
            <label>Only show <input type="text" .value=${(i.options??[]).join(", ")} placeholder="all of them, or a list like heat, cool, off"
              @change=${t=>{const e=t.target.value.split(",").map(t=>t.trim()).filter(Boolean);s({options:e.length?e:void 0})}} /></label>`:J}
      ${"slider"===n||"gauge"===n&&"bar"===(i.style??"bar")?W`<label class="check"><input type="checkbox" .checked=${!!i.vertical} @change=${t=>s({vertical:t.target.checked||void 0})} /> Up and down</label>`:J}
      ${"knob"!==n||["ring","dial"].includes(i.style??"")?J:W`${this._range("Arc starts at",Number(i.start_angle??225),0,360,1,"°",t=>s({start_angle:225===t?void 0:t}))}
            ${this._range("Arc length",Number(i.sweep??270),30,360,1,"°",t=>s({sweep:270===t?void 0:t}))}`}
      ${"slider"===n||"knob"===n||"gauge"===n&&["ring","speedometer"].includes(i.style??"")?this._range("Thickness",Number(i.thickness??("knob"===n?10:"pill"===i.style?40:8)),2,60,1,"px",t=>s({thickness:t})):J}
      ${"slider"===n||"knob"===n||"gauge"===n?W`<label class="check"><input type="checkbox" .checked=${"slider"===n?!!i.label:!1!==i.label}
            @change=${t=>s({label:"slider"===n?t.target.checked||void 0:!!t.target.checked&&void 0})} /> Show the value</label>`:J}
      ${this._colorField("toggle"===n||"button"===n?"On colour":"select"===n?"Picked colour":"Fill colour",i.color,t=>s({color:t}))}
      ${this._colorField("toggle"===n||"button"===n?"Off colour":"select"===n||"stepper"===n?"Background":"Track colour",i.track,t=>s({track:t}))}
      ${"slider"===n||"knob"===n||"toggle"===n?this._colorField("knob"===n&&"dial"===i.style?"Face colour":"Handle colour",i.thumb,t=>s({thumb:t})):J}
      ${c&&o&&("gauge"===n||/^(input_number|number|climate|water_heater)\./.test(i.entity))?W`<div class="grid2">
            <label>Lowest <input type="number" .value=${void 0===i.min?"":String(i.min)} placeholder=${String(a?.min??"")}
              @change=${t=>s({min:""===t.target.value?void 0:Number(t.target.value)})} /></label>
            <label>Highest <input type="number" .value=${void 0===i.max?"":String(i.max)} placeholder=${String(a?.max??"")}
              @change=${t=>s({max:""===t.target.value?void 0:Number(t.target.value)})} /></label>
          </div>`:J}
      ${"stepper"===n?W`<label>Step <input type="number" .value=${void 0===i.step?"":String(i.step)} placeholder=${String(a?.step??1)}
            @change=${t=>s({step:""===t.target.value?void 0:Number(t.target.value)})} /></label>`:J}
      <div class="muted">Drawn by the card, so it matches your design: give it effects, rotate it, or clip a picture to it. It works on the dashboard; while editing, dragging moves the layer.</div>
    </div>`}async _uploadVideo(t){const e=this._hass;if(!e?.fetchWithAuth)throw new Error("Uploading needs Home Assistant");const i=new FormData;i.append("media_content_id","media-source://media_source/local/."),i.append("file",t);const s=await e.fetchWithAuth("/api/media_source/local_source/upload",{method:"POST",body:i});if(!s.ok)throw new Error(401===s.status||403===s.status?"Only admins can upload media":413===s.status?"That video is too big":`Upload failed (${s.status})`);const{media_content_id:o}=await s.json();return o}_videoFields(t,e,i){const s=Xi(t),o=i=>{const s={...t,...i};for(const t of Object.keys(s))void 0!==s[t]&&""!==s[t]||delete s[t];e(s)},a=this._entityIds().filter(t=>t.startsWith("camera."));return W`
      <label>Video from <select @change=${t=>o({source:t.target.value,url:void 0,entity:void 0})}>
        ${[["url","A file or link (mp4, webm)"],["youtube","YouTube"],["camera","A camera in Home Assistant (RTSP too)"],["webrtc","A WebRTC / go2rtc stream"]].map(([t,e])=>W`<option value=${t} ?selected=${s===t}>${e}</option>`)}
      </select></label>
      ${"camera"===s?W`${Ii(this._hass,qi(["camera"]),t.entity||void 0,t=>o({entity:"string"==typeof t?t:void 0}),{label:"Camera",fallback:()=>W`<label>Camera <select @change=${t=>o({entity:t.target.value})}>
              <option value="" ?selected=${!t.entity}>Pick a camera…</option>
              ${a.map(e=>W`<option value=${e} ?selected=${t.entity===e}>${this._hass?.states?.[e]?.attributes?.friendly_name??e}</option>`)}
            </select></label>`})}
            <div class="muted">Uses Home Assistant's own live stream for the camera. RTSP cameras work this way: add them to Home Assistant (or go2rtc) first, since browsers can't play rtsp:// links.</div>`:W`<div class="pic-field">
            <label>${"youtube"===s?"YouTube link":"webrtc"===s?"Stream name or page address":"Video address"}
              <input type="text" .value=${t.url??""} placeholder=${"youtube"===s?"https://youtu.be/…":"webrtc"===s?"driveway, or http://go2rtc:1984/stream.html?src=front":"/local/clip.mp4, https://… or {{ sensor.x.url }}"}
                @change=${t=>o({url:t.target.value.trim()})} /></label>
            ${"url"===s?W`<label class="upload-btn" title="Upload a video into Home Assistant's media (Media → My media)">
                  ${this._uploading===i?"Uploading…":"⤒ Upload"}<input type="file" accept="video/*" hidden @change=${t=>{const e=t.target,s=e.files?.[0];e.value="",s&&(this._uploading=i,this._uploadError=void 0,this.requestUpdate(),this._uploadVideo(s).then(t=>o({source:"url",url:t})).catch(t=>this._uploadError={key:i,text:t.message}).finally(()=>{this._uploading="",this.requestUpdate()}))}} /></label>`:J}
          </div>
          ${this._uploadError?.key===i?W`<div class="upload-error">${this._uploadError.text}</div>`:J}
          ${"url"===s?W`<div class="muted">Transparent webm videos keep their see-through parts. {{ }} values work, like a picture's address.</div>`:J}
          ${"webrtc"===s?W`<div class="muted">A go2rtc stream name (like driveway) plays through the WebRTC Camera card (HACS), straight into the page: the fastest way. A page address plays in a frame.</div>
                ${Gi(t.url??"")?W`<label>Connect with <select @change=${t=>o({mode:t.target.value||void 0})}>
                      ${[["","Best available (WebRTC, then MSE…)"],["webrtc","WebRTC (lowest delay)"],["mse","MSE (steady, light)"],["hls","HLS (works everywhere, slower)"],["mjpeg","MJPEG (pictures)"]].map(([e,i])=>W`<option value=${e} ?selected=${(t.mode??"")===e}>${i}</option>`)}
                    </select></label>`:J}`:J}
          ${"youtube"===s?W`<div class="muted">Plays muted unless Sound is on (browsers only autoplay muted video). YouTube plays in a frame, so effects that need the video's own pixels (green screen) don't apply.</div>`:J}`}
      <div class="grid2">
        ${"url"===s||"youtube"===s?W`<label class="check"><input type="checkbox" .checked=${!1!==t.loop} @change=${t=>o({loop:!!t.target.checked&&void 0})} /> Loop</label>`:J}
        ${"webrtc"!==s||Gi(t.url??"")?W`<label class="check"><input type="checkbox" .checked=${!!t.sound} @change=${t=>o({sound:t.target.checked||void 0})} /> Sound</label>`:J}
        <label class="check"><input type="checkbox" .checked=${!!t.controls} @change=${t=>o({controls:t.target.checked||void 0})} /> Show controls</label>
        ${"camera"===s||"webrtc"===s?W`<label class="check" title="Off: the stream stops 5 seconds after the layer hides and starts again when it shows"><input type="checkbox" .checked=${!!t.keep_streaming}
              @change=${t=>o({keep_streaming:t.target.checked||void 0})} /> Keep streaming while hidden</label>`:J}
        ${"url"===s?W`<label class="check"><input type="checkbox" .checked=${"toggle"===t.tap} @change=${t=>o({tap:t.target.checked?"toggle":void 0})} /> Tap to play or pause</label>`:J}
      </div>
      <div class="grid2">
        <label>Fit <select @change=${t=>o({fit:t.target.value})}>
          ${[["cover","Fill (crop)"],["contain","Whole video"],["stretch","Stretch"]].map(([e,i])=>W`<option value=${e} ?selected=${(t.fit??"cover")===e}>${i}</option>`)}
        </select></label>
        ${"url"===s?W`<label>Speed <select @change=${t=>o({speed:1===Number(t.target.value)?void 0:Number(t.target.value)})}>
              ${[.25,.5,.75,1,1.25,1.5,2].map(e=>W`<option value=${e} ?selected=${(t.speed??1)===e}>${e}×</option>`)}
            </select></label>`:J}
      </div>
      ${"url"===s||"youtube"===s?W`<div class="grid2">
            <label>Start at (s) <input type="number" min="0" step="0.1" .value=${t.start?String(t.start):""} placeholder="0"
              @change=${t=>o({start:Number(t.target.value)||void 0})} /></label>
            <label>Stop at (s) <input type="number" min="0" step="0.1" .value=${t.end?String(t.end):""} placeholder="the end"
              @change=${t=>o({end:Number(t.target.value)||void 0})} /></label>
          </div>`:J}
      ${"url"===s?this._pictureField("Poster (shows before it plays)",t.poster??"","optional",t=>o({poster:t||void 0})):J}
      ${"url"===s||"camera"===s?W`<div class="grid2">
            <label>Green screen <select @change=${e=>{const i=e.target.value;o({chroma:"none"===i?void 0:{...t.chroma??{},color:i}})}}>
              ${[["none","Off"],["green","Remove green"],["blue","Remove blue"],["red","Remove red"]].map(([e,i])=>W`<option value=${e} ?selected=${(t.chroma?.color??"none")===e}>${i}</option>`)}
            </select></label>
            ${t.chroma?.color?this._range("Strength",Number(t.chroma.strength??4),1,12,.5,"",e=>o({chroma:{...t.chroma,strength:e}})):W`<span></span>`}
          </div>`:J}
      <details class="sub" ?open=${!!t.play_when?.length}>
        <summary>Play only when ${t.play_when?.length?W`<span class="badge">${t.play_when.length}</span>`:J}</summary>
        <div class="muted">For example only while the TV is on, or when motion is seen. Otherwise it pauses. Videos also pause while off screen.</div>
        ${this._conditionsEditor(t.play_when??[],t=>o({play_when:t.length?t:void 0}))}
      </details>`}_renderPictureEditor(t,e){const i=e.picture??{url:""},s=e=>this._patchLayer(t,{picture:{...i,...e}});return W`<div class="section">
      ${this._pictureField("Picture",i.url,"/local/logo.png or https://…",t=>s({url:t}))}
      <div class="muted">Transparent PNGs, SVGs and GIFs keep their see-through parts, so shadows, glows and strokes follow the picture's outline.</div>
      ${this._entityField("Fade in with",i.fade_with,t=>s({fade_with:t||void 0}),["light","switch","fan","cover","media_player","input_boolean","binary_sensor"],"always shown (or pick a light)")}
      ${i.fade_with?W`<div class="muted">Light-on photo: take one photo of the room with this light on and one with it off (same spot, same zoom). Use the off photo as the background and this one here. It fades in with the light's brightness.</div>`:J}
      <div class="grid2">
        <label>Fit <select @change=${t=>s({fit:t.target.value})}>
          ${[["contain","Whole picture"],["cover","Fill (crop)"],["stretch","Stretch"]].map(([t,e])=>W`<option value=${t} ?selected=${(i.fit??"contain")===t}>${e}</option>`)}
        </select></label>
        <label>Position <select @change=${t=>s({position:t.target.value})}>
          ${["center","top","bottom","left","right","top left","top right","bottom left","bottom right"].map(t=>W`<option value=${t} ?selected=${(i.position??"center")===t}>${t}</option>`)}
        </select></label>
      </div>
    </div>`}_renderCardTab(t,e){return W`<div class="section">
        <div class="card-type"><b>${e.card?.type}</b></div>
        ${Yi(e)?W`<label class="check"><input type="checkbox" .checked=${!!e.live_in_editor}
                @change=${e=>this._patchLayer(t,{live_in_editor:e.target.checked||void 0})} />
                Keep live video while editing</label>
              <div class="muted">Camera layers show a still snapshot while you edit and pause when off screen, so editing stays smooth.</div>`:J}
        <div class="row">
          <button @click=${()=>this._openModal({kind:"change",index:t})}>⇄ Change card…</button>
          <button title="Edit beside a preview at the layer's size" @click=${()=>this._openModal({kind:"card",index:t})}>✎ Big editor with preview…</button>
        </div>
        ${this._popped("content")?J:W`<div class="muted">Short on room? ⤢ pops this out into its own window.</div>`}
      </div>
      ${this._haReady?W`<div class="section card-inline">${this._renderCardEditor(t,e)}</div>
            <details class="section"><summary>Card YAML</summary>
              ${this._yaml(e.card,e=>e&&"object"==typeof e&&e.type&&this._patchLayer(t,{card:e}))}
            </details>`:W`<div class="section">${this._renderCardEditor(t,e)}</div>`}`}_renderFolderSettings(t,e){const i=zt;return W`<div class="section">
        <label>Folder name <input type="text" .value=${e.name??""}
          @change=${e=>this._patchLayer(t,{name:e.target.value||void 0})} /></label>
        <div class="muted">Everything in the folder gets these settings. An adjustment layer in a folder only changes the folder.</div>
      </div>
      <div class="section">
        ${this._range("Opacity",Number(e.opacity??1),0,1,.01,"",e=>this._patchLayer(t,{opacity:1===e?void 0:e}))}
        <label>Blend mode
          <select @change=${e=>{const i=e.target.value;this._patchLayer(t,{blend_mode:"normal"===i?void 0:i})}}>${i.map(t=>W`<option value=${t} ?selected=${(e.blend_mode??"normal")===t}>${t.replace("-"," ")}</option>`)}</select>
        </label>
      </div>
      ${this._sec("transform",t,e)}
      ${this._sec("motion",t,e)}
      ${this._sec("effects",t,e)}
      <details class="section" ?open=${!!e.visibility?.length}>
        <summary>Visibility conditions ${e.visibility?.length?W`<span class="badge">${e.visibility.length}</span>`:J}</summary>
        <div class="muted">The whole folder shows only when all of these pass.</div>
        ${this._conditionsEditor(e.visibility??[],e=>this._patchLayer(t,{visibility:e.length?e:void 0}))}
      </details>`}_renderTextEditor(t,e){const i=e.text,s=e=>{const s={...i,...e};for(const t of Object.keys(s))void 0!==s[t]&&""!==s[t]||delete s[t];this._patchLayer(t,{text:s})},o=Ms(),a=t=>{const e=t.trim();if(this._styleName=void 0,!e)return;const s={size:Number(i.size??24),weight:Number(i.weight??400),font:i.font,line_height:i.line_height,letter_spacing:i.letter_spacing};Ss(this._hass,{text_styles:{...ks().text_styles??{},[e]:s}}),this._note=`Saved the text style “${e}”: it's on every text layer now.`,this.requestUpdate()},n=(t,e,i)=>W`<span class="seg">${e.map(([e,s,o])=>W`<button class=${t===e?"on":""} title=${o} @click=${()=>i(e)}>${s}</button>`)}</span>`;return W`<div class="section text-tab">
      <div class="style-chips">
        ${Object.entries(o).map(([t,e])=>W`<button class="chip ${(t=>Number(i.size??24)===t.size&&Number(i.weight??400)===t.weight&&(i.font??"")===(t.font??""))(e)?"on":""}" title="${e.size}px, weight ${e.weight}${e.font?`, ${e.font}`:""}"
          @click=${()=>s({size:e.size,weight:e.weight,font:e.font,line_height:e.line_height,letter_spacing:e.letter_spacing})}>${t}</button>`)}
        ${void 0===this._styleName?W`<button class="chip add" title="Save this layer's size, weight and font as a style for every text layer" @click=${()=>this._styleName=""}>＋ Save</button>`:W`<input class="chip-name" placeholder="Style name, Enter saves" .value=${this._styleName}
              @keydown=${t=>{t.stopPropagation(),"Enter"===t.key&&a(t.target.value),"Escape"===t.key&&(t.preventDefault(),this._styleName=void 0)}} @blur=${t=>a(t.target.value)} />`}
      </div>
      <layer-card-rte .content=${i.content??""} .hass=${this._hass} .entityIds=${this._entityIds()}
        .baseFont=${i.font} .baseColor=${i.color}
        @content-changed=${t=>s({content:t.detail})}></layer-card-rte>
      <div class="muted">Select words to format just those. ＋ Value inserts a live value from an entity. The settings below are for the whole layer.</div>
      <div class="typo-grid">
        ${this._fontField("Font",i.font,t=>s({font:t}))}
        <label>Weight <select @change=${t=>s({weight:Number(t.target.value)})}>
          ${[[100,"Thin"],[300,"Light"],[400,"Regular"],[500,"Medium"],[600,"Semibold"],[700,"Bold"],[900,"Black"]].map(([t,e])=>W`<option value=${t} ?selected=${Number(i.weight??400)===t}>${e}</option>`)}</select></label>
        <label>Size (px) <input type="number" min="4" max="600" .value=${String(i.size??24)} @change=${t=>s({size:Math.max(4,Number(t.target.value)||24)})} /></label>
        <label>Line height <input type="number" min="0.6" max="3" step="0.05" .value=${String(i.line_height??1.2)} @change=${t=>s({line_height:Number(t.target.value)||void 0})} /></label>
        <label>Letter spacing (px) <input type="number" min="-5" max="40" step="0.5" .value=${String(i.letter_spacing??0)} @change=${t=>s({letter_spacing:Number(t.target.value)||void 0})} /></label>
        <label>Capitals <select @change=${t=>s({transform:t.target.value||void 0})}>
          ${[["","As typed"],["uppercase","UPPER"],["lowercase","lower"],["capitalize","Each Word"]].map(([t,e])=>W`<option value=${t} ?selected=${(i.transform??"")===t}>${e}</option>`)}</select></label>
      </div>
      ${this._colorField("Colour",i.color,t=>s({color:t}))}
      <div class="align-row">
        <span class="muted">Align</span>
        ${n(i.align??"left",[["left","⯇","Left"],["center","≡","Centre"],["right","⯈","Right"]],t=>s({align:"left"===t?void 0:t}))}
        <span class="muted">In the box</span>
        ${n(i.valign??"top",[["top","⤒","Top"],["middle","↕","Middle"],["bottom","⤓","Bottom"]],t=>s({valign:"top"===t?void 0:t}))}
      </div>
      <div class="grid2">
        <label class="check"><input type="checkbox" .checked=${"shrink"===i.fit} @change=${t=>s({fit:t.target.checked?"shrink":void 0})} />
          Shrink to fit the box</label>
        <label>Padding (px) <input type="number" min="0" max="200" .value=${String(i.padding??0)} @change=${t=>s({padding:Number(t.target.value)||void 0})} /></label>
      </div>
    </div>`}_renderAdjustEditor(t,e){const i=e.adjust,s=zi[i.type],o=e=>this._patchLayer(t,{adjust:{...i,...e}});return W`<div class="section">
      <label>Adjustment <select @change=${t=>{const e=t.target.value;o({type:e,amount:zi[e].amount,color:"colorize"===e?i.color??"#ff9800":void 0})}}>
        ${Object.entries(zi).map(([t,e])=>W`<option value=${t} ?selected=${i.type===t}>${e.label}</option>`)}
      </select></label>
      ${s?this._range("colorize"===i.type?"Strength":"Amount",Number(i.amount??s.amount),s.min,s.max,1,s.unit,t=>o({amount:t})):J}
      ${"colorize"===i.type?this._colorField("Colour",i.color,t=>o({color:t??"#ff9800"})):J}
      <div class="muted">Changes everything under this layer, inside its box. Put it in a folder to change only that folder.</div>
    </div>`}_lengthField(t,e,i,s){const o=e[i];if(Ze(o))return this._bindingEditor(t,i,s,o);const a=o,n="height"===i,r=le(a,"height"===i?"auto":"%"),l=ne(),c="x"===i||"width"===i?l.canvas.width:l.canvas.height,d=l.rects[t],h=d?"x"===i?d.left:"y"===i?d.top:"width"===i?d.width:d.height:0,p="auto"===r?"":void 0===a?"width"===i?"100":"0":String(parseFloat(String(a)));return W`<label class="len">${s}
      <span class="pair">
        <input type="number" step="0.1" .value=${p} ?disabled=${"auto"===r}
          @change=${e=>{const s=e.target.value;if(""===s)return;const o="px"===r?`${s}px`:"string"==typeof a?`${s}%`:Number(s);this._patchLayer(t,{[i]:o})}} />
        <select .value=${r} @change=${e=>{const s=e.target.value;this._patchLayer(t,{[i]:he(a,s,c,h)})}}>
          <option value="%" ?selected=${"%"===r}>%</option>
          <option value="px" ?selected=${"px"===r}>px</option>
          ${n?W`<option value="auto" ?selected=${"auto"===r}>auto</option>`:J}
        </select>
      </span>
      ${this._linkBtn(t,i)}
    </label>`}_renderMotion(t,e){const i=e.animation;return W`<div class="section">
      <div class="grid2">
        <label>Animation
          <select @change=${e=>{const i=e.target.value;this._patchLayer(t,{animation:"none"===i?void 0:{type:i}})}}>
            <option value="none" ?selected=${!i}>None</option>
            ${Object.entries(Ri).map(([t,e])=>W`<option value=${t} ?selected=${i?.type===t}>${e.label}</option>`)}
          </select>
        </label>
        <label>Smooth changes
          <span class="pair"><input type="number" min="0" step="50" .value=${e.transition?String(e.transition):""} placeholder="off"
            @change=${e=>{const i=Number(e.target.value);this._patchLayer(t,{transition:i>0?i:void 0})}} /><span class="muted">ms</span></span>
        </label>
      </div>
      ${i&&Ri[i.type]?this._renderAnimTuning(t,i):J}
      ${i&&Ri[i.type]?W`<details class="sub" ?open=${!!i.when?.length}>
            <summary>Play only when ${i.when?.length?W`<span class="badge">${i.when.length}</span>`:J}</summary>
            <div class="muted">For alerts: shake on motion, ring when the doorbell is pressed, glow while the alarm is armed. Empty means always.</div>
            ${this._conditionsEditor(i.when??[],e=>this._patchLayer(t,{animation:{...i,when:e.length?e:void 0}}))}
          </details>`:J}
    </div>`}_renderAnimTuning(t,e){const i=Ri[e.type],s=i.params??{},o=i=>this._patchLayer(t,{animation:{...e,...i}}),a=t=>Number(e[t]??s[t]),n=t=>t in s,r=["x","y","scale","angle","fade","brightness","glow_size","glow_color","delay","easing","direction","repeat"].some(t=>void 0!==e[t])||void 0!==e.duration,l=Number(e.duration??i.duration);return W`
      ${this._range("Loop length (lower is faster)",l,.1,20,.1,"s",t=>o({duration:t}))}
      ${n("x")?this._range("Sideways distance",a("x"),-100,100,1,"%",t=>o({x:t})):J}
      ${n("y")?this._range("Up/down distance (minus is up)",a("y"),-100,100,1,"%",t=>o({y:t})):J}
      ${n("scale")?this._range("Size at the peak",Math.round(100*a("scale")),10,300,1,"%",t=>o({scale:t/100})):J}
      ${n("angle")?this._range("move"===e.type?"Tilt":"Swing",a("angle"),"move"===e.type?-360:0,"move"===e.type?360:90,1,"°",t=>o({angle:t})):J}
      ${n("fade")?this._range("Faintest opacity",Math.round(100*a("fade")),0,100,1,"%",t=>o({fade:t/100})):J}
      ${n("brightness")?this._range("Brightness at the peak",Math.round(100*a("brightness")),100,400,5,"%",t=>o({brightness:t/100})):J}
      ${n("glow_size")?this._range("Glow size",a("glow_size"),0,60,1,"px",t=>o({glow_size:t})):J}
      ${n("glow_color")?W`<label>Glow colour
            <input type="text" .value=${String(e.glow_color??s.glow_color)} @change=${t=>o({glow_color:t.target.value||void 0})} />
          </label>`:J}
      <div class="grid2">
        <label>Movement feel
          <select @change=${t=>{const e=t.target.value;o({easing:"auto"===e?void 0:e})}}>
            ${Object.entries(ji).map(([t,i])=>W`<option value=${t} ?selected=${(e.easing??"auto")===t}>${i}</option>`)}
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
      ${r?W`<button @click=${()=>this._patchLayer(t,{animation:{type:e.type,...e.when?{when:e.when}:{}}})}>↺ Reset to default</button>`:J}`}_renderShape(t,e){const i=e.mask,s=e=>this._patchLayer(t,{mask:void 0===e?void 0:{...i??{type:"linear"},...e}});return W`<div class="section">
      <div class="grid2">
        <label>Corner radius
          <span class="pair"><input type="number" min="0" .value=${void 0===e.radius?"":String(parseFloat(String(e.radius)))} placeholder="card default"
            @change=${e=>{const i=e.target.value;this._patchLayer(t,{radius:""===i?void 0:Number(i)})}} /><span class="muted">px</span></span>
        </label>
        <label>Blend mode
          <select @change=${e=>{const i=e.target.value;this._patchLayer(t,{blend_mode:"normal"===i?void 0:i})}}>
            ${["normal","multiply","screen","overlay","darken","lighten","color-dodge","color-burn","hard-light","soft-light","difference","exclusion","hue","saturation","color","luminosity"].map(t=>W`<option value=${t} ?selected=${(e.blend_mode??"normal")===t}>${t.replace("-"," ")}</option>`)}
          </select>
        </label>
      </div>
      <label>Mask
        <select @change=${e=>{const o=e.target.value;"none"===o?s(void 0):this._patchLayer(t,{mask:{...i??{},type:o}})}}>
          ${[["none","None"],["linear","Fade in a direction"],["radial","Fade from the centre"],["circle","Circle"],["ellipse","Ellipse"],["image","Picture (uses its transparency)"]].map(([t,e])=>W`<option value=${t} ?selected=${(i?.type??"none")===t}>${e}</option>`)}
        </select>
      </label>
      ${!i||"linear"!==i.type&&"radial"!==i.type?J:W`${"linear"===i.type?this._range("Direction",Number(i.angle??180),0,360,1,"°",t=>s({angle:t})):J}
            ${this._range("Fade starts",Number(i.start??50),0,100,1,"%",t=>s({start:t}))}
            ${this._range("Fade ends",Number(i.end??100),0,100,1,"%",t=>s({end:t}))}
            <label class="check"><input type="checkbox" .checked=${!!i.invert} @change=${t=>s({invert:t.target.checked||void 0})} /> Invert</label>`}
      ${"image"===i?.type?this._pictureField("Mask picture",i.url??"","/local/mask.png",t=>s({url:t||void 0})):J}
    </div>`}_linkBtn(t,e){return W`<button class="link-btn" title="Follow an entity" @click=${i=>{i.preventDefault(),this._patchLayer(t,{[e]:this._defaultBinding(e)})}}>🔗</button>`}_defaultBinding(t){const e=Object.keys(this._hass?.states??{}),i=e.find(t=>t.startsWith("sensor."))??e[0]??"";if("color"===t||"background"===t){const s=e.find(t=>t.startsWith("light.")||t.startsWith("switch."))??i;return{entity:s,map:{on:"#ffc107",off:"color"===t?"#9e9e9e":"rgba(0,0,0,0.3)"}}}return"rotation"===t?{entity:i,min:0,max:100,from:0,to:360}:"opacity"===t?{entity:i,min:0,max:100,from:.2,to:1}:{entity:i,min:0,max:100,from:0,to:100}}_bindingEditor(t,e,i,s){const o=i=>{const o={...s,...i};for(const t of Object.keys(o))void 0!==o[t]&&""!==o[t]||delete o[t];this._patchLayer(t,{[e]:o})},a=s.map?"map":void 0!==s.min&&void 0!==s.max?"range":"raw",n=t=>""===t?void 0:Number(t),r="x"===e||"y"===e||"width"===e||"height"===e,l=this._entityValue(s);return W`<div class="binding">
      <div class="binding-head">
        <b>${i}</b> follows an entity
        <button class="unlink" title="Stop following the entity" @click=${()=>this._patchLayer(t,{[e]:void 0})}>Unlink</button>
      </div>
      ${this._entityField("Entity",s.entity,t=>o({entity:t}))}
      ${Ii(this._hass,{attribute:{entity_id:s.entity}},s.attribute||void 0,t=>o({attribute:"string"==typeof t&&t||void 0}),{label:"Attribute (optional, empty uses the state)",fallback:()=>W`<label>Attribute (optional) <input type="text" .value=${s.attribute??""} placeholder="state"
        @change=${t=>o({attribute:t.target.value.trim()||void 0})} /></label>`})}
      ${void 0!==l?W`<div class="muted">Now: ${l}</div>`:J}
      <label>How
        <select .value=${a} @change=${t=>{const i=t.target.value,s=this._defaultBinding(e);o("range"===i?{map:void 0,min:s.min??0,max:s.max??100,from:s.from??0,to:s.to??100}:"map"===i?{min:void 0,max:void 0,from:void 0,to:void 0,map:s.map??{on:100,off:0}}:{min:void 0,max:void 0,from:void 0,to:void 0,map:void 0})}}>
          <option value="range" ?selected=${"range"===a}>Map a number range</option>
          <option value="map" ?selected=${"map"===a}>Match states</option>
          <option value="raw" ?selected=${"raw"===a}>Use the value as is</option>
        </select>
      </label>
      ${"range"===a?W`<div class="grid2">
            <label>Entity from <input type="number" step="any" .value=${String(s.min??"")} @change=${t=>o({min:n(t.target.value)})} /></label>
            <label>to <input type="number" step="any" .value=${String(s.max??"")} @change=${t=>o({max:n(t.target.value)})} /></label>
            <label>${i} from <input type="number" step="any" .value=${String(s.from??"")} @change=${t=>o({from:n(t.target.value)})} /></label>
            <label>to <input type="number" step="any" .value=${String(s.to??"")} @change=${t=>o({to:n(t.target.value)})} /></label>
          </div>`:J}
      ${"map"===a?W`<label>One per line, state: value (use <i>default</i> for anything else)
            <textarea rows="3" .value=${Object.entries(s.map??{}).map(([t,e])=>`${t}: ${e}`).join("\n")}
              @change=${t=>{const e={};for(const i of t.target.value.split("\n")){const t=i.indexOf(":");if(t<1)continue;const s=i.slice(0,t).trim(),o=i.slice(t+1).trim();e[s]=""!==o&&isFinite(Number(o))&&!r?Number(o):o}o({map:e})}}></textarea></label>`:J}
      ${r&&"map"!==a?W`<label>Unit <select @change=${t=>o({unit:"px"===t.target.value?"px":void 0})}>
            <option value="%" ?selected=${"px"!==s.unit}>%</option><option value="px" ?selected=${"px"===s.unit}>px</option>
          </select></label>`:J}
      <label>While unavailable <input type="text" .value=${String(s.default??"")} placeholder="leave the setting off"
        @change=${t=>{const e=t.target.value.trim();o({default:""===e?void 0:isFinite(Number(e))?Number(e):e})}} /></label>
    </div>`}_entityValue(t){const e=this._hass?.states?.[t.entity];if(!e)return;const i=t.attribute?e.attributes?.[t.attribute]:e.state;return void 0===i?void 0:String(i)}_setEffects(t,e){this._patchLayer(t,{effects:e,shadow:void 0,blur:void 0,backdrop_blur:void 0,tint:void 0})}_renderEffects(t,e){const i=It(e),s=e=>this._setEffects(t,e),o=(t,e)=>s(i.map((i,s)=>s===t?{...i,...e}:i)),a=Object.keys(kt);return W`<div class="section">
      <div class="fx-head">
        <strong>Effects</strong>
        <span class="muted">applied top to bottom</span>
        <button class="add-fx" @click=${()=>this._fxMenu=!this._fxMenu}>+ Add effect</button>
      </div>
      ${this._fxMenu?W`<div class="fx-menu">
            ${a.map(e=>W`<button @click=${()=>{this._fxMenu=!1,this._fxOpen=`${t}:${i.length}`,s([...i,St(e)])}}>${kt[e].label}</button>`)}
          </div>`:J}
      ${0===i.length?W`<div class="muted">No effects yet.</div>`:J}
      ${i.map((a,n)=>{const r=kt[a.type],l=this._fxOpen===`${t}:${n}`;return W`<div
          class="fx ${!1===a.enabled?"off":""}"
          @dragover=${t=>t.preventDefault()}
          @drop=${t=>{t.preventDefault(),t.stopPropagation(),void 0!==this._dragFx&&this._dragFx!==n&&s(pe(i,this._dragFx,n)),this._dragFx=void 0}}
        >
          <div class="fx-row">
            <span class="grip" title="Drag to reorder" draggable="true"
              @dragstart=${t=>{t.stopPropagation(),this._dragFx=n}}>⋮⋮</span>
            <button class="icon" title=${!1===a.enabled?"Show effect":"Hide effect"}
              @click=${()=>o(n,{enabled:!1===a.enabled&&void 0})}>${!1===a.enabled?"◌":"◉"}</button>
            <span class="name fx-name" @click=${()=>this._fxOpen=l?void 0:`${t}:${n}`}>${l?"▾":"▸"} ${r?.label??a.type}</span>
            <button class="icon" title="Move up" ?disabled=${0===n} @click=${()=>s(pe(i,n,n-1))}>↑</button>
            <button class="icon" title="Move down" ?disabled=${n===i.length-1} @click=${()=>s(pe(i,n,n+1))}>↓</button>
            <button class="icon danger" title="Remove effect" @click=${()=>s(i.filter((t,e)=>e!==n))}>✕</button>
          </div>
          ${l&&r?W`<div class="fx-params">${"gradient_overlay"===a.type?this._gradientEditor(Mt(a),t=>o(n,{gradient:t})):J}
                ${"dominant_color"===a.type?W`<div class="muted">Fills the layer with the strongest colour of the picture it shows (album art, a picture, a camera still), like a music player tinted by the album cover. It follows the picture as it changes.</div>`:J}
                ${r.params.map(t=>this._fxParam(a,t,e=>o(n,{[t.key]:e})))}
                ${Ct.has(a.type)||Lt.has(a.type)&&(e.shape||e.text||e.picture||e.control)?W`<label>Blend mode <select @change=${t=>{const e=t.target.value;o(n,{blend:"normal"===e?void 0:e})}}>${zt.map(t=>W`<option value=${t} ?selected=${(a.blend??"normal")===t}>${t.replace("-"," ")}</option>`)}</select></label>`:J}</div>`:J}
        </div>`})}
    </div>`}_fxParam(t,e,i){const s=Et(t,e.key);if("color"===e.kind)return this._colorField(e.label,String(s),t=>i(t??e.default));const o="px"===e.kind?"px":"percent"===e.kind?"%":"angle"===e.kind?"°":"";return this._range(e.label,Number(s),e.min??0,e.max??100,e.step??1,o,t=>i(t))}_colorField(t,e,i){const s=e&&/^#[0-9a-f]{6}$/i.test(e)?e:"#000000",o=window.EyeDropper;return W`<label>${t}
      <span class="pair">
        <input type="color" .value=${s} @input=${t=>i(t.target.value)} />
        ${o?W`<button title="Pick a colour from the screen" @click=${async t=>{t.preventDefault();try{const t=await(new o).open();i(t.sRGBHex)}catch{}}}>Dropper</button>`:J}
        <input type="text" placeholder="none" .value=${e??""}
          @change=${t=>i(t.target.value||void 0)} />
        <button ?disabled=${!e} @click=${t=>{t.preventDefault(),i(void 0)}}>Clear</button>
      </span>
    </label>`}_range(t,e,i,s,o,a,n){return W`<label class="range">${t}
      <span class="pair">
        <input type="range" min=${i} max=${s} step=${o} .value=${String(e)}
          @input=${t=>n(Number(t.target.value))} />
        <input type="number" class="small" min=${i} max=${s} step=${o} .value=${String(e)}
          @change=${t=>n(Number(t.target.value))} />
        <span class="muted">${a}</span>
      </span>
    </label>`}_renderSettings(t,e,i="all"){if("effects"===i)return W`${this._sec("effects",t,e)}${this._renderStyles(t,e)}`;if("actions"===i)return e.adjust?W``:this._renderActions(t,e,!0);if("when"===i)return W`${this._sec("visibility",t,e)}${this._sec("overrides",t,e)}`;const s="string"==typeof e.background?e.background:"default",o=e.background_video?"video":e.background_image?"picture":e.background_gradient?"gradient":"default"===s||"transparent"===s?s:"custom";return W`
      <div class="section">
        <label>Name <input type="text" .value=${e.name??""}
          @change=${e=>this._patchLayer(t,{name:e.target.value||void 0})} /></label>
        ${this._parentSelect(t,e)}
        ${this._clipField(t,e)}
        ${e.group?W`<label>Group <input type="text" .value=${e.group} @change=${t=>{const i=t.target.value.trim(),s=e.group;this._setLayers(this._layers.map(t=>t.group===s?xo({...t,group:i||void 0}):t))}} /></label>`:J}
      </div>
      ${ne().scene?W`<div class="layout-note">Editing the <b>${this._config?.scenes?.find(t=>t.id===ne().scene)?.name??ne().scene}</b> scene: position, size, rotation, opacity, colour and hiding apply to it only.
            <button class="link" @click=${()=>this._setScene("")}>Back to base</button></div>`:J}
      ${ne().layout?W`<div class="layout-note">Editing the <b>${this._config?.layouts?.find(t=>t.id===ne().layout)?.name??ne().layout}</b> layout: position, size, rotation and hiding apply to it only.</div>`:J}
      ${this._sec("position",t,e)}
      <div class="section">
        ${Ze(e.rotation)?this._bindingEditor(t,"rotation","Rotation",e.rotation):W`<div class="with-link">${this._range("Rotation",Number(e.rotation??0),-180,180,1,"°",e=>this._patchLayer(t,{rotation:e||void 0}))}${this._linkBtn(t,"rotation")}</div>`}
        ${Ze(e.opacity)?this._bindingEditor(t,"opacity","Opacity",e.opacity):W`<div class="with-link">${this._range("Opacity",Number(e.opacity??1),0,1,.01,"",e=>this._patchLayer(t,{opacity:1===e?void 0:e}))}${this._linkBtn(t,"opacity")}</div>`}
      </div>
      <div class="section">
        ${Ze(e.background)?this._bindingEditor(t,"background","Background",e.background):W`
        <div class="with-link"><div><label>Background
          <select @change=${e=>{const i=e.target.value,s={background_gradient:void 0,background_image:void 0,background_video:void 0};"video"===i?this._patchLayer(t,{...s,background:void 0,background_video:{source:"url",url:"",fit:"cover"}}):"gradient"===i?this._patchLayer(t,{...s,background:void 0,background_gradient:{type:"linear",angle:180,colors:["#3b6ee8","#141e30"]}}):"picture"===i?this._patchLayer(t,{...s,background:void 0,background_image:{url:"",fit:"cover"}}):this._patchLayer(t,{...s,background:"custom"===i?"rgba(0,0,0,0.3)":"default"===i?void 0:i})}}>
            ${[["default","Card default"],["transparent","Transparent"],["custom","Colour"],["gradient","Gradient"],["picture","Picture"],["video","Video"]].map(([t,e])=>W`<option value=${t} ?selected=${o===t}>${e}</option>`)}
          </select>
        </label>
        ${"video"===o&&e.background_video?this._videoFields(e.background_video,e=>this._patchLayer(t,{background_video:e}),`bg${t}`):J}
        ${"gradient"===o&&e.background_gradient?this._gradientEditor(e.background_gradient,e=>this._patchLayer(t,{background_gradient:e})):J}
        ${"picture"===o&&e.background_image?W`${this._pictureField("Picture",e.background_image.url,"/local/photo.jpg or https://…",i=>this._patchLayer(t,{background_image:{...e.background_image,url:i}}))}
              <div class="grid2">
                <label>Fit <select @change=${i=>this._patchLayer(t,{background_image:{...e.background_image,fit:i.target.value}})}>
                  ${[["cover","Fill (crop)"],["contain","Fit inside"],["stretch","Stretch"],["tile","Tile"]].map(([t,i])=>W`<option value=${t} ?selected=${(e.background_image.fit??"cover")===t}>${i}</option>`)}
                </select></label>
                <label>Position <select @change=${i=>this._patchLayer(t,{background_image:{...e.background_image,position:i.target.value}})}>
                  ${["center","top","bottom","left","right","top left","top right","bottom left","bottom right"].map(t=>W`<option value=${t} ?selected=${(e.background_image.position??"center")===t}>${t}</option>`)}
                </select></label>
              </div>
              ${this._refreshField(e.background_image,e=>this._patchLayer(t,{background_image:e}))}`:J}
        ${"transparent"!==o?this._range("Background opacity",Number(e.background_opacity??1),0,1,.01,"",e=>this._patchLayer(t,{background_opacity:e>=1?void 0:e})):J}
        ${"custom"===o?W`<label>Colour <span class="pair">
              <input type="color" .value=${/^#[0-9a-f]{6}$/i.test(s)?s:"#000000"}
                @input=${e=>this._patchLayer(t,{background:e.target.value})} />
              <input type="text" .value=${s} @change=${e=>this._patchLayer(t,{background:e.target.value})} />
            </span></label>`:J}</div>
        ${this._linkBtn(t,"background")}</div>`}
      </div>
      ${e.shape||e.picture||e.video||e.control||e.adjust?J:W`<div class="section">
        ${Ze(e.color)?this._bindingEditor(t,"color","Text and icon colour",e.color):W`<div class="with-link">${this._colorField("Text and icon colour",e.color,e=>this._patchLayer(t,{color:e}))}${this._linkBtn(t,"color")}</div>`}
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
        ${!0===e.auto_color?W`<div class="muted">Uses the colours, gradients and pictures of the layers under this one (pictures only when their server allows it).</div>`:J}
        ${"difference"===e.auto_color?W`<div class="muted">Makes the whole layer invert against the layers under it. Best for text layers.</div>`:J}
      </div>`}
      ${e.card||e.control?W`<div class="section grid2">
            ${this._fontField("Font",e.font,e=>this._patchLayer(t,{font:e}))}
            ${e.card?W`<label>Text size <select @change=${e=>{const i=Number(e.target.value);this._patchLayer(t,{font_scale:1===i?void 0:i})}}>
                  ${[.75,.85,1,1.15,1.3,1.5,2].map(t=>W`<option value=${t} ?selected=${(e.font_scale??1)===t}>${Math.round(100*t)}%</option>`)}</select></label>`:J}
          </div>`:J}
      ${this._entityList()}
      ${this._renderShape(t,e)}
      ${this._sec("transform",t,e)}
      ${this._sec("motion",t,e)}
      ${(t=>"all"===i||i===t)("effects")&&"all"===i?W`${this._sec("effects",t,e)}${this._renderStyles(t,e)}`:J}
      <div class="section">
        <label class="check"><input type="checkbox" .checked=${!1!==e.interactive}
          @change=${e=>this._patchLayer(t,{interactive:!!e.target.checked&&void 0})} />
          Taps reach this layer (untick to let taps pass through)</label>
        ${e.folder?J:W`<label class="check" title="On a scrolling page (＋ Add page under the canvas), this layer stays put on screen while the rest scrolls"><input type="checkbox" .checked=${!!e.pinned}
              @change=${e=>this._patchLayer(t,{pinned:e.target.checked||void 0})} />
              📌 Pin to screen (stays put while the page scrolls)</label>`}
        ${e.card?W`<label>When the card is bigger than the layer
              <select @change=${e=>{const i=e.target.value;this._patchLayer(t,{overflow:"visible"===i?void 0:i})}}>
                ${[["visible","Let it spill out"],["scroll","Scroll inside the layer"],["clip","Cut it off"]].map(([t,i])=>W`<option value=${t} ?selected=${(e.overflow??"visible")===t}>${i}</option>`)}
              </select></label>`:J}
      </div>
      ${e.adjust||"all"!==i?J:this._renderActions(t,e)}
      ${"all"===i?W`${this._sec("visibility",t,e)}${this._sec("overrides",t,e)}`:J}
      <details class="section">
        <summary>Advanced</summary>
        <label>Extra CSS <input type="text" placeholder="e.g. mix-blend-mode: screen" .value=${e.css??""}
          @change=${e=>this._patchLayer(t,{css:e.target.value||void 0})} /></label>
      </details>
    `}_clipBase(t){const e=this._layers[t];if(!e||e.folder||e.share||e.adjust)return-1;for(let i=t-1;i>=0;i--){const t=this._layers[i];if(t?.parent===e.parent&&!t.clip_to_below)return t.folder||t.share||t.adjust?-1:i}return-1}_toggleClip(t){const e=this._layers[t];e&&(e.clip_to_below?this._patchLayer(t,{clip_to_below:void 0}):this._clipBase(t)>=0&&this._patchLayer(t,{clip_to_below:!0}))}_clipField(t,e){const i=this._clipBase(t),s=this._layers[i];if(!s&&!e.clip_to_below)return W``;const o=!(!s||!(s.shape||s.text||s.picture));return W`<label class="check" title="Like Photoshop's clipping mask: a picture, video or gradient only inside a shape, text or picture">
        <input type="checkbox" .checked=${!!e.clip_to_below} @change=${e=>this._patchLayer(t,{clip_to_below:e.target.checked||void 0})} />
        Clip to the layer below${s?W` (<b>${s.name??"layer"}</b>)`:J}</label>
      ${e.clip_to_below&&!o?W`<div class="muted">Clipping works when the layer below is a shape, text or picture.</div>`:J}`}_parentSelect(t,e){const i=this._layers,s=new Set(Le(i,t)),o=i.map((t,e)=>({x:t,j:e})).filter(({x:i,j:o})=>o!==t&&i.id&&(i.folder||i.share&&!e.share)&&!s.has(o));return o.length||e.parent?W`<label>In folder or shared space
      <select @change=${e=>this._setParent(t,e.target.value)}>
        <option value="" ?selected=${!e.parent}>None (top level)</option>
        ${o.map(({x:t})=>W`<option value=${t.id} ?selected=${e.parent===t.id}>${t.folder?"📁":"▦"} ${t.name??t.id}</option>`)}
      </select>
    </label>`:W``}_refreshField(t,e){return W`<label>Load a new picture every
      <span class="pair"><input type="number" min="0" step="1" class="small" placeholder="off" .value=${t.refresh?String(t.refresh):""}
        @change=${i=>{const s=Number(i.target.value);e({...t,refresh:s>0?s:void 0})}} /><span class="muted">minutes (for changing or random pictures; fades to the new one)</span></span>
    </label>`}_renderTransform(t,e,i=!1){const s=e.crop??{},o=!!e.warp?.some(t=>Number(t)),a=(e,i)=>{const o={...s,[e]:i||void 0};for(const t of Object.keys(o))o[t]||delete o[t];this._patchLayer(t,{crop:Object.keys(o).length?o:void 0})},n=t=>{const e=ne();e.mode=e.mode===t?"move":t,re("state"),this.requestUpdate()};return i?W`<details class="section" ?open=${!!(e.rotation||e.skew_x||e.skew_y||o)}>
        <summary>Transform</summary>
        <div class="muted">Turns, slants and adds perspective to everything in the folder as one, around the area its layers fill.</div>
        <div class="row">
          <button class=${"transform"===ne().mode?"active-btn":""} @click=${()=>n("transform")}>⬚ Free Transform on canvas (T)</button>
        </div>
        ${this._range("Rotation",Number(e.rotation??0),-180,180,1,"°",e=>this._patchLayer(t,{rotation:e||void 0}))}
        ${this._range("Slant across",Number(e.skew_x??0),-70,70,.5,"°",e=>this._patchLayer(t,{skew_x:e||void 0}))}
        ${this._range("Slant down",Number(e.skew_y??0),-70,70,.5,"°",e=>this._patchLayer(t,{skew_y:e||void 0}))}
        <div class="row">
          <span class="muted">Perspective: ${o?"set (drag the corners in Free Transform)":"drag the corners in Free Transform"}</span>
          ${o?W`<button @click=${()=>this._patchLayer(t,{warp:void 0})}>Reset perspective</button>`:J}
        </div>
      </details>`:W`<details class="section" ?open=${!!(e.skew_x||e.skew_y||o||e.crop)}>
      <summary>Transform and crop</summary>
      <div class="row">
        <button class=${"transform"===ne().mode?"active-btn":""} @click=${()=>n("transform")}>⬚ Free Transform on canvas (T)</button>
        <button class=${"crop"===ne().mode?"active-btn":""} @click=${()=>n("crop")}>⛶ Crop on canvas (C)</button>
      </div>
      ${this._range("Slant across",Number(e.skew_x??0),-70,70,.5,"°",e=>this._patchLayer(t,{skew_x:e||void 0}))}
      ${this._range("Slant down",Number(e.skew_y??0),-70,70,.5,"°",e=>this._patchLayer(t,{skew_y:e||void 0}))}
      <div class="row">
        <span class="muted">Perspective: ${o?"set (drag the corners in Free Transform)":"drag the corners in Free Transform"}</span>
        ${o?W`<button @click=${()=>this._patchLayer(t,{warp:void 0})}>Reset perspective</button>`:J}
      </div>
      <div class="muted">Crop (% hidden from each edge)</div>
      <div class="grid2 crop-grid">
        ${["top","right","bottom","left"].map(t=>W`<label>${t[0].toUpperCase()+t.slice(1)} <span class="pair"><input type="number" min="0" max="99" step="0.5" .value=${String(s[t]??0)}
            @change=${e=>a(t,Number(e.target.value))} /><span class="muted">%</span></span></label>`)}
      </div>
    </details>`}_actionOptions(){const t=this._hass?.services??{},e=[],i=this._hass?.states??{};for(const t of Object.keys(i).filter(t=>t.startsWith("script.")).sort())e.push({id:t,name:`Script: ${String(i[t].attributes?.friendly_name??t)}`});for(const[s,o]of Object.entries(t).sort(([t],[e])=>t.localeCompare(e)))for(const[t,a]of Object.entries(o).sort(([t],[e])=>t.localeCompare(e))){const o=`${s}.${t}`;"script"===s&&i[o]||e.push({id:o,name:a?.name||t.replace(/_/g," ")})}return e}_actionPicker(t,e,i){const s=String(t.perform_action??t.service??""),o=this._actionOptions(),a=this._hass?.services??{},[n,r]=s.split("."),l=Object.entries(n&&r&&a[n]?.[r]?.fields||{}).filter(([t])=>!t.startsWith("advanced")),c=t.target?.entity_id,d=Array.isArray(c)?c.join(", "):c??"",h=n&&r?a[n]?.[r]:void 0,p=!!n&&(h?"target"in h:"script"!==n&&"scene"!==n),u=i?.includes(".")?i.split(".")[0]:"",g=u?Object.entries(a[u]??{}).sort(([t],[e])=>t.localeCompare(e)):[],m=i?String(this._hass?.states?.[i]?.attributes?.friendly_name??i):"",f=d===i||!d&&s.startsWith(`${u}.`);return W`${g.length?W`<label>Actions for ${m}
            <select @change=${t=>{const s=t.target.value;s&&e({action:"perform-action",perform_action:s,service:void 0,target:s===i?void 0:{entity_id:i}})}}>
              <option value="" ?selected=${!f||!s.startsWith(`${u}.`)}>Pick one…</option>
              ${g.map(([t,e])=>W`<option value=${`${u}.${t}`} ?selected=${f&&s===`${u}.${t}`}>${e?.name||t.replace(/_/g," ")}</option>`)}
            </select>
          </label>
          <div class="muted">Or pick any action below.</div>`:J}
      <label>Action
        <select @change=${t=>{const i=t.target.value;e({action:"perform-action",perform_action:i||void 0,service:void 0,...i.startsWith("script.")||i.startsWith("scene.")?{target:void 0}:{}})}}>
          <option value="" ?selected=${!s}>Pick an action…</option>
          ${s&&!o.some(t=>t.id===s)?W`<option value=${s} selected>${s}</option>`:J}
          ${o.map(t=>W`<option value=${t.id} ?selected=${t.id===s}>${t.name} (${t.id})</option>`)}
        </select>
      </label>
      <label>Or type it <input type="text" list="lc-actions" placeholder="script.goodnight or light.turn_on" .value=${s}
        @change=${t=>e({action:"perform-action",perform_action:t.target.value.trim()||void 0,service:void 0})} /></label>
      <datalist id="lc-actions">${o.map(t=>W`<option value=${t.id}>${t.name}</option>`)}</datalist>
      ${p?W`<label>On <input type="text" list="lc-entities" placeholder=${`e.g. ${n}.kitchen (comma for several)`} .value=${d}
            @change=${t=>{const i=t.target.value.split(",").map(t=>t.trim()).filter(Boolean);e({target:i.length?{entity_id:1===i.length?i[0]:i}:void 0})}} /></label>`:J}
      ${l.length?W`<div class="muted">It takes: ${l.map(([t,e],i)=>W`${i?", ":""}<b>${t}</b>${e?.required?" (needed)":""}`)}</div>`:J}
      <div class="muted">Data (YAML), optional</div>
      ${this._yaml(t.data??{},t=>e({data:t&&"object"==typeof t&&Object.keys(t).length?t:void 0}))}`}_renderActions(t,e,i=!1){const s=[["tap_action","Tap"],["hold_action","Hold"],["double_tap_action","Double tap"]],o=[["none","Nothing (the card's own)"],["toggle","Toggle"],["more-info","Show more info"],["navigate","Go to a view"],["url","Open a web address"],["perform-action","Run an action or script"],["assist","Open Assist"]],a=s.some(([t])=>e[t]&&"none"!==e[t].action),n=e.entity??e.card?.entity??"";return W`<details class="section" ?open=${a||i}>
      <summary>Tap actions ${a?W`<span class="badge">on</span>`:J}</summary>
      <div class="muted">Make this layer a button. When set, these take over from the card's own taps.</div>
      ${this._entityField("Entity",n,e=>this._patchLayer(t,{entity:e||void 0}),void 0,"e.g. light.kitchen")}
      ${s.map(([i,s])=>{const a=e[i],r=e=>this._patchLayer(t,{[i]:e}),l=this._actionWhere(s,a,r);if("layer-card"===a?.action)return W`<div class="action-row">${l}${this._localActionEditor(a,r)}</div>`;if(Di()&&this._hass)return W`<div class="action-row">${l}${this._haAction(s,a,r)}</div>`;const c=e=>{if(!e)return this._patchLayer(t,{[i]:void 0});const s={...a??{action:"none"},...e};for(const t of Object.keys(s))void 0!==s[t]&&""!==s[t]||delete s[t];this._patchLayer(t,{[i]:s})};return W`<div class="action-row">${l}
          <label>${s}
            <select @change=${t=>{const e=t.target.value;c("none"===e?void 0:{action:e})}}>${o.map(([t,e])=>W`<option value=${t} ?selected=${(a?.action??"none")===t}>${e}</option>`)}</select>
          </label>
          ${"navigate"===a?.action?W`<label>View path <input type="text" placeholder="/lovelace/lights" .value=${a.navigation_path??""}
                @change=${t=>c({navigation_path:t.target.value.trim()})} /></label>`:J}
          ${"url"===a?.action?W`<label>Web address <input type="text" placeholder="https://…" .value=${a.url_path??""}
                @change=${t=>c({url_path:t.target.value.trim()})} /></label>`:J}
          ${"perform-action"===a?.action||"call-service"===a?.action?this._actionPicker(a,c,n||void 0):J}
        </div>`})}
    </details>`}_setScene(t){ne().scene=t,re("state"),this.requestUpdate()}_renderScenes(){const t=this._config,e=t.scenes??[],i=ne().scene,s=t.magic_move??{},o=t=>this._patchCard({scenes:t.length?t:void 0}),a=e.find(t=>t.id===i),n=t=>{let i=e.length+1,s=`scene${i}`;for(;e.some(t=>t.id===s);)s="scene"+ ++i;o([...e,{id:s,name:t}]),this._setScene(s)};return W`<div class="vsec scenes">
      <div class="muted">A scene is another arrangement of the same layers: day and night, movie mode, someone arriving. Pick a scene and move, resize,
        recolour, fade or hide layers; when the scene changes on the dashboard, every layer glides to its new place.</div>
      <div class="scene-list">
        <button class="choice ${i?"":"on"}" @click=${()=>this._setScene("")}>Base</button>
        ${e.map(t=>W`<button class="choice ${i===t.id?"on":""}" @click=${()=>this._setScene(t.id)}>${t.name??t.id}</button>`)}
        <button @click=${()=>n(e.length?`Scene ${e.length+1}`:"Night")}>＋ Add scene</button>
      </div>
      ${e.length?W`<div class="muted">Click between scenes to watch the move on the canvas.</div>`:J}
      ${a?W`<label>Name <input type="text" .value=${a.name??""} @change=${t=>o(e.map(e=>e.id===a.id?{...e,name:t.target.value||void 0}:e))} /></label>
            <div class="vsub">Shows by itself when</div>
            <div class="muted">Leave empty to show it only from a tap: give a layer the action “In this card › Switch scene”.</div>
            ${this._conditionsEditor(a.when??[],t=>o(e.map(e=>e.id===a.id?xo({...e,when:t.length?t:void 0}):e)))}
            <div class="actions">
              <button @click=${()=>{this._setLayers(this._layers.map(t=>{if(!t.scenes?.[a.id])return t;const e={...t.scenes};return delete e[a.id],xo({...t,scenes:Object.keys(e).length?e:void 0})}))}}>Reset to base</button>
              <button class="danger" @click=${()=>{o(e.filter(t=>t.id!==a.id)),this._setLayers(this._layers.map(t=>{if(!t.scenes?.[a.id])return t;const e={...t.scenes};return delete e[a.id],xo({...t,scenes:Object.keys(e).length?e:void 0})})),this._setScene("")}}>Remove scene</button>
            </div>`:J}
      ${e.length?W`<div class="vsub">The move</div>
            <div class="scene-move">
              <label>Time <input type="number" min="0" max="5000" step="50" .value=${String(s.duration??700)}
                @change=${t=>this._patchCard({magic_move:xo({...s,duration:Number(t.target.value)})})} /> ms</label>
              <label>Feel <select @change=${t=>this._patchCard({magic_move:xo({...s,easing:t.target.value||void 0})})}>
                ${[["","Smooth (default)"],["ease-in-out","Ease in and out"],["linear","Steady"],["cubic-bezier(.34,1.56,.64,1)","Spring"],["cubic-bezier(.7,0,.3,1)","Snappy"]].map(([t,e])=>W`<option value=${t} ?selected=${(s.easing??"")===t}>${e}</option>`)}</select></label>
              <label>One after another <input type="number" min="0" max="500" step="10" .value=${String(s.stagger??0)}
                @change=${t=>this._patchCard({magic_move:xo({...s,stagger:Number(t.target.value)||void 0})})} /> ms apart</label>
            </div>`:J}
    </div>`}_renderLayouts(){const t=this._config,e=t.layouts??[],i=ne().layout,s=t=>{ne().layout=t,re("state"),this.requestUpdate()},o=t=>this._patchCard({layouts:t.length?t:void 0}),a=[["phone","Phone","(max-width: 600px)"],["tablet","Tablet","(min-width: 601px) and (max-width: 1100px)"],["portrait","Portrait screens","(orientation: portrait)"],["wide","Wide screens","(min-width: 1101px)"]],n=e.find(t=>t.id===i);return W`<div class="row layouts-row">
        <label class="inline">Device layout
          <select @change=${t=>{const i=t.target.value;if(i.startsWith("+")){const t=a.find(t=>t[0]===i.slice(1));let n=t[0],r=2;for(;e.some(t=>t.id===n);)n=`${t[0]}${r++}`;o([...e,{id:n,name:t[1],media:t[2]}]),s(n)}else s(i)}}>
            <option value="" ?selected=${!i}>Default</option>
            ${e.map(t=>W`<option value=${t.id} ?selected=${i===t.id}>${t.name??t.id}</option>`)}
            <optgroup label="Add a layout">
              ${a.map(([t,e])=>W`<option value=${`+${t}`}>+ ${e}</option>`)}
            </optgroup>
          </select>
        </label>
        ${n?W`<label class="inline">Used when <input type="text" .value=${n.media??""} title="A CSS media query"
                @change=${t=>o(e.map(e=>e.id===n.id?{...e,media:t.target.value.trim()||void 0}:e))} /></label>
              ${t.design?W`<label class="inline">Canvas <input type="number" class="small" min="100" .value=${String(n.design?.width??t.design.width)}
                      @change=${i=>o(e.map(e=>e.id===n.id?{...e,design:{...e.design??t.design,width:Number(i.target.value)||t.design.width}}:e))} />
                    × <input type="number" class="small" min="100" .value=${String(n.design?.height??t.design.height)}
                      @change=${i=>o(e.map(e=>e.id===n.id?{...e,design:{...e.design??t.design,height:Number(i.target.value)||t.design.height}}:e))} /> px</label>`:J}
              <button class="danger" @click=${()=>{o(e.filter(t=>t.id!==n.id)),this._setLayers(this._layers.map(t=>{if(!t.layouts?.[n.id])return t;const e={...t.layouts};return delete e[n.id],xo({...t,layouts:Object.keys(e).length?e:void 0})})),s("")}}>Remove layout</button>`:W`<span class="muted">${e.length?"Pick a layout to move and resize layers for it.":"Add phone or tablet layouts: one card, laid out per device."}</span>`}
      </div>`}_renderMenu(){const t=this._menu,e=t.index,i=this._layers[e],s=this._selection(),o=()=>this._menu=void 0,a=(t,e,i=!1)=>W`<button ?disabled=${i} @click=${()=>{o(),e()}}>${t}</button>`,n=t=>{ne().mode=t,re("state")},r=this._layers.length,l=Math.min(t.x,window.innerWidth-230),c=t.y>window.innerHeight/2?`bottom:${Math.max(4,window.innerHeight-t.y)}px`:`top:${Math.max(4,t.y)}px`;return W`<div class="menu-back" @pointerdown=${o} @contextmenu=${t=>{t.preventDefault(),o()}}></div>
      <div class="ctx-menu" style="left:${l}px;${c}">
        ${(t.under?.length??0)>1?W`<div class="ctx-title">Layers here</div>
              ${t.under.map(t=>W`<button class=${t===this._selected?"on":""} @click=${()=>{o(),this._setMulti([]),this._select(t)}}>
                ${t===this._selected?"● ":""}${this._layers[t]?.name??this._layers[t]?.card?.type??"Layer"}</button>`)}
              <hr />`:J}
        ${i?W`<div class="ctx-title">${i.name??i.card?.type??"Layer"}${s.length>1?" + "+(s.length-1):""}</div>
              ${i.card?a("Edit card…",()=>this._openModal({kind:"card",index:e})):J}
              ${i.card?a("Change card…",()=>this._openModal({kind:"change",index:e})):J}
              ${i.share?a("Shared space options…",()=>this._openModal({kind:"share",index:e})):J}
              ${a("Duplicate",()=>this._duplicate(e))}
              ${a("Delete",()=>this._delete(e))}
              ${i.clip_to_below?a("Release clipping mask",()=>this._toggleClip(e)):i.folder||i.share||i.adjust?J:a("Create clipping mask",()=>this._toggleClip(e),this._clipBase(e)<0)}
              <hr />
              ${a("Bring to front",()=>this._move(e,r-1),e>=r-1)}
              ${a("Bring forward",()=>this._move(e,e+1),e>=r-1)}
              ${a("Send backward",()=>this._move(e,e-1),e<=0)}
              ${a("Send to back",()=>this._move(e,0),e<=0)}
              <hr />
              ${s.length>1?a("Share space",()=>this._wrap("share")):J}
              ${a(s.length>1?"Put in a new folder":"Put in a folder",()=>this._wrap("folder"))}
              ${i.parent||i.folder||i.share?a(i.folder||i.share?"Remove folder, keep layers":"Take out of folder",()=>this._unwrap()):J}
              ${i.folder||i.share||i.adjust?J:a(i.lock_scale?"Turn lock scale off":"Lock scale",()=>this._toggleLockScale(e))}
              ${a(i.locked?"Unlock":"Lock",()=>this._patchLayer(e,{locked:!i.locked||void 0}))}
              ${a(i.hidden?"Show":"Hide",()=>this._patchLayer(e,{hidden:!i.hidden||void 0}))}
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
      </div>`}_renderModal(){const t=this._modal,e=()=>this._openModal(void 0),i=this._layers[t.index];let s="",o=J;if("card"===t.kind&&i?.card){s=`Edit card: ${i.name??i.card.type}`;const e=ne().rects[t.index],a=Math.round(e?.width||400),n=void 0!==i.height&&"auto"!==i.height&&e?.height?Math.round(e.height):0;o=W`<div class="card-edit">
        <div class="card-edit-form">${this._renderCardEditor(t.index,i)}</div>
        <div class="card-edit-preview">
          <div class="muted">Preview at the layer's size (${a}${n?` × ${n}`:""} px)</div>
          <div class="cp-stage"><div class="cp-box" style="width:${a}px;${n?`height:${n}px;`:""}">${this._cardPreview(i.card)}</div></div>
        </div>
      </div>`}else"add"===t.kind||"change"===t.kind?(s="add"===t.kind?"Add a card":`Change card: ${i?.name??""}`,o=this._renderAddDialog("change"===t.kind?t.index:-1)):"share"===t.kind&&i?.share?(s=`Shared space: ${i.name??""}`,o=this._renderShareDialog(t.index,i)):"import-layers"===t.kind&&this._imp?(s=`Import layers: ${this._imp.file.name}`,o=this._renderImportLayers()):"new"===t.kind?(s="New card",o=this._renderNew()):"ai"===t.kind?(s="✨ Describe it: AI builder",o=this._renderAi()):"designs"===t.kind?(s="Starter designs",o=this._renderGallery()):"design"===t.kind&&this._design?(s=this._design.file.name,o=this._renderDesignForm()):"export"===t.kind?(s="Design file",o=this._renderExport()):"view"===t.kind?(s="View and Config",o=this._renderViewWindow()):"perf"===t.kind?(s="Performance",o=this._renderPerf()):"tips"===t.kind?(s="Canvas tips",o=this._renderTips()):"yaml"===t.kind?(s="Paste YAML: a card or a whole view",o=this._renderYamlImport()):"repeat"===t.kind?(s="Repeat for each entity",o=this._renderRepeat()):"swap"===t.kind?(s="Swap entities",o=this._renderSwap()):"save-design"===t.kind?(s="Save as my design",o=this._renderSaveDesign()):queueMicrotask(e);return W`<div class="modal-back" @pointerdown=${t=>t.target===t.currentTarget&&e()}>
      <div class="modal ${"export"===t.kind?"share":t.kind}">
        <div class="modal-head"><b>${s}</b><span class="spacer"></span><button class="primary-btn" @click=${e}>Done</button></div>
        <div class="modal-body">${o}</div>
      </div>
    </div>`}_openGallery(){this._openModal({kind:"designs",index:-1}),this._loadMyDesigns(),(mo??=(async()=>{try{const t=ho.replace(/index\.json$/,""),e=await(await fetch(ho)).json(),i=await Promise.all((e.templates??[]).map(e=>fetch(t+e).then(t=>t.json()).catch(()=>{})));return i.filter(ao).map(t=>({...t,slots:t.slots??[],assets:t.assets??{}}))}catch{return[]}})(),mo).then(t=>{t.length&&(this._templates=function(t){const e=new Map(go.map(t=>[t.id??t.name,t]));for(const i of t)e.set(i.id??i.name,i);return[...e.values()]}(t),this.requestUpdate())})}_openDesign(t){this._design={file:t,map:io(t.slots,this._hass),pics:{}},this._openModal({kind:"design",index:-1})}_pickDesignFile(){const t=document.createElement("input");t.type="file",t.accept=".json,application/json",t.onchange=async()=>{const e=t.files?.[0];if(e)try{this._openDesign(function(t,e){let i;try{i=JSON.parse(t)}catch{throw new Error("That file isn't a Layer Card design (not JSON)")}if(ao(i))return{...i,slots:i.slots??[],assets:i.assets??{}};const s=i;if(s&&Array.isArray(s.layers))return{layer_card_design:1,name:"Imported card",config:s,slots:no(s,e),assets:{}};throw new Error("That file isn't a Layer Card design")}(await e.text(),this._hass))}catch(t){this._note=t.message,this.requestUpdate()}},t.click()}_designThumb(t,e){let i=this._thumbs.get(t);i||(i=document.createElement("layer-card"),i.preview=!0,this._thumbs.set(t,i));const s=JSON.stringify(e);if(i._lcJson!==s){i._lcJson=s;try{i.setConfig?.(JSON.parse(s))}catch{}}return i.hass=this._hass,i}_previewConfig(t,e,i={}){const s={};for(const[t,e]of Object.entries(i))this._picUrls.has(e)||this._picUrls.set(e,URL.createObjectURL(e)),s[t]=this._picUrls.get(e);return oo(t,e,s)}_renderGallery(){const t=(t,e,i)=>W`<div class="design-tile-wrap">
        <button class="design-tile" @click=${()=>this._openDesign(t)}>
          <div class="design-thumb">${this._designThumb(e,this._previewConfig(t,io(t.slots,this._hass)))}</div>
          <b>${t.name}</b>
          ${t.description?W`<span class="muted">${t.description}</span>`:J}
        </button>
        ${W`<button class="tile-del" title="Remove from my designs" @click=${()=>this._storeMyDesigns(this._myDesigns.filter(e=>e!==t))}>✕</button>`}
      </div>`;return W`<div class="gallery">
      <button class="ai-start" @click=${()=>this._openModal({kind:"ai",index:-1})}>✨ <b>Describe it</b> <span class="muted">and the AI builds it with your entities</span></button>
      ${this._myDesigns.length?W`<div class="section-title">My designs</div>
            <div class="gallery-grid">${this._myDesigns.map(e=>t(e,`m:${e.id??e.name}`))}</div>
            <div class="section-title">Starter designs</div>`:J}
      <div class="muted">Pick a design, then choose which of your entities it uses. Previews use your own entities.</div>
      <div class="gallery-grid">
        ${this._templates.map(t=>{const e=`g:${t.id??t.name}`;return W`<button class="design-tile" @click=${()=>this._openDesign(t)}>
            <div class="design-thumb">${this._designThumb(e,this._previewConfig(t,io(t.slots,this._hass)))}</div>
            <b>${t.name}</b>
            ${t.description?W`<span class="muted">${t.description}</span>`:J}
          </button>`})}
      </div>
      <div class="actions">
        <button @click=${()=>this._pickDesignFile()}>⤒ Open a design file…</button>
        <span class="muted">${this._note||"Made something nice? File › Export shares it as a file, File › Save as my design keeps it here."}</span>
      </div>
    </div>`}_renderDesignForm(){const t=this._design,e=t.file,i=e=>{this._design={...t,...e}},s=Object.entries(e.assets??{}).filter(([,t])=>t.prompt),o=Object.values(e.assets??{}).filter(t=>t.data).length,a=0===this._layers.length;return W`<div class="design-form">
      <div class="design-fields">
        ${e.description?W`<div class="muted">${e.description}</div>`:J}
        ${e.slots.length&&Object.keys(this._hass?.areas??{}).length?W`<label>For the room <select @change=${t=>{const s=t.target.value;i({map:io(e.slots,this._hass,s||void 0)})}}><option value="">Any room</option>
              ${Object.values(this._hass.areas).map(t=>W`<option value=${t.area_id}>${t.name}</option>`)}</select></label>`:J}
        ${e.slots.length?W`<div class="section-title">Your entities</div>
              ${e.slots.map(e=>this._entityField(`${e.label??e.id}${e.optional?" (optional, leave empty to leave it out)":""}`,t.map[e.id],s=>i({map:{...t.map,[e.id]:s}}),[e.domain],e.id))}`:J}
        ${s.length?W`<div class="section-title">Your pictures</div>
              ${s.map(([e,s])=>W`<label>${s.prompt}
                <span class="row"><label class="upload-btn">${t.pics[e]?`✓ ${t.pics[e].name}`:"⤒ Choose…"}<input type="file" accept="image/*,video/*" hidden
                  @change=${s=>{const o=s.target.files?.[0];o&&i({pics:{...t.pics,[e]:o}})}} /></label></span></label>`)}
              <div class="muted">You can also add or change pictures later in each layer.</div>`:J}
        ${o?W`<div class="muted">${o} picture${1===o?"":"s"} or video${1===o?"":"s"} inside the file will be uploaded to Home Assistant.</div>`:J}
        ${t.error?W`<div class="upload-error">${t.error}</div>`:J}
        <div class="actions">
          ${a?W`<button class="primary-btn" ?disabled=${!!t.busy} @click=${()=>this._applyDesign("replace")}>${t.busy??"Use this design"}</button>`:W`<button class="primary-btn" ?disabled=${!!t.busy} title="Adds the design's layers in a new folder" @click=${()=>this._applyDesign("add")}>${t.busy??"Add on top"}</button>
                <button ?disabled=${!!t.busy} title="Replaces this card's layers and settings" @click=${()=>this._applyDesign("replace")}>Replace this card</button>`}
          <button ?disabled=${!!t.busy} @click=${()=>this._openGallery()}>Back</button>
        </div>
      </div>
      <div class="design-preview">${this._designThumb("design",this._previewConfig(e,t.map,t.pics))}</div>
    </div>`}_renderNew(){const t=this._new,e=e=>this._new={...t,...e},i=bo.find(e=>e.id===t.cat)??bo[0],s=i=>{const s=Math.min(t.width,t.height),o=Math.max(t.width,t.height);e({orientation:i,width:"portrait"===i?s:o,height:"portrait"===i?o:s})},o=e=>{const i=ge.find(e=>e.id===t.preset),s=Math.max(1,Math.round(t.pages)||1),o=xo({preset:i?i.id:void 0,orientation:i?t.orientation:void 0,width:Math.max(100,Math.round(t.width)||800),height:Math.max(100,Math.round(t.height)||600),pages:("vertical"===t.movement||"map"===t.movement)&&s>1?s:void 0,pages_across:("horizontal"===t.movement||"map"===t.movement)&&t.across>1?t.across:void 0}),a="custom"===t.background?t.color:t.background,n=_o.find(t=>t[0]===a),r=xo({type:this._config?.type??"custom:layer-card",design:o,fit:"screen"===t.fit?"screen":void 0,movement:"static"===t.movement?void 0:t.movement,pages_snap:!(!t.snap||"static"===t.movement||"map"===t.movement)||void 0,page_dots:t.dots&&"static"!==t.movement&&"map"!==t.movement?"horizontal"===t.movement?"bottom":"right":void 0,background:n?void 0:a||void 0,background_gradient:n?{angle:160,colors:n[2]}:void 0,layers:[]});this._commit(r),ne().layout="",ne().scene="",t.grid!==ne().grid&&this._setView({grid:t.grid}),this._setMulti([]),this._select(-1),this._note=this._layers.length?"":"New card. Undo (Ctrl+Z) brings the old one back.",this._openModal(void 0),re("state");const l=t.start;"gallery"===l?this._openGallery():"ai"===l?this._openModal({kind:"ai",index:-1}):"yaml"===l?(this._yamlText="",this._openModal({kind:"yaml",index:-1})):"psd"===l?this._pickLayeredFile():"picture"===l&&this._importPicture()};return W`<div class="new-doc">
      <div class="nd-cats">
        ${bo.map(t=>W`<button class="vnav ${t.id===i.id?"on":""}" @click=${()=>e({cat:t.id})}>${t.icon} ${t.label}</button>`)}
      </div>
      <div class="nd-presets">
        <div class="vsub">${i.label}</div>
        <div class="np-grid">
          ${i.presets.map(i=>W`<button class="np ${t.preset===i.id?"on":""}" @click=${()=>(i=>{const s=i.w>=i.h?"landscape":"portrait",o=i.rotate&&t.orientation!==s;e({preset:i.id,width:o?i.h:i.w,height:o?i.w:i.h,orientation:o?t.orientation:s})})(i)}>
            <span class="np-art">${((t,e)=>{const i=34/Math.max(t,e);return W`<span class="np-box" style="width:${Math.round(t*i)}px;height:${Math.round(e*i)}px"></span>`})(i.w,i.h)}</span><b>${i.label}</b><span class="muted">${i.w} × ${i.h} px</span></button>`)}
        </div>
      </div>
      <div class="nd-side">
        <div class="vsub">Size</div>
        <div class="nd-row">
          <label>Width <input type="number" min="100" .value=${String(t.width)} @change=${t=>e({preset:"",width:Number(t.target.value)})} /></label>
          <label>Height <input type="number" min="100" .value=${String(t.height)} @change=${t=>e({preset:"",height:Number(t.target.value)})} /></label>
        </div>
        <div class="nd-row seg">
          <button class="choice ${t.width<t.height?"on":""}" title="Portrait" @click=${()=>s("portrait")}>▯ Portrait</button>
          <button class="choice ${t.width>=t.height?"on":""}" title="Landscape" @click=${()=>s("landscape")}>▭ Landscape</button>
        </div>
        <label>On the dashboard <select @change=${t=>e({fit:t.target.value})}>
          <option value="width" ?selected=${"width"===t.fit}>Fill the card's width</option>
          <option value="screen" ?selected=${"screen"===t.fit}>Fit the whole screen (no scrolling)</option></select></label>

        <div class="vsub">Movement</div>
        <div class="nd-moves">
          ${[["static","Static","One screen, fits"],["vertical","Scroll down","Pages one under another"],["horizontal","Swipe across","Pages side by side"],["map","Map","Pinch, zoom and drag"]].map(([i,s,o])=>W`<button class="choice ${t.movement===i?"on":""}" title=${o} @click=${()=>e({movement:i})}><b>${s}</b><span class="muted">${o}</span></button>`)}
        </div>
        ${"static"!==t.movement?W`<div class="nd-row">
              ${"vertical"===t.movement||"map"===t.movement?W`<label>Pages down <input type="number" min="1" max="20" .value=${String(t.pages)} @change=${t=>e({pages:Number(t.target.value)})} /></label>`:J}
              ${"horizontal"===t.movement||"map"===t.movement?W`<label>Pages across <input type="number" min="1" max="20" .value=${String(t.across)} @change=${t=>e({across:Number(t.target.value)})} /></label>`:J}
            </div>
            ${"map"!==t.movement?W`<label class="check"><input type="checkbox" .checked=${t.snap} @change=${t=>e({snap:t.target.checked})} /> Snap to each page</label>
                  <label class="check"><input type="checkbox" .checked=${t.dots} @change=${t=>e({dots:t.target.checked})} /> Page dots</label>`:J}`:J}

        <div class="vsub">Background</div>
        <div class="nd-bgs">
          ${yo.map(([i,s,o])=>W`<button class="nd-bg ${t.background===i?"on":""}" title=${s} @click=${()=>e({background:i})}>
            <span class="sw" style="background:${o}"></span>${s}</button>`)}
          ${_o.map(([i,s,o])=>W`<button class="nd-bg ${t.background===i?"on":""}" title=${s} @click=${()=>e({background:i})}>
            <span class="sw" style="background:linear-gradient(160deg, ${o.join(", ")})"></span>${s}</button>`)}
          <label class="nd-bg ${"custom"===t.background?"on":""}"><input type="color" .value=${t.color} @input=${t=>e({background:"custom",color:t.target.value})} /> Colour…</label>
        </div>

        <div class="vsub">Editing</div>
        <label>Grid <select @change=${t=>e({grid:Number(t.target.value)})}>
          ${[0,5,10,20,25,50].map(e=>W`<option value=${e} ?selected=${t.grid===e}>${e?`${e} px`:"Off"}</option>`)}</select></label>

        <div class="vsub">Start with</div>
        <div class="nd-starts">
          ${[["blank","Blank"],["gallery","Starter design"],["ai","✨ Describe it (AI)"],["psd","Photoshop or Figma file"],["picture","A picture"],["yaml","Paste YAML"]].map(([i,s])=>W`<button class="choice ${t.start===i?"on":""}" @click=${()=>e({start:i})}>${s}</button>`)}
        </div>
        ${this._layers.length?W`<div class="muted">This card's ${this._layers.length} layers go. Undo brings them back.</div>`:J}
        <div class="actions"><button class="primary-btn" @click=${()=>o()}>Create</button></div>
      </div>
    </div>`}_pickLayeredFile(){const t=document.createElement("input");t.type="file",t.accept=".psd,.svg,image/svg+xml,image/vnd.adobe.photoshop",t.onchange=()=>{const e=t.files?.[0];if(!e)return;const i=!this._layers.length;this._imp={file:e,busy:"Reading the file…",canvas:i||!this._config?.design,folder:!i,text:!0},this._openModal({kind:"import-layers",index:-1}),this._readLayered()},t.click()}async _readLayered(){const t=this._imp;if(t)try{const e=/\.svg$/i.test(t.file.name)||"image/svg+xml"===t.file.type?await async function(t){const e=(new DOMParser).parseFromString(t,"image/svg+xml"),i=e.documentElement;if("svg"!==i.nodeName||e.querySelector("parsererror"))throw new Error("This isn't an SVG file Layer Card can read.");const s=(i.getAttribute("viewBox")??"").split(/[\s,]+/).map(Number),o=4===s.length&&s[2]>0?s[2]:parseFloat(i.getAttribute("width")??"")||1e3,a=4===s.length&&s[3]>0?s[3]:parseFloat(i.getAttribute("height")??"")||1e3,n=4===s.length?s[0]:0,r=4===s.length?s[1]:0,l=document.createElementNS(Ds,"svg");l.setAttribute("viewBox",`${n} ${r} ${o} ${a}`),l.setAttribute("width",String(o)),l.setAttribute("height",String(a)),l.setAttribute("style","position:fixed;left:-99999px;top:0;visibility:hidden");for(const t of[...i.childNodes])l.appendChild(document.importNode(t,!0));document.body.appendChild(l);try{const t=[...l.querySelectorAll(":scope > defs, :scope > style")].map(t=>t.outerHTML).join(""),e=t=>[...t.children].filter(t=>!/^(defs|style|title|desc|metadata|clipPath|mask|linearGradient|radialGradient|filter|pattern|symbol)$/i.test(t.localName));let i=e(l);const s={};for(let t=0;t<4;t++){const t=i.filter(t=>"g"===t.localName);if(!(1===t.length&&i.length<=2&&e(t[0]).length>1))break;{const o=t[0];o.getAttribute("clip-path")&&(s.clip=o.getAttribute("clip-path"));const a=i.filter(t=>t!==o);if(i=[...a,...e(o)],o.getAttribute("transform"))break}}const c=l.getBoundingClientRect(),d=o/(c.width||o),h=a/(c.height||a),p=[];let u=0;for(const e of i){const i=e.getBoundingClientRect?.();if(!i||i.width<=0||i.height<=0)continue;const s={left:(i.left-c.left)*d,top:(i.top-c.top)*h,width:i.width*d,height:i.height*h},o=e.getAttribute("id")?.replace(/_\d+$/,"").replace(/_/g," ")||e.getAttribute("data-name")||`${"g"===e.localName?"Group":e.localName} ${++u}`;if("text"===e.localName&&e.textContent?.trim()){const t=getComputedStyle(e);p.push({kind:"text",name:e.textContent.trim().slice(0,30),rect:s,text:e.textContent.trim(),size:Math.round(parseFloat(t.fontSize)||16),color:e.getAttribute("fill")??void 0,font:t.fontFamily.split(",")[0].replace(/["']/g,"").trim()||void 0,weight:Number(t.fontWeight)||void 0});continue}const a=1,l=n+s.left-a,g=r+s.top-a,m=s.width+2*a,f=s.height+2*a,v=`<svg xmlns="${Ds}" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${l} ${g} ${m} ${f}" width="${m}" height="${f}">${t}${e.outerHTML}</svg>`;p.push({kind:"picture",name:o,rect:{left:s.left-a,top:s.top-a,width:m,height:f},blob:await Is(v,m,f),ext:"png"})}return{width:o,height:a,items:p}}finally{l.remove()}}(await t.file.text()):await Fs(await t.file.arrayBuffer(),void 0,t.text);if(!e.items.length)throw new Error("No layers found in this file.");this._imp={...t,result:e,busy:void 0,error:void 0}}catch(e){this._imp={...t,busy:void 0,error:e.message}}}_renderImportLayers(){const t=this._imp,e=e=>this._imp={...t,...e},i=t.result,s=t=>i?.items.filter(e=>e.kind===t).length??0,o=!/\.svg$/i.test(t.file.name);return W`<div class="design-fields ai-form">
      <div class="muted">Each layer of the file becomes a layer here, in the same place. Pictures are uploaded to Home Assistant.
        ${o?"":"From Figma: select the frame, Export › SVG. Untick “Outline text” to keep text editable."}</div>
      ${t.busy?W`<div>${t.busy}</div>`:J}
      ${t.error?W`<div class="warn">${t.error}</div>`:J}
      ${i?W`<div><b>${i.width} × ${i.height} px</b> · ${s("picture")} pictures, ${s("text")} text, ${s("folder")} groups</div>
            <label class="check"><input type="checkbox" .checked=${t.canvas} @change=${t=>e({canvas:t.target.checked})} />
              Make the canvas ${i.width} × ${i.height} px, the file's size</label>
            <label class="check"><input type="checkbox" .checked=${t.folder} @change=${t=>e({folder:t.target.checked})} />
              Put everything in a folder</label>
            ${o?W`<label class="check"><input type="checkbox" .checked=${t.text} @change=${e=>{this._imp={...t,text:e.target.checked,result:void 0,busy:"Reading the file…"},this._readLayered()}} /> Keep text as text (editable, can show live values)</label>`:J}
            <div class="actions"><button class="primary-btn" ?disabled=${!!t.busy} @click=${()=>this._importLayered()}>${t.busy?"Working…":"Import layers"}</button></div>`:J}
    </div>`}async _importLayered(){const t=this._imp,e=t?.result;if(!t||!e||!this._config)return;const i=e.items.filter(t=>"picture"===t.kind);try{const s=$e(this._config,ne().layout||void 0),o=t.canvas?e.width:s?.width??(ne().canvas.width||e.width),a=t.canvas?e.height:s?.height??(ne().canvas.height||e.height),n=Math.min(o/e.width,a/e.height),r=(o-e.width*n)/2,l=(a-e.height*n)/2,c=t=>({x:ps(100*(r+t.left*n)/o),y:ps(100*(l+t.top*n)/a),width:ps(t.width*n*100/o),height:ps(t.height*n*100/a)}),d=new Set(this._layers.map(t=>t.id).filter(t=>!!t)),h=new Map,p=t=>t?h.get(t):void 0,u=[];let g;t.folder&&(g=Te("folder"),u.push({name:t.file.name.replace(/\.[^.]+$/,""),id:g,folder:{}}));let m=0;for(const s of e.items){const e=p(s.parent)??g,o={name:s.name,...e?{parent:e}:{},...s.hidden?{hidden:!0}:{},...void 0!==s.opacity?{opacity:s.opacity}:{}};if("folder"===s.kind){let t=Te("folder");for(;d.has(t);)t=Te("folder");h.set(s.id,t),u.push({...o,id:t,folder:{}})}else if("picture"===s.kind){this._imp={...t,busy:`Uploading ${++m} of ${i.length}…`};const e=await this._upload(new File([s.blob],`${s.name.replace(/[^\w-]+/g,"_").slice(0,40)||"layer"}.${s.ext}`,{type:s.blob.type||"image/png"}));u.push({...o,...c(s.rect),picture:{url:e,fit:"stretch"},...s.blend?{blend_mode:s.blend}:{}})}else u.push({...o,...c(s.rect),text:xo({content:s.text,size:s.size?Math.max(6,Math.round(s.size*n)):void 0,color:s.color,font:s.font,weight:s.weight,align:s.align,valign:"top"})})}let f={...this._config,layers:[...this._layers,...u]};t.canvas&&(f={...f,design:{...this._config.design??{},width:e.width,height:e.height,preset:void 0,orientation:void 0}}),this._commit(xo(f)),this._imp=void 0,this._openModal(void 0),this._note=`Imported ${u.length} layers. Undo (Ctrl+Z) takes them out again.`}catch(e){this._imp={...t,busy:void 0,error:e.message}}}_renderAi(){const t=this._ai,e=e=>this._ai={...t,...e},i=(s=this._hass,Object.keys(s?.states??{}).filter(t=>t.startsWith("ai_task.")));var s;const o=Object.values(this._hass?.areas??{}),a=["A living room remote: big title, the lights as toggles, a brightness slider, temperature and humidity, dark glass panels","Wall tablet home screen: time-style heading, weather, who is home, and a row of scene buttons","Minimal bedroom card: lamp toggles, blinds slider, climate knob, soft warm colours"];return W`<div class="design-fields ai-form">
      <div class="muted">Say what you want and Home Assistant's AI Task builds it with your real entities. You can change everything afterwards, and Undo puts the card back.</div>
      ${i.length?J:W`<div class="warn">No AI Task is set up in Home Assistant yet. Add an AI integration (OpenAI, Google Gemini, Anthropic, Ollama…) and pick it under Settings › System › General › AI suggestions, then come back.</div>`}
      <label>What should it look like?
        <textarea rows="5" .value=${t.text} placeholder="e.g. ${a[0]}" @input=${t=>this._ai={...this._ai,text:t.target.value}}></textarea>
      </label>
      <div class="ai-ideas">${a.map(t=>W`<button class="chip" @click=${()=>e({text:t})}>${t.split(":")[0]}</button>`)}</div>
      ${o.length?W`<label>Use the entities in <select .value=${t.area} @change=${t=>e({area:t.target.value})}>
            <option value="">The whole home</option>${o.map(e=>W`<option value=${e.area_id} ?selected=${t.area===e.area_id}>${e.name}</option>`)}</select></label>`:J}
      ${i.length>1?Ii(this._hass,qi(["ai_task"]),t.entity,t=>e({entity:String(t??"")}),{label:"AI Task (empty = Home Assistant's default)",fallback:()=>W`<label>AI Task <select @change=${t=>e({entity:t.target.value})}>
              <option value="">Default</option>${i.map(e=>W`<option value=${e} ?selected=${t.entity===e}>${e}</option>`)}</select></label>`}):J}
      <div class="ai-mode">
        <label class="check"><input type="radio" name="ai-mode" .checked=${"replace"===t.mode} @change=${()=>e({mode:"replace"})} /> Replace this card's layers</label>
        <label class="check"><input type="radio" name="ai-mode" .checked=${"add"===t.mode} @change=${()=>e({mode:"add"})} /> Add on top, in a folder</label>
      </div>
      <div class="actions">
        <button class="primary-btn" ?disabled=${!!t.busy||!t.text.trim()||!i.length} @click=${()=>this._runAi()}>${t.busy?"Designing… (can take a minute)":"✨ Build it"}</button>
      </div>
      ${t.error?W`<div class="warn">${t.error}</div>`:J}
      ${t.notes?.length?W`<div class="muted">${t.notes.map(t=>W`<div>${t}</div>`)}</div>`:J}
    </div>`}async _runAi(){const t=this._ai;if(this._config){this._ai={...t,busy:!0,error:void 0,notes:void 0};try{const e=$e(this._config,ne().layout||void 0),i={width:e?.width??Math.round(ne().canvas.width||800),height:e?.height??Math.round(ne().canvas.height||600)},s=function(t,e,i){const s=e.map(t=>`${t.id} | ${t.name} | ${t.state}${t.unit?` ${t.unit}`:""}${t.area?` | ${t.area}`:""}`).join("\n");return`You design a Home Assistant dashboard card for "Layer Card", a canvas of layers placed in percent.\nCanvas: ${i.width} x ${i.height} px. Return ONLY one JSON object, no prose, no code fences:\n{"name": string, "background": css colour or gradient, "layers": [layer, ...]}\nLayers are listed bottom first. Every layer has "name", and "x", "y", "width", "height" as numbers in percent of the canvas\n(0-100, x/y = top-left corner). Optional on any layer: "radius" (px), "opacity" (0-1), "background" (css colour),\n"backdrop_blur" (px), "shadow" ("0 4px 12px rgba(0,0,0,.3)"), "color" (text colour), "tap_action" ({"action":"toggle"|"more-info","entity":id}).\nEach layer is exactly ONE of:\n- text: {"text": {"content": string, "size": px, "weight": 300-800, "color": css, "align": "left"|"center"|"right", "valign": "top"|"middle"|"bottom"}}\n  Live values in content: {{ sensor.x | round(1) | unit }}, {{ light.x }} for the state, {{ climate.x.temperature }} for an attribute.\n- shape: {"shape": {"type": "rectangle"|"ellipse"|"line", "fill": css, "radius": px, "gradient": {"angle": deg, "colors": [css, css]}}}\n- control: {"control": {"type": "toggle"|"slider"|"knob"|"button"|"stepper"|"gauge", "entity": id, "text": label, "icon": "mdi:name", "color": css}}\n  toggle/button: on/off things (light, switch, fan, input_boolean, scene, script). slider/knob: light brightness, cover position, fan speed,\n  climate temperature, media volume, number. gauge: numeric sensors.\n- card: {"card": {"type": "tile"|"thermostat"|"media-control"|"weather-forecast"|"entity"|"picture-entity", "entity": id}} for richer cards.\nRules: use ONLY entity ids from the list below, never invent one. Keep text readable against what is behind it.\nLeave margins (about 4%), align things on a clear grid, group related items on panels (a rounded rectangle under them).\nA good card has a heading, a few clear groups and no clutter. Pick a coherent palette.\nEntities (id | name | state | room):\n${s||"(none)"}\n\nRequest: ${t}`}(t.text.trim(),function(t,e,i=150){if(!t)return[];const s=t,o=t=>{const e=s.entities?.[t];return e?.area_id??(e?.device_id?s.devices?.[e.device_id]?.area_id??void 0:void 0)??void 0},a=[];for(const[i,n]of Object.entries(t.states)){const t=i.split(".")[0],r=qs.indexOf(t);if(r<0)continue;const l=s.entities?.[i];if(l?.hidden||l?.entity_category)continue;const c=o(i);if(e&&c!==e)continue;const d=n.attributes.unit_of_measurement;a.push({id:i,name:String(n.attributes.friendly_name??i),state:String(n.state).slice(0,30),unit:d,area:c?s.areas?.[c]?.name??c:void 0,rank:r})}return a.sort((t,e)=>t.rank-e.rank||t.id.localeCompare(e.id)),a.slice(0,i).map(({rank:t,...e})=>e)}(this._hass,t.area||void 0),i),o=await async function(t,e,i){const s=t?.connection;if(!s?.sendMessagePromise)throw new Error("Not connected to Home Assistant.");const o=await s.sendMessagePromise({type:"call_service",domain:"ai_task",service:"generate_data",service_data:{task_name:"Layer Card design",instructions:e,...i?{entity_id:i}:{}},return_response:!0}),a=o?.response?.data;if(void 0===a)throw new Error("The AI Task gave no answer.");return a}(this._hass,s,t.entity||void 0),{name:a,config:n,notes:r}=Js(o,this._hass);if("replace"===t.mode)this._commit(xo({...this._config,...n.background?{background:n.background}:{},layers:n.layers})),this._select(-1);else{const t={name:a,id:Te("folder"),folder:{}};this._setLayers([...this._layers,t,...n.layers.map(e=>({...e,parent:t.id}))])}this._ai={...this._ai,busy:!1,notes:[`Built “${a}” with ${n.layers.length} layers.`,...r]},r.length||this._openModal(void 0),this._note=`✨ Built “${a}”. Undo (Ctrl+Z) puts the card back.`}catch(t){this._ai={...this._ai,busy:!1,error:t.message}}}}async _applyDesign(t){const e=this._design;if(e&&this._config){this._design={...e,busy:"Uploading…",error:void 0};try{const i={};for(const[t,s]of Object.entries(e.file.assets??{})){const o=e.pics[t]??(s.data?co(s,t):void 0);o&&(i[t]=o.type.startsWith("video/")?await this._uploadVideo(o):await this._upload(o))}const s=oo(e.file,e.map,i);if("replace"===t)this._commit(xo({...s,type:this._config.type})),this._select(-1);else{const t=new Set(this._layers.map(t=>t.id).filter(t=>!!t)),i={name:e.file.name,id:Te("folder"),folder:{}},o=to(s.layers,t).map(t=>t.parent?t:{...t,parent:i.id});this._setLayers([...this._layers,i,...o]),this._select(this._layers.length-o.length-1)}this._design=void 0,this._openModal(void 0)}catch(t){this._design={...e,busy:void 0,error:t.message}}}}_renderExport(){const t=this._export??={name:"My design"};return W`<div class="design-fields">
      <div class="muted">Saves the whole card in one file: layers, settings, and the pictures and videos uploaded to Home Assistant. Opening it on another home asks which entities to use.</div>
      <label>Name <input type="text" .value=${t.name} @input=${e=>this._export={...t,name:e.target.value}} /></label>
      <div class="actions">
        <button class="primary-btn" ?disabled=${!!t.busy} @click=${async()=>{this._export={...t,busy:!0,note:void 0};try{const{file:e,skipped:i}=await async function(t,e,i){const{type:s,...o}=t,a=new Map;Xs(o,t=>(!Ys.test(t)||t.includes("{{")||a.has(t)||a.set(t,`${a.size+1}`),t));const n={},r=[],l={};for(const[t,i]of a)try{const s=await lo(t,e??{});if(s.size>31457280)throw new Error("too big");n[i]={name:t.split(/[/?#]/).filter(Boolean).pop(),type:s.type,data:await ro(s)},l[t]=`lc-asset:${i}`}catch{r.push(t)}const c=Xs(o,t=>l[t]??t);return{file:{layer_card_design:1,name:i,config:c,slots:no(o,e),assets:n},skipped:r}}(this._config,this._hass,t.name),s=document.createElement("a");s.href=URL.createObjectURL(new Blob([JSON.stringify(e,null,1)],{type:"application/json"})),s.download=`${t.name.trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"design"}.layercard.json`,s.click(),setTimeout(()=>URL.revokeObjectURL(s.href),5e3);const o=Object.keys(e.assets).length;this._export={name:t.name,note:`Saved ${s.download} with ${o} file${1===o?"":"s"} inside and ${e.slots.length} entit${1===e.slots.length?"y":"ies"} to choose on import.`+(i.length?` Couldn't pack: ${i.join(", ")} (kept as links).`:"")}}catch(e){this._export={name:t.name,note:e.message}}}}>${t.busy?"Packing…":"⤓ Download design file"}</button>
        <button @click=${()=>this._pickDesignFile()}>⤒ Open a design file…</button>
      </div>
      ${t.note?W`<div class="muted">${t.note}</div>`:J}
    </div>`}_renderShareDialog(t,e){const i=e.share,s=e=>this._patchLayer(t,{share:{...i,...e}}),o=Ce(this._layers).kids.get(t)??[],a=this._layers.map((t,e)=>({x:t,j:e})).filter(({x:e,j:i})=>!(i===t||o.includes(i)||e.folder||e.share||e.adjust||Le(this._layers,t).includes(i))),n=i.arrange??"row",r=t=>{const e=this._layers[t].visibility;if(!e?.length)return{mode:"always",entity:"",state:"on"};const i=e[0];return 1===e.length&&"state"===i.condition&&(i.entity||i.entity_id)?{mode:"entity",entity:String(i.entity??i.entity_id),state:String(i.state??"on")}:{mode:"custom",entity:"",state:""}},l=(t,e,i)=>this._patchLayer(t,{visibility:e?[{condition:"state",entity:e,state:i||"on"}]:void 0});return W`<div class="share-dialog">
      <div class="share-arrange">
        ${[["row","▥ Side by side"],["column","☰ Stacked"],["grid","▦ Grid"],["turns","⟳ Take turns"]].map(([t,e])=>W`<button class="choice ${n===t?"on":""}" @click=${()=>s({arrange:t})}>${e}</button>`)}
      </div>
      <div class="grid2">
        ${"turns"===n?this._range("Each shows for",Number(i.interval??5),1,60,1,"s",t=>s({interval:t})):this._range("Gap",Number(i.gap??8),0,64,1,"px",t=>s({gap:t}))}
        ${"row"===n||"column"===n?W`<label>Line up <select @change=${t=>s({align:t.target.value})}>
              ${[["stretch","Fill"],["start","Start"],["center","Centre"],["end","End"]].map(([t,e])=>W`<option value=${t} ?selected=${(i.align??"stretch")===t}>${e}</option>`)}
            </select></label>`:J}
      </div>
      <div class="muted">Members that are hidden give their space to the others. ${"turns"===n?"Members that are showing take turns.":""}</div>
      <div class="member-list">
        <div class="member head"><span>Member</span><span>Show</span><span>Order</span><span></span></div>
        ${o.map((t,e)=>{const i=this._layers[t],s=r(t);return W`<div class="member">
            <span class="name">${this._kindIcon(i)} ${i.name??i.card?.type??"Layer"}</span>
            <span class="show">
              ${"custom"===s.mode?W`<span class="muted">custom conditions</span> <button @click=${()=>l(t,"","")}>Always</button>`:W`<select @change=${e=>{if("always"===e.target.value)l(t,"","");else{const e=Object.keys(this._hass?.states??{}).find(t=>/^(switch|binary_sensor|light|input_boolean|fan)\./.test(t))??"";l(t,s.entity||e||"binary_sensor.example","on")}}}>
                    <option value="always" ?selected=${"always"===s.mode}>Always</option>
                    <option value="entity" ?selected=${"entity"===s.mode}>When an entity is…</option>
                  </select>
                  ${"entity"===s.mode?W`${this._entityField("",s.entity,e=>l(t,e,s.state))}
                        <input type="text" class="small" .value=${s.state} title="State, e.g. on" @change=${e=>l(t,s.entity,e.target.value.trim())} />
                        <span class="muted">${this._hass?.states?.[s.entity]?`now ${this._hass.states[s.entity].state}`:""}</span>`:J}`}
            </span>
            <span>
              <button class="icon" ?disabled=${0===e} title="Earlier" @click=${()=>this._swap(t,o[e-1])}>↑</button>
              <button class="icon" ?disabled=${e===o.length-1} title="Later" @click=${()=>this._swap(t,o[e+1])}>↓</button>
            </span>
            <button class="icon" title="Take out of the shared space" @click=${()=>this._setParent(t,"")}>✕</button>
          </div>`})}
        ${0===o.length?W`<div class="muted">No members yet.</div>`:J}
      </div>
      ${a.length?W`<label>Add a member <select @change=${t=>{const i=Number(t.target.value);i>=0&&this._setParent(i,e.id)}}>
            <option value="-1">Pick a layer…</option>
            ${a.map(({x:t,j:e})=>W`<option value=${e}>${t.name??t.card?.type??`Layer ${e+1}`}</option>`)}
          </select></label>`:J}
      ${this._entityList()}
    </div>`}_useCards(t,e){if(!t.length)return;if(e>=0)return this._patchLayer(e,{card:t[0]}),void this._openModal({kind:"card",index:e});this._multi.length&&this._setMulti([]);const i=this._layers,s=i[this._selected],o=s?.folder?s.id:void 0,a=t.map((t,e)=>{const i=t.entity,s={name:String(i?this._hass?.states?.[i]?.attributes?.friendly_name??i:t.type),card:t,x:10+4*e,y:10+6*e,width:40,height:"auto"};return o&&(s.parent=o),s}),n=[...i,...a];this._setLayers(n),a.length>1&&this._setMulti(a.map((t,e)=>i.length+e)),this._select(n.length-1),this._panel="settings",1===a.length?this._openModal({kind:"card",index:n.length-1}):this._openModal(void 0)}_cardPreview(t){const e=JSON.stringify(t),i=this._cp;if(i&&i.type===t.type){if(i.json!==e){i.json=e;try{i.el.setConfig?.(JSON.parse(e))}catch{}}return i.el.hass=this._hass,i.el}const s=document.createElement("div");return s.className="preview-wait",s.textContent="Loading preview…",this._cp={el:s,type:String(t.type),json:e},(async()=>{try{const i=(await window.loadCardHelpers()).createCardElement(JSON.parse(e));i.hass=this._hass,i.preview=!0,i.addEventListener("ll-rebuild",t=>{t.stopPropagation(),this._cp=void 0,this.requestUpdate()}),this._cp?.el===s&&(this._cp={el:i,type:String(t.type),json:e})}catch{s.textContent="No preview for this card"}this.requestUpdate()})(),s}_preview(t){const e=JSON.stringify(t);let i=this._previews.get(e);return i?(i.hass=this._hass,i):(i=document.createElement("div"),i.className="preview-wait",i.textContent="Loading preview…",this._previews.set(e,i),(async()=>{try{const i=(await window.loadCardHelpers()).createCardElement(t);i.hass=this._hass,i.preview=!0,this._previews.set(e,i)}catch{i.textContent="No preview"}this.requestUpdate()})(),i)}_suggestions(t){if(!t.length)return[];const e=this._hass?.states??{},i=t=>e[t]&&isFinite(parseFloat(e[t].state))&&!!e[t].attributes?.unit_of_measurement,s=[];if(1===t.length){const e=t[0],o=e.split(".")[0];s.push({label:"Tile",cards:[{type:"tile",entity:e}]});const a={light:{type:"light",entity:e},climate:{type:"thermostat",entity:e},water_heater:{type:"thermostat",entity:e},humidifier:{type:"humidifier",entity:e},media_player:{type:"media-control",entity:e},camera:{type:"picture-entity",entity:e},weather:{type:"weather-forecast",entity:e,forecast_type:"daily"},alarm_control_panel:{type:"alarm-panel",entity:e},plant:{type:"plant-status",entity:e},todo:{type:"todo-list",entity:e},calendar:{type:"calendar",entities:[e]},person:{type:"entity",entity:e},image:{type:"picture-entity",entity:e}};return a[o]&&s.push({label:String(a[o].type).replace(/-/g," "),cards:[a[o]]}),i(e)&&(s.push({label:"Gauge",cards:[{type:"gauge",entity:e}]}),s.push({label:"Sensor",cards:[{type:"sensor",entity:e,graph:"line"}]}),s.push({label:"History graph",cards:[{type:"history-graph",entities:[e]}]})),["light","switch","input_boolean","fan","script","scene","lock","cover","button","input_button"].includes(o)&&s.push({label:"Button",cards:[{type:"button",entity:e}]}),s.push({label:"Entity",cards:[{type:"entity",entity:e}]}),s}s.push({label:"Entities list",cards:[{type:"entities",entities:t}]}),s.push({label:"Glance",cards:[{type:"glance",entities:t}]}),s.push({label:`A tile for each (${t.length} layers)`,cards:t.map(t=>({type:"tile",entity:t}))});const o=t.filter(i);return o.length&&s.push({label:"History graph",cards:[{type:"history-graph",entities:o}]}),s.push({label:"Tiles in a grid",cards:[{type:"grid",columns:Math.min(4,t.length),square:!1,cards:t.map(t=>({type:"tile",entity:t}))}]}),s}_entityTree(){const t=this._hass,e=`${this._entityIds().length}|${this._areaQuery}`;if(this._treeCache?.key===e&&this._treeCache.regs===t?.entities)return this._treeCache.tree;const i=this._buildTree();return this._treeCache={key:e,tree:i,regs:t?.entities},i}_buildTree(){const t=this._hass??{},e=this._areaQuery.trim().toLowerCase(),i=t.areas??{},s=t.devices??{},o=t.entities??{},a=/^(input_\w+|counter|timer|schedule|template|group|utility_meter|threshold|derivative|min_max)$/,n=new Map,r=(t,e,i,s,o)=>{let a=n.get(t);a||n.set(t,a={id:t,name:e,devices:new Map});let r=a.devices.get(i);r||a.devices.set(i,r={id:i,name:s,ents:[]}),r.ents.push(o)};for(const n of Object.keys(t.states??{}).sort()){const l=o[n];if(l&&(l.hidden||l.hidden_by||l.entity_category))continue;const c=l?.device_id?s[l.device_id]:void 0,d=l?.area_id??c?.area_id,h=d?i[d]:void 0,p=String(t.states[n].attributes?.friendly_name??n),u=c?c.name_by_user||c.name||"Device":"";e&&![n,p,u,h?.name??""].some(t=>t.toLowerCase().includes(e))||(h?r(`area:${d}`,h.name,c?`dev:${l.device_id}`:"dev:-",u||"Other",n):c?r("service"===c.entry_type?"un:services":"un:devices","service"===c.entry_type?"Unassigned: services":"Unassigned: devices",`dev:${l.device_id}`,u,n):a.test(n.split(".")[0])?r("un:helpers","Unassigned: helpers","dev:-","",n):r("un:entities","Unassigned: entities","dev:-","",n))}const l=[...n.values()].map(t=>({id:t.id,name:t.name,devices:[...t.devices.values()].sort((t,e)=>t.name.localeCompare(e.name))}));return l.sort((t,e)=>(t.id.startsWith("un:")?1:0)-(e.id.startsWith("un:")?1:0)||t.name.localeCompare(e.name))}_renderAddDialog(t){const e=this._addTab;return W`<div class="tabs add-tabs">
        <button class=${"entity"===e?"active":""} @click=${()=>this._addTab="entity"}>By entity</button>
        <button class=${"card"===e?"active":""} @click=${()=>this._addTab="card"}>By card</button>
      </div>
      ${"entity"===e?this._renderByEntity(t):this._renderByCard(t)}`}_renderByCard(t){const e=e=>{const i=e.trim();if(!i)return;const s=Object.keys(this._hass?.states??{}),o={type:i};if("custom:layer-card"===i)o.layers=[];else if("markdown"===i)o.content="New layer";else if(["vertical-stack","horizontal-stack","grid"].includes(i))o.cards=[];else if(["tile","entity","button","gauge","sensor","light","thermostat","media-control","picture-entity","weather-forecast"].includes(i)&&s.length){const t={light:"light.",thermostat:"climate.","media-control":"media_player.","weather-forecast":"weather.",gauge:"sensor.",sensor:"sensor.","picture-entity":"camera."};o.entity=s.find(e=>e.startsWith(t[i]??""))??s[0]}else["entities","glance","history-graph"].includes(i)&&s.length&&(o.entities=s.slice(0,3));this._useCards([o],t)};return W`<div class="by-card">
      <div class="quick-grid">${[["tile","Tile"],["entity","Entity"],["entities","Entities"],["button","Button"],["glance","Glance"],["gauge","Gauge"],["sensor","Sensor"],["history-graph","History graph"],["picture","Picture"],["picture-entity","Picture entity"],["markdown","Markdown"],["clock","Clock"],["weather-forecast","Weather"],["thermostat","Thermostat"],["light","Light"],["media-control","Media"],["map","Map"],["iframe","Web page"],["vertical-stack","Vertical stack"],["horizontal-stack","Horizontal stack"],["grid","Grid"],["custom:layer-card","Layer Card"]].map(([t,i])=>W`<button @click=${()=>e(t)}>${i}</button>`)}</div>
      <div class="pair">
        <input type="text" list="lc-custom-types" placeholder="Any card type, e.g. custom:mushroom-template-card" class="type-input"
          @keydown=${t=>"Enter"===t.key&&e(t.target.value)} />
        <datalist id="lc-custom-types">
          ${(window.customCards??[]).map(t=>W`<option value=${`custom:${String(t.type)}`}>${String(t.name??t.type)}</option>`)}
        </datalist>
        <button @click=${t=>e(t.target.parentElement?.querySelector(".type-input")?.value??"")}>Use</button>
      </div>
      ${this._pickerReady&&this.lovelace?W`<hui-card-picker
            .hass=${this._hass}
            .lovelace=${this.lovelace}
            @config-changed=${e=>{e.stopPropagation(),e.detail?.config&&this._useCards([e.detail.config],t)}}
          ></hui-card-picker>`:W`<div class="muted">Home Assistant's card gallery isn't available here; pick a type above.</div>`}
    </div>`}_renderByEntity(t){return customElements.get("hui-suggestion-picker")?W`<hui-suggestion-picker
        class="ha-suggest"
        .hass=${this._hass}
        @suggestion-picked=${e=>{e.stopPropagation(),e.detail?.config&&this._useCards([e.detail.config],t)}}
        @browse-cards=${t=>{t.stopPropagation(),this._addTab="card"}}
      ></hui-suggestion-picker>`:this._renderOwnByEntity(t)}_renderOwnByEntity(t){const e=this._entityTree(),i=this._hass?.states??{},s=this._picked[0],o=t=>{const e=new Set(this._open);e.has(t)?e.delete(t):e.add(t),this._open=e},a=!!this._areaQuery.trim(),n=s?this._suggestions([s]):[],r=t=>customElements.get("state-badge")?W`<state-badge .hass=${this._hass} .stateObj=${i[t]}></state-badge>`:W`<span class="dot"></span>`,l=t=>String(i[t]?.attributes?.friendly_name??t);return W`<div class="by-entity">
      <div class="ent-side">
        <input type="search" class="ent-search" placeholder="Search entities" .value=${this._areaQuery}
          @input=${t=>this._areaQuery=t.target.value} />
        <div class="ent-tree">
          ${0===e.length?W`<div class="muted pad">No entities found.</div>`:J}
          ${e.map(t=>{const e=a||this._open.has(t.id),i=t.devices.reduce((t,e)=>t+e.ents.length,0);return W`<div class="area">
              <button class="tree-row area-head" @click=${()=>o(t.id)}>
                <span class="chev ${e?"open":""}">›</span><span class="tname">${t.name}</span><span class="count">${i}</span>
              </button>
              ${e?t.devices.map(e=>{const i="dev:-"===e.id,n=a||i||this._open.has(`${t.id}|${e.id}`);return W`${i?J:W`<button class="tree-row dev-head" @click=${()=>o(`${t.id}|${e.id}`)}>
                            <span class="chev ${n?"open":""}">›</span><span class="tname">${e.name}</span><span class="count">${e.ents.length}</span>
                          </button>`}
                      ${n?e.ents.map(t=>W`<button class="tree-row ent ${i?"flat":""} ${s===t?"sel":""}" @click=${()=>this._picked=[t]}>
                              ${r(t)}<span class="ent-text"><span class="tname">${l(t)}</span><span class="ent-id">${t}</span></span>
                            </button>`):J}`}):J}
            </div>`})}
        </div>
      </div>
      <div class="suggest">
        ${s?W`<div class="picked">${r(s)}<div class="ent-text"><b>${l(s)}</b><span class="ent-id">${s}</span></div>
                <button class="link" @click=${()=>this._picked=[]}>✕</button></div>
              <div class="sec-title">Suggested cards</div>
              <div class="sugg-grid">
                ${n.map(e=>W`<button class="sugg" @click=${()=>this._useCards(e.cards,t)}>
                    <div class="sugg-preview">${this._preview(e.cards[0])}</div>
                    <div class="sugg-label">${e.label}</div>
                  </button>`)}
              </div>
              <div class="browse">Didn't find the card you want? <button class="link" @click=${()=>this._addTab="card"}>Browse all cards</button></div>`:W`<div class="empty-sugg">
              <h3>Pick an entity</h3>
              <div class="muted">Choose an entity on the left to see cards that suit it.</div>
              <button class="link" @click=${()=>this._addTab="card"}>Browse all cards</button>
            </div>`}
      </div>
    </div>`}_swap(t,e){const i=[...this._layers];[i[t],i[e]]=[i[e],i[t]],this._setLayers(i)}_renderOverride(t,e,i,s){const o=o=>{const a=[...e.overrides??[]];null===o?a.splice(s,1):a[s]={...i,...o},this._patchLayer(t,{overrides:a.length?a:void 0})};return W`<div class="override">
      <div class="override-head">
        <strong>Rule ${s+1}</strong>
        <button class="danger" @click=${()=>o(null)}>Remove</button>
      </div>
      <div class="muted">When</div>
      ${this._conditionsEditor(i.conditions??[],t=>o({conditions:t}))}
      <div class="muted">Set (YAML), e.g. opacity, blur, rotation, x, background</div>
      ${this._yaml(i.set??{},t=>o({set:t??{}}))}
    </div>`}_conditionsEditor(t,e){return customElements.get("ha-card-conditions-editor")?W`<ha-card-conditions-editor
        .hass=${this._hass}
        .conditions=${t}
        @value-changed=${t=>{t.stopPropagation(),e(t.detail.value)}}
      ></ha-card-conditions-editor>`:this._yaml(t,t=>e(Array.isArray(t)?t:[]))}_yaml(t,e){return customElements.get("ha-yaml-editor")?W`<ha-yaml-editor
        .hass=${this._hass}
        .defaultValue=${t}
        @value-changed=${t=>{t.stopPropagation(),!1!==t.detail.isValid&&e(t.detail.value)}}
      ></ha-yaml-editor>`:W`<textarea
      .value=${JSON.stringify(t,null,2)}
      @change=${t=>{try{e(JSON.parse(t.target.value))}catch{}}}
    ></textarea>`}_renderCardEditor(t,e){return this._haReady?W`<hui-card-element-editor
        .hass=${this._hass}
        .lovelace=${this.lovelace}
        .value=${e.card}
        @config-changed=${e=>{e.stopPropagation(),e.detail?.config&&this._patchLayer(t,{card:e.detail.config})}}
        @GUImode-changed=${vo}
      ></hui-card-element-editor>`:W`<div class="muted">Home Assistant's card editor isn't available here, so edit this layer's card as YAML.</div>
      ${this._yaml(e.card,e=>e&&"object"==typeof e&&e.type&&this._patchLayer(t,{card:e}))}`}_renderPicker(t){const e=e=>{const i=e.trim();if(!i)return;const s="custom:layer-card"===i?{type:i,layers:[]}:{type:i};this._patchLayer(t,{card:s}),this._panel="card"};return W`
      <div class="quick">
        <div class="muted">Pick a card type, or type any card's type (custom cards start with custom:)</div>
        <div class="row">
          ${["tile","entity","button","picture","picture-entity","markdown","clock","weather-forecast","gauge","sensor"].map(t=>W`<button @click=${()=>e(t)}>${t}</button>`)}
        </div>
        <div class="pair">
          <input type="text" list="lc-custom-types" placeholder="e.g. custom:mushroom-template-card"
            @keydown=${t=>"Enter"===t.key&&e(t.target.value)} />
          <datalist id="lc-custom-types">
            ${(window.customCards??[]).map(t=>W`<option value=${`custom:${String(t.type)}`}>${String(t.name??t.type)}</option>`)}
          </datalist>
          <button @click=${t=>e(t.target.previousElementSibling?.previousElementSibling?.value??"")}>Use</button>
        </div>
      </div>
      ${this._pickerReady&&this.lovelace?W`<hui-card-picker
            .hass=${this._hass}
            .lovelace=${this.lovelace}
            @config-changed=${e=>{e.stopPropagation(),e.detail?.config&&(this._patchLayer(t,{card:e.detail.config}),this._panel="card")}}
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
  `,customElements.get("layer-card-editor")||customElements.define("layer-card-editor",wo);const $o=["nw","n","ne","e","se","s","sw","w"];class ko extends ct{constructor(){super(...arguments),this.layers=[],this.rects=[],this.W=0,this.H=0,this.scale=1,this.selected=-1,this.multi=[],this.grid=0,this.rulers=!1,this.mode="move",this._removing=-1,this._guides={x:[],y:[]},this._press=0,this._move=t=>{if(this._op&&t.pointerId===this._op.id)return void this._op.move(t);const e=this._drag;if(!e||t.pointerId!==e.pointerId)return;const i=this.scale||1;if(!e.moved){if(Math.hypot(t.clientX-e.startX,t.clientY-e.startY)<("touch"===t.pointerType?8:1))return;e.moved=!0,clearTimeout(this._press)}const s=(t.clientX-e.startX)*(e.factor??1)/i,o=(t.clientY-e.startY)*(e.factor??1)/i,a=e.rect,n=e.layer,{W:r,H:l}=this,c={},d=12;if("move"===e.mode){let d=a.left+s,h=a.top+o;const p=t.ctrlKey||t.metaKey;if(this.grid>0&&!p){const t=this.grid;d=Math.round(d/t)*t,h=Math.round(h/t)*t,this._guides={x:[],y:[]}}else if(p)this._guides={x:[],y:[]};else{const t=[0,r/2,r],s=[0,l/2,l],o=new Set([e.index,...e.others.map(t=>t.index)]);this.rects.forEach((e,i)=>{!o.has(i)&&e.width&&(t.push(e.left,e.left+e.width/2,e.left+e.width),s.push(e.top,e.top+e.height/2,e.top+e.height))});const n=function(t,e,i,s){const o=(t,e)=>{let i,o=0,a=s+1;for(const s of t)for(const t of e){const e=Math.abs(t-s);e<a&&(a=e,o=t-s,i=t)}return a<=s?{delta:o,guide:i}:{delta:0,guide:void 0}},a=o([t.left,t.left+t.width/2,t.left+t.width],e),n=o([t.top,t.top+t.height/2,t.top+t.height],i);return{left:t.left+a.delta,top:t.top+n.delta,guidesX:void 0===a.guide?[]:[a.guide],guidesY:void 0===n.guide?[]:[n.guide]}}({left:d,top:h,width:a.width,height:a.height},t,s,6/i);d=n.left,h=n.top,this._guides={x:n.guidesX,y:n.guidesY}}c.x=de(d,r,n.x),c.y=de(h,l,n.y),this._readout={left:d,top:h+a.height,text:`x ${Math.round(d)}  y ${Math.round(h)} px`};const u=d-a.left,g=h-a.top,m=e.others.map(t=>({index:t.index,patch:this._strip(t.index,{x:de(t.rect.left+u,r,t.layer.x),y:de(t.rect.top+g,l,t.layer.y)})}));return void this._emit("lc-patch",{index:e.index,patch:c,commit:!1,more:m})}if("rotate"===e.mode){const e=this.renderRoot.querySelector(".overlay").getBoundingClientRect(),s=e.left+(a.left+a.width/2)*i,o=e.top+(a.top+a.height/2)*i;c.rotation=function(t,e,i,s,o){let a=180*Math.atan2(s-e,i-t)/Math.PI+90;return a>180&&(a-=360),o&&(a=Math.round(a/o)*o),Math.round(a)}(s,o,t.clientX,t.clientY,t.shiftKey?15:void 0),this._readout={left:a.left,top:a.top+a.height,text:`${Math.round(Number(c.rotation))}°`}}else{let{left:i,top:h,width:p,height:u}=a;const g=Number(n.rotation??0)*Math.PI/180,m=Math.cos(g),f=Math.sin(g),v=g?s*m+o*f:s,b=g?-s*f+o*m:o;if(e.mode.includes("e")&&(p=Math.max(d,a.width+v)),e.mode.includes("s")&&(u=Math.max(d,a.height+b)),e.mode.includes("w")&&(p=Math.max(d,a.width-v),i=a.left+a.width-p),e.mode.includes("n")&&(u=Math.max(d,a.height-b),h=a.top+a.height-u),t.altKey&&(e.mode.includes("e")&&(p=Math.max(d,a.width+2*v)),e.mode.includes("w")&&(p=Math.max(d,a.width-2*v)),e.mode.includes("s")&&(u=Math.max(d,a.height+2*b)),e.mode.includes("n")&&(u=Math.max(d,a.height-2*b))),this.grid>0&&!t.ctrlKey&&!t.metaKey&&!t.altKey&&!t.shiftKey&&!g){const t=this.grid,s=e=>Math.round(e/t)*t;if(e.mode.includes("e")&&(p=Math.max(d,s(i+p)-i)),e.mode.includes("s")&&(u=Math.max(d,s(h+u)-h)),e.mode.includes("w")){const t=a.left+a.width;i=s(i),p=Math.max(d,t-i)}if(e.mode.includes("n")){const t=a.top+a.height;h=s(h),u=Math.max(d,t-h)}}if(t.shiftKey&&2===e.mode.length&&a.height>0){const t=a.width/a.height;p/u>t?p=u*t:u=p/t,e.mode.includes("w")&&(i=a.left+a.width-p),e.mode.includes("n")&&(h=a.top+a.height-u)}if(t.altKey&&(i=a.left+(a.width-p)/2,h=a.top+(a.height-u)/2),g){const t=i+p/2-(a.left+a.width/2),e=h+u/2-(a.top+a.height/2);i=a.left+a.width/2+t*m-e*f-p/2,h=a.top+a.height/2+t*f+e*m-u/2}if(this._readout={left:i,top:h+u,text:`${Math.round(p)} × ${Math.round(u)} px`},i!==a.left&&(c.x=de(i,r,n.x)),h!==a.top&&(c.y=de(h,l,n.y)),p!==a.width&&(c.width=de(p,r,n.width??"100%")),u!==a.height){const t=le(n.height,"auto");c.height=de(u,l,n.height,"auto"===t?"px":t)}}this._emit("lc-patch",{index:e.index,patch:c,commit:!1})},this._up=t=>{if(this._op&&t.pointerId===this._op.id){const t=this._op;return this._op=void 0,this._readout=void 0,void t.end()}const e=this._drag;e&&t.pointerId===e.pointerId&&(clearTimeout(this._press),this._drag=void 0,this._guides={x:[],y:[]},this._readout=void 0,this._emit("lc-patch",{index:e.index,patch:{},commit:!0,more:e.others.map(t=>({index:t.index,patch:{}}))}))},this._key=t=>{const e=this.selected,i=this.layers[e];if(!i||i.locked)return;const s=t.shiftKey?10:1,o=(t,e)=>{if("px"===le(t))return`${Math.round(parseFloat(String(t))+e)}px`;const i="number"==typeof t?t:parseFloat(String(t??0))||0,s=Number((i+e).toFixed(1));return"string"==typeof t?`${s}%`:s},a={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[t.key];if(!a)return;t.preventDefault(),t.stopPropagation();const n=t=>a[0]?{x:o(t.x,a[0]*s)}:{y:o(t.y,a[1]*s)},r=this.multi.filter(t=>t!==e&&this.layers[t]&&!this.layers[t].locked).map(t=>({index:t,patch:this._strip(t,n(this.layers[t]))}));this._emit("lc-patch",{index:e,patch:n(i),commit:!0,more:r})}}_emit(t,e){if("lc-patch"===t){const t=e,i=this.layers[t.index]?._bound;if(i?.length){const s={...t.patch};for(const t of i)delete s[t];e={...t,patch:s}}}this.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}_select(t){t!==this.selected&&(this.selected=t,this._emit("lc-select",t))}_setMulti(t){const e=t.length>1?[...new Set(t)].sort((t,e)=>t-e):[];JSON.stringify(e)!==JSON.stringify(this.multi)&&(this.multi=e,this._emit("lc-multi",e))}_under(t,e){const i=this.renderRoot,s=i.elementsFromPoint?.(t,e)??[],o=[];for(const t of s){const e=t.classList?.contains("box")?Number(t.dataset.i):NaN;Number.isInteger(e)&&!o.includes(e)&&o.push(e)}return o.sort((t,e)=>e-t)}_start(t,e,i){if(t.stopPropagation(),t.preventDefault(),"move"===i&&t.altKey&&!t.shiftKey&&!t.ctrlKey&&!t.metaKey){const i=this._under(t.clientX,t.clientY);if(i.length>1){const t=i.indexOf(this.selected);e=i[t<0?0:(t+1)%i.length]}}if("move"===i&&(t.shiftKey||t.ctrlKey||t.metaKey)){const t=this.multi.length?this.multi:this.selected>=0?[this.selected]:[],i=t.includes(e)?t.filter(t=>t!==e):[...t,e];return this._setMulti(i),void this._select(i.includes(e)?e:i[i.length-1]??-1)}if("move"===i&&!this.multi.includes(e)){const i=this.layers[e]?.group;this._setMulti(i&&!t.altKey?this.layers.flatMap((t,e)=>t.group===i?[e]:[]):[])}this._select(e),this.renderRoot.querySelector(".overlay")?.focus();const s=this.layers[e];if(!s||s.locked)return;this.renderRoot.querySelector(".overlay").setPointerCapture(t.pointerId);const o="move"===i?this.multi.filter(t=>t!==e&&this.layers[t]&&!this.layers[t].locked&&this.rects[t]?.width).map(t=>({index:t,rect:{...this.rects[t]},layer:{...this.layers[t]}})):[];if(this._drag={index:e,mode:i,startX:t.clientX,startY:t.clientY,rect:{...this.rects[e]},layer:{...s},pointerId:t.pointerId,others:o},clearTimeout(this._press),"touch"===t.pointerType&&"move"===i){const i=t.clientX,s=t.clientY,o=t.pointerId;this._press=window.setTimeout(()=>{const t=this._drag;if(!t||t.index!==e||t.moved)return;this.cancelDrag();const a=t=>{t.stopPropagation(),t.preventDefault()};window.addEventListener("click",a,{capture:!0,once:!0});const n=t=>{t.pointerId===o&&(window.removeEventListener("pointerup",n,!0),window.removeEventListener("pointercancel",n,!0),setTimeout(()=>window.removeEventListener("click",a,{capture:!0}),250))};window.addEventListener("pointerup",n,!0),window.addEventListener("pointercancel",n,!0),this._emit("lc-context",{index:e,x:i,y:s,under:this._under(i,s)})},550)}}cancelDrag(){clearTimeout(this._press);const t=this._drag;if(!t)return;this._drag=void 0,this._guides={x:[],y:[]},this._readout=void 0;const e=t=>({x:t.x,y:t.y,width:t.width,height:t.height,rotation:t.rotation});t.moved&&(this._emit("lc-patch",{index:t.index,patch:e(t.layer),commit:!1}),t.others.forEach(t=>this._emit("lc-patch",{index:t.index,patch:e(t.layer),commit:!1})))}_strip(t,e){const i=this.layers[t]?._bound;if(!i?.length)return e;const s={...e};for(const t of i)delete s[t];return s}remoteDrag(t,e=.5){const i=this.selected,s=this.layers[i],o=this.rects[i];if(!s||s.locked||!o?.width)return!1;this.renderRoot.querySelector(".overlay")?.setPointerCapture(t.pointerId);const a=this.multi.filter(t=>t!==i&&this.layers[t]&&!this.layers[t].locked&&this.rects[t]?.width).map(t=>({index:t,rect:{...this.rects[t]},layer:{...this.layers[t]}}));return this._drag={index:i,mode:"move",startX:t.clientX,startY:t.clientY,rect:{...o},layer:{...s},pointerId:t.pointerId,others:a,factor:e},!0}get dragging(){return!!this._drag?.moved}nudge(t,e=!1){this._key({key:t,shiftKey:e,preventDefault(){},stopPropagation(){}})}_local(t,e){const i=this.scale||1,s=this.renderRoot.querySelector(".overlay").getBoundingClientRect(),o=-1===e?{left:0,top:0,width:this.W,height:this.H}:this.rects[e],a=(t.clientX-s.left)/i-(o.left+o.width/2),n=(t.clientY-s.top)/i-(o.top+o.height/2),r=Number(this.layers[e]?.rotation??0)*Math.PI/180,l=Math.cos(r),c=Math.sin(r);return[a*l+n*c,-a*c+n*l]}_beginOp(t,e,i,s){t.stopPropagation(),t.preventDefault();this.renderRoot.querySelector(".overlay").setPointerCapture(t.pointerId),this._op={id:t.pointerId,move:t=>{const s=i(this._local(t,e),t);s&&this._emit("lc-patch",{index:e,patch:s,commit:!1})},end:()=>{const t=s?.()??{};this._emit("lc-patch",{index:e,patch:t,commit:!0})}}}_skewTan(t){const e=t=>Math.tan((Number(t)||0)*Math.PI/180);return[e(t.skew_x),e(t.skew_y)]}_renderTransform(t,e,i){const s=i.width,o=i.height,a=(e.warp??[]).map(t=>Number(t)||0),[n,r]=this._skewTan(e),l=(t,e)=>[t+n*e+s/2,r*t+e+o/2],c=[[-s/2,-o/2],[s/2,-o/2],[s/2,o/2],[-s/2,o/2]].map(([t,e],i)=>l(t+(a[2*i]??0)/100*s,e+(a[2*i+1]??0)/100*o)),d=[["n",0,-o/2],["e",s/2,0],["s",0,o/2],["w",-s/2,0]],h=(e,l)=>{const c=this._local(e,t),d=[...Array(8)].map((t,e)=>a[e]??0),h=1-n*r||1;this._beginOp(e,t,([t,e])=>{const a=t-c[0],p=e-c[1],u=(a-n*p)/h,g=(p-r*a)/h,m=[...d];return m[2*l]=Math.round(10*(d[2*l]+u/s*100))/10,m[2*l+1]=Math.round(10*(d[2*l+1]+g/o*100))/10,this._readout={left:i.left,top:i.top+i.height,text:"Perspective: drag corners · Enter to finish"},{warp:m}})},p=(a,l)=>{const c=this._local(a,t);this._beginOp(a,t,([t,a],d)=>{const h=t-c[0],p=a-c[1],u=t=>{let e=180*Math.atan(t)/Math.PI;return d.shiftKey&&(e=15*Math.round(e/15)),Math.max(-70,Math.min(70,Math.round(10*e)/10))};let g;return g="n"===l?{skew_x:u(n-h/(o/2))}:"s"===l?{skew_x:u(n+h/(o/2))}:"e"===l?{skew_y:u(r+p/(s/2))}:{skew_y:u(r-p/(s/2))},this._readout={left:i.left,top:i.top+i.height,text:`Slant ${g.skew_x??e.skew_x??0}° × ${g.skew_y??e.skew_y??0}°`},g})};return W`<svg class="tx-outline" width=${s} height=${o}><polygon points=${c.map(t=>t.join(",")).join(" ")}></polygon></svg>
      ${c.map(([t,e],i)=>W`<span class="txh corner" style="left:${t}px;top:${e}px" title="Drag for perspective" @pointerdown=${t=>h(t,i)}></span>`)}
      ${d.map(([t,e,i])=>{const[s,o]=l(e,i);return W`<span class="txh slant ${t}" style="left:${s}px;top:${o}px" title="Drag to slant" @pointerdown=${e=>p(e,t)}></span>`})}`}_renderCrop(t,e,i){const s={top:0,right:0,bottom:0,left:0,...e.crop??{}},o=i.width,a=i.height,n=(e,n)=>{const r=this._local(e,t),l={...s};this._beginOp(e,t,([t,e])=>{const s=(t-r[0])/o*100,c=(e-r[1])/a*100,d={...l},h=(t,e)=>Math.round(10*Math.max(0,Math.min(e,t)))/10;return"top"===n&&(d.top=h(l.top+c,99-l.bottom)),"bottom"===n&&(d.bottom=h(l.bottom-c,99-l.top)),"left"===n&&(d.left=h(l.left+s,99-l.right)),"right"===n&&(d.right=h(l.right-s,99-l.left)),this._readout={left:i.left,top:i.top+i.height,text:`Crop ${d.top}% ${d.right}% ${d.bottom}% ${d.left}%`},{crop:d}})},r=s.left/100*o,l=s.top/100*a,c=o-s.right/100*o,d=a-s.bottom/100*a;return W`<div class="dim" style="left:0;top:0;width:${o}px;height:${l}px"></div>
      <div class="dim" style="left:0;top:${d}px;width:${o}px;height:${a-d}px"></div>
      <div class="dim" style="left:0;top:${l}px;width:${r}px;height:${d-l}px"></div>
      <div class="dim" style="left:${c}px;top:${l}px;width:${o-c}px;height:${d-l}px"></div>
      <div class="crop-frame" style="left:${r}px;top:${l}px;width:${c-r}px;height:${d-l}px"></div>
      <span class="croph h" style="left:${(r+c)/2}px;top:${l}px" @pointerdown=${t=>n(t,"top")}></span>
      <span class="croph h" style="left:${(r+c)/2}px;top:${d}px" @pointerdown=${t=>n(t,"bottom")}></span>
      <span class="croph v" style="left:${r}px;top:${(l+d)/2}px" @pointerdown=${t=>n(t,"left")}></span>
      <span class="croph v" style="left:${c}px;top:${(l+d)/2}px" @pointerdown=${t=>n(t,"right")}></span>`}_gradTarget(t){const e=this.gradEdit.key;if("card"===e)return{g:this.cardGradient,send:t=>({background_gradient:t})};if(!t)return{send:()=>({})};if("shape"===e)return{g:t.shape?.gradient,send:e=>({shape:{...t.shape,gradient:e}})};if(e.startsWith("fx:")){const i=Number(e.slice(3)),s=It(t),o=s[i];return o&&"gradient_overlay"===o.type?{g:Mt(o),send:t=>({effects:s.map((e,s)=>s===i?{...e,gradient:t}:e)})}:{send:()=>({})}}return{g:t.background_gradient,send:t=>({background_gradient:t})}}_renderGradient(t,e,i){const{g:s,send:o}=this._gradTarget(e);if(!s||(s.colors??[]).length<1)return J;const a=i.width,n=i.height,r=s.colors.length,l=s.colors.map((t,e)=>"number"==typeof s.stops?.[e]?s.stops[e]:r>1?e/(r-1)*100:0),c=(t,e)=>{const i=t.map((t,e)=>e).sort((t,i)=>e[t]-e[i]);return{colors:i.map(e=>t[e]),stops:i.map(t=>e[t])}};let d,h;const p="conic"===s.type,u="radial"===s.type;let g=0,m=0,f=0,v=0;const b=Math.max(12,.35*Math.min(a,n)),y=Number(s.angle??(p?0:180));if(p)h=t=>{const e=(y+3.6*t-90)*Math.PI/180;return[a/2+b*Math.cos(e),n/2+b*Math.sin(e)]},d=([t,e])=>{const i=(180*Math.atan2(t,-e)/Math.PI-y+720)%360;return{pos:Math.round(i/3.6*10)/10,dist:Math.abs(Math.hypot(t,e)-b)}};else{if(u)f=Math.sqrt(a*a+n*n)/2;else{const t=y*Math.PI/180,e=Math.abs(a*Math.sin(t))+Math.abs(n*Math.cos(t));f=Math.sin(t)*e/2,v=-Math.cos(t)*e/2,g=-f,m=-v}h=t=>[g+(f-g)*t/100+a/2,m+(v-m)*t/100+n/2],d=([t,e])=>{const i=f-g,s=v-m,o=((t-g)*i+(e-m)*s)/(i*i+s*s||1),a=Math.abs((t-g)*s-(e-m)*i)/Math.sqrt(i*i+s*s||1);return{pos:Math.round(10*Math.max(0,Math.min(100,100*o)))/10,dist:a}}}const _=(e,a)=>{this._beginOp(e,t,([t,e],n)=>{const r="end"===a?t:-t,l="end"===a?e:-e;let c=(180*Math.atan2(r,-l)/Math.PI+360)%360;return c=n.shiftKey?15*Math.round(c/15):Math.round(c),this._readout={left:i.left,top:i.top+i.height,text:`Angle ${c}°`},o({...s,angle:c})})},x=(e,a,n,r)=>{let l={colors:n,stops:r};const h=40/(this.scale||1);this._beginOp(e,t,t=>{const{pos:e,dist:n}=d(t),r=[...l.stops];return r[a]=e,l={colors:l.colors,stops:r},this._removing=n>h&&l.colors.length>2?a:-1,this._readout={left:i.left,top:i.top+i.height,text:this._removing>=0?"Let go to remove this colour":`${e}%`},o({...s,colors:l.colors,stops:r})},()=>{let t=l.colors,e=l.stops;return this._removing===a&&(t=t.filter((t,e)=>e!==a),e=e.filter((t,e)=>e!==a)),this._removing=-1,o({...s,...c(t,e)})})},w=e=>{const{pos:i}=d(this._local(e,t));let a=0;l.forEach((t,e)=>{Math.abs(t-i)<Math.abs(l[a]-i)&&(a=e)});const n=[...s.colors,s.colors[a]],r=[...l,i];x(e,n.length-1,n,r),this._emit("lc-patch",{index:t,patch:o({...s,colors:n,stops:r}),commit:!1})},$=s.colors.map((t,e)=>{const[i,o]=h(l[e]);return W`<span class="gstop ${this._removing===e?"removing":""}" title="Drag along the ${p?"ring":"line"}; drag away to remove"
        style="left:${i}px;top:${o}px;background:${t}" @pointerdown=${t=>x(t,e,[...s.colors],[...l])}></span>`}),k=18/(this.scale||1);if(p){const t=(y-90)*Math.PI/180,e=a/2+(b+k)*Math.cos(t),i=n/2+(b+k)*Math.sin(t);return W`<svg class="grad-line" width=${a} height=${n}>
          <circle cx=${a/2} cy=${n/2} r=${b} class="shadow"></circle>
          <circle cx=${a/2} cy=${n/2} r=${b}></circle>
          <line x1=${a/2} y1=${n/2} x2=${e} y2=${i}></line>
          <circle cx=${a/2} cy=${n/2} r=${b} class="hit" @pointerdown=${w}><title>Click to add a colour</title></circle>
        </svg>
        <span class="gend" title="Drag to turn the gradient" style="left:${e}px;top:${i}px" @pointerdown=${t=>_(t,"end")}></span>
        ${$}`}const[S,M]=h(0),[E,C]=h(100),L=Math.hypot(E-S,C-M)||1,A=(E-S)/L,T=(C-M)/L;return W`<svg class="grad-line" width=${a} height=${n}>
        <line x1=${S} y1=${M} x2=${E} y2=${C} class="shadow"></line>
        <line x1=${S} y1=${M} x2=${E} y2=${C}></line>
        <line x1=${S} y1=${M} x2=${E} y2=${C} class="hit" @pointerdown=${w}><title>Click to add a colour</title></line>
      </svg>
      ${u?J:W`<span class="gend" title="Drag to turn the gradient" style="left:${S-A*k}px;top:${M-T*k}px" @pointerdown=${t=>_(t,"start")}></span>
        <span class="gend" title="Drag to turn the gradient" style="left:${E+A*k}px;top:${C+T*k}px" @pointerdown=${t=>_(t,"end")}></span>`}
      ${$}`}_renderRulers(){const t=this.scale||1,e=[10,25,50,100,200,250,500].find(e=>e*t>=45)??1e3,i=[];for(let t=0;t<=this.W;t+=e)i.push(t);const s=[];for(let t=0;t<=this.H;t+=e)s.push(t);const o=this.rects[this.selected];return W`<div class="ruler top">
        ${i.map(t=>W`<span class="tick" style="left:${t}px"><i>${t}</i></span>`)}
        ${o?W`<span class="mark" style="left:${o.left}px;width:${o.width}px"></span>`:J}
      </div>
      <div class="ruler left">
        ${s.map(t=>W`<span class="tick" style="top:${t}px"><i>${t}</i></span>`)}
        ${o?W`<span class="mark" style="top:${o.top}px;height:${o.height}px"></span>`:J}
      </div>`}render(){const t=1/(this.scale||1);return W`<div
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
      ${this.layers.map((t,e)=>{const i=this.rects[e];if(!i||!i.width)return J;const s=e===this.selected;return!t.folder||s&&"transform"===this.mode?!s&&"transform"===this.mode&&this.layers[this.selected]?.folder?J:W`<div
          class="box ${s?"selected":""} ${this.multi.includes(e)?"multi":""} ${t.locked?"locked":""}"
          data-i=${e}
          style="left:${i.left}px;top:${i.top}px;width:${i.width}px;height:${i.height}px;z-index:${t.folder?1e4:s?9e3:e+1};transform:rotate(${Number(t.rotation??0)}deg)"
          title=${t.name??t.card?.type??t.shape?.type??(t.text?"Text":t.adjust?"Adjustment":"Layer")}
          @pointerdown=${t=>2!==t.button&&this._start(t,e,"move")}
          @contextmenu=${t=>{t.preventDefault(),t.stopPropagation(),this.multi.includes(e)||(this._setMulti([]),this._select(e)),this._emit("lc-context",{index:e,x:t.clientX,y:t.clientY,under:this._under(t.clientX,t.clientY)})}}
        >
          ${t.share?W`<button class="gear" title="Shared space options" @pointerdown=${t=>t.stopPropagation()}
                @click=${t=>{t.stopPropagation(),this._emit("lc-share",e)}}>⚙</button>`:J}
          ${s&&!t.locked&&"transform"===this.mode?this._renderTransform(e,t,i):J}
          ${s&&!t.locked&&"crop"===this.mode?this._renderCrop(e,t,i):J}
          ${s&&!t.locked&&"move"===this.mode&&this.gradEdit?.index===e?this._renderGradient(e,t,i):J}
          ${s&&!t.locked&&"move"===this.mode?W`${$o.map(t=>W`<span class="handle ${t}" @pointerdown=${i=>this._start(i,e,t)}></span>`)}${t._bound?.includes("rotation")?J:W`<span class="rotate" @pointerdown=${t=>this._start(t,e,"rotate")}></span>`}`:J}
          ${s?W`<span class="tag">${t.name??t.card?.type??t.shape?.type}</span>`:J}
        </div>`:J})}
      ${-1===this.gradEdit?.index&&"move"===this.mode&&this.W&&this.H?W`<div class="card-grad" style="width:${this.W}px;height:${this.H}px">${this._renderGradient(-1,void 0,{left:0,top:0,width:this.W,height:this.H})}</div>`:J}
      ${this.grid>0?W`<div class="grid" style="background-size:${this.grid}px ${this.grid}px"></div>`:J}
      ${this.rulers?this._renderRulers():J}
      ${this._readout?W`<div class="readout" style="left:${this._readout.left}px;top:${this._readout.top}px">${this._readout.text}</div>`:J}
      ${this._guides.x.map(t=>W`<div class="guide v" style="left:${t}px"></div>`)}
      ${this._guides.y.map(t=>W`<div class="guide h" style="top:${t}px"></div>`)}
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
  `,customElements.get("layer-card-overlay")||customElements.define("layer-card-overlay",ko);class So extends ct{constructor(){super(...arguments),this.url="",this.fit="cover no-repeat",this.position="center",this.under="transparent",this._shown="",this._next="",this._fading=!1,this._loading=""}willUpdate(t){if(!t.has("url")||this.url===this._shown||this.url===this._loading)return;if(!this._shown)return void(this._shown=this.url);const e=this.url;this._loading=e;const i=new Image,s=()=>{this._loading===e&&(this._loading="",this._next=e,this._fading=!1,requestAnimationFrame(()=>requestAnimationFrame(()=>this._fading=!0)),window.setTimeout(()=>{this._next===e&&(this._shown=e,this._next="",this._fading=!1)},1100))};i.onload=s,i.onerror=s,i.src=e}_bg(t){return`background: url("${t.replace(/"/g,"%22")}") ${this.position} / ${this.fit}, ${this.under}`}render(){return W`<div class="pic" style=${this._bg(this._shown)}></div>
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
  `,customElements.get("layer-card-bg")||customElements.define("layer-card-bg",So);let Mo,Eo=!1,Co=0;const Lo=Element.prototype.getBoundingClientRect,Ao=Element.prototype.getClientRects;function To(t,e){const i=t.map(t=>t.style.getPropertyValue("transform")),s=t.map(t=>t.style.getPropertyPriority("transform"));Co++;try{for(const e of t)e.style.setProperty("transform","none","important");return e()}finally{t.forEach((t,e)=>{i[e]?t.style.setProperty("transform",i[e],s[e]):t.style.removeProperty("transform")}),Co--}}function No(t,e){const i=getComputedStyle(t),s=i.transform;if(!s||"none"===s)return new DOMMatrix;const o=new DOMMatrix(s),a=To(e,()=>Lo.call(t)),n=t.offsetWidth?a.width/t.offsetWidth:1,[r,l]=i.transformOrigin.split(" ").map(t=>parseFloat(t)||0),c=a.left+r*n,d=a.top+l*n;return(new DOMMatrix).translate(c,d).scale(n).multiply(o).scale(1/n).translate(-c,-d)}function zo(t,e,i){if(!Mo)return;const s=Mo.inverse.transformPoint(new DOMPoint(e,i)),o=s.x/(s.w||1),a=s.y/(s.w||1),n=o-e,r=a-i,l=t;for(const[e,i]of[["clientX",o],["clientY",a],["x",o],["y",a],["pageX",l.pageX+n],["pageY",l.pageY+r]])Object.defineProperty(t,e,{value:i,configurable:!0})}function Po(t){if(Mo=void 0,t.button>0)return;const e=t.composedPath();if(e.some(t=>t instanceof HTMLElement&&("LAYER-CARD-OVERLAY"===t.tagName||t.classList?.contains("tap"))))return;const i=function(t){const e=[];for(const i of t)i instanceof HTMLElement&&i.classList.contains("tf")&&e.unshift(i);return e}(e);if(!i.length)return;let s=new DOMMatrix;for(const t of i)s=s.multiply(No(t,i));s.isIdentity||(Mo={chain:i,inverse:s.inverse(),pointerId:t.pointerId},zo(t,t.clientX,t.clientY))}function Oo(t){Mo&&("pointerId"in t&&t.pointerId!==Mo.pointerId||zo(t,t.clientX,t.clientY))}function Ro(t){if(!Mo)return;if("pointerId"in t&&t.pointerId!==Mo.pointerId)return;zo(t,t.clientX,t.clientY);const e=Mo;setTimeout(()=>{Mo===e&&(Mo=void 0)},0)}function jo(t,e){let i=t;for(;i;){if(e.includes(i))return!0;i=i.assignedSlot??i.parentNode??i.host??null}return!1}const Bo=t=>`url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(t)}")`;const Fo=new Map,Do=new Map;function Io(t){const e=new Uint8Array(t);let i="";for(let t=0;t<e.length;t+=32768)i+=String.fromCharCode(...e.subarray(t,t+32768));return btoa(i)}async function qo(t){const e=await fetch(`https://fonts.googleapis.com/css2?family=${encodeURIComponent(t).replace(/%20/g,"+")}:wght@400;700&display=swap`).then(e=>e.ok?e:fetch(`https://fonts.googleapis.com/css2?family=${encodeURIComponent(t).replace(/%20/g,"+")}&display=swap`)),i=await e.text(),s=i.split(/(?=\/\*)/).filter(t=>/\/\*\s*latin\s*\*\//.test(t));let o="";for(const t of s.length?s:[i]){const e=/url\((https:[^)]+)\)/.exec(t);if(!e)continue;const i=await(await fetch(e[1])).arrayBuffer();o+=t.replace(e[1],`data:font/woff2;base64,${Io(i)}`)}return o}const Wo=2;class Ho{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}}class Uo extends Ho{constructor(t){if(super(t),this.it=J,t.type!==Wo)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===J||null==t)return this._t=void 0,this.it=t;if(t===U)return t;if("string"!=typeof t)throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;const e=[t];return e.raw=e,this._t={_$litType$:this.constructor.resultType,strings:e,values:[]}}}Uo.directiveName="unsafeHTML",Uo.resultType=1;const Jo=(t=>(...e)=>({_$litDirective$:t,values:e}))(Uo);function Vo(t,e){const i=t.vw/t.pw,s=Math.min(t.vw/t.cw,t.vh/t.ch);return{min:Math.min(s,i*(e?.min_zoom??100)/100),max:Math.max(s,i*(e?.max_zoom??400)/100),fit:s,one:i}}function Yo(t,e,i){const{min:s,max:o}=Vo(e,i),a=Math.min(o,Math.max(s,t.s)),n=e.cw*a,r=e.ch*a;return{s:a,x:n<=e.vw?(e.vw-n)/2:Math.min(0,Math.max(e.vw-n,t.x)),y:r<=e.vh?(e.vh-r)/2:Math.min(0,Math.max(e.vh-r,t.y))}}function Go(t,e){const{fit:i,one:s}=Vo(t,e),o="center"===e?.start?s:i;return Yo({s:o,x:(t.vw-t.cw*o)/2,y:(t.vh-t.ch*o)/2},t,e)}function Ko(t,e,i,s,o,a){const n=t.s*e;return Yo({s:n,x:i-(i-t.x)/t.s*n,y:s-(s-t.y)/t.s*n},o,a)}function Xo(t){return[`font-size:${Number(t.size??24)}px`,`font-weight:${t.weight??400}`,t.font?`font-family:${t.font}`:"",t.color?`color:${t.color}`:"",`text-align:${t.align??"left"}`,"justify-content:"+("center"===t.align?"center":"right"===t.align?"flex-end":"flex-start"),"align-items:"+("middle"===t.valign?"center":"bottom"===t.valign?"flex-end":"flex-start"),t.line_height?`line-height:${t.line_height}`:"",t.letter_spacing?`letter-spacing:${t.letter_spacing}px`:"",t.transform?`text-transform:${t.transform}`:"",t.padding?`padding:${t.padding}px;box-sizing:border-box`:""].filter(Boolean).join(";")}const Zo="1.2.1";function Qo(t){if(!t||"object"!=typeof t)throw new Error("Invalid configuration");const e=t;if(!Array.isArray(e.layers))throw new Error("layer-card needs a `layers` list");return e.layers.forEach((t,e)=>{if(!t||"object"!=typeof t)throw new Error(`Layer ${e+1} is not an object`);if(t.shape){if("object"!=typeof t.shape||!t.shape.type)throw new Error(`Layer ${e+1}: \`shape\` needs a \`type\``)}else if(t.folder||t.share||t.adjust||t.text||t.picture||t.video||t.control);else if(!t.card||"object"!=typeof t.card||!t.card.type)throw new Error(`Layer ${e+1}${t.name?` (${t.name})`:""} needs a \`card\` with a \`type\`, or a \`shape\``);if(t.overrides&&!Array.isArray(t.overrides))throw new Error(`Layer ${e+1}: \`overrides\` must be a list`);if(t.visibility&&!Array.isArray(t.visibility))throw new Error(`Layer ${e+1}: \`visibility\` must be a list`)}),Ge(e.aspect_ratio),Ye(e.height),e}let ta=0;function ea(t){return!!(Number(t.rotation)||Number(t.skew_x)||Number(t.skew_y)||Array.isArray(t.warp)&&t.warp.some(t=>Number(t)))}class ia extends ct{constructor(){super(...arguments),this.preview=!1,this.expanded=!1,this._scene=null,this._views=[],this._viewKey="",this._slots=[],this._media=[],this._matcher=t=>window.matchMedia(t).matches,this._editing=!1,this._inEditor=!1,this._selected=-1,this._multi=[],this._rects=[],this._scale=1,this._canvasH=0,this._layoutW=0,this._offsetX=0,this._expandBaseW=0,this._offsetY=0,this._zoom=0,this._panX=0,this._panY=0,this._fit=1,this._fxPrefix="lc-fx"+ ++ta,this._configJson="",this._editorOpen=!1,this._showAll=ne().showAll,this._offscreen=!1,this._onTemplate=()=>{this._config&&this._recompute(!1)},this._onVisibility=()=>this._setOffscreen("hidden"===document.visibilityState||this._outOfView),this._outOfView=!1,this._onVideoBlocked=t=>{t.stopPropagation();const e=!!t.detail?.blocked,i=this.renderRoot;for(const s of t.composedPath())s instanceof HTMLElement&&s.getRootNode()===i&&("LAYER-CARD-VIDEO"===s.tagName||s.classList.contains("layer"))&&s.classList.toggle("lc-raise",e&&!this._editing)},this._onBusSelect=t=>{this._editing&&(this._selected=t.detail)},this._onBusMulti=t=>{this._editing&&(this._multi=t.detail??[])},this._onOverlayMulti=t=>{t.stopPropagation();const e=t.detail;this._multi=e,ne().multi=e,re("multi",e)},this._onBusState=()=>{this.preview&&this._config?.scenes?.length&&(ne().scene||void 0)!==(this._scene??void 0)&&this._recompute(!0);const t=ne().active>0;if(t!==this._editorOpen&&(this._editorOpen=t,this._config?.layers.some(t=>Yi(t))&&this.requestUpdate()),ne().showAll!==this._showAll){this._showAll=ne().showAll;for(const t of this._slots)t.el&&(t.el.preview=this._childPreview());this.expanded&&this._recompute(!0)}if(this.expanded){const t=ne();if(0===t.active)return void Be?.close();if(t.configJson&&t.configJson!==this._configJson)try{this.setConfig(JSON.parse(t.configJson))}catch{}}this._checkEditing(),this._editing&&(this._measureEdit(),this.requestUpdate())},this._layout=()=>{const t=this._config;if(!t)return;const e=this._design(),i=this.clientWidth;let s=0,o=1,a=0,n=0;if(this.expanded){const t=this.clientHeight||this._availHeight(),r=48,l=!!(e&&e.width>0&&e.height>0);s=l?e.width:this._wantedWidth()||this._expandBaseW||ne().canvas.width||i-2*r,this._expandBaseW||(this._expandBaseW=s);const c=l?Se(e):this._canvasH;let d=Math.min((i-2*r)/s,c>0?(t-2*r)/c:1/0);(!isFinite(d)||d<=0)&&(d=1),this._fit=d,o=this._zoom>0?this._zoom:d,a=(i-s*o)/2+this._panX,n=Math.max(r/2,(t-c*o)/2)+this._panY}else if(e&&e.width>0&&e.height>0){s=e.width;const n=this._moveMode(),r=fe({width:ke(e),height:Se(e)},i,this._availHeight(),t.fit??"width");if("map"===n&&i>0){const s={w:i,h:Math.round(Se(e)*r)};s.w===this._vp.w&&s.h===this._vp.h||(this._vp=s);const n=this._mapBox();n&&(this._mapView=this._mapView&&this._mapTouched?Yo(this._mapView,n,t.map):Go(n,t.map)),o=this._mapView?.s??r,a=0}else if("horizontal"===n&&i>0){o=r,a=0;const t={w:i,h:Math.round(e.height*r)};t.w===this._vp.w&&t.h===this._vp.h||(this._vp=t)}else o=fe({width:e.width,height:Se(e)},i,this._availHeight(),t.fit??"width"),a=Math.max(0,(i-e.width*o)/2)}else if(this._inEditor){const t=this._wantedWidth();t&&i&&(s=t,o=Math.min(1,i/t))}if(s!==this._layoutW&&(this._layoutW=s),Math.abs(o-this._scale)>5e-4&&(this._scale=o),Math.abs(a-this._offsetX)>.5&&(this._offsetX=a),Math.abs(n-this._offsetY)>.5&&(this._offsetY=n),this.expanded&&Math.abs(o-this._lastZoomSent)>5e-4&&(this._lastZoomSent=o,this.dispatchEvent(new CustomEvent("lc-zoom",{detail:{scale:o,fit:0===this._zoom}}))),this.expanded){const t=`${o.toFixed(4)}|${Math.round(a)}|${Math.round(n)}|${i}|${this.clientHeight}|${this._canvasH}`;t!==this._lastViewSent&&(this._lastViewSent=t,this.dispatchEvent(new CustomEvent("lc-view")))}const r=this.renderRoot?.querySelector(".canvas");r&&r.clientHeight!==this._canvasH&&(this._canvasH=r.clientHeight)},this._lastZoomSent=0,this._lastViewSent="",this._vp={w:0,h:0},this._roFrame=0,this._mapTouched=!1,this._hPage=0,this._vPage=0,this._onHScroll=t=>{const e=t.currentTarget,i=this._vp.w||e.clientWidth,s=i?Math.round(e.scrollLeft/i):0;s!==this._hPage&&(this._hPage=s),this.renderRoot?.querySelectorAll(".dots span").forEach((t,e)=>t.classList.toggle("on",e===s)),this._applyPins()},this._onOverlayPatch=t=>{t.stopPropagation();let e=t.detail;if(!this._config)return;if(-1===e.index)return this._config={...this._config,...e.patch},this._configJson=JSON.stringify(this._config),ne().configJson=this._configJson,this._recompute(!0),void re("patch",e);const i=this._layoutId(),s=this.preview&&ne().scene||void 0;if(s){const t=this._config.layers;e={...e,patch:xe(t[e.index],e.patch,s),more:e.more?.map(e=>({index:e.index,patch:xe(t[e.index],e.patch,s)}))}}else if(i){const t=this._config.layers;e={...e,patch:be(t[e.index],e.patch,i),more:e.more?.map(e=>({index:e.index,patch:be(t[e.index],e.patch,i)}))}}const o=[{index:e.index,patch:e.patch},...e.more??[]].filter(t=>Object.keys(t.patch).length&&this._config.layers[t.index]);if(o.length){const t=[...this._config.layers];for(const e of o)t[e.index]={...t[e.index],...e.patch};this._config={...this._config,layers:t},this._configJson=JSON.stringify(this._config),ne().configJson=this._configJson,this._recompute(!0)}re("patch",e)},this._onOverlayDbl=t=>{const e=this._selected,i=this._config?.layers[e];if(!i?.text||!this.expanded)return;const s=this.renderRoot?.querySelector(`.layer[data-layer="${e}"]:not(.ghost)`),o=s?.getBoundingClientRect();!o||t.clientX<o.left-4||t.clientX>o.right+4||t.clientY<o.top-4||t.clientY>o.bottom+4||(t.stopPropagation(),this._startTextEdit(e,!1))},this._typing=-1,this._onTextRequest=t=>{const e=t.detail;this.expanded&&requestAnimationFrame(()=>this._startTextEdit(e.index,!!e.selectAll))},this._onTextEnd=()=>{this._typing<0||(this._typing=-1,this.renderRoot?.querySelectorAll(".text.typing").forEach(t=>t.classList.remove("typing")))},this._onOverlaySelect=t=>{t.stopPropagation();const e=t.detail;this._selected=e,ne().selected=e,re("select",e)},this._pinFrame=0,this._scrollers=new Set,this._onScroll=()=>{this._pinFrame||(this._pinFrame=requestAnimationFrame(()=>{this._pinFrame=0,this._vertical(),this._applyPins()}))},this._shownPics=new Map,this._onPicture=()=>{this._recompute(!1),this.requestUpdate()},this._size={w:0,h:0},this._editMode=!1,this._checkEditMode=()=>{const t=!this.preview&&new URLSearchParams(window.location.search).has("edit");t!==this._editMode&&(this._editMode=t)},this._scaleRo=new ResizeObserver(t=>{for(const e of t){const t=e.target,i=t.querySelector(":scope > .scale-box, :scope > .clip > .scale-box"),s=Number(t.dataset.bw),o=Number(t.dataset.bh);i&&s&&o&&(i.style.transform=`scale(${t.clientWidth/s}, ${t.clientHeight/o})`)}}),this._local=new Map,this._onLocalAction=t=>{t.stopPropagation(),this._editing||this.runLocalAction(t.detail)},this._clipping=-1,this._clipBoxes=new Map,this._sizes=new Map,this._folderBoxes=new Map,this._folderRo=new ResizeObserver(()=>this._measureFolders()),this._warpRo=new ResizeObserver(t=>{let e=!1;for(const i of t){const t=i.target,s=Number(t.dataset.layer),o=t.offsetWidth,a=t.offsetHeight,n=this._sizes.get(s);n&&n.w===o&&n.h===a||(this._sizes.set(s,{w:o,h:a}),e=!0)}e&&this.requestUpdate()})}static getConfigElement(){return document.createElement("layer-card-editor")}static getStubConfig(){return{aspect_ratio:"16:9",layers:[{name:"Background",card:{type:"markdown",content:" "},x:0,y:0,width:100,height:100},{name:"Clock",card:{type:"clock"},x:5,y:10,width:40,height:"auto",background:"transparent",shadow:{x:0,y:4,blur:12,color:"rgba(0,0,0,0.4)"}}]}}setConfig(t){const e=Qo(t);this._config=e,this._configJson=JSON.stringify(e),this._deps=this._collectDeps(e),this._checkEditing(),this._syncSlots(),this._listenMedia(),this._recompute(!0)}set hass(t){const e=this._hass;this._hass=t,this._inEditor&&!this.expanded&&Be?.open&&function(t){t&&(Fe&&(Fe.hass=t),De&&(De.hass=t))}(t),this._slots.forEach((e,i)=>{e.el&&!1!==this._views[i]?.visible&&(e.el.hass=t)}),this._depsChanged(e,t)&&this._recompute(!1)}get configJson(){return this._configJson}_collectDeps(t){const e=new Set;for(const i of t.layers){if(!ae(i.visibility,e))return;for(const t of i.overrides??[]){if(!ae(t.conditions,e))return;for(const i of Object.values(t.set??{}))Ze(i)&&e.add(i.entity)}for(const t of Ke){const s=i[t];Ze(s)&&e.add(s.entity)}ai(i.text?.content,e),ai(i.picture?.url,e),ai(i.background_image?.url,e),ai(i.video?.url,e),ai(i.background_video?.url,e);for(const t of[i.picture?.fade_with,i.video?.entity,i.background_video?.entity,i.control?.entity])t&&e.add(t);for(const t of[...i.video?.play_when??[],...i.background_video?.play_when??[],...i.animation?.when??[]])for(const i of[t.entity,t.entity_id])"string"==typeof i&&e.add(i)}return ai(t.background_image?.url,e),ai(t.background_video?.url,e),t.background_video?.entity&&e.add(t.background_video.entity),[...e]}_depsChanged(t,e){if(!t||!this._deps||t.user!==e.user)return!0;for(const i of this._deps)if(t.states[i]!==e.states[i])return!0;return!1}get hass(){return this._hass}getCardSize(){const t=this._config?.height;return"string"==typeof t&&t.endsWith("px")?Math.max(1,Math.ceil(parseFloat(t)/50)):6}getGridOptions(){return{columns:12,rows:"auto",min_columns:3}}_childPreview(){return this.preview&&ne().showAll}_camerasPaused(){return this._offscreen||this._editorOpen&&!0===this._config?.layers.some(t=>Yi(t)&&!0!==t.live_in_editor)}_setOffscreen(t){t!==this._offscreen&&(this._offscreen=t,this._config?.layers.some(t=>Yi(t))&&this.requestUpdate())}connectedCallback(){super.connectedCallback(),this.addEventListener("lc-video-blocked",this._onVideoBlocked),this.addEventListener("lc-local-action",this._onLocalAction),this._mapOff??=function(t){const e={pts:new Map,moved:!1,lastTap:-1/0,lastX:0,lastY:0};let i=-1/0;const s=e=>{const i=t.viewport()?.getBoundingClientRect();return{x:e.clientX-(i?.left??0),y:e.clientY-(i?.top??0)}},o=e=>{const i=t.viewport();return!!i&&e.composedPath().includes(i)&&!e.composedPath().some(t=>t instanceof HTMLElement&&t.classList?.contains("map-ui"))},a=()=>{const i=[...e.pts.values()],s=t.get();if(i.length>=2){const t=Math.hypot(i[0].x-i[1].x,i[0].y-i[1].y)||1;e.start={v:s,x:0,y:0,d:t,cx:(i[0].x+i[1].x)/2,cy:(i[0].y+i[1].y)/2}}else e.start=1===i.length?{v:s,x:i[0].x,y:i[0].y,d:0,cx:0,cy:0}:void 0},n=i=>{t.box()&&o(i)&&("mouse"!==i.pointerType||0===i.button)&&(e.pts.set(i.pointerId,s(i)),1===e.pts.size&&(e.moved=!1),a(),e.pts.size>=2&&(e.moved=!0,t.cancelTap()))},r=i=>{if(!e.pts.has(i.pointerId)||!e.start)return;e.pts.set(i.pointerId,s(i));const o=t.box();if(!o)return;const a=[...e.pts.values()],n=e.start;if(a.length>=2&&n.d){const e=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1,s=(a[0].x+a[1].x)/2,r=(a[0].y+a[1].y)/2,l=n.v.s*(e/n.d),c=(n.cx-n.v.x)/n.v.s,d=(n.cy-n.v.y)/n.v.s;return t.set(Yo({s:l,x:s-c*l,y:r-d*l},o,t.cfg())),void i.preventDefault()}const r=a[0].x-n.x,l=a[0].y-n.y;if(e.moved||!(Math.hypot(r,l)<8)){if(!e.moved){e.moved=!0,t.cancelTap();try{t.el.setPointerCapture(i.pointerId)}catch{}}t.set(Yo({s:n.v.s,x:n.v.x+r,y:n.v.y+l},o,t.cfg())),i.preventDefault()}},l=o=>{if(!e.pts.has(o.pointerId))return;const n=s(o);if(e.pts.delete(o.pointerId),e.moved)o.stopPropagation(),i=performance.now();else if(0===e.pts.size){const i=o.composedPath().some(t=>t instanceof HTMLElement&&(t.classList?.contains("tap")||"LAYER-CARD-CONTROL"===t.tagName)),s=performance.now();if(!i&&s-e.lastTap<300&&Math.hypot(n.x-e.lastX,n.y-e.lastY)<30){e.lastTap=0;const i=t.box(),s=t.cfg()?.double_tap??"zoom";if(i&&"none"!==s){const e=t.get(),{max:o}=Vo(i,t.cfg());"reset"===s||e.s>=.98*o?t.set(Go(i,t.cfg()),!0):t.set(Ko(e,2,n.x,n.y,i,t.cfg()),!0)}}else e.lastTap=s,e.lastX=n.x,e.lastY=n.y}0===e.pts.size?(e.start=void 0,t.idle()):a()},c=t=>{performance.now()-i<400&&(t.stopPropagation(),t.preventDefault())},d=e=>{if(!e.ctrlKey||!o(e))return;const i=t.box();if(!i)return;e.preventDefault();const a=s(e);t.set(Ko(t.get(),Math.exp(.01*-e.deltaY),a.x,a.y,i,t.cfg())),t.idle()},h=t.el;return h.addEventListener("pointerdown",n,!0),h.addEventListener("pointermove",r,!0),h.addEventListener("pointerup",l,!0),h.addEventListener("pointercancel",l,!0),h.addEventListener("click",c,!0),h.addEventListener("wheel",d,{passive:!1,capture:!0}),()=>{h.removeEventListener("pointerdown",n,!0),h.removeEventListener("pointermove",r,!0),h.removeEventListener("pointerup",l,!0),h.removeEventListener("pointercancel",l,!0),h.removeEventListener("click",c,!0),h.removeEventListener("wheel",d,!0)}}({el:this,viewport:()=>"map"===this._moveMode()?this.renderRoot?.querySelector("ha-card"):null,box:()=>"map"===this._moveMode()?this._mapBox():void 0,cfg:()=>this._config?.map,get:()=>this._mapView??{s:this._scale||1,x:0,y:0},set:(t,e)=>this._setMapView(t,e),cancelTap:()=>{const t=this._tapState;t?.timer&&window.clearTimeout(t.timer),t?.pending&&window.clearTimeout(t.pending),this._tapState=void 0},idle:()=>this._mapIdle()}),this._editorOpen=ne().active>0,this._io||"undefined"==typeof IntersectionObserver||(this._io=new IntersectionObserver(([t])=>{this._outOfView=!t.isIntersecting,this._onVisibility()}),this._io.observe(this)),document.addEventListener("visibilitychange",this._onVisibility),window.addEventListener("resize",this._layout),this._hostRo||(this._hostRo=new ResizeObserver(()=>{cancelAnimationFrame(this._roFrame),this._roFrame=requestAnimationFrame(()=>this._layout())}),this._hostRo.observe(this)),this._checkEditMode(),window.addEventListener("location-changed",this._checkEditMode),window.addEventListener("popstate",this._checkEditMode),window.addEventListener(Zt,this._onTemplate),this._listenMedia();const t=ne();this.preview||t.cards.add(this),t.addEventListener("select",this._onBusSelect),t.addEventListener("multi",this._onBusMulti),t.addEventListener("state",this._onBusState),t.addEventListener("edit-text-request",this._onTextRequest),t.addEventListener("edit-text-end",this._onTextEnd),this._checkEditing()}disconnectedCallback(){super.disconnectedCallback(),this._mapOff?.(),this._mapOff=void 0,window.clearTimeout(this._springTimer),window.clearTimeout(this._snapTimer),this._unlistenScroll(),window.clearInterval(this._picTimer),this._picTimer=void 0,this._io?.disconnect(),this._io=void 0,document.removeEventListener("visibilitychange",this._onVisibility),window.removeEventListener("resize",this._layout),this._hostRo?.disconnect(),this._hostRo=void 0,window.removeEventListener("location-changed",this._checkEditMode),window.removeEventListener("popstate",this._checkEditMode),window.removeEventListener(Zt,this._onTemplate),this._sizeRo?.disconnect(),this._sizeRo=void 0,this._unlistenMedia();const t=ne();t.cards.delete(this),t.removeEventListener("select",this._onBusSelect),t.removeEventListener("multi",this._onBusMulti),t.removeEventListener("state",this._onBusState),t.removeEventListener("edit-text-request",this._onTextRequest),t.removeEventListener("edit-text-end",this._onTextEnd),this._stopEditTimer(),this._pageDefs?.remove(),this._pageDefs=void 0}_checkEditing(){const t=ne(),e=!!this.preview&&t.active>0&&!!this._config&&t.configJson===this._configJson;e!==this._inEditor&&(this._inEditor=e,this._layout());const i=e&&this.expanded;i!==this._editing&&(this._editing=i,i?(this._selected=t.selected,this._multi=t.multi,this._editTimer=window.setInterval(()=>this._measureEdit(),1e3)):this._stopEditTimer(),this._layout())}_stopEditTimer(){this._editTimer&&window.clearInterval(this._editTimer),this._editTimer=void 0}_wantedWidth(){const t=ne();return"custom"===t.widthMode?Math.max(100,t.customWidth):"auto"===t.widthMode?t.dashWidth:0}_availHeight(){const t=parseFloat(getComputedStyle(this).getPropertyValue("--header-height"))||56;return window.innerHeight-t-16}_moveMode(){const t=this._config;if(!t||this.expanded||this._inEditor||this._editing)return;const e=this._design();if(!e||!(e.width>0&&e.height>0))return;const i=t.movement??((e.pages??1)>1?"vertical":void 0);return"horizontal"===i?(e.pages_across??1)>1?"horizontal":void 0:"vertical"===i?(e.pages??1)>1?"vertical":void 0:"map"===i?"map":void 0}_mapBox(){const t=this._design();if(t&&this._vp.w&&this._vp.h)return{vw:this._vp.w,vh:this._vp.h,cw:t.width,ch:t.height,pw:ke(t),ph:Se(t)}}_setMapView(t,e=!1){this._mapView=t,this._mapTouched=!0,this._scale=t.s,window.clearTimeout(this._springTimer),this._applyMap(e)}_applyMap(t=!1){const e=this._mapView,i=this.renderRoot?.querySelector(".scaler");if(!e||!i)return;i.style.transition=t?"transform 0.35s ease":"",i.style.transform=`translate(${e.x}px, ${e.y}px) scale(${e.s})`,t&&window.setTimeout(()=>i.style.transition="",400);const s=this._mapBox(),o=this.renderRoot?.querySelector(".mm-view");if(o&&s){const t=Math.max(0,-e.x/e.s/s.cw),i=Math.max(0,-e.y/e.s/s.ch);o.style.left=100*t+"%",o.style.top=100*i+"%",o.style.width=100*Math.min(1-t,s.vw/e.s/s.cw)+"%",o.style.height=100*Math.min(1-i,s.vh/e.s/s.ch)+"%"}const a=this.renderRoot?.querySelector(".map-reset");if(a&&s){const t=Go(s,this._config?.map);a.classList.toggle("off",Math.abs(t.s-e.s)<.001&&Math.abs(t.x-e.x)<1&&Math.abs(t.y-e.y)<1)}this._applyPins()}_mapIdle(){window.clearTimeout(this._springTimer);const t=Number(this._config?.map?.spring_back)||0;t>0&&(this._springTimer=window.setTimeout(()=>this._mapReset(),1e3*t))}_mapReset(){const t=this._mapBox();t&&(this._setMapView(Go(t,this._config?.map),!0),this._mapTouched=!1)}_mapZoom(t){const e=this._mapBox();e&&this._mapView&&(this._setMapView(Ko(this._mapView,t,e.vw/2,e.vh/2,e,this._config?.map),!0),this._mapIdle())}_goHPage(t){const e=this.renderRoot?.querySelector(".hscroller");if(!e)return;const i=t*(this._vp.w||e.clientWidth);e.scrollTo({left:i,behavior:"smooth"}),window.setTimeout(()=>{Math.abs(e.scrollLeft-i)>2&&e.scrollTo({left:i})},700)}_vertical(){const t=this._config,e=this._design(),i=this.renderRoot?.querySelector(".canvas");if(!t||!e||!i||"vertical"!==this._moveMode())return;const s=e.pages??1,o=i.getBoundingClientRect(),a=o.height/s,n=parseFloat(getComputedStyle(this).getPropertyValue("--header-height"))||56,r=Math.max(0,Math.min(s-1,Math.round((n-o.top)/a)));this._vPage=r;const l=this.renderRoot?.querySelector(".dots");if(l){l.querySelectorAll("span").forEach((t,e)=>t.classList.toggle("on",e===r));const e=Math.max(0,n-o.top),i=Math.min(o.height,window.innerHeight-o.top),s=t.page_dots,a="top"===s?e+8:"bottom"===s?i-24:(e+i)/2;l.style.top=`${Math.max(0,Math.min(o.height-16,a))}px`}t.pages_snap&&(window.clearTimeout(this._snapTimer),this._snapTimer=window.setTimeout(()=>{const t=i.getBoundingClientRect();if(t.top>n+2||t.bottom<window.innerHeight-2)return;const e=Math.max(0,Math.min(s-1,Math.round((n-t.top)/(t.height/s))));Math.abs(t.top+e*(t.height/s)-n)>4&&this._scrollToPage(e+1)},180))}get viewInfo(){const t=this._design(),e=t&&t.width>0&&t.height>0?t.height:this._canvasH;return{scale:this._scale||1,offsetX:this._offsetX,offsetY:this._offsetY,viewW:this.clientWidth,viewH:this.clientHeight,canvasW:this._layoutW,canvasH:e}}zoomTo(t,e,i){if(!this.expanded)return;if(t<=0)return this._zoom=0,this._panX=0,this._panY=0,void this._layout();t=Math.min(32,Math.max(.05,t));const s=this._scale||1,o=this.clientWidth,a=this.clientHeight,n=e??o/2,r=i??a/2,l=(n-this._offsetX)/s,c=(r-this._offsetY)/s,d=this._design()?.height||this._canvasH;this._zoom=t,this._panX=n-l*t-(o-this._layoutW*t)/2,this._panY=r-c*t-(a-d*t)/2,this._layout()}remoteDrag(t,e=.5){return this._overlayEl()?.remoteDrag(t,e)??!1}_overlayEl(){return this.renderRoot?.querySelector("layer-card-overlay")}cancelDrag(){this._overlayEl()?.cancelDrag()}nudge(t,e=!1){this._overlayEl()?.nudge(t,e)}zoomBy(t,e,i){this.zoomTo((this._scale||1)*t,e,i)}panBy(t,e){this.expanded&&(0===this._zoom&&(this._zoom=this._scale),this._panX+=t,this._panY+=e,this._layout())}get zoom(){return this._scale}get fitZoom(){return this._fit}_measureEdit(){if(!this._editing)return;const t=this.renderRoot?.querySelector(".canvas");if(!t)return;this._layout();const e=this._config?.layers??[],i=Ee(e),s={left:0,top:0,width:0,height:0},o=e.map((o,a)=>{if(o.folder){const t=this._folderBox(a);return t?{left:t.x,top:t.y,width:t.w,height:t.h}:s}const n=void 0!==o.parent?i.get(o.parent):void 0;if(void 0!==n&&e[n]?.share&&!o.share)return s;const r=this.renderRoot?.querySelector(`.layer[data-layer="${a}"]`);if(!r||"none"===r.style.display||!r.offsetParent)return s;let l=r.offsetLeft,c=r.offsetTop,d=r.offsetParent;for(;d&&d!==t&&d.classList.contains("layer");)l+=d.offsetLeft,c+=d.offsetTop,d=d.offsetParent;return{left:l,top:c,width:r.offsetWidth,height:r.offsetHeight}});JSON.stringify(o)!==JSON.stringify(this._rects)&&(this._rects=o);const a=ne(),n={width:t.clientWidth,height:t.clientHeight};JSON.stringify(a.rects)===JSON.stringify(o)&&JSON.stringify(a.canvas)===JSON.stringify(n)||(a.rects=o,a.canvas=n,re("measured"))}_startTextEdit(t,e){const i=this.renderRoot?.querySelector(`.layer[data-layer="${t}"]:not(.ghost)`),s=i?.querySelector(".text");if(!i||!s)return;const o=i.getBoundingClientRect(),a=getComputedStyle(s),n=[`font-family:${a.fontFamily}`,`font-size:${a.fontSize}`,`font-weight:${a.fontWeight}`,`font-style:${a.fontStyle}`,`color:${a.color}`,`line-height:${a.lineHeight}`,`letter-spacing:${a.letterSpacing}`,`text-align:${a.textAlign}`,`text-transform:${a.textTransform}`,`padding:${a.padding}`,`white-space:${a.whiteSpace}`,`overflow-wrap:${a.overflowWrap}`,"justify-content:"+("center"===a.alignItems?"center":"flex-end"===a.alignItems?"flex-end":"flex-start"),`text-shadow:${a.textShadow}`].join(";"),r=Number(this._config?.layers[t]?.rotation)||0;this._typing=t,s.classList.add("typing"),re("edit-text",{index:t,selectAll:e,cx:o.left+o.width/2,cy:o.top+o.height/2,w:s.offsetWidth,h:s.offsetHeight,scale:this._scale||1,rotation:Ze(r)?0:r,css:n})}_overlayLayers(){const t=this._layoutId(),e=this._sceneId();return(this._config?.layers??[]).map((i,s)=>{const o=we(ye(i,t),e),a=Ke.filter(t=>Ze(o[t]));if(!a.length)return o;const n=this._views[s]?.settings??{},r={...o,_bound:a};for(const t of a)r[t]=n[t];return r})}_scrolled(){let t=window.scrollY||0,e=this,i=0;for(;e&&i++<200;){const i=e.parentElement??(e.getRootNode().host||null);i instanceof HTMLElement&&i.scrollTop>0&&(t+=i.scrollTop),e=i}return t}_listenScroll(){const t=new Set([window]);let e=this,i=0;for(;e&&i++<200;){const i=e.parentElement??(e.getRootNode().host||null);if(i instanceof HTMLElement){const e=getComputedStyle(i).overflowY;"auto"!==e&&"scroll"!==e&&"overlay"!==e||t.add(i)}e=i}for(const e of this._scrollers)t.has(e)||e.removeEventListener("scroll",this._onScroll);for(const e of t)this._scrollers.has(e)||e.addEventListener("scroll",this._onScroll,{passive:!0});this._scrollers=t}_unlistenScroll(){for(const t of this._scrollers)t.removeEventListener("scroll",this._onScroll);this._scrollers.clear()}_applyPins(){const t=this._config?.layers??[];if(!t.some(t=>t.pinned))return;const e=this._moveMode();if("map"===e||"horizontal"===e)return void this._applyPinsMoving(e);const i=this.expanded||this._editing||this._inEditor,s=this._scale||1,o=i?0:this._scrolled()/s,a=this.renderRoot?.querySelector(".canvas"),n=a?.clientHeight??0;t.forEach((t,e)=>{if(!t.pinned||t.folder)return;const i=Array.from(this.renderRoot?.querySelectorAll(`.layer[data-layer="${e}"]`)??[]),s=i.find(t=>!t.classList.contains("ghost"));if(!s)return;const a=s.offsetTop-(parseFloat(s.style.marginTop)||0),r=Math.max(0,n-(a+s.offsetHeight)),l=Math.min(o,r);for(const t of i)t.style.marginTop=l>0?`${l}px`:""})}_applyPinsMoving(t){const e=this._config?.layers??[],i=this._mapBox(),s=this._mapView,o="map"===t&&i?Go(i,this._config?.map):void 0,a=this.renderRoot?.querySelector(".hscroller"),n="horizontal"===t&&a?a.scrollLeft/(this._scale||1):0;e.forEach((e,i)=>{if(!e.pinned||e.folder)return;const a=Array.from(this.renderRoot?.querySelectorAll(`.layer[data-layer="${i}"]`)??[]);for(const e of a){if(e.style.marginTop="","horizontal"===t){e.style.translate=n?`${n}px 0px`:"";continue}if(!s||!o)continue;const i=e.offsetLeft+e.offsetWidth/2,a=e.offsetTop+e.offsetHeight/2,r=(o.x+o.s*i-s.x)/s.s-i,l=(o.y+o.s*a-s.y)/s.s-a;e.style.translate=`${r}px ${l}px`,e.style.scale=String(o.s/s.s)}})}_shrinkText(){const t=this.renderRoot?.querySelectorAll(".text.shrink");if(t?.length)for(const e of t){const t=Number(e.dataset.size)||24;e.style.fontSize=`${t}px`;for(let i=0;i<4;i++){const i=Math.max(e.scrollHeight/Math.max(1,e.clientHeight),e.scrollWidth/Math.max(1,e.clientWidth));if(i<=1.01)break;const s=parseFloat(e.style.fontSize)||t;e.style.fontSize=`${Math.max(6,Math.floor(s/i*.98))}px`}}}_scanPictures(){const t=this._config?.layers??[];let e=!1;t.forEach((t,i)=>{if(!(t.effects??[]).some(t=>"dominant_color"===t.type&&!1!==t.enabled))return void(this._shownPics.delete(i)&&(e=!0));const s=this.renderRoot?.querySelector(`.layer[data-layer="${i}"]:not(.ghost)`),o=s?function(t){let e,i=0;const s=(t,i)=>{if(!t||t.startsWith("data:image/svg"))return;const s=i.getBoundingClientRect(),o=s.width*s.height;o>64&&(!e||o>e.area)&&(e={url:t,area:o})},o=t=>{for(const e of Array.from(t.children)){if(++i>3e3)return;if(!e.classList?.contains("ghost")){if(e instanceof HTMLImageElement)s(e.currentSrc||e.src,e);else if(e instanceof HTMLVideoElement)s(e.poster,e);else if(e instanceof HTMLElement){const t=e.style.backgroundImage||(e.getBoundingClientRect().width>40?getComputedStyle(e).backgroundImage:""),i=t&&"none"!==t?/url\(["']?([^"')]+)["']?\)/.exec(t):null;i&&s(i[1],e)}e.shadowRoot&&o(e.shadowRoot),o(e)}}};return o(t),e?.url}(s):void 0;o!==this._shownPics.get(i)&&(o?this._shownPics.set(i,o):this._shownPics.delete(i),e=!0)}),e&&this._onPicture()}_recompute(t){if(!this._config)return;const e=this._hass??{states:{}};let i;try{const t=this._layoutId(),s=Date.now(),o=this.expanded&&ne().showAll,a=this._onPicture,n=this._shownPics,r=this._sceneId();null!==this._scene&&(this._scene??void 0)!==r&&this._views.length&&this._startMorph(),this._scene=r??void 0;const l=this._morph&&s<this._morph.until?this._morph.shown:void 0,c=(i,c,d)=>Oi(i,c,e,this._matcher,this._fxPrefix,{layout:t,scene:r,fadeHidden:l?.has(c),now:s,color:d,showAll:o,onPicture:a,shownPicture:n.get(c),local:this._local});i=this._config.layers.map((t,e)=>c(t,e)),this._config.layers.forEach((t,e)=>{if(!0!==t.auto_color)return;const s=this._autoColor(e,i);s&&(i[e]=c(t,e,s))})}catch(t){return this._error=t.message,void this.requestUpdate()}this._error=void 0;const s=JSON.stringify(i.map(t=>[t.visible,t.style,t.clip,t.effects,t.bg,t.text,t.picture,t.video,t.videoPlaying,t.bgVideo]));(t||s!==this._viewKey)&&(this._viewKey=s,this._hass&&i.forEach((e,i)=>{const s=this._slots[i]?.el;e.visible&&s&&(t||!1===this._views[i]?.visible)&&(s.hass=this._hass)}),this._views=i)}_getHelpers(){return this._helpers||(this._helpers=window.loadCardHelpers?window.loadCardHelpers():Promise.reject(new Error("Home Assistant card helpers are not available"))),this._helpers}_syncSlots(){const t=this._config?.layers??[],e=new Map;for(const t of this._slots){const i=e.get(t.key)??[];i.push(t),e.set(t.key,i)}this._slots=t.map(t=>{if(!t.card)return{key:"none"};const i=JSON.stringify(t.card),s=e.get(i)?.shift();if(s)return s;const o={key:i};return this._createChild(o,t),o})}async _createChild(t,e){try{const i=(await this._getHelpers()).createCardElement(e.card);this._hass&&(i.hass=this._hass),i.preview=this._childPreview(),i.addEventListener("ll-rebuild",i=>{i.stopPropagation(),this._createChild(t,e)},{once:!0}),t.el=i}catch(i){const s=document.createElement("div");s.className="child-error",s.textContent=`Layer "${e.name??e.card?.type}": ${i.message}`,t.el=s}this.requestUpdate()}_listenMedia(){if(this._unlistenMedia(),!this._config||!this.isConnected||"function"!=typeof window.matchMedia)return;const t=new Set;let e=!1;for(const i of this._config.layers){se(i.visibility,t),e||=oe(i.visibility);for(const s of i.overrides??[])se(s.conditions,t),e||=oe(s.conditions)}for(const e of this._config.layouts??[])e.media&&t.add(e.media);e||=this._config.layers.some(t=>function(t){if(!t)return!1;for(const e of t.matchAll(ti)){const[t,...i]=oi(e[1]);if("now"===t||i.some(t=>/^ago\b/.test(t)))return!0}return!1}(t.text?.content));const i=this._config.layers.some(t=>"turns"===t.share?.arrange),s=this._config.layers.some(t=>Number(t.background_image?.refresh)>0)||Number(this._config.background_image?.refresh)>0;if(i||e||s){let t=0;this._clockTimer=window.setInterval(()=>{t++,i&&this.requestUpdate(),t%30==0&&this._recompute(!1)},1e3)}for(const e of t){const t=window.matchMedia(e),i=()=>{this._recompute(!1),this._layout()};t.addEventListener("change",i),this._media.push({mql:t,fn:i})}}_unlistenMedia(){for(const{mql:t,fn:e}of this._media)t.removeEventListener("change",e);this._media=[],this._clockTimer&&window.clearInterval(this._clockTimer),this._clockTimer=void 0}_syncPageDefs(){const t=this.isConnected&&this._views.some(t=>t.effects.some(t=>!1!==t.enabled&&jt(t)));if(!t)return this._pageDefs?.remove(),void(this._pageDefs=void 0);this._pageDefs||(this._pageDefs=document.createElementNS("http://www.w3.org/2000/svg","svg"),this._pageDefs.setAttribute("aria-hidden","true"),this._pageDefs.setAttribute("width","0"),this._pageDefs.setAttribute("height","0"),this._pageDefs.style.cssText="position:absolute;width:0;height:0;overflow:hidden",document.body.appendChild(this._pageDefs)),rt(H`${this._views.map((t,e)=>[t.effects.map((t,i)=>!1!==t.enabled?Dt(t,`${this._fxPrefix}-${e}-${i}`,this._fxSize(e))??J:J),t.ghosts.map(({e:t,j:i})=>Nt(t,`${this._fxPrefix}-${e}-g${i}`)??J)])}`,this._pageDefs)}updated(t){const e="vertical"===this._moveMode()&&!!(this._config?.page_dots&&"none"!==this._config.page_dots||this._config?.pages_snap),i=!!this._config?.layers.some(t=>t.pinned);i||e?this._listenScroll():this._unlistenScroll(),i&&this._applyPins(),e&&this._vertical();const s=(this._config?.layers??[]).some(t=>(t.effects??[]).some(t=>"dominant_color"===t.type));if(s&&!this._picTimer?(this._picTimer=window.setInterval(()=>this._scanPictures(),2e3),requestAnimationFrame(()=>this._scanPictures())):!s&&this._picTimer&&(window.clearInterval(this._picTimer),this._picTimer=void 0),this.renderRoot?.querySelectorAll(".scale-locked").forEach(t=>this._scaleRo.observe(t)),this.renderRoot?.querySelectorAll(".warped, .gradfx").forEach(t=>this._warpRo.observe(t)),this._measureClips(),this._syncPageDefs(),this._shrinkText(),"map"===this._moveMode()&&this._applyMap(),!this._sizeRo){const t=this.renderRoot?.querySelector(".canvas");t&&(this._sizeRo=new ResizeObserver(([t])=>{const e=Math.round(t.contentRect.width),i=Math.round(t.contentRect.height);e===this._size.w&&i===this._size.h||(this._size={w:e,h:i})}),this._sizeRo.observe(t))}if(t.has("preview")){this.preview?ne().cards.delete(this):this.isConnected&&ne().cards.add(this);for(const t of this._slots)t.el&&(t.el.preview=this._childPreview());this._checkEditing()}requestAnimationFrame(()=>this._measureFolders()),this._editing?requestAnimationFrame(()=>this._measureEdit()):requestAnimationFrame(()=>this._layout())}_sceneId(){const t=this._config?.scenes;if(!t?.length)return;if(this.preview&&ne().active>0)return ne().scene||void 0;if(void 0!==this._pickedScene)return this._pickedScene||void 0;const e=this._hass??{states:{}};for(const i of t)if(i.when?.length&&ie(i.when,e,this._matcher))return i.id}pickScene(t){const e=this._config?.scenes??[];if("next"===t){const i=["",...e.map(t=>t.id)],s=this._sceneId()??"";t=i[(i.indexOf(s)+1)%i.length]}this._pickedScene=t,this._recompute(!0)}_mm(){const t=this._config?.magic_move??{};return{dur:Math.max(0,Number(t.duration??700)),ease:t.easing||"cubic-bezier(.4,0,.2,1)",stagger:Math.max(0,Number(t.stagger??0))}}_startMorph(){const{dur:t,stagger:e}=this._mm();this._morph&&window.clearTimeout(this._morph.timer);const i=new Set;this._views.forEach((t,e)=>t.visible&&!t.settings.hidden&&i.add(e));const s=t+e*(this._config?.layers.length??0);this._morph={until:Date.now()+s,shown:i,timer:window.setTimeout(()=>{this._morph=void 0,this._recompute(!0)},s+30)},this.updateComplete.then(()=>{this._views.forEach((s,o)=>{if(i.has(o)||!s.visible||s.settings.hidden)return;const a=this.renderRoot?.querySelector(`.layer[data-layer="${o}"]`);a?.animate?.([{opacity:0},{}],{duration:t,delay:e*o,easing:this._mm().ease,fill:"backwards"})})})}_layoutId(){const t=this._config?.layouts;if(t?.length){if(void 0!==this.forceLayout)return this.forceLayout||void 0;if(this.preview&&ne().active>0)return ne().layout||void 0;for(const e of t)if(e.media&&this._matcher(e.media))return e.id}}_design(){return this._config?$e(this._config,this._layoutId()):void 0}_autoColor(t,e){const i=this._config,s=this._design(),o=s?.width||this._size.w||1e3,a=s?.height||this._size.h||600,n=(t,e,i)=>{if("number"==typeof t)return t/100*e;const s=String(t??"");return s.endsWith("px")?parseFloat(s):s.endsWith("%")?parseFloat(s)/100*e:i},r=t=>{const i=e[t].settings;return{x:n(i.x,o,0),y:n(i.y,a,0),w:n(i.width,o,o),h:n(i.height,a,40)}},l=r(t),c=l.x+l.w/2,d=l.y+Math.min(l.h,40)/2,h=Ee(i.layers);let p;const u=t=>(p??=getComputedStyle(this)).getPropertyValue(t).trim(),g=()=>this._recompute(!0),m=t=>{const e=(t?.colors??[]).map(ut).filter(t=>!!t&&t[3]>.3);return e.length?e.reduce((t,e)=>t+gt(e),0)/e.length:void 0},f=(t,e,i)=>{if(i?.url)return function(t,e){const i=mt.get(t);if("loading"===i)return void ft.get(t)?.add(e);if(void 0!==i)return i;if("undefined"==typeof Image)return null;mt.set(t,"loading"),ft.set(t,new Set([e]));const s=()=>{const e=ft.get(t);ft.delete(t),e?.forEach(t=>t())},o=new Image;o.crossOrigin="anonymous",o.onload=()=>{try{const e=document.createElement("canvas");e.width=16,e.height=16;const i=e.getContext("2d");i.drawImage(o,0,0,16,16);const s=i.getImageData(0,0,16,16).data;let a=0;for(let t=0;t<s.length;t+=4)a+=gt([s[t],s[t+1],s[t+2]]);mt.set(t,a/(s.length/4))}catch{mt.set(t,null)}s()},o.onerror=()=>{mt.set(t,null),s()},o.src=t}(i.url,g)??null;if(e)return m(e);if("string"==typeof t&&"default"!==t){if("transparent"===t||"none"===t)return;const e=ut(t);return e&&e[3]>.4?gt(e):void 0}};for(let s=t-1;s>=0;s--){const t=i.layers[s],o=e[s];if(!o?.visible||o.settings.hidden||t.folder||t.adjust||t.text||t.share)continue;const a=void 0!==t.parent?h.get(t.parent):void 0;if(void 0!==a&&i.layers[a]?.share)continue;const n=r(s);if(c<n.x||c>n.x+n.w||d<n.y||d>n.y+n.h)continue;let l;if(t.shape)l=t.shape.gradient?m(t.shape.gradient):gt(ut(t.shape.fill??"#03a9f4")??[3,169,244,1]);else if(l=f(o.settings.background,o.settings.background_gradient,o.settings.background_image),void 0===l&&(void 0===o.settings.background||"default"===o.settings.background)){const t=ut(u("--ha-card-background")||u("--card-background-color")||"#ffffff");l=t?gt(t):void 0}if(null===l)return;if(void 0!==l)return l>.3?"#141414":"#ffffff"}let v=f(i.background,i.background_gradient,i.background_image);if(null!==v){if(void 0===v){const t=ut("transparent"===i.background?u("--primary-background-color")||"#fafafa":u("--ha-card-background")||u("--card-background-color")||"#ffffff");v=t?gt(t):1}return v>.3?"#141414":"#ffffff"}}runLocalAction(t){const e=t=>Array.isArray(t)?t.map(String):null==t||""===t?[]:[String(t)],i=new Map(this._local),s=this._config?.layers??[],o=t=>{if(this._local.has(t))return this._local.get(t);const e=s.find(e=>Pi(e)===t);return!!e&&!e.hidden};for(const i of e(t.hide))this._local.set(i,!1);for(const i of e(t.show))this._local.set(i,!0);for(const i of e(t.toggle))this._local.set(i,!o(i));if(void 0!==t.page&&this._scrollToPage(Number(t.page)),void 0!==t.scene&&"next"!==t.scene&&(this._pickedScene=String(t.scene)),"next"===t.scene)return void this.pickScene("next");const a=Number(t.reset_after);a>0&&(window.clearTimeout(this._localTimer),this._localTimer=window.setTimeout(()=>{this._local=i,this._recompute(!0),this.requestUpdate()},1e3*a)),this._recompute(!0),this.requestUpdate()}_scrollToPage(t){const e=$e(this._config,this._layoutId()),i=e?.pages??1,s=this.renderRoot?.querySelector(".canvas");if(!s||!e)return;const o=Math.max(1,Math.min(i,Math.round(t)||1)),a=s.getBoundingClientRect(),n=a.top+a.height/i*(o-1);let r=this,l=0;for(;r&&l++<200;){const t=r.parentElement??(r.getRootNode().host||null);if(t instanceof HTMLElement&&/auto|scroll|overlay/.test(getComputedStyle(t).overflowY)&&t.scrollHeight>t.clientHeight)return void t.scrollBy({top:n-t.getBoundingClientRect().top,behavior:"smooth"});r=t}window.scrollBy({top:n,behavior:"smooth"})}_fireAction(t,e){const i=this._config?.layers[t];if(!i)return;const s=i[`${e}_action`];if("layer-card"===s?.action)return this.runLocalAction(s);const o={entity:i.entity??i.card?.entity,tap_action:i.tap_action,hold_action:i.hold_action,double_tap_action:i.double_tap_action};this.dispatchEvent(new CustomEvent("hass-action",{detail:{config:o,action:e},bubbles:!0,composed:!0}))}_actionLabel(t){const e=t.entity??t.card?.entity,i=e?this._hass?.states?.[e]?.attributes?.friendly_name:void 0;return String(t.name||i||e||"Button")}_tapDown(t,e){const i=this._config.layers[e],s=this._tapState?.i===e?this._tapState:void 0,o={i:e,held:!1,last:s?.last??0,pending:s?.pending};this._tapState=o,i.hold_action&&"none"!==i.hold_action.action&&(o.timer=window.setTimeout(()=>{o.held=!0,this._fireAction(e,"hold")},500)),t.stopPropagation()}_tapUp(t,e){const i=this._tapState;if(t.stopPropagation(),!i||i.i!==e)return;if(i.timer&&window.clearTimeout(i.timer),i.held)return;const s=this._config.layers[e];if(!(s.double_tap_action&&"none"!==s.double_tap_action.action))return void this._fireAction(e,"tap");const o=performance.now();if(i.pending&&o-i.last<250)return window.clearTimeout(i.pending),i.pending=void 0,i.last=0,void this._fireAction(e,"double_tap");i.last=o,i.pending=window.setTimeout(()=>{i.pending=void 0,this._fireAction(e,"tap")},250)}_clipBase(t){const e=this._config?.layers??[];for(let i=t-1;i>=0;i--)if(e[i]&&e[i].parent===e[t].parent&&!e[i].clip_to_below)return i;return-1}_clipMask(t){const e=this._clipBase(t),i=this._config?.layers[e],s=this._views[e],o=this._clipBoxes.get(t);if(!(i&&s&&o&&o.w&&o.h))return;let a;if(i.shape)a=function(t,e,i){let s;if("rectangle"===t.type)s=`<rect width='${e}' height='${i}' rx='${Math.min(Number(t.radius??0),e/2,i/2)}'/>`;else if("ellipse"===t.type)s=`<ellipse cx='${e/2}' cy='${i/2}' rx='${e/2}' ry='${i/2}'/>`;else if("line"===t.type){const o=Math.max(1,Number(t.stroke_width??0)||2);s=`<rect y='${(i-o)/2}' width='${e}' height='${o}' rx='${o/2}'/>`}else{const o=Ue(t).split(" ").map(t=>{const[s,o]=t.split(",").map(Number);return`${(s/100*e).toFixed(2)},${(o/100*i).toFixed(2)}`}).join(" ");s=`<polygon points='${o}'/>`}return`${Bo(`<svg xmlns='http://www.w3.org/2000/svg' width='${e}' height='${i}' viewBox='0 0 ${e} ${i}'>${s}</svg>`)} 0 0 / 100% 100% no-repeat`}(i.shape,o.w,o.h);else if(i.picture&&s.picture)a=function(t,e){const i="cover"===t.fit?"cover":"stretch"===t.fit?"100% 100%":"contain";return`url("${e.replace(/"/g,"%22")}") ${t.position??"center"} / ${i} no-repeat`}(i.picture,s.picture);else if(i.text){const t=function(t,e){let i="";for(const s of t){const t=s.trim().replace(/^['"]|['"]$/g,"");if(!ki(t))continue;const o=Fo.get(t);null===o&&Do.get(t)?.add(e),void 0===o?(Fo.set(t,null),Do.set(t,new Set([e])),qo(t).then(e=>{Fo.set(t,e);for(const e of Do.get(t)??[])e();Do.delete(t)}).catch(e=>{console.warn("layer-card: font for clipping mask",t,e),Fo.set(t,"")})):o&&(i+=o)}return i}(Mi(i.text.content,i.text.font),()=>this.requestUpdate());a=function(t,e,i,s,o){const a=document.createElement("div");a.innerHTML=t;const n=(new XMLSerializer).serializeToString(a).replace(/^<div[^>]*>/,"").replace(/<\/div>$/,""),r=`<svg xmlns='http://www.w3.org/2000/svg' width='${s}' height='${o}'><foreignObject width='100%' height='100%'><div xmlns='http://www.w3.org/1999/xhtml' style='position:absolute;inset:0;display:flex;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.2;font-family:Roboto,sans-serif;${e.replace(/'/g,"&quot;")}'><style>${i.replace(/</g,"")} *{color:#000 !important;text-shadow:none !important}</style><div style='width:100%'>${n}</div></div></foreignObject></svg>`;return`${Bo(r)} 0 0 / 100% 100% no-repeat`}(s.text??"",Xo(i.text),t,o.w,o.h)}if(!a)return;const n=s.transform||"none";let r="none";try{"none"!==n&&(r=new DOMMatrix(n).inverse().toString())}catch{}return{...o,mask:a,t:n,inv:r}}_measureClips(){const t=this._config?.layers??[];let e=!1;const i=new Set;t.forEach((t,s)=>{if(!t.clip_to_below)return;const o=this._clipBase(s),a=o>=0?this.renderRoot?.querySelector(`.layer[data-layer="${o}"]`):null;if(!a||!a.offsetParent)return;i.add(s);const n=a.offsetParent,r={x:a.offsetLeft,y:a.offsetTop,w:a.offsetWidth,h:a.offsetHeight,pw:n.clientWidth,ph:n.clientHeight};JSON.stringify(r)!==JSON.stringify(this._clipBoxes.get(s))&&(this._clipBoxes.set(s,r),e=!0),this._warpRo.observe(a)});for(const t of[...this._clipBoxes.keys()])i.has(t)||(this._clipBoxes.delete(t),e=!0);e&&this.requestUpdate()}_fxSize(t){const e=this._sizes.get(t);return e?{width:e.w,height:e.h}:this._rects[t]}_folderBox(t){const e=this._config?.layers??[];let i=1/0,s=1/0,o=-1/0,a=-1/0;for(const n of Le(e,t)){if(e[n]?.folder)continue;const t=this.renderRoot?.querySelector(`.layer[data-layer="${n}"]`);if(!t||"none"===t.style.display||!t.offsetParent)continue;let r=t.offsetLeft,l=t.offsetTop,c=t.offsetParent;for(;c&&c.classList.contains("layer");)r+=c.offsetLeft,l+=c.offsetTop,c=c.offsetParent;i=Math.min(i,r),s=Math.min(s,l),o=Math.max(o,r+t.offsetWidth),a=Math.max(a,l+t.offsetHeight)}return o>i&&a>s?{x:i,y:s,w:o-i,h:a-s}:void 0}_measureFolders(){const t=this._config?.layers??[];let e=!1;const i=new Set;t.forEach((s,o)=>{const a=this._views[o]?.settings;if(!s.folder||!a||!ea(a)&&!Bi(a.animation))return;i.add(o);for(const e of Le(t,o)){const t=this.renderRoot?.querySelector(`.layer[data-layer="${e}"]`);t&&this._folderRo.observe(t)}const n=this._folderBox(o),r=this._folderBoxes.get(o);JSON.stringify(n)!==JSON.stringify(r)&&(n?this._folderBoxes.set(o,n):this._folderBoxes.delete(o),e=!0)});for(const t of[...this._folderBoxes.keys()])i.has(t)||(this._folderBoxes.delete(t),e=!0);e&&this.requestUpdate()}_renderLayer(t,e,i){const s=this._config.layers[t],o=this._views[t];if(!s||!o)return J;if(s.clip_to_below&&this._clipping!==t&&!i){const s=this._clipMask(t);if(s){this._clipping=t;const a=this._renderLayer(t,e,i);return this._clipping=-1,W`<div class="cm" data-clip=${t} style="left:${s.x}px;top:${s.y}px;width:${s.w}px;height:${s.h}px;z-index:${t+1};transform:${s.t};-webkit-mask:${s.mask};mask:${s.mask}${o.visible&&!o.settings.hidden?"":";display:none"}">
          <div class="cm-in" style="left:${-s.x}px;top:${-s.y}px;width:${s.pw}px;height:${s.ph}px;transform-origin:${s.x+s.w/2}px ${s.y+s.h/2}px;transform:${s.inv}">${a}</div>
        </div>`}}let a=o.style;i&&(a+="turns"===i.arrange?"; left: 0; top: 0; width: 100%; height: 100%":"; position: relative; left: auto; top: auto; width: auto; height: auto; flex: 1 1 0; min-width: 0; min-height: 0",i.shown||(a+="; display: none"));const n=o.settings.warp;let r=!1;if(!s.folder&&n?.some(t=>Number(t))){r=!0;const e=this._sizes.get(t),i=e?Ne(e.w,e.h,n):void 0;i&&(a+=`; transform: ${o.transform} translate(${-e.w/2}px, ${-e.h/2}px) ${i} translate(${e.w/2}px, ${e.h/2}px)`)}const l=e.kids.get(t)??[];if(s.folder){const i=this._folderBoxes.get(t);if(i&&ea(o.settings)){const t=i.x+i.w/2,e=i.y+i.h/2,s=n?.some(t=>Number(t))?Ne(i.w,i.h,n):void 0;a+=`; transform-origin: ${t}px ${e}px; transform: ${`${o.transform}${s?` translate(${-i.w/2}px, ${-i.h/2}px) ${s} translate(${i.w/2}px, ${i.h/2}px)`:""}`.trim()||"none"}`}else i&&(a+=`; transform-origin: ${i.x+i.w/2}px ${i.y+i.h/2}px`),a+="; transform: none";const s=!!i&&ea(o.settings);return W`<div class="layer folder ${s?"tf":""}" data-layer=${t} style=${a}>${l.map(t=>this._renderLayer(t,e))}</div>`}const c=o.bgVideo?W`<layer-card-video class="lc-bg" .config=${o.bgVideo.config} .hass=${this._hass} url=${o.bgVideo.url} .playing=${o.bgVideo.playing}
          .still=${this._camerasPaused()} style="opacity:${o.settings.background_opacity??1}"></layer-card-video>`:o.bg?W`<layer-card-bg class="lc-bg" .url=${o.bg.url} .fit=${o.bg.fit} .position=${o.bg.position} .under=${o.bg.under} style="opacity:${o.bg.opacity}"></layer-card-bg>`:J,d=!this._editing&&[s.tap_action,s.hold_action,s.double_tap_action].some(t=>t&&"none"!==t.action),h=d?W`<div class="tap" role="button" tabindex="0" aria-label=${this._actionLabel(s)}
          @keydown=${e=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),e.stopPropagation(),this._fireAction(t,s.tap_action&&"none"!==s.tap_action.action?"tap":s.hold_action&&"none"!==s.hold_action.action?"hold":"double_tap"))}}
          @pointerdown=${e=>this._tapDown(e,t)} @pointerup=${e=>this._tapUp(e,t)}
          @click=${t=>t.stopPropagation()} @contextmenu=${t=>s.hold_action&&t.preventDefault()}></div>`:J,p=o.effects.some(t=>"gradient_overlay"===t.type&&!1!==t.enabled),u=`layer ${r?"warped":""} ${p?"gradfx":""} ${r||o.transform?"tf":""}`;if(s.share){const i=s.share,n=i.arrange??"row",r=l.filter(t=>this._views[t]?.visible&&!this._views[t]?.settings.hidden);let d=-1;if("turns"===n&&r.length&&(d=r[Math.floor(Date.now()/1e3/Math.max(1,Number(i.interval)||5))%r.length]),o.visible&&!o.settings.hidden){const t=Number(i.gap??8),e=i.align&&"stretch"!==i.align?"; align-items: "+("start"===i.align?"flex-start":"end"===i.align?"flex-end":"center"):"";if("row"===n||"column"===n)a+=`; display: flex; flex-direction: ${n}; gap: ${t}px${e}`;else if("grid"===n){const e=Math.max(1,Math.ceil(Math.sqrt(r.length)));a+=`; display: grid; grid-template-columns: repeat(${e}, minmax(0, 1fr)); grid-template-rows: repeat(${Math.max(1,Math.ceil(r.length/e))}, minmax(0, 1fr)); gap: ${t}px`}}return W`<div class="${u} share ${n}" data-layer=${t} style=${a}>${c}${l.map(t=>this._renderLayer(t,e,{arrange:n,shown:"turns"!==n||t===d}))}${h}</div>`}let g=J;if("string"==typeof s.font&&s.font&&Si([s.font]),s.shape)g=function(t){const e=He(t.gradient)??t.fill??"#03a9f4",i=Math.max(0,Number(t.stroke_width??0)),s=t.stroke??"transparent";if("rectangle"===t.type||"ellipse"===t.type){const o="ellipse"===t.type?"50%":`${Number(t.radius??0)}px`;return W`<div class="shape" style="background:${e};border-radius:${o};${i?`border:${i}px solid ${s};`:""}"></div>`}if("line"===t.type)return W`<div class="shape" style="display:flex;align-items:center"><div style="width:100%;height:${Math.max(1,i||2)}px;background:${t.gradient?e:t.stroke??t.fill??"#fff"};border-radius:${Math.max(1,i||2)}px"></div></div>`;const o=Ue(t);if(t.gradient){const t=o.split(" ").map(t=>t.split(",").map(t=>`${t}%`).join(" ")).join(", ");return W`<div class="shape" style="background:${e};clip-path:polygon(${t})"></div>`}const a="lc-shape-"+ ++Je;return W`<svg class="shape" viewBox="0 0 100 100" preserveAspectRatio="none" aria-labelledby=${a}>
    ${H`<polygon points=${o} fill=${e} stroke=${s} stroke-width=${i} vector-effect="non-scaling-stroke" stroke-linejoin="round"></polygon>`}
  </svg>`}(s.shape);else if(s.picture){const t=s.picture,e="cover"===t.fit?"cover":"stretch"===t.fit?"fill":"contain";g=o.picture?W`<img class="picture" src=${o.picture} alt=${s.name??""} draggable="false" style="object-fit:${e};object-position:${t.position??"center"}" />`:W`<div class="picture empty">🖼</div>`}else if(s.control)g=W`<layer-card-control .config=${s.control} .hass=${this._hass} .editing=${this._editing}></layer-card-control>`;else if(s.video)g=W`<layer-card-video class="video" .config=${s.video} .hass=${this._hass} url=${o.video??""} .playing=${o.videoPlaying}
        .still=${"camera"===s.video.source&&this._camerasPaused()&&!0!==s.live_in_editor}></layer-card-video>`;else if(s.text){const e=s.text,i=Xo(e);Si(Mi(e.content,e.font)),g=W`<div class="text ${"shrink"===e.fit?"shrink":""} ${this._typing===t?"typing":""}" data-size=${Number(e.size??24)} style=${i}>${o.rich?W`<div class="rt-body">${Jo(o.text??"")}</div>`:o.text}</div>`}else if(s.card){const e=Yi(s);if(e&&this._camerasPaused()){const t=this._offscreen?void 0:this._hass?.states?.[e]?.attributes?.entity_picture;g=W`<div class="cam-snap">${t?W`<img src=${t} alt="" />`:J}${this._offscreen?J:W`<span class="cam-tag">📷 snapshot while editing</span>`}</div>`}else g=this._slots[t]?.el??J}const m=t=>o.clip?W`<div class="clip" style=${o.clip}>${t}</div>`:t,f=s.lock_scale;if(f&&f.width>0&&f.height>0)return W`<div class="${u} fill scale-locked" data-layer=${t} data-bw=${f.width} data-bh=${f.height}
          style=${a.replace(/(^|; )height: auto/,"$1height: "+f.height+"px")}
        >${m(W`${c}<div class="scale-box" style="width:${f.width}px;height:${f.height}px">${g}</div>`)}${h}</div>`;const v=W`<div class="${u} ${o.autoHeight&&!i?"auto-height":"fill"} ${s.adjust?"adjust":""}" data-layer=${t} style=${a}>${m(W`${c}${g}`)}${h}</div>`;if(!o.ghosts.length||!o.visible)return v;const b=a.split(";").filter(t=>!/^\s*(filter|mix-blend-mode|backdrop-filter|-webkit-backdrop-filter)\s*:/.test(t)).join(";"),y=o.ghosts.map(({e:e,j:s})=>W`<div class="${u} ghost ${o.autoHeight&&!i?"auto-height":"fill"}" aria-hidden="true"
        style="${b}; filter: url(#${this._fxPrefix}-${t}-g${s}); mix-blend-mode: ${String(e.blend)}; pointer-events: none">${m(g)}</div>`);return W`${y}${v}`}_moveWrap(t,e){const i=this._config,s=this._design(),o=i.page_dots&&"none"!==i.page_dots?i.page_dots:void 0,a=(t,e,i)=>o&&t>1?W`<div class="dots map-ui dots-${o}">${Array.from({length:t},(t,s)=>W`<span class=${s===e?"on":""} @click=${t=>{t.stopPropagation(),i(s)}}></span>`)}</div>`:J;if("horizontal"===t&&s){const t=s.pages_across??1,o=this._vp.w;return W`<div class="hscroller ${!1===i.pages_snap?"":"snap"}" @scroll=${this._onHScroll}>
          ${e}
          <div class="hspace" style="width:${o*t}px"></div>
          ${Array.from({length:t},(t,e)=>W`<div class="snap-pt" style="left:${e*o}px;width:${o}px"></div>`)}
        </div>
        ${a(t,this._hPage,t=>this._goHPage(t))}`}if("vertical"===t&&s)return W`${e}${a(s.pages??1,this._vPage,t=>this._scrollToPage(t+1))}`;if("map"===t&&s){const t=i.map?.minimap&&"none"!==i.map.minimap?i.map.minimap:void 0,o=t=>t.stopPropagation();return W`${e}
        ${t?W`<div class="minimap map-ui mm-${t}" style="aspect-ratio:${s.width} / ${s.height}"><div class="mm-view"></div></div>`:J}
        <div class="map-btns map-ui ${"bottom-left"===t?"right":""}" @pointerdown=${o} @pointerup=${o}>
          <button aria-label="Zoom in" @click=${()=>this._mapZoom(1.5)}>＋</button>
          <button aria-label="Zoom out" @click=${()=>this._mapZoom(1/1.5)}>－</button>
          <button class="map-reset off" aria-label="Back to the start" @click=${()=>this._mapReset()}>⤢</button>
        </div>`}return e}render(){if(!this._config)return J;if(this._error)return W`<ha-card><div class="config-error">${this._error}</div></ha-card>`;const t=this._config,e=Ge(t.aspect_ratio),i=Ye(t.height),s=this._design(),o=s&&s.width>0&&s.height>0?`height: ${s.height}px`:i&&"auto"!==i?`height: ${i}`:`aspect-ratio: ${e??"16 / 9"}`,a=t.background,n="number"==typeof t.background_opacity&&t.background_opacity<1?t.background_opacity:void 0,r=Ti(t,void 0,this._hass),l=He(t.background_gradient,n),c=r||t.background_video?.url||t.background_video?.entity?"background: transparent":l?`background: ${l}`:"transparent"===a||"none"===a?"--ha-card-background: transparent; --card-background-color: transparent; --ha-card-box-shadow: none; --ha-card-border-width: 0":a&&"default"!==a?void 0!==n?`background: ${We(a,n)}`:`--ha-card-background: ${a}`:void 0!==n?`background: ${We("var(--ha-card-background, var(--card-background-color, #fff))",n)}`:"",d=Ce(t.layers),h=this._layoutW>0,p=this.expanded,u=this._moveMode(),g="map"===u?this._mapView:void 0,m=g?`width:${this._layoutW}px;transform:translate(${g.x}px, ${g.y}px) scale(${g.s});--inv:${1/g.s}`:h?`width:${this._layoutW}px;transform:scale(${this._scale});${p||"horizontal"===u?"":`margin-left:${this._offsetX}px;`}--inv:${1/(this._scale||1)}`:"";let f="map"!==u&&"horizontal"!==u||!this._vp.h?h&&this._canvasH?`; height:${Math.ceil(this._canvasH*this._scale)}px`:"":`; height:${this._vp.h}px`;p&&h&&(f+=`; width:${this._layoutW*this._scale}px; position:absolute; left:${this._offsetX}px; top:${this._offsetY}px`);const v=s&&s.width>0&&s.height>0?s:void 0;return W`
      <ha-card style=${c+f} class="${u?`move-${u}`:""} ${this._editing?"editing":""} ${this._inEditor?"in-editor":""} ${p?"workspace":""} ${t.show_outside?"spill":""}">
        ${this._moveWrap(u,W`        <div class="scaler ${h?"scaled":""}" style=${m}>
        <div class="canvas ${this._morph?"morph":""}" style=${o+(this._morph?`;--lc-mm-d:${this._mm().dur}ms;--lc-mm-e:${this._mm().ease};--lc-mm-s:${this._mm().stagger}ms`:"")}>
          ${this._views.some(t=>t.ghosts.length||t.effects.some(t=>!1!==t.enabled&&jt(t)))?W`<svg class="defs" width="0" height="0" aria-hidden="true">
                ${this._views.map((t,e)=>[t.effects.map((t,i)=>!1!==t.enabled?Dt(t,`${this._fxPrefix}-${e}-${i}`,this._fxSize(e))??J:J),t.ghosts.map(({e:t,j:i})=>Nt(t,`${this._fxPrefix}-${e}-g${i}`)??J)])}
              </svg>`:J}
          ${t.background_video&&(t.background_video.url||t.background_video.entity)?W`<layer-card-video class="card-bg" .config=${t.background_video} .hass=${this._hass}
                url=${hi(String(t.background_video.url??""),this._hass)}
                .playing=${ie(t.background_video.play_when,this._hass,this._matcher)} .still=${this._camerasPaused()}
                style="opacity:${"number"==typeof t.background_opacity?t.background_opacity:1}"></layer-card-video>`:J}
          ${r?W`<layer-card-bg class="card-bg" .url=${r.url} .fit=${r.fit} .position=${r.position} .under=${r.under} style="opacity:${r.opacity}"></layer-card-bg>`:J}
          ${d.top.map(t=>this._renderLayer(t,d))}
          ${this._inEditor&&v?W`<div class="frame"><span class="frame-label">${ke(v)} × ${Se(v)} px${(v.pages??1)*(v.pages_across??1)>1?` · ${(v.pages??1)*(v.pages_across??1)} ${"map"===t.movement?"screens":"pages"}`:""}</span>
                ${Array.from({length:(v.pages??1)-1},(t,e)=>W`<div class="page-line" style="top:${100*(e+1)/(v.pages??1)}%"><span>${(v.pages_across??1)>1?"":`Page ${e+2}`}</span></div>`)}
                ${Array.from({length:(v.pages_across??1)-1},(t,e)=>W`<div class="page-line across" style="left:${100*(e+1)/(v.pages_across??1)}%"></div>`)}
                ${p?W`<div class="page-ctl" @pointerdown=${t=>t.stopPropagation()}>
                      <button title="Make the page one screen taller, for a scrolling page" @click=${()=>ne().dispatchEvent(new CustomEvent("pages",{detail:1}))}>＋ Add page</button>
                      ${(v.pages??1)>1?W`<button title="Remove the last page" @click=${()=>ne().dispatchEvent(new CustomEvent("pages",{detail:-1}))}>－ Remove page</button>`:J}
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
              .grid=${ne().grid}
              .rulers=${ne().rulers}
              .mode=${ne().mode}
              .gradEdit=${ne().gradEdit}
              .cardGradient=${this._config?.background_gradient}
              @lc-multi=${this._onOverlayMulti}
              @lc-patch=${this._onOverlayPatch}
              @lc-select=${this._onOverlaySelect}
              @dblclick=${this._onOverlayDbl}
              @lc-context=${t=>{t.stopPropagation(),re("context",t.detail)}}
              @lc-share=${t=>{t.stopPropagation(),re("share",t.detail)}}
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
  `,customElements.get("layer-card")||(customElements.define("layer-card",ia),function(){if(Eo||"undefined"==typeof window)return;Eo=!0;const t={capture:!0,passive:!0};window.addEventListener("pointerdown",Po,t),window.addEventListener("pointermove",Oo,t),window.addEventListener("pointerup",Ro,t),window.addEventListener("pointercancel",Ro,t);for(const e of["mousedown","mousemove","mouseup","click"])window.addEventListener(e,Oo,t);Element.prototype.getBoundingClientRect=function(){const t=Mo;return t&&!Co&&jo(this,t.chain)?To(t.chain,()=>Lo.call(this)):Lo.call(this)},Element.prototype.getClientRects=function(){const t=Mo;return t&&!Co&&jo(this,t.chain)?To(t.chain,()=>Ao.call(this)):Ao.call(this)}}(),window.customCards=window.customCards??[],window.customCards.push({type:"layer-card",name:"Layer Card",description:"Stack cards on top of each other as layers, with opacity, shadow, blur, rotation and conditions.",preview:!0,documentationURL:"https://github.com/wayj84/layer-card"}),window.__layerCardVersion=Zo,console.info(`%c LAYER-CARD %c ${Zo} `,"color: white; background: #3b6ee8; font-weight: 700","color: #3b6ee8"));export{Zo as CARD_VERSION,ia as LayerCard,Qo as validateConfig};
