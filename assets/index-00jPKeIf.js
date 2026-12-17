const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/cloud-DHD1XFdm.js","assets/firestore-C2XgyL-3.js"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=globalThis,t=e=>e,n=e.trustedTypes,r=n?n.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,i=`$lit$`,a=`lit$${Math.random().toFixed(9).slice(2)}$`,o=`?`+a,s=`<${o}>`,c=document,l=()=>c.createComment(``),u=e=>e===null||typeof e!=`object`&&typeof e!=`function`,d=Array.isArray,f=e=>d(e)||typeof e?.[Symbol.iterator]==`function`,p=`[ 	
\f\r]`,m=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ee=/-->/g,te=/>/g,h=RegExp(`>|${p}(?:([^\\s"'>=/]+)(${p}*=${p}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),ne=/'/g,re=/"/g,ie=/^(?:script|style|textarea|title)$/i,g=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),ae=Symbol.for(`lit-noChange`),_=Symbol.for(`lit-nothing`),oe=new WeakMap,v=c.createTreeWalker(c,129);function se(e,t){if(!d(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return r===void 0?t:r.createHTML(t)}var ce=(e,t)=>{let n=e.length-1,r=[],o,c=t===2?`<svg>`:t===3?`<math>`:``,l=m;for(let t=0;t<n;t++){let n=e[t],u,d,f=-1,p=0;for(;p<n.length&&(l.lastIndex=p,d=l.exec(n),d!==null);)p=l.lastIndex,l===m?d[1]===`!--`?l=ee:d[1]===void 0?d[2]===void 0?d[3]!==void 0&&(l=h):(ie.test(d[2])&&(o=RegExp(`</`+d[2],`g`)),l=h):l=te:l===h?d[0]===`>`?(l=o??m,f=-1):d[1]===void 0?f=-2:(f=l.lastIndex-d[2].length,u=d[1],l=d[3]===void 0?h:d[3]===`"`?re:ne):l===re||l===ne?l=h:l===ee||l===te?l=m:(l=h,o=void 0);let g=l===h&&e[t+1].startsWith(`/>`)?` `:``;c+=l===m?n+s:f>=0?(r.push(u),n.slice(0,f)+i+n.slice(f)+a+g):n+a+(f===-2?t:g)}return[se(e,c+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},le=class e{constructor({strings:t,_$litType$:r},s){let c;this.parts=[];let u=0,d=0,f=t.length-1,p=this.parts,[m,ee]=ce(t,r);if(this.el=e.createElement(m,s),v.currentNode=this.el.content,r===2||r===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(c=v.nextNode())!==null&&p.length<f;){if(c.nodeType===1){if(c.hasAttributes())for(let e of c.getAttributeNames())if(e.endsWith(i)){let t=ee[d++],n=c.getAttribute(e).split(a),r=/([.?@])?(.*)/.exec(t);p.push({type:1,index:u,name:r[2],strings:n,ctor:r[1]===`.`?fe:r[1]===`?`?pe:r[1]===`@`?me:b}),c.removeAttribute(e)}else e.startsWith(a)&&(p.push({type:6,index:u}),c.removeAttribute(e));if(ie.test(c.tagName)){let e=c.textContent.split(a),t=e.length-1;if(t>0){c.textContent=n?n.emptyScript:``;for(let n=0;n<t;n++)c.append(e[n],l()),v.nextNode(),p.push({type:2,index:++u});c.append(e[t],l())}}}else if(c.nodeType===8){if(c.data===o)p.push({type:2,index:u});else{let e=-1;for(;(e=c.data.indexOf(a,e+1))!==-1;)p.push({type:7,index:u}),e+=a.length-1}}u++}}static createElement(e,t){let n=c.createElement(`template`);return n.innerHTML=e,n}};function y(e,t,n=e,r){if(t===ae)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=u(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=y(e,i._$AS(e,t.values),i,r)),t}var ue=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??c).importNode(t,!0);v.currentNode=r;let i=v.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new de(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new he(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=v.nextNode(),a++)}return v.currentNode=c,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},de=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=_,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=y(this,e,t),u(e)?e===_||e==null||e===``?(this._$AH!==_&&this._$AR(),this._$AH=_):e!==this._$AH&&e!==ae&&this._(e):e._$litType$===void 0?e.nodeType===void 0?f(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==_&&u(this._$AH)?this._$AA.nextSibling.data=e:this.T(c.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=le.createElement(se(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new ue(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=oe.get(e.strings);return t===void 0&&oe.set(e.strings,t=new le(e)),t}k(t){d(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(l()),this.O(l()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,n){for(this._$AP?.(!1,!0,n);e!==this._$AB;){let n=t(e).nextSibling;t(e).remove(),e=n}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},b=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=_,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=_}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=y(this,e,t,0),a=!u(e)||e!==this._$AH&&e!==ae,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=y(this,r[n+o],t,o),s===ae&&(s=this._$AH[o]),a||=!u(s)||s!==this._$AH[o],s===_?e=_:e!==_&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===_?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},fe=class extends b{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===_?void 0:e}},pe=class extends b{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==_)}},me=class extends b{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=y(this,e,t,0)??_)===ae)return;let n=this._$AH,r=e===_&&n!==_||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==_&&(n===_||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},he=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){y(this,e)}},ge={M:i,P:a,A:o,C:1,L:ce,R:ue,D:f,V:y,I:de,H:b,N:pe,U:me,B:fe,F:he};(0,e.litHtmlPolyfillSupport)?.(le,de),(e.litHtmlVersions??=[]).push(`3.3.3`);var _e=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new de(t.insertBefore(l(),e),e,void 0,n??{})}return i._$AI(e),i},ve=e=>(...t)=>({_$litDirective$:e,values:t}),ye=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},{I:be}=ge,xe={},Se=(e,t=xe)=>e._$AH=t,Ce=ve(class extends ye{constructor(){super(...arguments),this.key=_}render(e,t){return this.key=e,t}update(e,[t,n]){return t!==this.key&&(Se(e),this.key=t),n}}),we={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`},Te=([e,t,n])=>{let r=document.createElementNS(`http://www.w3.org/2000/svg`,e);return Object.keys(t).forEach(e=>{r.setAttribute(e,String(t[e]))}),n?.length&&n.forEach(e=>{let t=Te(e);r.appendChild(t)}),r},Ee=(e,t={})=>Te([`svg`,{...we,...t},e]),De=[[`path`,{d:`m12 19-7-7 7-7`}],[`path`,{d:`M19 12H5`}]],x=[[`path`,{d:`M5 12h14`}],[`path`,{d:`m12 5 7 7-7 7`}]],Oe=[[`path`,{d:`M7 7h10v10`}],[`path`,{d:`M7 17 17 7`}]],ke=[[`path`,{d:`M10 2v7.751a.25.25 0 0 0 .407.195l2.28-1.834a.5.5 0 0 1 .627 0l2.28 1.834A.25.25 0 0 0 16 9.751V2`}],[`path`,{d:`M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20`}]],Ae=[[`path`,{d:`M12 5v16`}],[`path`,{d:`M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z`}]],je=[[`path`,{d:`M20 6 9 17l-5-5`}]],Me=[[`path`,{d:`m6 9 6 6 6-6`}]],Ne=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`m15 9-6 6`}],[`path`,{d:`m9 9 6 6`}]],Pe=[[`path`,{d:`m17 15-5.5 5.5L9 18`}],[`path`,{d:`M5.516 16.07A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 3.501 7.327`}]],Fe=[[`path`,{d:`M10.94 5.274A7 7 0 0 1 15.71 10h1.79a4.5 4.5 0 0 1 4.222 6.057`}],[`path`,{d:`M18.796 18.81A4.5 4.5 0 0 1 17.5 19H9A7 7 0 0 1 5.79 5.78`}],[`path`,{d:`m2 2 20 20`}]],Ie=[[`path`,{d:`M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8`}],[`path`,{d:`M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z`}],[`path`,{d:`M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1`}]],Le=[[`path`,{d:`M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z`}],[`path`,{d:`M22 10v6`}],[`path`,{d:`M6 12.5V16a6 3 0 0 0 12 0v-3.5`}]],Re=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M12 16v-4`}],[`path`,{d:`M12 8h.01`}]],ze=[[`path`,{d:`M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z`}],[`path`,{d:`M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12`}],[`path`,{d:`M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17`}]],Be=[[`path`,{d:`M13 5h8`}],[`path`,{d:`M13 12h8`}],[`path`,{d:`M13 19h8`}],[`path`,{d:`m3 17 2 2 4-4`}],[`path`,{d:`m3 7 2 2 4-4`}]],Ve=[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`}]],He=[[`rect`,{width:`20`,height:`14`,x:`2`,y:`3`,rx:`2`}],[`line`,{x1:`8`,x2:`16`,y1:`21`,y2:`21`}],[`line`,{x1:`12`,x2:`12`,y1:`17`,y2:`21`}]],Ue=[[`rect`,{x:`14`,y:`3`,width:`5`,height:`18`,rx:`1`}],[`rect`,{x:`5`,y:`3`,width:`5`,height:`18`,rx:`1`}]],We=[[`path`,{d:`M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8`}],[`path`,{d:`M21 3v5h-5`}],[`path`,{d:`M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16`}],[`path`,{d:`M8 16H3v5`}]],Ge=[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`}],[`path`,{d:`M3 3v5h5`}],[`path`,{d:`M12 7v5l4 2`}]],Ke=[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`}],[`path`,{d:`M3 3v5h5`}]],qe=[[`path`,{d:`m21 21-4.34-4.34`}],[`circle`,{cx:`11`,cy:`11`,r:`8`}]],Je=[[`circle`,{cx:`12`,cy:`12`,r:`4`}],[`path`,{d:`M12 2v2`}],[`path`,{d:`M12 20v2`}],[`path`,{d:`m4.93 4.93 1.41 1.41`}],[`path`,{d:`m17.66 17.66 1.41 1.41`}],[`path`,{d:`M2 12h2`}],[`path`,{d:`M20 12h2`}],[`path`,{d:`m6.34 17.66-1.41 1.41`}],[`path`,{d:`m19.07 4.93-1.41 1.41`}]],Ye=[[`circle`,{cx:`12`,cy:`8`,r:`5`}],[`path`,{d:`M20 21a8 8 0 0 0-16 0`}]],Xe=[[`path`,{d:`M18 6 6 18`}],[`path`,{d:`m6 6 12 12`}]],Ze=[[5,90],[4,70],[3,50],[2,0]];function Qe(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}var $e=e=>JSON.stringify([e.text,e.code,e.options.map(e=>e.text).sort()]);function S(e){let t=new Set;return e.filter(e=>{let n=$e(e);return!t.has(n)&&(t.add(n),!0)})}function et(e,t){return!e.ungraded&&t===e.correctId}function tt(e,t,n=!1,r=!1){if(!e.length)throw Error(`Нет доступных вопросов`);return{id:crypto.randomUUID(),review:n,index:0,items:(r?e:Qe(e)).slice(0,t).map(e=>({id:e.id,order:Qe(e.options.map(e=>e.id)),selected:null,checked:!1}))}}function nt(e,t){return e.checked||e.id!==t.id?!1:t.ungraded?(e.ungraded=!0,e.checked=!0,!0):e.order.includes(e.selected)?(e.correct=et(t,e.selected),e.checked=!0,!0):!1}function rt(e,t){if(!Number.isInteger(t)||t<1||e<0||e>t)throw Error(`Некорректный результат`);let n=e/t*100,r=Ze.find(([,n])=>e*100>=n*t)[0];return{correct:e,total:t,wrong:t-e,percent:n,mark:r}}function it(e){if(e.items.some(e=>!e.checked))throw Error(`Тест ещё не закончен`);let t=e.items.filter(e=>!e.ungraded),n=e.items.length-t.length;return{id:e.id,...n?{ungraded:n}:{},review:e.review,...e.source?{source:e.source}:{},time:Date.now(),...rt(t.filter(e=>e.correct).length,t.length),errors:t.filter(e=>!e.correct).map(e=>e.id)}}function at(e,t,n){if(!t.checked||t.ungraded||t.correct&&!n)return;let r=Math.max(Date.now(),(e.mistakes[t.id]?.time||0)+1);e.mistakes[t.id]={time:r,active:!t.correct}}function ot(e,t,n,r){let i=e[t][n];(!i||i.time<r.time)&&(e[t][n]=r)}var st={apiKey:`AIzaSyCT5j4otLzLSFaVciFyTpST-y7O7-oqez8`,authDomain:`wwtest-3bac6.firebaseapp.com`,projectId:`wwtest-3bac6`,storageBucket:`wwtest-3bac6.firebasestorage.app`,messagingSenderId:`357388169338`,appId:`1:357388169338:web:41329d8602f8b84af78bc3`},ct=`modulepreload`,lt=function(e){return`/wwtest/`+e},ut={},dt={},ft=function(e){return e.pathname.endsWith(`.css`)},pt=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},mt=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=lt(t,n);let r=s(t),i=ft(r);return pt(ut,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?dt[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:ct,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete dt[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(dt[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},ht=document.querySelector(`#app`),C=document.querySelector(`#popup`),w=(e,t=20)=>Ee(e,{width:t,height:t,"stroke-width":2,"aria-hidden":!0}),T=4,gt=[`Тесты`,`Ошибки`,`Конспект`,`История`,`Официальные вопросы`],_t=[Be,Ne,Ae,Ge,Ie],vt=e=>e.toLocaleString(`ru-RU`,{maximumFractionDigits:2}),yt=(e,t,n,r)=>e+` `+({one:t,few:n,many:r}[new Intl.PluralRules(`ru`).select(e)]||r),E=e=>yt(e,`вопрос`,`вопроса`,`вопросов`),bt=e=>yt(e,`тема`,`темы`,`тем`),xt=`wwtest:v1:`,St={},Ct=!0;function wt(e,t){try{return JSON.parse(localStorage.getItem(xt+e))??St[e]??t}catch{return Ct=!1,St[e]??t}}function D(e,t){St[e]=t;try{localStorage.setItem(xt+e,JSON.stringify(t))}catch{Ct=!1}}async function O(e){let t=await fetch(`/wwtest/data/`+e+`.json`);if(!t.ok)throw Error(e);return t.json()}var k,A,j,M,Tt,N,P,F,Et,Dt,I,L=0,R=`home`,z=25,B=``,V=`guest`,Ot=()=>Object.values(N.history).sort((e,t)=>t.time-e.time),kt=e=>N.mistakes[e.id]?.active,H=()=>j.filter(kt),U=()=>S(A.official.filter(kt)),W=()=>A.sharedBank?H():[...H(),...U()],At=e=>g` ${e.clarification?g`<p class="clarification"><strong>Уточнение для тренировки.</strong> ${e.clarification}</p>`:_}
  ${e.code?g`<pre class="snippet"><code>${e.code}</code></pre>`:_}`,jt=(e=A.officialOnly?(A.unique??S(A.official)).length:j.length,t=!1)=>[...new Set((t?[25,50,100,150,e]:[25,50,100,150]).map(t=>Math.min(t,e)))],G=e=>e===T?`officialAttempt`:`attempt`,Mt=e=>e.variant?`Вариант ${e.variant} · № ${e.number}`:`№ ${e.id}`,Nt=e=>e.ungraded?`Нет точного ответа · без оценки`:e.options.find(t=>et(e,t.id)).text,Pt=e=>{let t=e.source||(e.review?`Повторение`:`Тест`);return A.officialPending?t.replace(`Официальные вопросы · `,`Сборник · `):t},Ft=e=>e.official.length>0||e.officialPending,K=1,q=25,J=()=>D(Dt,N),Y=()=>{Et?.(),P&&(Et=F.connect(P.uid,A.id,N,()=>{J(),Q()},e=>{V=e,Q()}))};function It(e){let t=wt(e,{history:{},mistakes:{}});if(A.officialPending&&t.officialAttempt){let n=t.attempt?`savedAttempt`:`attempt`;t[n]=t.officialAttempt,t[n].source=Pt(t[n]),delete t.officialAttempt,D(e,t)}return t}function Lt(){Et?.(),Dt=(P?.uid||`guest`)+`:`+A.id,N=It(Dt),V=P?`pending`:`guest`;let e=jt();z=wt(`count:`+A.id,wt(`count`,25)),e.includes(z)||(z=e[0]),q=Math.min(25,A.official.length),L=Ft(A)&&location.hash===`#official`?T:0,R=N[G(L)]?`quiz`:`home`,K=N.officialAttempt?.variant??(A.sharedBank?`all`:1),B=``,Y(),Q()}function Rt(e){C.close();let t=A&&L;A=e;let n=new URL(location.href);e===k[0]?n.searchParams.delete(`subject`):n.searchParams.set(`subject`,e.id),e.officialOnly&&(n.hash=`#official`),!Ft(e)&&n.hash===`#official`&&(n.hash=``),window.history.replaceState(null,``,n),j=e.bank,M=e.notes,Tt=new Map([...j,...A.official].map(e=>[e.id,e])),D(`course`,e.id),Lt(),t&&t<T&&Z(t)}async function zt(){let e=await O(`catalog`);if(k=(await Promise.allSettled(e.map(async e=>{if(e.officialOnly){let t=await O(e.id+`/`+e.officialFile);if(!t.length)throw Error(`Нет официальных вопросов`);return{...e,bank:[],official:t,unique:S(t)}}let t=e.officialFile===`questions`,[n,r,i]=await Promise.all([O(e.id+`/questions`),O(e.id+`/notes`),e.officialFile&&!t?O(e.id+`/`+e.officialFile).catch(()=>[]):[]]);if(!n.length||!r.topics.length)throw Error(`Нет данных`);return{...e,bank:n,notes:r,sharedBank:t,official:t?n:i}}))).filter(e=>e.status===`fulfilled`).map(e=>e.value),!k.length)throw Error(`Нет предметов`);let t=new URLSearchParams(location.search).get(`subject`);if(Rt(k.find(e=>e.id===t)||location.hash===`#official`&&k.find(e=>e.official.length)||k.find(e=>e.id===wt(`course`,``))||k[0]),st?.apiKey)try{F=await mt(()=>import(`./cloud-DHD1XFdm.js`),__vite__mapDeps([0,1])),F.watchUser(e=>{if(e?.uid!==P?.uid&&(C.close(),P=e,Lt(),P)){let e=`guest:`+A.id,t=It(e);(t.attempt||t.savedAttempt||t.officialAttempt||Object.keys(t.history).length||Object.keys(t.mistakes).length)&&X(`Перенести гостевой прогресс?`,g`<p>
                  История и ошибки по предмету «${A.title}» перейдут в
                  аккаунт. Если там уже начат тест, гостевая попытка останется
                  на устройстве.
                </p>
                <button
                  class="primary"
                  @click=${()=>{for(let e of[`history`,`mistakes`])for(let[n,r]of Object.entries(t[e]))ot(N,e,n,r);for(let e of[`attempt`,`officialAttempt`,`savedAttempt`])N[e]||!t[e]||e===`savedAttempt`&&t.attempt||(N[e]=t[e],delete t[e],e===G(L)&&(R=`quiz`));J(),Ct&&D(e,{history:{},mistakes:{},attempt:t.attempt||null,savedAttempt:t.savedAttempt||null,officialAttempt:t.officialAttempt||null}),C.close(),Y(),Q()}}
                >
                  Перенести
                </button>`)}})}catch{F=null}}window.addEventListener(`hashchange`,()=>{A&&(location.hash===`#official`&&Ft(A)?Z(T):!location.hash&&L===T&&Z(0))}),window.addEventListener(`online`,Y),window.addEventListener(`offline`,()=>{P&&(V=`offline`,Q())});function X(e,t){_e(g`<button
        class="close"
        aria-label="Закрыть"
        @click=${()=>C.close()}
      >
        ${w(Xe)}
      </button>
      <h2>${e}</h2>
      ${t}`,C),C.open||C.showModal()}function Bt(){X(`Выберите предмет`,k.map(e=>g` <button
          class="subject"
          @click=${()=>e===A?C.close():Rt(e)}
        >
          ${e.title} ${e===A?w(je):_}
        </button>`))}async function Vt(){if(P)X(P.displayName||`Аккаунт Google`,g`<p>${P.email}</p>
        <p>${Ht[V]}</p>
        <button class="primary" @click=${()=>F.logout()}>
          Выйти из аккаунта
        </button>`);else try{await F.login()}catch(e){if(e.code===`auth/popup-closed-by-user`)return;X(`Вход недоступен`,g`<p>${e.code===`auth/popup-blocked`?`Разрешите всплывающие окна для входа через Google.`:e.code===`auth/unauthorized-domain`?`Этот домен ещё не добавлен в Firebase Authentication.`:`Проверьте подключение к сети и настройки входа Google в Firebase.`} Можно продолжать в гостевом режиме.</p>`)}}var Ht={guest:`Прогресс на устройстве`,offline:`Без сети · на устройстве`,error:`На устройстве · сбой синхронизации`,pending:`Синхронизация…`,synced:`Синхронизировано`};function Z(e,t=`home`){L=A.officialOnly&&(e===0||e===2)?T:e;let n=L===T?`#official`:``;location.hash!==n&&window.history.replaceState(null,``,location.pathname+location.search+n),R=t,B=``,Q(),window.scrollTo(0,0)}var Ut=document.querySelector(`meta[name="theme-color"]`);function Wt(){Ut.content=getComputedStyle(document.documentElement).getPropertyValue(`--page`).trim()}Wt();function Gt(){let e=document.documentElement.dataset.theme===`dark`,t=e?`Включить светлую тему`:`Включить тёмную тему`;function n(){let t=e?`light`:`dark`;document.documentElement.dataset.theme=t;try{localStorage.setItem(`wwtest:theme`,t)}catch{}Wt(),Q()}return g`<button
    class="theme-toggle"
    aria-label=${t}
    title=${t}
    @click=${n}
  >
    ${w(e?Je:Ve,21)}
  </button>`}function Q(){let e=R===`quiz`;_e(g` <header>
        <div class="wrap bar">
          <button class="brand" @click=${()=>Z(0)}>
            <img src="./logo.svg" alt="" />Зачёт
          </button>
          <nav aria-label="Разделы">
            ${(A.officialOnly?[T,1,3]:Ft(A)?[0,1,2,3,T]:[0,1,2,3]).map(e=>g` <button
                  aria-current=${L===e?`page`:_}
                  @click=${()=>Z(e)}
                >
                  ${w(_t[e])}${gt[e]}${e===1&&W().length?g`<b>${W().length}</b>`:_}
                </button>`)}
          </nav>
          <div class="account-tools">
            ${Gt()}
            <button class="login" @click=${Vt}>
              ${P?w(Ye):g`<img src="./google.svg" alt="" />`}
              ${P?`Аккаунт`:`Войти`}
            </button>
          </div>
        </div>
      </header>
      <main class="wrap ${e||R===`result`?`narrow`:``}">
        <div class="top">
          ${e?g`<button class="subtle" @click=${()=>Z(L)}>
                  ${w(Ue,17)} Приостановить
                </button>`:g`<h1>
                  ${R===`result`?`Результаты теста`:L===1?`Работа над ошибками`:L?gt[L]:`Подготовка к сессии`}
                  ${!L&&R===`home`?g`<svg class="rays" viewBox="0 0 38 36"><path d="M5 16 9 3m6 18L28 8m-7 22 13-3" stroke="#7654f5" stroke-width="4.5" stroke-linecap="round" /></svg>`:_}
                </h1>`}
          <button
            class="status"
            @click=${()=>X(`Сохранение прогресса`,g` <p>
                    ${Ct?P?`Попытка хранится на этом устройстве. История и очередь ошибок синхронизируются через Cloud Firestore при доступном соединении.`:`Тест, история и ошибки сохраняются в этом браузере. Войдите через Google для синхронизации истории и ошибок между устройствами.`:`Браузер не разрешает запись. Локальные изменения могут исчезнуть после перезагрузки.`}
                  </p>
                  ${P?g`<button
                          class="primary"
                          @click=${()=>{C.close(),Y()}}
                        >
                          Повторить синхронизацию
                        </button>`:_}`)}
          >
            ${w(V===`synced`?Pe:V===`error`||V===`offline`?Fe:V===`pending`?We:He,18)}${Ct?Ht[V]:`Локальная запись недоступна`}
          </button>
        </div>
        ${L&&R===`home`?g`<button class="course" @click=${Bt}>${w(Le)}${A.title} ${w(Me,16)}</button>`:_}
        ${L===1?an():L===2?sn():L===3?on():e?$t():R===`result`?tn():L===T?Qt():qt()}
      </main>`,ht)}function Kt(){return g`<div class="sizes">
    <strong>Количество вопросов</strong>
    <div role="group" aria-label="Количество вопросов">
      ${jt().map(e=>g` <button
            aria-pressed=${e===z}
            @click=${()=>{z=e,D(`count:`+A.id,e),Q()}}
          >
            ${e}
          </button>`)}
    </div>
  </div>`}function $(e=!1,t=!1){let n=t?T:0,r=G(n);function i(){if(C.close(),t){let t=e?U():Yt(),n=e?z:K?t.length:q;N[r]={...tt(t,n,e,!e&&!!K),source:`Официальные вопросы · `+(e?`Повторение`:Xt(K)),variant:K}}else N[r]=tt(e?H():j,z,e);J(),Z(n,`quiz`)}N[r]?X(`Начать новый тест?`,g`<p>
          Текущая попытка не попадёт в историю. Отмеченные ошибки сохранятся.
        </p>
        <div class="row">
          <button class="primary" @click=${i}>Начать заново</button>
          <button
            @click=${()=>{C.close(),Z(n,`quiz`)}}
          >
            Продолжить
          </button>
        </div>`):i()}function qt(){let e=N.attempt,t=W().length,n=Ot();return g` <section class="hero">
      <img class="mascot" src="./mascot.svg" alt="" />
      <div class="details">
        <button class="picker" @click=${Bt}>
          ${w(Le,19)} Предмет ${w(Me,16)}
        </button>
        <h2>${A.title}</h2>
        <div class="meta">
          ${w(ze,18)} ${E(j.length)}
          <span></span> ${w(ke,17)} ${bt(M.topics.length)}
        </div>
        ${e?g`<p>
                  ${e.review?`Повторение`:`Тест`} · Вопрос ${e.index+1} из
                  ${e.items.length}
                </p>
                <div class="row">
                  <button class="primary" @click=${()=>Z(0,`quiz`)}>
                    Продолжить тест ${w(x)}
                  </button>
                  <button
                    @click=${()=>X(`Новый тест`,g`${Jt()}<button class="primary" @click=${()=>$()}>Начать тест</button>`)}
                  >
                    Новый тест
                  </button>
                </div>`:g`${Kt()}<button
                  class="primary start"
                  @click=${()=>$()}
                >
                  Начать тест ${w(x,23)}
                </button>`}
      </div>
    </section>
    ${N.savedAttempt?g`<div class="panel between resume">
            <div>
              <strong>Ещё одна попытка</strong>
              <small
                >Вопрос ${N.savedAttempt.index+1} из
                ${N.savedAttempt.items.length}</small
              >
            </div>
            <button
              @click=${()=>{let e=N.attempt;N.attempt=N.savedAttempt,N.savedAttempt=e,J(),Z(0,`quiz`)}}
            >
              Продолжить другую попытку ${w(x)}
            </button>
          </div>`:_}
    <div class="shortcuts">
      ${[[`Работа над ошибками`,t?E(t)+` на повторение`:`Пока нет ошибок`,`target`],[`Конспект`,bt(M.topics.length)+` курса`,`book`],[`История`,n.length?yt(n.length,`попытка`,`попытки`,`попыток`):`Пока нет попыток`,`clock`]].map(([e,t,n],r)=>g`<button class="shortcut" @click=${()=>Z(r+1)}>
            <img src=${`./`+n+`.svg`} alt="" />
            <div><strong>${e}</strong><small>${t}</small></div>
            ${w(Oe,23)}
          </button>`)}
    </div>
    <button
      class="scale-link"
      @click=${()=>X(`Тренировочная шкала`,en())}
    >
      ${w(Re,16)} Как считается оценка?
    </button>`}function Jt(){return g`<label
    >Количество вопросов
    <select
      @change=${e=>{z=+e.target.value,D(`count:`+A.id,z)}}
    >
      ${jt().map(e=>g`<option ?selected=${e===z}>${e}</option>`)}
    </select></label
  >`}function Yt(){return K?A.sharedBank?K===`all`?j:j.filter(e=>e.section===K):A.official.filter(e=>e.variant===K):A.unique??S(A.official)}function Xt(e){return e?A.sharedBank?e===`all`?`Весь сборник`:e:`Вариант `+e:`Вперемешку`}function Zt(e){if(!A.sharedBank||!e||e===`all`)return Xt(e);let t=j.filter(t=>t.section===e);return`№ `+t[0].id+`–`+t.at(-1).id}function Qt(){if(A.officialPending)return nn(`Официальных вопросов пока нет`,`В разделе «Тесты» — ${E(j.length)} для тренировки.`,`puzzled`);let e=N.officialAttempt,t=Yt(),n=t.some(e=>e.ungraded);function r(e){K=e,B=``,Q()}let i=A.sharedBank?[`all`,...new Set(j.map(e=>e.section).filter(Boolean)),0]:[...new Set(A.official.map(e=>e.variant)),0],a=e=>e.toLowerCase().replaceAll(`ё`,`е`),o=t.filter(e=>a([e.text,e.code,...e.options.map(e=>e.text)].join(` `)).includes(a(B.trim())));return g` <section class="panel official">
      <div class="between">
        <h2>${A.sharedBank?`Выберите вопросы`:`Выберите вариант`}</h2>
        <small>
          ${i.length>5?yt(i.length-1,`вариант`,`варианта`,`вариантов`)+` · `:_}
          ${E(A.official.length)} ·
          ${A.sharedBank?A.source||`Сборник`:(A.unique??S(A.official)).length+` без повторов`}</small
        >
      </div>
      <div
        class=${i.length>5?`variants compact`:`variants`}
        role="group"
        aria-label="Варианты теста"
      >
        ${i.length>5?g`
                <label class="variant-picker" data-active=${!!K}>
                  ${w(Ie,21)}
                  <select
                    aria-label="Номер варианта"
                    @change=${e=>r(i[e.target.selectedIndex-1])}
                  >
                    <option disabled ?selected=${!K}>По варианту</option>
                    ${i.slice(0,-1).map(e=>g`<option ?selected=${K===e}>${Zt(e)}</option>`)}
                  </select>
                  ${w(Me,18)}
                </label>
                <button
                  aria-pressed=${!K}
                  @click=${()=>r(0)}
                >
                  ${w(ze,21)} Вперемешку
                  ${K?_:w(je,18)}
                </button>
              `:i.map(e=>g` <button
                    aria-pressed=${K===e}
                    @click=${()=>r(e)}
                  >
                    ${w(e?Ie:ze,21)}
                    <span>${Zt(e)}</span>
                    ${K===e?w(je,18):_}
                  </button>`)}
      </div>
      ${K?_:g`<div class="sizes">
              <strong>Количество вопросов</strong>
              <div>
                ${jt(t.length,!0).map(e=>g` <button
                      aria-pressed=${q===e}
                      @click=${()=>{q=e,Q()}}
                    >
                      ${e}
                    </button>`)}
              </div>
            </div>`}
      <div class="between setup">
        <div>
          <strong
            >${K?E(t.length)+` по порядку`:E(q)+` без повторов`}</strong
          >
          <small
            >${K?`Нумерация как в файле. Варианты ответов перемешаны.`:`Случайная выборка из всех вопросов.`}</small
          >
        </div>
        <button
          class="primary official-start"
          @click=${()=>$(!1,!0)}
        >
          ${e?`Новый тест`:`Начать тест`} ${w(x)}
        </button>
      </div>
      ${e?g`<div class="between resume">
              <div>
                <strong>${e.source}</strong
                ><small>Вопрос ${e.index+1} из ${e.items.length}</small>
              </div>
              <button @click=${()=>Z(T,`quiz`)}>
                Продолжить тест ${w(x)}
              </button>
            </div>`:_}
      ${U().length?g`<button class="review-link" @click=${()=>$(!0,!0)}>
              ${w(Ke,18)} Повторить ошибки ·
              ${E(Math.min(z,U().length))}
            </button>`:_}
      <div class="key-notice">
        ${w(Re,18)}
        <span
          >${A.sharedBank?`Вопросы, ответы и объяснения взяты из сборника. Очередь ошибок общая с вкладкой «Тесты».`:`Вопросы и варианты ответов взяты из файла. В нём нет ключа, поэтому ответы и пояснения для самопроверки — тренировочные.`}${n?` Задания, где недостаточно данных для проверки, отмечены «Без оценки» и не влияют на результат.`:``}</span
        >
      </div>
    </section>
    <section class="panel browse">
      <div class="between">
        <h2>
          ${K?A.sharedBank?Xt(K):`Вопросы варианта `+K:`Все вопросы без повторов`}
        </h2>
        <small>${o.length} из ${t.length}</small>
      </div>
      <label class="search"
        >${w(qe)}
        <input
          type="search"
          placeholder="Поиск по вопросам и ответам"
          aria-label="Поиск по вопросам и ответам"
          .value=${B}
          @input=${e=>{B=e.target.value,Q()}}
        />
      </label>
      ${o.length?_:g`<p>Совпадений нет. Измените запрос или выберите другой вариант.</p>`}
      ${o.map(e=>Ce(e.id,g`<details class="entry">
            <summary>
              ${K&&e.variant?`№ `+e.number:Mt(e)}.
              ${e.text}
              ${e.ungraded?g`<small>Без оценки</small>`:_}
            </summary>
            ${At(e)}
            <ol>
              ${e.options.map(e=>g`<li>${e.text}</li>`)}
            </ol>
            <details class="solution">
              <summary>Ответ и объяснение</summary>
              <p><strong>${Nt(e)}</strong></p>
              ${e.explanation}
            </details>
          </details>`))}
    </section>`}function $t(){let e=N[G(L)],t=e.items[e.index],n=Tt.get(t.id),r=e.index+1,i=e.items.length,a=t.checked&&t.correct&&!et(n,t.selected);function o(){if(nt(t,n)){if(at(N,t,e.review),n.variant&&e.review&&t.correct)for(let e of A.official)$e(e)===$e(n)&&kt(e)&&at(N,{...t,id:e.id},!0);J(),Q(),t.ungraded||t.correct&&!e.review||Y(),requestAnimationFrame(()=>document.querySelector(`.actions`)?.scrollIntoView({block:`nearest`}))}}function s(){t.checked&&(r===i?(I=it(e),N.history[I.id]=I,delete N[G(L)],L===0&&N.savedAttempt&&(N.attempt=N.savedAttempt,delete N.savedAttempt),J(),Z(L,`result`),Y()):(e.index++,J(),Q(),window.scrollTo(0,0)))}return g`<section class="panel">
    <div class="between">
      <strong>${e.review?`Повторение`:`Вопрос`} ${r} из ${i}</strong
      ><small
        >${Mt(n)} ·
        ${L===T?`Официальные вопросы`:n.section}</small
      >
    </div>
    <progress max=${i} value=${e.index+Number(t.checked)}></progress>
    <h2>${n.text}</h2>
    ${At(n)}
    ${n.ungraded?g`<p class="ungraded">Без оценки · По материалам файла нельзя установить точный ответ. Откройте разбор, чтобы узнать почему.</p>`:_}
    <div class="options">
      ${t.order.map((e,r)=>{let i=t.selected===e,a=t.checked&&et(n,e),o=t.checked&&!n.ungraded&&i&&!t.correct;return g`<button
          class=${a?`right`:o?`wrong`:i?`selected`:``}
          ?disabled=${t.checked||n.ungraded}
          aria-pressed=${i}
          @click=${()=>{t.checked||(t.selected=e,J(),Q())}}
        >
          <b>${`АБВГДЕЖЗИКЛМ`[r]||r+1}</b
          ><span>${n.options.find(t=>t.id===e).text}</span>
          ${a?w(je):o?w(Xe):_}
        </button>`})}
    </div>
    ${t.checked?g`<section
            role="status"
            class="explain ${n.ungraded?`ungraded`:t.correct?`right`:`wrong`}"
          >
            <strong
              >${n.ungraded?`Разбор задания`:a?`Ответ зачтён по прежнему ключу`:t.correct?`Верно!`:`Неверно`}</strong
            >
            ${a?g`<p>Теперь засчитывается только один вариант — ${Nt(n)}.</p>`:n.ungraded||t.correct?_:g`<p>Правильный ответ — ${Nt(n)}</p>`}
            <p>${n.explanation}</p>
            ${n.variant?g`<small>Тренировочное объяснение</small>`:_}
          </section>`:_}
    <div class="actions">
      ${t.checked?g`<button class="primary" @click=${s}>
              ${r===i?`Показать результат`:`Следующий вопрос`}
              ${w(x)}
            </button>`:g`<button
              class="primary"
              ?disabled=${!n.ungraded&&!t.selected}
              @click=${o}
            >
              ${n.ungraded?`Показать разбор`:`Проверить`}
              ${w(n.ungraded?Ae:je)}
            </button>`}
    </div>
  </section>`}function en(e){return g`<p>
      Процент = число верных ответов / число оцениваемых вопросов × 100. Оценка
      определяется до округления. Шкала тренировочная.
    </p>
    <div class="grades">
      ${Ze.map(([t,n],r)=>g`<div class=${t===e?`earned`:_}><strong>${t}</strong><br />${r===Ze.length-1?`ниже `+Ze[r-1][1]:`от `+n}%</div>`)}
    </div>`}function tn(){return g`<section class="panel">
    ${I.source?g`<h3 class="source-title">${I.source}</h3>`:_}
    <div class="summary">
      <div class="score"><span>Оценка</span><b>${I.mark}</b></div>
      <div>
        <h2>${vt(I.percent)}%</h2>
        Верно — ${I.correct} из ${I.total} · Ошибок — ${I.wrong}
        ${I.ungraded?g`<small>Без оценки — ${I.ungraded}</small>`:_}
      </div>
    </div>
    <h3>Тренировочная шкала</h3>
    ${en(I.mark)}
    <div class="row">
      <button class="primary" @click=${()=>Z(L)}>
        ${L===T?`К вариантам`:`К тестам`} ${w(x)}
      </button>
      ${L===T?U().length?g`<button @click=${()=>$(!0,!0)}>Повторить ошибки</button>`:_:W().length?g`<button @click=${()=>Z(1)}>Повторить ошибки</button>`:_}
    </div>
  </section>`}function nn(e,t,n){return g`<div class="panel empty">
    <img class=${n} src=${`./`+n+`.svg`} alt="" />
    <h2>${e}</h2>
    <p>${t}</p>
    <button class="primary" @click=${()=>Z(0)}>
      ${w(De)} ${A.officialOnly?`К вариантам`:`К тестам`}
    </button>
  </div>`}function rn(e){return e.map(e=>{let t=Tt.get(e);return t?g`<details>
          <summary>
            ${t.variant?`Официальные вопросы · `:``}${Mt(t)}.
            ${t.text}
          </summary>
          ${At(t)}
          <p>
            <strong>${Nt(t)}</strong>
          </p>
          ${t.explanation}
        </details>`:_})}function an(){let e=W();return e.length?g`<div class="panel">
    <h2>На повторении — ${E(e.length)}</h2>
    <p>
      Правильный ответ в этом режиме уберёт вопрос из очереди. История
      сохранится.
    </p>
    ${Kt()}
    <div class="row">
      ${H().length?g`<button class="primary" @click=${()=>$(!0)}>
              ${w(Ke)}
              ${!A.sharedBank&&U().length?`Основной тест`:`Повторить`}
              · ${E(Math.min(z,H().length))}
            </button>`:_}
      ${!A.sharedBank&&U().length?g`<button class="primary" @click=${()=>$(!0,!0)}>
              ${w(Ke)} Официальные вопросы ·
              ${Math.min(z,U().length)}
            </button>`:_}
    </div>
    <h3>Вопросы и объяснения</h3>
    ${rn(e.map(e=>e.id))}
  </div>`:nn(`Нет вопросов для повторения`,`Здесь появятся вопросы, на которые вы ответили неверно.`,`target`)}function on(){let e=Ot();return e.length?g`<div class="panel">
    ${e.map(e=>g`<article class="record">
          <div class="between">
            <div>
              <strong
                >${Pt(e)} ·
                ${E(e.total+(e.ungraded||0))}</strong
              >
              <small
                >${new Date(e.time).toLocaleString(`ru-RU`,{dateStyle:`medium`,timeStyle:`short`})}</small
              >
            </div>
            <div>
              Верно — ${e.correct} · Ошибок —
              ${e.wrong}${e.ungraded?g`<small>Без оценки — ${e.ungraded}</small>`:_}
            </div>
            <strong
              >${vt(e.percent)}% · оценка
              ${rt(e.correct,e.total).mark}</strong
            >
          </div>
          ${e.errors.length?g`<details>
                  <summary>Разобрать ошибки</summary>
                  ${rn(e.errors)}
                </details>`:_}
        </article>`)}
  </div>`:nn(`Пока нет завершённых тестов`,`Пройдите тест до конца, чтобы увидеть здесь свою оценку и ошибки.`,`clock`)}function sn(){let e=e=>e.toLowerCase().replaceAll(`ё`,`е`),t=M.topics.map((e,t)=>({...e,i:t})).filter(t=>e([t.title,t.example,t.formula,t.body].join(` `)).includes(e(B.trim())));return g`<section class="panel notes">
    <p>${M.intro}</p>
    <label class="search"
      >${w(qe)}<input
        type="search"
        aria-label="Поиск по конспекту"
        placeholder="Поиск по конспекту"
        .value=${B}
        @input=${e=>{B=e.target.value,Q()}}
    /></label>
    <div class="reader">
      <aside>
        ${t.map(e=>g`<button @click=${()=>document.getElementById(`t`+e.i).scrollIntoView()}>${e.i+1}. ${e.title}</button>`)}
      </aside>
      <div>
        ${t.length?_:g`<p>Темы не найдены. Попробуйте другой запрос.</p>`}
        ${t.map(e=>g`<article id=${`t`+e.i}>
              <h2>${e.i+1}. ${e.title}</h2>
              <p>${e.body}</p>
              ${e.formula?g`<div class="formula">${e.formula}</div>`:_}
              <p><strong>Пример. </strong>${e.example}</p>
              <button
                class="subtle"
                @click=${()=>document.querySelector(`.search`).scrollIntoView()}
              >
                К списку тем ↑
              </button>
            </article>`)}
      </div>
    </div>
  </section>`}zt().catch(()=>_e(g`<p>Не удалось загрузить предметы. Проверьте подключение.</p>
      <button @click=${()=>location.reload()}>Повторить</button>`,ht));export{ot as n,st as t};