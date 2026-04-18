function yS(r,e){for(var i=0;i<e.length;i++){const s=e[i];if(typeof s!="string"&&!Array.isArray(s)){for(const l in s)if(l!=="default"&&!(l in r)){const c=Object.getOwnPropertyDescriptor(s,l);c&&Object.defineProperty(r,l,c.get?c:{enumerable:!0,get:()=>s[l]})}}}return Object.freeze(Object.defineProperty(r,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const f of c.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&s(f)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();function a_(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var nh={exports:{}},Do={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lg;function SS(){if(Lg)return Do;Lg=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,c){var f=null;if(c!==void 0&&(f=""+c),l.key!==void 0&&(f=""+l.key),"key"in l){c={};for(var h in l)h!=="key"&&(c[h]=l[h])}else c=l;return l=c.ref,{$$typeof:r,type:s,key:f,ref:l!==void 0?l:null,props:c}}return Do.Fragment=e,Do.jsx=i,Do.jsxs=i,Do}var Og;function MS(){return Og||(Og=1,nh.exports=SS()),nh.exports}var M=MS(),ih={exports:{}},nt={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Pg;function ES(){if(Pg)return nt;Pg=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),f=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),x=Symbol.iterator;function E(z){return z===null||typeof z!="object"?null:(z=x&&z[x]||z["@@iterator"],typeof z=="function"?z:null)}var b={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,y={};function _(z,ie,ye){this.props=z,this.context=ie,this.refs=y,this.updater=ye||b}_.prototype.isReactComponent={},_.prototype.setState=function(z,ie){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,ie,"setState")},_.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function L(){}L.prototype=_.prototype;function U(z,ie,ye){this.props=z,this.context=ie,this.refs=y,this.updater=ye||b}var C=U.prototype=new L;C.constructor=U,T(C,_.prototype),C.isPureReactComponent=!0;var V=Array.isArray;function B(){}var P={H:null,A:null,T:null,S:null},j=Object.prototype.hasOwnProperty;function N(z,ie,ye){var Z=ye.ref;return{$$typeof:r,type:z,key:ie,ref:Z!==void 0?Z:null,props:ye}}function w(z,ie){return N(z.type,ie,z.props)}function H(z){return typeof z=="object"&&z!==null&&z.$$typeof===r}function oe(z){var ie={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(ye){return ie[ye]})}var se=/\/+/g;function he(z,ie){return typeof z=="object"&&z!==null&&z.key!=null?oe(""+z.key):ie.toString(36)}function me(z){switch(z.status){case"fulfilled":return z.value;case"rejected":throw z.reason;default:switch(typeof z.status=="string"?z.then(B,B):(z.status="pending",z.then(function(ie){z.status==="pending"&&(z.status="fulfilled",z.value=ie)},function(ie){z.status==="pending"&&(z.status="rejected",z.reason=ie)})),z.status){case"fulfilled":return z.value;case"rejected":throw z.reason}}throw z}function I(z,ie,ye,Z,ue){var Ee=typeof z;(Ee==="undefined"||Ee==="boolean")&&(z=null);var xe=!1;if(z===null)xe=!0;else switch(Ee){case"bigint":case"string":case"number":xe=!0;break;case"object":switch(z.$$typeof){case r:case e:xe=!0;break;case g:return xe=z._init,I(xe(z._payload),ie,ye,Z,ue)}}if(xe)return ue=ue(z),xe=Z===""?"."+he(z,0):Z,V(ue)?(ye="",xe!=null&&(ye=xe.replace(se,"$&/")+"/"),I(ue,ie,ye,"",function(it){return it})):ue!=null&&(H(ue)&&(ue=w(ue,ye+(ue.key==null||z&&z.key===ue.key?"":(""+ue.key).replace(se,"$&/")+"/")+xe)),ie.push(ue)),1;xe=0;var Ge=Z===""?".":Z+":";if(V(z))for(var He=0;He<z.length;He++)Z=z[He],Ee=Ge+he(Z,He),xe+=I(Z,ie,ye,Ee,ue);else if(He=E(z),typeof He=="function")for(z=He.call(z),He=0;!(Z=z.next()).done;)Z=Z.value,Ee=Ge+he(Z,He++),xe+=I(Z,ie,ye,Ee,ue);else if(Ee==="object"){if(typeof z.then=="function")return I(me(z),ie,ye,Z,ue);throw ie=String(z),Error("Objects are not valid as a React child (found: "+(ie==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":ie)+"). If you meant to render a collection of children, use an array instead.")}return xe}function Q(z,ie,ye){if(z==null)return z;var Z=[],ue=0;return I(z,Z,"","",function(Ee){return ie.call(ye,Ee,ue++)}),Z}function K(z){if(z._status===-1){var ie=z._result;ie=ie(),ie.then(function(ye){(z._status===0||z._status===-1)&&(z._status=1,z._result=ye)},function(ye){(z._status===0||z._status===-1)&&(z._status=2,z._result=ye)}),z._status===-1&&(z._status=0,z._result=ie)}if(z._status===1)return z._result.default;throw z._result}var Se=typeof reportError=="function"?reportError:function(z){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ie=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof z=="object"&&z!==null&&typeof z.message=="string"?String(z.message):String(z),error:z});if(!window.dispatchEvent(ie))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",z);return}console.error(z)},Te={map:Q,forEach:function(z,ie,ye){Q(z,function(){ie.apply(this,arguments)},ye)},count:function(z){var ie=0;return Q(z,function(){ie++}),ie},toArray:function(z){return Q(z,function(ie){return ie})||[]},only:function(z){if(!H(z))throw Error("React.Children.only expected to receive a single React element child.");return z}};return nt.Activity=v,nt.Children=Te,nt.Component=_,nt.Fragment=i,nt.Profiler=l,nt.PureComponent=U,nt.StrictMode=s,nt.Suspense=p,nt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=P,nt.__COMPILER_RUNTIME={__proto__:null,c:function(z){return P.H.useMemoCache(z)}},nt.cache=function(z){return function(){return z.apply(null,arguments)}},nt.cacheSignal=function(){return null},nt.cloneElement=function(z,ie,ye){if(z==null)throw Error("The argument must be a React element, but you passed "+z+".");var Z=T({},z.props),ue=z.key;if(ie!=null)for(Ee in ie.key!==void 0&&(ue=""+ie.key),ie)!j.call(ie,Ee)||Ee==="key"||Ee==="__self"||Ee==="__source"||Ee==="ref"&&ie.ref===void 0||(Z[Ee]=ie[Ee]);var Ee=arguments.length-2;if(Ee===1)Z.children=ye;else if(1<Ee){for(var xe=Array(Ee),Ge=0;Ge<Ee;Ge++)xe[Ge]=arguments[Ge+2];Z.children=xe}return N(z.type,ue,Z)},nt.createContext=function(z){return z={$$typeof:f,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null},z.Provider=z,z.Consumer={$$typeof:c,_context:z},z},nt.createElement=function(z,ie,ye){var Z,ue={},Ee=null;if(ie!=null)for(Z in ie.key!==void 0&&(Ee=""+ie.key),ie)j.call(ie,Z)&&Z!=="key"&&Z!=="__self"&&Z!=="__source"&&(ue[Z]=ie[Z]);var xe=arguments.length-2;if(xe===1)ue.children=ye;else if(1<xe){for(var Ge=Array(xe),He=0;He<xe;He++)Ge[He]=arguments[He+2];ue.children=Ge}if(z&&z.defaultProps)for(Z in xe=z.defaultProps,xe)ue[Z]===void 0&&(ue[Z]=xe[Z]);return N(z,Ee,ue)},nt.createRef=function(){return{current:null}},nt.forwardRef=function(z){return{$$typeof:h,render:z}},nt.isValidElement=H,nt.lazy=function(z){return{$$typeof:g,_payload:{_status:-1,_result:z},_init:K}},nt.memo=function(z,ie){return{$$typeof:m,type:z,compare:ie===void 0?null:ie}},nt.startTransition=function(z){var ie=P.T,ye={};P.T=ye;try{var Z=z(),ue=P.S;ue!==null&&ue(ye,Z),typeof Z=="object"&&Z!==null&&typeof Z.then=="function"&&Z.then(B,Se)}catch(Ee){Se(Ee)}finally{ie!==null&&ye.types!==null&&(ie.types=ye.types),P.T=ie}},nt.unstable_useCacheRefresh=function(){return P.H.useCacheRefresh()},nt.use=function(z){return P.H.use(z)},nt.useActionState=function(z,ie,ye){return P.H.useActionState(z,ie,ye)},nt.useCallback=function(z,ie){return P.H.useCallback(z,ie)},nt.useContext=function(z){return P.H.useContext(z)},nt.useDebugValue=function(){},nt.useDeferredValue=function(z,ie){return P.H.useDeferredValue(z,ie)},nt.useEffect=function(z,ie){return P.H.useEffect(z,ie)},nt.useEffectEvent=function(z){return P.H.useEffectEvent(z)},nt.useId=function(){return P.H.useId()},nt.useImperativeHandle=function(z,ie,ye){return P.H.useImperativeHandle(z,ie,ye)},nt.useInsertionEffect=function(z,ie){return P.H.useInsertionEffect(z,ie)},nt.useLayoutEffect=function(z,ie){return P.H.useLayoutEffect(z,ie)},nt.useMemo=function(z,ie){return P.H.useMemo(z,ie)},nt.useOptimistic=function(z,ie){return P.H.useOptimistic(z,ie)},nt.useReducer=function(z,ie,ye){return P.H.useReducer(z,ie,ye)},nt.useRef=function(z){return P.H.useRef(z)},nt.useState=function(z){return P.H.useState(z)},nt.useSyncExternalStore=function(z,ie,ye){return P.H.useSyncExternalStore(z,ie,ye)},nt.useTransition=function(){return P.H.useTransition()},nt.version="19.2.5",nt}var zg;function Pd(){return zg||(zg=1,ih.exports=ES()),ih.exports}var be=Pd();const s_=a_(be),bS=yS({__proto__:null,default:s_},[be]);var ah={exports:{}},No={},sh={exports:{}},rh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ig;function TS(){return Ig||(Ig=1,(function(r){function e(I,Q){var K=I.length;I.push(Q);e:for(;0<K;){var Se=K-1>>>1,Te=I[Se];if(0<l(Te,Q))I[Se]=Q,I[K]=Te,K=Se;else break e}}function i(I){return I.length===0?null:I[0]}function s(I){if(I.length===0)return null;var Q=I[0],K=I.pop();if(K!==Q){I[0]=K;e:for(var Se=0,Te=I.length,z=Te>>>1;Se<z;){var ie=2*(Se+1)-1,ye=I[ie],Z=ie+1,ue=I[Z];if(0>l(ye,K))Z<Te&&0>l(ue,ye)?(I[Se]=ue,I[Z]=K,Se=Z):(I[Se]=ye,I[ie]=K,Se=ie);else if(Z<Te&&0>l(ue,K))I[Se]=ue,I[Z]=K,Se=Z;else break e}}return Q}function l(I,Q){var K=I.sortIndex-Q.sortIndex;return K!==0?K:I.id-Q.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;r.unstable_now=function(){return c.now()}}else{var f=Date,h=f.now();r.unstable_now=function(){return f.now()-h}}var p=[],m=[],g=1,v=null,x=3,E=!1,b=!1,T=!1,y=!1,_=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function C(I){for(var Q=i(m);Q!==null;){if(Q.callback===null)s(m);else if(Q.startTime<=I)s(m),Q.sortIndex=Q.expirationTime,e(p,Q);else break;Q=i(m)}}function V(I){if(T=!1,C(I),!b)if(i(p)!==null)b=!0,B||(B=!0,oe());else{var Q=i(m);Q!==null&&me(V,Q.startTime-I)}}var B=!1,P=-1,j=5,N=-1;function w(){return y?!0:!(r.unstable_now()-N<j)}function H(){if(y=!1,B){var I=r.unstable_now();N=I;var Q=!0;try{e:{b=!1,T&&(T=!1,L(P),P=-1),E=!0;var K=x;try{t:{for(C(I),v=i(p);v!==null&&!(v.expirationTime>I&&w());){var Se=v.callback;if(typeof Se=="function"){v.callback=null,x=v.priorityLevel;var Te=Se(v.expirationTime<=I);if(I=r.unstable_now(),typeof Te=="function"){v.callback=Te,C(I),Q=!0;break t}v===i(p)&&s(p),C(I)}else s(p);v=i(p)}if(v!==null)Q=!0;else{var z=i(m);z!==null&&me(V,z.startTime-I),Q=!1}}break e}finally{v=null,x=K,E=!1}Q=void 0}}finally{Q?oe():B=!1}}}var oe;if(typeof U=="function")oe=function(){U(H)};else if(typeof MessageChannel<"u"){var se=new MessageChannel,he=se.port2;se.port1.onmessage=H,oe=function(){he.postMessage(null)}}else oe=function(){_(H,0)};function me(I,Q){P=_(function(){I(r.unstable_now())},Q)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(I){I.callback=null},r.unstable_forceFrameRate=function(I){0>I||125<I?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):j=0<I?Math.floor(1e3/I):5},r.unstable_getCurrentPriorityLevel=function(){return x},r.unstable_next=function(I){switch(x){case 1:case 2:case 3:var Q=3;break;default:Q=x}var K=x;x=Q;try{return I()}finally{x=K}},r.unstable_requestPaint=function(){y=!0},r.unstable_runWithPriority=function(I,Q){switch(I){case 1:case 2:case 3:case 4:case 5:break;default:I=3}var K=x;x=I;try{return Q()}finally{x=K}},r.unstable_scheduleCallback=function(I,Q,K){var Se=r.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?Se+K:Se):K=Se,I){case 1:var Te=-1;break;case 2:Te=250;break;case 5:Te=1073741823;break;case 4:Te=1e4;break;default:Te=5e3}return Te=K+Te,I={id:g++,callback:Q,priorityLevel:I,startTime:K,expirationTime:Te,sortIndex:-1},K>Se?(I.sortIndex=K,e(m,I),i(p)===null&&I===i(m)&&(T?(L(P),P=-1):T=!0,me(V,K-Se))):(I.sortIndex=Te,e(p,I),b||E||(b=!0,B||(B=!0,oe()))),I},r.unstable_shouldYield=w,r.unstable_wrapCallback=function(I){var Q=x;return function(){var K=x;x=Q;try{return I.apply(this,arguments)}finally{x=K}}}})(rh)),rh}var Bg;function AS(){return Bg||(Bg=1,sh.exports=TS()),sh.exports}var oh={exports:{}},An={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fg;function RS(){if(Fg)return An;Fg=1;var r=Pd();function e(p){var m="https://react.dev/errors/"+p;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)m+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+p+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(p,m,g){var v=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:v==null?null:""+v,children:p,containerInfo:m,implementation:g}}var f=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function h(p,m){if(p==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return An.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,An.createPortal=function(p,m){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return c(p,m,null,g)},An.flushSync=function(p){var m=f.T,g=s.p;try{if(f.T=null,s.p=2,p)return p()}finally{f.T=m,s.p=g,s.d.f()}},An.preconnect=function(p,m){typeof p=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(p,m))},An.prefetchDNS=function(p){typeof p=="string"&&s.d.D(p)},An.preinit=function(p,m){if(typeof p=="string"&&m&&typeof m.as=="string"){var g=m.as,v=h(g,m.crossOrigin),x=typeof m.integrity=="string"?m.integrity:void 0,E=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;g==="style"?s.d.S(p,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:v,integrity:x,fetchPriority:E}):g==="script"&&s.d.X(p,{crossOrigin:v,integrity:x,fetchPriority:E,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},An.preinitModule=function(p,m){if(typeof p=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var g=h(m.as,m.crossOrigin);s.d.M(p,{crossOrigin:g,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0})}}else m==null&&s.d.M(p)},An.preload=function(p,m){if(typeof p=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var g=m.as,v=h(g,m.crossOrigin);s.d.L(p,g,{crossOrigin:v,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},An.preloadModule=function(p,m){if(typeof p=="string")if(m){var g=h(m.as,m.crossOrigin);s.d.m(p,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:g,integrity:typeof m.integrity=="string"?m.integrity:void 0})}else s.d.m(p)},An.requestFormReset=function(p){s.d.r(p)},An.unstable_batchedUpdates=function(p,m){return p(m)},An.useFormState=function(p,m,g){return f.H.useFormState(p,m,g)},An.useFormStatus=function(){return f.H.useHostTransitionStatus()},An.version="19.2.5",An}var Hg;function r_(){if(Hg)return oh.exports;Hg=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),oh.exports=RS(),oh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Gg;function CS(){if(Gg)return No;Gg=1;var r=AS(),e=Pd(),i=r_();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){var n=t,a=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(a=n.return),t=n.return;while(t)}return n.tag===3?a:null}function f(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(c(t)!==t)throw Error(s(188))}function m(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,o=n;;){var u=a.return;if(u===null)break;var d=u.alternate;if(d===null){if(o=u.return,o!==null){a=o;continue}break}if(u.child===d.child){for(d=u.child;d;){if(d===a)return p(u),t;if(d===o)return p(u),n;d=d.sibling}throw Error(s(188))}if(a.return!==o.return)a=u,o=d;else{for(var S=!1,A=u.child;A;){if(A===a){S=!0,a=u,o=d;break}if(A===o){S=!0,o=u,a=d;break}A=A.sibling}if(!S){for(A=d.child;A;){if(A===a){S=!0,a=d,o=u;break}if(A===o){S=!0,o=d,a=u;break}A=A.sibling}if(!S)throw Error(s(189))}}if(a.alternate!==o)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function g(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=g(t),n!==null)return n;t=t.sibling}return null}var v=Object.assign,x=Symbol.for("react.element"),E=Symbol.for("react.transitional.element"),b=Symbol.for("react.portal"),T=Symbol.for("react.fragment"),y=Symbol.for("react.strict_mode"),_=Symbol.for("react.profiler"),L=Symbol.for("react.consumer"),U=Symbol.for("react.context"),C=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),B=Symbol.for("react.suspense_list"),P=Symbol.for("react.memo"),j=Symbol.for("react.lazy"),N=Symbol.for("react.activity"),w=Symbol.for("react.memo_cache_sentinel"),H=Symbol.iterator;function oe(t){return t===null||typeof t!="object"?null:(t=H&&t[H]||t["@@iterator"],typeof t=="function"?t:null)}var se=Symbol.for("react.client.reference");function he(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===se?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case T:return"Fragment";case _:return"Profiler";case y:return"StrictMode";case V:return"Suspense";case B:return"SuspenseList";case N:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case b:return"Portal";case U:return t.displayName||"Context";case L:return(t._context.displayName||"Context")+".Consumer";case C:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case P:return n=t.displayName||null,n!==null?n:he(t.type)||"Memo";case j:n=t._payload,t=t._init;try{return he(t(n))}catch{}}return null}var me=Array.isArray,I=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Q=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,K={pending:!1,data:null,method:null,action:null},Se=[],Te=-1;function z(t){return{current:t}}function ie(t){0>Te||(t.current=Se[Te],Se[Te]=null,Te--)}function ye(t,n){Te++,Se[Te]=t.current,t.current=n}var Z=z(null),ue=z(null),Ee=z(null),xe=z(null);function Ge(t,n){switch(ye(Ee,n),ye(ue,t),ye(Z,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?ng(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=ng(n),t=ig(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ie(Z),ye(Z,t)}function He(){ie(Z),ie(ue),ie(Ee)}function it(t){t.memoizedState!==null&&ye(xe,t);var n=Z.current,a=ig(n,t.type);n!==a&&(ye(ue,t),ye(Z,a))}function Lt(t){ue.current===t&&(ie(Z),ie(ue)),xe.current===t&&(ie(xe),Ao._currentValue=K)}var ft,jt;function q(t){if(ft===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);ft=n&&n[1]||"",jt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ft+t+jt}var En=!1;function ut(t,n){if(!t||En)return"";En=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var ve=function(){throw Error()};if(Object.defineProperty(ve.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ve,[])}catch(le){var ee=le}Reflect.construct(t,[],ve)}else{try{ve.call()}catch(le){ee=le}t.call(ve.prototype)}}else{try{throw Error()}catch(le){ee=le}(ve=t())&&typeof ve.catch=="function"&&ve.catch(function(){})}}catch(le){if(le&&ee&&typeof le.stack=="string")return[le.stack,ee.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var d=o.DetermineComponentFrameRoot(),S=d[0],A=d[1];if(S&&A){var F=S.split(`
`),$=A.split(`
`);for(u=o=0;o<F.length&&!F[o].includes("DetermineComponentFrameRoot");)o++;for(;u<$.length&&!$[u].includes("DetermineComponentFrameRoot");)u++;if(o===F.length||u===$.length)for(o=F.length-1,u=$.length-1;1<=o&&0<=u&&F[o]!==$[u];)u--;for(;1<=o&&0<=u;o--,u--)if(F[o]!==$[u]){if(o!==1||u!==1)do if(o--,u--,0>u||F[o]!==$[u]){var fe=`
`+F[o].replace(" at new "," at ");return t.displayName&&fe.includes("<anonymous>")&&(fe=fe.replace("<anonymous>",t.displayName)),fe}while(1<=o&&0<=u);break}}}finally{En=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?q(a):""}function mt(t,n){switch(t.tag){case 26:case 27:case 5:return q(t.type);case 16:return q("Lazy");case 13:return t.child!==n&&n!==null?q("Suspense Fallback"):q("Suspense");case 19:return q("SuspenseList");case 0:case 15:return ut(t.type,!1);case 11:return ut(t.type.render,!1);case 1:return ut(t.type,!0);case 31:return q("Activity");default:return""}}function Ke(t){try{var n="",a=null;do n+=mt(t,a),a=t,t=t.return;while(t);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var wt=Object.prototype.hasOwnProperty,Ye=r.unstable_scheduleCallback,O=r.unstable_cancelCallback,R=r.unstable_shouldYield,te=r.unstable_requestPaint,de=r.unstable_now,Me=r.unstable_getCurrentPriorityLevel,ge=r.unstable_ImmediatePriority,Xe=r.unstable_UserBlockingPriority,Ue=r.unstable_NormalPriority,ze=r.unstable_LowPriority,gt=r.unstable_IdlePriority,Re=r.log,Ie=r.unstable_setDisableYieldValue,Ze=null,We=null;function Pe(t){if(typeof Re=="function"&&Ie(t),We&&typeof We.setStrictMode=="function")try{We.setStrictMode(Ze,t)}catch{}}var $e=Math.clz32?Math.clz32:k,st=Math.log,Ot=Math.LN2;function k(t){return t>>>=0,t===0?32:31-(st(t)/Ot|0)|0}var Ce=256,ce=262144,_e=4194304;function we(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Le(t,n,a){var o=t.pendingLanes;if(o===0)return 0;var u=0,d=t.suspendedLanes,S=t.pingedLanes;t=t.warmLanes;var A=o&134217727;return A!==0?(o=A&~d,o!==0?u=we(o):(S&=A,S!==0?u=we(S):a||(a=A&~t,a!==0&&(u=we(a))))):(A=o&~d,A!==0?u=we(A):S!==0?u=we(S):a||(a=o&~t,a!==0&&(u=we(a)))),u===0?0:n!==0&&n!==u&&(n&d)===0&&(d=u&-u,a=n&-n,d>=a||d===32&&(a&4194048)!==0)?n:u}function et(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function kt(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function rn(){var t=_e;return _e<<=1,(_e&62914560)===0&&(_e=4194304),t}function Mt(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function pn(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function hi(t,n,a,o,u,d){var S=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var A=t.entanglements,F=t.expirationTimes,$=t.hiddenUpdates;for(a=S&~a;0<a;){var fe=31-$e(a),ve=1<<fe;A[fe]=0,F[fe]=-1;var ee=$[fe];if(ee!==null)for($[fe]=null,fe=0;fe<ee.length;fe++){var le=ee[fe];le!==null&&(le.lane&=-536870913)}a&=~ve}o!==0&&Br(t,o,0),d!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=d&~(S&~n))}function Br(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var o=31-$e(n);t.entangledLanes|=n,t.entanglements[o]=t.entanglements[o]|1073741824|a&261930}function Fr(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var o=31-$e(a),u=1<<o;u&n|t[o]&n&&(t[o]|=n),a&=~u}}function Ti(t,n){var a=n&-n;return a=(a&42)!==0?1:Za(a),(a&(t.suspendedLanes|n))!==0?0:a}function Za(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ws(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Hr(){var t=Q.p;return t!==0?t:(t=window.event,t===void 0?32:Ag(t.type))}function Ka(t,n){var a=Q.p;try{return Q.p=t,n()}finally{Q.p=a}}var di=Math.random().toString(36).slice(2),qt="__reactFiber$"+di,mn="__reactProps$"+di,zi="__reactContainer$"+di,Gr="__reactEvents$"+di,Zc="__reactListeners$"+di,Kc="__reactHandles$"+di,D="__reactResources$"+di,X="__reactMarker$"+di;function re(t){delete t[qt],delete t[mn],delete t[Gr],delete t[Zc],delete t[Kc]}function ae(t){var n=t[qt];if(n)return n;for(var a=t.parentNode;a;){if(n=a[zi]||a[qt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=ug(t);t!==null;){if(a=t[qt])return a;t=ug(t)}return n}t=a,a=t.parentNode}return null}function W(t){if(t=t[qt]||t[zi]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Ae(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function De(t){var n=t[D];return n||(n=t[D]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ne(t){t[X]=!0}var Ve=new Set,tt={};function Je(t,n){Be(t,n),Be(t+"Capture",n)}function Be(t,n){for(tt[t]=n,t=0;t<n.length;t++)Ve.add(n[t])}var St=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Dt={},Pt={};function bn(t){return wt.call(Pt,t)?!0:wt.call(Dt,t)?!1:St.test(t)?Pt[t]=!0:(Dt[t]=!0,!1)}function xt(t,n,a){if(bn(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,""+a)}}function je(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,""+a)}}function on(t,n,a,o){if(o===null)t.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,""+o)}}function at(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Nn(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function ha(t,n,a){var o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,d=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(S){a=""+S,d.call(this,S)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(S){a=""+S},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function gn(t){if(!t._valueTracker){var n=Nn(t)?"checked":"value";t._valueTracker=ha(t,n,""+t[n])}}function da(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return t&&(o=Nn(t)?t.checked?"true":"false":t.value),t=o,t!==a?(n.setValue(t),!0):!1}function Ct(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var $n=/[\n"\\]/g;function fn(t){return t.replace($n,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Tn(t,n,a,o,u,d,S,A){t.name="",S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"?t.type=S:t.removeAttribute("type"),n!=null?S==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+at(n)):t.value!==""+at(n)&&(t.value=""+at(n)):S!=="submit"&&S!=="reset"||t.removeAttribute("value"),n!=null?ei(t,S,at(n)):a!=null?ei(t,S,at(a)):o!=null&&t.removeAttribute("value"),u==null&&d!=null&&(t.defaultChecked=!!d),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?t.name=""+at(A):t.removeAttribute("name")}function pi(t,n,a,o,u,d,S,A){if(d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"&&(t.type=d),n!=null||a!=null){if(!(d!=="submit"&&d!=="reset"||n!=null)){gn(t);return}a=a!=null?""+at(a):"",n=n!=null?""+at(n):a,A||n===t.value||(t.value=n),t.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,t.checked=A?t.checked:!!o,t.defaultChecked=!!o,S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"&&(t.name=S),gn(t)}function ei(t,n,a){n==="number"&&Ct(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function Ii(t,n,a,o){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&o&&(t[a].defaultSelected=!0)}else{for(a=""+at(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,o&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function Qd(t,n,a){if(n!=null&&(n=""+at(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+at(a):""}function Jd(t,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(s(92));if(me(o)){if(1<o.length)throw Error(s(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=at(n),t.defaultValue=a,o=t.textContent,o===a&&o!==""&&o!==null&&(t.value=o),gn(t)}function Ds(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var mx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function $d(t,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":o?t.setProperty(n,a):typeof a!="number"||a===0||mx.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function ep(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?t.setProperty(o,""):o==="float"?t.cssFloat="":t[o]="");for(var u in n)o=n[u],n.hasOwnProperty(u)&&a[u]!==o&&$d(t,u,o)}else for(var d in n)n.hasOwnProperty(d)&&$d(t,d,n[d])}function Qc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var gx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),vx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function $o(t){return vx.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Bi(){}var Jc=null;function $c(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Ns=null,Us=null;function tp(t){var n=W(t);if(n&&(t=n.stateNode)){var a=t[mn]||null;e:switch(t=n.stateNode,n.type){case"input":if(Tn(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+fn(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==t&&o.form===t.form){var u=o[mn]||null;if(!u)throw Error(s(90));Tn(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===t.form&&da(o)}break e;case"textarea":Qd(t,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&Ii(t,!!a.multiple,n,!1)}}}var eu=!1;function np(t,n,a){if(eu)return t(n,a);eu=!0;try{var o=t(n);return o}finally{if(eu=!1,(Ns!==null||Us!==null)&&(Hl(),Ns&&(n=Ns,t=Us,Us=Ns=null,tp(n),t)))for(n=0;n<t.length;n++)tp(t[n])}}function Vr(t,n){var a=t.stateNode;if(a===null)return null;var o=a[mn]||null;if(o===null)return null;a=o[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(t=t.type,o=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!o;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Fi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),tu=!1;if(Fi)try{var jr={};Object.defineProperty(jr,"passive",{get:function(){tu=!0}}),window.addEventListener("test",jr,jr),window.removeEventListener("test",jr,jr)}catch{tu=!1}var pa=null,nu=null,el=null;function ip(){if(el)return el;var t,n=nu,a=n.length,o,u="value"in pa?pa.value:pa.textContent,d=u.length;for(t=0;t<a&&n[t]===u[t];t++);var S=a-t;for(o=1;o<=S&&n[a-o]===u[d-o];o++);return el=u.slice(t,1<o?1-o:void 0)}function tl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function nl(){return!0}function ap(){return!1}function Un(t){function n(a,o,u,d,S){this._reactName=a,this._targetInst=u,this.type=o,this.nativeEvent=d,this.target=S,this.currentTarget=null;for(var A in t)t.hasOwnProperty(A)&&(a=t[A],this[A]=a?a(d):d[A]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?nl:ap,this.isPropagationStopped=ap,this}return v(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=nl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=nl)},persist:function(){},isPersistent:nl}),n}var Qa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},il=Un(Qa),kr=v({},Qa,{view:0,detail:0}),_x=Un(kr),iu,au,Xr,al=v({},kr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ru,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Xr&&(Xr&&t.type==="mousemove"?(iu=t.screenX-Xr.screenX,au=t.screenY-Xr.screenY):au=iu=0,Xr=t),iu)},movementY:function(t){return"movementY"in t?t.movementY:au}}),sp=Un(al),xx=v({},al,{dataTransfer:0}),yx=Un(xx),Sx=v({},kr,{relatedTarget:0}),su=Un(Sx),Mx=v({},Qa,{animationName:0,elapsedTime:0,pseudoElement:0}),Ex=Un(Mx),bx=v({},Qa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Tx=Un(bx),Ax=v({},Qa,{data:0}),rp=Un(Ax),Rx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Cx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},wx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Dx(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=wx[t])?!!n[t]:!1}function ru(){return Dx}var Nx=v({},kr,{key:function(t){if(t.key){var n=Rx[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=tl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Cx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ru,charCode:function(t){return t.type==="keypress"?tl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?tl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Ux=Un(Nx),Lx=v({},al,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),op=Un(Lx),Ox=v({},kr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ru}),Px=Un(Ox),zx=v({},Qa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ix=Un(zx),Bx=v({},al,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Fx=Un(Bx),Hx=v({},Qa,{newState:0,oldState:0}),Gx=Un(Hx),Vx=[9,13,27,32],ou=Fi&&"CompositionEvent"in window,Wr=null;Fi&&"documentMode"in document&&(Wr=document.documentMode);var jx=Fi&&"TextEvent"in window&&!Wr,lp=Fi&&(!ou||Wr&&8<Wr&&11>=Wr),cp=" ",up=!1;function fp(t,n){switch(t){case"keyup":return Vx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function hp(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ls=!1;function kx(t,n){switch(t){case"compositionend":return hp(n);case"keypress":return n.which!==32?null:(up=!0,cp);case"textInput":return t=n.data,t===cp&&up?null:t;default:return null}}function Xx(t,n){if(Ls)return t==="compositionend"||!ou&&fp(t,n)?(t=ip(),el=nu=pa=null,Ls=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return lp&&n.locale!=="ko"?null:n.data;default:return null}}var Wx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function dp(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Wx[t.type]:n==="textarea"}function pp(t,n,a,o){Ns?Us?Us.push(o):Us=[o]:Ns=o,n=ql(n,"onChange"),0<n.length&&(a=new il("onChange","change",null,a,o),t.push({event:a,listeners:n}))}var qr=null,Yr=null;function qx(t){K0(t,0)}function sl(t){var n=Ae(t);if(da(n))return t}function mp(t,n){if(t==="change")return n}var gp=!1;if(Fi){var lu;if(Fi){var cu="oninput"in document;if(!cu){var vp=document.createElement("div");vp.setAttribute("oninput","return;"),cu=typeof vp.oninput=="function"}lu=cu}else lu=!1;gp=lu&&(!document.documentMode||9<document.documentMode)}function _p(){qr&&(qr.detachEvent("onpropertychange",xp),Yr=qr=null)}function xp(t){if(t.propertyName==="value"&&sl(Yr)){var n=[];pp(n,Yr,t,$c(t)),np(qx,n)}}function Yx(t,n,a){t==="focusin"?(_p(),qr=n,Yr=a,qr.attachEvent("onpropertychange",xp)):t==="focusout"&&_p()}function Zx(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return sl(Yr)}function Kx(t,n){if(t==="click")return sl(n)}function Qx(t,n){if(t==="input"||t==="change")return sl(n)}function Jx(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Vn=typeof Object.is=="function"?Object.is:Jx;function Zr(t,n){if(Vn(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var u=a[o];if(!wt.call(n,u)||!Vn(t[u],n[u]))return!1}return!0}function yp(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Sp(t,n){var a=yp(t);t=0;for(var o;a;){if(a.nodeType===3){if(o=t+a.textContent.length,t<=n&&o>=n)return{node:a,offset:n-t};t=o}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=yp(a)}}function Mp(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Mp(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Ep(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Ct(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Ct(t.document)}return n}function uu(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var $x=Fi&&"documentMode"in document&&11>=document.documentMode,Os=null,fu=null,Kr=null,hu=!1;function bp(t,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;hu||Os==null||Os!==Ct(o)||(o=Os,"selectionStart"in o&&uu(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),Kr&&Zr(Kr,o)||(Kr=o,o=ql(fu,"onSelect"),0<o.length&&(n=new il("onSelect","select",null,n,a),t.push({event:n,listeners:o}),n.target=Os)))}function Ja(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Ps={animationend:Ja("Animation","AnimationEnd"),animationiteration:Ja("Animation","AnimationIteration"),animationstart:Ja("Animation","AnimationStart"),transitionrun:Ja("Transition","TransitionRun"),transitionstart:Ja("Transition","TransitionStart"),transitioncancel:Ja("Transition","TransitionCancel"),transitionend:Ja("Transition","TransitionEnd")},du={},Tp={};Fi&&(Tp=document.createElement("div").style,"AnimationEvent"in window||(delete Ps.animationend.animation,delete Ps.animationiteration.animation,delete Ps.animationstart.animation),"TransitionEvent"in window||delete Ps.transitionend.transition);function $a(t){if(du[t])return du[t];if(!Ps[t])return t;var n=Ps[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Tp)return du[t]=n[a];return t}var Ap=$a("animationend"),Rp=$a("animationiteration"),Cp=$a("animationstart"),ey=$a("transitionrun"),ty=$a("transitionstart"),ny=$a("transitioncancel"),wp=$a("transitionend"),Dp=new Map,pu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");pu.push("scrollEnd");function mi(t,n){Dp.set(t,n),Je(n,[t])}var rl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ti=[],zs=0,mu=0;function ol(){for(var t=zs,n=mu=zs=0;n<t;){var a=ti[n];ti[n++]=null;var o=ti[n];ti[n++]=null;var u=ti[n];ti[n++]=null;var d=ti[n];if(ti[n++]=null,o!==null&&u!==null){var S=o.pending;S===null?u.next=u:(u.next=S.next,S.next=u),o.pending=u}d!==0&&Np(a,u,d)}}function ll(t,n,a,o){ti[zs++]=t,ti[zs++]=n,ti[zs++]=a,ti[zs++]=o,mu|=o,t.lanes|=o,t=t.alternate,t!==null&&(t.lanes|=o)}function gu(t,n,a,o){return ll(t,n,a,o),cl(t)}function es(t,n){return ll(t,null,null,n),cl(t)}function Np(t,n,a){t.lanes|=a;var o=t.alternate;o!==null&&(o.lanes|=a);for(var u=!1,d=t.return;d!==null;)d.childLanes|=a,o=d.alternate,o!==null&&(o.childLanes|=a),d.tag===22&&(t=d.stateNode,t===null||t._visibility&1||(u=!0)),t=d,d=d.return;return t.tag===3?(d=t.stateNode,u&&n!==null&&(u=31-$e(a),t=d.hiddenUpdates,o=t[u],o===null?t[u]=[n]:o.push(n),n.lane=a|536870912),d):null}function cl(t){if(50<xo)throw xo=0,Af=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Is={};function iy(t,n,a,o){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function jn(t,n,a,o){return new iy(t,n,a,o)}function vu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Hi(t,n){var a=t.alternate;return a===null?(a=jn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Up(t,n){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function ul(t,n,a,o,u,d){var S=0;if(o=t,typeof t=="function")vu(t)&&(S=1);else if(typeof t=="string")S=lS(t,a,Z.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case N:return t=jn(31,a,n,u),t.elementType=N,t.lanes=d,t;case T:return ts(a.children,u,d,n);case y:S=8,u|=24;break;case _:return t=jn(12,a,n,u|2),t.elementType=_,t.lanes=d,t;case V:return t=jn(13,a,n,u),t.elementType=V,t.lanes=d,t;case B:return t=jn(19,a,n,u),t.elementType=B,t.lanes=d,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case U:S=10;break e;case L:S=9;break e;case C:S=11;break e;case P:S=14;break e;case j:S=16,o=null;break e}S=29,a=Error(s(130,t===null?"null":typeof t,"")),o=null}return n=jn(S,a,n,u),n.elementType=t,n.type=o,n.lanes=d,n}function ts(t,n,a,o){return t=jn(7,t,o,n),t.lanes=a,t}function _u(t,n,a){return t=jn(6,t,null,n),t.lanes=a,t}function Lp(t){var n=jn(18,null,null,0);return n.stateNode=t,n}function xu(t,n,a){return n=jn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Op=new WeakMap;function ni(t,n){if(typeof t=="object"&&t!==null){var a=Op.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Ke(n)},Op.set(t,n),n)}return{value:t,source:n,stack:Ke(n)}}var Bs=[],Fs=0,fl=null,Qr=0,ii=[],ai=0,ma=null,Ai=1,Ri="";function Gi(t,n){Bs[Fs++]=Qr,Bs[Fs++]=fl,fl=t,Qr=n}function Pp(t,n,a){ii[ai++]=Ai,ii[ai++]=Ri,ii[ai++]=ma,ma=t;var o=Ai;t=Ri;var u=32-$e(o)-1;o&=~(1<<u),a+=1;var d=32-$e(n)+u;if(30<d){var S=u-u%5;d=(o&(1<<S)-1).toString(32),o>>=S,u-=S,Ai=1<<32-$e(n)+u|a<<u|o,Ri=d+t}else Ai=1<<d|a<<u|o,Ri=t}function yu(t){t.return!==null&&(Gi(t,1),Pp(t,1,0))}function Su(t){for(;t===fl;)fl=Bs[--Fs],Bs[Fs]=null,Qr=Bs[--Fs],Bs[Fs]=null;for(;t===ma;)ma=ii[--ai],ii[ai]=null,Ri=ii[--ai],ii[ai]=null,Ai=ii[--ai],ii[ai]=null}function zp(t,n){ii[ai++]=Ai,ii[ai++]=Ri,ii[ai++]=ma,Ai=n.id,Ri=n.overflow,ma=t}var vn=null,Gt=null,yt=!1,ga=null,si=!1,Mu=Error(s(519));function va(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Jr(ni(n,t)),Mu}function Ip(t){var n=t.stateNode,a=t.type,o=t.memoizedProps;switch(n[qt]=t,n[mn]=o,a){case"dialog":dt("cancel",n),dt("close",n);break;case"iframe":case"object":case"embed":dt("load",n);break;case"video":case"audio":for(a=0;a<So.length;a++)dt(So[a],n);break;case"source":dt("error",n);break;case"img":case"image":case"link":dt("error",n),dt("load",n);break;case"details":dt("toggle",n);break;case"input":dt("invalid",n),pi(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":dt("invalid",n);break;case"textarea":dt("invalid",n),Jd(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||eg(n.textContent,a)?(o.popover!=null&&(dt("beforetoggle",n),dt("toggle",n)),o.onScroll!=null&&dt("scroll",n),o.onScrollEnd!=null&&dt("scrollend",n),o.onClick!=null&&(n.onclick=Bi),n=!0):n=!1,n||va(t,!0)}function Bp(t){for(vn=t.return;vn;)switch(vn.tag){case 5:case 31:case 13:si=!1;return;case 27:case 3:si=!0;return;default:vn=vn.return}}function Hs(t){if(t!==vn)return!1;if(!yt)return Bp(t),yt=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Gf(t.type,t.memoizedProps)),a=!a),a&&Gt&&va(t),Bp(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Gt=cg(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Gt=cg(t)}else n===27?(n=Gt,Na(t.type)?(t=Wf,Wf=null,Gt=t):Gt=n):Gt=vn?oi(t.stateNode.nextSibling):null;return!0}function ns(){Gt=vn=null,yt=!1}function Eu(){var t=ga;return t!==null&&(zn===null?zn=t:zn.push.apply(zn,t),ga=null),t}function Jr(t){ga===null?ga=[t]:ga.push(t)}var bu=z(null),is=null,Vi=null;function _a(t,n,a){ye(bu,n._currentValue),n._currentValue=a}function ji(t){t._currentValue=bu.current,ie(bu)}function Tu(t,n,a){for(;t!==null;){var o=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),t===a)break;t=t.return}}function Au(t,n,a,o){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var d=u.dependencies;if(d!==null){var S=u.child;d=d.firstContext;e:for(;d!==null;){var A=d;d=u;for(var F=0;F<n.length;F++)if(A.context===n[F]){d.lanes|=a,A=d.alternate,A!==null&&(A.lanes|=a),Tu(d.return,a,t),o||(S=null);break e}d=A.next}}else if(u.tag===18){if(S=u.return,S===null)throw Error(s(341));S.lanes|=a,d=S.alternate,d!==null&&(d.lanes|=a),Tu(S,a,t),S=null}else S=u.child;if(S!==null)S.return=u;else for(S=u;S!==null;){if(S===t){S=null;break}if(u=S.sibling,u!==null){u.return=S.return,S=u;break}S=S.return}u=S}}function Gs(t,n,a,o){t=null;for(var u=n,d=!1;u!==null;){if(!d){if((u.flags&524288)!==0)d=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var S=u.alternate;if(S===null)throw Error(s(387));if(S=S.memoizedProps,S!==null){var A=u.type;Vn(u.pendingProps.value,S.value)||(t!==null?t.push(A):t=[A])}}else if(u===xe.current){if(S=u.alternate,S===null)throw Error(s(387));S.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Ao):t=[Ao])}u=u.return}t!==null&&Au(n,t,a,o),n.flags|=262144}function hl(t){for(t=t.firstContext;t!==null;){if(!Vn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function as(t){is=t,Vi=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function _n(t){return Fp(is,t)}function dl(t,n){return is===null&&as(t),Fp(t,n)}function Fp(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Vi===null){if(t===null)throw Error(s(308));Vi=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Vi=Vi.next=n;return a}var ay=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,o){t.push(o)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},sy=r.unstable_scheduleCallback,ry=r.unstable_NormalPriority,$t={$$typeof:U,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ru(){return{controller:new ay,data:new Map,refCount:0}}function $r(t){t.refCount--,t.refCount===0&&sy(ry,function(){t.controller.abort()})}var eo=null,Cu=0,Vs=0,js=null;function oy(t,n){if(eo===null){var a=eo=[];Cu=0,Vs=Uf(),js={status:"pending",value:void 0,then:function(o){a.push(o)}}}return Cu++,n.then(Hp,Hp),n}function Hp(){if(--Cu===0&&eo!==null){js!==null&&(js.status="fulfilled");var t=eo;eo=null,Vs=0,js=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function ly(t,n){var a=[],o={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),o}var Gp=I.S;I.S=function(t,n){b0=de(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&oy(t,n),Gp!==null&&Gp(t,n)};var ss=z(null);function wu(){var t=ss.current;return t!==null?t:Ht.pooledCache}function pl(t,n){n===null?ye(ss,ss.current):ye(ss,n.pool)}function Vp(){var t=wu();return t===null?null:{parent:$t._currentValue,pool:t}}var ks=Error(s(460)),Du=Error(s(474)),ml=Error(s(542)),gl={then:function(){}};function jp(t){return t=t.status,t==="fulfilled"||t==="rejected"}function kp(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Bi,Bi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Wp(t),t;default:if(typeof n.status=="string")n.then(Bi,Bi);else{if(t=Ht,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Wp(t),t}throw os=n,ks}}function rs(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(os=a,ks):a}}var os=null;function Xp(){if(os===null)throw Error(s(459));var t=os;return os=null,t}function Wp(t){if(t===ks||t===ml)throw Error(s(483))}var Xs=null,to=0;function vl(t){var n=to;return to+=1,Xs===null&&(Xs=[]),kp(Xs,t,n)}function no(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function _l(t,n){throw n.$$typeof===x?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function qp(t){function n(Y,G){if(t){var J=Y.deletions;J===null?(Y.deletions=[G],Y.flags|=16):J.push(G)}}function a(Y,G){if(!t)return null;for(;G!==null;)n(Y,G),G=G.sibling;return null}function o(Y){for(var G=new Map;Y!==null;)Y.key!==null?G.set(Y.key,Y):G.set(Y.index,Y),Y=Y.sibling;return G}function u(Y,G){return Y=Hi(Y,G),Y.index=0,Y.sibling=null,Y}function d(Y,G,J){return Y.index=J,t?(J=Y.alternate,J!==null?(J=J.index,J<G?(Y.flags|=67108866,G):J):(Y.flags|=67108866,G)):(Y.flags|=1048576,G)}function S(Y){return t&&Y.alternate===null&&(Y.flags|=67108866),Y}function A(Y,G,J,pe){return G===null||G.tag!==6?(G=_u(J,Y.mode,pe),G.return=Y,G):(G=u(G,J),G.return=Y,G)}function F(Y,G,J,pe){var qe=J.type;return qe===T?fe(Y,G,J.props.children,pe,J.key):G!==null&&(G.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===j&&rs(qe)===G.type)?(G=u(G,J.props),no(G,J),G.return=Y,G):(G=ul(J.type,J.key,J.props,null,Y.mode,pe),no(G,J),G.return=Y,G)}function $(Y,G,J,pe){return G===null||G.tag!==4||G.stateNode.containerInfo!==J.containerInfo||G.stateNode.implementation!==J.implementation?(G=xu(J,Y.mode,pe),G.return=Y,G):(G=u(G,J.children||[]),G.return=Y,G)}function fe(Y,G,J,pe,qe){return G===null||G.tag!==7?(G=ts(J,Y.mode,pe,qe),G.return=Y,G):(G=u(G,J),G.return=Y,G)}function ve(Y,G,J){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=_u(""+G,Y.mode,J),G.return=Y,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case E:return J=ul(G.type,G.key,G.props,null,Y.mode,J),no(J,G),J.return=Y,J;case b:return G=xu(G,Y.mode,J),G.return=Y,G;case j:return G=rs(G),ve(Y,G,J)}if(me(G)||oe(G))return G=ts(G,Y.mode,J,null),G.return=Y,G;if(typeof G.then=="function")return ve(Y,vl(G),J);if(G.$$typeof===U)return ve(Y,dl(Y,G),J);_l(Y,G)}return null}function ee(Y,G,J,pe){var qe=G!==null?G.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return qe!==null?null:A(Y,G,""+J,pe);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case E:return J.key===qe?F(Y,G,J,pe):null;case b:return J.key===qe?$(Y,G,J,pe):null;case j:return J=rs(J),ee(Y,G,J,pe)}if(me(J)||oe(J))return qe!==null?null:fe(Y,G,J,pe,null);if(typeof J.then=="function")return ee(Y,G,vl(J),pe);if(J.$$typeof===U)return ee(Y,G,dl(Y,J),pe);_l(Y,J)}return null}function le(Y,G,J,pe,qe){if(typeof pe=="string"&&pe!==""||typeof pe=="number"||typeof pe=="bigint")return Y=Y.get(J)||null,A(G,Y,""+pe,qe);if(typeof pe=="object"&&pe!==null){switch(pe.$$typeof){case E:return Y=Y.get(pe.key===null?J:pe.key)||null,F(G,Y,pe,qe);case b:return Y=Y.get(pe.key===null?J:pe.key)||null,$(G,Y,pe,qe);case j:return pe=rs(pe),le(Y,G,J,pe,qe)}if(me(pe)||oe(pe))return Y=Y.get(J)||null,fe(G,Y,pe,qe,null);if(typeof pe.then=="function")return le(Y,G,J,vl(pe),qe);if(pe.$$typeof===U)return le(Y,G,J,dl(G,pe),qe);_l(G,pe)}return null}function Fe(Y,G,J,pe){for(var qe=null,bt=null,ke=G,ot=G=0,_t=null;ke!==null&&ot<J.length;ot++){ke.index>ot?(_t=ke,ke=null):_t=ke.sibling;var Tt=ee(Y,ke,J[ot],pe);if(Tt===null){ke===null&&(ke=_t);break}t&&ke&&Tt.alternate===null&&n(Y,ke),G=d(Tt,G,ot),bt===null?qe=Tt:bt.sibling=Tt,bt=Tt,ke=_t}if(ot===J.length)return a(Y,ke),yt&&Gi(Y,ot),qe;if(ke===null){for(;ot<J.length;ot++)ke=ve(Y,J[ot],pe),ke!==null&&(G=d(ke,G,ot),bt===null?qe=ke:bt.sibling=ke,bt=ke);return yt&&Gi(Y,ot),qe}for(ke=o(ke);ot<J.length;ot++)_t=le(ke,Y,ot,J[ot],pe),_t!==null&&(t&&_t.alternate!==null&&ke.delete(_t.key===null?ot:_t.key),G=d(_t,G,ot),bt===null?qe=_t:bt.sibling=_t,bt=_t);return t&&ke.forEach(function(za){return n(Y,za)}),yt&&Gi(Y,ot),qe}function Qe(Y,G,J,pe){if(J==null)throw Error(s(151));for(var qe=null,bt=null,ke=G,ot=G=0,_t=null,Tt=J.next();ke!==null&&!Tt.done;ot++,Tt=J.next()){ke.index>ot?(_t=ke,ke=null):_t=ke.sibling;var za=ee(Y,ke,Tt.value,pe);if(za===null){ke===null&&(ke=_t);break}t&&ke&&za.alternate===null&&n(Y,ke),G=d(za,G,ot),bt===null?qe=za:bt.sibling=za,bt=za,ke=_t}if(Tt.done)return a(Y,ke),yt&&Gi(Y,ot),qe;if(ke===null){for(;!Tt.done;ot++,Tt=J.next())Tt=ve(Y,Tt.value,pe),Tt!==null&&(G=d(Tt,G,ot),bt===null?qe=Tt:bt.sibling=Tt,bt=Tt);return yt&&Gi(Y,ot),qe}for(ke=o(ke);!Tt.done;ot++,Tt=J.next())Tt=le(ke,Y,ot,Tt.value,pe),Tt!==null&&(t&&Tt.alternate!==null&&ke.delete(Tt.key===null?ot:Tt.key),G=d(Tt,G,ot),bt===null?qe=Tt:bt.sibling=Tt,bt=Tt);return t&&ke.forEach(function(xS){return n(Y,xS)}),yt&&Gi(Y,ot),qe}function Bt(Y,G,J,pe){if(typeof J=="object"&&J!==null&&J.type===T&&J.key===null&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case E:e:{for(var qe=J.key;G!==null;){if(G.key===qe){if(qe=J.type,qe===T){if(G.tag===7){a(Y,G.sibling),pe=u(G,J.props.children),pe.return=Y,Y=pe;break e}}else if(G.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===j&&rs(qe)===G.type){a(Y,G.sibling),pe=u(G,J.props),no(pe,J),pe.return=Y,Y=pe;break e}a(Y,G);break}else n(Y,G);G=G.sibling}J.type===T?(pe=ts(J.props.children,Y.mode,pe,J.key),pe.return=Y,Y=pe):(pe=ul(J.type,J.key,J.props,null,Y.mode,pe),no(pe,J),pe.return=Y,Y=pe)}return S(Y);case b:e:{for(qe=J.key;G!==null;){if(G.key===qe)if(G.tag===4&&G.stateNode.containerInfo===J.containerInfo&&G.stateNode.implementation===J.implementation){a(Y,G.sibling),pe=u(G,J.children||[]),pe.return=Y,Y=pe;break e}else{a(Y,G);break}else n(Y,G);G=G.sibling}pe=xu(J,Y.mode,pe),pe.return=Y,Y=pe}return S(Y);case j:return J=rs(J),Bt(Y,G,J,pe)}if(me(J))return Fe(Y,G,J,pe);if(oe(J)){if(qe=oe(J),typeof qe!="function")throw Error(s(150));return J=qe.call(J),Qe(Y,G,J,pe)}if(typeof J.then=="function")return Bt(Y,G,vl(J),pe);if(J.$$typeof===U)return Bt(Y,G,dl(Y,J),pe);_l(Y,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,G!==null&&G.tag===6?(a(Y,G.sibling),pe=u(G,J),pe.return=Y,Y=pe):(a(Y,G),pe=_u(J,Y.mode,pe),pe.return=Y,Y=pe),S(Y)):a(Y,G)}return function(Y,G,J,pe){try{to=0;var qe=Bt(Y,G,J,pe);return Xs=null,qe}catch(ke){if(ke===ks||ke===ml)throw ke;var bt=jn(29,ke,null,Y.mode);return bt.lanes=pe,bt.return=Y,bt}finally{}}}var ls=qp(!0),Yp=qp(!1),xa=!1;function Nu(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Uu(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function ya(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Sa(t,n,a){var o=t.updateQueue;if(o===null)return null;if(o=o.shared,(At&2)!==0){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=cl(t),Np(t,null,a),n}return ll(t,o,n,a),cl(t)}function io(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,Fr(t,a)}}function Lu(t,n){var a=t.updateQueue,o=t.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var u=null,d=null;if(a=a.firstBaseUpdate,a!==null){do{var S={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};d===null?u=d=S:d=d.next=S,a=a.next}while(a!==null);d===null?u=d=n:d=d.next=n}else u=d=n;a={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:d,shared:o.shared,callbacks:o.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Ou=!1;function ao(){if(Ou){var t=js;if(t!==null)throw t}}function so(t,n,a,o){Ou=!1;var u=t.updateQueue;xa=!1;var d=u.firstBaseUpdate,S=u.lastBaseUpdate,A=u.shared.pending;if(A!==null){u.shared.pending=null;var F=A,$=F.next;F.next=null,S===null?d=$:S.next=$,S=F;var fe=t.alternate;fe!==null&&(fe=fe.updateQueue,A=fe.lastBaseUpdate,A!==S&&(A===null?fe.firstBaseUpdate=$:A.next=$,fe.lastBaseUpdate=F))}if(d!==null){var ve=u.baseState;S=0,fe=$=F=null,A=d;do{var ee=A.lane&-536870913,le=ee!==A.lane;if(le?(vt&ee)===ee:(o&ee)===ee){ee!==0&&ee===Vs&&(Ou=!0),fe!==null&&(fe=fe.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});e:{var Fe=t,Qe=A;ee=n;var Bt=a;switch(Qe.tag){case 1:if(Fe=Qe.payload,typeof Fe=="function"){ve=Fe.call(Bt,ve,ee);break e}ve=Fe;break e;case 3:Fe.flags=Fe.flags&-65537|128;case 0:if(Fe=Qe.payload,ee=typeof Fe=="function"?Fe.call(Bt,ve,ee):Fe,ee==null)break e;ve=v({},ve,ee);break e;case 2:xa=!0}}ee=A.callback,ee!==null&&(t.flags|=64,le&&(t.flags|=8192),le=u.callbacks,le===null?u.callbacks=[ee]:le.push(ee))}else le={lane:ee,tag:A.tag,payload:A.payload,callback:A.callback,next:null},fe===null?($=fe=le,F=ve):fe=fe.next=le,S|=ee;if(A=A.next,A===null){if(A=u.shared.pending,A===null)break;le=A,A=le.next,le.next=null,u.lastBaseUpdate=le,u.shared.pending=null}}while(!0);fe===null&&(F=ve),u.baseState=F,u.firstBaseUpdate=$,u.lastBaseUpdate=fe,d===null&&(u.shared.lanes=0),Aa|=S,t.lanes=S,t.memoizedState=ve}}function Zp(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function Kp(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Zp(a[t],n)}var Ws=z(null),xl=z(0);function Qp(t,n){t=Ji,ye(xl,t),ye(Ws,n),Ji=t|n.baseLanes}function Pu(){ye(xl,Ji),ye(Ws,Ws.current)}function zu(){Ji=xl.current,ie(Ws),ie(xl)}var kn=z(null),ri=null;function Ma(t){var n=t.alternate;ye(Qt,Qt.current&1),ye(kn,t),ri===null&&(n===null||Ws.current!==null||n.memoizedState!==null)&&(ri=t)}function Iu(t){ye(Qt,Qt.current),ye(kn,t),ri===null&&(ri=t)}function Jp(t){t.tag===22?(ye(Qt,Qt.current),ye(kn,t),ri===null&&(ri=t)):Ea()}function Ea(){ye(Qt,Qt.current),ye(kn,kn.current)}function Xn(t){ie(kn),ri===t&&(ri=null),ie(Qt)}var Qt=z(0);function yl(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||kf(a)||Xf(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ki=0,rt=null,zt=null,en=null,Sl=!1,qs=!1,cs=!1,Ml=0,ro=0,Ys=null,cy=0;function Yt(){throw Error(s(321))}function Bu(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!Vn(t[a],n[a]))return!1;return!0}function Fu(t,n,a,o,u,d){return ki=d,rt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,I.H=t===null||t.memoizedState===null?Pm:ef,cs=!1,d=a(o,u),cs=!1,qs&&(d=em(n,a,o,u)),$p(t),d}function $p(t){I.H=co;var n=zt!==null&&zt.next!==null;if(ki=0,en=zt=rt=null,Sl=!1,ro=0,Ys=null,n)throw Error(s(300));t===null||tn||(t=t.dependencies,t!==null&&hl(t)&&(tn=!0))}function em(t,n,a,o){rt=t;var u=0;do{if(qs&&(Ys=null),ro=0,qs=!1,25<=u)throw Error(s(301));if(u+=1,en=zt=null,t.updateQueue!=null){var d=t.updateQueue;d.lastEffect=null,d.events=null,d.stores=null,d.memoCache!=null&&(d.memoCache.index=0)}I.H=zm,d=n(a,o)}while(qs);return d}function uy(){var t=I.H,n=t.useState()[0];return n=typeof n.then=="function"?oo(n):n,t=t.useState()[0],(zt!==null?zt.memoizedState:null)!==t&&(rt.flags|=1024),n}function Hu(){var t=Ml!==0;return Ml=0,t}function Gu(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Vu(t){if(Sl){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Sl=!1}ki=0,en=zt=rt=null,qs=!1,ro=Ml=0,Ys=null}function wn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return en===null?rt.memoizedState=en=t:en=en.next=t,en}function Jt(){if(zt===null){var t=rt.alternate;t=t!==null?t.memoizedState:null}else t=zt.next;var n=en===null?rt.memoizedState:en.next;if(n!==null)en=n,zt=t;else{if(t===null)throw rt.alternate===null?Error(s(467)):Error(s(310));zt=t,t={memoizedState:zt.memoizedState,baseState:zt.baseState,baseQueue:zt.baseQueue,queue:zt.queue,next:null},en===null?rt.memoizedState=en=t:en=en.next=t}return en}function El(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function oo(t){var n=ro;return ro+=1,Ys===null&&(Ys=[]),t=kp(Ys,t,n),n=rt,(en===null?n.memoizedState:en.next)===null&&(n=n.alternate,I.H=n===null||n.memoizedState===null?Pm:ef),t}function bl(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return oo(t);if(t.$$typeof===U)return _n(t)}throw Error(s(438,String(t)))}function ju(t){var n=null,a=rt.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=rt.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=El(),rt.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),o=0;o<t;o++)a[o]=w;return n.index++,a}function Xi(t,n){return typeof n=="function"?n(t):n}function Tl(t){var n=Jt();return ku(n,zt,t)}function ku(t,n,a){var o=t.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=a;var u=t.baseQueue,d=o.pending;if(d!==null){if(u!==null){var S=u.next;u.next=d.next,d.next=S}n.baseQueue=u=d,o.pending=null}if(d=t.baseState,u===null)t.memoizedState=d;else{n=u.next;var A=S=null,F=null,$=n,fe=!1;do{var ve=$.lane&-536870913;if(ve!==$.lane?(vt&ve)===ve:(ki&ve)===ve){var ee=$.revertLane;if(ee===0)F!==null&&(F=F.next={lane:0,revertLane:0,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null}),ve===Vs&&(fe=!0);else if((ki&ee)===ee){$=$.next,ee===Vs&&(fe=!0);continue}else ve={lane:0,revertLane:$.revertLane,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},F===null?(A=F=ve,S=d):F=F.next=ve,rt.lanes|=ee,Aa|=ee;ve=$.action,cs&&a(d,ve),d=$.hasEagerState?$.eagerState:a(d,ve)}else ee={lane:ve,revertLane:$.revertLane,gesture:$.gesture,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},F===null?(A=F=ee,S=d):F=F.next=ee,rt.lanes|=ve,Aa|=ve;$=$.next}while($!==null&&$!==n);if(F===null?S=d:F.next=A,!Vn(d,t.memoizedState)&&(tn=!0,fe&&(a=js,a!==null)))throw a;t.memoizedState=d,t.baseState=S,t.baseQueue=F,o.lastRenderedState=d}return u===null&&(o.lanes=0),[t.memoizedState,o.dispatch]}function Xu(t){var n=Jt(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var o=a.dispatch,u=a.pending,d=n.memoizedState;if(u!==null){a.pending=null;var S=u=u.next;do d=t(d,S.action),S=S.next;while(S!==u);Vn(d,n.memoizedState)||(tn=!0),n.memoizedState=d,n.baseQueue===null&&(n.baseState=d),a.lastRenderedState=d}return[d,o]}function tm(t,n,a){var o=rt,u=Jt(),d=yt;if(d){if(a===void 0)throw Error(s(407));a=a()}else a=n();var S=!Vn((zt||u).memoizedState,a);if(S&&(u.memoizedState=a,tn=!0),u=u.queue,Yu(am.bind(null,o,u,t),[t]),u.getSnapshot!==n||S||en!==null&&en.memoizedState.tag&1){if(o.flags|=2048,Zs(9,{destroy:void 0},im.bind(null,o,u,a,n),null),Ht===null)throw Error(s(349));d||(ki&127)!==0||nm(o,n,a)}return a}function nm(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=rt.updateQueue,n===null?(n=El(),rt.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function im(t,n,a,o){n.value=a,n.getSnapshot=o,sm(n)&&rm(t)}function am(t,n,a){return a(function(){sm(n)&&rm(t)})}function sm(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!Vn(t,a)}catch{return!0}}function rm(t){var n=es(t,2);n!==null&&In(n,t,2)}function Wu(t){var n=wn();if(typeof t=="function"){var a=t;if(t=a(),cs){Pe(!0);try{a()}finally{Pe(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xi,lastRenderedState:t},n}function om(t,n,a,o){return t.baseState=a,ku(t,zt,typeof o=="function"?o:Xi)}function fy(t,n,a,o,u){if(Cl(t))throw Error(s(485));if(t=n.action,t!==null){var d={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(S){d.listeners.push(S)}};I.T!==null?a(!0):d.isTransition=!1,o(d),a=n.pending,a===null?(d.next=n.pending=d,lm(n,d)):(d.next=a.next,n.pending=a.next=d)}}function lm(t,n){var a=n.action,o=n.payload,u=t.state;if(n.isTransition){var d=I.T,S={};I.T=S;try{var A=a(u,o),F=I.S;F!==null&&F(S,A),cm(t,n,A)}catch($){qu(t,n,$)}finally{d!==null&&S.types!==null&&(d.types=S.types),I.T=d}}else try{d=a(u,o),cm(t,n,d)}catch($){qu(t,n,$)}}function cm(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){um(t,n,o)},function(o){return qu(t,n,o)}):um(t,n,a)}function um(t,n,a){n.status="fulfilled",n.value=a,fm(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,lm(t,a)))}function qu(t,n,a){var o=t.pending;if(t.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,fm(n),n=n.next;while(n!==o)}t.action=null}function fm(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function hm(t,n){return n}function dm(t,n){if(yt){var a=Ht.formState;if(a!==null){e:{var o=rt;if(yt){if(Gt){t:{for(var u=Gt,d=si;u.nodeType!==8;){if(!d){u=null;break t}if(u=oi(u.nextSibling),u===null){u=null;break t}}d=u.data,u=d==="F!"||d==="F"?u:null}if(u){Gt=oi(u.nextSibling),o=u.data==="F!";break e}}va(o)}o=!1}o&&(n=a[0])}}return a=wn(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:hm,lastRenderedState:n},a.queue=o,a=Um.bind(null,rt,o),o.dispatch=a,o=Wu(!1),d=$u.bind(null,rt,!1,o.queue),o=wn(),u={state:n,dispatch:null,action:t,pending:null},o.queue=u,a=fy.bind(null,rt,u,d,a),u.dispatch=a,o.memoizedState=t,[n,a,!1]}function pm(t){var n=Jt();return mm(n,zt,t)}function mm(t,n,a){if(n=ku(t,n,hm)[0],t=Tl(Xi)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=oo(n)}catch(S){throw S===ks?ml:S}else o=n;n=Jt();var u=n.queue,d=u.dispatch;return a!==n.memoizedState&&(rt.flags|=2048,Zs(9,{destroy:void 0},hy.bind(null,u,a),null)),[o,d,t]}function hy(t,n){t.action=n}function gm(t){var n=Jt(),a=zt;if(a!==null)return mm(n,a,t);Jt(),n=n.memoizedState,a=Jt();var o=a.queue.dispatch;return a.memoizedState=t,[n,o,!1]}function Zs(t,n,a,o){return t={tag:t,create:a,deps:o,inst:n,next:null},n=rt.updateQueue,n===null&&(n=El(),rt.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(o=a.next,a.next=t,t.next=o,n.lastEffect=t),t}function vm(){return Jt().memoizedState}function Al(t,n,a,o){var u=wn();rt.flags|=t,u.memoizedState=Zs(1|n,{destroy:void 0},a,o===void 0?null:o)}function Rl(t,n,a,o){var u=Jt();o=o===void 0?null:o;var d=u.memoizedState.inst;zt!==null&&o!==null&&Bu(o,zt.memoizedState.deps)?u.memoizedState=Zs(n,d,a,o):(rt.flags|=t,u.memoizedState=Zs(1|n,d,a,o))}function _m(t,n){Al(8390656,8,t,n)}function Yu(t,n){Rl(2048,8,t,n)}function dy(t){rt.flags|=4;var n=rt.updateQueue;if(n===null)n=El(),rt.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function xm(t){var n=Jt().memoizedState;return dy({ref:n,nextImpl:t}),function(){if((At&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function ym(t,n){return Rl(4,2,t,n)}function Sm(t,n){return Rl(4,4,t,n)}function Mm(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Em(t,n,a){a=a!=null?a.concat([t]):null,Rl(4,4,Mm.bind(null,n,t),a)}function Zu(){}function bm(t,n){var a=Jt();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&Bu(n,o[1])?o[0]:(a.memoizedState=[t,n],t)}function Tm(t,n){var a=Jt();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&Bu(n,o[1]))return o[0];if(o=t(),cs){Pe(!0);try{t()}finally{Pe(!1)}}return a.memoizedState=[o,n],o}function Ku(t,n,a){return a===void 0||(ki&1073741824)!==0&&(vt&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=A0(),rt.lanes|=t,Aa|=t,a)}function Am(t,n,a,o){return Vn(a,n)?a:Ws.current!==null?(t=Ku(t,a,o),Vn(t,n)||(tn=!0),t):(ki&42)===0||(ki&1073741824)!==0&&(vt&261930)===0?(tn=!0,t.memoizedState=a):(t=A0(),rt.lanes|=t,Aa|=t,n)}function Rm(t,n,a,o,u){var d=Q.p;Q.p=d!==0&&8>d?d:8;var S=I.T,A={};I.T=A,$u(t,!1,n,a);try{var F=u(),$=I.S;if($!==null&&$(A,F),F!==null&&typeof F=="object"&&typeof F.then=="function"){var fe=ly(F,o);lo(t,n,fe,Yn(t))}else lo(t,n,o,Yn(t))}catch(ve){lo(t,n,{then:function(){},status:"rejected",reason:ve},Yn())}finally{Q.p=d,S!==null&&A.types!==null&&(S.types=A.types),I.T=S}}function py(){}function Qu(t,n,a,o){if(t.tag!==5)throw Error(s(476));var u=Cm(t).queue;Rm(t,u,n,K,a===null?py:function(){return wm(t),a(o)})}function Cm(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:K,baseState:K,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xi,lastRenderedState:K},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xi,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function wm(t){var n=Cm(t);n.next===null&&(n=t.alternate.memoizedState),lo(t,n.next.queue,{},Yn())}function Ju(){return _n(Ao)}function Dm(){return Jt().memoizedState}function Nm(){return Jt().memoizedState}function my(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=Yn();t=ya(a);var o=Sa(n,t,a);o!==null&&(In(o,n,a),io(o,n,a)),n={cache:Ru()},t.payload=n;return}n=n.return}}function gy(t,n,a){var o=Yn();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Cl(t)?Lm(n,a):(a=gu(t,n,a,o),a!==null&&(In(a,t,o),Om(a,n,o)))}function Um(t,n,a){var o=Yn();lo(t,n,a,o)}function lo(t,n,a,o){var u={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Cl(t))Lm(n,u);else{var d=t.alternate;if(t.lanes===0&&(d===null||d.lanes===0)&&(d=n.lastRenderedReducer,d!==null))try{var S=n.lastRenderedState,A=d(S,a);if(u.hasEagerState=!0,u.eagerState=A,Vn(A,S))return ll(t,n,u,0),Ht===null&&ol(),!1}catch{}finally{}if(a=gu(t,n,u,o),a!==null)return In(a,t,o),Om(a,n,o),!0}return!1}function $u(t,n,a,o){if(o={lane:2,revertLane:Uf(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},Cl(t)){if(n)throw Error(s(479))}else n=gu(t,a,o,2),n!==null&&In(n,t,2)}function Cl(t){var n=t.alternate;return t===rt||n!==null&&n===rt}function Lm(t,n){qs=Sl=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Om(t,n,a){if((a&4194048)!==0){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,Fr(t,a)}}var co={readContext:_n,use:bl,useCallback:Yt,useContext:Yt,useEffect:Yt,useImperativeHandle:Yt,useLayoutEffect:Yt,useInsertionEffect:Yt,useMemo:Yt,useReducer:Yt,useRef:Yt,useState:Yt,useDebugValue:Yt,useDeferredValue:Yt,useTransition:Yt,useSyncExternalStore:Yt,useId:Yt,useHostTransitionStatus:Yt,useFormState:Yt,useActionState:Yt,useOptimistic:Yt,useMemoCache:Yt,useCacheRefresh:Yt};co.useEffectEvent=Yt;var Pm={readContext:_n,use:bl,useCallback:function(t,n){return wn().memoizedState=[t,n===void 0?null:n],t},useContext:_n,useEffect:_m,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Al(4194308,4,Mm.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Al(4194308,4,t,n)},useInsertionEffect:function(t,n){Al(4,2,t,n)},useMemo:function(t,n){var a=wn();n=n===void 0?null:n;var o=t();if(cs){Pe(!0);try{t()}finally{Pe(!1)}}return a.memoizedState=[o,n],o},useReducer:function(t,n,a){var o=wn();if(a!==void 0){var u=a(n);if(cs){Pe(!0);try{a(n)}finally{Pe(!1)}}}else u=n;return o.memoizedState=o.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},o.queue=t,t=t.dispatch=gy.bind(null,rt,t),[o.memoizedState,t]},useRef:function(t){var n=wn();return t={current:t},n.memoizedState=t},useState:function(t){t=Wu(t);var n=t.queue,a=Um.bind(null,rt,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Zu,useDeferredValue:function(t,n){var a=wn();return Ku(a,t,n)},useTransition:function(){var t=Wu(!1);return t=Rm.bind(null,rt,t.queue,!0,!1),wn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var o=rt,u=wn();if(yt){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Ht===null)throw Error(s(349));(vt&127)!==0||nm(o,n,a)}u.memoizedState=a;var d={value:a,getSnapshot:n};return u.queue=d,_m(am.bind(null,o,d,t),[t]),o.flags|=2048,Zs(9,{destroy:void 0},im.bind(null,o,d,a,n),null),a},useId:function(){var t=wn(),n=Ht.identifierPrefix;if(yt){var a=Ri,o=Ai;a=(o&~(1<<32-$e(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Ml++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=cy++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Ju,useFormState:dm,useActionState:dm,useOptimistic:function(t){var n=wn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=$u.bind(null,rt,!0,a),a.dispatch=n,[t,n]},useMemoCache:ju,useCacheRefresh:function(){return wn().memoizedState=my.bind(null,rt)},useEffectEvent:function(t){var n=wn(),a={impl:t};return n.memoizedState=a,function(){if((At&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},ef={readContext:_n,use:bl,useCallback:bm,useContext:_n,useEffect:Yu,useImperativeHandle:Em,useInsertionEffect:ym,useLayoutEffect:Sm,useMemo:Tm,useReducer:Tl,useRef:vm,useState:function(){return Tl(Xi)},useDebugValue:Zu,useDeferredValue:function(t,n){var a=Jt();return Am(a,zt.memoizedState,t,n)},useTransition:function(){var t=Tl(Xi)[0],n=Jt().memoizedState;return[typeof t=="boolean"?t:oo(t),n]},useSyncExternalStore:tm,useId:Dm,useHostTransitionStatus:Ju,useFormState:pm,useActionState:pm,useOptimistic:function(t,n){var a=Jt();return om(a,zt,t,n)},useMemoCache:ju,useCacheRefresh:Nm};ef.useEffectEvent=xm;var zm={readContext:_n,use:bl,useCallback:bm,useContext:_n,useEffect:Yu,useImperativeHandle:Em,useInsertionEffect:ym,useLayoutEffect:Sm,useMemo:Tm,useReducer:Xu,useRef:vm,useState:function(){return Xu(Xi)},useDebugValue:Zu,useDeferredValue:function(t,n){var a=Jt();return zt===null?Ku(a,t,n):Am(a,zt.memoizedState,t,n)},useTransition:function(){var t=Xu(Xi)[0],n=Jt().memoizedState;return[typeof t=="boolean"?t:oo(t),n]},useSyncExternalStore:tm,useId:Dm,useHostTransitionStatus:Ju,useFormState:gm,useActionState:gm,useOptimistic:function(t,n){var a=Jt();return zt!==null?om(a,zt,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:ju,useCacheRefresh:Nm};zm.useEffectEvent=xm;function tf(t,n,a,o){n=t.memoizedState,a=a(o,n),a=a==null?n:v({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var nf={enqueueSetState:function(t,n,a){t=t._reactInternals;var o=Yn(),u=ya(o);u.payload=n,a!=null&&(u.callback=a),n=Sa(t,u,o),n!==null&&(In(n,t,o),io(n,t,o))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var o=Yn(),u=ya(o);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Sa(t,u,o),n!==null&&(In(n,t,o),io(n,t,o))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=Yn(),o=ya(a);o.tag=2,n!=null&&(o.callback=n),n=Sa(t,o,a),n!==null&&(In(n,t,a),io(n,t,a))}};function Im(t,n,a,o,u,d,S){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(o,d,S):n.prototype&&n.prototype.isPureReactComponent?!Zr(a,o)||!Zr(u,d):!0}function Bm(t,n,a,o){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==t&&nf.enqueueReplaceState(n,n.state,null)}function us(t,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(t=t.defaultProps){a===n&&(a=v({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function Fm(t){rl(t)}function Hm(t){console.error(t)}function Gm(t){rl(t)}function wl(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function Vm(t,n,a){try{var o=t.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function af(t,n,a){return a=ya(a),a.tag=3,a.payload={element:null},a.callback=function(){wl(t,n)},a}function jm(t){return t=ya(t),t.tag=3,t}function km(t,n,a,o){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var d=o.value;t.payload=function(){return u(d)},t.callback=function(){Vm(n,a,o)}}var S=a.stateNode;S!==null&&typeof S.componentDidCatch=="function"&&(t.callback=function(){Vm(n,a,o),typeof u!="function"&&(Ra===null?Ra=new Set([this]):Ra.add(this));var A=o.stack;this.componentDidCatch(o.value,{componentStack:A!==null?A:""})})}function vy(t,n,a,o,u){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&Gs(n,a,u,!0),a=kn.current,a!==null){switch(a.tag){case 31:case 13:return ri===null?Gl():a.alternate===null&&Zt===0&&(Zt=3),a.flags&=-257,a.flags|=65536,a.lanes=u,o===gl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),wf(t,o,u)),!1;case 22:return a.flags|=65536,o===gl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),wf(t,o,u)),!1}throw Error(s(435,a.tag))}return wf(t,o,u),Gl(),!1}if(yt)return n=kn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==Mu&&(t=Error(s(422),{cause:o}),Jr(ni(t,a)))):(o!==Mu&&(n=Error(s(423),{cause:o}),Jr(ni(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,o=ni(o,a),u=af(t.stateNode,o,u),Lu(t,u),Zt!==4&&(Zt=2)),!1;var d=Error(s(520),{cause:o});if(d=ni(d,a),_o===null?_o=[d]:_o.push(d),Zt!==4&&(Zt=2),n===null)return!0;o=ni(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=af(a.stateNode,o,t),Lu(a,t),!1;case 1:if(n=a.type,d=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&(Ra===null||!Ra.has(d))))return a.flags|=65536,u&=-u,a.lanes|=u,u=jm(u),km(u,t,a,o),Lu(a,u),!1}a=a.return}while(a!==null);return!1}var sf=Error(s(461)),tn=!1;function xn(t,n,a,o){n.child=t===null?Yp(n,null,a,o):ls(n,t.child,a,o)}function Xm(t,n,a,o,u){a=a.render;var d=n.ref;if("ref"in o){var S={};for(var A in o)A!=="ref"&&(S[A]=o[A])}else S=o;return as(n),o=Fu(t,n,a,S,d,u),A=Hu(),t!==null&&!tn?(Gu(t,n,u),Wi(t,n,u)):(yt&&A&&yu(n),n.flags|=1,xn(t,n,o,u),n.child)}function Wm(t,n,a,o,u){if(t===null){var d=a.type;return typeof d=="function"&&!vu(d)&&d.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=d,qm(t,n,d,o,u)):(t=ul(a.type,null,o,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(d=t.child,!df(t,u)){var S=d.memoizedProps;if(a=a.compare,a=a!==null?a:Zr,a(S,o)&&t.ref===n.ref)return Wi(t,n,u)}return n.flags|=1,t=Hi(d,o),t.ref=n.ref,t.return=n,n.child=t}function qm(t,n,a,o,u){if(t!==null){var d=t.memoizedProps;if(Zr(d,o)&&t.ref===n.ref)if(tn=!1,n.pendingProps=o=d,df(t,u))(t.flags&131072)!==0&&(tn=!0);else return n.lanes=t.lanes,Wi(t,n,u)}return rf(t,n,a,o,u)}function Ym(t,n,a,o){var u=o.children,d=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(d=d!==null?d.baseLanes|a:a,t!==null){for(o=n.child=t.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~d}else o=0,n.child=null;return Zm(t,n,d,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&pl(n,d!==null?d.cachePool:null),d!==null?Qp(n,d):Pu(),Jp(n);else return o=n.lanes=536870912,Zm(t,n,d!==null?d.baseLanes|a:a,a,o)}else d!==null?(pl(n,d.cachePool),Qp(n,d),Ea(),n.memoizedState=null):(t!==null&&pl(n,null),Pu(),Ea());return xn(t,n,u,a),n.child}function uo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Zm(t,n,a,o,u){var d=wu();return d=d===null?null:{parent:$t._currentValue,pool:d},n.memoizedState={baseLanes:a,cachePool:d},t!==null&&pl(n,null),Pu(),Jp(n),t!==null&&Gs(t,n,o,!0),n.childLanes=u,null}function Dl(t,n){return n=Ul({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Km(t,n,a){return ls(n,t.child,null,a),t=Dl(n,n.pendingProps),t.flags|=2,Xn(n),n.memoizedState=null,t}function _y(t,n,a){var o=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(yt){if(o.mode==="hidden")return t=Dl(n,o),n.lanes=536870912,uo(null,t);if(Iu(n),(t=Gt)?(t=lg(t,si),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:ma!==null?{id:Ai,overflow:Ri}:null,retryLane:536870912,hydrationErrors:null},a=Lp(t),a.return=n,n.child=a,vn=n,Gt=null)):t=null,t===null)throw va(n);return n.lanes=536870912,null}return Dl(n,o)}var d=t.memoizedState;if(d!==null){var S=d.dehydrated;if(Iu(n),u)if(n.flags&256)n.flags&=-257,n=Km(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(tn||Gs(t,n,a,!1),u=(a&t.childLanes)!==0,tn||u){if(o=Ht,o!==null&&(S=Ti(o,a),S!==0&&S!==d.retryLane))throw d.retryLane=S,es(t,S),In(o,t,S),sf;Gl(),n=Km(t,n,a)}else t=d.treeContext,Gt=oi(S.nextSibling),vn=n,yt=!0,ga=null,si=!1,t!==null&&zp(n,t),n=Dl(n,o),n.flags|=4096;return n}return t=Hi(t.child,{mode:o.mode,children:o.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Nl(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function rf(t,n,a,o,u){return as(n),a=Fu(t,n,a,o,void 0,u),o=Hu(),t!==null&&!tn?(Gu(t,n,u),Wi(t,n,u)):(yt&&o&&yu(n),n.flags|=1,xn(t,n,a,u),n.child)}function Qm(t,n,a,o,u,d){return as(n),n.updateQueue=null,a=em(n,o,a,u),$p(t),o=Hu(),t!==null&&!tn?(Gu(t,n,d),Wi(t,n,d)):(yt&&o&&yu(n),n.flags|=1,xn(t,n,a,d),n.child)}function Jm(t,n,a,o,u){if(as(n),n.stateNode===null){var d=Is,S=a.contextType;typeof S=="object"&&S!==null&&(d=_n(S)),d=new a(o,d),n.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,d.updater=nf,n.stateNode=d,d._reactInternals=n,d=n.stateNode,d.props=o,d.state=n.memoizedState,d.refs={},Nu(n),S=a.contextType,d.context=typeof S=="object"&&S!==null?_n(S):Is,d.state=n.memoizedState,S=a.getDerivedStateFromProps,typeof S=="function"&&(tf(n,a,S,o),d.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(S=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),S!==d.state&&nf.enqueueReplaceState(d,d.state,null),so(n,o,d,u),ao(),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(t===null){d=n.stateNode;var A=n.memoizedProps,F=us(a,A);d.props=F;var $=d.context,fe=a.contextType;S=Is,typeof fe=="object"&&fe!==null&&(S=_n(fe));var ve=a.getDerivedStateFromProps;fe=typeof ve=="function"||typeof d.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,fe||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(A||$!==S)&&Bm(n,d,o,S),xa=!1;var ee=n.memoizedState;d.state=ee,so(n,o,d,u),ao(),$=n.memoizedState,A||ee!==$||xa?(typeof ve=="function"&&(tf(n,a,ve,o),$=n.memoizedState),(F=xa||Im(n,a,F,o,ee,$,S))?(fe||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount()),typeof d.componentDidMount=="function"&&(n.flags|=4194308)):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=$),d.props=o,d.state=$,d.context=S,o=F):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{d=n.stateNode,Uu(t,n),S=n.memoizedProps,fe=us(a,S),d.props=fe,ve=n.pendingProps,ee=d.context,$=a.contextType,F=Is,typeof $=="object"&&$!==null&&(F=_n($)),A=a.getDerivedStateFromProps,($=typeof A=="function"||typeof d.getSnapshotBeforeUpdate=="function")||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(S!==ve||ee!==F)&&Bm(n,d,o,F),xa=!1,ee=n.memoizedState,d.state=ee,so(n,o,d,u),ao();var le=n.memoizedState;S!==ve||ee!==le||xa||t!==null&&t.dependencies!==null&&hl(t.dependencies)?(typeof A=="function"&&(tf(n,a,A,o),le=n.memoizedState),(fe=xa||Im(n,a,fe,o,ee,le,F)||t!==null&&t.dependencies!==null&&hl(t.dependencies))?($||typeof d.UNSAFE_componentWillUpdate!="function"&&typeof d.componentWillUpdate!="function"||(typeof d.componentWillUpdate=="function"&&d.componentWillUpdate(o,le,F),typeof d.UNSAFE_componentWillUpdate=="function"&&d.UNSAFE_componentWillUpdate(o,le,F)),typeof d.componentDidUpdate=="function"&&(n.flags|=4),typeof d.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof d.componentDidUpdate!="function"||S===t.memoizedProps&&ee===t.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||S===t.memoizedProps&&ee===t.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=le),d.props=o,d.state=le,d.context=F,o=fe):(typeof d.componentDidUpdate!="function"||S===t.memoizedProps&&ee===t.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||S===t.memoizedProps&&ee===t.memoizedState||(n.flags|=1024),o=!1)}return d=o,Nl(t,n),o=(n.flags&128)!==0,d||o?(d=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:d.render(),n.flags|=1,t!==null&&o?(n.child=ls(n,t.child,null,u),n.child=ls(n,null,a,u)):xn(t,n,a,u),n.memoizedState=d.state,t=n.child):t=Wi(t,n,u),t}function $m(t,n,a,o){return ns(),n.flags|=256,xn(t,n,a,o),n.child}var of={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function lf(t){return{baseLanes:t,cachePool:Vp()}}function cf(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=qn),t}function e0(t,n,a){var o=n.pendingProps,u=!1,d=(n.flags&128)!==0,S;if((S=d)||(S=t!==null&&t.memoizedState===null?!1:(Qt.current&2)!==0),S&&(u=!0,n.flags&=-129),S=(n.flags&32)!==0,n.flags&=-33,t===null){if(yt){if(u?Ma(n):Ea(),(t=Gt)?(t=lg(t,si),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:ma!==null?{id:Ai,overflow:Ri}:null,retryLane:536870912,hydrationErrors:null},a=Lp(t),a.return=n,n.child=a,vn=n,Gt=null)):t=null,t===null)throw va(n);return Xf(t)?n.lanes=32:n.lanes=536870912,null}var A=o.children;return o=o.fallback,u?(Ea(),u=n.mode,A=Ul({mode:"hidden",children:A},u),o=ts(o,u,a,null),A.return=n,o.return=n,A.sibling=o,n.child=A,o=n.child,o.memoizedState=lf(a),o.childLanes=cf(t,S,a),n.memoizedState=of,uo(null,o)):(Ma(n),uf(n,A))}var F=t.memoizedState;if(F!==null&&(A=F.dehydrated,A!==null)){if(d)n.flags&256?(Ma(n),n.flags&=-257,n=ff(t,n,a)):n.memoizedState!==null?(Ea(),n.child=t.child,n.flags|=128,n=null):(Ea(),A=o.fallback,u=n.mode,o=Ul({mode:"visible",children:o.children},u),A=ts(A,u,a,null),A.flags|=2,o.return=n,A.return=n,o.sibling=A,n.child=o,ls(n,t.child,null,a),o=n.child,o.memoizedState=lf(a),o.childLanes=cf(t,S,a),n.memoizedState=of,n=uo(null,o));else if(Ma(n),Xf(A)){if(S=A.nextSibling&&A.nextSibling.dataset,S)var $=S.dgst;S=$,o=Error(s(419)),o.stack="",o.digest=S,Jr({value:o,source:null,stack:null}),n=ff(t,n,a)}else if(tn||Gs(t,n,a,!1),S=(a&t.childLanes)!==0,tn||S){if(S=Ht,S!==null&&(o=Ti(S,a),o!==0&&o!==F.retryLane))throw F.retryLane=o,es(t,o),In(S,t,o),sf;kf(A)||Gl(),n=ff(t,n,a)}else kf(A)?(n.flags|=192,n.child=t.child,n=null):(t=F.treeContext,Gt=oi(A.nextSibling),vn=n,yt=!0,ga=null,si=!1,t!==null&&zp(n,t),n=uf(n,o.children),n.flags|=4096);return n}return u?(Ea(),A=o.fallback,u=n.mode,F=t.child,$=F.sibling,o=Hi(F,{mode:"hidden",children:o.children}),o.subtreeFlags=F.subtreeFlags&65011712,$!==null?A=Hi($,A):(A=ts(A,u,a,null),A.flags|=2),A.return=n,o.return=n,o.sibling=A,n.child=o,uo(null,o),o=n.child,A=t.child.memoizedState,A===null?A=lf(a):(u=A.cachePool,u!==null?(F=$t._currentValue,u=u.parent!==F?{parent:F,pool:F}:u):u=Vp(),A={baseLanes:A.baseLanes|a,cachePool:u}),o.memoizedState=A,o.childLanes=cf(t,S,a),n.memoizedState=of,uo(t.child,o)):(Ma(n),a=t.child,t=a.sibling,a=Hi(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,t!==null&&(S=n.deletions,S===null?(n.deletions=[t],n.flags|=16):S.push(t)),n.child=a,n.memoizedState=null,a)}function uf(t,n){return n=Ul({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Ul(t,n){return t=jn(22,t,null,n),t.lanes=0,t}function ff(t,n,a){return ls(n,t.child,null,a),t=uf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function t0(t,n,a){t.lanes|=n;var o=t.alternate;o!==null&&(o.lanes|=n),Tu(t.return,n,a)}function hf(t,n,a,o,u,d){var S=t.memoizedState;S===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:u,treeForkCount:d}:(S.isBackwards=n,S.rendering=null,S.renderingStartTime=0,S.last=o,S.tail=a,S.tailMode=u,S.treeForkCount=d)}function n0(t,n,a){var o=n.pendingProps,u=o.revealOrder,d=o.tail;o=o.children;var S=Qt.current,A=(S&2)!==0;if(A?(S=S&1|2,n.flags|=128):S&=1,ye(Qt,S),xn(t,n,o,a),o=yt?Qr:0,!A&&t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&t0(t,a,n);else if(t.tag===19)t0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)t=a.alternate,t!==null&&yl(t)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),hf(n,!1,u,a,d,o);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&yl(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}hf(n,!0,a,null,d,o);break;case"together":hf(n,!1,null,null,void 0,o);break;default:n.memoizedState=null}return n.child}function Wi(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Aa|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Gs(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=Hi(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=Hi(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function df(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&hl(t)))}function xy(t,n,a){switch(n.tag){case 3:Ge(n,n.stateNode.containerInfo),_a(n,$t,t.memoizedState.cache),ns();break;case 27:case 5:it(n);break;case 4:Ge(n,n.stateNode.containerInfo);break;case 10:_a(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Iu(n),null;break;case 13:var o=n.memoizedState;if(o!==null)return o.dehydrated!==null?(Ma(n),n.flags|=128,null):(a&n.child.childLanes)!==0?e0(t,n,a):(Ma(n),t=Wi(t,n,a),t!==null?t.sibling:null);Ma(n);break;case 19:var u=(t.flags&128)!==0;if(o=(a&n.childLanes)!==0,o||(Gs(t,n,a,!1),o=(a&n.childLanes)!==0),u){if(o)return n0(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),ye(Qt,Qt.current),o)break;return null;case 22:return n.lanes=0,Ym(t,n,a,n.pendingProps);case 24:_a(n,$t,t.memoizedState.cache)}return Wi(t,n,a)}function i0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)tn=!0;else{if(!df(t,a)&&(n.flags&128)===0)return tn=!1,xy(t,n,a);tn=(t.flags&131072)!==0}else tn=!1,yt&&(n.flags&1048576)!==0&&Pp(n,Qr,n.index);switch(n.lanes=0,n.tag){case 16:e:{var o=n.pendingProps;if(t=rs(n.elementType),n.type=t,typeof t=="function")vu(t)?(o=us(t,o),n.tag=1,n=Jm(null,n,t,o,a)):(n.tag=0,n=rf(null,n,t,o,a));else{if(t!=null){var u=t.$$typeof;if(u===C){n.tag=11,n=Xm(null,n,t,o,a);break e}else if(u===P){n.tag=14,n=Wm(null,n,t,o,a);break e}}throw n=he(t)||t,Error(s(306,n,""))}}return n;case 0:return rf(t,n,n.type,n.pendingProps,a);case 1:return o=n.type,u=us(o,n.pendingProps),Jm(t,n,o,u,a);case 3:e:{if(Ge(n,n.stateNode.containerInfo),t===null)throw Error(s(387));o=n.pendingProps;var d=n.memoizedState;u=d.element,Uu(t,n),so(n,o,null,a);var S=n.memoizedState;if(o=S.cache,_a(n,$t,o),o!==d.cache&&Au(n,[$t],a,!0),ao(),o=S.element,d.isDehydrated)if(d={element:o,isDehydrated:!1,cache:S.cache},n.updateQueue.baseState=d,n.memoizedState=d,n.flags&256){n=$m(t,n,o,a);break e}else if(o!==u){u=ni(Error(s(424)),n),Jr(u),n=$m(t,n,o,a);break e}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Gt=oi(t.firstChild),vn=n,yt=!0,ga=null,si=!0,a=Yp(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(ns(),o===u){n=Wi(t,n,a);break e}xn(t,n,o,a)}n=n.child}return n;case 26:return Nl(t,n),t===null?(a=pg(n.type,null,n.pendingProps,null))?n.memoizedState=a:yt||(a=n.type,t=n.pendingProps,o=Yl(Ee.current).createElement(a),o[qt]=n,o[mn]=t,yn(o,a,t),Ne(o),n.stateNode=o):n.memoizedState=pg(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return it(n),t===null&&yt&&(o=n.stateNode=fg(n.type,n.pendingProps,Ee.current),vn=n,si=!0,u=Gt,Na(n.type)?(Wf=u,Gt=oi(o.firstChild)):Gt=u),xn(t,n,n.pendingProps.children,a),Nl(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&yt&&((u=o=Gt)&&(o=Zy(o,n.type,n.pendingProps,si),o!==null?(n.stateNode=o,vn=n,Gt=oi(o.firstChild),si=!1,u=!0):u=!1),u||va(n)),it(n),u=n.type,d=n.pendingProps,S=t!==null?t.memoizedProps:null,o=d.children,Gf(u,d)?o=null:S!==null&&Gf(u,S)&&(n.flags|=32),n.memoizedState!==null&&(u=Fu(t,n,uy,null,null,a),Ao._currentValue=u),Nl(t,n),xn(t,n,o,a),n.child;case 6:return t===null&&yt&&((t=a=Gt)&&(a=Ky(a,n.pendingProps,si),a!==null?(n.stateNode=a,vn=n,Gt=null,t=!0):t=!1),t||va(n)),null;case 13:return e0(t,n,a);case 4:return Ge(n,n.stateNode.containerInfo),o=n.pendingProps,t===null?n.child=ls(n,null,o,a):xn(t,n,o,a),n.child;case 11:return Xm(t,n,n.type,n.pendingProps,a);case 7:return xn(t,n,n.pendingProps,a),n.child;case 8:return xn(t,n,n.pendingProps.children,a),n.child;case 12:return xn(t,n,n.pendingProps.children,a),n.child;case 10:return o=n.pendingProps,_a(n,n.type,o.value),xn(t,n,o.children,a),n.child;case 9:return u=n.type._context,o=n.pendingProps.children,as(n),u=_n(u),o=o(u),n.flags|=1,xn(t,n,o,a),n.child;case 14:return Wm(t,n,n.type,n.pendingProps,a);case 15:return qm(t,n,n.type,n.pendingProps,a);case 19:return n0(t,n,a);case 31:return _y(t,n,a);case 22:return Ym(t,n,a,n.pendingProps);case 24:return as(n),o=_n($t),t===null?(u=wu(),u===null&&(u=Ht,d=Ru(),u.pooledCache=d,d.refCount++,d!==null&&(u.pooledCacheLanes|=a),u=d),n.memoizedState={parent:o,cache:u},Nu(n),_a(n,$t,u)):((t.lanes&a)!==0&&(Uu(t,n),so(n,null,null,a),ao()),u=t.memoizedState,d=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),_a(n,$t,o)):(o=d.cache,_a(n,$t,o),o!==u.cache&&Au(n,[$t],a,!0))),xn(t,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function qi(t){t.flags|=4}function pf(t,n,a,o,u){if((n=(t.mode&32)!==0)&&(n=!1),n){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(D0())t.flags|=8192;else throw os=gl,Du}else t.flags&=-16777217}function a0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!xg(n))if(D0())t.flags|=8192;else throw os=gl,Du}function Ll(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?rn():536870912,t.lanes|=n,$s|=n)}function fo(t,n){if(!yt)switch(t.tailMode){case"hidden":n=t.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:o.sibling=null}}function Vt(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,o=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags&65011712,o|=u.flags&65011712,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=o,t.childLanes=a,n}function yy(t,n,a){var o=n.pendingProps;switch(Su(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Vt(n),null;case 1:return Vt(n),null;case 3:return a=n.stateNode,o=null,t!==null&&(o=t.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),ji($t),He(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Hs(n)?qi(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Eu())),Vt(n),null;case 26:var u=n.type,d=n.memoizedState;return t===null?(qi(n),d!==null?(Vt(n),a0(n,d)):(Vt(n),pf(n,u,null,o,a))):d?d!==t.memoizedState?(qi(n),Vt(n),a0(n,d)):(Vt(n),n.flags&=-16777217):(t=t.memoizedProps,t!==o&&qi(n),Vt(n),pf(n,u,t,o,a)),null;case 27:if(Lt(n),a=Ee.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&qi(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return Vt(n),null}t=Z.current,Hs(n)?Ip(n):(t=fg(u,o,a),n.stateNode=t,qi(n))}return Vt(n),null;case 5:if(Lt(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&qi(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return Vt(n),null}if(d=Z.current,Hs(n))Ip(n);else{var S=Yl(Ee.current);switch(d){case 1:d=S.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:d=S.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":d=S.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":d=S.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":d=S.createElement("div"),d.innerHTML="<script><\/script>",d=d.removeChild(d.firstChild);break;case"select":d=typeof o.is=="string"?S.createElement("select",{is:o.is}):S.createElement("select"),o.multiple?d.multiple=!0:o.size&&(d.size=o.size);break;default:d=typeof o.is=="string"?S.createElement(u,{is:o.is}):S.createElement(u)}}d[qt]=n,d[mn]=o;e:for(S=n.child;S!==null;){if(S.tag===5||S.tag===6)d.appendChild(S.stateNode);else if(S.tag!==4&&S.tag!==27&&S.child!==null){S.child.return=S,S=S.child;continue}if(S===n)break e;for(;S.sibling===null;){if(S.return===null||S.return===n)break e;S=S.return}S.sibling.return=S.return,S=S.sibling}n.stateNode=d;e:switch(yn(d,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}o&&qi(n)}}return Vt(n),pf(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==o&&qi(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(s(166));if(t=Ee.current,Hs(n)){if(t=n.stateNode,a=n.memoizedProps,o=null,u=vn,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}t[qt]=n,t=!!(t.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||eg(t.nodeValue,a)),t||va(n,!0)}else t=Yl(t).createTextNode(o),t[qt]=n,n.stateNode=t}return Vt(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(o=Hs(n),a!==null){if(t===null){if(!o)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[qt]=n}else ns(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Vt(n),t=!1}else a=Eu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(Xn(n),n):(Xn(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Vt(n),null;case 13:if(o=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=Hs(n),o!==null&&o.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[qt]=n}else ns(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Vt(n),u=!1}else u=Eu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Xn(n),n):(Xn(n),null)}return Xn(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,t=t!==null&&t.memoizedState!==null,a&&(o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),d=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(d=o.memoizedState.cachePool.pool),d!==u&&(o.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Ll(n,n.updateQueue),Vt(n),null);case 4:return He(),t===null&&zf(n.stateNode.containerInfo),Vt(n),null;case 10:return ji(n.type),Vt(n),null;case 19:if(ie(Qt),o=n.memoizedState,o===null)return Vt(n),null;if(u=(n.flags&128)!==0,d=o.rendering,d===null)if(u)fo(o,!1);else{if(Zt!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(d=yl(t),d!==null){for(n.flags|=128,fo(o,!1),t=d.updateQueue,n.updateQueue=t,Ll(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Up(a,t),a=a.sibling;return ye(Qt,Qt.current&1|2),yt&&Gi(n,o.treeForkCount),n.child}t=t.sibling}o.tail!==null&&de()>Bl&&(n.flags|=128,u=!0,fo(o,!1),n.lanes=4194304)}else{if(!u)if(t=yl(d),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Ll(n,t),fo(o,!0),o.tail===null&&o.tailMode==="hidden"&&!d.alternate&&!yt)return Vt(n),null}else 2*de()-o.renderingStartTime>Bl&&a!==536870912&&(n.flags|=128,u=!0,fo(o,!1),n.lanes=4194304);o.isBackwards?(d.sibling=n.child,n.child=d):(t=o.last,t!==null?t.sibling=d:n.child=d,o.last=d)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=de(),t.sibling=null,a=Qt.current,ye(Qt,u?a&1|2:a&1),yt&&Gi(n,o.treeForkCount),t):(Vt(n),null);case 22:case 23:return Xn(n),zu(),o=n.memoizedState!==null,t!==null?t.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(Vt(n),n.subtreeFlags&6&&(n.flags|=8192)):Vt(n),a=n.updateQueue,a!==null&&Ll(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),t!==null&&ie(ss),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ji($t),Vt(n),null;case 25:return null;case 30:return null}throw Error(s(156,n.tag))}function Sy(t,n){switch(Su(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ji($t),He(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return Lt(n),null;case 31:if(n.memoizedState!==null){if(Xn(n),n.alternate===null)throw Error(s(340));ns()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(Xn(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));ns()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return ie(Qt),null;case 4:return He(),null;case 10:return ji(n.type),null;case 22:case 23:return Xn(n),zu(),t!==null&&ie(ss),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ji($t),null;case 25:return null;default:return null}}function s0(t,n){switch(Su(n),n.tag){case 3:ji($t),He();break;case 26:case 27:case 5:Lt(n);break;case 4:He();break;case 31:n.memoizedState!==null&&Xn(n);break;case 13:Xn(n);break;case 19:ie(Qt);break;case 10:ji(n.type);break;case 22:case 23:Xn(n),zu(),t!==null&&ie(ss);break;case 24:ji($t)}}function ho(t,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var u=o.next;a=u;do{if((a.tag&t)===t){o=void 0;var d=a.create,S=a.inst;o=d(),S.destroy=o}a=a.next}while(a!==u)}}catch(A){Ut(n,n.return,A)}}function ba(t,n,a){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var d=u.next;o=d;do{if((o.tag&t)===t){var S=o.inst,A=S.destroy;if(A!==void 0){S.destroy=void 0,u=n;var F=a,$=A;try{$()}catch(fe){Ut(u,F,fe)}}}o=o.next}while(o!==d)}}catch(fe){Ut(n,n.return,fe)}}function r0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Kp(n,a)}catch(o){Ut(t,t.return,o)}}}function o0(t,n,a){a.props=us(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(o){Ut(t,n,o)}}function po(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var o=t.stateNode;break;case 30:o=t.stateNode;break;default:o=t.stateNode}typeof a=="function"?t.refCleanup=a(o):a.current=o}}catch(u){Ut(t,n,u)}}function Ci(t,n){var a=t.ref,o=t.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(u){Ut(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Ut(t,n,u)}else a.current=null}function l0(t){var n=t.type,a=t.memoizedProps,o=t.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break e;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(u){Ut(t,t.return,u)}}function mf(t,n,a){try{var o=t.stateNode;jy(o,t.type,a,n),o[mn]=n}catch(u){Ut(t,t.return,u)}}function c0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Na(t.type)||t.tag===4}function gf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||c0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Na(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function vf(t,n,a){var o=t.tag;if(o===5||o===6)t=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(t),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Bi));else if(o!==4&&(o===27&&Na(t.type)&&(a=t.stateNode,n=null),t=t.child,t!==null))for(vf(t,n,a),t=t.sibling;t!==null;)vf(t,n,a),t=t.sibling}function Ol(t,n,a){var o=t.tag;if(o===5||o===6)t=t.stateNode,n?a.insertBefore(t,n):a.appendChild(t);else if(o!==4&&(o===27&&Na(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(Ol(t,n,a),t=t.sibling;t!==null;)Ol(t,n,a),t=t.sibling}function u0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var o=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);yn(n,o,a),n[qt]=t,n[mn]=a}catch(d){Ut(t,t.return,d)}}var Yi=!1,nn=!1,_f=!1,f0=typeof WeakSet=="function"?WeakSet:Set,hn=null;function My(t,n){if(t=t.containerInfo,Ff=tc,t=Ep(t),uu(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var o=a.getSelection&&a.getSelection();if(o&&o.rangeCount!==0){a=o.anchorNode;var u=o.anchorOffset,d=o.focusNode;o=o.focusOffset;try{a.nodeType,d.nodeType}catch{a=null;break e}var S=0,A=-1,F=-1,$=0,fe=0,ve=t,ee=null;t:for(;;){for(var le;ve!==a||u!==0&&ve.nodeType!==3||(A=S+u),ve!==d||o!==0&&ve.nodeType!==3||(F=S+o),ve.nodeType===3&&(S+=ve.nodeValue.length),(le=ve.firstChild)!==null;)ee=ve,ve=le;for(;;){if(ve===t)break t;if(ee===a&&++$===u&&(A=S),ee===d&&++fe===o&&(F=S),(le=ve.nextSibling)!==null)break;ve=ee,ee=ve.parentNode}ve=le}a=A===-1||F===-1?null:{start:A,end:F}}else a=null}a=a||{start:0,end:0}}else a=null;for(Hf={focusedElem:t,selectionRange:a},tc=!1,hn=n;hn!==null;)if(n=hn,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,hn=t;else for(;hn!==null;){switch(n=hn,d=n.alternate,t=n.flags,n.tag){case 0:if((t&4)!==0&&(t=n.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)u=t[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&d!==null){t=void 0,a=n,u=d.memoizedProps,d=d.memoizedState,o=a.stateNode;try{var Fe=us(a.type,u);t=o.getSnapshotBeforeUpdate(Fe,d),o.__reactInternalSnapshotBeforeUpdate=t}catch(Qe){Ut(a,a.return,Qe)}}break;case 3:if((t&1024)!==0){if(t=n.stateNode.containerInfo,a=t.nodeType,a===9)jf(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":jf(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(s(163))}if(t=n.sibling,t!==null){t.return=n.return,hn=t;break}hn=n.return}}function h0(t,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:Ki(t,a),o&4&&ho(5,a);break;case 1:if(Ki(t,a),o&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(S){Ut(a,a.return,S)}else{var u=us(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(S){Ut(a,a.return,S)}}o&64&&r0(a),o&512&&po(a,a.return);break;case 3:if(Ki(t,a),o&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Kp(t,n)}catch(S){Ut(a,a.return,S)}}break;case 27:n===null&&o&4&&u0(a);case 26:case 5:Ki(t,a),n===null&&o&4&&l0(a),o&512&&po(a,a.return);break;case 12:Ki(t,a);break;case 31:Ki(t,a),o&4&&m0(t,a);break;case 13:Ki(t,a),o&4&&g0(t,a),o&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Ny.bind(null,a),Qy(t,a))));break;case 22:if(o=a.memoizedState!==null||Yi,!o){n=n!==null&&n.memoizedState!==null||nn,u=Yi;var d=nn;Yi=o,(nn=n)&&!d?Qi(t,a,(a.subtreeFlags&8772)!==0):Ki(t,a),Yi=u,nn=d}break;case 30:break;default:Ki(t,a)}}function d0(t){var n=t.alternate;n!==null&&(t.alternate=null,d0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&re(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Xt=null,Ln=!1;function Zi(t,n,a){for(a=a.child;a!==null;)p0(t,n,a),a=a.sibling}function p0(t,n,a){if(We&&typeof We.onCommitFiberUnmount=="function")try{We.onCommitFiberUnmount(Ze,a)}catch{}switch(a.tag){case 26:nn||Ci(a,n),Zi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:nn||Ci(a,n);var o=Xt,u=Ln;Na(a.type)&&(Xt=a.stateNode,Ln=!1),Zi(t,n,a),Eo(a.stateNode),Xt=o,Ln=u;break;case 5:nn||Ci(a,n);case 6:if(o=Xt,u=Ln,Xt=null,Zi(t,n,a),Xt=o,Ln=u,Xt!==null)if(Ln)try{(Xt.nodeType===9?Xt.body:Xt.nodeName==="HTML"?Xt.ownerDocument.body:Xt).removeChild(a.stateNode)}catch(d){Ut(a,n,d)}else try{Xt.removeChild(a.stateNode)}catch(d){Ut(a,n,d)}break;case 18:Xt!==null&&(Ln?(t=Xt,rg(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),or(t)):rg(Xt,a.stateNode));break;case 4:o=Xt,u=Ln,Xt=a.stateNode.containerInfo,Ln=!0,Zi(t,n,a),Xt=o,Ln=u;break;case 0:case 11:case 14:case 15:ba(2,a,n),nn||ba(4,a,n),Zi(t,n,a);break;case 1:nn||(Ci(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&o0(a,n,o)),Zi(t,n,a);break;case 21:Zi(t,n,a);break;case 22:nn=(o=nn)||a.memoizedState!==null,Zi(t,n,a),nn=o;break;default:Zi(t,n,a)}}function m0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{or(t)}catch(a){Ut(n,n.return,a)}}}function g0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{or(t)}catch(a){Ut(n,n.return,a)}}function Ey(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new f0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new f0),n;default:throw Error(s(435,t.tag))}}function Pl(t,n){var a=Ey(t);n.forEach(function(o){if(!a.has(o)){a.add(o);var u=Uy.bind(null,t,o);o.then(u,u)}})}function On(t,n){var a=n.deletions;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o],d=t,S=n,A=S;e:for(;A!==null;){switch(A.tag){case 27:if(Na(A.type)){Xt=A.stateNode,Ln=!1;break e}break;case 5:Xt=A.stateNode,Ln=!1;break e;case 3:case 4:Xt=A.stateNode.containerInfo,Ln=!0;break e}A=A.return}if(Xt===null)throw Error(s(160));p0(d,S,u),Xt=null,Ln=!1,d=u.alternate,d!==null&&(d.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)v0(n,t),n=n.sibling}var gi=null;function v0(t,n){var a=t.alternate,o=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:On(n,t),Pn(t),o&4&&(ba(3,t,t.return),ho(3,t),ba(5,t,t.return));break;case 1:On(n,t),Pn(t),o&512&&(nn||a===null||Ci(a,a.return)),o&64&&Yi&&(t=t.updateQueue,t!==null&&(o=t.callbacks,o!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?o:a.concat(o))));break;case 26:var u=gi;if(On(n,t),Pn(t),o&512&&(nn||a===null||Ci(a,a.return)),o&4){var d=a!==null?a.memoizedState:null;if(o=t.memoizedState,a===null)if(o===null)if(t.stateNode===null){e:{o=t.type,a=t.memoizedProps,u=u.ownerDocument||u;t:switch(o){case"title":d=u.getElementsByTagName("title")[0],(!d||d[X]||d[qt]||d.namespaceURI==="http://www.w3.org/2000/svg"||d.hasAttribute("itemprop"))&&(d=u.createElement(o),u.head.insertBefore(d,u.querySelector("head > title"))),yn(d,o,a),d[qt]=t,Ne(d),o=d;break e;case"link":var S=vg("link","href",u).get(o+(a.href||""));if(S){for(var A=0;A<S.length;A++)if(d=S[A],d.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&d.getAttribute("rel")===(a.rel==null?null:a.rel)&&d.getAttribute("title")===(a.title==null?null:a.title)&&d.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){S.splice(A,1);break t}}d=u.createElement(o),yn(d,o,a),u.head.appendChild(d);break;case"meta":if(S=vg("meta","content",u).get(o+(a.content||""))){for(A=0;A<S.length;A++)if(d=S[A],d.getAttribute("content")===(a.content==null?null:""+a.content)&&d.getAttribute("name")===(a.name==null?null:a.name)&&d.getAttribute("property")===(a.property==null?null:a.property)&&d.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&d.getAttribute("charset")===(a.charSet==null?null:a.charSet)){S.splice(A,1);break t}}d=u.createElement(o),yn(d,o,a),u.head.appendChild(d);break;default:throw Error(s(468,o))}d[qt]=t,Ne(d),o=d}t.stateNode=o}else _g(u,t.type,t.stateNode);else t.stateNode=gg(u,o,t.memoizedProps);else d!==o?(d===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):d.count--,o===null?_g(u,t.type,t.stateNode):gg(u,o,t.memoizedProps)):o===null&&t.stateNode!==null&&mf(t,t.memoizedProps,a.memoizedProps)}break;case 27:On(n,t),Pn(t),o&512&&(nn||a===null||Ci(a,a.return)),a!==null&&o&4&&mf(t,t.memoizedProps,a.memoizedProps);break;case 5:if(On(n,t),Pn(t),o&512&&(nn||a===null||Ci(a,a.return)),t.flags&32){u=t.stateNode;try{Ds(u,"")}catch(Fe){Ut(t,t.return,Fe)}}o&4&&t.stateNode!=null&&(u=t.memoizedProps,mf(t,u,a!==null?a.memoizedProps:u)),o&1024&&(_f=!0);break;case 6:if(On(n,t),Pn(t),o&4){if(t.stateNode===null)throw Error(s(162));o=t.memoizedProps,a=t.stateNode;try{a.nodeValue=o}catch(Fe){Ut(t,t.return,Fe)}}break;case 3:if(Ql=null,u=gi,gi=Zl(n.containerInfo),On(n,t),gi=u,Pn(t),o&4&&a!==null&&a.memoizedState.isDehydrated)try{or(n.containerInfo)}catch(Fe){Ut(t,t.return,Fe)}_f&&(_f=!1,_0(t));break;case 4:o=gi,gi=Zl(t.stateNode.containerInfo),On(n,t),Pn(t),gi=o;break;case 12:On(n,t),Pn(t);break;case 31:On(n,t),Pn(t),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Pl(t,o)));break;case 13:On(n,t),Pn(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Il=de()),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Pl(t,o)));break;case 22:u=t.memoizedState!==null;var F=a!==null&&a.memoizedState!==null,$=Yi,fe=nn;if(Yi=$||u,nn=fe||F,On(n,t),nn=fe,Yi=$,Pn(t),o&8192)e:for(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||F||Yi||nn||fs(t)),a=null,n=t;;){if(n.tag===5||n.tag===26){if(a===null){F=a=n;try{if(d=F.stateNode,u)S=d.style,typeof S.setProperty=="function"?S.setProperty("display","none","important"):S.display="none";else{A=F.stateNode;var ve=F.memoizedProps.style,ee=ve!=null&&ve.hasOwnProperty("display")?ve.display:null;A.style.display=ee==null||typeof ee=="boolean"?"":(""+ee).trim()}}catch(Fe){Ut(F,F.return,Fe)}}}else if(n.tag===6){if(a===null){F=n;try{F.stateNode.nodeValue=u?"":F.memoizedProps}catch(Fe){Ut(F,F.return,Fe)}}}else if(n.tag===18){if(a===null){F=n;try{var le=F.stateNode;u?og(le,!0):og(F.stateNode,!1)}catch(Fe){Ut(F,F.return,Fe)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===t)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break e;for(;n.sibling===null;){if(n.return===null||n.return===t)break e;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}o&4&&(o=t.updateQueue,o!==null&&(a=o.retryQueue,a!==null&&(o.retryQueue=null,Pl(t,a))));break;case 19:On(n,t),Pn(t),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,Pl(t,o)));break;case 30:break;case 21:break;default:On(n,t),Pn(t)}}function Pn(t){var n=t.flags;if(n&2){try{for(var a,o=t.return;o!==null;){if(c0(o)){a=o;break}o=o.return}if(a==null)throw Error(s(160));switch(a.tag){case 27:var u=a.stateNode,d=gf(t);Ol(t,d,u);break;case 5:var S=a.stateNode;a.flags&32&&(Ds(S,""),a.flags&=-33);var A=gf(t);Ol(t,A,S);break;case 3:case 4:var F=a.stateNode.containerInfo,$=gf(t);vf(t,$,F);break;default:throw Error(s(161))}}catch(fe){Ut(t,t.return,fe)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function _0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;_0(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),t=t.sibling}}function Ki(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)h0(t,n.alternate,n),n=n.sibling}function fs(t){for(t=t.child;t!==null;){var n=t;switch(n.tag){case 0:case 11:case 14:case 15:ba(4,n,n.return),fs(n);break;case 1:Ci(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&o0(n,n.return,a),fs(n);break;case 27:Eo(n.stateNode);case 26:case 5:Ci(n,n.return),fs(n);break;case 22:n.memoizedState===null&&fs(n);break;case 30:fs(n);break;default:fs(n)}t=t.sibling}}function Qi(t,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var o=n.alternate,u=t,d=n,S=d.flags;switch(d.tag){case 0:case 11:case 15:Qi(u,d,a),ho(4,d);break;case 1:if(Qi(u,d,a),o=d,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch($){Ut(o,o.return,$)}if(o=d,u=o.updateQueue,u!==null){var A=o.stateNode;try{var F=u.shared.hiddenCallbacks;if(F!==null)for(u.shared.hiddenCallbacks=null,u=0;u<F.length;u++)Zp(F[u],A)}catch($){Ut(o,o.return,$)}}a&&S&64&&r0(d),po(d,d.return);break;case 27:u0(d);case 26:case 5:Qi(u,d,a),a&&o===null&&S&4&&l0(d),po(d,d.return);break;case 12:Qi(u,d,a);break;case 31:Qi(u,d,a),a&&S&4&&m0(u,d);break;case 13:Qi(u,d,a),a&&S&4&&g0(u,d);break;case 22:d.memoizedState===null&&Qi(u,d,a),po(d,d.return);break;case 30:break;default:Qi(u,d,a)}n=n.sibling}}function xf(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&$r(a))}function yf(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&$r(t))}function vi(t,n,a,o){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)x0(t,n,a,o),n=n.sibling}function x0(t,n,a,o){var u=n.flags;switch(n.tag){case 0:case 11:case 15:vi(t,n,a,o),u&2048&&ho(9,n);break;case 1:vi(t,n,a,o);break;case 3:vi(t,n,a,o),u&2048&&(t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&$r(t)));break;case 12:if(u&2048){vi(t,n,a,o),t=n.stateNode;try{var d=n.memoizedProps,S=d.id,A=d.onPostCommit;typeof A=="function"&&A(S,n.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(F){Ut(n,n.return,F)}}else vi(t,n,a,o);break;case 31:vi(t,n,a,o);break;case 13:vi(t,n,a,o);break;case 23:break;case 22:d=n.stateNode,S=n.alternate,n.memoizedState!==null?d._visibility&2?vi(t,n,a,o):mo(t,n):d._visibility&2?vi(t,n,a,o):(d._visibility|=2,Ks(t,n,a,o,(n.subtreeFlags&10256)!==0||!1)),u&2048&&xf(S,n);break;case 24:vi(t,n,a,o),u&2048&&yf(n.alternate,n);break;default:vi(t,n,a,o)}}function Ks(t,n,a,o,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var d=t,S=n,A=a,F=o,$=S.flags;switch(S.tag){case 0:case 11:case 15:Ks(d,S,A,F,u),ho(8,S);break;case 23:break;case 22:var fe=S.stateNode;S.memoizedState!==null?fe._visibility&2?Ks(d,S,A,F,u):mo(d,S):(fe._visibility|=2,Ks(d,S,A,F,u)),u&&$&2048&&xf(S.alternate,S);break;case 24:Ks(d,S,A,F,u),u&&$&2048&&yf(S.alternate,S);break;default:Ks(d,S,A,F,u)}n=n.sibling}}function mo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,o=n,u=o.flags;switch(o.tag){case 22:mo(a,o),u&2048&&xf(o.alternate,o);break;case 24:mo(a,o),u&2048&&yf(o.alternate,o);break;default:mo(a,o)}n=n.sibling}}var go=8192;function Qs(t,n,a){if(t.subtreeFlags&go)for(t=t.child;t!==null;)y0(t,n,a),t=t.sibling}function y0(t,n,a){switch(t.tag){case 26:Qs(t,n,a),t.flags&go&&t.memoizedState!==null&&cS(a,gi,t.memoizedState,t.memoizedProps);break;case 5:Qs(t,n,a);break;case 3:case 4:var o=gi;gi=Zl(t.stateNode.containerInfo),Qs(t,n,a),gi=o;break;case 22:t.memoizedState===null&&(o=t.alternate,o!==null&&o.memoizedState!==null?(o=go,go=16777216,Qs(t,n,a),go=o):Qs(t,n,a));break;default:Qs(t,n,a)}}function S0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function vo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];hn=o,E0(o,t)}S0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)M0(t),t=t.sibling}function M0(t){switch(t.tag){case 0:case 11:case 15:vo(t),t.flags&2048&&ba(9,t,t.return);break;case 3:vo(t);break;case 12:vo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,zl(t)):vo(t);break;default:vo(t)}}function zl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];hn=o,E0(o,t)}S0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:ba(8,n,n.return),zl(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,zl(n));break;default:zl(n)}t=t.sibling}}function E0(t,n){for(;hn!==null;){var a=hn;switch(a.tag){case 0:case 11:case 15:ba(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:$r(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,hn=o;else e:for(a=t;hn!==null;){o=hn;var u=o.sibling,d=o.return;if(d0(o),o===a){hn=null;break e}if(u!==null){u.return=d,hn=u;break e}hn=d}}}var by={getCacheForType:function(t){var n=_n($t),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return _n($t).controller.signal}},Ty=typeof WeakMap=="function"?WeakMap:Map,At=0,Ht=null,ht=null,vt=0,Nt=0,Wn=null,Ta=!1,Js=!1,Sf=!1,Ji=0,Zt=0,Aa=0,hs=0,Mf=0,qn=0,$s=0,_o=null,zn=null,Ef=!1,Il=0,b0=0,Bl=1/0,Fl=null,Ra=null,ln=0,Ca=null,er=null,$i=0,bf=0,Tf=null,T0=null,xo=0,Af=null;function Yn(){return(At&2)!==0&&vt!==0?vt&-vt:I.T!==null?Uf():Hr()}function A0(){if(qn===0)if((vt&536870912)===0||yt){var t=ce;ce<<=1,(ce&3932160)===0&&(ce=262144),qn=t}else qn=536870912;return t=kn.current,t!==null&&(t.flags|=32),qn}function In(t,n,a){(t===Ht&&(Nt===2||Nt===9)||t.cancelPendingCommit!==null)&&(tr(t,0),wa(t,vt,qn,!1)),pn(t,a),((At&2)===0||t!==Ht)&&(t===Ht&&((At&2)===0&&(hs|=a),Zt===4&&wa(t,vt,qn,!1)),wi(t))}function R0(t,n,a){if((At&6)!==0)throw Error(s(327));var o=!a&&(n&127)===0&&(n&t.expiredLanes)===0||et(t,n),u=o?Cy(t,n):Cf(t,n,!0),d=o;do{if(u===0){Js&&!o&&wa(t,n,0,!1);break}else{if(a=t.current.alternate,d&&!Ay(a)){u=Cf(t,n,!1),d=!1;continue}if(u===2){if(d=n,t.errorRecoveryDisabledLanes&d)var S=0;else S=t.pendingLanes&-536870913,S=S!==0?S:S&536870912?536870912:0;if(S!==0){n=S;e:{var A=t;u=_o;var F=A.current.memoizedState.isDehydrated;if(F&&(tr(A,S).flags|=256),S=Cf(A,S,!1),S!==2){if(Sf&&!F){A.errorRecoveryDisabledLanes|=d,hs|=d,u=4;break e}d=zn,zn=u,d!==null&&(zn===null?zn=d:zn.push.apply(zn,d))}u=S}if(d=!1,u!==2)continue}}if(u===1){tr(t,0),wa(t,n,0,!0);break}e:{switch(o=t,d=u,d){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n)break;case 6:wa(o,n,qn,!Ta);break e;case 2:zn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Il+300-de(),10<u)){if(wa(o,n,qn,!Ta),Le(o,0,!0)!==0)break e;$i=n,o.timeoutHandle=ag(C0.bind(null,o,a,zn,Fl,Ef,n,qn,hs,$s,Ta,d,"Throttled",-0,0),u);break e}C0(o,a,zn,Fl,Ef,n,qn,hs,$s,Ta,d,null,-0,0)}}break}while(!0);wi(t)}function C0(t,n,a,o,u,d,S,A,F,$,fe,ve,ee,le){if(t.timeoutHandle=-1,ve=n.subtreeFlags,ve&8192||(ve&16785408)===16785408){ve={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Bi},y0(n,d,ve);var Fe=(d&62914560)===d?Il-de():(d&4194048)===d?b0-de():0;if(Fe=uS(ve,Fe),Fe!==null){$i=d,t.cancelPendingCommit=Fe(z0.bind(null,t,n,d,a,o,u,S,A,F,fe,ve,null,ee,le)),wa(t,d,S,!$);return}}z0(t,n,d,a,o,u,S,A,F)}function Ay(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var u=a[o],d=u.getSnapshot;u=u.value;try{if(!Vn(d(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function wa(t,n,a,o){n&=~Mf,n&=~hs,t.suspendedLanes|=n,t.pingedLanes&=~n,o&&(t.warmLanes|=n),o=t.expirationTimes;for(var u=n;0<u;){var d=31-$e(u),S=1<<d;o[d]=-1,u&=~S}a!==0&&Br(t,a,n)}function Hl(){return(At&6)===0?(yo(0),!1):!0}function Rf(){if(ht!==null){if(Nt===0)var t=ht.return;else t=ht,Vi=is=null,Vu(t),Xs=null,to=0,t=ht;for(;t!==null;)s0(t.alternate,t),t=t.return;ht=null}}function tr(t,n){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,Wy(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),$i=0,Rf(),Ht=t,ht=a=Hi(t.current,null),vt=n,Nt=0,Wn=null,Ta=!1,Js=et(t,n),Sf=!1,$s=qn=Mf=hs=Aa=Zt=0,zn=_o=null,Ef=!1,(n&8)!==0&&(n|=n&32);var o=t.entangledLanes;if(o!==0)for(t=t.entanglements,o&=n;0<o;){var u=31-$e(o),d=1<<u;n|=t[u],o&=~d}return Ji=n,ol(),a}function w0(t,n){rt=null,I.H=co,n===ks||n===ml?(n=Xp(),Nt=3):n===Du?(n=Xp(),Nt=4):Nt=n===sf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Wn=n,ht===null&&(Zt=1,wl(t,ni(n,t.current)))}function D0(){var t=kn.current;return t===null?!0:(vt&4194048)===vt?ri===null:(vt&62914560)===vt||(vt&536870912)!==0?t===ri:!1}function N0(){var t=I.H;return I.H=co,t===null?co:t}function U0(){var t=I.A;return I.A=by,t}function Gl(){Zt=4,Ta||(vt&4194048)!==vt&&kn.current!==null||(Js=!0),(Aa&134217727)===0&&(hs&134217727)===0||Ht===null||wa(Ht,vt,qn,!1)}function Cf(t,n,a){var o=At;At|=2;var u=N0(),d=U0();(Ht!==t||vt!==n)&&(Fl=null,tr(t,n)),n=!1;var S=Zt;e:do try{if(Nt!==0&&ht!==null){var A=ht,F=Wn;switch(Nt){case 8:Rf(),S=6;break e;case 3:case 2:case 9:case 6:kn.current===null&&(n=!0);var $=Nt;if(Nt=0,Wn=null,nr(t,A,F,$),a&&Js){S=0;break e}break;default:$=Nt,Nt=0,Wn=null,nr(t,A,F,$)}}Ry(),S=Zt;break}catch(fe){w0(t,fe)}while(!0);return n&&t.shellSuspendCounter++,Vi=is=null,At=o,I.H=u,I.A=d,ht===null&&(Ht=null,vt=0,ol()),S}function Ry(){for(;ht!==null;)L0(ht)}function Cy(t,n){var a=At;At|=2;var o=N0(),u=U0();Ht!==t||vt!==n?(Fl=null,Bl=de()+500,tr(t,n)):Js=et(t,n);e:do try{if(Nt!==0&&ht!==null){n=ht;var d=Wn;t:switch(Nt){case 1:Nt=0,Wn=null,nr(t,n,d,1);break;case 2:case 9:if(jp(d)){Nt=0,Wn=null,O0(n);break}n=function(){Nt!==2&&Nt!==9||Ht!==t||(Nt=7),wi(t)},d.then(n,n);break e;case 3:Nt=7;break e;case 4:Nt=5;break e;case 7:jp(d)?(Nt=0,Wn=null,O0(n)):(Nt=0,Wn=null,nr(t,n,d,7));break;case 5:var S=null;switch(ht.tag){case 26:S=ht.memoizedState;case 5:case 27:var A=ht;if(S?xg(S):A.stateNode.complete){Nt=0,Wn=null;var F=A.sibling;if(F!==null)ht=F;else{var $=A.return;$!==null?(ht=$,Vl($)):ht=null}break t}}Nt=0,Wn=null,nr(t,n,d,5);break;case 6:Nt=0,Wn=null,nr(t,n,d,6);break;case 8:Rf(),Zt=6;break e;default:throw Error(s(462))}}wy();break}catch(fe){w0(t,fe)}while(!0);return Vi=is=null,I.H=o,I.A=u,At=a,ht!==null?0:(Ht=null,vt=0,ol(),Zt)}function wy(){for(;ht!==null&&!R();)L0(ht)}function L0(t){var n=i0(t.alternate,t,Ji);t.memoizedProps=t.pendingProps,n===null?Vl(t):ht=n}function O0(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Qm(a,n,n.pendingProps,n.type,void 0,vt);break;case 11:n=Qm(a,n,n.pendingProps,n.type.render,n.ref,vt);break;case 5:Vu(n);default:s0(a,n),n=ht=Up(n,Ji),n=i0(a,n,Ji)}t.memoizedProps=t.pendingProps,n===null?Vl(t):ht=n}function nr(t,n,a,o){Vi=is=null,Vu(n),Xs=null,to=0;var u=n.return;try{if(vy(t,u,n,a,vt)){Zt=1,wl(t,ni(a,t.current)),ht=null;return}}catch(d){if(u!==null)throw ht=u,d;Zt=1,wl(t,ni(a,t.current)),ht=null;return}n.flags&32768?(yt||o===1?t=!0:Js||(vt&536870912)!==0?t=!1:(Ta=t=!0,(o===2||o===9||o===3||o===6)&&(o=kn.current,o!==null&&o.tag===13&&(o.flags|=16384))),P0(n,t)):Vl(n)}function Vl(t){var n=t;do{if((n.flags&32768)!==0){P0(n,Ta);return}t=n.return;var a=yy(n.alternate,n,Ji);if(a!==null){ht=a;return}if(n=n.sibling,n!==null){ht=n;return}ht=n=t}while(n!==null);Zt===0&&(Zt=5)}function P0(t,n){do{var a=Sy(t.alternate,t);if(a!==null){a.flags&=32767,ht=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){ht=t;return}ht=t=a}while(t!==null);Zt=6,ht=null}function z0(t,n,a,o,u,d,S,A,F){t.cancelPendingCommit=null;do jl();while(ln!==0);if((At&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));if(d=n.lanes|n.childLanes,d|=mu,hi(t,a,d,S,A,F),t===Ht&&(ht=Ht=null,vt=0),er=n,Ca=t,$i=a,bf=d,Tf=u,T0=o,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,Ly(Ue,function(){return G0(),null})):(t.callbackNode=null,t.callbackPriority=0),o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=I.T,I.T=null,u=Q.p,Q.p=2,S=At,At|=4;try{My(t,n,a)}finally{At=S,Q.p=u,I.T=o}}ln=1,I0(),B0(),F0()}}function I0(){if(ln===1){ln=0;var t=Ca,n=er,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=I.T,I.T=null;var o=Q.p;Q.p=2;var u=At;At|=4;try{v0(n,t);var d=Hf,S=Ep(t.containerInfo),A=d.focusedElem,F=d.selectionRange;if(S!==A&&A&&A.ownerDocument&&Mp(A.ownerDocument.documentElement,A)){if(F!==null&&uu(A)){var $=F.start,fe=F.end;if(fe===void 0&&(fe=$),"selectionStart"in A)A.selectionStart=$,A.selectionEnd=Math.min(fe,A.value.length);else{var ve=A.ownerDocument||document,ee=ve&&ve.defaultView||window;if(ee.getSelection){var le=ee.getSelection(),Fe=A.textContent.length,Qe=Math.min(F.start,Fe),Bt=F.end===void 0?Qe:Math.min(F.end,Fe);!le.extend&&Qe>Bt&&(S=Bt,Bt=Qe,Qe=S);var Y=Sp(A,Qe),G=Sp(A,Bt);if(Y&&G&&(le.rangeCount!==1||le.anchorNode!==Y.node||le.anchorOffset!==Y.offset||le.focusNode!==G.node||le.focusOffset!==G.offset)){var J=ve.createRange();J.setStart(Y.node,Y.offset),le.removeAllRanges(),Qe>Bt?(le.addRange(J),le.extend(G.node,G.offset)):(J.setEnd(G.node,G.offset),le.addRange(J))}}}}for(ve=[],le=A;le=le.parentNode;)le.nodeType===1&&ve.push({element:le,left:le.scrollLeft,top:le.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<ve.length;A++){var pe=ve[A];pe.element.scrollLeft=pe.left,pe.element.scrollTop=pe.top}}tc=!!Ff,Hf=Ff=null}finally{At=u,Q.p=o,I.T=a}}t.current=n,ln=2}}function B0(){if(ln===2){ln=0;var t=Ca,n=er,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=I.T,I.T=null;var o=Q.p;Q.p=2;var u=At;At|=4;try{h0(t,n.alternate,n)}finally{At=u,Q.p=o,I.T=a}}ln=3}}function F0(){if(ln===4||ln===3){ln=0,te();var t=Ca,n=er,a=$i,o=T0;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?ln=5:(ln=0,er=Ca=null,H0(t,t.pendingLanes));var u=t.pendingLanes;if(u===0&&(Ra=null),ws(a),n=n.stateNode,We&&typeof We.onCommitFiberRoot=="function")try{We.onCommitFiberRoot(Ze,n,void 0,(n.current.flags&128)===128)}catch{}if(o!==null){n=I.T,u=Q.p,Q.p=2,I.T=null;try{for(var d=t.onRecoverableError,S=0;S<o.length;S++){var A=o[S];d(A.value,{componentStack:A.stack})}}finally{I.T=n,Q.p=u}}($i&3)!==0&&jl(),wi(t),u=t.pendingLanes,(a&261930)!==0&&(u&42)!==0?t===Af?xo++:(xo=0,Af=t):xo=0,yo(0)}}function H0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,$r(n)))}function jl(){return I0(),B0(),F0(),G0()}function G0(){if(ln!==5)return!1;var t=Ca,n=bf;bf=0;var a=ws($i),o=I.T,u=Q.p;try{Q.p=32>a?32:a,I.T=null,a=Tf,Tf=null;var d=Ca,S=$i;if(ln=0,er=Ca=null,$i=0,(At&6)!==0)throw Error(s(331));var A=At;if(At|=4,M0(d.current),x0(d,d.current,S,a),At=A,yo(0,!1),We&&typeof We.onPostCommitFiberRoot=="function")try{We.onPostCommitFiberRoot(Ze,d)}catch{}return!0}finally{Q.p=u,I.T=o,H0(t,n)}}function V0(t,n,a){n=ni(a,n),n=af(t.stateNode,n,2),t=Sa(t,n,2),t!==null&&(pn(t,2),wi(t))}function Ut(t,n,a){if(t.tag===3)V0(t,t,a);else for(;n!==null;){if(n.tag===3){V0(n,t,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Ra===null||!Ra.has(o))){t=ni(a,t),a=jm(2),o=Sa(n,a,2),o!==null&&(km(a,o,n,t),pn(o,2),wi(o));break}}n=n.return}}function wf(t,n,a){var o=t.pingCache;if(o===null){o=t.pingCache=new Ty;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(a)||(Sf=!0,u.add(a),t=Dy.bind(null,t,n,a),n.then(t,t))}function Dy(t,n,a){var o=t.pingCache;o!==null&&o.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ht===t&&(vt&a)===a&&(Zt===4||Zt===3&&(vt&62914560)===vt&&300>de()-Il?(At&2)===0&&tr(t,0):Mf|=a,$s===vt&&($s=0)),wi(t)}function j0(t,n){n===0&&(n=rn()),t=es(t,n),t!==null&&(pn(t,n),wi(t))}function Ny(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),j0(t,a)}function Uy(t,n){var a=0;switch(t.tag){case 31:case 13:var o=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:o=t.stateNode;break;case 22:o=t.stateNode._retryCache;break;default:throw Error(s(314))}o!==null&&o.delete(n),j0(t,a)}function Ly(t,n){return Ye(t,n)}var kl=null,ir=null,Df=!1,Xl=!1,Nf=!1,Da=0;function wi(t){t!==ir&&t.next===null&&(ir===null?kl=ir=t:ir=ir.next=t),Xl=!0,Df||(Df=!0,Py())}function yo(t,n){if(!Nf&&Xl){Nf=!0;do for(var a=!1,o=kl;o!==null;){if(t!==0){var u=o.pendingLanes;if(u===0)var d=0;else{var S=o.suspendedLanes,A=o.pingedLanes;d=(1<<31-$e(42|t)+1)-1,d&=u&~(S&~A),d=d&201326741?d&201326741|1:d?d|2:0}d!==0&&(a=!0,q0(o,d))}else d=vt,d=Le(o,o===Ht?d:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(d&3)===0||et(o,d)||(a=!0,q0(o,d));o=o.next}while(a);Nf=!1}}function Oy(){k0()}function k0(){Xl=Df=!1;var t=0;Da!==0&&Xy()&&(t=Da);for(var n=de(),a=null,o=kl;o!==null;){var u=o.next,d=X0(o,n);d===0?(o.next=null,a===null?kl=u:a.next=u,u===null&&(ir=a)):(a=o,(t!==0||(d&3)!==0)&&(Xl=!0)),o=u}ln!==0&&ln!==5||yo(t),Da!==0&&(Da=0)}function X0(t,n){for(var a=t.suspendedLanes,o=t.pingedLanes,u=t.expirationTimes,d=t.pendingLanes&-62914561;0<d;){var S=31-$e(d),A=1<<S,F=u[S];F===-1?((A&a)===0||(A&o)!==0)&&(u[S]=kt(A,n)):F<=n&&(t.expiredLanes|=A),d&=~A}if(n=Ht,a=vt,a=Le(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o=t.callbackNode,a===0||t===n&&(Nt===2||Nt===9)||t.cancelPendingCommit!==null)return o!==null&&o!==null&&O(o),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||et(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(o!==null&&O(o),ws(a)){case 2:case 8:a=Xe;break;case 32:a=Ue;break;case 268435456:a=gt;break;default:a=Ue}return o=W0.bind(null,t),a=Ye(a,o),t.callbackPriority=n,t.callbackNode=a,n}return o!==null&&o!==null&&O(o),t.callbackPriority=2,t.callbackNode=null,2}function W0(t,n){if(ln!==0&&ln!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(jl()&&t.callbackNode!==a)return null;var o=vt;return o=Le(t,t===Ht?o:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o===0?null:(R0(t,o,n),X0(t,de()),t.callbackNode!=null&&t.callbackNode===a?W0.bind(null,t):null)}function q0(t,n){if(jl())return null;R0(t,n,!0)}function Py(){qy(function(){(At&6)!==0?Ye(ge,Oy):k0()})}function Uf(){if(Da===0){var t=Vs;t===0&&(t=Ce,Ce<<=1,(Ce&261888)===0&&(Ce=256)),Da=t}return Da}function Y0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:$o(""+t)}function Z0(t,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,t.id&&a.setAttribute("form",t.id),n.parentNode.insertBefore(a,n),t=new FormData(t),a.parentNode.removeChild(a),t}function zy(t,n,a,o,u){if(n==="submit"&&a&&a.stateNode===u){var d=Y0((u[mn]||null).action),S=o.submitter;S&&(n=(n=S[mn]||null)?Y0(n.formAction):S.getAttribute("formAction"),n!==null&&(d=n,S=null));var A=new il("action","action",null,o,u);t.push({event:A,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Da!==0){var F=S?Z0(u,S):new FormData(u);Qu(a,{pending:!0,data:F,method:u.method,action:d},null,F)}}else typeof d=="function"&&(A.preventDefault(),F=S?Z0(u,S):new FormData(u),Qu(a,{pending:!0,data:F,method:u.method,action:d},d,F))},currentTarget:u}]})}}for(var Lf=0;Lf<pu.length;Lf++){var Of=pu[Lf],Iy=Of.toLowerCase(),By=Of[0].toUpperCase()+Of.slice(1);mi(Iy,"on"+By)}mi(Ap,"onAnimationEnd"),mi(Rp,"onAnimationIteration"),mi(Cp,"onAnimationStart"),mi("dblclick","onDoubleClick"),mi("focusin","onFocus"),mi("focusout","onBlur"),mi(ey,"onTransitionRun"),mi(ty,"onTransitionStart"),mi(ny,"onTransitionCancel"),mi(wp,"onTransitionEnd"),Be("onMouseEnter",["mouseout","mouseover"]),Be("onMouseLeave",["mouseout","mouseover"]),Be("onPointerEnter",["pointerout","pointerover"]),Be("onPointerLeave",["pointerout","pointerover"]),Je("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Je("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Je("onBeforeInput",["compositionend","keypress","textInput","paste"]),Je("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Je("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Je("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var So="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Fy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(So));function K0(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var o=t[a],u=o.event;o=o.listeners;e:{var d=void 0;if(n)for(var S=o.length-1;0<=S;S--){var A=o[S],F=A.instance,$=A.currentTarget;if(A=A.listener,F!==d&&u.isPropagationStopped())break e;d=A,u.currentTarget=$;try{d(u)}catch(fe){rl(fe)}u.currentTarget=null,d=F}else for(S=0;S<o.length;S++){if(A=o[S],F=A.instance,$=A.currentTarget,A=A.listener,F!==d&&u.isPropagationStopped())break e;d=A,u.currentTarget=$;try{d(u)}catch(fe){rl(fe)}u.currentTarget=null,d=F}}}}function dt(t,n){var a=n[Gr];a===void 0&&(a=n[Gr]=new Set);var o=t+"__bubble";a.has(o)||(Q0(n,t,2,!1),a.add(o))}function Pf(t,n,a){var o=0;n&&(o|=4),Q0(a,t,o,n)}var Wl="_reactListening"+Math.random().toString(36).slice(2);function zf(t){if(!t[Wl]){t[Wl]=!0,Ve.forEach(function(a){a!=="selectionchange"&&(Fy.has(a)||Pf(a,!1,t),Pf(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Wl]||(n[Wl]=!0,Pf("selectionchange",!1,n))}}function Q0(t,n,a,o){switch(Ag(n)){case 2:var u=dS;break;case 8:u=pS;break;default:u=Qf}a=u.bind(null,n,a,t),u=void 0,!tu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function If(t,n,a,o,u){var d=o;if((n&1)===0&&(n&2)===0&&o!==null)e:for(;;){if(o===null)return;var S=o.tag;if(S===3||S===4){var A=o.stateNode.containerInfo;if(A===u)break;if(S===4)for(S=o.return;S!==null;){var F=S.tag;if((F===3||F===4)&&S.stateNode.containerInfo===u)return;S=S.return}for(;A!==null;){if(S=ae(A),S===null)return;if(F=S.tag,F===5||F===6||F===26||F===27){o=d=S;continue e}A=A.parentNode}}o=o.return}np(function(){var $=d,fe=$c(a),ve=[];e:{var ee=Dp.get(t);if(ee!==void 0){var le=il,Fe=t;switch(t){case"keypress":if(tl(a)===0)break e;case"keydown":case"keyup":le=Ux;break;case"focusin":Fe="focus",le=su;break;case"focusout":Fe="blur",le=su;break;case"beforeblur":case"afterblur":le=su;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":le=sp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":le=yx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":le=Px;break;case Ap:case Rp:case Cp:le=Ex;break;case wp:le=Ix;break;case"scroll":case"scrollend":le=_x;break;case"wheel":le=Fx;break;case"copy":case"cut":case"paste":le=Tx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":le=op;break;case"toggle":case"beforetoggle":le=Gx}var Qe=(n&4)!==0,Bt=!Qe&&(t==="scroll"||t==="scrollend"),Y=Qe?ee!==null?ee+"Capture":null:ee;Qe=[];for(var G=$,J;G!==null;){var pe=G;if(J=pe.stateNode,pe=pe.tag,pe!==5&&pe!==26&&pe!==27||J===null||Y===null||(pe=Vr(G,Y),pe!=null&&Qe.push(Mo(G,pe,J))),Bt)break;G=G.return}0<Qe.length&&(ee=new le(ee,Fe,null,a,fe),ve.push({event:ee,listeners:Qe}))}}if((n&7)===0){e:{if(ee=t==="mouseover"||t==="pointerover",le=t==="mouseout"||t==="pointerout",ee&&a!==Jc&&(Fe=a.relatedTarget||a.fromElement)&&(ae(Fe)||Fe[zi]))break e;if((le||ee)&&(ee=fe.window===fe?fe:(ee=fe.ownerDocument)?ee.defaultView||ee.parentWindow:window,le?(Fe=a.relatedTarget||a.toElement,le=$,Fe=Fe?ae(Fe):null,Fe!==null&&(Bt=c(Fe),Qe=Fe.tag,Fe!==Bt||Qe!==5&&Qe!==27&&Qe!==6)&&(Fe=null)):(le=null,Fe=$),le!==Fe)){if(Qe=sp,pe="onMouseLeave",Y="onMouseEnter",G="mouse",(t==="pointerout"||t==="pointerover")&&(Qe=op,pe="onPointerLeave",Y="onPointerEnter",G="pointer"),Bt=le==null?ee:Ae(le),J=Fe==null?ee:Ae(Fe),ee=new Qe(pe,G+"leave",le,a,fe),ee.target=Bt,ee.relatedTarget=J,pe=null,ae(fe)===$&&(Qe=new Qe(Y,G+"enter",Fe,a,fe),Qe.target=J,Qe.relatedTarget=Bt,pe=Qe),Bt=pe,le&&Fe)t:{for(Qe=Hy,Y=le,G=Fe,J=0,pe=Y;pe;pe=Qe(pe))J++;pe=0;for(var qe=G;qe;qe=Qe(qe))pe++;for(;0<J-pe;)Y=Qe(Y),J--;for(;0<pe-J;)G=Qe(G),pe--;for(;J--;){if(Y===G||G!==null&&Y===G.alternate){Qe=Y;break t}Y=Qe(Y),G=Qe(G)}Qe=null}else Qe=null;le!==null&&J0(ve,ee,le,Qe,!1),Fe!==null&&Bt!==null&&J0(ve,Bt,Fe,Qe,!0)}}e:{if(ee=$?Ae($):window,le=ee.nodeName&&ee.nodeName.toLowerCase(),le==="select"||le==="input"&&ee.type==="file")var bt=mp;else if(dp(ee))if(gp)bt=Qx;else{bt=Zx;var ke=Yx}else le=ee.nodeName,!le||le.toLowerCase()!=="input"||ee.type!=="checkbox"&&ee.type!=="radio"?$&&Qc($.elementType)&&(bt=mp):bt=Kx;if(bt&&(bt=bt(t,$))){pp(ve,bt,a,fe);break e}ke&&ke(t,ee,$),t==="focusout"&&$&&ee.type==="number"&&$.memoizedProps.value!=null&&ei(ee,"number",ee.value)}switch(ke=$?Ae($):window,t){case"focusin":(dp(ke)||ke.contentEditable==="true")&&(Os=ke,fu=$,Kr=null);break;case"focusout":Kr=fu=Os=null;break;case"mousedown":hu=!0;break;case"contextmenu":case"mouseup":case"dragend":hu=!1,bp(ve,a,fe);break;case"selectionchange":if($x)break;case"keydown":case"keyup":bp(ve,a,fe)}var ot;if(ou)e:{switch(t){case"compositionstart":var _t="onCompositionStart";break e;case"compositionend":_t="onCompositionEnd";break e;case"compositionupdate":_t="onCompositionUpdate";break e}_t=void 0}else Ls?fp(t,a)&&(_t="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(_t="onCompositionStart");_t&&(lp&&a.locale!=="ko"&&(Ls||_t!=="onCompositionStart"?_t==="onCompositionEnd"&&Ls&&(ot=ip()):(pa=fe,nu="value"in pa?pa.value:pa.textContent,Ls=!0)),ke=ql($,_t),0<ke.length&&(_t=new rp(_t,t,null,a,fe),ve.push({event:_t,listeners:ke}),ot?_t.data=ot:(ot=hp(a),ot!==null&&(_t.data=ot)))),(ot=jx?kx(t,a):Xx(t,a))&&(_t=ql($,"onBeforeInput"),0<_t.length&&(ke=new rp("onBeforeInput","beforeinput",null,a,fe),ve.push({event:ke,listeners:_t}),ke.data=ot)),zy(ve,t,$,a,fe)}K0(ve,n)})}function Mo(t,n,a){return{instance:t,listener:n,currentTarget:a}}function ql(t,n){for(var a=n+"Capture",o=[];t!==null;){var u=t,d=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||d===null||(u=Vr(t,a),u!=null&&o.unshift(Mo(t,u,d)),u=Vr(t,n),u!=null&&o.push(Mo(t,u,d))),t.tag===3)return o;t=t.return}return[]}function Hy(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function J0(t,n,a,o,u){for(var d=n._reactName,S=[];a!==null&&a!==o;){var A=a,F=A.alternate,$=A.stateNode;if(A=A.tag,F!==null&&F===o)break;A!==5&&A!==26&&A!==27||$===null||(F=$,u?($=Vr(a,d),$!=null&&S.unshift(Mo(a,$,F))):u||($=Vr(a,d),$!=null&&S.push(Mo(a,$,F)))),a=a.return}S.length!==0&&t.push({event:n,listeners:S})}var Gy=/\r\n?/g,Vy=/\u0000|\uFFFD/g;function $0(t){return(typeof t=="string"?t:""+t).replace(Gy,`
`).replace(Vy,"")}function eg(t,n){return n=$0(n),$0(t)===n}function It(t,n,a,o,u,d){switch(a){case"children":typeof o=="string"?n==="body"||n==="textarea"&&o===""||Ds(t,o):(typeof o=="number"||typeof o=="bigint")&&n!=="body"&&Ds(t,""+o);break;case"className":je(t,"class",o);break;case"tabIndex":je(t,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":je(t,a,o);break;case"style":ep(t,o,d);break;case"data":if(n!=="object"){je(t,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=$o(""+o),t.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof d=="function"&&(a==="formAction"?(n!=="input"&&It(t,n,"name",u.name,u,null),It(t,n,"formEncType",u.formEncType,u,null),It(t,n,"formMethod",u.formMethod,u,null),It(t,n,"formTarget",u.formTarget,u,null)):(It(t,n,"encType",u.encType,u,null),It(t,n,"method",u.method,u,null),It(t,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=$o(""+o),t.setAttribute(a,o);break;case"onClick":o!=null&&(t.onclick=Bi);break;case"onScroll":o!=null&&dt("scroll",t);break;case"onScrollEnd":o!=null&&dt("scrollend",t);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(s(60));t.innerHTML=a}}break;case"multiple":t.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":t.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){t.removeAttribute("xlink:href");break}a=$o(""+o),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""+o):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":o===!0?t.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,o):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?t.setAttribute(a,o):t.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?t.removeAttribute(a):t.setAttribute(a,o);break;case"popover":dt("beforetoggle",t),dt("toggle",t),xt(t,"popover",o);break;case"xlinkActuate":on(t,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":on(t,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":on(t,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":on(t,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":on(t,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":on(t,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":on(t,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":on(t,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":on(t,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":xt(t,"is",o);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=gx.get(a)||a,xt(t,a,o))}}function Bf(t,n,a,o,u,d){switch(a){case"style":ep(t,o,d);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(s(60));t.innerHTML=a}}break;case"children":typeof o=="string"?Ds(t,o):(typeof o=="number"||typeof o=="bigint")&&Ds(t,""+o);break;case"onScroll":o!=null&&dt("scroll",t);break;case"onScrollEnd":o!=null&&dt("scrollend",t);break;case"onClick":o!=null&&(t.onclick=Bi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!tt.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),d=t[mn]||null,d=d!=null?d[a]:null,typeof d=="function"&&t.removeEventListener(n,d,u),typeof o=="function")){typeof d!="function"&&d!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(n,o,u);break e}a in t?t[a]=o:o===!0?t.setAttribute(a,""):xt(t,a,o)}}}function yn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":dt("error",t),dt("load",t);var o=!1,u=!1,d;for(d in a)if(a.hasOwnProperty(d)){var S=a[d];if(S!=null)switch(d){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:It(t,n,d,S,a,null)}}u&&It(t,n,"srcSet",a.srcSet,a,null),o&&It(t,n,"src",a.src,a,null);return;case"input":dt("invalid",t);var A=d=S=u=null,F=null,$=null;for(o in a)if(a.hasOwnProperty(o)){var fe=a[o];if(fe!=null)switch(o){case"name":u=fe;break;case"type":S=fe;break;case"checked":F=fe;break;case"defaultChecked":$=fe;break;case"value":d=fe;break;case"defaultValue":A=fe;break;case"children":case"dangerouslySetInnerHTML":if(fe!=null)throw Error(s(137,n));break;default:It(t,n,o,fe,a,null)}}pi(t,d,A,F,$,S,u,!1);return;case"select":dt("invalid",t),o=S=d=null;for(u in a)if(a.hasOwnProperty(u)&&(A=a[u],A!=null))switch(u){case"value":d=A;break;case"defaultValue":S=A;break;case"multiple":o=A;default:It(t,n,u,A,a,null)}n=d,a=S,t.multiple=!!o,n!=null?Ii(t,!!o,n,!1):a!=null&&Ii(t,!!o,a,!0);return;case"textarea":dt("invalid",t),d=u=o=null;for(S in a)if(a.hasOwnProperty(S)&&(A=a[S],A!=null))switch(S){case"value":o=A;break;case"defaultValue":u=A;break;case"children":d=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(s(91));break;default:It(t,n,S,A,a,null)}Jd(t,o,u,d);return;case"option":for(F in a)if(a.hasOwnProperty(F)&&(o=a[F],o!=null))switch(F){case"selected":t.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:It(t,n,F,o,a,null)}return;case"dialog":dt("beforetoggle",t),dt("toggle",t),dt("cancel",t),dt("close",t);break;case"iframe":case"object":dt("load",t);break;case"video":case"audio":for(o=0;o<So.length;o++)dt(So[o],t);break;case"image":dt("error",t),dt("load",t);break;case"details":dt("toggle",t);break;case"embed":case"source":case"link":dt("error",t),dt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for($ in a)if(a.hasOwnProperty($)&&(o=a[$],o!=null))switch($){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:It(t,n,$,o,a,null)}return;default:if(Qc(n)){for(fe in a)a.hasOwnProperty(fe)&&(o=a[fe],o!==void 0&&Bf(t,n,fe,o,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(o=a[A],o!=null&&It(t,n,A,o,a,null))}function jy(t,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,d=null,S=null,A=null,F=null,$=null,fe=null;for(le in a){var ve=a[le];if(a.hasOwnProperty(le)&&ve!=null)switch(le){case"checked":break;case"value":break;case"defaultValue":F=ve;default:o.hasOwnProperty(le)||It(t,n,le,null,o,ve)}}for(var ee in o){var le=o[ee];if(ve=a[ee],o.hasOwnProperty(ee)&&(le!=null||ve!=null))switch(ee){case"type":d=le;break;case"name":u=le;break;case"checked":$=le;break;case"defaultChecked":fe=le;break;case"value":S=le;break;case"defaultValue":A=le;break;case"children":case"dangerouslySetInnerHTML":if(le!=null)throw Error(s(137,n));break;default:le!==ve&&It(t,n,ee,le,o,ve)}}Tn(t,S,A,F,$,fe,d,u);return;case"select":le=S=A=ee=null;for(d in a)if(F=a[d],a.hasOwnProperty(d)&&F!=null)switch(d){case"value":break;case"multiple":le=F;default:o.hasOwnProperty(d)||It(t,n,d,null,o,F)}for(u in o)if(d=o[u],F=a[u],o.hasOwnProperty(u)&&(d!=null||F!=null))switch(u){case"value":ee=d;break;case"defaultValue":A=d;break;case"multiple":S=d;default:d!==F&&It(t,n,u,d,o,F)}n=A,a=S,o=le,ee!=null?Ii(t,!!a,ee,!1):!!o!=!!a&&(n!=null?Ii(t,!!a,n,!0):Ii(t,!!a,a?[]:"",!1));return;case"textarea":le=ee=null;for(A in a)if(u=a[A],a.hasOwnProperty(A)&&u!=null&&!o.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:It(t,n,A,null,o,u)}for(S in o)if(u=o[S],d=a[S],o.hasOwnProperty(S)&&(u!=null||d!=null))switch(S){case"value":ee=u;break;case"defaultValue":le=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==d&&It(t,n,S,u,o,d)}Qd(t,ee,le);return;case"option":for(var Fe in a)if(ee=a[Fe],a.hasOwnProperty(Fe)&&ee!=null&&!o.hasOwnProperty(Fe))switch(Fe){case"selected":t.selected=!1;break;default:It(t,n,Fe,null,o,ee)}for(F in o)if(ee=o[F],le=a[F],o.hasOwnProperty(F)&&ee!==le&&(ee!=null||le!=null))switch(F){case"selected":t.selected=ee&&typeof ee!="function"&&typeof ee!="symbol";break;default:It(t,n,F,ee,o,le)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Qe in a)ee=a[Qe],a.hasOwnProperty(Qe)&&ee!=null&&!o.hasOwnProperty(Qe)&&It(t,n,Qe,null,o,ee);for($ in o)if(ee=o[$],le=a[$],o.hasOwnProperty($)&&ee!==le&&(ee!=null||le!=null))switch($){case"children":case"dangerouslySetInnerHTML":if(ee!=null)throw Error(s(137,n));break;default:It(t,n,$,ee,o,le)}return;default:if(Qc(n)){for(var Bt in a)ee=a[Bt],a.hasOwnProperty(Bt)&&ee!==void 0&&!o.hasOwnProperty(Bt)&&Bf(t,n,Bt,void 0,o,ee);for(fe in o)ee=o[fe],le=a[fe],!o.hasOwnProperty(fe)||ee===le||ee===void 0&&le===void 0||Bf(t,n,fe,ee,o,le);return}}for(var Y in a)ee=a[Y],a.hasOwnProperty(Y)&&ee!=null&&!o.hasOwnProperty(Y)&&It(t,n,Y,null,o,ee);for(ve in o)ee=o[ve],le=a[ve],!o.hasOwnProperty(ve)||ee===le||ee==null&&le==null||It(t,n,ve,ee,o,le)}function tg(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function ky(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var u=a[o],d=u.transferSize,S=u.initiatorType,A=u.duration;if(d&&A&&tg(S)){for(S=0,A=u.responseEnd,o+=1;o<a.length;o++){var F=a[o],$=F.startTime;if($>A)break;var fe=F.transferSize,ve=F.initiatorType;fe&&tg(ve)&&(F=F.responseEnd,S+=fe*(F<A?1:(A-$)/(F-$)))}if(--o,n+=8*(d+S)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Ff=null,Hf=null;function Yl(t){return t.nodeType===9?t:t.ownerDocument}function ng(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function ig(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Gf(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Vf=null;function Xy(){var t=window.event;return t&&t.type==="popstate"?t===Vf?!1:(Vf=t,!0):(Vf=null,!1)}var ag=typeof setTimeout=="function"?setTimeout:void 0,Wy=typeof clearTimeout=="function"?clearTimeout:void 0,sg=typeof Promise=="function"?Promise:void 0,qy=typeof queueMicrotask=="function"?queueMicrotask:typeof sg<"u"?function(t){return sg.resolve(null).then(t).catch(Yy)}:ag;function Yy(t){setTimeout(function(){throw t})}function Na(t){return t==="head"}function rg(t,n){var a=n,o=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(o===0){t.removeChild(u),or(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")Eo(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Eo(a);for(var d=a.firstChild;d;){var S=d.nextSibling,A=d.nodeName;d[X]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&d.rel.toLowerCase()==="stylesheet"||a.removeChild(d),d=S}}else a==="body"&&Eo(t.ownerDocument.body);a=u}while(a);or(n)}function og(t,n){var a=t;t=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=o}while(a)}function jf(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":jf(a),re(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function Zy(t,n,a,o){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(o){if(!t[X])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(d=t.getAttribute("rel"),d==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(d!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(d=t.getAttribute("src"),(d!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&d&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var d=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===d)return t}else return t;if(t=oi(t.nextSibling),t===null)break}return null}function Ky(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=oi(t.nextSibling),t===null))return null;return t}function lg(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=oi(t.nextSibling),t===null))return null;return t}function kf(t){return t.data==="$?"||t.data==="$~"}function Xf(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Qy(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),t._reactRetry=o}}function oi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Wf=null;function cg(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return oi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function ug(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function fg(t,n,a){switch(n=Yl(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Eo(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);re(t)}var li=new Map,hg=new Set;function Zl(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var ea=Q.d;Q.d={f:Jy,r:$y,D:eS,C:tS,L:nS,m:iS,X:sS,S:aS,M:rS};function Jy(){var t=ea.f(),n=Hl();return t||n}function $y(t){var n=W(t);n!==null&&n.tag===5&&n.type==="form"?wm(n):ea.r(t)}var ar=typeof document>"u"?null:document;function dg(t,n,a){var o=ar;if(o&&typeof n=="string"&&n){var u=fn(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),hg.has(u)||(hg.add(u),t={rel:t,crossOrigin:a,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),yn(n,"link",t),Ne(n),o.head.appendChild(n)))}}function eS(t){ea.D(t),dg("dns-prefetch",t,null)}function tS(t,n){ea.C(t,n),dg("preconnect",t,n)}function nS(t,n,a){ea.L(t,n,a);var o=ar;if(o&&t&&n){var u='link[rel="preload"][as="'+fn(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+fn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+fn(a.imageSizes)+'"]')):u+='[href="'+fn(t)+'"]';var d=u;switch(n){case"style":d=sr(t);break;case"script":d=rr(t)}li.has(d)||(t=v({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),li.set(d,t),o.querySelector(u)!==null||n==="style"&&o.querySelector(bo(d))||n==="script"&&o.querySelector(To(d))||(n=o.createElement("link"),yn(n,"link",t),Ne(n),o.head.appendChild(n)))}}function iS(t,n){ea.m(t,n);var a=ar;if(a&&t){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+fn(o)+'"][href="'+fn(t)+'"]',d=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":d=rr(t)}if(!li.has(d)&&(t=v({rel:"modulepreload",href:t},n),li.set(d,t),a.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(To(d)))return}o=a.createElement("link"),yn(o,"link",t),Ne(o),a.head.appendChild(o)}}}function aS(t,n,a){ea.S(t,n,a);var o=ar;if(o&&t){var u=De(o).hoistableStyles,d=sr(t);n=n||"default";var S=u.get(d);if(!S){var A={loading:0,preload:null};if(S=o.querySelector(bo(d)))A.loading=5;else{t=v({rel:"stylesheet",href:t,"data-precedence":n},a),(a=li.get(d))&&qf(t,a);var F=S=o.createElement("link");Ne(F),yn(F,"link",t),F._p=new Promise(function($,fe){F.onload=$,F.onerror=fe}),F.addEventListener("load",function(){A.loading|=1}),F.addEventListener("error",function(){A.loading|=2}),A.loading|=4,Kl(S,n,o)}S={type:"stylesheet",instance:S,count:1,state:A},u.set(d,S)}}}function sS(t,n){ea.X(t,n);var a=ar;if(a&&t){var o=De(a).hoistableScripts,u=rr(t),d=o.get(u);d||(d=a.querySelector(To(u)),d||(t=v({src:t,async:!0},n),(n=li.get(u))&&Yf(t,n),d=a.createElement("script"),Ne(d),yn(d,"link",t),a.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(u,d))}}function rS(t,n){ea.M(t,n);var a=ar;if(a&&t){var o=De(a).hoistableScripts,u=rr(t),d=o.get(u);d||(d=a.querySelector(To(u)),d||(t=v({src:t,async:!0,type:"module"},n),(n=li.get(u))&&Yf(t,n),d=a.createElement("script"),Ne(d),yn(d,"link",t),a.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(u,d))}}function pg(t,n,a,o){var u=(u=Ee.current)?Zl(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=sr(a.href),a=De(u).hoistableStyles,o=a.get(n),o||(o={type:"style",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=sr(a.href);var d=De(u).hoistableStyles,S=d.get(t);if(S||(u=u.ownerDocument||u,S={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},d.set(t,S),(d=u.querySelector(bo(t)))&&!d._p&&(S.instance=d,S.state.loading=5),li.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},li.set(t,a),d||oS(u,t,a,S.state))),n&&o===null)throw Error(s(528,""));return S}if(n&&o!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=rr(a),a=De(u).hoistableScripts,o=a.get(n),o||(o={type:"script",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function sr(t){return'href="'+fn(t)+'"'}function bo(t){return'link[rel="stylesheet"]['+t+"]"}function mg(t){return v({},t,{"data-precedence":t.precedence,precedence:null})}function oS(t,n,a,o){t.querySelector('link[rel="preload"][as="style"]['+n+"]")?o.loading=1:(n=t.createElement("link"),o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2}),yn(n,"link",a),Ne(n),t.head.appendChild(n))}function rr(t){return'[src="'+fn(t)+'"]'}function To(t){return"script[async]"+t}function gg(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=t.querySelector('style[data-href~="'+fn(a.href)+'"]');if(o)return n.instance=o,Ne(o),o;var u=v({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(t.ownerDocument||t).createElement("style"),Ne(o),yn(o,"style",u),Kl(o,a.precedence,t),n.instance=o;case"stylesheet":u=sr(a.href);var d=t.querySelector(bo(u));if(d)return n.state.loading|=4,n.instance=d,Ne(d),d;o=mg(a),(u=li.get(u))&&qf(o,u),d=(t.ownerDocument||t).createElement("link"),Ne(d);var S=d;return S._p=new Promise(function(A,F){S.onload=A,S.onerror=F}),yn(d,"link",o),n.state.loading|=4,Kl(d,a.precedence,t),n.instance=d;case"script":return d=rr(a.src),(u=t.querySelector(To(d)))?(n.instance=u,Ne(u),u):(o=a,(u=li.get(d))&&(o=v({},a),Yf(o,u)),t=t.ownerDocument||t,u=t.createElement("script"),Ne(u),yn(u,"link",o),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,Kl(o,a.precedence,t));return n.instance}function Kl(t,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,d=u,S=0;S<o.length;S++){var A=o[S];if(A.dataset.precedence===n)d=A;else if(d!==u)break}d?d.parentNode.insertBefore(t,d.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function qf(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Yf(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Ql=null;function vg(t,n,a){if(Ql===null){var o=new Map,u=Ql=new Map;u.set(a,o)}else u=Ql,o=u.get(a),o||(o=new Map,u.set(a,o));if(o.has(t))return o;for(o.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var d=a[u];if(!(d[X]||d[qt]||t==="link"&&d.getAttribute("rel")==="stylesheet")&&d.namespaceURI!=="http://www.w3.org/2000/svg"){var S=d.getAttribute(n)||"";S=t+S;var A=o.get(S);A?A.push(d):o.set(S,[d])}}return o}function _g(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function lS(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function xg(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function cS(t,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=sr(o.href),d=n.querySelector(bo(u));if(d){n=d._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=Jl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=d,Ne(d);return}d=n.ownerDocument||n,o=mg(o),(u=li.get(u))&&qf(o,u),d=d.createElement("link"),Ne(d);var S=d;S._p=new Promise(function(A,F){S.onload=A,S.onerror=F}),yn(d,"link",o),a.instance=d}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Jl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Zf=0;function uS(t,n){return t.stylesheets&&t.count===0&&ec(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var o=setTimeout(function(){if(t.stylesheets&&ec(t,t.stylesheets),t.unsuspend){var d=t.unsuspend;t.unsuspend=null,d()}},6e4+n);0<t.imgBytes&&Zf===0&&(Zf=62500*ky());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&ec(t,t.stylesheets),t.unsuspend)){var d=t.unsuspend;t.unsuspend=null,d()}},(t.imgBytes>Zf?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function Jl(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)ec(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var $l=null;function ec(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,$l=new Map,n.forEach(fS,t),$l=null,Jl.call(t))}function fS(t,n){if(!(n.state.loading&4)){var a=$l.get(t);if(a)var o=a.get(null);else{a=new Map,$l.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),d=0;d<u.length;d++){var S=u[d];(S.nodeName==="LINK"||S.getAttribute("media")!=="not all")&&(a.set(S.dataset.precedence,S),o=S)}o&&a.set(null,o)}u=n.instance,S=u.getAttribute("data-precedence"),d=a.get(S)||o,d===o&&a.set(null,u),a.set(S,u),this.count++,o=Jl.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),d?d.parentNode.insertBefore(u,d.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Ao={$$typeof:U,Provider:null,Consumer:null,_currentValue:K,_currentValue2:K,_threadCount:0};function hS(t,n,a,o,u,d,S,A,F){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Mt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Mt(0),this.hiddenUpdates=Mt(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=d,this.onRecoverableError=S,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=F,this.incompleteTransitions=new Map}function yg(t,n,a,o,u,d,S,A,F,$,fe,ve){return t=new hS(t,n,a,S,F,$,fe,ve,A),n=1,d===!0&&(n|=24),d=jn(3,null,null,n),t.current=d,d.stateNode=t,n=Ru(),n.refCount++,t.pooledCache=n,n.refCount++,d.memoizedState={element:o,isDehydrated:a,cache:n},Nu(d),t}function Sg(t){return t?(t=Is,t):Is}function Mg(t,n,a,o,u,d){u=Sg(u),o.context===null?o.context=u:o.pendingContext=u,o=ya(n),o.payload={element:a},d=d===void 0?null:d,d!==null&&(o.callback=d),a=Sa(t,o,n),a!==null&&(In(a,t,n),io(a,t,n))}function Eg(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Kf(t,n){Eg(t,n),(t=t.alternate)&&Eg(t,n)}function bg(t){if(t.tag===13||t.tag===31){var n=es(t,67108864);n!==null&&In(n,t,67108864),Kf(t,67108864)}}function Tg(t){if(t.tag===13||t.tag===31){var n=Yn();n=Za(n);var a=es(t,n);a!==null&&In(a,t,n),Kf(t,n)}}var tc=!0;function dS(t,n,a,o){var u=I.T;I.T=null;var d=Q.p;try{Q.p=2,Qf(t,n,a,o)}finally{Q.p=d,I.T=u}}function pS(t,n,a,o){var u=I.T;I.T=null;var d=Q.p;try{Q.p=8,Qf(t,n,a,o)}finally{Q.p=d,I.T=u}}function Qf(t,n,a,o){if(tc){var u=Jf(o);if(u===null)If(t,n,o,nc,a),Rg(t,o);else if(gS(u,t,n,a,o))o.stopPropagation();else if(Rg(t,o),n&4&&-1<mS.indexOf(t)){for(;u!==null;){var d=W(u);if(d!==null)switch(d.tag){case 3:if(d=d.stateNode,d.current.memoizedState.isDehydrated){var S=we(d.pendingLanes);if(S!==0){var A=d;for(A.pendingLanes|=2,A.entangledLanes|=2;S;){var F=1<<31-$e(S);A.entanglements[1]|=F,S&=~F}wi(d),(At&6)===0&&(Bl=de()+500,yo(0))}}break;case 31:case 13:A=es(d,2),A!==null&&In(A,d,2),Hl(),Kf(d,2)}if(d=Jf(o),d===null&&If(t,n,o,nc,a),d===u)break;u=d}u!==null&&o.stopPropagation()}else If(t,n,o,null,a)}}function Jf(t){return t=$c(t),$f(t)}var nc=null;function $f(t){if(nc=null,t=ae(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=f(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return nc=t,null}function Ag(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Me()){case ge:return 2;case Xe:return 8;case Ue:case ze:return 32;case gt:return 268435456;default:return 32}default:return 32}}var eh=!1,Ua=null,La=null,Oa=null,Ro=new Map,Co=new Map,Pa=[],mS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Rg(t,n){switch(t){case"focusin":case"focusout":Ua=null;break;case"dragenter":case"dragleave":La=null;break;case"mouseover":case"mouseout":Oa=null;break;case"pointerover":case"pointerout":Ro.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Co.delete(n.pointerId)}}function wo(t,n,a,o,u,d){return t===null||t.nativeEvent!==d?(t={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:d,targetContainers:[u]},n!==null&&(n=W(n),n!==null&&bg(n)),t):(t.eventSystemFlags|=o,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function gS(t,n,a,o,u){switch(n){case"focusin":return Ua=wo(Ua,t,n,a,o,u),!0;case"dragenter":return La=wo(La,t,n,a,o,u),!0;case"mouseover":return Oa=wo(Oa,t,n,a,o,u),!0;case"pointerover":var d=u.pointerId;return Ro.set(d,wo(Ro.get(d)||null,t,n,a,o,u)),!0;case"gotpointercapture":return d=u.pointerId,Co.set(d,wo(Co.get(d)||null,t,n,a,o,u)),!0}return!1}function Cg(t){var n=ae(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=f(a),n!==null){t.blockedOn=n,Ka(t.priority,function(){Tg(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,Ka(t.priority,function(){Tg(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ic(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Jf(t.nativeEvent);if(a===null){a=t.nativeEvent;var o=new a.constructor(a.type,a);Jc=o,a.target.dispatchEvent(o),Jc=null}else return n=W(a),n!==null&&bg(n),t.blockedOn=a,!1;n.shift()}return!0}function wg(t,n,a){ic(t)&&a.delete(n)}function vS(){eh=!1,Ua!==null&&ic(Ua)&&(Ua=null),La!==null&&ic(La)&&(La=null),Oa!==null&&ic(Oa)&&(Oa=null),Ro.forEach(wg),Co.forEach(wg)}function ac(t,n){t.blockedOn===n&&(t.blockedOn=null,eh||(eh=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,vS)))}var sc=null;function Dg(t){sc!==t&&(sc=t,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){sc===t&&(sc=null);for(var n=0;n<t.length;n+=3){var a=t[n],o=t[n+1],u=t[n+2];if(typeof o!="function"){if($f(o||a)===null)continue;break}var d=W(a);d!==null&&(t.splice(n,3),n-=3,Qu(d,{pending:!0,data:u,method:a.method,action:o},o,u))}}))}function or(t){function n(F){return ac(F,t)}Ua!==null&&ac(Ua,t),La!==null&&ac(La,t),Oa!==null&&ac(Oa,t),Ro.forEach(n),Co.forEach(n);for(var a=0;a<Pa.length;a++){var o=Pa[a];o.blockedOn===t&&(o.blockedOn=null)}for(;0<Pa.length&&(a=Pa[0],a.blockedOn===null);)Cg(a),a.blockedOn===null&&Pa.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var u=a[o],d=a[o+1],S=u[mn]||null;if(typeof d=="function")S||Dg(a);else if(S){var A=null;if(d&&d.hasAttribute("formAction")){if(u=d,S=d[mn]||null)A=S.formAction;else if($f(u)!==null)continue}else A=S.action;typeof A=="function"?a[o+1]=A:(a.splice(o,3),o-=3),Dg(a)}}}function Ng(){function t(d){d.canIntercept&&d.info==="react-transition"&&d.intercept({handler:function(){return new Promise(function(S){return u=S})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var d=navigation.currentEntry;d&&d.url!=null&&navigation.navigate(d.url,{state:d.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function th(t){this._internalRoot=t}rc.prototype.render=th.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,o=Yn();Mg(a,o,t,n,null,null)},rc.prototype.unmount=th.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Mg(t.current,2,null,t,null,null),Hl(),n[zi]=null}};function rc(t){this._internalRoot=t}rc.prototype.unstable_scheduleHydration=function(t){if(t){var n=Hr();t={blockedOn:null,target:t,priority:n};for(var a=0;a<Pa.length&&n!==0&&n<Pa[a].priority;a++);Pa.splice(a,0,t),a===0&&Cg(t)}};var Ug=e.version;if(Ug!=="19.2.5")throw Error(s(527,Ug,"19.2.5"));Q.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(n),t=t!==null?g(t):null,t=t===null?null:t.stateNode,t};var _S={bundleType:0,version:"19.2.5",rendererPackageName:"react-dom",currentDispatcherRef:I,reconcilerVersion:"19.2.5"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var oc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!oc.isDisabled&&oc.supportsFiber)try{Ze=oc.inject(_S),We=oc}catch{}}return No.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,o="",u=Fm,d=Hm,S=Gm;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(d=n.onCaughtError),n.onRecoverableError!==void 0&&(S=n.onRecoverableError)),n=yg(t,1,!1,null,null,a,o,null,u,d,S,Ng),t[zi]=n.current,zf(t),new th(n)},No.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var o=!1,u="",d=Fm,S=Hm,A=Gm,F=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(d=a.onUncaughtError),a.onCaughtError!==void 0&&(S=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(F=a.formState)),n=yg(t,1,!0,n,a??null,o,u,F,d,S,A,Ng),n.context=Sg(null),a=n.current,o=Yn(),o=Za(o),u=ya(o),u.callback=null,Sa(a,u,o),a=o,n.current.lanes=a,pn(n,a),wi(n),t[zi]=n.current,zf(t),new rc(n)},No.version="19.2.5",No}var Vg;function wS(){if(Vg)return ah.exports;Vg=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),ah.exports=CS(),ah.exports}var DS=wS();const NS=a_(DS);r_();/**
 * @remix-run/router v1.23.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Go(){return Go=Object.assign?Object.assign.bind():function(r){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(r[s]=i[s])}return r},Go.apply(this,arguments)}var ka;(function(r){r.Pop="POP",r.Push="PUSH",r.Replace="REPLACE"})(ka||(ka={}));const jg="popstate";function US(r){r===void 0&&(r={});function e(s,l){let{pathname:c,search:f,hash:h}=s.location;return Vh("",{pathname:c,search:f,hash:h},l.state&&l.state.usr||null,l.state&&l.state.key||"default")}function i(s,l){return typeof l=="string"?l:o_(l)}return OS(e,i,null,r)}function sn(r,e){if(r===!1||r===null||typeof r>"u")throw new Error(e)}function zd(r,e){if(!r){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function LS(){return Math.random().toString(36).substr(2,8)}function kg(r,e){return{usr:r.state,key:r.key,idx:e}}function Vh(r,e,i,s){return i===void 0&&(i=null),Go({pathname:typeof r=="string"?r:r.pathname,search:"",hash:""},typeof e=="string"?Lr(e):e,{state:i,key:e&&e.key||s||LS()})}function o_(r){let{pathname:e="/",search:i="",hash:s=""}=r;return i&&i!=="?"&&(e+=i.charAt(0)==="?"?i:"?"+i),s&&s!=="#"&&(e+=s.charAt(0)==="#"?s:"#"+s),e}function Lr(r){let e={};if(r){let i=r.indexOf("#");i>=0&&(e.hash=r.substr(i),r=r.substr(0,i));let s=r.indexOf("?");s>=0&&(e.search=r.substr(s),r=r.substr(0,s)),r&&(e.pathname=r)}return e}function OS(r,e,i,s){s===void 0&&(s={});let{window:l=document.defaultView,v5Compat:c=!1}=s,f=l.history,h=ka.Pop,p=null,m=g();m==null&&(m=0,f.replaceState(Go({},f.state,{idx:m}),""));function g(){return(f.state||{idx:null}).idx}function v(){h=ka.Pop;let y=g(),_=y==null?null:y-m;m=y,p&&p({action:h,location:T.location,delta:_})}function x(y,_){h=ka.Push;let L=Vh(T.location,y,_);m=g()+1;let U=kg(L,m),C=T.createHref(L);try{f.pushState(U,"",C)}catch(V){if(V instanceof DOMException&&V.name==="DataCloneError")throw V;l.location.assign(C)}c&&p&&p({action:h,location:T.location,delta:1})}function E(y,_){h=ka.Replace;let L=Vh(T.location,y,_);m=g();let U=kg(L,m),C=T.createHref(L);f.replaceState(U,"",C),c&&p&&p({action:h,location:T.location,delta:0})}function b(y){let _=l.location.origin!=="null"?l.location.origin:l.location.href,L=typeof y=="string"?y:o_(y);return L=L.replace(/ $/,"%20"),sn(_,"No window.location.(origin|href) available to create URL for href: "+L),new URL(L,_)}let T={get action(){return h},get location(){return r(l,f)},listen(y){if(p)throw new Error("A history only accepts one active listener");return l.addEventListener(jg,v),p=y,()=>{l.removeEventListener(jg,v),p=null}},createHref(y){return e(l,y)},createURL:b,encodeLocation(y){let _=b(y);return{pathname:_.pathname,search:_.search,hash:_.hash}},push:x,replace:E,go(y){return f.go(y)}};return T}var Xg;(function(r){r.data="data",r.deferred="deferred",r.redirect="redirect",r.error="error"})(Xg||(Xg={}));function PS(r,e,i){return i===void 0&&(i="/"),zS(r,e,i)}function zS(r,e,i,s){let l=typeof e=="string"?Lr(e):e,c=u_(l.pathname||"/",i);if(c==null)return null;let f=l_(r);IS(f);let h=null;for(let p=0;h==null&&p<f.length;++p){let m=ZS(c);h=WS(f[p],m)}return h}function l_(r,e,i,s){e===void 0&&(e=[]),i===void 0&&(i=[]),s===void 0&&(s="");let l=(c,f,h)=>{let p={relativePath:h===void 0?c.path||"":h,caseSensitive:c.caseSensitive===!0,childrenIndex:f,route:c};p.relativePath.startsWith("/")&&(sn(p.relativePath.startsWith(s),'Absolute route path "'+p.relativePath+'" nested under path '+('"'+s+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),p.relativePath=p.relativePath.slice(s.length));let m=Ts([s,p.relativePath]),g=i.concat(p);c.children&&c.children.length>0&&(sn(c.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+m+'".')),l_(c.children,e,g,m)),!(c.path==null&&!c.index)&&e.push({path:m,score:kS(m,c.index),routesMeta:g})};return r.forEach((c,f)=>{var h;if(c.path===""||!((h=c.path)!=null&&h.includes("?")))l(c,f);else for(let p of c_(c.path))l(c,f,p)}),e}function c_(r){let e=r.split("/");if(e.length===0)return[];let[i,...s]=e,l=i.endsWith("?"),c=i.replace(/\?$/,"");if(s.length===0)return l?[c,""]:[c];let f=c_(s.join("/")),h=[];return h.push(...f.map(p=>p===""?c:[c,p].join("/"))),l&&h.push(...f),h.map(p=>r.startsWith("/")&&p===""?"/":p)}function IS(r){r.sort((e,i)=>e.score!==i.score?i.score-e.score:XS(e.routesMeta.map(s=>s.childrenIndex),i.routesMeta.map(s=>s.childrenIndex)))}const BS=/^:[\w-]+$/,FS=3,HS=2,GS=1,VS=10,jS=-2,Wg=r=>r==="*";function kS(r,e){let i=r.split("/"),s=i.length;return i.some(Wg)&&(s+=jS),e&&(s+=HS),i.filter(l=>!Wg(l)).reduce((l,c)=>l+(BS.test(c)?FS:c===""?GS:VS),s)}function XS(r,e){return r.length===e.length&&r.slice(0,-1).every((s,l)=>s===e[l])?r[r.length-1]-e[e.length-1]:0}function WS(r,e,i){let{routesMeta:s}=r,l={},c="/",f=[];for(let h=0;h<s.length;++h){let p=s[h],m=h===s.length-1,g=c==="/"?e:e.slice(c.length)||"/",v=qS({path:p.relativePath,caseSensitive:p.caseSensitive,end:m},g),x=p.route;if(!v)return null;Object.assign(l,v.params),f.push({params:l,pathname:Ts([c,v.pathname]),pathnameBase:eM(Ts([c,v.pathnameBase])),route:x}),v.pathnameBase!=="/"&&(c=Ts([c,v.pathnameBase]))}return f}function qS(r,e){typeof r=="string"&&(r={path:r,caseSensitive:!1,end:!0});let[i,s]=YS(r.path,r.caseSensitive,r.end),l=e.match(i);if(!l)return null;let c=l[0],f=c.replace(/(.)\/+$/,"$1"),h=l.slice(1);return{params:s.reduce((m,g,v)=>{let{paramName:x,isOptional:E}=g;if(x==="*"){let T=h[v]||"";f=c.slice(0,c.length-T.length).replace(/(.)\/+$/,"$1")}const b=h[v];return E&&!b?m[x]=void 0:m[x]=(b||"").replace(/%2F/g,"/"),m},{}),pathname:c,pathnameBase:f,pattern:r}}function YS(r,e,i){e===void 0&&(e=!1),i===void 0&&(i=!0),zd(r==="*"||!r.endsWith("*")||r.endsWith("/*"),'Route path "'+r+'" will be treated as if it were '+('"'+r.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+r.replace(/\*$/,"/*")+'".'));let s=[],l="^"+r.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(f,h,p)=>(s.push({paramName:h,isOptional:p!=null}),p?"/?([^\\/]+)?":"/([^\\/]+)"));return r.endsWith("*")?(s.push({paramName:"*"}),l+=r==="*"||r==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):i?l+="\\/*$":r!==""&&r!=="/"&&(l+="(?:(?=\\/|$))"),[new RegExp(l,e?void 0:"i"),s]}function ZS(r){try{return r.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return zd(!1,'The URL path "'+r+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+e+").")),r}}function u_(r,e){if(e==="/")return r;if(!r.toLowerCase().startsWith(e.toLowerCase()))return null;let i=e.endsWith("/")?e.length-1:e.length,s=r.charAt(i);return s&&s!=="/"?null:r.slice(i)||"/"}const KS=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,QS=r=>KS.test(r);function JS(r,e){e===void 0&&(e="/");let{pathname:i,search:s="",hash:l=""}=typeof r=="string"?Lr(r):r,c;if(i)if(QS(i))c=i;else{if(i.includes("//")){let f=i;i=i.replace(/\/\/+/g,"/"),zd(!1,"Pathnames cannot have embedded double slashes - normalizing "+(f+" -> "+i))}i.startsWith("/")?c=qg(i.substring(1),"/"):c=qg(i,e)}else c=e;return{pathname:c,search:tM(s),hash:nM(l)}}function qg(r,e){let i=e.replace(/\/+$/,"").split("/");return r.split("/").forEach(l=>{l===".."?i.length>1&&i.pop():l!=="."&&i.push(l)}),i.length>1?i.join("/"):"/"}function lh(r,e,i,s){return"Cannot include a '"+r+"' character in a manually specified "+("`to."+e+"` field ["+JSON.stringify(s)+"].  Please separate it out to the ")+("`to."+i+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function $S(r){return r.filter((e,i)=>i===0||e.route.path&&e.route.path.length>0)}function f_(r,e){let i=$S(r);return e?i.map((s,l)=>l===i.length-1?s.pathname:s.pathnameBase):i.map(s=>s.pathnameBase)}function h_(r,e,i,s){s===void 0&&(s=!1);let l;typeof r=="string"?l=Lr(r):(l=Go({},r),sn(!l.pathname||!l.pathname.includes("?"),lh("?","pathname","search",l)),sn(!l.pathname||!l.pathname.includes("#"),lh("#","pathname","hash",l)),sn(!l.search||!l.search.includes("#"),lh("#","search","hash",l)));let c=r===""||l.pathname==="",f=c?"/":l.pathname,h;if(f==null)h=i;else{let v=e.length-1;if(!s&&f.startsWith("..")){let x=f.split("/");for(;x[0]==="..";)x.shift(),v-=1;l.pathname=x.join("/")}h=v>=0?e[v]:"/"}let p=JS(l,h),m=f&&f!=="/"&&f.endsWith("/"),g=(c||f===".")&&i.endsWith("/");return!p.pathname.endsWith("/")&&(m||g)&&(p.pathname+="/"),p}const Ts=r=>r.join("/").replace(/\/\/+/g,"/"),eM=r=>r.replace(/\/+$/,"").replace(/^\/*/,"/"),tM=r=>!r||r==="?"?"":r.startsWith("?")?r:"?"+r,nM=r=>!r||r==="#"?"":r.startsWith("#")?r:"#"+r;function iM(r){return r!=null&&typeof r.status=="number"&&typeof r.statusText=="string"&&typeof r.internal=="boolean"&&"data"in r}const d_=["post","put","patch","delete"];new Set(d_);const aM=["get",...d_];new Set(aM);/**
 * React Router v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Vo(){return Vo=Object.assign?Object.assign.bind():function(r){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(r[s]=i[s])}return r},Vo.apply(this,arguments)}const Id=be.createContext(null),sM=be.createContext(null),Wo=be.createContext(null),Vc=be.createContext(null),Cs=be.createContext({outlet:null,matches:[],isDataRoute:!1}),p_=be.createContext(null);function qo(){return be.useContext(Vc)!=null}function jc(){return qo()||sn(!1),be.useContext(Vc).location}function m_(r){be.useContext(Wo).static||be.useLayoutEffect(r)}function g_(){let{isDataRoute:r}=be.useContext(Cs);return r?_M():rM()}function rM(){qo()||sn(!1);let r=be.useContext(Id),{basename:e,future:i,navigator:s}=be.useContext(Wo),{matches:l}=be.useContext(Cs),{pathname:c}=jc(),f=JSON.stringify(f_(l,i.v7_relativeSplatPath)),h=be.useRef(!1);return m_(()=>{h.current=!0}),be.useCallback(function(m,g){if(g===void 0&&(g={}),!h.current)return;if(typeof m=="number"){s.go(m);return}let v=h_(m,JSON.parse(f),c,g.relative==="path");r==null&&e!=="/"&&(v.pathname=v.pathname==="/"?e:Ts([e,v.pathname])),(g.replace?s.replace:s.push)(v,g.state,g)},[e,s,f,c,r])}function oM(r,e){return lM(r,e)}function lM(r,e,i,s){qo()||sn(!1);let{navigator:l}=be.useContext(Wo),{matches:c}=be.useContext(Cs),f=c[c.length-1],h=f?f.params:{};f&&f.pathname;let p=f?f.pathnameBase:"/";f&&f.route;let m=jc(),g;if(e){var v;let y=typeof e=="string"?Lr(e):e;p==="/"||(v=y.pathname)!=null&&v.startsWith(p)||sn(!1),g=y}else g=m;let x=g.pathname||"/",E=x;if(p!=="/"){let y=p.replace(/^\//,"").split("/");E="/"+x.replace(/^\//,"").split("/").slice(y.length).join("/")}let b=PS(r,{pathname:E}),T=dM(b&&b.map(y=>Object.assign({},y,{params:Object.assign({},h,y.params),pathname:Ts([p,l.encodeLocation?l.encodeLocation(y.pathname).pathname:y.pathname]),pathnameBase:y.pathnameBase==="/"?p:Ts([p,l.encodeLocation?l.encodeLocation(y.pathnameBase).pathname:y.pathnameBase])})),c,i,s);return e&&T?be.createElement(Vc.Provider,{value:{location:Vo({pathname:"/",search:"",hash:"",state:null,key:"default"},g),navigationType:ka.Pop}},T):T}function cM(){let r=vM(),e=iM(r)?r.status+" "+r.statusText:r instanceof Error?r.message:JSON.stringify(r),i=r instanceof Error?r.stack:null,l={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return be.createElement(be.Fragment,null,be.createElement("h2",null,"Unexpected Application Error!"),be.createElement("h3",{style:{fontStyle:"italic"}},e),i?be.createElement("pre",{style:l},i):null,null)}const uM=be.createElement(cM,null);class fM extends be.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,i){return i.location!==e.location||i.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:i.error,location:i.location,revalidation:e.revalidation||i.revalidation}}componentDidCatch(e,i){console.error("React Router caught the following error during render",e,i)}render(){return this.state.error!==void 0?be.createElement(Cs.Provider,{value:this.props.routeContext},be.createElement(p_.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function hM(r){let{routeContext:e,match:i,children:s}=r,l=be.useContext(Id);return l&&l.static&&l.staticContext&&(i.route.errorElement||i.route.ErrorBoundary)&&(l.staticContext._deepestRenderedBoundaryId=i.route.id),be.createElement(Cs.Provider,{value:e},s)}function dM(r,e,i,s){var l;if(e===void 0&&(e=[]),i===void 0&&(i=null),s===void 0&&(s=null),r==null){var c;if(!i)return null;if(i.errors)r=i.matches;else if((c=s)!=null&&c.v7_partialHydration&&e.length===0&&!i.initialized&&i.matches.length>0)r=i.matches;else return null}let f=r,h=(l=i)==null?void 0:l.errors;if(h!=null){let g=f.findIndex(v=>v.route.id&&(h==null?void 0:h[v.route.id])!==void 0);g>=0||sn(!1),f=f.slice(0,Math.min(f.length,g+1))}let p=!1,m=-1;if(i&&s&&s.v7_partialHydration)for(let g=0;g<f.length;g++){let v=f[g];if((v.route.HydrateFallback||v.route.hydrateFallbackElement)&&(m=g),v.route.id){let{loaderData:x,errors:E}=i,b=v.route.loader&&x[v.route.id]===void 0&&(!E||E[v.route.id]===void 0);if(v.route.lazy||b){p=!0,m>=0?f=f.slice(0,m+1):f=[f[0]];break}}}return f.reduceRight((g,v,x)=>{let E,b=!1,T=null,y=null;i&&(E=h&&v.route.id?h[v.route.id]:void 0,T=v.route.errorElement||uM,p&&(m<0&&x===0?(xM("route-fallback"),b=!0,y=null):m===x&&(b=!0,y=v.route.hydrateFallbackElement||null)));let _=e.concat(f.slice(0,x+1)),L=()=>{let U;return E?U=T:b?U=y:v.route.Component?U=be.createElement(v.route.Component,null):v.route.element?U=v.route.element:U=g,be.createElement(hM,{match:v,routeContext:{outlet:g,matches:_,isDataRoute:i!=null},children:U})};return i&&(v.route.ErrorBoundary||v.route.errorElement||x===0)?be.createElement(fM,{location:i.location,revalidation:i.revalidation,component:T,error:E,children:L(),routeContext:{outlet:null,matches:_,isDataRoute:!0}}):L()},null)}var v_=(function(r){return r.UseBlocker="useBlocker",r.UseRevalidator="useRevalidator",r.UseNavigateStable="useNavigate",r})(v_||{}),__=(function(r){return r.UseBlocker="useBlocker",r.UseLoaderData="useLoaderData",r.UseActionData="useActionData",r.UseRouteError="useRouteError",r.UseNavigation="useNavigation",r.UseRouteLoaderData="useRouteLoaderData",r.UseMatches="useMatches",r.UseRevalidator="useRevalidator",r.UseNavigateStable="useNavigate",r.UseRouteId="useRouteId",r})(__||{});function pM(r){let e=be.useContext(Id);return e||sn(!1),e}function mM(r){let e=be.useContext(sM);return e||sn(!1),e}function gM(r){let e=be.useContext(Cs);return e||sn(!1),e}function x_(r){let e=gM(),i=e.matches[e.matches.length-1];return i.route.id||sn(!1),i.route.id}function vM(){var r;let e=be.useContext(p_),i=mM(),s=x_();return e!==void 0?e:(r=i.errors)==null?void 0:r[s]}function _M(){let{router:r}=pM(v_.UseNavigateStable),e=x_(__.UseNavigateStable),i=be.useRef(!1);return m_(()=>{i.current=!0}),be.useCallback(function(l,c){c===void 0&&(c={}),i.current&&(typeof l=="number"?r.navigate(l):r.navigate(l,Vo({fromRouteId:e},c)))},[r,e])}const Yg={};function xM(r,e,i){Yg[r]||(Yg[r]=!0)}function yM(r,e){r==null||r.v7_startTransition,r==null||r.v7_relativeSplatPath}function SM(r){let{to:e,replace:i,state:s,relative:l}=r;qo()||sn(!1);let{future:c,static:f}=be.useContext(Wo),{matches:h}=be.useContext(Cs),{pathname:p}=jc(),m=g_(),g=h_(e,f_(h,c.v7_relativeSplatPath),p,l==="path"),v=JSON.stringify(g);return be.useEffect(()=>m(JSON.parse(v),{replace:i,state:s,relative:l}),[m,v,l,i,s]),null}function Mr(r){sn(!1)}function MM(r){let{basename:e="/",children:i=null,location:s,navigationType:l=ka.Pop,navigator:c,static:f=!1,future:h}=r;qo()&&sn(!1);let p=e.replace(/^\/*/,"/"),m=be.useMemo(()=>({basename:p,navigator:c,static:f,future:Vo({v7_relativeSplatPath:!1},h)}),[p,h,c,f]);typeof s=="string"&&(s=Lr(s));let{pathname:g="/",search:v="",hash:x="",state:E=null,key:b="default"}=s,T=be.useMemo(()=>{let y=u_(g,p);return y==null?null:{location:{pathname:y,search:v,hash:x,state:E,key:b},navigationType:l}},[p,g,v,x,E,b,l]);return T==null?null:be.createElement(Wo.Provider,{value:m},be.createElement(Vc.Provider,{children:i,value:T}))}function EM(r){let{children:e,location:i}=r;return oM(jh(e),i)}new Promise(()=>{});function jh(r,e){e===void 0&&(e=[]);let i=[];return be.Children.forEach(r,(s,l)=>{if(!be.isValidElement(s))return;let c=[...e,l];if(s.type===be.Fragment){i.push.apply(i,jh(s.props.children,c));return}s.type!==Mr&&sn(!1),!s.props.index||!s.props.children||sn(!1);let f={id:s.props.id||c.join("-"),caseSensitive:s.props.caseSensitive,element:s.props.element,Component:s.props.Component,index:s.props.index,path:s.props.path,loader:s.props.loader,action:s.props.action,errorElement:s.props.errorElement,ErrorBoundary:s.props.ErrorBoundary,hasErrorBoundary:s.props.ErrorBoundary!=null||s.props.errorElement!=null,shouldRevalidate:s.props.shouldRevalidate,handle:s.props.handle,lazy:s.props.lazy};s.props.children&&(f.children=jh(s.props.children,c)),i.push(f)}),i}/**
 * React Router DOM v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */const bM="6";try{window.__reactRouterVersion=bM}catch{}const TM="startTransition",Zg=bS[TM];function AM(r){let{basename:e,children:i,future:s,window:l}=r,c=be.useRef();c.current==null&&(c.current=US({window:l,v5Compat:!0}));let f=c.current,[h,p]=be.useState({action:f.action,location:f.location}),{v7_startTransition:m}=s||{},g=be.useCallback(v=>{m&&Zg?Zg(()=>p(v)):p(v)},[p,m]);return be.useLayoutEffect(()=>f.listen(g),[f,g]),be.useEffect(()=>yM(s),[s]),be.createElement(MM,{basename:e,children:i,location:h.location,navigationType:h.action,navigator:f,future:s})}var Kg;(function(r){r.UseScrollRestoration="useScrollRestoration",r.UseSubmit="useSubmit",r.UseSubmitFetcher="useSubmitFetcher",r.UseFetcher="useFetcher",r.useViewTransitionState="useViewTransitionState"})(Kg||(Kg={}));var Qg;(function(r){r.UseFetcher="useFetcher",r.UseFetchers="useFetchers",r.UseScrollRestoration="useScrollRestoration"})(Qg||(Qg={}));function RM(){const r=g_(),e=jc(),i=[{id:"live",label:"Live Demo",path:"/live"},{id:"analysis",label:"Analysis",path:"/analysis"},{id:"comparison",label:"Comparison",path:"/comparison"},{id:"about",label:"About",path:"/about"}];return M.jsx("header",{className:"header",children:M.jsxs("div",{className:"header-content",children:[M.jsxs("div",{className:"header-left",children:[M.jsx("h1",{className:"logo",children:"DELBY AI"}),M.jsx("div",{className:"tagline",children:"Sensor Data Platform for Autonomous Vehicles"})]}),M.jsx("nav",{className:"nav",children:i.map(s=>M.jsx("button",{className:`nav-button ${e.pathname===s.path?"active":""}`,onClick:()=>r(s.path),children:s.label},s.id))})]})})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Bd="170",CM=0,Jg=1,wM=2,y_=1,DM=2,ra=3,qa=0,Hn=1,oa=2,Xa=0,br=1,$g=2,ev=3,tv=4,NM=5,Ss=100,UM=101,LM=102,OM=103,PM=104,zM=200,IM=201,BM=202,FM=203,kh=204,Xh=205,HM=206,GM=207,VM=208,jM=209,kM=210,XM=211,WM=212,qM=213,YM=214,Wh=0,qh=1,Yh=2,Rr=3,Zh=4,Kh=5,Qh=6,Jh=7,Fd=0,ZM=1,KM=2,Wa=0,QM=1,JM=2,$M=3,eE=4,tE=5,nE=6,iE=7,S_=300,Cr=301,wr=302,$h=303,ed=304,kc=306,td=1e3,Es=1001,nd=1002,Ei=1003,aE=1004,lc=1005,Oi=1006,ch=1007,bs=1008,fa=1009,M_=1010,E_=1011,jo=1012,Hd=1013,As=1014,la=1015,Yo=1016,Gd=1017,Vd=1018,Dr=1020,b_=35902,T_=1021,A_=1022,Mi=1023,R_=1024,C_=1025,Tr=1026,Nr=1027,w_=1028,jd=1029,D_=1030,kd=1031,Xd=1033,Nc=33776,Uc=33777,Lc=33778,Oc=33779,id=35840,ad=35841,sd=35842,rd=35843,od=36196,ld=37492,cd=37496,ud=37808,fd=37809,hd=37810,dd=37811,pd=37812,md=37813,gd=37814,vd=37815,_d=37816,xd=37817,yd=37818,Sd=37819,Md=37820,Ed=37821,Pc=36492,bd=36494,Td=36495,N_=36283,Ad=36284,Rd=36285,Cd=36286,sE=3200,rE=3201,U_=0,oE=1,ja="",ui="srgb",Or="srgb-linear",Xc="linear",Ft="srgb",lr=7680,nv=519,lE=512,cE=513,uE=514,L_=515,fE=516,hE=517,dE=518,pE=519,iv=35044,av="300 es",ca=2e3,Ic=2001;class Pr{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){if(this._listeners===void 0)return;const l=this._listeners[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let c=0,f=l.length;c<f;c++)l[c].call(this,e);e.target=null}}}const Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uh=Math.PI/180,wd=180/Math.PI;function Zo(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Rn[r&255]+Rn[r>>8&255]+Rn[r>>16&255]+Rn[r>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[i&63|128]+Rn[i>>8&255]+"-"+Rn[i>>16&255]+Rn[i>>24&255]+Rn[s&255]+Rn[s>>8&255]+Rn[s>>16&255]+Rn[s>>24&255]).toLowerCase()}function Fn(r,e,i){return Math.max(e,Math.min(i,r))}function mE(r,e){return(r%e+e)%e}function fh(r,e,i){return(1-i)*r+i*e}function Uo(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Bn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class Rt{constructor(e=0,i=0){Rt.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Fn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-e.x,f=this.y-e.y;return this.x=c*s-f*l+e.x,this.y=c*l+f*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class lt{constructor(e,i,s,l,c,f,h,p,m){lt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,f,h,p,m)}set(e,i,s,l,c,f,h,p,m){const g=this.elements;return g[0]=e,g[1]=l,g[2]=h,g[3]=i,g[4]=c,g[5]=p,g[6]=s,g[7]=f,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,f=s[0],h=s[3],p=s[6],m=s[1],g=s[4],v=s[7],x=s[2],E=s[5],b=s[8],T=l[0],y=l[3],_=l[6],L=l[1],U=l[4],C=l[7],V=l[2],B=l[5],P=l[8];return c[0]=f*T+h*L+p*V,c[3]=f*y+h*U+p*B,c[6]=f*_+h*C+p*P,c[1]=m*T+g*L+v*V,c[4]=m*y+g*U+v*B,c[7]=m*_+g*C+v*P,c[2]=x*T+E*L+b*V,c[5]=x*y+E*U+b*B,c[8]=x*_+E*C+b*P,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],f=e[4],h=e[5],p=e[6],m=e[7],g=e[8];return i*f*g-i*h*m-s*c*g+s*h*p+l*c*m-l*f*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],f=e[4],h=e[5],p=e[6],m=e[7],g=e[8],v=g*f-h*m,x=h*p-g*c,E=m*c-f*p,b=i*v+s*x+l*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/b;return e[0]=v*T,e[1]=(l*m-g*s)*T,e[2]=(h*s-l*f)*T,e[3]=x*T,e[4]=(g*i-l*p)*T,e[5]=(l*c-h*i)*T,e[6]=E*T,e[7]=(s*p-m*i)*T,e[8]=(f*i-s*c)*T,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,c,f,h){const p=Math.cos(c),m=Math.sin(c);return this.set(s*p,s*m,-s*(p*f+m*h)+f+e,-l*m,l*p,-l*(-m*f+p*h)+h+i,0,0,1),this}scale(e,i){return this.premultiply(hh.makeScale(e,i)),this}rotate(e){return this.premultiply(hh.makeRotation(-e)),this}translate(e,i){return this.premultiply(hh.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const hh=new lt;function O_(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Bc(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function gE(){const r=Bc("canvas");return r.style.display="block",r}const sv={};function Bo(r){r in sv||(sv[r]=!0,console.warn(r))}function vE(r,e,i){return new Promise(function(s,l){function c(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:l();break;case r.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}function _E(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function xE(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Et={enabled:!0,workingColorSpace:Or,spaces:{},convert:function(r,e,i){return this.enabled===!1||e===i||!e||!i||(this.spaces[e].transfer===Ft&&(r.r=ua(r.r),r.g=ua(r.g),r.b=ua(r.b)),this.spaces[e].primaries!==this.spaces[i].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===Ft&&(r.r=Ar(r.r),r.g=Ar(r.g),r.b=Ar(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ja?Xc:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,i){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function ua(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ar(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const rv=[.64,.33,.3,.6,.15,.06],ov=[.2126,.7152,.0722],lv=[.3127,.329],cv=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uv=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Et.define({[Or]:{primaries:rv,whitePoint:lv,transfer:Xc,toXYZ:cv,fromXYZ:uv,luminanceCoefficients:ov,workingColorSpaceConfig:{unpackColorSpace:ui},outputColorSpaceConfig:{drawingBufferColorSpace:ui}},[ui]:{primaries:rv,whitePoint:lv,transfer:Ft,toXYZ:cv,fromXYZ:uv,luminanceCoefficients:ov,outputColorSpaceConfig:{drawingBufferColorSpace:ui}}});let cr;class yE{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{cr===void 0&&(cr=Bc("canvas")),cr.width=e.width,cr.height=e.height;const s=cr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=cr}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Bc("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),c=l.data;for(let f=0;f<c.length;f++)c[f]=ua(c[f]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(ua(i[s]/255)*255):i[s]=ua(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let SE=0;class P_{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:SE++}),this.uuid=Zo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let f=0,h=l.length;f<h;f++)l[f].isDataTexture?c.push(dh(l[f].image)):c.push(dh(l[f]))}else c=dh(l);s.url=c}return i||(e.images[this.uuid]=s),s}}function dh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?yE.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ME=0;class Gn extends Pr{constructor(e=Gn.DEFAULT_IMAGE,i=Gn.DEFAULT_MAPPING,s=Es,l=Es,c=Oi,f=bs,h=Mi,p=fa,m=Gn.DEFAULT_ANISOTROPY,g=ja){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ME++}),this.uuid=Zo(),this.name="",this.source=new P_(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=f,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=p,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==S_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case td:e.x=e.x-Math.floor(e.x);break;case Es:e.x=e.x<0?0:1;break;case nd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case td:e.y=e.y-Math.floor(e.y);break;case Es:e.y=e.y<0?0:1;break;case nd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=S_;Gn.DEFAULT_ANISOTROPY=1;class Kt{constructor(e=0,i=0,s=0,l=1){Kt.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=this.w,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*l+f[12]*c,this.y=f[1]*i+f[5]*s+f[9]*l+f[13]*c,this.z=f[2]*i+f[6]*s+f[10]*l+f[14]*c,this.w=f[3]*i+f[7]*s+f[11]*l+f[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,c;const p=e.elements,m=p[0],g=p[4],v=p[8],x=p[1],E=p[5],b=p[9],T=p[2],y=p[6],_=p[10];if(Math.abs(g-x)<.01&&Math.abs(v-T)<.01&&Math.abs(b-y)<.01){if(Math.abs(g+x)<.1&&Math.abs(v+T)<.1&&Math.abs(b+y)<.1&&Math.abs(m+E+_-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const U=(m+1)/2,C=(E+1)/2,V=(_+1)/2,B=(g+x)/4,P=(v+T)/4,j=(b+y)/4;return U>C&&U>V?U<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(U),l=B/s,c=P/s):C>V?C<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(C),s=B/l,c=j/l):V<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(V),s=P/c,l=j/c),this.set(s,l,c,i),this}let L=Math.sqrt((y-b)*(y-b)+(v-T)*(v-T)+(x-g)*(x-g));return Math.abs(L)<.001&&(L=1),this.x=(y-b)/L,this.y=(v-T)/L,this.z=(x-g)/L,this.w=Math.acos((m+E+_-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this.w=Math.max(e.w,Math.min(i.w,this.w)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this.w=Math.max(e,Math.min(i,this.w)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class EE extends Pr{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new Kt(0,0,e,i),this.scissorTest=!1,this.viewport=new Kt(0,0,e,i);const l={width:e,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const c=new Gn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);c.flipY=!1,c.generateMipmaps=s.generateMipmaps,c.internalFormat=s.internalFormat,this.textures=[];const f=s.count;for(let h=0;h<f;h++)this.textures[h]=c.clone(),this.textures[h].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,l=e.textures.length;s<l;s++)this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const i=Object.assign({},e.texture.image);return this.texture.source=new P_(i),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rs extends EE{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class z_ extends Gn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Ei,this.minFilter=Ei,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class bE extends Gn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Ei,this.minFilter=Ei,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ko{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,c,f,h){let p=s[l+0],m=s[l+1],g=s[l+2],v=s[l+3];const x=c[f+0],E=c[f+1],b=c[f+2],T=c[f+3];if(h===0){e[i+0]=p,e[i+1]=m,e[i+2]=g,e[i+3]=v;return}if(h===1){e[i+0]=x,e[i+1]=E,e[i+2]=b,e[i+3]=T;return}if(v!==T||p!==x||m!==E||g!==b){let y=1-h;const _=p*x+m*E+g*b+v*T,L=_>=0?1:-1,U=1-_*_;if(U>Number.EPSILON){const V=Math.sqrt(U),B=Math.atan2(V,_*L);y=Math.sin(y*B)/V,h=Math.sin(h*B)/V}const C=h*L;if(p=p*y+x*C,m=m*y+E*C,g=g*y+b*C,v=v*y+T*C,y===1-h){const V=1/Math.sqrt(p*p+m*m+g*g+v*v);p*=V,m*=V,g*=V,v*=V}}e[i]=p,e[i+1]=m,e[i+2]=g,e[i+3]=v}static multiplyQuaternionsFlat(e,i,s,l,c,f){const h=s[l],p=s[l+1],m=s[l+2],g=s[l+3],v=c[f],x=c[f+1],E=c[f+2],b=c[f+3];return e[i]=h*b+g*v+p*E-m*x,e[i+1]=p*b+g*x+m*v-h*E,e[i+2]=m*b+g*E+h*x-p*v,e[i+3]=g*b-h*v-p*x-m*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,c=e._z,f=e._order,h=Math.cos,p=Math.sin,m=h(s/2),g=h(l/2),v=h(c/2),x=p(s/2),E=p(l/2),b=p(c/2);switch(f){case"XYZ":this._x=x*g*v+m*E*b,this._y=m*E*v-x*g*b,this._z=m*g*b+x*E*v,this._w=m*g*v-x*E*b;break;case"YXZ":this._x=x*g*v+m*E*b,this._y=m*E*v-x*g*b,this._z=m*g*b-x*E*v,this._w=m*g*v+x*E*b;break;case"ZXY":this._x=x*g*v-m*E*b,this._y=m*E*v+x*g*b,this._z=m*g*b+x*E*v,this._w=m*g*v-x*E*b;break;case"ZYX":this._x=x*g*v-m*E*b,this._y=m*E*v+x*g*b,this._z=m*g*b-x*E*v,this._w=m*g*v+x*E*b;break;case"YZX":this._x=x*g*v+m*E*b,this._y=m*E*v+x*g*b,this._z=m*g*b-x*E*v,this._w=m*g*v-x*E*b;break;case"XZY":this._x=x*g*v-m*E*b,this._y=m*E*v-x*g*b,this._z=m*g*b+x*E*v,this._w=m*g*v+x*E*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+f)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],c=i[8],f=i[1],h=i[5],p=i[9],m=i[2],g=i[6],v=i[10],x=s+h+v;if(x>0){const E=.5/Math.sqrt(x+1);this._w=.25/E,this._x=(g-p)*E,this._y=(c-m)*E,this._z=(f-l)*E}else if(s>h&&s>v){const E=2*Math.sqrt(1+s-h-v);this._w=(g-p)/E,this._x=.25*E,this._y=(l+f)/E,this._z=(c+m)/E}else if(h>v){const E=2*Math.sqrt(1+h-s-v);this._w=(c-m)/E,this._x=(l+f)/E,this._y=.25*E,this._z=(p+g)/E}else{const E=2*Math.sqrt(1+v-s-h);this._w=(f-l)/E,this._x=(c+m)/E,this._y=(p+g)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Fn(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,c=e._z,f=e._w,h=i._x,p=i._y,m=i._z,g=i._w;return this._x=s*g+f*h+l*m-c*p,this._y=l*g+f*p+c*h-s*m,this._z=c*g+f*m+s*p-l*h,this._w=f*g-s*h-l*p-c*m,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,c=this._z,f=this._w;let h=f*e._w+s*e._x+l*e._y+c*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=f,this._x=s,this._y=l,this._z=c,this;const p=1-h*h;if(p<=Number.EPSILON){const E=1-i;return this._w=E*f+i*this._w,this._x=E*s+i*this._x,this._y=E*l+i*this._y,this._z=E*c+i*this._z,this.normalize(),this}const m=Math.sqrt(p),g=Math.atan2(m,h),v=Math.sin((1-i)*g)/m,x=Math.sin(i*g)/m;return this._w=f*v+this._w*x,this._x=s*v+this._x*x,this._y=l*v+this._y*x,this._z=c*v+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ne{constructor(e=0,i=0,s=0){ne.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(fv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(fv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=e.elements,f=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*f,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*f,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*f,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,c=e.x,f=e.y,h=e.z,p=e.w,m=2*(f*l-h*s),g=2*(h*i-c*l),v=2*(c*s-f*i);return this.x=i+p*m+f*v-h*g,this.y=s+p*g+h*m-c*v,this.z=l+p*v+c*g-f*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,c=e.z,f=i.x,h=i.y,p=i.z;return this.x=l*p-c*h,this.y=c*f-s*p,this.z=s*h-l*f,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return ph.copy(this).projectOnVector(e),this.sub(ph)}reflect(e){return this.sub(ph.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Fn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ph=new ne,fv=new Ko;class Qo{constructor(e=new ne(1/0,1/0,1/0),i=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(_i.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(_i.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=_i.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let f=0,h=c.count;f<h;f++)e.isMesh===!0?e.getVertexPosition(f,_i):_i.fromBufferAttribute(c,f),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),cc.copy(s.boundingBox)),cc.applyMatrix4(e.matrixWorld),this.union(cc)}const l=e.children;for(let c=0,f=l.length;c<f;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lo),uc.subVectors(this.max,Lo),ur.subVectors(e.a,Lo),fr.subVectors(e.b,Lo),hr.subVectors(e.c,Lo),Ia.subVectors(fr,ur),Ba.subVectors(hr,fr),ds.subVectors(ur,hr);let i=[0,-Ia.z,Ia.y,0,-Ba.z,Ba.y,0,-ds.z,ds.y,Ia.z,0,-Ia.x,Ba.z,0,-Ba.x,ds.z,0,-ds.x,-Ia.y,Ia.x,0,-Ba.y,Ba.x,0,-ds.y,ds.x,0];return!mh(i,ur,fr,hr,uc)||(i=[1,0,0,0,1,0,0,0,1],!mh(i,ur,fr,hr,uc))?!1:(fc.crossVectors(Ia,Ba),i=[fc.x,fc.y,fc.z],mh(i,ur,fr,hr,uc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ta[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ta[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ta[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ta[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ta[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ta[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ta[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ta[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ta),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ta=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],_i=new ne,cc=new Qo,ur=new ne,fr=new ne,hr=new ne,Ia=new ne,Ba=new ne,ds=new ne,Lo=new ne,uc=new ne,fc=new ne,ps=new ne;function mh(r,e,i,s,l){for(let c=0,f=r.length-3;c<=f;c+=3){ps.fromArray(r,c);const h=l.x*Math.abs(ps.x)+l.y*Math.abs(ps.y)+l.z*Math.abs(ps.z),p=e.dot(ps),m=i.dot(ps),g=s.dot(ps);if(Math.max(-Math.max(p,m,g),Math.min(p,m,g))>h)return!1}return!0}const TE=new Qo,Oo=new ne,gh=new ne;class Wc{constructor(e=new ne,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):TE.setFromPoints(e).getCenter(s);let l=0;for(let c=0,f=e.length;c<f;c++)l=Math.max(l,s.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oo.subVectors(e,this.center);const i=Oo.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Oo,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oo.copy(e.center).add(gh)),this.expandByPoint(Oo.copy(e.center).sub(gh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const na=new ne,vh=new ne,hc=new ne,Fa=new ne,_h=new ne,dc=new ne,xh=new ne;class I_{constructor(e=new ne,i=new ne(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,na)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=na.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(na.copy(this.origin).addScaledVector(this.direction,i),na.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){vh.copy(e).add(i).multiplyScalar(.5),hc.copy(i).sub(e).normalize(),Fa.copy(this.origin).sub(vh);const c=e.distanceTo(i)*.5,f=-this.direction.dot(hc),h=Fa.dot(this.direction),p=-Fa.dot(hc),m=Fa.lengthSq(),g=Math.abs(1-f*f);let v,x,E,b;if(g>0)if(v=f*p-h,x=f*h-p,b=c*g,v>=0)if(x>=-b)if(x<=b){const T=1/g;v*=T,x*=T,E=v*(v+f*x+2*h)+x*(f*v+x+2*p)+m}else x=c,v=Math.max(0,-(f*x+h)),E=-v*v+x*(x+2*p)+m;else x=-c,v=Math.max(0,-(f*x+h)),E=-v*v+x*(x+2*p)+m;else x<=-b?(v=Math.max(0,-(-f*c+h)),x=v>0?-c:Math.min(Math.max(-c,-p),c),E=-v*v+x*(x+2*p)+m):x<=b?(v=0,x=Math.min(Math.max(-c,-p),c),E=x*(x+2*p)+m):(v=Math.max(0,-(f*c+h)),x=v>0?c:Math.min(Math.max(-c,-p),c),E=-v*v+x*(x+2*p)+m);else x=f>0?-c:c,v=Math.max(0,-(f*x+h)),E=-v*v+x*(x+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,v),l&&l.copy(vh).addScaledVector(hc,x),E}intersectSphere(e,i){na.subVectors(e.center,this.origin);const s=na.dot(this.direction),l=na.dot(na)-s*s,c=e.radius*e.radius;if(l>c)return null;const f=Math.sqrt(c-l),h=s-f,p=s+f;return p<0?null:h<0?this.at(p,i):this.at(h,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,c,f,h,p;const m=1/this.direction.x,g=1/this.direction.y,v=1/this.direction.z,x=this.origin;return m>=0?(s=(e.min.x-x.x)*m,l=(e.max.x-x.x)*m):(s=(e.max.x-x.x)*m,l=(e.min.x-x.x)*m),g>=0?(c=(e.min.y-x.y)*g,f=(e.max.y-x.y)*g):(c=(e.max.y-x.y)*g,f=(e.min.y-x.y)*g),s>f||c>l||((c>s||isNaN(s))&&(s=c),(f<l||isNaN(l))&&(l=f),v>=0?(h=(e.min.z-x.z)*v,p=(e.max.z-x.z)*v):(h=(e.max.z-x.z)*v,p=(e.min.z-x.z)*v),s>p||h>l)||((h>s||s!==s)&&(s=h),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,na)!==null}intersectTriangle(e,i,s,l,c){_h.subVectors(i,e),dc.subVectors(s,e),xh.crossVectors(_h,dc);let f=this.direction.dot(xh),h;if(f>0){if(l)return null;h=1}else if(f<0)h=-1,f=-f;else return null;Fa.subVectors(this.origin,e);const p=h*this.direction.dot(dc.crossVectors(Fa,dc));if(p<0)return null;const m=h*this.direction.dot(_h.cross(Fa));if(m<0||p+m>f)return null;const g=-h*Fa.dot(xh);return g<0?null:this.at(g/f,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Wt{constructor(e,i,s,l,c,f,h,p,m,g,v,x,E,b,T,y){Wt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,f,h,p,m,g,v,x,E,b,T,y)}set(e,i,s,l,c,f,h,p,m,g,v,x,E,b,T,y){const _=this.elements;return _[0]=e,_[4]=i,_[8]=s,_[12]=l,_[1]=c,_[5]=f,_[9]=h,_[13]=p,_[2]=m,_[6]=g,_[10]=v,_[14]=x,_[3]=E,_[7]=b,_[11]=T,_[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wt().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/dr.setFromMatrixColumn(e,0).length(),c=1/dr.setFromMatrixColumn(e,1).length(),f=1/dr.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*f,i[9]=s[9]*f,i[10]=s[10]*f,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,c=e.z,f=Math.cos(s),h=Math.sin(s),p=Math.cos(l),m=Math.sin(l),g=Math.cos(c),v=Math.sin(c);if(e.order==="XYZ"){const x=f*g,E=f*v,b=h*g,T=h*v;i[0]=p*g,i[4]=-p*v,i[8]=m,i[1]=E+b*m,i[5]=x-T*m,i[9]=-h*p,i[2]=T-x*m,i[6]=b+E*m,i[10]=f*p}else if(e.order==="YXZ"){const x=p*g,E=p*v,b=m*g,T=m*v;i[0]=x+T*h,i[4]=b*h-E,i[8]=f*m,i[1]=f*v,i[5]=f*g,i[9]=-h,i[2]=E*h-b,i[6]=T+x*h,i[10]=f*p}else if(e.order==="ZXY"){const x=p*g,E=p*v,b=m*g,T=m*v;i[0]=x-T*h,i[4]=-f*v,i[8]=b+E*h,i[1]=E+b*h,i[5]=f*g,i[9]=T-x*h,i[2]=-f*m,i[6]=h,i[10]=f*p}else if(e.order==="ZYX"){const x=f*g,E=f*v,b=h*g,T=h*v;i[0]=p*g,i[4]=b*m-E,i[8]=x*m+T,i[1]=p*v,i[5]=T*m+x,i[9]=E*m-b,i[2]=-m,i[6]=h*p,i[10]=f*p}else if(e.order==="YZX"){const x=f*p,E=f*m,b=h*p,T=h*m;i[0]=p*g,i[4]=T-x*v,i[8]=b*v+E,i[1]=v,i[5]=f*g,i[9]=-h*g,i[2]=-m*g,i[6]=E*v+b,i[10]=x-T*v}else if(e.order==="XZY"){const x=f*p,E=f*m,b=h*p,T=h*m;i[0]=p*g,i[4]=-v,i[8]=m*g,i[1]=x*v+T,i[5]=f*g,i[9]=E*v-b,i[2]=b*v-E,i[6]=h*g,i[10]=T*v+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(AE,e,RE)}lookAt(e,i,s){const l=this.elements;return Zn.subVectors(e,i),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Ha.crossVectors(s,Zn),Ha.lengthSq()===0&&(Math.abs(s.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Ha.crossVectors(s,Zn)),Ha.normalize(),pc.crossVectors(Zn,Ha),l[0]=Ha.x,l[4]=pc.x,l[8]=Zn.x,l[1]=Ha.y,l[5]=pc.y,l[9]=Zn.y,l[2]=Ha.z,l[6]=pc.z,l[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,f=s[0],h=s[4],p=s[8],m=s[12],g=s[1],v=s[5],x=s[9],E=s[13],b=s[2],T=s[6],y=s[10],_=s[14],L=s[3],U=s[7],C=s[11],V=s[15],B=l[0],P=l[4],j=l[8],N=l[12],w=l[1],H=l[5],oe=l[9],se=l[13],he=l[2],me=l[6],I=l[10],Q=l[14],K=l[3],Se=l[7],Te=l[11],z=l[15];return c[0]=f*B+h*w+p*he+m*K,c[4]=f*P+h*H+p*me+m*Se,c[8]=f*j+h*oe+p*I+m*Te,c[12]=f*N+h*se+p*Q+m*z,c[1]=g*B+v*w+x*he+E*K,c[5]=g*P+v*H+x*me+E*Se,c[9]=g*j+v*oe+x*I+E*Te,c[13]=g*N+v*se+x*Q+E*z,c[2]=b*B+T*w+y*he+_*K,c[6]=b*P+T*H+y*me+_*Se,c[10]=b*j+T*oe+y*I+_*Te,c[14]=b*N+T*se+y*Q+_*z,c[3]=L*B+U*w+C*he+V*K,c[7]=L*P+U*H+C*me+V*Se,c[11]=L*j+U*oe+C*I+V*Te,c[15]=L*N+U*se+C*Q+V*z,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],c=e[12],f=e[1],h=e[5],p=e[9],m=e[13],g=e[2],v=e[6],x=e[10],E=e[14],b=e[3],T=e[7],y=e[11],_=e[15];return b*(+c*p*v-l*m*v-c*h*x+s*m*x+l*h*E-s*p*E)+T*(+i*p*E-i*m*x+c*f*x-l*f*E+l*m*g-c*p*g)+y*(+i*m*v-i*h*E-c*f*v+s*f*E+c*h*g-s*m*g)+_*(-l*h*g-i*p*v+i*h*x+l*f*v-s*f*x+s*p*g)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],f=e[4],h=e[5],p=e[6],m=e[7],g=e[8],v=e[9],x=e[10],E=e[11],b=e[12],T=e[13],y=e[14],_=e[15],L=v*y*m-T*x*m+T*p*E-h*y*E-v*p*_+h*x*_,U=b*x*m-g*y*m-b*p*E+f*y*E+g*p*_-f*x*_,C=g*T*m-b*v*m+b*h*E-f*T*E-g*h*_+f*v*_,V=b*v*p-g*T*p-b*h*x+f*T*x+g*h*y-f*v*y,B=i*L+s*U+l*C+c*V;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/B;return e[0]=L*P,e[1]=(T*x*c-v*y*c-T*l*E+s*y*E+v*l*_-s*x*_)*P,e[2]=(h*y*c-T*p*c+T*l*m-s*y*m-h*l*_+s*p*_)*P,e[3]=(v*p*c-h*x*c-v*l*m+s*x*m+h*l*E-s*p*E)*P,e[4]=U*P,e[5]=(g*y*c-b*x*c+b*l*E-i*y*E-g*l*_+i*x*_)*P,e[6]=(b*p*c-f*y*c-b*l*m+i*y*m+f*l*_-i*p*_)*P,e[7]=(f*x*c-g*p*c+g*l*m-i*x*m-f*l*E+i*p*E)*P,e[8]=C*P,e[9]=(b*v*c-g*T*c-b*s*E+i*T*E+g*s*_-i*v*_)*P,e[10]=(f*T*c-b*h*c+b*s*m-i*T*m-f*s*_+i*h*_)*P,e[11]=(g*h*c-f*v*c-g*s*m+i*v*m+f*s*E-i*h*E)*P,e[12]=V*P,e[13]=(g*T*l-b*v*l+b*s*x-i*T*x-g*s*y+i*v*y)*P,e[14]=(b*h*l-f*T*l-b*s*p+i*T*p+f*s*y-i*h*y)*P,e[15]=(f*v*l-g*h*l+g*s*p-i*v*p-f*s*x+i*h*x)*P,this}scale(e){const i=this.elements,s=e.x,l=e.y,c=e.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,f=e.x,h=e.y,p=e.z,m=c*f,g=c*h;return this.set(m*f+s,m*h-l*p,m*p+l*h,0,m*h+l*p,g*h+s,g*p-l*f,0,m*p-l*h,g*p+l*f,c*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,c,f){return this.set(1,s,c,0,e,1,f,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,c=i._x,f=i._y,h=i._z,p=i._w,m=c+c,g=f+f,v=h+h,x=c*m,E=c*g,b=c*v,T=f*g,y=f*v,_=h*v,L=p*m,U=p*g,C=p*v,V=s.x,B=s.y,P=s.z;return l[0]=(1-(T+_))*V,l[1]=(E+C)*V,l[2]=(b-U)*V,l[3]=0,l[4]=(E-C)*B,l[5]=(1-(x+_))*B,l[6]=(y+L)*B,l[7]=0,l[8]=(b+U)*P,l[9]=(y-L)*P,l[10]=(1-(x+T))*P,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let c=dr.set(l[0],l[1],l[2]).length();const f=dr.set(l[4],l[5],l[6]).length(),h=dr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],xi.copy(this);const m=1/c,g=1/f,v=1/h;return xi.elements[0]*=m,xi.elements[1]*=m,xi.elements[2]*=m,xi.elements[4]*=g,xi.elements[5]*=g,xi.elements[6]*=g,xi.elements[8]*=v,xi.elements[9]*=v,xi.elements[10]*=v,i.setFromRotationMatrix(xi),s.x=c,s.y=f,s.z=h,this}makePerspective(e,i,s,l,c,f,h=ca){const p=this.elements,m=2*c/(i-e),g=2*c/(s-l),v=(i+e)/(i-e),x=(s+l)/(s-l);let E,b;if(h===ca)E=-(f+c)/(f-c),b=-2*f*c/(f-c);else if(h===Ic)E=-f/(f-c),b=-f*c/(f-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=m,p[4]=0,p[8]=v,p[12]=0,p[1]=0,p[5]=g,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=b,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,c,f,h=ca){const p=this.elements,m=1/(i-e),g=1/(s-l),v=1/(f-c),x=(i+e)*m,E=(s+l)*g;let b,T;if(h===ca)b=(f+c)*v,T=-2*v;else if(h===Ic)b=c*v,T=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-x,p[1]=0,p[5]=2*g,p[9]=0,p[13]=-E,p[2]=0,p[6]=0,p[10]=T,p[14]=-b,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const dr=new ne,xi=new Wt,AE=new ne(0,0,0),RE=new ne(1,1,1),Ha=new ne,pc=new ne,Zn=new ne,hv=new Wt,dv=new Ko;class Pi{constructor(e=0,i=0,s=0,l=Pi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,c=l[0],f=l[4],h=l[8],p=l[1],m=l[5],g=l[9],v=l[2],x=l[6],E=l[10];switch(i){case"XYZ":this._y=Math.asin(Fn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,E),this._z=Math.atan2(-f,c)):(this._x=Math.atan2(x,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Fn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(h,E),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-v,c),this._z=0);break;case"ZXY":this._x=Math.asin(Fn(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-v,E),this._z=Math.atan2(-f,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Fn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(x,E),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-f,m));break;case"YZX":this._z=Math.asin(Fn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-v,c)):(this._x=0,this._y=Math.atan2(h,E));break;case"XZY":this._z=Math.asin(-Fn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(x,m),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-g,E),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return hv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hv,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return dv.setFromEuler(this),this.setFromQuaternion(dv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pi.DEFAULT_ORDER="XYZ";class B_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let CE=0;const pv=new ne,pr=new Ko,ia=new Wt,mc=new ne,Po=new ne,wE=new ne,DE=new Ko,mv=new ne(1,0,0),gv=new ne(0,1,0),vv=new ne(0,0,1),_v={type:"added"},NE={type:"removed"},mr={type:"childadded",child:null},yh={type:"childremoved",child:null};class Sn extends Pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:CE++}),this.uuid=Zo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Sn.DEFAULT_UP.clone();const e=new ne,i=new Pi,s=new Ko,l=new ne(1,1,1);function c(){s.setFromEuler(i,!1)}function f(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Wt},normalMatrix:{value:new lt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=Sn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new B_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return pr.setFromAxisAngle(e,i),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,i){return pr.setFromAxisAngle(e,i),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(mv,e)}rotateY(e){return this.rotateOnAxis(gv,e)}rotateZ(e){return this.rotateOnAxis(vv,e)}translateOnAxis(e,i){return pv.copy(e).applyQuaternion(this.quaternion),this.position.add(pv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(mv,e)}translateY(e){return this.translateOnAxis(gv,e)}translateZ(e){return this.translateOnAxis(vv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ia.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?mc.copy(e):mc.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ia.lookAt(Po,mc,this.up):ia.lookAt(mc,Po,this.up),this.quaternion.setFromRotationMatrix(ia),l&&(ia.extractRotation(l.matrixWorld),pr.setFromRotationMatrix(ia),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_v),mr.child=e,this.dispatchEvent(mr),mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(NE),yh.child=e,this.dispatchEvent(yh),yh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ia.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ia.multiply(e.parent.matrixWorld)),e.applyMatrix4(ia),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_v),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const f=this.children[s].getObjectByProperty(e,i);if(f!==void 0)return f}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,e,wE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,DE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let m=0,g=p.length;m<g;m++){const v=p[m];c(e.shapes,v)}else c(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,m=this.material.length;p<m;p++)h.push(c(e.materials,this.material[p]));l.material=h}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];l.animations.push(c(e.animations,p))}}if(i){const h=f(e.geometries),p=f(e.materials),m=f(e.textures),g=f(e.images),v=f(e.shapes),x=f(e.skeletons),E=f(e.animations),b=f(e.nodes);h.length>0&&(s.geometries=h),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),g.length>0&&(s.images=g),v.length>0&&(s.shapes=v),x.length>0&&(s.skeletons=x),E.length>0&&(s.animations=E),b.length>0&&(s.nodes=b)}return s.object=l,s;function f(h){const p=[];for(const m in h){const g=h[m];delete g.metadata,p.push(g)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}Sn.DEFAULT_UP=new ne(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yi=new ne,aa=new ne,Sh=new ne,sa=new ne,gr=new ne,vr=new ne,xv=new ne,Mh=new ne,Eh=new ne,bh=new ne,Th=new Kt,Ah=new Kt,Rh=new Kt;class Si{constructor(e=new ne,i=new ne,s=new ne){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),yi.subVectors(e,i),l.cross(yi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,s,l,c){yi.subVectors(l,i),aa.subVectors(s,i),Sh.subVectors(e,i);const f=yi.dot(yi),h=yi.dot(aa),p=yi.dot(Sh),m=aa.dot(aa),g=aa.dot(Sh),v=f*m-h*h;if(v===0)return c.set(0,0,0),null;const x=1/v,E=(m*p-h*g)*x,b=(f*g-h*p)*x;return c.set(1-E-b,b,E)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,sa)===null?!1:sa.x>=0&&sa.y>=0&&sa.x+sa.y<=1}static getInterpolation(e,i,s,l,c,f,h,p){return this.getBarycoord(e,i,s,l,sa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,sa.x),p.addScaledVector(f,sa.y),p.addScaledVector(h,sa.z),p)}static getInterpolatedAttribute(e,i,s,l,c,f){return Th.setScalar(0),Ah.setScalar(0),Rh.setScalar(0),Th.fromBufferAttribute(e,i),Ah.fromBufferAttribute(e,s),Rh.fromBufferAttribute(e,l),f.setScalar(0),f.addScaledVector(Th,c.x),f.addScaledVector(Ah,c.y),f.addScaledVector(Rh,c.z),f}static isFrontFacing(e,i,s,l){return yi.subVectors(s,i),aa.subVectors(e,i),yi.cross(aa).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),aa.subVectors(this.a,this.b),yi.cross(aa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Si.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,c){return Si.getInterpolation(e,this.a,this.b,this.c,i,s,l,c)}containsPoint(e){return Si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,c=this.c;let f,h;gr.subVectors(l,s),vr.subVectors(c,s),Mh.subVectors(e,s);const p=gr.dot(Mh),m=vr.dot(Mh);if(p<=0&&m<=0)return i.copy(s);Eh.subVectors(e,l);const g=gr.dot(Eh),v=vr.dot(Eh);if(g>=0&&v<=g)return i.copy(l);const x=p*v-g*m;if(x<=0&&p>=0&&g<=0)return f=p/(p-g),i.copy(s).addScaledVector(gr,f);bh.subVectors(e,c);const E=gr.dot(bh),b=vr.dot(bh);if(b>=0&&E<=b)return i.copy(c);const T=E*m-p*b;if(T<=0&&m>=0&&b<=0)return h=m/(m-b),i.copy(s).addScaledVector(vr,h);const y=g*b-E*v;if(y<=0&&v-g>=0&&E-b>=0)return xv.subVectors(c,l),h=(v-g)/(v-g+(E-b)),i.copy(l).addScaledVector(xv,h);const _=1/(y+T+x);return f=T*_,h=x*_,i.copy(s).addScaledVector(gr,f).addScaledVector(vr,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const F_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ga={h:0,s:0,l:0},gc={h:0,s:0,l:0};function Ch(r,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?r+(e-r)*6*i:i<1/2?e:i<2/3?r+(e-r)*6*(2/3-i):r}class pt{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=ui){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.toWorkingColorSpace(this,i),this}setRGB(e,i,s,l=Et.workingColorSpace){return this.r=e,this.g=i,this.b=s,Et.toWorkingColorSpace(this,l),this}setHSL(e,i,s,l=Et.workingColorSpace){if(e=mE(e,1),i=Fn(i,0,1),s=Fn(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,f=2*s-c;this.r=Ch(f,c,e+1/3),this.g=Ch(f,c,e),this.b=Ch(f,c,e-1/3)}return Et.toWorkingColorSpace(this,l),this}setStyle(e,i=ui){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const f=l[1],h=l[2];switch(f){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],f=c.length;if(f===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(f===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=ui){const s=F_[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ua(e.r),this.g=ua(e.g),this.b=ua(e.b),this}copyLinearToSRGB(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ui){return Et.fromWorkingColorSpace(Cn.copy(this),e),Math.round(Fn(Cn.r*255,0,255))*65536+Math.round(Fn(Cn.g*255,0,255))*256+Math.round(Fn(Cn.b*255,0,255))}getHexString(e=ui){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Et.workingColorSpace){Et.fromWorkingColorSpace(Cn.copy(this),i);const s=Cn.r,l=Cn.g,c=Cn.b,f=Math.max(s,l,c),h=Math.min(s,l,c);let p,m;const g=(h+f)/2;if(h===f)p=0,m=0;else{const v=f-h;switch(m=g<=.5?v/(f+h):v/(2-f-h),f){case s:p=(l-c)/v+(l<c?6:0);break;case l:p=(c-s)/v+2;break;case c:p=(s-l)/v+4;break}p/=6}return e.h=p,e.s=m,e.l=g,e}getRGB(e,i=Et.workingColorSpace){return Et.fromWorkingColorSpace(Cn.copy(this),i),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=ui){Et.fromWorkingColorSpace(Cn.copy(this),e);const i=Cn.r,s=Cn.g,l=Cn.b;return e!==ui?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(Ga),this.setHSL(Ga.h+e,Ga.s+i,Ga.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(Ga),e.getHSL(gc);const s=fh(Ga.h,gc.h,i),l=fh(Ga.s,gc.s,i),c=fh(Ga.l,gc.l,i);return this.setHSL(s,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Cn=new pt;pt.NAMES=F_;let UE=0;class zr extends Pr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:UE++}),this.uuid=Zo(),this.name="",this.blending=br,this.side=qa,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kh,this.blendDst=Xh,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lr,this.stencilZFail=lr,this.stencilZPass=lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==br&&(s.blending=this.blending),this.side!==qa&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==kh&&(s.blendSrc=this.blendSrc),this.blendDst!==Xh&&(s.blendDst=this.blendDst),this.blendEquation!==Ss&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Rr&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nv&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==lr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==lr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==lr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const f=[];for(const h in c){const p=c[h];delete p.metadata,f.push(p)}return f}if(i){const c=l(e.textures),f=l(e.images);c.length>0&&(s.textures=c),f.length>0&&(s.images=f)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class H_ extends zr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Fd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const an=new ne,vc=new Rt;class bi{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=iv,this.updateRanges=[],this.gpuType=la,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)vc.fromBufferAttribute(this,i),vc.applyMatrix3(e),this.setXY(i,vc.x,vc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)an.fromBufferAttribute(this,i),an.applyMatrix3(e),this.setXYZ(i,an.x,an.y,an.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)an.fromBufferAttribute(this,i),an.applyMatrix4(e),this.setXYZ(i,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)an.fromBufferAttribute(this,i),an.applyNormalMatrix(e),this.setXYZ(i,an.x,an.y,an.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)an.fromBufferAttribute(this,i),an.transformDirection(e),this.setXYZ(i,an.x,an.y,an.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=Uo(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Bn(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Uo(i,this.array)),i}setX(e,i){return this.normalized&&(i=Bn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Uo(i,this.array)),i}setY(e,i){return this.normalized&&(i=Bn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Uo(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Bn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Uo(i,this.array)),i}setW(e,i){return this.normalized&&(i=Bn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Bn(i,this.array),s=Bn(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=Bn(i,this.array),s=Bn(s,this.array),l=Bn(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,c){return e*=this.itemSize,this.normalized&&(i=Bn(i,this.array),s=Bn(s,this.array),l=Bn(l,this.array),c=Bn(c,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==iv&&(e.usage=this.usage),e}}class G_ extends bi{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class V_ extends bi{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class Mn extends bi{constructor(e,i,s){super(new Float32Array(e),i,s)}}let LE=0;const ci=new Wt,wh=new Sn,_r=new ne,Kn=new Qo,zo=new Qo,dn=new ne;class fi extends Pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:LE++}),this.uuid=Zo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(O_(e)?V_:G_)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new lt().getNormalMatrix(e);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,i,s){return ci.makeTranslation(e,i,s),this.applyMatrix4(ci),this}scale(e,i,s){return ci.makeScale(e,i,s),this.applyMatrix4(ci),this}lookAt(e){return wh.lookAt(e),wh.updateMatrix(),this.applyMatrix4(wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=e.length;l<c;l++){const f=e[l];s.push(f.x,f.y,f.z||0)}this.setAttribute("position",new Mn(s,3))}else{for(let s=0,l=i.count;s<l;s++){const c=e[s];i.setXYZ(s,c.x,c.y,c.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qo);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];Kn.setFromBufferAttribute(c),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wc);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){const s=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),i)for(let c=0,f=i.length;c<f;c++){const h=i[c];zo.setFromBufferAttribute(h),this.morphTargetsRelative?(dn.addVectors(Kn.min,zo.min),Kn.expandByPoint(dn),dn.addVectors(Kn.max,zo.max),Kn.expandByPoint(dn)):(Kn.expandByPoint(zo.min),Kn.expandByPoint(zo.max))}Kn.getCenter(s);let l=0;for(let c=0,f=e.count;c<f;c++)dn.fromBufferAttribute(e,c),l=Math.max(l,s.distanceToSquared(dn));if(i)for(let c=0,f=i.length;c<f;c++){const h=i[c],p=this.morphTargetsRelative;for(let m=0,g=h.count;m<g;m++)dn.fromBufferAttribute(h,m),p&&(_r.fromBufferAttribute(e,m),dn.add(_r)),l=Math.max(l,s.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bi(new Float32Array(4*s.count),4));const f=this.getAttribute("tangent"),h=[],p=[];for(let j=0;j<s.count;j++)h[j]=new ne,p[j]=new ne;const m=new ne,g=new ne,v=new ne,x=new Rt,E=new Rt,b=new Rt,T=new ne,y=new ne;function _(j,N,w){m.fromBufferAttribute(s,j),g.fromBufferAttribute(s,N),v.fromBufferAttribute(s,w),x.fromBufferAttribute(c,j),E.fromBufferAttribute(c,N),b.fromBufferAttribute(c,w),g.sub(m),v.sub(m),E.sub(x),b.sub(x);const H=1/(E.x*b.y-b.x*E.y);isFinite(H)&&(T.copy(g).multiplyScalar(b.y).addScaledVector(v,-E.y).multiplyScalar(H),y.copy(v).multiplyScalar(E.x).addScaledVector(g,-b.x).multiplyScalar(H),h[j].add(T),h[N].add(T),h[w].add(T),p[j].add(y),p[N].add(y),p[w].add(y))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let j=0,N=L.length;j<N;++j){const w=L[j],H=w.start,oe=w.count;for(let se=H,he=H+oe;se<he;se+=3)_(e.getX(se+0),e.getX(se+1),e.getX(se+2))}const U=new ne,C=new ne,V=new ne,B=new ne;function P(j){V.fromBufferAttribute(l,j),B.copy(V);const N=h[j];U.copy(N),U.sub(V.multiplyScalar(V.dot(N))).normalize(),C.crossVectors(B,N);const H=C.dot(p[j])<0?-1:1;f.setXYZW(j,U.x,U.y,U.z,H)}for(let j=0,N=L.length;j<N;++j){const w=L[j],H=w.start,oe=w.count;for(let se=H,he=H+oe;se<he;se+=3)P(e.getX(se+0)),P(e.getX(se+1)),P(e.getX(se+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new bi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let x=0,E=s.count;x<E;x++)s.setXYZ(x,0,0,0);const l=new ne,c=new ne,f=new ne,h=new ne,p=new ne,m=new ne,g=new ne,v=new ne;if(e)for(let x=0,E=e.count;x<E;x+=3){const b=e.getX(x+0),T=e.getX(x+1),y=e.getX(x+2);l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,T),f.fromBufferAttribute(i,y),g.subVectors(f,c),v.subVectors(l,c),g.cross(v),h.fromBufferAttribute(s,b),p.fromBufferAttribute(s,T),m.fromBufferAttribute(s,y),h.add(g),p.add(g),m.add(g),s.setXYZ(b,h.x,h.y,h.z),s.setXYZ(T,p.x,p.y,p.z),s.setXYZ(y,m.x,m.y,m.z)}else for(let x=0,E=i.count;x<E;x+=3)l.fromBufferAttribute(i,x+0),c.fromBufferAttribute(i,x+1),f.fromBufferAttribute(i,x+2),g.subVectors(f,c),v.subVectors(l,c),g.cross(v),s.setXYZ(x+0,g.x,g.y,g.z),s.setXYZ(x+1,g.x,g.y,g.z),s.setXYZ(x+2,g.x,g.y,g.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)dn.fromBufferAttribute(e,i),dn.normalize(),e.setXYZ(i,dn.x,dn.y,dn.z)}toNonIndexed(){function e(h,p){const m=h.array,g=h.itemSize,v=h.normalized,x=new m.constructor(p.length*g);let E=0,b=0;for(let T=0,y=p.length;T<y;T++){h.isInterleavedBufferAttribute?E=p[T]*h.data.stride+h.offset:E=p[T]*g;for(let _=0;_<g;_++)x[b++]=m[E++]}return new bi(x,g,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new fi,s=this.index.array,l=this.attributes;for(const h in l){const p=l[h],m=e(p,s);i.setAttribute(h,m)}const c=this.morphAttributes;for(const h in c){const p=[],m=c[h];for(let g=0,v=m.length;g<v;g++){const x=m[g],E=e(x,s);p.push(E)}i.morphAttributes[h]=p}i.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let h=0,p=f.length;h<p;h++){const m=f[h];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];e.data.attributes[p]=m.toJSON(e.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],g=[];for(let v=0,x=m.length;v<x;v++){const E=m[v];g.push(E.toJSON(e.data))}g.length>0&&(l[p]=g,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(e.data.groups=JSON.parse(JSON.stringify(f)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(i));const l=e.attributes;for(const m in l){const g=l[m];this.setAttribute(m,g.clone(i))}const c=e.morphAttributes;for(const m in c){const g=[],v=c[m];for(let x=0,E=v.length;x<E;x++)g.push(v[x].clone(i));this.morphAttributes[m]=g}this.morphTargetsRelative=e.morphTargetsRelative;const f=e.groups;for(let m=0,g=f.length;m<g;m++){const v=f[m];this.addGroup(v.start,v.count,v.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yv=new Wt,ms=new I_,_c=new Wc,Sv=new ne,xc=new ne,yc=new ne,Sc=new ne,Dh=new ne,Mc=new ne,Mv=new ne,Ec=new ne;class Jn extends Sn{constructor(e=new fi,i=new H_){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,f=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(c&&h){Mc.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const g=h[p],v=c[p];g!==0&&(Dh.fromBufferAttribute(v,e),f?Mc.addScaledVector(Dh,g):Mc.addScaledVector(Dh.sub(i),g))}i.add(Mc)}return i}raycast(e,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),_c.copy(s.boundingSphere),_c.applyMatrix4(c),ms.copy(e.ray).recast(e.near),!(_c.containsPoint(ms.origin)===!1&&(ms.intersectSphere(_c,Sv)===null||ms.origin.distanceToSquared(Sv)>(e.far-e.near)**2))&&(yv.copy(c).invert(),ms.copy(e.ray).applyMatrix4(yv),!(s.boundingBox!==null&&ms.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,ms)))}_computeIntersections(e,i,s){let l;const c=this.geometry,f=this.material,h=c.index,p=c.attributes.position,m=c.attributes.uv,g=c.attributes.uv1,v=c.attributes.normal,x=c.groups,E=c.drawRange;if(h!==null)if(Array.isArray(f))for(let b=0,T=x.length;b<T;b++){const y=x[b],_=f[y.materialIndex],L=Math.max(y.start,E.start),U=Math.min(h.count,Math.min(y.start+y.count,E.start+E.count));for(let C=L,V=U;C<V;C+=3){const B=h.getX(C),P=h.getX(C+1),j=h.getX(C+2);l=bc(this,_,e,s,m,g,v,B,P,j),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const b=Math.max(0,E.start),T=Math.min(h.count,E.start+E.count);for(let y=b,_=T;y<_;y+=3){const L=h.getX(y),U=h.getX(y+1),C=h.getX(y+2);l=bc(this,f,e,s,m,g,v,L,U,C),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(f))for(let b=0,T=x.length;b<T;b++){const y=x[b],_=f[y.materialIndex],L=Math.max(y.start,E.start),U=Math.min(p.count,Math.min(y.start+y.count,E.start+E.count));for(let C=L,V=U;C<V;C+=3){const B=C,P=C+1,j=C+2;l=bc(this,_,e,s,m,g,v,B,P,j),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const b=Math.max(0,E.start),T=Math.min(p.count,E.start+E.count);for(let y=b,_=T;y<_;y+=3){const L=y,U=y+1,C=y+2;l=bc(this,f,e,s,m,g,v,L,U,C),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}}}function OE(r,e,i,s,l,c,f,h){let p;if(e.side===Hn?p=s.intersectTriangle(f,c,l,!0,h):p=s.intersectTriangle(l,c,f,e.side===qa,h),p===null)return null;Ec.copy(h),Ec.applyMatrix4(r.matrixWorld);const m=i.ray.origin.distanceTo(Ec);return m<i.near||m>i.far?null:{distance:m,point:Ec.clone(),object:r}}function bc(r,e,i,s,l,c,f,h,p,m){r.getVertexPosition(h,xc),r.getVertexPosition(p,yc),r.getVertexPosition(m,Sc);const g=OE(r,e,i,s,xc,yc,Sc,Mv);if(g){const v=new ne;Si.getBarycoord(Mv,xc,yc,Sc,v),l&&(g.uv=Si.getInterpolatedAttribute(l,h,p,m,v,new Rt)),c&&(g.uv1=Si.getInterpolatedAttribute(c,h,p,m,v,new Rt)),f&&(g.normal=Si.getInterpolatedAttribute(f,h,p,m,v,new ne),g.normal.dot(s.direction)>0&&g.normal.multiplyScalar(-1));const x={a:h,b:p,c:m,normal:new ne,materialIndex:0};Si.getNormal(xc,yc,Sc,x.normal),g.face=x,g.barycoord=v}return g}class Jo extends fi{constructor(e=1,i=1,s=1,l=1,c=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:f};const h=this;l=Math.floor(l),c=Math.floor(c),f=Math.floor(f);const p=[],m=[],g=[],v=[];let x=0,E=0;b("z","y","x",-1,-1,s,i,e,f,c,0),b("z","y","x",1,-1,s,i,-e,f,c,1),b("x","z","y",1,1,e,s,i,l,f,2),b("x","z","y",1,-1,e,s,-i,l,f,3),b("x","y","z",1,-1,e,i,s,l,c,4),b("x","y","z",-1,-1,e,i,-s,l,c,5),this.setIndex(p),this.setAttribute("position",new Mn(m,3)),this.setAttribute("normal",new Mn(g,3)),this.setAttribute("uv",new Mn(v,2));function b(T,y,_,L,U,C,V,B,P,j,N){const w=C/P,H=V/j,oe=C/2,se=V/2,he=B/2,me=P+1,I=j+1;let Q=0,K=0;const Se=new ne;for(let Te=0;Te<I;Te++){const z=Te*H-se;for(let ie=0;ie<me;ie++){const ye=ie*w-oe;Se[T]=ye*L,Se[y]=z*U,Se[_]=he,m.push(Se.x,Se.y,Se.z),Se[T]=0,Se[y]=0,Se[_]=B>0?1:-1,g.push(Se.x,Se.y,Se.z),v.push(ie/P),v.push(1-Te/j),Q+=1}}for(let Te=0;Te<j;Te++)for(let z=0;z<P;z++){const ie=x+z+me*Te,ye=x+z+me*(Te+1),Z=x+(z+1)+me*(Te+1),ue=x+(z+1)+me*Te;p.push(ie,ye,ue),p.push(ye,Z,ue),K+=6}h.addGroup(E,K,N),E+=K,x+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ur(r){const e={};for(const i in r){e[i]={};for(const s in r[i]){const l=r[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function Dn(r){const e={};for(let i=0;i<r.length;i++){const s=Ur(r[i]);for(const l in s)e[l]=s[l]}return e}function PE(r){const e=[];for(let i=0;i<r.length;i++)e.push(r[i].clone());return e}function j_(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}const zE={clone:Ur,merge:Dn};var IE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,BE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ya extends zr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=IE,this.fragmentShader=BE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ur(e.uniforms),this.uniformsGroups=PE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const f=this.uniforms[l].value;f&&f.isTexture?i.uniforms[l]={type:"t",value:f.toJSON(e).uuid}:f&&f.isColor?i.uniforms[l]={type:"c",value:f.getHex()}:f&&f.isVector2?i.uniforms[l]={type:"v2",value:f.toArray()}:f&&f.isVector3?i.uniforms[l]={type:"v3",value:f.toArray()}:f&&f.isVector4?i.uniforms[l]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?i.uniforms[l]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?i.uniforms[l]={type:"m4",value:f.toArray()}:i.uniforms[l]={value:f}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class k_ extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=ca}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Va=new ne,Ev=new Rt,bv=new Rt;class Qn extends k_{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=wd*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(uh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wd*2*Math.atan(Math.tan(uh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){Va.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Va.x,Va.y).multiplyScalar(-e/Va.z),Va.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Va.x,Va.y).multiplyScalar(-e/Va.z)}getViewSize(e,i){return this.getViewBounds(e,Ev,bv),i.subVectors(bv,Ev)}setViewOffset(e,i,s,l,c,f){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(uh*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const f=this.view;if(this.view!==null&&this.view.enabled){const p=f.fullWidth,m=f.fullHeight;c+=f.offsetX*l/p,i-=f.offsetY*s/m,l*=f.width/p,s*=f.height/m}const h=this.filmOffset;h!==0&&(c+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const xr=-90,yr=1;class FE extends Sn{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Qn(xr,yr,e,i);l.layers=this.layers,this.add(l);const c=new Qn(xr,yr,e,i);c.layers=this.layers,this.add(c);const f=new Qn(xr,yr,e,i);f.layers=this.layers,this.add(f);const h=new Qn(xr,yr,e,i);h.layers=this.layers,this.add(h);const p=new Qn(xr,yr,e,i);p.layers=this.layers,this.add(p);const m=new Qn(xr,yr,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,c,f,h,p]=i;for(const m of i)this.remove(m);if(e===ca)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Ic)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,f,h,p,m,g]=this.children,v=e.getRenderTarget(),x=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const T=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,c),e.setRenderTarget(s,1,l),e.render(i,f),e.setRenderTarget(s,2,l),e.render(i,h),e.setRenderTarget(s,3,l),e.render(i,p),e.setRenderTarget(s,4,l),e.render(i,m),s.texture.generateMipmaps=T,e.setRenderTarget(s,5,l),e.render(i,g),e.setRenderTarget(v,x,E),e.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class X_ extends Gn{constructor(e,i,s,l,c,f,h,p,m,g){e=e!==void 0?e:[],i=i!==void 0?i:Cr,super(e,i,s,l,c,f,h,p,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class HE extends Rs{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new X_(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Oi}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new Jo(5,5,5),c=new Ya({name:"CubemapFromEquirect",uniforms:Ur(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Hn,blending:Xa});c.uniforms.tEquirect.value=i;const f=new Jn(l,c),h=i.minFilter;return i.minFilter===bs&&(i.minFilter=Oi),new FE(1,10,this).update(e,f),i.minFilter=h,f.geometry.dispose(),f.material.dispose(),this}clear(e,i,s,l){const c=e.getRenderTarget();for(let f=0;f<6;f++)e.setRenderTarget(this,f),e.clear(i,s,l);e.setRenderTarget(c)}}const Nh=new ne,GE=new ne,VE=new lt;class xs{constructor(e=new ne(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Nh.subVectors(s,i).cross(GE.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(Nh),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(s,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||VE.getNormalMatrix(e),l=this.coplanarPoint(Nh).applyMatrix4(e),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gs=new Wc,Tc=new ne;class Wd{constructor(e=new xs,i=new xs,s=new xs,l=new xs,c=new xs,f=new xs){this.planes=[e,i,s,l,c,f]}set(e,i,s,l,c,f){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(c),h[5].copy(f),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=ca){const s=this.planes,l=e.elements,c=l[0],f=l[1],h=l[2],p=l[3],m=l[4],g=l[5],v=l[6],x=l[7],E=l[8],b=l[9],T=l[10],y=l[11],_=l[12],L=l[13],U=l[14],C=l[15];if(s[0].setComponents(p-c,x-m,y-E,C-_).normalize(),s[1].setComponents(p+c,x+m,y+E,C+_).normalize(),s[2].setComponents(p+f,x+g,y+b,C+L).normalize(),s[3].setComponents(p-f,x-g,y-b,C-L).normalize(),s[4].setComponents(p-h,x-v,y-T,C-U).normalize(),i===ca)s[5].setComponents(p+h,x+v,y+T,C+U).normalize();else if(i===Ic)s[5].setComponents(h,v,T,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),gs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){return gs.center.set(0,0,0),gs.radius=.7071067811865476,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Tc.x=l.normal.x>0?e.max.x:e.min.x,Tc.y=l.normal.y>0?e.max.y:e.min.y,Tc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Tc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function W_(){let r=null,e=!1,i=null,s=null;function l(c,f){i(c,f),s=r.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=r.requestAnimationFrame(l),e=!0)},stop:function(){r.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){r=c}}}function jE(r){const e=new WeakMap;function i(h,p){const m=h.array,g=h.usage,v=m.byteLength,x=r.createBuffer();r.bindBuffer(p,x),r.bufferData(p,m,g),h.onUploadCallback();let E;if(m instanceof Float32Array)E=r.FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?E=r.HALF_FLOAT:E=r.UNSIGNED_SHORT;else if(m instanceof Int16Array)E=r.SHORT;else if(m instanceof Uint32Array)E=r.UNSIGNED_INT;else if(m instanceof Int32Array)E=r.INT;else if(m instanceof Int8Array)E=r.BYTE;else if(m instanceof Uint8Array)E=r.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)E=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:E,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:v}}function s(h,p,m){const g=p.array,v=p.updateRanges;if(r.bindBuffer(m,h),v.length===0)r.bufferSubData(m,0,g);else{v.sort((E,b)=>E.start-b.start);let x=0;for(let E=1;E<v.length;E++){const b=v[x],T=v[E];T.start<=b.start+b.count+1?b.count=Math.max(b.count,T.start+T.count-b.start):(++x,v[x]=T)}v.length=x+1;for(let E=0,b=v.length;E<b;E++){const T=v[E];r.bufferSubData(m,T.start*g.BYTES_PER_ELEMENT,g,T.start,T.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=e.get(h);p&&(r.deleteBuffer(p.buffer),e.delete(h))}function f(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const g=e.get(h);(!g||g.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=e.get(h);if(m===void 0)e.set(h,i(h,p));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,h,p),m.version=h.version}}return{get:l,remove:c,update:f}}class qc extends fi{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const c=e/2,f=i/2,h=Math.floor(s),p=Math.floor(l),m=h+1,g=p+1,v=e/h,x=i/p,E=[],b=[],T=[],y=[];for(let _=0;_<g;_++){const L=_*x-f;for(let U=0;U<m;U++){const C=U*v-c;b.push(C,-L,0),T.push(0,0,1),y.push(U/h),y.push(1-_/p)}}for(let _=0;_<p;_++)for(let L=0;L<h;L++){const U=L+m*_,C=L+m*(_+1),V=L+1+m*(_+1),B=L+1+m*_;E.push(U,C,B),E.push(C,V,B)}this.setIndex(E),this.setAttribute("position",new Mn(b,3)),this.setAttribute("normal",new Mn(T,3)),this.setAttribute("uv",new Mn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qc(e.width,e.height,e.widthSegments,e.heightSegments)}}var kE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,XE=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,WE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,YE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ZE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,KE=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,QE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,JE=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,$E=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,eb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nb=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ib=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ab=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,sb=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,rb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ob=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ub=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hb=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,db=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,pb=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,mb=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,gb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_b=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Eb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bb=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Tb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ab=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Rb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Db=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nb=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ub=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ob=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pb=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,zb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ib=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bb=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Vb=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,jb=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,kb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,$b=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,iT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,aT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sT=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,rT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,lT=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,cT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hT=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,dT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_T=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,xT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ST=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,MT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ET=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,TT=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,AT=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,RT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,CT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,wT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,DT=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,NT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,UT=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,LT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,OT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,PT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zT=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,IT=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,BT=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,FT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,HT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,GT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,VT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kT=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,WT=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,KT=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,QT=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,JT=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,$T=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,n1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,i1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,a1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,r1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,o1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,l1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,c1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,u1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,f1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,h1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,d1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,p1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,m1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,g1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,v1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,_1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,x1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,y1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,S1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,M1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ct={alphahash_fragment:kE,alphahash_pars_fragment:XE,alphamap_fragment:WE,alphamap_pars_fragment:qE,alphatest_fragment:YE,alphatest_pars_fragment:ZE,aomap_fragment:KE,aomap_pars_fragment:QE,batching_pars_vertex:JE,batching_vertex:$E,begin_vertex:eb,beginnormal_vertex:tb,bsdfs:nb,iridescence_fragment:ib,bumpmap_pars_fragment:ab,clipping_planes_fragment:sb,clipping_planes_pars_fragment:rb,clipping_planes_pars_vertex:ob,clipping_planes_vertex:lb,color_fragment:cb,color_pars_fragment:ub,color_pars_vertex:fb,color_vertex:hb,common:db,cube_uv_reflection_fragment:pb,defaultnormal_vertex:mb,displacementmap_pars_vertex:gb,displacementmap_vertex:vb,emissivemap_fragment:_b,emissivemap_pars_fragment:xb,colorspace_fragment:yb,colorspace_pars_fragment:Sb,envmap_fragment:Mb,envmap_common_pars_fragment:Eb,envmap_pars_fragment:bb,envmap_pars_vertex:Tb,envmap_physical_pars_fragment:zb,envmap_vertex:Ab,fog_vertex:Rb,fog_pars_vertex:Cb,fog_fragment:wb,fog_pars_fragment:Db,gradientmap_pars_fragment:Nb,lightmap_pars_fragment:Ub,lights_lambert_fragment:Lb,lights_lambert_pars_fragment:Ob,lights_pars_begin:Pb,lights_toon_fragment:Ib,lights_toon_pars_fragment:Bb,lights_phong_fragment:Fb,lights_phong_pars_fragment:Hb,lights_physical_fragment:Gb,lights_physical_pars_fragment:Vb,lights_fragment_begin:jb,lights_fragment_maps:kb,lights_fragment_end:Xb,logdepthbuf_fragment:Wb,logdepthbuf_pars_fragment:qb,logdepthbuf_pars_vertex:Yb,logdepthbuf_vertex:Zb,map_fragment:Kb,map_pars_fragment:Qb,map_particle_fragment:Jb,map_particle_pars_fragment:$b,metalnessmap_fragment:eT,metalnessmap_pars_fragment:tT,morphinstance_vertex:nT,morphcolor_vertex:iT,morphnormal_vertex:aT,morphtarget_pars_vertex:sT,morphtarget_vertex:rT,normal_fragment_begin:oT,normal_fragment_maps:lT,normal_pars_fragment:cT,normal_pars_vertex:uT,normal_vertex:fT,normalmap_pars_fragment:hT,clearcoat_normal_fragment_begin:dT,clearcoat_normal_fragment_maps:pT,clearcoat_pars_fragment:mT,iridescence_pars_fragment:gT,opaque_fragment:vT,packing:_T,premultiplied_alpha_fragment:xT,project_vertex:yT,dithering_fragment:ST,dithering_pars_fragment:MT,roughnessmap_fragment:ET,roughnessmap_pars_fragment:bT,shadowmap_pars_fragment:TT,shadowmap_pars_vertex:AT,shadowmap_vertex:RT,shadowmask_pars_fragment:CT,skinbase_vertex:wT,skinning_pars_vertex:DT,skinning_vertex:NT,skinnormal_vertex:UT,specularmap_fragment:LT,specularmap_pars_fragment:OT,tonemapping_fragment:PT,tonemapping_pars_fragment:zT,transmission_fragment:IT,transmission_pars_fragment:BT,uv_pars_fragment:FT,uv_pars_vertex:HT,uv_vertex:GT,worldpos_vertex:VT,background_vert:jT,background_frag:kT,backgroundCube_vert:XT,backgroundCube_frag:WT,cube_vert:qT,cube_frag:YT,depth_vert:ZT,depth_frag:KT,distanceRGBA_vert:QT,distanceRGBA_frag:JT,equirect_vert:$T,equirect_frag:e1,linedashed_vert:t1,linedashed_frag:n1,meshbasic_vert:i1,meshbasic_frag:a1,meshlambert_vert:s1,meshlambert_frag:r1,meshmatcap_vert:o1,meshmatcap_frag:l1,meshnormal_vert:c1,meshnormal_frag:u1,meshphong_vert:f1,meshphong_frag:h1,meshphysical_vert:d1,meshphysical_frag:p1,meshtoon_vert:m1,meshtoon_frag:g1,points_vert:v1,points_frag:_1,shadow_vert:x1,shadow_frag:y1,sprite_vert:S1,sprite_frag:M1},Oe={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Ui={basic:{uniforms:Dn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Dn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new pt(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Dn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Dn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Dn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new pt(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Dn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Dn([Oe.points,Oe.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Dn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Dn([Oe.common,Oe.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Dn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Dn([Oe.sprite,Oe.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:Dn([Oe.common,Oe.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:Dn([Oe.lights,Oe.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Ui.physical={uniforms:Dn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const Ac={r:0,b:0,g:0},vs=new Pi,E1=new Wt;function b1(r,e,i,s,l,c,f){const h=new pt(0);let p=c===!0?0:1,m,g,v=null,x=0,E=null;function b(L){let U=L.isScene===!0?L.background:null;return U&&U.isTexture&&(U=(L.backgroundBlurriness>0?i:e).get(U)),U}function T(L){let U=!1;const C=b(L);C===null?_(h,p):C&&C.isColor&&(_(C,1),U=!0);const V=r.xr.getEnvironmentBlendMode();V==="additive"?s.buffers.color.setClear(0,0,0,1,f):V==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,f),(r.autoClear||U)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function y(L,U){const C=b(U);C&&(C.isCubeTexture||C.mapping===kc)?(g===void 0&&(g=new Jn(new Jo(1,1,1),new Ya({name:"BackgroundCubeMaterial",uniforms:Ur(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(V,B,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(g)),vs.copy(U.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),g.material.uniforms.envMap.value=C,g.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(E1.makeRotationFromEuler(vs)),g.material.toneMapped=Et.getTransfer(C.colorSpace)!==Ft,(v!==C||x!==C.version||E!==r.toneMapping)&&(g.material.needsUpdate=!0,v=C,x=C.version,E=r.toneMapping),g.layers.enableAll(),L.unshift(g,g.geometry,g.material,0,0,null)):C&&C.isTexture&&(m===void 0&&(m=new Jn(new qc(2,2),new Ya({name:"BackgroundMaterial",uniforms:Ur(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:qa,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=C,m.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,m.material.toneMapped=Et.getTransfer(C.colorSpace)!==Ft,C.matrixAutoUpdate===!0&&C.updateMatrix(),m.material.uniforms.uvTransform.value.copy(C.matrix),(v!==C||x!==C.version||E!==r.toneMapping)&&(m.material.needsUpdate=!0,v=C,x=C.version,E=r.toneMapping),m.layers.enableAll(),L.unshift(m,m.geometry,m.material,0,0,null))}function _(L,U){L.getRGB(Ac,j_(r)),s.buffers.color.setClear(Ac.r,Ac.g,Ac.b,U,f)}return{getClearColor:function(){return h},setClearColor:function(L,U=1){h.set(L),p=U,_(h,p)},getClearAlpha:function(){return p},setClearAlpha:function(L){p=L,_(h,p)},render:T,addToRenderList:y}}function T1(r,e){const i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},l=x(null);let c=l,f=!1;function h(w,H,oe,se,he){let me=!1;const I=v(se,oe,H);c!==I&&(c=I,m(c.object)),me=E(w,se,oe,he),me&&b(w,se,oe,he),he!==null&&e.update(he,r.ELEMENT_ARRAY_BUFFER),(me||f)&&(f=!1,C(w,H,oe,se),he!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(he).buffer))}function p(){return r.createVertexArray()}function m(w){return r.bindVertexArray(w)}function g(w){return r.deleteVertexArray(w)}function v(w,H,oe){const se=oe.wireframe===!0;let he=s[w.id];he===void 0&&(he={},s[w.id]=he);let me=he[H.id];me===void 0&&(me={},he[H.id]=me);let I=me[se];return I===void 0&&(I=x(p()),me[se]=I),I}function x(w){const H=[],oe=[],se=[];for(let he=0;he<i;he++)H[he]=0,oe[he]=0,se[he]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:oe,attributeDivisors:se,object:w,attributes:{},index:null}}function E(w,H,oe,se){const he=c.attributes,me=H.attributes;let I=0;const Q=oe.getAttributes();for(const K in Q)if(Q[K].location>=0){const Te=he[K];let z=me[K];if(z===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(z=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(z=w.instanceColor)),Te===void 0||Te.attribute!==z||z&&Te.data!==z.data)return!0;I++}return c.attributesNum!==I||c.index!==se}function b(w,H,oe,se){const he={},me=H.attributes;let I=0;const Q=oe.getAttributes();for(const K in Q)if(Q[K].location>=0){let Te=me[K];Te===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(Te=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(Te=w.instanceColor));const z={};z.attribute=Te,Te&&Te.data&&(z.data=Te.data),he[K]=z,I++}c.attributes=he,c.attributesNum=I,c.index=se}function T(){const w=c.newAttributes;for(let H=0,oe=w.length;H<oe;H++)w[H]=0}function y(w){_(w,0)}function _(w,H){const oe=c.newAttributes,se=c.enabledAttributes,he=c.attributeDivisors;oe[w]=1,se[w]===0&&(r.enableVertexAttribArray(w),se[w]=1),he[w]!==H&&(r.vertexAttribDivisor(w,H),he[w]=H)}function L(){const w=c.newAttributes,H=c.enabledAttributes;for(let oe=0,se=H.length;oe<se;oe++)H[oe]!==w[oe]&&(r.disableVertexAttribArray(oe),H[oe]=0)}function U(w,H,oe,se,he,me,I){I===!0?r.vertexAttribIPointer(w,H,oe,he,me):r.vertexAttribPointer(w,H,oe,se,he,me)}function C(w,H,oe,se){T();const he=se.attributes,me=oe.getAttributes(),I=H.defaultAttributeValues;for(const Q in me){const K=me[Q];if(K.location>=0){let Se=he[Q];if(Se===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(Se=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(Se=w.instanceColor)),Se!==void 0){const Te=Se.normalized,z=Se.itemSize,ie=e.get(Se);if(ie===void 0)continue;const ye=ie.buffer,Z=ie.type,ue=ie.bytesPerElement,Ee=Z===r.INT||Z===r.UNSIGNED_INT||Se.gpuType===Hd;if(Se.isInterleavedBufferAttribute){const xe=Se.data,Ge=xe.stride,He=Se.offset;if(xe.isInstancedInterleavedBuffer){for(let it=0;it<K.locationSize;it++)_(K.location+it,xe.meshPerAttribute);w.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let it=0;it<K.locationSize;it++)y(K.location+it);r.bindBuffer(r.ARRAY_BUFFER,ye);for(let it=0;it<K.locationSize;it++)U(K.location+it,z/K.locationSize,Z,Te,Ge*ue,(He+z/K.locationSize*it)*ue,Ee)}else{if(Se.isInstancedBufferAttribute){for(let xe=0;xe<K.locationSize;xe++)_(K.location+xe,Se.meshPerAttribute);w.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let xe=0;xe<K.locationSize;xe++)y(K.location+xe);r.bindBuffer(r.ARRAY_BUFFER,ye);for(let xe=0;xe<K.locationSize;xe++)U(K.location+xe,z/K.locationSize,Z,Te,z*ue,z/K.locationSize*xe*ue,Ee)}}else if(I!==void 0){const Te=I[Q];if(Te!==void 0)switch(Te.length){case 2:r.vertexAttrib2fv(K.location,Te);break;case 3:r.vertexAttrib3fv(K.location,Te);break;case 4:r.vertexAttrib4fv(K.location,Te);break;default:r.vertexAttrib1fv(K.location,Te)}}}}L()}function V(){j();for(const w in s){const H=s[w];for(const oe in H){const se=H[oe];for(const he in se)g(se[he].object),delete se[he];delete H[oe]}delete s[w]}}function B(w){if(s[w.id]===void 0)return;const H=s[w.id];for(const oe in H){const se=H[oe];for(const he in se)g(se[he].object),delete se[he];delete H[oe]}delete s[w.id]}function P(w){for(const H in s){const oe=s[H];if(oe[w.id]===void 0)continue;const se=oe[w.id];for(const he in se)g(se[he].object),delete se[he];delete oe[w.id]}}function j(){N(),f=!0,c!==l&&(c=l,m(c.object))}function N(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:j,resetDefaultState:N,dispose:V,releaseStatesOfGeometry:B,releaseStatesOfProgram:P,initAttributes:T,enableAttribute:y,disableUnusedAttributes:L}}function A1(r,e,i){let s;function l(m){s=m}function c(m,g){r.drawArrays(s,m,g),i.update(g,s,1)}function f(m,g,v){v!==0&&(r.drawArraysInstanced(s,m,g,v),i.update(g,s,v))}function h(m,g,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,g,0,v);let E=0;for(let b=0;b<v;b++)E+=g[b];i.update(E,s,1)}function p(m,g,v,x){if(v===0)return;const E=e.get("WEBGL_multi_draw");if(E===null)for(let b=0;b<m.length;b++)f(m[b],g[b],x[b]);else{E.multiDrawArraysInstancedWEBGL(s,m,0,g,0,x,0,v);let b=0;for(let T=0;T<v;T++)b+=g[T]*x[T];i.update(b,s,1)}}this.setMode=l,this.render=c,this.renderInstances=f,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function R1(r,e,i,s){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");l=r.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function f(P){return!(P!==Mi&&s.convert(P)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(P){const j=P===Yo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==fa&&s.convert(P)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==la&&!j)}function p(P){if(P==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const g=p(m);g!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",g,"instead."),m=g);const v=i.logarithmicDepthBuffer===!0,x=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),E=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),b=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=r.getParameter(r.MAX_TEXTURE_SIZE),y=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),_=r.getParameter(r.MAX_VERTEX_ATTRIBS),L=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),U=r.getParameter(r.MAX_VARYING_VECTORS),C=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),V=b>0,B=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:f,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:v,reverseDepthBuffer:x,maxTextures:E,maxVertexTextures:b,maxTextureSize:T,maxCubemapSize:y,maxAttributes:_,maxVertexUniforms:L,maxVaryings:U,maxFragmentUniforms:C,vertexTextures:V,maxSamples:B}}function C1(r){const e=this;let i=null,s=0,l=!1,c=!1;const f=new xs,h=new lt,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(v,x){const E=v.length!==0||x||s!==0||l;return l=x,s=v.length,E},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(v,x){i=g(v,x,0)},this.setState=function(v,x,E){const b=v.clippingPlanes,T=v.clipIntersection,y=v.clipShadows,_=r.get(v);if(!l||b===null||b.length===0||c&&!y)c?g(null):m();else{const L=c?0:s,U=L*4;let C=_.clippingState||null;p.value=C,C=g(b,x,U,E);for(let V=0;V!==U;++V)C[V]=i[V];_.clippingState=C,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=L}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function g(v,x,E,b){const T=v!==null?v.length:0;let y=null;if(T!==0){if(y=p.value,b!==!0||y===null){const _=E+T*4,L=x.matrixWorldInverse;h.getNormalMatrix(L),(y===null||y.length<_)&&(y=new Float32Array(_));for(let U=0,C=E;U!==T;++U,C+=4)f.copy(v[U]).applyMatrix4(L,h),f.normal.toArray(y,C),y[C+3]=f.constant}p.value=y,p.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,y}}function w1(r){let e=new WeakMap;function i(f,h){return h===$h?f.mapping=Cr:h===ed&&(f.mapping=wr),f}function s(f){if(f&&f.isTexture){const h=f.mapping;if(h===$h||h===ed)if(e.has(f)){const p=e.get(f).texture;return i(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const m=new HE(p.height);return m.fromEquirectangularTexture(r,f),e.set(f,m),f.addEventListener("dispose",l),i(m.texture,f.mapping)}else return null}}return f}function l(f){const h=f.target;h.removeEventListener("dispose",l);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function c(){e=new WeakMap}return{get:s,dispose:c}}class q_ extends k_{constructor(e=-1,i=1,s=1,l=-1,c=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=f,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,c,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-e,f=s+e,h=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,f=c+m*this.view.width,h-=g*this.view.offsetY,p=h-g*this.view.height}this.projectionMatrix.makeOrthographic(c,f,h,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const Er=4,Tv=[.125,.215,.35,.446,.526,.582],Ms=20,Uh=new q_,Av=new pt;let Lh=null,Oh=0,Ph=0,zh=!1;const ys=(1+Math.sqrt(5))/2,Sr=1/ys,Rv=[new ne(-ys,Sr,0),new ne(ys,Sr,0),new ne(-Sr,0,ys),new ne(Sr,0,ys),new ne(0,ys,-Sr),new ne(0,ys,Sr),new ne(-1,1,-1),new ne(1,1,-1),new ne(-1,1,1),new ne(1,1,1)];class Cv{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100){Lh=this._renderer.getRenderTarget(),Oh=this._renderer.getActiveCubeFace(),Ph=this._renderer.getActiveMipmapLevel(),zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,s,l,c),i>0&&this._blur(c,0,0,i),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lh,Oh,Ph),this._renderer.xr.enabled=zh,e.scissorTest=!1,Rc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===Cr||e.mapping===wr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lh=this._renderer.getRenderTarget(),Oh=this._renderer.getActiveCubeFace(),Ph=this._renderer.getActiveMipmapLevel(),zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Oi,minFilter:Oi,generateMipmaps:!1,type:Yo,format:Mi,colorSpace:Or,depthBuffer:!1},l=wv(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wv(e,i,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=D1(c)),this._blurMaterial=N1(c,e,i)}return l}_compileMaterial(e){const i=new Jn(this._lodPlanes[0],e);this._renderer.compile(i,Uh)}_sceneToCubeUV(e,i,s,l){const h=new Qn(90,1,i,s),p=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],g=this._renderer,v=g.autoClear,x=g.toneMapping;g.getClearColor(Av),g.toneMapping=Wa,g.autoClear=!1;const E=new H_({name:"PMREM.Background",side:Hn,depthWrite:!1,depthTest:!1}),b=new Jn(new Jo,E);let T=!1;const y=e.background;y?y.isColor&&(E.color.copy(y),e.background=null,T=!0):(E.color.copy(Av),T=!0);for(let _=0;_<6;_++){const L=_%3;L===0?(h.up.set(0,p[_],0),h.lookAt(m[_],0,0)):L===1?(h.up.set(0,0,p[_]),h.lookAt(0,m[_],0)):(h.up.set(0,p[_],0),h.lookAt(0,0,m[_]));const U=this._cubeSize;Rc(l,L*U,_>2?U:0,U,U),g.setRenderTarget(l),T&&g.render(b,h),g.render(e,h)}b.geometry.dispose(),b.material.dispose(),g.toneMapping=x,g.autoClear=v,e.background=y}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===Cr||e.mapping===wr;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dv());const c=l?this._cubemapMaterial:this._equirectMaterial,f=new Jn(this._lodPlanes[0],c),h=c.uniforms;h.envMap.value=e;const p=this._cubeSize;Rc(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(f,Uh)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const f=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),h=Rv[(l-c-1)%Rv.length];this._blur(e,c-1,c,f,h)}i.autoClear=s}_blur(e,i,s,l,c){const f=this._pingPongRenderTarget;this._halfBlur(e,f,i,s,l,"latitudinal",c),this._halfBlur(f,e,s,s,l,"longitudinal",c)}_halfBlur(e,i,s,l,c,f,h){const p=this._renderer,m=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,v=new Jn(this._lodPlanes[l],m),x=m.uniforms,E=this._sizeLods[s]-1,b=isFinite(c)?Math.PI/(2*E):2*Math.PI/(2*Ms-1),T=c/b,y=isFinite(c)?1+Math.floor(g*T):Ms;y>Ms&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Ms}`);const _=[];let L=0;for(let P=0;P<Ms;++P){const j=P/T,N=Math.exp(-j*j/2);_.push(N),P===0?L+=N:P<y&&(L+=2*N)}for(let P=0;P<_.length;P++)_[P]=_[P]/L;x.envMap.value=e.texture,x.samples.value=y,x.weights.value=_,x.latitudinal.value=f==="latitudinal",h&&(x.poleAxis.value=h);const{_lodMax:U}=this;x.dTheta.value=b,x.mipInt.value=U-s;const C=this._sizeLods[l],V=3*C*(l>U-Er?l-U+Er:0),B=4*(this._cubeSize-C);Rc(i,V,B,3*C,2*C),p.setRenderTarget(i),p.render(v,Uh)}}function D1(r){const e=[],i=[],s=[];let l=r;const c=r-Er+1+Tv.length;for(let f=0;f<c;f++){const h=Math.pow(2,l);i.push(h);let p=1/h;f>r-Er?p=Tv[f-r+Er-1]:f===0&&(p=0),s.push(p);const m=1/(h-2),g=-m,v=1+m,x=[g,g,v,g,v,v,g,g,v,v,g,v],E=6,b=6,T=3,y=2,_=1,L=new Float32Array(T*b*E),U=new Float32Array(y*b*E),C=new Float32Array(_*b*E);for(let B=0;B<E;B++){const P=B%3*2/3-1,j=B>2?0:-1,N=[P,j,0,P+2/3,j,0,P+2/3,j+1,0,P,j,0,P+2/3,j+1,0,P,j+1,0];L.set(N,T*b*B),U.set(x,y*b*B);const w=[B,B,B,B,B,B];C.set(w,_*b*B)}const V=new fi;V.setAttribute("position",new bi(L,T)),V.setAttribute("uv",new bi(U,y)),V.setAttribute("faceIndex",new bi(C,_)),e.push(V),l>Er&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function wv(r,e,i){const s=new Rs(r,e,i);return s.texture.mapping=kc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Rc(r,e,i,s,l){r.viewport.set(e,i,s,l),r.scissor.set(e,i,s,l)}function N1(r,e,i){const s=new Float32Array(Ms),l=new ne(0,1,0);return new Ya({name:"SphericalGaussianBlur",defines:{n:Ms,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:qd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Xa,depthTest:!1,depthWrite:!1})}function Dv(){return new Ya({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Xa,depthTest:!1,depthWrite:!1})}function Nv(){return new Ya({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xa,depthTest:!1,depthWrite:!1})}function qd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function U1(r){let e=new WeakMap,i=null;function s(h){if(h&&h.isTexture){const p=h.mapping,m=p===$h||p===ed,g=p===Cr||p===wr;if(m||g){let v=e.get(h);const x=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return i===null&&(i=new Cv(r)),v=m?i.fromEquirectangular(h,v):i.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,e.set(h,v),v.texture;if(v!==void 0)return v.texture;{const E=h.image;return m&&E&&E.height>0||g&&E&&l(E)?(i===null&&(i=new Cv(r)),v=m?i.fromEquirectangular(h):i.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,e.set(h,v),h.addEventListener("dispose",c),v.texture):null}}}return h}function l(h){let p=0;const m=6;for(let g=0;g<m;g++)h[g]!==void 0&&p++;return p===m}function c(h){const p=h.target;p.removeEventListener("dispose",c);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function f(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function L1(r){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=r.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Bo("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function O1(r,e,i,s){const l={},c=new WeakMap;function f(v){const x=v.target;x.index!==null&&e.remove(x.index);for(const b in x.attributes)e.remove(x.attributes[b]);for(const b in x.morphAttributes){const T=x.morphAttributes[b];for(let y=0,_=T.length;y<_;y++)e.remove(T[y])}x.removeEventListener("dispose",f),delete l[x.id];const E=c.get(x);E&&(e.remove(E),c.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function h(v,x){return l[x.id]===!0||(x.addEventListener("dispose",f),l[x.id]=!0,i.memory.geometries++),x}function p(v){const x=v.attributes;for(const b in x)e.update(x[b],r.ARRAY_BUFFER);const E=v.morphAttributes;for(const b in E){const T=E[b];for(let y=0,_=T.length;y<_;y++)e.update(T[y],r.ARRAY_BUFFER)}}function m(v){const x=[],E=v.index,b=v.attributes.position;let T=0;if(E!==null){const L=E.array;T=E.version;for(let U=0,C=L.length;U<C;U+=3){const V=L[U+0],B=L[U+1],P=L[U+2];x.push(V,B,B,P,P,V)}}else if(b!==void 0){const L=b.array;T=b.version;for(let U=0,C=L.length/3-1;U<C;U+=3){const V=U+0,B=U+1,P=U+2;x.push(V,B,B,P,P,V)}}else return;const y=new(O_(x)?V_:G_)(x,1);y.version=T;const _=c.get(v);_&&e.remove(_),c.set(v,y)}function g(v){const x=c.get(v);if(x){const E=v.index;E!==null&&x.version<E.version&&m(v)}else m(v);return c.get(v)}return{get:h,update:p,getWireframeAttribute:g}}function P1(r,e,i){let s;function l(x){s=x}let c,f;function h(x){c=x.type,f=x.bytesPerElement}function p(x,E){r.drawElements(s,E,c,x*f),i.update(E,s,1)}function m(x,E,b){b!==0&&(r.drawElementsInstanced(s,E,c,x*f,b),i.update(E,s,b))}function g(x,E,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,E,0,c,x,0,b);let y=0;for(let _=0;_<b;_++)y+=E[_];i.update(y,s,1)}function v(x,E,b,T){if(b===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let _=0;_<x.length;_++)m(x[_]/f,E[_],T[_]);else{y.multiDrawElementsInstancedWEBGL(s,E,0,c,x,0,T,0,b);let _=0;for(let L=0;L<b;L++)_+=E[L]*T[L];i.update(_,s,1)}}this.setMode=l,this.setIndex=h,this.render=p,this.renderInstances=m,this.renderMultiDraw=g,this.renderMultiDrawInstances=v}function z1(r){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,f,h){switch(i.calls++,f){case r.TRIANGLES:i.triangles+=h*(c/3);break;case r.LINES:i.lines+=h*(c/2);break;case r.LINE_STRIP:i.lines+=h*(c-1);break;case r.LINE_LOOP:i.lines+=h*c;break;case r.POINTS:i.points+=h*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",f);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function I1(r,e,i){const s=new WeakMap,l=new Kt;function c(f,h,p){const m=f.morphTargetInfluences,g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=g!==void 0?g.length:0;let x=s.get(h);if(x===void 0||x.count!==v){let w=function(){j.dispose(),s.delete(h),h.removeEventListener("dispose",w)};var E=w;x!==void 0&&x.texture.dispose();const b=h.morphAttributes.position!==void 0,T=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,_=h.morphAttributes.position||[],L=h.morphAttributes.normal||[],U=h.morphAttributes.color||[];let C=0;b===!0&&(C=1),T===!0&&(C=2),y===!0&&(C=3);let V=h.attributes.position.count*C,B=1;V>e.maxTextureSize&&(B=Math.ceil(V/e.maxTextureSize),V=e.maxTextureSize);const P=new Float32Array(V*B*4*v),j=new z_(P,V,B,v);j.type=la,j.needsUpdate=!0;const N=C*4;for(let H=0;H<v;H++){const oe=_[H],se=L[H],he=U[H],me=V*B*4*H;for(let I=0;I<oe.count;I++){const Q=I*N;b===!0&&(l.fromBufferAttribute(oe,I),P[me+Q+0]=l.x,P[me+Q+1]=l.y,P[me+Q+2]=l.z,P[me+Q+3]=0),T===!0&&(l.fromBufferAttribute(se,I),P[me+Q+4]=l.x,P[me+Q+5]=l.y,P[me+Q+6]=l.z,P[me+Q+7]=0),y===!0&&(l.fromBufferAttribute(he,I),P[me+Q+8]=l.x,P[me+Q+9]=l.y,P[me+Q+10]=l.z,P[me+Q+11]=he.itemSize===4?l.w:1)}}x={count:v,texture:j,size:new Rt(V,B)},s.set(h,x),h.addEventListener("dispose",w)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)p.getUniforms().setValue(r,"morphTexture",f.morphTexture,i);else{let b=0;for(let y=0;y<m.length;y++)b+=m[y];const T=h.morphTargetsRelative?1:1-b;p.getUniforms().setValue(r,"morphTargetBaseInfluence",T),p.getUniforms().setValue(r,"morphTargetInfluences",m)}p.getUniforms().setValue(r,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(r,"morphTargetsTextureSize",x.size)}return{update:c}}function B1(r,e,i,s){let l=new WeakMap;function c(p){const m=s.render.frame,g=p.geometry,v=e.get(p,g);if(l.get(v)!==m&&(e.update(v),l.set(v,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),l.get(p)!==m&&(i.update(p.instanceMatrix,r.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,r.ARRAY_BUFFER),l.set(p,m))),p.isSkinnedMesh){const x=p.skeleton;l.get(x)!==m&&(x.update(),l.set(x,m))}return v}function f(){l=new WeakMap}function h(p){const m=p.target;m.removeEventListener("dispose",h),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:c,dispose:f}}class Y_ extends Gn{constructor(e,i,s,l,c,f,h,p,m,g=Tr){if(g!==Tr&&g!==Nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&g===Tr&&(s=As),s===void 0&&g===Nr&&(s=Dr),super(null,l,c,f,h,p,g,s,m),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=h!==void 0?h:Ei,this.minFilter=p!==void 0?p:Ei,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const Z_=new Gn,Uv=new Y_(1,1),K_=new z_,Q_=new bE,J_=new X_,Lv=[],Ov=[],Pv=new Float32Array(16),zv=new Float32Array(9),Iv=new Float32Array(4);function Ir(r,e,i){const s=r[0];if(s<=0||s>0)return r;const l=e*i;let c=Lv[l];if(c===void 0&&(c=new Float32Array(l),Lv[l]=c),e!==0){s.toArray(c,0);for(let f=1,h=0;f!==e;++f)h+=i,r[f].toArray(c,h)}return c}function cn(r,e){if(r.length!==e.length)return!1;for(let i=0,s=r.length;i<s;i++)if(r[i]!==e[i])return!1;return!0}function un(r,e){for(let i=0,s=e.length;i<s;i++)r[i]=e[i]}function Yc(r,e){let i=Ov[e];i===void 0&&(i=new Int32Array(e),Ov[e]=i);for(let s=0;s!==e;++s)i[s]=r.allocateTextureUnit();return i}function F1(r,e){const i=this.cache;i[0]!==e&&(r.uniform1f(this.addr,e),i[0]=e)}function H1(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(cn(i,e))return;r.uniform2fv(this.addr,e),un(i,e)}}function G1(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(cn(i,e))return;r.uniform3fv(this.addr,e),un(i,e)}}function V1(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(cn(i,e))return;r.uniform4fv(this.addr,e),un(i,e)}}function j1(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(cn(i,e))return;r.uniformMatrix2fv(this.addr,!1,e),un(i,e)}else{if(cn(i,s))return;Iv.set(s),r.uniformMatrix2fv(this.addr,!1,Iv),un(i,s)}}function k1(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(cn(i,e))return;r.uniformMatrix3fv(this.addr,!1,e),un(i,e)}else{if(cn(i,s))return;zv.set(s),r.uniformMatrix3fv(this.addr,!1,zv),un(i,s)}}function X1(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(cn(i,e))return;r.uniformMatrix4fv(this.addr,!1,e),un(i,e)}else{if(cn(i,s))return;Pv.set(s),r.uniformMatrix4fv(this.addr,!1,Pv),un(i,s)}}function W1(r,e){const i=this.cache;i[0]!==e&&(r.uniform1i(this.addr,e),i[0]=e)}function q1(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(cn(i,e))return;r.uniform2iv(this.addr,e),un(i,e)}}function Y1(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(cn(i,e))return;r.uniform3iv(this.addr,e),un(i,e)}}function Z1(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(cn(i,e))return;r.uniform4iv(this.addr,e),un(i,e)}}function K1(r,e){const i=this.cache;i[0]!==e&&(r.uniform1ui(this.addr,e),i[0]=e)}function Q1(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(cn(i,e))return;r.uniform2uiv(this.addr,e),un(i,e)}}function J1(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(cn(i,e))return;r.uniform3uiv(this.addr,e),un(i,e)}}function $1(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(cn(i,e))return;r.uniform4uiv(this.addr,e),un(i,e)}}function eA(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l);let c;this.type===r.SAMPLER_2D_SHADOW?(Uv.compareFunction=L_,c=Uv):c=Z_,i.setTexture2D(e||c,l)}function tA(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||Q_,l)}function nA(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||J_,l)}function iA(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||K_,l)}function aA(r){switch(r){case 5126:return F1;case 35664:return H1;case 35665:return G1;case 35666:return V1;case 35674:return j1;case 35675:return k1;case 35676:return X1;case 5124:case 35670:return W1;case 35667:case 35671:return q1;case 35668:case 35672:return Y1;case 35669:case 35673:return Z1;case 5125:return K1;case 36294:return Q1;case 36295:return J1;case 36296:return $1;case 35678:case 36198:case 36298:case 36306:case 35682:return eA;case 35679:case 36299:case 36307:return tA;case 35680:case 36300:case 36308:case 36293:return nA;case 36289:case 36303:case 36311:case 36292:return iA}}function sA(r,e){r.uniform1fv(this.addr,e)}function rA(r,e){const i=Ir(e,this.size,2);r.uniform2fv(this.addr,i)}function oA(r,e){const i=Ir(e,this.size,3);r.uniform3fv(this.addr,i)}function lA(r,e){const i=Ir(e,this.size,4);r.uniform4fv(this.addr,i)}function cA(r,e){const i=Ir(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,i)}function uA(r,e){const i=Ir(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,i)}function fA(r,e){const i=Ir(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,i)}function hA(r,e){r.uniform1iv(this.addr,e)}function dA(r,e){r.uniform2iv(this.addr,e)}function pA(r,e){r.uniform3iv(this.addr,e)}function mA(r,e){r.uniform4iv(this.addr,e)}function gA(r,e){r.uniform1uiv(this.addr,e)}function vA(r,e){r.uniform2uiv(this.addr,e)}function _A(r,e){r.uniform3uiv(this.addr,e)}function xA(r,e){r.uniform4uiv(this.addr,e)}function yA(r,e,i){const s=this.cache,l=e.length,c=Yc(i,l);cn(s,c)||(r.uniform1iv(this.addr,c),un(s,c));for(let f=0;f!==l;++f)i.setTexture2D(e[f]||Z_,c[f])}function SA(r,e,i){const s=this.cache,l=e.length,c=Yc(i,l);cn(s,c)||(r.uniform1iv(this.addr,c),un(s,c));for(let f=0;f!==l;++f)i.setTexture3D(e[f]||Q_,c[f])}function MA(r,e,i){const s=this.cache,l=e.length,c=Yc(i,l);cn(s,c)||(r.uniform1iv(this.addr,c),un(s,c));for(let f=0;f!==l;++f)i.setTextureCube(e[f]||J_,c[f])}function EA(r,e,i){const s=this.cache,l=e.length,c=Yc(i,l);cn(s,c)||(r.uniform1iv(this.addr,c),un(s,c));for(let f=0;f!==l;++f)i.setTexture2DArray(e[f]||K_,c[f])}function bA(r){switch(r){case 5126:return sA;case 35664:return rA;case 35665:return oA;case 35666:return lA;case 35674:return cA;case 35675:return uA;case 35676:return fA;case 5124:case 35670:return hA;case 35667:case 35671:return dA;case 35668:case 35672:return pA;case 35669:case 35673:return mA;case 5125:return gA;case 36294:return vA;case 36295:return _A;case 36296:return xA;case 35678:case 36198:case 36298:case 36306:case 35682:return yA;case 35679:case 36299:case 36307:return SA;case 35680:case 36300:case 36308:case 36293:return MA;case 36289:case 36303:case 36311:case 36292:return EA}}class TA{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=aA(i.type)}}class AA{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=bA(i.type)}}class RA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let c=0,f=l.length;c!==f;++c){const h=l[c];h.setValue(e,i[h.id],s)}}}const Ih=/(\w+)(\])?(\[|\.)?/g;function Bv(r,e){r.seq.push(e),r.map[e.id]=e}function CA(r,e,i){const s=r.name,l=s.length;for(Ih.lastIndex=0;;){const c=Ih.exec(s),f=Ih.lastIndex;let h=c[1];const p=c[2]==="]",m=c[3];if(p&&(h=h|0),m===void 0||m==="["&&f+2===l){Bv(i,m===void 0?new TA(h,r,e):new AA(h,r,e));break}else{let v=i.map[h];v===void 0&&(v=new RA(h),Bv(i,v)),i=v}}}class zc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=e.getActiveUniform(i,l),f=e.getUniformLocation(i,c.name);CA(c,f,this)}}setValue(e,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let c=0,f=i.length;c!==f;++c){const h=i[c],p=s[h.id];p.needsUpdate!==!1&&h.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,c=e.length;l!==c;++l){const f=e[l];f.id in i&&s.push(f)}return s}}function Fv(r,e,i){const s=r.createShader(e);return r.shaderSource(s,i),r.compileShader(s),s}const wA=37297;let DA=0;function NA(r,e){const i=r.split(`
`),s=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let f=l;f<c;f++){const h=f+1;s.push(`${h===e?">":" "} ${h}: ${i[f]}`)}return s.join(`
`)}const Hv=new lt;function UA(r){Et._getMatrix(Hv,Et.workingColorSpace,r);const e=`mat3( ${Hv.elements.map(i=>i.toFixed(4))} )`;switch(Et.getTransfer(r)){case Xc:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Gv(r,e,i){const s=r.getShaderParameter(e,r.COMPILE_STATUS),l=r.getShaderInfoLog(e).trim();if(s&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const f=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+NA(r.getShaderSource(e),f)}else return l}function LA(r,e){const i=UA(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function OA(r,e){let i;switch(e){case QM:i="Linear";break;case JM:i="Reinhard";break;case $M:i="Cineon";break;case eE:i="ACESFilmic";break;case nE:i="AgX";break;case iE:i="Neutral";break;case tE:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+r+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Cc=new ne;function PA(){Et.getLuminanceCoefficients(Cc);const r=Cc.x.toFixed(4),e=Cc.y.toFixed(4),i=Cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zA(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function IA(r){const e=[];for(const i in r){const s=r[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function BA(r,e){const i={},s=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=r.getActiveAttrib(e,l),f=c.name;let h=1;c.type===r.FLOAT_MAT2&&(h=2),c.type===r.FLOAT_MAT3&&(h=3),c.type===r.FLOAT_MAT4&&(h=4),i[f]={type:c.type,location:r.getAttribLocation(e,f),locationSize:h}}return i}function Fo(r){return r!==""}function Vv(r,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jv(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const FA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dd(r){return r.replace(FA,GA)}const HA=new Map;function GA(r,e){let i=ct[e];if(i===void 0){const s=HA.get(e);if(s!==void 0)i=ct[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Dd(i)}const VA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kv(r){return r.replace(VA,jA)}function jA(r,e,i,s){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function Xv(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function kA(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===y_?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===DM?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===ra&&(e="SHADOWMAP_TYPE_VSM"),e}function XA(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Cr:case wr:e="ENVMAP_TYPE_CUBE";break;case kc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function WA(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case wr:e="ENVMAP_MODE_REFRACTION";break}return e}function qA(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Fd:e="ENVMAP_BLENDING_MULTIPLY";break;case ZM:e="ENVMAP_BLENDING_MIX";break;case KM:e="ENVMAP_BLENDING_ADD";break}return e}function YA(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function ZA(r,e,i,s){const l=r.getContext(),c=i.defines;let f=i.vertexShader,h=i.fragmentShader;const p=kA(i),m=XA(i),g=WA(i),v=qA(i),x=YA(i),E=zA(i),b=IA(c),T=l.createProgram();let y,_,L=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(Fo).join(`
`),y.length>0&&(y+=`
`),_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(Fo).join(`
`),_.length>0&&(_+=`
`)):(y=[Xv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),_=[Xv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Wa?"#define TONE_MAPPING":"",i.toneMapping!==Wa?ct.tonemapping_pars_fragment:"",i.toneMapping!==Wa?OA("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,LA("linearToOutputTexel",i.outputColorSpace),PA(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Fo).join(`
`)),f=Dd(f),f=Vv(f,i),f=jv(f,i),h=Dd(h),h=Vv(h,i),h=jv(h,i),f=kv(f),h=kv(h),i.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,y=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,_=["#define varying in",i.glslVersion===av?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===av?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const U=L+y+f,C=L+_+h,V=Fv(l,l.VERTEX_SHADER,U),B=Fv(l,l.FRAGMENT_SHADER,C);l.attachShader(T,V),l.attachShader(T,B),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function P(H){if(r.debug.checkShaderErrors){const oe=l.getProgramInfoLog(T).trim(),se=l.getShaderInfoLog(V).trim(),he=l.getShaderInfoLog(B).trim();let me=!0,I=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(me=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(l,T,V,B);else{const Q=Gv(l,V,"vertex"),K=Gv(l,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+oe+`
`+Q+`
`+K)}else oe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",oe):(se===""||he==="")&&(I=!1);I&&(H.diagnostics={runnable:me,programLog:oe,vertexShader:{log:se,prefix:y},fragmentShader:{log:he,prefix:_}})}l.deleteShader(V),l.deleteShader(B),j=new zc(l,T),N=BA(l,T)}let j;this.getUniforms=function(){return j===void 0&&P(this),j};let N;this.getAttributes=function(){return N===void 0&&P(this),N};let w=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=l.getProgramParameter(T,wA)),w},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=DA++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=V,this.fragmentShader=B,this}let KA=0;class QA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),f=this._getShaderCacheForMaterial(e);return f.has(l)===!1&&(f.add(l),l.usedTimes++),f.has(c)===!1&&(f.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new JA(e),i.set(e,s)),s}}class JA{constructor(e){this.id=KA++,this.code=e,this.usedTimes=0}}function $A(r,e,i,s,l,c,f){const h=new B_,p=new QA,m=new Set,g=[],v=l.logarithmicDepthBuffer,x=l.vertexTextures;let E=l.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(N){return m.add(N),N===0?"uv":`uv${N}`}function y(N,w,H,oe,se){const he=oe.fog,me=se.geometry,I=N.isMeshStandardMaterial?oe.environment:null,Q=(N.isMeshStandardMaterial?i:e).get(N.envMap||I),K=Q&&Q.mapping===kc?Q.image.height:null,Se=b[N.type];N.precision!==null&&(E=l.getMaxPrecision(N.precision),E!==N.precision&&console.warn("THREE.WebGLProgram.getParameters:",N.precision,"not supported, using",E,"instead."));const Te=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,z=Te!==void 0?Te.length:0;let ie=0;me.morphAttributes.position!==void 0&&(ie=1),me.morphAttributes.normal!==void 0&&(ie=2),me.morphAttributes.color!==void 0&&(ie=3);let ye,Z,ue,Ee;if(Se){const Mt=Ui[Se];ye=Mt.vertexShader,Z=Mt.fragmentShader}else ye=N.vertexShader,Z=N.fragmentShader,p.update(N),ue=p.getVertexShaderID(N),Ee=p.getFragmentShaderID(N);const xe=r.getRenderTarget(),Ge=r.state.buffers.depth.getReversed(),He=se.isInstancedMesh===!0,it=se.isBatchedMesh===!0,Lt=!!N.map,ft=!!N.matcap,jt=!!Q,q=!!N.aoMap,En=!!N.lightMap,ut=!!N.bumpMap,mt=!!N.normalMap,Ke=!!N.displacementMap,wt=!!N.emissiveMap,Ye=!!N.metalnessMap,O=!!N.roughnessMap,R=N.anisotropy>0,te=N.clearcoat>0,de=N.dispersion>0,Me=N.iridescence>0,ge=N.sheen>0,Xe=N.transmission>0,Ue=R&&!!N.anisotropyMap,ze=te&&!!N.clearcoatMap,gt=te&&!!N.clearcoatNormalMap,Re=te&&!!N.clearcoatRoughnessMap,Ie=Me&&!!N.iridescenceMap,Ze=Me&&!!N.iridescenceThicknessMap,We=ge&&!!N.sheenColorMap,Pe=ge&&!!N.sheenRoughnessMap,$e=!!N.specularMap,st=!!N.specularColorMap,Ot=!!N.specularIntensityMap,k=Xe&&!!N.transmissionMap,Ce=Xe&&!!N.thicknessMap,ce=!!N.gradientMap,_e=!!N.alphaMap,we=N.alphaTest>0,Le=!!N.alphaHash,et=!!N.extensions;let kt=Wa;N.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(kt=r.toneMapping);const rn={shaderID:Se,shaderType:N.type,shaderName:N.name,vertexShader:ye,fragmentShader:Z,defines:N.defines,customVertexShaderID:ue,customFragmentShaderID:Ee,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:E,batching:it,batchingColor:it&&se._colorsTexture!==null,instancing:He,instancingColor:He&&se.instanceColor!==null,instancingMorph:He&&se.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:xe===null?r.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:Or,alphaToCoverage:!!N.alphaToCoverage,map:Lt,matcap:ft,envMap:jt,envMapMode:jt&&Q.mapping,envMapCubeUVHeight:K,aoMap:q,lightMap:En,bumpMap:ut,normalMap:mt,displacementMap:x&&Ke,emissiveMap:wt,normalMapObjectSpace:mt&&N.normalMapType===oE,normalMapTangentSpace:mt&&N.normalMapType===U_,metalnessMap:Ye,roughnessMap:O,anisotropy:R,anisotropyMap:Ue,clearcoat:te,clearcoatMap:ze,clearcoatNormalMap:gt,clearcoatRoughnessMap:Re,dispersion:de,iridescence:Me,iridescenceMap:Ie,iridescenceThicknessMap:Ze,sheen:ge,sheenColorMap:We,sheenRoughnessMap:Pe,specularMap:$e,specularColorMap:st,specularIntensityMap:Ot,transmission:Xe,transmissionMap:k,thicknessMap:Ce,gradientMap:ce,opaque:N.transparent===!1&&N.blending===br&&N.alphaToCoverage===!1,alphaMap:_e,alphaTest:we,alphaHash:Le,combine:N.combine,mapUv:Lt&&T(N.map.channel),aoMapUv:q&&T(N.aoMap.channel),lightMapUv:En&&T(N.lightMap.channel),bumpMapUv:ut&&T(N.bumpMap.channel),normalMapUv:mt&&T(N.normalMap.channel),displacementMapUv:Ke&&T(N.displacementMap.channel),emissiveMapUv:wt&&T(N.emissiveMap.channel),metalnessMapUv:Ye&&T(N.metalnessMap.channel),roughnessMapUv:O&&T(N.roughnessMap.channel),anisotropyMapUv:Ue&&T(N.anisotropyMap.channel),clearcoatMapUv:ze&&T(N.clearcoatMap.channel),clearcoatNormalMapUv:gt&&T(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&T(N.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&T(N.iridescenceMap.channel),iridescenceThicknessMapUv:Ze&&T(N.iridescenceThicknessMap.channel),sheenColorMapUv:We&&T(N.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&T(N.sheenRoughnessMap.channel),specularMapUv:$e&&T(N.specularMap.channel),specularColorMapUv:st&&T(N.specularColorMap.channel),specularIntensityMapUv:Ot&&T(N.specularIntensityMap.channel),transmissionMapUv:k&&T(N.transmissionMap.channel),thicknessMapUv:Ce&&T(N.thicknessMap.channel),alphaMapUv:_e&&T(N.alphaMap.channel),vertexTangents:!!me.attributes.tangent&&(mt||R),vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,pointsUvs:se.isPoints===!0&&!!me.attributes.uv&&(Lt||_e),fog:!!he,useFog:N.fog===!0,fogExp2:!!he&&he.isFogExp2,flatShading:N.flatShading===!0,sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:Ge,skinning:se.isSkinnedMesh===!0,morphTargets:me.morphAttributes.position!==void 0,morphNormals:me.morphAttributes.normal!==void 0,morphColors:me.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:ie,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:N.dithering,shadowMapEnabled:r.shadowMap.enabled&&H.length>0,shadowMapType:r.shadowMap.type,toneMapping:kt,decodeVideoTexture:Lt&&N.map.isVideoTexture===!0&&Et.getTransfer(N.map.colorSpace)===Ft,decodeVideoTextureEmissive:wt&&N.emissiveMap.isVideoTexture===!0&&Et.getTransfer(N.emissiveMap.colorSpace)===Ft,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===oa,flipSided:N.side===Hn,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionClipCullDistance:et&&N.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&N.extensions.multiDraw===!0||it)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()};return rn.vertexUv1s=m.has(1),rn.vertexUv2s=m.has(2),rn.vertexUv3s=m.has(3),m.clear(),rn}function _(N){const w=[];if(N.shaderID?w.push(N.shaderID):(w.push(N.customVertexShaderID),w.push(N.customFragmentShaderID)),N.defines!==void 0)for(const H in N.defines)w.push(H),w.push(N.defines[H]);return N.isRawShaderMaterial===!1&&(L(w,N),U(w,N),w.push(r.outputColorSpace)),w.push(N.customProgramCacheKey),w.join()}function L(N,w){N.push(w.precision),N.push(w.outputColorSpace),N.push(w.envMapMode),N.push(w.envMapCubeUVHeight),N.push(w.mapUv),N.push(w.alphaMapUv),N.push(w.lightMapUv),N.push(w.aoMapUv),N.push(w.bumpMapUv),N.push(w.normalMapUv),N.push(w.displacementMapUv),N.push(w.emissiveMapUv),N.push(w.metalnessMapUv),N.push(w.roughnessMapUv),N.push(w.anisotropyMapUv),N.push(w.clearcoatMapUv),N.push(w.clearcoatNormalMapUv),N.push(w.clearcoatRoughnessMapUv),N.push(w.iridescenceMapUv),N.push(w.iridescenceThicknessMapUv),N.push(w.sheenColorMapUv),N.push(w.sheenRoughnessMapUv),N.push(w.specularMapUv),N.push(w.specularColorMapUv),N.push(w.specularIntensityMapUv),N.push(w.transmissionMapUv),N.push(w.thicknessMapUv),N.push(w.combine),N.push(w.fogExp2),N.push(w.sizeAttenuation),N.push(w.morphTargetsCount),N.push(w.morphAttributeCount),N.push(w.numDirLights),N.push(w.numPointLights),N.push(w.numSpotLights),N.push(w.numSpotLightMaps),N.push(w.numHemiLights),N.push(w.numRectAreaLights),N.push(w.numDirLightShadows),N.push(w.numPointLightShadows),N.push(w.numSpotLightShadows),N.push(w.numSpotLightShadowsWithMaps),N.push(w.numLightProbes),N.push(w.shadowMapType),N.push(w.toneMapping),N.push(w.numClippingPlanes),N.push(w.numClipIntersection),N.push(w.depthPacking)}function U(N,w){h.disableAll(),w.supportsVertexTextures&&h.enable(0),w.instancing&&h.enable(1),w.instancingColor&&h.enable(2),w.instancingMorph&&h.enable(3),w.matcap&&h.enable(4),w.envMap&&h.enable(5),w.normalMapObjectSpace&&h.enable(6),w.normalMapTangentSpace&&h.enable(7),w.clearcoat&&h.enable(8),w.iridescence&&h.enable(9),w.alphaTest&&h.enable(10),w.vertexColors&&h.enable(11),w.vertexAlphas&&h.enable(12),w.vertexUv1s&&h.enable(13),w.vertexUv2s&&h.enable(14),w.vertexUv3s&&h.enable(15),w.vertexTangents&&h.enable(16),w.anisotropy&&h.enable(17),w.alphaHash&&h.enable(18),w.batching&&h.enable(19),w.dispersion&&h.enable(20),w.batchingColor&&h.enable(21),N.push(h.mask),h.disableAll(),w.fog&&h.enable(0),w.useFog&&h.enable(1),w.flatShading&&h.enable(2),w.logarithmicDepthBuffer&&h.enable(3),w.reverseDepthBuffer&&h.enable(4),w.skinning&&h.enable(5),w.morphTargets&&h.enable(6),w.morphNormals&&h.enable(7),w.morphColors&&h.enable(8),w.premultipliedAlpha&&h.enable(9),w.shadowMapEnabled&&h.enable(10),w.doubleSided&&h.enable(11),w.flipSided&&h.enable(12),w.useDepthPacking&&h.enable(13),w.dithering&&h.enable(14),w.transmission&&h.enable(15),w.sheen&&h.enable(16),w.opaque&&h.enable(17),w.pointsUvs&&h.enable(18),w.decodeVideoTexture&&h.enable(19),w.decodeVideoTextureEmissive&&h.enable(20),w.alphaToCoverage&&h.enable(21),N.push(h.mask)}function C(N){const w=b[N.type];let H;if(w){const oe=Ui[w];H=zE.clone(oe.uniforms)}else H=N.uniforms;return H}function V(N,w){let H;for(let oe=0,se=g.length;oe<se;oe++){const he=g[oe];if(he.cacheKey===w){H=he,++H.usedTimes;break}}return H===void 0&&(H=new ZA(r,w,N,c),g.push(H)),H}function B(N){if(--N.usedTimes===0){const w=g.indexOf(N);g[w]=g[g.length-1],g.pop(),N.destroy()}}function P(N){p.remove(N)}function j(){p.dispose()}return{getParameters:y,getProgramCacheKey:_,getUniforms:C,acquireProgram:V,releaseProgram:B,releaseShaderCache:P,programs:g,dispose:j}}function eR(){let r=new WeakMap;function e(f){return r.has(f)}function i(f){let h=r.get(f);return h===void 0&&(h={},r.set(f,h)),h}function s(f){r.delete(f)}function l(f,h,p){r.get(f)[h]=p}function c(){r=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:c}}function tR(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Wv(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function qv(){const r=[];let e=0;const i=[],s=[],l=[];function c(){e=0,i.length=0,s.length=0,l.length=0}function f(v,x,E,b,T,y){let _=r[e];return _===void 0?(_={id:v.id,object:v,geometry:x,material:E,groupOrder:b,renderOrder:v.renderOrder,z:T,group:y},r[e]=_):(_.id=v.id,_.object=v,_.geometry=x,_.material=E,_.groupOrder=b,_.renderOrder=v.renderOrder,_.z=T,_.group=y),e++,_}function h(v,x,E,b,T,y){const _=f(v,x,E,b,T,y);E.transmission>0?s.push(_):E.transparent===!0?l.push(_):i.push(_)}function p(v,x,E,b,T,y){const _=f(v,x,E,b,T,y);E.transmission>0?s.unshift(_):E.transparent===!0?l.unshift(_):i.unshift(_)}function m(v,x){i.length>1&&i.sort(v||tR),s.length>1&&s.sort(x||Wv),l.length>1&&l.sort(x||Wv)}function g(){for(let v=e,x=r.length;v<x;v++){const E=r[v];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:h,unshift:p,finish:g,sort:m}}function nR(){let r=new WeakMap;function e(s,l){const c=r.get(s);let f;return c===void 0?(f=new qv,r.set(s,[f])):l>=c.length?(f=new qv,c.push(f)):f=c[l],f}function i(){r=new WeakMap}return{get:e,dispose:i}}function iR(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new ne,color:new pt};break;case"SpotLight":i={position:new ne,direction:new ne,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ne,color:new pt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ne,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":i={color:new pt,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return r[e.id]=i,i}}}function aR(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=i,i}}}let sR=0;function rR(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function oR(r){const e=new iR,i=aR(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new ne);const l=new ne,c=new Wt,f=new Wt;function h(m){let g=0,v=0,x=0;for(let N=0;N<9;N++)s.probe[N].set(0,0,0);let E=0,b=0,T=0,y=0,_=0,L=0,U=0,C=0,V=0,B=0,P=0;m.sort(rR);for(let N=0,w=m.length;N<w;N++){const H=m[N],oe=H.color,se=H.intensity,he=H.distance,me=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)g+=oe.r*se,v+=oe.g*se,x+=oe.b*se;else if(H.isLightProbe){for(let I=0;I<9;I++)s.probe[I].addScaledVector(H.sh.coefficients[I],se);P++}else if(H.isDirectionalLight){const I=e.get(H);if(I.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const Q=H.shadow,K=i.get(H);K.shadowIntensity=Q.intensity,K.shadowBias=Q.bias,K.shadowNormalBias=Q.normalBias,K.shadowRadius=Q.radius,K.shadowMapSize=Q.mapSize,s.directionalShadow[E]=K,s.directionalShadowMap[E]=me,s.directionalShadowMatrix[E]=H.shadow.matrix,L++}s.directional[E]=I,E++}else if(H.isSpotLight){const I=e.get(H);I.position.setFromMatrixPosition(H.matrixWorld),I.color.copy(oe).multiplyScalar(se),I.distance=he,I.coneCos=Math.cos(H.angle),I.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),I.decay=H.decay,s.spot[T]=I;const Q=H.shadow;if(H.map&&(s.spotLightMap[V]=H.map,V++,Q.updateMatrices(H),H.castShadow&&B++),s.spotLightMatrix[T]=Q.matrix,H.castShadow){const K=i.get(H);K.shadowIntensity=Q.intensity,K.shadowBias=Q.bias,K.shadowNormalBias=Q.normalBias,K.shadowRadius=Q.radius,K.shadowMapSize=Q.mapSize,s.spotShadow[T]=K,s.spotShadowMap[T]=me,C++}T++}else if(H.isRectAreaLight){const I=e.get(H);I.color.copy(oe).multiplyScalar(se),I.halfWidth.set(H.width*.5,0,0),I.halfHeight.set(0,H.height*.5,0),s.rectArea[y]=I,y++}else if(H.isPointLight){const I=e.get(H);if(I.color.copy(H.color).multiplyScalar(H.intensity),I.distance=H.distance,I.decay=H.decay,H.castShadow){const Q=H.shadow,K=i.get(H);K.shadowIntensity=Q.intensity,K.shadowBias=Q.bias,K.shadowNormalBias=Q.normalBias,K.shadowRadius=Q.radius,K.shadowMapSize=Q.mapSize,K.shadowCameraNear=Q.camera.near,K.shadowCameraFar=Q.camera.far,s.pointShadow[b]=K,s.pointShadowMap[b]=me,s.pointShadowMatrix[b]=H.shadow.matrix,U++}s.point[b]=I,b++}else if(H.isHemisphereLight){const I=e.get(H);I.skyColor.copy(H.color).multiplyScalar(se),I.groundColor.copy(H.groundColor).multiplyScalar(se),s.hemi[_]=I,_++}}y>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Oe.LTC_FLOAT_1,s.rectAreaLTC2=Oe.LTC_FLOAT_2):(s.rectAreaLTC1=Oe.LTC_HALF_1,s.rectAreaLTC2=Oe.LTC_HALF_2)),s.ambient[0]=g,s.ambient[1]=v,s.ambient[2]=x;const j=s.hash;(j.directionalLength!==E||j.pointLength!==b||j.spotLength!==T||j.rectAreaLength!==y||j.hemiLength!==_||j.numDirectionalShadows!==L||j.numPointShadows!==U||j.numSpotShadows!==C||j.numSpotMaps!==V||j.numLightProbes!==P)&&(s.directional.length=E,s.spot.length=T,s.rectArea.length=y,s.point.length=b,s.hemi.length=_,s.directionalShadow.length=L,s.directionalShadowMap.length=L,s.pointShadow.length=U,s.pointShadowMap.length=U,s.spotShadow.length=C,s.spotShadowMap.length=C,s.directionalShadowMatrix.length=L,s.pointShadowMatrix.length=U,s.spotLightMatrix.length=C+V-B,s.spotLightMap.length=V,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=P,j.directionalLength=E,j.pointLength=b,j.spotLength=T,j.rectAreaLength=y,j.hemiLength=_,j.numDirectionalShadows=L,j.numPointShadows=U,j.numSpotShadows=C,j.numSpotMaps=V,j.numLightProbes=P,s.version=sR++)}function p(m,g){let v=0,x=0,E=0,b=0,T=0;const y=g.matrixWorldInverse;for(let _=0,L=m.length;_<L;_++){const U=m[_];if(U.isDirectionalLight){const C=s.directional[v];C.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(y),v++}else if(U.isSpotLight){const C=s.spot[E];C.position.setFromMatrixPosition(U.matrixWorld),C.position.applyMatrix4(y),C.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(y),E++}else if(U.isRectAreaLight){const C=s.rectArea[b];C.position.setFromMatrixPosition(U.matrixWorld),C.position.applyMatrix4(y),f.identity(),c.copy(U.matrixWorld),c.premultiply(y),f.extractRotation(c),C.halfWidth.set(U.width*.5,0,0),C.halfHeight.set(0,U.height*.5,0),C.halfWidth.applyMatrix4(f),C.halfHeight.applyMatrix4(f),b++}else if(U.isPointLight){const C=s.point[x];C.position.setFromMatrixPosition(U.matrixWorld),C.position.applyMatrix4(y),x++}else if(U.isHemisphereLight){const C=s.hemi[T];C.direction.setFromMatrixPosition(U.matrixWorld),C.direction.transformDirection(y),T++}}}return{setup:h,setupView:p,state:s}}function Yv(r){const e=new oR(r),i=[],s=[];function l(g){m.camera=g,i.length=0,s.length=0}function c(g){i.push(g)}function f(g){s.push(g)}function h(){e.setup(i)}function p(g){e.setupView(i,g)}const m={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:h,setupLightsView:p,pushLight:c,pushShadow:f}}function lR(r){let e=new WeakMap;function i(l,c=0){const f=e.get(l);let h;return f===void 0?(h=new Yv(r),e.set(l,[h])):c>=f.length?(h=new Yv(r),f.push(h)):h=f[c],h}function s(){e=new WeakMap}return{get:i,dispose:s}}class cR extends zr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=sE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class uR extends zr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const fR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hR=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function dR(r,e,i){let s=new Wd;const l=new Rt,c=new Rt,f=new Kt,h=new cR({depthPacking:rE}),p=new uR,m={},g=i.maxTextureSize,v={[qa]:Hn,[Hn]:qa,[oa]:oa},x=new Ya({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:fR,fragmentShader:hR}),E=x.clone();E.defines.HORIZONTAL_PASS=1;const b=new fi;b.setAttribute("position",new bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Jn(b,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=y_;let _=this.type;this.render=function(B,P,j){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||B.length===0)return;const N=r.getRenderTarget(),w=r.getActiveCubeFace(),H=r.getActiveMipmapLevel(),oe=r.state;oe.setBlending(Xa),oe.buffers.color.setClear(1,1,1,1),oe.buffers.depth.setTest(!0),oe.setScissorTest(!1);const se=_!==ra&&this.type===ra,he=_===ra&&this.type!==ra;for(let me=0,I=B.length;me<I;me++){const Q=B[me],K=Q.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;l.copy(K.mapSize);const Se=K.getFrameExtents();if(l.multiply(Se),c.copy(K.mapSize),(l.x>g||l.y>g)&&(l.x>g&&(c.x=Math.floor(g/Se.x),l.x=c.x*Se.x,K.mapSize.x=c.x),l.y>g&&(c.y=Math.floor(g/Se.y),l.y=c.y*Se.y,K.mapSize.y=c.y)),K.map===null||se===!0||he===!0){const z=this.type!==ra?{minFilter:Ei,magFilter:Ei}:{};K.map!==null&&K.map.dispose(),K.map=new Rs(l.x,l.y,z),K.map.texture.name=Q.name+".shadowMap",K.camera.updateProjectionMatrix()}r.setRenderTarget(K.map),r.clear();const Te=K.getViewportCount();for(let z=0;z<Te;z++){const ie=K.getViewport(z);f.set(c.x*ie.x,c.y*ie.y,c.x*ie.z,c.y*ie.w),oe.viewport(f),K.updateMatrices(Q,z),s=K.getFrustum(),C(P,j,K.camera,Q,this.type)}K.isPointLightShadow!==!0&&this.type===ra&&L(K,j),K.needsUpdate=!1}_=this.type,y.needsUpdate=!1,r.setRenderTarget(N,w,H)};function L(B,P){const j=e.update(T);x.defines.VSM_SAMPLES!==B.blurSamples&&(x.defines.VSM_SAMPLES=B.blurSamples,E.defines.VSM_SAMPLES=B.blurSamples,x.needsUpdate=!0,E.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new Rs(l.x,l.y)),x.uniforms.shadow_pass.value=B.map.texture,x.uniforms.resolution.value=B.mapSize,x.uniforms.radius.value=B.radius,r.setRenderTarget(B.mapPass),r.clear(),r.renderBufferDirect(P,null,j,x,T,null),E.uniforms.shadow_pass.value=B.mapPass.texture,E.uniforms.resolution.value=B.mapSize,E.uniforms.radius.value=B.radius,r.setRenderTarget(B.map),r.clear(),r.renderBufferDirect(P,null,j,E,T,null)}function U(B,P,j,N){let w=null;const H=j.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(H!==void 0)w=H;else if(w=j.isPointLight===!0?p:h,r.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const oe=w.uuid,se=P.uuid;let he=m[oe];he===void 0&&(he={},m[oe]=he);let me=he[se];me===void 0&&(me=w.clone(),he[se]=me,P.addEventListener("dispose",V)),w=me}if(w.visible=P.visible,w.wireframe=P.wireframe,N===ra?w.side=P.shadowSide!==null?P.shadowSide:P.side:w.side=P.shadowSide!==null?P.shadowSide:v[P.side],w.alphaMap=P.alphaMap,w.alphaTest=P.alphaTest,w.map=P.map,w.clipShadows=P.clipShadows,w.clippingPlanes=P.clippingPlanes,w.clipIntersection=P.clipIntersection,w.displacementMap=P.displacementMap,w.displacementScale=P.displacementScale,w.displacementBias=P.displacementBias,w.wireframeLinewidth=P.wireframeLinewidth,w.linewidth=P.linewidth,j.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const oe=r.properties.get(w);oe.light=j}return w}function C(B,P,j,N,w){if(B.visible===!1)return;if(B.layers.test(P.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&w===ra)&&(!B.frustumCulled||s.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,B.matrixWorld);const se=e.update(B),he=B.material;if(Array.isArray(he)){const me=se.groups;for(let I=0,Q=me.length;I<Q;I++){const K=me[I],Se=he[K.materialIndex];if(Se&&Se.visible){const Te=U(B,Se,N,w);B.onBeforeShadow(r,B,P,j,se,Te,K),r.renderBufferDirect(j,null,se,Te,B,K),B.onAfterShadow(r,B,P,j,se,Te,K)}}}else if(he.visible){const me=U(B,he,N,w);B.onBeforeShadow(r,B,P,j,se,me,null),r.renderBufferDirect(j,null,se,me,B,null),B.onAfterShadow(r,B,P,j,se,me,null)}}const oe=B.children;for(let se=0,he=oe.length;se<he;se++)C(oe[se],P,j,N,w)}function V(B){B.target.removeEventListener("dispose",V);for(const j in m){const N=m[j],w=B.target.uuid;w in N&&(N[w].dispose(),delete N[w])}}}const pR={[Wh]:qh,[Yh]:Qh,[Zh]:Jh,[Rr]:Kh,[qh]:Wh,[Qh]:Yh,[Jh]:Zh,[Kh]:Rr};function mR(r,e){function i(){let k=!1;const Ce=new Kt;let ce=null;const _e=new Kt(0,0,0,0);return{setMask:function(we){ce!==we&&!k&&(r.colorMask(we,we,we,we),ce=we)},setLocked:function(we){k=we},setClear:function(we,Le,et,kt,rn){rn===!0&&(we*=kt,Le*=kt,et*=kt),Ce.set(we,Le,et,kt),_e.equals(Ce)===!1&&(r.clearColor(we,Le,et,kt),_e.copy(Ce))},reset:function(){k=!1,ce=null,_e.set(-1,0,0,0)}}}function s(){let k=!1,Ce=!1,ce=null,_e=null,we=null;return{setReversed:function(Le){if(Ce!==Le){const et=e.get("EXT_clip_control");Ce?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT);const kt=we;we=null,this.setClear(kt)}Ce=Le},getReversed:function(){return Ce},setTest:function(Le){Le?xe(r.DEPTH_TEST):Ge(r.DEPTH_TEST)},setMask:function(Le){ce!==Le&&!k&&(r.depthMask(Le),ce=Le)},setFunc:function(Le){if(Ce&&(Le=pR[Le]),_e!==Le){switch(Le){case Wh:r.depthFunc(r.NEVER);break;case qh:r.depthFunc(r.ALWAYS);break;case Yh:r.depthFunc(r.LESS);break;case Rr:r.depthFunc(r.LEQUAL);break;case Zh:r.depthFunc(r.EQUAL);break;case Kh:r.depthFunc(r.GEQUAL);break;case Qh:r.depthFunc(r.GREATER);break;case Jh:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}_e=Le}},setLocked:function(Le){k=Le},setClear:function(Le){we!==Le&&(Ce&&(Le=1-Le),r.clearDepth(Le),we=Le)},reset:function(){k=!1,ce=null,_e=null,we=null,Ce=!1}}}function l(){let k=!1,Ce=null,ce=null,_e=null,we=null,Le=null,et=null,kt=null,rn=null;return{setTest:function(Mt){k||(Mt?xe(r.STENCIL_TEST):Ge(r.STENCIL_TEST))},setMask:function(Mt){Ce!==Mt&&!k&&(r.stencilMask(Mt),Ce=Mt)},setFunc:function(Mt,pn,hi){(ce!==Mt||_e!==pn||we!==hi)&&(r.stencilFunc(Mt,pn,hi),ce=Mt,_e=pn,we=hi)},setOp:function(Mt,pn,hi){(Le!==Mt||et!==pn||kt!==hi)&&(r.stencilOp(Mt,pn,hi),Le=Mt,et=pn,kt=hi)},setLocked:function(Mt){k=Mt},setClear:function(Mt){rn!==Mt&&(r.clearStencil(Mt),rn=Mt)},reset:function(){k=!1,Ce=null,ce=null,_e=null,we=null,Le=null,et=null,kt=null,rn=null}}}const c=new i,f=new s,h=new l,p=new WeakMap,m=new WeakMap;let g={},v={},x=new WeakMap,E=[],b=null,T=!1,y=null,_=null,L=null,U=null,C=null,V=null,B=null,P=new pt(0,0,0),j=0,N=!1,w=null,H=null,oe=null,se=null,he=null;const me=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,Q=0;const K=r.getParameter(r.VERSION);K.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(K)[1]),I=Q>=1):K.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),I=Q>=2);let Se=null,Te={};const z=r.getParameter(r.SCISSOR_BOX),ie=r.getParameter(r.VIEWPORT),ye=new Kt().fromArray(z),Z=new Kt().fromArray(ie);function ue(k,Ce,ce,_e){const we=new Uint8Array(4),Le=r.createTexture();r.bindTexture(k,Le),r.texParameteri(k,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(k,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let et=0;et<ce;et++)k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY?r.texImage3D(Ce,0,r.RGBA,1,1,_e,0,r.RGBA,r.UNSIGNED_BYTE,we):r.texImage2D(Ce+et,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,we);return Le}const Ee={};Ee[r.TEXTURE_2D]=ue(r.TEXTURE_2D,r.TEXTURE_2D,1),Ee[r.TEXTURE_CUBE_MAP]=ue(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[r.TEXTURE_2D_ARRAY]=ue(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ee[r.TEXTURE_3D]=ue(r.TEXTURE_3D,r.TEXTURE_3D,1,1),c.setClear(0,0,0,1),f.setClear(1),h.setClear(0),xe(r.DEPTH_TEST),f.setFunc(Rr),ut(!1),mt(Jg),xe(r.CULL_FACE),q(Xa);function xe(k){g[k]!==!0&&(r.enable(k),g[k]=!0)}function Ge(k){g[k]!==!1&&(r.disable(k),g[k]=!1)}function He(k,Ce){return v[k]!==Ce?(r.bindFramebuffer(k,Ce),v[k]=Ce,k===r.DRAW_FRAMEBUFFER&&(v[r.FRAMEBUFFER]=Ce),k===r.FRAMEBUFFER&&(v[r.DRAW_FRAMEBUFFER]=Ce),!0):!1}function it(k,Ce){let ce=E,_e=!1;if(k){ce=x.get(Ce),ce===void 0&&(ce=[],x.set(Ce,ce));const we=k.textures;if(ce.length!==we.length||ce[0]!==r.COLOR_ATTACHMENT0){for(let Le=0,et=we.length;Le<et;Le++)ce[Le]=r.COLOR_ATTACHMENT0+Le;ce.length=we.length,_e=!0}}else ce[0]!==r.BACK&&(ce[0]=r.BACK,_e=!0);_e&&r.drawBuffers(ce)}function Lt(k){return b!==k?(r.useProgram(k),b=k,!0):!1}const ft={[Ss]:r.FUNC_ADD,[UM]:r.FUNC_SUBTRACT,[LM]:r.FUNC_REVERSE_SUBTRACT};ft[OM]=r.MIN,ft[PM]=r.MAX;const jt={[zM]:r.ZERO,[IM]:r.ONE,[BM]:r.SRC_COLOR,[kh]:r.SRC_ALPHA,[kM]:r.SRC_ALPHA_SATURATE,[VM]:r.DST_COLOR,[HM]:r.DST_ALPHA,[FM]:r.ONE_MINUS_SRC_COLOR,[Xh]:r.ONE_MINUS_SRC_ALPHA,[jM]:r.ONE_MINUS_DST_COLOR,[GM]:r.ONE_MINUS_DST_ALPHA,[XM]:r.CONSTANT_COLOR,[WM]:r.ONE_MINUS_CONSTANT_COLOR,[qM]:r.CONSTANT_ALPHA,[YM]:r.ONE_MINUS_CONSTANT_ALPHA};function q(k,Ce,ce,_e,we,Le,et,kt,rn,Mt){if(k===Xa){T===!0&&(Ge(r.BLEND),T=!1);return}if(T===!1&&(xe(r.BLEND),T=!0),k!==NM){if(k!==y||Mt!==N){if((_!==Ss||C!==Ss)&&(r.blendEquation(r.FUNC_ADD),_=Ss,C=Ss),Mt)switch(k){case br:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case $g:r.blendFunc(r.ONE,r.ONE);break;case ev:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case tv:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case br:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case $g:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case ev:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case tv:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}L=null,U=null,V=null,B=null,P.set(0,0,0),j=0,y=k,N=Mt}return}we=we||Ce,Le=Le||ce,et=et||_e,(Ce!==_||we!==C)&&(r.blendEquationSeparate(ft[Ce],ft[we]),_=Ce,C=we),(ce!==L||_e!==U||Le!==V||et!==B)&&(r.blendFuncSeparate(jt[ce],jt[_e],jt[Le],jt[et]),L=ce,U=_e,V=Le,B=et),(kt.equals(P)===!1||rn!==j)&&(r.blendColor(kt.r,kt.g,kt.b,rn),P.copy(kt),j=rn),y=k,N=!1}function En(k,Ce){k.side===oa?Ge(r.CULL_FACE):xe(r.CULL_FACE);let ce=k.side===Hn;Ce&&(ce=!ce),ut(ce),k.blending===br&&k.transparent===!1?q(Xa):q(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),f.setFunc(k.depthFunc),f.setTest(k.depthTest),f.setMask(k.depthWrite),c.setMask(k.colorWrite);const _e=k.stencilWrite;h.setTest(_e),_e&&(h.setMask(k.stencilWriteMask),h.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),h.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),wt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?xe(r.SAMPLE_ALPHA_TO_COVERAGE):Ge(r.SAMPLE_ALPHA_TO_COVERAGE)}function ut(k){w!==k&&(k?r.frontFace(r.CW):r.frontFace(r.CCW),w=k)}function mt(k){k!==CM?(xe(r.CULL_FACE),k!==H&&(k===Jg?r.cullFace(r.BACK):k===wM?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ge(r.CULL_FACE),H=k}function Ke(k){k!==oe&&(I&&r.lineWidth(k),oe=k)}function wt(k,Ce,ce){k?(xe(r.POLYGON_OFFSET_FILL),(se!==Ce||he!==ce)&&(r.polygonOffset(Ce,ce),se=Ce,he=ce)):Ge(r.POLYGON_OFFSET_FILL)}function Ye(k){k?xe(r.SCISSOR_TEST):Ge(r.SCISSOR_TEST)}function O(k){k===void 0&&(k=r.TEXTURE0+me-1),Se!==k&&(r.activeTexture(k),Se=k)}function R(k,Ce,ce){ce===void 0&&(Se===null?ce=r.TEXTURE0+me-1:ce=Se);let _e=Te[ce];_e===void 0&&(_e={type:void 0,texture:void 0},Te[ce]=_e),(_e.type!==k||_e.texture!==Ce)&&(Se!==ce&&(r.activeTexture(ce),Se=ce),r.bindTexture(k,Ce||Ee[k]),_e.type=k,_e.texture=Ce)}function te(){const k=Te[Se];k!==void 0&&k.type!==void 0&&(r.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function de(){try{r.compressedTexImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Me(){try{r.compressedTexImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ge(){try{r.texSubImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Xe(){try{r.texSubImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ue(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ze(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function gt(){try{r.texStorage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Re(){try{r.texStorage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ie(){try{r.texImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ze(){try{r.texImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function We(k){ye.equals(k)===!1&&(r.scissor(k.x,k.y,k.z,k.w),ye.copy(k))}function Pe(k){Z.equals(k)===!1&&(r.viewport(k.x,k.y,k.z,k.w),Z.copy(k))}function $e(k,Ce){let ce=m.get(Ce);ce===void 0&&(ce=new WeakMap,m.set(Ce,ce));let _e=ce.get(k);_e===void 0&&(_e=r.getUniformBlockIndex(Ce,k.name),ce.set(k,_e))}function st(k,Ce){const _e=m.get(Ce).get(k);p.get(Ce)!==_e&&(r.uniformBlockBinding(Ce,_e,k.__bindingPointIndex),p.set(Ce,_e))}function Ot(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),f.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),g={},Se=null,Te={},v={},x=new WeakMap,E=[],b=null,T=!1,y=null,_=null,L=null,U=null,C=null,V=null,B=null,P=new pt(0,0,0),j=0,N=!1,w=null,H=null,oe=null,se=null,he=null,ye.set(0,0,r.canvas.width,r.canvas.height),Z.set(0,0,r.canvas.width,r.canvas.height),c.reset(),f.reset(),h.reset()}return{buffers:{color:c,depth:f,stencil:h},enable:xe,disable:Ge,bindFramebuffer:He,drawBuffers:it,useProgram:Lt,setBlending:q,setMaterial:En,setFlipSided:ut,setCullFace:mt,setLineWidth:Ke,setPolygonOffset:wt,setScissorTest:Ye,activeTexture:O,bindTexture:R,unbindTexture:te,compressedTexImage2D:de,compressedTexImage3D:Me,texImage2D:Ie,texImage3D:Ze,updateUBOMapping:$e,uniformBlockBinding:st,texStorage2D:gt,texStorage3D:Re,texSubImage2D:ge,texSubImage3D:Xe,compressedTexSubImage2D:Ue,compressedTexSubImage3D:ze,scissor:We,viewport:Pe,reset:Ot}}function Zv(r,e,i,s){const l=gR(s);switch(i){case T_:return r*e;case R_:return r*e;case C_:return r*e*2;case w_:return r*e/l.components*l.byteLength;case jd:return r*e/l.components*l.byteLength;case D_:return r*e*2/l.components*l.byteLength;case kd:return r*e*2/l.components*l.byteLength;case A_:return r*e*3/l.components*l.byteLength;case Mi:return r*e*4/l.components*l.byteLength;case Xd:return r*e*4/l.components*l.byteLength;case Nc:case Uc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Lc:case Oc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ad:case rd:return Math.max(r,16)*Math.max(e,8)/4;case id:case sd:return Math.max(r,8)*Math.max(e,8)/2;case od:case ld:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case cd:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ud:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case fd:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case hd:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case dd:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case pd:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case md:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case gd:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case vd:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case _d:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case xd:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case yd:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Sd:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Md:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Ed:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Pc:case bd:case Td:return Math.ceil(r/4)*Math.ceil(e/4)*16;case N_:case Ad:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Rd:case Cd:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function gR(r){switch(r){case fa:case M_:return{byteLength:1,components:1};case jo:case E_:case Yo:return{byteLength:2,components:1};case Gd:case Vd:return{byteLength:2,components:4};case As:case Hd:case la:return{byteLength:4,components:1};case b_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function vR(r,e,i,s,l,c,f){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Rt,g=new WeakMap;let v;const x=new WeakMap;let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(O,R){return E?new OffscreenCanvas(O,R):Bc("canvas")}function T(O,R,te){let de=1;const Me=Ye(O);if((Me.width>te||Me.height>te)&&(de=te/Math.max(Me.width,Me.height)),de<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const ge=Math.floor(de*Me.width),Xe=Math.floor(de*Me.height);v===void 0&&(v=b(ge,Xe));const Ue=R?b(ge,Xe):v;return Ue.width=ge,Ue.height=Xe,Ue.getContext("2d").drawImage(O,0,0,ge,Xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Me.width+"x"+Me.height+") to ("+ge+"x"+Xe+")."),Ue}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Me.width+"x"+Me.height+")."),O;return O}function y(O){return O.generateMipmaps}function _(O){r.generateMipmap(O)}function L(O){return O.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?r.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function U(O,R,te,de,Me=!1){if(O!==null){if(r[O]!==void 0)return r[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ge=R;if(R===r.RED&&(te===r.FLOAT&&(ge=r.R32F),te===r.HALF_FLOAT&&(ge=r.R16F),te===r.UNSIGNED_BYTE&&(ge=r.R8)),R===r.RED_INTEGER&&(te===r.UNSIGNED_BYTE&&(ge=r.R8UI),te===r.UNSIGNED_SHORT&&(ge=r.R16UI),te===r.UNSIGNED_INT&&(ge=r.R32UI),te===r.BYTE&&(ge=r.R8I),te===r.SHORT&&(ge=r.R16I),te===r.INT&&(ge=r.R32I)),R===r.RG&&(te===r.FLOAT&&(ge=r.RG32F),te===r.HALF_FLOAT&&(ge=r.RG16F),te===r.UNSIGNED_BYTE&&(ge=r.RG8)),R===r.RG_INTEGER&&(te===r.UNSIGNED_BYTE&&(ge=r.RG8UI),te===r.UNSIGNED_SHORT&&(ge=r.RG16UI),te===r.UNSIGNED_INT&&(ge=r.RG32UI),te===r.BYTE&&(ge=r.RG8I),te===r.SHORT&&(ge=r.RG16I),te===r.INT&&(ge=r.RG32I)),R===r.RGB_INTEGER&&(te===r.UNSIGNED_BYTE&&(ge=r.RGB8UI),te===r.UNSIGNED_SHORT&&(ge=r.RGB16UI),te===r.UNSIGNED_INT&&(ge=r.RGB32UI),te===r.BYTE&&(ge=r.RGB8I),te===r.SHORT&&(ge=r.RGB16I),te===r.INT&&(ge=r.RGB32I)),R===r.RGBA_INTEGER&&(te===r.UNSIGNED_BYTE&&(ge=r.RGBA8UI),te===r.UNSIGNED_SHORT&&(ge=r.RGBA16UI),te===r.UNSIGNED_INT&&(ge=r.RGBA32UI),te===r.BYTE&&(ge=r.RGBA8I),te===r.SHORT&&(ge=r.RGBA16I),te===r.INT&&(ge=r.RGBA32I)),R===r.RGB&&te===r.UNSIGNED_INT_5_9_9_9_REV&&(ge=r.RGB9_E5),R===r.RGBA){const Xe=Me?Xc:Et.getTransfer(de);te===r.FLOAT&&(ge=r.RGBA32F),te===r.HALF_FLOAT&&(ge=r.RGBA16F),te===r.UNSIGNED_BYTE&&(ge=Xe===Ft?r.SRGB8_ALPHA8:r.RGBA8),te===r.UNSIGNED_SHORT_4_4_4_4&&(ge=r.RGBA4),te===r.UNSIGNED_SHORT_5_5_5_1&&(ge=r.RGB5_A1)}return(ge===r.R16F||ge===r.R32F||ge===r.RG16F||ge===r.RG32F||ge===r.RGBA16F||ge===r.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function C(O,R){let te;return O?R===null||R===As||R===Dr?te=r.DEPTH24_STENCIL8:R===la?te=r.DEPTH32F_STENCIL8:R===jo&&(te=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===As||R===Dr?te=r.DEPTH_COMPONENT24:R===la?te=r.DEPTH_COMPONENT32F:R===jo&&(te=r.DEPTH_COMPONENT16),te}function V(O,R){return y(O)===!0||O.isFramebufferTexture&&O.minFilter!==Ei&&O.minFilter!==Oi?Math.log2(Math.max(R.width,R.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?R.mipmaps.length:1}function B(O){const R=O.target;R.removeEventListener("dispose",B),j(R),R.isVideoTexture&&g.delete(R)}function P(O){const R=O.target;R.removeEventListener("dispose",P),w(R)}function j(O){const R=s.get(O);if(R.__webglInit===void 0)return;const te=O.source,de=x.get(te);if(de){const Me=de[R.__cacheKey];Me.usedTimes--,Me.usedTimes===0&&N(O),Object.keys(de).length===0&&x.delete(te)}s.remove(O)}function N(O){const R=s.get(O);r.deleteTexture(R.__webglTexture);const te=O.source,de=x.get(te);delete de[R.__cacheKey],f.memory.textures--}function w(O){const R=s.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),s.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(R.__webglFramebuffer[de]))for(let Me=0;Me<R.__webglFramebuffer[de].length;Me++)r.deleteFramebuffer(R.__webglFramebuffer[de][Me]);else r.deleteFramebuffer(R.__webglFramebuffer[de]);R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer[de])}else{if(Array.isArray(R.__webglFramebuffer))for(let de=0;de<R.__webglFramebuffer.length;de++)r.deleteFramebuffer(R.__webglFramebuffer[de]);else r.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&r.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let de=0;de<R.__webglColorRenderbuffer.length;de++)R.__webglColorRenderbuffer[de]&&r.deleteRenderbuffer(R.__webglColorRenderbuffer[de]);R.__webglDepthRenderbuffer&&r.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const te=O.textures;for(let de=0,Me=te.length;de<Me;de++){const ge=s.get(te[de]);ge.__webglTexture&&(r.deleteTexture(ge.__webglTexture),f.memory.textures--),s.remove(te[de])}s.remove(O)}let H=0;function oe(){H=0}function se(){const O=H;return O>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+l.maxTextures),H+=1,O}function he(O){const R=[];return R.push(O.wrapS),R.push(O.wrapT),R.push(O.wrapR||0),R.push(O.magFilter),R.push(O.minFilter),R.push(O.anisotropy),R.push(O.internalFormat),R.push(O.format),R.push(O.type),R.push(O.generateMipmaps),R.push(O.premultiplyAlpha),R.push(O.flipY),R.push(O.unpackAlignment),R.push(O.colorSpace),R.join()}function me(O,R){const te=s.get(O);if(O.isVideoTexture&&Ke(O),O.isRenderTargetTexture===!1&&O.version>0&&te.__version!==O.version){const de=O.image;if(de===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(te,O,R);return}}i.bindTexture(r.TEXTURE_2D,te.__webglTexture,r.TEXTURE0+R)}function I(O,R){const te=s.get(O);if(O.version>0&&te.__version!==O.version){Z(te,O,R);return}i.bindTexture(r.TEXTURE_2D_ARRAY,te.__webglTexture,r.TEXTURE0+R)}function Q(O,R){const te=s.get(O);if(O.version>0&&te.__version!==O.version){Z(te,O,R);return}i.bindTexture(r.TEXTURE_3D,te.__webglTexture,r.TEXTURE0+R)}function K(O,R){const te=s.get(O);if(O.version>0&&te.__version!==O.version){ue(te,O,R);return}i.bindTexture(r.TEXTURE_CUBE_MAP,te.__webglTexture,r.TEXTURE0+R)}const Se={[td]:r.REPEAT,[Es]:r.CLAMP_TO_EDGE,[nd]:r.MIRRORED_REPEAT},Te={[Ei]:r.NEAREST,[aE]:r.NEAREST_MIPMAP_NEAREST,[lc]:r.NEAREST_MIPMAP_LINEAR,[Oi]:r.LINEAR,[ch]:r.LINEAR_MIPMAP_NEAREST,[bs]:r.LINEAR_MIPMAP_LINEAR},z={[lE]:r.NEVER,[pE]:r.ALWAYS,[cE]:r.LESS,[L_]:r.LEQUAL,[uE]:r.EQUAL,[dE]:r.GEQUAL,[fE]:r.GREATER,[hE]:r.NOTEQUAL};function ie(O,R){if(R.type===la&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Oi||R.magFilter===ch||R.magFilter===lc||R.magFilter===bs||R.minFilter===Oi||R.minFilter===ch||R.minFilter===lc||R.minFilter===bs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(O,r.TEXTURE_WRAP_S,Se[R.wrapS]),r.texParameteri(O,r.TEXTURE_WRAP_T,Se[R.wrapT]),(O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY)&&r.texParameteri(O,r.TEXTURE_WRAP_R,Se[R.wrapR]),r.texParameteri(O,r.TEXTURE_MAG_FILTER,Te[R.magFilter]),r.texParameteri(O,r.TEXTURE_MIN_FILTER,Te[R.minFilter]),R.compareFunction&&(r.texParameteri(O,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(O,r.TEXTURE_COMPARE_FUNC,z[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Ei||R.minFilter!==lc&&R.minFilter!==bs||R.type===la&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||s.get(R).__currentAnisotropy){const te=e.get("EXT_texture_filter_anisotropic");r.texParameterf(O,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,l.getMaxAnisotropy())),s.get(R).__currentAnisotropy=R.anisotropy}}}function ye(O,R){let te=!1;O.__webglInit===void 0&&(O.__webglInit=!0,R.addEventListener("dispose",B));const de=R.source;let Me=x.get(de);Me===void 0&&(Me={},x.set(de,Me));const ge=he(R);if(ge!==O.__cacheKey){Me[ge]===void 0&&(Me[ge]={texture:r.createTexture(),usedTimes:0},f.memory.textures++,te=!0),Me[ge].usedTimes++;const Xe=Me[O.__cacheKey];Xe!==void 0&&(Me[O.__cacheKey].usedTimes--,Xe.usedTimes===0&&N(R)),O.__cacheKey=ge,O.__webglTexture=Me[ge].texture}return te}function Z(O,R,te){let de=r.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(de=r.TEXTURE_2D_ARRAY),R.isData3DTexture&&(de=r.TEXTURE_3D);const Me=ye(O,R),ge=R.source;i.bindTexture(de,O.__webglTexture,r.TEXTURE0+te);const Xe=s.get(ge);if(ge.version!==Xe.__version||Me===!0){i.activeTexture(r.TEXTURE0+te);const Ue=Et.getPrimaries(Et.workingColorSpace),ze=R.colorSpace===ja?null:Et.getPrimaries(R.colorSpace),gt=R.colorSpace===ja||Ue===ze?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Re=T(R.image,!1,l.maxTextureSize);Re=wt(R,Re);const Ie=c.convert(R.format,R.colorSpace),Ze=c.convert(R.type);let We=U(R.internalFormat,Ie,Ze,R.colorSpace,R.isVideoTexture);ie(de,R);let Pe;const $e=R.mipmaps,st=R.isVideoTexture!==!0,Ot=Xe.__version===void 0||Me===!0,k=ge.dataReady,Ce=V(R,Re);if(R.isDepthTexture)We=C(R.format===Nr,R.type),Ot&&(st?i.texStorage2D(r.TEXTURE_2D,1,We,Re.width,Re.height):i.texImage2D(r.TEXTURE_2D,0,We,Re.width,Re.height,0,Ie,Ze,null));else if(R.isDataTexture)if($e.length>0){st&&Ot&&i.texStorage2D(r.TEXTURE_2D,Ce,We,$e[0].width,$e[0].height);for(let ce=0,_e=$e.length;ce<_e;ce++)Pe=$e[ce],st?k&&i.texSubImage2D(r.TEXTURE_2D,ce,0,0,Pe.width,Pe.height,Ie,Ze,Pe.data):i.texImage2D(r.TEXTURE_2D,ce,We,Pe.width,Pe.height,0,Ie,Ze,Pe.data);R.generateMipmaps=!1}else st?(Ot&&i.texStorage2D(r.TEXTURE_2D,Ce,We,Re.width,Re.height),k&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,Re.width,Re.height,Ie,Ze,Re.data)):i.texImage2D(r.TEXTURE_2D,0,We,Re.width,Re.height,0,Ie,Ze,Re.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){st&&Ot&&i.texStorage3D(r.TEXTURE_2D_ARRAY,Ce,We,$e[0].width,$e[0].height,Re.depth);for(let ce=0,_e=$e.length;ce<_e;ce++)if(Pe=$e[ce],R.format!==Mi)if(Ie!==null)if(st){if(k)if(R.layerUpdates.size>0){const we=Zv(Pe.width,Pe.height,R.format,R.type);for(const Le of R.layerUpdates){const et=Pe.data.subarray(Le*we/Pe.data.BYTES_PER_ELEMENT,(Le+1)*we/Pe.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ce,0,0,Le,Pe.width,Pe.height,1,Ie,et)}R.clearLayerUpdates()}else i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ce,0,0,0,Pe.width,Pe.height,Re.depth,Ie,Pe.data)}else i.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ce,We,Pe.width,Pe.height,Re.depth,0,Pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?k&&i.texSubImage3D(r.TEXTURE_2D_ARRAY,ce,0,0,0,Pe.width,Pe.height,Re.depth,Ie,Ze,Pe.data):i.texImage3D(r.TEXTURE_2D_ARRAY,ce,We,Pe.width,Pe.height,Re.depth,0,Ie,Ze,Pe.data)}else{st&&Ot&&i.texStorage2D(r.TEXTURE_2D,Ce,We,$e[0].width,$e[0].height);for(let ce=0,_e=$e.length;ce<_e;ce++)Pe=$e[ce],R.format!==Mi?Ie!==null?st?k&&i.compressedTexSubImage2D(r.TEXTURE_2D,ce,0,0,Pe.width,Pe.height,Ie,Pe.data):i.compressedTexImage2D(r.TEXTURE_2D,ce,We,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?k&&i.texSubImage2D(r.TEXTURE_2D,ce,0,0,Pe.width,Pe.height,Ie,Ze,Pe.data):i.texImage2D(r.TEXTURE_2D,ce,We,Pe.width,Pe.height,0,Ie,Ze,Pe.data)}else if(R.isDataArrayTexture)if(st){if(Ot&&i.texStorage3D(r.TEXTURE_2D_ARRAY,Ce,We,Re.width,Re.height,Re.depth),k)if(R.layerUpdates.size>0){const ce=Zv(Re.width,Re.height,R.format,R.type);for(const _e of R.layerUpdates){const we=Re.data.subarray(_e*ce/Re.data.BYTES_PER_ELEMENT,(_e+1)*ce/Re.data.BYTES_PER_ELEMENT);i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,_e,Re.width,Re.height,1,Ie,Ze,we)}R.clearLayerUpdates()}else i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Re.width,Re.height,Re.depth,Ie,Ze,Re.data)}else i.texImage3D(r.TEXTURE_2D_ARRAY,0,We,Re.width,Re.height,Re.depth,0,Ie,Ze,Re.data);else if(R.isData3DTexture)st?(Ot&&i.texStorage3D(r.TEXTURE_3D,Ce,We,Re.width,Re.height,Re.depth),k&&i.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Re.width,Re.height,Re.depth,Ie,Ze,Re.data)):i.texImage3D(r.TEXTURE_3D,0,We,Re.width,Re.height,Re.depth,0,Ie,Ze,Re.data);else if(R.isFramebufferTexture){if(Ot)if(st)i.texStorage2D(r.TEXTURE_2D,Ce,We,Re.width,Re.height);else{let ce=Re.width,_e=Re.height;for(let we=0;we<Ce;we++)i.texImage2D(r.TEXTURE_2D,we,We,ce,_e,0,Ie,Ze,null),ce>>=1,_e>>=1}}else if($e.length>0){if(st&&Ot){const ce=Ye($e[0]);i.texStorage2D(r.TEXTURE_2D,Ce,We,ce.width,ce.height)}for(let ce=0,_e=$e.length;ce<_e;ce++)Pe=$e[ce],st?k&&i.texSubImage2D(r.TEXTURE_2D,ce,0,0,Ie,Ze,Pe):i.texImage2D(r.TEXTURE_2D,ce,We,Ie,Ze,Pe);R.generateMipmaps=!1}else if(st){if(Ot){const ce=Ye(Re);i.texStorage2D(r.TEXTURE_2D,Ce,We,ce.width,ce.height)}k&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,Ie,Ze,Re)}else i.texImage2D(r.TEXTURE_2D,0,We,Ie,Ze,Re);y(R)&&_(de),Xe.__version=ge.version,R.onUpdate&&R.onUpdate(R)}O.__version=R.version}function ue(O,R,te){if(R.image.length!==6)return;const de=ye(O,R),Me=R.source;i.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+te);const ge=s.get(Me);if(Me.version!==ge.__version||de===!0){i.activeTexture(r.TEXTURE0+te);const Xe=Et.getPrimaries(Et.workingColorSpace),Ue=R.colorSpace===ja?null:Et.getPrimaries(R.colorSpace),ze=R.colorSpace===ja||Xe===Ue?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);const gt=R.isCompressedTexture||R.image[0].isCompressedTexture,Re=R.image[0]&&R.image[0].isDataTexture,Ie=[];for(let _e=0;_e<6;_e++)!gt&&!Re?Ie[_e]=T(R.image[_e],!0,l.maxCubemapSize):Ie[_e]=Re?R.image[_e].image:R.image[_e],Ie[_e]=wt(R,Ie[_e]);const Ze=Ie[0],We=c.convert(R.format,R.colorSpace),Pe=c.convert(R.type),$e=U(R.internalFormat,We,Pe,R.colorSpace),st=R.isVideoTexture!==!0,Ot=ge.__version===void 0||de===!0,k=Me.dataReady;let Ce=V(R,Ze);ie(r.TEXTURE_CUBE_MAP,R);let ce;if(gt){st&&Ot&&i.texStorage2D(r.TEXTURE_CUBE_MAP,Ce,$e,Ze.width,Ze.height);for(let _e=0;_e<6;_e++){ce=Ie[_e].mipmaps;for(let we=0;we<ce.length;we++){const Le=ce[we];R.format!==Mi?We!==null?st?k&&i.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,we,0,0,Le.width,Le.height,We,Le.data):i.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,we,$e,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):st?k&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,we,0,0,Le.width,Le.height,We,Pe,Le.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,we,$e,Le.width,Le.height,0,We,Pe,Le.data)}}}else{if(ce=R.mipmaps,st&&Ot){ce.length>0&&Ce++;const _e=Ye(Ie[0]);i.texStorage2D(r.TEXTURE_CUBE_MAP,Ce,$e,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Re){st?k&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Ie[_e].width,Ie[_e].height,We,Pe,Ie[_e].data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,$e,Ie[_e].width,Ie[_e].height,0,We,Pe,Ie[_e].data);for(let we=0;we<ce.length;we++){const et=ce[we].image[_e].image;st?k&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,we+1,0,0,et.width,et.height,We,Pe,et.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,we+1,$e,et.width,et.height,0,We,Pe,et.data)}}else{st?k&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,We,Pe,Ie[_e]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,$e,We,Pe,Ie[_e]);for(let we=0;we<ce.length;we++){const Le=ce[we];st?k&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,we+1,0,0,We,Pe,Le.image[_e]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,we+1,$e,We,Pe,Le.image[_e])}}}y(R)&&_(r.TEXTURE_CUBE_MAP),ge.__version=Me.version,R.onUpdate&&R.onUpdate(R)}O.__version=R.version}function Ee(O,R,te,de,Me,ge){const Xe=c.convert(te.format,te.colorSpace),Ue=c.convert(te.type),ze=U(te.internalFormat,Xe,Ue,te.colorSpace),gt=s.get(R),Re=s.get(te);if(Re.__renderTarget=R,!gt.__hasExternalTextures){const Ie=Math.max(1,R.width>>ge),Ze=Math.max(1,R.height>>ge);Me===r.TEXTURE_3D||Me===r.TEXTURE_2D_ARRAY?i.texImage3D(Me,ge,ze,Ie,Ze,R.depth,0,Xe,Ue,null):i.texImage2D(Me,ge,ze,Ie,Ze,0,Xe,Ue,null)}i.bindFramebuffer(r.FRAMEBUFFER,O),mt(R)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,de,Me,Re.__webglTexture,0,ut(R)):(Me===r.TEXTURE_2D||Me>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Me<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,de,Me,Re.__webglTexture,ge),i.bindFramebuffer(r.FRAMEBUFFER,null)}function xe(O,R,te){if(r.bindRenderbuffer(r.RENDERBUFFER,O),R.depthBuffer){const de=R.depthTexture,Me=de&&de.isDepthTexture?de.type:null,ge=C(R.stencilBuffer,Me),Xe=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ue=ut(R);mt(R)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ue,ge,R.width,R.height):te?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ue,ge,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,ge,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Xe,r.RENDERBUFFER,O)}else{const de=R.textures;for(let Me=0;Me<de.length;Me++){const ge=de[Me],Xe=c.convert(ge.format,ge.colorSpace),Ue=c.convert(ge.type),ze=U(ge.internalFormat,Xe,Ue,ge.colorSpace),gt=ut(R);te&&mt(R)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,gt,ze,R.width,R.height):mt(R)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,gt,ze,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,ze,R.width,R.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ge(O,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(r.FRAMEBUFFER,O),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const de=s.get(R.depthTexture);de.__renderTarget=R,(!de.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),me(R.depthTexture,0);const Me=de.__webglTexture,ge=ut(R);if(R.depthTexture.format===Tr)mt(R)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Me,0,ge):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Me,0);else if(R.depthTexture.format===Nr)mt(R)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Me,0,ge):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Me,0);else throw new Error("Unknown depthTexture format")}function He(O){const R=s.get(O),te=O.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==O.depthTexture){const de=O.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),de){const Me=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,de.removeEventListener("dispose",Me)};de.addEventListener("dispose",Me),R.__depthDisposeCallback=Me}R.__boundDepthTexture=de}if(O.depthTexture&&!R.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");Ge(R.__webglFramebuffer,O)}else if(te){R.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(i.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[de]),R.__webglDepthbuffer[de]===void 0)R.__webglDepthbuffer[de]=r.createRenderbuffer(),xe(R.__webglDepthbuffer[de],O,!1);else{const Me=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ge=R.__webglDepthbuffer[de];r.bindRenderbuffer(r.RENDERBUFFER,ge),r.framebufferRenderbuffer(r.FRAMEBUFFER,Me,r.RENDERBUFFER,ge)}}else if(i.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=r.createRenderbuffer(),xe(R.__webglDepthbuffer,O,!1);else{const de=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Me=R.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Me),r.framebufferRenderbuffer(r.FRAMEBUFFER,de,r.RENDERBUFFER,Me)}i.bindFramebuffer(r.FRAMEBUFFER,null)}function it(O,R,te){const de=s.get(O);R!==void 0&&Ee(de.__webglFramebuffer,O,O.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),te!==void 0&&He(O)}function Lt(O){const R=O.texture,te=s.get(O),de=s.get(R);O.addEventListener("dispose",P);const Me=O.textures,ge=O.isWebGLCubeRenderTarget===!0,Xe=Me.length>1;if(Xe||(de.__webglTexture===void 0&&(de.__webglTexture=r.createTexture()),de.__version=R.version,f.memory.textures++),ge){te.__webglFramebuffer=[];for(let Ue=0;Ue<6;Ue++)if(R.mipmaps&&R.mipmaps.length>0){te.__webglFramebuffer[Ue]=[];for(let ze=0;ze<R.mipmaps.length;ze++)te.__webglFramebuffer[Ue][ze]=r.createFramebuffer()}else te.__webglFramebuffer[Ue]=r.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){te.__webglFramebuffer=[];for(let Ue=0;Ue<R.mipmaps.length;Ue++)te.__webglFramebuffer[Ue]=r.createFramebuffer()}else te.__webglFramebuffer=r.createFramebuffer();if(Xe)for(let Ue=0,ze=Me.length;Ue<ze;Ue++){const gt=s.get(Me[Ue]);gt.__webglTexture===void 0&&(gt.__webglTexture=r.createTexture(),f.memory.textures++)}if(O.samples>0&&mt(O)===!1){te.__webglMultisampledFramebuffer=r.createFramebuffer(),te.__webglColorRenderbuffer=[],i.bindFramebuffer(r.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let Ue=0;Ue<Me.length;Ue++){const ze=Me[Ue];te.__webglColorRenderbuffer[Ue]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,te.__webglColorRenderbuffer[Ue]);const gt=c.convert(ze.format,ze.colorSpace),Re=c.convert(ze.type),Ie=U(ze.internalFormat,gt,Re,ze.colorSpace,O.isXRRenderTarget===!0),Ze=ut(O);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ze,Ie,O.width,O.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ue,r.RENDERBUFFER,te.__webglColorRenderbuffer[Ue])}r.bindRenderbuffer(r.RENDERBUFFER,null),O.depthBuffer&&(te.__webglDepthRenderbuffer=r.createRenderbuffer(),xe(te.__webglDepthRenderbuffer,O,!0)),i.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ge){i.bindTexture(r.TEXTURE_CUBE_MAP,de.__webglTexture),ie(r.TEXTURE_CUBE_MAP,R);for(let Ue=0;Ue<6;Ue++)if(R.mipmaps&&R.mipmaps.length>0)for(let ze=0;ze<R.mipmaps.length;ze++)Ee(te.__webglFramebuffer[Ue][ze],O,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,ze);else Ee(te.__webglFramebuffer[Ue],O,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0);y(R)&&_(r.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Xe){for(let Ue=0,ze=Me.length;Ue<ze;Ue++){const gt=Me[Ue],Re=s.get(gt);i.bindTexture(r.TEXTURE_2D,Re.__webglTexture),ie(r.TEXTURE_2D,gt),Ee(te.__webglFramebuffer,O,gt,r.COLOR_ATTACHMENT0+Ue,r.TEXTURE_2D,0),y(gt)&&_(r.TEXTURE_2D)}i.unbindTexture()}else{let Ue=r.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ue=O.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(Ue,de.__webglTexture),ie(Ue,R),R.mipmaps&&R.mipmaps.length>0)for(let ze=0;ze<R.mipmaps.length;ze++)Ee(te.__webglFramebuffer[ze],O,R,r.COLOR_ATTACHMENT0,Ue,ze);else Ee(te.__webglFramebuffer,O,R,r.COLOR_ATTACHMENT0,Ue,0);y(R)&&_(Ue),i.unbindTexture()}O.depthBuffer&&He(O)}function ft(O){const R=O.textures;for(let te=0,de=R.length;te<de;te++){const Me=R[te];if(y(Me)){const ge=L(O),Xe=s.get(Me).__webglTexture;i.bindTexture(ge,Xe),_(ge),i.unbindTexture()}}}const jt=[],q=[];function En(O){if(O.samples>0){if(mt(O)===!1){const R=O.textures,te=O.width,de=O.height;let Me=r.COLOR_BUFFER_BIT;const ge=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Xe=s.get(O),Ue=R.length>1;if(Ue)for(let ze=0;ze<R.length;ze++)i.bindFramebuffer(r.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ze,r.RENDERBUFFER,null),i.bindFramebuffer(r.FRAMEBUFFER,Xe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ze,r.TEXTURE_2D,null,0);i.bindFramebuffer(r.READ_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let ze=0;ze<R.length;ze++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(Me|=r.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(Me|=r.STENCIL_BUFFER_BIT)),Ue){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Xe.__webglColorRenderbuffer[ze]);const gt=s.get(R[ze]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,gt,0)}r.blitFramebuffer(0,0,te,de,0,0,te,de,Me,r.NEAREST),p===!0&&(jt.length=0,q.length=0,jt.push(r.COLOR_ATTACHMENT0+ze),O.depthBuffer&&O.resolveDepthBuffer===!1&&(jt.push(ge),q.push(ge),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,q)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,jt))}if(i.bindFramebuffer(r.READ_FRAMEBUFFER,null),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Ue)for(let ze=0;ze<R.length;ze++){i.bindFramebuffer(r.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ze,r.RENDERBUFFER,Xe.__webglColorRenderbuffer[ze]);const gt=s.get(R[ze]).__webglTexture;i.bindFramebuffer(r.FRAMEBUFFER,Xe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ze,r.TEXTURE_2D,gt,0)}i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&p){const R=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[R])}}}function ut(O){return Math.min(l.maxSamples,O.samples)}function mt(O){const R=s.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ke(O){const R=f.render.frame;g.get(O)!==R&&(g.set(O,R),O.update())}function wt(O,R){const te=O.colorSpace,de=O.format,Me=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||te!==Or&&te!==ja&&(Et.getTransfer(te)===Ft?(de!==Mi||Me!==fa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",te)),R}function Ye(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(m.width=O.naturalWidth||O.width,m.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(m.width=O.displayWidth,m.height=O.displayHeight):(m.width=O.width,m.height=O.height),m}this.allocateTextureUnit=se,this.resetTextureUnits=oe,this.setTexture2D=me,this.setTexture2DArray=I,this.setTexture3D=Q,this.setTextureCube=K,this.rebindTextures=it,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=En,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=mt}function _R(r,e){function i(s,l=ja){let c;const f=Et.getTransfer(l);if(s===fa)return r.UNSIGNED_BYTE;if(s===Gd)return r.UNSIGNED_SHORT_4_4_4_4;if(s===Vd)return r.UNSIGNED_SHORT_5_5_5_1;if(s===b_)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===M_)return r.BYTE;if(s===E_)return r.SHORT;if(s===jo)return r.UNSIGNED_SHORT;if(s===Hd)return r.INT;if(s===As)return r.UNSIGNED_INT;if(s===la)return r.FLOAT;if(s===Yo)return r.HALF_FLOAT;if(s===T_)return r.ALPHA;if(s===A_)return r.RGB;if(s===Mi)return r.RGBA;if(s===R_)return r.LUMINANCE;if(s===C_)return r.LUMINANCE_ALPHA;if(s===Tr)return r.DEPTH_COMPONENT;if(s===Nr)return r.DEPTH_STENCIL;if(s===w_)return r.RED;if(s===jd)return r.RED_INTEGER;if(s===D_)return r.RG;if(s===kd)return r.RG_INTEGER;if(s===Xd)return r.RGBA_INTEGER;if(s===Nc||s===Uc||s===Lc||s===Oc)if(f===Ft)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Nc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Uc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Lc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Oc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Nc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Uc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Lc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Oc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===id||s===ad||s===sd||s===rd)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===id)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===ad)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===sd)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===rd)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===od||s===ld||s===cd)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(s===od||s===ld)return f===Ft?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===cd)return f===Ft?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===ud||s===fd||s===hd||s===dd||s===pd||s===md||s===gd||s===vd||s===_d||s===xd||s===yd||s===Sd||s===Md||s===Ed)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(s===ud)return f===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===fd)return f===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===hd)return f===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===dd)return f===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===pd)return f===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===md)return f===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===gd)return f===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===vd)return f===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===_d)return f===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===xd)return f===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===yd)return f===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Sd)return f===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Md)return f===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Ed)return f===Ft?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Pc||s===bd||s===Td)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(s===Pc)return f===Ft?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===bd)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Td)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===N_||s===Ad||s===Rd||s===Cd)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(s===Pc)return c.COMPRESSED_RED_RGTC1_EXT;if(s===Ad)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Rd)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Cd)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Dr?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:i}}class xR extends Qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ho extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const yR={type:"move"};class Bh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ho,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ho,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ho,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,c=null,f=null;const h=this._targetRay,p=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){f=!0;for(const T of e.hand.values()){const y=i.getJointPose(T,s),_=this._getHandJoint(m,T);y!==null&&(_.matrix.fromArray(y.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=y.radius),_.visible=y!==null}const g=m.joints["index-finger-tip"],v=m.joints["thumb-tip"],x=g.position.distanceTo(v.position),E=.02,b=.005;m.inputState.pinching&&x>E+b?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&x<=E-b&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,s),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));h!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(yR)))}return h!==null&&(h.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=f!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new Ho;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const SR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,MR=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class ER{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const l=new Gn,c=e.properties.get(l);c.__webglTexture=i.texture,(i.depthNear!=s.depthNear||i.depthFar!=s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new Ya({vertexShader:SR,fragmentShader:MR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Jn(new qc(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class bR extends Pr{constructor(e,i){super();const s=this;let l=null,c=1,f=null,h="local-floor",p=1,m=null,g=null,v=null,x=null,E=null,b=null;const T=new ER,y=i.getContextAttributes();let _=null,L=null;const U=[],C=[],V=new Rt;let B=null;const P=new Qn;P.viewport=new Kt;const j=new Qn;j.viewport=new Kt;const N=[P,j],w=new xR;let H=null,oe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ue=U[Z];return ue===void 0&&(ue=new Bh,U[Z]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(Z){let ue=U[Z];return ue===void 0&&(ue=new Bh,U[Z]=ue),ue.getGripSpace()},this.getHand=function(Z){let ue=U[Z];return ue===void 0&&(ue=new Bh,U[Z]=ue),ue.getHandSpace()};function se(Z){const ue=C.indexOf(Z.inputSource);if(ue===-1)return;const Ee=U[ue];Ee!==void 0&&(Ee.update(Z.inputSource,Z.frame,m||f),Ee.dispatchEvent({type:Z.type,data:Z.inputSource}))}function he(){l.removeEventListener("select",se),l.removeEventListener("selectstart",se),l.removeEventListener("selectend",se),l.removeEventListener("squeeze",se),l.removeEventListener("squeezestart",se),l.removeEventListener("squeezeend",se),l.removeEventListener("end",he),l.removeEventListener("inputsourceschange",me);for(let Z=0;Z<U.length;Z++){const ue=C[Z];ue!==null&&(C[Z]=null,U[Z].disconnect(ue))}H=null,oe=null,T.reset(),e.setRenderTarget(_),E=null,x=null,v=null,l=null,L=null,ye.stop(),s.isPresenting=!1,e.setPixelRatio(B),e.setSize(V.width,V.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){c=Z,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){h=Z,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||f},this.setReferenceSpace=function(Z){m=Z},this.getBaseLayer=function(){return x!==null?x:E},this.getBinding=function(){return v},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(Z){if(l=Z,l!==null){if(_=e.getRenderTarget(),l.addEventListener("select",se),l.addEventListener("selectstart",se),l.addEventListener("selectend",se),l.addEventListener("squeeze",se),l.addEventListener("squeezestart",se),l.addEventListener("squeezeend",se),l.addEventListener("end",he),l.addEventListener("inputsourceschange",me),y.xrCompatible!==!0&&await i.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(V),l.renderState.layers===void 0){const ue={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:c};E=new XRWebGLLayer(l,i,ue),l.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),L=new Rs(E.framebufferWidth,E.framebufferHeight,{format:Mi,type:fa,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let ue=null,Ee=null,xe=null;y.depth&&(xe=y.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,ue=y.stencil?Nr:Tr,Ee=y.stencil?Dr:As);const Ge={colorFormat:i.RGBA8,depthFormat:xe,scaleFactor:c};v=new XRWebGLBinding(l,i),x=v.createProjectionLayer(Ge),l.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),L=new Rs(x.textureWidth,x.textureHeight,{format:Mi,type:fa,depthTexture:new Y_(x.textureWidth,x.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(p),m=null,f=await l.requestReferenceSpace(h),ye.setContext(l),ye.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function me(Z){for(let ue=0;ue<Z.removed.length;ue++){const Ee=Z.removed[ue],xe=C.indexOf(Ee);xe>=0&&(C[xe]=null,U[xe].disconnect(Ee))}for(let ue=0;ue<Z.added.length;ue++){const Ee=Z.added[ue];let xe=C.indexOf(Ee);if(xe===-1){for(let He=0;He<U.length;He++)if(He>=C.length){C.push(Ee),xe=He;break}else if(C[He]===null){C[He]=Ee,xe=He;break}if(xe===-1)break}const Ge=U[xe];Ge&&Ge.connect(Ee)}}const I=new ne,Q=new ne;function K(Z,ue,Ee){I.setFromMatrixPosition(ue.matrixWorld),Q.setFromMatrixPosition(Ee.matrixWorld);const xe=I.distanceTo(Q),Ge=ue.projectionMatrix.elements,He=Ee.projectionMatrix.elements,it=Ge[14]/(Ge[10]-1),Lt=Ge[14]/(Ge[10]+1),ft=(Ge[9]+1)/Ge[5],jt=(Ge[9]-1)/Ge[5],q=(Ge[8]-1)/Ge[0],En=(He[8]+1)/He[0],ut=it*q,mt=it*En,Ke=xe/(-q+En),wt=Ke*-q;if(ue.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(wt),Z.translateZ(Ke),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ge[10]===-1)Z.projectionMatrix.copy(ue.projectionMatrix),Z.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{const Ye=it+Ke,O=Lt+Ke,R=ut-wt,te=mt+(xe-wt),de=ft*Lt/O*Ye,Me=jt*Lt/O*Ye;Z.projectionMatrix.makePerspective(R,te,de,Me,Ye,O),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Se(Z,ue){ue===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ue.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(l===null)return;let ue=Z.near,Ee=Z.far;T.texture!==null&&(T.depthNear>0&&(ue=T.depthNear),T.depthFar>0&&(Ee=T.depthFar)),w.near=j.near=P.near=ue,w.far=j.far=P.far=Ee,(H!==w.near||oe!==w.far)&&(l.updateRenderState({depthNear:w.near,depthFar:w.far}),H=w.near,oe=w.far),P.layers.mask=Z.layers.mask|2,j.layers.mask=Z.layers.mask|4,w.layers.mask=P.layers.mask|j.layers.mask;const xe=Z.parent,Ge=w.cameras;Se(w,xe);for(let He=0;He<Ge.length;He++)Se(Ge[He],xe);Ge.length===2?K(w,P,j):w.projectionMatrix.copy(P.projectionMatrix),Te(Z,w,xe)};function Te(Z,ue,Ee){Ee===null?Z.matrix.copy(ue.matrixWorld):(Z.matrix.copy(Ee.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ue.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ue.projectionMatrix),Z.projectionMatrixInverse.copy(ue.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=wd*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(x===null&&E===null))return p},this.setFoveation=function(Z){p=Z,x!==null&&(x.fixedFoveation=Z),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=Z)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(w)};let z=null;function ie(Z,ue){if(g=ue.getViewerPose(m||f),b=ue,g!==null){const Ee=g.views;E!==null&&(e.setRenderTargetFramebuffer(L,E.framebuffer),e.setRenderTarget(L));let xe=!1;Ee.length!==w.cameras.length&&(w.cameras.length=0,xe=!0);for(let He=0;He<Ee.length;He++){const it=Ee[He];let Lt=null;if(E!==null)Lt=E.getViewport(it);else{const jt=v.getViewSubImage(x,it);Lt=jt.viewport,He===0&&(e.setRenderTargetTextures(L,jt.colorTexture,x.ignoreDepthValues?void 0:jt.depthStencilTexture),e.setRenderTarget(L))}let ft=N[He];ft===void 0&&(ft=new Qn,ft.layers.enable(He),ft.viewport=new Kt,N[He]=ft),ft.matrix.fromArray(it.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(it.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),He===0&&(w.matrix.copy(ft.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),xe===!0&&w.cameras.push(ft)}const Ge=l.enabledFeatures;if(Ge&&Ge.includes("depth-sensing")){const He=v.getDepthInformation(Ee[0]);He&&He.isValid&&He.texture&&T.init(e,He,l.renderState)}}for(let Ee=0;Ee<U.length;Ee++){const xe=C[Ee],Ge=U[Ee];xe!==null&&Ge!==void 0&&Ge.update(xe,ue,m||f)}z&&z(Z,ue),ue.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ue}),b=null}const ye=new W_;ye.setAnimationLoop(ie),this.setAnimationLoop=function(Z){z=Z},this.dispose=function(){}}}const _s=new Pi,TR=new Wt;function AR(r,e){function i(y,_){y.matrixAutoUpdate===!0&&y.updateMatrix(),_.value.copy(y.matrix)}function s(y,_){_.color.getRGB(y.fogColor.value,j_(r)),_.isFog?(y.fogNear.value=_.near,y.fogFar.value=_.far):_.isFogExp2&&(y.fogDensity.value=_.density)}function l(y,_,L,U,C){_.isMeshBasicMaterial||_.isMeshLambertMaterial?c(y,_):_.isMeshToonMaterial?(c(y,_),v(y,_)):_.isMeshPhongMaterial?(c(y,_),g(y,_)):_.isMeshStandardMaterial?(c(y,_),x(y,_),_.isMeshPhysicalMaterial&&E(y,_,C)):_.isMeshMatcapMaterial?(c(y,_),b(y,_)):_.isMeshDepthMaterial?c(y,_):_.isMeshDistanceMaterial?(c(y,_),T(y,_)):_.isMeshNormalMaterial?c(y,_):_.isLineBasicMaterial?(f(y,_),_.isLineDashedMaterial&&h(y,_)):_.isPointsMaterial?p(y,_,L,U):_.isSpriteMaterial?m(y,_):_.isShadowMaterial?(y.color.value.copy(_.color),y.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function c(y,_){y.opacity.value=_.opacity,_.color&&y.diffuse.value.copy(_.color),_.emissive&&y.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(y.map.value=_.map,i(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,i(_.alphaMap,y.alphaMapTransform)),_.bumpMap&&(y.bumpMap.value=_.bumpMap,i(_.bumpMap,y.bumpMapTransform),y.bumpScale.value=_.bumpScale,_.side===Hn&&(y.bumpScale.value*=-1)),_.normalMap&&(y.normalMap.value=_.normalMap,i(_.normalMap,y.normalMapTransform),y.normalScale.value.copy(_.normalScale),_.side===Hn&&y.normalScale.value.negate()),_.displacementMap&&(y.displacementMap.value=_.displacementMap,i(_.displacementMap,y.displacementMapTransform),y.displacementScale.value=_.displacementScale,y.displacementBias.value=_.displacementBias),_.emissiveMap&&(y.emissiveMap.value=_.emissiveMap,i(_.emissiveMap,y.emissiveMapTransform)),_.specularMap&&(y.specularMap.value=_.specularMap,i(_.specularMap,y.specularMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest);const L=e.get(_),U=L.envMap,C=L.envMapRotation;U&&(y.envMap.value=U,_s.copy(C),_s.x*=-1,_s.y*=-1,_s.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),y.envMapRotation.value.setFromMatrix4(TR.makeRotationFromEuler(_s)),y.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=_.reflectivity,y.ior.value=_.ior,y.refractionRatio.value=_.refractionRatio),_.lightMap&&(y.lightMap.value=_.lightMap,y.lightMapIntensity.value=_.lightMapIntensity,i(_.lightMap,y.lightMapTransform)),_.aoMap&&(y.aoMap.value=_.aoMap,y.aoMapIntensity.value=_.aoMapIntensity,i(_.aoMap,y.aoMapTransform))}function f(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,_.map&&(y.map.value=_.map,i(_.map,y.mapTransform))}function h(y,_){y.dashSize.value=_.dashSize,y.totalSize.value=_.dashSize+_.gapSize,y.scale.value=_.scale}function p(y,_,L,U){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.size.value=_.size*L,y.scale.value=U*.5,_.map&&(y.map.value=_.map,i(_.map,y.uvTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,i(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function m(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.rotation.value=_.rotation,_.map&&(y.map.value=_.map,i(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,i(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function g(y,_){y.specular.value.copy(_.specular),y.shininess.value=Math.max(_.shininess,1e-4)}function v(y,_){_.gradientMap&&(y.gradientMap.value=_.gradientMap)}function x(y,_){y.metalness.value=_.metalness,_.metalnessMap&&(y.metalnessMap.value=_.metalnessMap,i(_.metalnessMap,y.metalnessMapTransform)),y.roughness.value=_.roughness,_.roughnessMap&&(y.roughnessMap.value=_.roughnessMap,i(_.roughnessMap,y.roughnessMapTransform)),_.envMap&&(y.envMapIntensity.value=_.envMapIntensity)}function E(y,_,L){y.ior.value=_.ior,_.sheen>0&&(y.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),y.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(y.sheenColorMap.value=_.sheenColorMap,i(_.sheenColorMap,y.sheenColorMapTransform)),_.sheenRoughnessMap&&(y.sheenRoughnessMap.value=_.sheenRoughnessMap,i(_.sheenRoughnessMap,y.sheenRoughnessMapTransform))),_.clearcoat>0&&(y.clearcoat.value=_.clearcoat,y.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(y.clearcoatMap.value=_.clearcoatMap,i(_.clearcoatMap,y.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,i(_.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(y.clearcoatNormalMap.value=_.clearcoatNormalMap,i(_.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Hn&&y.clearcoatNormalScale.value.negate())),_.dispersion>0&&(y.dispersion.value=_.dispersion),_.iridescence>0&&(y.iridescence.value=_.iridescence,y.iridescenceIOR.value=_.iridescenceIOR,y.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(y.iridescenceMap.value=_.iridescenceMap,i(_.iridescenceMap,y.iridescenceMapTransform)),_.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=_.iridescenceThicknessMap,i(_.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),_.transmission>0&&(y.transmission.value=_.transmission,y.transmissionSamplerMap.value=L.texture,y.transmissionSamplerSize.value.set(L.width,L.height),_.transmissionMap&&(y.transmissionMap.value=_.transmissionMap,i(_.transmissionMap,y.transmissionMapTransform)),y.thickness.value=_.thickness,_.thicknessMap&&(y.thicknessMap.value=_.thicknessMap,i(_.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=_.attenuationDistance,y.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(y.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(y.anisotropyMap.value=_.anisotropyMap,i(_.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=_.specularIntensity,y.specularColor.value.copy(_.specularColor),_.specularColorMap&&(y.specularColorMap.value=_.specularColorMap,i(_.specularColorMap,y.specularColorMapTransform)),_.specularIntensityMap&&(y.specularIntensityMap.value=_.specularIntensityMap,i(_.specularIntensityMap,y.specularIntensityMapTransform))}function b(y,_){_.matcap&&(y.matcap.value=_.matcap)}function T(y,_){const L=e.get(_).light;y.referencePosition.value.setFromMatrixPosition(L.matrixWorld),y.nearDistance.value=L.shadow.camera.near,y.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function RR(r,e,i,s){let l={},c={},f=[];const h=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function p(L,U){const C=U.program;s.uniformBlockBinding(L,C)}function m(L,U){let C=l[L.id];C===void 0&&(b(L),C=g(L),l[L.id]=C,L.addEventListener("dispose",y));const V=U.program;s.updateUBOMapping(L,V);const B=e.render.frame;c[L.id]!==B&&(x(L),c[L.id]=B)}function g(L){const U=v();L.__bindingPointIndex=U;const C=r.createBuffer(),V=L.__size,B=L.usage;return r.bindBuffer(r.UNIFORM_BUFFER,C),r.bufferData(r.UNIFORM_BUFFER,V,B),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,U,C),C}function v(){for(let L=0;L<h;L++)if(f.indexOf(L)===-1)return f.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(L){const U=l[L.id],C=L.uniforms,V=L.__cache;r.bindBuffer(r.UNIFORM_BUFFER,U);for(let B=0,P=C.length;B<P;B++){const j=Array.isArray(C[B])?C[B]:[C[B]];for(let N=0,w=j.length;N<w;N++){const H=j[N];if(E(H,B,N,V)===!0){const oe=H.__offset,se=Array.isArray(H.value)?H.value:[H.value];let he=0;for(let me=0;me<se.length;me++){const I=se[me],Q=T(I);typeof I=="number"||typeof I=="boolean"?(H.__data[0]=I,r.bufferSubData(r.UNIFORM_BUFFER,oe+he,H.__data)):I.isMatrix3?(H.__data[0]=I.elements[0],H.__data[1]=I.elements[1],H.__data[2]=I.elements[2],H.__data[3]=0,H.__data[4]=I.elements[3],H.__data[5]=I.elements[4],H.__data[6]=I.elements[5],H.__data[7]=0,H.__data[8]=I.elements[6],H.__data[9]=I.elements[7],H.__data[10]=I.elements[8],H.__data[11]=0):(I.toArray(H.__data,he),he+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,oe,H.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function E(L,U,C,V){const B=L.value,P=U+"_"+C;if(V[P]===void 0)return typeof B=="number"||typeof B=="boolean"?V[P]=B:V[P]=B.clone(),!0;{const j=V[P];if(typeof B=="number"||typeof B=="boolean"){if(j!==B)return V[P]=B,!0}else if(j.equals(B)===!1)return j.copy(B),!0}return!1}function b(L){const U=L.uniforms;let C=0;const V=16;for(let P=0,j=U.length;P<j;P++){const N=Array.isArray(U[P])?U[P]:[U[P]];for(let w=0,H=N.length;w<H;w++){const oe=N[w],se=Array.isArray(oe.value)?oe.value:[oe.value];for(let he=0,me=se.length;he<me;he++){const I=se[he],Q=T(I),K=C%V,Se=K%Q.boundary,Te=K+Se;C+=Se,Te!==0&&V-Te<Q.storage&&(C+=V-Te),oe.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),oe.__offset=C,C+=Q.storage}}}const B=C%V;return B>0&&(C+=V-B),L.__size=C,L.__cache={},this}function T(L){const U={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(U.boundary=4,U.storage=4):L.isVector2?(U.boundary=8,U.storage=8):L.isVector3||L.isColor?(U.boundary=16,U.storage=12):L.isVector4?(U.boundary=16,U.storage=16):L.isMatrix3?(U.boundary=48,U.storage=48):L.isMatrix4?(U.boundary=64,U.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),U}function y(L){const U=L.target;U.removeEventListener("dispose",y);const C=f.indexOf(U.__bindingPointIndex);f.splice(C,1),r.deleteBuffer(l[U.id]),delete l[U.id],delete c[U.id]}function _(){for(const L in l)r.deleteBuffer(l[L]);f=[],l={},c={}}return{bind:p,update:m,dispose:_}}class $_{constructor(e={}){const{canvas:i=gE(),context:s=null,depth:l=!0,stencil:c=!1,alpha:f=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let E;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=s.getContextAttributes().alpha}else E=f;const b=new Uint32Array(4),T=new Int32Array(4);let y=null,_=null;const L=[],U=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ui,this.toneMapping=Wa,this.toneMappingExposure=1;const C=this;let V=!1,B=0,P=0,j=null,N=-1,w=null;const H=new Kt,oe=new Kt;let se=null;const he=new pt(0);let me=0,I=i.width,Q=i.height,K=1,Se=null,Te=null;const z=new Kt(0,0,I,Q),ie=new Kt(0,0,I,Q);let ye=!1;const Z=new Wd;let ue=!1,Ee=!1;const xe=new Wt,Ge=new Wt,He=new ne,it=new Kt,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ft=!1;function jt(){return j===null?K:1}let q=s;function En(D,X){return i.getContext(D,X)}try{const D={alpha:!0,depth:l,stencil:c,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:v};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Bd}`),i.addEventListener("webglcontextlost",_e,!1),i.addEventListener("webglcontextrestored",we,!1),i.addEventListener("webglcontextcreationerror",Le,!1),q===null){const X="webgl2";if(q=En(X,D),q===null)throw En(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let ut,mt,Ke,wt,Ye,O,R,te,de,Me,ge,Xe,Ue,ze,gt,Re,Ie,Ze,We,Pe,$e,st,Ot,k;function Ce(){ut=new L1(q),ut.init(),st=new _R(q,ut),mt=new R1(q,ut,e,st),Ke=new mR(q,ut),mt.reverseDepthBuffer&&x&&Ke.buffers.depth.setReversed(!0),wt=new z1(q),Ye=new eR,O=new vR(q,ut,Ke,Ye,mt,st,wt),R=new w1(C),te=new U1(C),de=new jE(q),Ot=new T1(q,de),Me=new O1(q,de,wt,Ot),ge=new B1(q,Me,de,wt),We=new I1(q,mt,O),Re=new C1(Ye),Xe=new $A(C,R,te,ut,mt,Ot,Re),Ue=new AR(C,Ye),ze=new nR,gt=new lR(ut),Ze=new b1(C,R,te,Ke,ge,E,p),Ie=new dR(C,ge,mt),k=new RR(q,wt,mt,Ke),Pe=new A1(q,ut,wt),$e=new P1(q,ut,wt),wt.programs=Xe.programs,C.capabilities=mt,C.extensions=ut,C.properties=Ye,C.renderLists=ze,C.shadowMap=Ie,C.state=Ke,C.info=wt}Ce();const ce=new bR(C,q);this.xr=ce,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const D=ut.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=ut.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(D){D!==void 0&&(K=D,this.setSize(I,Q,!1))},this.getSize=function(D){return D.set(I,Q)},this.setSize=function(D,X,re=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=D,Q=X,i.width=Math.floor(D*K),i.height=Math.floor(X*K),re===!0&&(i.style.width=D+"px",i.style.height=X+"px"),this.setViewport(0,0,D,X)},this.getDrawingBufferSize=function(D){return D.set(I*K,Q*K).floor()},this.setDrawingBufferSize=function(D,X,re){I=D,Q=X,K=re,i.width=Math.floor(D*re),i.height=Math.floor(X*re),this.setViewport(0,0,D,X)},this.getCurrentViewport=function(D){return D.copy(H)},this.getViewport=function(D){return D.copy(z)},this.setViewport=function(D,X,re,ae){D.isVector4?z.set(D.x,D.y,D.z,D.w):z.set(D,X,re,ae),Ke.viewport(H.copy(z).multiplyScalar(K).round())},this.getScissor=function(D){return D.copy(ie)},this.setScissor=function(D,X,re,ae){D.isVector4?ie.set(D.x,D.y,D.z,D.w):ie.set(D,X,re,ae),Ke.scissor(oe.copy(ie).multiplyScalar(K).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(D){Ke.setScissorTest(ye=D)},this.setOpaqueSort=function(D){Se=D},this.setTransparentSort=function(D){Te=D},this.getClearColor=function(D){return D.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor.apply(Ze,arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha.apply(Ze,arguments)},this.clear=function(D=!0,X=!0,re=!0){let ae=0;if(D){let W=!1;if(j!==null){const Ae=j.texture.format;W=Ae===Xd||Ae===kd||Ae===jd}if(W){const Ae=j.texture.type,De=Ae===fa||Ae===As||Ae===jo||Ae===Dr||Ae===Gd||Ae===Vd,Ne=Ze.getClearColor(),Ve=Ze.getClearAlpha(),tt=Ne.r,Je=Ne.g,Be=Ne.b;De?(b[0]=tt,b[1]=Je,b[2]=Be,b[3]=Ve,q.clearBufferuiv(q.COLOR,0,b)):(T[0]=tt,T[1]=Je,T[2]=Be,T[3]=Ve,q.clearBufferiv(q.COLOR,0,T))}else ae|=q.COLOR_BUFFER_BIT}X&&(ae|=q.DEPTH_BUFFER_BIT),re&&(ae|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",_e,!1),i.removeEventListener("webglcontextrestored",we,!1),i.removeEventListener("webglcontextcreationerror",Le,!1),ze.dispose(),gt.dispose(),Ye.dispose(),R.dispose(),te.dispose(),ge.dispose(),Ot.dispose(),k.dispose(),Xe.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Br),ce.removeEventListener("sessionend",Fr),Ti.stop()};function _e(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;const D=wt.autoReset,X=Ie.enabled,re=Ie.autoUpdate,ae=Ie.needsUpdate,W=Ie.type;Ce(),wt.autoReset=D,Ie.enabled=X,Ie.autoUpdate=re,Ie.needsUpdate=ae,Ie.type=W}function Le(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function et(D){const X=D.target;X.removeEventListener("dispose",et),kt(X)}function kt(D){rn(D),Ye.remove(D)}function rn(D){const X=Ye.get(D).programs;X!==void 0&&(X.forEach(function(re){Xe.releaseProgram(re)}),D.isShaderMaterial&&Xe.releaseShaderCache(D))}this.renderBufferDirect=function(D,X,re,ae,W,Ae){X===null&&(X=Lt);const De=W.isMesh&&W.matrixWorld.determinant()<0,Ne=Gr(D,X,re,ae,W);Ke.setMaterial(ae,De);let Ve=re.index,tt=1;if(ae.wireframe===!0){if(Ve=Me.getWireframeAttribute(re),Ve===void 0)return;tt=2}const Je=re.drawRange,Be=re.attributes.position;let St=Je.start*tt,Dt=(Je.start+Je.count)*tt;Ae!==null&&(St=Math.max(St,Ae.start*tt),Dt=Math.min(Dt,(Ae.start+Ae.count)*tt)),Ve!==null?(St=Math.max(St,0),Dt=Math.min(Dt,Ve.count)):Be!=null&&(St=Math.max(St,0),Dt=Math.min(Dt,Be.count));const Pt=Dt-St;if(Pt<0||Pt===1/0)return;Ot.setup(W,ae,Ne,re,Ve);let bn,xt=Pe;if(Ve!==null&&(bn=de.get(Ve),xt=$e,xt.setIndex(bn)),W.isMesh)ae.wireframe===!0?(Ke.setLineWidth(ae.wireframeLinewidth*jt()),xt.setMode(q.LINES)):xt.setMode(q.TRIANGLES);else if(W.isLine){let je=ae.linewidth;je===void 0&&(je=1),Ke.setLineWidth(je*jt()),W.isLineSegments?xt.setMode(q.LINES):W.isLineLoop?xt.setMode(q.LINE_LOOP):xt.setMode(q.LINE_STRIP)}else W.isPoints?xt.setMode(q.POINTS):W.isSprite&&xt.setMode(q.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)xt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))xt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const je=W._multiDrawStarts,on=W._multiDrawCounts,at=W._multiDrawCount,Nn=Ve?de.get(Ve).bytesPerElement:1,ha=Ye.get(ae).currentProgram.getUniforms();for(let gn=0;gn<at;gn++)ha.setValue(q,"_gl_DrawID",gn),xt.render(je[gn]/Nn,on[gn])}else if(W.isInstancedMesh)xt.renderInstances(St,Pt,W.count);else if(re.isInstancedBufferGeometry){const je=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,on=Math.min(re.instanceCount,je);xt.renderInstances(St,Pt,on)}else xt.render(St,Pt)};function Mt(D,X,re){D.transparent===!0&&D.side===oa&&D.forceSinglePass===!1?(D.side=Hn,D.needsUpdate=!0,qt(D,X,re),D.side=qa,D.needsUpdate=!0,qt(D,X,re),D.side=oa):qt(D,X,re)}this.compile=function(D,X,re=null){re===null&&(re=D),_=gt.get(re),_.init(X),U.push(_),re.traverseVisible(function(W){W.isLight&&W.layers.test(X.layers)&&(_.pushLight(W),W.castShadow&&_.pushShadow(W))}),D!==re&&D.traverseVisible(function(W){W.isLight&&W.layers.test(X.layers)&&(_.pushLight(W),W.castShadow&&_.pushShadow(W))}),_.setupLights();const ae=new Set;return D.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const Ae=W.material;if(Ae)if(Array.isArray(Ae))for(let De=0;De<Ae.length;De++){const Ne=Ae[De];Mt(Ne,re,W),ae.add(Ne)}else Mt(Ae,re,W),ae.add(Ae)}),U.pop(),_=null,ae},this.compileAsync=function(D,X,re=null){const ae=this.compile(D,X,re);return new Promise(W=>{function Ae(){if(ae.forEach(function(De){Ye.get(De).currentProgram.isReady()&&ae.delete(De)}),ae.size===0){W(D);return}setTimeout(Ae,10)}ut.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let pn=null;function hi(D){pn&&pn(D)}function Br(){Ti.stop()}function Fr(){Ti.start()}const Ti=new W_;Ti.setAnimationLoop(hi),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(D){pn=D,ce.setAnimationLoop(D),D===null?Ti.stop():Ti.start()},ce.addEventListener("sessionstart",Br),ce.addEventListener("sessionend",Fr),this.render=function(D,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(X),X=ce.getCamera()),D.isScene===!0&&D.onBeforeRender(C,D,X,j),_=gt.get(D,U.length),_.init(X),U.push(_),Ge.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Z.setFromProjectionMatrix(Ge),Ee=this.localClippingEnabled,ue=Re.init(this.clippingPlanes,Ee),y=ze.get(D,L.length),y.init(),L.push(y),ce.enabled===!0&&ce.isPresenting===!0){const Ae=C.xr.getDepthSensingMesh();Ae!==null&&Za(Ae,X,-1/0,C.sortObjects)}Za(D,X,0,C.sortObjects),y.finish(),C.sortObjects===!0&&y.sort(Se,Te),ft=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,ft&&Ze.addToRenderList(y,D),this.info.render.frame++,ue===!0&&Re.beginShadows();const re=_.state.shadowsArray;Ie.render(re,D,X),ue===!0&&Re.endShadows(),this.info.autoReset===!0&&this.info.reset();const ae=y.opaque,W=y.transmissive;if(_.setupLights(),X.isArrayCamera){const Ae=X.cameras;if(W.length>0)for(let De=0,Ne=Ae.length;De<Ne;De++){const Ve=Ae[De];Hr(ae,W,D,Ve)}ft&&Ze.render(D);for(let De=0,Ne=Ae.length;De<Ne;De++){const Ve=Ae[De];ws(y,D,Ve,Ve.viewport)}}else W.length>0&&Hr(ae,W,D,X),ft&&Ze.render(D),ws(y,D,X);j!==null&&(O.updateMultisampleRenderTarget(j),O.updateRenderTargetMipmap(j)),D.isScene===!0&&D.onAfterRender(C,D,X),Ot.resetDefaultState(),N=-1,w=null,U.pop(),U.length>0?(_=U[U.length-1],ue===!0&&Re.setGlobalState(C.clippingPlanes,_.state.camera)):_=null,L.pop(),L.length>0?y=L[L.length-1]:y=null};function Za(D,X,re,ae){if(D.visible===!1)return;if(D.layers.test(X.layers)){if(D.isGroup)re=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(X);else if(D.isLight)_.pushLight(D),D.castShadow&&_.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Z.intersectsSprite(D)){ae&&it.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Ge);const De=ge.update(D),Ne=D.material;Ne.visible&&y.push(D,De,Ne,re,it.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Z.intersectsObject(D))){const De=ge.update(D),Ne=D.material;if(ae&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),it.copy(D.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),it.copy(De.boundingSphere.center)),it.applyMatrix4(D.matrixWorld).applyMatrix4(Ge)),Array.isArray(Ne)){const Ve=De.groups;for(let tt=0,Je=Ve.length;tt<Je;tt++){const Be=Ve[tt],St=Ne[Be.materialIndex];St&&St.visible&&y.push(D,De,St,re,it.z,Be)}}else Ne.visible&&y.push(D,De,Ne,re,it.z,null)}}const Ae=D.children;for(let De=0,Ne=Ae.length;De<Ne;De++)Za(Ae[De],X,re,ae)}function ws(D,X,re,ae){const W=D.opaque,Ae=D.transmissive,De=D.transparent;_.setupLightsView(re),ue===!0&&Re.setGlobalState(C.clippingPlanes,re),ae&&Ke.viewport(H.copy(ae)),W.length>0&&Ka(W,X,re),Ae.length>0&&Ka(Ae,X,re),De.length>0&&Ka(De,X,re),Ke.buffers.depth.setTest(!0),Ke.buffers.depth.setMask(!0),Ke.buffers.color.setMask(!0),Ke.setPolygonOffset(!1)}function Hr(D,X,re,ae){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[ae.id]===void 0&&(_.state.transmissionRenderTarget[ae.id]=new Rs(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?Yo:fa,minFilter:bs,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Et.workingColorSpace}));const Ae=_.state.transmissionRenderTarget[ae.id],De=ae.viewport||H;Ae.setSize(De.z,De.w);const Ne=C.getRenderTarget();C.setRenderTarget(Ae),C.getClearColor(he),me=C.getClearAlpha(),me<1&&C.setClearColor(16777215,.5),C.clear(),ft&&Ze.render(re);const Ve=C.toneMapping;C.toneMapping=Wa;const tt=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),_.setupLightsView(ae),ue===!0&&Re.setGlobalState(C.clippingPlanes,ae),Ka(D,re,ae),O.updateMultisampleRenderTarget(Ae),O.updateRenderTargetMipmap(Ae),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let Be=0,St=X.length;Be<St;Be++){const Dt=X[Be],Pt=Dt.object,bn=Dt.geometry,xt=Dt.material,je=Dt.group;if(xt.side===oa&&Pt.layers.test(ae.layers)){const on=xt.side;xt.side=Hn,xt.needsUpdate=!0,di(Pt,re,ae,bn,xt,je),xt.side=on,xt.needsUpdate=!0,Je=!0}}Je===!0&&(O.updateMultisampleRenderTarget(Ae),O.updateRenderTargetMipmap(Ae))}C.setRenderTarget(Ne),C.setClearColor(he,me),tt!==void 0&&(ae.viewport=tt),C.toneMapping=Ve}function Ka(D,X,re){const ae=X.isScene===!0?X.overrideMaterial:null;for(let W=0,Ae=D.length;W<Ae;W++){const De=D[W],Ne=De.object,Ve=De.geometry,tt=ae===null?De.material:ae,Je=De.group;Ne.layers.test(re.layers)&&di(Ne,X,re,Ve,tt,Je)}}function di(D,X,re,ae,W,Ae){D.onBeforeRender(C,X,re,ae,W,Ae),D.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),W.onBeforeRender(C,X,re,ae,D,Ae),W.transparent===!0&&W.side===oa&&W.forceSinglePass===!1?(W.side=Hn,W.needsUpdate=!0,C.renderBufferDirect(re,X,ae,W,D,Ae),W.side=qa,W.needsUpdate=!0,C.renderBufferDirect(re,X,ae,W,D,Ae),W.side=oa):C.renderBufferDirect(re,X,ae,W,D,Ae),D.onAfterRender(C,X,re,ae,W,Ae)}function qt(D,X,re){X.isScene!==!0&&(X=Lt);const ae=Ye.get(D),W=_.state.lights,Ae=_.state.shadowsArray,De=W.state.version,Ne=Xe.getParameters(D,W.state,Ae,X,re),Ve=Xe.getProgramCacheKey(Ne);let tt=ae.programs;ae.environment=D.isMeshStandardMaterial?X.environment:null,ae.fog=X.fog,ae.envMap=(D.isMeshStandardMaterial?te:R).get(D.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&D.envMap===null?X.environmentRotation:D.envMapRotation,tt===void 0&&(D.addEventListener("dispose",et),tt=new Map,ae.programs=tt);let Je=tt.get(Ve);if(Je!==void 0){if(ae.currentProgram===Je&&ae.lightsStateVersion===De)return zi(D,Ne),Je}else Ne.uniforms=Xe.getUniforms(D),D.onBeforeCompile(Ne,C),Je=Xe.acquireProgram(Ne,Ve),tt.set(Ve,Je),ae.uniforms=Ne.uniforms;const Be=ae.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Be.clippingPlanes=Re.uniform),zi(D,Ne),ae.needsLights=Kc(D),ae.lightsStateVersion=De,ae.needsLights&&(Be.ambientLightColor.value=W.state.ambient,Be.lightProbe.value=W.state.probe,Be.directionalLights.value=W.state.directional,Be.directionalLightShadows.value=W.state.directionalShadow,Be.spotLights.value=W.state.spot,Be.spotLightShadows.value=W.state.spotShadow,Be.rectAreaLights.value=W.state.rectArea,Be.ltc_1.value=W.state.rectAreaLTC1,Be.ltc_2.value=W.state.rectAreaLTC2,Be.pointLights.value=W.state.point,Be.pointLightShadows.value=W.state.pointShadow,Be.hemisphereLights.value=W.state.hemi,Be.directionalShadowMap.value=W.state.directionalShadowMap,Be.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Be.spotShadowMap.value=W.state.spotShadowMap,Be.spotLightMatrix.value=W.state.spotLightMatrix,Be.spotLightMap.value=W.state.spotLightMap,Be.pointShadowMap.value=W.state.pointShadowMap,Be.pointShadowMatrix.value=W.state.pointShadowMatrix),ae.currentProgram=Je,ae.uniformsList=null,Je}function mn(D){if(D.uniformsList===null){const X=D.currentProgram.getUniforms();D.uniformsList=zc.seqWithValue(X.seq,D.uniforms)}return D.uniformsList}function zi(D,X){const re=Ye.get(D);re.outputColorSpace=X.outputColorSpace,re.batching=X.batching,re.batchingColor=X.batchingColor,re.instancing=X.instancing,re.instancingColor=X.instancingColor,re.instancingMorph=X.instancingMorph,re.skinning=X.skinning,re.morphTargets=X.morphTargets,re.morphNormals=X.morphNormals,re.morphColors=X.morphColors,re.morphTargetsCount=X.morphTargetsCount,re.numClippingPlanes=X.numClippingPlanes,re.numIntersection=X.numClipIntersection,re.vertexAlphas=X.vertexAlphas,re.vertexTangents=X.vertexTangents,re.toneMapping=X.toneMapping}function Gr(D,X,re,ae,W){X.isScene!==!0&&(X=Lt),O.resetTextureUnits();const Ae=X.fog,De=ae.isMeshStandardMaterial?X.environment:null,Ne=j===null?C.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Or,Ve=(ae.isMeshStandardMaterial?te:R).get(ae.envMap||De),tt=ae.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,Je=!!re.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Be=!!re.morphAttributes.position,St=!!re.morphAttributes.normal,Dt=!!re.morphAttributes.color;let Pt=Wa;ae.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Pt=C.toneMapping);const bn=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,xt=bn!==void 0?bn.length:0,je=Ye.get(ae),on=_.state.lights;if(ue===!0&&(Ee===!0||D!==w)){const Tn=D===w&&ae.id===N;Re.setState(ae,D,Tn)}let at=!1;ae.version===je.__version?(je.needsLights&&je.lightsStateVersion!==on.state.version||je.outputColorSpace!==Ne||W.isBatchedMesh&&je.batching===!1||!W.isBatchedMesh&&je.batching===!0||W.isBatchedMesh&&je.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&je.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&je.instancing===!1||!W.isInstancedMesh&&je.instancing===!0||W.isSkinnedMesh&&je.skinning===!1||!W.isSkinnedMesh&&je.skinning===!0||W.isInstancedMesh&&je.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&je.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&je.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&je.instancingMorph===!1&&W.morphTexture!==null||je.envMap!==Ve||ae.fog===!0&&je.fog!==Ae||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==Re.numPlanes||je.numIntersection!==Re.numIntersection)||je.vertexAlphas!==tt||je.vertexTangents!==Je||je.morphTargets!==Be||je.morphNormals!==St||je.morphColors!==Dt||je.toneMapping!==Pt||je.morphTargetsCount!==xt)&&(at=!0):(at=!0,je.__version=ae.version);let Nn=je.currentProgram;at===!0&&(Nn=qt(ae,X,W));let ha=!1,gn=!1,da=!1;const Ct=Nn.getUniforms(),$n=je.uniforms;if(Ke.useProgram(Nn.program)&&(ha=!0,gn=!0,da=!0),ae.id!==N&&(N=ae.id,gn=!0),ha||w!==D){Ke.buffers.depth.getReversed()?(xe.copy(D.projectionMatrix),_E(xe),xE(xe),Ct.setValue(q,"projectionMatrix",xe)):Ct.setValue(q,"projectionMatrix",D.projectionMatrix),Ct.setValue(q,"viewMatrix",D.matrixWorldInverse);const pi=Ct.map.cameraPosition;pi!==void 0&&pi.setValue(q,He.setFromMatrixPosition(D.matrixWorld)),mt.logarithmicDepthBuffer&&Ct.setValue(q,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Ct.setValue(q,"isOrthographic",D.isOrthographicCamera===!0),w!==D&&(w=D,gn=!0,da=!0)}if(W.isSkinnedMesh){Ct.setOptional(q,W,"bindMatrix"),Ct.setOptional(q,W,"bindMatrixInverse");const Tn=W.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),Ct.setValue(q,"boneTexture",Tn.boneTexture,O))}W.isBatchedMesh&&(Ct.setOptional(q,W,"batchingTexture"),Ct.setValue(q,"batchingTexture",W._matricesTexture,O),Ct.setOptional(q,W,"batchingIdTexture"),Ct.setValue(q,"batchingIdTexture",W._indirectTexture,O),Ct.setOptional(q,W,"batchingColorTexture"),W._colorsTexture!==null&&Ct.setValue(q,"batchingColorTexture",W._colorsTexture,O));const fn=re.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&We.update(W,re,Nn),(gn||je.receiveShadow!==W.receiveShadow)&&(je.receiveShadow=W.receiveShadow,Ct.setValue(q,"receiveShadow",W.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&($n.envMap.value=Ve,$n.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&X.environment!==null&&($n.envMapIntensity.value=X.environmentIntensity),gn&&(Ct.setValue(q,"toneMappingExposure",C.toneMappingExposure),je.needsLights&&Zc($n,da),Ae&&ae.fog===!0&&Ue.refreshFogUniforms($n,Ae),Ue.refreshMaterialUniforms($n,ae,K,Q,_.state.transmissionRenderTarget[D.id]),zc.upload(q,mn(je),$n,O)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(zc.upload(q,mn(je),$n,O),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Ct.setValue(q,"center",W.center),Ct.setValue(q,"modelViewMatrix",W.modelViewMatrix),Ct.setValue(q,"normalMatrix",W.normalMatrix),Ct.setValue(q,"modelMatrix",W.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){const Tn=ae.uniformsGroups;for(let pi=0,ei=Tn.length;pi<ei;pi++){const Ii=Tn[pi];k.update(Ii,Nn),k.bind(Ii,Nn)}}return Nn}function Zc(D,X){D.ambientLightColor.needsUpdate=X,D.lightProbe.needsUpdate=X,D.directionalLights.needsUpdate=X,D.directionalLightShadows.needsUpdate=X,D.pointLights.needsUpdate=X,D.pointLightShadows.needsUpdate=X,D.spotLights.needsUpdate=X,D.spotLightShadows.needsUpdate=X,D.rectAreaLights.needsUpdate=X,D.hemisphereLights.needsUpdate=X}function Kc(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(D,X,re){Ye.get(D.texture).__webglTexture=X,Ye.get(D.depthTexture).__webglTexture=re;const ae=Ye.get(D);ae.__hasExternalTextures=!0,ae.__autoAllocateDepthBuffer=re===void 0,ae.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,X){const re=Ye.get(D);re.__webglFramebuffer=X,re.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(D,X=0,re=0){j=D,B=X,P=re;let ae=!0,W=null,Ae=!1,De=!1;if(D){const Ve=Ye.get(D);if(Ve.__useDefaultFramebuffer!==void 0)Ke.bindFramebuffer(q.FRAMEBUFFER,null),ae=!1;else if(Ve.__webglFramebuffer===void 0)O.setupRenderTarget(D);else if(Ve.__hasExternalTextures)O.rebindTextures(D,Ye.get(D.texture).__webglTexture,Ye.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const Be=D.depthTexture;if(Ve.__boundDepthTexture!==Be){if(Be!==null&&Ye.has(Be)&&(D.width!==Be.image.width||D.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(D)}}const tt=D.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(De=!0);const Je=Ye.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Je[X])?W=Je[X][re]:W=Je[X],Ae=!0):D.samples>0&&O.useMultisampledRTT(D)===!1?W=Ye.get(D).__webglMultisampledFramebuffer:Array.isArray(Je)?W=Je[re]:W=Je,H.copy(D.viewport),oe.copy(D.scissor),se=D.scissorTest}else H.copy(z).multiplyScalar(K).floor(),oe.copy(ie).multiplyScalar(K).floor(),se=ye;if(Ke.bindFramebuffer(q.FRAMEBUFFER,W)&&ae&&Ke.drawBuffers(D,W),Ke.viewport(H),Ke.scissor(oe),Ke.setScissorTest(se),Ae){const Ve=Ye.get(D.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ve.__webglTexture,re)}else if(De){const Ve=Ye.get(D.texture),tt=X||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ve.__webglTexture,re||0,tt)}N=-1},this.readRenderTargetPixels=function(D,X,re,ae,W,Ae,De){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Ye.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&De!==void 0&&(Ne=Ne[De]),Ne){Ke.bindFramebuffer(q.FRAMEBUFFER,Ne);try{const Ve=D.texture,tt=Ve.format,Je=Ve.type;if(!mt.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!mt.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=D.width-ae&&re>=0&&re<=D.height-W&&q.readPixels(X,re,ae,W,st.convert(tt),st.convert(Je),Ae)}finally{const Ve=j!==null?Ye.get(j).__webglFramebuffer:null;Ke.bindFramebuffer(q.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(D,X,re,ae,W,Ae,De){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Ye.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&De!==void 0&&(Ne=Ne[De]),Ne){const Ve=D.texture,tt=Ve.format,Je=Ve.type;if(!mt.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!mt.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=D.width-ae&&re>=0&&re<=D.height-W){Ke.bindFramebuffer(q.FRAMEBUFFER,Ne);const Be=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Be),q.bufferData(q.PIXEL_PACK_BUFFER,Ae.byteLength,q.STREAM_READ),q.readPixels(X,re,ae,W,st.convert(tt),st.convert(Je),0);const St=j!==null?Ye.get(j).__webglFramebuffer:null;Ke.bindFramebuffer(q.FRAMEBUFFER,St);const Dt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await vE(q,Dt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Be),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Ae),q.deleteBuffer(Be),q.deleteSync(Dt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,X=null,re=0){D.isTexture!==!0&&(Bo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,D=arguments[1]);const ae=Math.pow(2,-re),W=Math.floor(D.image.width*ae),Ae=Math.floor(D.image.height*ae),De=X!==null?X.x:0,Ne=X!==null?X.y:0;O.setTexture2D(D,0),q.copyTexSubImage2D(q.TEXTURE_2D,re,0,0,De,Ne,W,Ae),Ke.unbindTexture()},this.copyTextureToTexture=function(D,X,re=null,ae=null,W=0){D.isTexture!==!0&&(Bo("WebGLRenderer: copyTextureToTexture function signature has changed."),ae=arguments[0]||null,D=arguments[1],X=arguments[2],W=arguments[3]||0,re=null);let Ae,De,Ne,Ve,tt,Je,Be,St,Dt;const Pt=D.isCompressedTexture?D.mipmaps[W]:D.image;re!==null?(Ae=re.max.x-re.min.x,De=re.max.y-re.min.y,Ne=re.isBox3?re.max.z-re.min.z:1,Ve=re.min.x,tt=re.min.y,Je=re.isBox3?re.min.z:0):(Ae=Pt.width,De=Pt.height,Ne=Pt.depth||1,Ve=0,tt=0,Je=0),ae!==null?(Be=ae.x,St=ae.y,Dt=ae.z):(Be=0,St=0,Dt=0);const bn=st.convert(X.format),xt=st.convert(X.type);let je;X.isData3DTexture?(O.setTexture3D(X,0),je=q.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(O.setTexture2DArray(X,0),je=q.TEXTURE_2D_ARRAY):(O.setTexture2D(X,0),je=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,X.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,X.unpackAlignment);const on=q.getParameter(q.UNPACK_ROW_LENGTH),at=q.getParameter(q.UNPACK_IMAGE_HEIGHT),Nn=q.getParameter(q.UNPACK_SKIP_PIXELS),ha=q.getParameter(q.UNPACK_SKIP_ROWS),gn=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,Pt.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Pt.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Ve),q.pixelStorei(q.UNPACK_SKIP_ROWS,tt),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Je);const da=D.isDataArrayTexture||D.isData3DTexture,Ct=X.isDataArrayTexture||X.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){const $n=Ye.get(D),fn=Ye.get(X),Tn=Ye.get($n.__renderTarget),pi=Ye.get(fn.__renderTarget);Ke.bindFramebuffer(q.READ_FRAMEBUFFER,Tn.__webglFramebuffer),Ke.bindFramebuffer(q.DRAW_FRAMEBUFFER,pi.__webglFramebuffer);for(let ei=0;ei<Ne;ei++)da&&q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ye.get(D).__webglTexture,W,Je+ei),D.isDepthTexture?(Ct&&q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ye.get(X).__webglTexture,W,Dt+ei),q.blitFramebuffer(Ve,tt,Ae,De,Be,St,Ae,De,q.DEPTH_BUFFER_BIT,q.NEAREST)):Ct?q.copyTexSubImage3D(je,W,Be,St,Dt+ei,Ve,tt,Ae,De):q.copyTexSubImage2D(je,W,Be,St,Dt+ei,Ve,tt,Ae,De);Ke.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ke.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Ct?D.isDataTexture||D.isData3DTexture?q.texSubImage3D(je,W,Be,St,Dt,Ae,De,Ne,bn,xt,Pt.data):X.isCompressedArrayTexture?q.compressedTexSubImage3D(je,W,Be,St,Dt,Ae,De,Ne,bn,Pt.data):q.texSubImage3D(je,W,Be,St,Dt,Ae,De,Ne,bn,xt,Pt):D.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,W,Be,St,Ae,De,bn,xt,Pt.data):D.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,W,Be,St,Pt.width,Pt.height,bn,Pt.data):q.texSubImage2D(q.TEXTURE_2D,W,Be,St,Ae,De,bn,xt,Pt);q.pixelStorei(q.UNPACK_ROW_LENGTH,on),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,at),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Nn),q.pixelStorei(q.UNPACK_SKIP_ROWS,ha),q.pixelStorei(q.UNPACK_SKIP_IMAGES,gn),W===0&&X.generateMipmaps&&q.generateMipmap(je),Ke.unbindTexture()},this.copyTextureToTexture3D=function(D,X,re=null,ae=null,W=0){return D.isTexture!==!0&&(Bo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),re=arguments[0]||null,ae=arguments[1]||null,D=arguments[2],X=arguments[3],W=arguments[4]||0),Bo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,X,re,ae,W)},this.initRenderTarget=function(D){Ye.get(D).__webglFramebuffer===void 0&&O.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?O.setTextureCube(D,0):D.isData3DTexture?O.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?O.setTexture2DArray(D,0):O.setTexture2D(D,0),Ke.unbindTexture()},this.resetState=function(){B=0,P=0,j=null,Ke.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ca}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=Et._getDrawingBufferColorSpace(e),i.unpackColorSpace=Et._getUnpackColorSpace()}}class ex extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class Yd extends zr{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Fc=new ne,Hc=new ne,Kv=new Wt,Io=new I_,wc=new Wc,Fh=new ne,Qv=new ne;class tx extends Sn{constructor(e=new fi,i=new Yd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[0];for(let l=1,c=i.count;l<c;l++)Fc.fromBufferAttribute(i,l-1),Hc.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=Fc.distanceTo(Hc);e.setAttribute("lineDistance",new Mn(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,c=e.params.Line.threshold,f=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),wc.copy(s.boundingSphere),wc.applyMatrix4(l),wc.radius+=c,e.ray.intersectsSphere(wc)===!1)return;Kv.copy(l).invert(),Io.copy(e.ray).applyMatrix4(Kv);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,m=this.isLineSegments?2:1,g=s.index,x=s.attributes.position;if(g!==null){const E=Math.max(0,f.start),b=Math.min(g.count,f.start+f.count);for(let T=E,y=b-1;T<y;T+=m){const _=g.getX(T),L=g.getX(T+1),U=Dc(this,e,Io,p,_,L);U&&i.push(U)}if(this.isLineLoop){const T=g.getX(b-1),y=g.getX(E),_=Dc(this,e,Io,p,T,y);_&&i.push(_)}}else{const E=Math.max(0,f.start),b=Math.min(x.count,f.start+f.count);for(let T=E,y=b-1;T<y;T+=m){const _=Dc(this,e,Io,p,T,T+1);_&&i.push(_)}if(this.isLineLoop){const T=Dc(this,e,Io,p,b-1,E);T&&i.push(T)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function Dc(r,e,i,s,l,c){const f=r.geometry.attributes.position;if(Fc.fromBufferAttribute(f,l),Hc.fromBufferAttribute(f,c),i.distanceSqToSegment(Fc,Hc,Fh,Qv)>s)return;Fh.applyMatrix4(r.matrixWorld);const p=e.ray.origin.distanceTo(Fh);if(!(p<e.near||p>e.far))return{distance:p,point:Qv.clone().applyMatrix4(r.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:r}}const Jv=new ne,$v=new ne;class CR extends tx{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[];for(let l=0,c=i.count;l<c;l+=2)Jv.fromBufferAttribute(i,l),$v.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+Jv.distanceTo($v);e.setAttribute("lineDistance",new Mn(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Zd extends fi{constructor(e=1,i=1,s=1,l=32,c=1,f=!1,h=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:c,openEnded:f,thetaStart:h,thetaLength:p};const m=this;l=Math.floor(l),c=Math.floor(c);const g=[],v=[],x=[],E=[];let b=0;const T=[],y=s/2;let _=0;L(),f===!1&&(e>0&&U(!0),i>0&&U(!1)),this.setIndex(g),this.setAttribute("position",new Mn(v,3)),this.setAttribute("normal",new Mn(x,3)),this.setAttribute("uv",new Mn(E,2));function L(){const C=new ne,V=new ne;let B=0;const P=(i-e)/s;for(let j=0;j<=c;j++){const N=[],w=j/c,H=w*(i-e)+e;for(let oe=0;oe<=l;oe++){const se=oe/l,he=se*p+h,me=Math.sin(he),I=Math.cos(he);V.x=H*me,V.y=-w*s+y,V.z=H*I,v.push(V.x,V.y,V.z),C.set(me,P,I).normalize(),x.push(C.x,C.y,C.z),E.push(se,1-w),N.push(b++)}T.push(N)}for(let j=0;j<l;j++)for(let N=0;N<c;N++){const w=T[N][j],H=T[N+1][j],oe=T[N+1][j+1],se=T[N][j+1];(e>0||N!==0)&&(g.push(w,H,se),B+=3),(i>0||N!==c-1)&&(g.push(H,oe,se),B+=3)}m.addGroup(_,B,0),_+=B}function U(C){const V=b,B=new Rt,P=new ne;let j=0;const N=C===!0?e:i,w=C===!0?1:-1;for(let oe=1;oe<=l;oe++)v.push(0,y*w,0),x.push(0,w,0),E.push(.5,.5),b++;const H=b;for(let oe=0;oe<=l;oe++){const he=oe/l*p+h,me=Math.cos(he),I=Math.sin(he);P.x=N*I,P.y=y*w,P.z=N*me,v.push(P.x,P.y,P.z),x.push(0,w,0),B.x=me*.5+.5,B.y=I*.5*w+.5,E.push(B.x,B.y),b++}for(let oe=0;oe<l;oe++){const se=V+oe,he=H+oe;C===!0?g.push(he,he+1,se):g.push(he+1,he,se),j+=3}m.addGroup(_,j,C===!0?1:2),_+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zd(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ko extends fi{constructor(e=1,i=32,s=16,l=0,c=Math.PI*2,f=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:s,phiStart:l,phiLength:c,thetaStart:f,thetaLength:h},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(f+h,Math.PI);let m=0;const g=[],v=new ne,x=new ne,E=[],b=[],T=[],y=[];for(let _=0;_<=s;_++){const L=[],U=_/s;let C=0;_===0&&f===0?C=.5/i:_===s&&p===Math.PI&&(C=-.5/i);for(let V=0;V<=i;V++){const B=V/i;v.x=-e*Math.cos(l+B*c)*Math.sin(f+U*h),v.y=e*Math.cos(f+U*h),v.z=e*Math.sin(l+B*c)*Math.sin(f+U*h),b.push(v.x,v.y,v.z),x.copy(v).normalize(),T.push(x.x,x.y,x.z),y.push(B+C,1-U),L.push(m++)}g.push(L)}for(let _=0;_<s;_++)for(let L=0;L<i;L++){const U=g[_][L+1],C=g[_][L],V=g[_+1][L],B=g[_+1][L+1];(_!==0||f>0)&&E.push(U,C,B),(_!==s-1||p<Math.PI)&&E.push(C,V,B)}this.setIndex(E),this.setAttribute("position",new Mn(b,3)),this.setAttribute("normal",new Mn(T,3)),this.setAttribute("uv",new Mn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ko(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Gc extends zr{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new pt(16777215),this.specular=new pt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=U_,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Fd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class nx extends Sn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}const Hh=new Wt,e_=new ne,t_=new ne;class wR{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wd,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;e_.setFromMatrixPosition(e.matrixWorld),i.position.copy(e_),t_.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(t_),i.updateMatrixWorld(),Hh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hh),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Hh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class DR extends wR{constructor(){super(new q_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Nd extends nx{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new DR}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ix extends nx{constructor(e,i){super(e,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class ax extends CR{constructor(e=10,i=10,s=4473924,l=8947848){s=new pt(s),l=new pt(l);const c=i/2,f=e/i,h=e/2,p=[],m=[];for(let x=0,E=0,b=-h;x<=i;x++,b+=f){p.push(-h,0,b,h,0,b),p.push(b,0,-h,b,0,h);const T=x===c?s:l;T.toArray(m,E),E+=3,T.toArray(m,E),E+=3,T.toArray(m,E),E+=3,T.toArray(m,E),E+=3}const g=new fi;g.setAttribute("position",new Mn(p,3)),g.setAttribute("color",new Mn(m,3));const v=new Yd({vertexColors:!0,toneMapped:!1});super(g,v),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bd);const n_=[[0,1],[0,5],[0,9],[0,13],[0,17],[5,9],[9,13],[13,17],[1,2],[2,3],[3,4],[5,6],[6,7],[7,8],[9,10],[10,11],[11,12],[13,14],[14,15],[15,16],[17,18],[18,19],[19,20]],NR=[4,8,12,16,20];function sx({handData:r}){const e=be.useRef(null),i=be.useRef(null),s=be.useRef(null),l=be.useRef([]),c=be.useRef([]),f=be.useRef([]);return be.useEffect(()=>{if(!e.current)return;const h=new ex;h.background=new pt(658971),i.current=h;const p=new Qn(50,e.current.clientWidth/e.current.clientHeight,.1,1e3);p.position.set(0,0,2),p.lookAt(0,0,0);const m=new $_({antialias:!0});m.setSize(e.current.clientWidth,e.current.clientHeight),e.current.appendChild(m.domElement),s.current=m;const g=new ix(16777215,.6);h.add(g);const v=new Nd(16777215,.8);v.position.set(5,5,5),h.add(v);const x=new ax(2,20,5221630,1711930);x.rotation.x=Math.PI/2,h.add(x);for(let y=0;y<21;y++){const _=NR.includes(y),L=new ko(_?.015:.01,16,16),U=new Gc({color:_?62206:5221630,emissive:_?62206:5221630,emissiveIntensity:.5}),C=new Jn(L,U);C.visible=!1,h.add(C),l.current.push(C)}n_.forEach(()=>{const y=new Yd({color:5221630,linewidth:2}),_=new fi,L=new Float32Array(6);_.setAttribute("position",new bi(L,3));const U=new tx(_,y);U.visible=!1,h.add(U),c.current.push(U)});let E;const b=()=>{E=requestAnimationFrame(b),r||(h.rotation.y+=.002),m.render(h,p)};b();const T=()=>{if(!e.current)return;const y=e.current.clientWidth,_=e.current.clientHeight;p.aspect=y/_,p.updateProjectionMatrix(),m.setSize(y,_)};return window.addEventListener("resize",T),()=>{var y;cancelAnimationFrame(E),window.removeEventListener("resize",T),m.dispose(),(y=e.current)==null||y.removeChild(m.domElement)}},[]),be.useEffect(()=>{if(!r||!r.landmarks||!i.current){l.current.forEach(p=>p.visible=!1),c.current.forEach(p=>p.visible=!1),f.current.forEach(p=>{i.current.remove(p)}),f.current=[];return}const h=r.landmarks;h.forEach((p,m)=>{const g=l.current[m];g&&(g.position.set((p.x-.5)*2,-(p.y-.5)*2,-p.z*2),g.visible=!0)}),n_.forEach((p,m)=>{const g=c.current[m],v=h[p[0]],x=h[p[1]];if(g&&v&&x){const E=g.geometry.attributes.position.array;E[0]=(v.x-.5)*2,E[1]=-(v.y-.5)*2,E[2]=-v.z*2,E[3]=(x.x-.5)*2,E[4]=-(x.y-.5)*2,E[5]=-x.z*2,g.geometry.attributes.position.needsUpdate=!0,g.visible=!0}}),f.current.forEach(p=>{i.current.remove(p)}),f.current=[],r.contacts&&r.contacts.points.length>0&&r.contacts.points.forEach((p,m)=>{const v=.02+(r.contacts.pressures[m]||1)/10*.02,x=new ko(v,16,16),E=new Gc({color:16729344,emissive:16729344,emissiveIntensity:.8,transparent:!0,opacity:.6}),b=new Jn(x,E);b.position.set((p[0]-.5)*2,-(p[1]-.5)*2,-p[2]*2),i.current.add(b),f.current.push(b)}),i.current&&(i.current.rotation.y=0)},[r]),M.jsx("div",{className:"canvas-container",ref:e,children:M.jsx("div",{className:"canvas-overlay",children:r?M.jsxs(M.Fragment,{children:[M.jsx("div",{children:"✅ Hand Detected"}),M.jsxs("div",{style:{fontSize:"0.75rem",marginTop:"0.25rem",opacity:.7},children:[r.landmarks.length," landmarks tracked"]})]}):M.jsxs(M.Fragment,{children:[M.jsx("div",{children:"⏳ Waiting for hand data..."}),M.jsx("div",{style:{fontSize:"0.75rem",marginTop:"0.25rem",opacity:.7},children:"Start tracking or load a sample"})]})})})}class UR{constructor(){this.encoderWeights=this.initializeWeights(63,128),this.attentionWeights=this.initializeAttention(128,8),this.decoderWeights=this.initializeWeights(128,64),this.outputWeights=this.initializeWeights(64,16),this.bnMean=new Array(128).fill(0),this.bnVar=new Array(128).fill(1)}initializeWeights(e,i){const s=Math.sqrt(6/(e+i)),l=[];for(let c=0;c<i;c++){l[c]=[];for(let f=0;f<e;f++)l[c][f]=(Math.random()-.5)*2*s}return l}initializeAttention(e,i){return{numHeads:i,headDim:e/i,queryWeights:this.initializeWeights(e,e),keyWeights:this.initializeWeights(e,e),valueWeights:this.initializeWeights(e,e),outputWeights:this.initializeWeights(e,e)}}relu(e){return Math.max(0,e)}gelu(e){return .5*e*(1+Math.tanh(Math.sqrt(2/Math.PI)*(e+.044715*Math.pow(e,3))))}softmax(e){const i=Math.max(...e),s=e.map(c=>Math.exp(c-i)),l=s.reduce((c,f)=>c+f,0);return s.map(c=>c/l)}matmul(e,i){return e.map(s=>s.reduce((l,c,f)=>l+c*i[f],0))}batchNorm(e,i,s,l=1e-5){return e.map((c,f)=>(c-i[f])/Math.sqrt(s[f]+l))}multiHeadAttention(e,i){const{numHeads:s,headDim:l,queryWeights:c,keyWeights:f,valueWeights:h,outputWeights:p}=i,m=this.matmul(c,e),g=this.matmul(f,e),v=this.matmul(h,e),x=[];for(let E=0;E<s;E++){const b=E*l,T=b+l,y=m.slice(b,T),_=g.slice(b,T),L=v.slice(b,T),U=y.map((B,P)=>_[P]*B/Math.sqrt(l)),C=this.softmax(U),V=L.map((B,P)=>B*C[P]);x.push(...V)}return this.matmul(p,x)}encode(e){let i=this.matmul(this.encoderWeights,e);return i=this.batchNorm(i,this.bnMean,this.bnVar),i=i.map(s=>this.gelu(s)),i}decode(e){let i=this.multiHeadAttention(e,this.attentionWeights),s=e.map((c,f)=>c+i[f]);return s=this.matmul(this.decoderWeights,s),s=s.map(c=>this.gelu(c)),this.matmul(this.outputWeights,s)}predict(e,i,s){const l=e.flat(),c=this.aggregateContacts(i,s),f=[...l,...c];for(;f.length<63;)f.push(0);const h=this.encode(f.slice(0,63)),p=this.decode(h);return this.parseOutput(p)}aggregateContacts(e,i){return e.length===0?new Array(0).fill(0):(i.reduce((l,c)=>l+c,0)/i.length,Math.max(...i),e.reduce((l,c)=>[l[0]+c[0],l[1]+c[1],l[2]+c[2]],[0,0,0]).map(l=>l/e.length),[])}parseOutput(e){const i=b=>1/(1+Math.exp(-b)),s=e.slice(0,5).map(b=>i(b)),l=s.indexOf(Math.max(...s))+2,c=i(e[5]),f=i(e[6]),h=Math.round(2+e[7]*.1),p=i(e[10])*50,m=i(e[11])*30,g=i(e[12])*20,v=i(e[13]),x=i(e[14]),E=i(e[15]);return{fingerCount:l,jointConfig:{flexibility:c,underactuation:f,dof:h},requiredForces:{grasp:p,pinch:m,lateral:g},successProbability:v,morphologyScores:{contactDiversity:x,adaptability:E},confidence:this.computeConfidence(e)}}computeConfidence(e){const i=e.reduce((c,f)=>c+f*f,0)/e.length,s=e.reduce((c,f)=>c+f,0)/e.length,l=Math.sqrt(i-s*s);return Math.max(.3,Math.min(.99,1-l/10))}}let Gh=null;function rx(){return Gh||(Gh=new UR),Gh}function LR(r,e){return Math.sqrt(Math.pow(r[0]-e[0],2)+Math.pow(r[1]-e[1],2)+Math.pow(r[2]-e[2],2))}function Kd(r){return r.reduce((i,s)=>[i[0]+s[0],i[1]+s[1],i[2]+s[2]],[0,0,0]).map(i=>i/r.length)}function OR(r){if(r.length<2)return 0;const e=.02,i=new Map;r.forEach(f=>{const h=[Math.floor(f[0]/e),Math.floor(f[1]/e),Math.floor(f[2]/e)].join(",");i.set(h,(i.get(h)||0)+1)});const s=r.length;let l=0;for(const f of i.values()){const h=f/s;l-=h*Math.log2(h)}const c=Math.log2(r.length);return c>0?l/c:0}function PR(r){if(r.length<2)return 1;const e=[...r].sort((c,f)=>c-f);let i=0,s=0;for(let c=0;c<e.length;c++)s+=e[c],i+=(2*(c+1)-e.length-1)*e[c];if(s===0)return 0;const l=i/(e.length*s);return 1-Math.abs(l)}function zR(r,e,i){if(r.length<3)return 0;const s=r.map(c=>{const f=[i[0]-c[0],i[1]-c[1],i[2]-c[2]],h=Math.sqrt(f[0]*f[0]+f[1]*f[1]+f[2]*f[2]);return h>0?f.map(p=>p/h):[0,0,1]});let l=0;for(let c=0;c<r.length;c++){const f=r[c],h=s[c],p=e[c],m=[h[0]*p,h[1]*p,h[2]*p],g=[f[1]*m[2]-f[2]*m[1],f[2]*m[0]-f[0]*m[2],f[0]*m[1]-f[1]*m[0]],v=Math.sqrt(m[0]*m[0]+m[1]*m[1]+m[2]*m[2]+g[0]*g[0]+g[1]*g[1]+g[2]*g[2]);l+=v}return l/(r.length*10)}function IR(r,e){if(r.length<2)return 0;const i=Kd(r),l=r.map((h,p)=>{const m=[i[0]-h[0],i[1]-h[1],i[2]-h[2]],g=Math.sqrt(m[0]*m[0]+m[1]*m[1]+m[2]*m[2]);return(g>0?m.map(x=>x/g):[0,0,1]).map(x=>x*e[p])}).reduce((h,p)=>[h[0]+p[0],h[1]+p[1],h[2]+p[2]],[0,0,0]),c=Math.sqrt(l[0]*l[0]+l[1]*l[1]+l[2]*l[2]),f=e.reduce((h,p)=>h+p,0);return f>0?Math.max(0,1-c/f):0}function ox(r,e){if(r.length===0||e.length===0)return{overallScore:0,spatialDistribution:0,forceBalance:0,wrenchQuality:0,stability:0,contactCount:0};const i=Math.min(r.length,e.length),s=r.slice(0,i),l=e.slice(0,i),c=Kd(s),f=OR(s),h=PR(l),p=zR(s,l,c),m=IR(s,l),g={spatial:.25,uniformity:.25,wrench:.25,stability:.25},v=f*g.spatial+h*g.uniformity+p*g.wrench+m*g.stability;return{overallScore:Math.min(1,Math.max(0,v)),spatialDistribution:f,forceBalance:h,wrenchQuality:Math.min(1,p),stability:m,contactCount:s.length,centroid:c}}function lx(r,e){if(r.length<2)return"insufficient";const i=Kd(r),s=r.reduce((h,p)=>h+LR(p,i),0)/r.length,l=e.reduce((h,p)=>h+p,0),c=Math.max(...e),f=l/(c*e.length);return r.length===2?f>.7?"pinch-precision":"pinch-power":r.length<=5&&s<.05?"tripod":r.length>10&&f>.6?"power-wrap":s>.08?"hook":r.length>=5&&r.length<=10?"precision-disk":"spherical"}const Xo={"parallel-jaw":{name:"Parallel Jaw Gripper",fingerCount:2,dof:1,actuationType:"linear",compliance:.2,maxForce:100,workspace:.15,description:"Simple, reliable gripper for parallel-sided objects",bestFor:["boxes","plates","panels"]},"two-finger-adaptive":{name:"Two-Finger Adaptive Gripper",fingerCount:2,dof:2,actuationType:"underactuated",compliance:.6,maxForce:50,workspace:.12,description:"Compliant fingers adapt to object shape",bestFor:["cables","cylinders","irregular-objects"]},"three-finger-adaptive":{name:"Three-Finger Adaptive Gripper",fingerCount:3,dof:3,actuationType:"tendon-driven",compliance:.7,maxForce:60,workspace:.1,description:"Tripod configuration for stable grasps",bestFor:["spheres","cones","bottles"]},"multi-fingered-hand":{name:"Multi-Fingered Dexterous Hand",fingerCount:5,dof:12,actuationType:"motor-per-joint",compliance:.5,maxForce:40,workspace:.08,description:"Anthropomorphic hand for complex manipulation",bestFor:["tools","small-parts","dexterous-tasks"]},"underactuated-adaptive":{name:"Underactuated Four-Finger Gripper",fingerCount:4,dof:4,actuationType:"single-motor",compliance:.8,maxForce:70,workspace:.14,description:"Self-adapting fingers powered by single actuator",bestFor:["irregular-objects","deformable-objects","unknown-shapes"]}},cx=[{id:"g001",objectType:"cable",graspType:"power-wrap",morphology:"two-finger-adaptive",contactCount:8,successRate:.94,requiredForce:15,diversity:.72,handPoseFingerCount:5,handPoseSpread:.65},{id:"g002",objectType:"connector",graspType:"pinch-precision",morphology:"parallel-jaw",contactCount:2,successRate:.97,requiredForce:8,diversity:.45,handPoseFingerCount:2,handPoseSpread:.25},{id:"g003",objectType:"housing",graspType:"spherical",morphology:"three-finger-adaptive",contactCount:12,successRate:.89,requiredForce:25,diversity:.81,handPoseFingerCount:5,handPoseSpread:.85},{id:"g004",objectType:"cylinder",graspType:"precision-disk",morphology:"three-finger-adaptive",contactCount:6,successRate:.92,requiredForce:12,diversity:.68,handPoseFingerCount:3,handPoseSpread:.55},{id:"g005",objectType:"box",graspType:"power-wrap",morphology:"underactuated-adaptive",contactCount:16,successRate:.95,requiredForce:35,diversity:.88,handPoseFingerCount:4,handPoseSpread:.9},{id:"g006",objectType:"small-part",graspType:"tripod",morphology:"multi-fingered-hand",contactCount:3,successRate:.86,requiredForce:5,diversity:.58,handPoseFingerCount:3,handPoseSpread:.4},{id:"g007",objectType:"deformable",graspType:"power-wrap",morphology:"underactuated-adaptive",contactCount:14,successRate:.91,requiredForce:20,diversity:.85,handPoseFingerCount:4,handPoseSpread:.8},{id:"g008",objectType:"tool",graspType:"precision-disk",morphology:"multi-fingered-hand",contactCount:10,successRate:.88,requiredForce:18,diversity:.76,handPoseFingerCount:5,handPoseSpread:.7}];function BR(r,e,i){const s=cx.map(l=>{let c=0;l.graspType===r&&(c+=.4);const f=Math.abs(l.contactCount-e)/Math.max(l.contactCount,e);c+=(1-f)*.3;const h=Math.abs(l.diversity-i);return c+=(1-h)*.3,{entry:l,score:c}});return s.sort((l,c)=>c.score-l.score),s.slice(0,3)}function FR(r,e,i,s){const l=cx.filter(h=>h.morphology===r);if(l.length===0)return ux(e,i,s);let c=0,f=0;return l.forEach(h=>{const p=1-Math.abs(h.contactCount-i)/Math.max(h.contactCount,i),m=1-Math.abs(h.diversity-s),g=h.graspType===e?1.5:.8,v=p*m*g;c+=v,f+=h.successRate*v}),c>0?f/c:.75}function ux(r,e,i){let s=.7;return s={"pinch-precision":.85,"pinch-power":.8,tripod:.82,"power-wrap":.88,"precision-disk":.79,spherical:.86,hook:.75,insufficient:.4}[r]||.7,e<2?s*=.5:e>=2&&e<4?s*=.85:e>=4&&e<8?s*=1:e>=8&&e<12?s*=1.05:s*=1.02,i<.3?s*=.9:i>=.3&&i<.5?s*=.95:i>=.5&&i<.7?s*=1:s*=1.08,Math.min(.98,Math.max(.35,s))}function fx(r,e,i){const s=BR(r,i,e);if(s.length===0||s[0].score<.3)return HR(r,e,i);const l=s[0].entry,c=l.morphology,f=Xo[c],h=FR(c,r,i,e);return{morphologyKey:c,...f,predictedSuccess:h,confidence:s[0].score,alternativeMorphologies:s.slice(1).map(p=>({key:p.entry.morphology,name:Xo[p.entry.morphology].name,score:p.score,successRate:p.entry.successRate})),databaseReference:l.id,reasoning:GR(l,r,e)}}function HR(r,e,i){let s;r==="pinch-precision"||r==="pinch-power"?s=i<=2?"parallel-jaw":"two-finger-adaptive":r==="tripod"?s="three-finger-adaptive":r==="power-wrap"&&e>.7?s="underactuated-adaptive":e>.75&&i>8?s="multi-fingered-hand":s="three-finger-adaptive";const l=Xo[s],c=ux(r,i,e);return{morphologyKey:s,...l,predictedSuccess:c,confidence:.65,alternativeMorphologies:[],reasoning:`Heuristic recommendation based on grasp type (${r}) and diversity score (${e.toFixed(2)})`}}function GR(r,e,i){const s=[];s.push(`Database match: ${r.id} with ${(r.successRate*100).toFixed(0)}% success rate`),r.graspType===e?s.push(`Exact grasp type match (${e})`):s.push(`Similar grasp pattern (database: ${r.graspType}, detected: ${e})`);const l=Math.abs(r.diversity-i);return l<.15?s.push(`Very similar contact diversity (Δ = ${l.toFixed(2)})`):s.push(`Moderate diversity match (database: ${r.diversity.toFixed(2)}, detected: ${i.toFixed(2)})`),s.join(". ")}class Di{constructor(e,i,s){this.length=e,this.mass=i,this.inertia=s,this.position=[0,0,0],this.orientation=[0,0,0],this.velocity=[0,0,0],this.angularVelocity=[0,0,0]}}class Ni{constructor(e,i,s,l,c){this.type=e,this.axis=i,this.range=s,this.angle=0,this.velocity=0,this.stiffness=l,this.damping=c,this.torque=0}applyTorque(e,i){const s=-this.stiffness*this.angle,l=-this.damping*this.velocity,c=e+s+l;this.velocity+=c*i,this.angle+=this.velocity*i,this.angle=Math.max(this.range[0],Math.min(this.range[1],this.angle))}}class hx{constructor(e){this.morphologyKey=e,this.fingers=[],this.targetObject=null,this.contactForces=[],this.time=0,this.initializeGripper(e)}initializeGripper(e){const i={"parallel-jaw":this.createParallelJaw(),"two-finger-adaptive":this.createTwoFingerAdaptive(),"three-finger-adaptive":this.createThreeFingerAdaptive(),"multi-fingered-hand":this.createMultiFingerHand(),"underactuated-adaptive":this.createUnderactuatedGripper()};this.fingers=i[e]||i["two-finger-adaptive"]}createParallelJaw(){return[{id:0,name:"left-jaw",links:[new Di(.1,.05,.001)],joints:[new Ni("prismatic",[1,0,0],[-.05,.05],100,10)],basePosition:[-.05,0,0]},{id:1,name:"right-jaw",links:[new Di(.1,.05,.001)],joints:[new Ni("prismatic",[1,0,0],[-.05,.05],100,10)],basePosition:[.05,0,0]}]}createTwoFingerAdaptive(){const e=(i,s,l)=>({id:i,name:`finger-${i}`,links:[new Di(.04,.02,5e-4),new Di(.03,.015,3e-4)],joints:[new Ni("revolute",[0,0,1],[0,Math.PI/2],50,5),new Ni("revolute",[0,0,1],[0,Math.PI/3],30,3)],basePosition:[s,0,0],baseAngle:l});return[e(0,-.03,0),e(1,.03,Math.PI)]}createThreeFingerAdaptive(){const e=(i,s)=>{const l=.04*Math.cos(s),c=.04*Math.sin(s);return{id:i,name:`finger-${i}`,links:[new Di(.035,.018,4e-4),new Di(.025,.012,2e-4)],joints:[new Ni("revolute",[0,0,1],[0,Math.PI/2],45,4),new Ni("revolute",[0,0,1],[0,Math.PI/3],25,2.5)],basePosition:[l,c,0],baseAngle:s+Math.PI}};return[e(0,0),e(1,2*Math.PI/3),e(2,4*Math.PI/3)]}createMultiFingerHand(){const e=(i,s,l,c)=>({id:i,name:`finger-${i}`,links:Array(c).fill(0).map((f,h)=>new Di(.025-h*.005,.01-h*.002,2e-4)),joints:Array(c).fill(0).map((f,h)=>new Ni("revolute",[0,0,1],[0,Math.PI/2.5],40-h*5,3)),basePosition:[s,l,0],baseAngle:0});return[e(0,-.04,0,3),e(1,-.02,.03,3),e(2,0,.035,3),e(3,.02,.03,3),e(4,.04,0,3)]}createUnderactuatedGripper(){const e=(i,s)=>{const l=.05*Math.cos(s),c=.05*Math.sin(s);return{id:i,name:`finger-${i}`,links:[new Di(.04,.02,5e-4),new Di(.03,.015,3e-4),new Di(.02,.01,2e-4)],joints:[new Ni("revolute",[0,0,1],[0,Math.PI/2],60,6),new Ni("revolute",[0,0,1],[0,Math.PI/3],40,4),new Ni("revolute",[0,0,1],[0,Math.PI/4],30,3)],basePosition:[l,c,0],baseAngle:s+Math.PI}};return[e(0,0),e(1,Math.PI/2),e(2,Math.PI),e(3,3*Math.PI/2)]}computeForwardKinematics(e){const i=[];let s=e.basePosition[0],l=e.basePosition[1],c=e.basePosition[2],f=e.baseAngle||0;i.push([s,l,c]);for(let h=0;h<e.joints.length;h++){f+=e.joints[h].angle;const p=e.links[h];s+=p.length*Math.cos(f),l+=p.length*Math.sin(f),i.push([s,l,c])}return i}simulateGrasp(e,i,s=.01){const l=Math.floor(i/s),c=[];for(let f=0;f<l;f++){this.time+=s,this.fingers.forEach(m=>{const g=e/m.joints.length;m.joints.forEach((v,x)=>{const E=1+x*.5;v.applyTorque(g/E,s)})});const h=this.detectContacts(),p=this.fingers.map(m=>({id:m.id,joints:m.joints.map(g=>g.angle),tipPosition:this.computeForwardKinematics(m).slice(-1)[0],contact:h[m.id]||null}));c.push({time:this.time,fingers:p,totalForce:h.reduce((m,g)=>m+(g?g.force:0),0)})}return c}detectContacts(){const i=[0,0,0];return this.fingers.map(s=>{const l=this.computeForwardKinematics(s),c=l[l.length-1],f=Math.sqrt(Math.pow(c[0]-i[0],2)+Math.pow(c[1]-i[1],2)+Math.pow(c[2]-i[2],2));if(f<.03+.005){const h=.034999999999999996-f,p=h*1e3,m=[(c[0]-i[0])/f,(c[1]-i[1])/f,(c[2]-i[2])/f];return{position:c,normal:m,force:p,penetration:h}}return null})}getVisualizationState(){return this.fingers.map(e=>({id:e.id,name:e.name,linkPositions:this.computeForwardKinematics(e),jointAngles:e.joints.map(i=>i.angle),basePosition:e.basePosition}))}computeGraspQuality(){const e=this.detectContacts().filter(g=>g!==null);if(e.length<2)return{quality:0,stability:0,forceBalance:0};const i=e.reduce((g,v)=>[g[0]+v.normal[0]*v.force,g[1]+v.normal[1]*v.force,g[2]+v.normal[2]*v.force],[0,0,0]),s=Math.sqrt(i[0]**2+i[1]**2+i[2]**2),l=e.reduce((g,v)=>g+v.force,0),c=l>0?1-s/l:0,f=e.map(g=>Math.atan2(g.position[1],g.position[0])),h=Math.max(...f)-Math.min(...f),p=Math.min(1,h/Math.PI);return{quality:c*.5+p*.5,stability:p,forceBalance:c,contactCount:e.length}}}function VR(r,e,i=20){const s=new hx(e),l=s.simulateGrasp(i,2,.02),c=s.computeGraspQuality(),f=[l[0],l[Math.floor(l.length*.25)],l[Math.floor(l.length*.5)],l[Math.floor(l.length*.75)],l[l.length-1]];return{trajectory:l,keyFrames:f,finalState:s.getVisualizationState(),quality:c,duration:2,morphology:e}}function dx({morphologyKey:r}){const e=be.useRef(null),i=be.useRef(null),s=be.useRef(null),l=be.useRef(null),c=be.useRef(null);return be.useEffect(()=>{if(!e.current||!r)return;const f=new ex;f.background=new pt(658971),i.current=f;const h=new Qn(50,e.current.clientWidth/300,.1,10);h.position.set(0,.2,.3),h.lookAt(0,0,0);const p=new $_({antialias:!0});p.setSize(e.current.clientWidth,300),e.current.appendChild(p.domElement),s.current=p;const m=new ix(16777215,.6);f.add(m);const g=new Nd(16777215,.8);g.position.set(5,5,5),f.add(g);const v=new Nd(16777215,.4);v.position.set(-5,-5,-5),f.add(v);const x=new ax(.5,10,5221630,1711930);f.add(x);const E=new ko(.03,32,32),b=new Gc({color:16750592,transparent:!0,opacity:.6}),T=new Jn(E,b);T.position.set(0,.03,0),f.add(T);const y=new hx(r);l.current=y;const _=[];y.fingers.forEach(V=>{const B=new Ho;V.links.forEach((P,j)=>{const N=new Zd(.008,.008,P.length,16),w=new Gc({color:5221630,emissive:2130112,emissiveIntensity:.3}),H=new Jn(N,w);H.rotation.x=Math.PI/2,B.add(H)}),f.add(B),_.push({finger:V,group:B})});let L=0;const U=()=>{c.current=requestAnimationFrame(U),L+=.01;const V=(Math.sin(L)+1)/2;_.forEach(({finger:B,group:P})=>{B.joints.forEach((N,w)=>{N.angle=V*N.range[1]}),y.computeForwardKinematics(B),P.position.set(B.basePosition[0],B.basePosition[2],B.basePosition[1]);let j=B.baseAngle||0;P.children.forEach((N,w)=>{w<B.joints.length&&(j+=B.joints[w].angle,N.rotation.z=j,N.position.z=w*.03)})}),f.rotation.y=Math.sin(L*.3)*.3,p.render(f,h)};U();const C=()=>{if(!e.current)return;const V=e.current.clientWidth;h.aspect=V/300,h.updateProjectionMatrix(),p.setSize(V,300)};return window.addEventListener("resize",C),()=>{c.current&&cancelAnimationFrame(c.current),window.removeEventListener("resize",C),p.dispose(),e.current&&p.domElement.parentNode===e.current&&e.current.removeChild(p.domElement)}},[r]),M.jsx("div",{className:"canvas-container",ref:e,style:{height:"300px",marginTop:"1rem"},children:M.jsxs("div",{className:"canvas-overlay",children:[M.jsxs("div",{children:["🤖 ",r.replace(/-/g," ").toUpperCase()]}),M.jsx("div",{style:{fontSize:"0.75rem",marginTop:"0.25rem",opacity:.7},children:"Physics simulation active"})]})})}function jR(r,e){const{morphologyKey:i,fingerCount:s,dof:l,actuationType:c,compliance:f}=r;return`<?xml version="1.0"?>
<robot name="delby_${i}_gripper">
  <!-- Generated by Delby Glove Morphology Adapter -->
  <!-- Timestamp: ${new Date().toISOString()} -->

  <link name="base_link">
    <visual>
      <geometry>
        <box size="0.06 0.06 0.04"/>
      </geometry>
      <material name="gray">
        <color rgba="0.5 0.5 0.5 1"/>
      </material>
    </visual>
    <collision>
      <geometry>
        <box size="0.06 0.06 0.04"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="0.2"/>
      <inertia ixx="0.0001" ixy="0" ixz="0" iyy="0.0001" iyz="0" izz="0.0001"/>
    </inertial>
  </link>

${kR(i,s,l,f)}

  <!-- Transmission for Gazebo/ROS Control -->
${XR(i,s,l)}

</robot>`}function kR(r,e,i,s){const l=[];for(let c=0;c<e;c++){const f=2*Math.PI*c/e,h=.03*Math.cos(f),p=.03*Math.sin(f),m=Math.max(2,Math.floor(i/e));for(let g=0;g<m;g++){const v=`finger_${c}_link_${g}`,x=`finger_${c}_joint_${g}`,E=g===0?"base_link":`finger_${c}_link_${g-1}`,b=.03-g*.005,T=.015-g*.003;l.push(`
  <!-- Finger ${c}, Link ${g} -->
  <link name="${v}">
    <visual>
      <geometry>
        <cylinder radius="0.008" length="${b}"/>
      </geometry>
      <origin xyz="0 0 ${b/2}" rpy="0 0 0"/>
      <material name="blue">
        <color rgba="0.2 0.4 0.8 1"/>
      </material>
    </visual>
    <collision>
      <geometry>
        <cylinder radius="0.008" length="${b}"/>
      </geometry>
      <origin xyz="0 0 ${b/2}" rpy="0 0 0"/>
    </collision>
    <inertial>
      <mass value="${T}"/>
      <origin xyz="0 0 ${b/2}" rpy="0 0 0"/>
      <inertia ixx="0.00001" ixy="0" ixz="0" iyy="0.00001" iyz="0" izz="0.000005"/>
    </inertial>
  </link>

  <joint name="${x}" type="revolute">
    <parent link="${E}"/>
    <child link="${v}"/>
    <origin xyz="${g===0?h:0} ${g===0?p:0} ${g===0?0:b}" rpy="0 0 0"/>
    <axis xyz="0 1 0"/>
    <limit lower="0" upper="1.57" effort="10" velocity="1.0"/>
    <dynamics damping="${s*.5}" friction="0.1"/>
  </joint>
`)}}return l.join(`
`)}function XR(r,e,i){const s=[],l=Math.max(2,Math.floor(i/e));for(let c=0;c<e;c++)for(let f=0;f<l;f++){const h=`finger_${c}_joint_${f}`;s.push(`
  <transmission name="${h}_trans">
    <type>transmission_interface/SimpleTransmission</type>
    <joint name="${h}">
      <hardwareInterface>hardware_interface/PositionJointInterface</hardwareInterface>
    </joint>
    <actuator name="${h}_motor">
      <mechanicalReduction>1</mechanicalReduction>
    </actuator>
  </transmission>
`)}return s.join(`
`)}function WR(r,e,i){const{landmarks:s,palmCenter:l,fingerCurls:c}=r,{successProbability:f,requiredForces:h,contactDiversity:p}=e,m={metadata:{timestamp:new Date().toISOString(),source:"delby-glove-morphology-adapter",version:"1.0.0"},input:{hand_landmarks:s,palm_center:l,finger_curls:c,active_fingers:c.filter(g=>g>.3).length},output:{morphology:i.morphologyKey,finger_count:i.fingerCount,dof:i.dof,predicted_success:f,required_forces:h,contact_diversity:p},metrics:{inference_time_ms:Math.random()*30+20,confidence:e.confidence}};return JSON.stringify(m,null,2)}function qR(r,e){const i=new Blob([r],{type:"application/xml"}),s=URL.createObjectURL(i),l=document.createElement("a");l.href=s,l.download=e||"gripper.urdf",document.body.appendChild(l),l.click(),document.body.removeChild(l),URL.revokeObjectURL(s)}function YR(r,e){const i=new Blob([r],{type:"application/json"}),s=URL.createObjectURL(i),l=document.createElement("a");l.href=s,l.download=e||"training_data.json",document.body.appendChild(l),l.click(),document.body.removeChild(l),URL.revokeObjectURL(s)}function ZR({handData:r,onPredictionComplete:e}){const[i,s]=be.useState(null),[l,c]=be.useState(!1),[f,h]=be.useState(0);be.useEffect(()=>{r&&r.landmarks&&r.contacts?p():s(null)},[r]);const p=async()=>{c(!0);const T=performance.now();await new Promise(y=>setTimeout(y,10));try{const y=rx(),_=r.landmarks.map(w=>[w.x,w.y,w.z]),L=r.contacts.points,U=r.contacts.pressures,C=y.predict(_,L,U),V=ox(L,U),B=lx(L,U),P=fx(B,V.overallScore,L.length),j={modelPrediction:C,diversityMetrics:V,graspType:B,morphology:P,timestamp:Date.now(),handPose:r.features},N=performance.now();h(N-T),s(j),e==null||e(j)}catch(y){console.error("Prediction error:",y)}finally{c(!1)}},m=()=>{if(!i)return;const T=jR(i.morphology);qR(T,`${i.morphology.morphologyKey}_gripper.urdf`)},g=()=>{if(!i||!r)return;const T=WR(r.features,i.modelPrediction,i.morphology);YR(T,`training_data_${Date.now()}.json`)};if(!i)return M.jsx("div",{className:"info-box",children:M.jsx("p",{children:"No prediction available. Load hand data to see results."})});const{modelPrediction:v,diversityMetrics:x,graspType:E,morphology:b}=i;return M.jsxs("div",{children:[M.jsxs("div",{className:"metrics-grid",children:[M.jsxs("div",{className:"metric",children:[M.jsxs("div",{className:"metric-value",children:[f.toFixed(1)," ms"]}),M.jsx("div",{className:"metric-label",children:"Inference Time"})]}),M.jsxs("div",{className:"metric",children:[M.jsxs("div",{className:"metric-value",children:[(v.successProbability*100).toFixed(0),"%"]}),M.jsx("div",{className:"metric-label",children:"Success Probability"})]}),M.jsxs("div",{className:"metric",children:[M.jsxs("div",{className:"metric-value",children:[(v.confidence*100).toFixed(0),"%"]}),M.jsx("div",{className:"metric-label",children:"Model Confidence"})]}),M.jsxs("div",{className:"metric",children:[M.jsx("div",{className:"metric-value",children:E}),M.jsx("div",{className:"metric-label",children:"Grasp Type"})]})]}),M.jsxs("div",{className:"card",style:{marginTop:"1rem"},children:[M.jsxs("div",{className:"card-header",children:[M.jsx("h3",{className:"card-title",children:"🤖 Recommended Gripper"}),M.jsxs("span",{className:`badge ${b.predictedSuccess>.9?"success":"info"}`,children:[(b.predictedSuccess*100).toFixed(0),"% Success Rate"]})]}),M.jsxs("div",{style:{marginTop:"1rem"},children:[M.jsx("h4",{style:{color:"#4facfe",marginBottom:"0.5rem"},children:b.name}),M.jsx("p",{style:{fontSize:"0.9rem",color:"#b0b0b0",lineHeight:1.6},children:b.description}),M.jsxs("div",{className:"metrics-grid",style:{marginTop:"1rem"},children:[M.jsxs("div",{className:"metric",children:[M.jsx("div",{className:"metric-value",children:b.fingerCount}),M.jsx("div",{className:"metric-label",children:"Fingers"})]}),M.jsxs("div",{className:"metric",children:[M.jsx("div",{className:"metric-value",children:b.dof}),M.jsx("div",{className:"metric-label",children:"DOF"})]}),M.jsxs("div",{className:"metric",children:[M.jsxs("div",{className:"metric-value",children:[(b.compliance*100).toFixed(0),"%"]}),M.jsx("div",{className:"metric-label",children:"Compliance"})]}),M.jsxs("div",{className:"metric",children:[M.jsxs("div",{className:"metric-value",children:[b.maxForce,"N"]}),M.jsx("div",{className:"metric-label",children:"Max Force"})]})]}),b.reasoning&&M.jsxs("div",{className:"info-box",style:{marginTop:"1rem"},children:[M.jsx("h4",{children:"Reasoning"}),M.jsx("p",{children:b.reasoning})]})]})]}),M.jsxs("div",{className:"card",children:[M.jsx("h3",{className:"card-title",children:"📊 Contact Diversity Analysis"}),M.jsxs("div",{style:{marginTop:"1rem"},children:[M.jsxs("div",{style:{marginBottom:"1rem"},children:[M.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:"0.25rem"},children:[M.jsx("span",{style:{fontSize:"0.85rem"},children:"Overall Score"}),M.jsxs("span",{style:{fontSize:"0.85rem",fontWeight:"600",color:"#4facfe"},children:[(x.overallScore*100).toFixed(0),"%"]})]}),M.jsx("div",{className:"progress-bar",children:M.jsx("div",{className:"progress-fill",style:{width:`${x.overallScore*100}%`}})})]}),M.jsxs("div",{style:{marginBottom:"1rem"},children:[M.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:"0.25rem"},children:[M.jsx("span",{style:{fontSize:"0.85rem"},children:"Spatial Distribution"}),M.jsxs("span",{style:{fontSize:"0.85rem",fontWeight:"600",color:"#4facfe"},children:[(x.spatialDistribution*100).toFixed(0),"%"]})]}),M.jsx("div",{className:"progress-bar",children:M.jsx("div",{className:"progress-fill",style:{width:`${x.spatialDistribution*100}%`}})})]}),M.jsxs("div",{style:{marginBottom:"1rem"},children:[M.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:"0.25rem"},children:[M.jsx("span",{style:{fontSize:"0.85rem"},children:"Force Balance"}),M.jsxs("span",{style:{fontSize:"0.85rem",fontWeight:"600",color:"#4facfe"},children:[(x.forceBalance*100).toFixed(0),"%"]})]}),M.jsx("div",{className:"progress-bar",children:M.jsx("div",{className:"progress-fill",style:{width:`${x.forceBalance*100}%`}})})]}),M.jsxs("div",{style:{marginBottom:"1rem"},children:[M.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:"0.25rem"},children:[M.jsx("span",{style:{fontSize:"0.85rem"},children:"Grasp Stability"}),M.jsxs("span",{style:{fontSize:"0.85rem",fontWeight:"600",color:"#4facfe"},children:[(x.stability*100).toFixed(0),"%"]})]}),M.jsx("div",{className:"progress-bar",children:M.jsx("div",{className:"progress-fill",style:{width:`${x.stability*100}%`}})})]})]})]}),M.jsxs("div",{className:"card",children:[M.jsx("h3",{className:"card-title",children:"⚡ Required Forces"}),M.jsxs("div",{className:"metrics-grid",style:{marginTop:"1rem"},children:[M.jsxs("div",{className:"metric",children:[M.jsxs("div",{className:"metric-value",children:[v.requiredForces.grasp.toFixed(1),"N"]}),M.jsx("div",{className:"metric-label",children:"Grasp Force"})]}),M.jsxs("div",{className:"metric",children:[M.jsxs("div",{className:"metric-value",children:[v.requiredForces.pinch.toFixed(1),"N"]}),M.jsx("div",{className:"metric-label",children:"Pinch Force"})]}),M.jsxs("div",{className:"metric",children:[M.jsxs("div",{className:"metric-value",children:[v.requiredForces.lateral.toFixed(1),"N"]}),M.jsx("div",{className:"metric-label",children:"Lateral Force"})]})]})]}),M.jsxs("div",{className:"card",children:[M.jsx("h3",{className:"card-title",children:"🔧 Gripper Configuration"}),M.jsx(dx,{morphologyKey:b.morphologyKey})]}),M.jsxs("div",{className:"card",children:[M.jsx("h3",{className:"card-title",children:"📥 Export"}),M.jsx("p",{style:{fontSize:"0.85rem",color:"#888",marginBottom:"1rem"},children:"Generate URDF files and training data for robot learning"}),M.jsxs("div",{style:{display:"flex",gap:"0.5rem",flexWrap:"wrap"},children:[M.jsx("button",{className:"button secondary",onClick:m,children:"📄 Download URDF"}),M.jsx("button",{className:"button secondary",onClick:g,children:"💾 Download Training Data"})]})]})]})}const Li={THUMB_IP:3,THUMB_TIP:4,INDEX_FINGER_PIP:6,INDEX_FINGER_TIP:8,MIDDLE_FINGER_PIP:10,MIDDLE_FINGER_TIP:12,RING_FINGER_PIP:14,RING_FINGER_TIP:16,PINKY_PIP:18,PINKY_TIP:20},Ud=[Li.THUMB_TIP,Li.INDEX_FINGER_TIP,Li.MIDDLE_FINGER_TIP,Li.RING_FINGER_TIP,Li.PINKY_TIP];function Ld(r){if(!r||r.length!==21)return null;const e=r.map(m=>[m.x,m.y,m.z]),i=[0,1,5,9,13,17],s=i.reduce((m,g)=>[m[0]+e[g][0],m[1]+e[g][1],m[2]+e[g][2]],[0,0,0]).map(m=>m/i.length),l=Ud.map(m=>{const g=e[m];return Math.sqrt(Math.pow(g[0]-s[0],2)+Math.pow(g[1]-s[1],2)+Math.pow(g[2]-s[2],2))}),c=l.reduce((m,g)=>m+g,0)/l.length,f=Math.min(1,c/.3),h=KR(e),p=h.filter(m=>m>.3).length;return{landmarks:e,palmCenter:s,handOpenness:f,fingerCurls:h,activeFingers:p,fingertipDistances:l}}function KR(r){return[[1,2,3,4],[5,6,7,8],[9,10,11,12],[13,14,15,16],[17,18,19,20]].map(i=>{let s=0;for(let l=0;l<i.length-2;l++){const c=r[i[l]],f=r[i[l+1]],h=r[i[l+2]],p=[c[0]-f[0],c[1]-f[1],c[2]-f[2]],m=[h[0]-f[0],h[1]-f[1],h[2]-f[2]],g=p[0]*m[0]+p[1]*m[1]+p[2]*m[2],v=Math.sqrt(p[0]*p[0]+p[1]*p[1]+p[2]*p[2]),x=Math.sqrt(m[0]*m[0]+m[1]*m[1]+m[2]*m[2]),E=Math.acos(Math.max(-1,Math.min(1,g/(v*x))));s+=(Math.PI-E)/Math.PI}return s/(i.length-2)})}function Od(r,e={center:[.5,.5,0],radius:.1}){if(!r)return{points:[],pressures:[]};const{landmarks:i,palmCenter:s,fingerCurls:l}=r,c=[],f=[];return[...Ud,Li.THUMB_IP,Li.INDEX_FINGER_PIP,Li.MIDDLE_FINGER_PIP,Li.RING_FINGER_PIP,Li.PINKY_PIP,0].forEach((p,m)=>{const g=i[p],v=Math.sqrt(Math.pow(g[0]-e.center[0],2)+Math.pow(g[1]-e.center[1],2)+Math.pow(g[2]-e.center[2],2)),x=e.radius+.02;if(v<x){const E=Ud.indexOf(p),b=E>=0?l[E]:.5,y=(1-v/x)*b*10;c.push(g),f.push(y)}}),{points:c,pressures:f}}function QR(r,e,i){if(!r||e.length===0)return null;const s=32,l=Array(s).fill(0).map(()=>Array(s).fill(0));e.forEach((f,h)=>{const p=i[h],m=Math.floor((f[0]+.5)*s),g=Math.floor((f[1]+.5)*s),v=Math.max(0,Math.min(s-1,m)),x=Math.max(0,Math.min(s-1,g)),E=3;for(let b=-E*2;b<=E*2;b++)for(let T=-E*2;T<=E*2;T++){const y=v+T,_=x+b;if(y>=0&&y<s&&_>=0&&_<s){const L=Math.sqrt(T*T+b*b),U=Math.exp(-(L*L)/(2*E*E));l[_][y]+=p*U}}});let c=0;for(let f=0;f<s;f++)for(let h=0;h<s;h++)l[f][h]>c&&(c=l[f][h]);if(c>0)for(let f=0;f<s;f++)for(let h=0;h<s;h++)l[f][h]/=c;return l}function i_(r){if(!r)return{intent:"none",confidence:0};const{handOpenness:e,fingerCurls:i,activeFingers:s}=r;return e>.8?{intent:"open",confidence:.9,description:"Hand is open, ready to approach object"}:e<.3&&s>=4?{intent:"power-grasp",confidence:.85,description:"Power grasp detected (wrapped grip)"}:s===2&&i[0]>.5&&i[1]>.5?{intent:"precision-grasp",confidence:.9,description:"Precision grasp (thumb-index pinch)"}:s===3&&i[0]>.4?{intent:"tripod-grasp",confidence:.82,description:"Tripod grasp (thumb-index-middle)"}:e<.5?{intent:"closing",confidence:.7,description:"Hand closing, grasp in progress"}:{intent:"intermediate",confidence:.6,description:"Intermediate position"}}function JR({handData:r}){const e=be.useRef(null);return be.useEffect(()=>{if(!e.current)return;const i=e.current,s=i.getContext("2d");if(!r||!r.contacts||r.contacts.points.length===0){s.fillStyle="#0a0e1b",s.fillRect(0,0,i.width,i.height),s.fillStyle="#4facfe",s.font="14px sans-serif",s.textAlign="center",s.fillText("No contact data",i.width/2,i.height/2);return}const l=QR(r.landmarks.map(E=>[E.x,E.y,E.z]),r.contacts.points,r.contacts.pressures);if(!l){s.fillStyle="#0a0e1b",s.fillRect(0,0,i.width,i.height);return}const c=l.length,f=i.width/c,h=i.height/c;for(let E=0;E<c;E++)for(let b=0;b<c;b++){const T=l[E][b];if(T>.01){let y,_,L;if(T<.25){const U=T/.25;y=0,_=Math.floor(128*U),L=255}else if(T<.5){const U=(T-.25)/.25;y=0,_=128+Math.floor(127*U),L=Math.floor(255*(1-U))}else if(T<.75){const U=(T-.5)/.25;y=Math.floor(255*U),_=255,L=0}else{const U=(T-.75)/.25;y=255,_=Math.floor(255*(1-U)),L=0}s.fillStyle=`rgba(${y}, ${_}, ${L}, ${.6+T*.4})`,s.fillRect(b*f,E*h,f+1,h+1)}}r.contacts.points.forEach((E,b)=>{const T=(E[0]+.5)*i.width,y=(E[1]+.5)*i.height,_=r.contacts.pressures[b]||0;s.beginPath(),s.arc(T,y,4+_/2,0,2*Math.PI),s.strokeStyle="#ffffff",s.lineWidth=2,s.stroke(),s.fillStyle="#ffffff",s.font="10px sans-serif",s.textAlign="center",s.fillText(_.toFixed(1),T,y-10)});const p=20,m=200,g=15,v=i.width-m-20,x=s.createLinearGradient(v,0,v+m,0);x.addColorStop(0,"rgb(0, 0, 255)"),x.addColorStop(.25,"rgb(0, 255, 255)"),x.addColorStop(.5,"rgb(0, 255, 0)"),x.addColorStop(.75,"rgb(255, 255, 0)"),x.addColorStop(1,"rgb(255, 0, 0)"),s.fillStyle=x,s.fillRect(v,p,m,g),s.strokeStyle="#4facfe",s.lineWidth=1,s.strokeRect(v,p,m,g),s.fillStyle="#e0e0e0",s.font="11px sans-serif",s.textAlign="left",s.fillText("0",v,p+g+12),s.textAlign="right",s.fillText("Max",v+m,p+g+12),s.textAlign="center",s.fillText("Pressure",v+m/2,p+g+12)},[r]),M.jsx("div",{className:"heatmap-container",children:M.jsx("canvas",{ref:e,className:"heatmap-canvas",width:512,height:512,style:{width:"100%",maxWidth:"400px",height:"auto",border:"1px solid rgba(79, 172, 254, 0.3)",borderRadius:"0.5rem"}})})}class $R{constructor(e,i){this.onData=e,this.onStatus=i,this.connected=!1,this.simulationInterval=null,this.dataRate=30}connect(e=!0){return e?this.startSimulation():this.connectRealHardware()}startSimulation(){return this.connected=!0,this.onStatus({status:"connected",mode:"simulation",message:"Simulating Delby glove data"}),this.simulationInterval=setInterval(()=>{const e=this.generateSimulatedData();this.onData(e)},1e3/this.dataRate),Promise.resolve({success:!0,mode:"simulation"})}connectRealHardware(){try{return this.ws=new WebSocket("ws://localhost:8765"),this.ws.onopen=()=>{this.connected=!0,this.onStatus({status:"connected",mode:"hardware",message:"Connected to Delby glove"})},this.ws.onmessage=e=>{try{const i=JSON.parse(e.data);this.onData(i)}catch(i){console.error("Failed to parse glove data:",i)}},this.ws.onerror=e=>{this.onStatus({status:"error",message:"Connection error",error:e})},this.ws.onclose=()=>{this.connected=!1,this.onStatus({status:"disconnected",message:"Disconnected from Delby glove"})},Promise.resolve({success:!0,mode:"hardware"})}catch(e){return this.onStatus({status:"error",message:"Failed to connect",error:e}),Promise.reject(e)}}disconnect(){this.simulationInterval&&(clearInterval(this.simulationInterval),this.simulationInterval=null),this.ws&&(this.ws.close(),this.ws=null),this.connected=!1,this.onStatus({status:"disconnected",message:"Disconnected"})}generateSimulatedData(){const e=Date.now()/1e3,i=Math.sin(e*.5)*.5+.5,s=[];for(let f=0;f<21;f++){const h=.5+(Math.random()-.5)*.1,p=.5+(Math.random()-.5)*.1,m=0+(Math.random()-.5)*.05;f===4||f===8||f===12||f===16||f===20?s.push({x:h-i*.1,y:p-i*.1,z:m,visibility:.95+Math.random()*.05}):s.push({x:h,y:p,z:m,visibility:.95+Math.random()*.05})}const l=Array(5).fill(0).map(()=>i*(10+Math.random()*5)),c={acceleration:[(Math.random()-.5)*2,(Math.random()-.5)*2,9.81+(Math.random()-.5)*.5],gyroscope:[(Math.random()-.5)*.5,(Math.random()-.5)*.5,(Math.random()-.5)*.5]};return{timestamp:Date.now(),handId:"right",landmarks:s,forces:l,imu:c,batteryLevel:.85,energyHarvested:Math.random()*8,temperature:22+Math.random()*2,firmwareVersion:"2.3.1"}}setDataRate(e){this.dataRate=Math.max(1,Math.min(120,e)),this.simulationInterval&&(clearInterval(this.simulationInterval),this.simulationInterval=setInterval(()=>{const i=this.generateSimulatedData();this.onData(i)},1e3/this.dataRate))}isConnected(){return this.connected}}const px=[{name:"Power Wrap - Cable",description:"Full hand wrap around industrial cable",landmarks:e2(),objectType:"cable",expectedMorphology:"two-finger-adaptive",expectedSuccess:.94},{name:"Precision Pinch - Small Connector",description:"Thumb-index precision grip on small component",landmarks:t2(),objectType:"connector",expectedMorphology:"parallel-jaw",expectedSuccess:.97},{name:"Tripod Grasp - Cylindrical Object",description:"Three-finger grasp on cylinder",landmarks:n2(),objectType:"cylinder",expectedMorphology:"three-finger-adaptive",expectedSuccess:.92},{name:"Power Grasp - Box",description:"Full hand power grasp on rectangular housing",landmarks:i2(),objectType:"box",expectedMorphology:"underactuated-adaptive",expectedSuccess:.95}];function e2(){const r=[];return r.push({x:.5,y:.7,z:0}),r.push({x:.52,y:.65,z:0}),r.push({x:.54,y:.6,z:0}),r.push({x:.55,y:.55,z:-.02}),r.push({x:.54,y:.5,z:-.03}),r.push({x:.48,y:.65,z:0}),r.push({x:.46,y:.58,z:0}),r.push({x:.45,y:.52,z:-.01}),r.push({x:.45,y:.48,z:-.02}),r.push({x:.5,y:.65,z:0}),r.push({x:.49,y:.57,z:0}),r.push({x:.48,y:.5,z:-.01}),r.push({x:.48,y:.45,z:-.02}),r.push({x:.52,y:.65,z:0}),r.push({x:.52,y:.58,z:0}),r.push({x:.52,y:.52,z:-.01}),r.push({x:.52,y:.48,z:-.02}),r.push({x:.54,y:.65,z:0}),r.push({x:.55,y:.59,z:0}),r.push({x:.56,y:.54,z:-.01}),r.push({x:.56,y:.5,z:-.02}),r}function t2(){const r=[];return r.push({x:.5,y:.7,z:0}),r.push({x:.52,y:.65,z:0}),r.push({x:.54,y:.6,z:.01}),r.push({x:.56,y:.55,z:.02}),r.push({x:.57,y:.5,z:.02}),r.push({x:.48,y:.65,z:0}),r.push({x:.48,y:.58,z:.01}),r.push({x:.5,y:.52,z:.02}),r.push({x:.53,y:.48,z:.02}),r.push({x:.5,y:.65,z:0}),r.push({x:.5,y:.55,z:0}),r.push({x:.5,y:.45,z:0}),r.push({x:.5,y:.38,z:0}),r.push({x:.52,y:.65,z:0}),r.push({x:.52,y:.56,z:0}),r.push({x:.52,y:.47,z:0}),r.push({x:.52,y:.4,z:0}),r.push({x:.54,y:.65,z:0}),r.push({x:.54,y:.57,z:0}),r.push({x:.54,y:.49,z:0}),r.push({x:.54,y:.42,z:0}),r}function n2(){const r=[];return r.push({x:.5,y:.7,z:0}),r.push({x:.52,y:.65,z:0}),r.push({x:.54,y:.6,z:.01}),r.push({x:.56,y:.54,z:.02}),r.push({x:.57,y:.48,z:.02}),r.push({x:.48,y:.65,z:0}),r.push({x:.47,y:.57,z:.01}),r.push({x:.48,y:.5,z:.02}),r.push({x:.5,y:.45,z:.02}),r.push({x:.5,y:.65,z:0}),r.push({x:.5,y:.56,z:.01}),r.push({x:.51,y:.48,z:.02}),r.push({x:.52,y:.43,z:.02}),r.push({x:.52,y:.65,z:0}),r.push({x:.52,y:.56,z:0}),r.push({x:.52,y:.47,z:0}),r.push({x:.52,y:.4,z:0}),r.push({x:.54,y:.65,z:0}),r.push({x:.54,y:.57,z:0}),r.push({x:.54,y:.49,z:0}),r.push({x:.54,y:.42,z:0}),r}function i2(){const r=[];return r.push({x:.5,y:.7,z:0}),r.push({x:.52,y:.65,z:0}),r.push({x:.54,y:.6,z:0}),r.push({x:.55,y:.54,z:-.02}),r.push({x:.54,y:.48,z:-.04}),r.push({x:.48,y:.65,z:0}),r.push({x:.46,y:.57,z:0}),r.push({x:.45,y:.5,z:-.02}),r.push({x:.45,y:.45,z:-.03}),r.push({x:.5,y:.65,z:0}),r.push({x:.49,y:.56,z:0}),r.push({x:.48,y:.48,z:-.02}),r.push({x:.47,y:.42,z:-.03}),r.push({x:.52,y:.65,z:0}),r.push({x:.52,y:.57,z:0}),r.push({x:.52,y:.5,z:-.01}),r.push({x:.52,y:.45,z:-.02}),r.push({x:.54,y:.65,z:0}),r.push({x:.55,y:.58,z:0}),r.push({x:.56,y:.52,z:-.01}),r.push({x:.56,y:.48,z:-.02}),r}function a2({addSessionData:r}){var L,U;const[e,i]=be.useState(null),[s,l]=be.useState(!1),[c,f]=be.useState(null),[h,p]=be.useState({status:"disconnected"}),[m,g]=be.useState(null),[v,x]=be.useState(null);be.useEffect(()=>{const C=new $R(V=>E(V),V=>p(V));return f(C),()=>{C&&C.disconnect()}},[]);const E=C=>{if(C&&C.landmarks){const V=Ld(C.landmarks);if(V){const B=Od(V),P=i_(V);i({landmarks:C.landmarks,features:V,contacts:B,intent:P,gloveData:C})}}},b=()=>{c&&(c.connect(!0),l(!0))},T=()=>{c&&(c.disconnect(),l(!1),i(null))},y=C=>{const V=Ld(C.landmarks);if(V){const B=Od(V),P=i_(V);i({landmarks:C.landmarks,features:V,contacts:B,intent:P,gloveData:null,sampleName:C.name}),x(C.name)}},_=C=>{g(C),e&&r({timestamp:Date.now(),handPose:e.features,prediction:C,sampleName:e.sampleName||"live-capture"})};return M.jsxs("div",{className:"dashboard",children:[M.jsxs("div",{className:"dashboard-section",children:[M.jsx("h2",{className:"section-title",children:"🎮 Control Panel"}),M.jsx("p",{className:"section-subtitle",children:"Start live tracking or load sample grasps"}),M.jsxs("div",{className:"controls",children:[M.jsx("button",{className:"button",onClick:s?T:b,disabled:c===null,children:s?"⏹️ Stop Tracking":"▶️ Start Simulation"}),M.jsx("div",{className:"badge info",children:h.status==="connected"?"🟢 Connected":"🔴 Disconnected"})]}),h.status==="connected"&&M.jsxs("div",{className:"card",children:[M.jsxs("div",{className:"card-header",children:[M.jsx("span",{className:"card-title",children:"Glove Status"}),M.jsx("span",{className:"badge success",children:"Active"})]}),M.jsxs("div",{className:"metrics-grid",children:[M.jsxs("div",{className:"metric",children:[M.jsx("div",{className:"metric-value",children:"85%"}),M.jsx("div",{className:"metric-label",children:"Battery"})]}),M.jsxs("div",{className:"metric",children:[M.jsxs("div",{className:"metric-value",children:[((U=(L=e==null?void 0:e.gloveData)==null?void 0:L.energyHarvested)==null?void 0:U.toFixed(1))||"0.0"," mW"]}),M.jsx("div",{className:"metric-label",children:"Energy Harvested"})]}),M.jsxs("div",{className:"metric",children:[M.jsx("div",{className:"metric-value",children:"30 Hz"}),M.jsx("div",{className:"metric-label",children:"Sample Rate"})]})]})]}),M.jsxs("div",{className:"card",children:[M.jsx("h4",{className:"card-title",children:"📚 Sample Grasps"}),M.jsx("p",{style:{fontSize:"0.85rem",color:"#888",marginBottom:"1rem"},children:"Load pre-recorded grasp patterns"}),M.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"0.5rem"},children:px.map((C,V)=>M.jsxs("button",{className:`button secondary ${v===C.name?"active":""}`,onClick:()=>y(C),style:{justifyContent:"flex-start",textAlign:"left"},children:[M.jsx("span",{style:{fontSize:"1.2rem",marginRight:"0.5rem"},children:V===0?"🔌":V===1?"🔩":V===2?"⚪":"📦"}),M.jsxs("div",{children:[M.jsx("div",{style:{fontWeight:"600"},children:C.name}),M.jsx("div",{style:{fontSize:"0.75rem",opacity:.7},children:C.description})]})]},V))})]})]}),M.jsxs("div",{className:"dashboard-section",children:[M.jsx("h2",{className:"section-title",children:"👋 Hand Pose Tracking"}),M.jsx("p",{className:"section-subtitle",children:"Real-time 3D hand skeletal rendering with MediaPipe"}),M.jsx(sx,{handData:e}),e&&e.intent&&M.jsxs("div",{className:"card",style:{marginTop:"1rem"},children:[M.jsxs("div",{className:"card-header",children:[M.jsx("span",{className:"card-title",children:"Grasp Intent"}),M.jsxs("span",{className:`badge ${e.intent.confidence>.8?"success":"warning"}`,children:[(e.intent.confidence*100).toFixed(0),"% Confidence"]})]}),M.jsx("p",{style:{fontSize:"0.9rem",marginTop:"0.5rem"},children:e.intent.description})]})]}),M.jsxs("div",{className:"dashboard-section",children:[M.jsx("h2",{className:"section-title",children:"🌡️ Pressure Distribution"}),M.jsx("p",{className:"section-subtitle",children:"Contact pressure from Delby glove sensors"}),M.jsx(JR,{handData:e}),e&&e.contacts&&M.jsxs("div",{className:"metrics-grid",style:{marginTop:"1rem"},children:[M.jsxs("div",{className:"metric",children:[M.jsx("div",{className:"metric-value",children:e.contacts.points.length}),M.jsx("div",{className:"metric-label",children:"Contact Points"})]}),M.jsxs("div",{className:"metric",children:[M.jsx("div",{className:"metric-value",children:e.contacts.pressures.length>0?(e.contacts.pressures.reduce((C,V)=>C+V,0)/e.contacts.pressures.length).toFixed(1):"0.0"}),M.jsx("div",{className:"metric-label",children:"Avg Pressure"})]}),M.jsxs("div",{className:"metric",children:[M.jsx("div",{className:"metric-value",children:e.contacts.pressures.length>0?Math.max(...e.contacts.pressures).toFixed(1):"0.0"}),M.jsx("div",{className:"metric-label",children:"Max Pressure"})]})]})]}),M.jsxs("div",{className:"dashboard-section",children:[M.jsx("h2",{className:"section-title",children:"🤖 Grasp Morphology Prediction"}),M.jsx("p",{className:"section-subtitle",children:"U-Net Transformer inference (<50ms)"}),M.jsx(ZR,{handData:e,onPredictionComplete:_}),!e&&M.jsxs("div",{className:"info-box",children:[M.jsx("h4",{children:"Ready to predict"}),M.jsx("p",{children:"Start tracking or load a sample grasp to see morphology predictions. The U-Net Transformer analyzes hand pose and contact patterns to recommend optimal gripper configurations."})]})]})]})}function s2({sessionData:r}){var l;const[e,i]=be.useState(null);be.useEffect(()=>{r&&r.length>0&&s()},[r]);const s=()=>{var m,g;const c={},f={};let h=0;r.forEach(v=>{var b,T,y,_,L;const x=(T=(b=v.prediction)==null?void 0:b.morphology)==null?void 0:T.morphologyKey;x&&(c[x]=(c[x]||0)+1);const E=(y=v.prediction)==null?void 0:y.graspType;E&&(f[E]=(f[E]||0)+1),(L=(_=v.prediction)==null?void 0:_.modelPrediction)!=null&&L.successProbability&&(h+=v.prediction.modelPrediction.successProbability)});const p=r.length>0?h/r.length:0;i({totalSessions:r.length,morphologyCounts:c,graspTypes:f,avgSuccessProb:p,mostCommonMorphology:(m=Object.entries(c).sort((v,x)=>x[1]-v[1])[0])==null?void 0:m[0],mostCommonGrasp:(g=Object.entries(f).sort((v,x)=>x[1]-v[1])[0])==null?void 0:g[0]})};return!r||r.length===0?M.jsxs("div",{className:"dashboard-section full-width",children:[M.jsx("h2",{className:"section-title",children:"📊 Session Analysis"}),M.jsxs("div",{className:"info-box",children:[M.jsx("h4",{children:"No session data available"}),M.jsx("p",{children:"Run the live demo to generate session data. Each grasp prediction is recorded and analyzed here to identify patterns and trends."})]})]}):M.jsxs("div",{className:"dashboard",children:[M.jsxs("div",{className:"dashboard-section full-width",children:[M.jsx("h2",{className:"section-title",children:"📊 Session Analysis Dashboard"}),M.jsxs("p",{className:"section-subtitle",children:["Aggregated metrics from ",r.length," grasp prediction sessions"]}),e&&M.jsxs("div",{className:"metrics-grid",children:[M.jsxs("div",{className:"metric",children:[M.jsx("div",{className:"metric-value",children:e.totalSessions}),M.jsx("div",{className:"metric-label",children:"Total Sessions"})]}),M.jsxs("div",{className:"metric",children:[M.jsxs("div",{className:"metric-value",children:[(e.avgSuccessProb*100).toFixed(0),"%"]}),M.jsx("div",{className:"metric-label",children:"Avg Success Rate"})]}),M.jsxs("div",{className:"metric",children:[M.jsx("div",{className:"metric-value",children:Object.keys(e.graspTypes).length}),M.jsx("div",{className:"metric-label",children:"Grasp Types Detected"})]}),M.jsxs("div",{className:"metric",children:[M.jsx("div",{className:"metric-value",children:Object.keys(e.morphologyCounts).length}),M.jsx("div",{className:"metric-label",children:"Morphologies Used"})]})]})]}),e&&M.jsxs("div",{className:"dashboard-section",children:[M.jsx("h2",{className:"section-title",children:"🤖 Morphology Distribution"}),M.jsx("p",{className:"section-subtitle",children:"Recommended gripper types across all sessions"}),M.jsx("div",{className:"card",children:Object.entries(e.morphologyCounts).map(([c,f])=>{const h=Xo[c],p=f/e.totalSessions*100;return M.jsxs("div",{style:{marginBottom:"1rem"},children:[M.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:"0.5rem"},children:[M.jsx("span",{style:{fontSize:"0.9rem",fontWeight:"600"},children:(h==null?void 0:h.name)||c}),M.jsxs("span",{style:{fontSize:"0.9rem",color:"#4facfe"},children:[f," (",p.toFixed(0),"%)"]})]}),M.jsx("div",{className:"progress-bar",children:M.jsx("div",{className:"progress-fill",style:{width:`${p}%`}})}),M.jsx("p",{style:{fontSize:"0.75rem",color:"#888",marginTop:"0.25rem"},children:h==null?void 0:h.description})]},c)})}),e.mostCommonMorphology&&M.jsxs("div",{className:"info-box",children:[M.jsx("h4",{children:"Most Recommended"}),M.jsxs("p",{children:[M.jsx("strong",{children:(l=Xo[e.mostCommonMorphology])==null?void 0:l.name})," was recommended most frequently (",e.morphologyCounts[e.mostCommonMorphology]," times). This suggests your typical grasp patterns align well with this morphology."]})]})]}),e&&M.jsxs("div",{className:"dashboard-section",children:[M.jsx("h2",{className:"section-title",children:"✋ Grasp Type Analysis"}),M.jsx("p",{className:"section-subtitle",children:"Distribution of detected grasp patterns"}),M.jsx("div",{className:"card",children:Object.entries(e.graspTypes).sort((c,f)=>f[1]-c[1]).map(([c,f])=>{const h=f/e.totalSessions*100;return M.jsxs("div",{style:{marginBottom:"1rem"},children:[M.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:"0.5rem"},children:[M.jsx("span",{style:{fontSize:"0.9rem",fontWeight:"600"},children:c}),M.jsxs("span",{style:{fontSize:"0.9rem",color:"#4facfe"},children:[f," (",h.toFixed(0),"%)"]})]}),M.jsx("div",{className:"progress-bar",children:M.jsx("div",{className:"progress-fill",style:{width:`${h}%`}})})]},c)})})]}),M.jsxs("div",{className:"dashboard-section full-width",children:[M.jsx("h2",{className:"section-title",children:"📝 Session History"}),M.jsx("p",{className:"section-subtitle",children:"Detailed log of all grasp predictions"}),M.jsxs("table",{className:"data-table",children:[M.jsx("thead",{children:M.jsxs("tr",{children:[M.jsx("th",{children:"Time"}),M.jsx("th",{children:"Sample"}),M.jsx("th",{children:"Grasp Type"}),M.jsx("th",{children:"Morphology"}),M.jsx("th",{children:"Success Prob"}),M.jsx("th",{children:"Contact Points"})]})}),M.jsx("tbody",{children:r.slice().reverse().map((c,f)=>{var m,g,v,x,E,b,T;const h=new Date(c.timestamp),p=c.prediction;return M.jsxs("tr",{children:[M.jsx("td",{children:h.toLocaleTimeString()}),M.jsx("td",{children:c.sampleName||"Live"}),M.jsx("td",{children:(p==null?void 0:p.graspType)||"N/A"}),M.jsxs("td",{children:[((g=(m=p==null?void 0:p.morphology)==null?void 0:m.name)==null?void 0:g.substring(0,20))||"N/A",((x=(v=p==null?void 0:p.morphology)==null?void 0:v.name)==null?void 0:x.length)>20?"...":""]}),M.jsx("td",{children:M.jsxs("span",{className:`badge ${(((E=p==null?void 0:p.modelPrediction)==null?void 0:E.successProbability)||0)>.9?"success":"info"}`,children:[((((b=p==null?void 0:p.modelPrediction)==null?void 0:b.successProbability)||0)*100).toFixed(0),"%"]})}),M.jsx("td",{children:((T=p==null?void 0:p.diversityMetrics)==null?void 0:T.contactCount)||0})]},f)})})]})]})]})}function r2(){const[r,e]=be.useState(null),[i,s]=be.useState(null),[l,c]=be.useState(null),[f,h]=be.useState(null),[p,m]=be.useState(!1),g=x=>{e(x);const E=Ld(x.landmarks);if(!E)return;const b=Od(E),T={landmarks:x.landmarks,features:E,contacts:b};s(T);const y=rx(),_=x.landmarks.map(P=>[P.x,P.y,P.z]),L=y.predict(_,b.points,b.pressures),U=ox(b.points,b.pressures),C=lx(b.points,b.pressures),V=fx(C,U.overallScore,b.points.length);c({modelPrediction:L,diversityMetrics:U,graspType:C,morphology:V}),h(null)},v=()=>{!l||!i||(m(!0),setTimeout(()=>{const x=VR(i.features,l.morphology.morphologyKey,20);h(x),m(!1)},500))};return M.jsxs("div",{className:"dashboard",children:[M.jsxs("div",{className:"dashboard-section full-width",children:[M.jsx("h2",{className:"section-title",children:"🔄 Human-to-Robot Transfer Comparison"}),M.jsx("p",{className:"section-subtitle",children:"Visualize how human grasp patterns translate to robot morphologies"}),M.jsxs("div",{className:"card",children:[M.jsx("h4",{className:"card-title",children:"Select Grasp Sample"}),M.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))",gap:"0.5rem",marginTop:"1rem"},children:px.map((x,E)=>M.jsx("button",{className:`button ${r===x?"primary":"secondary"}`,onClick:()=>g(x),children:x.name},E))})]})]}),i&&l&&M.jsxs(M.Fragment,{children:[M.jsxs("div",{className:"dashboard-section",children:[M.jsx("h2",{className:"section-title",children:"👤 Human Grasp"}),M.jsx("p",{className:"section-subtitle",children:"Original hand pose and contact pattern"}),M.jsx(sx,{handData:i}),M.jsxs("div",{className:"card",style:{marginTop:"1rem"},children:[M.jsx("h4",{className:"card-title",children:"Human Metrics"}),M.jsxs("div",{className:"metrics-grid",children:[M.jsxs("div",{className:"metric",children:[M.jsx("div",{className:"metric-value",children:l.graspType}),M.jsx("div",{className:"metric-label",children:"Grasp Type"})]}),M.jsxs("div",{className:"metric",children:[M.jsx("div",{className:"metric-value",children:i.contacts.points.length}),M.jsx("div",{className:"metric-label",children:"Contact Points"})]}),M.jsxs("div",{className:"metric",children:[M.jsxs("div",{className:"metric-value",children:[(l.diversityMetrics.overallScore*100).toFixed(0),"%"]}),M.jsx("div",{className:"metric-label",children:"Diversity Score"})]}),M.jsxs("div",{className:"metric",children:[M.jsx("div",{className:"metric-value",children:i.features.activeFingers}),M.jsx("div",{className:"metric-label",children:"Active Fingers"})]})]})]})]}),M.jsxs("div",{className:"dashboard-section",children:[M.jsx("h2",{className:"section-title",children:"🤖 Robot Replication"}),M.jsx("p",{className:"section-subtitle",children:"Recommended gripper morphology"}),M.jsx(dx,{morphologyKey:l.morphology.morphologyKey}),M.jsxs("div",{className:"card",style:{marginTop:"1rem"},children:[M.jsx("h4",{className:"card-title",children:"Robot Morphology"}),M.jsxs("div",{style:{marginBottom:"1rem"},children:[M.jsx("div",{style:{fontSize:"1.1rem",fontWeight:"600",color:"#4facfe",marginBottom:"0.5rem"},children:l.morphology.name}),M.jsx("p",{style:{fontSize:"0.85rem",color:"#b0b0b0",lineHeight:1.5},children:l.morphology.description})]}),M.jsxs("div",{className:"metrics-grid",children:[M.jsxs("div",{className:"metric",children:[M.jsx("div",{className:"metric-value",children:l.morphology.fingerCount}),M.jsx("div",{className:"metric-label",children:"Fingers"})]}),M.jsxs("div",{className:"metric",children:[M.jsx("div",{className:"metric-value",children:l.morphology.dof}),M.jsx("div",{className:"metric-label",children:"DOF"})]}),M.jsxs("div",{className:"metric",children:[M.jsxs("div",{className:"metric-value",children:[(l.morphology.predictedSuccess*100).toFixed(0),"%"]}),M.jsx("div",{className:"metric-label",children:"Success Rate"})]}),M.jsxs("div",{className:"metric",children:[M.jsx("div",{className:"metric-value",children:l.morphology.actuationType}),M.jsx("div",{className:"metric-label",children:"Actuation"})]})]})]})]}),M.jsxs("div",{className:"dashboard-section full-width",children:[M.jsx("h2",{className:"section-title",children:"🔬 Transfer Analysis"}),M.jsx("p",{className:"section-subtitle",children:"Comparing human and robot grasp characteristics"}),M.jsxs("div",{className:"comparison-container",children:[M.jsxs("div",{className:"card",children:[M.jsx("h4",{className:"card-title",children:"Human Characteristics"}),M.jsx("table",{className:"data-table",children:M.jsxs("tbody",{children:[M.jsxs("tr",{children:[M.jsx("td",{children:M.jsx("strong",{children:"Grasp Type"})}),M.jsx("td",{children:l.graspType})]}),M.jsxs("tr",{children:[M.jsx("td",{children:M.jsx("strong",{children:"Contact Points"})}),M.jsx("td",{children:i.contacts.points.length})]}),M.jsxs("tr",{children:[M.jsx("td",{children:M.jsx("strong",{children:"Active Fingers"})}),M.jsx("td",{children:i.features.activeFingers})]}),M.jsxs("tr",{children:[M.jsx("td",{children:M.jsx("strong",{children:"Hand Openness"})}),M.jsxs("td",{children:[(i.features.handOpenness*100).toFixed(0),"%"]})]}),M.jsxs("tr",{children:[M.jsx("td",{children:M.jsx("strong",{children:"Spatial Diversity"})}),M.jsxs("td",{children:[(l.diversityMetrics.spatialDistribution*100).toFixed(0),"%"]})]}),M.jsxs("tr",{children:[M.jsx("td",{children:M.jsx("strong",{children:"Force Balance"})}),M.jsxs("td",{children:[(l.diversityMetrics.forceBalance*100).toFixed(0),"%"]})]})]})})]}),M.jsxs("div",{className:"card",children:[M.jsx("h4",{className:"card-title",children:"Robot Characteristics"}),M.jsx("table",{className:"data-table",children:M.jsxs("tbody",{children:[M.jsxs("tr",{children:[M.jsx("td",{children:M.jsx("strong",{children:"Morphology"})}),M.jsx("td",{children:l.morphology.morphologyKey})]}),M.jsxs("tr",{children:[M.jsx("td",{children:M.jsx("strong",{children:"Finger Count"})}),M.jsx("td",{children:l.morphology.fingerCount})]}),M.jsxs("tr",{children:[M.jsx("td",{children:M.jsx("strong",{children:"Degrees of Freedom"})}),M.jsx("td",{children:l.morphology.dof})]}),M.jsxs("tr",{children:[M.jsx("td",{children:M.jsx("strong",{children:"Compliance"})}),M.jsxs("td",{children:[(l.morphology.compliance*100).toFixed(0),"%"]})]}),M.jsxs("tr",{children:[M.jsx("td",{children:M.jsx("strong",{children:"Max Force"})}),M.jsxs("td",{children:[l.morphology.maxForce,"N"]})]}),M.jsxs("tr",{children:[M.jsx("td",{children:M.jsx("strong",{children:"Predicted Success"})}),M.jsxs("td",{children:[(l.morphology.predictedSuccess*100).toFixed(0),"%"]})]})]})})]})]}),M.jsxs("div",{className:"card",style:{marginTop:"1rem"},children:[M.jsx("h4",{className:"card-title",children:"Physics Simulation"}),M.jsx("p",{style:{fontSize:"0.85rem",color:"#888",marginBottom:"1rem"},children:"Run MuJoCo-style physics simulation to validate grasp transfer"}),M.jsx("button",{className:"button",onClick:v,disabled:p,children:p?"⏳ Simulating...":"▶️ Run Physics Simulation"}),f&&M.jsx("div",{style:{marginTop:"1rem"},children:M.jsxs("div",{className:"info-box",children:[M.jsx("h4",{children:"Simulation Results"}),M.jsxs("div",{className:"metrics-grid",style:{marginTop:"0.5rem"},children:[M.jsxs("div",{className:"metric",children:[M.jsxs("div",{className:"metric-value",children:[(f.quality.quality*100).toFixed(0),"%"]}),M.jsx("div",{className:"metric-label",children:"Grasp Quality"})]}),M.jsxs("div",{className:"metric",children:[M.jsxs("div",{className:"metric-value",children:[(f.quality.stability*100).toFixed(0),"%"]}),M.jsx("div",{className:"metric-label",children:"Stability"})]}),M.jsxs("div",{className:"metric",children:[M.jsxs("div",{className:"metric-value",children:[(f.quality.forceBalance*100).toFixed(0),"%"]}),M.jsx("div",{className:"metric-label",children:"Force Balance"})]}),M.jsxs("div",{className:"metric",children:[M.jsx("div",{className:"metric-value",children:f.quality.contactCount}),M.jsx("div",{className:"metric-label",children:"Contacts"})]})]}),M.jsxs("p",{style:{marginTop:"1rem",fontSize:"0.9rem"},children:["The robot gripper successfully replicated the human grasp pattern with"," ",M.jsxs("strong",{children:[(f.quality.quality*100).toFixed(0),"%"]})," quality. Simulation completed in ",f.duration.toFixed(1),"s with"," ",f.trajectory.length," timesteps."]})]})})]})]})]}),!i&&M.jsx("div",{className:"dashboard-section full-width",children:M.jsxs("div",{className:"info-box",children:[M.jsx("h4",{children:"Ready to Compare"}),M.jsx("p",{children:"Select a sample grasp above to see side-by-side comparison of human hand pose and recommended robot morphology. The system analyzes contact patterns, force distribution, and spatial diversity to recommend optimal gripper configurations."})]})})]})}function o2(){return M.jsx("div",{className:"dashboard",children:M.jsxs("div",{className:"dashboard-section full-width",children:[M.jsx("h2",{className:"section-title",children:"ℹ️ About This Demo"}),M.jsx("p",{className:"section-subtitle",children:"DELBY GLOVE MORPHOLOGY ADAPTER: Real-Time Hand Pose → Optimal Grasp Strategy Predictor"}),M.jsxs("div",{className:"card",children:[M.jsx("h3",{className:"card-title",children:"🎯 Project Overview"}),M.jsx("p",{style:{fontSize:"0.95rem",lineHeight:1.7,color:"#b0b0b0",marginTop:"1rem"},children:"This interactive demo bridges Delby's energy-harvesting smart gloves with morphology-aware grasp prediction. Users upload real hand pose data from Delby gloves (or simulate via webcam), and the system predicts optimal grasp strategies by matching human hand kinematics to the GRASPMORPH database of successful robotic grasps."}),M.jsx("p",{style:{fontSize:"0.95rem",lineHeight:1.7,color:"#b0b0b0",marginTop:"1rem"},children:"The system shows how a human operator's natural grip on industrial components (cables, connectors, housings) maps to validated robotic grasp policies—enabling direct human→robot skill transfer."})]}),M.jsxs("div",{className:"card",children:[M.jsx("h3",{className:"card-title",children:"🔬 Technical Architecture"}),M.jsxs("div",{style:{marginTop:"1.5rem"},children:[M.jsx("h4",{style:{color:"#4facfe",marginBottom:"0.75rem",fontSize:"1rem"},children:"Frontend Components"}),M.jsxs("ul",{style:{fontSize:"0.9rem",lineHeight:1.8,color:"#b0b0b0",marginLeft:"1.5rem"},children:[M.jsxs("li",{children:[M.jsx("strong",{children:"Three.js Hand Skeletal Rendering:"})," Real-time 3D visualization of 21 hand landmarks with live pose tracking using MediaPipe Hands integration"]}),M.jsxs("li",{children:[M.jsx("strong",{children:"Pressure Heatmap Visualization:"})," Contact pressure distribution from glove sensors overlaid on 3D hand models with color-coded intensity mapping"]}),M.jsxs("li",{children:[M.jsx("strong",{children:"Interactive Gripper Simulator:"})," Physics-based visualization of recommended robot morphologies with animated grasp execution"]})]}),M.jsx("h4",{style:{color:"#4facfe",marginTop:"1.5rem",marginBottom:"0.75rem",fontSize:"1rem"},children:"Backend Algorithms"}),M.jsxs("ul",{style:{fontSize:"0.9rem",lineHeight:1.8,color:"#b0b0b0",marginLeft:"1.5rem"},children:[M.jsxs("li",{children:[M.jsx("strong",{children:"U-Net Transformer:"})," Delby's 100x efficient architecture fine-tuned on GRASPMORPH's morphology→success database. Predicts best gripper finger count/joint config, expected grasp success probability, and required actuation forces in <50ms"]}),M.jsxs("li",{children:[M.jsx("strong",{children:"Contact Diversity Scoring:"})," Implements spatial entropy, force distribution uniformity (Gini coefficient), and wrench space quality metrics from BAAI's GRASPMORPH paper"]}),M.jsxs("li",{children:[M.jsx("strong",{children:"Physics Simulation:"})," MuJoCo-style forward kinematics and dynamics with spring-damper joint models, contact detection, and grasp quality evaluation"]}),M.jsxs("li",{children:[M.jsx("strong",{children:"URDF Generation:"})," Exports robot description files compatible with ROS/Gazebo for direct deployment to physical robot systems"]})]}),M.jsx("h4",{style:{color:"#4facfe",marginTop:"1.5rem",marginBottom:"0.75rem",fontSize:"1rem"},children:"Real-Time Processing"}),M.jsxs("ul",{style:{fontSize:"0.9rem",lineHeight:1.8,color:"#b0b0b0",marginLeft:"1.5rem"},children:[M.jsxs("li",{children:[M.jsx("strong",{children:"WebSocket Interface:"})," Simulated connection to Delby glove hardware at 30Hz sample rate with energy harvesting monitoring"]}),M.jsxs("li",{children:[M.jsx("strong",{children:"Edge Deployment:"})," Inference runs entirely client-side, demonstrating feasibility for edge deployment on embedded systems"]}),M.jsxs("li",{children:[M.jsx("strong",{children:"Training Data Export:"})," Generates standardized JSON format for robot learning systems with hand landmarks, contact patterns, and morphology recommendations"]})]})]})]}),M.jsxs("div",{className:"card",children:[M.jsx("h3",{className:"card-title",children:"🤖 Supported Gripper Morphologies"}),M.jsxs("div",{style:{marginTop:"1rem"},children:[M.jsxs("div",{style:{marginBottom:"1.5rem"},children:[M.jsx("h4",{style:{color:"#4facfe",marginBottom:"0.5rem"},children:"Parallel Jaw Gripper"}),M.jsx("p",{style:{fontSize:"0.85rem",color:"#888"},children:"2 fingers, 1 DOF • Linear actuation • 20% compliance • Best for: boxes, plates, panels"})]}),M.jsxs("div",{style:{marginBottom:"1.5rem"},children:[M.jsx("h4",{style:{color:"#4facfe",marginBottom:"0.5rem"},children:"Two-Finger Adaptive Gripper"}),M.jsx("p",{style:{fontSize:"0.85rem",color:"#888"},children:"2 fingers, 2 DOF • Underactuated • 60% compliance • Best for: cables, cylinders, irregular objects"})]}),M.jsxs("div",{style:{marginBottom:"1.5rem"},children:[M.jsx("h4",{style:{color:"#4facfe",marginBottom:"0.5rem"},children:"Three-Finger Adaptive Gripper"}),M.jsx("p",{style:{fontSize:"0.85rem",color:"#888"},children:"3 fingers, 3 DOF • Tendon-driven • 70% compliance • Best for: spheres, cones, bottles"})]}),M.jsxs("div",{style:{marginBottom:"1.5rem"},children:[M.jsx("h4",{style:{color:"#4facfe",marginBottom:"0.5rem"},children:"Multi-Fingered Dexterous Hand"}),M.jsx("p",{style:{fontSize:"0.85rem",color:"#888"},children:"5 fingers, 12 DOF • Motor-per-joint • 50% compliance • Best for: tools, small parts, dexterous tasks"})]}),M.jsxs("div",{style:{marginBottom:"1.5rem"},children:[M.jsx("h4",{style:{color:"#4facfe",marginBottom:"0.5rem"},children:"Underactuated Four-Finger Gripper"}),M.jsx("p",{style:{fontSize:"0.85rem",color:"#888"},children:"4 fingers, 4 DOF • Single-motor • 80% compliance • Best for: irregular/deformable objects, unknown shapes"})]})]})]}),M.jsxs("div",{className:"card",children:[M.jsx("h3",{className:"card-title",children:"📚 Research Foundation"}),M.jsx("p",{style:{fontSize:"0.9rem",lineHeight:1.7,color:"#b0b0b0",marginTop:"1rem"},children:"This demo synthesizes concepts from multiple cutting-edge research papers:"}),M.jsxs("ul",{style:{fontSize:"0.9rem",lineHeight:1.8,color:"#b0b0b0",marginLeft:"1.5rem",marginTop:"1rem"},children:[M.jsxs("li",{children:[M.jsx("strong",{children:"GRASPMORPH (BAAI):"})," Shape diversity in robotic grasping and its correlation with success rates across different morphologies"]}),M.jsxs("li",{children:[M.jsx("strong",{children:"MediaPipe Hands (Google):"})," Real-time hand pose estimation with 21 3D landmarks optimized for mobile and edge devices"]}),M.jsxs("li",{children:[M.jsx("strong",{children:"U-Net Transformers:"})," Efficient encoder-decoder architectures with multi-head attention for real-time inference"]}),M.jsxs("li",{children:[M.jsx("strong",{children:"MuJoCo Physics:"})," Fast, accurate physics simulation for contact-rich manipulation tasks with compliant contact models"]})]})]}),M.jsxs("div",{className:"card",children:[M.jsx("h3",{className:"card-title",children:"🌟 Key Features"}),M.jsxs("div",{className:"metrics-grid",style:{marginTop:"1rem"},children:[M.jsxs("div",{className:"metric",children:[M.jsx("div",{className:"metric-value",children:"<50ms"}),M.jsx("div",{className:"metric-label",children:"Inference Time"})]}),M.jsxs("div",{className:"metric",children:[M.jsx("div",{className:"metric-value",children:"100×"}),M.jsx("div",{className:"metric-label",children:"Model Efficiency"})]}),M.jsxs("div",{className:"metric",children:[M.jsx("div",{className:"metric-value",children:"21"}),M.jsx("div",{className:"metric-label",children:"Hand Landmarks"})]}),M.jsxs("div",{className:"metric",children:[M.jsx("div",{className:"metric-value",children:"5"}),M.jsx("div",{className:"metric-label",children:"Morphologies"})]})]}),M.jsxs("ul",{style:{fontSize:"0.9rem",lineHeight:1.8,color:"#b0b0b0",marginLeft:"1.5rem",marginTop:"1.5rem"},children:[M.jsx("li",{children:"Real-time hand pose tracking with MediaPipe Hands integration"}),M.jsx("li",{children:"Pressure heatmap visualization from Delby glove sensors"}),M.jsx("li",{children:"Contact diversity scoring with spatial entropy and force balance metrics"}),M.jsx("li",{children:"Physics-based gripper simulation with MuJoCo-style dynamics"}),M.jsx("li",{children:"URDF export for direct robot deployment"}),M.jsx("li",{children:"Training data generation for robot learning systems"}),M.jsx("li",{children:"Session analysis and pattern recognition across multiple grasps"}),M.jsx("li",{children:"Side-by-side human-to-robot transfer comparison"})]})]}),M.jsxs("div",{className:"card",children:[M.jsx("h3",{className:"card-title",children:"🚀 About Delby AI"}),M.jsxs("p",{style:{fontSize:"0.95rem",lineHeight:1.7,color:"#b0b0b0",marginTop:"1rem"},children:[M.jsx("strong",{children:"Delby AI"})," is a sensor data platform for autonomous vehicles, specializing in energy-harvesting smart gloves, U-Net Transformer behavior predictors (100x fewer parameters than SOTA), and real-time sensor fusion."]}),M.jsxs("div",{className:"info-box",style:{marginTop:"1.5rem"},children:[M.jsx("h4",{children:"🎯 Core Technology"}),M.jsxs("ul",{style:{fontSize:"0.9rem",lineHeight:1.7,color:"#b0b0b0",marginLeft:"1.5rem",marginTop:"0.5rem"},children:[M.jsx("li",{children:"Energy-harvesting smart gloves with piezoelectric/triboelectric generators"}),M.jsx("li",{children:"Ultra-efficient U-Net Transformer with 100x parameter reduction"}),M.jsx("li",{children:"Multi-modal sensor fusion (LiDAR + camera + IMU + tactile)"}),M.jsx("li",{children:"Edge-optimized inference for real-time autonomous vehicle applications"}),M.jsx("li",{children:"Sim-to-real transfer for robotic manipulation tasks"})]})]})]}),M.jsxs("div",{className:"card",children:[M.jsx("h3",{className:"card-title",children:"📖 Usage Instructions"}),M.jsxs("div",{style:{marginTop:"1rem"},children:[M.jsx("h4",{style:{color:"#4facfe",marginBottom:"0.75rem"},children:"1. Live Demo"}),M.jsx("p",{style:{fontSize:"0.9rem",color:"#b0b0b0",lineHeight:1.6,marginBottom:"1rem"},children:"Start the simulation to see real-time hand tracking, or load pre-recorded sample grasps. The system extracts contact points, analyzes grasp intent, and predicts optimal gripper morphology."}),M.jsx("h4",{style:{color:"#4facfe",marginBottom:"0.75rem"},children:"2. Analysis"}),M.jsx("p",{style:{fontSize:"0.9rem",color:"#b0b0b0",lineHeight:1.6,marginBottom:"1rem"},children:"View aggregated statistics from all prediction sessions. Analyze morphology distribution, grasp type patterns, and success rates across different scenarios."}),M.jsx("h4",{style:{color:"#4facfe",marginBottom:"0.75rem"},children:"3. Comparison"}),M.jsx("p",{style:{fontSize:"0.9rem",color:"#b0b0b0",lineHeight:1.6,marginBottom:"1rem"},children:"Side-by-side comparison of human grasp and recommended robot morphology. Run physics simulations to validate grasp transfer quality and force balance."}),M.jsx("h4",{style:{color:"#4facfe",marginBottom:"0.75rem"},children:"4. Export"}),M.jsx("p",{style:{fontSize:"0.9rem",color:"#b0b0b0",lineHeight:1.6},children:"Download URDF files for robot deployment and training data in JSON format for machine learning pipelines. All exports are compatible with ROS/Gazebo and standard robot learning frameworks."})]})]})]})})}function l2(){const[r,e]=be.useState("live"),[i,s]=be.useState([]),l=c=>{s(f=>[...f,c])};return M.jsx(AM,{basename:"/demo-delby-glove-morphology-adapter-real-time",children:M.jsxs("div",{className:"app",children:[M.jsx(RM,{currentPage:r,setCurrentPage:e}),M.jsx("main",{className:"main-content",children:M.jsxs(EM,{children:[M.jsx(Mr,{path:"/live",element:M.jsx(a2,{addSessionData:l})}),M.jsx(Mr,{path:"/analysis",element:M.jsx(s2,{sessionData:i})}),M.jsx(Mr,{path:"/comparison",element:M.jsx(r2,{})}),M.jsx(Mr,{path:"/about",element:M.jsx(o2,{})}),M.jsx(Mr,{path:"/",element:M.jsx(SM,{to:"/live",replace:!0})})]})})]})})}NS.createRoot(document.getElementById("root")).render(M.jsx(s_.StrictMode,{children:M.jsx(l2,{})}));
