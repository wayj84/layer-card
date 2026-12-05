const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),s=new WeakMap;let o=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const i=this.t;if(e&&void 0===t){const e=void 0!==i&&1===i.length;e&&(t=s.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&s.set(i,t))}return t}toString(){return this.cssText}};const a=(t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new o(s,t,i)},r=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new o("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:n,defineProperty:l,getOwnPropertyDescriptor:d,getOwnPropertyNames:c,getOwnPropertySymbols:h,getPrototypeOf:p}=Object,u=globalThis,g=u.trustedTypes,f=g?g.emptyScript:"",m=u.reactiveElementPolyfillSupport,v=(t,e)=>t,_={toAttribute(t,e){switch(e){case Boolean:t=t?f:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},y=(t,e)=>!n(t,e),b={attribute:!0,type:String,converter:_,reflect:!1,useDefault:!1,hasChanged:y};Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let $=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=b){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&l(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:o}=d(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const a=s?.call(this);o?.call(this,e),this.requestUpdate(t,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??b}static _$Ei(){if(this.hasOwnProperty(v("elementProperties")))return;const t=p(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(v("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(v("properties"))){const t=this.properties,e=[...c(t),...h(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(r(t))}else void 0!==t&&e.push(r(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,s)=>{if(e)i.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of s){const s=document.createElement("style"),o=t.litNonce;void 0!==o&&s.setAttribute("nonce",o),s.textContent=e.cssText,i.appendChild(s)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:_).toAttribute(e,i.type);this._$Em=t,null==o?this.removeAttribute(s):this.setAttribute(s,o),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),o="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:_;this._$Em=s;const a=o.fromAttribute(e,t.type);this[s]=a??this._$Ej?.get(s)??a,this._$Em=null}}requestUpdate(t,e,i,s=!1,o){if(void 0!==t){const a=this.constructor;if(!1===s&&(o=this[t]),i??=a.getPropertyOptions(t),!((i.hasChanged??y)(o,e)||i.useDefault&&i.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:o},a){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??e??this[t]),!0!==o||void 0!==a)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[v("elementProperties")]=new Map,$[v("finalized")]=new Map,m?.({ReactiveElement:$}),(u.reactiveElementVersions??=[]).push("2.1.2");const x=globalThis,w=t=>t,k=x.trustedTypes,S=k?k.createPolicy("lit-html",{createHTML:t=>t}):void 0,E="$lit$",M=`lit$${Math.random().toFixed(9).slice(2)}$`,C="?"+M,A=`<${C}>`,L=document,N=()=>L.createComment(""),z=t=>null===t||"object"!=typeof t&&"function"!=typeof t,P=Array.isArray,O="[ \t\n\f\r]",R=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,B=/-->/g,H=/>/g,T=RegExp(`>|${O}(?:([^\\s"'>=/]+)(${O}*=${O}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),D=/'/g,J=/"/g,U=/^(?:script|style|textarea|title)$/i,W=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),F=W(1),j=W(2),I=Symbol.for("lit-noChange"),K=Symbol.for("lit-nothing"),q=new WeakMap,Y=L.createTreeWalker(L,129);function G(t,e){if(!P(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(e):e}const X=(t,e)=>{const i=t.length-1,s=[];let o,a=2===e?"<svg>":3===e?"<math>":"",r=R;for(let e=0;e<i;e++){const i=t[e];let n,l,d=-1,c=0;for(;c<i.length&&(r.lastIndex=c,l=r.exec(i),null!==l);)c=r.lastIndex,r===R?"!--"===l[1]?r=B:void 0!==l[1]?r=H:void 0!==l[2]?(U.test(l[2])&&(o=RegExp("</"+l[2],"g")),r=T):void 0!==l[3]&&(r=T):r===T?">"===l[0]?(r=o??R,d=-1):void 0===l[1]?d=-2:(d=r.lastIndex-l[2].length,n=l[1],r=void 0===l[3]?T:'"'===l[3]?J:D):r===J||r===D?r=T:r===B||r===H?r=R:(r=T,o=void 0);const h=r===T&&t[e+1].startsWith("/>")?" ":"";a+=r===R?i+A:d>=0?(s.push(n),i.slice(0,d)+E+i.slice(d)+M+h):i+M+(-2===d?e:h)}return[G(t,a+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class V{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let o=0,a=0;const r=t.length-1,n=this.parts,[l,d]=X(t,e);if(this.el=V.createElement(l,i),Y.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=Y.nextNode())&&n.length<r;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(E)){const e=d[a++],i=s.getAttribute(t).split(M),r=/([.?@])?(.*)/.exec(e);n.push({type:1,index:o,name:r[2],strings:i,ctor:"."===r[1]?it:"?"===r[1]?st:"@"===r[1]?ot:et}),s.removeAttribute(t)}else t.startsWith(M)&&(n.push({type:6,index:o}),s.removeAttribute(t));if(U.test(s.tagName)){const t=s.textContent.split(M),e=t.length-1;if(e>0){s.textContent=k?k.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],N()),Y.nextNode(),n.push({type:2,index:++o});s.append(t[e],N())}}}else if(8===s.nodeType)if(s.data===C)n.push({type:2,index:o});else{let t=-1;for(;-1!==(t=s.data.indexOf(M,t+1));)n.push({type:7,index:o}),t+=M.length-1}o++}}static createElement(t,e){const i=L.createElement("template");return i.innerHTML=t,i}}function Z(t,e,i=t,s){if(e===I)return e;let o=void 0!==s?i._$Co?.[s]:i._$Cl;const a=z(e)?void 0:e._$litDirective$;return o?.constructor!==a&&(o?._$AO?.(!1),void 0===a?o=void 0:(o=new a(t),o._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=o:i._$Cl=o),void 0!==o&&(e=Z(t,o._$AS(t,e.values),o,s)),e}class Q{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??L).importNode(e,!0);Y.currentNode=s;let o=Y.nextNode(),a=0,r=0,n=i[0];for(;void 0!==n;){if(a===n.index){let e;2===n.type?e=new tt(o,o.nextSibling,this,t):1===n.type?e=new n.ctor(o,n.name,n.strings,this,t):6===n.type&&(e=new at(o,this,t)),this._$AV.push(e),n=i[++r]}a!==n?.index&&(o=Y.nextNode(),a++)}return Y.currentNode=L,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class tt{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=K,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Z(this,t,e),z(t)?t===K||null==t||""===t?(this._$AH!==K&&this._$AR(),this._$AH=K):t!==this._$AH&&t!==I&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>P(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==K&&z(this._$AH)?this._$AA.nextSibling.data=t:this.T(L.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=V.createElement(G(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new Q(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=q.get(t.strings);return void 0===e&&q.set(t.strings,e=new V(t)),e}k(t){P(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const o of t)s===e.length?e.push(i=new tt(this.O(N()),this.O(N()),this,this.options)):i=e[s],i._$AI(o),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=w(t).nextSibling;w(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class et{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,o){this.type=1,this._$AH=K,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=K}_$AI(t,e=this,i,s){const o=this.strings;let a=!1;if(void 0===o)t=Z(this,t,e,0),a=!z(t)||t!==this._$AH&&t!==I,a&&(this._$AH=t);else{const s=t;let r,n;for(t=o[0],r=0;r<o.length-1;r++)n=Z(this,s[i+r],e,r),n===I&&(n=this._$AH[r]),a||=!z(n)||n!==this._$AH[r],n===K?t=K:t!==K&&(t+=(n??"")+o[r+1]),this._$AH[r]=n}a&&!s&&this.j(t)}j(t){t===K?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class it extends et{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===K?void 0:t}}class st extends et{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==K)}}class ot extends et{constructor(t,e,i,s,o){super(t,e,i,s,o),this.type=5}_$AI(t,e=this){if((t=Z(this,t,e,0)??K)===I)return;const i=this._$AH,s=t===K&&i!==K||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,o=t!==K&&(i===K||s);s&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class at{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Z(this,t)}}const rt=x.litHtmlPolyfillSupport;rt?.(V,tt),(x.litHtmlVersions??=[]).push("3.3.3");const nt=(t,e,i)=>{const s=i?.renderBefore??e;let o=s._$litPart$;if(void 0===o){const t=i?.renderBefore??null;s._$litPart$=o=new tt(e.insertBefore(N(),t),t,void 0,i??{})}return o._$AI(t),o},lt=globalThis;class dt extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=nt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return I}}dt._$litElement$=!0,dt.finalized=!0,lt.litElementHydrateSupport?.({LitElement:dt});const ct=lt.litElementPolyfillSupport;ct?.({LitElement:dt}),(lt.litElementVersions??=[]).push("4.2.2");const ht=(t,e,i)=>({key:t,label:e,kind:"color",default:i}),pt=(t,e,i,s,o)=>({key:t,label:e,kind:"px",default:i,min:s,max:o,step:1}),ut=(t=1)=>({key:"opacity",label:"Opacity",kind:"opacity",default:t,min:0,max:1,step:.01}),gt=(t,e,i,s=200)=>({key:t,label:e,kind:"percent",default:i,min:0,max:s,step:1}),ft={drop_shadow:{label:"Drop shadow",params:[ht("color","Colour","rgba(0,0,0,0.5)"),pt("x","X",0,-50,50),pt("y","Y",4,-50,50),pt("blur","Blur",10,0,60)]},inner_shadow:{label:"Inner shadow",params:[ht("color","Colour","rgba(0,0,0,0.6)"),pt("x","X",2,-30,30),pt("y","Y",2,-30,30),pt("blur","Blur",4,0,30)]},outer_glow:{label:"Outer glow",params:[ht("color","Colour","rgba(255,255,200,0.9)"),pt("size","Size",10,0,60)]},inner_glow:{label:"Inner glow",params:[ht("color","Colour","rgba(255,255,255,0.8)"),pt("size","Size",6,0,30)]},stroke:{label:"Stroke",params:[ht("color","Colour","#ffffff"),pt("size","Size",2,1,20)]},color_overlay:{label:"Colour overlay",params:[ht("color","Colour","#ffd600"),ut(1)]},gradient_overlay:{label:"Gradient overlay",params:[ht("from","From","#ff6a00"),ht("to","To","#ee0979"),{key:"angle",label:"Angle",kind:"angle",default:90,min:0,max:360,step:1},ut(1)]},bevel_emboss:{label:"Bevel and emboss",params:[pt("size","Size",3,1,20),{key:"depth",label:"Depth",kind:"number",default:3,min:1,max:20,step:.5},{key:"angle",label:"Light angle",kind:"angle",default:225,min:0,max:360,step:1},{key:"altitude",label:"Altitude",kind:"angle",default:40,min:5,max:90,step:1},ht("highlight","Highlight","#ffffff"),ut(.8)]},blur:{label:"Blur",params:[pt("amount","Amount",3,0,40)]},backdrop_blur:{label:"Backdrop blur",params:[pt("amount","Amount",8,0,40)]},brightness:{label:"Brightness",params:[gt("amount","Amount",120,300)]},contrast:{label:"Contrast",params:[gt("amount","Amount",130,300)]},saturation:{label:"Saturation",params:[gt("amount","Amount",150,300)]},hue_rotate:{label:"Hue rotate",params:[{key:"amount",label:"Degrees",kind:"angle",default:90,min:0,max:360,step:1}]},grayscale:{label:"Greyscale",params:[gt("amount","Amount",100,100)]},invert:{label:"Invert",params:[gt("amount","Amount",100,100)]},sepia:{label:"Sepia",params:[gt("amount","Amount",100,100)]}};function mt(t){const e={type:t};for(const i of ft[t].params)e[i.key]=i.default;return e}function vt(t,e){const i=ft[t.type]?.params.find(t=>t.key===e),s=t[e];return null==s||""===s?i?.default??0:s}const _t=t=>"number"==typeof t?t:parseFloat(String(t))||0,yt=new Set(["inner_shadow","inner_glow","stroke","color_overlay","gradient_overlay","bevel_emboss"]),bt=t=>yt.has(t.type);function $t(t,e){const i=e=>_t(vt(t,e)),s=e=>String(vt(t,e));switch(t.type){case"inner_shadow":case"inner_glow":{const o="inner_glow"===t.type,a=o?0:i("x"),r=o?0:i("y"),n=i(o?"size":"blur");return j`<filter id=${e} x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">
        <feComponentTransfer in="SourceAlpha" result="inv"><feFuncA type="table" tableValues="1 0" /></feComponentTransfer>
        <feOffset in="inv" dx=${a} dy=${r} result="off" />
        <feGaussianBlur in="off" stdDeviation=${n/2} result="b" />
        <feFlood flood-color=${s("color")} result="c" />
        <feComposite in="c" in2="b" operator="in" result="sh" />
        <feComposite in="sh" in2="SourceAlpha" operator="in" result="inner" />
        <feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="inner" /></feMerge>
      </filter>`}case"stroke":return j`<filter id=${e} x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">
        <feMorphology in="SourceAlpha" operator="dilate" radius=${i("size")} result="d" />
        <feFlood flood-color=${s("color")} result="c" />
        <feComposite in="c" in2="d" operator="in" result="s" />
        <feMerge><feMergeNode in="s" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>`;case"color_overlay":return j`<filter id=${e} color-interpolation-filters="sRGB">
        <feFlood flood-color=${s("color")} flood-opacity=${i("opacity")} result="c" />
        <feComposite in="c" in2="SourceAlpha" operator="in" result="o" />
        <feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="o" /></feMerge>
      </filter>`;case"gradient_overlay":return j`<filter id=${e} x="0" y="0" width="1" height="1" primitiveUnits="objectBoundingBox" color-interpolation-filters="sRGB">
        <feImage href=${function(t,e,i){const s=(i-90)*Math.PI/180,o=Math.cos(s)/2,a=Math.sin(s)/2;return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' preserveAspectRatio='none' viewBox='0 0 1 1'><defs><linearGradient id='g' x1='${.5-o}' y1='${.5-a}' x2='${.5+o}' y2='${.5+a}'><stop offset='0' stop-color='${t}'/><stop offset='1' stop-color='${e}'/></linearGradient></defs><rect width='1' height='1' fill='url(#g)'/></svg>`)}`}(s("from"),s("to"),i("angle"))} x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="g" />
        <feComponentTransfer in="g" result="ga"><feFuncA type="linear" slope=${i("opacity")} /></feComponentTransfer>
        <feComposite in="ga" in2="SourceAlpha" operator="in" result="o" />
        <feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="o" /></feMerge>
      </filter>`;case"bevel_emboss":return j`<filter id=${e} color-interpolation-filters="sRGB">
        <feGaussianBlur in="SourceAlpha" stdDeviation=${i("size")} result="b" />
        <feSpecularLighting in="b" surfaceScale=${i("depth")} specularConstant="1" specularExponent="18" lighting-color=${s("highlight")} result="spec">
          <feDistantLight azimuth=${i("angle")} elevation=${i("altitude")} />
        </feSpecularLighting>
        <feComposite in="spec" in2="SourceAlpha" operator="in" result="si" />
        <feComponentTransfer in="si" result="sio"><feFuncA type="linear" slope=${i("opacity")} /></feComponentTransfer>
        <feComposite in="SourceGraphic" in2="sio" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" />
      </filter>`;default:return}}function xt(t){if(Array.isArray(t.effects))return t.effects;const e=[];t.tint&&e.push({type:"color_overlay",color:t.tint,opacity:1}),void 0!==t.blur&&0!==_t(t.blur)&&e.push({type:"blur",amount:_t(t.blur)});const i=t.shadow;return i&&"none"!==i&&("string"==typeof i?e.push({type:"drop_shadow",css:i}):e.push({type:"drop_shadow",x:_t(i.x??0),y:_t(i.y??4),blur:_t(i.blur??8),color:i.color??"rgba(0,0,0,0.4)"})),void 0!==t.backdrop_blur&&0!==_t(t.backdrop_blur)&&e.push({type:"backdrop_blur",amount:_t(t.backdrop_blur)}),e}const wt=["sun","mon","tue","wed","thu","fri","sat"];function kt(t){const e=/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(t.trim());if(e)return 60*Number(e[1])+Number(e[2])+(e[3]?Number(e[3])/60:0)}const St=t=>"undefined"!=typeof window&&"function"==typeof window.matchMedia&&window.matchMedia(t).matches;function Et(t){return null==t?[]:(Array.isArray(t)?t:[t]).map(t=>String(t))}function Mt(t,e){if(null==e||""===e)return;if("number"==typeof e)return e;const i=Number(e);if(!Number.isNaN(i))return i;const s=t.states[e]?.state,o=Number(s);return void 0===s||Number.isNaN(o)?void 0:o}function Ct(t,e,i=St,s=()=>new Date){const o=t.entity_id||t.entity;switch(t.condition){case"numeric_state":{const i=function(t,e,i){if(!e)return;const s=t.states[e];if(s){if(i){const t=s.attributes?.[i];return null==t?void 0:String(t)}return s.state}}(e,o,t.attribute),s=Number(i);if(void 0===i||""===i||Number.isNaN(s))return!1;const a=Mt(e,t.above),r=Mt(e,t.below);return(void 0===t.above||void 0!==a&&s>a)&&(void 0===t.below||void 0!==r&&s<r)}case"screen":return!!t.media_query&&i(t.media_query);case"user":return!!e.user&&Et(t.users).includes(e.user.id);case"time":return function(t,e){if(t.weekdays?.length&&!t.weekdays.includes(wt[e.getDay()]))return!1;const i=60*e.getHours()+e.getMinutes()+e.getSeconds()/60,s=t.after?kt(t.after):void 0,o=t.before?kt(t.before):void 0;return void 0!==s&&void 0!==o&&s>o?i>=s||i<o:!(void 0!==s&&i<s||void 0!==o&&i>=o)}(t,s());case"location":{const i=e.user?.id,s=i?Object.values(e.states).find(t=>t.entity_id.startsWith("person.")&&t.attributes?.user_id===i):void 0;return!!s&&(!!Et(t.locations).includes(s.state)||!0===t.away&&"not_home"===s.state)}case"and":return!t.conditions||At(t.conditions,e,i,s);case"or":return!t.conditions||t.conditions.some(t=>Ct(t,e,i,s));case"not":return!t.conditions||!At(t.conditions,e,i,s);default:{const i=o?e.states[o]:void 0;let s="unknown";if(i)if(t.attribute){const e=i.attributes?.[t.attribute];s=null==e?"unknown":String(e)}else s=i.state;const a=t.state??t.state_not;if(void 0===a)return!1;const r=Et(a);for(const t of[...r])e.states[t]&&r.push(e.states[t].state);return void 0!==t.state&&null!==t.state?r.includes(s):!r.includes(s)}}}function At(t,e,i=St,s=()=>new Date){return(t??[]).every(t=>Ct(t,e,i,s))}function Lt(t,e=new Set){for(const i of t??[])"screen"===i.condition&&i.media_query&&e.add(i.media_query),i.conditions&&Lt(i.conditions,e);return e}function Nt(t){return(t??[]).some(t=>"time"===t.condition||Nt(t.conditions))}function zt(t,e){for(const i of t??[])if(i){if("location"===i.condition)return!1;for(const t of[i.entity,i.entity_id])"string"==typeof t&&t&&e.add(t);for(const t of[...Et(i.state),...Et(i.state_not),i.above,i.below])"string"==typeof t&&t.includes(".")&&e.add(t);if(i.conditions&&!zt(i.conditions,e))return!1}return!0}function Pt(){const t=window;if(!t.__layerCardBus){const e=new EventTarget;e.active=0,e.selected=-1,e.multi=[],e.cards=new Set;let i={};try{i=JSON.parse(localStorage.getItem("layer-card-view")??"{}")}catch{}e.grid=Number(i.grid)||0,e.rulers=!!i.rulers,e.dashWidth=0,e.widthMode="auto",e.customWidth=1200,e.rects=[],e.canvas={width:0,height:0},t.__layerCardBus=e}return t.__layerCardBus}function Ot(t,e){Pt().dispatchEvent(new CustomEvent(t,{detail:e}))}function Rt(t,e="%"){if(null==t||""===t)return e;if("number"==typeof t)return"%";const i=t.trim();return"auto"===i?"auto":i.endsWith("px")?"px":"%"}const Bt=(t,e)=>Math.round(t/e)*e;function Ht(t,e,i,s){if("px"===(s??Rt(i))||e<=0)return`${Math.round(t)}px`;const o=Number(Bt(t/e*100,.1).toFixed(1));return"string"==typeof i&&i.trim().endsWith("%")?`${o}%`:o}function Tt(t,e,i,s){if("auto"===e)return"auto";const o="auto"===Rt(t)||void 0===t?s:function(t,e,i=0){if(null==t||""===t)return i;if("number"==typeof t)return t/100*e;const s=t.trim();return"auto"===s?i:s.endsWith("px")?parseFloat(s):parseFloat(s)/100*e}(t,i,s);return"px"===e?`${Math.round(o)}px`:Number(Bt(o/i*100,.1).toFixed(1))}function Dt(t,e,i){const s=[...t],[o]=s.splice(e,1);return s.splice(Math.max(0,Math.min(s.length,i)),0,o),s}function Jt(t,e){if(t.length<3)return t;const i="x"===e?"left":"top",s="x"===e?"width":"height",o=t.map((t,e)=>({r:t,i:e})).sort((t,e)=>t.r[i]-e.r[i]),a=o[0].r,r=o[o.length-1].r,n=o.reduce((t,e)=>t+e.r[s],0),l=(r[i]+r[s]-a[i]-n)/(o.length-1),d=[...t];let c=a[i];for(const t of o)d[t.i]={...t.r,[i]:c},c+=t.r[s]+l;return d}const Ut=[{id:"iphone",label:"iPhone",width:393,height:852,orientation:"portrait"},{id:"iphone_max",label:"iPhone Pro Max / Plus",width:430,height:932,orientation:"portrait"},{id:"ipad_97",label:'iPad, older 9.7"',width:768,height:1024,orientation:"landscape"},{id:"ipad_102",label:'iPad, 10.2"',width:810,height:1080,orientation:"landscape"},{id:"ipad_11",label:'iPad, newer 11" / Air',width:820,height:1180,orientation:"landscape"},{id:"ipad_pro_13",label:'iPad Pro 12.9" / 13"',width:1024,height:1366,orientation:"landscape"},{id:"hd_16_9",label:"16:9 (1920 × 1080)",width:1080,height:1920,orientation:"landscape"},{id:"4_3",label:"4:3 (1024 × 768)",width:768,height:1024,orientation:"landscape"}];function Wt(t,e){const i=Math.min(t.width,t.height),s=Math.max(t.width,t.height);return"portrait"===e?{width:i,height:s}:{width:s,height:i}}let Ft,jt,It,Kt;const qt={rectangle:"Rectangle",ellipse:"Ellipse",line:"Line",triangle:"Triangle",polygon:"Polygon",star:"Star"};function Yt(t){const e=(t?.colors??[]).filter(Boolean);if(!t||0===e.length)return;if(1===e.length)return e[0];const i=e.join(", ");return"radial"===t.type?`radial-gradient(circle, ${i})`:"conic"===t.type?`conic-gradient(from ${Number(t.angle??0)}deg, ${i})`:`linear-gradient(${Number(t.angle??180)}deg, ${i})`}let Gt=0;function Xt(t){const e=Yt(t.gradient)??t.fill??"#03a9f4",i=Math.max(0,Number(t.stroke_width??0)),s=t.stroke??"transparent";if("rectangle"===t.type||"ellipse"===t.type){const o="ellipse"===t.type?"50%":`${Number(t.radius??0)}px`;return F`<div class="shape" style="background:${e};border-radius:${o};${i?`border:${i}px solid ${s};`:""}"></div>`}if("line"===t.type)return F`<div class="shape" style="display:flex;align-items:center"><div style="width:100%;height:${Math.max(1,i||2)}px;background:${t.gradient?e:t.stroke??t.fill??"#fff"};border-radius:${Math.max(1,i||2)}px"></div></div>`;const o=function(t){if("triangle"===t.type)return"50,0 100,100 0,100";const e=Math.max(3,Math.min(24,Math.round(Number(t.sides??("star"===t.type?5:6))))),i=[],s="star"===t.type?2*e:e;for(let e=0;e<s;e++){const o="star"===t.type&&e%2?20:50,a=2*Math.PI*e/s-Math.PI/2;i.push(`${(50+o*Math.cos(a)).toFixed(2)},${(50+o*Math.sin(a)).toFixed(2)}`)}return i.join(" ")}(t);if(t.gradient){const t=o.split(" ").map(t=>t.split(",").map(t=>`${t}%`).join(" ")).join(", ");return F`<div class="shape" style="background:${e};clip-path:polygon(${t})"></div>`}const a="lc-shape-"+ ++Gt;return F`<svg class="shape" viewBox="0 0 100 100" preserveAspectRatio="none" aria-labelledby=${a}>
    ${j`<polygon points=${o} fill=${e} stroke=${s} stroke-width=${i} vector-effect="non-scaling-stroke" stroke-linejoin="round"></polygon>`}
  </svg>`}const Vt=/^-?\d+(\.\d+)?(px|%)$/;function Zt(t,e){if(null==t||""===t)return e;if("number"==typeof t)return`${t}%`;const i=t.trim();if("auto"===i)return"auto";if(/^-?\d+(\.\d+)?$/.test(i))return`${i}%`;if(Vt.test(i))return i;throw new Error(`Invalid length "${t}". Use a number, "NNpx", "NN%" or "auto".`)}function Qt(t){if(null==t||""===t)return;if("number"==typeof t){if(t<=0)throw new Error("aspect_ratio must be positive");return String(t)}const e=t.trim().match(/^(\d+(?:\.\d+)?)\s*[:/x]\s*(\d+(?:\.\d+)?)$/);if(e)return`${e[1]} / ${e[2]}`;if(/^\d+(\.\d+)?$/.test(t.trim()))return t.trim();throw new Error(`Invalid aspect_ratio "${t}". Use e.g. "16:9".`)}const te=["x","y","width","height","rotation","opacity","background","color"],ee=new Set(["x","y","width","height"]);function ie(t){return!!t&&"object"==typeof t&&!Array.isArray(t)&&"string"==typeof t.entity}function se(t,e,i){const s=i.states?.[t.entity],o=s?t.attribute?s.attributes?.[t.attribute]:s.state:void 0;if(null==o)return t.default;if(t.map){const e=t.map[String(o)];return void 0!==e?e:t.map.default??t.default}const a="number"==typeof o?o:parseFloat(String(o));if(void 0!==t.min&&void 0!==t.max){if(!isFinite(a))return t.default;const i=t.max===t.min?0:Math.min(1,Math.max(0,(a-t.min)/(t.max-t.min))),s=t.from??t.min,o=t.to??t.max,r=Number((s+i*(o-s)).toFixed(3));return ee.has(e)&&"px"===t.unit?`${r}px`:r}return ee.has(e)||"rotation"===e||"opacity"===e?isFinite(a)?ee.has(e)&&"px"===t.unit?`${a}px`:a:t.default:String(o)}const oe=["x","y","width","height","rotation","opacity","background","color","tint","effects","shadow","blur","backdrop_blur","blend_mode","radius","mask","background_gradient","background_image","transition","animation","interactive","hidden","css"];function ae(t,e,i,s){const o=[],a=(t,e)=>{void 0!==e&&o.push(`${t}: ${e}`)};a("left",Zt(t.x,"0%")),a("top",Zt(t.y,"0%")),a("width",Zt(t.width,"100%"));a("height",Zt(t.height,"auto")),a("z-index",String(i)),t.rotation&&a("transform",`rotate(${Number(t.rotation)}deg)`),void 0!==t.opacity&&null!==t.opacity&&a("opacity",String(Math.min(1,Math.max(0,Number(t.opacity)))));const r=[],n=[];if(xt(t).forEach((t,e)=>{if(!1===t.enabled)return;if("backdrop_blur"===t.type)return void n.push(`blur(${Number(vt(t,"amount"))||0}px)`);const i=function(t,e){const i=e=>_t(vt(t,e));switch(t.type){case"drop_shadow":return"string"==typeof t.css?`drop-shadow(${t.css})`:`drop-shadow(${i("x")}px ${i("y")}px ${i("blur")}px ${vt(t,"color")})`;case"outer_glow":return`drop-shadow(0 0 ${i("size")}px ${vt(t,"color")})`;case"blur":return`blur(${i("amount")}px)`;case"brightness":return`brightness(${i("amount")}%)`;case"contrast":return`contrast(${i("amount")}%)`;case"saturation":return`saturate(${i("amount")}%)`;case"hue_rotate":return`hue-rotate(${i("amount")}deg)`;case"grayscale":return`grayscale(${i("amount")}%)`;case"invert":return`invert(${i("amount")}%)`;case"sepia":return`sepia(${i("amount")}%)`;case"backdrop_blur":return;default:return yt.has(t.type)?`url(#${e})`:void 0}}(t,`${s??"lc"}-${e}`);i&&r.push(i)}),r.length&&a("filter",r.join(" ")),n.length&&(a("backdrop-filter",n.join(" ")),a("-webkit-backdrop-filter",n.join(" "))),t.color){a("color",t.color);for(const e of["--primary-text-color","--secondary-text-color","--state-icon-color","--paper-item-icon-color","--ha-card-header-color","--mdc-theme-text-primary-on-background"])a(e,t.color)}let l=t.background;const d=t.background_image,c=Yt(t.background_gradient);if(d?.url){const t="contain"===d.fit?"contain":"stretch"===d.fit?"100% 100%":"tile"===d.fit?"auto":"cover",e="tile"===d.fit?"repeat":"no-repeat",i=c??(l&&"default"!==l&&"transparent"!==l&&"none"!==l?l:"transparent");l=`url("${d.url.replace(/"/g,"%22")}") ${d.position||"center"} / ${t} ${e}, ${i}`}else c&&(l=c);if("transparent"===l||"none"===l?(a("--ha-card-background","transparent"),a("--card-background-color","transparent"),a("--ha-card-box-shadow","none"),a("--ha-card-border-width","0"),a("--ha-card-backdrop-filter","none")):l&&"default"!==l&&(a("--ha-card-background",l),d?.url||c||a("--card-background-color",l)),t.blend_mode&&"normal"!==t.blend_mode&&a("mix-blend-mode",t.blend_mode),void 0!==t.radius&&""!==t.radius&&0!==t.radius){const e="number"==typeof t.radius?`${t.radius}px`:String(t.radius);a("border-radius",e),a("overflow","hidden"),a("--ha-card-border-radius",e)}if(t.transition&&Number(t.transition)>0){const e=Number(t.transition);a("transition",["left","top","width","height","transform","opacity","filter","color","background"].map(t=>`${t} ${e}ms ease`).join(", "))}const h=function(t){if(!t?.type||"none"===t.type||!ne[t.type])return;const e=Number(t.duration)>0?Number(t.duration):ne[t.type].duration,i=t.type.startsWith("spin")?"linear":"ease-in-out";return`lc-${t.type} ${e}s ${i} infinite`}(t.animation);h&&a("animation",h),h&&a("will-change","rotate, scale, translate, opacity");const p=function(t){if(!t||!t.type)return[];const e=t.invert?"transparent":"#000",i=t.invert?"#000":"transparent",s=Number(t.start??50),o=Number(t.end??100),a=t=>[["-webkit-mask-image",t],["mask-image",t]];switch(t.type){case"linear":return a(`linear-gradient(${Number(t.angle??180)}deg, ${e} ${s}%, ${i} ${o}%)`);case"radial":return a(`radial-gradient(closest-side, ${e} ${s}%, ${i} ${o}%)`);case"circle":return[["clip-path","circle(50% at 50% 50%)"]];case"ellipse":return[["clip-path","ellipse(50% 50% at 50% 50%)"]];case"image":return t.url?[...a(`url("${t.url.replace(/"/g,"%22")}")`),["-webkit-mask-size","100% 100%"],["mask-size","100% 100%"],["-webkit-mask-repeat","no-repeat"],["mask-repeat","no-repeat"]]:[]}return[]}(t.mask);for(const[t,e]of p)a(t,e);!1===t.interactive&&a("pointer-events","none"),e&&!t.hidden||a("display","none");let u=o.join("; ");return t.css&&(u+=`; ${t.css}`),u}function re(t,e,i,s,o="lc-fx"){const a=At(t.visibility,i,s),r=function(t,e){let i;for(const s of te){const o=t[s];if(!ie(o))continue;i??={...t};const a=se(o,s,e);void 0===a?delete i[s]:i[s]=a}return i??t}(function(t,e,i){const s={};for(const e of oe)void 0!==t[e]&&(s[e]=t[e]);const o=new Set;for(const a of t.overrides??[])if(At(a.conditions,e,i))for(const[t,e]of Object.entries(a.set??{}))o.has(t)||(o.add(t),s[t]=e);return s}(t,i,s),i);return{visible:a,settings:r,effects:xt(r),style:ae(r,a,e+1,`${o}-${e}`),autoHeight:"auto"===Zt(r.height,"auto")}}const ne={spin:{label:"Spin",duration:2},spin_reverse:{label:"Spin backwards",duration:2},pulse:{label:"Pulse",duration:1.2},breathe:{label:"Breathe (fade in and out)",duration:3},float:{label:"Float up and down",duration:3},bounce:{label:"Bounce",duration:1},shake:{label:"Shake",duration:.5},wobble:{label:"Wobble",duration:1.5},blink:{label:"Blink",duration:1}};const le=(t,e,i)=>t.dispatchEvent(new CustomEvent(e,{detail:i,bubbles:!0,composed:!0})),de=t=>t.stopPropagation(),ce=t=>{const e={...t};for(const t of Object.keys(e))void 0!==e[t]&&""!==e[t]||delete e[t];return e};class he extends dt{constructor(){super(...arguments),this.workspace=!1,this._selected=-1,this._multi=[],this._note="",this._addMenu=!1,this._panel="settings",this._haReady=!1,this._pickerReady=!1,this._widthMode="auto",this._customWidth=1200,this._dashWidth=0,this._measured=0,this._fxMenu=!1,this._registered=!1,this._live=!1,this._lastRender=0,this._undo=[],this._redo=[],this._onBusConfig=t=>{const e=t.detail;this._config=e,this._savedJson=JSON.stringify(e),this._publish(),le(this,"config-changed",{config:e})},this._onBusState=()=>{const t=Pt().configJson;if(t&&t!==JSON.stringify(this._config))try{this.setConfig(JSON.parse(t))}catch{}},this._onBusUndo=()=>this.undo(),this._onBusRedo=()=>this.redo(),this._onKey=t=>{if(!("Delete"!==t.key&&"Backspace"!==t.key||t.ctrlKey||t.metaKey||t.altKey)){const e=t.composedPath()[0];if(e&&(e.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)||e.closest?.(".cm-editor")))return;if(this._selected<0&&!this._multi.length)return;return t.preventDefault(),t.stopPropagation(),void this._delete(this._selected)}if(!t.ctrlKey&&!t.metaKey||t.altKey)return;const e=t.key.toLowerCase();if(!["z","y","c","v","d"].includes(e))return;const i=t.composedPath()[0];i&&(i.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(i.tagName)||i.closest?.(".cm-editor"))||("c"!==e&&"v"!==e||""===(window.getSelection()?.toString()??""))&&(t.preventDefault(),t.stopPropagation(),"c"===e?this._copyLayers():"v"===e?this._pasteLayers():"d"===e?this._selected>=0&&this._duplicate(this._selected):"y"===e||t.shiftKey?this.redo():this.undo())},this._onBusPatch=t=>{const e=t.detail;if(!this._config||!this._layers[e.index])return;this._live=!e.commit;const i=[{index:e.index,patch:e.patch},...e.more??[]].filter(t=>Object.keys(t.patch).length&&this._layers[t.index]);if(i.length){const t=[...this._layers];for(const e of i)t[e.index]=ce({...t[e.index],...e.patch});this._setLayers(t,e.commit)}else e.commit&&this._fireChanged(this._config)},this._onBusSelect=t=>{const e=t.detail;e!==this._selected&&(this._selected=e,"picker"===this._panel&&(this._panel="settings"))},this._onBusMulti=t=>{this._multi=t.detail??[]},this._onBusMeasured=()=>{this._measured++}}set hass(t){this._hass=t,this.requestUpdate("hass")}get hass(){return this._hass}setConfig(t){this._config={...t,layers:[...t.layers??[]]},void 0===this._origJson&&(this._origJson=JSON.stringify(t)),this._selected>=this._config.layers.length&&(this._selected=this._config.layers.length-1);const e=JSON.stringify(this._config);void 0!==this._savedJson&&e!==this._savedJson&&this._pushUndo(this._savedJson),this._savedJson=e,this._publish()}shouldUpdate(){const t=performance.now();return this._live&&t-this._lastRender<150?(this._trail||(this._trail=window.setTimeout(()=>{this._trail=void 0,this.requestUpdate()},160)),!1):(this._lastRender=t,!0)}_pushUndo(t){this._undo.push(t),this._undo.length>100&&this._undo.shift(),this._redo=[]}_fireChanged(t){const e=JSON.stringify(t);void 0!==this._savedJson&&e!==this._savedJson&&this._pushUndo(this._savedJson),this._savedJson=e,this._send(t),this.requestUpdate()}_send(t){this.workspace?Pt().dispatchEvent(new CustomEvent("config",{detail:t})):le(this,"config-changed",{config:t})}_restore(t){const e=JSON.parse(t);this._config=e,this._savedJson=t,this._selected>=e.layers.length&&(this._selected=e.layers.length-1),this._publish(),this._send(e),this.requestUpdate()}undo(){const t=this._undo.pop();void 0!==t&&this._config&&(this._redo.push(JSON.stringify(this._config)),this._restore(t))}redo(){const t=this._redo.pop();void 0!==t&&this._config&&(this._undo.push(JSON.stringify(this._config)),this._restore(t))}connectedCallback(){super.connectedCallback(),this._loadHaEditors();const t=Pt();if(!this.workspace)return this._registered||(t.active++,this._registered=!0),t.widthMode=this._widthMode,t.customWidth=this._customWidth,t.addEventListener("config",this._onBusConfig),this._detectDashWidth(),this._timer=window.setInterval(()=>this._detectDashWidth(),2e3),void this._publish();t.selected=this._selected,t.addEventListener("patch",this._onBusPatch),t.addEventListener("select",this._onBusSelect),t.addEventListener("multi",this._onBusMulti),t.addEventListener("measured",this._onBusMeasured),t.addEventListener("state",this._onBusState),t.addEventListener("undo",this._onBusUndo),t.addEventListener("redo",this._onBusRedo),window.addEventListener("keydown",this._onKey,!0)}disconnectedCallback(){super.disconnectedCallback();const t=Pt();this._registered&&(t.active=Math.max(0,t.active-1),this._registered=!1),t.removeEventListener("config",this._onBusConfig),t.removeEventListener("state",this._onBusState),t.removeEventListener("undo",this._onBusUndo),t.removeEventListener("redo",this._onBusRedo),t.removeEventListener("patch",this._onBusPatch),t.removeEventListener("select",this._onBusSelect),t.removeEventListener("multi",this._onBusMulti),t.removeEventListener("measured",this._onBusMeasured),this._timer&&window.clearInterval(this._timer),window.removeEventListener("keydown",this._onKey,!0),Ot("state")}_publish(){const t=Pt();this._config&&(t.configJson=JSON.stringify(this._config)),this._origJson&&(t.origJson=this._origJson),Ot("state")}_selection(){return this._multi.length?this._multi:this._selected>=0?[this._selected]:[]}_copyLayers(){const t=this._selection().map(t=>this._layers[t]).filter(Boolean);if(!t.length)return;const e=JSON.stringify({layerCard:1,layers:t});try{localStorage.setItem("layer-card-clipboard",e)}catch{}navigator.clipboard?.writeText(e).catch(()=>{}),this._note=`Copied ${t.length} layer${t.length>1?"s":""}`}_pasteLayers(){let t;try{t=JSON.parse(localStorage.getItem("layer-card-clipboard")??"null")}catch{t=void 0}const e=(t?.layers??[]).filter(t=>t&&(t.card&&t.card.type||t.shape));if(!e.length)return void(this._note="Nothing to paste yet: copy a layer first");const i=new Set(this._layers.map(t=>t.name)),s=e.map(t=>{const e=JSON.parse(JSON.stringify(t));return e.name&&i.has(e.name)&&(e.name=`${e.name} copy`),e}),o=[...this._layers,...s];this._setLayers(o);const a=this._layers.length-s.length;this._setMulti(s.length>1?s.map((t,e)=>a+e):[]),this._select(o.length-1),this._note=`Pasted ${s.length} layer${s.length>1?"s":""}`}_styleOf(t){const e={};for(const i of he.STYLE_KEYS)void 0!==t[i]&&(e[i]=JSON.parse(JSON.stringify(t[i])));return e}_applyStyle(t){const e=this._selection(),i=this._layers.map((i,s)=>{if(!e.includes(s))return i;const o={...i};for(const t of he.STYLE_KEYS)delete o[t];return ce({...o,...JSON.parse(JSON.stringify(t))})});this._setLayers(i)}_savedStyles(){try{return JSON.parse(localStorage.getItem("layer-card-styles")??"{}")}catch{return{}}}_saveStyles(t){try{localStorage.setItem("layer-card-styles",JSON.stringify(t))}catch{}this.requestUpdate()}_renderStyles(t,e){const i=this._savedStyles(),s=Object.keys(i).sort();return F`<details class="section styles">
      <summary>Styles <span class="muted">copy the look between layers</span></summary>
      <div class="arrange-row">
        <button title="Copy this layer's look" @click=${()=>{this._styleClip=this._styleOf(e),this._note="Style copied"}}>Copy style</button>
        <button ?disabled=${!this._styleClip} title="Give the selected layers the copied look" @click=${()=>this._styleClip&&this._applyStyle(this._styleClip)}>Paste style</button>
      </div>
      <div class="arrange-row">
        <input type="text" class="style-name" placeholder="Name, e.g. Glass panel" />
        <button @click=${t=>{const s=t.target.parentElement?.querySelector(".style-name"),o=s?.value.trim();o&&(this._saveStyles({...i,[o]:this._styleOf(e)}),s&&(s.value=""),this._note=`Saved style "${o}"`)}}>Save style</button>
      </div>
      ${s.length?F`<div class="saved-styles">
            ${s.map(t=>F`<span class="chip">
                <button class="chip-apply" title="Apply to the selected layers" @click=${()=>this._applyStyle(i[t])}>${t}</button>
                <button class="chip-x" title="Forget this style" @click=${()=>{const e={...i};delete e[t],this._saveStyles(e)}}>✕</button>
              </span>`)}
          </div>`:F`<div class="muted">Saved styles are kept in this browser and work in every Layer Card.</div>`}
    </details>`}_setView(t){const e=Pt();void 0!==t.grid&&(e.grid=t.grid),void 0!==t.rulers&&(e.rulers=t.rulers);try{localStorage.setItem("layer-card-view",JSON.stringify({grid:e.grid,rulers:e.rulers}))}catch{}Ot("state"),this.requestUpdate()}_setMulti(t){const e=t.length>1?[...new Set(t)].sort((t,e)=>t-e):[];this._multi=e,Pt().multi=e,Ot("multi",e)}_arrange(t){const e=Pt(),i=this._multi.filter(t=>this._layers[t]&&!this._layers[t].locked&&e.rects[t]?.width);if(i.length<2)return;const s=i.map(t=>e.rects[t]),o="dist-x"===t?Jt(s,"x"):"dist-y"===t?Jt(s,"y"):function(t,e){if(!t.length)return t;const i=Math.min(...t.map(t=>t.left)),s=Math.max(...t.map(t=>t.left+t.width)),o=Math.min(...t.map(t=>t.top)),a=Math.max(...t.map(t=>t.top+t.height));return t.map(t=>{switch(e){case"left":return{...t,left:i};case"right":return{...t,left:s-t.width};case"hcenter":return{...t,left:(i+s)/2-t.width/2};case"top":return{...t,top:o};case"bottom":return{...t,top:a-t.height};case"vcenter":return{...t,top:(o+a)/2-t.height/2}}})}(s,t),a=[...this._layers];i.forEach((t,i)=>{const r=a[t],n={};o[i].left===s[i].left||ie(r.x)||(n.x=Ht(o[i].left,e.canvas.width,r.x)),o[i].top===s[i].top||ie(r.y)||(n.y=Ht(o[i].top,e.canvas.height,r.y)),a[t]={...r,...n}}),this._setLayers(a)}_group(){const t=new Set(this._layers.map(t=>t.group).filter(Boolean));let e=1;for(;t.has(`Group ${e}`);)e++;const i=`Group ${e}`;this._setLayers(this._layers.map((t,e)=>this._multi.includes(e)?{...t,group:i}:t))}_ungroup(){const t=this._multi.length?this._multi:[this._selected],e=new Set(t.map(t=>this._layers[t]?.group).filter(Boolean));this._setLayers(this._layers.map(t=>t.group&&e.has(t.group)?ce({...t,group:void 0}):t))}_renderArrange(){const t=this._multi,e=(t.length?t:[this._selected]).some(t=>this._layers[t]?.group);if(t.length<2&&!e)return F``;const i=(e,i,s,o=2)=>F`<button title=${s} ?disabled=${t.length<o} @click=${()=>this._arrange(e)}>${i}</button>`;return F`<div class="arrange">
      ${t.length>=2?F`<div class="muted">${t.length} layers selected</div>`:K}
      <div class="arrange-row">
        ${i("left","⇤","Align left edges")}${i("hcenter","↔","Align centres across")}${i("right","⇥","Align right edges")}
        ${i("top","⤒","Align top edges")}${i("vcenter","↕","Align middles")}${i("bottom","⤓","Align bottom edges")}
        ${i("dist-x","⋯","Spread out evenly across",3)}${i("dist-y","⋮","Spread out evenly down",3)}
      </div>
      <div class="arrange-row">
        ${t.length>=2?F`<button @click=${()=>this._group()}>Group</button>`:K}
        ${e?F`<button @click=${()=>this._ungroup()}>Ungroup</button>`:K}
      </div>
    </div>`}_select(t){this._selected=t,Pt().selected=t,Ot("select",t)}async _loadHaEditors(){try{if((()=>!customElements.get("hui-card-element-editor")||!customElements.get("hui-card-picker"))()&&window.loadCardHelpers){const t=await window.loadCardHelpers();let e=t.createCardElement({type:"vertical-stack",cards:[]}).constructor;e.getConfigElement||(await customElements.whenDefined("hui-vertical-stack-card"),e=customElements.get("hui-vertical-stack-card")),await(e.getConfigElement?.())}}catch{}this._haReady=!!customElements.get("hui-card-element-editor"),this._pickerReady=!!customElements.get("hui-card-picker")}get _layers(){return this._config?.layers??[]}_commit(t,e=!0){this._config=t,this._publish(),e&&this._fireChanged(t)}_setLayers(t,e=!0){this._config&&this._commit({...this._config,layers:t},e)}_patchLayer(t,e,i=!0){const s=[...this._layers];s[t]=ce({...s[t],...e}),this._setLayers(s,i)}_patchCard(t){this._config&&this._commit(ce({...this._config,...t}))}_detectDashWidth(){const t=[];for(const e of Pt().cards){const i=e.isConnected?e.getBoundingClientRect().width:0;i>0&&t.push({json:e.configJson,w:i})}const e=t.find(t=>t.json===this._origJson)??(1===t.length?t[0]:void 0),i=Math.round(e?.w??0);i!==this._dashWidth&&(this._dashWidth=i,Pt().dashWidth=i,Ot("state"))}_addLayer(){this._multi.length&&this._setMulti([]);const t=[...this._layers,{name:`Layer ${this._layers.length+1}`,card:{type:"markdown",content:"New layer"},x:10,y:10,width:40,height:"auto"}];this._setLayers(t),this._select(t.length-1),this._panel="picker"}_addShape(t,e=!1){this._multi.length&&this._setMulti([]);const i=e?{type:"rectangle",gradient:{type:"linear",angle:180,colors:["#03a9f4","rgba(3,169,244,0)"]}}:"line"===t?{type:t,stroke:"#ffffff",stroke_width:3}:{type:t,fill:"#03a9f4"},s=e||"rectangle"===t,o=[...this._layers,{name:e?"Gradient":qt[t],shape:i,x:s?0:35,y:s?0:30,width:s?100:30,height:"line"===t?4:s?100:40,interactive:!1}];this._setLayers(o),this._select(o.length-1),this._panel="shape"}_gradientEditor(t,e,i=!0){const s=t.colors??[];return F`${i?F`<label>Gradient type <select @change=${i=>e({...t,type:i.target.value})}>
            ${[["linear","Linear"],["radial","Radial"],["conic","Angle"]].map(([e,i])=>F`<option value=${e} ?selected=${(t.type??"linear")===e}>${i}</option>`)}
          </select></label>`:K}
      ${"radial"!==t.type?this._range("Angle",Number(t.angle??180),0,360,1,"°",i=>e({...t,angle:i})):K}
      ${s.map((i,o)=>F`<div class="with-link">
          ${this._colorField(`Colour ${o+1}`,i,i=>e({...t,colors:s.map((t,e)=>e===o?i??"transparent":t)}))}
          ${s.length>2?F`<button class="link-btn" title="Remove this colour" @click=${()=>e({...t,colors:s.filter((t,e)=>e!==o)})}>✕</button>`:K}
        </div>`)}
      <button @click=${()=>e({...t,colors:[...s,s[s.length-1]??"#ffffff"]})}>+ Colour stop</button>`}_renderShapeEditor(t,e){const i=e.shape,s=e=>{const s={...i,...e};for(const t of Object.keys(s))void 0===s[t]&&delete s[t];this._patchLayer(t,{shape:s})},o=i.gradient,a=o?o.type??"linear":"solid",r=o?.colors??[];return F`<div class="section">
      <div class="grid2">
        <label>Shape
          <select @change=${t=>s({type:t.target.value})}>
            ${Object.keys(qt).map(t=>F`<option value=${t} ?selected=${i.type===t}>${qt[t]}</option>`)}
          </select>
        </label>
        <label>Fill
          <select @change=${t=>{const e=t.target.value;s("solid"===e?{gradient:void 0,fill:i.fill??r[0]??"#03a9f4"}:{gradient:{type:e,angle:o?.angle??180,colors:r.length>=2?r:[i.fill??"#03a9f4","rgba(0,0,0,0)"]}})}}>
            ${[["solid","Solid colour"],["linear","Linear gradient"],["radial","Radial gradient"],["conic","Angle gradient"]].map(([t,e])=>F`<option value=${t} ?selected=${a===t}>${e}</option>`)}
          </select>
        </label>
      </div>
      ${o?this._gradientEditor(o,t=>s({gradient:t}),!1):"line"===i.type?K:this._colorField("Fill colour",i.fill,t=>s({fill:t}))}
      ${this._colorField("line"===i.type?"Line colour":"Outline colour",i.stroke,t=>s({stroke:t}))}
      ${this._range("line"===i.type?"Thickness":"Outline width",Number(i.stroke_width??("line"===i.type?2:0)),0,40,1,"px",t=>s({stroke_width:t||void 0}))}
      ${"rectangle"===i.type?this._range("Corner radius",Number(i.radius??0),0,200,1,"px",t=>s({radius:t||void 0})):K}
      ${"polygon"===i.type||"star"===i.type?this._range("star"===i.type?"Points":"Sides",Number(i.sides??("star"===i.type?5:6)),3,24,1,"",t=>s({sides:t})):K}
    </div>`}_toggleLockScale(t){const e=this._layers[t];if(!e)return;if(e.lock_scale)return void this._patchLayer(t,{lock_scale:void 0});const i=Pt().rects[t];if(!i||!i.width||!i.height)return void(this._note="Show the layer first, so its size can be measured");const s={lock_scale:{width:Math.round(i.width),height:Math.round(i.height)}};void 0!==e.height&&"auto"!==e.height||(s.height=`${Math.round(i.height)}px`),this._patchLayer(t,s)}_duplicate(t){this._multi.length&&this._setMulti([]);const e=JSON.parse(JSON.stringify(this._layers[t]));e.name=`${e.name??"Layer"} copy`;const i=[...this._layers];i.splice(t+1,0,e),this._setLayers(i),this._select(t+1)}_delete(t){const e=this._multi.length?this._multi:[t];this._multi.length&&this._setMulti([]);const i=this._layers.filter((t,i)=>!e.includes(i));this._setLayers(i),this._select(Math.min(t,i.length-1))}_move(t,e){this._multi.length&&this._setMulti([]),e<0||e>=this._layers.length||t===e||(this._setLayers(Dt(this._layers,t,e)),this._select(e))}render(){if(!this._config)return K;if(!this.workspace){const t=this._config.design,e=this._config.layers.length;return F`<div class="launcher">
        <button class="edit-btn" @click=${()=>function(t,e,i){const s=Pt();if(!s.configJson||Ft?.open)return;Ft=document.createElement("dialog"),Ft.className="lc-ws",Ft.innerHTML='<style>\n.lc-ws {\n  width: 100vw; height: 100vh; max-width: none; max-height: none; margin: 0;\n  padding: 0; border: none; border-radius: 0; background: #1e1e1e; color: #ddd;\n  font: 13px var(--ha-font-family-body, Roboto, sans-serif);\n}\n.lc-ws::backdrop { background: rgba(0,0,0,.6); }\n.lc-ws .ws { display: grid; height: 100%; grid-template-columns: 44px 1fr 400px; grid-template-rows: 40px 1fr 24px; }\n.lc-ws .opts { grid-column: 1 / -1; display: flex; align-items: center; gap: 6px; padding: 0 10px;\n  background: #323232; border-bottom: 1px solid #1a1a1a; }\n.lc-ws .opts .title { font-weight: 500; margin-right: 12px; color: #fff; }\n.lc-ws .opts .spacer { flex: 1; }\n.lc-ws button { font: inherit; color: #ddd; background: #3c3c3c; border: 1px solid #222; border-radius: 4px;\n  padding: 4px 10px; cursor: pointer; }\n.lc-ws button:hover { background: #4a4a4a; }\n.lc-ws button.primary { background: var(--primary-color, #03a9f4); color: #fff; border-color: transparent; }\n.lc-ws .zoom-val { min-width: 52px; text-align: center; font-variant-numeric: tabular-nums; }\n.lc-ws .tools { background: #323232; border-right: 1px solid #1a1a1a; display: flex; flex-direction: column;\n  align-items: center; padding-top: 8px; gap: 4px; }\n.lc-ws .tools button { width: 32px; height: 32px; padding: 0; font-size: 16px; background: transparent; border-color: transparent; }\n.lc-ws .tools button.on { background: #555; border-color: #666; }\n.lc-ws .view { position: relative; overflow: hidden; background: #262626; }\n.lc-ws .view > layer-card { position: absolute; inset: 0; color: var(--primary-text-color, #212121); font-size: 14px; }\n.lc-ws .view.hand, .lc-ws .view.hand * { cursor: grab !important; }\n.lc-ws .view.panning, .lc-ws .view.panning * { cursor: grabbing !important; }\n.lc-ws .view.zoom, .lc-ws .view.zoom * { cursor: zoom-in !important; }\n.lc-ws .view.zoom.out, .lc-ws .view.zoom.out * { cursor: zoom-out !important; }\n.lc-ws .side { grid-row: 2 / 4; grid-column: 3; overflow: auto; background: var(--card-background-color, #fff);\n  color: var(--primary-text-color, #212121); border-left: 1px solid #1a1a1a; padding: 8px; }\n.lc-ws .status { grid-column: 1 / 3; background: #323232; border-top: 1px solid #1a1a1a; display: flex;\n  align-items: center; gap: 16px; padding: 0 10px; font-size: 12px; color: #aaa; }\n</style><div class="ws">\n    <div class="opts">\n      <span class="title">Layer Card</span>\n      <button data-a="undo" title="Undo (Ctrl+Z)">↶</button>\n      <button data-a="redo" title="Redo (Ctrl+Shift+Z)">↷</button>\n      <span style="width:12px"></span>\n      <button data-a="out" title="Zoom out (Ctrl -)">−</button>\n      <span class="zoom-val">100%</span>\n      <button data-a="in" title="Zoom in (Ctrl +)">+</button>\n      <button data-a="fit" title="Fit on screen (Ctrl 0)">Fit</button>\n      <button data-a="100" title="Actual pixels (Ctrl 1)">100%</button>\n      <span class="spacer"></span>\n      <button data-a="done" class="primary">Done</button>\n    </div>\n    <div class="tools">\n      <button data-t="move" class="on" title="Move (V)">✥</button>\n      <button data-t="hand" title="Hand (H, or hold Space)">✋</button>\n      <button data-t="zoom" title="Zoom (Z, Alt to zoom out)">🔍</button>\n    </div>\n    <div class="view"></div>\n    <div class="side"></div>\n    <div class="status"><span class="st-zoom"></span><span class="st-hint">Space+drag pans · Ctrl+wheel zooms · wheel scrolls</span></div>\n  </div>';const o=Ft.querySelector(".view"),a=Ft.querySelector(".zoom-val"),r=Ft.querySelector(".st-zoom");jt=document.createElement("layer-card"),jt.expanded=!0,jt.preview=!0,jt.setConfig(JSON.parse(s.configJson)),t&&(jt.hass=t),o.appendChild(jt),jt.addEventListener("lc-zoom",t=>{const e=`${Math.round(100*t.detail.scale)}%`;a.textContent=e,r.textContent=`Zoom ${e}`}),It=document.createElement("layer-card-editor"),It.workspace=!0,i&&(It.lovelace=i),t&&(It.hass=t),It.setConfig(JSON.parse(s.configJson)),Ft.querySelector(".side").appendChild(It);let n="move",l=!1,d=!1;const c=t=>{n=t,Ft.querySelectorAll(".tools button").forEach(e=>e.classList.toggle("on",e.dataset.t===t)),h()},h=()=>{const t=l?"hand":n;o.classList.toggle("hand","hand"===t),o.classList.toggle("zoom","zoom"===t),o.classList.toggle("out","zoom"===t&&d)};Ft.querySelectorAll(".tools button").forEach(t=>t.addEventListener("click",()=>c(t.dataset.t)));const p=t=>{const e=o.getBoundingClientRect();return[t.clientX-e.left,t.clientY-e.top]};let u;o.addEventListener("pointerdown",t=>{const e=l?"hand":n;if("move"!==e||1===t.button){if(t.stopPropagation(),t.preventDefault(),"zoom"===e&&0===t.button){const[e,i]=p(t);return void jt.zoomBy(t.altKey?1/1.5:1.5,e,i)}u={x:t.clientX,y:t.clientY,id:t.pointerId},o.setPointerCapture(t.pointerId),o.classList.add("panning")}},!0),o.addEventListener("pointermove",t=>{u&&t.pointerId===u.id&&(jt.panBy(t.clientX-u.x,t.clientY-u.y),u.x=t.clientX,u.y=t.clientY)});const g=t=>{u&&t.pointerId===u.id&&(u=void 0,o.classList.remove("panning"))};o.addEventListener("pointerup",g),o.addEventListener("pointercancel",g),o.addEventListener("wheel",t=>{if(t.preventDefault(),t.ctrlKey||t.metaKey){const[e,i]=p(t);jt.zoomBy(Math.exp(.0025*-t.deltaY),e,i)}else t.shiftKey?jt.panBy(-t.deltaY,0):jt.panBy(-t.deltaX,-t.deltaY)},{passive:!1});const f=t=>{"in"===t?jt.zoomBy(1.25):"out"===t?jt.zoomBy(.8):"fit"===t?jt.zoomTo(0):"100"===t?jt.zoomTo(1):"undo"===t?s.dispatchEvent(new CustomEvent("undo")):"redo"===t?s.dispatchEvent(new CustomEvent("redo")):"done"===t&&Ft?.close()};Ft.querySelectorAll(".opts button").forEach(t=>t.addEventListener("click",()=>f(t.dataset.a)));const m=t=>{if(d=t.altKey,(t=>{const e=t.composedPath()[0];return!!e&&(e.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)||!!e.closest?.(".cm-editor"))})(t))return;const e=t.key.toLowerCase();if(t.ctrlKey||t.metaKey){const i={"=":"in","+":"in","-":"out",0:"fit",1:"100"};return i[e]&&(t.preventDefault(),t.stopPropagation(),f(i[e])),void h()}if(" "===t.key)return l||(l=!0,h()),void t.preventDefault();"v"===e?c("move"):"h"===e?c("hand"):"z"===e&&c("zoom"),h()},v=t=>{d=t.altKey," "===t.key&&(l=!1),h()};window.addEventListener("keydown",m,!0),window.addEventListener("keyup",v,!0),Kt=()=>{window.removeEventListener("keydown",m,!0),window.removeEventListener("keyup",v,!0)},Ft.addEventListener("cancel",t=>{u&&t.preventDefault()}),Ft.addEventListener("close",()=>{const t=Ft;Kt?.(),Kt=void 0,Ft=void 0,jt=void 0,It=void 0,t?.remove(),s.dispatchEvent(new CustomEvent("state"))}),Ft.addEventListener("config-changed",t=>t.stopPropagation()),Ft.addEventListener("keydown",t=>t.stopPropagation()),Ft.addEventListener("keyup",t=>t.stopPropagation()),(e??document.body).appendChild(Ft),Ft.showModal()}(this.hass,this.renderRoot,this.lovelace)}>Edit</button>
        <div class="muted">${e} layer${1===e?"":"s"}${t?F` · canvas ${t.width} × ${t.height} px`:" · fluid canvas"}</div>
      </div>`}return F`
      <div class="editor">
        ${this._renderCardSettings()}
        ${this._config.design?K:this._renderWidthControl()}
        <div class="view-aids">
          <label class="inline">Grid
            <select @change=${t=>this._setView({grid:Number(t.target.value)})}>
              ${[0,5,10,20,25,50].map(t=>F`<option value=${t} ?selected=${Pt().grid===t}>${t?`${t} px`:"Off"}</option>`)}
            </select>
          </label>
          <label class="check"><input type="checkbox" .checked=${Pt().rulers}
            @change=${t=>this._setView({rulers:t.target.checked})} /> Rulers</label>
          <span class="muted">Layers snap to the grid while it shows. Hold Ctrl to turn snapping off.</span>
        </div>
        <div class="hint">
          Drag layers on the canvas: drag to move, corners resize (Shift keeps the shape), the round handle rotates
          (Shift snaps to 15°), Alt resizes from the centre, Ctrl turns snapping off, Delete removes the layer, arrow keys nudge.
        </div>
        <div class="panels">
          ${this._renderLayersPanel()}
          ${this._renderLayerPanel()}
        </div>
      </div>
    `}_renderWidthControl(){const t="auto"===this._widthMode?this._dashWidth?`Laid out at the dashboard's ${this._dashWidth}px and scaled to fit`:"Card not found on the dashboard, so the preview's own width is used":"fit"===this._widthMode?"Laid out at the preview's own width":`Laid out at ${this._customWidth}px and scaled to fit`,e=t=>{this._widthMode=t,Pt().widthMode=t,this._detectDashWidth(),Ot("state")};return F`<div class="row width-row">
      <label class="inline">Preview width
        <select .value=${this._widthMode} @change=${t=>e(t.target.value)}>
          <option value="auto">Dashboard width</option>
          <option value="fit">Preview width</option>
          <option value="custom">Custom width</option>
        </select>
      </label>
      ${"custom"===this._widthMode?F`<input type="number" class="small" min="100" step="10" .value=${String(this._customWidth)}
            @change=${t=>{this._customWidth=Number(t.target.value)||1200,Pt().customWidth=this._customWidth,Ot("state")}} /><span class="muted">px</span>`:K}
      <span class="muted">${t}</span>
    </div>`}_renderCanvasSettings(){const t=this._config,e=t.design,i=e?e.preset&&Ut.some(t=>t.id===e.preset)?e.preset:"custom":"fluid",s=e?.orientation??(e&&e.width>=e.height?"landscape":"portrait"),o=t=>{if("fluid"===t)return this._patchCard({design:void 0,fit:void 0});if("custom"===t)return this._patchCard({design:{preset:"custom",width:e?.width??1280,height:e?.height??800}});const i=Ut.find(e=>e.id===t);this._patchCard({design:{preset:i.id,orientation:i.orientation,...Wt(i,i.orientation)},aspect_ratio:void 0,height:void 0})},a=t=>{if(!e)return;const i=Ut.find(t=>t.id===e.preset),s=i?Wt(i,t):{width:"portrait"===t?Math.min(e.width,e.height):Math.max(e.width,e.height),height:"portrait"===t?Math.max(e.width,e.height):Math.min(e.width,e.height)};this._patchCard({design:{...e,orientation:t,...s}})};return F`
      <label>Canvas
        <select @change=${t=>o(t.target.value)}>
          <option value="fluid" ?selected=${"fluid"===i}>Fluid (fills the width)</option>
          ${Ut.map(t=>F`<option value=${t.id} ?selected=${i===t.id}>${t.label}</option>`)}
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
                  </label>`:K}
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
              @change=${t=>this._patchCard({background:t.target.value})} /></label>`:K}
      </div>
    `}_renderLayersPanel(){const t=this._layers.length,e=this._layers.map((e,i)=>t-1-i),i=this._selected;return F`
      <div class="panel layers">
        <div class="panel-title">Layers <span class="muted">top first</span></div>
        <div class="list">
          ${e.map(t=>{const e=this._layers[t];return F`<div
              class="layer-row ${t===i?"selected":""} ${this._multi.includes(t)&&t!==i?"multi":""}"
              @dragover=${t=>t.preventDefault()}
              @drop=${e=>{e.preventDefault(),void 0!==this._dragRow&&this._move(this._dragRow,t),this._dragRow=void 0}}
              @click=${s=>{if(s.shiftKey||s.ctrlKey||s.metaKey){const e=this._multi.length?this._multi:i>=0?[i]:[],s=e.includes(t)?e.filter(e=>e!==t):[...e,t];this._setMulti(s),this._select(s.includes(t)?t:s[s.length-1]??-1)}else this._setMulti(e.group&&!s.altKey?this._layers.flatMap((t,i)=>t.group===e.group?[i]:[]):[]),this._select(t);"picker"===this._panel&&(this._panel="settings")}}
            >
              <span class="grip" title="Drag to reorder" draggable="true" @dragstart=${()=>this._dragRow=t}>⋮⋮</span>
              ${this._thumb(t,e)}
              <span class="name ${e.hidden?"dim":""}">${e.name??e.card?.type??e.shape?.type}</span>
              ${e.group?F`<span class="group-tag" title="Group">${e.group}</span>`:K}
              <button class="icon ${e.hidden?"off":""}" title=${e.hidden?"Show":"Hide"}
                @click=${i=>{i.stopPropagation(),this._patchLayer(t,{hidden:!e.hidden||void 0})}}>
                ${e.hidden?"◌":"◉"}
              </button>
              <button class="icon ${e.locked?"on":""}" title=${e.locked?"Unlock":"Lock"}
                @click=${i=>{i.stopPropagation(),this._patchLayer(t,{locked:!e.locked||void 0})}}>
                ${e.locked?"🔒":"🔓"}
              </button>
              <button class="icon ${e.lock_scale?"on":""}" title=${e.lock_scale?"Lock scale is on: resizing zooms the card. Click to turn off":"Lock scale: resizing zooms the card like a picture"}
                @click=${e=>{e.stopPropagation(),this._toggleLockScale(t)}}>
                ${e.lock_scale?"⤡":"↔"}
              </button>
            </div>`})}
          ${0===t?F`<div class="muted empty">No layers yet</div>`:K}
        </div>
        <div class="actions">
          <button @click=${()=>this._addMenu=!this._addMenu}>+ Add</button>
          <button ?disabled=${i<0} @click=${()=>this._duplicate(i)}>Duplicate</button>
          <button ?disabled=${i<0||i>=t-1} @click=${()=>this._move(i,i+1)} title="Bring forward">↑</button>
          <button ?disabled=${i<=0} @click=${()=>this._move(i,i-1)} title="Send backward">↓</button>
          <button class="danger" ?disabled=${i<0} @click=${()=>this._delete(i)}>Delete</button>
        </div>
        ${this._addMenu?F`<div class="fx-menu add-menu">
              <button @click=${()=>{this._addMenu=!1,this._addLayer()}}>🃏 Card</button>
              ${Object.keys(qt).map(t=>F`<button @click=${()=>{this._addMenu=!1,this._addShape(t)}}>${qt[t]}</button>`)}
              <button @click=${()=>{this._addMenu=!1,this._addShape("rectangle",!0)}}>Gradient</button>
            </div>`:K}
        <div class="actions">
          <button ?disabled=${i<0} title="Copy the selected layers (Ctrl+C)" @click=${()=>this._copyLayers()}>Copy</button>
          <button title="Paste copied layers on top (Ctrl+V)" @click=${()=>this._pasteLayers()}>Paste</button>
          ${this._note?F`<span class="muted note">${this._note}</span>`:K}
        </div>
        ${this._renderArrange()}
        <div class="muted small-hint">Shift or Ctrl click to select several layers.</div>
      </div>
    `}_thumb(t,e){const i=Pt(),s=i.rects[t],o=i.canvas.width,a=i.canvas.height;if(!s||!o||!a)return F`<span class="thumb"></span>`;const r=Math.max(14,Math.min(30,Math.round(40*a/o))),n="string"==typeof e.background&&"default"!==e.background?"transparent"===e.background||"none"===e.background?"transparent":e.background:"var(--card-background-color, #fff)",l="number"==typeof e.rotation?e.rotation:0,d="number"==typeof e.opacity?Math.max(.25,e.opacity):1,c=`left:${s.left/o*100}%;top:${s.top/a*100}%;width:${Math.max(4,s.width/o*100)}%;height:${Math.max(6,s.height/a*100)}%;background:${n};transform:rotate(${l}deg);opacity:${d}`;return F`<span class="thumb" style="width:${40}px;height:${r}px"><span class="thumb-layer" style=${c}></span></span>`}_renderLayerPanel(){const t=this._selected,e=this._layers[t];return e?F`
      <div class="panel settings">
        ${e.shape?F`<div class="tabs">
                <button class=${"shape"!==this._panel?"active":""} @click=${()=>this._panel="settings"}>Layer</button>
                <button class=${"shape"===this._panel?"active":""} @click=${()=>this._panel="shape"}>Shape</button>
              </div>
              ${"shape"===this._panel?this._renderShapeEditor(t,e):this._renderSettings(t,e)}`:F`<div class="tabs">
                <button class=${"settings"===this._panel||"shape"===this._panel?"active":""} @click=${()=>this._panel="settings"}>Layer</button>
                <button class=${"card"===this._panel?"active":""} @click=${()=>this._panel="card"}>Card</button>
                <button class=${"picker"===this._panel?"active":""} @click=${()=>this._panel="picker"}>Change card</button>
              </div>
              ${"card"===this._panel?this._renderCardEditor(t,e):"picker"===this._panel?this._renderPicker(t):this._renderSettings(t,e)}`}
      </div>
    `:F`<div class="panel settings"><div class="muted">Select a layer on the canvas or in the list.</div></div>`}_lengthField(t,e,i,s){const o=e[i];if(ie(o))return this._bindingEditor(t,i,s,o);const a=o,r="height"===i,n=Rt(a,"height"===i?"auto":"%"),l=Pt(),d="x"===i||"width"===i?l.canvas.width:l.canvas.height,c=l.rects[t],h=c?"x"===i?c.left:"y"===i?c.top:"width"===i?c.width:c.height:0,p="auto"===n?"":void 0===a?"width"===i?"100":"0":String(parseFloat(String(a)));return F`<label class="len">${s}
      <span class="pair">
        <input type="number" step="0.1" .value=${p} ?disabled=${"auto"===n}
          @change=${e=>{const s=e.target.value;if(""===s)return;const o="px"===n?`${s}px`:"string"==typeof a?`${s}%`:Number(s);this._patchLayer(t,{[i]:o})}} />
        <select .value=${n} @change=${e=>{const s=e.target.value;this._patchLayer(t,{[i]:Tt(a,s,d,h)})}}>
          <option value="%" ?selected=${"%"===n}>%</option>
          <option value="px" ?selected=${"px"===n}>px</option>
          ${r?F`<option value="auto" ?selected=${"auto"===n}>auto</option>`:K}
        </select>
      </span>
      ${this._linkBtn(t,i)}
    </label>`}_renderMotion(t,e){const i=e.animation;return F`<div class="section">
      <div class="grid2">
        <label>Animation
          <select @change=${e=>{const i=e.target.value;this._patchLayer(t,{animation:"none"===i?void 0:{type:i}})}}>
            <option value="none" ?selected=${!i}>None</option>
            ${Object.entries(ne).map(([t,e])=>F`<option value=${t} ?selected=${i?.type===t}>${e.label}</option>`)}
          </select>
        </label>
        <label>Smooth changes
          <span class="pair"><input type="number" min="0" step="50" .value=${e.transition?String(e.transition):""} placeholder="off"
            @change=${e=>{const i=Number(e.target.value);this._patchLayer(t,{transition:i>0?i:void 0})}} /><span class="muted">ms</span></span>
        </label>
      </div>
      ${i&&ne[i.type]?this._range("Loop length",Number(i.duration??ne[i.type].duration),.1,10,.1,"s",e=>this._patchLayer(t,{animation:{...i,duration:e}})):K}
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
        <select @change=${e=>{const o=e.target.value;"none"===o?s(void 0):this._patchLayer(t,{mask:{...i??{},type:o}})}}>
          ${[["none","None"],["linear","Fade in a direction"],["radial","Fade from the centre"],["circle","Circle"],["ellipse","Ellipse"],["image","Picture (uses its transparency)"]].map(([t,e])=>F`<option value=${t} ?selected=${(i?.type??"none")===t}>${e}</option>`)}
        </select>
      </label>
      ${!i||"linear"!==i.type&&"radial"!==i.type?K:F`${"linear"===i.type?this._range("Direction",Number(i.angle??180),0,360,1,"°",t=>s({angle:t})):K}
            ${this._range("Fade starts",Number(i.start??50),0,100,1,"%",t=>s({start:t}))}
            ${this._range("Fade ends",Number(i.end??100),0,100,1,"%",t=>s({end:t}))}
            <label class="check"><input type="checkbox" .checked=${!!i.invert} @change=${t=>s({invert:t.target.checked||void 0})} /> Invert</label>`}
      ${"image"===i?.type?F`<label>Picture URL <input type="text" .value=${i.url??""} placeholder="/local/mask.png"
            @change=${t=>s({url:t.target.value.trim()||void 0})} /></label>`:K}
    </div>`}_linkBtn(t,e){return F`<button class="link-btn" title="Follow an entity" @click=${i=>{i.preventDefault(),this._patchLayer(t,{[e]:this._defaultBinding(e)})}}>🔗</button>`}_defaultBinding(t){const e=Object.keys(this._hass?.states??{}),i=e.find(t=>t.startsWith("sensor."))??e[0]??"";if("color"===t||"background"===t){const s=e.find(t=>t.startsWith("light.")||t.startsWith("switch."))??i;return{entity:s,map:{on:"#ffc107",off:"color"===t?"#9e9e9e":"rgba(0,0,0,0.3)"}}}return"rotation"===t?{entity:i,min:0,max:100,from:0,to:360}:"opacity"===t?{entity:i,min:0,max:100,from:.2,to:1}:{entity:i,min:0,max:100,from:0,to:100}}_bindingEditor(t,e,i,s){const o=i=>{const o={...s,...i};for(const t of Object.keys(o))void 0!==o[t]&&""!==o[t]||delete o[t];this._patchLayer(t,{[e]:o})},a=s.map?"map":void 0!==s.min&&void 0!==s.max?"range":"raw",r=t=>""===t?void 0:Number(t),n="x"===e||"y"===e||"width"===e||"height"===e,l=this._entityValue(s);return F`<div class="binding">
      <div class="binding-head">
        <b>${i}</b> follows an entity
        <button class="unlink" title="Stop following the entity" @click=${()=>this._patchLayer(t,{[e]:void 0})}>Unlink</button>
      </div>
      <label>Entity <input type="text" list="lc-entities" .value=${s.entity}
        @change=${t=>o({entity:t.target.value.trim()})} /></label>
      <label>Attribute (optional) <input type="text" .value=${s.attribute??""} placeholder="state"
        @change=${t=>o({attribute:t.target.value.trim()||void 0})} /></label>
      ${void 0!==l?F`<div class="muted">Now: ${l}</div>`:K}
      <label>How
        <select .value=${a} @change=${t=>{const i=t.target.value,s=this._defaultBinding(e);o("range"===i?{map:void 0,min:s.min??0,max:s.max??100,from:s.from??0,to:s.to??100}:"map"===i?{min:void 0,max:void 0,from:void 0,to:void 0,map:s.map??{on:100,off:0}}:{min:void 0,max:void 0,from:void 0,to:void 0,map:void 0})}}>
          <option value="range" ?selected=${"range"===a}>Map a number range</option>
          <option value="map" ?selected=${"map"===a}>Match states</option>
          <option value="raw" ?selected=${"raw"===a}>Use the value as is</option>
        </select>
      </label>
      ${"range"===a?F`<div class="grid2">
            <label>Entity from <input type="number" step="any" .value=${String(s.min??"")} @change=${t=>o({min:r(t.target.value)})} /></label>
            <label>to <input type="number" step="any" .value=${String(s.max??"")} @change=${t=>o({max:r(t.target.value)})} /></label>
            <label>${i} from <input type="number" step="any" .value=${String(s.from??"")} @change=${t=>o({from:r(t.target.value)})} /></label>
            <label>to <input type="number" step="any" .value=${String(s.to??"")} @change=${t=>o({to:r(t.target.value)})} /></label>
          </div>`:K}
      ${"map"===a?F`<label>One per line, state: value (use <i>default</i> for anything else)
            <textarea rows="3" .value=${Object.entries(s.map??{}).map(([t,e])=>`${t}: ${e}`).join("\n")}
              @change=${t=>{const e={};for(const i of t.target.value.split("\n")){const t=i.indexOf(":");if(t<1)continue;const s=i.slice(0,t).trim(),o=i.slice(t+1).trim();e[s]=""!==o&&isFinite(Number(o))&&!n?Number(o):o}o({map:e})}}></textarea></label>`:K}
      ${n&&"map"!==a?F`<label>Unit <select @change=${t=>o({unit:"px"===t.target.value?"px":void 0})}>
            <option value="%" ?selected=${"px"!==s.unit}>%</option><option value="px" ?selected=${"px"===s.unit}>px</option>
          </select></label>`:K}
      <label>While unavailable <input type="text" .value=${String(s.default??"")} placeholder="leave the setting off"
        @change=${t=>{const e=t.target.value.trim();o({default:""===e?void 0:isFinite(Number(e))?Number(e):e})}} /></label>
    </div>`}_entityValue(t){const e=this._hass?.states?.[t.entity];if(!e)return;const i=t.attribute?e.attributes?.[t.attribute]:e.state;return void 0===i?void 0:String(i)}_setEffects(t,e){this._patchLayer(t,{effects:e,shadow:void 0,blur:void 0,backdrop_blur:void 0,tint:void 0})}_renderEffects(t,e){const i=xt(e),s=e=>this._setEffects(t,e),o=(t,e)=>s(i.map((i,s)=>s===t?{...i,...e}:i)),a=Object.keys(ft);return F`<div class="section">
      <div class="fx-head">
        <strong>Effects</strong>
        <span class="muted">applied top to bottom</span>
        <button class="add-fx" @click=${()=>this._fxMenu=!this._fxMenu}>+ Add effect</button>
      </div>
      ${this._fxMenu?F`<div class="fx-menu">
            ${a.map(e=>F`<button @click=${()=>{this._fxMenu=!1,this._fxOpen=`${t}:${i.length}`,s([...i,mt(e)])}}>${ft[e].label}</button>`)}
          </div>`:K}
      ${0===i.length?F`<div class="muted">No effects yet.</div>`:K}
      ${i.map((e,a)=>{const r=ft[e.type],n=this._fxOpen===`${t}:${a}`;return F`<div
          class="fx ${!1===e.enabled?"off":""}"
          @dragover=${t=>t.preventDefault()}
          @drop=${t=>{t.preventDefault(),t.stopPropagation(),void 0!==this._dragFx&&this._dragFx!==a&&s(Dt(i,this._dragFx,a)),this._dragFx=void 0}}
        >
          <div class="fx-row">
            <span class="grip" title="Drag to reorder" draggable="true"
              @dragstart=${t=>{t.stopPropagation(),this._dragFx=a}}>⋮⋮</span>
            <button class="icon" title=${!1===e.enabled?"Show effect":"Hide effect"}
              @click=${()=>o(a,{enabled:!1===e.enabled&&void 0})}>${!1===e.enabled?"◌":"◉"}</button>
            <span class="name fx-name" @click=${()=>this._fxOpen=n?void 0:`${t}:${a}`}>${n?"▾":"▸"} ${r?.label??e.type}</span>
            <button class="icon" title="Move up" ?disabled=${0===a} @click=${()=>s(Dt(i,a,a-1))}>↑</button>
            <button class="icon" title="Move down" ?disabled=${a===i.length-1} @click=${()=>s(Dt(i,a,a+1))}>↓</button>
            <button class="icon danger" title="Remove effect" @click=${()=>s(i.filter((t,e)=>e!==a))}>✕</button>
          </div>
          ${n&&r?F`<div class="fx-params">${r.params.map(t=>this._fxParam(e,t,e=>o(a,{[t.key]:e})))}</div>`:K}
        </div>`})}
    </div>`}_fxParam(t,e,i){const s=vt(t,e.key);if("color"===e.kind)return this._colorField(e.label,String(s),t=>i(t??e.default));const o="px"===e.kind?"px":"percent"===e.kind?"%":"angle"===e.kind?"°":"";return this._range(e.label,Number(s),e.min??0,e.max??100,e.step??1,o,t=>i(t))}_colorField(t,e,i){const s=e&&/^#[0-9a-f]{6}$/i.test(e)?e:"#000000",o=window.EyeDropper;return F`<label>${t}
      <span class="pair">
        <input type="color" .value=${s} @input=${t=>i(t.target.value)} />
        ${o?F`<button title="Pick a colour from the screen" @click=${async t=>{t.preventDefault();try{const t=await(new o).open();i(t.sRGBHex)}catch{}}}>Dropper</button>`:K}
        <input type="text" placeholder="none" .value=${e??""}
          @change=${t=>i(t.target.value||void 0)} />
        <button ?disabled=${!e} @click=${t=>{t.preventDefault(),i(void 0)}}>Clear</button>
      </span>
    </label>`}_range(t,e,i,s,o,a,r){return F`<label class="range">${t}
      <span class="pair">
        <input type="range" min=${i} max=${s} step=${o} .value=${String(e)}
          @input=${t=>r(Number(t.target.value))} />
        <input type="number" class="small" min=${i} max=${s} step=${o} .value=${String(e)}
          @change=${t=>r(Number(t.target.value))} />
        <span class="muted">${a}</span>
      </span>
    </label>`}_renderSettings(t,e){const i="string"==typeof e.background?e.background:"default",s=e.background_image?"picture":e.background_gradient?"gradient":"default"===i||"transparent"===i?i:"custom";return F`
      <div class="section">
        <label>Name <input type="text" .value=${e.name??""}
          @change=${e=>this._patchLayer(t,{name:e.target.value||void 0})} /></label>
        ${e.group?F`<label>Group <input type="text" .value=${e.group} @change=${t=>{const i=t.target.value.trim(),s=e.group;this._setLayers(this._layers.map(t=>t.group===s?ce({...t,group:i||void 0}):t))}} /></label>`:K}
      </div>
      <div class="section grid2">
        ${this._lengthField(t,e,"x","X")}
        ${this._lengthField(t,e,"y","Y")}
        ${this._lengthField(t,e,"width","Width")}
        ${this._lengthField(t,e,"height","Height")}
      </div>
      <div class="section">
        ${ie(e.rotation)?this._bindingEditor(t,"rotation","Rotation",e.rotation):F`<div class="with-link">${this._range("Rotation",Number(e.rotation??0),-180,180,1,"°",e=>this._patchLayer(t,{rotation:e||void 0}))}${this._linkBtn(t,"rotation")}</div>`}
        ${ie(e.opacity)?this._bindingEditor(t,"opacity","Opacity",e.opacity):F`<div class="with-link">${this._range("Opacity",Number(e.opacity??1),0,1,.01,"",e=>this._patchLayer(t,{opacity:1===e?void 0:e}))}${this._linkBtn(t,"opacity")}</div>`}
      </div>
      <div class="section">
        ${ie(e.background)?this._bindingEditor(t,"background","Background",e.background):F`
        <div class="with-link"><div><label>Background
          <select @change=${e=>{const i=e.target.value,s={background_gradient:void 0,background_image:void 0};"gradient"===i?this._patchLayer(t,{...s,background:void 0,background_gradient:{type:"linear",angle:180,colors:["#3b6ee8","#141e30"]}}):"picture"===i?this._patchLayer(t,{...s,background:void 0,background_image:{url:"",fit:"cover"}}):this._patchLayer(t,{...s,background:"custom"===i?"rgba(0,0,0,0.3)":"default"===i?void 0:i})}}>
            ${[["default","Card default"],["transparent","Transparent"],["custom","Colour"],["gradient","Gradient"],["picture","Picture"]].map(([t,e])=>F`<option value=${t} ?selected=${s===t}>${e}</option>`)}
          </select>
        </label>
        ${"gradient"===s&&e.background_gradient?this._gradientEditor(e.background_gradient,e=>this._patchLayer(t,{background_gradient:e})):K}
        ${"picture"===s&&e.background_image?F`<label>Picture URL <input type="text" .value=${e.background_image.url} placeholder="/local/photo.jpg or https://…"
                @change=${i=>this._patchLayer(t,{background_image:{...e.background_image,url:i.target.value.trim()}})} /></label>
              <div class="grid2">
                <label>Fit <select @change=${i=>this._patchLayer(t,{background_image:{...e.background_image,fit:i.target.value}})}>
                  ${[["cover","Fill (crop)"],["contain","Fit inside"],["stretch","Stretch"],["tile","Tile"]].map(([t,i])=>F`<option value=${t} ?selected=${(e.background_image.fit??"cover")===t}>${i}</option>`)}
                </select></label>
                <label>Position <select @change=${i=>this._patchLayer(t,{background_image:{...e.background_image,position:i.target.value}})}>
                  ${["center","top","bottom","left","right","top left","top right","bottom left","bottom right"].map(t=>F`<option value=${t} ?selected=${(e.background_image.position??"center")===t}>${t}</option>`)}
                </select></label>
              </div>`:K}
        ${"custom"===s?F`<label>Colour <span class="pair">
              <input type="color" .value=${/^#[0-9a-f]{6}$/i.test(i)?i:"#000000"}
                @input=${e=>this._patchLayer(t,{background:e.target.value})} />
              <input type="text" .value=${i} @change=${e=>this._patchLayer(t,{background:e.target.value})} />
            </span></label>`:K}</div>
        ${this._linkBtn(t,"background")}</div>`}
      </div>
      <div class="section">
        ${ie(e.color)?this._bindingEditor(t,"color","Text and icon colour",e.color):F`<div class="with-link">${this._colorField("Text and icon colour",e.color,e=>this._patchLayer(t,{color:e}))}${this._linkBtn(t,"color")}</div>`}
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
        <summary>Visibility conditions ${e.visibility?.length?F`<span class="badge">${e.visibility.length}</span>`:K}</summary>
        <div class="muted">The layer shows only when all of these pass.</div>
        ${this._conditionsEditor(e.visibility??[],e=>this._patchLayer(t,{visibility:e.length?e:void 0}))}
      </details>
      <details class="section" ?open=${!!e.overrides?.length}>
        <summary>Conditional overrides ${e.overrides?.length?F`<span class="badge">${e.overrides.length}</span>`:K}</summary>
        <div class="muted">When a rule's conditions pass, its settings replace the ones above. For each setting the first matching rule wins.</div>
        ${(e.overrides??[]).map((i,s)=>this._renderOverride(t,e,i,s))}
        <button @click=${()=>this._patchLayer(t,{overrides:[...e.overrides??[],{conditions:[],set:{opacity:.5}}]})}>+ Add override</button>
      </details>
      <details class="section">
        <summary>Advanced</summary>
        <label>Extra CSS <input type="text" placeholder="e.g. mix-blend-mode: screen" .value=${e.css??""}
          @change=${e=>this._patchLayer(t,{css:e.target.value||void 0})} /></label>
      </details>
    `}_renderOverride(t,e,i,s){const o=o=>{const a=[...e.overrides??[]];null===o?a.splice(s,1):a[s]={...i,...o},this._patchLayer(t,{overrides:a.length?a:void 0})};return F`<div class="override">
      <div class="override-head">
        <strong>Rule ${s+1}</strong>
        <button class="danger" @click=${()=>o(null)}>Remove</button>
      </div>
      <div class="muted">When</div>
      ${this._conditionsEditor(i.conditions??[],t=>o({conditions:t}))}
      <div class="muted">Set (YAML), e.g. opacity, blur, rotation, x, background</div>
      ${this._yaml(i.set??{},t=>o({set:t??{}}))}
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
        @GUImode-changed=${de}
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
          ></hui-card-picker>`:K}
    `}}he.properties={hass:{attribute:!1},lovelace:{attribute:!1},workspace:{type:Boolean,reflect:!0},_config:{state:!0},_selected:{state:!0},_multi:{state:!0},_note:{state:!0},_addMenu:{state:!0},_panel:{state:!0},_haReady:{state:!0},_pickerReady:{state:!0},_dashWidth:{state:!0},_widthMode:{state:!0},_customWidth:{state:!0},_measured:{state:!0},_fxMenu:{state:!0},_fxOpen:{state:!0}},he.STYLE_KEYS=["opacity","background","background_gradient","background_image","color","tint","effects","shadow","blur","backdrop_blur","blend_mode","radius","mask","transition","animation"],he.styles=a`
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
  `,customElements.get("layer-card-editor")||customElements.define("layer-card-editor",he);const pe=["nw","n","ne","e","se","s","sw","w"];class ue extends dt{constructor(){super(...arguments),this.layers=[],this.rects=[],this.W=0,this.H=0,this.scale=1,this.selected=-1,this.multi=[],this.grid=0,this.rulers=!1,this._guides={x:[],y:[]},this._move=t=>{const e=this._drag;if(!e||t.pointerId!==e.pointerId)return;const i=this.scale||1,s=(t.clientX-e.startX)/i,o=(t.clientY-e.startY)/i,a=e.rect,r=e.layer,{W:n,H:l}=this,d={},c=12;if("move"===e.mode){let c=a.left+s,h=a.top+o;const p=t.ctrlKey||t.metaKey;if(this.grid>0&&!p){const t=this.grid;c=Math.round(c/t)*t,h=Math.round(h/t)*t,this._guides={x:[],y:[]}}else if(p)this._guides={x:[],y:[]};else{const t=[0,n/2,n],s=[0,l/2,l],o=new Set([e.index,...e.others.map(t=>t.index)]);this.rects.forEach((e,i)=>{!o.has(i)&&e.width&&(t.push(e.left,e.left+e.width/2,e.left+e.width),s.push(e.top,e.top+e.height/2,e.top+e.height))});const r=function(t,e,i,s){const o=(t,e)=>{let i,o=0,a=s+1;for(const s of t)for(const t of e){const e=Math.abs(t-s);e<a&&(a=e,o=t-s,i=t)}return a<=s?{delta:o,guide:i}:{delta:0,guide:void 0}},a=o([t.left,t.left+t.width/2,t.left+t.width],e),r=o([t.top,t.top+t.height/2,t.top+t.height],i);return{left:t.left+a.delta,top:t.top+r.delta,guidesX:void 0===a.guide?[]:[a.guide],guidesY:void 0===r.guide?[]:[r.guide]}}({left:c,top:h,width:a.width,height:a.height},t,s,6/i);c=r.left,h=r.top,this._guides={x:r.guidesX,y:r.guidesY}}d.x=Ht(c,n,r.x),d.y=Ht(h,l,r.y),this._readout={left:c,top:h+a.height,text:`x ${Math.round(c)}  y ${Math.round(h)} px`};const u=c-a.left,g=h-a.top,f=e.others.map(t=>({index:t.index,patch:this._strip(t.index,{x:Ht(t.rect.left+u,n,t.layer.x),y:Ht(t.rect.top+g,l,t.layer.y)})}));return void this._emit("lc-patch",{index:e.index,patch:d,commit:!1,more:f})}if("rotate"===e.mode){const e=this.renderRoot.querySelector(".overlay").getBoundingClientRect(),s=e.left+(a.left+a.width/2)*i,o=e.top+(a.top+a.height/2)*i;d.rotation=function(t,e,i,s,o){let a=180*Math.atan2(s-e,i-t)/Math.PI+90;return a>180&&(a-=360),o&&(a=Math.round(a/o)*o),Math.round(a)}(s,o,t.clientX,t.clientY,t.shiftKey?15:void 0),this._readout={left:a.left,top:a.top+a.height,text:`${Math.round(Number(d.rotation))}°`}}else{let{left:i,top:h,width:p,height:u}=a;const g=Number(r.rotation??0)*Math.PI/180,f=Math.cos(g),m=Math.sin(g),v=g?s*f+o*m:s,_=g?-s*m+o*f:o;if(e.mode.includes("e")&&(p=Math.max(c,a.width+v)),e.mode.includes("s")&&(u=Math.max(c,a.height+_)),e.mode.includes("w")&&(p=Math.max(c,a.width-v),i=a.left+a.width-p),e.mode.includes("n")&&(u=Math.max(c,a.height-_),h=a.top+a.height-u),t.altKey&&(e.mode.includes("e")&&(p=Math.max(c,a.width+2*v)),e.mode.includes("w")&&(p=Math.max(c,a.width-2*v)),e.mode.includes("s")&&(u=Math.max(c,a.height+2*_)),e.mode.includes("n")&&(u=Math.max(c,a.height-2*_))),this.grid>0&&!t.ctrlKey&&!t.metaKey&&!t.altKey&&!t.shiftKey&&!g){const t=this.grid,s=e=>Math.round(e/t)*t;if(e.mode.includes("e")&&(p=Math.max(c,s(i+p)-i)),e.mode.includes("s")&&(u=Math.max(c,s(h+u)-h)),e.mode.includes("w")){const t=a.left+a.width;i=s(i),p=Math.max(c,t-i)}if(e.mode.includes("n")){const t=a.top+a.height;h=s(h),u=Math.max(c,t-h)}}if(t.shiftKey&&2===e.mode.length&&a.height>0){const t=a.width/a.height;p/u>t?p=u*t:u=p/t,e.mode.includes("w")&&(i=a.left+a.width-p),e.mode.includes("n")&&(h=a.top+a.height-u)}if(t.altKey&&(i=a.left+(a.width-p)/2,h=a.top+(a.height-u)/2),g){const t=i+p/2-(a.left+a.width/2),e=h+u/2-(a.top+a.height/2);i=a.left+a.width/2+t*f-e*m-p/2,h=a.top+a.height/2+t*m+e*f-u/2}if(this._readout={left:i,top:h+u,text:`${Math.round(p)} × ${Math.round(u)} px`},i!==a.left&&(d.x=Ht(i,n,r.x)),h!==a.top&&(d.y=Ht(h,l,r.y)),p!==a.width&&(d.width=Ht(p,n,r.width??"100%")),u!==a.height){const t=Rt(r.height,"auto");d.height=Ht(u,l,r.height,"auto"===t?"px":t)}}this._emit("lc-patch",{index:e.index,patch:d,commit:!1})},this._up=t=>{const e=this._drag;e&&t.pointerId===e.pointerId&&(this._drag=void 0,this._guides={x:[],y:[]},this._readout=void 0,this._emit("lc-patch",{index:e.index,patch:{},commit:!0,more:e.others.map(t=>({index:t.index,patch:{}}))}))},this._key=t=>{const e=this.selected,i=this.layers[e];if(!i||i.locked)return;const s=t.shiftKey?10:1,o=(t,e)=>{if("px"===Rt(t))return`${Math.round(parseFloat(String(t))+e)}px`;const i="number"==typeof t?t:parseFloat(String(t??0))||0,s=Number((i+e).toFixed(1));return"string"==typeof t?`${s}%`:s},a={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[t.key];if(!a)return;t.preventDefault(),t.stopPropagation();const r=t=>a[0]?{x:o(t.x,a[0]*s)}:{y:o(t.y,a[1]*s)},n=this.multi.filter(t=>t!==e&&this.layers[t]&&!this.layers[t].locked).map(t=>({index:t,patch:this._strip(t,r(this.layers[t]))}));this._emit("lc-patch",{index:e,patch:r(i),commit:!0,more:n})}}_emit(t,e){if("lc-patch"===t){const t=e,i=this.layers[t.index]?._bound;if(i?.length){const s={...t.patch};for(const t of i)delete s[t];e={...t,patch:s}}}this.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}_select(t){t!==this.selected&&(this.selected=t,this._emit("lc-select",t))}_setMulti(t){const e=t.length>1?[...new Set(t)].sort((t,e)=>t-e):[];JSON.stringify(e)!==JSON.stringify(this.multi)&&(this.multi=e,this._emit("lc-multi",e))}_start(t,e,i){if(t.stopPropagation(),t.preventDefault(),"move"===i&&(t.shiftKey||t.ctrlKey||t.metaKey)){const t=this.multi.length?this.multi:this.selected>=0?[this.selected]:[],i=t.includes(e)?t.filter(t=>t!==e):[...t,e];return this._setMulti(i),void this._select(i.includes(e)?e:i[i.length-1]??-1)}if("move"===i&&!this.multi.includes(e)){const i=this.layers[e]?.group;this._setMulti(i&&!t.altKey?this.layers.flatMap((t,e)=>t.group===i?[e]:[]):[])}this._select(e),this.renderRoot.querySelector(".overlay")?.focus();const s=this.layers[e];if(!s||s.locked)return;this.renderRoot.querySelector(".overlay").setPointerCapture(t.pointerId);const o="move"===i?this.multi.filter(t=>t!==e&&this.layers[t]&&!this.layers[t].locked&&this.rects[t]?.width).map(t=>({index:t,rect:{...this.rects[t]},layer:{...this.layers[t]}})):[];this._drag={index:e,mode:i,startX:t.clientX,startY:t.clientY,rect:{...this.rects[e]},layer:{...s},pointerId:t.pointerId,others:o}}_strip(t,e){const i=this.layers[t]?._bound;if(!i?.length)return e;const s={...e};for(const t of i)delete s[t];return s}_renderRulers(){const t=this.scale||1,e=[10,25,50,100,200,250,500].find(e=>e*t>=45)??1e3,i=[];for(let t=0;t<=this.W;t+=e)i.push(t);const s=[];for(let t=0;t<=this.H;t+=e)s.push(t);const o=this.rects[this.selected];return F`<div class="ruler top">
        ${i.map(t=>F`<span class="tick" style="left:${t}px"><i>${t}</i></span>`)}
        ${o?F`<span class="mark" style="left:${o.left}px;width:${o.width}px"></span>`:K}
      </div>
      <div class="ruler left">
        ${s.map(t=>F`<span class="tick" style="top:${t}px"><i>${t}</i></span>`)}
        ${o?F`<span class="mark" style="top:${o.top}px;height:${o.height}px"></span>`:K}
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
      ${this.layers.map((t,e)=>{const i=this.rects[e];if(!i||!i.width)return K;const s=e===this.selected;return F`<div
          class="box ${s?"selected":""} ${this.multi.includes(e)?"multi":""} ${t.locked?"locked":""}"
          style="left:${i.left}px;top:${i.top}px;width:${i.width}px;height:${i.height}px;z-index:${e+1};transform:rotate(${Number(t.rotation??0)}deg)"
          title=${t.name??t.card?.type??t.shape?.type}
          @pointerdown=${t=>this._start(t,e,"move")}
        >
          ${s&&!t.locked?F`${pe.map(t=>F`<span class="handle ${t}" @pointerdown=${i=>this._start(i,e,t)}></span>`)}${t._bound?.includes("rotation")?K:F`<span class="rotate" @pointerdown=${t=>this._start(t,e,"rotate")}></span>`}`:K}
          ${s?F`<span class="tag">${t.name??t.card?.type??t.shape?.type}</span>`:K}
        </div>`})}
      ${this.grid>0?F`<div class="grid" style="background-size:${this.grid}px ${this.grid}px"></div>`:K}
      ${this.rulers?this._renderRulers():K}
      ${this._readout?F`<div class="readout" style="left:${this._readout.left}px;top:${this._readout.top}px">${this._readout.text}</div>`:K}
      ${this._guides.x.map(t=>F`<div class="guide v" style="left:${t}px"></div>`)}
      ${this._guides.y.map(t=>F`<div class="guide h" style="top:${t}px"></div>`)}
    </div>`}}ue.properties={layers:{attribute:!1},rects:{attribute:!1},W:{type:Number},H:{type:Number},scale:{type:Number},selected:{type:Number},multi:{attribute:!1},grid:{type:Number},rulers:{type:Boolean},_readout:{state:!0},_guides:{state:!0}},ue.styles=a`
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
  `,customElements.get("layer-card-overlay")||customElements.define("layer-card-overlay",ue);const ge="0.19.0";function fe(t){if(!t||"object"!=typeof t)throw new Error("Invalid configuration");const e=t;if(!Array.isArray(e.layers))throw new Error("layer-card needs a `layers` list");return e.layers.forEach((t,e)=>{if(!t||"object"!=typeof t)throw new Error(`Layer ${e+1} is not an object`);if(t.shape){if("object"!=typeof t.shape||!t.shape.type)throw new Error(`Layer ${e+1}: \`shape\` needs a \`type\``)}else if(!t.card||"object"!=typeof t.card||!t.card.type)throw new Error(`Layer ${e+1}${t.name?` (${t.name})`:""} needs a \`card\` with a \`type\`, or a \`shape\``);if(t.overrides&&!Array.isArray(t.overrides))throw new Error(`Layer ${e+1}: \`overrides\` must be a list`);if(t.visibility&&!Array.isArray(t.visibility))throw new Error(`Layer ${e+1}: \`visibility\` must be a list`)}),Qt(e.aspect_ratio),Zt(e.height),e}let me=0;class ve extends dt{constructor(){super(...arguments),this.preview=!1,this.expanded=!1,this._views=[],this._viewKey="",this._slots=[],this._media=[],this._matcher=t=>window.matchMedia(t).matches,this._editing=!1,this._inEditor=!1,this._selected=-1,this._multi=[],this._rects=[],this._scale=1,this._canvasH=0,this._layoutW=0,this._offsetX=0,this._expandBaseW=0,this._offsetY=0,this._zoom=0,this._panX=0,this._panY=0,this._fit=1,this._fxPrefix="lc-fx"+ ++me,this._configJson="",this._onBusSelect=t=>{this._editing&&(this._selected=t.detail)},this._onBusMulti=t=>{this._editing&&(this._multi=t.detail??[])},this._onOverlayMulti=t=>{t.stopPropagation();const e=t.detail;this._multi=e,Pt().multi=e,Ot("multi",e)},this._onBusState=()=>{if(this.expanded){const t=Pt();if(0===t.active)return void Ft?.close();if(t.configJson&&t.configJson!==this._configJson)try{this.setConfig(JSON.parse(t.configJson))}catch{}}this._checkEditing(),this._editing&&(this._measureEdit(),this.requestUpdate())},this._layout=()=>{const t=this._config;if(!t)return;const e=this.clientWidth;let i=0,s=1,o=0,a=0;if(this.expanded){const r=this.clientHeight||this._availHeight(),n=48,l=!!(t.design&&t.design.width>0&&t.design.height>0);i=l?t.design.width:this._wantedWidth()||this._expandBaseW||Pt().canvas.width||e-2*n,this._expandBaseW||(this._expandBaseW=i);const d=l?t.design.height:this._canvasH;let c=Math.min((e-2*n)/i,d>0?(r-2*n)/d:1/0);(!isFinite(c)||c<=0)&&(c=1),this._fit=c,s=this._zoom>0?this._zoom:c,o=(e-i*s)/2+this._panX,a=(r-d*s)/2+this._panY}else if(t.design&&t.design.width>0&&t.design.height>0)i=t.design.width,s=function(t,e,i,s="width"){if(t.width<=0||t.height<=0||e<=0)return 1;const o=e/t.width;return"screen"===s&&i>0?Math.min(o,i/t.height):o}(t.design,e,this._availHeight(),t.fit??"width"),o=Math.max(0,(e-t.design.width*s)/2);else if(this._inEditor){const t=this._wantedWidth();t&&e&&(i=t,s=Math.min(1,e/t))}i!==this._layoutW&&(this._layoutW=i),Math.abs(s-this._scale)>5e-4&&(this._scale=s),Math.abs(o-this._offsetX)>.5&&(this._offsetX=o),Math.abs(a-this._offsetY)>.5&&(this._offsetY=a),this.expanded&&Math.abs(s-this._lastZoomSent)>5e-4&&(this._lastZoomSent=s,this.dispatchEvent(new CustomEvent("lc-zoom",{detail:{scale:s,fit:0===this._zoom}})));const r=this.renderRoot?.querySelector(".canvas");r&&r.clientHeight!==this._canvasH&&(this._canvasH=r.clientHeight)},this._lastZoomSent=0,this._onOverlayPatch=t=>{t.stopPropagation();const e=t.detail;if(!this._config)return;const i=[{index:e.index,patch:e.patch},...e.more??[]].filter(t=>Object.keys(t.patch).length&&this._config.layers[t.index]);if(i.length){const t=[...this._config.layers];for(const e of i)t[e.index]={...t[e.index],...e.patch};this._config={...this._config,layers:t},this._configJson=JSON.stringify(this._config),Pt().configJson=this._configJson,this._recompute(!0)}Ot("patch",e)},this._onOverlaySelect=t=>{t.stopPropagation();const e=t.detail;this._selected=e,Pt().selected=e,Ot("select",e)},this._size={w:0,h:0},this._editMode=!1,this._checkEditMode=()=>{const t=!this.preview&&new URLSearchParams(window.location.search).has("edit");t!==this._editMode&&(this._editMode=t)},this._scaleRo=new ResizeObserver(t=>{for(const e of t){const t=e.target,i=t.firstElementChild,s=Number(t.dataset.bw),o=Number(t.dataset.bh);i&&s&&o&&(i.style.transform=`scale(${t.clientWidth/s}, ${t.clientHeight/o})`)}})}static getConfigElement(){return document.createElement("layer-card-editor")}static getStubConfig(){return{aspect_ratio:"16:9",layers:[{name:"Background",card:{type:"markdown",content:" "},x:0,y:0,width:100,height:100},{name:"Clock",card:{type:"clock"},x:5,y:10,width:40,height:"auto",background:"transparent",shadow:{x:0,y:4,blur:12,color:"rgba(0,0,0,0.4)"}}]}}setConfig(t){const e=fe(t);this._config=e,this._configJson=JSON.stringify(e),this._deps=this._collectDeps(e),this._checkEditing(),this._syncSlots(),this._listenMedia(),this._recompute(!0)}set hass(t){const e=this._hass;this._hass=t,this._inEditor&&!this.expanded&&Ft?.open&&function(t){t&&(jt&&(jt.hass=t),It&&(It.hass=t))}(t),this._slots.forEach((e,i)=>{e.el&&!1!==this._views[i]?.visible&&(e.el.hass=t)}),this._depsChanged(e,t)&&this._recompute(!1)}get configJson(){return this._configJson}_collectDeps(t){const e=new Set;for(const i of t.layers){if(!zt(i.visibility,e))return;for(const t of i.overrides??[]){if(!zt(t.conditions,e))return;for(const i of Object.values(t.set??{}))ie(i)&&e.add(i.entity)}for(const t of te){const s=i[t];ie(s)&&e.add(s.entity)}}return[...e]}_depsChanged(t,e){if(!t||!this._deps||t.user!==e.user)return!0;for(const i of this._deps)if(t.states[i]!==e.states[i])return!0;return!1}get hass(){return this._hass}getCardSize(){const t=this._config?.height;return"string"==typeof t&&t.endsWith("px")?Math.max(1,Math.ceil(parseFloat(t)/50)):6}getGridOptions(){return{columns:12,rows:"auto",min_columns:3}}connectedCallback(){super.connectedCallback(),window.addEventListener("resize",this._layout),this._hostRo||(this._hostRo=new ResizeObserver(()=>this._layout()),this._hostRo.observe(this)),this._checkEditMode(),window.addEventListener("location-changed",this._checkEditMode),window.addEventListener("popstate",this._checkEditMode),this._listenMedia();const t=Pt();this.preview||t.cards.add(this),t.addEventListener("select",this._onBusSelect),t.addEventListener("multi",this._onBusMulti),t.addEventListener("state",this._onBusState),this._checkEditing()}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("resize",this._layout),this._hostRo?.disconnect(),this._hostRo=void 0,window.removeEventListener("location-changed",this._checkEditMode),window.removeEventListener("popstate",this._checkEditMode),this._sizeRo?.disconnect(),this._sizeRo=void 0,this._unlistenMedia();const t=Pt();t.cards.delete(this),t.removeEventListener("select",this._onBusSelect),t.removeEventListener("multi",this._onBusMulti),t.removeEventListener("state",this._onBusState),this._stopEditTimer(),this._pageDefs?.remove(),this._pageDefs=void 0}_checkEditing(){const t=Pt(),e=!!this.preview&&t.active>0&&!!this._config&&t.configJson===this._configJson;e!==this._inEditor&&(this._inEditor=e,this._layout());const i=e&&this.expanded;i!==this._editing&&(this._editing=i,i?(this._selected=t.selected,this._multi=t.multi,this._editTimer=window.setInterval(()=>this._measureEdit(),1e3)):this._stopEditTimer(),this._layout())}_stopEditTimer(){this._editTimer&&window.clearInterval(this._editTimer),this._editTimer=void 0}_wantedWidth(){const t=Pt();return"custom"===t.widthMode?Math.max(100,t.customWidth):"auto"===t.widthMode?t.dashWidth:0}_availHeight(){const t=parseFloat(getComputedStyle(this).getPropertyValue("--header-height"))||56;return window.innerHeight-t-16}zoomTo(t,e,i){if(!this.expanded)return;if(t<=0)return this._zoom=0,this._panX=0,this._panY=0,void this._layout();t=Math.min(32,Math.max(.05,t));const s=this._scale||1,o=this.clientWidth,a=this.clientHeight,r=e??o/2,n=i??a/2,l=(r-this._offsetX)/s,d=(n-this._offsetY)/s,c=this._config?.design?.height||this._canvasH;this._zoom=t,this._panX=r-l*t-(o-this._layoutW*t)/2,this._panY=n-d*t-(a-c*t)/2,this._layout()}zoomBy(t,e,i){this.zoomTo((this._scale||1)*t,e,i)}panBy(t,e){this.expanded&&(0===this._zoom&&(this._zoom=this._scale),this._panX+=t,this._panY+=e,this._layout())}get zoom(){return this._scale}get fitZoom(){return this._fit}_measureEdit(){if(!this._editing)return;const t=this.renderRoot?.querySelector(".canvas");if(!t)return;this._layout();const e=(this._config?.layers??[]).map((t,e)=>{const i=this.renderRoot?.querySelector(`.layer[data-layer="${e}"]`);return i&&"none"!==i.style.display?{left:i.offsetLeft,top:i.offsetTop,width:i.offsetWidth,height:i.offsetHeight}:{left:0,top:0,width:0,height:0}});JSON.stringify(e)!==JSON.stringify(this._rects)&&(this._rects=e);const i=Pt(),s={width:t.clientWidth,height:t.clientHeight};JSON.stringify(i.rects)===JSON.stringify(e)&&JSON.stringify(i.canvas)===JSON.stringify(s)||(i.rects=e,i.canvas=s,Ot("measured"))}_overlayLayers(){return(this._config?.layers??[]).map((t,e)=>{const i=te.filter(e=>ie(t[e]));if(!i.length)return t;const s=this._views[e]?.settings??{},o={...t,_bound:i};for(const t of i)o[t]=s[t];return o})}_recompute(t){if(!this._config)return;const e=this._hass??{states:{}};let i;try{i=this._config.layers.map((t,i)=>re(t,i,e,this._matcher,this._fxPrefix))}catch(t){return this._error=t.message,void this.requestUpdate()}this._error=void 0;const s=JSON.stringify(i.map(t=>[t.visible,t.style,t.effects]));(t||s!==this._viewKey)&&(this._viewKey=s,this._hass&&i.forEach((e,i)=>{const s=this._slots[i]?.el;e.visible&&s&&(t||!1===this._views[i]?.visible)&&(s.hass=this._hass)}),this._views=i)}_getHelpers(){return this._helpers||(this._helpers=window.loadCardHelpers?window.loadCardHelpers():Promise.reject(new Error("Home Assistant card helpers are not available"))),this._helpers}_syncSlots(){const t=this._config?.layers??[],e=new Map;for(const t of this._slots){const i=e.get(t.key)??[];i.push(t),e.set(t.key,i)}this._slots=t.map(t=>{if(t.shape)return{key:"shape"};const i=JSON.stringify(t.card),s=e.get(i)?.shift();if(s)return s;const o={key:i};return this._createChild(o,t),o})}async _createChild(t,e){try{const i=(await this._getHelpers()).createCardElement(e.card);this._hass&&(i.hass=this._hass),this.preview&&(i.preview=!0),i.addEventListener("ll-rebuild",i=>{i.stopPropagation(),this._createChild(t,e)},{once:!0}),t.el=i}catch(i){const s=document.createElement("div");s.className="child-error",s.textContent=`Layer "${e.name??e.card?.type}": ${i.message}`,t.el=s}this.requestUpdate()}_listenMedia(){if(this._unlistenMedia(),!this._config||!this.isConnected||"function"!=typeof window.matchMedia)return;const t=new Set;let e=!1;for(const i of this._config.layers){Lt(i.visibility,t),e||=Nt(i.visibility);for(const s of i.overrides??[])Lt(s.conditions,t),e||=Nt(s.conditions)}e&&(this._clockTimer=window.setInterval(()=>this._recompute(!1),3e4));for(const e of t){const t=window.matchMedia(e),i=()=>this._recompute(!1);t.addEventListener("change",i),this._media.push({mql:t,fn:i})}}_unlistenMedia(){for(const{mql:t,fn:e}of this._media)t.removeEventListener("change",e);this._media=[],this._clockTimer&&window.clearInterval(this._clockTimer),this._clockTimer=void 0}_syncPageDefs(){const t=this.isConnected&&this._views.some(t=>t.effects.some(t=>!1!==t.enabled&&bt(t)));if(!t)return this._pageDefs?.remove(),void(this._pageDefs=void 0);this._pageDefs||(this._pageDefs=document.createElementNS("http://www.w3.org/2000/svg","svg"),this._pageDefs.setAttribute("aria-hidden","true"),this._pageDefs.setAttribute("width","0"),this._pageDefs.setAttribute("height","0"),this._pageDefs.style.cssText="position:absolute;width:0;height:0;overflow:hidden",document.body.appendChild(this._pageDefs)),nt(j`${this._views.map((t,e)=>t.effects.map((t,i)=>!1!==t.enabled?$t(t,`${this._fxPrefix}-${e}-${i}`)??K:K))}`,this._pageDefs)}updated(t){if(this.renderRoot?.querySelectorAll(".scale-locked").forEach(t=>this._scaleRo.observe(t)),this._syncPageDefs(),!this._sizeRo){const t=this.renderRoot?.querySelector(".canvas");t&&(this._sizeRo=new ResizeObserver(([t])=>{const e=Math.round(t.contentRect.width),i=Math.round(t.contentRect.height);e===this._size.w&&i===this._size.h||(this._size={w:e,h:i})}),this._sizeRo.observe(t))}if(t.has("preview")){this.preview?Pt().cards.delete(this):this.isConnected&&Pt().cards.add(this);for(const t of this._slots)t.el&&(t.el.preview=this.preview);this._checkEditing()}this._editing?requestAnimationFrame(()=>this._measureEdit()):requestAnimationFrame(()=>this._layout())}render(){if(!this._config)return K;if(this._error)return F`<ha-card><div class="config-error">${this._error}</div></ha-card>`;const t=this._config,e=Qt(t.aspect_ratio),i=Zt(t.height),s=t.design&&t.design.width>0&&t.design.height>0?`height: ${t.design.height}px`:i&&"auto"!==i?`height: ${i}`:`aspect-ratio: ${e??"16 / 9"}`,o=t.background,a="transparent"===o||"none"===o?"--ha-card-background: transparent; --card-background-color: transparent; --ha-card-box-shadow: none; --ha-card-border-width: 0":o&&"default"!==o?`--ha-card-background: ${o}`:"",r=this._layoutW>0,n=this.expanded,l=r?`width:${this._layoutW}px;transform:scale(${this._scale});${n?"":`margin-left:${this._offsetX}px;`}--inv:${1/(this._scale||1)}`:"";let d=r&&this._canvasH?`; height:${Math.ceil(this._canvasH*this._scale)}px`:"";n&&r&&(d+=`; width:${this._layoutW*this._scale}px; position:absolute; left:${this._offsetX}px; top:${this._offsetY}px`);const c=t.design&&t.design.width>0&&t.design.height>0?t.design:void 0;return F`
      <ha-card style=${a+d} class="${this._editing?"editing":""} ${this._inEditor?"in-editor":""} ${n?"workspace":""}">
        <div class="scaler ${r?"scaled":""}" style=${l}>
        <div class="canvas" style=${s}>
          ${this._views.some(t=>t.effects.some(t=>!1!==t.enabled&&bt(t)))?F`<svg class="defs" width="0" height="0" aria-hidden="true">
                ${this._views.map((t,e)=>t.effects.map((t,i)=>!1!==t.enabled?$t(t,`${this._fxPrefix}-${e}-${i}`)??K:K))}
              </svg>`:K}
          ${this._views.map((e,i)=>{const s=t.layers[i]?.lock_scale,o=t.layers[i]?.shape?Xt(t.layers[i].shape):this._slots[i]?.el??K;return s&&s.width>0&&s.height>0?F`<div class="layer fill scale-locked" data-layer=${i} data-bw=${s.width} data-bh=${s.height}
                    style=${e.style.replace(/(^|; )height: auto/,"$1height: "+s.height+"px")}
                  ><div class="scale-box" style="width:${s.width}px;height:${s.height}px">${o}</div></div>`:F`<div class="layer ${e.autoHeight?"auto-height":"fill"}" data-layer=${i} style=${e.style}>${o}</div>`})}
          ${this._inEditor&&c?F`<div class="frame"><span class="frame-label">${c.width} × ${c.height} px</span></div>`:K}
          ${this._editMode&&this._size.w?F`<div class="size-label">${this._size.w} × ${this._size.h} px</div>`:K}
        </div>
        ${this._editing?F`<layer-card-overlay
              .layers=${this._overlayLayers()}
              .rects=${this._rects}
              .W=${this._rects.length?this.renderRoot?.querySelector(".canvas")?.clientWidth??0:0}
              .H=${this._canvasH}
              .scale=${this._scale}
              .selected=${this._selected}
              .multi=${this._multi}
              .grid=${Pt().grid}
              .rulers=${Pt().rulers}
              @lc-multi=${this._onOverlayMulti}
              @lc-patch=${this._onOverlayPatch}
              @lc-select=${this._onOverlaySelect}
            ></layer-card-overlay>`:K}
        </div>
      </ha-card>
    `}}ve.properties={preview:{type:Boolean,reflect:!0},expanded:{type:Boolean,reflect:!0},_config:{state:!0},_views:{state:!0},_size:{state:!0},_editMode:{state:!0},_editing:{state:!0},_inEditor:{state:!0},_selected:{state:!0},_multi:{state:!0},_rects:{state:!0},_scale:{state:!0},_canvasH:{state:!0},_offsetX:{state:!0},_offsetY:{state:!0}},ve.styles=a`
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
    /* In Home Assistant's small preview the canvas clips like the dashboard; the workspace shows the pasteboard. */
    ha-card.in-editor:not(.workspace) .canvas {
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
    .layer.fill > * {
      display: block;
      width: 100%;
      height: 100%;
      --ha-card-height: 100%;
    }
    .layer > .shape {
      display: block;
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      box-sizing: border-box;
    }
    .layer.scale-locked > .scale-box {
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
  `,customElements.get("layer-card")||(customElements.define("layer-card",ve),window.customCards=window.customCards??[],window.customCards.push({type:"layer-card",name:"Layer Card",description:"Stack cards on top of each other as layers, with opacity, shadow, blur, rotation and conditions.",preview:!0,documentationURL:"https://github.com/wayj84/layer-card"}),console.info(`%c LAYER-CARD %c ${ge} `,"color: white; background: #3b6ee8; font-weight: 700","color: #3b6ee8"));export{ge as CARD_VERSION,ve as LayerCard,fe as validateConfig};
