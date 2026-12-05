const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),s=new WeakMap;let r=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const i=this.t;if(e&&void 0===t){const e=void 0!==i&&1===i.length;e&&(t=s.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&s.set(i,t))}return t}toString(){return this.cssText}};const o=(t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new r(s,t,i)},n=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new r("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:a,defineProperty:c,getOwnPropertyDescriptor:d,getOwnPropertyNames:h,getOwnPropertySymbols:l,getPrototypeOf:p}=Object,u=globalThis,g=u.trustedTypes,_=g?g.emptyScript:"",f=u.reactiveElementPolyfillSupport,v=(t,e)=>t,y={toAttribute(t,e){switch(e){case Boolean:t=t?_:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},m=(t,e)=>!a(t,e),$={attribute:!0,type:String,converter:y,reflect:!1,useDefault:!1,hasChanged:m};Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let b=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=$){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&c(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:r}=d(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const o=s?.call(this);r?.call(this,e),this.requestUpdate(t,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??$}static _$Ei(){if(this.hasOwnProperty(v("elementProperties")))return;const t=p(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(v("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(v("properties"))){const t=this.properties,e=[...h(t),...l(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(n(t))}else void 0!==t&&e.push(n(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,s)=>{if(e)i.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of s){const s=document.createElement("style"),r=t.litNonce;void 0!==r&&s.setAttribute("nonce",r),s.textContent=e.cssText,i.appendChild(s)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const r=(void 0!==i.converter?.toAttribute?i.converter:y).toAttribute(e,i.type);this._$Em=t,null==r?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),r="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:y;this._$Em=s;const o=r.fromAttribute(e,t.type);this[s]=o??this._$Ej?.get(s)??o,this._$Em=null}}requestUpdate(t,e,i,s=!1,r){if(void 0!==t){const o=this.constructor;if(!1===s&&(r=this[t]),i??=o.getPropertyOptions(t),!((i.hasChanged??m)(r,e)||i.useDefault&&i.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:r},o){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==r||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};b.elementStyles=[],b.shadowRootOptions={mode:"open"},b[v("elementProperties")]=new Map,b[v("finalized")]=new Map,f?.({ReactiveElement:b}),(u.reactiveElementVersions??=[]).push("2.1.2");const w=globalThis,x=t=>t,k=w.trustedTypes,A=k?k.createPolicy("lit-html",{createHTML:t=>t}):void 0,E="$lit$",S=`lit$${Math.random().toFixed(9).slice(2)}$`,C="?"+S,M=`<${C}>`,L=document,N=()=>L.createComment(""),P=t=>null===t||"object"!=typeof t&&"function"!=typeof t,R=Array.isArray,H="[ \t\n\f\r]",z=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,O=/-->/g,U=/>/g,W=RegExp(`>|${H}(?:([^\\s"'>=/]+)(${H}*=${H}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),D=/'/g,T=/"/g,j=/^(?:script|style|textarea|title)$/i,q=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),I=Symbol.for("lit-noChange"),B=Symbol.for("lit-nothing"),F=new WeakMap,J=L.createTreeWalker(L,129);function Y(t,e){if(!R(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==A?A.createHTML(e):e}const K=(t,e)=>{const i=t.length-1,s=[];let r,o=2===e?"<svg>":3===e?"<math>":"",n=z;for(let e=0;e<i;e++){const i=t[e];let a,c,d=-1,h=0;for(;h<i.length&&(n.lastIndex=h,c=n.exec(i),null!==c);)h=n.lastIndex,n===z?"!--"===c[1]?n=O:void 0!==c[1]?n=U:void 0!==c[2]?(j.test(c[2])&&(r=RegExp("</"+c[2],"g")),n=W):void 0!==c[3]&&(n=W):n===W?">"===c[0]?(n=r??z,d=-1):void 0===c[1]?d=-2:(d=n.lastIndex-c[2].length,a=c[1],n=void 0===c[3]?W:'"'===c[3]?T:D):n===T||n===D?n=W:n===O||n===U?n=z:(n=W,r=void 0);const l=n===W&&t[e+1].startsWith("/>")?" ":"";o+=n===z?i+M:d>=0?(s.push(a),i.slice(0,d)+E+i.slice(d)+S+l):i+S+(-2===d?e:l)}return[Y(t,o+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class V{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let r=0,o=0;const n=t.length-1,a=this.parts,[c,d]=K(t,e);if(this.el=V.createElement(c,i),J.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=J.nextNode())&&a.length<n;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(E)){const e=d[o++],i=s.getAttribute(t).split(S),n=/([.?@])?(.*)/.exec(e);a.push({type:1,index:r,name:n[2],strings:i,ctor:"."===n[1]?tt:"?"===n[1]?et:"@"===n[1]?it:Q}),s.removeAttribute(t)}else t.startsWith(S)&&(a.push({type:6,index:r}),s.removeAttribute(t));if(j.test(s.tagName)){const t=s.textContent.split(S),e=t.length-1;if(e>0){s.textContent=k?k.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],N()),J.nextNode(),a.push({type:2,index:++r});s.append(t[e],N())}}}else if(8===s.nodeType)if(s.data===C)a.push({type:2,index:r});else{let t=-1;for(;-1!==(t=s.data.indexOf(S,t+1));)a.push({type:7,index:r}),t+=S.length-1}r++}}static createElement(t,e){const i=L.createElement("template");return i.innerHTML=t,i}}function X(t,e,i=t,s){if(e===I)return e;let r=void 0!==s?i._$Co?.[s]:i._$Cl;const o=P(e)?void 0:e._$litDirective$;return r?.constructor!==o&&(r?._$AO?.(!1),void 0===o?r=void 0:(r=new o(t),r._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=r:i._$Cl=r),void 0!==r&&(e=X(t,r._$AS(t,e.values),r,s)),e}class G{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??L).importNode(e,!0);J.currentNode=s;let r=J.nextNode(),o=0,n=0,a=i[0];for(;void 0!==a;){if(o===a.index){let e;2===a.type?e=new Z(r,r.nextSibling,this,t):1===a.type?e=new a.ctor(r,a.name,a.strings,this,t):6===a.type&&(e=new st(r,this,t)),this._$AV.push(e),a=i[++n]}o!==a?.index&&(r=J.nextNode(),o++)}return J.currentNode=L,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class Z{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=B,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=X(this,t,e),P(t)?t===B||null==t||""===t?(this._$AH!==B&&this._$AR(),this._$AH=B):t!==this._$AH&&t!==I&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>R(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==B&&P(this._$AH)?this._$AA.nextSibling.data=t:this.T(L.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=V.createElement(Y(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new G(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=F.get(t.strings);return void 0===e&&F.set(t.strings,e=new V(t)),e}k(t){R(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const r of t)s===e.length?e.push(i=new Z(this.O(N()),this.O(N()),this,this.options)):i=e[s],i._$AI(r),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=x(t).nextSibling;x(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class Q{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,r){this.type=1,this._$AH=B,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=r,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=B}_$AI(t,e=this,i,s){const r=this.strings;let o=!1;if(void 0===r)t=X(this,t,e,0),o=!P(t)||t!==this._$AH&&t!==I,o&&(this._$AH=t);else{const s=t;let n,a;for(t=r[0],n=0;n<r.length-1;n++)a=X(this,s[i+n],e,n),a===I&&(a=this._$AH[n]),o||=!P(a)||a!==this._$AH[n],a===B?t=B:t!==B&&(t+=(a??"")+r[n+1]),this._$AH[n]=a}o&&!s&&this.j(t)}j(t){t===B?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class tt extends Q{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===B?void 0:t}}class et extends Q{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==B)}}class it extends Q{constructor(t,e,i,s,r){super(t,e,i,s,r),this.type=5}_$AI(t,e=this){if((t=X(this,t,e,0)??B)===I)return;const i=this._$AH,s=t===B&&i!==B||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,r=t!==B&&(i===B||s);s&&this.element.removeEventListener(this.name,this,i),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class st{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){X(this,t)}}const rt=w.litHtmlPolyfillSupport;rt?.(V,Z),(w.litHtmlVersions??=[]).push("3.3.3");const ot=globalThis;class nt extends b{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let r=s._$litPart$;if(void 0===r){const t=i?.renderBefore??null;s._$litPart$=r=new Z(e.insertBefore(N(),t),t,void 0,i??{})}return r._$AI(t),r})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return I}}nt._$litElement$=!0,nt.finalized=!0,ot.litElementHydrateSupport?.({LitElement:nt});const at=ot.litElementPolyfillSupport;at?.({LitElement:nt}),(ot.litElementVersions??=[]).push("4.2.2");const ct=["sun","mon","tue","wed","thu","fri","sat"];function dt(t){const e=/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(t.trim());if(e)return 60*Number(e[1])+Number(e[2])+(e[3]?Number(e[3])/60:0)}const ht=t=>"undefined"!=typeof window&&"function"==typeof window.matchMedia&&window.matchMedia(t).matches;function lt(t){return null==t?[]:(Array.isArray(t)?t:[t]).map(t=>String(t))}function pt(t,e){if(null==e||""===e)return;if("number"==typeof e)return e;const i=Number(e);if(!Number.isNaN(i))return i;const s=t.states[e]?.state,r=Number(s);return void 0===s||Number.isNaN(r)?void 0:r}function ut(t,e,i=ht,s=()=>new Date){const r=t.entity_id||t.entity;switch(t.condition){case"numeric_state":{const i=function(t,e,i){if(!e)return;const s=t.states[e];if(s){if(i){const t=s.attributes?.[i];return null==t?void 0:String(t)}return s.state}}(e,r,t.attribute),s=Number(i);if(void 0===i||""===i||Number.isNaN(s))return!1;const o=pt(e,t.above),n=pt(e,t.below);return(void 0===t.above||void 0!==o&&s>o)&&(void 0===t.below||void 0!==n&&s<n)}case"screen":return!!t.media_query&&i(t.media_query);case"user":return!!e.user&&lt(t.users).includes(e.user.id);case"time":return function(t,e){if(t.weekdays?.length&&!t.weekdays.includes(ct[e.getDay()]))return!1;const i=60*e.getHours()+e.getMinutes()+e.getSeconds()/60,s=t.after?dt(t.after):void 0,r=t.before?dt(t.before):void 0;return void 0!==s&&void 0!==r&&s>r?i>=s||i<r:!(void 0!==s&&i<s||void 0!==r&&i>=r)}(t,s());case"location":{const i=e.user?.id,s=i?Object.values(e.states).find(t=>t.entity_id.startsWith("person.")&&t.attributes?.user_id===i):void 0;return!!s&&(!!lt(t.locations).includes(s.state)||!0===t.away&&"not_home"===s.state)}case"and":return!t.conditions||gt(t.conditions,e,i,s);case"or":return!t.conditions||t.conditions.some(t=>ut(t,e,i,s));case"not":return!t.conditions||!gt(t.conditions,e,i,s);default:{const i=r?e.states[r]:void 0;let s="unknown";if(i)if(t.attribute){const e=i.attributes?.[t.attribute];s=null==e?"unknown":String(e)}else s=i.state;const o=t.state??t.state_not;if(void 0===o)return!1;const n=lt(o);for(const t of[...n])e.states[t]&&n.push(e.states[t].state);return void 0!==t.state&&null!==t.state?n.includes(s):!n.includes(s)}}}function gt(t,e,i=ht,s=()=>new Date){return(t??[]).every(t=>ut(t,e,i,s))}function _t(t,e=new Set){for(const i of t??[])"screen"===i.condition&&i.media_query&&e.add(i.media_query),i.conditions&&_t(i.conditions,e);return e}function ft(t){return(t??[]).some(t=>"time"===t.condition||ft(t.conditions))}function vt(t,e="%"){if(null==t||""===t)return e;if("number"==typeof t)return"%";const i=t.trim();return"auto"===i?"auto":i.endsWith("px")?"px":"%"}const yt=(t,e)=>Math.round(t/e)*e;function mt(t,e,i,s){if("px"===(s??vt(i))||e<=0)return`${Math.round(t)}px`;const r=Number(yt(t/e*100,.1).toFixed(1));return"string"==typeof i&&i.trim().endsWith("%")?`${r}%`:r}function $t(t,e,i,s){if("auto"===e)return"auto";const r="auto"===vt(t)||void 0===t?s:function(t,e,i=0){if(null==t||""===t)return i;if("number"==typeof t)return t/100*e;const s=t.trim();return"auto"===s?i:s.endsWith("px")?parseFloat(s):parseFloat(s)/100*e}(t,i,s);return"px"===e?`${Math.round(r)}px`:Number(yt(r/i*100,.1).toFixed(1))}const bt=(t,e,i)=>t.dispatchEvent(new CustomEvent(e,{detail:i,bubbles:!0,composed:!0})),wt=t=>t.stopPropagation(),xt=t=>{const e={...t};for(const t of Object.keys(e))void 0!==e[t]&&""!==e[t]||delete e[t];return e},kt=["nw","n","ne","e","se","s","sw","w"];class At extends nt{constructor(){super(...arguments),this._selected=-1,this._rects=[],this._canvas={left:0,top:0,width:0,height:0},this._guides={x:[],y:[]},this._panel="settings",this._haReady=!1,this._pickerReady=!1,this._widthMode="auto",this._customWidth=1200,this._dashWidth=0,this._stageWidth=0,this._contentH=0,this._scale=1,this._tick=0,this._onPointerMove=t=>{const e=this._drag;if(!e||t.pointerId!==e.pointerId)return;const i=(t.clientX-e.startX)/this._scale,s=(t.clientY-e.startY)/this._scale,r=e.rect,o=e.layer,n={};if("move"===e.mode){let a=r.left+i,c=r.top+s;if(t.altKey)this._guides={x:[],y:[]};else{const t=[0,e.W/2,e.W],i=[0,e.H/2,e.H];this._rects.forEach((s,r)=>{r!==e.index&&s.width&&(t.push(s.left,s.left+s.width/2,s.left+s.width),i.push(s.top,s.top+s.height/2,s.top+s.height))});const s=function(t,e,i,s){const r=(t,e)=>{let i,r=0,o=s+1;for(const s of t)for(const t of e){const e=Math.abs(t-s);e<o&&(o=e,r=t-s,i=t)}return o<=s?{delta:r,guide:i}:{delta:0,guide:void 0}},o=r([t.left,t.left+t.width/2,t.left+t.width],e),n=r([t.top,t.top+t.height/2,t.top+t.height],i);return{left:t.left+o.delta,top:t.top+n.delta,guidesX:void 0===o.guide?[]:[o.guide],guidesY:void 0===n.guide?[]:[n.guide]}}({left:a,top:c,width:r.width,height:r.height},t,i,6/this._scale);a=s.left,c=s.top,this._guides={x:s.guidesX,y:s.guidesY}}n.x=mt(a,e.W,o.x),n.y=mt(c,e.H,o.y)}else if("rotate"===e.mode){const e=this.renderRoot.querySelector(".overlay").getBoundingClientRect(),i=e.left+(r.left+r.width/2)*this._scale,s=e.top+(r.top+r.height/2)*this._scale;n.rotation=function(t,e,i,s,r){let o=180*Math.atan2(s-e,i-t)/Math.PI+90;return o>180&&(o-=360),r&&(o=Math.round(o/r)*r),Math.round(o)}(i,s,t.clientX,t.clientY,t.shiftKey?15:void 0)}else{let{left:a,top:c,width:d,height:h}=r;if(e.mode.includes("e")&&(d=Math.max(12,r.width+i)),e.mode.includes("s")&&(h=Math.max(12,r.height+s)),e.mode.includes("w")&&(d=Math.max(12,r.width-i),a=r.left+r.width-d),e.mode.includes("n")&&(h=Math.max(12,r.height-s),c=r.top+r.height-h),t.shiftKey&&2===e.mode.length&&r.height>0){const t=r.width/r.height;d/h>t?d=h*t:h=d/t,e.mode.includes("w")&&(a=r.left+r.width-d),e.mode.includes("n")&&(c=r.top+r.height-h)}if(a!==r.left&&(n.x=mt(a,e.W,o.x)),c!==r.top&&(n.y=mt(c,e.H,o.y)),d!==r.width&&(n.width=mt(d,e.W,o.width??"100%")),h!==r.height){const t=vt(o.height,"auto");n.height=mt(h,e.H,o.height,"auto"===t?"px":t)}}this._patchLayer(e.index,n,!1)},this._onPointerUp=t=>{const e=this._drag;e&&t.pointerId===e.pointerId&&(this._drag=void 0,this._guides={x:[],y:[]},this._config&&bt(this,"config-changed",{config:this._config}))},this._onKey=t=>{const e=t.composedPath(),i=this.renderRoot.querySelector(".overlay");if(!i||!e.includes(i))return;const s=this._selected,r=this._layers[s];if(!r||r.locked)return;const o=t.shiftKey?10:1,n=(t,e)=>{if("px"===vt(t))return`${Math.round(parseFloat(String(t))+e)}px`;const i="number"==typeof t?t:parseFloat(String(t??0))||0,s=Number((i+e).toFixed(1));return"string"==typeof t?`${s}%`:s},a={ArrowLeft:{x:n(r.x,-o)},ArrowRight:{x:n(r.x,o)},ArrowUp:{y:n(r.y,-o)},ArrowDown:{y:n(r.y,o)}};a[t.key]&&(t.preventDefault(),this._patchLayer(s,a[t.key]))}}set hass(t){this._hass=t,this._preview&&t&&(this._preview.hass=t),this.requestUpdate("hass")}get hass(){return this._hass}setConfig(t){this._config={...t,layers:[...t.layers??[]]},void 0===this._origJson&&(this._origJson=JSON.stringify(t)),this._selected>=this._config.layers.length&&(this._selected=this._config.layers.length-1),this._updatePreview()}connectedCallback(){super.connectedCallback(),this._loadHaEditors(),this._timer=window.setInterval(()=>this._measure(),400),window.addEventListener("keydown",this._onKey)}disconnectedCallback(){super.disconnectedCallback(),this._timer&&window.clearInterval(this._timer),window.removeEventListener("keydown",this._onKey),this._ro?.disconnect()}async _loadHaEditors(){try{if((()=>!customElements.get("hui-card-element-editor")||!customElements.get("hui-card-picker"))()&&window.loadCardHelpers){const t=await window.loadCardHelpers();let e=t.createCardElement({type:"vertical-stack",cards:[]}).constructor;e.getConfigElement||(await customElements.whenDefined("hui-vertical-stack-card"),e=customElements.get("hui-vertical-stack-card")),await(e.getConfigElement?.())}}catch{}this._haReady=!!customElements.get("hui-card-element-editor"),this._pickerReady=!!customElements.get("hui-card-picker")}get _layers(){return this._config?.layers??[]}_commit(t,e=!0){this._config=t,this._updatePreview(),e&&bt(this,"config-changed",{config:t})}_setLayers(t,e=!0){this._config&&this._commit({...this._config,layers:t},e)}_patchLayer(t,e,i=!0){const s=[...this._layers];s[t]=xt({...s[t],...e}),this._setLayers(s,i)}_patchCard(t){this._config&&this._commit(xt({...this._config,...t}))}_updatePreview(){if(this._config){this._preview||(this._preview=document.createElement("layer-card"),this._preview.preview=!0);try{this._preview.setConfig(this._config)}catch{}this._hass&&(this._preview.hass=this._hass),(this._preview.updateComplete??Promise.resolve()).then(()=>requestAnimationFrame(()=>this._measure()))}}_measure(){const t=this.renderRoot.querySelector(".stage"),e=this.renderRoot.querySelector(".scaler"),i=this._preview?.shadowRoot,s=i?.querySelector(".canvas");if(!t||!e||!s)return;this._tick++%5==0&&this._detectDashWidth();const r=t.clientWidth;r&&r!==this._stageWidth&&(this._stageWidth=r);const o=Math.min(1,r/this._designWidth())||1;Math.abs(o-this._scale)>.001&&(this._scale=o);const n=this._preview.offsetHeight;n!==this._contentH&&(this._contentH=n);const a=e.getBoundingClientRect(),c=s.getBoundingClientRect(),d=this._scale,h={left:(c.left-a.left)/d,top:(c.top-a.top)/d,width:s.clientWidth,height:s.clientHeight},l=this._layers.map((t,e)=>{const s=i.querySelector(`.layer[data-layer="${e}"]`);return s&&"none"!==s.style.display?{left:s.offsetLeft,top:s.offsetTop,width:s.offsetWidth,height:s.offsetHeight}:{left:0,top:0,width:0,height:0}});JSON.stringify(h)===JSON.stringify(this._canvas)&&JSON.stringify(l)===JSON.stringify(this._rects)||(this._canvas=h,this._rects=l),!this._ro&&s&&(this._ro=new ResizeObserver(()=>this._measure()),this._ro.observe(s))}_designWidth(){return"custom"===this._widthMode?Math.max(100,this._customWidth):"auto"===this._widthMode&&this._dashWidth?this._dashWidth:this._stageWidth||400}_detectDashWidth(){const t=[],e=i=>{i.querySelectorAll("*").forEach(i=>{if("LAYER-CARD"===i.tagName&&i!==this._preview&&!i.preview){const e=i.getBoundingClientRect().width,s=i._config;e>0&&t.push({el:i,json:JSON.stringify(s),w:e})}i.shadowRoot&&i!==this&&e(i.shadowRoot)})};try{e(document)}catch{return}const i=t.find(t=>t.json===this._origJson)??(1===t.length?t[0]:void 0),s=Math.round(i?.w??0);s!==this._dashWidth&&(this._dashWidth=s)}_startDrag(t,e,i){t.stopPropagation(),t.preventDefault(),this._selected=e,this._panel="card"===this._panel||"picker"===this._panel?this._panel:"settings";const s=this._layers[e];if(s.locked)return;this.renderRoot.querySelector(".overlay").setPointerCapture(t.pointerId),this._drag={index:e,mode:i,startX:t.clientX,startY:t.clientY,rect:{...this._rects[e]},layer:{...s},W:this._canvas.width,H:this._canvas.height,pointerId:t.pointerId}}_addLayer(){const t=[...this._layers,{name:`Layer ${this._layers.length+1}`,card:{type:"markdown",content:"New layer"},x:10,y:10,width:40,height:"auto"}];this._selected=t.length-1,this._setLayers(t),this._panel="picker"}_duplicate(t){const e=JSON.parse(JSON.stringify(this._layers[t]));e.name=`${e.name??"Layer"} copy`;const i=[...this._layers];i.splice(t+1,0,e),this._selected=t+1,this._setLayers(i)}_delete(t){const e=this._layers.filter((e,i)=>i!==t);this._selected=Math.min(t,e.length-1),this._setLayers(e)}_move(t,e){e<0||e>=this._layers.length||t===e||(this._setLayers(function(t,e,i){const s=[...t],[r]=s.splice(e,1);return s.splice(Math.max(0,Math.min(s.length,i)),0,r),s}(this._layers,t,e)),this._selected=e)}render(){return this._config?q`
      <div class="editor">
        ${this._renderCardSettings()}
        ${this._renderWidthControl()}
        <div class="stage" style="height:${Math.ceil(this._contentH*this._scale)}px">
          <div
            class="scaler"
            style="width:${this._designWidth()}px;transform:scale(${this._scale});--inv:${1/this._scale}"
          >
            ${this._preview}
            ${this._renderOverlay()}
          </div>
        </div>
        <div class="hint">
          Drag to move. Corners resize (Shift keeps the shape). Top handle rotates (Shift snaps to 15°). Alt turns
          snapping off. Arrow keys nudge.
        </div>
        <div class="panels">
          ${this._renderLayersPanel()}
          ${this._renderLayerPanel()}
        </div>
      </div>
    `:B}_renderWidthControl(){const t=Math.round(100*this._scale),e="auto"===this._widthMode?this._dashWidth?`Dashboard width, ${this._dashWidth}px`:"Dashboard width (card not found; using editor width)":"fit"===this._widthMode?`Editor width, ${this._stageWidth}px`:`${this._customWidth}px`;return q`<div class="row width-row">
      <label class="inline">Preview at
        <select .value=${this._widthMode} @change=${t=>{this._widthMode=t.target.value,this._detectDashWidth(),requestAnimationFrame(()=>this._measure())}}>
          <option value="auto">Dashboard width</option>
          <option value="fit">Editor width</option>
          <option value="custom">Custom width</option>
        </select>
      </label>
      ${"custom"===this._widthMode?q`<input type="number" class="small" min="100" step="10" .value=${String(this._customWidth)}
            @change=${t=>{this._customWidth=Number(t.target.value)||1200,requestAnimationFrame(()=>this._measure())}} /><span class="muted">px</span>`:B}
      <span class="muted">${e}, shown at ${t}%</span>
    </div>`}_renderCardSettings(){const t=this._config,e=t.background??"default",i="default"===e||"transparent"===e?e:"custom";return q`
      <div class="row card-settings">
        <label>Shape
          <input type="text" placeholder="16:9" .value=${String(t.aspect_ratio??"")}
            @change=${t=>this._patchCard({aspect_ratio:t.target.value||void 0})} />
        </label>
        <label>Fixed height
          <input type="text" placeholder="e.g. 320px" .value=${String(t.height??"")}
            @change=${t=>this._patchCard({height:t.target.value||void 0})} />
        </label>
        <label>Card background
          <select .value=${i} @change=${t=>{const e=t.target.value;this._patchCard({background:"custom"===e?"#00000080":"default"===e?void 0:e})}}>
            <option value="default">Default</option>
            <option value="transparent">Transparent</option>
            <option value="custom">Custom</option>
          </select>
        </label>
        ${"custom"===i?q`<label>Colour <input type="text" .value=${e}
              @change=${t=>this._patchCard({background:t.target.value})} /></label>`:B}
      </div>
    `}_renderOverlay(){const t=this._canvas;return q`
      <div
        class="overlay"
        tabindex="0"
        style="left:${t.left}px;top:${t.top}px;width:${t.width}px;height:${t.height}px"
        @pointermove=${this._onPointerMove}
        @pointerup=${this._onPointerUp}
        @pointercancel=${this._onPointerUp}
        @pointerdown=${()=>this._selected=-1}
      >
        ${this._layers.map((t,e)=>{const i=this._rects[e];if(!i||!i.width)return B;const s=e===this._selected;return q`<div
            class="box ${s?"selected":""} ${t.locked?"locked":""}"
            style="left:${i.left}px;top:${i.top}px;width:${i.width}px;height:${i.height}px;z-index:${e+1};transform:rotate(${Number(t.rotation??0)}deg)"
            title=${t.name??t.card.type}
            @pointerdown=${t=>this._startDrag(t,e,"move")}
          >
            ${s&&!t.locked?q`${kt.map(t=>q`<span class="handle ${t}" @pointerdown=${i=>this._startDrag(i,e,t)}></span>`)}<span class="rotate" @pointerdown=${t=>this._startDrag(t,e,"rotate")}></span>`:B}
            ${s?q`<span class="tag">${t.name??t.card.type}</span>`:B}
          </div>`})}
        ${this._guides.x.map(t=>q`<div class="guide v" style="left:${t}px"></div>`)}
        ${this._guides.y.map(t=>q`<div class="guide h" style="top:${t}px"></div>`)}
      </div>
    `}_renderLayersPanel(){const t=this._layers.length,e=this._layers.map((e,i)=>t-1-i),i=this._selected;return q`
      <div class="panel layers">
        <div class="panel-title">Layers <span class="muted">top first</span></div>
        <div class="list">
          ${e.map(t=>{const e=this._layers[t];return q`<div
              class="layer-row ${t===i?"selected":""}"
              draggable="true"
              @dragstart=${()=>this._dragRow=t}
              @dragover=${t=>t.preventDefault()}
              @drop=${e=>{e.preventDefault(),void 0!==this._dragRow&&this._move(this._dragRow,t),this._dragRow=void 0}}
              @click=${()=>{this._selected=t,"picker"===this._panel&&(this._panel="settings")}}
            >
              <span class="grip" title="Drag to reorder">⋮⋮</span>
              <span class="name ${e.hidden?"dim":""}">${e.name??e.card.type}</span>
              <button class="icon ${e.hidden?"off":""}" title=${e.hidden?"Show":"Hide"}
                @click=${i=>{i.stopPropagation(),this._patchLayer(t,{hidden:!e.hidden||void 0})}}>
                ${e.hidden?"◌":"◉"}
              </button>
              <button class="icon ${e.locked?"on":""}" title=${e.locked?"Unlock":"Lock"}
                @click=${i=>{i.stopPropagation(),this._patchLayer(t,{locked:!e.locked||void 0})}}>
                ${e.locked?"🔒":"🔓"}
              </button>
            </div>`})}
          ${0===t?q`<div class="muted empty">No layers yet</div>`:B}
        </div>
        <div class="actions">
          <button @click=${this._addLayer}>+ Add</button>
          <button ?disabled=${i<0} @click=${()=>this._duplicate(i)}>Duplicate</button>
          <button ?disabled=${i<0||i>=t-1} @click=${()=>this._move(i,i+1)} title="Bring forward">↑</button>
          <button ?disabled=${i<=0} @click=${()=>this._move(i,i-1)} title="Send backward">↓</button>
          <button class="danger" ?disabled=${i<0} @click=${()=>this._delete(i)}>Delete</button>
        </div>
      </div>
    `}_renderLayerPanel(){const t=this._selected,e=this._layers[t];return e?q`
      <div class="panel settings">
        <div class="tabs">
          <button class=${"settings"===this._panel?"active":""} @click=${()=>this._panel="settings"}>Layer</button>
          <button class=${"card"===this._panel?"active":""} @click=${()=>this._panel="card"}>Card</button>
          <button class=${"picker"===this._panel?"active":""} @click=${()=>this._panel="picker"}>Change card</button>
        </div>
        ${"settings"===this._panel?this._renderSettings(t,e):"card"===this._panel?this._renderCardEditor(t,e):this._renderPicker(t)}
      </div>
    `:q`<div class="panel settings"><div class="muted">Select a layer on the canvas or in the list.</div></div>`}_lengthField(t,e,i,s){const r=e[i],o="height"===i,n=vt(r,"height"===i?"auto":"%"),a="x"===i||"width"===i?this._canvas.width:this._canvas.height,c=this._rects[t],d=c?"x"===i?c.left:"y"===i?c.top:"width"===i?c.width:c.height:0,h="auto"===n?"":void 0===r?"width"===i?"100":"0":String(parseFloat(String(r)));return q`<label class="len">${s}
      <span class="pair">
        <input type="number" step="0.1" .value=${h} ?disabled=${"auto"===n}
          @change=${e=>{const s=e.target.value;if(""===s)return;const o="px"===n?`${s}px`:"string"==typeof r?`${s}%`:Number(s);this._patchLayer(t,{[i]:o})}} />
        <select .value=${n} @change=${e=>{const s=e.target.value;this._patchLayer(t,{[i]:$t(r,s,a,d)})}}>
          <option value="%">%</option>
          <option value="px">px</option>
          ${o?q`<option value="auto">auto</option>`:B}
        </select>
      </span>
    </label>`}_range(t,e,i,s,r,o,n){return q`<label class="range">${t}
      <span class="pair">
        <input type="range" min=${i} max=${s} step=${r} .value=${String(e)}
          @input=${t=>n(Number(t.target.value))} />
        <input type="number" class="small" min=${i} max=${s} step=${r} .value=${String(e)}
          @change=${t=>n(Number(t.target.value))} />
        <span class="muted">${o}</span>
      </span>
    </label>`}_renderSettings(t,e){const i=e.background??"default",s="default"===i||"transparent"===i?i:"custom",r="object"==typeof e.shadow?e.shadow:void 0,o=t=>parseFloat(String(t??0))||0,n=e=>this._patchLayer(t,{shadow:{...r??{x:0,y:4,blur:12,color:"rgba(0,0,0,0.4)"},...e}});return q`
      <div class="section">
        <label>Name <input type="text" .value=${e.name??""}
          @change=${e=>this._patchLayer(t,{name:e.target.value||void 0})} /></label>
      </div>
      <div class="section grid2">
        ${this._lengthField(t,e,"x","X")}
        ${this._lengthField(t,e,"y","Y")}
        ${this._lengthField(t,e,"width","Width")}
        ${this._lengthField(t,e,"height","Height")}
      </div>
      <div class="section">
        ${this._range("Rotation",Number(e.rotation??0),-180,180,1,"°",e=>this._patchLayer(t,{rotation:e||void 0}))}
        ${this._range("Opacity",Number(e.opacity??1),0,1,.01,"",e=>this._patchLayer(t,{opacity:1===e?void 0:e}))}
        ${this._range("Blur",o(e.blur),0,30,.5,"px",e=>this._patchLayer(t,{blur:e||void 0}))}
        ${this._range("Backdrop blur",o(e.backdrop_blur),0,30,.5,"px",e=>this._patchLayer(t,{backdrop_blur:e||void 0}))}
      </div>
      <div class="section">
        <label>Background
          <select .value=${s} @change=${e=>{const i=e.target.value;this._patchLayer(t,{background:"custom"===i?"rgba(0,0,0,0.3)":"default"===i?void 0:i})}}>
            <option value="default">Card default</option>
            <option value="transparent">Transparent</option>
            <option value="custom">Colour or gradient</option>
          </select>
        </label>
        ${"custom"===s?q`<label>Colour <span class="pair">
              <input type="color" .value=${/^#[0-9a-f]{6}$/i.test(i)?i:"#000000"}
                @input=${e=>this._patchLayer(t,{background:e.target.value})} />
              <input type="text" .value=${i} @change=${e=>this._patchLayer(t,{background:e.target.value})} />
            </span></label>`:B}
      </div>
      <div class="section">
        <label class="check"><input type="checkbox" .checked=${!!e.shadow&&"none"!==e.shadow}
          @change=${e=>this._patchLayer(t,{shadow:e.target.checked?{x:0,y:4,blur:12,color:"rgba(0,0,0,0.4)"}:void 0})} />
          Drop shadow</label>
        ${r?q`
              ${this._range("Shadow X",o(r.x),-50,50,1,"px",t=>n({x:t}))}
              ${this._range("Shadow Y",o(r.y),-50,50,1,"px",t=>n({y:t}))}
              ${this._range("Shadow blur",o(r.blur),0,60,1,"px",t=>n({blur:t}))}
              <label>Shadow colour <input type="text" .value=${r.color??"rgba(0,0,0,0.4)"}
                @change=${t=>n({color:t.target.value})} /></label>`:"string"==typeof e.shadow&&"none"!==e.shadow?q`<label>Shadow (CSS) <input type="text" .value=${e.shadow}
                @change=${e=>this._patchLayer(t,{shadow:e.target.value||void 0})} /></label>`:B}
      </div>
      <div class="section">
        <label class="check"><input type="checkbox" .checked=${!1!==e.interactive}
          @change=${e=>this._patchLayer(t,{interactive:!!e.target.checked&&void 0})} />
          Taps reach this layer (untick to let taps pass through)</label>
      </div>
      <details class="section" ?open=${!!e.visibility?.length}>
        <summary>Visibility conditions ${e.visibility?.length?q`<span class="badge">${e.visibility.length}</span>`:B}</summary>
        <div class="muted">The layer shows only when all of these pass.</div>
        ${this._conditionsEditor(e.visibility??[],e=>this._patchLayer(t,{visibility:e.length?e:void 0}))}
      </details>
      <details class="section" ?open=${!!e.overrides?.length}>
        <summary>Conditional overrides ${e.overrides?.length?q`<span class="badge">${e.overrides.length}</span>`:B}</summary>
        <div class="muted">When a rule's conditions pass, its settings replace the ones above. For each setting the first matching rule wins.</div>
        ${(e.overrides??[]).map((i,s)=>this._renderOverride(t,e,i,s))}
        <button @click=${()=>this._patchLayer(t,{overrides:[...e.overrides??[],{conditions:[],set:{opacity:.5}}]})}>+ Add override</button>
      </details>
      <details class="section">
        <summary>Advanced</summary>
        <label>Extra CSS <input type="text" placeholder="e.g. mix-blend-mode: screen" .value=${e.css??""}
          @change=${e=>this._patchLayer(t,{css:e.target.value||void 0})} /></label>
      </details>
    `}_renderOverride(t,e,i,s){const r=r=>{const o=[...e.overrides??[]];null===r?o.splice(s,1):o[s]={...i,...r},this._patchLayer(t,{overrides:o.length?o:void 0})};return q`<div class="override">
      <div class="override-head">
        <strong>Rule ${s+1}</strong>
        <button class="danger" @click=${()=>r(null)}>Remove</button>
      </div>
      <div class="muted">When</div>
      ${this._conditionsEditor(i.conditions??[],t=>r({conditions:t}))}
      <div class="muted">Set (YAML), e.g. opacity, blur, rotation, x, background</div>
      ${this._yaml(i.set??{},t=>r({set:t??{}}))}
    </div>`}_conditionsEditor(t,e){return customElements.get("ha-card-conditions-editor")?q`<ha-card-conditions-editor
        .hass=${this._hass}
        .conditions=${t}
        @value-changed=${t=>{t.stopPropagation(),e(t.detail.value)}}
      ></ha-card-conditions-editor>`:this._yaml(t,t=>e(Array.isArray(t)?t:[]))}_yaml(t,e){return customElements.get("ha-yaml-editor")?q`<ha-yaml-editor
        .hass=${this._hass}
        .defaultValue=${t}
        @value-changed=${t=>{t.stopPropagation(),!1!==t.detail.isValid&&e(t.detail.value)}}
      ></ha-yaml-editor>`:q`<textarea
      .value=${JSON.stringify(t,null,2)}
      @change=${t=>{try{e(JSON.parse(t.target.value))}catch{}}}
    ></textarea>`}_renderCardEditor(t,e){return this._haReady?q`<hui-card-element-editor
        .hass=${this._hass}
        .lovelace=${this.lovelace}
        .value=${e.card}
        @config-changed=${e=>{e.stopPropagation(),e.detail?.config&&this._patchLayer(t,{card:e.detail.config})}}
        @GUImode-changed=${wt}
      ></hui-card-element-editor>`:q`<div class="muted">Home Assistant's card editor isn't available here, so edit this layer's card as YAML.</div>
      ${this._yaml(e.card,e=>e&&"object"==typeof e&&e.type&&this._patchLayer(t,{card:e}))}`}_renderPicker(t){const e=e=>{const i=e.trim();if(!i)return;const s="custom:layer-card"===i?{type:i,layers:[]}:{type:i};this._patchLayer(t,{card:s}),this._panel="card"};return q`
      <div class="quick">
        <div class="muted">Pick a card type, or type any card's type (custom cards start with custom:)</div>
        <div class="row">
          ${["tile","entity","button","picture","picture-entity","markdown","clock","weather-forecast","gauge","sensor"].map(t=>q`<button @click=${()=>e(t)}>${t}</button>`)}
        </div>
        <div class="pair">
          <input type="text" list="lc-custom-types" placeholder="e.g. custom:mushroom-template-card"
            @keydown=${t=>"Enter"===t.key&&e(t.target.value)} />
          <datalist id="lc-custom-types">
            ${(window.customCards??[]).map(t=>q`<option value=${`custom:${String(t.type)}`}>${String(t.name??t.type)}</option>`)}
          </datalist>
          <button @click=${t=>e(t.target.previousElementSibling?.previousElementSibling?.value??"")}>Use</button>
        </div>
      </div>
      ${this._pickerReady&&this.lovelace?q`<hui-card-picker
            .hass=${this._hass}
            .lovelace=${this.lovelace}
            @config-changed=${e=>{e.stopPropagation(),e.detail?.config&&(this._patchLayer(t,{card:e.detail.config}),this._panel="card")}}
          ></hui-card-picker>`:B}
    `}}At.properties={hass:{attribute:!1},lovelace:{attribute:!1},_config:{state:!0},_selected:{state:!0},_rects:{state:!0},_canvas:{state:!0},_guides:{state:!0},_panel:{state:!0},_haReady:{state:!0},_pickerReady:{state:!0},_scale:{state:!0},_dashWidth:{state:!0},_stageWidth:{state:!0},_contentH:{state:!0},_widthMode:{state:!0},_customWidth:{state:!0}},At.styles=o`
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
    .quick {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin-bottom: 8px;
    }
    .quick .pair input {
      flex: 1;
    }
  `,customElements.get("layer-card-editor")||customElements.define("layer-card-editor",At);const Et=/^-?\d+(\.\d+)?(px|%)$/;function St(t,e){if(null==t||""===t)return e;if("number"==typeof t)return`${t}%`;const i=t.trim();if("auto"===i)return"auto";if(/^-?\d+(\.\d+)?$/.test(i))return`${i}%`;if(Et.test(i))return i;throw new Error(`Invalid length "${t}". Use a number, "NNpx", "NN%" or "auto".`)}function Ct(t,e="0px"){if(null==t||""===t)return e;if("number"==typeof t)return`${t}px`;const i=t.trim();if(/^-?\d+(\.\d+)?$/.test(i))return`${i}px`;if(/^-?\d+(\.\d+)?px$/.test(i))return i;throw new Error(`Invalid pixel value "${t}". Use a number or "NNpx".`)}function Mt(t){if(null==t||""===t)return;if("number"==typeof t){if(t<=0)throw new Error("aspect_ratio must be positive");return String(t)}const e=t.trim().match(/^(\d+(?:\.\d+)?)\s*[:/x]\s*(\d+(?:\.\d+)?)$/);if(e)return`${e[1]} / ${e[2]}`;if(/^\d+(\.\d+)?$/.test(t.trim()))return t.trim();throw new Error(`Invalid aspect_ratio "${t}". Use e.g. "16:9".`)}const Lt=["x","y","width","height","rotation","opacity","background","shadow","blur","backdrop_blur","interactive","hidden","css"];function Nt(t,e,i){const s=[],r=(t,e)=>{void 0!==e&&s.push(`${t}: ${e}`)};r("left",St(t.x,"0%")),r("top",St(t.y,"0%")),r("width",St(t.width,"100%"));r("height",St(t.height,"auto")),r("z-index",String(i)),t.rotation&&r("transform",`rotate(${Number(t.rotation)}deg)`),void 0!==t.opacity&&null!==t.opacity&&r("opacity",String(Math.min(1,Math.max(0,Number(t.opacity)))));const o=[];void 0!==t.blur&&0!==t.blur&&"0"!==t.blur&&"0px"!==t.blur&&o.push(`blur(${Ct(t.blur)})`);const n=function(t){if(null!=t&&"none"!==t)return"string"==typeof t?`drop-shadow(${t})`:`drop-shadow(${Ct(t.x)} ${Ct(t.y,"4px")} ${Ct(t.blur,"8px")} ${t.color??"rgba(0,0,0,0.4)"})`}(t.shadow);if(n&&o.push(n),o.length&&r("filter",o.join(" ")),void 0!==t.backdrop_blur&&0!==t.backdrop_blur){const e=`blur(${Ct(t.backdrop_blur)})`;r("backdrop-filter",e),r("-webkit-backdrop-filter",e)}const a=t.background;"transparent"===a||"none"===a?(r("--ha-card-background","transparent"),r("--card-background-color","transparent"),r("--ha-card-box-shadow","none"),r("--ha-card-border-width","0"),r("--ha-card-backdrop-filter","none")):a&&"default"!==a&&(r("--ha-card-background",a),r("--card-background-color",a)),!1===t.interactive&&r("pointer-events","none"),e&&!t.hidden||r("display","none");let c=s.join("; ");return t.css&&(c+=`; ${t.css}`),c}function Pt(t,e,i,s){const r=gt(t.visibility,i,s),o=function(t,e,i){const s={};for(const e of Lt)void 0!==t[e]&&(s[e]=t[e]);const r=new Set;for(const o of t.overrides??[])if(gt(o.conditions,e,i))for(const[t,e]of Object.entries(o.set??{}))r.has(t)||(r.add(t),s[t]=e);return s}(t,i,s);return{visible:r,settings:o,style:Nt(o,r,e+1),autoHeight:"auto"===St(o.height,"auto")}}const Rt="0.3.1";function Ht(t){if(!t||"object"!=typeof t)throw new Error("Invalid configuration");const e=t;if(!Array.isArray(e.layers))throw new Error("layer-card needs a `layers` list");return e.layers.forEach((t,e)=>{if(!t||"object"!=typeof t)throw new Error(`Layer ${e+1} is not an object`);if(!t.card||"object"!=typeof t.card||!t.card.type)throw new Error(`Layer ${e+1}${t.name?` (${t.name})`:""} needs a \`card\` with a \`type\``);if(t.overrides&&!Array.isArray(t.overrides))throw new Error(`Layer ${e+1}: \`overrides\` must be a list`);if(t.visibility&&!Array.isArray(t.visibility))throw new Error(`Layer ${e+1}: \`visibility\` must be a list`)}),Mt(e.aspect_ratio),St(e.height),e}class zt extends nt{constructor(){super(...arguments),this.preview=!1,this._views=[],this._viewKey="",this._slots=[],this._media=[],this._matcher=t=>window.matchMedia(t).matches,this._size={w:0,h:0},this._editMode=!1,this._checkEditMode=()=>{const t=!this.preview&&new URLSearchParams(window.location.search).has("edit");t!==this._editMode&&(this._editMode=t)}}static getConfigElement(){return document.createElement("layer-card-editor")}static getStubConfig(){return{aspect_ratio:"16:9",layers:[{name:"Background",card:{type:"markdown",content:" "},x:0,y:0,width:100,height:100},{name:"Clock",card:{type:"clock"},x:5,y:10,width:40,height:"auto",background:"transparent",shadow:{x:0,y:4,blur:12,color:"rgba(0,0,0,0.4)"}}]}}setConfig(t){const e=Ht(t);this._config=e,this._syncSlots(),this._listenMedia(),this._recompute(!0)}set hass(t){this._hass=t,this._checkEditMode();for(const e of this._slots)e.el&&(e.el.hass=t);this._recompute(!1)}get hass(){return this._hass}getCardSize(){const t=this._config?.height;return"string"==typeof t&&t.endsWith("px")?Math.max(1,Math.ceil(parseFloat(t)/50)):6}getGridOptions(){return{columns:12,rows:"auto",min_columns:3}}connectedCallback(){super.connectedCallback(),this._checkEditMode(),window.addEventListener("location-changed",this._checkEditMode),window.addEventListener("popstate",this._checkEditMode),this._listenMedia()}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("location-changed",this._checkEditMode),window.removeEventListener("popstate",this._checkEditMode),this._sizeRo?.disconnect(),this._sizeRo=void 0,this._unlistenMedia()}_recompute(t){if(!this._config)return;const e=this._hass??{states:{}};let i;try{i=this._config.layers.map((t,i)=>Pt(t,i,e,this._matcher))}catch(t){return this._error=t.message,void this.requestUpdate()}this._error=void 0;const s=JSON.stringify(i.map(t=>[t.visible,t.style]));(t||s!==this._viewKey)&&(this._viewKey=s,this._views=i)}_getHelpers(){return this._helpers||(this._helpers=window.loadCardHelpers?window.loadCardHelpers():Promise.reject(new Error("Home Assistant card helpers are not available"))),this._helpers}_syncSlots(){const t=this._config?.layers??[],e=new Map;for(const t of this._slots){const i=e.get(t.key)??[];i.push(t),e.set(t.key,i)}this._slots=t.map(t=>{const i=JSON.stringify(t.card),s=e.get(i)?.shift();if(s)return s;const r={key:i};return this._createChild(r,t),r})}async _createChild(t,e){try{const i=(await this._getHelpers()).createCardElement(e.card);this._hass&&(i.hass=this._hass),this.preview&&(i.preview=!0),i.addEventListener("ll-rebuild",i=>{i.stopPropagation(),this._createChild(t,e)},{once:!0}),t.el=i}catch(i){const s=document.createElement("div");s.className="child-error",s.textContent=`Layer "${e.name??e.card.type}": ${i.message}`,t.el=s}this.requestUpdate()}_listenMedia(){if(this._unlistenMedia(),!this._config||!this.isConnected||"function"!=typeof window.matchMedia)return;const t=new Set;let e=!1;for(const i of this._config.layers){_t(i.visibility,t),e||=ft(i.visibility);for(const s of i.overrides??[])_t(s.conditions,t),e||=ft(s.conditions)}e&&(this._clockTimer=window.setInterval(()=>this._recompute(!1),3e4));for(const e of t){const t=window.matchMedia(e),i=()=>this._recompute(!1);t.addEventListener("change",i),this._media.push({mql:t,fn:i})}}_unlistenMedia(){for(const{mql:t,fn:e}of this._media)t.removeEventListener("change",e);this._media=[],this._clockTimer&&window.clearInterval(this._clockTimer),this._clockTimer=void 0}updated(t){if(!this._sizeRo){const t=this.renderRoot.querySelector(".canvas");t&&(this._sizeRo=new ResizeObserver(([t])=>{const e=Math.round(t.contentRect.width),i=Math.round(t.contentRect.height);e===this._size.w&&i===this._size.h||(this._size={w:e,h:i})}),this._sizeRo.observe(t))}if(t.has("preview"))for(const t of this._slots)t.el&&(t.el.preview=this.preview)}render(){if(!this._config)return B;if(this._error)return q`<ha-card><div class="config-error">${this._error}</div></ha-card>`;const t=this._config,e=Mt(t.aspect_ratio),i=St(t.height),s=i&&"auto"!==i?`height: ${i}`:`aspect-ratio: ${e??"16 / 9"}`,r=t.background;return q`
      <ha-card style=${"transparent"===r||"none"===r?"--ha-card-background: transparent; --card-background-color: transparent; --ha-card-box-shadow: none; --ha-card-border-width: 0":r&&"default"!==r?`--ha-card-background: ${r}`:""}>
        <div class="canvas" style=${s}>
          ${this._views.map((t,e)=>q`<div
              class="layer ${t.autoHeight?"auto-height":"fill"}"
              data-layer=${e}
              style=${t.style}
            >${this._slots[e]?.el??B}</div>`)}
          ${this._editMode&&this._size.w?q`<div class="size-label">${this._size.w} × ${this._size.h} px</div>`:B}
        </div>
      </ha-card>
    `}}zt.properties={preview:{type:Boolean,reflect:!0},_config:{state:!0},_views:{state:!0},_size:{state:!0},_editMode:{state:!0}},zt.styles=o`
    :host {
      display: block;
    }
    ha-card {
      overflow: hidden;
      height: 100%;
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
    .layer.fill > * {
      display: block;
      width: 100%;
      height: 100%;
      --ha-card-height: 100%;
    }
    .layer.auto-height > * {
      display: block;
      width: 100%;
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
  `,customElements.get("layer-card")||(customElements.define("layer-card",zt),window.customCards=window.customCards??[],window.customCards.push({type:"layer-card",name:"Layer Card",description:"Stack cards on top of each other as layers, with opacity, shadow, blur, rotation and conditions.",preview:!0,documentationURL:"https://github.com/wayj84/layer-card"}),console.info(`%c LAYER-CARD %c ${Rt} `,"color: white; background: #3b6ee8; font-weight: 700","color: #3b6ee8"));export{Rt as CARD_VERSION,zt as LayerCard,Ht as validateConfig};
