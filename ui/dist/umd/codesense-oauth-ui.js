(function (global, factory) {
    typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports) :
    typeof define === 'function' && define.amd ? define(['exports'], factory) :
    (global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory(global.CodesenseOAuthUI = {}));
})(this, (function (exports) { 'use strict';

    /******************************************************************************
    Copyright (c) Microsoft Corporation.

    Permission to use, copy, modify, and/or distribute this software for any
    purpose with or without fee is hereby granted.

    THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
    REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
    AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
    INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
    LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
    OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
    PERFORMANCE OF THIS SOFTWARE.
    ***************************************************************************** */
    /* global Reflect, Promise, SuppressedError, Symbol, Iterator */


    function __decorate(decorators, target, key, desc) {
        var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
        if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
        else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
        return c > 3 && r && Object.defineProperty(target, key, r), r;
    }

    function __classPrivateFieldGet(receiver, state, kind, f) {
        if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
        if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
        return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
    }

    function __classPrivateFieldSet(receiver, state, value, kind, f) {
        if (kind === "m") throw new TypeError("Private method is not writable");
        if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
        if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
        return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
    }

    typeof SuppressedError === "function" ? SuppressedError : function (error, suppressed, message) {
        var e = new Error(message);
        return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
    };

    /**
     * @license
     * Copyright 2019 Google LLC
     * SPDX-License-Identifier: BSD-3-Clause
     */
    const t$3=globalThis,e$4=t$3.ShadowRoot&&(void 0===t$3.ShadyCSS||t$3.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s$2=Symbol(),o$4=new WeakMap;let n$3 = class n{constructor(t,e,o){if(this._$cssResult$=true,o!==s$2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e;}get styleSheet(){let t=this.o;const s=this.t;if(e$4&&void 0===t){const e=void 0!==s&&1===s.length;e&&(t=o$4.get(s)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&o$4.set(s,t));}return t}toString(){return this.cssText}};const r$4=t=>new n$3("string"==typeof t?t:t+"",void 0,s$2),S$1=(s,o)=>{if(e$4)s.adoptedStyleSheets=o.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of o){const o=document.createElement("style"),n=t$3.litNonce;void 0!==n&&o.setAttribute("nonce",n),o.textContent=e.cssText,s.appendChild(o);}},c$2=e$4?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return r$4(e)})(t):t;

    /**
     * @license
     * Copyright 2017 Google LLC
     * SPDX-License-Identifier: BSD-3-Clause
     */const{is:i$3,defineProperty:e$3,getOwnPropertyDescriptor:h$1,getOwnPropertyNames:r$3,getOwnPropertySymbols:o$3,getPrototypeOf:n$2}=Object,a$1=globalThis,c$1=a$1.trustedTypes,l$1=c$1?c$1.emptyScript:"",p$1=a$1.reactiveElementPolyfillSupport,d$1=(t,s)=>t,u$1={toAttribute(t,s){switch(s){case Boolean:t=t?l$1:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t);}return t},fromAttribute(t,s){let i=t;switch(s){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t);}catch(t){i=null;}}return i}},f$1=(t,s)=>!i$3(t,s),b$1={attribute:true,type:String,converter:u$1,reflect:false,useDefault:false,hasChanged:f$1};Symbol.metadata??=Symbol("metadata"),a$1.litPropertyMetadata??=new WeakMap;let y$1 = class y extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t);}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,s=b$1){if(s.state&&(s.attribute=false),this._$Ei(),this.prototype.hasOwnProperty(t)&&((s=Object.create(s)).wrapped=true),this.elementProperties.set(t,s),!s.noAccessor){const i=Symbol(),h=this.getPropertyDescriptor(t,i,s);void 0!==h&&e$3(this.prototype,t,h);}}static getPropertyDescriptor(t,s,i){const{get:e,set:r}=h$1(this.prototype,t)??{get(){return this[s]},set(t){this[s]=t;}};return {get:e,set(s){const h=e?.call(this);r?.call(this,s),this.requestUpdate(t,h,i);},configurable:true,enumerable:true}}static getPropertyOptions(t){return this.elementProperties.get(t)??b$1}static _$Ei(){if(this.hasOwnProperty(d$1("elementProperties")))return;const t=n$2(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties);}static finalize(){if(this.hasOwnProperty(d$1("finalized")))return;if(this.finalized=true,this._$Ei(),this.hasOwnProperty(d$1("properties"))){const t=this.properties,s=[...r$3(t),...o$3(t)];for(const i of s)this.createProperty(i,t[i]);}const t=this[Symbol.metadata];if(null!==t){const s=litPropertyMetadata.get(t);if(void 0!==s)for(const[t,i]of s)this.elementProperties.set(t,i);}this._$Eh=new Map;for(const[t,s]of this.elementProperties){const i=this._$Eu(t,s);void 0!==i&&this._$Eh.set(i,t);}this.elementStyles=this.finalizeStyles(this.styles);}static finalizeStyles(s){const i=[];if(Array.isArray(s)){const e=new Set(s.flat(1/0).reverse());for(const s of e)i.unshift(c$2(s));}else void 0!==s&&i.push(c$2(s));return i}static _$Eu(t,s){const i=s.attribute;return  false===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=false,this.hasUpdated=false,this._$Em=null,this._$Ev();}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this));}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.();}removeController(t){this._$EO?.delete(t);}_$E_(){const t=new Map,s=this.constructor.elementProperties;for(const i of s.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t);}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return S$1(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(true),this._$EO?.forEach(t=>t.hostConnected?.());}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.());}attributeChangedCallback(t,s,i){this._$AK(t,i);}_$ET(t,s){const i=this.constructor.elementProperties.get(t),e=this.constructor._$Eu(t,i);if(void 0!==e&&true===i.reflect){const h=(void 0!==i.converter?.toAttribute?i.converter:u$1).toAttribute(s,i.type);this._$Em=t,null==h?this.removeAttribute(e):this.setAttribute(e,h),this._$Em=null;}}_$AK(t,s){const i=this.constructor,e=i._$Eh.get(t);if(void 0!==e&&this._$Em!==e){const t=i.getPropertyOptions(e),h="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:u$1;this._$Em=e;const r=h.fromAttribute(s,t.type);this[e]=r??this._$Ej?.get(e)??r,this._$Em=null;}}requestUpdate(t,s,i,e=false,h){if(void 0!==t){const r=this.constructor;if(false===e&&(h=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??f$1)(h,s)||i.useDefault&&i.reflect&&h===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,s,i);} false===this.isUpdatePending&&(this._$ES=this._$EP());}C(t,s,{useDefault:i,reflect:e,wrapped:h},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??s??this[t]),true!==h||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(s=void 0),this._$AL.set(t,s)),true===e&&this._$Em!==t&&(this._$Eq??=new Set).add(t));}async _$EP(){this.isUpdatePending=true;try{await this._$ES;}catch(t){Promise.reject(t);}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,s]of this._$Ep)this[t]=s;this._$Ep=void 0;}const t=this.constructor.elementProperties;if(t.size>0)for(const[s,i]of t){const{wrapped:t}=i,e=this[s];true!==t||this._$AL.has(s)||void 0===e||this.C(s,void 0,i,e);}}let t=false;const s=this._$AL;try{t=this.shouldUpdate(s),t?(this.willUpdate(s),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(s)):this._$EM();}catch(s){throw t=false,this._$EM(),s}t&&this._$AE(s);}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=true,this.firstUpdated(t)),this.updated(t);}_$EM(){this._$AL=new Map,this.isUpdatePending=false;}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return  true}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM();}updated(t){}firstUpdated(t){}};y$1.elementStyles=[],y$1.shadowRootOptions={mode:"open"},y$1[d$1("elementProperties")]=new Map,y$1[d$1("finalized")]=new Map,p$1?.({ReactiveElement:y$1}),(a$1.reactiveElementVersions??=[]).push("2.1.2");

    /**
     * @license
     * Copyright 2017 Google LLC
     * SPDX-License-Identifier: BSD-3-Clause
     */
    const t$2=globalThis,i$2=t=>t,s$1=t$2.trustedTypes,e$2=s$1?s$1.createPolicy("lit-html",{createHTML:t=>t}):void 0,h="$lit$",o$2=`lit$${Math.random().toFixed(9).slice(2)}$`,n$1="?"+o$2,r$2=`<${n$1}>`,l=document,c=()=>l.createComment(""),a=t=>null===t||"object"!=typeof t&&"function"!=typeof t,u=Array.isArray,d=t=>u(t)||"function"==typeof t?.[Symbol.iterator],f="[ \t\n\f\r]",v=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_=/-->/g,m=/>/g,p=RegExp(`>|${f}(?:([^\\s"'>=/]+)(${f}*=${f}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),g=/'/g,$=/"/g,y=/^(?:script|style|textarea|title)$/i,x=t=>(i,...s)=>({_$litType$:t,strings:i,values:s}),b=x(1),E=Symbol.for("lit-noChange"),A=Symbol.for("lit-nothing"),C=new WeakMap,P=l.createTreeWalker(l,129);function V(t,i){if(!u(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==e$2?e$2.createHTML(i):i}const N=(t,i)=>{const s=t.length-1,e=[];let n,l=2===i?"<svg>":3===i?"<math>":"",c=v;for(let i=0;i<s;i++){const s=t[i];let a,u,d=-1,f=0;for(;f<s.length&&(c.lastIndex=f,u=c.exec(s),null!==u);)f=c.lastIndex,c===v?"!--"===u[1]?c=_:void 0!==u[1]?c=m:void 0!==u[2]?(y.test(u[2])&&(n=RegExp("</"+u[2],"g")),c=p):void 0!==u[3]&&(c=p):c===p?">"===u[0]?(c=n??v,d=-1):void 0===u[1]?d=-2:(d=c.lastIndex-u[2].length,a=u[1],c=void 0===u[3]?p:'"'===u[3]?$:g):c===$||c===g?c=p:c===_||c===m?c=v:(c=p,n=void 0);const x=c===p&&t[i+1].startsWith("/>")?" ":"";l+=c===v?s+r$2:d>=0?(e.push(a),s.slice(0,d)+h+s.slice(d)+o$2+x):s+o$2+(-2===d?i:x);}return [V(t,l+(t[s]||"<?>")+(2===i?"</svg>":3===i?"</math>":"")),e]};class S{constructor({strings:t,_$litType$:i},e){let r;this.parts=[];let l=0,a=0;const u=t.length-1,d=this.parts,[f,v]=N(t,i);if(this.el=S.createElement(f,e),P.currentNode=this.el.content,2===i||3===i){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes);}for(;null!==(r=P.nextNode())&&d.length<u;){if(1===r.nodeType){if(r.hasAttributes())for(const t of r.getAttributeNames())if(t.endsWith(h)){const i=v[a++],s=r.getAttribute(t).split(o$2),e=/([.?@])?(.*)/.exec(i);d.push({type:1,index:l,name:e[2],strings:s,ctor:"."===e[1]?I:"?"===e[1]?L:"@"===e[1]?z:H}),r.removeAttribute(t);}else t.startsWith(o$2)&&(d.push({type:6,index:l}),r.removeAttribute(t));if(y.test(r.tagName)){const t=r.textContent.split(o$2),i=t.length-1;if(i>0){r.textContent=s$1?s$1.emptyScript:"";for(let s=0;s<i;s++)r.append(t[s],c()),P.nextNode(),d.push({type:2,index:++l});r.append(t[i],c());}}}else if(8===r.nodeType)if(r.data===n$1)d.push({type:2,index:l});else {let t=-1;for(;-1!==(t=r.data.indexOf(o$2,t+1));)d.push({type:7,index:l}),t+=o$2.length-1;}l++;}}static createElement(t,i){const s=l.createElement("template");return s.innerHTML=t,s}}function M(t,i,s=t,e){if(i===E)return i;let h=void 0!==e?s._$Co?.[e]:s._$Cl;const o=a(i)?void 0:i._$litDirective$;return h?.constructor!==o&&(h?._$AO?.(false),void 0===o?h=void 0:(h=new o(t),h._$AT(t,s,e)),void 0!==e?(s._$Co??=[])[e]=h:s._$Cl=h),void 0!==h&&(i=M(t,h._$AS(t,i.values),h,e)),i}class R{constructor(t,i){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=i;}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:i},parts:s}=this._$AD,e=(t?.creationScope??l).importNode(i,true);P.currentNode=e;let h=P.nextNode(),o=0,n=0,r=s[0];for(;void 0!==r;){if(o===r.index){let i;2===r.type?i=new k(h,h.nextSibling,this,t):1===r.type?i=new r.ctor(h,r.name,r.strings,this,t):6===r.type&&(i=new Z(h,this,t)),this._$AV.push(i),r=s[++n];}o!==r?.index&&(h=P.nextNode(),o++);}return P.currentNode=l,e}p(t){let i=0;for(const s of this._$AV) void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,i),i+=s.strings.length-2):s._$AI(t[i])),i++;}}class k{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,i,s,e){this.type=2,this._$AH=A,this._$AN=void 0,this._$AA=t,this._$AB=i,this._$AM=s,this.options=e,this._$Cv=e?.isConnected??true;}get parentNode(){let t=this._$AA.parentNode;const i=this._$AM;return void 0!==i&&11===t?.nodeType&&(t=i.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,i=this){t=M(this,t,i),a(t)?t===A||null==t||""===t?(this._$AH!==A&&this._$AR(),this._$AH=A):t!==this._$AH&&t!==E&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):d(t)?this.k(t):this._(t);}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t));}_(t){this._$AH!==A&&a(this._$AH)?this._$AA.nextSibling.data=t:this.T(l.createTextNode(t)),this._$AH=t;}$(t){const{values:i,_$litType$:s}=t,e="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=S.createElement(V(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===e)this._$AH.p(i);else {const t=new R(e,this),s=t.u(this.options);t.p(i),this.T(s),this._$AH=t;}}_$AC(t){let i=C.get(t.strings);return void 0===i&&C.set(t.strings,i=new S(t)),i}k(t){u(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let s,e=0;for(const h of t)e===i.length?i.push(s=new k(this.O(c()),this.O(c()),this,this.options)):s=i[e],s._$AI(h),e++;e<i.length&&(this._$AR(s&&s._$AB.nextSibling,e),i.length=e);}_$AR(t=this._$AA.nextSibling,s){for(this._$AP?.(false,true,s);t!==this._$AB;){const s=i$2(t).nextSibling;i$2(t).remove(),t=s;}}setConnected(t){ void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t));}}class H{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,i,s,e,h){this.type=1,this._$AH=A,this._$AN=void 0,this.element=t,this.name=i,this._$AM=e,this.options=h,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=A;}_$AI(t,i=this,s,e){const h=this.strings;let o=false;if(void 0===h)t=M(this,t,i,0),o=!a(t)||t!==this._$AH&&t!==E,o&&(this._$AH=t);else {const e=t;let n,r;for(t=h[0],n=0;n<h.length-1;n++)r=M(this,e[s+n],i,n),r===E&&(r=this._$AH[n]),o||=!a(r)||r!==this._$AH[n],r===A?t=A:t!==A&&(t+=(r??"")+h[n+1]),this._$AH[n]=r;}o&&!e&&this.j(t);}j(t){t===A?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"");}}class I extends H{constructor(){super(...arguments),this.type=3;}j(t){this.element[this.name]=t===A?void 0:t;}}class L extends H{constructor(){super(...arguments),this.type=4;}j(t){this.element.toggleAttribute(this.name,!!t&&t!==A);}}class z extends H{constructor(t,i,s,e,h){super(t,i,s,e,h),this.type=5;}_$AI(t,i=this){if((t=M(this,t,i,0)??A)===E)return;const s=this._$AH,e=t===A&&s!==A||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,h=t!==A&&(s===A||e);e&&this.element.removeEventListener(this.name,this,s),h&&this.element.addEventListener(this.name,this,t),this._$AH=t;}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t);}}class Z{constructor(t,i,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=i,this.options=s;}get _$AU(){return this._$AM._$AU}_$AI(t){M(this,t);}}const B=t$2.litHtmlPolyfillSupport;B?.(S,k),(t$2.litHtmlVersions??=[]).push("3.3.2");const D=(t,i,s)=>{const e=s?.renderBefore??i;let h=e._$litPart$;if(void 0===h){const t=s?.renderBefore??null;e._$litPart$=h=new k(i.insertBefore(c(),t),t,void 0,s??{});}return h._$AI(t),h};

    /**
     * @license
     * Copyright 2017 Google LLC
     * SPDX-License-Identifier: BSD-3-Clause
     */const s=globalThis;let i$1 = class i extends y$1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0;}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=D(r,this.renderRoot,this.renderOptions);}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(true);}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(false);}render(){return E}};i$1._$litElement$=true,i$1["finalized"]=true,s.litElementHydrateSupport?.({LitElement:i$1});const o$1=s.litElementPolyfillSupport;o$1?.({LitElement:i$1});(s.litElementVersions??=[]).push("4.2.2");

    /**
     * @license
     * Copyright 2017 Google LLC
     * SPDX-License-Identifier: BSD-3-Clause
     */
    const t$1=t=>(e,o)=>{ void 0!==o?o.addInitializer(()=>{customElements.define(t,e);}):customElements.define(t,e);};

    /**
     * @license
     * Copyright 2017 Google LLC
     * SPDX-License-Identifier: BSD-3-Clause
     */const o={attribute:true,type:String,converter:u$1,reflect:false,hasChanged:f$1},r$1=(t=o,e,r)=>{const{kind:n,metadata:i}=r;let s=globalThis.litPropertyMetadata.get(i);if(void 0===s&&globalThis.litPropertyMetadata.set(i,s=new Map),"setter"===n&&((t=Object.create(t)).wrapped=true),s.set(r.name,t),"accessor"===n){const{name:o}=r;return {set(r){const n=e.get.call(this);e.set.call(this,r),this.requestUpdate(o,n,t,true,r);},init(e){return void 0!==e&&this.C(o,void 0,t,e),e}}}if("setter"===n){const{name:o}=r;return function(r){const n=this[o];e.call(this,r),this.requestUpdate(o,n,t,true,r);}}throw Error("Unsupported decorator location: "+n)};function n(t){return (e,o)=>"object"==typeof o?r$1(t,e,o):((t,e,o)=>{const r=e.hasOwnProperty(o);return e.constructor.createProperty(o,t),r?Object.getOwnPropertyDescriptor(e,o):void 0})(t,e,o)}

    /**
     * @license
     * Copyright 2017 Google LLC
     * SPDX-License-Identifier: BSD-3-Clause
     */function r(r){return n({...r,state:true,attribute:false})}

    /**
     * @license
     * Copyright 2017 Google LLC
     * SPDX-License-Identifier: BSD-3-Clause
     */
    const t={ATTRIBUTE:1},e$1=t=>(...e)=>({_$litDirective$:t,values:e});class i{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i;}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}}

    /**
     * @license
     * Copyright 2018 Google LLC
     * SPDX-License-Identifier: BSD-3-Clause
     */const e=e$1(class extends i{constructor(t$1){if(super(t$1),t$1.type!==t.ATTRIBUTE||"class"!==t$1.name||t$1.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return " "+Object.keys(t).filter(s=>t[s]).join(" ")+" "}update(s,[i]){if(void 0===this.st){this.st=new Set,void 0!==s.strings&&(this.nt=new Set(s.strings.join(" ").split(/\s/).filter(t=>""!==t)));for(const t in i)i[t]&&!this.nt?.has(t)&&this.st.add(t);return this.render(i)}const r=s.element.classList;for(const t of this.st)t in i||(r.remove(t),this.st.delete(t));for(const t in i){const s=!!i[t];s===this.st.has(t)||this.nt?.has(t)||(s?(r.add(t),this.st.add(t)):(r.remove(t),this.st.delete(t)));}return E}});

    var _OAuthSignInButton_provider_accessor_storage, _OAuthSignInButton_label_accessor_storage, _OAuthSignInButton_apiBase_accessor_storage, _OAuthSignInButton_loading_accessor_storage, _OAuthSignInButton_disabled_accessor_storage, _OAuthSignInButton__hasDefaultSlot_accessor_storage;
    /**
     * <oauth-sign-in-button>
     *
     * A Light DOM button that initiates an OAuth sign-in flow by navigating
     * the browser to `{api-base}/login?provider={provider}`.
     *
     * Theming is entirely via CSS custom properties on the element:
     *   --oauth-btn-bg, --oauth-btn-color, --oauth-btn-border,
     *   --oauth-btn-border-radius, --oauth-btn-padding, --oauth-btn-height,
     *   --oauth-btn-font-size, --oauth-btn-gap, --oauth-btn-hover-bg,
     *   --oauth-btn-active-bg, --oauth-btn-disabled-opacity, --oauth-btn-loading-color
     *
     * Slots:
     *   icon — provider logo element
     *   (default) — fully custom button content (replaces icon+label layout)
     *
     * @example
     * <oauth-sign-in-button
     *   provider="google"
     *   label="Sign in with Google"
     *   api-base="https://api.example.com/api/v1/auth">
     *   <svg slot="icon">…</svg>
     * </oauth-sign-in-button>
     */
    exports.OAuthSignInButton = class OAuthSignInButton extends i$1 {
        constructor() {
            super(...arguments);
            _OAuthSignInButton_provider_accessor_storage.set(this, '');
            _OAuthSignInButton_label_accessor_storage.set(this, 'Sign in');
            _OAuthSignInButton_apiBase_accessor_storage.set(this, '');
            _OAuthSignInButton_loading_accessor_storage.set(this, false);
            _OAuthSignInButton_disabled_accessor_storage.set(this, false);
            _OAuthSignInButton__hasDefaultSlot_accessor_storage.set(this, false);
        }
        /** OAuth provider key, e.g. "google", "microsoft", "github". */
        get provider() { return __classPrivateFieldGet(this, _OAuthSignInButton_provider_accessor_storage, "f"); }
        set provider(value) { __classPrivateFieldSet(this, _OAuthSignInButton_provider_accessor_storage, value, "f"); }
        /** Button label text. */
        get label() { return __classPrivateFieldGet(this, _OAuthSignInButton_label_accessor_storage, "f"); }
        set label(value) { __classPrivateFieldSet(this, _OAuthSignInButton_label_accessor_storage, value, "f"); }
        /**
         * Base URL for the auth API, e.g. "https://api.example.com/api/v1/auth".
         * Set from a build-time constant — never from a URL parameter or user input.
         */
        get apiBase() { return __classPrivateFieldGet(this, _OAuthSignInButton_apiBase_accessor_storage, "f"); }
        set apiBase(value) { __classPrivateFieldSet(this, _OAuthSignInButton_apiBase_accessor_storage, value, "f"); }
        /** Whether the button is in a loading state. Reflected automatically on click. */
        get loading() { return __classPrivateFieldGet(this, _OAuthSignInButton_loading_accessor_storage, "f"); }
        set loading(value) { __classPrivateFieldSet(this, _OAuthSignInButton_loading_accessor_storage, value, "f"); }
        /** Explicitly disable the button independent of loading state. */
        get disabled() { return __classPrivateFieldGet(this, _OAuthSignInButton_disabled_accessor_storage, "f"); }
        set disabled(value) { __classPrivateFieldSet(this, _OAuthSignInButton_disabled_accessor_storage, value, "f"); }
        get _hasDefaultSlot() { return __classPrivateFieldGet(this, _OAuthSignInButton__hasDefaultSlot_accessor_storage, "f"); }
        set _hasDefaultSlot(value) { __classPrivateFieldSet(this, _OAuthSignInButton__hasDefaultSlot_accessor_storage, value, "f"); }
        // Use Light DOM so relayout classes and global styles apply without any ceremony.
        createRenderRoot() {
            return this;
        }
        connectedCallback() {
            super.connectedCallback();
            if (!this.apiBase) {
                console.warn('<oauth-sign-in-button>: "api-base" attribute is required. Set it from a build-time constant.');
            }
            if (!this.provider) {
                console.warn('<oauth-sign-in-button>: "provider" attribute is required.');
            }
        }
        handleSlotChange(e) {
            const slot = e.target;
            this._hasDefaultSlot = slot.assignedNodes({ flatten: true }).length > 0;
        }
        async handleClick() {
            if (this.disabled || this.loading)
                return;
            if (!this.apiBase || !this.provider)
                return;
            this.loading = true;
            // Navigate the browser — not a fetch. The backend handles the redirect chain.
            window.location.href = `${this.apiBase}/login?provider=${encodeURIComponent(this.provider)}`;
            // Note: loading stays true — the page will navigate away. No need to reset.
        }
        render() {
            const isDisabled = this.disabled || this.loading;
            return b `
            <button
                class=${e({
            'oauth-sign-in-btn': true,
            'oauth-sign-in-btn--loading': this.loading,
            'oauth-sign-in-btn--disabled': isDisabled,
        })}
                ?disabled=${isDisabled}
                aria-busy=${this.loading ? 'true' : 'false'}
                aria-label=${this.loading ? 'Signing in…' : this.label}
                @click=${this.handleClick}>
                ${this._hasDefaultSlot
            ? b `<slot @slotchange=${this.handleSlotChange}></slot>`
            : b `
                        <span class="oauth-sign-in-btn__icon">
                            <slot name="icon"></slot>
                        </span>
                        ${this.loading
                ? b `<span class="oauth-sign-in-btn__spinner" aria-hidden="true"></span>`
                : A}
                        <span class="oauth-sign-in-btn__label">${this.label}</span>
                    `}
            </button>
            <slot @slotchange=${this.handleSlotChange} style="display:none"></slot>
        `;
        }
    };
    _OAuthSignInButton_provider_accessor_storage = new WeakMap();
    _OAuthSignInButton_label_accessor_storage = new WeakMap();
    _OAuthSignInButton_apiBase_accessor_storage = new WeakMap();
    _OAuthSignInButton_loading_accessor_storage = new WeakMap();
    _OAuthSignInButton_disabled_accessor_storage = new WeakMap();
    _OAuthSignInButton__hasDefaultSlot_accessor_storage = new WeakMap();
    __decorate([
        n({ type: String })
    ], exports.OAuthSignInButton.prototype, "provider", null);
    __decorate([
        n({ type: String })
    ], exports.OAuthSignInButton.prototype, "label", null);
    __decorate([
        n({ type: String, attribute: 'api-base' })
    ], exports.OAuthSignInButton.prototype, "apiBase", null);
    __decorate([
        n({ type: Boolean, reflect: true })
    ], exports.OAuthSignInButton.prototype, "loading", null);
    __decorate([
        n({ type: Boolean, reflect: true })
    ], exports.OAuthSignInButton.prototype, "disabled", null);
    __decorate([
        r()
    ], exports.OAuthSignInButton.prototype, "_hasDefaultSlot", null);
    exports.OAuthSignInButton = __decorate([
        t$1('oauth-sign-in-button')
    ], exports.OAuthSignInButton);

    // src/utils/formatProdErrorMessage.ts
    function formatProdErrorMessage$1(code) {
      return `Minified Redux error #${code}; visit https://redux.js.org/Errors?code=${code} for the full message or use the non-minified dev environment for full errors. `;
    }

    // src/utils/actionTypes.ts
    var randomString = () => Math.random().toString(36).substring(7).split("").join(".");
    var ActionTypes = {
      INIT: `@@redux/INIT${/* @__PURE__ */ randomString()}`,
      REPLACE: `@@redux/REPLACE${/* @__PURE__ */ randomString()}`,
      PROBE_UNKNOWN_ACTION: () => `@@redux/PROBE_UNKNOWN_ACTION${randomString()}`
    };
    var actionTypes_default = ActionTypes;

    // src/utils/isPlainObject.ts
    function isPlainObject$1(obj) {
      if (typeof obj !== "object" || obj === null)
        return false;
      let proto = obj;
      while (Object.getPrototypeOf(proto) !== null) {
        proto = Object.getPrototypeOf(proto);
      }
      return Object.getPrototypeOf(obj) === proto || Object.getPrototypeOf(obj) === null;
    }

    // src/utils/kindOf.ts
    function miniKindOf(val) {
      if (val === void 0)
        return "undefined";
      if (val === null)
        return "null";
      const type = typeof val;
      switch (type) {
        case "boolean":
        case "string":
        case "number":
        case "symbol":
        case "function": {
          return type;
        }
      }
      if (Array.isArray(val))
        return "array";
      if (isDate(val))
        return "date";
      if (isError(val))
        return "error";
      const constructorName = ctorName(val);
      switch (constructorName) {
        case "Symbol":
        case "Promise":
        case "WeakMap":
        case "WeakSet":
        case "Map":
        case "Set":
          return constructorName;
      }
      return Object.prototype.toString.call(val).slice(8, -1).toLowerCase().replace(/\s/g, "");
    }
    function ctorName(val) {
      return typeof val.constructor === "function" ? val.constructor.name : null;
    }
    function isError(val) {
      return val instanceof Error || typeof val.message === "string" && val.constructor && typeof val.constructor.stackTraceLimit === "number";
    }
    function isDate(val) {
      if (val instanceof Date)
        return true;
      return typeof val.toDateString === "function" && typeof val.getDate === "function" && typeof val.setDate === "function";
    }
    function kindOf(val) {
      let typeOfVal = typeof val;
      if (process.env.NODE_ENV !== "production") {
        typeOfVal = miniKindOf(val);
      }
      return typeOfVal;
    }

    // src/utils/warning.ts
    function warning(message) {
      if (typeof console !== "undefined" && typeof console.error === "function") {
        console.error(message);
      }
      try {
        throw new Error(message);
      } catch (e) {
      }
    }

    // src/combineReducers.ts
    function getUnexpectedStateShapeWarningMessage(inputState, reducers, action, unexpectedKeyCache) {
      const reducerKeys = Object.keys(reducers);
      const argumentName = action && action.type === actionTypes_default.INIT ? "preloadedState argument passed to createStore" : "previous state received by the reducer";
      if (reducerKeys.length === 0) {
        return "Store does not have a valid reducer. Make sure the argument passed to combineReducers is an object whose values are reducers.";
      }
      if (!isPlainObject$1(inputState)) {
        return `The ${argumentName} has unexpected type of "${kindOf(inputState)}". Expected argument to be an object with the following keys: "${reducerKeys.join('", "')}"`;
      }
      const unexpectedKeys = Object.keys(inputState).filter((key) => !reducers.hasOwnProperty(key) && !unexpectedKeyCache[key]);
      unexpectedKeys.forEach((key) => {
        unexpectedKeyCache[key] = true;
      });
      if (action && action.type === actionTypes_default.REPLACE)
        return;
      if (unexpectedKeys.length > 0) {
        return `Unexpected ${unexpectedKeys.length > 1 ? "keys" : "key"} "${unexpectedKeys.join('", "')}" found in ${argumentName}. Expected to find one of the known reducer keys instead: "${reducerKeys.join('", "')}". Unexpected keys will be ignored.`;
      }
    }
    function assertReducerShape(reducers) {
      Object.keys(reducers).forEach((key) => {
        const reducer = reducers[key];
        const initialState = reducer(void 0, {
          type: actionTypes_default.INIT
        });
        if (typeof initialState === "undefined") {
          throw new Error(process.env.NODE_ENV === "production" ? formatProdErrorMessage$1(12) : `The slice reducer for key "${key}" returned undefined during initialization. If the state passed to the reducer is undefined, you must explicitly return the initial state. The initial state may not be undefined. If you don't want to set a value for this reducer, you can use null instead of undefined.`);
        }
        if (typeof reducer(void 0, {
          type: actionTypes_default.PROBE_UNKNOWN_ACTION()
        }) === "undefined") {
          throw new Error(process.env.NODE_ENV === "production" ? formatProdErrorMessage$1(13) : `The slice reducer for key "${key}" returned undefined when probed with a random type. Don't try to handle '${actionTypes_default.INIT}' or other actions in "redux/*" namespace. They are considered private. Instead, you must return the current state for any unknown actions, unless it is undefined, in which case you must return the initial state, regardless of the action type. The initial state may not be undefined, but can be null.`);
        }
      });
    }
    function combineReducers(reducers) {
      const reducerKeys = Object.keys(reducers);
      const finalReducers = {};
      for (let i = 0; i < reducerKeys.length; i++) {
        const key = reducerKeys[i];
        if (process.env.NODE_ENV !== "production") {
          if (typeof reducers[key] === "undefined") {
            warning(`No reducer provided for key "${key}"`);
          }
        }
        if (typeof reducers[key] === "function") {
          finalReducers[key] = reducers[key];
        }
      }
      const finalReducerKeys = Object.keys(finalReducers);
      let unexpectedKeyCache;
      if (process.env.NODE_ENV !== "production") {
        unexpectedKeyCache = {};
      }
      let shapeAssertionError;
      try {
        assertReducerShape(finalReducers);
      } catch (e) {
        shapeAssertionError = e;
      }
      return function combination(state = {}, action) {
        if (shapeAssertionError) {
          throw shapeAssertionError;
        }
        if (process.env.NODE_ENV !== "production") {
          const warningMessage = getUnexpectedStateShapeWarningMessage(state, finalReducers, action, unexpectedKeyCache);
          if (warningMessage) {
            warning(warningMessage);
          }
        }
        let hasChanged = false;
        const nextState = {};
        for (let i = 0; i < finalReducerKeys.length; i++) {
          const key = finalReducerKeys[i];
          const reducer = finalReducers[key];
          const previousStateForKey = state[key];
          const nextStateForKey = reducer(previousStateForKey, action);
          if (typeof nextStateForKey === "undefined") {
            const actionType = action && action.type;
            throw new Error(process.env.NODE_ENV === "production" ? formatProdErrorMessage$1(14) : `When called with an action of type ${actionType ? `"${String(actionType)}"` : "(unknown type)"}, the slice reducer for key "${key}" returned undefined. To ignore an action, you must explicitly return the previous state. If you want this reducer to hold no value, you can return null instead of undefined.`);
          }
          nextState[key] = nextStateForKey;
          hasChanged = hasChanged || nextStateForKey !== previousStateForKey;
        }
        hasChanged = hasChanged || finalReducerKeys.length !== Object.keys(state).length;
        return hasChanged ? nextState : state;
      };
    }

    // src/utils/isAction.ts
    function isAction(action) {
      return isPlainObject$1(action) && "type" in action && typeof action.type === "string";
    }

    // src/utils/env.ts
    var NOTHING = Symbol.for("immer-nothing");
    var DRAFTABLE = Symbol.for("immer-draftable");
    var DRAFT_STATE = Symbol.for("immer-state");

    // src/utils/errors.ts
    var errors = process.env.NODE_ENV !== "production" ? [
      // All error codes, starting by 0:
      function(plugin) {
        return `The plugin for '${plugin}' has not been loaded into Immer. To enable the plugin, import and call \`enable${plugin}()\` when initializing your application.`;
      },
      function(thing) {
        return `produce can only be called on things that are draftable: plain objects, arrays, Map, Set or classes that are marked with '[immerable]: true'. Got '${thing}'`;
      },
      "This object has been frozen and should not be mutated",
      function(data) {
        return "Cannot use a proxy that has been revoked. Did you pass an object from inside an immer function to an async process? " + data;
      },
      "An immer producer returned a new value *and* modified its draft. Either return a new value *or* modify the draft.",
      "Immer forbids circular references",
      "The first or second argument to `produce` must be a function",
      "The third argument to `produce` must be a function or undefined",
      "First argument to `createDraft` must be a plain object, an array, or an immerable object",
      "First argument to `finishDraft` must be a draft returned by `createDraft`",
      function(thing) {
        return `'current' expects a draft, got: ${thing}`;
      },
      "Object.defineProperty() cannot be used on an Immer draft",
      "Object.setPrototypeOf() cannot be used on an Immer draft",
      "Immer only supports deleting array indices",
      "Immer only supports setting array indices and the 'length' property",
      function(thing) {
        return `'original' expects a draft, got: ${thing}`;
      }
      // Note: if more errors are added, the errorOffset in Patches.ts should be increased
      // See Patches.ts for additional errors
    ] : [];
    function die(error, ...args) {
      if (process.env.NODE_ENV !== "production") {
        const e = errors[error];
        const msg = isFunction$1(e) ? e.apply(null, args) : e;
        throw new Error(`[Immer] ${msg}`);
      }
      throw new Error(
        `[Immer] minified error nr: ${error}. Full error at: https://bit.ly/3cXEKWf`
      );
    }

    // src/utils/common.ts
    var O = Object;
    var getPrototypeOf = O.getPrototypeOf;
    var CONSTRUCTOR = "constructor";
    var PROTOTYPE = "prototype";
    var CONFIGURABLE = "configurable";
    var ENUMERABLE = "enumerable";
    var WRITABLE = "writable";
    var VALUE = "value";
    var isDraft = (value) => !!value && !!value[DRAFT_STATE];
    function isDraftable(value) {
      if (!value)
        return false;
      return isPlainObject(value) || isArray(value) || !!value[DRAFTABLE] || !!value[CONSTRUCTOR]?.[DRAFTABLE] || isMap(value) || isSet(value);
    }
    var objectCtorString = O[PROTOTYPE][CONSTRUCTOR].toString();
    var cachedCtorStrings = /* @__PURE__ */ new WeakMap();
    function isPlainObject(value) {
      if (!value || !isObjectish(value))
        return false;
      const proto = getPrototypeOf(value);
      if (proto === null || proto === O[PROTOTYPE])
        return true;
      const Ctor = O.hasOwnProperty.call(proto, CONSTRUCTOR) && proto[CONSTRUCTOR];
      if (Ctor === Object)
        return true;
      if (!isFunction$1(Ctor))
        return false;
      let ctorString = cachedCtorStrings.get(Ctor);
      if (ctorString === void 0) {
        ctorString = Function.toString.call(Ctor);
        cachedCtorStrings.set(Ctor, ctorString);
      }
      return ctorString === objectCtorString;
    }
    function original(value) {
      if (!isDraft(value))
        die(15, value);
      return value[DRAFT_STATE].base_;
    }
    function each(obj, iter, strict = true) {
      if (getArchtype(obj) === 0 /* Object */) {
        const keys = strict ? Reflect.ownKeys(obj) : O.keys(obj);
        keys.forEach((key) => {
          iter(key, obj[key], obj);
        });
      } else {
        obj.forEach((entry, index) => iter(index, entry, obj));
      }
    }
    function getArchtype(thing) {
      const state = thing[DRAFT_STATE];
      return state ? state.type_ : isArray(thing) ? 1 /* Array */ : isMap(thing) ? 2 /* Map */ : isSet(thing) ? 3 /* Set */ : 0 /* Object */;
    }
    var has = (thing, prop, type = getArchtype(thing)) => type === 2 /* Map */ ? thing.has(prop) : O[PROTOTYPE].hasOwnProperty.call(thing, prop);
    var get = (thing, prop, type = getArchtype(thing)) => (
      // @ts-ignore
      type === 2 /* Map */ ? thing.get(prop) : thing[prop]
    );
    var set = (thing, propOrOldValue, value, type = getArchtype(thing)) => {
      if (type === 2 /* Map */)
        thing.set(propOrOldValue, value);
      else if (type === 3 /* Set */) {
        thing.add(value);
      } else
        thing[propOrOldValue] = value;
    };
    function is(x, y) {
      if (x === y) {
        return x !== 0 || 1 / x === 1 / y;
      } else {
        return x !== x && y !== y;
      }
    }
    var isArray = Array.isArray;
    var isMap = (target) => target instanceof Map;
    var isSet = (target) => target instanceof Set;
    var isObjectish = (target) => typeof target === "object";
    var isFunction$1 = (target) => typeof target === "function";
    var isBoolean = (target) => typeof target === "boolean";
    function isArrayIndex(value) {
      const n = +value;
      return Number.isInteger(n) && String(n) === value;
    }
    var getProxyDraft = (value) => {
      if (!isObjectish(value))
        return null;
      return value?.[DRAFT_STATE];
    };
    var latest = (state) => state.copy_ || state.base_;
    var getFinalValue = (state) => state.modified_ ? state.copy_ : state.base_;
    function shallowCopy(base, strict) {
      if (isMap(base)) {
        return new Map(base);
      }
      if (isSet(base)) {
        return new Set(base);
      }
      if (isArray(base))
        return Array[PROTOTYPE].slice.call(base);
      const isPlain = isPlainObject(base);
      if (strict === true || strict === "class_only" && !isPlain) {
        const descriptors = O.getOwnPropertyDescriptors(base);
        delete descriptors[DRAFT_STATE];
        let keys = Reflect.ownKeys(descriptors);
        for (let i = 0; i < keys.length; i++) {
          const key = keys[i];
          const desc = descriptors[key];
          if (desc[WRITABLE] === false) {
            desc[WRITABLE] = true;
            desc[CONFIGURABLE] = true;
          }
          if (desc.get || desc.set)
            descriptors[key] = {
              [CONFIGURABLE]: true,
              [WRITABLE]: true,
              // could live with !!desc.set as well here...
              [ENUMERABLE]: desc[ENUMERABLE],
              [VALUE]: base[key]
            };
        }
        return O.create(getPrototypeOf(base), descriptors);
      } else {
        const proto = getPrototypeOf(base);
        if (proto !== null && isPlain) {
          return { ...base };
        }
        const obj = O.create(proto);
        return O.assign(obj, base);
      }
    }
    function freeze(obj, deep = false) {
      if (isFrozen(obj) || isDraft(obj) || !isDraftable(obj))
        return obj;
      if (getArchtype(obj) > 1) {
        O.defineProperties(obj, {
          set: dontMutateMethodOverride,
          add: dontMutateMethodOverride,
          clear: dontMutateMethodOverride,
          delete: dontMutateMethodOverride
        });
      }
      O.freeze(obj);
      if (deep)
        each(
          obj,
          (_key, value) => {
            freeze(value, true);
          },
          false
        );
      return obj;
    }
    function dontMutateFrozenCollections() {
      die(2);
    }
    var dontMutateMethodOverride = {
      [VALUE]: dontMutateFrozenCollections
    };
    function isFrozen(obj) {
      if (obj === null || !isObjectish(obj))
        return true;
      return O.isFrozen(obj);
    }

    // src/utils/plugins.ts
    var PluginMapSet = "MapSet";
    var PluginPatches = "Patches";
    var PluginArrayMethods = "ArrayMethods";
    var plugins = {};
    function getPlugin(pluginKey) {
      const plugin = plugins[pluginKey];
      if (!plugin) {
        die(0, pluginKey);
      }
      return plugin;
    }
    var isPluginLoaded = (pluginKey) => !!plugins[pluginKey];
    function loadPlugin(pluginKey, implementation) {
      if (!plugins[pluginKey])
        plugins[pluginKey] = implementation;
    }

    // src/core/scope.ts
    var currentScope;
    var getCurrentScope = () => currentScope;
    var createScope = (parent_, immer_) => ({
      drafts_: [],
      parent_,
      immer_,
      // Whenever the modified draft contains a draft from another scope, we
      // need to prevent auto-freezing so the unowned draft can be finalized.
      canAutoFreeze_: true,
      unfinalizedDrafts_: 0,
      handledSet_: /* @__PURE__ */ new Set(),
      processedForPatches_: /* @__PURE__ */ new Set(),
      mapSetPlugin_: isPluginLoaded(PluginMapSet) ? getPlugin(PluginMapSet) : void 0,
      arrayMethodsPlugin_: isPluginLoaded(PluginArrayMethods) ? getPlugin(PluginArrayMethods) : void 0
    });
    function usePatchesInScope(scope, patchListener) {
      if (patchListener) {
        scope.patchPlugin_ = getPlugin(PluginPatches);
        scope.patches_ = [];
        scope.inversePatches_ = [];
        scope.patchListener_ = patchListener;
      }
    }
    function revokeScope(scope) {
      leaveScope(scope);
      scope.drafts_.forEach(revokeDraft);
      scope.drafts_ = null;
    }
    function leaveScope(scope) {
      if (scope === currentScope) {
        currentScope = scope.parent_;
      }
    }
    var enterScope = (immer2) => currentScope = createScope(currentScope, immer2);
    function revokeDraft(draft) {
      const state = draft[DRAFT_STATE];
      if (state.type_ === 0 /* Object */ || state.type_ === 1 /* Array */)
        state.revoke_();
      else
        state.revoked_ = true;
    }

    // src/core/finalize.ts
    function processResult(result, scope) {
      scope.unfinalizedDrafts_ = scope.drafts_.length;
      const baseDraft = scope.drafts_[0];
      const isReplaced = result !== void 0 && result !== baseDraft;
      if (isReplaced) {
        if (baseDraft[DRAFT_STATE].modified_) {
          revokeScope(scope);
          die(4);
        }
        if (isDraftable(result)) {
          result = finalize(scope, result);
        }
        const { patchPlugin_ } = scope;
        if (patchPlugin_) {
          patchPlugin_.generateReplacementPatches_(
            baseDraft[DRAFT_STATE].base_,
            result,
            scope
          );
        }
      } else {
        result = finalize(scope, baseDraft);
      }
      maybeFreeze(scope, result, true);
      revokeScope(scope);
      if (scope.patches_) {
        scope.patchListener_(scope.patches_, scope.inversePatches_);
      }
      return result !== NOTHING ? result : void 0;
    }
    function finalize(rootScope, value) {
      if (isFrozen(value))
        return value;
      const state = value[DRAFT_STATE];
      if (!state) {
        const finalValue = handleValue(value, rootScope.handledSet_, rootScope);
        return finalValue;
      }
      if (!isSameScope(state, rootScope)) {
        return value;
      }
      if (!state.modified_) {
        return state.base_;
      }
      if (!state.finalized_) {
        const { callbacks_ } = state;
        if (callbacks_) {
          while (callbacks_.length > 0) {
            const callback = callbacks_.pop();
            callback(rootScope);
          }
        }
        generatePatchesAndFinalize(state, rootScope);
      }
      return state.copy_;
    }
    function maybeFreeze(scope, value, deep = false) {
      if (!scope.parent_ && scope.immer_.autoFreeze_ && scope.canAutoFreeze_) {
        freeze(value, deep);
      }
    }
    function markStateFinalized(state) {
      state.finalized_ = true;
      state.scope_.unfinalizedDrafts_--;
    }
    var isSameScope = (state, rootScope) => state.scope_ === rootScope;
    var EMPTY_LOCATIONS_RESULT = [];
    function updateDraftInParent(parent, draftValue, finalizedValue, originalKey) {
      const parentCopy = latest(parent);
      const parentType = parent.type_;
      if (originalKey !== void 0) {
        const currentValue = get(parentCopy, originalKey, parentType);
        if (currentValue === draftValue) {
          set(parentCopy, originalKey, finalizedValue, parentType);
          return;
        }
      }
      if (!parent.draftLocations_) {
        const draftLocations = parent.draftLocations_ = /* @__PURE__ */ new Map();
        each(parentCopy, (key, value) => {
          if (isDraft(value)) {
            const keys = draftLocations.get(value) || [];
            keys.push(key);
            draftLocations.set(value, keys);
          }
        });
      }
      const locations = parent.draftLocations_.get(draftValue) ?? EMPTY_LOCATIONS_RESULT;
      for (const location of locations) {
        set(parentCopy, location, finalizedValue, parentType);
      }
    }
    function registerChildFinalizationCallback(parent, child, key) {
      parent.callbacks_.push(function childCleanup(rootScope) {
        const state = child;
        if (!state || !isSameScope(state, rootScope)) {
          return;
        }
        rootScope.mapSetPlugin_?.fixSetContents(state);
        const finalizedValue = getFinalValue(state);
        updateDraftInParent(parent, state.draft_ ?? state, finalizedValue, key);
        generatePatchesAndFinalize(state, rootScope);
      });
    }
    function generatePatchesAndFinalize(state, rootScope) {
      const shouldFinalize = state.modified_ && !state.finalized_ && (state.type_ === 3 /* Set */ || state.type_ === 1 /* Array */ && state.allIndicesReassigned_ || (state.assigned_?.size ?? 0) > 0);
      if (shouldFinalize) {
        const { patchPlugin_ } = rootScope;
        if (patchPlugin_) {
          const basePath = patchPlugin_.getPath(state);
          if (basePath) {
            patchPlugin_.generatePatches_(state, basePath, rootScope);
          }
        }
        markStateFinalized(state);
      }
    }
    function handleCrossReference(target, key, value) {
      const { scope_ } = target;
      if (isDraft(value)) {
        const state = value[DRAFT_STATE];
        if (isSameScope(state, scope_)) {
          state.callbacks_.push(function crossReferenceCleanup() {
            prepareCopy(target);
            const finalizedValue = getFinalValue(state);
            updateDraftInParent(target, value, finalizedValue, key);
          });
        }
      } else if (isDraftable(value)) {
        target.callbacks_.push(function nestedDraftCleanup() {
          const targetCopy = latest(target);
          if (target.type_ === 3 /* Set */) {
            if (targetCopy.has(value)) {
              handleValue(value, scope_.handledSet_, scope_);
            }
          } else {
            if (get(targetCopy, key, target.type_) === value) {
              if (scope_.drafts_.length > 1 && (target.assigned_.get(key) ?? false) === true && target.copy_) {
                handleValue(
                  get(target.copy_, key, target.type_),
                  scope_.handledSet_,
                  scope_
                );
              }
            }
          }
        });
      }
    }
    function handleValue(target, handledSet, rootScope) {
      if (!rootScope.immer_.autoFreeze_ && rootScope.unfinalizedDrafts_ < 1) {
        return target;
      }
      if (isDraft(target) || handledSet.has(target) || !isDraftable(target) || isFrozen(target)) {
        return target;
      }
      handledSet.add(target);
      each(target, (key, value) => {
        if (isDraft(value)) {
          const state = value[DRAFT_STATE];
          if (isSameScope(state, rootScope)) {
            const updatedValue = getFinalValue(state);
            set(target, key, updatedValue, target.type_);
            markStateFinalized(state);
          }
        } else if (isDraftable(value)) {
          handleValue(value, handledSet, rootScope);
        }
      });
      return target;
    }

    // src/core/proxy.ts
    function createProxyProxy(base, parent) {
      const baseIsArray = isArray(base);
      const state = {
        type_: baseIsArray ? 1 /* Array */ : 0 /* Object */,
        // Track which produce call this is associated with.
        scope_: parent ? parent.scope_ : getCurrentScope(),
        // True for both shallow and deep changes.
        modified_: false,
        // Used during finalization.
        finalized_: false,
        // Track which properties have been assigned (true) or deleted (false).
        // actually instantiated in `prepareCopy()`
        assigned_: void 0,
        // The parent draft state.
        parent_: parent,
        // The base state.
        base_: base,
        // The base proxy.
        draft_: null,
        // set below
        // The base copy with any updated values.
        copy_: null,
        // Called by the `produce` function.
        revoke_: null,
        isManual_: false,
        // `callbacks` actually gets assigned in `createProxy`
        callbacks_: void 0
      };
      let target = state;
      let traps = objectTraps;
      if (baseIsArray) {
        target = [state];
        traps = arrayTraps;
      }
      const { revoke, proxy } = Proxy.revocable(target, traps);
      state.draft_ = proxy;
      state.revoke_ = revoke;
      return [proxy, state];
    }
    var objectTraps = {
      get(state, prop) {
        if (prop === DRAFT_STATE)
          return state;
        let arrayPlugin = state.scope_.arrayMethodsPlugin_;
        const isArrayWithStringProp = state.type_ === 1 /* Array */ && typeof prop === "string";
        if (isArrayWithStringProp) {
          if (arrayPlugin?.isArrayOperationMethod(prop)) {
            return arrayPlugin.createMethodInterceptor(state, prop);
          }
        }
        const source = latest(state);
        if (!has(source, prop, state.type_)) {
          return readPropFromProto(state, source, prop);
        }
        const value = source[prop];
        if (state.finalized_ || !isDraftable(value)) {
          return value;
        }
        if (isArrayWithStringProp && state.operationMethod && arrayPlugin?.isMutatingArrayMethod(
          state.operationMethod
        ) && isArrayIndex(prop)) {
          return value;
        }
        if (value === peek(state.base_, prop)) {
          prepareCopy(state);
          const childKey = state.type_ === 1 /* Array */ ? +prop : prop;
          const childDraft = createProxy(state.scope_, value, state, childKey);
          return state.copy_[childKey] = childDraft;
        }
        return value;
      },
      has(state, prop) {
        return prop in latest(state);
      },
      ownKeys(state) {
        return Reflect.ownKeys(latest(state));
      },
      set(state, prop, value) {
        const desc = getDescriptorFromProto(latest(state), prop);
        if (desc?.set) {
          desc.set.call(state.draft_, value);
          return true;
        }
        if (!state.modified_) {
          const current2 = peek(latest(state), prop);
          const currentState = current2?.[DRAFT_STATE];
          if (currentState && currentState.base_ === value) {
            state.copy_[prop] = value;
            state.assigned_.set(prop, false);
            return true;
          }
          if (is(value, current2) && (value !== void 0 || has(state.base_, prop, state.type_)))
            return true;
          prepareCopy(state);
          markChanged(state);
        }
        if (state.copy_[prop] === value && // special case: handle new props with value 'undefined'
        (value !== void 0 || prop in state.copy_) || // special case: NaN
        Number.isNaN(value) && Number.isNaN(state.copy_[prop]))
          return true;
        state.copy_[prop] = value;
        state.assigned_.set(prop, true);
        handleCrossReference(state, prop, value);
        return true;
      },
      deleteProperty(state, prop) {
        prepareCopy(state);
        if (peek(state.base_, prop) !== void 0 || prop in state.base_) {
          state.assigned_.set(prop, false);
          markChanged(state);
        } else {
          state.assigned_.delete(prop);
        }
        if (state.copy_) {
          delete state.copy_[prop];
        }
        return true;
      },
      // Note: We never coerce `desc.value` into an Immer draft, because we can't make
      // the same guarantee in ES5 mode.
      getOwnPropertyDescriptor(state, prop) {
        const owner = latest(state);
        const desc = Reflect.getOwnPropertyDescriptor(owner, prop);
        if (!desc)
          return desc;
        return {
          [WRITABLE]: true,
          [CONFIGURABLE]: state.type_ !== 1 /* Array */ || prop !== "length",
          [ENUMERABLE]: desc[ENUMERABLE],
          [VALUE]: owner[prop]
        };
      },
      defineProperty() {
        die(11);
      },
      getPrototypeOf(state) {
        return getPrototypeOf(state.base_);
      },
      setPrototypeOf() {
        die(12);
      }
    };
    var arrayTraps = {};
    for (let key in objectTraps) {
      let fn = objectTraps[key];
      arrayTraps[key] = function() {
        const args = arguments;
        args[0] = args[0][0];
        return fn.apply(this, args);
      };
    }
    arrayTraps.deleteProperty = function(state, prop) {
      if (process.env.NODE_ENV !== "production" && isNaN(parseInt(prop)))
        die(13);
      return arrayTraps.set.call(this, state, prop, void 0);
    };
    arrayTraps.set = function(state, prop, value) {
      if (process.env.NODE_ENV !== "production" && prop !== "length" && isNaN(parseInt(prop)))
        die(14);
      return objectTraps.set.call(this, state[0], prop, value, state[0]);
    };
    function peek(draft, prop) {
      const state = draft[DRAFT_STATE];
      const source = state ? latest(state) : draft;
      return source[prop];
    }
    function readPropFromProto(state, source, prop) {
      const desc = getDescriptorFromProto(source, prop);
      return desc ? VALUE in desc ? desc[VALUE] : (
        // This is a very special case, if the prop is a getter defined by the
        // prototype, we should invoke it with the draft as context!
        desc.get?.call(state.draft_)
      ) : void 0;
    }
    function getDescriptorFromProto(source, prop) {
      if (!(prop in source))
        return void 0;
      let proto = getPrototypeOf(source);
      while (proto) {
        const desc = Object.getOwnPropertyDescriptor(proto, prop);
        if (desc)
          return desc;
        proto = getPrototypeOf(proto);
      }
      return void 0;
    }
    function markChanged(state) {
      if (!state.modified_) {
        state.modified_ = true;
        if (state.parent_) {
          markChanged(state.parent_);
        }
      }
    }
    function prepareCopy(state) {
      if (!state.copy_) {
        state.assigned_ = /* @__PURE__ */ new Map();
        state.copy_ = shallowCopy(
          state.base_,
          state.scope_.immer_.useStrictShallowCopy_
        );
      }
    }

    // src/core/immerClass.ts
    var Immer2 = class {
      constructor(config) {
        this.autoFreeze_ = true;
        this.useStrictShallowCopy_ = false;
        this.useStrictIteration_ = false;
        /**
         * The `produce` function takes a value and a "recipe function" (whose
         * return value often depends on the base state). The recipe function is
         * free to mutate its first argument however it wants. All mutations are
         * only ever applied to a __copy__ of the base state.
         *
         * Pass only a function to create a "curried producer" which relieves you
         * from passing the recipe function every time.
         *
         * Only plain objects and arrays are made mutable. All other objects are
         * considered uncopyable.
         *
         * Note: This function is __bound__ to its `Immer` instance.
         *
         * @param {any} base - the initial state
         * @param {Function} recipe - function that receives a proxy of the base state as first argument and which can be freely modified
         * @param {Function} patchListener - optional function that will be called with all the patches produced here
         * @returns {any} a new state, or the initial state if nothing was modified
         */
        this.produce = (base, recipe, patchListener) => {
          if (isFunction$1(base) && !isFunction$1(recipe)) {
            const defaultBase = recipe;
            recipe = base;
            const self = this;
            return function curriedProduce(base2 = defaultBase, ...args) {
              return self.produce(base2, (draft) => recipe.call(this, draft, ...args));
            };
          }
          if (!isFunction$1(recipe))
            die(6);
          if (patchListener !== void 0 && !isFunction$1(patchListener))
            die(7);
          let result;
          if (isDraftable(base)) {
            const scope = enterScope(this);
            const proxy = createProxy(scope, base, void 0);
            let hasError = true;
            try {
              result = recipe(proxy);
              hasError = false;
            } finally {
              if (hasError)
                revokeScope(scope);
              else
                leaveScope(scope);
            }
            usePatchesInScope(scope, patchListener);
            return processResult(result, scope);
          } else if (!base || !isObjectish(base)) {
            result = recipe(base);
            if (result === void 0)
              result = base;
            if (result === NOTHING)
              result = void 0;
            if (this.autoFreeze_)
              freeze(result, true);
            if (patchListener) {
              const p = [];
              const ip = [];
              getPlugin(PluginPatches).generateReplacementPatches_(base, result, {
                patches_: p,
                inversePatches_: ip
              });
              patchListener(p, ip);
            }
            return result;
          } else
            die(1, base);
        };
        this.produceWithPatches = (base, recipe) => {
          if (isFunction$1(base)) {
            return (state, ...args) => this.produceWithPatches(state, (draft) => base(draft, ...args));
          }
          let patches, inversePatches;
          const result = this.produce(base, recipe, (p, ip) => {
            patches = p;
            inversePatches = ip;
          });
          return [result, patches, inversePatches];
        };
        if (isBoolean(config?.autoFreeze))
          this.setAutoFreeze(config.autoFreeze);
        if (isBoolean(config?.useStrictShallowCopy))
          this.setUseStrictShallowCopy(config.useStrictShallowCopy);
        if (isBoolean(config?.useStrictIteration))
          this.setUseStrictIteration(config.useStrictIteration);
      }
      createDraft(base) {
        if (!isDraftable(base))
          die(8);
        if (isDraft(base))
          base = current(base);
        const scope = enterScope(this);
        const proxy = createProxy(scope, base, void 0);
        proxy[DRAFT_STATE].isManual_ = true;
        leaveScope(scope);
        return proxy;
      }
      finishDraft(draft, patchListener) {
        const state = draft && draft[DRAFT_STATE];
        if (!state || !state.isManual_)
          die(9);
        const { scope_: scope } = state;
        usePatchesInScope(scope, patchListener);
        return processResult(void 0, scope);
      }
      /**
       * Pass true to automatically freeze all copies created by Immer.
       *
       * By default, auto-freezing is enabled.
       */
      setAutoFreeze(value) {
        this.autoFreeze_ = value;
      }
      /**
       * Pass true to enable strict shallow copy.
       *
       * By default, immer does not copy the object descriptors such as getter, setter and non-enumrable properties.
       */
      setUseStrictShallowCopy(value) {
        this.useStrictShallowCopy_ = value;
      }
      /**
       * Pass false to use faster iteration that skips non-enumerable properties
       * but still handles symbols for compatibility.
       *
       * By default, strict iteration is enabled (includes all own properties).
       */
      setUseStrictIteration(value) {
        this.useStrictIteration_ = value;
      }
      shouldUseStrictIteration() {
        return this.useStrictIteration_;
      }
      applyPatches(base, patches) {
        let i;
        for (i = patches.length - 1; i >= 0; i--) {
          const patch = patches[i];
          if (patch.path.length === 0 && patch.op === "replace") {
            base = patch.value;
            break;
          }
        }
        if (i > -1) {
          patches = patches.slice(i + 1);
        }
        const applyPatchesImpl = getPlugin(PluginPatches).applyPatches_;
        if (isDraft(base)) {
          return applyPatchesImpl(base, patches);
        }
        return this.produce(
          base,
          (draft) => applyPatchesImpl(draft, patches)
        );
      }
    };
    function createProxy(rootScope, value, parent, key) {
      const [draft, state] = isMap(value) ? getPlugin(PluginMapSet).proxyMap_(value, parent) : isSet(value) ? getPlugin(PluginMapSet).proxySet_(value, parent) : createProxyProxy(value, parent);
      const scope = parent?.scope_ ?? getCurrentScope();
      scope.drafts_.push(draft);
      state.callbacks_ = parent?.callbacks_ ?? [];
      state.key_ = key;
      if (parent && key !== void 0) {
        registerChildFinalizationCallback(parent, state, key);
      } else {
        state.callbacks_.push(function rootDraftCleanup(rootScope2) {
          rootScope2.mapSetPlugin_?.fixSetContents(state);
          const { patchPlugin_ } = rootScope2;
          if (state.modified_ && patchPlugin_) {
            patchPlugin_.generatePatches_(state, [], rootScope2);
          }
        });
      }
      return draft;
    }

    // src/core/current.ts
    function current(value) {
      if (!isDraft(value))
        die(10, value);
      return currentImpl(value);
    }
    function currentImpl(value) {
      if (!isDraftable(value) || isFrozen(value))
        return value;
      const state = value[DRAFT_STATE];
      let copy;
      let strict = true;
      if (state) {
        if (!state.modified_)
          return state.base_;
        state.finalized_ = true;
        copy = shallowCopy(value, state.scope_.immer_.useStrictShallowCopy_);
        strict = state.scope_.immer_.shouldUseStrictIteration();
      } else {
        copy = shallowCopy(value, true);
      }
      each(
        copy,
        (key, childValue) => {
          set(copy, key, currentImpl(childValue));
        },
        strict
      );
      if (state) {
        state.finalized_ = false;
      }
      return copy;
    }

    // src/plugins/patches.ts
    function enablePatches() {
      const errorOffset = 16;
      if (process.env.NODE_ENV !== "production") {
        errors.push(
          'Sets cannot have "replace" patches.',
          function(op) {
            return "Unsupported patch operation: " + op;
          },
          function(path) {
            return "Cannot apply patch, path doesn't resolve: " + path;
          },
          "Patching reserved attributes like __proto__, prototype and constructor is not allowed"
        );
      }
      function getPath(state, path = []) {
        if (state.key_ !== void 0) {
          const parentCopy = state.parent_.copy_ ?? state.parent_.base_;
          const proxyDraft = getProxyDraft(get(parentCopy, state.key_));
          const valueAtKey = get(parentCopy, state.key_);
          if (valueAtKey === void 0) {
            return null;
          }
          if (valueAtKey !== state.draft_ && valueAtKey !== state.base_ && valueAtKey !== state.copy_) {
            return null;
          }
          if (proxyDraft != null && proxyDraft.base_ !== state.base_) {
            return null;
          }
          const isSet2 = state.parent_.type_ === 3 /* Set */;
          let key;
          if (isSet2) {
            const setParent = state.parent_;
            key = Array.from(setParent.drafts_.keys()).indexOf(state.key_);
          } else {
            key = state.key_;
          }
          if (!(isSet2 && parentCopy.size > key || has(parentCopy, key))) {
            return null;
          }
          path.push(key);
        }
        if (state.parent_) {
          return getPath(state.parent_, path);
        }
        path.reverse();
        try {
          resolvePath(state.copy_, path);
        } catch (e) {
          return null;
        }
        return path;
      }
      function resolvePath(base, path) {
        let current2 = base;
        for (let i = 0; i < path.length - 1; i++) {
          const key = path[i];
          current2 = get(current2, key);
          if (!isObjectish(current2) || current2 === null) {
            throw new Error(`Cannot resolve path at '${path.join("/")}'`);
          }
        }
        return current2;
      }
      const REPLACE = "replace";
      const ADD = "add";
      const REMOVE = "remove";
      function generatePatches_(state, basePath, scope) {
        if (state.scope_.processedForPatches_.has(state)) {
          return;
        }
        state.scope_.processedForPatches_.add(state);
        const { patches_, inversePatches_ } = scope;
        switch (state.type_) {
          case 0 /* Object */:
          case 2 /* Map */:
            return generatePatchesFromAssigned(
              state,
              basePath,
              patches_,
              inversePatches_
            );
          case 1 /* Array */:
            return generateArrayPatches(
              state,
              basePath,
              patches_,
              inversePatches_
            );
          case 3 /* Set */:
            return generateSetPatches(
              state,
              basePath,
              patches_,
              inversePatches_
            );
        }
      }
      function generateArrayPatches(state, basePath, patches, inversePatches) {
        let { base_, assigned_ } = state;
        let copy_ = state.copy_;
        if (copy_.length < base_.length) {
          [base_, copy_] = [copy_, base_];
          [patches, inversePatches] = [inversePatches, patches];
        }
        const allReassigned = state.allIndicesReassigned_ === true;
        for (let i = 0; i < base_.length; i++) {
          const copiedItem = copy_[i];
          const baseItem = base_[i];
          const isAssigned = allReassigned || assigned_?.get(i.toString());
          if (isAssigned && copiedItem !== baseItem) {
            const childState = copiedItem?.[DRAFT_STATE];
            if (childState && childState.modified_) {
              continue;
            }
            const path = basePath.concat([i]);
            patches.push({
              op: REPLACE,
              path,
              // Need to maybe clone it, as it can in fact be the original value
              // due to the base/copy inversion at the start of this function
              value: clonePatchValueIfNeeded(copiedItem)
            });
            inversePatches.push({
              op: REPLACE,
              path,
              value: clonePatchValueIfNeeded(baseItem)
            });
          }
        }
        for (let i = base_.length; i < copy_.length; i++) {
          const path = basePath.concat([i]);
          patches.push({
            op: ADD,
            path,
            // Need to maybe clone it, as it can in fact be the original value
            // due to the base/copy inversion at the start of this function
            value: clonePatchValueIfNeeded(copy_[i])
          });
        }
        for (let i = copy_.length - 1; base_.length <= i; --i) {
          const path = basePath.concat([i]);
          inversePatches.push({
            op: REMOVE,
            path
          });
        }
      }
      function generatePatchesFromAssigned(state, basePath, patches, inversePatches) {
        const { base_, copy_, type_ } = state;
        each(state.assigned_, (key, assignedValue) => {
          const origValue = get(base_, key, type_);
          const value = get(copy_, key, type_);
          const op = !assignedValue ? REMOVE : has(base_, key) ? REPLACE : ADD;
          if (origValue === value && op === REPLACE)
            return;
          const path = basePath.concat(key);
          patches.push(
            op === REMOVE ? { op, path } : { op, path, value: clonePatchValueIfNeeded(value) }
          );
          inversePatches.push(
            op === ADD ? { op: REMOVE, path } : op === REMOVE ? { op: ADD, path, value: clonePatchValueIfNeeded(origValue) } : { op: REPLACE, path, value: clonePatchValueIfNeeded(origValue) }
          );
        });
      }
      function generateSetPatches(state, basePath, patches, inversePatches) {
        let { base_, copy_ } = state;
        let i = 0;
        base_.forEach((value) => {
          if (!copy_.has(value)) {
            const path = basePath.concat([i]);
            patches.push({
              op: REMOVE,
              path,
              value
            });
            inversePatches.unshift({
              op: ADD,
              path,
              value
            });
          }
          i++;
        });
        i = 0;
        copy_.forEach((value) => {
          if (!base_.has(value)) {
            const path = basePath.concat([i]);
            patches.push({
              op: ADD,
              path,
              value
            });
            inversePatches.unshift({
              op: REMOVE,
              path,
              value
            });
          }
          i++;
        });
      }
      function generateReplacementPatches_(baseValue, replacement, scope) {
        const { patches_, inversePatches_ } = scope;
        patches_.push({
          op: REPLACE,
          path: [],
          value: replacement === NOTHING ? void 0 : replacement
        });
        inversePatches_.push({
          op: REPLACE,
          path: [],
          value: baseValue
        });
      }
      function applyPatches_(draft, patches) {
        patches.forEach((patch) => {
          const { path, op } = patch;
          let base = draft;
          for (let i = 0; i < path.length - 1; i++) {
            const parentType = getArchtype(base);
            let p = path[i];
            if (typeof p !== "string" && typeof p !== "number") {
              p = "" + p;
            }
            if ((parentType === 0 /* Object */ || parentType === 1 /* Array */) && (p === "__proto__" || p === CONSTRUCTOR))
              die(errorOffset + 3);
            if (isFunction$1(base) && p === PROTOTYPE)
              die(errorOffset + 3);
            base = get(base, p);
            if (!isObjectish(base))
              die(errorOffset + 2, path.join("/"));
          }
          const type = getArchtype(base);
          const value = deepClonePatchValue(patch.value);
          const key = path[path.length - 1];
          switch (op) {
            case REPLACE:
              switch (type) {
                case 2 /* Map */:
                  return base.set(key, value);
                case 3 /* Set */:
                  die(errorOffset);
                default:
                  return base[key] = value;
              }
            case ADD:
              switch (type) {
                case 1 /* Array */:
                  return key === "-" ? base.push(value) : base.splice(key, 0, value);
                case 2 /* Map */:
                  return base.set(key, value);
                case 3 /* Set */:
                  return base.add(value);
                default:
                  return base[key] = value;
              }
            case REMOVE:
              switch (type) {
                case 1 /* Array */:
                  return base.splice(key, 1);
                case 2 /* Map */:
                  return base.delete(key);
                case 3 /* Set */:
                  return base.delete(patch.value);
                default:
                  return delete base[key];
              }
            default:
              die(errorOffset + 1, op);
          }
        });
        return draft;
      }
      function deepClonePatchValue(obj) {
        if (!isDraftable(obj))
          return obj;
        if (isArray(obj))
          return obj.map(deepClonePatchValue);
        if (isMap(obj))
          return new Map(
            Array.from(obj.entries()).map(([k, v]) => [k, deepClonePatchValue(v)])
          );
        if (isSet(obj))
          return new Set(Array.from(obj).map(deepClonePatchValue));
        const cloned = Object.create(getPrototypeOf(obj));
        for (const key in obj)
          cloned[key] = deepClonePatchValue(obj[key]);
        if (has(obj, DRAFTABLE))
          cloned[DRAFTABLE] = obj[DRAFTABLE];
        return cloned;
      }
      function clonePatchValueIfNeeded(obj) {
        if (isDraft(obj)) {
          return deepClonePatchValue(obj);
        } else
          return obj;
      }
      loadPlugin(PluginPatches, {
        applyPatches_,
        generatePatches_,
        generateReplacementPatches_,
        getPath
      });
    }

    // src/immer.ts
    var immer = new Immer2();
    var produce = immer.produce;
    var produceWithPatches = /* @__PURE__ */ immer.produceWithPatches.bind(
      immer
    );
    var applyPatches = /* @__PURE__ */ immer.applyPatches.bind(immer);

    // src/devModeChecks/identityFunctionCheck.ts
    var runIdentityFunctionCheck = (resultFunc, inputSelectorsResults, outputSelectorResult) => {
      if (inputSelectorsResults.length === 1 && inputSelectorsResults[0] === outputSelectorResult) {
        let isInputSameAsOutput = false;
        try {
          const emptyObject = {};
          if (resultFunc(emptyObject) === emptyObject)
            isInputSameAsOutput = true;
        } catch {
        }
        if (isInputSameAsOutput) {
          let stack = void 0;
          try {
            throw new Error();
          } catch (e) {
            ({ stack } = e);
          }
          console.warn(
            "The result function returned its own inputs without modification. e.g\n`createSelector([state => state.todos], todos => todos)`\nThis could lead to inefficient memoization and unnecessary re-renders.\nEnsure transformation logic is in the result function, and extraction logic is in the input selectors.",
            { stack }
          );
        }
      }
    };

    // src/devModeChecks/inputStabilityCheck.ts
    var runInputStabilityCheck = (inputSelectorResultsObject, options, inputSelectorArgs) => {
      const { memoize, memoizeOptions } = options;
      const { inputSelectorResults, inputSelectorResultsCopy } = inputSelectorResultsObject;
      const createAnEmptyObject = memoize(() => ({}), ...memoizeOptions);
      const areInputSelectorResultsEqual = createAnEmptyObject.apply(null, inputSelectorResults) === createAnEmptyObject.apply(null, inputSelectorResultsCopy);
      if (!areInputSelectorResultsEqual) {
        let stack = void 0;
        try {
          throw new Error();
        } catch (e) {
          ({ stack } = e);
        }
        console.warn(
          "An input selector returned a different result when passed same arguments.\nThis means your output selector will likely run more frequently than intended.\nAvoid returning a new reference inside your input selector, e.g.\n`createSelector([state => state.todos.map(todo => todo.id)], todoIds => todoIds.length)`",
          {
            arguments: inputSelectorArgs,
            firstInputs: inputSelectorResults,
            secondInputs: inputSelectorResultsCopy,
            stack
          }
        );
      }
    };

    // src/devModeChecks/setGlobalDevModeChecks.ts
    var globalDevModeChecks = {
      inputStabilityCheck: "once",
      identityFunctionCheck: "once"
    };
    function assertIsFunction(func, errorMessage = `expected a function, instead received ${typeof func}`) {
      if (typeof func !== "function") {
        throw new TypeError(errorMessage);
      }
    }
    function assertIsObject(object, errorMessage = `expected an object, instead received ${typeof object}`) {
      if (typeof object !== "object") {
        throw new TypeError(errorMessage);
      }
    }
    function assertIsArrayOfFunctions(array, errorMessage = `expected all items to be functions, instead received the following types: `) {
      if (!array.every((item) => typeof item === "function")) {
        const itemTypes = array.map(
          (item) => typeof item === "function" ? `function ${item.name || "unnamed"}()` : typeof item
        ).join(", ");
        throw new TypeError(`${errorMessage}[${itemTypes}]`);
      }
    }
    var ensureIsArray = (item) => {
      return Array.isArray(item) ? item : [item];
    };
    function getDependencies(createSelectorArgs) {
      const dependencies = Array.isArray(createSelectorArgs[0]) ? createSelectorArgs[0] : createSelectorArgs;
      assertIsArrayOfFunctions(
        dependencies,
        `createSelector expects all input-selectors to be functions, but received the following types: `
      );
      return dependencies;
    }
    function collectInputSelectorResults(dependencies, inputSelectorArgs) {
      const inputSelectorResults = [];
      const { length } = dependencies;
      for (let i = 0; i < length; i++) {
        inputSelectorResults.push(dependencies[i].apply(null, inputSelectorArgs));
      }
      return inputSelectorResults;
    }
    var getDevModeChecksExecutionInfo = (firstRun, devModeChecks) => {
      const { identityFunctionCheck, inputStabilityCheck } = {
        ...globalDevModeChecks,
        ...devModeChecks
      };
      return {
        identityFunctionCheck: {
          shouldRun: identityFunctionCheck === "always" || identityFunctionCheck === "once" && firstRun,
          run: runIdentityFunctionCheck
        },
        inputStabilityCheck: {
          shouldRun: inputStabilityCheck === "always" || inputStabilityCheck === "once" && firstRun,
          run: runInputStabilityCheck
        }
      };
    };

    // src/weakMapMemoize.ts
    var StrongRef = class {
      constructor(value) {
        this.value = value;
      }
      deref() {
        return this.value;
      }
    };
    var Ref = typeof WeakRef !== "undefined" ? WeakRef : StrongRef;
    var UNTERMINATED = 0;
    var TERMINATED = 1;
    function createCacheNode() {
      return {
        s: UNTERMINATED,
        v: void 0,
        o: null,
        p: null
      };
    }
    function weakMapMemoize(func, options = {}) {
      let fnNode = createCacheNode();
      const { resultEqualityCheck } = options;
      let lastResult;
      let resultsCount = 0;
      function memoized() {
        let cacheNode = fnNode;
        const { length } = arguments;
        for (let i = 0, l = length; i < l; i++) {
          const arg = arguments[i];
          if (typeof arg === "function" || typeof arg === "object" && arg !== null) {
            let objectCache = cacheNode.o;
            if (objectCache === null) {
              cacheNode.o = objectCache = /* @__PURE__ */ new WeakMap();
            }
            const objectNode = objectCache.get(arg);
            if (objectNode === void 0) {
              cacheNode = createCacheNode();
              objectCache.set(arg, cacheNode);
            } else {
              cacheNode = objectNode;
            }
          } else {
            let primitiveCache = cacheNode.p;
            if (primitiveCache === null) {
              cacheNode.p = primitiveCache = /* @__PURE__ */ new Map();
            }
            const primitiveNode = primitiveCache.get(arg);
            if (primitiveNode === void 0) {
              cacheNode = createCacheNode();
              primitiveCache.set(arg, cacheNode);
            } else {
              cacheNode = primitiveNode;
            }
          }
        }
        const terminatedNode = cacheNode;
        let result;
        if (cacheNode.s === TERMINATED) {
          result = cacheNode.v;
        } else {
          result = func.apply(null, arguments);
          resultsCount++;
          if (resultEqualityCheck) {
            const lastResultValue = lastResult?.deref?.() ?? lastResult;
            if (lastResultValue != null && resultEqualityCheck(lastResultValue, result)) {
              result = lastResultValue;
              resultsCount !== 0 && resultsCount--;
            }
            const needsWeakRef = typeof result === "object" && result !== null || typeof result === "function";
            lastResult = needsWeakRef ? new Ref(result) : result;
          }
        }
        terminatedNode.s = TERMINATED;
        terminatedNode.v = result;
        return result;
      }
      memoized.clearCache = () => {
        fnNode = createCacheNode();
        memoized.resetResultsCount();
      };
      memoized.resultsCount = () => resultsCount;
      memoized.resetResultsCount = () => {
        resultsCount = 0;
      };
      return memoized;
    }

    // src/createSelectorCreator.ts
    function createSelectorCreator(memoizeOrOptions, ...memoizeOptionsFromArgs) {
      const createSelectorCreatorOptions = typeof memoizeOrOptions === "function" ? {
        memoize: memoizeOrOptions,
        memoizeOptions: memoizeOptionsFromArgs
      } : memoizeOrOptions;
      const createSelector2 = (...createSelectorArgs) => {
        let recomputations = 0;
        let dependencyRecomputations = 0;
        let lastResult;
        let directlyPassedOptions = {};
        let resultFunc = createSelectorArgs.pop();
        if (typeof resultFunc === "object") {
          directlyPassedOptions = resultFunc;
          resultFunc = createSelectorArgs.pop();
        }
        assertIsFunction(
          resultFunc,
          `createSelector expects an output function after the inputs, but received: [${typeof resultFunc}]`
        );
        const combinedOptions = {
          ...createSelectorCreatorOptions,
          ...directlyPassedOptions
        };
        const {
          memoize,
          memoizeOptions = [],
          argsMemoize = weakMapMemoize,
          argsMemoizeOptions = [],
          devModeChecks = {}
        } = combinedOptions;
        const finalMemoizeOptions = ensureIsArray(memoizeOptions);
        const finalArgsMemoizeOptions = ensureIsArray(argsMemoizeOptions);
        const dependencies = getDependencies(createSelectorArgs);
        const memoizedResultFunc = memoize(function recomputationWrapper() {
          recomputations++;
          return resultFunc.apply(
            null,
            arguments
          );
        }, ...finalMemoizeOptions);
        let firstRun = true;
        const selector = argsMemoize(function dependenciesChecker() {
          dependencyRecomputations++;
          const inputSelectorResults = collectInputSelectorResults(
            dependencies,
            arguments
          );
          lastResult = memoizedResultFunc.apply(null, inputSelectorResults);
          if (process.env.NODE_ENV !== "production") {
            const { identityFunctionCheck, inputStabilityCheck } = getDevModeChecksExecutionInfo(firstRun, devModeChecks);
            if (identityFunctionCheck.shouldRun) {
              identityFunctionCheck.run(
                resultFunc,
                inputSelectorResults,
                lastResult
              );
            }
            if (inputStabilityCheck.shouldRun) {
              const inputSelectorResultsCopy = collectInputSelectorResults(
                dependencies,
                arguments
              );
              inputStabilityCheck.run(
                { inputSelectorResults, inputSelectorResultsCopy },
                { memoize, memoizeOptions: finalMemoizeOptions },
                arguments
              );
            }
            if (firstRun)
              firstRun = false;
          }
          return lastResult;
        }, ...finalArgsMemoizeOptions);
        return Object.assign(selector, {
          resultFunc,
          memoizedResultFunc,
          dependencies,
          dependencyRecomputations: () => dependencyRecomputations,
          resetDependencyRecomputations: () => {
            dependencyRecomputations = 0;
          },
          lastResult: () => lastResult,
          recomputations: () => recomputations,
          resetRecomputations: () => {
            recomputations = 0;
          },
          memoize,
          argsMemoize
        });
      };
      Object.assign(createSelector2, {
        withTypes: () => createSelector2
      });
      return createSelector2;
    }
    var createSelector = /* @__PURE__ */ createSelectorCreator(weakMapMemoize);

    // src/createStructuredSelector.ts
    var createStructuredSelector = Object.assign(
      (inputSelectorsObject, selectorCreator = createSelector) => {
        assertIsObject(
          inputSelectorsObject,
          `createStructuredSelector expects first argument to be an object where each property is a selector, instead received a ${typeof inputSelectorsObject}`
        );
        const inputSelectorKeys = Object.keys(inputSelectorsObject);
        const dependencies = inputSelectorKeys.map(
          (key) => inputSelectorsObject[key]
        );
        const structuredSelector = selectorCreator(
          dependencies,
          (...inputSelectorResults) => {
            return inputSelectorResults.reduce((composition, value, index) => {
              composition[inputSelectorKeys[index]] = value;
              return composition;
            }, {});
          }
        );
        return structuredSelector;
      },
      { withTypes: () => createStructuredSelector }
    );

    // src/index.ts

    // src/tsHelpers.ts
    var hasMatchFunction = (v) => {
      return v && typeof v.match === "function";
    };

    // src/createAction.ts
    function createAction(type, prepareAction) {
      function actionCreator(...args) {
        if (prepareAction) {
          let prepared = prepareAction(...args);
          if (!prepared) {
            throw new Error(process.env.NODE_ENV === "production" ? formatProdErrorMessage(0) : "prepareAction did not return an object");
          }
          return {
            type,
            payload: prepared.payload,
            ..."meta" in prepared && {
              meta: prepared.meta
            },
            ..."error" in prepared && {
              error: prepared.error
            }
          };
        }
        return {
          type,
          payload: args[0]
        };
      }
      actionCreator.toString = () => `${type}`;
      actionCreator.type = type;
      actionCreator.match = (action) => isAction(action) && action.type === type;
      return actionCreator;
    }
    function freezeDraftable(val) {
      return isDraftable(val) ? produce(val, () => {
      }) : val;
    }
    function getOrInsertComputed$1(map, key, compute) {
      if (map.has(key)) return map.get(key);
      return map.set(key, compute(key)).get(key);
    }

    // src/autoBatchEnhancer.ts
    var SHOULD_AUTOBATCH = "RTK_autoBatch";
    var prepareAutoBatched = () => (payload) => ({
      payload,
      meta: {
        [SHOULD_AUTOBATCH]: true
      }
    });

    // src/mapBuilders.ts
    function executeReducerBuilderCallback(builderCallback) {
      const actionsMap = {};
      const actionMatchers = [];
      let defaultCaseReducer;
      const builder = {
        addCase(typeOrActionCreator, reducer) {
          if (process.env.NODE_ENV !== "production") {
            if (actionMatchers.length > 0) {
              throw new Error(process.env.NODE_ENV === "production" ? formatProdErrorMessage(26) : "`builder.addCase` should only be called before calling `builder.addMatcher`");
            }
            if (defaultCaseReducer) {
              throw new Error(process.env.NODE_ENV === "production" ? formatProdErrorMessage(27) : "`builder.addCase` should only be called before calling `builder.addDefaultCase`");
            }
          }
          const type = typeof typeOrActionCreator === "string" ? typeOrActionCreator : typeOrActionCreator.type;
          if (!type) {
            throw new Error(process.env.NODE_ENV === "production" ? formatProdErrorMessage(28) : "`builder.addCase` cannot be called with an empty action type");
          }
          if (type in actionsMap) {
            throw new Error(process.env.NODE_ENV === "production" ? formatProdErrorMessage(29) : `\`builder.addCase\` cannot be called with two reducers for the same action type '${type}'`);
          }
          actionsMap[type] = reducer;
          return builder;
        },
        addAsyncThunk(asyncThunk, reducers) {
          if (process.env.NODE_ENV !== "production") {
            if (defaultCaseReducer) {
              throw new Error(process.env.NODE_ENV === "production" ? formatProdErrorMessage(43) : "`builder.addAsyncThunk` should only be called before calling `builder.addDefaultCase`");
            }
          }
          if (reducers.pending) actionsMap[asyncThunk.pending.type] = reducers.pending;
          if (reducers.rejected) actionsMap[asyncThunk.rejected.type] = reducers.rejected;
          if (reducers.fulfilled) actionsMap[asyncThunk.fulfilled.type] = reducers.fulfilled;
          if (reducers.settled) actionMatchers.push({
            matcher: asyncThunk.settled,
            reducer: reducers.settled
          });
          return builder;
        },
        addMatcher(matcher, reducer) {
          if (process.env.NODE_ENV !== "production") {
            if (defaultCaseReducer) {
              throw new Error(process.env.NODE_ENV === "production" ? formatProdErrorMessage(30) : "`builder.addMatcher` should only be called before calling `builder.addDefaultCase`");
            }
          }
          actionMatchers.push({
            matcher,
            reducer
          });
          return builder;
        },
        addDefaultCase(reducer) {
          if (process.env.NODE_ENV !== "production") {
            if (defaultCaseReducer) {
              throw new Error(process.env.NODE_ENV === "production" ? formatProdErrorMessage(31) : "`builder.addDefaultCase` can only be called once");
            }
          }
          defaultCaseReducer = reducer;
          return builder;
        }
      };
      builderCallback(builder);
      return [actionsMap, actionMatchers, defaultCaseReducer];
    }

    // src/createReducer.ts
    function isStateFunction(x) {
      return typeof x === "function";
    }
    function createReducer(initialState, mapOrBuilderCallback) {
      if (process.env.NODE_ENV !== "production") {
        if (typeof mapOrBuilderCallback === "object") {
          throw new Error(process.env.NODE_ENV === "production" ? formatProdErrorMessage(8) : "The object notation for `createReducer` has been removed. Please use the 'builder callback' notation instead: https://redux-toolkit.js.org/api/createReducer");
        }
      }
      let [actionsMap, finalActionMatchers, finalDefaultCaseReducer] = executeReducerBuilderCallback(mapOrBuilderCallback);
      let getInitialState;
      if (isStateFunction(initialState)) {
        getInitialState = () => freezeDraftable(initialState());
      } else {
        const frozenInitialState = freezeDraftable(initialState);
        getInitialState = () => frozenInitialState;
      }
      function reducer(state = getInitialState(), action) {
        let caseReducers = [actionsMap[action.type], ...finalActionMatchers.filter(({
          matcher
        }) => matcher(action)).map(({
          reducer: reducer2
        }) => reducer2)];
        if (caseReducers.filter((cr) => !!cr).length === 0) {
          caseReducers = [finalDefaultCaseReducer];
        }
        return caseReducers.reduce((previousState, caseReducer) => {
          if (caseReducer) {
            if (isDraft(previousState)) {
              const draft = previousState;
              const result = caseReducer(draft, action);
              if (result === void 0) {
                return previousState;
              }
              return result;
            } else if (!isDraftable(previousState)) {
              const result = caseReducer(previousState, action);
              if (result === void 0) {
                if (previousState === null) {
                  return previousState;
                }
                throw Error("A case reducer on a non-draftable value must not return undefined");
              }
              return result;
            } else {
              return produce(previousState, (draft) => {
                return caseReducer(draft, action);
              });
            }
          }
          return previousState;
        }, state);
      }
      reducer.getInitialState = getInitialState;
      return reducer;
    }

    // src/matchers.ts
    var matches = (matcher, action) => {
      if (hasMatchFunction(matcher)) {
        return matcher.match(action);
      } else {
        return matcher(action);
      }
    };
    function isAnyOf(...matchers) {
      return (action) => {
        return matchers.some((matcher) => matches(matcher, action));
      };
    }
    function isAllOf(...matchers) {
      return (action) => {
        return matchers.every((matcher) => matches(matcher, action));
      };
    }
    function hasExpectedRequestMetadata(action, validStatus) {
      if (!action || !action.meta) return false;
      const hasValidRequestId = typeof action.meta.requestId === "string";
      const hasValidRequestStatus = validStatus.indexOf(action.meta.requestStatus) > -1;
      return hasValidRequestId && hasValidRequestStatus;
    }
    function isAsyncThunkArray(a) {
      return typeof a[0] === "function" && "pending" in a[0] && "fulfilled" in a[0] && "rejected" in a[0];
    }
    function isPending(...asyncThunks) {
      if (asyncThunks.length === 0) {
        return (action) => hasExpectedRequestMetadata(action, ["pending"]);
      }
      if (!isAsyncThunkArray(asyncThunks)) {
        return isPending()(asyncThunks[0]);
      }
      return isAnyOf(...asyncThunks.map((asyncThunk) => asyncThunk.pending));
    }
    function isRejected(...asyncThunks) {
      if (asyncThunks.length === 0) {
        return (action) => hasExpectedRequestMetadata(action, ["rejected"]);
      }
      if (!isAsyncThunkArray(asyncThunks)) {
        return isRejected()(asyncThunks[0]);
      }
      return isAnyOf(...asyncThunks.map((asyncThunk) => asyncThunk.rejected));
    }
    function isRejectedWithValue(...asyncThunks) {
      const hasFlag = (action) => {
        return action && action.meta && action.meta.rejectedWithValue;
      };
      if (asyncThunks.length === 0) {
        return isAllOf(isRejected(...asyncThunks), hasFlag);
      }
      if (!isAsyncThunkArray(asyncThunks)) {
        return isRejectedWithValue()(asyncThunks[0]);
      }
      return isAllOf(isRejected(...asyncThunks), hasFlag);
    }
    function isFulfilled(...asyncThunks) {
      if (asyncThunks.length === 0) {
        return (action) => hasExpectedRequestMetadata(action, ["fulfilled"]);
      }
      if (!isAsyncThunkArray(asyncThunks)) {
        return isFulfilled()(asyncThunks[0]);
      }
      return isAnyOf(...asyncThunks.map((asyncThunk) => asyncThunk.fulfilled));
    }
    function isAsyncThunkAction(...asyncThunks) {
      if (asyncThunks.length === 0) {
        return (action) => hasExpectedRequestMetadata(action, ["pending", "fulfilled", "rejected"]);
      }
      if (!isAsyncThunkArray(asyncThunks)) {
        return isAsyncThunkAction()(asyncThunks[0]);
      }
      return isAnyOf(...asyncThunks.flatMap((asyncThunk) => [asyncThunk.pending, asyncThunk.rejected, asyncThunk.fulfilled]));
    }

    // src/nanoid.ts
    var urlAlphabet = "ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW";
    var nanoid = (size = 21) => {
      let id = "";
      let i = size;
      while (i--) {
        id += urlAlphabet[Math.random() * 64 | 0];
      }
      return id;
    };

    // src/createAsyncThunk.ts
    var commonProperties = ["name", "message", "stack", "code"];
    var RejectWithValue = class {
      constructor(payload, meta) {
        this.payload = payload;
        this.meta = meta;
      }
      /*
      type-only property to distinguish between RejectWithValue and FulfillWithMeta
      does not exist at runtime
      */
      _type;
    };
    var FulfillWithMeta = class {
      constructor(payload, meta) {
        this.payload = payload;
        this.meta = meta;
      }
      /*
      type-only property to distinguish between RejectWithValue and FulfillWithMeta
      does not exist at runtime
      */
      _type;
    };
    var miniSerializeError = (value) => {
      if (typeof value === "object" && value !== null) {
        const simpleError = {};
        for (const property of commonProperties) {
          if (typeof value[property] === "string") {
            simpleError[property] = value[property];
          }
        }
        return simpleError;
      }
      return {
        message: String(value)
      };
    };
    var externalAbortMessage = "External signal was aborted";
    var createAsyncThunk = /* @__PURE__ */ (() => {
      function createAsyncThunk2(typePrefix, payloadCreator, options) {
        const fulfilled = createAction(typePrefix + "/fulfilled", (payload, requestId, arg, meta) => ({
          payload,
          meta: {
            ...meta || {},
            arg,
            requestId,
            requestStatus: "fulfilled"
          }
        }));
        const pending = createAction(typePrefix + "/pending", (requestId, arg, meta) => ({
          payload: void 0,
          meta: {
            ...meta || {},
            arg,
            requestId,
            requestStatus: "pending"
          }
        }));
        const rejected = createAction(typePrefix + "/rejected", (error, requestId, arg, payload, meta) => ({
          payload,
          error: (options && options.serializeError || miniSerializeError)(error || "Rejected"),
          meta: {
            ...meta || {},
            arg,
            requestId,
            rejectedWithValue: !!payload,
            requestStatus: "rejected",
            aborted: error?.name === "AbortError",
            condition: error?.name === "ConditionError"
          }
        }));
        function actionCreator(arg, {
          signal
        } = {}) {
          return (dispatch, getState, extra) => {
            const requestId = options?.idGenerator ? options.idGenerator(arg) : nanoid();
            const abortController = new AbortController();
            let abortHandler;
            let abortReason;
            function abort(reason) {
              abortReason = reason;
              abortController.abort();
            }
            if (signal) {
              if (signal.aborted) {
                abort(externalAbortMessage);
              } else {
                signal.addEventListener("abort", () => abort(externalAbortMessage), {
                  once: true
                });
              }
            }
            const promise = async function() {
              let finalAction;
              try {
                let conditionResult = options?.condition?.(arg, {
                  getState,
                  extra
                });
                if (isThenable(conditionResult)) {
                  conditionResult = await conditionResult;
                }
                if (conditionResult === false || abortController.signal.aborted) {
                  throw {
                    name: "ConditionError",
                    message: "Aborted due to condition callback returning false."
                  };
                }
                const abortedPromise = new Promise((_, reject) => {
                  abortHandler = () => {
                    reject({
                      name: "AbortError",
                      message: abortReason || "Aborted"
                    });
                  };
                  abortController.signal.addEventListener("abort", abortHandler, {
                    once: true
                  });
                });
                dispatch(pending(requestId, arg, options?.getPendingMeta?.({
                  requestId,
                  arg
                }, {
                  getState,
                  extra
                })));
                finalAction = await Promise.race([abortedPromise, Promise.resolve(payloadCreator(arg, {
                  dispatch,
                  getState,
                  extra,
                  requestId,
                  signal: abortController.signal,
                  abort,
                  rejectWithValue: (value, meta) => {
                    return new RejectWithValue(value, meta);
                  },
                  fulfillWithValue: (value, meta) => {
                    return new FulfillWithMeta(value, meta);
                  }
                })).then((result) => {
                  if (result instanceof RejectWithValue) {
                    throw result;
                  }
                  if (result instanceof FulfillWithMeta) {
                    return fulfilled(result.payload, requestId, arg, result.meta);
                  }
                  return fulfilled(result, requestId, arg);
                })]);
              } catch (err) {
                finalAction = err instanceof RejectWithValue ? rejected(null, requestId, arg, err.payload, err.meta) : rejected(err, requestId, arg);
              } finally {
                if (abortHandler) {
                  abortController.signal.removeEventListener("abort", abortHandler);
                }
              }
              const skipDispatch = options && !options.dispatchConditionRejection && rejected.match(finalAction) && finalAction.meta.condition;
              if (!skipDispatch) {
                dispatch(finalAction);
              }
              return finalAction;
            }();
            return Object.assign(promise, {
              abort,
              requestId,
              arg,
              unwrap() {
                return promise.then(unwrapResult);
              }
            });
          };
        }
        return Object.assign(actionCreator, {
          pending,
          rejected,
          fulfilled,
          settled: isAnyOf(rejected, fulfilled),
          typePrefix
        });
      }
      createAsyncThunk2.withTypes = () => createAsyncThunk2;
      return createAsyncThunk2;
    })();
    function unwrapResult(action) {
      if (action.meta && action.meta.rejectedWithValue) {
        throw action.payload;
      }
      if (action.error) {
        throw action.error;
      }
      return action.payload;
    }
    function isThenable(value) {
      return value !== null && typeof value === "object" && typeof value.then === "function";
    }

    // src/createSlice.ts
    var asyncThunkSymbol = /* @__PURE__ */ Symbol.for("rtk-slice-createasyncthunk");
    function getType(slice, actionKey) {
      return `${slice}/${actionKey}`;
    }
    function buildCreateSlice({
      creators
    } = {}) {
      const cAT = creators?.asyncThunk?.[asyncThunkSymbol];
      return function createSlice2(options) {
        const {
          name,
          reducerPath = name
        } = options;
        if (!name) {
          throw new Error(process.env.NODE_ENV === "production" ? formatProdErrorMessage(11) : "`name` is a required option for createSlice");
        }
        if (typeof process !== "undefined" && process.env.NODE_ENV === "development") {
          if (options.initialState === void 0) {
            console.error("You must provide an `initialState` value that is not `undefined`. You may have misspelled `initialState`");
          }
        }
        const reducers = (typeof options.reducers === "function" ? options.reducers(buildReducerCreators()) : options.reducers) || {};
        const reducerNames = Object.keys(reducers);
        const context = {
          sliceCaseReducersByName: {},
          sliceCaseReducersByType: {},
          actionCreators: {},
          sliceMatchers: []
        };
        const contextMethods = {
          addCase(typeOrActionCreator, reducer2) {
            const type = typeof typeOrActionCreator === "string" ? typeOrActionCreator : typeOrActionCreator.type;
            if (!type) {
              throw new Error(process.env.NODE_ENV === "production" ? formatProdErrorMessage(12) : "`context.addCase` cannot be called with an empty action type");
            }
            if (type in context.sliceCaseReducersByType) {
              throw new Error(process.env.NODE_ENV === "production" ? formatProdErrorMessage(13) : "`context.addCase` cannot be called with two reducers for the same action type: " + type);
            }
            context.sliceCaseReducersByType[type] = reducer2;
            return contextMethods;
          },
          addMatcher(matcher, reducer2) {
            context.sliceMatchers.push({
              matcher,
              reducer: reducer2
            });
            return contextMethods;
          },
          exposeAction(name2, actionCreator) {
            context.actionCreators[name2] = actionCreator;
            return contextMethods;
          },
          exposeCaseReducer(name2, reducer2) {
            context.sliceCaseReducersByName[name2] = reducer2;
            return contextMethods;
          }
        };
        reducerNames.forEach((reducerName) => {
          const reducerDefinition = reducers[reducerName];
          const reducerDetails = {
            reducerName,
            type: getType(name, reducerName),
            createNotation: typeof options.reducers === "function"
          };
          if (isAsyncThunkSliceReducerDefinition(reducerDefinition)) {
            handleThunkCaseReducerDefinition(reducerDetails, reducerDefinition, contextMethods, cAT);
          } else {
            handleNormalReducerDefinition(reducerDetails, reducerDefinition, contextMethods);
          }
        });
        function buildReducer() {
          if (process.env.NODE_ENV !== "production") {
            if (typeof options.extraReducers === "object") {
              throw new Error(process.env.NODE_ENV === "production" ? formatProdErrorMessage(14) : "The object notation for `createSlice.extraReducers` has been removed. Please use the 'builder callback' notation instead: https://redux-toolkit.js.org/api/createSlice");
            }
          }
          const [extraReducers = {}, actionMatchers = [], defaultCaseReducer = void 0] = typeof options.extraReducers === "function" ? executeReducerBuilderCallback(options.extraReducers) : [options.extraReducers];
          const finalCaseReducers = {
            ...extraReducers,
            ...context.sliceCaseReducersByType
          };
          return createReducer(options.initialState, (builder) => {
            for (let key in finalCaseReducers) {
              builder.addCase(key, finalCaseReducers[key]);
            }
            for (let sM of context.sliceMatchers) {
              builder.addMatcher(sM.matcher, sM.reducer);
            }
            for (let m of actionMatchers) {
              builder.addMatcher(m.matcher, m.reducer);
            }
            if (defaultCaseReducer) {
              builder.addDefaultCase(defaultCaseReducer);
            }
          });
        }
        const selectSelf = (state) => state;
        const injectedSelectorCache = /* @__PURE__ */ new Map();
        const injectedStateCache = /* @__PURE__ */ new WeakMap();
        let _reducer;
        function reducer(state, action) {
          if (!_reducer) _reducer = buildReducer();
          return _reducer(state, action);
        }
        function getInitialState() {
          if (!_reducer) _reducer = buildReducer();
          return _reducer.getInitialState();
        }
        function makeSelectorProps(reducerPath2, injected = false) {
          function selectSlice(state) {
            let sliceState = state[reducerPath2];
            if (typeof sliceState === "undefined") {
              if (injected) {
                sliceState = getOrInsertComputed$1(injectedStateCache, selectSlice, getInitialState);
              } else if (process.env.NODE_ENV !== "production") {
                throw new Error(process.env.NODE_ENV === "production" ? formatProdErrorMessage(15) : "selectSlice returned undefined for an uninjected slice reducer");
              }
            }
            return sliceState;
          }
          function getSelectors(selectState = selectSelf) {
            const selectorCache = getOrInsertComputed$1(injectedSelectorCache, injected, () => /* @__PURE__ */ new WeakMap());
            return getOrInsertComputed$1(selectorCache, selectState, () => {
              const map = {};
              for (const [name2, selector] of Object.entries(options.selectors ?? {})) {
                map[name2] = wrapSelector(selector, selectState, () => getOrInsertComputed$1(injectedStateCache, selectState, getInitialState), injected);
              }
              return map;
            });
          }
          return {
            reducerPath: reducerPath2,
            getSelectors,
            get selectors() {
              return getSelectors(selectSlice);
            },
            selectSlice
          };
        }
        const slice = {
          name,
          reducer,
          actions: context.actionCreators,
          caseReducers: context.sliceCaseReducersByName,
          getInitialState,
          ...makeSelectorProps(reducerPath),
          injectInto(injectable, {
            reducerPath: pathOpt,
            ...config
          } = {}) {
            const newReducerPath = pathOpt ?? reducerPath;
            injectable.inject({
              reducerPath: newReducerPath,
              reducer
            }, config);
            return {
              ...slice,
              ...makeSelectorProps(newReducerPath, true)
            };
          }
        };
        return slice;
      };
    }
    function wrapSelector(selector, selectState, getInitialState, injected) {
      function wrapper(rootState, ...args) {
        let sliceState = selectState(rootState);
        if (typeof sliceState === "undefined") {
          if (injected) {
            sliceState = getInitialState();
          } else if (process.env.NODE_ENV !== "production") {
            throw new Error(process.env.NODE_ENV === "production" ? formatProdErrorMessage(16) : "selectState returned undefined for an uninjected slice reducer");
          }
        }
        return selector(sliceState, ...args);
      }
      wrapper.unwrapped = selector;
      return wrapper;
    }
    var createSlice = /* @__PURE__ */ buildCreateSlice();
    function buildReducerCreators() {
      function asyncThunk(payloadCreator, config) {
        return {
          _reducerDefinitionType: "asyncThunk" /* asyncThunk */,
          payloadCreator,
          ...config
        };
      }
      asyncThunk.withTypes = () => asyncThunk;
      return {
        reducer(caseReducer) {
          return Object.assign({
            // hack so the wrapping function has the same name as the original
            // we need to create a wrapper so the `reducerDefinitionType` is not assigned to the original
            [caseReducer.name](...args) {
              return caseReducer(...args);
            }
          }[caseReducer.name], {
            _reducerDefinitionType: "reducer" /* reducer */
          });
        },
        preparedReducer(prepare, reducer) {
          return {
            _reducerDefinitionType: "reducerWithPrepare" /* reducerWithPrepare */,
            prepare,
            reducer
          };
        },
        asyncThunk
      };
    }
    function handleNormalReducerDefinition({
      type,
      reducerName,
      createNotation
    }, maybeReducerWithPrepare, context) {
      let caseReducer;
      let prepareCallback;
      if ("reducer" in maybeReducerWithPrepare) {
        if (createNotation && !isCaseReducerWithPrepareDefinition(maybeReducerWithPrepare)) {
          throw new Error(process.env.NODE_ENV === "production" ? formatProdErrorMessage(17) : "Please use the `create.preparedReducer` notation for prepared action creators with the `create` notation.");
        }
        caseReducer = maybeReducerWithPrepare.reducer;
        prepareCallback = maybeReducerWithPrepare.prepare;
      } else {
        caseReducer = maybeReducerWithPrepare;
      }
      context.addCase(type, caseReducer).exposeCaseReducer(reducerName, caseReducer).exposeAction(reducerName, prepareCallback ? createAction(type, prepareCallback) : createAction(type));
    }
    function isAsyncThunkSliceReducerDefinition(reducerDefinition) {
      return reducerDefinition._reducerDefinitionType === "asyncThunk" /* asyncThunk */;
    }
    function isCaseReducerWithPrepareDefinition(reducerDefinition) {
      return reducerDefinition._reducerDefinitionType === "reducerWithPrepare" /* reducerWithPrepare */;
    }
    function handleThunkCaseReducerDefinition({
      type,
      reducerName
    }, reducerDefinition, context, cAT) {
      if (!cAT) {
        throw new Error(process.env.NODE_ENV === "production" ? formatProdErrorMessage(18) : "Cannot use `create.asyncThunk` in the built-in `createSlice`. Use `buildCreateSlice({ creators: { asyncThunk: asyncThunkCreator } })` to create a customised version of `createSlice`.");
      }
      const {
        payloadCreator,
        fulfilled,
        pending,
        rejected,
        settled,
        options
      } = reducerDefinition;
      const thunk = cAT(type, payloadCreator, options);
      context.exposeAction(reducerName, thunk);
      if (fulfilled) {
        context.addCase(thunk.fulfilled, fulfilled);
      }
      if (pending) {
        context.addCase(thunk.pending, pending);
      }
      if (rejected) {
        context.addCase(thunk.rejected, rejected);
      }
      if (settled) {
        context.addMatcher(thunk.settled, settled);
      }
      context.exposeCaseReducer(reducerName, {
        fulfilled: fulfilled || noop,
        pending: pending || noop,
        rejected: rejected || noop,
        settled: settled || noop
      });
    }
    function noop() {
    }

    // src/formatProdErrorMessage.ts
    function formatProdErrorMessage(code) {
      return `Minified Redux Toolkit error #${code}; visit https://redux-toolkit.js.org/Errors?code=${code} for the full message or use the non-minified dev environment for full errors. `;
    }

    // ── Thunks ───────────────────────────────────────────────────────────────────
    /**
     * Exchanges a one-time nonce (from the /#/auth/callback URL hash) for tokens.
     * Calls GET {apiBase}/exchange?state=<nonce>.
     */
    const exchangeNonce = createAsyncThunk('auth/exchangeNonce', async (nonce, { getState, rejectWithValue }) => {
        const { _apiBase } = getState().auth;
        const url = `${_apiBase}/exchange?state=${encodeURIComponent(nonce)}`;
        const res = await fetch(url, { credentials: 'include' });
        if (!res.ok) {
            const body = await res.json().catch(() => ({}));
            return rejectWithValue(body.message ?? `Exchange failed (${res.status})`);
        }
        return (await res.json());
    });
    /**
     * Rotates the refresh token. Calls POST {apiBase}/refresh.
     * Returns the new token pair on success.
     */
    const refreshTokens = createAsyncThunk('auth/refreshTokens', async (_, { getState, rejectWithValue }) => {
        const { _apiBase, refreshToken } = getState().auth;
        if (!refreshToken) {
            return rejectWithValue('No refresh token available.');
        }
        const res = await fetch(`${_apiBase}/refresh`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ refreshToken }),
        });
        if (!res.ok) {
            const body = await res.json().catch(() => ({}));
            return rejectWithValue(body.message ?? `Refresh failed (${res.status})`);
        }
        return (await res.json());
    });
    /**
     * Revokes the current session. Calls POST {apiBase}/logout.
     * Always clears local state regardless of server response.
     */
    const logout = createAsyncThunk('auth/logout', async (_, { getState }) => {
        const { _apiBase, refreshToken } = getState().auth;
        if (!refreshToken)
            return;
        // Best-effort — we clear state regardless of outcome
        await fetch(`${_apiBase}/logout`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ refreshToken }),
        }).catch(() => undefined);
    });
    // ── Slice ────────────────────────────────────────────────────────────────────
    const initialState$1 = {
        status: 'idle',
        accessToken: null,
        refreshToken: null,
        error: null,
        _apiBase: '',
    };
    const authSlice = createSlice({
        name: 'auth',
        initialState: initialState$1,
        reducers: {
            /** Sets the API base URL. Call once during store setup. */
            configureAuth(state, action) {
                state._apiBase = action.payload.replace(/\/$/, '');
            },
            /** Clears auth state without a network call. */
            clearAuth(state) {
                state.status = 'idle';
                state.accessToken = null;
                state.refreshToken = null;
                state.error = null;
            },
            /** Updates tokens directly (e.g. after re-auth in base query). */
            setTokens(state, action) {
                state.status = 'authenticated';
                state.accessToken = action.payload.accessToken;
                state.refreshToken = action.payload.refreshToken;
                state.error = null;
            },
        },
        extraReducers: (builder) => {
            // exchangeNonce
            builder
                .addCase(exchangeNonce.pending, (state) => {
                state.status = 'pending';
                state.error = null;
            })
                .addCase(exchangeNonce.fulfilled, (state, { payload }) => {
                state.status = 'authenticated';
                state.accessToken = payload.accessToken;
                state.refreshToken = payload.refreshToken;
                state.error = null;
            })
                .addCase(exchangeNonce.rejected, (state, { payload }) => {
                state.status = 'error';
                state.error = payload ?? 'Exchange failed.';
            });
            // refreshTokens
            builder
                .addCase(refreshTokens.pending, (state) => {
                state.error = null;
            })
                .addCase(refreshTokens.fulfilled, (state, { payload }) => {
                state.status = 'authenticated';
                state.accessToken = payload.accessToken;
                state.refreshToken = payload.refreshToken;
                state.error = null;
            })
                .addCase(refreshTokens.rejected, (state, { payload }) => {
                state.status = 'error';
                state.accessToken = null;
                state.refreshToken = null;
                state.error = payload ?? 'Token refresh failed.';
            });
            // logout
            builder
                .addCase(logout.fulfilled, (state) => {
                state.status = 'idle';
                state.accessToken = null;
                state.refreshToken = null;
                state.error = null;
            })
                .addCase(logout.rejected, (state) => {
                // Clear state regardless — logout is always effective locally
                state.status = 'idle';
                state.accessToken = null;
                state.refreshToken = null;
                state.error = null;
            });
        },
    });
    const { configureAuth, clearAuth, setTokens } = authSlice.actions;
    const authReducer = authSlice.reducer;
    // ── Selectors ─────────────────────────────────────────────────────────────────
    const selectAccessToken = (state) => state.auth.accessToken;
    const selectRefreshToken = (state) => state.auth.refreshToken;
    const selectAuthStatus = (state) => state.auth.status;
    const selectIsAuthenticated = (state) => state.auth.status === 'authenticated';
    const selectAuthError = (state) => state.auth.error;

    var _OAuthCallbackHandler_store_accessor_storage, _OAuthCallbackHandler_redirectTo_accessor_storage, _OAuthCallbackHandler__status_accessor_storage, _OAuthCallbackHandler__error_accessor_storage;
    /**
     * <oauth-callback-handler>
     *
     * A zero-UI element placed on the /#/auth/callback route.
     *
     * Security behaviour (in strict order):
     *   1. Reads `nonce` from window.location.hash.
     *   2. Immediately calls history.replaceState() to strip the nonce from the
     *      URL **before** dispatching — prevents any third-party script, navigation
     *      history, or referrer header from leaking the nonce.
     *   3. Dispatches exchangeNonce(nonce) via the provided store.
     *   4. Navigates to `redirect-to` on success, or sets error state on failure.
     *
     * @example
     * <oauth-callback-handler
     *   .store=${myStore}
     *   redirect-to="/dashboard">
     * </oauth-callback-handler>
     */
    exports.OAuthCallbackHandler = class OAuthCallbackHandler extends i$1 {
        constructor() {
            super(...arguments);
            _OAuthCallbackHandler_store_accessor_storage.set(this, null);
            _OAuthCallbackHandler_redirectTo_accessor_storage.set(this, '/');
            _OAuthCallbackHandler__status_accessor_storage.set(this, 'pending');
            _OAuthCallbackHandler__error_accessor_storage.set(this, null);
        }
        /**
         * The Redux store. Must be set as a property (not an attribute).
         * Set this before the element connects to the DOM.
         */
        get store() { return __classPrivateFieldGet(this, _OAuthCallbackHandler_store_accessor_storage, "f"); }
        set store(value) { __classPrivateFieldSet(this, _OAuthCallbackHandler_store_accessor_storage, value, "f"); }
        /** Path to navigate to after a successful token exchange. */
        get redirectTo() { return __classPrivateFieldGet(this, _OAuthCallbackHandler_redirectTo_accessor_storage, "f"); }
        set redirectTo(value) { __classPrivateFieldSet(this, _OAuthCallbackHandler_redirectTo_accessor_storage, value, "f"); }
        get _status() { return __classPrivateFieldGet(this, _OAuthCallbackHandler__status_accessor_storage, "f"); }
        set _status(value) { __classPrivateFieldSet(this, _OAuthCallbackHandler__status_accessor_storage, value, "f"); }
        get _error() { return __classPrivateFieldGet(this, _OAuthCallbackHandler__error_accessor_storage, "f"); }
        set _error(value) { __classPrivateFieldSet(this, _OAuthCallbackHandler__error_accessor_storage, value, "f"); }
        createRenderRoot() {
            return this;
        }
        async connectedCallback() {
            super.connectedCallback();
            await this.handleCallback();
        }
        async handleCallback() {
            // Step 1: extract nonce from hash
            const params = new URLSearchParams(window.location.hash.slice(1));
            const nonce = params.get('nonce');
            // Step 2: strip the nonce from the URL immediately — before any async work
            // This must happen synchronously before the first await.
            if (window.location.hash) {
                history.replaceState(null, '', window.location.pathname + window.location.search);
            }
            if (!nonce) {
                this._status = 'error';
                this._error = 'No authentication nonce found in URL.';
                return;
            }
            if (!this.store) {
                this._status = 'error';
                this._error = 'OAuth callback handler: store property is required.';
                console.error('<oauth-callback-handler>: "store" property must be set.');
                return;
            }
            // Step 3: exchange the nonce for tokens
            const action = await this.store.dispatch(exchangeNonce(nonce));
            if (exchangeNonce.fulfilled.match(action)) {
                this._status = 'success';
                // Step 4: navigate away
                window.location.replace(this.redirectTo);
            }
            else {
                this._status = 'error';
                this._error = action.payload ?? 'Authentication failed. Please try again.';
            }
        }
        render() {
            if (this._status === 'pending') {
                return b `
                <div class="oauth-callback oauth-callback--pending" aria-live="polite" aria-busy="true">
                    <slot name="pending">
                        <span>Completing sign in…</span>
                    </slot>
                </div>
            `;
            }
            if (this._status === 'error') {
                return b `
                <div class="oauth-callback oauth-callback--error" role="alert">
                    <slot name="error">
                        <span>${this._error}</span>
                    </slot>
                </div>
            `;
            }
            // success: page is navigating away, render nothing
            return A;
        }
    };
    _OAuthCallbackHandler_store_accessor_storage = new WeakMap();
    _OAuthCallbackHandler_redirectTo_accessor_storage = new WeakMap();
    _OAuthCallbackHandler__status_accessor_storage = new WeakMap();
    _OAuthCallbackHandler__error_accessor_storage = new WeakMap();
    __decorate([
        n({ attribute: false })
    ], exports.OAuthCallbackHandler.prototype, "store", null);
    __decorate([
        n({ type: String, attribute: 'redirect-to' })
    ], exports.OAuthCallbackHandler.prototype, "redirectTo", null);
    __decorate([
        r()
    ], exports.OAuthCallbackHandler.prototype, "_status", null);
    __decorate([
        r()
    ], exports.OAuthCallbackHandler.prototype, "_error", null);
    exports.OAuthCallbackHandler = __decorate([
        t$1('oauth-callback-handler')
    ], exports.OAuthCallbackHandler);

    // src/getDotPath/getDotPath.ts

    // src/SchemaError/SchemaError.ts
    var SchemaError = class extends Error {
      /**
       * The schema issues.
       */
      issues;
      /**
       * Creates a schema error with useful information.
       *
       * @param issues The schema issues.
       */
      constructor(issues) {
        super(issues[0].message);
        this.name = "SchemaError";
        this.issues = issues;
      }
    };

    // src/query/core/apiState.ts
    var STATUS_UNINITIALIZED = "uninitialized" /* uninitialized */;
    var STATUS_PENDING = "pending" /* pending */;
    var STATUS_FULFILLED = "fulfilled" /* fulfilled */;
    var STATUS_REJECTED = "rejected" /* rejected */;
    function getRequestStatusFlags(status) {
      return {
        status,
        isUninitialized: status === STATUS_UNINITIALIZED,
        isLoading: status === STATUS_PENDING,
        isSuccess: status === STATUS_FULFILLED,
        isError: status === STATUS_REJECTED
      };
    }

    // src/query/utils/copyWithStructuralSharing.ts
    var isPlainObject2 = isPlainObject$1;
    function copyWithStructuralSharing(oldObj, newObj) {
      if (oldObj === newObj || !(isPlainObject2(oldObj) && isPlainObject2(newObj) || Array.isArray(oldObj) && Array.isArray(newObj))) {
        return newObj;
      }
      const newKeys = Object.keys(newObj);
      const oldKeys = Object.keys(oldObj);
      let isSameObject = newKeys.length === oldKeys.length;
      const mergeObj = Array.isArray(newObj) ? [] : {};
      for (const key of newKeys) {
        mergeObj[key] = copyWithStructuralSharing(oldObj[key], newObj[key]);
        if (isSameObject) isSameObject = oldObj[key] === mergeObj[key];
      }
      return isSameObject ? oldObj : mergeObj;
    }

    // src/query/utils/filterMap.ts
    function filterMap(array, predicate, mapper) {
      return array.reduce((acc, item, i) => {
        if (predicate(item, i)) {
          acc.push(mapper(item, i));
        }
        return acc;
      }, []).flat();
    }

    // src/query/utils/isAbsoluteUrl.ts
    function isAbsoluteUrl(url) {
      return new RegExp(`(^|:)//`).test(url);
    }

    // src/query/utils/isDocumentVisible.ts
    function isDocumentVisible() {
      if (typeof document === "undefined") {
        return true;
      }
      return document.visibilityState !== "hidden";
    }

    // src/query/utils/isNotNullish.ts
    function isNotNullish(v) {
      return v != null;
    }
    function filterNullishValues(map) {
      return [...map?.values() ?? []].filter(isNotNullish);
    }

    // src/query/utils/isOnline.ts
    function isOnline() {
      return typeof navigator === "undefined" ? true : navigator.onLine === void 0 ? true : navigator.onLine;
    }

    // src/query/utils/joinUrls.ts
    var withoutTrailingSlash = (url) => url.replace(/\/$/, "");
    var withoutLeadingSlash = (url) => url.replace(/^\//, "");
    function joinUrls(base, url) {
      if (!base) {
        return url;
      }
      if (!url) {
        return base;
      }
      if (isAbsoluteUrl(url)) {
        return url;
      }
      const delimiter = base.endsWith("/") || !url.startsWith("?") ? "/" : "";
      base = withoutTrailingSlash(base);
      url = withoutLeadingSlash(url);
      return `${base}${delimiter}${url}`;
    }

    // src/query/utils/getOrInsert.ts
    function getOrInsertComputed(map, key, compute) {
      if (map.has(key)) return map.get(key);
      return map.set(key, compute(key)).get(key);
    }
    var createNewMap = () => /* @__PURE__ */ new Map();

    // src/query/utils/signals.ts
    var timeoutSignal = (milliseconds) => {
      const abortController = new AbortController();
      setTimeout(() => {
        const message = "signal timed out";
        const name = "TimeoutError";
        abortController.abort(
          // some environments (React Native, Node) don't have DOMException
          typeof DOMException !== "undefined" ? new DOMException(message, name) : Object.assign(new Error(message), {
            name
          })
        );
      }, milliseconds);
      return abortController.signal;
    };
    var anySignal = (...signals) => {
      for (const signal of signals) if (signal.aborted) return AbortSignal.abort(signal.reason);
      const abortController = new AbortController();
      for (const signal of signals) {
        signal.addEventListener("abort", () => abortController.abort(signal.reason), {
          signal: abortController.signal,
          once: true
        });
      }
      return abortController.signal;
    };

    // src/query/fetchBaseQuery.ts
    var defaultFetchFn = (...args) => fetch(...args);
    var defaultValidateStatus = (response) => response.status >= 200 && response.status <= 299;
    var defaultIsJsonContentType = (headers) => (
      /*applicat*/
      /ion\/(vnd\.api\+)?json/.test(headers.get("content-type") || "")
    );
    function stripUndefined(obj) {
      if (!isPlainObject$1(obj)) {
        return obj;
      }
      const copy = {
        ...obj
      };
      for (const [k, v] of Object.entries(copy)) {
        if (v === void 0) delete copy[k];
      }
      return copy;
    }
    var isJsonifiable = (body) => typeof body === "object" && (isPlainObject$1(body) || Array.isArray(body) || typeof body.toJSON === "function");
    function fetchBaseQuery({
      baseUrl,
      prepareHeaders = (x) => x,
      fetchFn = defaultFetchFn,
      paramsSerializer,
      isJsonContentType = defaultIsJsonContentType,
      jsonContentType = "application/json",
      jsonReplacer,
      timeout: defaultTimeout,
      responseHandler: globalResponseHandler,
      validateStatus: globalValidateStatus,
      ...baseFetchOptions
    } = {}) {
      if (typeof fetch === "undefined" && fetchFn === defaultFetchFn) {
        console.warn("Warning: `fetch` is not available. Please supply a custom `fetchFn` property to use `fetchBaseQuery` on SSR environments.");
      }
      return async (arg, api, extraOptions) => {
        const {
          getState,
          extra,
          endpoint,
          forced,
          type
        } = api;
        let meta;
        let {
          url,
          headers = new Headers(baseFetchOptions.headers),
          params = void 0,
          responseHandler = globalResponseHandler ?? "json",
          validateStatus = globalValidateStatus ?? defaultValidateStatus,
          timeout = defaultTimeout,
          ...rest
        } = typeof arg == "string" ? {
          url: arg
        } : arg;
        let config = {
          ...baseFetchOptions,
          signal: timeout ? anySignal(api.signal, timeoutSignal(timeout)) : api.signal,
          ...rest
        };
        headers = new Headers(stripUndefined(headers));
        config.headers = await prepareHeaders(headers, {
          getState,
          arg,
          extra,
          endpoint,
          forced,
          type,
          extraOptions
        }) || headers;
        const bodyIsJsonifiable = isJsonifiable(config.body);
        if (config.body != null && !bodyIsJsonifiable && typeof config.body !== "string") {
          config.headers.delete("content-type");
        }
        if (!config.headers.has("content-type") && bodyIsJsonifiable) {
          config.headers.set("content-type", jsonContentType);
        }
        if (bodyIsJsonifiable && isJsonContentType(config.headers)) {
          config.body = JSON.stringify(config.body, jsonReplacer);
        }
        if (!config.headers.has("accept")) {
          if (responseHandler === "json") {
            config.headers.set("accept", "application/json");
          } else if (responseHandler === "text") {
            config.headers.set("accept", "text/plain, text/html, */*");
          }
        }
        if (params) {
          const divider = ~url.indexOf("?") ? "&" : "?";
          const query = paramsSerializer ? paramsSerializer(params) : new URLSearchParams(stripUndefined(params));
          url += divider + query;
        }
        url = joinUrls(baseUrl, url);
        const request = new Request(url, config);
        const requestClone = new Request(url, config);
        meta = {
          request: requestClone
        };
        let response;
        try {
          response = await fetchFn(request);
        } catch (e) {
          return {
            error: {
              status: (e instanceof Error || typeof DOMException !== "undefined" && e instanceof DOMException) && e.name === "TimeoutError" ? "TIMEOUT_ERROR" : "FETCH_ERROR",
              error: String(e)
            },
            meta
          };
        }
        const responseClone = response.clone();
        meta.response = responseClone;
        let resultData;
        let responseText = "";
        try {
          let handleResponseError;
          await Promise.all([
            handleResponse(response, responseHandler).then((r) => resultData = r, (e) => handleResponseError = e),
            // see https://github.com/node-fetch/node-fetch/issues/665#issuecomment-538995182
            // we *have* to "use up" both streams at the same time or they will stop running in node-fetch scenarios
            responseClone.text().then((r) => responseText = r, () => {
            })
          ]);
          if (handleResponseError) throw handleResponseError;
        } catch (e) {
          return {
            error: {
              status: "PARSING_ERROR",
              originalStatus: response.status,
              data: responseText,
              error: String(e)
            },
            meta
          };
        }
        return validateStatus(response, resultData) ? {
          data: resultData,
          meta
        } : {
          error: {
            status: response.status,
            data: resultData
          },
          meta
        };
      };
      async function handleResponse(response, responseHandler) {
        if (typeof responseHandler === "function") {
          return responseHandler(response);
        }
        if (responseHandler === "content-type") {
          responseHandler = isJsonContentType(response.headers) ? "json" : "text";
        }
        if (responseHandler === "json") {
          const text = await response.text();
          return text.length ? JSON.parse(text) : null;
        }
        return response.text();
      }
    }

    // src/query/HandledError.ts
    var HandledError = class {
      constructor(value, meta = void 0) {
        this.value = value;
        this.meta = meta;
      }
    };

    // src/query/core/setupListeners.ts
    var INTERNAL_PREFIX = "__rtkq/";
    var ONLINE = "online";
    var OFFLINE = "offline";
    var FOCUSED = "focused";
    var onFocus = /* @__PURE__ */ createAction(`${INTERNAL_PREFIX}${FOCUSED}`);
    var onFocusLost = /* @__PURE__ */ createAction(`${INTERNAL_PREFIX}un${FOCUSED}`);
    var onOnline = /* @__PURE__ */ createAction(`${INTERNAL_PREFIX}${ONLINE}`);
    var onOffline = /* @__PURE__ */ createAction(`${INTERNAL_PREFIX}${OFFLINE}`);

    // src/query/endpointDefinitions.ts
    var ENDPOINT_QUERY = "query" /* query */;
    var ENDPOINT_MUTATION = "mutation" /* mutation */;
    var ENDPOINT_INFINITEQUERY = "infinitequery" /* infinitequery */;
    function isQueryDefinition(e) {
      return e.type === ENDPOINT_QUERY;
    }
    function isMutationDefinition(e) {
      return e.type === ENDPOINT_MUTATION;
    }
    function isInfiniteQueryDefinition(e) {
      return e.type === ENDPOINT_INFINITEQUERY;
    }
    function isAnyQueryDefinition(e) {
      return isQueryDefinition(e) || isInfiniteQueryDefinition(e);
    }
    function calculateProvidedBy(description, result, error, queryArg, meta, assertTagTypes) {
      const finalDescription = isFunction(description) ? description(result, error, queryArg, meta) : description;
      if (finalDescription) {
        return filterMap(finalDescription, isNotNullish, (tag) => assertTagTypes(expandTagDescription(tag)));
      }
      return [];
    }
    function isFunction(t) {
      return typeof t === "function";
    }
    function expandTagDescription(description) {
      return typeof description === "string" ? {
        type: description
      } : description;
    }

    // src/tsHelpers.ts
    function asSafePromise(promise, fallback) {
      return promise.catch(fallback);
    }

    // src/query/apiTypes.ts
    var getEndpointDefinition = (context, endpointName) => context.endpointDefinitions[endpointName];

    // src/query/core/buildInitiate.ts
    var forceQueryFnSymbol = Symbol("forceQueryFn");
    var isUpsertQuery = (arg) => typeof arg[forceQueryFnSymbol] === "function";
    function buildInitiate({
      serializeQueryArgs,
      queryThunk,
      infiniteQueryThunk,
      mutationThunk,
      api,
      context,
      getInternalState
    }) {
      const getRunningQueries = (dispatch) => getInternalState(dispatch)?.runningQueries;
      const getRunningMutations = (dispatch) => getInternalState(dispatch)?.runningMutations;
      const {
        unsubscribeQueryResult,
        removeMutationResult,
        updateSubscriptionOptions
      } = api.internalActions;
      return {
        buildInitiateQuery,
        buildInitiateInfiniteQuery,
        buildInitiateMutation,
        getRunningQueryThunk,
        getRunningMutationThunk,
        getRunningQueriesThunk,
        getRunningMutationsThunk
      };
      function getRunningQueryThunk(endpointName, queryArgs) {
        return (dispatch) => {
          const endpointDefinition = getEndpointDefinition(context, endpointName);
          const queryCacheKey = serializeQueryArgs({
            queryArgs,
            endpointDefinition,
            endpointName
          });
          return getRunningQueries(dispatch)?.get(queryCacheKey);
        };
      }
      function getRunningMutationThunk(_endpointName, fixedCacheKeyOrRequestId) {
        return (dispatch) => {
          return getRunningMutations(dispatch)?.get(fixedCacheKeyOrRequestId);
        };
      }
      function getRunningQueriesThunk() {
        return (dispatch) => filterNullishValues(getRunningQueries(dispatch));
      }
      function getRunningMutationsThunk() {
        return (dispatch) => filterNullishValues(getRunningMutations(dispatch));
      }
      function middlewareWarning(dispatch) {
        if (process.env.NODE_ENV !== "production") {
          if (middlewareWarning.triggered) return;
          const returnedValue = dispatch(api.internalActions.internal_getRTKQSubscriptions());
          middlewareWarning.triggered = true;
          if (typeof returnedValue !== "object" || typeof returnedValue?.type === "string") {
            throw new Error(process.env.NODE_ENV === "production" ? formatProdErrorMessage(34) : `Warning: Middleware for RTK-Query API at reducerPath "${api.reducerPath}" has not been added to the store.
You must add the middleware for RTK-Query to function correctly!`);
          }
        }
      }
      function buildInitiateAnyQuery(endpointName, endpointDefinition) {
        const queryAction = (arg, {
          subscribe = true,
          forceRefetch,
          subscriptionOptions,
          [forceQueryFnSymbol]: forceQueryFn,
          ...rest
        } = {}) => (dispatch, getState) => {
          const queryCacheKey = serializeQueryArgs({
            queryArgs: arg,
            endpointDefinition,
            endpointName
          });
          let thunk;
          const commonThunkArgs = {
            ...rest,
            type: ENDPOINT_QUERY,
            subscribe,
            forceRefetch,
            subscriptionOptions,
            endpointName,
            originalArgs: arg,
            queryCacheKey,
            [forceQueryFnSymbol]: forceQueryFn
          };
          if (isQueryDefinition(endpointDefinition)) {
            thunk = queryThunk(commonThunkArgs);
          } else {
            const {
              direction,
              initialPageParam,
              refetchCachedPages
            } = rest;
            thunk = infiniteQueryThunk({
              ...commonThunkArgs,
              // Supply these even if undefined. This helps with a field existence
              // check over in `buildSlice.ts`
              direction,
              initialPageParam,
              refetchCachedPages
            });
          }
          const selector = api.endpoints[endpointName].select(arg);
          const thunkResult = dispatch(thunk);
          const stateAfter = selector(getState());
          middlewareWarning(dispatch);
          const {
            requestId,
            abort
          } = thunkResult;
          const skippedSynchronously = stateAfter.requestId !== requestId;
          const runningQuery = getRunningQueries(dispatch)?.get(queryCacheKey);
          const selectFromState = () => selector(getState());
          const statePromise = Object.assign(forceQueryFn ? (
            // a query has been forced (upsertQueryData)
            // -> we want to resolve it once data has been written with the data that will be written
            thunkResult.then(selectFromState)
          ) : skippedSynchronously && !runningQuery ? (
            // a query has been skipped due to a condition and we do not have any currently running query
            // -> we want to resolve it immediately with the current data
            Promise.resolve(stateAfter)
          ) : (
            // query just started or one is already in flight
            // -> wait for the running query, then resolve with data from after that
            Promise.all([runningQuery, thunkResult]).then(selectFromState)
          ), {
            arg,
            requestId,
            subscriptionOptions,
            queryCacheKey,
            abort,
            async unwrap() {
              const result = await statePromise;
              if (result.isError) {
                throw result.error;
              }
              return result.data;
            },
            refetch: (options) => dispatch(queryAction(arg, {
              subscribe: false,
              forceRefetch: true,
              ...options
            })),
            unsubscribe() {
              if (subscribe) dispatch(unsubscribeQueryResult({
                queryCacheKey,
                requestId
              }));
            },
            updateSubscriptionOptions(options) {
              statePromise.subscriptionOptions = options;
              dispatch(updateSubscriptionOptions({
                endpointName,
                requestId,
                queryCacheKey,
                options
              }));
            }
          });
          if (!runningQuery && !skippedSynchronously && !forceQueryFn) {
            const runningQueries = getRunningQueries(dispatch);
            runningQueries.set(queryCacheKey, statePromise);
            statePromise.then(() => {
              runningQueries.delete(queryCacheKey);
            });
          }
          return statePromise;
        };
        return queryAction;
      }
      function buildInitiateQuery(endpointName, endpointDefinition) {
        const queryAction = buildInitiateAnyQuery(endpointName, endpointDefinition);
        return queryAction;
      }
      function buildInitiateInfiniteQuery(endpointName, endpointDefinition) {
        const infiniteQueryAction = buildInitiateAnyQuery(endpointName, endpointDefinition);
        return infiniteQueryAction;
      }
      function buildInitiateMutation(endpointName) {
        return (arg, {
          track = true,
          fixedCacheKey
        } = {}) => (dispatch, getState) => {
          const thunk = mutationThunk({
            type: "mutation",
            endpointName,
            originalArgs: arg,
            track,
            fixedCacheKey
          });
          const thunkResult = dispatch(thunk);
          middlewareWarning(dispatch);
          const {
            requestId,
            abort,
            unwrap
          } = thunkResult;
          const returnValuePromise = asSafePromise(thunkResult.unwrap().then((data) => ({
            data
          })), (error) => ({
            error
          }));
          const reset = () => {
            dispatch(removeMutationResult({
              requestId,
              fixedCacheKey
            }));
          };
          const ret = Object.assign(returnValuePromise, {
            arg: thunkResult.arg,
            requestId,
            abort,
            unwrap,
            reset
          });
          const runningMutations = getRunningMutations(dispatch);
          runningMutations.set(requestId, ret);
          ret.then(() => {
            runningMutations.delete(requestId);
          });
          if (fixedCacheKey) {
            runningMutations.set(fixedCacheKey, ret);
            ret.then(() => {
              if (runningMutations.get(fixedCacheKey) === ret) {
                runningMutations.delete(fixedCacheKey);
              }
            });
          }
          return ret;
        };
      }
    }
    var NamedSchemaError = class extends SchemaError {
      constructor(issues, value, schemaName, _bqMeta) {
        super(issues);
        this.value = value;
        this.schemaName = schemaName;
        this._bqMeta = _bqMeta;
      }
    };
    var shouldSkip = (skipSchemaValidation, schemaName) => Array.isArray(skipSchemaValidation) ? skipSchemaValidation.includes(schemaName) : !!skipSchemaValidation;
    async function parseWithSchema(schema, data, schemaName, bqMeta) {
      const result = await schema["~standard"].validate(data);
      if (result.issues) {
        throw new NamedSchemaError(result.issues, data, schemaName, bqMeta);
      }
      return result.value;
    }

    // src/query/core/buildThunks.ts
    function defaultTransformResponse(baseQueryReturnValue) {
      return baseQueryReturnValue;
    }
    var addShouldAutoBatch = (arg = {}) => {
      return {
        ...arg,
        [SHOULD_AUTOBATCH]: true
      };
    };
    function buildThunks({
      reducerPath,
      baseQuery,
      context: {
        endpointDefinitions
      },
      serializeQueryArgs,
      api,
      assertTagType,
      selectors,
      onSchemaFailure,
      catchSchemaFailure: globalCatchSchemaFailure,
      skipSchemaValidation: globalSkipSchemaValidation
    }) {
      const patchQueryData = (endpointName, arg, patches, updateProvided) => (dispatch, getState) => {
        const endpointDefinition = endpointDefinitions[endpointName];
        const queryCacheKey = serializeQueryArgs({
          queryArgs: arg,
          endpointDefinition,
          endpointName
        });
        dispatch(api.internalActions.queryResultPatched({
          queryCacheKey,
          patches
        }));
        if (!updateProvided) {
          return;
        }
        const newValue = api.endpoints[endpointName].select(arg)(
          // Work around TS 4.1 mismatch
          getState()
        );
        const providedTags = calculateProvidedBy(endpointDefinition.providesTags, newValue.data, void 0, arg, {}, assertTagType);
        dispatch(api.internalActions.updateProvidedBy([{
          queryCacheKey,
          providedTags
        }]));
      };
      function addToStart(items, item, max = 0) {
        const newItems = [item, ...items];
        return max && newItems.length > max ? newItems.slice(0, -1) : newItems;
      }
      function addToEnd(items, item, max = 0) {
        const newItems = [...items, item];
        return max && newItems.length > max ? newItems.slice(1) : newItems;
      }
      const updateQueryData = (endpointName, arg, updateRecipe, updateProvided = true) => (dispatch, getState) => {
        const endpointDefinition = api.endpoints[endpointName];
        const currentState = endpointDefinition.select(arg)(
          // Work around TS 4.1 mismatch
          getState()
        );
        const ret = {
          patches: [],
          inversePatches: [],
          undo: () => dispatch(api.util.patchQueryData(endpointName, arg, ret.inversePatches, updateProvided))
        };
        if (currentState.status === STATUS_UNINITIALIZED) {
          return ret;
        }
        let newValue;
        if ("data" in currentState) {
          if (isDraftable(currentState.data)) {
            const [value, patches, inversePatches] = produceWithPatches(currentState.data, updateRecipe);
            ret.patches.push(...patches);
            ret.inversePatches.push(...inversePatches);
            newValue = value;
          } else {
            newValue = updateRecipe(currentState.data);
            ret.patches.push({
              op: "replace",
              path: [],
              value: newValue
            });
            ret.inversePatches.push({
              op: "replace",
              path: [],
              value: currentState.data
            });
          }
        }
        if (ret.patches.length === 0) {
          return ret;
        }
        dispatch(api.util.patchQueryData(endpointName, arg, ret.patches, updateProvided));
        return ret;
      };
      const upsertQueryData = (endpointName, arg, value) => (dispatch) => {
        const res = dispatch(api.endpoints[endpointName].initiate(arg, {
          subscribe: false,
          forceRefetch: true,
          [forceQueryFnSymbol]: () => ({
            data: value
          })
        }));
        return res;
      };
      const getTransformCallbackForEndpoint = (endpointDefinition, transformFieldName) => {
        return endpointDefinition.query && endpointDefinition[transformFieldName] ? endpointDefinition[transformFieldName] : defaultTransformResponse;
      };
      const executeEndpoint = async (arg, {
        signal,
        abort,
        rejectWithValue,
        fulfillWithValue,
        dispatch,
        getState,
        extra
      }) => {
        const endpointDefinition = endpointDefinitions[arg.endpointName];
        const {
          metaSchema,
          skipSchemaValidation = globalSkipSchemaValidation
        } = endpointDefinition;
        const isQuery = arg.type === ENDPOINT_QUERY;
        try {
          let transformResponse = defaultTransformResponse;
          const baseQueryApi = {
            signal,
            abort,
            dispatch,
            getState,
            extra,
            endpoint: arg.endpointName,
            type: arg.type,
            forced: isQuery ? isForcedQuery(arg, getState()) : void 0,
            queryCacheKey: isQuery ? arg.queryCacheKey : void 0
          };
          const forceQueryFn = isQuery ? arg[forceQueryFnSymbol] : void 0;
          let finalQueryReturnValue;
          const fetchPage = async (data, param, maxPages, previous) => {
            if (param == null && data.pages.length) {
              return Promise.resolve({
                data
              });
            }
            const finalQueryArg = {
              queryArg: arg.originalArgs,
              pageParam: param
            };
            const pageResponse = await executeRequest(finalQueryArg);
            const addTo = previous ? addToStart : addToEnd;
            return {
              data: {
                pages: addTo(data.pages, pageResponse.data, maxPages),
                pageParams: addTo(data.pageParams, param, maxPages)
              },
              meta: pageResponse.meta
            };
          };
          async function executeRequest(finalQueryArg) {
            let result;
            const {
              extraOptions,
              argSchema,
              rawResponseSchema,
              responseSchema
            } = endpointDefinition;
            if (argSchema && !shouldSkip(skipSchemaValidation, "arg")) {
              finalQueryArg = await parseWithSchema(
                argSchema,
                finalQueryArg,
                "argSchema",
                {}
                // we don't have a meta yet, so we can't pass it
              );
            }
            if (forceQueryFn) {
              result = forceQueryFn();
            } else if (endpointDefinition.query) {
              transformResponse = getTransformCallbackForEndpoint(endpointDefinition, "transformResponse");
              result = await baseQuery(endpointDefinition.query(finalQueryArg), baseQueryApi, extraOptions);
            } else {
              result = await endpointDefinition.queryFn(finalQueryArg, baseQueryApi, extraOptions, (arg2) => baseQuery(arg2, baseQueryApi, extraOptions));
            }
            if (typeof process !== "undefined" && process.env.NODE_ENV === "development") {
              const what = endpointDefinition.query ? "`baseQuery`" : "`queryFn`";
              let err;
              if (!result) {
                err = `${what} did not return anything.`;
              } else if (typeof result !== "object") {
                err = `${what} did not return an object.`;
              } else if (result.error && result.data) {
                err = `${what} returned an object containing both \`error\` and \`result\`.`;
              } else if (result.error === void 0 && result.data === void 0) {
                err = `${what} returned an object containing neither a valid \`error\` and \`result\`. At least one of them should not be \`undefined\``;
              } else {
                for (const key of Object.keys(result)) {
                  if (key !== "error" && key !== "data" && key !== "meta") {
                    err = `The object returned by ${what} has the unknown property ${key}.`;
                    break;
                  }
                }
              }
              if (err) {
                console.error(`Error encountered handling the endpoint ${arg.endpointName}.
                  ${err}
                  It needs to return an object with either the shape \`{ data: <value> }\` or \`{ error: <value> }\` that may contain an optional \`meta\` property.
                  Object returned was:`, result);
              }
            }
            if (result.error) throw new HandledError(result.error, result.meta);
            let {
              data
            } = result;
            if (rawResponseSchema && !shouldSkip(skipSchemaValidation, "rawResponse")) {
              data = await parseWithSchema(rawResponseSchema, result.data, "rawResponseSchema", result.meta);
            }
            let transformedResponse = await transformResponse(data, result.meta, finalQueryArg);
            if (responseSchema && !shouldSkip(skipSchemaValidation, "response")) {
              transformedResponse = await parseWithSchema(responseSchema, transformedResponse, "responseSchema", result.meta);
            }
            return {
              ...result,
              data: transformedResponse
            };
          }
          if (isQuery && "infiniteQueryOptions" in endpointDefinition) {
            const {
              infiniteQueryOptions
            } = endpointDefinition;
            const {
              maxPages = Infinity
            } = infiniteQueryOptions;
            const refetchCachedPages = arg.refetchCachedPages ?? infiniteQueryOptions.refetchCachedPages ?? true;
            let result;
            const blankData = {
              pages: [],
              pageParams: []
            };
            const cachedData = selectors.selectQueryEntry(getState(), arg.queryCacheKey)?.data;
            const isForcedQueryNeedingRefetch = (
              // arg.forceRefetch
              isForcedQuery(arg, getState()) && !arg.direction
            );
            const existingData = isForcedQueryNeedingRefetch || !cachedData ? blankData : cachedData;
            if ("direction" in arg && arg.direction && existingData.pages.length) {
              const previous = arg.direction === "backward";
              const pageParamFn = previous ? getPreviousPageParam : getNextPageParam;
              const param = pageParamFn(infiniteQueryOptions, existingData, arg.originalArgs);
              result = await fetchPage(existingData, param, maxPages, previous);
            } else {
              const {
                initialPageParam = infiniteQueryOptions.initialPageParam
              } = arg;
              const cachedPageParams = cachedData?.pageParams ?? [];
              const firstPageParam = cachedPageParams[0] ?? initialPageParam;
              const totalPages = cachedPageParams.length;
              result = await fetchPage(existingData, firstPageParam, maxPages);
              if (forceQueryFn) {
                result = {
                  data: result.data.pages[0]
                };
              }
              if (refetchCachedPages) {
                for (let i = 1; i < totalPages; i++) {
                  const param = getNextPageParam(infiniteQueryOptions, result.data, arg.originalArgs);
                  result = await fetchPage(result.data, param, maxPages);
                }
              }
            }
            finalQueryReturnValue = result;
          } else {
            finalQueryReturnValue = await executeRequest(arg.originalArgs);
          }
          if (metaSchema && !shouldSkip(skipSchemaValidation, "meta") && finalQueryReturnValue.meta) {
            finalQueryReturnValue.meta = await parseWithSchema(metaSchema, finalQueryReturnValue.meta, "metaSchema", finalQueryReturnValue.meta);
          }
          return fulfillWithValue(finalQueryReturnValue.data, addShouldAutoBatch({
            fulfilledTimeStamp: Date.now(),
            baseQueryMeta: finalQueryReturnValue.meta
          }));
        } catch (error) {
          let caughtError = error;
          if (caughtError instanceof HandledError) {
            let transformErrorResponse = getTransformCallbackForEndpoint(endpointDefinition, "transformErrorResponse");
            const {
              rawErrorResponseSchema,
              errorResponseSchema
            } = endpointDefinition;
            let {
              value,
              meta
            } = caughtError;
            try {
              if (rawErrorResponseSchema && !shouldSkip(skipSchemaValidation, "rawErrorResponse")) {
                value = await parseWithSchema(rawErrorResponseSchema, value, "rawErrorResponseSchema", meta);
              }
              if (metaSchema && !shouldSkip(skipSchemaValidation, "meta")) {
                meta = await parseWithSchema(metaSchema, meta, "metaSchema", meta);
              }
              let transformedErrorResponse = await transformErrorResponse(value, meta, arg.originalArgs);
              if (errorResponseSchema && !shouldSkip(skipSchemaValidation, "errorResponse")) {
                transformedErrorResponse = await parseWithSchema(errorResponseSchema, transformedErrorResponse, "errorResponseSchema", meta);
              }
              return rejectWithValue(transformedErrorResponse, addShouldAutoBatch({
                baseQueryMeta: meta
              }));
            } catch (e) {
              caughtError = e;
            }
          }
          try {
            if (caughtError instanceof NamedSchemaError) {
              const info = {
                endpoint: arg.endpointName,
                arg: arg.originalArgs,
                type: arg.type,
                queryCacheKey: isQuery ? arg.queryCacheKey : void 0
              };
              endpointDefinition.onSchemaFailure?.(caughtError, info);
              onSchemaFailure?.(caughtError, info);
              const {
                catchSchemaFailure = globalCatchSchemaFailure
              } = endpointDefinition;
              if (catchSchemaFailure) {
                return rejectWithValue(catchSchemaFailure(caughtError, info), addShouldAutoBatch({
                  baseQueryMeta: caughtError._bqMeta
                }));
              }
            }
          } catch (e) {
            caughtError = e;
          }
          if (typeof process !== "undefined" && process.env.NODE_ENV !== "production") {
            console.error(`An unhandled error occurred processing a request for the endpoint "${arg.endpointName}".
In the case of an unhandled error, no tags will be "provided" or "invalidated".`, caughtError);
          } else {
            console.error(caughtError);
          }
          throw caughtError;
        }
      };
      function isForcedQuery(arg, state) {
        const requestState = selectors.selectQueryEntry(state, arg.queryCacheKey);
        const baseFetchOnMountOrArgChange = selectors.selectConfig(state).refetchOnMountOrArgChange;
        const fulfilledVal = requestState?.fulfilledTimeStamp;
        const refetchVal = arg.forceRefetch ?? (arg.subscribe && baseFetchOnMountOrArgChange);
        if (refetchVal) {
          return refetchVal === true || (Number(/* @__PURE__ */ new Date()) - Number(fulfilledVal)) / 1e3 >= refetchVal;
        }
        return false;
      }
      const createQueryThunk = () => {
        const generatedQueryThunk = createAsyncThunk(`${reducerPath}/executeQuery`, executeEndpoint, {
          getPendingMeta({
            arg
          }) {
            const endpointDefinition = endpointDefinitions[arg.endpointName];
            return addShouldAutoBatch({
              startedTimeStamp: Date.now(),
              ...isInfiniteQueryDefinition(endpointDefinition) ? {
                direction: arg.direction
              } : {}
            });
          },
          condition(queryThunkArg, {
            getState
          }) {
            const state = getState();
            const requestState = selectors.selectQueryEntry(state, queryThunkArg.queryCacheKey);
            const fulfilledVal = requestState?.fulfilledTimeStamp;
            const currentArg = queryThunkArg.originalArgs;
            const previousArg = requestState?.originalArgs;
            const endpointDefinition = endpointDefinitions[queryThunkArg.endpointName];
            const direction = queryThunkArg.direction;
            if (isUpsertQuery(queryThunkArg)) {
              return true;
            }
            if (requestState?.status === "pending") {
              return false;
            }
            if (isForcedQuery(queryThunkArg, state)) {
              return true;
            }
            if (isQueryDefinition(endpointDefinition) && endpointDefinition?.forceRefetch?.({
              currentArg,
              previousArg,
              endpointState: requestState,
              state
            })) {
              return true;
            }
            if (fulfilledVal && !direction) {
              return false;
            }
            return true;
          },
          dispatchConditionRejection: true
        });
        return generatedQueryThunk;
      };
      const queryThunk = createQueryThunk();
      const infiniteQueryThunk = createQueryThunk();
      const mutationThunk = createAsyncThunk(`${reducerPath}/executeMutation`, executeEndpoint, {
        getPendingMeta() {
          return addShouldAutoBatch({
            startedTimeStamp: Date.now()
          });
        }
      });
      const hasTheForce = (options) => "force" in options;
      const hasMaxAge = (options) => "ifOlderThan" in options;
      const prefetch = (endpointName, arg, options = {}) => (dispatch, getState) => {
        const force = hasTheForce(options) && options.force;
        const maxAge = hasMaxAge(options) && options.ifOlderThan;
        const queryAction = (force2 = true) => {
          const options2 = {
            forceRefetch: force2,
            subscribe: false
          };
          return api.endpoints[endpointName].initiate(arg, options2);
        };
        const latestStateValue = api.endpoints[endpointName].select(arg)(getState());
        if (force) {
          dispatch(queryAction());
        } else if (maxAge) {
          const lastFulfilledTs = latestStateValue?.fulfilledTimeStamp;
          if (!lastFulfilledTs) {
            dispatch(queryAction());
            return;
          }
          const shouldRetrigger = (Number(/* @__PURE__ */ new Date()) - Number(new Date(lastFulfilledTs))) / 1e3 >= maxAge;
          if (shouldRetrigger) {
            dispatch(queryAction());
          }
        } else {
          dispatch(queryAction(false));
        }
      };
      function matchesEndpoint(endpointName) {
        return (action) => action?.meta?.arg?.endpointName === endpointName;
      }
      function buildMatchThunkActions(thunk, endpointName) {
        return {
          matchPending: isAllOf(isPending(thunk), matchesEndpoint(endpointName)),
          matchFulfilled: isAllOf(isFulfilled(thunk), matchesEndpoint(endpointName)),
          matchRejected: isAllOf(isRejected(thunk), matchesEndpoint(endpointName))
        };
      }
      return {
        queryThunk,
        mutationThunk,
        infiniteQueryThunk,
        prefetch,
        updateQueryData,
        upsertQueryData,
        patchQueryData,
        buildMatchThunkActions
      };
    }
    function getNextPageParam(options, {
      pages,
      pageParams
    }, queryArg) {
      const lastIndex = pages.length - 1;
      return options.getNextPageParam(pages[lastIndex], pages, pageParams[lastIndex], pageParams, queryArg);
    }
    function getPreviousPageParam(options, {
      pages,
      pageParams
    }, queryArg) {
      return options.getPreviousPageParam?.(pages[0], pages, pageParams[0], pageParams, queryArg);
    }
    function calculateProvidedByThunk(action, type, endpointDefinitions, assertTagType) {
      return calculateProvidedBy(endpointDefinitions[action.meta.arg.endpointName][type], isFulfilled(action) ? action.payload : void 0, isRejectedWithValue(action) ? action.payload : void 0, action.meta.arg.originalArgs, "baseQueryMeta" in action.meta ? action.meta.baseQueryMeta : void 0, assertTagType);
    }

    // src/query/utils/getCurrent.ts
    function getCurrent(value) {
      return isDraft(value) ? current(value) : value;
    }

    // src/query/core/buildSlice.ts
    function updateQuerySubstateIfExists(state, queryCacheKey, update) {
      const substate = state[queryCacheKey];
      if (substate) {
        update(substate);
      }
    }
    function getMutationCacheKey(id) {
      return ("arg" in id ? id.arg.fixedCacheKey : id.fixedCacheKey) ?? id.requestId;
    }
    function updateMutationSubstateIfExists(state, id, update) {
      const substate = state[getMutationCacheKey(id)];
      if (substate) {
        update(substate);
      }
    }
    var initialState = {};
    function buildSlice({
      reducerPath,
      queryThunk,
      mutationThunk,
      serializeQueryArgs,
      context: {
        endpointDefinitions: definitions,
        apiUid,
        extractRehydrationInfo,
        hasRehydrationInfo
      },
      assertTagType,
      config
    }) {
      const resetApiState = createAction(`${reducerPath}/resetApiState`);
      function writePendingCacheEntry(draft, arg, upserting, meta) {
        draft[arg.queryCacheKey] ??= {
          status: STATUS_UNINITIALIZED,
          endpointName: arg.endpointName
        };
        updateQuerySubstateIfExists(draft, arg.queryCacheKey, (substate) => {
          substate.status = STATUS_PENDING;
          substate.requestId = upserting && substate.requestId ? (
            // for `upsertQuery` **updates**, keep the current `requestId`
            substate.requestId
          ) : (
            // for normal queries or `upsertQuery` **inserts** always update the `requestId`
            meta.requestId
          );
          if (arg.originalArgs !== void 0) {
            substate.originalArgs = arg.originalArgs;
          }
          substate.startedTimeStamp = meta.startedTimeStamp;
          const endpointDefinition = definitions[meta.arg.endpointName];
          if (isInfiniteQueryDefinition(endpointDefinition) && "direction" in arg) {
            substate.direction = arg.direction;
          }
        });
      }
      function writeFulfilledCacheEntry(draft, meta, payload, upserting) {
        updateQuerySubstateIfExists(draft, meta.arg.queryCacheKey, (substate) => {
          if (substate.requestId !== meta.requestId && !upserting) return;
          const {
            merge
          } = definitions[meta.arg.endpointName];
          substate.status = STATUS_FULFILLED;
          if (merge) {
            if (substate.data !== void 0) {
              const {
                fulfilledTimeStamp,
                arg,
                baseQueryMeta,
                requestId
              } = meta;
              let newData = produce(substate.data, (draftSubstateData) => {
                return merge(draftSubstateData, payload, {
                  arg: arg.originalArgs,
                  baseQueryMeta,
                  fulfilledTimeStamp,
                  requestId
                });
              });
              substate.data = newData;
            } else {
              substate.data = payload;
            }
          } else {
            substate.data = definitions[meta.arg.endpointName].structuralSharing ?? true ? copyWithStructuralSharing(isDraft(substate.data) ? original(substate.data) : substate.data, payload) : payload;
          }
          delete substate.error;
          substate.fulfilledTimeStamp = meta.fulfilledTimeStamp;
        });
      }
      const querySlice = createSlice({
        name: `${reducerPath}/queries`,
        initialState,
        reducers: {
          removeQueryResult: {
            reducer(draft, {
              payload: {
                queryCacheKey
              }
            }) {
              delete draft[queryCacheKey];
            },
            prepare: prepareAutoBatched()
          },
          cacheEntriesUpserted: {
            reducer(draft, action) {
              for (const entry of action.payload) {
                const {
                  queryDescription: arg,
                  value
                } = entry;
                writePendingCacheEntry(draft, arg, true, {
                  arg,
                  requestId: action.meta.requestId,
                  startedTimeStamp: action.meta.timestamp
                });
                writeFulfilledCacheEntry(
                  draft,
                  {
                    arg,
                    requestId: action.meta.requestId,
                    fulfilledTimeStamp: action.meta.timestamp,
                    baseQueryMeta: {}
                  },
                  value,
                  // We know we're upserting here
                  true
                );
              }
            },
            prepare: (payload) => {
              const queryDescriptions = payload.map((entry) => {
                const {
                  endpointName,
                  arg,
                  value
                } = entry;
                const endpointDefinition = definitions[endpointName];
                const queryDescription = {
                  type: ENDPOINT_QUERY,
                  endpointName,
                  originalArgs: entry.arg,
                  queryCacheKey: serializeQueryArgs({
                    queryArgs: arg,
                    endpointDefinition,
                    endpointName
                  })
                };
                return {
                  queryDescription,
                  value
                };
              });
              const result = {
                payload: queryDescriptions,
                meta: {
                  [SHOULD_AUTOBATCH]: true,
                  requestId: nanoid(),
                  timestamp: Date.now()
                }
              };
              return result;
            }
          },
          queryResultPatched: {
            reducer(draft, {
              payload: {
                queryCacheKey,
                patches
              }
            }) {
              updateQuerySubstateIfExists(draft, queryCacheKey, (substate) => {
                substate.data = applyPatches(substate.data, patches.concat());
              });
            },
            prepare: prepareAutoBatched()
          }
        },
        extraReducers(builder) {
          builder.addCase(queryThunk.pending, (draft, {
            meta,
            meta: {
              arg
            }
          }) => {
            const upserting = isUpsertQuery(arg);
            writePendingCacheEntry(draft, arg, upserting, meta);
          }).addCase(queryThunk.fulfilled, (draft, {
            meta,
            payload
          }) => {
            const upserting = isUpsertQuery(meta.arg);
            writeFulfilledCacheEntry(draft, meta, payload, upserting);
          }).addCase(queryThunk.rejected, (draft, {
            meta: {
              condition,
              arg,
              requestId
            },
            error,
            payload
          }) => {
            updateQuerySubstateIfExists(draft, arg.queryCacheKey, (substate) => {
              if (condition) ; else {
                if (substate.requestId !== requestId) return;
                substate.status = STATUS_REJECTED;
                substate.error = payload ?? error;
              }
            });
          }).addMatcher(hasRehydrationInfo, (draft, action) => {
            const {
              queries
            } = extractRehydrationInfo(action);
            for (const [key, entry] of Object.entries(queries)) {
              if (
                // do not rehydrate entries that were currently in flight.
                entry?.status === STATUS_FULFILLED || entry?.status === STATUS_REJECTED
              ) {
                draft[key] = entry;
              }
            }
          });
        }
      });
      const mutationSlice = createSlice({
        name: `${reducerPath}/mutations`,
        initialState,
        reducers: {
          removeMutationResult: {
            reducer(draft, {
              payload
            }) {
              const cacheKey = getMutationCacheKey(payload);
              if (cacheKey in draft) {
                delete draft[cacheKey];
              }
            },
            prepare: prepareAutoBatched()
          }
        },
        extraReducers(builder) {
          builder.addCase(mutationThunk.pending, (draft, {
            meta,
            meta: {
              requestId,
              arg,
              startedTimeStamp
            }
          }) => {
            if (!arg.track) return;
            draft[getMutationCacheKey(meta)] = {
              requestId,
              status: STATUS_PENDING,
              endpointName: arg.endpointName,
              startedTimeStamp
            };
          }).addCase(mutationThunk.fulfilled, (draft, {
            payload,
            meta
          }) => {
            if (!meta.arg.track) return;
            updateMutationSubstateIfExists(draft, meta, (substate) => {
              if (substate.requestId !== meta.requestId) return;
              substate.status = STATUS_FULFILLED;
              substate.data = payload;
              substate.fulfilledTimeStamp = meta.fulfilledTimeStamp;
            });
          }).addCase(mutationThunk.rejected, (draft, {
            payload,
            error,
            meta
          }) => {
            if (!meta.arg.track) return;
            updateMutationSubstateIfExists(draft, meta, (substate) => {
              if (substate.requestId !== meta.requestId) return;
              substate.status = STATUS_REJECTED;
              substate.error = payload ?? error;
            });
          }).addMatcher(hasRehydrationInfo, (draft, action) => {
            const {
              mutations
            } = extractRehydrationInfo(action);
            for (const [key, entry] of Object.entries(mutations)) {
              if (
                // do not rehydrate entries that were currently in flight.
                (entry?.status === STATUS_FULFILLED || entry?.status === STATUS_REJECTED) && // only rehydrate endpoints that were persisted using a `fixedCacheKey`
                key !== entry?.requestId
              ) {
                draft[key] = entry;
              }
            }
          });
        }
      });
      const initialInvalidationState = {
        tags: {},
        keys: {}
      };
      const invalidationSlice = createSlice({
        name: `${reducerPath}/invalidation`,
        initialState: initialInvalidationState,
        reducers: {
          updateProvidedBy: {
            reducer(draft, action) {
              for (const {
                queryCacheKey,
                providedTags
              } of action.payload) {
                removeCacheKeyFromTags(draft, queryCacheKey);
                for (const {
                  type,
                  id
                } of providedTags) {
                  const subscribedQueries = (draft.tags[type] ??= {})[id || "__internal_without_id"] ??= [];
                  const alreadySubscribed = subscribedQueries.includes(queryCacheKey);
                  if (!alreadySubscribed) {
                    subscribedQueries.push(queryCacheKey);
                  }
                }
                draft.keys[queryCacheKey] = providedTags;
              }
            },
            prepare: prepareAutoBatched()
          }
        },
        extraReducers(builder) {
          builder.addCase(querySlice.actions.removeQueryResult, (draft, {
            payload: {
              queryCacheKey
            }
          }) => {
            removeCacheKeyFromTags(draft, queryCacheKey);
          }).addMatcher(hasRehydrationInfo, (draft, action) => {
            const {
              provided
            } = extractRehydrationInfo(action);
            for (const [type, incomingTags] of Object.entries(provided.tags ?? {})) {
              for (const [id, cacheKeys] of Object.entries(incomingTags)) {
                const subscribedQueries = (draft.tags[type] ??= {})[id || "__internal_without_id"] ??= [];
                for (const queryCacheKey of cacheKeys) {
                  const alreadySubscribed = subscribedQueries.includes(queryCacheKey);
                  if (!alreadySubscribed) {
                    subscribedQueries.push(queryCacheKey);
                  }
                  draft.keys[queryCacheKey] = provided.keys[queryCacheKey];
                }
              }
            }
          }).addMatcher(isAnyOf(isFulfilled(queryThunk), isRejectedWithValue(queryThunk)), (draft, action) => {
            writeProvidedTagsForQueries(draft, [action]);
          }).addMatcher(querySlice.actions.cacheEntriesUpserted.match, (draft, action) => {
            const mockActions = action.payload.map(({
              queryDescription,
              value
            }) => {
              return {
                type: "UNKNOWN",
                payload: value,
                meta: {
                  requestStatus: "fulfilled",
                  requestId: "UNKNOWN",
                  arg: queryDescription
                }
              };
            });
            writeProvidedTagsForQueries(draft, mockActions);
          });
        }
      });
      function removeCacheKeyFromTags(draft, queryCacheKey) {
        const existingTags = getCurrent(draft.keys[queryCacheKey] ?? []);
        for (const tag of existingTags) {
          const tagType = tag.type;
          const tagId = tag.id ?? "__internal_without_id";
          const tagSubscriptions = draft.tags[tagType]?.[tagId];
          if (tagSubscriptions) {
            draft.tags[tagType][tagId] = getCurrent(tagSubscriptions).filter((qc) => qc !== queryCacheKey);
          }
        }
        delete draft.keys[queryCacheKey];
      }
      function writeProvidedTagsForQueries(draft, actions3) {
        const providedByEntries = actions3.map((action) => {
          const providedTags = calculateProvidedByThunk(action, "providesTags", definitions, assertTagType);
          const {
            queryCacheKey
          } = action.meta.arg;
          return {
            queryCacheKey,
            providedTags
          };
        });
        invalidationSlice.caseReducers.updateProvidedBy(draft, invalidationSlice.actions.updateProvidedBy(providedByEntries));
      }
      const subscriptionSlice = createSlice({
        name: `${reducerPath}/subscriptions`,
        initialState,
        reducers: {
          updateSubscriptionOptions(d, a) {
          },
          unsubscribeQueryResult(d, a) {
          },
          internal_getRTKQSubscriptions() {
          }
        }
      });
      const internalSubscriptionsSlice = createSlice({
        name: `${reducerPath}/internalSubscriptions`,
        initialState,
        reducers: {
          subscriptionsUpdated: {
            reducer(state, action) {
              return applyPatches(state, action.payload);
            },
            prepare: prepareAutoBatched()
          }
        }
      });
      const configSlice = createSlice({
        name: `${reducerPath}/config`,
        initialState: {
          online: isOnline(),
          focused: isDocumentVisible(),
          middlewareRegistered: false,
          ...config
        },
        reducers: {
          middlewareRegistered(state, {
            payload
          }) {
            state.middlewareRegistered = state.middlewareRegistered === "conflict" || apiUid !== payload ? "conflict" : true;
          }
        },
        extraReducers: (builder) => {
          builder.addCase(onOnline, (state) => {
            state.online = true;
          }).addCase(onOffline, (state) => {
            state.online = false;
          }).addCase(onFocus, (state) => {
            state.focused = true;
          }).addCase(onFocusLost, (state) => {
            state.focused = false;
          }).addMatcher(hasRehydrationInfo, (draft) => ({
            ...draft
          }));
        }
      });
      const combinedReducer = combineReducers({
        queries: querySlice.reducer,
        mutations: mutationSlice.reducer,
        provided: invalidationSlice.reducer,
        subscriptions: internalSubscriptionsSlice.reducer,
        config: configSlice.reducer
      });
      const reducer = (state, action) => combinedReducer(resetApiState.match(action) ? void 0 : state, action);
      const actions2 = {
        ...configSlice.actions,
        ...querySlice.actions,
        ...subscriptionSlice.actions,
        ...internalSubscriptionsSlice.actions,
        ...mutationSlice.actions,
        ...invalidationSlice.actions,
        resetApiState
      };
      return {
        reducer,
        actions: actions2
      };
    }

    // src/query/core/buildSelectors.ts
    var skipToken = /* @__PURE__ */ Symbol.for("RTKQ/skipToken");
    var initialSubState = {
      status: STATUS_UNINITIALIZED
    };
    var defaultQuerySubState = /* @__PURE__ */ produce(initialSubState, () => {
    });
    var defaultMutationSubState = /* @__PURE__ */ produce(initialSubState, () => {
    });
    function buildSelectors({
      serializeQueryArgs,
      reducerPath,
      createSelector: createSelector2
    }) {
      const selectSkippedQuery = (state) => defaultQuerySubState;
      const selectSkippedMutation = (state) => defaultMutationSubState;
      return {
        buildQuerySelector,
        buildInfiniteQuerySelector,
        buildMutationSelector,
        selectInvalidatedBy,
        selectCachedArgsForQuery,
        selectApiState,
        selectQueries,
        selectMutations,
        selectQueryEntry,
        selectConfig
      };
      function withRequestFlags(substate) {
        return {
          ...substate,
          ...getRequestStatusFlags(substate.status)
        };
      }
      function selectApiState(rootState) {
        const state = rootState[reducerPath];
        if (process.env.NODE_ENV !== "production") {
          if (!state) {
            if (selectApiState.triggered) return state;
            selectApiState.triggered = true;
            console.error(`Error: No data found at \`state.${reducerPath}\`. Did you forget to add the reducer to the store?`);
          }
        }
        return state;
      }
      function selectQueries(rootState) {
        return selectApiState(rootState)?.queries;
      }
      function selectQueryEntry(rootState, cacheKey) {
        return selectQueries(rootState)?.[cacheKey];
      }
      function selectMutations(rootState) {
        return selectApiState(rootState)?.mutations;
      }
      function selectConfig(rootState) {
        return selectApiState(rootState)?.config;
      }
      function buildAnyQuerySelector(endpointName, endpointDefinition, combiner) {
        return (queryArgs) => {
          if (queryArgs === skipToken) {
            return createSelector2(selectSkippedQuery, combiner);
          }
          const serializedArgs = serializeQueryArgs({
            queryArgs,
            endpointDefinition,
            endpointName
          });
          const selectQuerySubstate = (state) => selectQueryEntry(state, serializedArgs) ?? defaultQuerySubState;
          return createSelector2(selectQuerySubstate, combiner);
        };
      }
      function buildQuerySelector(endpointName, endpointDefinition) {
        return buildAnyQuerySelector(endpointName, endpointDefinition, withRequestFlags);
      }
      function buildInfiniteQuerySelector(endpointName, endpointDefinition) {
        const {
          infiniteQueryOptions
        } = endpointDefinition;
        function withInfiniteQueryResultFlags(substate) {
          const stateWithRequestFlags = {
            ...substate,
            ...getRequestStatusFlags(substate.status)
          };
          const {
            isLoading,
            isError,
            direction
          } = stateWithRequestFlags;
          const isForward = direction === "forward";
          const isBackward = direction === "backward";
          return {
            ...stateWithRequestFlags,
            hasNextPage: getHasNextPage(infiniteQueryOptions, stateWithRequestFlags.data, stateWithRequestFlags.originalArgs),
            hasPreviousPage: getHasPreviousPage(infiniteQueryOptions, stateWithRequestFlags.data, stateWithRequestFlags.originalArgs),
            isFetchingNextPage: isLoading && isForward,
            isFetchingPreviousPage: isLoading && isBackward,
            isFetchNextPageError: isError && isForward,
            isFetchPreviousPageError: isError && isBackward
          };
        }
        return buildAnyQuerySelector(endpointName, endpointDefinition, withInfiniteQueryResultFlags);
      }
      function buildMutationSelector() {
        return (id) => {
          let mutationId;
          if (typeof id === "object") {
            mutationId = getMutationCacheKey(id) ?? skipToken;
          } else {
            mutationId = id;
          }
          const selectMutationSubstate = (state) => selectApiState(state)?.mutations?.[mutationId] ?? defaultMutationSubState;
          const finalSelectMutationSubstate = mutationId === skipToken ? selectSkippedMutation : selectMutationSubstate;
          return createSelector2(finalSelectMutationSubstate, withRequestFlags);
        };
      }
      function selectInvalidatedBy(state, tags) {
        const apiState = state[reducerPath];
        const toInvalidate = /* @__PURE__ */ new Set();
        const finalTags = filterMap(tags, isNotNullish, expandTagDescription);
        for (const tag of finalTags) {
          const provided = apiState.provided.tags[tag.type];
          if (!provided) {
            continue;
          }
          let invalidateSubscriptions = (tag.id !== void 0 ? (
            // id given: invalidate all queries that provide this type & id
            provided[tag.id]
          ) : (
            // no id: invalidate all queries that provide this type
            Object.values(provided).flat()
          )) ?? [];
          for (const invalidate of invalidateSubscriptions) {
            toInvalidate.add(invalidate);
          }
        }
        return Array.from(toInvalidate.values()).flatMap((queryCacheKey) => {
          const querySubState = apiState.queries[queryCacheKey];
          return querySubState ? {
            queryCacheKey,
            endpointName: querySubState.endpointName,
            originalArgs: querySubState.originalArgs
          } : [];
        });
      }
      function selectCachedArgsForQuery(state, queryName) {
        return filterMap(Object.values(selectQueries(state)), (entry) => entry?.endpointName === queryName && entry.status !== STATUS_UNINITIALIZED, (entry) => entry.originalArgs);
      }
      function getHasNextPage(options, data, queryArg) {
        if (!data) return false;
        return getNextPageParam(options, data, queryArg) != null;
      }
      function getHasPreviousPage(options, data, queryArg) {
        if (!data || !options.getPreviousPageParam) return false;
        return getPreviousPageParam(options, data, queryArg) != null;
      }
    }

    // src/query/defaultSerializeQueryArgs.ts
    var cache = WeakMap ? /* @__PURE__ */ new WeakMap() : void 0;
    var defaultSerializeQueryArgs = ({
      endpointName,
      queryArgs
    }) => {
      let serialized = "";
      const cached = cache?.get(queryArgs);
      if (typeof cached === "string") {
        serialized = cached;
      } else {
        const stringified = JSON.stringify(queryArgs, (key, value) => {
          value = typeof value === "bigint" ? {
            $bigint: value.toString()
          } : value;
          value = isPlainObject$1(value) ? Object.keys(value).sort().reduce((acc, key2) => {
            acc[key2] = value[key2];
            return acc;
          }, {}) : value;
          return value;
        });
        if (isPlainObject$1(queryArgs)) {
          cache?.set(queryArgs, stringified);
        }
        serialized = stringified;
      }
      return `${endpointName}(${serialized})`;
    };
    function buildCreateApi(...modules) {
      return function baseCreateApi(options) {
        const extractRehydrationInfo = weakMapMemoize((action) => options.extractRehydrationInfo?.(action, {
          reducerPath: options.reducerPath ?? "api"
        }));
        const optionsWithDefaults = {
          reducerPath: "api",
          keepUnusedDataFor: 60,
          refetchOnMountOrArgChange: false,
          refetchOnFocus: false,
          refetchOnReconnect: false,
          invalidationBehavior: "delayed",
          ...options,
          extractRehydrationInfo,
          serializeQueryArgs(queryArgsApi) {
            let finalSerializeQueryArgs = defaultSerializeQueryArgs;
            if ("serializeQueryArgs" in queryArgsApi.endpointDefinition) {
              const endpointSQA = queryArgsApi.endpointDefinition.serializeQueryArgs;
              finalSerializeQueryArgs = (queryArgsApi2) => {
                const initialResult = endpointSQA(queryArgsApi2);
                if (typeof initialResult === "string") {
                  return initialResult;
                } else {
                  return defaultSerializeQueryArgs({
                    ...queryArgsApi2,
                    queryArgs: initialResult
                  });
                }
              };
            } else if (options.serializeQueryArgs) {
              finalSerializeQueryArgs = options.serializeQueryArgs;
            }
            return finalSerializeQueryArgs(queryArgsApi);
          },
          tagTypes: [...options.tagTypes || []]
        };
        const context = {
          endpointDefinitions: {},
          batch(fn) {
            fn();
          },
          apiUid: nanoid(),
          extractRehydrationInfo,
          hasRehydrationInfo: weakMapMemoize((action) => extractRehydrationInfo(action) != null)
        };
        const api = {
          injectEndpoints,
          enhanceEndpoints({
            addTagTypes,
            endpoints
          }) {
            if (addTagTypes) {
              for (const eT of addTagTypes) {
                if (!optionsWithDefaults.tagTypes.includes(eT)) {
                  optionsWithDefaults.tagTypes.push(eT);
                }
              }
            }
            if (endpoints) {
              for (const [endpointName, partialDefinition] of Object.entries(endpoints)) {
                if (typeof partialDefinition === "function") {
                  partialDefinition(getEndpointDefinition(context, endpointName));
                } else {
                  Object.assign(getEndpointDefinition(context, endpointName) || {}, partialDefinition);
                }
              }
            }
            return api;
          }
        };
        const initializedModules = modules.map((m) => m.init(api, optionsWithDefaults, context));
        function injectEndpoints(inject) {
          const evaluatedEndpoints = inject.endpoints({
            query: (x) => ({
              ...x,
              type: ENDPOINT_QUERY
            }),
            mutation: (x) => ({
              ...x,
              type: ENDPOINT_MUTATION
            }),
            infiniteQuery: (x) => ({
              ...x,
              type: ENDPOINT_INFINITEQUERY
            })
          });
          for (const [endpointName, definition] of Object.entries(evaluatedEndpoints)) {
            if (inject.overrideExisting !== true && endpointName in context.endpointDefinitions) {
              if (inject.overrideExisting === "throw") {
                throw new Error(process.env.NODE_ENV === "production" ? formatProdErrorMessage(39) : `called \`injectEndpoints\` to override already-existing endpointName ${endpointName} without specifying \`overrideExisting: true\``);
              } else if (typeof process !== "undefined" && process.env.NODE_ENV === "development") {
                console.error(`called \`injectEndpoints\` to override already-existing endpointName ${endpointName} without specifying \`overrideExisting: true\``);
              }
              continue;
            }
            if (typeof process !== "undefined" && process.env.NODE_ENV === "development") {
              if (isInfiniteQueryDefinition(definition)) {
                const {
                  infiniteQueryOptions
                } = definition;
                const {
                  maxPages,
                  getPreviousPageParam: getPreviousPageParam2
                } = infiniteQueryOptions;
                if (typeof maxPages === "number") {
                  if (maxPages < 1) {
                    throw new Error(process.env.NODE_ENV === "production" ? formatProdErrorMessage(40) : `maxPages for endpoint '${endpointName}' must be a number greater than 0`);
                  }
                  if (typeof getPreviousPageParam2 !== "function") {
                    throw new Error(process.env.NODE_ENV === "production" ? formatProdErrorMessage(41) : `getPreviousPageParam for endpoint '${endpointName}' must be a function if maxPages is used`);
                  }
                }
              }
            }
            context.endpointDefinitions[endpointName] = definition;
            for (const m of initializedModules) {
              m.injectEndpoint(endpointName, definition);
            }
          }
          return api;
        }
        return api.injectEndpoints({
          endpoints: options.endpoints
        });
      };
    }
    function safeAssign(target, ...args) {
      return Object.assign(target, ...args);
    }

    // src/query/core/buildMiddleware/batchActions.ts
    var buildBatchedActionsHandler = ({
      api,
      queryThunk,
      internalState,
      mwApi
    }) => {
      const subscriptionsPrefix = `${api.reducerPath}/subscriptions`;
      let previousSubscriptions = null;
      let updateSyncTimer = null;
      const {
        updateSubscriptionOptions,
        unsubscribeQueryResult
      } = api.internalActions;
      const actuallyMutateSubscriptions = (currentSubscriptions, action) => {
        if (updateSubscriptionOptions.match(action)) {
          const {
            queryCacheKey,
            requestId,
            options
          } = action.payload;
          const sub = currentSubscriptions.get(queryCacheKey);
          if (sub?.has(requestId)) {
            sub.set(requestId, options);
          }
          return true;
        }
        if (unsubscribeQueryResult.match(action)) {
          const {
            queryCacheKey,
            requestId
          } = action.payload;
          const sub = currentSubscriptions.get(queryCacheKey);
          if (sub) {
            sub.delete(requestId);
          }
          return true;
        }
        if (api.internalActions.removeQueryResult.match(action)) {
          currentSubscriptions.delete(action.payload.queryCacheKey);
          return true;
        }
        if (queryThunk.pending.match(action)) {
          const {
            meta: {
              arg,
              requestId
            }
          } = action;
          const substate = getOrInsertComputed(currentSubscriptions, arg.queryCacheKey, createNewMap);
          if (arg.subscribe) {
            substate.set(requestId, arg.subscriptionOptions ?? substate.get(requestId) ?? {});
          }
          return true;
        }
        let mutated = false;
        if (queryThunk.rejected.match(action)) {
          const {
            meta: {
              condition,
              arg,
              requestId
            }
          } = action;
          if (condition && arg.subscribe) {
            const substate = getOrInsertComputed(currentSubscriptions, arg.queryCacheKey, createNewMap);
            substate.set(requestId, arg.subscriptionOptions ?? substate.get(requestId) ?? {});
            mutated = true;
          }
        }
        return mutated;
      };
      const getSubscriptions = () => internalState.currentSubscriptions;
      const getSubscriptionCount = (queryCacheKey) => {
        const subscriptions = getSubscriptions();
        const subscriptionsForQueryArg = subscriptions.get(queryCacheKey);
        return subscriptionsForQueryArg?.size ?? 0;
      };
      const isRequestSubscribed = (queryCacheKey, requestId) => {
        const subscriptions = getSubscriptions();
        return !!subscriptions?.get(queryCacheKey)?.get(requestId);
      };
      const subscriptionSelectors = {
        getSubscriptions,
        getSubscriptionCount,
        isRequestSubscribed
      };
      function serializeSubscriptions(currentSubscriptions) {
        return JSON.parse(JSON.stringify(Object.fromEntries([...currentSubscriptions].map(([k, v]) => [k, Object.fromEntries(v)]))));
      }
      return (action, mwApi2) => {
        if (!previousSubscriptions) {
          previousSubscriptions = serializeSubscriptions(internalState.currentSubscriptions);
        }
        if (api.util.resetApiState.match(action)) {
          previousSubscriptions = {};
          internalState.currentSubscriptions.clear();
          updateSyncTimer = null;
          return [true, false];
        }
        if (api.internalActions.internal_getRTKQSubscriptions.match(action)) {
          return [false, subscriptionSelectors];
        }
        const didMutate = actuallyMutateSubscriptions(internalState.currentSubscriptions, action);
        let actionShouldContinue = true;
        if (process.env.NODE_ENV === "test" && typeof action.type === "string" && action.type === `${api.reducerPath}/getPolling`) {
          return [false, internalState.currentPolls];
        }
        if (didMutate) {
          if (!updateSyncTimer) {
            updateSyncTimer = setTimeout(() => {
              const newSubscriptions = serializeSubscriptions(internalState.currentSubscriptions);
              const [, patches] = produceWithPatches(previousSubscriptions, () => newSubscriptions);
              mwApi2.next(api.internalActions.subscriptionsUpdated(patches));
              previousSubscriptions = newSubscriptions;
              updateSyncTimer = null;
            }, 500);
          }
          const isSubscriptionSliceAction = typeof action.type == "string" && !!action.type.startsWith(subscriptionsPrefix);
          const isAdditionalSubscriptionAction = queryThunk.rejected.match(action) && action.meta.condition && !!action.meta.arg.subscribe;
          actionShouldContinue = !isSubscriptionSliceAction && !isAdditionalSubscriptionAction;
        }
        return [actionShouldContinue, false];
      };
    };

    // src/query/core/buildMiddleware/cacheCollection.ts
    var THIRTY_TWO_BIT_MAX_TIMER_SECONDS = 2147483647 / 1e3 - 1;
    var buildCacheCollectionHandler = ({
      reducerPath,
      api,
      queryThunk,
      context,
      internalState,
      selectors: {
        selectQueryEntry,
        selectConfig
      },
      getRunningQueryThunk,
      mwApi
    }) => {
      const {
        removeQueryResult,
        unsubscribeQueryResult,
        cacheEntriesUpserted
      } = api.internalActions;
      const canTriggerUnsubscribe = isAnyOf(unsubscribeQueryResult.match, queryThunk.fulfilled, queryThunk.rejected, cacheEntriesUpserted.match);
      function anySubscriptionsRemainingForKey(queryCacheKey) {
        const subscriptions = internalState.currentSubscriptions.get(queryCacheKey);
        if (!subscriptions) {
          return false;
        }
        const hasSubscriptions = subscriptions.size > 0;
        return hasSubscriptions;
      }
      const currentRemovalTimeouts = {};
      function abortAllPromises(promiseMap) {
        for (const promise of promiseMap.values()) {
          promise?.abort?.();
        }
      }
      const handler = (action, mwApi2) => {
        const state = mwApi2.getState();
        const config = selectConfig(state);
        if (canTriggerUnsubscribe(action)) {
          let queryCacheKeys;
          if (cacheEntriesUpserted.match(action)) {
            queryCacheKeys = action.payload.map((entry) => entry.queryDescription.queryCacheKey);
          } else {
            const {
              queryCacheKey
            } = unsubscribeQueryResult.match(action) ? action.payload : action.meta.arg;
            queryCacheKeys = [queryCacheKey];
          }
          handleUnsubscribeMany(queryCacheKeys, mwApi2, config);
        }
        if (api.util.resetApiState.match(action)) {
          for (const [key, timeout] of Object.entries(currentRemovalTimeouts)) {
            if (timeout) clearTimeout(timeout);
            delete currentRemovalTimeouts[key];
          }
          abortAllPromises(internalState.runningQueries);
          abortAllPromises(internalState.runningMutations);
        }
        if (context.hasRehydrationInfo(action)) {
          const {
            queries
          } = context.extractRehydrationInfo(action);
          handleUnsubscribeMany(Object.keys(queries), mwApi2, config);
        }
      };
      function handleUnsubscribeMany(cacheKeys, api2, config) {
        const state = api2.getState();
        for (const queryCacheKey of cacheKeys) {
          const entry = selectQueryEntry(state, queryCacheKey);
          if (entry?.endpointName) {
            handleUnsubscribe(queryCacheKey, entry.endpointName, api2, config);
          }
        }
      }
      function handleUnsubscribe(queryCacheKey, endpointName, api2, config) {
        const endpointDefinition = getEndpointDefinition(context, endpointName);
        const keepUnusedDataFor = endpointDefinition?.keepUnusedDataFor ?? config.keepUnusedDataFor;
        if (keepUnusedDataFor === Infinity) {
          return;
        }
        const finalKeepUnusedDataFor = Math.max(0, Math.min(keepUnusedDataFor, THIRTY_TWO_BIT_MAX_TIMER_SECONDS));
        if (!anySubscriptionsRemainingForKey(queryCacheKey)) {
          const currentTimeout = currentRemovalTimeouts[queryCacheKey];
          if (currentTimeout) {
            clearTimeout(currentTimeout);
          }
          currentRemovalTimeouts[queryCacheKey] = setTimeout(() => {
            if (!anySubscriptionsRemainingForKey(queryCacheKey)) {
              const entry = selectQueryEntry(api2.getState(), queryCacheKey);
              if (entry?.endpointName) {
                const runningQuery = api2.dispatch(getRunningQueryThunk(entry.endpointName, entry.originalArgs));
                runningQuery?.abort();
              }
              api2.dispatch(removeQueryResult({
                queryCacheKey
              }));
            }
            delete currentRemovalTimeouts[queryCacheKey];
          }, finalKeepUnusedDataFor * 1e3);
        }
      }
      return handler;
    };

    // src/query/core/buildMiddleware/cacheLifecycle.ts
    var neverResolvedError = new Error("Promise never resolved before cacheEntryRemoved.");
    var buildCacheLifecycleHandler = ({
      api,
      reducerPath,
      context,
      queryThunk,
      mutationThunk,
      internalState,
      selectors: {
        selectQueryEntry,
        selectApiState
      }
    }) => {
      const isQueryThunk = isAsyncThunkAction(queryThunk);
      const isMutationThunk = isAsyncThunkAction(mutationThunk);
      const isFulfilledThunk = isFulfilled(queryThunk, mutationThunk);
      const lifecycleMap = {};
      const {
        removeQueryResult,
        removeMutationResult,
        cacheEntriesUpserted
      } = api.internalActions;
      function resolveLifecycleEntry(cacheKey, data, meta) {
        const lifecycle = lifecycleMap[cacheKey];
        if (lifecycle?.valueResolved) {
          lifecycle.valueResolved({
            data,
            meta
          });
          delete lifecycle.valueResolved;
        }
      }
      function removeLifecycleEntry(cacheKey) {
        const lifecycle = lifecycleMap[cacheKey];
        if (lifecycle) {
          delete lifecycleMap[cacheKey];
          lifecycle.cacheEntryRemoved();
        }
      }
      function getActionMetaFields(action) {
        const {
          arg,
          requestId
        } = action.meta;
        const {
          endpointName,
          originalArgs
        } = arg;
        return [endpointName, originalArgs, requestId];
      }
      const handler = (action, mwApi, stateBefore) => {
        const cacheKey = getCacheKey(action);
        function checkForNewCacheKey(endpointName, cacheKey2, requestId, originalArgs) {
          const oldEntry = selectQueryEntry(stateBefore, cacheKey2);
          const newEntry = selectQueryEntry(mwApi.getState(), cacheKey2);
          if (!oldEntry && newEntry) {
            handleNewKey(endpointName, originalArgs, cacheKey2, mwApi, requestId);
          }
        }
        if (queryThunk.pending.match(action)) {
          const [endpointName, originalArgs, requestId] = getActionMetaFields(action);
          checkForNewCacheKey(endpointName, cacheKey, requestId, originalArgs);
        } else if (cacheEntriesUpserted.match(action)) {
          for (const {
            queryDescription,
            value
          } of action.payload) {
            const {
              endpointName,
              originalArgs,
              queryCacheKey
            } = queryDescription;
            checkForNewCacheKey(endpointName, queryCacheKey, action.meta.requestId, originalArgs);
            resolveLifecycleEntry(queryCacheKey, value, {});
          }
        } else if (mutationThunk.pending.match(action)) {
          const state = mwApi.getState()[reducerPath].mutations[cacheKey];
          if (state) {
            const [endpointName, originalArgs, requestId] = getActionMetaFields(action);
            handleNewKey(endpointName, originalArgs, cacheKey, mwApi, requestId);
          }
        } else if (isFulfilledThunk(action)) {
          resolveLifecycleEntry(cacheKey, action.payload, action.meta.baseQueryMeta);
        } else if (removeQueryResult.match(action) || removeMutationResult.match(action)) {
          removeLifecycleEntry(cacheKey);
        } else if (api.util.resetApiState.match(action)) {
          for (const cacheKey2 of Object.keys(lifecycleMap)) {
            removeLifecycleEntry(cacheKey2);
          }
        }
      };
      function getCacheKey(action) {
        if (isQueryThunk(action)) return action.meta.arg.queryCacheKey;
        if (isMutationThunk(action)) {
          return action.meta.arg.fixedCacheKey ?? action.meta.requestId;
        }
        if (removeQueryResult.match(action)) return action.payload.queryCacheKey;
        if (removeMutationResult.match(action)) return getMutationCacheKey(action.payload);
        return "";
      }
      function handleNewKey(endpointName, originalArgs, queryCacheKey, mwApi, requestId) {
        const endpointDefinition = getEndpointDefinition(context, endpointName);
        const onCacheEntryAdded = endpointDefinition?.onCacheEntryAdded;
        if (!onCacheEntryAdded) return;
        const lifecycle = {};
        const cacheEntryRemoved = new Promise((resolve) => {
          lifecycle.cacheEntryRemoved = resolve;
        });
        const cacheDataLoaded = Promise.race([new Promise((resolve) => {
          lifecycle.valueResolved = resolve;
        }), cacheEntryRemoved.then(() => {
          throw neverResolvedError;
        })]);
        cacheDataLoaded.catch(() => {
        });
        lifecycleMap[queryCacheKey] = lifecycle;
        const selector = api.endpoints[endpointName].select(isAnyQueryDefinition(endpointDefinition) ? originalArgs : queryCacheKey);
        const extra = mwApi.dispatch((_, __, extra2) => extra2);
        const lifecycleApi = {
          ...mwApi,
          getCacheEntry: () => selector(mwApi.getState()),
          requestId,
          extra,
          updateCachedData: isAnyQueryDefinition(endpointDefinition) ? (updateRecipe) => mwApi.dispatch(api.util.updateQueryData(endpointName, originalArgs, updateRecipe)) : void 0,
          cacheDataLoaded,
          cacheEntryRemoved
        };
        const runningHandler = onCacheEntryAdded(originalArgs, lifecycleApi);
        Promise.resolve(runningHandler).catch((e) => {
          if (e === neverResolvedError) return;
          throw e;
        });
      }
      return handler;
    };

    // src/query/core/buildMiddleware/devMiddleware.ts
    var buildDevCheckHandler = ({
      api,
      context: {
        apiUid
      },
      reducerPath
    }) => {
      return (action, mwApi) => {
        if (api.util.resetApiState.match(action)) {
          mwApi.dispatch(api.internalActions.middlewareRegistered(apiUid));
        }
        if (typeof process !== "undefined" && process.env.NODE_ENV === "development") {
          if (api.internalActions.middlewareRegistered.match(action) && action.payload === apiUid && mwApi.getState()[reducerPath]?.config?.middlewareRegistered === "conflict") {
            console.warn(`There is a mismatch between slice and middleware for the reducerPath "${reducerPath}".
You can only have one api per reducer path, this will lead to crashes in various situations!${reducerPath === "api" ? `
If you have multiple apis, you *have* to specify the reducerPath option when using createApi!` : ""}`);
          }
        }
      };
    };

    // src/query/core/buildMiddleware/invalidationByTags.ts
    var buildInvalidationByTagsHandler = ({
      reducerPath,
      context,
      context: {
        endpointDefinitions
      },
      mutationThunk,
      queryThunk,
      api,
      assertTagType,
      refetchQuery,
      internalState
    }) => {
      const {
        removeQueryResult
      } = api.internalActions;
      const isThunkActionWithTags = isAnyOf(isFulfilled(mutationThunk), isRejectedWithValue(mutationThunk));
      const isQueryEnd = isAnyOf(isFulfilled(queryThunk, mutationThunk), isRejected(queryThunk, mutationThunk));
      let pendingTagInvalidations = [];
      let pendingRequestCount = 0;
      const handler = (action, mwApi) => {
        if (queryThunk.pending.match(action) || mutationThunk.pending.match(action)) {
          pendingRequestCount++;
        }
        if (isQueryEnd(action)) {
          pendingRequestCount = Math.max(0, pendingRequestCount - 1);
        }
        if (isThunkActionWithTags(action)) {
          invalidateTags(calculateProvidedByThunk(action, "invalidatesTags", endpointDefinitions, assertTagType), mwApi);
        } else if (isQueryEnd(action)) {
          invalidateTags([], mwApi);
        } else if (api.util.invalidateTags.match(action)) {
          invalidateTags(calculateProvidedBy(action.payload, void 0, void 0, void 0, void 0, assertTagType), mwApi);
        }
      };
      function hasPendingRequests() {
        return pendingRequestCount > 0;
      }
      function invalidateTags(newTags, mwApi) {
        const rootState = mwApi.getState();
        const state = rootState[reducerPath];
        pendingTagInvalidations.push(...newTags);
        if (state.config.invalidationBehavior === "delayed" && hasPendingRequests()) {
          return;
        }
        const tags = pendingTagInvalidations;
        pendingTagInvalidations = [];
        if (tags.length === 0) return;
        const toInvalidate = api.util.selectInvalidatedBy(rootState, tags);
        context.batch(() => {
          const valuesArray = Array.from(toInvalidate.values());
          for (const {
            queryCacheKey
          } of valuesArray) {
            const querySubState = state.queries[queryCacheKey];
            const subscriptionSubState = getOrInsertComputed(internalState.currentSubscriptions, queryCacheKey, createNewMap);
            if (querySubState) {
              if (subscriptionSubState.size === 0) {
                mwApi.dispatch(removeQueryResult({
                  queryCacheKey
                }));
              } else if (querySubState.status !== STATUS_UNINITIALIZED) {
                mwApi.dispatch(refetchQuery(querySubState));
              }
            }
          }
        });
      }
      return handler;
    };

    // src/query/core/buildMiddleware/polling.ts
    var buildPollingHandler = ({
      reducerPath,
      queryThunk,
      api,
      refetchQuery,
      internalState
    }) => {
      const {
        currentPolls,
        currentSubscriptions
      } = internalState;
      const pendingPollingUpdates = /* @__PURE__ */ new Set();
      let pollingUpdateTimer = null;
      const handler = (action, mwApi) => {
        if (api.internalActions.updateSubscriptionOptions.match(action) || api.internalActions.unsubscribeQueryResult.match(action)) {
          schedulePollingUpdate(action.payload.queryCacheKey, mwApi);
        }
        if (queryThunk.pending.match(action) || queryThunk.rejected.match(action) && action.meta.condition) {
          schedulePollingUpdate(action.meta.arg.queryCacheKey, mwApi);
        }
        if (queryThunk.fulfilled.match(action) || queryThunk.rejected.match(action) && !action.meta.condition) {
          startNextPoll(action.meta.arg, mwApi);
        }
        if (api.util.resetApiState.match(action)) {
          clearPolls();
          if (pollingUpdateTimer) {
            clearTimeout(pollingUpdateTimer);
            pollingUpdateTimer = null;
          }
          pendingPollingUpdates.clear();
        }
      };
      function schedulePollingUpdate(queryCacheKey, api2) {
        pendingPollingUpdates.add(queryCacheKey);
        if (!pollingUpdateTimer) {
          pollingUpdateTimer = setTimeout(() => {
            for (const key of pendingPollingUpdates) {
              updatePollingInterval({
                queryCacheKey: key
              }, api2);
            }
            pendingPollingUpdates.clear();
            pollingUpdateTimer = null;
          }, 0);
        }
      }
      function startNextPoll({
        queryCacheKey
      }, api2) {
        const state = api2.getState()[reducerPath];
        const querySubState = state.queries[queryCacheKey];
        const subscriptions = currentSubscriptions.get(queryCacheKey);
        if (!querySubState || querySubState.status === STATUS_UNINITIALIZED) return;
        const {
          lowestPollingInterval,
          skipPollingIfUnfocused
        } = findLowestPollingInterval(subscriptions);
        if (!Number.isFinite(lowestPollingInterval)) return;
        const currentPoll = currentPolls.get(queryCacheKey);
        if (currentPoll?.timeout) {
          clearTimeout(currentPoll.timeout);
          currentPoll.timeout = void 0;
        }
        const nextPollTimestamp = Date.now() + lowestPollingInterval;
        currentPolls.set(queryCacheKey, {
          nextPollTimestamp,
          pollingInterval: lowestPollingInterval,
          timeout: setTimeout(() => {
            if (state.config.focused || !skipPollingIfUnfocused) {
              api2.dispatch(refetchQuery(querySubState));
            }
            startNextPoll({
              queryCacheKey
            }, api2);
          }, lowestPollingInterval)
        });
      }
      function updatePollingInterval({
        queryCacheKey
      }, api2) {
        const state = api2.getState()[reducerPath];
        const querySubState = state.queries[queryCacheKey];
        const subscriptions = currentSubscriptions.get(queryCacheKey);
        if (!querySubState || querySubState.status === STATUS_UNINITIALIZED) {
          return;
        }
        const {
          lowestPollingInterval
        } = findLowestPollingInterval(subscriptions);
        if (process.env.NODE_ENV === "test") {
          const updateCounters = currentPolls.pollUpdateCounters ??= {};
          updateCounters[queryCacheKey] ??= 0;
          updateCounters[queryCacheKey]++;
        }
        if (!Number.isFinite(lowestPollingInterval)) {
          cleanupPollForKey(queryCacheKey);
          return;
        }
        const currentPoll = currentPolls.get(queryCacheKey);
        const nextPollTimestamp = Date.now() + lowestPollingInterval;
        if (!currentPoll || nextPollTimestamp < currentPoll.nextPollTimestamp) {
          startNextPoll({
            queryCacheKey
          }, api2);
        }
      }
      function cleanupPollForKey(key) {
        const existingPoll = currentPolls.get(key);
        if (existingPoll?.timeout) {
          clearTimeout(existingPoll.timeout);
        }
        currentPolls.delete(key);
      }
      function clearPolls() {
        for (const key of currentPolls.keys()) {
          cleanupPollForKey(key);
        }
      }
      function findLowestPollingInterval(subscribers = /* @__PURE__ */ new Map()) {
        let skipPollingIfUnfocused = false;
        let lowestPollingInterval = Number.POSITIVE_INFINITY;
        for (const entry of subscribers.values()) {
          if (!!entry.pollingInterval) {
            lowestPollingInterval = Math.min(entry.pollingInterval, lowestPollingInterval);
            skipPollingIfUnfocused = entry.skipPollingIfUnfocused || skipPollingIfUnfocused;
          }
        }
        return {
          lowestPollingInterval,
          skipPollingIfUnfocused
        };
      }
      return handler;
    };

    // src/query/core/buildMiddleware/queryLifecycle.ts
    var buildQueryLifecycleHandler = ({
      api,
      context,
      queryThunk,
      mutationThunk
    }) => {
      const isPendingThunk = isPending(queryThunk, mutationThunk);
      const isRejectedThunk = isRejected(queryThunk, mutationThunk);
      const isFullfilledThunk = isFulfilled(queryThunk, mutationThunk);
      const lifecycleMap = {};
      const handler = (action, mwApi) => {
        if (isPendingThunk(action)) {
          const {
            requestId,
            arg: {
              endpointName,
              originalArgs
            }
          } = action.meta;
          const endpointDefinition = getEndpointDefinition(context, endpointName);
          const onQueryStarted = endpointDefinition?.onQueryStarted;
          if (onQueryStarted) {
            const lifecycle = {};
            const queryFulfilled = new Promise((resolve, reject) => {
              lifecycle.resolve = resolve;
              lifecycle.reject = reject;
            });
            queryFulfilled.catch(() => {
            });
            lifecycleMap[requestId] = lifecycle;
            const selector = api.endpoints[endpointName].select(isAnyQueryDefinition(endpointDefinition) ? originalArgs : requestId);
            const extra = mwApi.dispatch((_, __, extra2) => extra2);
            const lifecycleApi = {
              ...mwApi,
              getCacheEntry: () => selector(mwApi.getState()),
              requestId,
              extra,
              updateCachedData: isAnyQueryDefinition(endpointDefinition) ? (updateRecipe) => mwApi.dispatch(api.util.updateQueryData(endpointName, originalArgs, updateRecipe)) : void 0,
              queryFulfilled
            };
            onQueryStarted(originalArgs, lifecycleApi);
          }
        } else if (isFullfilledThunk(action)) {
          const {
            requestId,
            baseQueryMeta
          } = action.meta;
          lifecycleMap[requestId]?.resolve({
            data: action.payload,
            meta: baseQueryMeta
          });
          delete lifecycleMap[requestId];
        } else if (isRejectedThunk(action)) {
          const {
            requestId,
            rejectedWithValue,
            baseQueryMeta
          } = action.meta;
          lifecycleMap[requestId]?.reject({
            error: action.payload ?? action.error,
            isUnhandledError: !rejectedWithValue,
            meta: baseQueryMeta
          });
          delete lifecycleMap[requestId];
        }
      };
      return handler;
    };

    // src/query/core/buildMiddleware/windowEventHandling.ts
    var buildWindowEventHandler = ({
      reducerPath,
      context,
      api,
      refetchQuery,
      internalState
    }) => {
      const {
        removeQueryResult
      } = api.internalActions;
      const handler = (action, mwApi) => {
        if (onFocus.match(action)) {
          refetchValidQueries(mwApi, "refetchOnFocus");
        }
        if (onOnline.match(action)) {
          refetchValidQueries(mwApi, "refetchOnReconnect");
        }
      };
      function refetchValidQueries(api2, type) {
        const state = api2.getState()[reducerPath];
        const queries = state.queries;
        const subscriptions = internalState.currentSubscriptions;
        context.batch(() => {
          for (const queryCacheKey of subscriptions.keys()) {
            const querySubState = queries[queryCacheKey];
            const subscriptionSubState = subscriptions.get(queryCacheKey);
            if (!subscriptionSubState || !querySubState) continue;
            const values = [...subscriptionSubState.values()];
            const shouldRefetch = values.some((sub) => sub[type] === true) || values.every((sub) => sub[type] === void 0) && state.config[type];
            if (shouldRefetch) {
              if (subscriptionSubState.size === 0) {
                api2.dispatch(removeQueryResult({
                  queryCacheKey
                }));
              } else if (querySubState.status !== STATUS_UNINITIALIZED) {
                api2.dispatch(refetchQuery(querySubState));
              }
            }
          }
        });
      }
      return handler;
    };

    // src/query/core/buildMiddleware/index.ts
    function buildMiddleware(input) {
      const {
        reducerPath,
        queryThunk,
        api,
        context,
        getInternalState
      } = input;
      const {
        apiUid
      } = context;
      const actions2 = {
        invalidateTags: createAction(`${reducerPath}/invalidateTags`)
      };
      const isThisApiSliceAction = (action) => action.type.startsWith(`${reducerPath}/`);
      const handlerBuilders = [buildDevCheckHandler, buildCacheCollectionHandler, buildInvalidationByTagsHandler, buildPollingHandler, buildCacheLifecycleHandler, buildQueryLifecycleHandler];
      const middleware = (mwApi) => {
        let initialized2 = false;
        const internalState = getInternalState(mwApi.dispatch);
        const builderArgs = {
          ...input,
          internalState,
          refetchQuery,
          isThisApiSliceAction,
          mwApi
        };
        const handlers = handlerBuilders.map((build) => build(builderArgs));
        const batchedActionsHandler = buildBatchedActionsHandler(builderArgs);
        const windowEventsHandler = buildWindowEventHandler(builderArgs);
        return (next) => {
          return (action) => {
            if (!isAction(action)) {
              return next(action);
            }
            if (!initialized2) {
              initialized2 = true;
              mwApi.dispatch(api.internalActions.middlewareRegistered(apiUid));
            }
            const mwApiWithNext = {
              ...mwApi,
              next
            };
            const stateBefore = mwApi.getState();
            const [actionShouldContinue, internalProbeResult] = batchedActionsHandler(action, mwApiWithNext, stateBefore);
            let res;
            if (actionShouldContinue) {
              res = next(action);
            } else {
              res = internalProbeResult;
            }
            if (!!mwApi.getState()[reducerPath]) {
              windowEventsHandler(action, mwApiWithNext, stateBefore);
              if (isThisApiSliceAction(action) || context.hasRehydrationInfo(action)) {
                for (const handler of handlers) {
                  handler(action, mwApiWithNext, stateBefore);
                }
              }
            }
            return res;
          };
        };
      };
      return {
        middleware,
        actions: actions2
      };
      function refetchQuery(querySubState) {
        return input.api.endpoints[querySubState.endpointName].initiate(querySubState.originalArgs, {
          subscribe: false,
          forceRefetch: true
        });
      }
    }

    // src/query/core/module.ts
    var coreModuleName = /* @__PURE__ */ Symbol();
    var coreModule = ({
      createSelector: createSelector2 = createSelector
    } = {}) => ({
      name: coreModuleName,
      init(api, {
        baseQuery,
        tagTypes,
        reducerPath,
        serializeQueryArgs,
        keepUnusedDataFor,
        refetchOnMountOrArgChange,
        refetchOnFocus,
        refetchOnReconnect,
        invalidationBehavior,
        onSchemaFailure,
        catchSchemaFailure,
        skipSchemaValidation
      }, context) {
        enablePatches();
        const assertTagType = (tag) => {
          if (typeof process !== "undefined" && process.env.NODE_ENV === "development") {
            if (!tagTypes.includes(tag.type)) {
              console.error(`Tag type '${tag.type}' was used, but not specified in \`tagTypes\`!`);
            }
          }
          return tag;
        };
        Object.assign(api, {
          reducerPath,
          endpoints: {},
          internalActions: {
            onOnline,
            onOffline,
            onFocus,
            onFocusLost
          },
          util: {}
        });
        const selectors = buildSelectors({
          serializeQueryArgs,
          reducerPath,
          createSelector: createSelector2
        });
        const {
          selectInvalidatedBy,
          selectCachedArgsForQuery,
          buildQuerySelector,
          buildInfiniteQuerySelector,
          buildMutationSelector
        } = selectors;
        safeAssign(api.util, {
          selectInvalidatedBy,
          selectCachedArgsForQuery
        });
        const {
          queryThunk,
          infiniteQueryThunk,
          mutationThunk,
          patchQueryData,
          updateQueryData,
          upsertQueryData,
          prefetch,
          buildMatchThunkActions
        } = buildThunks({
          baseQuery,
          reducerPath,
          context,
          api,
          serializeQueryArgs,
          assertTagType,
          selectors,
          onSchemaFailure,
          catchSchemaFailure,
          skipSchemaValidation
        });
        const {
          reducer,
          actions: sliceActions
        } = buildSlice({
          context,
          queryThunk,
          mutationThunk,
          serializeQueryArgs,
          reducerPath,
          assertTagType,
          config: {
            refetchOnFocus,
            refetchOnReconnect,
            refetchOnMountOrArgChange,
            keepUnusedDataFor,
            reducerPath,
            invalidationBehavior
          }
        });
        safeAssign(api.util, {
          patchQueryData,
          updateQueryData,
          upsertQueryData,
          prefetch,
          resetApiState: sliceActions.resetApiState,
          upsertQueryEntries: sliceActions.cacheEntriesUpserted
        });
        safeAssign(api.internalActions, sliceActions);
        const internalStateMap = /* @__PURE__ */ new WeakMap();
        const getInternalState = (dispatch) => {
          const state = getOrInsertComputed(internalStateMap, dispatch, () => ({
            currentSubscriptions: /* @__PURE__ */ new Map(),
            currentPolls: /* @__PURE__ */ new Map(),
            runningQueries: /* @__PURE__ */ new Map(),
            runningMutations: /* @__PURE__ */ new Map()
          }));
          return state;
        };
        const {
          buildInitiateQuery,
          buildInitiateInfiniteQuery,
          buildInitiateMutation,
          getRunningMutationThunk,
          getRunningMutationsThunk,
          getRunningQueriesThunk,
          getRunningQueryThunk
        } = buildInitiate({
          queryThunk,
          mutationThunk,
          infiniteQueryThunk,
          api,
          serializeQueryArgs,
          context,
          getInternalState
        });
        safeAssign(api.util, {
          getRunningMutationThunk,
          getRunningMutationsThunk,
          getRunningQueryThunk,
          getRunningQueriesThunk
        });
        const {
          middleware,
          actions: middlewareActions
        } = buildMiddleware({
          reducerPath,
          context,
          queryThunk,
          mutationThunk,
          infiniteQueryThunk,
          api,
          assertTagType,
          selectors,
          getRunningQueryThunk,
          getInternalState
        });
        safeAssign(api.util, middlewareActions);
        safeAssign(api, {
          reducer,
          middleware
        });
        return {
          name: coreModuleName,
          injectEndpoint(endpointName, definition) {
            const anyApi = api;
            const endpoint = anyApi.endpoints[endpointName] ??= {};
            if (isQueryDefinition(definition)) {
              safeAssign(endpoint, {
                name: endpointName,
                select: buildQuerySelector(endpointName, definition),
                initiate: buildInitiateQuery(endpointName, definition)
              }, buildMatchThunkActions(queryThunk, endpointName));
            }
            if (isMutationDefinition(definition)) {
              safeAssign(endpoint, {
                name: endpointName,
                select: buildMutationSelector(),
                initiate: buildInitiateMutation(endpointName)
              }, buildMatchThunkActions(mutationThunk, endpointName));
            }
            if (isInfiniteQueryDefinition(definition)) {
              safeAssign(endpoint, {
                name: endpointName,
                select: buildInfiniteQuerySelector(endpointName, definition),
                initiate: buildInitiateInfiniteQuery(endpointName, definition)
              }, buildMatchThunkActions(queryThunk, endpointName));
            }
          }
        };
      }
    });

    // src/query/core/index.ts
    /* @__PURE__ */ buildCreateApi(coreModule());

    /**
     * Creates an RTK Query baseQuery that:
     * 1. Injects the current access token as a Bearer header.
     * 2. On 401, acquires a refresh mutex (prevents concurrent refresh races),
     *    calls /refresh once, retries the original request with the new token.
     * 3. If refresh fails, dispatches logout() and returns the 401 error.
     *
     * @param apiBase  Base URL for your API (NOT the auth prefix — this is the API
     *                 the consumer is querying, e.g. "https://api.example.com").
     * @param store    The Redux store instance.
     */
    function createAuthenticatedBaseQuery(apiBase, store) {
        const base = fetchBaseQuery({
            baseUrl: apiBase,
            prepareHeaders: (headers) => {
                const token = selectAccessToken(store.getState());
                if (token) {
                    headers.set('Authorization', `Bearer ${token}`);
                }
                return headers;
            },
        });
        // Mutex: a single pending refresh promise shared across all concurrent requests.
        // Prevents multiple in-flight requests from each independently triggering /refresh.
        let refreshPromise = null;
        return async (args, api, extraOptions) => {
            let result = await base(args, api, extraOptions);
            if (result.error && result.error.status === 401) {
                // If no refresh is in progress, start one; otherwise wait for the existing one.
                if (!refreshPromise) {
                    refreshPromise = (async () => {
                        const action = await store.dispatch(refreshTokens());
                        refreshPromise = null;
                        if (refreshTokens.fulfilled.match(action)) {
                            return action.payload;
                        }
                        return null;
                    })();
                }
                const newTokens = await refreshPromise;
                if (newTokens) {
                    // Patch the store with the new tokens (in case the slice didn't do it yet)
                    store.dispatch(setTokens(newTokens));
                    // Retry the original request — prepareHeaders will pick up the new access token
                    result = await base(args, api, extraOptions);
                }
                else {
                    // Refresh failed — force logout
                    await store.dispatch(logout());
                }
            }
            return result;
        };
    }

    exports.authReducer = authReducer;
    exports.authSlice = authSlice;
    exports.clearAuth = clearAuth;
    exports.configureAuth = configureAuth;
    exports.createAuthenticatedBaseQuery = createAuthenticatedBaseQuery;
    exports.exchangeNonce = exchangeNonce;
    exports.logout = logout;
    exports.refreshTokens = refreshTokens;
    exports.selectAccessToken = selectAccessToken;
    exports.selectAuthError = selectAuthError;
    exports.selectAuthStatus = selectAuthStatus;
    exports.selectIsAuthenticated = selectIsAuthenticated;
    exports.selectRefreshToken = selectRefreshToken;
    exports.setTokens = setTokens;

}));
//# sourceMappingURL=codesense-oauth-ui.js.map
