const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/cloud-DSpocdRh.js","assets/firestore-C2XgyL-3.js"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=globalThis,t=e=>e,n=e.trustedTypes,r=n?n.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,i=`$lit$`,a=`lit$${Math.random().toFixed(9).slice(2)}$`,o=`?`+a,s=`<${o}>`,c=document,l=()=>c.createComment(``),u=e=>e===null||typeof e!=`object`&&typeof e!=`function`,d=Array.isArray,f=e=>d(e)||typeof e?.[Symbol.iterator]==`function`,p=`[ 	
\f\r]`,m=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ee=/-->/g,te=/>/g,h=RegExp(`>|${p}(?:([^\\s"'>=/]+)(${p}*=${p}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),ne=/'/g,re=/"/g,ie=/^(?:script|style|textarea|title)$/i,g=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),_=Symbol.for(`lit-noChange`),v=Symbol.for(`lit-nothing`),ae=new WeakMap,y=c.createTreeWalker(c,129);function oe(e,t){if(!d(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return r===void 0?t:r.createHTML(t)}var se=(e,t)=>{let n=e.length-1,r=[],o,c=t===2?`<svg>`:t===3?`<math>`:``,l=m;for(let t=0;t<n;t++){let n=e[t],u,d,f=-1,p=0;for(;p<n.length&&(l.lastIndex=p,d=l.exec(n),d!==null);)p=l.lastIndex,l===m?d[1]===`!--`?l=ee:d[1]===void 0?d[2]===void 0?d[3]!==void 0&&(l=h):(ie.test(d[2])&&(o=RegExp(`</`+d[2],`g`)),l=h):l=te:l===h?d[0]===`>`?(l=o??m,f=-1):d[1]===void 0?f=-2:(f=l.lastIndex-d[2].length,u=d[1],l=d[3]===void 0?h:d[3]===`"`?re:ne):l===re||l===ne?l=h:l===ee||l===te?l=m:(l=h,o=void 0);let g=l===h&&e[t+1].startsWith(`/>`)?` `:``;c+=l===m?n+s:f>=0?(r.push(u),n.slice(0,f)+i+n.slice(f)+a+g):n+a+(f===-2?t:g)}return[oe(e,c+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},ce=class e{constructor({strings:t,_$litType$:r},s){let c;this.parts=[];let u=0,d=0,f=t.length-1,p=this.parts,[m,ee]=se(t,r);if(this.el=e.createElement(m,s),y.currentNode=this.el.content,r===2||r===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(c=y.nextNode())!==null&&p.length<f;){if(c.nodeType===1){if(c.hasAttributes())for(let e of c.getAttributeNames())if(e.endsWith(i)){let t=ee[d++],n=c.getAttribute(e).split(a),r=/([.?@])?(.*)/.exec(t);p.push({type:1,index:u,name:r[2],strings:n,ctor:r[1]===`.`?de:r[1]===`?`?fe:r[1]===`@`?pe:x}),c.removeAttribute(e)}else e.startsWith(a)&&(p.push({type:6,index:u}),c.removeAttribute(e));if(ie.test(c.tagName)){let e=c.textContent.split(a),t=e.length-1;if(t>0){c.textContent=n?n.emptyScript:``;for(let n=0;n<t;n++)c.append(e[n],l()),y.nextNode(),p.push({type:2,index:++u});c.append(e[t],l())}}}else if(c.nodeType===8){if(c.data===o)p.push({type:2,index:u});else{let e=-1;for(;(e=c.data.indexOf(a,e+1))!==-1;)p.push({type:7,index:u}),e+=a.length-1}}u++}}static createElement(e,t){let n=c.createElement(`template`);return n.innerHTML=e,n}};function b(e,t,n=e,r){if(t===_)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=u(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=b(e,i._$AS(e,t.values),i,r)),t}var le=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??c).importNode(t,!0);y.currentNode=r;let i=y.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new ue(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new me(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=y.nextNode(),a++)}return y.currentNode=c,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},ue=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=v,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=b(this,e,t),u(e)?e===v||e==null||e===``?(this._$AH!==v&&this._$AR(),this._$AH=v):e!==this._$AH&&e!==_&&this._(e):e._$litType$===void 0?e.nodeType===void 0?f(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==v&&u(this._$AH)?this._$AA.nextSibling.data=e:this.T(c.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=ce.createElement(oe(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new le(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=ae.get(e.strings);return t===void 0&&ae.set(e.strings,t=new ce(e)),t}k(t){d(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(l()),this.O(l()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,n){for(this._$AP?.(!1,!0,n);e!==this._$AB;){let n=t(e).nextSibling;t(e).remove(),e=n}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},x=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=v,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=v}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=b(this,e,t,0),a=!u(e)||e!==this._$AH&&e!==_,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=b(this,r[n+o],t,o),s===_&&(s=this._$AH[o]),a||=!u(s)||s!==this._$AH[o],s===v?e=v:e!==v&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===v?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},de=class extends x{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===v?void 0:e}},fe=class extends x{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==v)}},pe=class extends x{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=b(this,e,t,0)??v)===_)return;let n=this._$AH,r=e===v&&n!==v||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==v&&(n===v||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},me=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){b(this,e)}},he={M:i,P:a,A:o,C:1,L:se,R:le,D:f,V:b,I:ue,H:x,N:fe,U:pe,B:de,F:me};(0,e.litHtmlPolyfillSupport)?.(ce,ue),(e.litHtmlVersions??=[]).push(`3.3.3`);var ge=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new ue(t.insertBefore(l(),e),e,void 0,n??{})}return i._$AI(e),i},_e=e=>(...t)=>({_$litDirective$:e,values:t}),ve=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},{I:ye}=he,be={},xe=(e,t=be)=>e._$AH=t,Se=_e(class extends ve{constructor(){super(...arguments),this.key=v}render(e,t){return this.key=e,t}update(e,[t,n]){return t!==this.key&&(xe(e),this.key=t),n}}),Ce={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`},we=([e,t,n])=>{let r=document.createElementNS(`http://www.w3.org/2000/svg`,e);return Object.keys(t).forEach(e=>{r.setAttribute(e,String(t[e]))}),n?.length&&n.forEach(e=>{let t=we(e);r.appendChild(t)}),r},Te=(e,t={})=>we([`svg`,{...Ce,...t},e]),Ee=[[`path`,{d:`m12 19-7-7 7-7`}],[`path`,{d:`M19 12H5`}]],S=[[`path`,{d:`M5 12h14`}],[`path`,{d:`m12 5 7 7-7 7`}]],De=[[`path`,{d:`M7 7h10v10`}],[`path`,{d:`M7 17 17 7`}]],Oe=[[`path`,{d:`M10 2v7.751a.25.25 0 0 0 .407.195l2.28-1.834a.5.5 0 0 1 .627 0l2.28 1.834A.25.25 0 0 0 16 9.751V2`}],[`path`,{d:`M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20`}]],ke=[[`path`,{d:`M12 5v16`}],[`path`,{d:`M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z`}]],Ae=[[`path`,{d:`M20 6 9 17l-5-5`}]],je=[[`path`,{d:`m6 9 6 6 6-6`}]],Me=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`m15 9-6 6`}],[`path`,{d:`m9 9 6 6`}]],Ne=[[`path`,{d:`m17 15-5.5 5.5L9 18`}],[`path`,{d:`M5.516 16.07A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 3.501 7.327`}]],Pe=[[`path`,{d:`M10.94 5.274A7 7 0 0 1 15.71 10h1.79a4.5 4.5 0 0 1 4.222 6.057`}],[`path`,{d:`M18.796 18.81A4.5 4.5 0 0 1 17.5 19H9A7 7 0 0 1 5.79 5.78`}],[`path`,{d:`m2 2 20 20`}]],Fe=[[`path`,{d:`M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8`}],[`path`,{d:`M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z`}],[`path`,{d:`M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1`}]],Ie=[[`path`,{d:`M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z`}],[`path`,{d:`M22 10v6`}],[`path`,{d:`M6 12.5V16a6 3 0 0 0 12 0v-3.5`}]],Le=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M12 16v-4`}],[`path`,{d:`M12 8h.01`}]],Re=[[`path`,{d:`M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z`}],[`path`,{d:`M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12`}],[`path`,{d:`M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17`}]],ze=[[`path`,{d:`M13 5h8`}],[`path`,{d:`M13 12h8`}],[`path`,{d:`M13 19h8`}],[`path`,{d:`m3 17 2 2 4-4`}],[`path`,{d:`m3 7 2 2 4-4`}]],Be=[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`}]],Ve=[[`rect`,{width:`20`,height:`14`,x:`2`,y:`3`,rx:`2`}],[`line`,{x1:`8`,x2:`16`,y1:`21`,y2:`21`}],[`line`,{x1:`12`,x2:`12`,y1:`17`,y2:`21`}]],He=[[`rect`,{x:`14`,y:`3`,width:`5`,height:`18`,rx:`1`}],[`rect`,{x:`5`,y:`3`,width:`5`,height:`18`,rx:`1`}]],Ue=[[`path`,{d:`M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8`}],[`path`,{d:`M21 3v5h-5`}],[`path`,{d:`M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16`}],[`path`,{d:`M8 16H3v5`}]],We=[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`}],[`path`,{d:`M3 3v5h5`}],[`path`,{d:`M12 7v5l4 2`}]],Ge=[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`}],[`path`,{d:`M3 3v5h5`}]],Ke=[[`path`,{d:`m21 21-4.34-4.34`}],[`circle`,{cx:`11`,cy:`11`,r:`8`}]],qe=[[`circle`,{cx:`12`,cy:`12`,r:`4`}],[`path`,{d:`M12 2v2`}],[`path`,{d:`M12 20v2`}],[`path`,{d:`m4.93 4.93 1.41 1.41`}],[`path`,{d:`m17.66 17.66 1.41 1.41`}],[`path`,{d:`M2 12h2`}],[`path`,{d:`M20 12h2`}],[`path`,{d:`m6.34 17.66-1.41 1.41`}],[`path`,{d:`m19.07 4.93-1.41 1.41`}]],Je=[[`circle`,{cx:`12`,cy:`8`,r:`5`}],[`path`,{d:`M20 21a8 8 0 0 0-16 0`}]],Ye=[[`path`,{d:`M18 6 6 18`}],[`path`,{d:`m6 6 12 12`}]],Xe=[[5,90],[4,70],[3,50],[2,0]];function Ze(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}var Qe=e=>JSON.stringify([e.text,e.code,e.options.map(e=>e.text).sort()]);function $e(e){let t=new Set;return e.filter(e=>{let n=Qe(e);return!t.has(n)&&(t.add(n),!0)})}function et(e,t){return!e.ungraded&&(t===e.correctId||!!e.alsoCorrect?.includes(t))}function tt(e,t,n=!1,r=!1){if(!e.length)throw Error(`Нет доступных вопросов`);return{id:crypto.randomUUID(),review:n,index:0,items:(r?e:Ze(e)).slice(0,t).map(e=>({id:e.id,order:Ze(e.options.map(e=>e.id)),selected:null,checked:!1}))}}function nt(e,t){return e.checked||e.id!==t.id?!1:t.ungraded?(e.ungraded=!0,e.checked=!0,!0):e.order.includes(e.selected)?(e.correct=et(t,e.selected),e.checked=!0,!0):!1}function rt(e,t){if(!Number.isInteger(t)||t<1||e<0||e>t)throw Error(`Некорректный результат`);let n=e/t*100,r=Xe.find(([,n])=>e*100>=n*t)[0];return{correct:e,total:t,wrong:t-e,percent:n,mark:r}}function it(e){if(e.items.some(e=>!e.checked))throw Error(`Тест ещё не закончен`);let t=e.items.filter(e=>!e.ungraded),n=e.items.length-t.length;return{id:e.id,...n?{ungraded:n}:{},review:e.review,...e.source?{source:e.source}:{},time:Date.now(),...rt(t.filter(e=>e.correct).length,t.length),errors:t.filter(e=>!e.correct).map(e=>e.id)}}function at(e,t,n){if(!t.checked||t.ungraded||t.correct&&!n)return;let r=Math.max(Date.now(),(e.mistakes[t.id]?.time||0)+1);e.mistakes[t.id]={time:r,active:!t.correct}}function ot(e,t,n,r){let i=e[t][n];(!i||i.time<r.time)&&(e[t][n]=r)}var st={apiKey:`AIzaSyCT5j4otLzLSFaVciFyTpST-y7O7-oqez8`,authDomain:`wwtest-3bac6.firebaseapp.com`,projectId:`wwtest-3bac6`,storageBucket:`wwtest-3bac6.firebasestorage.app`,messagingSenderId:`357388169338`,appId:`1:357388169338:web:41329d8602f8b84af78bc3`},ct=`modulepreload`,lt=function(e){return`/wwtest/`+e},ut={},dt={},ft=function(e){return e.pathname.endsWith(`.css`)},pt=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},mt=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=lt(t,n);let r=s(t),i=ft(r);return pt(ut,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?dt[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:ct,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete dt[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(dt[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},ht=document.querySelector(`#app`),C=document.querySelector(`#popup`),w=(e,t=20)=>Te(e,{width:t,height:t,"stroke-width":2,"aria-hidden":!0}),T=4,gt=[`Тесты`,`Ошибки`,`Конспект`,`История`,`Официальные вопросы`],_t=[ze,Me,ke,We,Fe],vt=e=>e.toLocaleString(`ru-RU`,{maximumFractionDigits:2}),yt=(e,t,n,r)=>e+` `+({one:t,few:n,many:r}[new Intl.PluralRules(`ru`).select(e)]||r),E=e=>yt(e,`вопрос`,`вопроса`,`вопросов`),bt=e=>yt(e,`тема`,`темы`,`тем`),xt=`wwtest:v1:`,St={},D=!0;function Ct(e,t){try{return JSON.parse(localStorage.getItem(xt+e))??St[e]??t}catch{return D=!1,St[e]??t}}function O(e,t){St[e]=t;try{localStorage.setItem(xt+e,JSON.stringify(t))}catch{D=!1}}async function k(e){let t=await fetch(`/wwtest/data/`+e+`.json`);if(!t.ok)throw Error(e);return t.json()}var A,j,M,N,wt,P,F,I,Tt,Et,L,R=0,z=`home`,B=25,V=``,H=`guest`,Dt=()=>Object.values(P.history).sort((e,t)=>t.time-e.time),Ot=e=>P.mistakes[e.id]?.active,U=()=>M.filter(Ot),W=()=>$e(j.official.filter(Ot)),G=()=>j.sharedBank?U():[...U(),...W()],kt=e=>e.code?g`<pre class="snippet"><code>${e.code}</code></pre>`:v,At=(e=j.officialOnly?$e(j.official).length:M.length,t=!1)=>[...new Set((t?[25,50,e]:[25,50,100,150]).map(t=>Math.min(t,e)))],K=e=>e===T?`officialAttempt`:`attempt`,jt=e=>e.variant?`Вариант ${e.variant} · № ${e.number}`:`№ ${e.id}`,Mt=e=>e.ungraded?`Нет точного ответа · без оценки`:e.options.filter(t=>et(e,t.id)).map(e=>e.text).join(` или `),Nt=e=>{let t=e.source||(e.review?`Повторение`:`Тест`);return j.officialPending?t.replace(`Официальные вопросы · `,`Сборник · `):t},Pt=e=>e.official.length>0||e.officialPending,q=1,Ft=25,J=()=>O(Et,P),Y=()=>{Tt?.(),F&&(Tt=I.connect(F.uid,j.id,P,()=>{J(),Q()},e=>{H=e,Q()}))};function It(e){let t=Ct(e,{history:{},mistakes:{}});if(j.officialPending&&t.officialAttempt){let n=t.attempt?`savedAttempt`:`attempt`;t[n]=t.officialAttempt,t[n].source=Nt(t[n]),delete t.officialAttempt,O(e,t)}return t}function Lt(){Tt?.(),Et=(F?.uid||`guest`)+`:`+j.id,P=It(Et),H=F?`pending`:`guest`;let e=At();B=Ct(`count:`+j.id,Ct(`count`,25)),e.includes(B)||(B=e[0]),Ft=Math.min(25,j.official.length),R=Pt(j)&&location.hash===`#official`?T:0,z=P[K(R)]?`quiz`:`home`,q=P.officialAttempt?.variant??(j.sharedBank?`all`:1),V=``,Y(),Q()}function Rt(e){C.close();let t=j&&R;j=e;let n=new URL(location.href);e===A[0]?n.searchParams.delete(`subject`):n.searchParams.set(`subject`,e.id),e.officialOnly&&(n.hash=`#official`),!Pt(e)&&n.hash===`#official`&&(n.hash=``),window.history.replaceState(null,``,n),M=e.bank,N=e.notes,wt=new Map([...M,...j.official].map(e=>[e.id,e])),O(`course`,e.id),Lt(),t&&t<T&&Z(t)}async function zt(){let e=await k(`catalog`);if(A=(await Promise.allSettled(e.map(async e=>{if(e.officialOnly){let t=await k(e.id+`/`+e.officialFile);if(!t.length)throw Error(`Нет официальных вопросов`);return{...e,bank:[],official:t}}let t=e.officialFile===`questions`,[n,r,i]=await Promise.all([k(e.id+`/questions`),k(e.id+`/notes`),e.officialFile&&!t?k(e.id+`/`+e.officialFile).catch(()=>[]):[]]);if(!n.length||!r.topics.length)throw Error(`Нет данных`);return{...e,bank:n,notes:r,sharedBank:t,official:t?n:i}}))).filter(e=>e.status===`fulfilled`).map(e=>e.value),!A.length)throw Error(`Нет предметов`);let t=new URLSearchParams(location.search).get(`subject`);if(Rt(A.find(e=>e.id===t)||location.hash===`#official`&&A.find(e=>e.official.length)||A.find(e=>e.id===Ct(`course`,``))||A[0]),st?.apiKey)try{I=await mt(()=>import(`./cloud-DSpocdRh.js`),__vite__mapDeps([0,1])),I.watchUser(e=>{if(e?.uid!==F?.uid&&(C.close(),F=e,Lt(),F)){let e=`guest:`+j.id,t=It(e);(t.attempt||t.savedAttempt||t.officialAttempt||Object.keys(t.history).length||Object.keys(t.mistakes).length)&&X(`Перенести гостевой прогресс?`,g`<p>
                  История и ошибки по предмету «${j.title}» перейдут в
                  аккаунт. Если там уже начат тест, гостевая попытка останется
                  на устройстве.
                </p>
                <button
                  class="primary"
                  @click=${()=>{for(let e of[`history`,`mistakes`])for(let[n,r]of Object.entries(t[e]))ot(P,e,n,r);for(let e of[`attempt`,`officialAttempt`,`savedAttempt`])P[e]||!t[e]||e===`savedAttempt`&&t.attempt||(P[e]=t[e],delete t[e],e===K(R)&&(z=`quiz`));J(),D&&O(e,{history:{},mistakes:{},attempt:t.attempt||null,savedAttempt:t.savedAttempt||null,officialAttempt:t.officialAttempt||null}),C.close(),Y(),Q()}}
                >
                  Перенести
                </button>`)}})}catch{I=null}}window.addEventListener(`hashchange`,()=>{j&&(location.hash===`#official`&&Pt(j)?Z(T):!location.hash&&R===T&&Z(0))}),window.addEventListener(`online`,Y),window.addEventListener(`offline`,()=>{F&&(H=`offline`,Q())});function X(e,t){ge(g`<button
        class="close"
        aria-label="Закрыть"
        @click=${()=>C.close()}
      >
        ${w(Ye)}
      </button>
      <h2>${e}</h2>
      ${t}`,C),C.open||C.showModal()}function Bt(){X(`Выберите предмет`,A.map(e=>g` <button
          class="subject"
          @click=${()=>e===j?C.close():Rt(e)}
        >
          ${e.title} ${e===j?w(Ae):v}
        </button>`))}async function Vt(){if(F)X(F.displayName||`Аккаунт Google`,g`<p>${F.email}</p>
        <p>${Ht[H]}</p>
        <button class="primary" @click=${()=>I.logout()}>
          Выйти из аккаунта
        </button>`);else try{await I.login()}catch(e){if(e.code===`auth/popup-closed-by-user`)return;X(`Вход недоступен`,g`<p>${e.code===`auth/popup-blocked`?`Разрешите всплывающие окна для входа через Google.`:e.code===`auth/unauthorized-domain`?`Этот домен ещё не добавлен в Firebase Authentication.`:`Проверьте подключение к сети и настройки входа Google в Firebase.`} Можно продолжать в гостевом режиме.</p>`)}}var Ht={guest:`Прогресс на устройстве`,offline:`Без сети · на устройстве`,error:`На устройстве · сбой синхронизации`,pending:`Синхронизация…`,synced:`Синхронизировано`};function Z(e,t=`home`){R=j.officialOnly&&(e===0||e===2)?T:e;let n=R===T?`#official`:``;location.hash!==n&&window.history.replaceState(null,``,location.pathname+location.search+n),z=t,V=``,Q(),window.scrollTo(0,0)}var Ut=document.querySelector(`meta[name="theme-color"]`);function Wt(){Ut.content=getComputedStyle(document.documentElement).getPropertyValue(`--page`).trim()}Wt();function Gt(){let e=document.documentElement.dataset.theme===`dark`,t=e?`Включить светлую тему`:`Включить тёмную тему`;function n(){let t=e?`light`:`dark`;document.documentElement.dataset.theme=t;try{localStorage.setItem(`wwtest:theme`,t)}catch{}Wt(),Q()}return g`<button
    class="theme-toggle"
    aria-label=${t}
    title=${t}
    @click=${n}
  >
    ${w(e?qe:Be,21)}
  </button>`}function Q(){let e=z===`quiz`;ge(g` <header>
        <div class="wrap bar">
          <button class="brand" @click=${()=>Z(0)}>
            <img src="./logo.svg" alt="" />Зачёт
          </button>
          <nav aria-label="Разделы">
            ${(j.officialOnly?[T,1,3]:Pt(j)?[0,1,2,3,T]:[0,1,2,3]).map(e=>g` <button
                  aria-current=${R===e?`page`:v}
                  @click=${()=>Z(e)}
                >
                  ${w(_t[e])}${gt[e]}${e===1&&G().length?g`<b>${G().length}</b>`:v}
                </button>`)}
          </nav>
          <div class="account-tools">
            ${Gt()}
            <button class="login" @click=${Vt}>
              ${F?w(Je):g`<img src="./google.svg" alt="" />`}
              ${F?`Аккаунт`:`Войти`}
            </button>
          </div>
        </div>
      </header>
      <main class="wrap ${e||z===`result`?`narrow`:``}">
        <div class="top">
          ${e?g`<button class="subtle" @click=${()=>Z(R)}>
                  ${w(He,17)} Приостановить
                </button>`:g`<h1>
                  ${z===`result`?`Результаты теста`:R===1?`Работа над ошибками`:R?gt[R]:`Подготовка к сессии`}
                  ${!R&&z===`home`?g`<svg class="rays" viewBox="0 0 38 36"><path d="M5 16 9 3m6 18L28 8m-7 22 13-3" stroke="#7654f5" stroke-width="4.5" stroke-linecap="round" /></svg>`:v}
                </h1>`}
          <button
            class="status"
            @click=${()=>X(`Сохранение прогресса`,g` <p>
                    ${D?F?`Попытка хранится на этом устройстве. История и очередь ошибок синхронизируются через Cloud Firestore при доступном соединении.`:`Тест, история и ошибки сохраняются в этом браузере. Войдите через Google для синхронизации истории и ошибок между устройствами.`:`Браузер не разрешает запись. Локальные изменения могут исчезнуть после перезагрузки.`}
                  </p>
                  ${F?g`<button
                          class="primary"
                          @click=${()=>{C.close(),Y()}}
                        >
                          Повторить синхронизацию
                        </button>`:v}`)}
          >
            ${w(H===`synced`?Ne:H===`error`||H===`offline`?Pe:H===`pending`?Ue:Ve,18)}${D?Ht[H]:`Локальная запись недоступна`}
          </button>
        </div>
        ${R&&z===`home`?g`<button class="course" @click=${Bt}>${w(Ie)}${j.title} ${w(je,16)}</button>`:v}
        ${R===1?an():R===2?sn():R===3?on():e?$t():z===`result`?tn():R===T?Qt():qt()}
      </main>`,ht)}function Kt(){return g`<div class="sizes">
    <strong>Количество вопросов</strong>
    <div role="group" aria-label="Количество вопросов">
      ${At().map(e=>g` <button
            aria-pressed=${e===B}
            @click=${()=>{B=e,O(`count:`+j.id,e),Q()}}
          >
            ${e}
          </button>`)}
    </div>
  </div>`}function $(e=!1,t=!1){let n=t?T:0,r=K(n);function i(){if(C.close(),t){let t=e?W():Yt(),n=e?B:q?t.length:Ft;P[r]={...tt(t,n,e,!e&&!!q),source:`Официальные вопросы · `+(e?`Повторение`:Xt(q)),variant:q}}else P[r]=tt(e?U():M,B,e);J(),Z(n,`quiz`)}P[r]?X(`Начать новый тест?`,g`<p>
          Текущая попытка не попадёт в историю. Отмеченные ошибки сохранятся.
        </p>
        <div class="row">
          <button class="primary" @click=${i}>Начать заново</button>
          <button
            @click=${()=>{C.close(),Z(n,`quiz`)}}
          >
            Продолжить
          </button>
        </div>`):i()}function qt(){let e=P.attempt,t=G().length,n=Dt();return g` <section class="hero">
      <img class="mascot" src="./mascot.svg" alt="" />
      <div class="details">
        <button class="picker" @click=${Bt}>
          ${w(Ie,19)} Предмет ${w(je,16)}
        </button>
        <h2>${j.title}</h2>
        <div class="meta">
          ${w(Re,18)} ${E(M.length)}
          <span></span> ${w(Oe,17)} ${bt(N.topics.length)}
        </div>
        ${e?g`<p>
                  ${e.review?`Повторение`:`Тест`} · Вопрос ${e.index+1} из
                  ${e.items.length}
                </p>
                <div class="row">
                  <button class="primary" @click=${()=>Z(0,`quiz`)}>
                    Продолжить тест ${w(S)}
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
                  Начать тест ${w(S,23)}
                </button>`}
      </div>
    </section>
    ${P.savedAttempt?g`<div class="panel between resume">
            <div>
              <strong>Ещё одна попытка</strong>
              <small
                >Вопрос ${P.savedAttempt.index+1} из
                ${P.savedAttempt.items.length}</small
              >
            </div>
            <button
              @click=${()=>{let e=P.attempt;P.attempt=P.savedAttempt,P.savedAttempt=e,J(),Z(0,`quiz`)}}
            >
              Продолжить другую попытку ${w(S)}
            </button>
          </div>`:v}
    <div class="shortcuts">
      ${[[`Работа над ошибками`,t?E(t)+` на повторение`:`Пока нет ошибок`,`target`],[`Конспект`,bt(N.topics.length)+` курса`,`book`],[`История`,n.length?yt(n.length,`попытка`,`попытки`,`попыток`):`Пока нет попыток`,`clock`]].map(([e,t,n],r)=>g`<button class="shortcut" @click=${()=>Z(r+1)}>
            <img src=${`./`+n+`.svg`} alt="" />
            <div><strong>${e}</strong><small>${t}</small></div>
            ${w(De,23)}
          </button>`)}
    </div>
    <button
      class="scale-link"
      @click=${()=>X(`Тренировочная шкала`,en())}
    >
      ${w(Le,16)} Как считается оценка?
    </button>`}function Jt(){return g`<label
    >Количество вопросов
    <select
      @change=${e=>{B=+e.target.value,O(`count:`+j.id,B)}}
    >
      ${At().map(e=>g`<option ?selected=${e===B}>${e}</option>`)}
    </select></label
  >`}function Yt(){return q?j.sharedBank?q===`all`?M:M.filter(e=>e.section===q):j.official.filter(e=>e.variant===q):$e(j.official)}function Xt(e){return e?j.sharedBank?e===`all`?`Весь сборник`:e:`Вариант `+e:`Вперемешку`}function Zt(e){if(!j.sharedBank||!e||e===`all`)return Xt(e);let t=M.filter(t=>t.section===e);return`№ `+t[0].id+`–`+t.at(-1).id}function Qt(){if(j.officialPending)return nn(`Официальных вопросов пока нет`,`В разделе «Тесты» — ${E(M.length)} для тренировки.`,`puzzled`);let e=P.officialAttempt,t=Yt(),n=t.filter(e=>e.ungraded).length,r=j.sharedBank?[`all`,...new Set(M.map(e=>e.section).filter(Boolean)),0]:[...new Set(j.official.map(e=>e.variant)),0],i=e=>e.toLowerCase().replaceAll(`ё`,`е`),a=t.filter(e=>i([e.text,e.code,...e.options.map(e=>e.text)].join(` `)).includes(i(V.trim())));return g` <section class="panel official">
      <div class="between">
        <h2>${j.sharedBank?`Выберите вопросы`:`Выберите вариант`}</h2>
        <small
          >${E(j.official.length)} ·
          ${j.sharedBank?j.source||`Сборник`:$e(j.official).length+` без повторов`}</small
        >
      </div>
      <div class="variants" role="group" aria-label="Варианты теста">
        ${r.map(e=>g` <button
              aria-pressed=${q===e}
              @click=${()=>{q=e,V=``,Q()}}
            >
              ${w(e?Fe:Re,21)}
              <span>${Zt(e)}</span>
              ${q===e?w(Ae,18):v}
            </button>`)}
      </div>
      ${q?v:g`<div class="sizes">
              <strong>Количество вопросов</strong>
              <div>
                ${At(t.length,!0).map(e=>g` <button
                      aria-pressed=${Ft===e}
                      @click=${()=>{Ft=e,Q()}}
                    >
                      ${e}
                    </button>`)}
              </div>
            </div>`}
      <div class="between setup">
        <div>
          <strong
            >${q?E(t.length)+` по порядку`:E(Ft)+` без повторов`}</strong
          >
          <small
            >${q?`Нумерация как в файле. Варианты ответов перемешаны.`:`Случайная выборка из всех вопросов.`}</small
          >
        </div>
        <button
          class="primary official-start"
          @click=${()=>$(!1,!0)}
        >
          ${e?`Новый тест`:`Начать тест`} ${w(S)}
        </button>
      </div>
      ${e?g`<div class="between resume">
              <div>
                <strong>${e.source}</strong
                ><small>Вопрос ${e.index+1} из ${e.items.length}</small>
              </div>
              <button @click=${()=>Z(T,`quiz`)}>
                Продолжить тест ${w(S)}
              </button>
            </div>`:v}
      ${W().length?g`<button class="review-link" @click=${()=>$(!0,!0)}>
              ${w(Ge,18)} Повторить ошибки ·
              ${E(Math.min(B,W().length))}
            </button>`:v}
      <div class="key-notice">
        ${w(Le,18)}
        <span
          >${j.sharedBank?`Вопросы, ответы и объяснения взяты из сборника. Очередь ошибок общая с вкладкой «Тесты».`:`Вопросы и варианты ответов взяты из файла. В нём нет ключа, поэтому ответы и пояснения для самопроверки — тренировочные.`}${n?` Задания без точного ответа отмечены «Без оценки» и не влияют на результат.`:``}</span
        >
      </div>
    </section>
    <section class="panel browse">
      <div class="between">
        <h2>
          ${q?j.sharedBank?Xt(q):`Вопросы варианта `+q:`Все вопросы без повторов`}
        </h2>
        <small>${a.length} из ${t.length}</small>
      </div>
      <label class="search"
        >${w(Ke)}
        <input
          type="search"
          placeholder="Поиск по вопросам и ответам"
          aria-label="Поиск по вопросам и ответам"
          .value=${V}
          @input=${e=>{V=e.target.value,Q()}}
        />
      </label>
      ${a.length?v:g`<p>Совпадений нет. Измените запрос или выберите другой вариант.</p>`}
      ${a.map(e=>Se(e.id,g`<details class="entry">
            <summary>
              ${q&&e.variant?`№ `+e.number:jt(e)}.
              ${e.text}
              ${e.ungraded?g`<small>Без оценки</small>`:v}
            </summary>
            ${kt(e)}
            <ol>
              ${e.options.map(e=>g`<li>${e.text}</li>`)}
            </ol>
            <details class="solution">
              <summary>Ответ и объяснение</summary>
              <p><strong>${Mt(e)}</strong></p>
              ${e.explanation}
            </details>
          </details>`))}
    </section>`}function $t(){let e=P[K(R)],t=e.items[e.index],n=wt.get(t.id),r=e.index+1,i=e.items.length;function a(){if(nt(t,n)){if(at(P,t,e.review),n.variant&&e.review&&t.correct)for(let e of j.official)Qe(e)===Qe(n)&&Ot(e)&&at(P,{...t,id:e.id},!0);J(),Q(),t.ungraded||t.correct&&!e.review||Y(),requestAnimationFrame(()=>document.querySelector(`.actions`)?.scrollIntoView({block:`nearest`}))}}function o(){t.checked&&(r===i?(L=it(e),P.history[L.id]=L,delete P[K(R)],R===0&&P.savedAttempt&&(P.attempt=P.savedAttempt,delete P.savedAttempt),J(),Z(R,`result`),Y()):(e.index++,J(),Q(),window.scrollTo(0,0)))}return g`<section class="panel">
    <div class="between">
      <strong>${e.review?`Повторение`:`Вопрос`} ${r} из ${i}</strong
      ><small
        >${jt(n)} ·
        ${R===T?`Официальные вопросы`:n.section}</small
      >
    </div>
    <progress max=${i} value=${e.index+Number(t.checked)}></progress>
    <h2>${n.text}</h2>
    ${kt(n)}
    ${n.ungraded?g`<p class="ungraded">Без оценки · Среди вариантов нет точного ответа. Попробуйте решить задание и откройте разбор.</p>`:n.alsoCorrect?g`<p>Подходят несколько ответов. Выберите один из них.</p>`:v}
    <div class="options">
      ${t.order.map((e,r)=>{let i=t.selected===e,a=t.checked&&et(n,e),o=t.checked&&!n.ungraded&&i&&!a;return g`<button
          class=${a?`right`:o?`wrong`:i?`selected`:``}
          ?disabled=${t.checked||n.ungraded}
          aria-pressed=${i}
          @click=${()=>{t.checked||(t.selected=e,J(),Q())}}
        >
          <b>${`АБВГДЕЖЗИКЛМ`[r]||r+1}</b
          ><span>${n.options.find(t=>t.id===e).text}</span>
          ${a?w(Ae):o?w(Ye):v}
        </button>`})}
    </div>
    ${t.checked?g`<section
            role="status"
            class="explain ${n.ungraded?`ungraded`:t.correct?`right`:`wrong`}"
          >
            <strong
              >${n.ungraded?`Разбор задания`:t.correct?`Верно!`:`Неверно`}</strong
            >
            ${n.ungraded||t.correct?v:g`<p>${n.alsoCorrect?`Допустимые ответы`:`Правильный ответ`} — ${Mt(n)}</p>`}
            <p>${n.explanation}</p>
            ${n.variant?g`<small>Тренировочное объяснение</small>`:v}
          </section>`:v}
    <div class="actions">
      ${t.checked?g`<button class="primary" @click=${o}>
              ${r===i?`Показать результат`:`Следующий вопрос`}
              ${w(S)}
            </button>`:g`<button
              class="primary"
              ?disabled=${!n.ungraded&&!t.selected}
              @click=${a}
            >
              ${n.ungraded?`Показать разбор`:`Проверить`}
              ${w(n.ungraded?ke:Ae)}
            </button>`}
    </div>
  </section>`}function en(e){return g`<p>
      Процент = число верных ответов / число оцениваемых вопросов × 100. Оценка
      определяется до округления. Шкала тренировочная.
    </p>
    <div class="grades">
      ${Xe.map(([t,n],r)=>g`<div class=${t===e?`earned`:v}><strong>${t}</strong><br />${r===Xe.length-1?`ниже `+Xe[r-1][1]:`от `+n}%</div>`)}
    </div>`}function tn(){return g`<section class="panel">
    ${L.source?g`<h3 class="source-title">${L.source}</h3>`:v}
    <div class="summary">
      <div class="score"><span>Оценка</span><b>${L.mark}</b></div>
      <div>
        <h2>${vt(L.percent)}%</h2>
        Верно — ${L.correct} из ${L.total} · Ошибок — ${L.wrong}
        ${L.ungraded?g`<small>Без оценки — ${L.ungraded}</small>`:v}
      </div>
    </div>
    <h3>Тренировочная шкала</h3>
    ${en(L.mark)}
    <div class="row">
      <button class="primary" @click=${()=>Z(R)}>
        ${R===T?`К вариантам`:`К тестам`} ${w(S)}
      </button>
      ${R===T?W().length?g`<button @click=${()=>$(!0,!0)}>Повторить ошибки</button>`:v:G().length?g`<button @click=${()=>Z(1)}>Повторить ошибки</button>`:v}
    </div>
  </section>`}function nn(e,t,n){return g`<div class="panel empty">
    <img class=${n} src=${`./`+n+`.svg`} alt="" />
    <h2>${e}</h2>
    <p>${t}</p>
    <button class="primary" @click=${()=>Z(0)}>
      ${w(Ee)} ${j.officialOnly?`К вариантам`:`К тестам`}
    </button>
  </div>`}function rn(e){return e.map(e=>{let t=wt.get(e);return t?g`<details>
          <summary>
            ${t.variant?`Официальные вопросы · `:``}${jt(t)}.
            ${t.text}
          </summary>
          ${kt(t)}
          <p>
            <strong>${Mt(t)}</strong>
          </p>
          ${t.explanation}
        </details>`:v})}function an(){let e=G();return e.length?g`<div class="panel">
    <h2>На повторении — ${E(e.length)}</h2>
    <p>
      Правильный ответ в этом режиме уберёт вопрос из очереди. История
      сохранится.
    </p>
    ${Kt()}
    <div class="row">
      ${U().length?g`<button class="primary" @click=${()=>$(!0)}>
              ${w(Ge)}
              ${!j.sharedBank&&W().length?`Основной тест`:`Повторить`}
              · ${E(Math.min(B,U().length))}
            </button>`:v}
      ${!j.sharedBank&&W().length?g`<button class="primary" @click=${()=>$(!0,!0)}>
              ${w(Ge)} Официальные вопросы ·
              ${Math.min(B,W().length)}
            </button>`:v}
    </div>
    <h3>Вопросы и объяснения</h3>
    ${rn(e.map(e=>e.id))}
  </div>`:nn(`Нет вопросов для повторения`,`Здесь появятся вопросы, на которые вы ответили неверно.`,`target`)}function on(){let e=Dt();return e.length?g`<div class="panel">
    ${e.map(e=>g`<article class="record">
          <div class="between">
            <div>
              <strong
                >${Nt(e)} ·
                ${E(e.total+(e.ungraded||0))}</strong
              >
              <small
                >${new Date(e.time).toLocaleString(`ru-RU`,{dateStyle:`medium`,timeStyle:`short`})}</small
              >
            </div>
            <div>
              Верно — ${e.correct} · Ошибок —
              ${e.wrong}${e.ungraded?g`<small>Без оценки — ${e.ungraded}</small>`:v}
            </div>
            <strong
              >${vt(e.percent)}% · оценка
              ${rt(e.correct,e.total).mark}</strong
            >
          </div>
          ${e.errors.length?g`<details>
                  <summary>Разобрать ошибки</summary>
                  ${rn(e.errors)}
                </details>`:v}
        </article>`)}
  </div>`:nn(`Пока нет завершённых тестов`,`Пройдите тест до конца, чтобы увидеть здесь свою оценку и ошибки.`,`clock`)}function sn(){let e=e=>e.toLowerCase().replaceAll(`ё`,`е`),t=N.topics.map((e,t)=>({...e,i:t})).filter(t=>e([t.title,t.example,t.formula,t.body].join(` `)).includes(e(V.trim())));return g`<section class="panel notes">
    <p>${N.intro}</p>
    <label class="search"
      >${w(Ke)}<input
        type="search"
        aria-label="Поиск по конспекту"
        placeholder="Поиск по конспекту"
        .value=${V}
        @input=${e=>{V=e.target.value,Q()}}
    /></label>
    <div class="reader">
      <aside>
        ${t.map(e=>g`<button @click=${()=>document.getElementById(`t`+e.i).scrollIntoView()}>${e.i+1}. ${e.title}</button>`)}
      </aside>
      <div>
        ${t.length?v:g`<p>Темы не найдены. Попробуйте другой запрос.</p>`}
        ${t.map(e=>g`<article id=${`t`+e.i}>
              <h2>${e.i+1}. ${e.title}</h2>
              <p>${e.body}</p>
              ${e.formula?g`<div class="formula">${e.formula}</div>`:v}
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
  </section>`}zt().catch(()=>ge(g`<p>Не удалось загрузить предметы. Проверьте подключение.</p>
      <button @click=${()=>location.reload()}>Повторить</button>`,ht));export{ot as n,st as t};