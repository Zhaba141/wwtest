const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/cloud-CvU_lg3P.js","assets/firestore-C2XgyL-3.js"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=globalThis,t=e=>e,n=e.trustedTypes,r=n?n.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,i=`$lit$`,a=`lit$${Math.random().toFixed(9).slice(2)}$`,o=`?`+a,s=`<${o}>`,c=document,l=()=>c.createComment(``),u=e=>e===null||typeof e!=`object`&&typeof e!=`function`,d=Array.isArray,f=e=>d(e)||typeof e?.[Symbol.iterator]==`function`,p=`[ 	
\f\r]`,m=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ee=/-->/g,te=/>/g,h=RegExp(`>|${p}(?:([^\\s"'>=/]+)(${p}*=${p}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),ne=/'/g,re=/"/g,ie=/^(?:script|style|textarea|title)$/i,g=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),_=Symbol.for(`lit-noChange`),v=Symbol.for(`lit-nothing`),ae=new WeakMap,y=c.createTreeWalker(c,129);function oe(e,t){if(!d(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return r===void 0?t:r.createHTML(t)}var se=(e,t)=>{let n=e.length-1,r=[],o,c=t===2?`<svg>`:t===3?`<math>`:``,l=m;for(let t=0;t<n;t++){let n=e[t],u,d,f=-1,p=0;for(;p<n.length&&(l.lastIndex=p,d=l.exec(n),d!==null);)p=l.lastIndex,l===m?d[1]===`!--`?l=ee:d[1]===void 0?d[2]===void 0?d[3]!==void 0&&(l=h):(ie.test(d[2])&&(o=RegExp(`</`+d[2],`g`)),l=h):l=te:l===h?d[0]===`>`?(l=o??m,f=-1):d[1]===void 0?f=-2:(f=l.lastIndex-d[2].length,u=d[1],l=d[3]===void 0?h:d[3]===`"`?re:ne):l===re||l===ne?l=h:l===ee||l===te?l=m:(l=h,o=void 0);let g=l===h&&e[t+1].startsWith(`/>`)?` `:``;c+=l===m?n+s:f>=0?(r.push(u),n.slice(0,f)+i+n.slice(f)+a+g):n+a+(f===-2?t:g)}return[oe(e,c+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},b=class e{constructor({strings:t,_$litType$:r},s){let c;this.parts=[];let u=0,d=0,f=t.length-1,p=this.parts,[m,ee]=se(t,r);if(this.el=e.createElement(m,s),y.currentNode=this.el.content,r===2||r===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(c=y.nextNode())!==null&&p.length<f;){if(c.nodeType===1){if(c.hasAttributes())for(let e of c.getAttributeNames())if(e.endsWith(i)){let t=ee[d++],n=c.getAttribute(e).split(a),r=/([.?@])?(.*)/.exec(t);p.push({type:1,index:u,name:r[2],strings:n,ctor:r[1]===`.`?le:r[1]===`?`?ue:r[1]===`@`?de:C}),c.removeAttribute(e)}else e.startsWith(a)&&(p.push({type:6,index:u}),c.removeAttribute(e));if(ie.test(c.tagName)){let e=c.textContent.split(a),t=e.length-1;if(t>0){c.textContent=n?n.emptyScript:``;for(let n=0;n<t;n++)c.append(e[n],l()),y.nextNode(),p.push({type:2,index:++u});c.append(e[t],l())}}}else if(c.nodeType===8){if(c.data===o)p.push({type:2,index:u});else{let e=-1;for(;(e=c.data.indexOf(a,e+1))!==-1;)p.push({type:7,index:u}),e+=a.length-1}}u++}}static createElement(e,t){let n=c.createElement(`template`);return n.innerHTML=e,n}};function x(e,t,n=e,r){if(t===_)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=u(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=x(e,i._$AS(e,t.values),i,r)),t}var ce=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??c).importNode(t,!0);y.currentNode=r;let i=y.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new S(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new fe(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=y.nextNode(),a++)}return y.currentNode=c,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},S=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=v,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=x(this,e,t),u(e)?e===v||e==null||e===``?(this._$AH!==v&&this._$AR(),this._$AH=v):e!==this._$AH&&e!==_&&this._(e):e._$litType$===void 0?e.nodeType===void 0?f(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==v&&u(this._$AH)?this._$AA.nextSibling.data=e:this.T(c.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=b.createElement(oe(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new ce(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=ae.get(e.strings);return t===void 0&&ae.set(e.strings,t=new b(e)),t}k(t){d(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(l()),this.O(l()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,n){for(this._$AP?.(!1,!0,n);e!==this._$AB;){let n=t(e).nextSibling;t(e).remove(),e=n}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},C=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=v,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=v}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=x(this,e,t,0),a=!u(e)||e!==this._$AH&&e!==_,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=x(this,r[n+o],t,o),s===_&&(s=this._$AH[o]),a||=!u(s)||s!==this._$AH[o],s===v?e=v:e!==v&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===v?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},le=class extends C{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===v?void 0:e}},ue=class extends C{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==v)}},de=class extends C{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=x(this,e,t,0)??v)===_)return;let n=this._$AH,r=e===v&&n!==v||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==v&&(n===v||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},fe=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){x(this,e)}};(0,e.litHtmlPolyfillSupport)?.(b,S),(e.litHtmlVersions??=[]).push(`3.3.3`);var pe=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new S(t.insertBefore(l(),e),e,void 0,n??{})}return i._$AI(e),i},me={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`},he=([e,t,n])=>{let r=document.createElementNS(`http://www.w3.org/2000/svg`,e);return Object.keys(t).forEach(e=>{r.setAttribute(e,String(t[e]))}),n?.length&&n.forEach(e=>{let t=he(e);r.appendChild(t)}),r},ge=(e,t={})=>he([`svg`,{...me,...t},e]),_e=[[`path`,{d:`m12 19-7-7 7-7`}],[`path`,{d:`M19 12H5`}]],w=[[`path`,{d:`M5 12h14`}],[`path`,{d:`m12 5 7 7-7 7`}]],ve=[[`path`,{d:`M7 7h10v10`}],[`path`,{d:`M7 17 17 7`}]],ye=[[`path`,{d:`M10 2v7.751a.25.25 0 0 0 .407.195l2.28-1.834a.5.5 0 0 1 .627 0l2.28 1.834A.25.25 0 0 0 16 9.751V2`}],[`path`,{d:`M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20`}]],be=[[`path`,{d:`M12 5v16`}],[`path`,{d:`M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z`}]],xe=[[`path`,{d:`M20 6 9 17l-5-5`}]],Se=[[`path`,{d:`m6 9 6 6 6-6`}]],Ce=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`m15 9-6 6`}],[`path`,{d:`m9 9 6 6`}]],we=[[`path`,{d:`m17 15-5.5 5.5L9 18`}],[`path`,{d:`M5.516 16.07A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 3.501 7.327`}]],Te=[[`path`,{d:`M10.94 5.274A7 7 0 0 1 15.71 10h1.79a4.5 4.5 0 0 1 4.222 6.057`}],[`path`,{d:`M18.796 18.81A4.5 4.5 0 0 1 17.5 19H9A7 7 0 0 1 5.79 5.78`}],[`path`,{d:`m2 2 20 20`}]],Ee=[[`path`,{d:`M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z`}],[`path`,{d:`M22 10v6`}],[`path`,{d:`M6 12.5V16a6 3 0 0 0 12 0v-3.5`}]],De=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M12 16v-4`}],[`path`,{d:`M12 8h.01`}]],Oe=[[`path`,{d:`M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z`}],[`path`,{d:`M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12`}],[`path`,{d:`M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17`}]],ke=[[`path`,{d:`M13 5h8`}],[`path`,{d:`M13 12h8`}],[`path`,{d:`M13 19h8`}],[`path`,{d:`m3 17 2 2 4-4`}],[`path`,{d:`m3 7 2 2 4-4`}]],Ae=[[`rect`,{width:`20`,height:`14`,x:`2`,y:`3`,rx:`2`}],[`line`,{x1:`8`,x2:`16`,y1:`21`,y2:`21`}],[`line`,{x1:`12`,x2:`12`,y1:`17`,y2:`21`}]],je=[[`rect`,{x:`14`,y:`3`,width:`5`,height:`18`,rx:`1`}],[`rect`,{x:`5`,y:`3`,width:`5`,height:`18`,rx:`1`}]],Me=[[`path`,{d:`M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8`}],[`path`,{d:`M21 3v5h-5`}],[`path`,{d:`M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16`}],[`path`,{d:`M8 16H3v5`}]],Ne=[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`}],[`path`,{d:`M3 3v5h5`}],[`path`,{d:`M12 7v5l4 2`}]],Pe=[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`}],[`path`,{d:`M3 3v5h5`}]],Fe=[[`path`,{d:`m21 21-4.34-4.34`}],[`circle`,{cx:`11`,cy:`11`,r:`8`}]],Ie=[[`circle`,{cx:`12`,cy:`8`,r:`5`}],[`path`,{d:`M20 21a8 8 0 0 0-16 0`}]],Le=[[`path`,{d:`M18 6 6 18`}],[`path`,{d:`m6 6 12 12`}]],T=[[`A`,90],[`B`,80],[`C`,70],[`D`,60],[`F`,0]];function Re(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}function ze(e,t,n=!1){if(!e.length)throw Error(`Нет доступных вопросов`);return{id:crypto.randomUUID(),review:n,index:0,items:Re(e).slice(0,t).map(e=>({id:e.id,order:Re(e.options.map(e=>e.id)),selected:null,checked:!1}))}}function Be(e,t){return e.checked||e.id!==t.id||!e.order.includes(e.selected)?!1:(e.correct=e.selected===t.correctId,e.checked=!0,!0)}function Ve(e,t){if(!Number.isInteger(t)||t<1||e<0||e>t)throw Error(`Некорректный результат`);let n=e/t*100,r=T.find(([,n])=>e*100>=n*t)[0];return{correct:e,total:t,wrong:t-e,percent:n,letter:r}}function He(e){if(e.items.some(e=>!e.checked))throw Error(`Тест ещё не закончен`);return{id:e.id,review:e.review,time:Date.now(),...Ve(e.items.filter(e=>e.correct).length,e.items.length),errors:e.items.filter(e=>!e.correct).map(e=>e.id)}}function Ue(e,t,n){if(!t.checked||t.correct&&!n)return;let r=Math.max(Date.now(),(e.mistakes[t.id]?.time||0)+1);e.mistakes[t.id]={time:r,active:!t.correct}}function We(e,t,n,r){let i=e[t][n];(!i||i.time<r.time)&&(e[t][n]=r)}var Ge={apiKey:`AIzaSyCT5j4otLzLSFaVciFyTpST-y7O7-oqez8`,authDomain:`wwtest-3bac6.firebaseapp.com`,projectId:`wwtest-3bac6`,storageBucket:`wwtest-3bac6.firebasestorage.app`,messagingSenderId:`357388169338`,appId:`1:357388169338:web:41329d8602f8b84af78bc3`},Ke=`modulepreload`,qe=function(e){return`/wwtest/`+e},Je={},Ye={},Xe=function(e){return e.pathname.endsWith(`.css`)},Ze=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Qe=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=qe(t,n);let r=s(t),i=Xe(r);return Ze(Je,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?Ye[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:Ke,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete Ye[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(Ye[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},$e=document.querySelector(`#app`),E=document.querySelector(`#popup`),D=(e,t=20)=>ge(e,{width:t,height:t,"stroke-width":2,"aria-hidden":!0}),et=[`Тесты`,`Ошибки`,`Конспект`,`История`],tt=[ke,Ce,be,Ne],nt=e=>e.toLocaleString(`ru-RU`,{maximumFractionDigits:2}),O=(e,t,n,r)=>e+` `+({one:t,few:n,many:r}[new Intl.PluralRules(`ru`).select(e)]||r),k=e=>O(e,`вопрос`,`вопроса`,`вопросов`),rt=e=>O(e,`тема`,`темы`,`тем`),it=`wwtest:v1:`,A={},j=!0;function M(e,t){try{return JSON.parse(localStorage.getItem(it+e))??A[e]??t}catch{return j=!1,A[e]??t}}function N(e,t){A[e]=t;try{localStorage.setItem(it+e,JSON.stringify(t))}catch{j=!1}}async function P(e){let t=await fetch(`/wwtest/data/`+e+`.json`);if(!t.ok)throw Error(e);return t.json()}var F,I,L,R,at,z,B,V,ot,st,H,U=0,W=`home`,G=25,K=``,q=`guest`,ct=()=>Object.values(z.history).sort((e,t)=>t.time-e.time),J=()=>L.filter(e=>z.mistakes[e.id]?.active),Y=()=>N(st,z),X=()=>{ot?.(),B&&(ot=V.connect(B.uid,I.id,z,()=>{Y(),$()},e=>{q=e,$()}))};function lt(){ot?.(),st=(B?.uid||`guest`)+`:`+I.id,z=M(st,{history:{},mistakes:{}}),q=B?`pending`:`guest`,G=M(`count`,25),W=z.attempt?`quiz`:`home`,U=0,K=``,X(),$()}function ut(e){E.close(),I=e,L=e.bank,R=e.notes,at=new Map(L.map(e=>[e.id,e])),N(`course`,e.id),lt()}async function dt(){let e=await P(`catalog`);if(F=(await Promise.allSettled(e.map(async e=>{let[t,n]=await Promise.all([P(e.id+`/questions`),P(e.id+`/notes`)]);if(!t.length||!n.topics.length)throw Error(`Нет данных`);return{...e,bank:t,notes:n}}))).filter(e=>e.status===`fulfilled`).map(e=>e.value),!F.length)throw Error(`Нет предметов`);if(ut(F.find(e=>e.id===M(`course`,``))||F[0]),Ge?.apiKey)try{V=await Qe(()=>import(`./cloud-CvU_lg3P.js`),__vite__mapDeps([0,1])),V.watchUser(e=>{if(e?.uid!==B?.uid&&(E.close(),B=e,lt(),B)){let e=`guest:`+I.id,t=M(e,{history:{},mistakes:{}});(t.attempt||Object.keys(t.history).length||Object.keys(t.mistakes).length)&&Z(`Перенести гостевой прогресс?`,g`<p>
                  История и ошибки по предмету «${I.title}» перейдут в
                  аккаунт. Если там уже начат тест, гостевая попытка останется
                  на устройстве.
                </p>
                <button
                  class="primary"
                  @click=${()=>{for(let e of[`history`,`mistakes`])for(let[n,r]of Object.entries(t[e]))We(z,e,n,r);!z.attempt&&t.attempt&&(z.attempt=t.attempt,delete t.attempt,W=`quiz`),Y(),j&&N(e,{history:{},mistakes:{},attempt:t.attempt||null}),E.close(),X(),$()}}
                >
                  Перенести
                </button>`)}})}catch{V=null}}window.addEventListener(`online`,X),window.addEventListener(`offline`,()=>{B&&(q=`offline`,$())});function Z(e,t){pe(g`<button
        class="close"
        aria-label="Закрыть"
        @click=${()=>E.close()}
      >
        ${D(Le)}
      </button>
      <h2>${e}</h2>
      ${t}`,E),E.open||E.showModal()}function ft(){Z(`Выберите предмет`,F.map(e=>g` <button
          class="subject"
          @click=${()=>e===I?E.close():ut(e)}
        >
          ${e.title} ${e===I?D(xe):v}
        </button>`))}async function pt(){if(B)Z(B.displayName||`Аккаунт Google`,g`<p>${B.email}</p>
        <p>${mt[q]}</p>
        <button class="primary" @click=${()=>V.logout()}>
          Выйти из аккаунта
        </button>`);else try{await V.login()}catch(e){if(e.code===`auth/popup-closed-by-user`)return;Z(`Вход недоступен`,g`<p>${e.code===`auth/popup-blocked`?`Разрешите всплывающие окна для входа через Google.`:e.code===`auth/unauthorized-domain`?`Этот домен ещё не добавлен в Firebase Authentication.`:`Проверьте подключение к сети и настройки входа Google в Firebase.`} Можно продолжать в гостевом режиме.</p>`)}}var mt={guest:`Прогресс на устройстве`,offline:`Без сети · на устройстве`,error:`На устройстве · сбой синхронизации`,pending:`Синхронизация…`,synced:`Синхронизировано`};function Q(e,t=`home`){U=e,W=t,K=``,$(),window.scrollTo(0,0)}function $(){let e=U===0&&W===`quiz`;pe(g` <header>
        <div class="wrap bar">
          <button class="brand" @click=${()=>Q(0)}>
            <img src="./logo.svg" alt="" />Зачёт
          </button>
          <nav aria-label="Разделы">
            ${et.map((e,t)=>g` <button
                  aria-current=${U===t?`page`:v}
                  @click=${()=>Q(t)}
                >
                  ${D(tt[t])}${e}${t===1&&J().length?g`<b>${J().length}</b>`:v}
                </button>`)}
          </nav>
          <button class="login" @click=${pt}>
            ${B?D(Ie):g`<img src="./google.svg" alt="" />`}
            ${B?`Аккаунт`:`Войти`}
          </button>
        </div>
      </header>
      <main class="wrap ${e||W===`result`?`narrow`:``}">
        <div class="top">
          ${e?g`<button class="subtle" @click=${()=>Q(0)}>
                  ${D(je,17)} Приостановить
                </button>`:g`<h1>
                  ${U?[``,`Работа над ошибками`,`Конспект`,`История`][U]:W===`result`?`Результаты теста`:`Подготовка к сессии`}
                  ${!U&&W===`home`?g`<svg class="rays" viewBox="0 0 38 36"><path d="M5 16 9 3m6 18L28 8m-7 22 13-3" stroke="#7654f5" stroke-width="4.5" stroke-linecap="round" /></svg>`:v}
                </h1>`}
          <button
            class="status"
            @click=${()=>Z(`Сохранение прогресса`,g` <p>
                    ${j?B?`Попытка хранится на этом устройстве. История и очередь ошибок синхронизируются через Cloud Firestore при доступном соединении.`:`Тест, история и ошибки сохраняются в этом браузере. Войдите через Google для синхронизации истории и ошибок между устройствами.`:`Браузер не разрешает запись. Локальные изменения могут исчезнуть после перезагрузки.`}
                  </p>
                  ${B?g`<button
                          class="primary"
                          @click=${()=>{E.close(),X()}}
                        >
                          Повторить синхронизацию
                        </button>`:v}`)}
          >
            ${D(q===`synced`?we:q===`error`||q===`offline`?Te:q===`pending`?Me:Ae,18)}${j?mt[q]:`Локальная запись недоступна`}
          </button>
        </div>
        ${U?g`<button class="course" @click=${ft}>${D(Ee)}${I.title} ${D(Se,16)}</button>`:v}
        ${U===1?wt():U===2?Et():U===3?Tt():e?yt():W===`result`?xt():_t()}
      </main>`,$e)}function ht(){return g`<div class="sizes">
    <strong>Количество вопросов</strong>
    <div role="group" aria-label="Количество вопросов">
      ${[25,50,100,150].map(e=>g` <button
            aria-pressed=${e===G}
            @click=${()=>{G=e,N(`count`,e),$()}}
          >
            ${e}
          </button>`)}
    </div>
  </div>`}function gt(e=!1){function t(){E.close(),z.attempt=ze(e?J():L,G,e),Y(),Q(0,`quiz`)}z.attempt?Z(`Начать новый тест?`,g`<p>
          Текущая попытка не попадёт в историю. Отмеченные ошибки сохранятся.
        </p>
        <div class="row">
          <button class="primary" @click=${t}>Начать заново</button>
          <button
            @click=${()=>{E.close(),Q(0,`quiz`)}}
          >
            Продолжить
          </button>
        </div>`):t()}function _t(){let e=z.attempt,t=J().length,n=ct();return g` <section class="hero">
      <img class="mascot" src="./mascot.svg" alt="" />
      <div class="details">
        <button class="picker" @click=${ft}>
          ${D(Ee,19)} Предмет ${D(Se,16)}
        </button>
        <h2>${I.title}</h2>
        <div class="meta">
          ${D(Oe,18)} ${k(L.length)}
          <span></span> ${D(ye,17)} ${rt(R.topics.length)}
        </div>
        ${e?g`<p>
                  ${e.review?`Повторение`:`Тест`} · Вопрос ${e.index+1} из
                  ${e.items.length}
                </p>
                <div class="row">
                  <button class="primary" @click=${()=>Q(0,`quiz`)}>
                    Продолжить тест ${D(w)}
                  </button>
                  <button
                    @click=${()=>Z(`Новый тест`,g`${vt()}<button class="primary" @click=${()=>gt()}>Начать тест</button>`)}
                  >
                    Новый тест
                  </button>
                </div>`:g`${ht()}<button
                  class="primary start"
                  @click=${()=>gt()}
                >
                  Начать тест ${D(w,23)}
                </button>`}
      </div>
    </section>
    <div class="shortcuts">
      ${[[`Работа над ошибками`,t?k(t)+` на повторение`:`Пока нет ошибок`,`target`],[`Конспект`,rt(R.topics.length)+` курса`,`book`],[`История`,n.length?O(n.length,`попытка`,`попытки`,`попыток`):`Пока нет попыток`,`clock`]].map(([e,t,n],r)=>g`<button class="shortcut" @click=${()=>Q(r+1)}>
            <img src=${`./`+n+`.svg`} alt="" />
            <div><strong>${e}</strong><small>${t}</small></div>
            ${D(ve,23)}
          </button>`)}
    </div>
    <button
      class="scale-link"
      @click=${()=>Z(`Тренировочная шкала`,bt())}
    >
      ${D(De,16)} Как считается оценка?
    </button>`}function vt(){return g`<label
    >Количество вопросов
    <select
      @change=${e=>{G=+e.target.value,N(`count`,G)}}
    >
      ${[25,50,100,150].map(e=>g`<option ?selected=${e===G}>${e}</option>`)}
    </select></label
  >`}function yt(){let e=z.attempt,t=e.items[e.index],n=at.get(t.id),r=e.index+1,i=e.items.length;function a(){Be(t,n)&&(Ue(z,t,e.review),Y(),$(),(!t.correct||e.review)&&X(),requestAnimationFrame(()=>document.querySelector(`.actions`)?.scrollIntoView({block:`nearest`})))}function o(){t.checked&&(r===i?(H=He(e),z.history[H.id]=H,delete z.attempt,Y(),Q(0,`result`),X()):(e.index++,Y(),$(),window.scrollTo(0,0)))}return g`<section class="panel">
    <div class="between">
      <strong>${e.review?`Повторение`:`Вопрос`} ${r} из ${i}</strong
      ><small>№ ${n.id} · ${n.section}</small>
    </div>
    <progress max=${i} value=${e.index+Number(t.checked)}></progress>
    <h2>${n.text}</h2>
    <div class="options">
      ${t.order.map((e,r)=>{let i=t.selected===e,a=t.checked&&e===n.correctId,o=t.checked&&i&&!a;return g`<button
          class=${a?`right`:o?`wrong`:i?`selected`:``}
          ?disabled=${t.checked}
          aria-pressed=${i}
          @click=${()=>{t.checked||(t.selected=e,Y(),$())}}
        >
          <b>${`АБВГДЕЖЗИКЛМ`[r]||r+1}</b
          ><span>${n.options.find(t=>t.id===e).text}</span>
          ${a?D(xe):o?D(Le):v}
        </button>`})}
    </div>
    ${t.checked?g`<section
            role="status"
            class="explain ${t.correct?`right`:`wrong`}"
          >
            <strong>${t.correct?`Верно!`:`Неверно`}</strong>
            ${t.correct?v:g`<p>Правильный ответ — ${n.options.find(e=>e.id===n.correctId).text}</p>`}
            <p>${n.explanation}</p>
          </section>`:v}
    <div class="actions">
      ${t.checked?g`<button class="primary" @click=${o}>
              ${r===i?`Показать результат`:`Следующий вопрос`}
              ${D(w)}
            </button>`:g`<button
              class="primary"
              ?disabled=${!t.selected}
              @click=${a}
            >
              Проверить ${D(xe)}
            </button>`}
    </div>
  </section>`}function bt(){return g`<p>
      Процент = число верных ответов / число вопросов × 100. Оценка определяется
      до округления. Шкала тренировочная.
    </p>
    <div class="grades">
      ${T.map(([e,t],n)=>g`<div><strong>${e}</strong><br />${n===T.length-1?`ниже `+T[n-1][1]:`от `+t}%</div>`)}
    </div>`}function xt(){return g`<section class="panel">
    <div class="summary">
      <b>${H.letter}</b>
      <div>
        <h2>${nt(H.percent)}%</h2>
        Верно — ${H.correct} из ${H.total} · Ошибок — ${H.wrong}
      </div>
    </div>
    <h3>Тренировочная шкала</h3>
    ${bt()}
    <div class="row">
      <button class="primary" @click=${()=>Q(0)}>
        К тестам ${D(w)}
      </button>
      ${J().length?g`<button @click=${()=>Q(1)}>Повторить ошибки</button>`:v}
    </div>
  </section>`}function St(e,t,n){return g`<div class="panel empty">
    <img src=${`./`+n+`.svg`} alt="" />
    <h2>${e}</h2>
    <p>${t}</p>
    <button class="primary" @click=${()=>Q(0)}>
      ${D(_e)} К тестам
    </button>
  </div>`}function Ct(e){return e.map(e=>{let t=at.get(e);return t?g`<details>
          <summary>№ ${e}. ${t.text}</summary>
          <p>
            <strong>${t.options.find(e=>e.id===t.correctId).text}</strong>
          </p>
          ${t.explanation}
        </details>`:v})}function wt(){let e=J();return e.length?g`<div class="panel">
    <h2>На повторении — ${k(e.length)}</h2>
    <p>
      Правильный ответ в этом режиме уберёт вопрос из очереди. История
      сохранится.
    </p>
    ${ht()}<button class="primary" @click=${()=>gt(!0)}>
      ${D(Pe)} Повторить · ${k(Math.min(G,e.length))}
    </button>
    <h3>Вопросы и объяснения</h3>
    ${Ct(e.map(e=>e.id))}
  </div>`:St(`Нет вопросов для повторения`,`Здесь появятся вопросы, на которые вы ответили неверно.`,`target`)}function Tt(){let e=ct();return e.length?g`<div class="panel">
    ${e.map(e=>g`<article class="record">
          <div class="between">
            <div>
              <strong
                >${e.review?`Повторение`:`Тест`} ·
                ${k(e.total)}</strong
              >
              <small
                >${new Date(e.time).toLocaleString(`ru-RU`,{dateStyle:`medium`,timeStyle:`short`})}</small
              >
            </div>
            <div>Верно — ${e.correct} · Ошибок — ${e.wrong}</div>
            <strong>${nt(e.percent)}% · ${e.letter}</strong>
          </div>
          ${e.errors.length?g`<details>
                  <summary>Разобрать ошибки</summary>
                  ${Ct(e.errors)}
                </details>`:v}
        </article>`)}
  </div>`:St(`Пока нет завершённых тестов`,`Пройдите тест до конца, чтобы увидеть здесь свою оценку и ошибки.`,`clock`)}function Et(){let e=e=>e.toLowerCase().replaceAll(`ё`,`е`),t=R.topics.map((e,t)=>({...e,i:t})).filter(t=>e([t.title,t.example,t.formula,t.body].join(` `)).includes(e(K.trim())));return g`<section class="panel notes">
    <p>${R.intro}</p>
    <label class="search"
      >${D(Fe)}<input
        type="search"
        aria-label="Поиск по конспекту"
        placeholder="Поиск по конспекту"
        .value=${K}
        @input=${e=>{K=e.target.value,$()}}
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
  </section>`}dt().catch(()=>pe(g`<p>Не удалось загрузить предметы. Проверьте подключение.</p>
      <button @click=${()=>location.reload()}>Повторить</button>`,$e));export{We as n,Ge as t};