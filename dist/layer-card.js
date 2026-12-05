const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),s=new WeakMap;let r=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const i=this.t;if(e&&void 0===t){const e=void 0!==i&&1===i.length;e&&(t=s.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&s.set(i,t))}return t}toString(){return this.cssText}};const o=(t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new r(s,t,i)},a=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new r("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:n,defineProperty:l,getOwnPropertyDescriptor:d,getOwnPropertyNames:c,getOwnPropertySymbols:h,getPrototypeOf:p}=Object,u=globalThis,g=u.trustedTypes,f=g?g.emptyScript:"",m=u.reactiveElementPolyfillSupport,_=(t,e)=>t,v={toAttribute(t,e){switch(e){case Boolean:t=t?f:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},y=(t,e)=>!n(t,e),b={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:y};Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=b){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&l(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:r}=d(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const o=s?.call(this);r?.call(this,e),this.requestUpdate(t,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??b}static _$Ei(){if(this.hasOwnProperty(_("elementProperties")))return;const t=p(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(_("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(_("properties"))){const t=this.properties,e=[...c(t),...h(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(a(t))}else void 0!==t&&e.push(a(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,s)=>{if(e)i.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of s){const s=document.createElement("style"),r=t.litNonce;void 0!==r&&s.setAttribute("nonce",r),s.textContent=e.cssText,i.appendChild(s)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const r=(void 0!==i.converter?.toAttribute?i.converter:v).toAttribute(e,i.type);this._$Em=t,null==r?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),r="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:v;this._$Em=s;const o=r.fromAttribute(e,t.type);this[s]=o??this._$Ej?.get(s)??o,this._$Em=null}}requestUpdate(t,e,i,s=!1,r){if(void 0!==t){const o=this.constructor;if(!1===s&&(r=this[t]),i??=o.getPropertyOptions(t),!((i.hasChanged??y)(r,e)||i.useDefault&&i.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:r},o){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==r||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[_("elementProperties")]=new Map,x[_("finalized")]=new Map,m?.({ReactiveElement:x}),(u.reactiveElementVersions??=[]).push("2.1.2");const $=globalThis,w=t=>t,k=$.trustedTypes,S=k?k.createPolicy("lit-html",{createHTML:t=>t}):void 0,E="$lit$",A=`lit$${Math.random().toFixed(9).slice(2)}$`,M="?"+A,C=`<${M}>`,N=document,L=()=>N.createComment(""),O=t=>null===t||"object"!=typeof t&&"function"!=typeof t,z=Array.isArray,P="[ \t\n\f\r]",R=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,B=/-->/g,H=/>/g,U=RegExp(`>|${P}(?:([^\\s"'>=/]+)(${P}*=${P}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),W=/'/g,D=/"/g,J=/^(?:script|style|textarea|title)$/i,T=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),F=T(1),I=T(2),j=Symbol.for("lit-noChange"),q=Symbol.for("lit-nothing"),K=new WeakMap,G=N.createTreeWalker(N,129);function Y(t,e){if(!z(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(e):e}const V=(t,e)=>{const i=t.length-1,s=[];let r,o=2===e?"<svg>":3===e?"<math>":"",a=R;for(let e=0;e<i;e++){const i=t[e];let n,l,d=-1,c=0;for(;c<i.length&&(a.lastIndex=c,l=a.exec(i),null!==l);)c=a.lastIndex,a===R?"!--"===l[1]?a=B:void 0!==l[1]?a=H:void 0!==l[2]?(J.test(l[2])&&(r=RegExp("</"+l[2],"g")),a=U):void 0!==l[3]&&(a=U):a===U?">"===l[0]?(a=r??R,d=-1):void 0===l[1]?d=-2:(d=a.lastIndex-l[2].length,n=l[1],a=void 0===l[3]?U:'"'===l[3]?D:W):a===D||a===W?a=U:a===B||a===H?a=R:(a=U,r=void 0);const h=a===U&&t[e+1].startsWith("/>")?" ":"";o+=a===R?i+C:d>=0?(s.push(n),i.slice(0,d)+E+i.slice(d)+A+h):i+A+(-2===d?e:h)}return[Y(t,o+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class X{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let r=0,o=0;const a=t.length-1,n=this.parts,[l,d]=V(t,e);if(this.el=X.createElement(l,i),G.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=G.nextNode())&&n.length<a;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(E)){const e=d[o++],i=s.getAttribute(t).split(A),a=/([.?@])?(.*)/.exec(e);n.push({type:1,index:r,name:a[2],strings:i,ctor:"."===a[1]?it:"?"===a[1]?st:"@"===a[1]?rt:et}),s.removeAttribute(t)}else t.startsWith(A)&&(n.push({type:6,index:r}),s.removeAttribute(t));if(J.test(s.tagName)){const t=s.textContent.split(A),e=t.length-1;if(e>0){s.textContent=k?k.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],L()),G.nextNode(),n.push({type:2,index:++r});s.append(t[e],L())}}}else if(8===s.nodeType)if(s.data===M)n.push({type:2,index:r});else{let t=-1;for(;-1!==(t=s.data.indexOf(A,t+1));)n.push({type:7,index:r}),t+=A.length-1}r++}}static createElement(t,e){const i=N.createElement("template");return i.innerHTML=t,i}}function Z(t,e,i=t,s){if(e===j)return e;let r=void 0!==s?i._$Co?.[s]:i._$Cl;const o=O(e)?void 0:e._$litDirective$;return r?.constructor!==o&&(r?._$AO?.(!1),void 0===o?r=void 0:(r=new o(t),r._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=r:i._$Cl=r),void 0!==r&&(e=Z(t,r._$AS(t,e.values),r,s)),e}class Q{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??N).importNode(e,!0);G.currentNode=s;let r=G.nextNode(),o=0,a=0,n=i[0];for(;void 0!==n;){if(o===n.index){let e;2===n.type?e=new tt(r,r.nextSibling,this,t):1===n.type?e=new n.ctor(r,n.name,n.strings,this,t):6===n.type&&(e=new ot(r,this,t)),this._$AV.push(e),n=i[++a]}o!==n?.index&&(r=G.nextNode(),o++)}return G.currentNode=N,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class tt{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=q,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Z(this,t,e),O(t)?t===q||null==t||""===t?(this._$AH!==q&&this._$AR(),this._$AH=q):t!==this._$AH&&t!==j&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>z(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==q&&O(this._$AH)?this._$AA.nextSibling.data=t:this.T(N.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=X.createElement(Y(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new Q(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=K.get(t.strings);return void 0===e&&K.set(t.strings,e=new X(t)),e}k(t){z(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const r of t)s===e.length?e.push(i=new tt(this.O(L()),this.O(L()),this,this.options)):i=e[s],i._$AI(r),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=w(t).nextSibling;w(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class et{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,r){this.type=1,this._$AH=q,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=r,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=q}_$AI(t,e=this,i,s){const r=this.strings;let o=!1;if(void 0===r)t=Z(this,t,e,0),o=!O(t)||t!==this._$AH&&t!==j,o&&(this._$AH=t);else{const s=t;let a,n;for(t=r[0],a=0;a<r.length-1;a++)n=Z(this,s[i+a],e,a),n===j&&(n=this._$AH[a]),o||=!O(n)||n!==this._$AH[a],n===q?t=q:t!==q&&(t+=(n??"")+r[a+1]),this._$AH[a]=n}o&&!s&&this.j(t)}j(t){t===q?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class it extends et{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===q?void 0:t}}class st extends et{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==q)}}class rt extends et{constructor(t,e,i,s,r){super(t,e,i,s,r),this.type=5}_$AI(t,e=this){if((t=Z(this,t,e,0)??q)===j)return;const i=this._$AH,s=t===q&&i!==q||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,r=t!==q&&(i===q||s);s&&this.element.removeEventListener(this.name,this,i),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class ot{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Z(this,t)}}const at=$.litHtmlPolyfillSupport;at?.(X,tt),($.litHtmlVersions??=[]).push("3.3.3");const nt=(t,e,i)=>{const s=i?.renderBefore??e;let r=s._$litPart$;if(void 0===r){const t=i?.renderBefore??null;s._$litPart$=r=new tt(e.insertBefore(L(),t),t,void 0,i??{})}return r._$AI(t),r},lt=globalThis;class dt extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=nt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return j}}dt._$litElement$=!0,dt.finalized=!0,lt.litElementHydrateSupport?.({LitElement:dt});const ct=lt.litElementPolyfillSupport;ct?.({LitElement:dt}),(lt.litElementVersions??=[]).push("4.2.2");const ht=(t,e,i)=>({key:t,label:e,kind:"color",default:i}),pt=(t,e,i,s,r)=>({key:t,label:e,kind:"px",default:i,min:s,max:r,step:1}),ut=(t=1)=>({key:"opacity",label:"Opacity",kind:"opacity",default:t,min:0,max:1,step:.01}),gt=(t,e,i,s=200)=>({key:t,label:e,kind:"percent",default:i,min:0,max:s,step:1}),ft={drop_shadow:{label:"Drop shadow",params:[ht("color","Colour","rgba(0,0,0,0.5)"),pt("x","X",0,-50,50),pt("y","Y",4,-50,50),pt("blur","Blur",10,0,60)]},inner_shadow:{label:"Inner shadow",params:[ht("color","Colour","rgba(0,0,0,0.6)"),pt("x","X",2,-30,30),pt("y","Y",2,-30,30),pt("blur","Blur",4,0,30)]},outer_glow:{label:"Outer glow",params:[ht("color","Colour","rgba(255,255,200,0.9)"),pt("size","Size",10,0,60)]},inner_glow:{label:"Inner glow",params:[ht("color","Colour","rgba(255,255,255,0.8)"),pt("size","Size",6,0,30)]},stroke:{label:"Stroke",params:[ht("color","Colour","#ffffff"),pt("size","Size",2,1,20)]},color_overlay:{label:"Colour overlay",params:[ht("color","Colour","#ffd600"),ut(1)]},gradient_overlay:{label:"Gradient overlay",params:[ht("from","From","#ff6a00"),ht("to","To","#ee0979"),{key:"angle",label:"Angle",kind:"angle",default:90,min:0,max:360,step:1},ut(1)]},bevel_emboss:{label:"Bevel and emboss",params:[pt("size","Size",3,1,20),{key:"depth",label:"Depth",kind:"number",default:3,min:1,max:20,step:.5},{key:"angle",label:"Light angle",kind:"angle",default:225,min:0,max:360,step:1},{key:"altitude",label:"Altitude",kind:"angle",default:40,min:5,max:90,step:1},ht("highlight","Highlight","#ffffff"),ut(.8)]},blur:{label:"Blur",params:[pt("amount","Amount",3,0,40)]},backdrop_blur:{label:"Backdrop blur",params:[pt("amount","Amount",8,0,40)]},brightness:{label:"Brightness",params:[gt("amount","Amount",120,300)]},contrast:{label:"Contrast",params:[gt("amount","Amount",130,300)]},saturation:{label:"Saturation",params:[gt("amount","Amount",150,300)]},hue_rotate:{label:"Hue rotate",params:[{key:"amount",label:"Degrees",kind:"angle",default:90,min:0,max:360,step:1}]},grayscale:{label:"Greyscale",params:[gt("amount","Amount",100,100)]},invert:{label:"Invert",params:[gt("amount","Amount",100,100)]},sepia:{label:"Sepia",params:[gt("amount","Amount",100,100)]}};function mt(t){const e={type:t};for(const i of ft[t].params)e[i.key]=i.default;return e}function _t(t,e){const i=ft[t.type]?.params.find(t=>t.key===e),s=t[e];return null==s||""===s?i?.default??0:s}const vt=t=>"number"==typeof t?t:parseFloat(String(t))||0,yt=new Set(["inner_shadow","inner_glow","stroke","color_overlay","gradient_overlay","bevel_emboss"]),bt=t=>yt.has(t.type);function xt(t,e){const i=e=>vt(_t(t,e)),s=e=>String(_t(t,e));switch(t.type){case"inner_shadow":case"inner_glow":{const r="inner_glow"===t.type,o=r?0:i("x"),a=r?0:i("y"),n=i(r?"size":"blur");return I`<filter id=${e} x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">
        <feComponentTransfer in="SourceAlpha" result="inv"><feFuncA type="table" tableValues="1 0" /></feComponentTransfer>
        <feOffset in="inv" dx=${o} dy=${a} result="off" />
        <feGaussianBlur in="off" stdDeviation=${n/2} result="b" />
        <feFlood flood-color=${s("color")} result="c" />
        <feComposite in="c" in2="b" operator="in" result="sh" />
        <feComposite in="sh" in2="SourceAlpha" operator="in" result="inner" />
        <feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="inner" /></feMerge>
      </filter>`}case"stroke":return I`<filter id=${e} x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">
        <feMorphology in="SourceAlpha" operator="dilate" radius=${i("size")} result="d" />
        <feFlood flood-color=${s("color")} result="c" />
        <feComposite in="c" in2="d" operator="in" result="s" />
        <feMerge><feMergeNode in="s" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>`;case"color_overlay":return I`<filter id=${e} color-interpolation-filters="sRGB">
        <feFlood flood-color=${s("color")} flood-opacity=${i("opacity")} result="c" />
        <feComposite in="c" in2="SourceAlpha" operator="in" result="o" />
        <feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="o" /></feMerge>
      </filter>`;case"gradient_overlay":return I`<filter id=${e} x="0" y="0" width="1" height="1" primitiveUnits="objectBoundingBox" color-interpolation-filters="sRGB">
        <feImage href=${function(t,e,i){const s=(i-90)*Math.PI/180,r=Math.cos(s)/2,o=Math.sin(s)/2;return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' preserveAspectRatio='none' viewBox='0 0 1 1'><defs><linearGradient id='g' x1='${.5-r}' y1='${.5-o}' x2='${.5+r}' y2='${.5+o}'><stop offset='0' stop-color='${t}'/><stop offset='1' stop-color='${e}'/></linearGradient></defs><rect width='1' height='1' fill='url(#g)'/></svg>`)}`}(s("from"),s("to"),i("angle"))} x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="g" />
        <feComponentTransfer in="g" result="ga"><feFuncA type="linear" slope=${i("opacity")} /></feComponentTransfer>
        <feComposite in="ga" in2="SourceAlpha" operator="in" result="o" />
        <feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="o" /></feMerge>
      </filter>`;case"bevel_emboss":return I`<filter id=${e} color-interpolation-filters="sRGB">
        <feGaussianBlur in="SourceAlpha" stdDeviation=${i("size")} result="b" />
        <feSpecularLighting in="b" surfaceScale=${i("depth")} specularConstant="1" specularExponent="18" lighting-color=${s("highlight")} result="spec">
          <feDistantLight azimuth=${i("angle")} elevation=${i("altitude")} />
        </feSpecularLighting>
        <feComposite in="spec" in2="SourceAlpha" operator="in" result="si" />
        <feComponentTransfer in="si" result="sio"><feFuncA type="linear" slope=${i("opacity")} /></feComponentTransfer>
        <feComposite in="SourceGraphic" in2="sio" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" />
      </filter>`;default:return}}function $t(t){if(Array.isArray(t.effects))return t.effects;const e=[];t.tint&&e.push({type:"color_overlay",color:t.tint,opacity:1}),void 0!==t.blur&&0!==vt(t.blur)&&e.push({type:"blur",amount:vt(t.blur)});const i=t.shadow;return i&&"none"!==i&&("string"==typeof i?e.push({type:"drop_shadow",css:i}):e.push({type:"drop_shadow",x:vt(i.x??0),y:vt(i.y??4),blur:vt(i.blur??8),color:i.color??"rgba(0,0,0,0.4)"})),void 0!==t.backdrop_blur&&0!==vt(t.backdrop_blur)&&e.push({type:"backdrop_blur",amount:vt(t.backdrop_blur)}),e}const wt=["sun","mon","tue","wed","thu","fri","sat"];function kt(t){const e=/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(t.trim());if(e)return 60*Number(e[1])+Number(e[2])+(e[3]?Number(e[3])/60:0)}const St=t=>"undefined"!=typeof window&&"function"==typeof window.matchMedia&&window.matchMedia(t).matches;function Et(t){return null==t?[]:(Array.isArray(t)?t:[t]).map(t=>String(t))}function At(t,e){if(null==e||""===e)return;if("number"==typeof e)return e;const i=Number(e);if(!Number.isNaN(i))return i;const s=t.states[e]?.state,r=Number(s);return void 0===s||Number.isNaN(r)?void 0:r}function Mt(t,e,i=St,s=()=>new Date){const r=t.entity_id||t.entity;switch(t.condition){case"numeric_state":{const i=function(t,e,i){if(!e)return;const s=t.states[e];if(s){if(i){const t=s.attributes?.[i];return null==t?void 0:String(t)}return s.state}}(e,r,t.attribute),s=Number(i);if(void 0===i||""===i||Number.isNaN(s))return!1;const o=At(e,t.above),a=At(e,t.below);return(void 0===t.above||void 0!==o&&s>o)&&(void 0===t.below||void 0!==a&&s<a)}case"screen":return!!t.media_query&&i(t.media_query);case"user":return!!e.user&&Et(t.users).includes(e.user.id);case"time":return function(t,e){if(t.weekdays?.length&&!t.weekdays.includes(wt[e.getDay()]))return!1;const i=60*e.getHours()+e.getMinutes()+e.getSeconds()/60,s=t.after?kt(t.after):void 0,r=t.before?kt(t.before):void 0;return void 0!==s&&void 0!==r&&s>r?i>=s||i<r:!(void 0!==s&&i<s||void 0!==r&&i>=r)}(t,s());case"location":{const i=e.user?.id,s=i?Object.values(e.states).find(t=>t.entity_id.startsWith("person.")&&t.attributes?.user_id===i):void 0;return!!s&&(!!Et(t.locations).includes(s.state)||!0===t.away&&"not_home"===s.state)}case"and":return!t.conditions||Ct(t.conditions,e,i,s);case"or":return!t.conditions||t.conditions.some(t=>Mt(t,e,i,s));case"not":return!t.conditions||!Ct(t.conditions,e,i,s);default:{const i=r?e.states[r]:void 0;let s="unknown";if(i)if(t.attribute){const e=i.attributes?.[t.attribute];s=null==e?"unknown":String(e)}else s=i.state;const o=t.state??t.state_not;if(void 0===o)return!1;const a=Et(o);for(const t of[...a])e.states[t]&&a.push(e.states[t].state);return void 0!==t.state&&null!==t.state?a.includes(s):!a.includes(s)}}}function Ct(t,e,i=St,s=()=>new Date){return(t??[]).every(t=>Mt(t,e,i,s))}function Nt(t,e=new Set){for(const i of t??[])"screen"===i.condition&&i.media_query&&e.add(i.media_query),i.conditions&&Nt(i.conditions,e);return e}function Lt(t){return(t??[]).some(t=>"time"===t.condition||Lt(t.conditions))}function Ot(t,e){for(const i of t??[])if(i){if("location"===i.condition)return!1;for(const t of[i.entity,i.entity_id])"string"==typeof t&&t&&e.add(t);for(const t of[...Et(i.state),...Et(i.state_not),i.above,i.below])"string"==typeof t&&t.includes(".")&&e.add(t);if(i.conditions&&!Ot(i.conditions,e))return!1}return!0}function zt(){const t=window;if(!t.__layerCardBus){const e=new EventTarget;e.active=0,e.selected=-1,e.multi=[],e.cards=new Set;let i={};try{i=JSON.parse(localStorage.getItem("layer-card-view")??"{}")}catch{}e.grid=Number(i.grid)||0,e.rulers=!!i.rulers,e.dashWidth=0,e.widthMode="auto",e.customWidth=1200,e.rects=[],e.canvas={width:0,height:0},t.__layerCardBus=e}return t.__layerCardBus}function Pt(t,e){zt().dispatchEvent(new CustomEvent(t,{detail:e}))}function Rt(t,e="%"){if(null==t||""===t)return e;if("number"==typeof t)return"%";const i=t.trim();return"auto"===i?"auto":i.endsWith("px")?"px":"%"}const Bt=(t,e)=>Math.round(t/e)*e;function Ht(t,e,i,s){if("px"===(s??Rt(i))||e<=0)return`${Math.round(t)}px`;const r=Number(Bt(t/e*100,.1).toFixed(1));return"string"==typeof i&&i.trim().endsWith("%")?`${r}%`:r}function Ut(t,e,i,s){if("auto"===e)return"auto";const r="auto"===Rt(t)||void 0===t?s:function(t,e,i=0){if(null==t||""===t)return i;if("number"==typeof t)return t/100*e;const s=t.trim();return"auto"===s?i:s.endsWith("px")?parseFloat(s):parseFloat(s)/100*e}(t,i,s);return"px"===e?`${Math.round(r)}px`:Number(Bt(r/i*100,.1).toFixed(1))}function Wt(t,e,i){const s=[...t],[r]=s.splice(e,1);return s.splice(Math.max(0,Math.min(s.length,i)),0,r),s}function Dt(t,e){if(t.length<3)return t;const i="x"===e?"left":"top",s="x"===e?"width":"height",r=t.map((t,e)=>({r:t,i:e})).sort((t,e)=>t.r[i]-e.r[i]),o=r[0].r,a=r[r.length-1].r,n=r.reduce((t,e)=>t+e.r[s],0),l=(a[i]+a[s]-o[i]-n)/(r.length-1),d=[...t];let c=o[i];for(const t of r)d[t.i]={...t.r,[i]:c},c+=t.r[s]+l;return d}const Jt=[{id:"iphone",label:"iPhone",width:393,height:852,orientation:"portrait"},{id:"iphone_max",label:"iPhone Pro Max / Plus",width:430,height:932,orientation:"portrait"},{id:"ipad_97",label:'iPad, older 9.7"',width:768,height:1024,orientation:"landscape"},{id:"ipad_102",label:'iPad, 10.2"',width:810,height:1080,orientation:"landscape"},{id:"ipad_11",label:'iPad, newer 11" / Air',width:820,height:1180,orientation:"landscape"},{id:"ipad_pro_13",label:'iPad Pro 12.9" / 13"',width:1024,height:1366,orientation:"landscape"},{id:"hd_16_9",label:"16:9 (1920 × 1080)",width:1080,height:1920,orientation:"landscape"},{id:"4_3",label:"4:3 (1024 × 768)",width:768,height:1024,orientation:"landscape"}];function Tt(t,e){const i=Math.min(t.width,t.height),s=Math.max(t.width,t.height);return"portrait"===e?{width:i,height:s}:{width:s,height:i}}let Ft,It;function jt(t){const e=zt();if(e.configJson&&!Ft?.open){if(!document.getElementById("lc-expand-style")){const t=document.createElement("style");t.id="lc-expand-style",t.textContent="\n.lc-expand {\n  width: 96vw; height: 94vh; max-width: none; max-height: none;\n  padding: 0; border: none; border-radius: 16px;\n  background: var(--primary-background-color, #f5f5f5);\n  color: var(--primary-text-color, #212121);\n  box-shadow: 0 12px 48px rgba(0,0,0,.45);\n  font-family: var(--ha-font-family-body, Roboto, sans-serif);\n}\n.lc-expand::backdrop { background: rgba(0,0,0,.55); }\n.lc-expand .lc-x-wrap { display: flex; flex-direction: column; height: 100%; }\n.lc-expand header {\n  display: flex; align-items: center; gap: 12px; padding: 10px 16px;\n  border-bottom: 1px solid var(--divider-color, rgba(0,0,0,.12));\n  background: var(--card-background-color, #fff);\n}\n.lc-expand header h2 { margin: 0; font-size: 16px; font-weight: 500; flex: 1; }\n.lc-expand header .hint { font-size: 12px; color: var(--secondary-text-color, #666); }\n.lc-expand header button {\n  font: inherit; font-size: 14px; padding: 6px 14px; border-radius: 8px; cursor: pointer;\n  border: 1px solid var(--divider-color, rgba(0,0,0,.2));\n  background: var(--primary-color, #03a9f4); color: var(--text-primary-color, #fff);\n}\n.lc-expand .lc-x-body { flex: 1; min-height: 0; padding: 24px; box-sizing: border-box; overflow: hidden; }\n.lc-expand .lc-x-body > layer-card { display: block; width: 100%; height: 100%; }\n",document.head.appendChild(t)}Ft=document.createElement("dialog"),Ft.className="lc-expand",Ft.innerHTML='<div class="lc-x-wrap">\n    <header>\n      <h2>Layer Card: big editing view</h2>\n      <span class="hint">Drag, resize and rotate layers here. Changes go straight to the editor.</span>\n      <button type="button" class="lc-x-close">Done</button>\n    </header>\n    <div class="lc-x-body"></div>\n  </div>',It=document.createElement("layer-card"),It.expanded=!0,It.preview=!0,It.setConfig(JSON.parse(e.configJson)),t&&(It.hass=t),Ft.querySelector(".lc-x-body").appendChild(It),Ft.querySelector(".lc-x-close").addEventListener("click",()=>Ft?.close()),Ft.addEventListener("close",()=>{const t=Ft;Ft=void 0,It=void 0,t?.remove(),e.dispatchEvent(new CustomEvent("state"))}),document.body.appendChild(Ft),Ft.showModal()}}const qt=/^-?\d+(\.\d+)?(px|%)$/;function Kt(t,e){if(null==t||""===t)return e;if("number"==typeof t)return`${t}%`;const i=t.trim();if("auto"===i)return"auto";if(/^-?\d+(\.\d+)?$/.test(i))return`${i}%`;if(qt.test(i))return i;throw new Error(`Invalid length "${t}". Use a number, "NNpx", "NN%" or "auto".`)}function Gt(t){if(null==t||""===t)return;if("number"==typeof t){if(t<=0)throw new Error("aspect_ratio must be positive");return String(t)}const e=t.trim().match(/^(\d+(?:\.\d+)?)\s*[:/x]\s*(\d+(?:\.\d+)?)$/);if(e)return`${e[1]} / ${e[2]}`;if(/^\d+(\.\d+)?$/.test(t.trim()))return t.trim();throw new Error(`Invalid aspect_ratio "${t}". Use e.g. "16:9".`)}const Yt=["x","y","width","height","rotation","opacity","background","color"],Vt=new Set(["x","y","width","height"]);function Xt(t){return!!t&&"object"==typeof t&&!Array.isArray(t)&&"string"==typeof t.entity}function Zt(t,e,i){const s=i.states?.[t.entity],r=s?t.attribute?s.attributes?.[t.attribute]:s.state:void 0;if(null==r)return t.default;if(t.map){const e=t.map[String(r)];return void 0!==e?e:t.map.default??t.default}const o="number"==typeof r?r:parseFloat(String(r));if(void 0!==t.min&&void 0!==t.max){if(!isFinite(o))return t.default;const i=t.max===t.min?0:Math.min(1,Math.max(0,(o-t.min)/(t.max-t.min))),s=t.from??t.min,r=t.to??t.max,a=Number((s+i*(r-s)).toFixed(3));return Vt.has(e)&&"px"===t.unit?`${a}px`:a}return Vt.has(e)||"rotation"===e||"opacity"===e?isFinite(o)?Vt.has(e)&&"px"===t.unit?`${o}px`:o:t.default:String(r)}const Qt=["x","y","width","height","rotation","opacity","background","color","tint","effects","shadow","blur","backdrop_blur","blend_mode","radius","mask","transition","animation","interactive","hidden","css"];function te(t,e,i,s){const r=[],o=(t,e)=>{void 0!==e&&r.push(`${t}: ${e}`)};o("left",Kt(t.x,"0%")),o("top",Kt(t.y,"0%")),o("width",Kt(t.width,"100%"));o("height",Kt(t.height,"auto")),o("z-index",String(i)),t.rotation&&o("transform",`rotate(${Number(t.rotation)}deg)`),void 0!==t.opacity&&null!==t.opacity&&o("opacity",String(Math.min(1,Math.max(0,Number(t.opacity)))));const a=[],n=[];if($t(t).forEach((t,e)=>{if(!1===t.enabled)return;if("backdrop_blur"===t.type)return void n.push(`blur(${Number(_t(t,"amount"))||0}px)`);const i=function(t,e){const i=e=>vt(_t(t,e));switch(t.type){case"drop_shadow":return"string"==typeof t.css?`drop-shadow(${t.css})`:`drop-shadow(${i("x")}px ${i("y")}px ${i("blur")}px ${_t(t,"color")})`;case"outer_glow":return`drop-shadow(0 0 ${i("size")}px ${_t(t,"color")})`;case"blur":return`blur(${i("amount")}px)`;case"brightness":return`brightness(${i("amount")}%)`;case"contrast":return`contrast(${i("amount")}%)`;case"saturation":return`saturate(${i("amount")}%)`;case"hue_rotate":return`hue-rotate(${i("amount")}deg)`;case"grayscale":return`grayscale(${i("amount")}%)`;case"invert":return`invert(${i("amount")}%)`;case"sepia":return`sepia(${i("amount")}%)`;case"backdrop_blur":return;default:return yt.has(t.type)?`url(#${e})`:void 0}}(t,`${s??"lc"}-${e}`);i&&a.push(i)}),a.length&&o("filter",a.join(" ")),n.length&&(o("backdrop-filter",n.join(" ")),o("-webkit-backdrop-filter",n.join(" "))),t.color){o("color",t.color);for(const e of["--primary-text-color","--secondary-text-color","--state-icon-color","--paper-item-icon-color","--ha-card-header-color","--mdc-theme-text-primary-on-background"])o(e,t.color)}const l=t.background;if("transparent"===l||"none"===l?(o("--ha-card-background","transparent"),o("--card-background-color","transparent"),o("--ha-card-box-shadow","none"),o("--ha-card-border-width","0"),o("--ha-card-backdrop-filter","none")):l&&"default"!==l&&(o("--ha-card-background",l),o("--card-background-color",l)),t.blend_mode&&"normal"!==t.blend_mode&&o("mix-blend-mode",t.blend_mode),void 0!==t.radius&&""!==t.radius&&0!==t.radius){const e="number"==typeof t.radius?`${t.radius}px`:String(t.radius);o("border-radius",e),o("overflow","hidden"),o("--ha-card-border-radius",e)}if(t.transition&&Number(t.transition)>0){const e=Number(t.transition);o("transition",["left","top","width","height","transform","opacity","filter","color","background"].map(t=>`${t} ${e}ms ease`).join(", "))}const d=function(t){if(!t?.type||"none"===t.type||!ie[t.type])return;const e=Number(t.duration)>0?Number(t.duration):ie[t.type].duration,i=t.type.startsWith("spin")?"linear":"ease-in-out";return`lc-${t.type} ${e}s ${i} infinite`}(t.animation);d&&o("animation",d),d&&o("will-change","rotate, scale, translate, opacity");const c=function(t){if(!t||!t.type)return[];const e=t.invert?"transparent":"#000",i=t.invert?"#000":"transparent",s=Number(t.start??50),r=Number(t.end??100),o=t=>[["-webkit-mask-image",t],["mask-image",t]];switch(t.type){case"linear":return o(`linear-gradient(${Number(t.angle??180)}deg, ${e} ${s}%, ${i} ${r}%)`);case"radial":return o(`radial-gradient(closest-side, ${e} ${s}%, ${i} ${r}%)`);case"circle":return[["clip-path","circle(50% at 50% 50%)"]];case"ellipse":return[["clip-path","ellipse(50% 50% at 50% 50%)"]];case"image":return t.url?[...o(`url("${t.url.replace(/"/g,"%22")}")`),["-webkit-mask-size","100% 100%"],["mask-size","100% 100%"],["-webkit-mask-repeat","no-repeat"],["mask-repeat","no-repeat"]]:[]}return[]}(t.mask);for(const[t,e]of c)o(t,e);!1===t.interactive&&o("pointer-events","none"),e&&!t.hidden||o("display","none");let h=r.join("; ");return t.css&&(h+=`; ${t.css}`),h}function ee(t,e,i,s,r="lc-fx"){const o=Ct(t.visibility,i,s),a=function(t,e){let i;for(const s of Yt){const r=t[s];if(!Xt(r))continue;i??={...t};const o=Zt(r,s,e);void 0===o?delete i[s]:i[s]=o}return i??t}(function(t,e,i){const s={};for(const e of Qt)void 0!==t[e]&&(s[e]=t[e]);const r=new Set;for(const o of t.overrides??[])if(Ct(o.conditions,e,i))for(const[t,e]of Object.entries(o.set??{}))r.has(t)||(r.add(t),s[t]=e);return s}(t,i,s),i);return{visible:o,settings:a,effects:$t(a),style:te(a,o,e+1,`${r}-${e}`),autoHeight:"auto"===Kt(a.height,"auto")}}const ie={spin:{label:"Spin",duration:2},spin_reverse:{label:"Spin backwards",duration:2},pulse:{label:"Pulse",duration:1.2},breathe:{label:"Breathe (fade in and out)",duration:3},float:{label:"Float up and down",duration:3},bounce:{label:"Bounce",duration:1},shake:{label:"Shake",duration:.5},wobble:{label:"Wobble",duration:1.5},blink:{label:"Blink",duration:1}};const se=(t,e,i)=>t.dispatchEvent(new CustomEvent(e,{detail:i,bubbles:!0,composed:!0})),re=t=>t.stopPropagation(),oe=t=>{const e={...t};for(const t of Object.keys(e))void 0!==e[t]&&""!==e[t]||delete e[t];return e};class ae extends dt{constructor(){super(...arguments),this._selected=-1,this._multi=[],this._note="",this._panel="settings",this._haReady=!1,this._pickerReady=!1,this._widthMode="auto",this._customWidth=1200,this._dashWidth=0,this._measured=0,this._fxMenu=!1,this._registered=!1,this._live=!1,this._lastRender=0,this._undo=[],this._redo=[],this._onKey=t=>{if(!t.ctrlKey&&!t.metaKey||t.altKey)return;const e=t.key.toLowerCase();if(!["z","y","c","v","d"].includes(e))return;const i=t.composedPath()[0];i&&(i.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(i.tagName)||i.closest?.(".cm-editor"))||("c"!==e&&"v"!==e||""===(window.getSelection()?.toString()??""))&&(t.preventDefault(),t.stopPropagation(),"c"===e?this._copyLayers():"v"===e?this._pasteLayers():"d"===e?this._selected>=0&&this._duplicate(this._selected):"y"===e||t.shiftKey?this.redo():this.undo())},this._onBusPatch=t=>{const e=t.detail;if(!this._config||!this._layers[e.index])return;this._live=!e.commit;const i=[{index:e.index,patch:e.patch},...e.more??[]].filter(t=>Object.keys(t.patch).length&&this._layers[t.index]);if(i.length){const t=[...this._layers];for(const e of i)t[e.index]=oe({...t[e.index],...e.patch});this._setLayers(t,e.commit)}else e.commit&&this._fireChanged(this._config)},this._onBusSelect=t=>{const e=t.detail;e!==this._selected&&(this._selected=e,"picker"===this._panel&&(this._panel="settings"))},this._onBusMulti=t=>{this._multi=t.detail??[]},this._onBusMeasured=()=>{this._measured++}}set hass(t){this._hass=t,this.requestUpdate("hass")}get hass(){return this._hass}setConfig(t){this._config={...t,layers:[...t.layers??[]]},void 0===this._origJson&&(this._origJson=JSON.stringify(t)),this._selected>=this._config.layers.length&&(this._selected=this._config.layers.length-1);const e=JSON.stringify(this._config);void 0!==this._savedJson&&e!==this._savedJson&&this._pushUndo(this._savedJson),this._savedJson=e,this._publish()}shouldUpdate(){const t=performance.now();return this._live&&t-this._lastRender<150?(this._trail||(this._trail=window.setTimeout(()=>{this._trail=void 0,this.requestUpdate()},160)),!1):(this._lastRender=t,!0)}_pushUndo(t){this._undo.push(t),this._undo.length>100&&this._undo.shift(),this._redo=[]}_fireChanged(t){const e=JSON.stringify(t);void 0!==this._savedJson&&e!==this._savedJson&&this._pushUndo(this._savedJson),this._savedJson=e,se(this,"config-changed",{config:t}),this.requestUpdate()}_restore(t){const e=JSON.parse(t);this._config=e,this._savedJson=t,this._selected>=e.layers.length&&(this._selected=e.layers.length-1),this._publish(),se(this,"config-changed",{config:e}),this.requestUpdate()}undo(){const t=this._undo.pop();void 0!==t&&this._config&&(this._redo.push(JSON.stringify(this._config)),this._restore(t))}redo(){const t=this._redo.pop();void 0!==t&&this._config&&(this._undo.push(JSON.stringify(this._config)),this._restore(t))}connectedCallback(){super.connectedCallback(),this._loadHaEditors();const t=zt();this._registered||(t.active++,this._registered=!0),t.selected=this._selected,t.widthMode=this._widthMode,t.customWidth=this._customWidth,t.addEventListener("patch",this._onBusPatch),t.addEventListener("select",this._onBusSelect),t.addEventListener("multi",this._onBusMulti),t.addEventListener("measured",this._onBusMeasured),this._detectDashWidth(),this._timer=window.setInterval(()=>this._detectDashWidth(),2e3),window.addEventListener("keydown",this._onKey,!0),this._publish()}disconnectedCallback(){super.disconnectedCallback();const t=zt();this._registered&&(t.active=Math.max(0,t.active-1),this._registered=!1),t.removeEventListener("patch",this._onBusPatch),t.removeEventListener("select",this._onBusSelect),t.removeEventListener("multi",this._onBusMulti),t.removeEventListener("measured",this._onBusMeasured),this._timer&&window.clearInterval(this._timer),window.removeEventListener("keydown",this._onKey,!0),Pt("state")}_publish(){const t=zt();this._config&&(t.configJson=JSON.stringify(this._config)),this._origJson&&(t.origJson=this._origJson),Pt("state")}_selection(){return this._multi.length?this._multi:this._selected>=0?[this._selected]:[]}_copyLayers(){const t=this._selection().map(t=>this._layers[t]).filter(Boolean);if(!t.length)return;const e=JSON.stringify({layerCard:1,layers:t});try{localStorage.setItem("layer-card-clipboard",e)}catch{}navigator.clipboard?.writeText(e).catch(()=>{}),this._note=`Copied ${t.length} layer${t.length>1?"s":""}`}_pasteLayers(){let t;try{t=JSON.parse(localStorage.getItem("layer-card-clipboard")??"null")}catch{t=void 0}const e=(t?.layers??[]).filter(t=>t&&t.card&&t.card.type);if(!e.length)return void(this._note="Nothing to paste yet: copy a layer first");const i=new Set(this._layers.map(t=>t.name)),s=e.map(t=>{const e=JSON.parse(JSON.stringify(t));return e.name&&i.has(e.name)&&(e.name=`${e.name} copy`),e}),r=[...this._layers,...s];this._setLayers(r);const o=this._layers.length-s.length;this._setMulti(s.length>1?s.map((t,e)=>o+e):[]),this._select(r.length-1),this._note=`Pasted ${s.length} layer${s.length>1?"s":""}`}_styleOf(t){const e={};for(const i of ae.STYLE_KEYS)void 0!==t[i]&&(e[i]=JSON.parse(JSON.stringify(t[i])));return e}_applyStyle(t){const e=this._selection(),i=this._layers.map((i,s)=>{if(!e.includes(s))return i;const r={...i};for(const t of ae.STYLE_KEYS)delete r[t];return oe({...r,...JSON.parse(JSON.stringify(t))})});this._setLayers(i)}_savedStyles(){try{return JSON.parse(localStorage.getItem("layer-card-styles")??"{}")}catch{return{}}}_saveStyles(t){try{localStorage.setItem("layer-card-styles",JSON.stringify(t))}catch{}this.requestUpdate()}_renderStyles(t,e){const i=this._savedStyles(),s=Object.keys(i).sort();return F`<details class="section styles">
      <summary>Styles <span class="muted">copy the look between layers</span></summary>
      <div class="arrange-row">
        <button title="Copy this layer's look" @click=${()=>{this._styleClip=this._styleOf(e),this._note="Style copied"}}>Copy style</button>
        <button ?disabled=${!this._styleClip} title="Give the selected layers the copied look" @click=${()=>this._styleClip&&this._applyStyle(this._styleClip)}>Paste style</button>
      </div>
      <div class="arrange-row">
        <input type="text" class="style-name" placeholder="Name, e.g. Glass panel" />
        <button @click=${t=>{const s=t.target.parentElement?.querySelector(".style-name"),r=s?.value.trim();r&&(this._saveStyles({...i,[r]:this._styleOf(e)}),s&&(s.value=""),this._note=`Saved style "${r}"`)}}>Save style</button>
      </div>
      ${s.length?F`<div class="saved-styles">
            ${s.map(t=>F`<span class="chip">
                <button class="chip-apply" title="Apply to the selected layers" @click=${()=>this._applyStyle(i[t])}>${t}</button>
                <button class="chip-x" title="Forget this style" @click=${()=>{const e={...i};delete e[t],this._saveStyles(e)}}>✕</button>
              </span>`)}
          </div>`:F`<div class="muted">Saved styles are kept in this browser and work in every Layer Card.</div>`}
    </details>`}_setView(t){const e=zt();void 0!==t.grid&&(e.grid=t.grid),void 0!==t.rulers&&(e.rulers=t.rulers);try{localStorage.setItem("layer-card-view",JSON.stringify({grid:e.grid,rulers:e.rulers}))}catch{}Pt("state"),this.requestUpdate()}_setMulti(t){const e=t.length>1?[...new Set(t)].sort((t,e)=>t-e):[];this._multi=e,zt().multi=e,Pt("multi",e)}_arrange(t){const e=zt(),i=this._multi.filter(t=>this._layers[t]&&!this._layers[t].locked&&e.rects[t]?.width);if(i.length<2)return;const s=i.map(t=>e.rects[t]),r="dist-x"===t?Dt(s,"x"):"dist-y"===t?Dt(s,"y"):function(t,e){if(!t.length)return t;const i=Math.min(...t.map(t=>t.left)),s=Math.max(...t.map(t=>t.left+t.width)),r=Math.min(...t.map(t=>t.top)),o=Math.max(...t.map(t=>t.top+t.height));return t.map(t=>{switch(e){case"left":return{...t,left:i};case"right":return{...t,left:s-t.width};case"hcenter":return{...t,left:(i+s)/2-t.width/2};case"top":return{...t,top:r};case"bottom":return{...t,top:o-t.height};case"vcenter":return{...t,top:(r+o)/2-t.height/2}}})}(s,t),o=[...this._layers];i.forEach((t,i)=>{const a=o[t],n={};r[i].left===s[i].left||Xt(a.x)||(n.x=Ht(r[i].left,e.canvas.width,a.x)),r[i].top===s[i].top||Xt(a.y)||(n.y=Ht(r[i].top,e.canvas.height,a.y)),o[t]={...a,...n}}),this._setLayers(o)}_group(){const t=new Set(this._layers.map(t=>t.group).filter(Boolean));let e=1;for(;t.has(`Group ${e}`);)e++;const i=`Group ${e}`;this._setLayers(this._layers.map((t,e)=>this._multi.includes(e)?{...t,group:i}:t))}_ungroup(){const t=this._multi.length?this._multi:[this._selected],e=new Set(t.map(t=>this._layers[t]?.group).filter(Boolean));this._setLayers(this._layers.map(t=>t.group&&e.has(t.group)?oe({...t,group:void 0}):t))}_renderArrange(){const t=this._multi,e=(t.length?t:[this._selected]).some(t=>this._layers[t]?.group);if(t.length<2&&!e)return F``;const i=(e,i,s,r=2)=>F`<button title=${s} ?disabled=${t.length<r} @click=${()=>this._arrange(e)}>${i}</button>`;return F`<div class="arrange">
      ${t.length>=2?F`<div class="muted">${t.length} layers selected</div>`:q}
      <div class="arrange-row">
        ${i("left","⇤","Align left edges")}${i("hcenter","↔","Align centres across")}${i("right","⇥","Align right edges")}
        ${i("top","⤒","Align top edges")}${i("vcenter","↕","Align middles")}${i("bottom","⤓","Align bottom edges")}
        ${i("dist-x","⋯","Spread out evenly across",3)}${i("dist-y","⋮","Spread out evenly down",3)}
      </div>
      <div class="arrange-row">
        ${t.length>=2?F`<button @click=${()=>this._group()}>Group</button>`:q}
        ${e?F`<button @click=${()=>this._ungroup()}>Ungroup</button>`:q}
      </div>
    </div>`}_select(t){this._selected=t,zt().selected=t,Pt("select",t)}async _loadHaEditors(){try{if((()=>!customElements.get("hui-card-element-editor")||!customElements.get("hui-card-picker"))()&&window.loadCardHelpers){const t=await window.loadCardHelpers();let e=t.createCardElement({type:"vertical-stack",cards:[]}).constructor;e.getConfigElement||(await customElements.whenDefined("hui-vertical-stack-card"),e=customElements.get("hui-vertical-stack-card")),await(e.getConfigElement?.())}}catch{}this._haReady=!!customElements.get("hui-card-element-editor"),this._pickerReady=!!customElements.get("hui-card-picker")}get _layers(){return this._config?.layers??[]}_commit(t,e=!0){this._config=t,this._publish(),e&&this._fireChanged(t)}_setLayers(t,e=!0){this._config&&this._commit({...this._config,layers:t},e)}_patchLayer(t,e,i=!0){const s=[...this._layers];s[t]=oe({...s[t],...e}),this._setLayers(s,i)}_patchCard(t){this._config&&this._commit(oe({...this._config,...t}))}_detectDashWidth(){const t=[];for(const e of zt().cards){const i=e.isConnected?e.getBoundingClientRect().width:0;i>0&&t.push({json:e.configJson,w:i})}const e=t.find(t=>t.json===this._origJson)??(1===t.length?t[0]:void 0),i=Math.round(e?.w??0);i!==this._dashWidth&&(this._dashWidth=i,zt().dashWidth=i,Pt("state"))}_addLayer(){this._multi.length&&this._setMulti([]);const t=[...this._layers,{name:`Layer ${this._layers.length+1}`,card:{type:"markdown",content:"New layer"},x:10,y:10,width:40,height:"auto"}];this._setLayers(t),this._select(t.length-1),this._panel="picker"}_duplicate(t){this._multi.length&&this._setMulti([]);const e=JSON.parse(JSON.stringify(this._layers[t]));e.name=`${e.name??"Layer"} copy`;const i=[...this._layers];i.splice(t+1,0,e),this._setLayers(i),this._select(t+1)}_delete(t){const e=this._multi.length?this._multi:[t];this._multi.length&&this._setMulti([]);const i=this._layers.filter((t,i)=>!e.includes(i));this._setLayers(i),this._select(Math.min(t,i.length-1))}_move(t,e){this._multi.length&&this._setMulti([]),e<0||e>=this._layers.length||t===e||(this._setLayers(Wt(this._layers,t,e)),this._select(e))}render(){return this._config?F`
      <div class="editor">
        ${this._renderCardSettings()}
        ${this._config.design?q:this._renderWidthControl()}
        <div class="top-actions">
          <button class="icon-btn" title="Undo (Ctrl+Z)" ?disabled=${!this._undo.length} @click=${()=>this.undo()}>↶ Undo</button>
          <button class="icon-btn" title="Redo (Ctrl+Shift+Z)" ?disabled=${!this._redo.length} @click=${()=>this.redo()}>↷ Redo</button>
          <button class="big-view" @click=${()=>jt(this.hass)}>⤢ Open big editing view</button>
        </div>
        <div class="view-aids">
          <label class="inline">Grid
            <select @change=${t=>this._setView({grid:Number(t.target.value)})}>
              ${[0,5,10,20,25,50].map(t=>F`<option value=${t} ?selected=${zt().grid===t}>${t?`${t} px`:"Off"}</option>`)}
            </select>
          </label>
          <label class="check"><input type="checkbox" .checked=${zt().rulers}
            @change=${t=>this._setView({rulers:t.target.checked})} /> Rulers</label>
          <span class="muted">Layers snap to the grid while it shows. Alt turns snapping off.</span>
        </div>
        <div class="hint">
          Drag layers in the preview: drag to move, corners resize (Shift keeps the shape), the round handle rotates
          (Shift snaps to 15°), Alt turns snapping off, arrow keys nudge.
        </div>
        <div class="panels">
          ${this._renderLayersPanel()}
          ${this._renderLayerPanel()}
        </div>
      </div>
    `:q}_renderWidthControl(){const t="auto"===this._widthMode?this._dashWidth?`Laid out at the dashboard's ${this._dashWidth}px and scaled to fit`:"Card not found on the dashboard, so the preview's own width is used":"fit"===this._widthMode?"Laid out at the preview's own width":`Laid out at ${this._customWidth}px and scaled to fit`,e=t=>{this._widthMode=t,zt().widthMode=t,this._detectDashWidth(),Pt("state")};return F`<div class="row width-row">
      <label class="inline">Preview width
        <select .value=${this._widthMode} @change=${t=>e(t.target.value)}>
          <option value="auto">Dashboard width</option>
          <option value="fit">Preview width</option>
          <option value="custom">Custom width</option>
        </select>
      </label>
      ${"custom"===this._widthMode?F`<input type="number" class="small" min="100" step="10" .value=${String(this._customWidth)}
            @change=${t=>{this._customWidth=Number(t.target.value)||1200,zt().customWidth=this._customWidth,Pt("state")}} /><span class="muted">px</span>`:q}
      <span class="muted">${t}</span>
    </div>`}_renderCanvasSettings(){const t=this._config,e=t.design,i=e?e.preset&&Jt.some(t=>t.id===e.preset)?e.preset:"custom":"fluid",s=e?.orientation??(e&&e.width>=e.height?"landscape":"portrait"),r=t=>{if("fluid"===t)return this._patchCard({design:void 0,fit:void 0});if("custom"===t)return this._patchCard({design:{preset:"custom",width:e?.width??1280,height:e?.height??800}});const i=Jt.find(e=>e.id===t);this._patchCard({design:{preset:i.id,orientation:i.orientation,...Tt(i,i.orientation)},aspect_ratio:void 0,height:void 0})},o=t=>{if(!e)return;const i=Jt.find(t=>t.id===e.preset),s=i?Tt(i,t):{width:"portrait"===t?Math.min(e.width,e.height):Math.max(e.width,e.height),height:"portrait"===t?Math.max(e.width,e.height):Math.min(e.width,e.height)};this._patchCard({design:{...e,orientation:t,...s}})};return F`
      <label>Canvas
        <select @change=${t=>r(t.target.value)}>
          <option value="fluid" ?selected=${"fluid"===i}>Fluid (fills the width)</option>
          ${Jt.map(t=>F`<option value=${t.id} ?selected=${i===t.id}>${t.label}</option>`)}
          <option value="custom" ?selected=${"custom"===i}>Custom size</option>
        </select>
      </label>
      ${e?F`${"custom"===i?F`<label>Width (px)
                    <input type="number" min="100" .value=${String(e.width)}
                      @change=${t=>this._patchCard({design:{...e,width:Number(t.target.value)||e.width}})} />
                  </label>
                  <label>Height (px)
                    <input type="number" min="100" .value=${String(e.height)}
                      @change=${t=>this._patchCard({design:{...e,height:Number(t.target.value)||e.height}})} />
                  </label>`:q}
            <label>Orientation
              <select @change=${t=>o(t.target.value)}>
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
            <div class="muted design-size">Designed at ${e.width} × ${e.height} px, scaled as one piece.</div>`:F`<label>Shape
              <input type="text" placeholder="16:9" .value=${String(t.aspect_ratio??"")}
                @change=${t=>this._patchCard({aspect_ratio:t.target.value||void 0})} />
            </label>
            <label>Fixed height
              <input type="text" placeholder="e.g. 320px" .value=${String(t.height??"")}
                @change=${t=>this._patchCard({height:t.target.value||void 0})} />
            </label>`}
    `}_renderCardSettings(){const t=this._config.background??"default",e="default"===t||"transparent"===t?t:"custom";return F`
      <div class="row card-settings">
        ${this._renderCanvasSettings()}
        <label>Card background
          <select .value=${e} @change=${t=>{const e=t.target.value;this._patchCard({background:"custom"===e?"#00000080":"default"===e?void 0:e})}}>
            <option value="default">Default</option>
            <option value="transparent">Transparent</option>
            <option value="custom">Custom</option>
          </select>
        </label>
        ${"custom"===e?F`<label>Colour <input type="text" .value=${t}
              @change=${t=>this._patchCard({background:t.target.value})} /></label>`:q}
      </div>
    `}_renderLayersPanel(){const t=this._layers.length,e=this._layers.map((e,i)=>t-1-i),i=this._selected;return F`
      <div class="panel layers">
        <div class="panel-title">Layers <span class="muted">top first</span></div>
        <div class="list">
          ${e.map(t=>{const e=this._layers[t];return F`<div
              class="layer-row ${t===i?"selected":""} ${this._multi.includes(t)&&t!==i?"multi":""}"
              draggable="true"
              @dragstart=${()=>this._dragRow=t}
              @dragover=${t=>t.preventDefault()}
              @drop=${e=>{e.preventDefault(),void 0!==this._dragRow&&this._move(this._dragRow,t),this._dragRow=void 0}}
              @click=${s=>{if(s.shiftKey||s.ctrlKey||s.metaKey){const e=this._multi.length?this._multi:i>=0?[i]:[],s=e.includes(t)?e.filter(e=>e!==t):[...e,t];this._setMulti(s),this._select(s.includes(t)?t:s[s.length-1]??-1)}else this._setMulti(e.group&&!s.altKey?this._layers.flatMap((t,i)=>t.group===e.group?[i]:[]):[]),this._select(t);"picker"===this._panel&&(this._panel="settings")}}
            >
              <span class="grip" title="Drag to reorder">⋮⋮</span>
              ${this._thumb(t,e)}
              <span class="name ${e.hidden?"dim":""}">${e.name??e.card.type}</span>
              ${e.group?F`<span class="group-tag" title="Group">${e.group}</span>`:q}
              <button class="icon ${e.hidden?"off":""}" title=${e.hidden?"Show":"Hide"}
                @click=${i=>{i.stopPropagation(),this._patchLayer(t,{hidden:!e.hidden||void 0})}}>
                ${e.hidden?"◌":"◉"}
              </button>
              <button class="icon ${e.locked?"on":""}" title=${e.locked?"Unlock":"Lock"}
                @click=${i=>{i.stopPropagation(),this._patchLayer(t,{locked:!e.locked||void 0})}}>
                ${e.locked?"🔒":"🔓"}
              </button>
            </div>`})}
          ${0===t?F`<div class="muted empty">No layers yet</div>`:q}
        </div>
        <div class="actions">
          <button @click=${this._addLayer}>+ Add</button>
          <button ?disabled=${i<0} @click=${()=>this._duplicate(i)}>Duplicate</button>
          <button ?disabled=${i<0||i>=t-1} @click=${()=>this._move(i,i+1)} title="Bring forward">↑</button>
          <button ?disabled=${i<=0} @click=${()=>this._move(i,i-1)} title="Send backward">↓</button>
          <button class="danger" ?disabled=${i<0} @click=${()=>this._delete(i)}>Delete</button>
        </div>
        <div class="actions">
          <button ?disabled=${i<0} title="Copy the selected layers (Ctrl+C)" @click=${()=>this._copyLayers()}>Copy</button>
          <button title="Paste copied layers on top (Ctrl+V)" @click=${()=>this._pasteLayers()}>Paste</button>
          ${this._note?F`<span class="muted note">${this._note}</span>`:q}
        </div>
        ${this._renderArrange()}
        <div class="muted small-hint">Shift or Ctrl click to select several layers.</div>
      </div>
    `}_thumb(t,e){const i=zt(),s=i.rects[t],r=i.canvas.width,o=i.canvas.height;if(!s||!r||!o)return F`<span class="thumb"></span>`;const a=Math.max(14,Math.min(30,Math.round(40*o/r))),n="string"==typeof e.background&&"default"!==e.background?"transparent"===e.background||"none"===e.background?"transparent":e.background:"var(--card-background-color, #fff)",l="number"==typeof e.rotation?e.rotation:0,d="number"==typeof e.opacity?Math.max(.25,e.opacity):1,c=`left:${s.left/r*100}%;top:${s.top/o*100}%;width:${Math.max(4,s.width/r*100)}%;height:${Math.max(6,s.height/o*100)}%;background:${n};transform:rotate(${l}deg);opacity:${d}`;return F`<span class="thumb" style="width:${40}px;height:${a}px"><span class="thumb-layer" style=${c}></span></span>`}_renderLayerPanel(){const t=this._selected,e=this._layers[t];return e?F`
      <div class="panel settings">
        <div class="tabs">
          <button class=${"settings"===this._panel?"active":""} @click=${()=>this._panel="settings"}>Layer</button>
          <button class=${"card"===this._panel?"active":""} @click=${()=>this._panel="card"}>Card</button>
          <button class=${"picker"===this._panel?"active":""} @click=${()=>this._panel="picker"}>Change card</button>
        </div>
        ${"settings"===this._panel?this._renderSettings(t,e):"card"===this._panel?this._renderCardEditor(t,e):this._renderPicker(t)}
      </div>
    `:F`<div class="panel settings"><div class="muted">Select a layer on the canvas or in the list.</div></div>`}_lengthField(t,e,i,s){const r=e[i];if(Xt(r))return this._bindingEditor(t,i,s,r);const o=r,a="height"===i,n=Rt(o,"height"===i?"auto":"%"),l=zt(),d="x"===i||"width"===i?l.canvas.width:l.canvas.height,c=l.rects[t],h=c?"x"===i?c.left:"y"===i?c.top:"width"===i?c.width:c.height:0,p="auto"===n?"":void 0===o?"width"===i?"100":"0":String(parseFloat(String(o)));return F`<label class="len">${s}
      <span class="pair">
        <input type="number" step="0.1" .value=${p} ?disabled=${"auto"===n}
          @change=${e=>{const s=e.target.value;if(""===s)return;const r="px"===n?`${s}px`:"string"==typeof o?`${s}%`:Number(s);this._patchLayer(t,{[i]:r})}} />
        <select .value=${n} @change=${e=>{const s=e.target.value;this._patchLayer(t,{[i]:Ut(o,s,d,h)})}}>
          <option value="%" ?selected=${"%"===n}>%</option>
          <option value="px" ?selected=${"px"===n}>px</option>
          ${a?F`<option value="auto" ?selected=${"auto"===n}>auto</option>`:q}
        </select>
      </span>
      ${this._linkBtn(t,i)}
    </label>`}_renderMotion(t,e){const i=e.animation;return F`<div class="section">
      <div class="grid2">
        <label>Animation
          <select @change=${e=>{const i=e.target.value;this._patchLayer(t,{animation:"none"===i?void 0:{type:i}})}}>
            <option value="none" ?selected=${!i}>None</option>
            ${Object.entries(ie).map(([t,e])=>F`<option value=${t} ?selected=${i?.type===t}>${e.label}</option>`)}
          </select>
        </label>
        <label>Smooth changes
          <span class="pair"><input type="number" min="0" step="50" .value=${e.transition?String(e.transition):""} placeholder="off"
            @change=${e=>{const i=Number(e.target.value);this._patchLayer(t,{transition:i>0?i:void 0})}} /><span class="muted">ms</span></span>
        </label>
      </div>
      ${i&&ie[i.type]?this._range("Loop length",Number(i.duration??ie[i.type].duration),.1,10,.1,"s",e=>this._patchLayer(t,{animation:{...i,duration:e}})):q}
      <div class="muted">Tip: add the animation in a conditional override to run it only while, say, the fan is on.</div>
    </div>`}_renderShape(t,e){const i=e.mask,s=e=>this._patchLayer(t,{mask:void 0===e?void 0:{...i??{type:"linear"},...e}});return F`<div class="section">
      <div class="grid2">
        <label>Corner radius
          <span class="pair"><input type="number" min="0" .value=${void 0===e.radius?"":String(parseFloat(String(e.radius)))} placeholder="card default"
            @change=${e=>{const i=e.target.value;this._patchLayer(t,{radius:""===i?void 0:Number(i)})}} /><span class="muted">px</span></span>
        </label>
        <label>Blend mode
          <select @change=${e=>{const i=e.target.value;this._patchLayer(t,{blend_mode:"normal"===i?void 0:i})}}>
            ${["normal","multiply","screen","overlay","darken","lighten","color-dodge","color-burn","hard-light","soft-light","difference","exclusion","hue","saturation","color","luminosity"].map(t=>F`<option value=${t} ?selected=${(e.blend_mode??"normal")===t}>${t.replace("-"," ")}</option>`)}
          </select>
        </label>
      </div>
      <label>Mask
        <select @change=${e=>{const r=e.target.value;"none"===r?s(void 0):this._patchLayer(t,{mask:{...i??{},type:r}})}}>
          ${[["none","None"],["linear","Fade in a direction"],["radial","Fade from the centre"],["circle","Circle"],["ellipse","Ellipse"],["image","Picture (uses its transparency)"]].map(([t,e])=>F`<option value=${t} ?selected=${(i?.type??"none")===t}>${e}</option>`)}
        </select>
      </label>
      ${!i||"linear"!==i.type&&"radial"!==i.type?q:F`${"linear"===i.type?this._range("Direction",Number(i.angle??180),0,360,1,"°",t=>s({angle:t})):q}
            ${this._range("Fade starts",Number(i.start??50),0,100,1,"%",t=>s({start:t}))}
            ${this._range("Fade ends",Number(i.end??100),0,100,1,"%",t=>s({end:t}))}
            <label class="check"><input type="checkbox" .checked=${!!i.invert} @change=${t=>s({invert:t.target.checked||void 0})} /> Invert</label>`}
      ${"image"===i?.type?F`<label>Picture URL <input type="text" .value=${i.url??""} placeholder="/local/mask.png"
            @change=${t=>s({url:t.target.value.trim()||void 0})} /></label>`:q}
    </div>`}_linkBtn(t,e){return F`<button class="link-btn" title="Follow an entity" @click=${i=>{i.preventDefault(),this._patchLayer(t,{[e]:this._defaultBinding(e)})}}>🔗</button>`}_defaultBinding(t){const e=Object.keys(this._hass?.states??{}),i=e.find(t=>t.startsWith("sensor."))??e[0]??"";if("color"===t||"background"===t){const s=e.find(t=>t.startsWith("light.")||t.startsWith("switch."))??i;return{entity:s,map:{on:"#ffc107",off:"color"===t?"#9e9e9e":"rgba(0,0,0,0.3)"}}}return"rotation"===t?{entity:i,min:0,max:100,from:0,to:360}:"opacity"===t?{entity:i,min:0,max:100,from:.2,to:1}:{entity:i,min:0,max:100,from:0,to:100}}_bindingEditor(t,e,i,s){const r=i=>{const r={...s,...i};for(const t of Object.keys(r))void 0!==r[t]&&""!==r[t]||delete r[t];this._patchLayer(t,{[e]:r})},o=s.map?"map":void 0!==s.min&&void 0!==s.max?"range":"raw",a=t=>""===t?void 0:Number(t),n="x"===e||"y"===e||"width"===e||"height"===e,l=this._entityValue(s);return F`<div class="binding">
      <div class="binding-head">
        <b>${i}</b> follows an entity
        <button class="unlink" title="Stop following the entity" @click=${()=>this._patchLayer(t,{[e]:void 0})}>Unlink</button>
      </div>
      <label>Entity <input type="text" list="lc-entities" .value=${s.entity}
        @change=${t=>r({entity:t.target.value.trim()})} /></label>
      <label>Attribute (optional) <input type="text" .value=${s.attribute??""} placeholder="state"
        @change=${t=>r({attribute:t.target.value.trim()||void 0})} /></label>
      ${void 0!==l?F`<div class="muted">Now: ${l}</div>`:q}
      <label>How
        <select .value=${o} @change=${t=>{const i=t.target.value,s=this._defaultBinding(e);r("range"===i?{map:void 0,min:s.min??0,max:s.max??100,from:s.from??0,to:s.to??100}:"map"===i?{min:void 0,max:void 0,from:void 0,to:void 0,map:s.map??{on:100,off:0}}:{min:void 0,max:void 0,from:void 0,to:void 0,map:void 0})}}>
          <option value="range" ?selected=${"range"===o}>Map a number range</option>
          <option value="map" ?selected=${"map"===o}>Match states</option>
          <option value="raw" ?selected=${"raw"===o}>Use the value as is</option>
        </select>
      </label>
      ${"range"===o?F`<div class="grid2">
            <label>Entity from <input type="number" step="any" .value=${String(s.min??"")} @change=${t=>r({min:a(t.target.value)})} /></label>
            <label>to <input type="number" step="any" .value=${String(s.max??"")} @change=${t=>r({max:a(t.target.value)})} /></label>
            <label>${i} from <input type="number" step="any" .value=${String(s.from??"")} @change=${t=>r({from:a(t.target.value)})} /></label>
            <label>to <input type="number" step="any" .value=${String(s.to??"")} @change=${t=>r({to:a(t.target.value)})} /></label>
          </div>`:q}
      ${"map"===o?F`<label>One per line, state: value (use <i>default</i> for anything else)
            <textarea rows="3" .value=${Object.entries(s.map??{}).map(([t,e])=>`${t}: ${e}`).join("\n")}
              @change=${t=>{const e={};for(const i of t.target.value.split("\n")){const t=i.indexOf(":");if(t<1)continue;const s=i.slice(0,t).trim(),r=i.slice(t+1).trim();e[s]=""!==r&&isFinite(Number(r))&&!n?Number(r):r}r({map:e})}}></textarea></label>`:q}
      ${n&&"map"!==o?F`<label>Unit <select @change=${t=>r({unit:"px"===t.target.value?"px":void 0})}>
            <option value="%" ?selected=${"px"!==s.unit}>%</option><option value="px" ?selected=${"px"===s.unit}>px</option>
          </select></label>`:q}
      <label>While unavailable <input type="text" .value=${String(s.default??"")} placeholder="leave the setting off"
        @change=${t=>{const e=t.target.value.trim();r({default:""===e?void 0:isFinite(Number(e))?Number(e):e})}} /></label>
    </div>`}_entityValue(t){const e=this._hass?.states?.[t.entity];if(!e)return;const i=t.attribute?e.attributes?.[t.attribute]:e.state;return void 0===i?void 0:String(i)}_setEffects(t,e){this._patchLayer(t,{effects:e,shadow:void 0,blur:void 0,backdrop_blur:void 0,tint:void 0})}_renderEffects(t,e){const i=$t(e),s=e=>this._setEffects(t,e),r=(t,e)=>s(i.map((i,s)=>s===t?{...i,...e}:i)),o=Object.keys(ft);return F`<div class="section">
      <div class="fx-head">
        <strong>Effects</strong>
        <span class="muted">applied top to bottom</span>
        <button class="add-fx" @click=${()=>this._fxMenu=!this._fxMenu}>+ Add effect</button>
      </div>
      ${this._fxMenu?F`<div class="fx-menu">
            ${o.map(e=>F`<button @click=${()=>{this._fxMenu=!1,this._fxOpen=`${t}:${i.length}`,s([...i,mt(e)])}}>${ft[e].label}</button>`)}
          </div>`:q}
      ${0===i.length?F`<div class="muted">No effects yet.</div>`:q}
      ${i.map((e,o)=>{const a=ft[e.type],n=this._fxOpen===`${t}:${o}`;return F`<div
          class="fx ${!1===e.enabled?"off":""}"
          draggable="true"
          @dragstart=${t=>{t.stopPropagation(),this._dragFx=o}}
          @dragover=${t=>t.preventDefault()}
          @drop=${t=>{t.preventDefault(),t.stopPropagation(),void 0!==this._dragFx&&this._dragFx!==o&&s(Wt(i,this._dragFx,o)),this._dragFx=void 0}}
        >
          <div class="fx-row">
            <span class="grip" title="Drag to reorder">⋮⋮</span>
            <button class="icon" title=${!1===e.enabled?"Show effect":"Hide effect"}
              @click=${()=>r(o,{enabled:!1===e.enabled&&void 0})}>${!1===e.enabled?"◌":"◉"}</button>
            <span class="name fx-name" @click=${()=>this._fxOpen=n?void 0:`${t}:${o}`}>${n?"▾":"▸"} ${a?.label??e.type}</span>
            <button class="icon" title="Move up" ?disabled=${0===o} @click=${()=>s(Wt(i,o,o-1))}>↑</button>
            <button class="icon" title="Move down" ?disabled=${o===i.length-1} @click=${()=>s(Wt(i,o,o+1))}>↓</button>
            <button class="icon danger" title="Remove effect" @click=${()=>s(i.filter((t,e)=>e!==o))}>✕</button>
          </div>
          ${n&&a?F`<div class="fx-params">${a.params.map(t=>this._fxParam(e,t,e=>r(o,{[t.key]:e})))}</div>`:q}
        </div>`})}
    </div>`}_fxParam(t,e,i){const s=_t(t,e.key);if("color"===e.kind)return this._colorField(e.label,String(s),t=>i(t??e.default));const r="px"===e.kind?"px":"percent"===e.kind?"%":"angle"===e.kind?"°":"";return this._range(e.label,Number(s),e.min??0,e.max??100,e.step??1,r,t=>i(t))}_colorField(t,e,i){const s=e&&/^#[0-9a-f]{6}$/i.test(e)?e:"#000000",r=window.EyeDropper;return F`<label>${t}
      <span class="pair">
        <input type="color" .value=${s} @input=${t=>i(t.target.value)} />
        ${r?F`<button title="Pick a colour from the screen" @click=${async t=>{t.preventDefault();try{const t=await(new r).open();i(t.sRGBHex)}catch{}}}>Dropper</button>`:q}
        <input type="text" placeholder="none" .value=${e??""}
          @change=${t=>i(t.target.value||void 0)} />
        <button ?disabled=${!e} @click=${t=>{t.preventDefault(),i(void 0)}}>Clear</button>
      </span>
    </label>`}_range(t,e,i,s,r,o,a){return F`<label class="range">${t}
      <span class="pair">
        <input type="range" min=${i} max=${s} step=${r} .value=${String(e)}
          @input=${t=>a(Number(t.target.value))} />
        <input type="number" class="small" min=${i} max=${s} step=${r} .value=${String(e)}
          @change=${t=>a(Number(t.target.value))} />
        <span class="muted">${o}</span>
      </span>
    </label>`}_renderSettings(t,e){const i="string"==typeof e.background?e.background:"default",s="default"===i||"transparent"===i?i:"custom";return F`
      <div class="section">
        <label>Name <input type="text" .value=${e.name??""}
          @change=${e=>this._patchLayer(t,{name:e.target.value||void 0})} /></label>
        ${e.group?F`<label>Group <input type="text" .value=${e.group} @change=${t=>{const i=t.target.value.trim(),s=e.group;this._setLayers(this._layers.map(t=>t.group===s?oe({...t,group:i||void 0}):t))}} /></label>`:q}
      </div>
      <div class="section grid2">
        ${this._lengthField(t,e,"x","X")}
        ${this._lengthField(t,e,"y","Y")}
        ${this._lengthField(t,e,"width","Width")}
        ${this._lengthField(t,e,"height","Height")}
      </div>
      <div class="section">
        ${Xt(e.rotation)?this._bindingEditor(t,"rotation","Rotation",e.rotation):F`<div class="with-link">${this._range("Rotation",Number(e.rotation??0),-180,180,1,"°",e=>this._patchLayer(t,{rotation:e||void 0}))}${this._linkBtn(t,"rotation")}</div>`}
        ${Xt(e.opacity)?this._bindingEditor(t,"opacity","Opacity",e.opacity):F`<div class="with-link">${this._range("Opacity",Number(e.opacity??1),0,1,.01,"",e=>this._patchLayer(t,{opacity:1===e?void 0:e}))}${this._linkBtn(t,"opacity")}</div>`}
      </div>
      <div class="section">
        ${Xt(e.background)?this._bindingEditor(t,"background","Background",e.background):F`
        <div class="with-link"><div><label>Background
          <select .value=${s} @change=${e=>{const i=e.target.value;this._patchLayer(t,{background:"custom"===i?"rgba(0,0,0,0.3)":"default"===i?void 0:i})}}>
            <option value="default">Card default</option>
            <option value="transparent">Transparent</option>
            <option value="custom">Colour or gradient</option>
          </select>
        </label>
        ${"custom"===s?F`<label>Colour <span class="pair">
              <input type="color" .value=${/^#[0-9a-f]{6}$/i.test(i)?i:"#000000"}
                @input=${e=>this._patchLayer(t,{background:e.target.value})} />
              <input type="text" .value=${i} @change=${e=>this._patchLayer(t,{background:e.target.value})} />
            </span></label>`:q}</div>
        ${this._linkBtn(t,"background")}</div>`}
      </div>
      <div class="section">
        ${Xt(e.color)?this._bindingEditor(t,"color","Text and icon colour",e.color):F`<div class="with-link">${this._colorField("Text and icon colour",e.color,e=>this._patchLayer(t,{color:e}))}${this._linkBtn(t,"color")}</div>`}
      </div>
      <datalist id="lc-entities">${Object.keys(this._hass?.states??{}).map(t=>F`<option value=${t}></option>`)}</datalist>
      ${this._renderShape(t,e)}
      ${this._renderMotion(t,e)}
      ${this._renderEffects(t,e)}
      ${this._renderStyles(t,e)}
      <div class="section">
        <label class="check"><input type="checkbox" .checked=${!1!==e.interactive}
          @change=${e=>this._patchLayer(t,{interactive:!!e.target.checked&&void 0})} />
          Taps reach this layer (untick to let taps pass through)</label>
      </div>
      <details class="section" ?open=${!!e.visibility?.length}>
        <summary>Visibility conditions ${e.visibility?.length?F`<span class="badge">${e.visibility.length}</span>`:q}</summary>
        <div class="muted">The layer shows only when all of these pass.</div>
        ${this._conditionsEditor(e.visibility??[],e=>this._patchLayer(t,{visibility:e.length?e:void 0}))}
      </details>
      <details class="section" ?open=${!!e.overrides?.length}>
        <summary>Conditional overrides ${e.overrides?.length?F`<span class="badge">${e.overrides.length}</span>`:q}</summary>
        <div class="muted">When a rule's conditions pass, its settings replace the ones above. For each setting the first matching rule wins.</div>
        ${(e.overrides??[]).map((i,s)=>this._renderOverride(t,e,i,s))}
        <button @click=${()=>this._patchLayer(t,{overrides:[...e.overrides??[],{conditions:[],set:{opacity:.5}}]})}>+ Add override</button>
      </details>
      <details class="section">
        <summary>Advanced</summary>
        <label>Extra CSS <input type="text" placeholder="e.g. mix-blend-mode: screen" .value=${e.css??""}
          @change=${e=>this._patchLayer(t,{css:e.target.value||void 0})} /></label>
      </details>
    `}_renderOverride(t,e,i,s){const r=r=>{const o=[...e.overrides??[]];null===r?o.splice(s,1):o[s]={...i,...r},this._patchLayer(t,{overrides:o.length?o:void 0})};return F`<div class="override">
      <div class="override-head">
        <strong>Rule ${s+1}</strong>
        <button class="danger" @click=${()=>r(null)}>Remove</button>
      </div>
      <div class="muted">When</div>
      ${this._conditionsEditor(i.conditions??[],t=>r({conditions:t}))}
      <div class="muted">Set (YAML), e.g. opacity, blur, rotation, x, background</div>
      ${this._yaml(i.set??{},t=>r({set:t??{}}))}
    </div>`}_conditionsEditor(t,e){return customElements.get("ha-card-conditions-editor")?F`<ha-card-conditions-editor
        .hass=${this._hass}
        .conditions=${t}
        @value-changed=${t=>{t.stopPropagation(),e(t.detail.value)}}
      ></ha-card-conditions-editor>`:this._yaml(t,t=>e(Array.isArray(t)?t:[]))}_yaml(t,e){return customElements.get("ha-yaml-editor")?F`<ha-yaml-editor
        .hass=${this._hass}
        .defaultValue=${t}
        @value-changed=${t=>{t.stopPropagation(),!1!==t.detail.isValid&&e(t.detail.value)}}
      ></ha-yaml-editor>`:F`<textarea
      .value=${JSON.stringify(t,null,2)}
      @change=${t=>{try{e(JSON.parse(t.target.value))}catch{}}}
    ></textarea>`}_renderCardEditor(t,e){return this._haReady?F`<hui-card-element-editor
        .hass=${this._hass}
        .lovelace=${this.lovelace}
        .value=${e.card}
        @config-changed=${e=>{e.stopPropagation(),e.detail?.config&&this._patchLayer(t,{card:e.detail.config})}}
        @GUImode-changed=${re}
      ></hui-card-element-editor>`:F`<div class="muted">Home Assistant's card editor isn't available here, so edit this layer's card as YAML.</div>
      ${this._yaml(e.card,e=>e&&"object"==typeof e&&e.type&&this._patchLayer(t,{card:e}))}`}_renderPicker(t){const e=e=>{const i=e.trim();if(!i)return;const s="custom:layer-card"===i?{type:i,layers:[]}:{type:i};this._patchLayer(t,{card:s}),this._panel="card"};return F`
      <div class="quick">
        <div class="muted">Pick a card type, or type any card's type (custom cards start with custom:)</div>
        <div class="row">
          ${["tile","entity","button","picture","picture-entity","markdown","clock","weather-forecast","gauge","sensor"].map(t=>F`<button @click=${()=>e(t)}>${t}</button>`)}
        </div>
        <div class="pair">
          <input type="text" list="lc-custom-types" placeholder="e.g. custom:mushroom-template-card"
            @keydown=${t=>"Enter"===t.key&&e(t.target.value)} />
          <datalist id="lc-custom-types">
            ${(window.customCards??[]).map(t=>F`<option value=${`custom:${String(t.type)}`}>${String(t.name??t.type)}</option>`)}
          </datalist>
          <button @click=${t=>e(t.target.previousElementSibling?.previousElementSibling?.value??"")}>Use</button>
        </div>
      </div>
      ${this._pickerReady&&this.lovelace?F`<hui-card-picker
            .hass=${this._hass}
            .lovelace=${this.lovelace}
            @config-changed=${e=>{e.stopPropagation(),e.detail?.config&&(this._patchLayer(t,{card:e.detail.config}),this._panel="card")}}
          ></hui-card-picker>`:q}
    `}}ae.properties={hass:{attribute:!1},lovelace:{attribute:!1},_config:{state:!0},_selected:{state:!0},_multi:{state:!0},_note:{state:!0},_panel:{state:!0},_haReady:{state:!0},_pickerReady:{state:!0},_dashWidth:{state:!0},_widthMode:{state:!0},_customWidth:{state:!0},_measured:{state:!0},_fxMenu:{state:!0},_fxOpen:{state:!0}},ae.STYLE_KEYS=["opacity","background","color","tint","effects","shadow","blur","backdrop_blur","blend_mode","radius","mask","transition","animation"],ae.styles=o`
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
  `,customElements.get("layer-card-editor")||customElements.define("layer-card-editor",ae);const ne=["nw","n","ne","e","se","s","sw","w"];class le extends dt{constructor(){super(...arguments),this.layers=[],this.rects=[],this.W=0,this.H=0,this.scale=1,this.selected=-1,this.multi=[],this.grid=0,this.rulers=!1,this._guides={x:[],y:[]},this._move=t=>{const e=this._drag;if(!e||t.pointerId!==e.pointerId)return;const i=this.scale||1,s=(t.clientX-e.startX)/i,r=(t.clientY-e.startY)/i,o=e.rect,a=e.layer,{W:n,H:l}=this,d={},c=12;if("move"===e.mode){let c=o.left+s,h=o.top+r;if(this.grid>0&&!t.altKey){const t=this.grid;c=Math.round(c/t)*t,h=Math.round(h/t)*t,this._guides={x:[],y:[]}}else if(t.altKey)this._guides={x:[],y:[]};else{const t=[0,n/2,n],s=[0,l/2,l],r=new Set([e.index,...e.others.map(t=>t.index)]);this.rects.forEach((e,i)=>{!r.has(i)&&e.width&&(t.push(e.left,e.left+e.width/2,e.left+e.width),s.push(e.top,e.top+e.height/2,e.top+e.height))});const a=function(t,e,i,s){const r=(t,e)=>{let i,r=0,o=s+1;for(const s of t)for(const t of e){const e=Math.abs(t-s);e<o&&(o=e,r=t-s,i=t)}return o<=s?{delta:r,guide:i}:{delta:0,guide:void 0}},o=r([t.left,t.left+t.width/2,t.left+t.width],e),a=r([t.top,t.top+t.height/2,t.top+t.height],i);return{left:t.left+o.delta,top:t.top+a.delta,guidesX:void 0===o.guide?[]:[o.guide],guidesY:void 0===a.guide?[]:[a.guide]}}({left:c,top:h,width:o.width,height:o.height},t,s,6/i);c=a.left,h=a.top,this._guides={x:a.guidesX,y:a.guidesY}}d.x=Ht(c,n,a.x),d.y=Ht(h,l,a.y),this._readout={left:c,top:h+o.height,text:`x ${Math.round(c)}  y ${Math.round(h)} px`};const p=c-o.left,u=h-o.top,g=e.others.map(t=>({index:t.index,patch:this._strip(t.index,{x:Ht(t.rect.left+p,n,t.layer.x),y:Ht(t.rect.top+u,l,t.layer.y)})}));return void this._emit("lc-patch",{index:e.index,patch:d,commit:!1,more:g})}if("rotate"===e.mode){const e=this.renderRoot.querySelector(".overlay").getBoundingClientRect(),s=e.left+(o.left+o.width/2)*i,r=e.top+(o.top+o.height/2)*i;d.rotation=function(t,e,i,s,r){let o=180*Math.atan2(s-e,i-t)/Math.PI+90;return o>180&&(o-=360),r&&(o=Math.round(o/r)*r),Math.round(o)}(s,r,t.clientX,t.clientY,t.shiftKey?15:void 0),this._readout={left:o.left,top:o.top+o.height,text:`${Math.round(Number(d.rotation))}°`}}else{let{left:i,top:h,width:p,height:u}=o;const g=Number(a.rotation??0)*Math.PI/180,f=Math.cos(g),m=Math.sin(g),_=g?s*f+r*m:s,v=g?-s*m+r*f:r;if(e.mode.includes("e")&&(p=Math.max(c,o.width+_)),e.mode.includes("s")&&(u=Math.max(c,o.height+v)),e.mode.includes("w")&&(p=Math.max(c,o.width-_),i=o.left+o.width-p),e.mode.includes("n")&&(u=Math.max(c,o.height-v),h=o.top+o.height-u),this.grid>0&&!t.altKey&&!t.shiftKey&&!g){const t=this.grid,s=e=>Math.round(e/t)*t;if(e.mode.includes("e")&&(p=Math.max(c,s(i+p)-i)),e.mode.includes("s")&&(u=Math.max(c,s(h+u)-h)),e.mode.includes("w")){const t=o.left+o.width;i=s(i),p=Math.max(c,t-i)}if(e.mode.includes("n")){const t=o.top+o.height;h=s(h),u=Math.max(c,t-h)}}if(t.shiftKey&&2===e.mode.length&&o.height>0){const t=o.width/o.height;p/u>t?p=u*t:u=p/t,e.mode.includes("w")&&(i=o.left+o.width-p),e.mode.includes("n")&&(h=o.top+o.height-u)}if(g){const t=i+p/2-(o.left+o.width/2),e=h+u/2-(o.top+o.height/2);i=o.left+o.width/2+t*f-e*m-p/2,h=o.top+o.height/2+t*m+e*f-u/2}if(this._readout={left:i,top:h+u,text:`${Math.round(p)} × ${Math.round(u)} px`},i!==o.left&&(d.x=Ht(i,n,a.x)),h!==o.top&&(d.y=Ht(h,l,a.y)),p!==o.width&&(d.width=Ht(p,n,a.width??"100%")),u!==o.height){const t=Rt(a.height,"auto");d.height=Ht(u,l,a.height,"auto"===t?"px":t)}}this._emit("lc-patch",{index:e.index,patch:d,commit:!1})},this._up=t=>{const e=this._drag;e&&t.pointerId===e.pointerId&&(this._drag=void 0,this._guides={x:[],y:[]},this._readout=void 0,this._emit("lc-patch",{index:e.index,patch:{},commit:!0,more:e.others.map(t=>({index:t.index,patch:{}}))}))},this._key=t=>{const e=this.selected,i=this.layers[e];if(!i||i.locked)return;const s=t.shiftKey?10:1,r=(t,e)=>{if("px"===Rt(t))return`${Math.round(parseFloat(String(t))+e)}px`;const i="number"==typeof t?t:parseFloat(String(t??0))||0,s=Number((i+e).toFixed(1));return"string"==typeof t?`${s}%`:s},o={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[t.key];if(!o)return;t.preventDefault(),t.stopPropagation();const a=t=>o[0]?{x:r(t.x,o[0]*s)}:{y:r(t.y,o[1]*s)},n=this.multi.filter(t=>t!==e&&this.layers[t]&&!this.layers[t].locked).map(t=>({index:t,patch:this._strip(t,a(this.layers[t]))}));this._emit("lc-patch",{index:e,patch:a(i),commit:!0,more:n})}}_emit(t,e){if("lc-patch"===t){const t=e,i=this.layers[t.index]?._bound;if(i?.length){const s={...t.patch};for(const t of i)delete s[t];e={...t,patch:s}}}this.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}_select(t){t!==this.selected&&(this.selected=t,this._emit("lc-select",t))}_setMulti(t){const e=t.length>1?[...new Set(t)].sort((t,e)=>t-e):[];JSON.stringify(e)!==JSON.stringify(this.multi)&&(this.multi=e,this._emit("lc-multi",e))}_start(t,e,i){if(t.stopPropagation(),t.preventDefault(),"move"===i&&(t.shiftKey||t.ctrlKey||t.metaKey)){const t=this.multi.length?this.multi:this.selected>=0?[this.selected]:[],i=t.includes(e)?t.filter(t=>t!==e):[...t,e];return this._setMulti(i),void this._select(i.includes(e)?e:i[i.length-1]??-1)}if("move"===i&&!this.multi.includes(e)){const i=this.layers[e]?.group;this._setMulti(i&&!t.altKey?this.layers.flatMap((t,e)=>t.group===i?[e]:[]):[])}this._select(e),this.renderRoot.querySelector(".overlay")?.focus();const s=this.layers[e];if(!s||s.locked)return;this.renderRoot.querySelector(".overlay").setPointerCapture(t.pointerId);const r="move"===i?this.multi.filter(t=>t!==e&&this.layers[t]&&!this.layers[t].locked&&this.rects[t]?.width).map(t=>({index:t,rect:{...this.rects[t]},layer:{...this.layers[t]}})):[];this._drag={index:e,mode:i,startX:t.clientX,startY:t.clientY,rect:{...this.rects[e]},layer:{...s},pointerId:t.pointerId,others:r}}_strip(t,e){const i=this.layers[t]?._bound;if(!i?.length)return e;const s={...e};for(const t of i)delete s[t];return s}_renderRulers(){const t=this.scale||1,e=[10,25,50,100,200,250,500].find(e=>e*t>=45)??1e3,i=[];for(let t=0;t<=this.W;t+=e)i.push(t);const s=[];for(let t=0;t<=this.H;t+=e)s.push(t);const r=this.rects[this.selected];return F`<div class="ruler top">
        ${i.map(t=>F`<span class="tick" style="left:${t}px"><i>${t}</i></span>`)}
        ${r?F`<span class="mark" style="left:${r.left}px;width:${r.width}px"></span>`:q}
      </div>
      <div class="ruler left">
        ${s.map(t=>F`<span class="tick" style="top:${t}px"><i>${t}</i></span>`)}
        ${r?F`<span class="mark" style="top:${r.top}px;height:${r.height}px"></span>`:q}
      </div>`}render(){const t=1/(this.scale||1);return F`<div
      class="overlay"
      tabindex="0"
      style="width:${this.W}px;height:${this.H}px;--inv:${t}"
      @pointermove=${this._move}
      @pointerup=${this._up}
      @pointercancel=${this._up}
      @keydown=${this._key}
      @pointerdown=${()=>{this._setMulti([]),this._select(-1)}}
    >
      ${this.layers.map((t,e)=>{const i=this.rects[e];if(!i||!i.width)return q;const s=e===this.selected;return F`<div
          class="box ${s?"selected":""} ${this.multi.includes(e)?"multi":""} ${t.locked?"locked":""}"
          style="left:${i.left}px;top:${i.top}px;width:${i.width}px;height:${i.height}px;z-index:${e+1};transform:rotate(${Number(t.rotation??0)}deg)"
          title=${t.name??t.card.type}
          @pointerdown=${t=>this._start(t,e,"move")}
        >
          ${s&&!t.locked?F`${ne.map(t=>F`<span class="handle ${t}" @pointerdown=${i=>this._start(i,e,t)}></span>`)}${t._bound?.includes("rotation")?q:F`<span class="rotate" @pointerdown=${t=>this._start(t,e,"rotate")}></span>`}`:q}
          ${s?F`<span class="tag">${t.name??t.card.type}</span>`:q}
        </div>`})}
      ${this.grid>0?F`<div class="grid" style="background-size:${this.grid}px ${this.grid}px"></div>`:q}
      ${this.rulers?this._renderRulers():q}
      ${this._readout?F`<div class="readout" style="left:${this._readout.left}px;top:${this._readout.top}px">${this._readout.text}</div>`:q}
      ${this._guides.x.map(t=>F`<div class="guide v" style="left:${t}px"></div>`)}
      ${this._guides.y.map(t=>F`<div class="guide h" style="top:${t}px"></div>`)}
    </div>`}}le.properties={layers:{attribute:!1},rects:{attribute:!1},W:{type:Number},H:{type:Number},scale:{type:Number},selected:{type:Number},multi:{attribute:!1},grid:{type:Number},rulers:{type:Boolean},_readout:{state:!0},_guides:{state:!0}},le.styles=o`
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
      border: calc(1px * var(--inv, 1)) dashed rgba(127, 127, 127, 0.7);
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
    .guide {
      position: absolute;
      background: #ff4081;
      pointer-events: none;
    }
    .guide.v { top: 0; bottom: 0; width: calc(1px * var(--inv, 1)); }
    .guide.h { left: 0; right: 0; height: calc(1px * var(--inv, 1)); }
  `,customElements.get("layer-card-overlay")||customElements.define("layer-card-overlay",le);const de="0.17.0";function ce(t){if(!t||"object"!=typeof t)throw new Error("Invalid configuration");const e=t;if(!Array.isArray(e.layers))throw new Error("layer-card needs a `layers` list");return e.layers.forEach((t,e)=>{if(!t||"object"!=typeof t)throw new Error(`Layer ${e+1} is not an object`);if(!t.card||"object"!=typeof t.card||!t.card.type)throw new Error(`Layer ${e+1}${t.name?` (${t.name})`:""} needs a \`card\` with a \`type\``);if(t.overrides&&!Array.isArray(t.overrides))throw new Error(`Layer ${e+1}: \`overrides\` must be a list`);if(t.visibility&&!Array.isArray(t.visibility))throw new Error(`Layer ${e+1}: \`visibility\` must be a list`)}),Gt(e.aspect_ratio),Kt(e.height),e}let he=0;class pe extends dt{constructor(){super(...arguments),this.preview=!1,this.expanded=!1,this._views=[],this._viewKey="",this._slots=[],this._media=[],this._matcher=t=>window.matchMedia(t).matches,this._editing=!1,this._selected=-1,this._multi=[],this._rects=[],this._scale=1,this._canvasH=0,this._layoutW=0,this._offsetX=0,this._expandBaseW=0,this._fxPrefix="lc-fx"+ ++he,this._configJson="",this._onBusSelect=t=>{this._editing&&(this._selected=t.detail)},this._onBusMulti=t=>{this._editing&&(this._multi=t.detail??[])},this._onOverlayMulti=t=>{t.stopPropagation();const e=t.detail;this._multi=e,zt().multi=e,Pt("multi",e)},this._onBusState=()=>{if(this.expanded){const t=zt();if(0===t.active)return void Ft?.close();if(t.configJson&&t.configJson!==this._configJson)try{this.setConfig(JSON.parse(t.configJson))}catch{}}this._checkEditing(),this._editing&&(this._measureEdit(),this.requestUpdate())},this._layout=()=>{const t=this._config;if(!t)return;const e=this.clientWidth;let i=0,s=1,r=0;if(this.expanded){const o=this.parentElement,a=o?.clientWidth?o.clientWidth-48:e,n=o?.clientHeight?o.clientHeight-48:this._availHeight(),l=!!(t.design&&t.design.width>0&&t.design.height>0);i=l?t.design.width:this._wantedWidth()||this._expandBaseW||zt().canvas.width||a,this._expandBaseW||(this._expandBaseW=i);const d=l?t.design.height:this._canvasH;s=Math.min(a/i,d>0?n/d:1/0),(!isFinite(s)||s<=0)&&(s=1),r=Math.max(0,(e-i*s)/2)}else if(t.design&&t.design.width>0&&t.design.height>0)i=t.design.width,s=function(t,e,i,s="width"){if(t.width<=0||t.height<=0||e<=0)return 1;const r=e/t.width;return"screen"===s&&i>0?Math.min(r,i/t.height):r}(t.design,e,this._availHeight(),t.fit??"width"),r=Math.max(0,(e-t.design.width*s)/2);else if(this._editing){const t=this._wantedWidth();t&&e&&(i=t,s=Math.min(1,e/t))}i!==this._layoutW&&(this._layoutW=i),Math.abs(s-this._scale)>5e-4&&(this._scale=s),Math.abs(r-this._offsetX)>.5&&(this._offsetX=r);const o=this.renderRoot?.querySelector(".canvas");o&&o.clientHeight!==this._canvasH&&(this._canvasH=o.clientHeight)},this._onOverlayPatch=t=>{t.stopPropagation();const e=t.detail;if(!this._config)return;const i=[{index:e.index,patch:e.patch},...e.more??[]].filter(t=>Object.keys(t.patch).length&&this._config.layers[t.index]);if(i.length){const t=[...this._config.layers];for(const e of i)t[e.index]={...t[e.index],...e.patch};this._config={...this._config,layers:t},this._configJson=JSON.stringify(this._config),zt().configJson=this._configJson,this._recompute(!0)}Pt("patch",e)},this._onOverlaySelect=t=>{t.stopPropagation();const e=t.detail;this._selected=e,zt().selected=e,Pt("select",e)},this._size={w:0,h:0},this._editMode=!1,this._checkEditMode=()=>{const t=!this.preview&&new URLSearchParams(window.location.search).has("edit");t!==this._editMode&&(this._editMode=t)}}static getConfigElement(){return document.createElement("layer-card-editor")}static getStubConfig(){return{aspect_ratio:"16:9",layers:[{name:"Background",card:{type:"markdown",content:" "},x:0,y:0,width:100,height:100},{name:"Clock",card:{type:"clock"},x:5,y:10,width:40,height:"auto",background:"transparent",shadow:{x:0,y:4,blur:12,color:"rgba(0,0,0,0.4)"}}]}}setConfig(t){const e=ce(t);this._config=e,this._configJson=JSON.stringify(e),this._deps=this._collectDeps(e),this._checkEditing(),this._syncSlots(),this._listenMedia(),this._recompute(!0)}set hass(t){const e=this._hass;this._hass=t,this._editing&&!this.expanded&&Ft?.open&&function(t){It&&t&&(It.hass=t)}(t),this._slots.forEach((e,i)=>{e.el&&!1!==this._views[i]?.visible&&(e.el.hass=t)}),this._depsChanged(e,t)&&this._recompute(!1)}get configJson(){return this._configJson}_collectDeps(t){const e=new Set;for(const i of t.layers){if(!Ot(i.visibility,e))return;for(const t of i.overrides??[]){if(!Ot(t.conditions,e))return;for(const i of Object.values(t.set??{}))Xt(i)&&e.add(i.entity)}for(const t of Yt){const s=i[t];Xt(s)&&e.add(s.entity)}}return[...e]}_depsChanged(t,e){if(!t||!this._deps||t.user!==e.user)return!0;for(const i of this._deps)if(t.states[i]!==e.states[i])return!0;return!1}get hass(){return this._hass}getCardSize(){const t=this._config?.height;return"string"==typeof t&&t.endsWith("px")?Math.max(1,Math.ceil(parseFloat(t)/50)):6}getGridOptions(){return{columns:12,rows:"auto",min_columns:3}}connectedCallback(){super.connectedCallback(),window.addEventListener("resize",this._layout),this._hostRo||(this._hostRo=new ResizeObserver(()=>this._layout()),this._hostRo.observe(this)),this._checkEditMode(),window.addEventListener("location-changed",this._checkEditMode),window.addEventListener("popstate",this._checkEditMode),this._listenMedia();const t=zt();this.preview||t.cards.add(this),t.addEventListener("select",this._onBusSelect),t.addEventListener("multi",this._onBusMulti),t.addEventListener("state",this._onBusState),this._checkEditing()}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("resize",this._layout),this._hostRo?.disconnect(),this._hostRo=void 0,window.removeEventListener("location-changed",this._checkEditMode),window.removeEventListener("popstate",this._checkEditMode),this._sizeRo?.disconnect(),this._sizeRo=void 0,this._unlistenMedia();const t=zt();t.cards.delete(this),t.removeEventListener("select",this._onBusSelect),t.removeEventListener("multi",this._onBusMulti),t.removeEventListener("state",this._onBusState),this._stopEditTimer(),this._pageDefs?.remove(),this._pageDefs=void 0}_checkEditing(){const t=zt(),e=!!this.preview&&t.active>0&&!!this._config&&t.configJson===this._configJson;e!==this._editing&&(this._editing=e,e?(this._selected=t.selected,this._multi=t.multi,this._editTimer=window.setInterval(()=>this._measureEdit(),1e3)):this._stopEditTimer(),this._layout())}_stopEditTimer(){this._editTimer&&window.clearInterval(this._editTimer),this._editTimer=void 0}_wantedWidth(){const t=zt();return"custom"===t.widthMode?Math.max(100,t.customWidth):"auto"===t.widthMode?t.dashWidth:0}_availHeight(){const t=parseFloat(getComputedStyle(this).getPropertyValue("--header-height"))||56;return window.innerHeight-t-16}_measureEdit(){if(!this._editing)return;const t=this.renderRoot?.querySelector(".canvas");if(!t)return;this._layout();const e=(this._config?.layers??[]).map((t,e)=>{const i=this.renderRoot?.querySelector(`.layer[data-layer="${e}"]`);return i&&"none"!==i.style.display?{left:i.offsetLeft,top:i.offsetTop,width:i.offsetWidth,height:i.offsetHeight}:{left:0,top:0,width:0,height:0}});JSON.stringify(e)!==JSON.stringify(this._rects)&&(this._rects=e);const i=zt(),s={width:t.clientWidth,height:t.clientHeight};JSON.stringify(i.rects)===JSON.stringify(e)&&JSON.stringify(i.canvas)===JSON.stringify(s)||(i.rects=e,i.canvas=s,Pt("measured"))}_overlayLayers(){return(this._config?.layers??[]).map((t,e)=>{const i=Yt.filter(e=>Xt(t[e]));if(!i.length)return t;const s=this._views[e]?.settings??{},r={...t,_bound:i};for(const t of i)r[t]=s[t];return r})}_recompute(t){if(!this._config)return;const e=this._hass??{states:{}};let i;try{i=this._config.layers.map((t,i)=>ee(t,i,e,this._matcher,this._fxPrefix))}catch(t){return this._error=t.message,void this.requestUpdate()}this._error=void 0;const s=JSON.stringify(i.map(t=>[t.visible,t.style,t.effects]));(t||s!==this._viewKey)&&(this._viewKey=s,this._hass&&i.forEach((e,i)=>{const s=this._slots[i]?.el;e.visible&&s&&(t||!1===this._views[i]?.visible)&&(s.hass=this._hass)}),this._views=i)}_getHelpers(){return this._helpers||(this._helpers=window.loadCardHelpers?window.loadCardHelpers():Promise.reject(new Error("Home Assistant card helpers are not available"))),this._helpers}_syncSlots(){const t=this._config?.layers??[],e=new Map;for(const t of this._slots){const i=e.get(t.key)??[];i.push(t),e.set(t.key,i)}this._slots=t.map(t=>{const i=JSON.stringify(t.card),s=e.get(i)?.shift();if(s)return s;const r={key:i};return this._createChild(r,t),r})}async _createChild(t,e){try{const i=(await this._getHelpers()).createCardElement(e.card);this._hass&&(i.hass=this._hass),this.preview&&(i.preview=!0),i.addEventListener("ll-rebuild",i=>{i.stopPropagation(),this._createChild(t,e)},{once:!0}),t.el=i}catch(i){const s=document.createElement("div");s.className="child-error",s.textContent=`Layer "${e.name??e.card.type}": ${i.message}`,t.el=s}this.requestUpdate()}_listenMedia(){if(this._unlistenMedia(),!this._config||!this.isConnected||"function"!=typeof window.matchMedia)return;const t=new Set;let e=!1;for(const i of this._config.layers){Nt(i.visibility,t),e||=Lt(i.visibility);for(const s of i.overrides??[])Nt(s.conditions,t),e||=Lt(s.conditions)}e&&(this._clockTimer=window.setInterval(()=>this._recompute(!1),3e4));for(const e of t){const t=window.matchMedia(e),i=()=>this._recompute(!1);t.addEventListener("change",i),this._media.push({mql:t,fn:i})}}_unlistenMedia(){for(const{mql:t,fn:e}of this._media)t.removeEventListener("change",e);this._media=[],this._clockTimer&&window.clearInterval(this._clockTimer),this._clockTimer=void 0}_syncPageDefs(){const t=this.isConnected&&this._views.some(t=>t.effects.some(t=>!1!==t.enabled&&bt(t)));if(!t)return this._pageDefs?.remove(),void(this._pageDefs=void 0);this._pageDefs||(this._pageDefs=document.createElementNS("http://www.w3.org/2000/svg","svg"),this._pageDefs.setAttribute("aria-hidden","true"),this._pageDefs.setAttribute("width","0"),this._pageDefs.setAttribute("height","0"),this._pageDefs.style.cssText="position:absolute;width:0;height:0;overflow:hidden",document.body.appendChild(this._pageDefs)),nt(I`${this._views.map((t,e)=>t.effects.map((t,i)=>!1!==t.enabled?xt(t,`${this._fxPrefix}-${e}-${i}`)??q:q))}`,this._pageDefs)}updated(t){if(this._syncPageDefs(),!this._sizeRo){const t=this.renderRoot?.querySelector(".canvas");t&&(this._sizeRo=new ResizeObserver(([t])=>{const e=Math.round(t.contentRect.width),i=Math.round(t.contentRect.height);e===this._size.w&&i===this._size.h||(this._size={w:e,h:i})}),this._sizeRo.observe(t))}if(t.has("preview")){this.preview?zt().cards.delete(this):this.isConnected&&zt().cards.add(this);for(const t of this._slots)t.el&&(t.el.preview=this.preview);this._checkEditing()}this._editing?requestAnimationFrame(()=>this._measureEdit()):requestAnimationFrame(()=>this._layout())}render(){if(!this._config)return q;if(this._error)return F`<ha-card><div class="config-error">${this._error}</div></ha-card>`;const t=this._config,e=Gt(t.aspect_ratio),i=Kt(t.height),s=t.design&&t.design.width>0&&t.design.height>0?`height: ${t.design.height}px`:i&&"auto"!==i?`height: ${i}`:`aspect-ratio: ${e??"16 / 9"}`,r=t.background,o="transparent"===r||"none"===r?"--ha-card-background: transparent; --card-background-color: transparent; --ha-card-box-shadow: none; --ha-card-border-width: 0":r&&"default"!==r?`--ha-card-background: ${r}`:"",a=this._layoutW>0,n=a?`width:${this._layoutW}px;transform:scale(${this._scale});margin-left:${this._offsetX}px`:"",l=a&&this._canvasH?`; height:${Math.ceil(this._canvasH*this._scale)}px`:"";return F`
      <ha-card style=${o+l} class=${this._editing?"editing":""}>
        <div class="scaler ${a?"scaled":""}" style=${n}>
        <div class="canvas" style=${s}>
          ${this._views.some(t=>t.effects.some(t=>!1!==t.enabled&&bt(t)))?F`<svg class="defs" width="0" height="0" aria-hidden="true">
                ${this._views.map((t,e)=>t.effects.map((t,i)=>!1!==t.enabled?xt(t,`${this._fxPrefix}-${e}-${i}`)??q:q))}
              </svg>`:q}
          ${this._views.map((t,e)=>F`<div
              class="layer ${t.autoHeight?"auto-height":"fill"}"
              data-layer=${e}
              style=${t.style}
            >${this._slots[e]?.el??q}</div>`)}
          ${this._editMode&&this._size.w?F`<div class="size-label">${this._size.w} × ${this._size.h} px</div>`:q}
        </div>
        ${this._editing?F`<layer-card-overlay
              .layers=${this._overlayLayers()}
              .rects=${this._rects}
              .W=${this._rects.length?this.renderRoot?.querySelector(".canvas")?.clientWidth??0:0}
              .H=${this._canvasH}
              .scale=${this._scale}
              .selected=${this._selected}
              .multi=${this._multi}
              .grid=${zt().grid}
              .rulers=${zt().rulers}
              @lc-multi=${this._onOverlayMulti}
              @lc-patch=${this._onOverlayPatch}
              @lc-select=${this._onOverlaySelect}
            ></layer-card-overlay>`:q}
        </div>
        ${this._editing&&!this.expanded?F`<button class="expand-btn" title="Open the big editing view" @click=${()=>jt(this._hass)}>
              ⤢ Big view
            </button>`:q}
      </ha-card>
    `}}pe.properties={preview:{type:Boolean,reflect:!0},expanded:{type:Boolean,reflect:!0},_config:{state:!0},_views:{state:!0},_size:{state:!0},_editMode:{state:!0},_editing:{state:!0},_selected:{state:!0},_multi:{state:!0},_rects:{state:!0},_scale:{state:!0},_canvasH:{state:!0}},pe.styles=o`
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
    :host([expanded]) ha-card {
      box-shadow: 0 6px 30px rgba(0, 0, 0, 0.35);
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
        scale: 1.08;
      }
    }
    @keyframes lc-breathe {
      0%, 100% {
        opacity: 1;
      }
      50% {
        opacity: 0.35;
      }
    }
    @keyframes lc-float {
      0%, 100% {
        translate: 0 0;
      }
      50% {
        translate: 0 -6%;
      }
    }
    @keyframes lc-bounce {
      0%, 100% {
        translate: 0 0;
        animation-timing-function: cubic-bezier(0.3, 0, 0.7, 0);
      }
      50% {
        translate: 0 -15%;
        animation-timing-function: cubic-bezier(0.3, 1, 0.7, 1);
      }
    }
    @keyframes lc-shake {
      0%, 100% {
        translate: 0 0;
      }
      25% {
        translate: -3px 0;
      }
      75% {
        translate: 3px 0;
      }
    }
    @keyframes lc-wobble {
      0%, 100% {
        rotate: 0deg;
      }
      25% {
        rotate: -6deg;
      }
      75% {
        rotate: 6deg;
      }
    }
    @keyframes lc-blink {
      0%, 49% {
        opacity: 1;
      }
      50%, 100% {
        opacity: 0;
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
  `,customElements.get("layer-card")||(customElements.define("layer-card",pe),window.customCards=window.customCards??[],window.customCards.push({type:"layer-card",name:"Layer Card",description:"Stack cards on top of each other as layers, with opacity, shadow, blur, rotation and conditions.",preview:!0,documentationURL:"https://github.com/wayj84/layer-card"}),console.info(`%c LAYER-CARD %c ${de} `,"color: white; background: #3b6ee8; font-weight: 700","color: #3b6ee8"));export{de as CARD_VERSION,pe as LayerCard,ce as validateConfig};
