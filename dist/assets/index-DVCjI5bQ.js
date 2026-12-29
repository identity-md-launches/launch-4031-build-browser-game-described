(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var Bg={exports:{}},Qu={},zg={exports:{}},st={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $a=Symbol.for("react.element"),Qx=Symbol.for("react.portal"),jx=Symbol.for("react.fragment"),ey=Symbol.for("react.strict_mode"),ty=Symbol.for("react.profiler"),ny=Symbol.for("react.provider"),iy=Symbol.for("react.context"),ry=Symbol.for("react.forward_ref"),sy=Symbol.for("react.suspense"),oy=Symbol.for("react.memo"),ay=Symbol.for("react.lazy"),tm=Symbol.iterator;function ly(n){return n===null||typeof n!="object"?null:(n=tm&&n[tm]||n["@@iterator"],typeof n=="function"?n:null)}var Hg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Gg=Object.assign,Vg={};function To(n,e,t){this.props=n,this.context=e,this.refs=Vg,this.updater=t||Hg}To.prototype.isReactComponent={};To.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};To.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function Wg(){}Wg.prototype=To.prototype;function Ed(n,e,t){this.props=n,this.context=e,this.refs=Vg,this.updater=t||Hg}var wd=Ed.prototype=new Wg;wd.constructor=Ed;Gg(wd,To.prototype);wd.isPureReactComponent=!0;var nm=Array.isArray,Xg=Object.prototype.hasOwnProperty,Td={current:null},qg={key:!0,ref:!0,__self:!0,__source:!0};function Yg(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Xg.call(e,i)&&!qg.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:$a,type:n,key:s,ref:o,props:r,_owner:Td.current}}function uy(n,e){return{$$typeof:$a,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function Ad(n){return typeof n=="object"&&n!==null&&n.$$typeof===$a}function cy(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var im=/\/+/g;function yc(n,e){return typeof n=="object"&&n!==null&&n.key!=null?cy(""+n.key):e.toString(36)}function Jl(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case $a:case Qx:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+yc(o,0):i,nm(r)?(t="",n!=null&&(t=n.replace(im,"$&/")+"/"),Jl(r,e,t,"",function(u){return u})):r!=null&&(Ad(r)&&(r=uy(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(im,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",nm(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+yc(s,a);o+=Jl(s,e,t,l,r)}else if(l=ly(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+yc(s,a++),o+=Jl(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function rl(n,e,t){if(n==null)return n;var i=[],r=0;return Jl(n,i,"","",function(s){return e.call(t,s,r++)}),i}function fy(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Pn={current:null},Ql={transition:null},hy={ReactCurrentDispatcher:Pn,ReactCurrentBatchConfig:Ql,ReactCurrentOwner:Td};function $g(){throw Error("act(...) is not supported in production builds of React.")}st.Children={map:rl,forEach:function(n,e,t){rl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return rl(n,function(){e++}),e},toArray:function(n){return rl(n,function(e){return e})||[]},only:function(n){if(!Ad(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};st.Component=To;st.Fragment=jx;st.Profiler=ty;st.PureComponent=Ed;st.StrictMode=ey;st.Suspense=sy;st.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=hy;st.act=$g;st.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=Gg({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Td.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)Xg.call(e,l)&&!qg.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:$a,type:n.type,key:r,ref:s,props:i,_owner:o}};st.createContext=function(n){return n={$$typeof:iy,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:ny,_context:n},n.Consumer=n};st.createElement=Yg;st.createFactory=function(n){var e=Yg.bind(null,n);return e.type=n,e};st.createRef=function(){return{current:null}};st.forwardRef=function(n){return{$$typeof:ry,render:n}};st.isValidElement=Ad;st.lazy=function(n){return{$$typeof:ay,_payload:{_status:-1,_result:n},_init:fy}};st.memo=function(n,e){return{$$typeof:oy,type:n,compare:e===void 0?null:e}};st.startTransition=function(n){var e=Ql.transition;Ql.transition={};try{n()}finally{Ql.transition=e}};st.unstable_act=$g;st.useCallback=function(n,e){return Pn.current.useCallback(n,e)};st.useContext=function(n){return Pn.current.useContext(n)};st.useDebugValue=function(){};st.useDeferredValue=function(n){return Pn.current.useDeferredValue(n)};st.useEffect=function(n,e){return Pn.current.useEffect(n,e)};st.useId=function(){return Pn.current.useId()};st.useImperativeHandle=function(n,e,t){return Pn.current.useImperativeHandle(n,e,t)};st.useInsertionEffect=function(n,e){return Pn.current.useInsertionEffect(n,e)};st.useLayoutEffect=function(n,e){return Pn.current.useLayoutEffect(n,e)};st.useMemo=function(n,e){return Pn.current.useMemo(n,e)};st.useReducer=function(n,e,t){return Pn.current.useReducer(n,e,t)};st.useRef=function(n){return Pn.current.useRef(n)};st.useState=function(n){return Pn.current.useState(n)};st.useSyncExternalStore=function(n,e,t){return Pn.current.useSyncExternalStore(n,e,t)};st.useTransition=function(){return Pn.current.useTransition()};st.version="18.3.1";zg.exports=st;var ia=zg.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var dy=ia,py=Symbol.for("react.element"),my=Symbol.for("react.fragment"),gy=Object.prototype.hasOwnProperty,vy=dy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,_y={key:!0,ref:!0,__self:!0,__source:!0};function Kg(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)gy.call(e,i)&&!_y.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:py,type:n,key:s,ref:o,props:r,_owner:vy.current}}Qu.Fragment=my;Qu.jsx=Kg;Qu.jsxs=Kg;Bg.exports=Qu;var Zg=Bg.exports;const jl={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},xy="arcade-sdk",yy="arcade-host",Jg=2,Nf=/^[a-z][a-z0-9-]{1,23}$/,Qg=4096;let eu={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:jl,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},rm=!1,If=new Set,Df="",Uf=null,ra=!1,Ff=null,$o=!1,tu="",Ko=null;function ts(n){window.parent!==window&&window.parent.postMessage({ns:xy,v:Jg,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==yy||e.v!==Jg||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(If=new Set(e.owned.filter(t=>typeof t=="string"&&Nf.test(t))),typeof e.saved=="string"&&e.saved.length<=Qg&&(Df=e.saved),$o=e.store===!0,tu=typeof e.coin=="string"&&Nf.test(e.coin)?e.coin:"",Ko==null||Ko(),Ko=null):e.type==="continue"&&ra&&Uf?(ra=!1,Uf()):e.type==="pause"&&Ff&&Ff())});function Sy(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);Ko=()=>{window.clearTimeout(t),e()},ts({type:"hello"})})}const cn={ready(){rm||(rm=!0,ts({type:"ready"}))},gameplayStart(){ra=!1,ts({type:"gameplayStart"})},gameOver(n,e){ra=!e,ts({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){eu=n},owns(n){return If.has(n)},setOwnedForPreview(n){If=new Set(n.filter(e=>Nf.test(e)))},onContinue(n){Uf=n},onPause(n){Ff=n},hasStore(){return $o},hasContinue(){return $o&&tu!==""},openStore(){$o&&ts({type:"store"})},offerContinue(){$o&&tu&&ra&&ts({type:"store",item:tu})},loadSaved(){return Df},save(n){n.length>Qg||(Df=n,ts({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...eu,stats:{...eu.stats},camera:[...eu.camera]}),writable:!1,configurable:!1});var jg={exports:{}},Qn={},ev={exports:{}},tv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(V,L){var B=V.length;V.push(L);e:for(;0<B;){var X=B-1>>>1,ne=V[X];if(0<r(ne,L))V[X]=L,V[B]=ne,B=X;else break e}}function t(V){return V.length===0?null:V[0]}function i(V){if(V.length===0)return null;var L=V[0],B=V.pop();if(B!==L){V[0]=B;e:for(var X=0,ne=V.length,de=ne>>>1;X<de;){var W=2*(X+1)-1,ce=V[W],ge=W+1,re=V[ge];if(0>r(ce,B))ge<ne&&0>r(re,ce)?(V[X]=re,V[ge]=B,X=ge):(V[X]=ce,V[W]=B,X=W);else if(ge<ne&&0>r(re,B))V[X]=re,V[ge]=B,X=ge;else break e}}return L}function r(V,L){var B=V.sortIndex-L.sortIndex;return B!==0?B:V.id-L.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,d=null,h=3,p=!1,x=!1,M=!1,g=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(V){for(var L=t(u);L!==null;){if(L.callback===null)i(u);else if(L.startTime<=V)i(u),L.sortIndex=L.expirationTime,e(l,L);else break;L=t(u)}}function v(V){if(M=!1,y(V),!x)if(t(l)!==null)x=!0,K(w);else{var L=t(u);L!==null&&H(v,L.startTime-V)}}function w(V,L){x=!1,M&&(M=!1,f(S),S=-1),p=!0;var B=h;try{for(y(L),d=t(l);d!==null&&(!(d.expirationTime>L)||V&&!T());){var X=d.callback;if(typeof X=="function"){d.callback=null,h=d.priorityLevel;var ne=X(d.expirationTime<=L);L=n.unstable_now(),typeof ne=="function"?d.callback=ne:d===t(l)&&i(l),y(L)}else i(l);d=t(l)}if(d!==null)var de=!0;else{var W=t(u);W!==null&&H(v,W.startTime-L),de=!1}return de}finally{d=null,h=B,p=!1}}var E=!1,_=null,S=-1,N=5,R=-1;function T(){return!(n.unstable_now()-R<N)}function C(){if(_!==null){var V=n.unstable_now();R=V;var L=!0;try{L=_(!0,V)}finally{L?F():(E=!1,_=null)}}else E=!1}var F;if(typeof m=="function")F=function(){m(C)};else if(typeof MessageChannel<"u"){var I=new MessageChannel,G=I.port2;I.port1.onmessage=C,F=function(){G.postMessage(null)}}else F=function(){g(C,0)};function K(V){_=V,E||(E=!0,F())}function H(V,L){S=g(function(){V(n.unstable_now())},L)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(V){V.callback=null},n.unstable_continueExecution=function(){x||p||(x=!0,K(w))},n.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<V?Math.floor(1e3/V):5},n.unstable_getCurrentPriorityLevel=function(){return h},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(V){switch(h){case 1:case 2:case 3:var L=3;break;default:L=h}var B=h;h=L;try{return V()}finally{h=B}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(V,L){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var B=h;h=V;try{return L()}finally{h=B}},n.unstable_scheduleCallback=function(V,L,B){var X=n.unstable_now();switch(typeof B=="object"&&B!==null?(B=B.delay,B=typeof B=="number"&&0<B?X+B:X):B=X,V){case 1:var ne=-1;break;case 2:ne=250;break;case 5:ne=1073741823;break;case 4:ne=1e4;break;default:ne=5e3}return ne=B+ne,V={id:c++,callback:L,priorityLevel:V,startTime:B,expirationTime:ne,sortIndex:-1},B>X?(V.sortIndex=B,e(u,V),t(l)===null&&V===t(u)&&(M?(f(S),S=-1):M=!0,H(v,B-X))):(V.sortIndex=ne,e(l,V),x||p||(x=!0,K(w))),V},n.unstable_shouldYield=T,n.unstable_wrapCallback=function(V){var L=h;return function(){var B=h;h=L;try{return V.apply(this,arguments)}finally{h=B}}}})(tv);ev.exports=tv;var My=ev.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ey=ia,Jn=My;function me(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var nv=new Set,xa={};function Ms(n,e){ao(n,e),ao(n+"Capture",e)}function ao(n,e){for(xa[n]=e,n=0;n<e.length;n++)nv.add(e[n])}var or=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Of=Object.prototype.hasOwnProperty,wy=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,sm={},om={};function Ty(n){return Of.call(om,n)?!0:Of.call(sm,n)?!1:wy.test(n)?om[n]=!0:(sm[n]=!0,!1)}function Ay(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function by(n,e,t,i){if(e===null||typeof e>"u"||Ay(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Ln(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var an={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){an[n]=new Ln(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];an[e]=new Ln(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){an[n]=new Ln(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){an[n]=new Ln(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){an[n]=new Ln(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){an[n]=new Ln(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){an[n]=new Ln(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){an[n]=new Ln(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){an[n]=new Ln(n,5,!1,n.toLowerCase(),null,!1,!1)});var bd=/[\-:]([a-z])/g;function Rd(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(bd,Rd);an[e]=new Ln(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(bd,Rd);an[e]=new Ln(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(bd,Rd);an[e]=new Ln(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){an[n]=new Ln(n,1,!1,n.toLowerCase(),null,!1,!1)});an.xlinkHref=new Ln("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){an[n]=new Ln(n,1,!1,n.toLowerCase(),null,!0,!0)});function Cd(n,e,t,i){var r=an.hasOwnProperty(e)?an[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(by(e,t,r,i)&&(t=null),i||r===null?Ty(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var fr=Ey.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,sl=Symbol.for("react.element"),zs=Symbol.for("react.portal"),Hs=Symbol.for("react.fragment"),Pd=Symbol.for("react.strict_mode"),kf=Symbol.for("react.profiler"),iv=Symbol.for("react.provider"),rv=Symbol.for("react.context"),Ld=Symbol.for("react.forward_ref"),Bf=Symbol.for("react.suspense"),zf=Symbol.for("react.suspense_list"),Nd=Symbol.for("react.memo"),xr=Symbol.for("react.lazy"),sv=Symbol.for("react.offscreen"),am=Symbol.iterator;function Io(n){return n===null||typeof n!="object"?null:(n=am&&n[am]||n["@@iterator"],typeof n=="function"?n:null)}var Ut=Object.assign,Sc;function Zo(n){if(Sc===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Sc=e&&e[1]||""}return`
`+Sc+n}var Mc=!1;function Ec(n,e){if(!n||Mc)return"";Mc=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{Mc=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?Zo(n):""}function Ry(n){switch(n.tag){case 5:return Zo(n.type);case 16:return Zo("Lazy");case 13:return Zo("Suspense");case 19:return Zo("SuspenseList");case 0:case 2:case 15:return n=Ec(n.type,!1),n;case 11:return n=Ec(n.type.render,!1),n;case 1:return n=Ec(n.type,!0),n;default:return""}}function Hf(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Hs:return"Fragment";case zs:return"Portal";case kf:return"Profiler";case Pd:return"StrictMode";case Bf:return"Suspense";case zf:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case rv:return(n.displayName||"Context")+".Consumer";case iv:return(n._context.displayName||"Context")+".Provider";case Ld:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Nd:return e=n.displayName||null,e!==null?e:Hf(n.type)||"Memo";case xr:e=n._payload,n=n._init;try{return Hf(n(e))}catch{}}return null}function Cy(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Hf(e);case 8:return e===Pd?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function kr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function ov(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Py(n){var e=ov(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function ol(n){n._valueTracker||(n._valueTracker=Py(n))}function av(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=ov(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function yu(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Gf(n,e){var t=e.checked;return Ut({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function lm(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=kr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function lv(n,e){e=e.checked,e!=null&&Cd(n,"checked",e,!1)}function Vf(n,e){lv(n,e);var t=kr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Wf(n,e.type,t):e.hasOwnProperty("defaultValue")&&Wf(n,e.type,kr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function um(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Wf(n,e,t){(e!=="number"||yu(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var Jo=Array.isArray;function js(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+kr(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Xf(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(me(91));return Ut({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function cm(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(me(92));if(Jo(t)){if(1<t.length)throw Error(me(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:kr(t)}}function uv(n,e){var t=kr(e.value),i=kr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function fm(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function cv(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function qf(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?cv(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var al,fv=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(al=al||document.createElement("div"),al.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=al.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function ya(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var sa={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ly=["Webkit","ms","Moz","O"];Object.keys(sa).forEach(function(n){Ly.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),sa[e]=sa[n]})});function hv(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||sa.hasOwnProperty(n)&&sa[n]?(""+e).trim():e+"px"}function dv(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=hv(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var Ny=Ut({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Yf(n,e){if(e){if(Ny[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(me(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(me(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(me(61))}if(e.style!=null&&typeof e.style!="object")throw Error(me(62))}}function $f(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Kf=null;function Id(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Zf=null,eo=null,to=null;function hm(n){if(n=Ja(n)){if(typeof Zf!="function")throw Error(me(280));var e=n.stateNode;e&&(e=ic(e),Zf(n.stateNode,n.type,e))}}function pv(n){eo?to?to.push(n):to=[n]:eo=n}function mv(){if(eo){var n=eo,e=to;if(to=eo=null,hm(n),e)for(n=0;n<e.length;n++)hm(e[n])}}function gv(n,e){return n(e)}function vv(){}var wc=!1;function _v(n,e,t){if(wc)return n(e,t);wc=!0;try{return gv(n,e,t)}finally{wc=!1,(eo!==null||to!==null)&&(vv(),mv())}}function Sa(n,e){var t=n.stateNode;if(t===null)return null;var i=ic(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(me(231,e,typeof t));return t}var Jf=!1;if(or)try{var Do={};Object.defineProperty(Do,"passive",{get:function(){Jf=!0}}),window.addEventListener("test",Do,Do),window.removeEventListener("test",Do,Do)}catch{Jf=!1}function Iy(n,e,t,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(c){this.onError(c)}}var oa=!1,Su=null,Mu=!1,Qf=null,Dy={onError:function(n){oa=!0,Su=n}};function Uy(n,e,t,i,r,s,o,a,l){oa=!1,Su=null,Iy.apply(Dy,arguments)}function Fy(n,e,t,i,r,s,o,a,l){if(Uy.apply(this,arguments),oa){if(oa){var u=Su;oa=!1,Su=null}else throw Error(me(198));Mu||(Mu=!0,Qf=u)}}function Es(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function xv(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function dm(n){if(Es(n)!==n)throw Error(me(188))}function Oy(n){var e=n.alternate;if(!e){if(e=Es(n),e===null)throw Error(me(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return dm(r),n;if(s===i)return dm(r),e;s=s.sibling}throw Error(me(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(me(189))}}if(t.alternate!==i)throw Error(me(190))}if(t.tag!==3)throw Error(me(188));return t.stateNode.current===t?n:e}function yv(n){return n=Oy(n),n!==null?Sv(n):null}function Sv(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=Sv(n);if(e!==null)return e;n=n.sibling}return null}var Mv=Jn.unstable_scheduleCallback,pm=Jn.unstable_cancelCallback,ky=Jn.unstable_shouldYield,By=Jn.unstable_requestPaint,kt=Jn.unstable_now,zy=Jn.unstable_getCurrentPriorityLevel,Dd=Jn.unstable_ImmediatePriority,Ev=Jn.unstable_UserBlockingPriority,Eu=Jn.unstable_NormalPriority,Hy=Jn.unstable_LowPriority,wv=Jn.unstable_IdlePriority,ju=null,ki=null;function Gy(n){if(ki&&typeof ki.onCommitFiberRoot=="function")try{ki.onCommitFiberRoot(ju,n,void 0,(n.current.flags&128)===128)}catch{}}var Ti=Math.clz32?Math.clz32:Xy,Vy=Math.log,Wy=Math.LN2;function Xy(n){return n>>>=0,n===0?32:31-(Vy(n)/Wy|0)|0}var ll=64,ul=4194304;function Qo(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function wu(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=Qo(a):(s&=o,s!==0&&(i=Qo(s)))}else o=t&~r,o!==0?i=Qo(o):s!==0&&(i=Qo(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Ti(e),r=1<<t,i|=n[t],e&=~r;return i}function qy(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Yy(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Ti(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=qy(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function jf(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Tv(){var n=ll;return ll<<=1,!(ll&4194240)&&(ll=64),n}function Tc(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Ka(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Ti(e),n[e]=t}function $y(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Ti(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function Ud(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Ti(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var vt=0;function Av(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var bv,Fd,Rv,Cv,Pv,eh=!1,cl=[],Pr=null,Lr=null,Nr=null,Ma=new Map,Ea=new Map,Mr=[],Ky="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function mm(n,e){switch(n){case"focusin":case"focusout":Pr=null;break;case"dragenter":case"dragleave":Lr=null;break;case"mouseover":case"mouseout":Nr=null;break;case"pointerover":case"pointerout":Ma.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ea.delete(e.pointerId)}}function Uo(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Ja(e),e!==null&&Fd(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function Zy(n,e,t,i,r){switch(e){case"focusin":return Pr=Uo(Pr,n,e,t,i,r),!0;case"dragenter":return Lr=Uo(Lr,n,e,t,i,r),!0;case"mouseover":return Nr=Uo(Nr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Ma.set(s,Uo(Ma.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Ea.set(s,Uo(Ea.get(s)||null,n,e,t,i,r)),!0}return!1}function Lv(n){var e=os(n.target);if(e!==null){var t=Es(e);if(t!==null){if(e=t.tag,e===13){if(e=xv(t),e!==null){n.blockedOn=e,Pv(n.priority,function(){Rv(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function nu(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=th(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Kf=i,t.target.dispatchEvent(i),Kf=null}else return e=Ja(t),e!==null&&Fd(e),n.blockedOn=t,!1;e.shift()}return!0}function gm(n,e,t){nu(n)&&t.delete(e)}function Jy(){eh=!1,Pr!==null&&nu(Pr)&&(Pr=null),Lr!==null&&nu(Lr)&&(Lr=null),Nr!==null&&nu(Nr)&&(Nr=null),Ma.forEach(gm),Ea.forEach(gm)}function Fo(n,e){n.blockedOn===e&&(n.blockedOn=null,eh||(eh=!0,Jn.unstable_scheduleCallback(Jn.unstable_NormalPriority,Jy)))}function wa(n){function e(r){return Fo(r,n)}if(0<cl.length){Fo(cl[0],n);for(var t=1;t<cl.length;t++){var i=cl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Pr!==null&&Fo(Pr,n),Lr!==null&&Fo(Lr,n),Nr!==null&&Fo(Nr,n),Ma.forEach(e),Ea.forEach(e),t=0;t<Mr.length;t++)i=Mr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Mr.length&&(t=Mr[0],t.blockedOn===null);)Lv(t),t.blockedOn===null&&Mr.shift()}var no=fr.ReactCurrentBatchConfig,Tu=!0;function Qy(n,e,t,i){var r=vt,s=no.transition;no.transition=null;try{vt=1,Od(n,e,t,i)}finally{vt=r,no.transition=s}}function jy(n,e,t,i){var r=vt,s=no.transition;no.transition=null;try{vt=4,Od(n,e,t,i)}finally{vt=r,no.transition=s}}function Od(n,e,t,i){if(Tu){var r=th(n,e,t,i);if(r===null)Uc(n,e,i,Au,t),mm(n,i);else if(Zy(r,n,e,t,i))i.stopPropagation();else if(mm(n,i),e&4&&-1<Ky.indexOf(n)){for(;r!==null;){var s=Ja(r);if(s!==null&&bv(s),s=th(n,e,t,i),s===null&&Uc(n,e,i,Au,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else Uc(n,e,i,null,t)}}var Au=null;function th(n,e,t,i){if(Au=null,n=Id(i),n=os(n),n!==null)if(e=Es(n),e===null)n=null;else if(t=e.tag,t===13){if(n=xv(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Au=n,null}function Nv(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(zy()){case Dd:return 1;case Ev:return 4;case Eu:case Hy:return 16;case wv:return 536870912;default:return 16}default:return 16}}var Ar=null,kd=null,iu=null;function Iv(){if(iu)return iu;var n,e=kd,t=e.length,i,r="value"in Ar?Ar.value:Ar.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return iu=r.slice(n,1<i?1-i:void 0)}function ru(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function fl(){return!0}function vm(){return!1}function jn(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?fl:vm,this.isPropagationStopped=vm,this}return Ut(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=fl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=fl)},persist:function(){},isPersistent:fl}),e}var Ao={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Bd=jn(Ao),Za=Ut({},Ao,{view:0,detail:0}),eS=jn(Za),Ac,bc,Oo,ec=Ut({},Za,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:zd,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Oo&&(Oo&&n.type==="mousemove"?(Ac=n.screenX-Oo.screenX,bc=n.screenY-Oo.screenY):bc=Ac=0,Oo=n),Ac)},movementY:function(n){return"movementY"in n?n.movementY:bc}}),_m=jn(ec),tS=Ut({},ec,{dataTransfer:0}),nS=jn(tS),iS=Ut({},Za,{relatedTarget:0}),Rc=jn(iS),rS=Ut({},Ao,{animationName:0,elapsedTime:0,pseudoElement:0}),sS=jn(rS),oS=Ut({},Ao,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),aS=jn(oS),lS=Ut({},Ao,{data:0}),xm=jn(lS),uS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},cS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},fS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function hS(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=fS[n])?!!e[n]:!1}function zd(){return hS}var dS=Ut({},Za,{key:function(n){if(n.key){var e=uS[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=ru(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?cS[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:zd,charCode:function(n){return n.type==="keypress"?ru(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?ru(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),pS=jn(dS),mS=Ut({},ec,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ym=jn(mS),gS=Ut({},Za,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:zd}),vS=jn(gS),_S=Ut({},Ao,{propertyName:0,elapsedTime:0,pseudoElement:0}),xS=jn(_S),yS=Ut({},ec,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),SS=jn(yS),MS=[9,13,27,32],Hd=or&&"CompositionEvent"in window,aa=null;or&&"documentMode"in document&&(aa=document.documentMode);var ES=or&&"TextEvent"in window&&!aa,Dv=or&&(!Hd||aa&&8<aa&&11>=aa),Sm=" ",Mm=!1;function Uv(n,e){switch(n){case"keyup":return MS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Fv(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Gs=!1;function wS(n,e){switch(n){case"compositionend":return Fv(e);case"keypress":return e.which!==32?null:(Mm=!0,Sm);case"textInput":return n=e.data,n===Sm&&Mm?null:n;default:return null}}function TS(n,e){if(Gs)return n==="compositionend"||!Hd&&Uv(n,e)?(n=Iv(),iu=kd=Ar=null,Gs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Dv&&e.locale!=="ko"?null:e.data;default:return null}}var AS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Em(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!AS[n.type]:e==="textarea"}function Ov(n,e,t,i){pv(i),e=bu(e,"onChange"),0<e.length&&(t=new Bd("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var la=null,Ta=null;function bS(n){$v(n,0)}function tc(n){var e=Xs(n);if(av(e))return n}function RS(n,e){if(n==="change")return e}var kv=!1;if(or){var Cc;if(or){var Pc="oninput"in document;if(!Pc){var wm=document.createElement("div");wm.setAttribute("oninput","return;"),Pc=typeof wm.oninput=="function"}Cc=Pc}else Cc=!1;kv=Cc&&(!document.documentMode||9<document.documentMode)}function Tm(){la&&(la.detachEvent("onpropertychange",Bv),Ta=la=null)}function Bv(n){if(n.propertyName==="value"&&tc(Ta)){var e=[];Ov(e,Ta,n,Id(n)),_v(bS,e)}}function CS(n,e,t){n==="focusin"?(Tm(),la=e,Ta=t,la.attachEvent("onpropertychange",Bv)):n==="focusout"&&Tm()}function PS(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return tc(Ta)}function LS(n,e){if(n==="click")return tc(e)}function NS(n,e){if(n==="input"||n==="change")return tc(e)}function IS(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Ri=typeof Object.is=="function"?Object.is:IS;function Aa(n,e){if(Ri(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Of.call(e,r)||!Ri(n[r],e[r]))return!1}return!0}function Am(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function bm(n,e){var t=Am(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Am(t)}}function zv(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?zv(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function Hv(){for(var n=window,e=yu();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=yu(n.document)}return e}function Gd(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function DS(n){var e=Hv(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&zv(t.ownerDocument.documentElement,t)){if(i!==null&&Gd(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=bm(t,s);var o=bm(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var US=or&&"documentMode"in document&&11>=document.documentMode,Vs=null,nh=null,ua=null,ih=!1;function Rm(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;ih||Vs==null||Vs!==yu(i)||(i=Vs,"selectionStart"in i&&Gd(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),ua&&Aa(ua,i)||(ua=i,i=bu(nh,"onSelect"),0<i.length&&(e=new Bd("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Vs)))}function hl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Ws={animationend:hl("Animation","AnimationEnd"),animationiteration:hl("Animation","AnimationIteration"),animationstart:hl("Animation","AnimationStart"),transitionend:hl("Transition","TransitionEnd")},Lc={},Gv={};or&&(Gv=document.createElement("div").style,"AnimationEvent"in window||(delete Ws.animationend.animation,delete Ws.animationiteration.animation,delete Ws.animationstart.animation),"TransitionEvent"in window||delete Ws.transitionend.transition);function nc(n){if(Lc[n])return Lc[n];if(!Ws[n])return n;var e=Ws[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in Gv)return Lc[n]=e[t];return n}var Vv=nc("animationend"),Wv=nc("animationiteration"),Xv=nc("animationstart"),qv=nc("transitionend"),Yv=new Map,Cm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Wr(n,e){Yv.set(n,e),Ms(e,[n])}for(var Nc=0;Nc<Cm.length;Nc++){var Ic=Cm[Nc],FS=Ic.toLowerCase(),OS=Ic[0].toUpperCase()+Ic.slice(1);Wr(FS,"on"+OS)}Wr(Vv,"onAnimationEnd");Wr(Wv,"onAnimationIteration");Wr(Xv,"onAnimationStart");Wr("dblclick","onDoubleClick");Wr("focusin","onFocus");Wr("focusout","onBlur");Wr(qv,"onTransitionEnd");ao("onMouseEnter",["mouseout","mouseover"]);ao("onMouseLeave",["mouseout","mouseover"]);ao("onPointerEnter",["pointerout","pointerover"]);ao("onPointerLeave",["pointerout","pointerover"]);Ms("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ms("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ms("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ms("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ms("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ms("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var jo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),kS=new Set("cancel close invalid load scroll toggle".split(" ").concat(jo));function Pm(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,Fy(i,e,void 0,n),n.currentTarget=null}function $v(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;Pm(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;Pm(r,a,u),s=l}}}if(Mu)throw n=Qf,Mu=!1,Qf=null,n}function wt(n,e){var t=e[lh];t===void 0&&(t=e[lh]=new Set);var i=n+"__bubble";t.has(i)||(Kv(e,n,2,!1),t.add(i))}function Dc(n,e,t){var i=0;e&&(i|=4),Kv(t,n,i,e)}var dl="_reactListening"+Math.random().toString(36).slice(2);function ba(n){if(!n[dl]){n[dl]=!0,nv.forEach(function(t){t!=="selectionchange"&&(kS.has(t)||Dc(t,!1,n),Dc(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[dl]||(e[dl]=!0,Dc("selectionchange",!1,e))}}function Kv(n,e,t,i){switch(Nv(e)){case 1:var r=Qy;break;case 4:r=jy;break;default:r=Od}t=r.bind(null,e,t,n),r=void 0,!Jf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function Uc(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=os(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}_v(function(){var u=s,c=Id(t),d=[];e:{var h=Yv.get(n);if(h!==void 0){var p=Bd,x=n;switch(n){case"keypress":if(ru(t)===0)break e;case"keydown":case"keyup":p=pS;break;case"focusin":x="focus",p=Rc;break;case"focusout":x="blur",p=Rc;break;case"beforeblur":case"afterblur":p=Rc;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=_m;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=nS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=vS;break;case Vv:case Wv:case Xv:p=sS;break;case qv:p=xS;break;case"scroll":p=eS;break;case"wheel":p=SS;break;case"copy":case"cut":case"paste":p=aS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=ym}var M=(e&4)!==0,g=!M&&n==="scroll",f=M?h!==null?h+"Capture":null:h;M=[];for(var m=u,y;m!==null;){y=m;var v=y.stateNode;if(y.tag===5&&v!==null&&(y=v,f!==null&&(v=Sa(m,f),v!=null&&M.push(Ra(m,v,y)))),g)break;m=m.return}0<M.length&&(h=new p(h,x,null,t,c),d.push({event:h,listeners:M}))}}if(!(e&7)){e:{if(h=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",h&&t!==Kf&&(x=t.relatedTarget||t.fromElement)&&(os(x)||x[ar]))break e;if((p||h)&&(h=c.window===c?c:(h=c.ownerDocument)?h.defaultView||h.parentWindow:window,p?(x=t.relatedTarget||t.toElement,p=u,x=x?os(x):null,x!==null&&(g=Es(x),x!==g||x.tag!==5&&x.tag!==6)&&(x=null)):(p=null,x=u),p!==x)){if(M=_m,v="onMouseLeave",f="onMouseEnter",m="mouse",(n==="pointerout"||n==="pointerover")&&(M=ym,v="onPointerLeave",f="onPointerEnter",m="pointer"),g=p==null?h:Xs(p),y=x==null?h:Xs(x),h=new M(v,m+"leave",p,t,c),h.target=g,h.relatedTarget=y,v=null,os(c)===u&&(M=new M(f,m+"enter",x,t,c),M.target=y,M.relatedTarget=g,v=M),g=v,p&&x)t:{for(M=p,f=x,m=0,y=M;y;y=Ts(y))m++;for(y=0,v=f;v;v=Ts(v))y++;for(;0<m-y;)M=Ts(M),m--;for(;0<y-m;)f=Ts(f),y--;for(;m--;){if(M===f||f!==null&&M===f.alternate)break t;M=Ts(M),f=Ts(f)}M=null}else M=null;p!==null&&Lm(d,h,p,M,!1),x!==null&&g!==null&&Lm(d,g,x,M,!0)}}e:{if(h=u?Xs(u):window,p=h.nodeName&&h.nodeName.toLowerCase(),p==="select"||p==="input"&&h.type==="file")var w=RS;else if(Em(h))if(kv)w=NS;else{w=PS;var E=CS}else(p=h.nodeName)&&p.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(w=LS);if(w&&(w=w(n,u))){Ov(d,w,t,c);break e}E&&E(n,h,u),n==="focusout"&&(E=h._wrapperState)&&E.controlled&&h.type==="number"&&Wf(h,"number",h.value)}switch(E=u?Xs(u):window,n){case"focusin":(Em(E)||E.contentEditable==="true")&&(Vs=E,nh=u,ua=null);break;case"focusout":ua=nh=Vs=null;break;case"mousedown":ih=!0;break;case"contextmenu":case"mouseup":case"dragend":ih=!1,Rm(d,t,c);break;case"selectionchange":if(US)break;case"keydown":case"keyup":Rm(d,t,c)}var _;if(Hd)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else Gs?Uv(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(Dv&&t.locale!=="ko"&&(Gs||S!=="onCompositionStart"?S==="onCompositionEnd"&&Gs&&(_=Iv()):(Ar=c,kd="value"in Ar?Ar.value:Ar.textContent,Gs=!0)),E=bu(u,S),0<E.length&&(S=new xm(S,n,null,t,c),d.push({event:S,listeners:E}),_?S.data=_:(_=Fv(t),_!==null&&(S.data=_)))),(_=ES?wS(n,t):TS(n,t))&&(u=bu(u,"onBeforeInput"),0<u.length&&(c=new xm("onBeforeInput","beforeinput",null,t,c),d.push({event:c,listeners:u}),c.data=_))}$v(d,e)})}function Ra(n,e,t){return{instance:n,listener:e,currentTarget:t}}function bu(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Sa(n,t),s!=null&&i.unshift(Ra(n,s,r)),s=Sa(n,e),s!=null&&i.push(Ra(n,s,r))),n=n.return}return i}function Ts(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Lm(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=Sa(t,s),l!=null&&o.unshift(Ra(t,l,a))):r||(l=Sa(t,s),l!=null&&o.push(Ra(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var BS=/\r\n?/g,zS=/\u0000|\uFFFD/g;function Nm(n){return(typeof n=="string"?n:""+n).replace(BS,`
`).replace(zS,"")}function pl(n,e,t){if(e=Nm(e),Nm(n)!==e&&t)throw Error(me(425))}function Ru(){}var rh=null,sh=null;function oh(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var ah=typeof setTimeout=="function"?setTimeout:void 0,HS=typeof clearTimeout=="function"?clearTimeout:void 0,Im=typeof Promise=="function"?Promise:void 0,GS=typeof queueMicrotask=="function"?queueMicrotask:typeof Im<"u"?function(n){return Im.resolve(null).then(n).catch(VS)}:ah;function VS(n){setTimeout(function(){throw n})}function Fc(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),wa(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);wa(e)}function Ir(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function Dm(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var bo=Math.random().toString(36).slice(2),Fi="__reactFiber$"+bo,Ca="__reactProps$"+bo,ar="__reactContainer$"+bo,lh="__reactEvents$"+bo,WS="__reactListeners$"+bo,XS="__reactHandles$"+bo;function os(n){var e=n[Fi];if(e)return e;for(var t=n.parentNode;t;){if(e=t[ar]||t[Fi]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=Dm(n);n!==null;){if(t=n[Fi])return t;n=Dm(n)}return e}n=t,t=n.parentNode}return null}function Ja(n){return n=n[Fi]||n[ar],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Xs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(me(33))}function ic(n){return n[Ca]||null}var uh=[],qs=-1;function Xr(n){return{current:n}}function Tt(n){0>qs||(n.current=uh[qs],uh[qs]=null,qs--)}function Mt(n,e){qs++,uh[qs]=n.current,n.current=e}var Br={},_n=Xr(Br),kn=Xr(!1),ms=Br;function lo(n,e){var t=n.type.contextTypes;if(!t)return Br;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Bn(n){return n=n.childContextTypes,n!=null}function Cu(){Tt(kn),Tt(_n)}function Um(n,e,t){if(_n.current!==Br)throw Error(me(168));Mt(_n,e),Mt(kn,t)}function Zv(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(me(108,Cy(n)||"Unknown",r));return Ut({},t,i)}function Pu(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Br,ms=_n.current,Mt(_n,n),Mt(kn,kn.current),!0}function Fm(n,e,t){var i=n.stateNode;if(!i)throw Error(me(169));t?(n=Zv(n,e,ms),i.__reactInternalMemoizedMergedChildContext=n,Tt(kn),Tt(_n),Mt(_n,n)):Tt(kn),Mt(kn,t)}var Qi=null,rc=!1,Oc=!1;function Jv(n){Qi===null?Qi=[n]:Qi.push(n)}function qS(n){rc=!0,Jv(n)}function qr(){if(!Oc&&Qi!==null){Oc=!0;var n=0,e=vt;try{var t=Qi;for(vt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}Qi=null,rc=!1}catch(r){throw Qi!==null&&(Qi=Qi.slice(n+1)),Mv(Dd,qr),r}finally{vt=e,Oc=!1}}return null}var Ys=[],$s=0,Lu=null,Nu=0,ii=[],ri=0,gs=null,ji=1,er="";function ns(n,e){Ys[$s++]=Nu,Ys[$s++]=Lu,Lu=n,Nu=e}function Qv(n,e,t){ii[ri++]=ji,ii[ri++]=er,ii[ri++]=gs,gs=n;var i=ji;n=er;var r=32-Ti(i)-1;i&=~(1<<r),t+=1;var s=32-Ti(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,ji=1<<32-Ti(e)+r|t<<r|i,er=s+n}else ji=1<<s|t<<r|i,er=n}function Vd(n){n.return!==null&&(ns(n,1),Qv(n,1,0))}function Wd(n){for(;n===Lu;)Lu=Ys[--$s],Ys[$s]=null,Nu=Ys[--$s],Ys[$s]=null;for(;n===gs;)gs=ii[--ri],ii[ri]=null,er=ii[--ri],ii[ri]=null,ji=ii[--ri],ii[ri]=null}var Zn=null,Kn=null,bt=!1,yi=null;function jv(n,e){var t=si(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function Om(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,Zn=n,Kn=Ir(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,Zn=n,Kn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=gs!==null?{id:ji,overflow:er}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=si(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,Zn=n,Kn=null,!0):!1;default:return!1}}function ch(n){return(n.mode&1)!==0&&(n.flags&128)===0}function fh(n){if(bt){var e=Kn;if(e){var t=e;if(!Om(n,e)){if(ch(n))throw Error(me(418));e=Ir(t.nextSibling);var i=Zn;e&&Om(n,e)?jv(i,t):(n.flags=n.flags&-4097|2,bt=!1,Zn=n)}}else{if(ch(n))throw Error(me(418));n.flags=n.flags&-4097|2,bt=!1,Zn=n}}}function km(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Zn=n}function ml(n){if(n!==Zn)return!1;if(!bt)return km(n),bt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!oh(n.type,n.memoizedProps)),e&&(e=Kn)){if(ch(n))throw e_(),Error(me(418));for(;e;)jv(n,e),e=Ir(e.nextSibling)}if(km(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(me(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){Kn=Ir(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}Kn=null}}else Kn=Zn?Ir(n.stateNode.nextSibling):null;return!0}function e_(){for(var n=Kn;n;)n=Ir(n.nextSibling)}function uo(){Kn=Zn=null,bt=!1}function Xd(n){yi===null?yi=[n]:yi.push(n)}var YS=fr.ReactCurrentBatchConfig;function ko(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(me(309));var i=t.stateNode}if(!i)throw Error(me(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(me(284));if(!t._owner)throw Error(me(290,n))}return n}function gl(n,e){throw n=Object.prototype.toString.call(e),Error(me(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function Bm(n){var e=n._init;return e(n._payload)}function t_(n){function e(f,m){if(n){var y=f.deletions;y===null?(f.deletions=[m],f.flags|=16):y.push(m)}}function t(f,m){if(!n)return null;for(;m!==null;)e(f,m),m=m.sibling;return null}function i(f,m){for(f=new Map;m!==null;)m.key!==null?f.set(m.key,m):f.set(m.index,m),m=m.sibling;return f}function r(f,m){return f=Or(f,m),f.index=0,f.sibling=null,f}function s(f,m,y){return f.index=y,n?(y=f.alternate,y!==null?(y=y.index,y<m?(f.flags|=2,m):y):(f.flags|=2,m)):(f.flags|=1048576,m)}function o(f){return n&&f.alternate===null&&(f.flags|=2),f}function a(f,m,y,v){return m===null||m.tag!==6?(m=Wc(y,f.mode,v),m.return=f,m):(m=r(m,y),m.return=f,m)}function l(f,m,y,v){var w=y.type;return w===Hs?c(f,m,y.props.children,v,y.key):m!==null&&(m.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===xr&&Bm(w)===m.type)?(v=r(m,y.props),v.ref=ko(f,m,y),v.return=f,v):(v=fu(y.type,y.key,y.props,null,f.mode,v),v.ref=ko(f,m,y),v.return=f,v)}function u(f,m,y,v){return m===null||m.tag!==4||m.stateNode.containerInfo!==y.containerInfo||m.stateNode.implementation!==y.implementation?(m=Xc(y,f.mode,v),m.return=f,m):(m=r(m,y.children||[]),m.return=f,m)}function c(f,m,y,v,w){return m===null||m.tag!==7?(m=fs(y,f.mode,v,w),m.return=f,m):(m=r(m,y),m.return=f,m)}function d(f,m,y){if(typeof m=="string"&&m!==""||typeof m=="number")return m=Wc(""+m,f.mode,y),m.return=f,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case sl:return y=fu(m.type,m.key,m.props,null,f.mode,y),y.ref=ko(f,null,m),y.return=f,y;case zs:return m=Xc(m,f.mode,y),m.return=f,m;case xr:var v=m._init;return d(f,v(m._payload),y)}if(Jo(m)||Io(m))return m=fs(m,f.mode,y,null),m.return=f,m;gl(f,m)}return null}function h(f,m,y,v){var w=m!==null?m.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return w!==null?null:a(f,m,""+y,v);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case sl:return y.key===w?l(f,m,y,v):null;case zs:return y.key===w?u(f,m,y,v):null;case xr:return w=y._init,h(f,m,w(y._payload),v)}if(Jo(y)||Io(y))return w!==null?null:c(f,m,y,v,null);gl(f,y)}return null}function p(f,m,y,v,w){if(typeof v=="string"&&v!==""||typeof v=="number")return f=f.get(y)||null,a(m,f,""+v,w);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case sl:return f=f.get(v.key===null?y:v.key)||null,l(m,f,v,w);case zs:return f=f.get(v.key===null?y:v.key)||null,u(m,f,v,w);case xr:var E=v._init;return p(f,m,y,E(v._payload),w)}if(Jo(v)||Io(v))return f=f.get(y)||null,c(m,f,v,w,null);gl(m,v)}return null}function x(f,m,y,v){for(var w=null,E=null,_=m,S=m=0,N=null;_!==null&&S<y.length;S++){_.index>S?(N=_,_=null):N=_.sibling;var R=h(f,_,y[S],v);if(R===null){_===null&&(_=N);break}n&&_&&R.alternate===null&&e(f,_),m=s(R,m,S),E===null?w=R:E.sibling=R,E=R,_=N}if(S===y.length)return t(f,_),bt&&ns(f,S),w;if(_===null){for(;S<y.length;S++)_=d(f,y[S],v),_!==null&&(m=s(_,m,S),E===null?w=_:E.sibling=_,E=_);return bt&&ns(f,S),w}for(_=i(f,_);S<y.length;S++)N=p(_,f,S,y[S],v),N!==null&&(n&&N.alternate!==null&&_.delete(N.key===null?S:N.key),m=s(N,m,S),E===null?w=N:E.sibling=N,E=N);return n&&_.forEach(function(T){return e(f,T)}),bt&&ns(f,S),w}function M(f,m,y,v){var w=Io(y);if(typeof w!="function")throw Error(me(150));if(y=w.call(y),y==null)throw Error(me(151));for(var E=w=null,_=m,S=m=0,N=null,R=y.next();_!==null&&!R.done;S++,R=y.next()){_.index>S?(N=_,_=null):N=_.sibling;var T=h(f,_,R.value,v);if(T===null){_===null&&(_=N);break}n&&_&&T.alternate===null&&e(f,_),m=s(T,m,S),E===null?w=T:E.sibling=T,E=T,_=N}if(R.done)return t(f,_),bt&&ns(f,S),w;if(_===null){for(;!R.done;S++,R=y.next())R=d(f,R.value,v),R!==null&&(m=s(R,m,S),E===null?w=R:E.sibling=R,E=R);return bt&&ns(f,S),w}for(_=i(f,_);!R.done;S++,R=y.next())R=p(_,f,S,R.value,v),R!==null&&(n&&R.alternate!==null&&_.delete(R.key===null?S:R.key),m=s(R,m,S),E===null?w=R:E.sibling=R,E=R);return n&&_.forEach(function(C){return e(f,C)}),bt&&ns(f,S),w}function g(f,m,y,v){if(typeof y=="object"&&y!==null&&y.type===Hs&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case sl:e:{for(var w=y.key,E=m;E!==null;){if(E.key===w){if(w=y.type,w===Hs){if(E.tag===7){t(f,E.sibling),m=r(E,y.props.children),m.return=f,f=m;break e}}else if(E.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===xr&&Bm(w)===E.type){t(f,E.sibling),m=r(E,y.props),m.ref=ko(f,E,y),m.return=f,f=m;break e}t(f,E);break}else e(f,E);E=E.sibling}y.type===Hs?(m=fs(y.props.children,f.mode,v,y.key),m.return=f,f=m):(v=fu(y.type,y.key,y.props,null,f.mode,v),v.ref=ko(f,m,y),v.return=f,f=v)}return o(f);case zs:e:{for(E=y.key;m!==null;){if(m.key===E)if(m.tag===4&&m.stateNode.containerInfo===y.containerInfo&&m.stateNode.implementation===y.implementation){t(f,m.sibling),m=r(m,y.children||[]),m.return=f,f=m;break e}else{t(f,m);break}else e(f,m);m=m.sibling}m=Xc(y,f.mode,v),m.return=f,f=m}return o(f);case xr:return E=y._init,g(f,m,E(y._payload),v)}if(Jo(y))return x(f,m,y,v);if(Io(y))return M(f,m,y,v);gl(f,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,m!==null&&m.tag===6?(t(f,m.sibling),m=r(m,y),m.return=f,f=m):(t(f,m),m=Wc(y,f.mode,v),m.return=f,f=m),o(f)):t(f,m)}return g}var co=t_(!0),n_=t_(!1),Iu=Xr(null),Du=null,Ks=null,qd=null;function Yd(){qd=Ks=Du=null}function $d(n){var e=Iu.current;Tt(Iu),n._currentValue=e}function hh(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function io(n,e){Du=n,qd=Ks=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Un=!0),n.firstContext=null)}function ai(n){var e=n._currentValue;if(qd!==n)if(n={context:n,memoizedValue:e,next:null},Ks===null){if(Du===null)throw Error(me(308));Ks=n,Du.dependencies={lanes:0,firstContext:n}}else Ks=Ks.next=n;return e}var as=null;function Kd(n){as===null?as=[n]:as.push(n)}function i_(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Kd(e)):(t.next=r.next,r.next=t),e.interleaved=t,lr(n,i)}function lr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var yr=!1;function Zd(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function r_(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function ir(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Dr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,ft&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,lr(n,t)}return r=i.interleaved,r===null?(e.next=e,Kd(i)):(e.next=r.next,r.next=e),i.interleaved=e,lr(n,t)}function su(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Ud(n,t)}}function zm(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Uu(n,e,t,i){var r=n.updateQueue;yr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=n.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var d=r.baseState;o=0,c=u=l=null,a=s;do{var h=a.lane,p=a.eventTime;if((i&h)===h){c!==null&&(c=c.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var x=n,M=a;switch(h=e,p=t,M.tag){case 1:if(x=M.payload,typeof x=="function"){d=x.call(p,d,h);break e}d=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=M.payload,h=typeof x=="function"?x.call(p,d,h):x,h==null)break e;d=Ut({},d,h);break e;case 2:yr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,h=r.effects,h===null?r.effects=[a]:h.push(a))}else p={eventTime:p,lane:h,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=p,l=d):c=c.next=p,o|=h;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;h=a,a=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(c===null&&(l=d),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);_s|=o,n.lanes=o,n.memoizedState=d}}function Hm(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(me(191,r));r.call(i)}}}var Qa={},Bi=Xr(Qa),Pa=Xr(Qa),La=Xr(Qa);function ls(n){if(n===Qa)throw Error(me(174));return n}function Jd(n,e){switch(Mt(La,e),Mt(Pa,n),Mt(Bi,Qa),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:qf(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=qf(e,n)}Tt(Bi),Mt(Bi,e)}function fo(){Tt(Bi),Tt(Pa),Tt(La)}function s_(n){ls(La.current);var e=ls(Bi.current),t=qf(e,n.type);e!==t&&(Mt(Pa,n),Mt(Bi,t))}function Qd(n){Pa.current===n&&(Tt(Bi),Tt(Pa))}var Lt=Xr(0);function Fu(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var kc=[];function jd(){for(var n=0;n<kc.length;n++)kc[n]._workInProgressVersionPrimary=null;kc.length=0}var ou=fr.ReactCurrentDispatcher,Bc=fr.ReactCurrentBatchConfig,vs=0,Dt=null,qt=null,jt=null,Ou=!1,ca=!1,Na=0,$S=0;function fn(){throw Error(me(321))}function ep(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Ri(n[t],e[t]))return!1;return!0}function tp(n,e,t,i,r,s){if(vs=s,Dt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,ou.current=n===null||n.memoizedState===null?QS:jS,n=t(i,r),ca){s=0;do{if(ca=!1,Na=0,25<=s)throw Error(me(301));s+=1,jt=qt=null,e.updateQueue=null,ou.current=eM,n=t(i,r)}while(ca)}if(ou.current=ku,e=qt!==null&&qt.next!==null,vs=0,jt=qt=Dt=null,Ou=!1,e)throw Error(me(300));return n}function np(){var n=Na!==0;return Na=0,n}function Ii(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return jt===null?Dt.memoizedState=jt=n:jt=jt.next=n,jt}function li(){if(qt===null){var n=Dt.alternate;n=n!==null?n.memoizedState:null}else n=qt.next;var e=jt===null?Dt.memoizedState:jt.next;if(e!==null)jt=e,qt=n;else{if(n===null)throw Error(me(310));qt=n,n={memoizedState:qt.memoizedState,baseState:qt.baseState,baseQueue:qt.baseQueue,queue:qt.queue,next:null},jt===null?Dt.memoizedState=jt=n:jt=jt.next=n}return jt}function Ia(n,e){return typeof e=="function"?e(n):e}function zc(n){var e=li(),t=e.queue;if(t===null)throw Error(me(311));t.lastRenderedReducer=n;var i=qt,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((vs&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var d={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=d,o=i):l=l.next=d,Dt.lanes|=c,_s|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Ri(i,e.memoizedState)||(Un=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Dt.lanes|=s,_s|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Hc(n){var e=li(),t=e.queue;if(t===null)throw Error(me(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Ri(s,e.memoizedState)||(Un=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function o_(){}function a_(n,e){var t=Dt,i=li(),r=e(),s=!Ri(i.memoizedState,r);if(s&&(i.memoizedState=r,Un=!0),i=i.queue,ip(c_.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||jt!==null&&jt.memoizedState.tag&1){if(t.flags|=2048,Da(9,u_.bind(null,t,i,r,e),void 0,null),en===null)throw Error(me(349));vs&30||l_(t,e,r)}return r}function l_(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Dt.updateQueue,e===null?(e={lastEffect:null,stores:null},Dt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function u_(n,e,t,i){e.value=t,e.getSnapshot=i,f_(e)&&h_(n)}function c_(n,e,t){return t(function(){f_(e)&&h_(n)})}function f_(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Ri(n,t)}catch{return!0}}function h_(n){var e=lr(n,1);e!==null&&Ai(e,n,1,-1)}function Gm(n){var e=Ii();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ia,lastRenderedState:n},e.queue=n,n=n.dispatch=JS.bind(null,Dt,n),[e.memoizedState,n]}function Da(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Dt.updateQueue,e===null?(e={lastEffect:null,stores:null},Dt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function d_(){return li().memoizedState}function au(n,e,t,i){var r=Ii();Dt.flags|=n,r.memoizedState=Da(1|e,t,void 0,i===void 0?null:i)}function sc(n,e,t,i){var r=li();i=i===void 0?null:i;var s=void 0;if(qt!==null){var o=qt.memoizedState;if(s=o.destroy,i!==null&&ep(i,o.deps)){r.memoizedState=Da(e,t,s,i);return}}Dt.flags|=n,r.memoizedState=Da(1|e,t,s,i)}function Vm(n,e){return au(8390656,8,n,e)}function ip(n,e){return sc(2048,8,n,e)}function p_(n,e){return sc(4,2,n,e)}function m_(n,e){return sc(4,4,n,e)}function g_(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function v_(n,e,t){return t=t!=null?t.concat([n]):null,sc(4,4,g_.bind(null,e,n),t)}function rp(){}function __(n,e){var t=li();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&ep(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function x_(n,e){var t=li();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&ep(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function y_(n,e,t){return vs&21?(Ri(t,e)||(t=Tv(),Dt.lanes|=t,_s|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Un=!0),n.memoizedState=t)}function KS(n,e){var t=vt;vt=t!==0&&4>t?t:4,n(!0);var i=Bc.transition;Bc.transition={};try{n(!1),e()}finally{vt=t,Bc.transition=i}}function S_(){return li().memoizedState}function ZS(n,e,t){var i=Fr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},M_(n))E_(e,t);else if(t=i_(n,e,t,i),t!==null){var r=An();Ai(t,n,i,r),w_(t,e,i)}}function JS(n,e,t){var i=Fr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(M_(n))E_(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Ri(a,o)){var l=e.interleaved;l===null?(r.next=r,Kd(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=i_(n,e,r,i),t!==null&&(r=An(),Ai(t,n,i,r),w_(t,e,i))}}function M_(n){var e=n.alternate;return n===Dt||e!==null&&e===Dt}function E_(n,e){ca=Ou=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function w_(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Ud(n,t)}}var ku={readContext:ai,useCallback:fn,useContext:fn,useEffect:fn,useImperativeHandle:fn,useInsertionEffect:fn,useLayoutEffect:fn,useMemo:fn,useReducer:fn,useRef:fn,useState:fn,useDebugValue:fn,useDeferredValue:fn,useTransition:fn,useMutableSource:fn,useSyncExternalStore:fn,useId:fn,unstable_isNewReconciler:!1},QS={readContext:ai,useCallback:function(n,e){return Ii().memoizedState=[n,e===void 0?null:e],n},useContext:ai,useEffect:Vm,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,au(4194308,4,g_.bind(null,e,n),t)},useLayoutEffect:function(n,e){return au(4194308,4,n,e)},useInsertionEffect:function(n,e){return au(4,2,n,e)},useMemo:function(n,e){var t=Ii();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Ii();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=ZS.bind(null,Dt,n),[i.memoizedState,n]},useRef:function(n){var e=Ii();return n={current:n},e.memoizedState=n},useState:Gm,useDebugValue:rp,useDeferredValue:function(n){return Ii().memoizedState=n},useTransition:function(){var n=Gm(!1),e=n[0];return n=KS.bind(null,n[1]),Ii().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Dt,r=Ii();if(bt){if(t===void 0)throw Error(me(407));t=t()}else{if(t=e(),en===null)throw Error(me(349));vs&30||l_(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,Vm(c_.bind(null,i,s,n),[n]),i.flags|=2048,Da(9,u_.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Ii(),e=en.identifierPrefix;if(bt){var t=er,i=ji;t=(i&~(1<<32-Ti(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Na++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=$S++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},jS={readContext:ai,useCallback:__,useContext:ai,useEffect:ip,useImperativeHandle:v_,useInsertionEffect:p_,useLayoutEffect:m_,useMemo:x_,useReducer:zc,useRef:d_,useState:function(){return zc(Ia)},useDebugValue:rp,useDeferredValue:function(n){var e=li();return y_(e,qt.memoizedState,n)},useTransition:function(){var n=zc(Ia)[0],e=li().memoizedState;return[n,e]},useMutableSource:o_,useSyncExternalStore:a_,useId:S_,unstable_isNewReconciler:!1},eM={readContext:ai,useCallback:__,useContext:ai,useEffect:ip,useImperativeHandle:v_,useInsertionEffect:p_,useLayoutEffect:m_,useMemo:x_,useReducer:Hc,useRef:d_,useState:function(){return Hc(Ia)},useDebugValue:rp,useDeferredValue:function(n){var e=li();return qt===null?e.memoizedState=n:y_(e,qt.memoizedState,n)},useTransition:function(){var n=Hc(Ia)[0],e=li().memoizedState;return[n,e]},useMutableSource:o_,useSyncExternalStore:a_,useId:S_,unstable_isNewReconciler:!1};function _i(n,e){if(n&&n.defaultProps){e=Ut({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function dh(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Ut({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var oc={isMounted:function(n){return(n=n._reactInternals)?Es(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=An(),r=Fr(n),s=ir(i,r);s.payload=e,t!=null&&(s.callback=t),e=Dr(n,s,r),e!==null&&(Ai(e,n,r,i),su(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=An(),r=Fr(n),s=ir(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Dr(n,s,r),e!==null&&(Ai(e,n,r,i),su(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=An(),i=Fr(n),r=ir(t,i);r.tag=2,e!=null&&(r.callback=e),e=Dr(n,r,i),e!==null&&(Ai(e,n,i,t),su(e,n,i))}};function Wm(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Aa(t,i)||!Aa(r,s):!0}function T_(n,e,t){var i=!1,r=Br,s=e.contextType;return typeof s=="object"&&s!==null?s=ai(s):(r=Bn(e)?ms:_n.current,i=e.contextTypes,s=(i=i!=null)?lo(n,r):Br),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=oc,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function Xm(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&oc.enqueueReplaceState(e,e.state,null)}function ph(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Zd(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=ai(s):(s=Bn(e)?ms:_n.current,r.context=lo(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(dh(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&oc.enqueueReplaceState(r,r.state,null),Uu(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function ho(n,e){try{var t="",i=e;do t+=Ry(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Gc(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function mh(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var tM=typeof WeakMap=="function"?WeakMap:Map;function A_(n,e,t){t=ir(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){zu||(zu=!0,Th=i),mh(n,e)},t}function b_(n,e,t){t=ir(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){mh(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){mh(n,e),typeof i!="function"&&(Ur===null?Ur=new Set([this]):Ur.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function qm(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new tM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=mM.bind(null,n,e,t),e.then(n,n))}function Ym(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function $m(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=ir(-1,1),e.tag=2,Dr(t,e,1))),t.lanes|=1),n)}var nM=fr.ReactCurrentOwner,Un=!1;function En(n,e,t,i){e.child=n===null?n_(e,null,t,i):co(e,n.child,t,i)}function Km(n,e,t,i,r){t=t.render;var s=e.ref;return io(e,r),i=tp(n,e,t,i,s,r),t=np(),n!==null&&!Un?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,ur(n,e,r)):(bt&&t&&Vd(e),e.flags|=1,En(n,e,i,r),e.child)}function Zm(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!hp(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,R_(n,e,s,i,r)):(n=fu(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:Aa,t(o,i)&&n.ref===e.ref)return ur(n,e,r)}return e.flags|=1,n=Or(s,i),n.ref=e.ref,n.return=e,e.child=n}function R_(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Aa(s,i)&&n.ref===e.ref)if(Un=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Un=!0);else return e.lanes=n.lanes,ur(n,e,r)}return gh(n,e,t,i,r)}function C_(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Mt(Js,Xn),Xn|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Mt(Js,Xn),Xn|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Mt(Js,Xn),Xn|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Mt(Js,Xn),Xn|=i;return En(n,e,r,t),e.child}function P_(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function gh(n,e,t,i,r){var s=Bn(t)?ms:_n.current;return s=lo(e,s),io(e,r),t=tp(n,e,t,i,s,r),i=np(),n!==null&&!Un?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,ur(n,e,r)):(bt&&i&&Vd(e),e.flags|=1,En(n,e,t,r),e.child)}function Jm(n,e,t,i,r){if(Bn(t)){var s=!0;Pu(e)}else s=!1;if(io(e,r),e.stateNode===null)lu(n,e),T_(e,t,i),ph(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=t.contextType;typeof u=="object"&&u!==null?u=ai(u):(u=Bn(t)?ms:_n.current,u=lo(e,u));var c=t.getDerivedStateFromProps,d=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";d||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&Xm(e,o,i,u),yr=!1;var h=e.memoizedState;o.state=h,Uu(e,i,o,r),l=e.memoizedState,a!==i||h!==l||kn.current||yr?(typeof c=="function"&&(dh(e,t,c,i),l=e.memoizedState),(a=yr||Wm(e,t,a,i,h,l,u))?(d||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,r_(n,e),a=e.memoizedProps,u=e.type===e.elementType?a:_i(e.type,a),o.props=u,d=e.pendingProps,h=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=ai(l):(l=Bn(t)?ms:_n.current,l=lo(e,l));var p=t.getDerivedStateFromProps;(c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==d||h!==l)&&Xm(e,o,i,l),yr=!1,h=e.memoizedState,o.state=h,Uu(e,i,o,r);var x=e.memoizedState;a!==d||h!==x||kn.current||yr?(typeof p=="function"&&(dh(e,t,p,i),x=e.memoizedState),(u=yr||Wm(e,t,u,i,h,x,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,x,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,x,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=x),o.props=i,o.state=x,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=1024),i=!1)}return vh(n,e,t,i,s,r)}function vh(n,e,t,i,r,s){P_(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&Fm(e,t,!1),ur(n,e,s);i=e.stateNode,nM.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=co(e,n.child,null,s),e.child=co(e,null,a,s)):En(n,e,a,s),e.memoizedState=i.state,r&&Fm(e,t,!0),e.child}function L_(n){var e=n.stateNode;e.pendingContext?Um(n,e.pendingContext,e.pendingContext!==e.context):e.context&&Um(n,e.context,!1),Jd(n,e.containerInfo)}function Qm(n,e,t,i,r){return uo(),Xd(r),e.flags|=256,En(n,e,t,i),e.child}var _h={dehydrated:null,treeContext:null,retryLane:0};function xh(n){return{baseLanes:n,cachePool:null,transitions:null}}function N_(n,e,t){var i=e.pendingProps,r=Lt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Mt(Lt,r&1),n===null)return fh(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=uc(o,i,0,null),n=fs(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=xh(t),e.memoizedState=_h,n):sp(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return iM(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Or(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Or(a,s):(s=fs(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?xh(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=_h,i}return s=n.child,n=s.sibling,i=Or(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function sp(n,e){return e=uc({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function vl(n,e,t,i){return i!==null&&Xd(i),co(e,n.child,null,t),n=sp(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function iM(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=Gc(Error(me(422))),vl(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=uc({mode:"visible",children:i.children},r,0,null),s=fs(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&co(e,n.child,null,o),e.child.memoizedState=xh(o),e.memoizedState=_h,s);if(!(e.mode&1))return vl(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(me(419)),i=Gc(s,i,void 0),vl(n,e,o,i)}if(a=(o&n.childLanes)!==0,Un||a){if(i=en,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,lr(n,r),Ai(i,n,r,-1))}return fp(),i=Gc(Error(me(421))),vl(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=gM.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,Kn=Ir(r.nextSibling),Zn=e,bt=!0,yi=null,n!==null&&(ii[ri++]=ji,ii[ri++]=er,ii[ri++]=gs,ji=n.id,er=n.overflow,gs=e),e=sp(e,i.children),e.flags|=4096,e)}function jm(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),hh(n.return,e,t)}function Vc(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function I_(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(En(n,e,i.children,t),i=Lt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&jm(n,t,e);else if(n.tag===19)jm(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Mt(Lt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&Fu(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),Vc(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&Fu(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}Vc(e,!0,t,null,s);break;case"together":Vc(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function lu(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function ur(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),_s|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(me(153));if(e.child!==null){for(n=e.child,t=Or(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Or(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function rM(n,e,t){switch(e.tag){case 3:L_(e),uo();break;case 5:s_(e);break;case 1:Bn(e.type)&&Pu(e);break;case 4:Jd(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Mt(Iu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Mt(Lt,Lt.current&1),e.flags|=128,null):t&e.child.childLanes?N_(n,e,t):(Mt(Lt,Lt.current&1),n=ur(n,e,t),n!==null?n.sibling:null);Mt(Lt,Lt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return I_(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Mt(Lt,Lt.current),i)break;return null;case 22:case 23:return e.lanes=0,C_(n,e,t)}return ur(n,e,t)}var D_,yh,U_,F_;D_=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};yh=function(){};U_=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,ls(Bi.current);var s=null;switch(t){case"input":r=Gf(n,r),i=Gf(n,i),s=[];break;case"select":r=Ut({},r,{value:void 0}),i=Ut({},i,{value:void 0}),s=[];break;case"textarea":r=Xf(n,r),i=Xf(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Ru)}Yf(t,i);var o;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(xa.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(xa.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&wt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};F_=function(n,e,t,i){t!==i&&(e.flags|=4)};function Bo(n,e){if(!bt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function hn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function sM(n,e,t){var i=e.pendingProps;switch(Wd(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return hn(e),null;case 1:return Bn(e.type)&&Cu(),hn(e),null;case 3:return i=e.stateNode,fo(),Tt(kn),Tt(_n),jd(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(ml(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,yi!==null&&(Rh(yi),yi=null))),yh(n,e),hn(e),null;case 5:Qd(e);var r=ls(La.current);if(t=e.type,n!==null&&e.stateNode!=null)U_(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(me(166));return hn(e),null}if(n=ls(Bi.current),ml(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Fi]=e,i[Ca]=s,n=(e.mode&1)!==0,t){case"dialog":wt("cancel",i),wt("close",i);break;case"iframe":case"object":case"embed":wt("load",i);break;case"video":case"audio":for(r=0;r<jo.length;r++)wt(jo[r],i);break;case"source":wt("error",i);break;case"img":case"image":case"link":wt("error",i),wt("load",i);break;case"details":wt("toggle",i);break;case"input":lm(i,s),wt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},wt("invalid",i);break;case"textarea":cm(i,s),wt("invalid",i)}Yf(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&pl(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&pl(i.textContent,a,n),r=["children",""+a]):xa.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&wt("scroll",i)}switch(t){case"input":ol(i),um(i,s,!0);break;case"textarea":ol(i),fm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Ru)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=cv(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Fi]=e,n[Ca]=i,D_(n,e,!1,!1),e.stateNode=n;e:{switch(o=$f(t,i),t){case"dialog":wt("cancel",n),wt("close",n),r=i;break;case"iframe":case"object":case"embed":wt("load",n),r=i;break;case"video":case"audio":for(r=0;r<jo.length;r++)wt(jo[r],n);r=i;break;case"source":wt("error",n),r=i;break;case"img":case"image":case"link":wt("error",n),wt("load",n),r=i;break;case"details":wt("toggle",n),r=i;break;case"input":lm(n,i),r=Gf(n,i),wt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Ut({},i,{value:void 0}),wt("invalid",n);break;case"textarea":cm(n,i),r=Xf(n,i),wt("invalid",n);break;default:r=i}Yf(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?dv(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&fv(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&ya(n,l):typeof l=="number"&&ya(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(xa.hasOwnProperty(s)?l!=null&&s==="onScroll"&&wt("scroll",n):l!=null&&Cd(n,s,l,o))}switch(t){case"input":ol(n),um(n,i,!1);break;case"textarea":ol(n),fm(n);break;case"option":i.value!=null&&n.setAttribute("value",""+kr(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?js(n,!!i.multiple,s,!1):i.defaultValue!=null&&js(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Ru)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return hn(e),null;case 6:if(n&&e.stateNode!=null)F_(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(me(166));if(t=ls(La.current),ls(Bi.current),ml(e)){if(i=e.stateNode,t=e.memoizedProps,i[Fi]=e,(s=i.nodeValue!==t)&&(n=Zn,n!==null))switch(n.tag){case 3:pl(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&pl(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Fi]=e,e.stateNode=i}return hn(e),null;case 13:if(Tt(Lt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(bt&&Kn!==null&&e.mode&1&&!(e.flags&128))e_(),uo(),e.flags|=98560,s=!1;else if(s=ml(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(me(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(me(317));s[Fi]=e}else uo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;hn(e),s=!1}else yi!==null&&(Rh(yi),yi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Lt.current&1?Yt===0&&(Yt=3):fp())),e.updateQueue!==null&&(e.flags|=4),hn(e),null);case 4:return fo(),yh(n,e),n===null&&ba(e.stateNode.containerInfo),hn(e),null;case 10:return $d(e.type._context),hn(e),null;case 17:return Bn(e.type)&&Cu(),hn(e),null;case 19:if(Tt(Lt),s=e.memoizedState,s===null)return hn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Bo(s,!1);else{if(Yt!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=Fu(n),o!==null){for(e.flags|=128,Bo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Mt(Lt,Lt.current&1|2),e.child}n=n.sibling}s.tail!==null&&kt()>po&&(e.flags|=128,i=!0,Bo(s,!1),e.lanes=4194304)}else{if(!i)if(n=Fu(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Bo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!bt)return hn(e),null}else 2*kt()-s.renderingStartTime>po&&t!==1073741824&&(e.flags|=128,i=!0,Bo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=kt(),e.sibling=null,t=Lt.current,Mt(Lt,i?t&1|2:t&1),e):(hn(e),null);case 22:case 23:return cp(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Xn&1073741824&&(hn(e),e.subtreeFlags&6&&(e.flags|=8192)):hn(e),null;case 24:return null;case 25:return null}throw Error(me(156,e.tag))}function oM(n,e){switch(Wd(e),e.tag){case 1:return Bn(e.type)&&Cu(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return fo(),Tt(kn),Tt(_n),jd(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Qd(e),null;case 13:if(Tt(Lt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(me(340));uo()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Tt(Lt),null;case 4:return fo(),null;case 10:return $d(e.type._context),null;case 22:case 23:return cp(),null;case 24:return null;default:return null}}var _l=!1,mn=!1,aM=typeof WeakSet=="function"?WeakSet:Set,De=null;function Zs(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Ft(n,e,i)}else t.current=null}function Sh(n,e,t){try{t()}catch(i){Ft(n,e,i)}}var e0=!1;function lM(n,e){if(rh=Tu,n=Hv(),Gd(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,u=0,c=0,d=n,h=null;t:for(;;){for(var p;d!==t||r!==0&&d.nodeType!==3||(a=o+r),d!==s||i!==0&&d.nodeType!==3||(l=o+i),d.nodeType===3&&(o+=d.nodeValue.length),(p=d.firstChild)!==null;)h=d,d=p;for(;;){if(d===n)break t;if(h===t&&++u===r&&(a=o),h===s&&++c===i&&(l=o),(p=d.nextSibling)!==null)break;d=h,h=d.parentNode}d=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(sh={focusedElem:n,selectionRange:t},Tu=!1,De=e;De!==null;)if(e=De,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,De=n;else for(;De!==null;){e=De;try{var x=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(x!==null){var M=x.memoizedProps,g=x.memoizedState,f=e.stateNode,m=f.getSnapshotBeforeUpdate(e.elementType===e.type?M:_i(e.type,M),g);f.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(me(163))}}catch(v){Ft(e,e.return,v)}if(n=e.sibling,n!==null){n.return=e.return,De=n;break}De=e.return}return x=e0,e0=!1,x}function fa(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&Sh(e,t,s)}r=r.next}while(r!==i)}}function ac(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Mh(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function O_(n){var e=n.alternate;e!==null&&(n.alternate=null,O_(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Fi],delete e[Ca],delete e[lh],delete e[WS],delete e[XS])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function k_(n){return n.tag===5||n.tag===3||n.tag===4}function t0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||k_(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Eh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Ru));else if(i!==4&&(n=n.child,n!==null))for(Eh(n,e,t),n=n.sibling;n!==null;)Eh(n,e,t),n=n.sibling}function wh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(wh(n,e,t),n=n.sibling;n!==null;)wh(n,e,t),n=n.sibling}var rn=null,xi=!1;function dr(n,e,t){for(t=t.child;t!==null;)B_(n,e,t),t=t.sibling}function B_(n,e,t){if(ki&&typeof ki.onCommitFiberUnmount=="function")try{ki.onCommitFiberUnmount(ju,t)}catch{}switch(t.tag){case 5:mn||Zs(t,e);case 6:var i=rn,r=xi;rn=null,dr(n,e,t),rn=i,xi=r,rn!==null&&(xi?(n=rn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):rn.removeChild(t.stateNode));break;case 18:rn!==null&&(xi?(n=rn,t=t.stateNode,n.nodeType===8?Fc(n.parentNode,t):n.nodeType===1&&Fc(n,t),wa(n)):Fc(rn,t.stateNode));break;case 4:i=rn,r=xi,rn=t.stateNode.containerInfo,xi=!0,dr(n,e,t),rn=i,xi=r;break;case 0:case 11:case 14:case 15:if(!mn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Sh(t,e,o),r=r.next}while(r!==i)}dr(n,e,t);break;case 1:if(!mn&&(Zs(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){Ft(t,e,a)}dr(n,e,t);break;case 21:dr(n,e,t);break;case 22:t.mode&1?(mn=(i=mn)||t.memoizedState!==null,dr(n,e,t),mn=i):dr(n,e,t);break;default:dr(n,e,t)}}function n0(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new aM),e.forEach(function(i){var r=vM.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function hi(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:rn=a.stateNode,xi=!1;break e;case 3:rn=a.stateNode.containerInfo,xi=!0;break e;case 4:rn=a.stateNode.containerInfo,xi=!0;break e}a=a.return}if(rn===null)throw Error(me(160));B_(s,o,r),rn=null,xi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Ft(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)z_(e,n),e=e.sibling}function z_(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(hi(e,n),Pi(n),i&4){try{fa(3,n,n.return),ac(3,n)}catch(M){Ft(n,n.return,M)}try{fa(5,n,n.return)}catch(M){Ft(n,n.return,M)}}break;case 1:hi(e,n),Pi(n),i&512&&t!==null&&Zs(t,t.return);break;case 5:if(hi(e,n),Pi(n),i&512&&t!==null&&Zs(t,t.return),n.flags&32){var r=n.stateNode;try{ya(r,"")}catch(M){Ft(n,n.return,M)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&lv(r,s),$f(a,o);var u=$f(a,s);for(o=0;o<l.length;o+=2){var c=l[o],d=l[o+1];c==="style"?dv(r,d):c==="dangerouslySetInnerHTML"?fv(r,d):c==="children"?ya(r,d):Cd(r,c,d,u)}switch(a){case"input":Vf(r,s);break;case"textarea":uv(r,s);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?js(r,!!s.multiple,p,!1):h!==!!s.multiple&&(s.defaultValue!=null?js(r,!!s.multiple,s.defaultValue,!0):js(r,!!s.multiple,s.multiple?[]:"",!1))}r[Ca]=s}catch(M){Ft(n,n.return,M)}}break;case 6:if(hi(e,n),Pi(n),i&4){if(n.stateNode===null)throw Error(me(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(M){Ft(n,n.return,M)}}break;case 3:if(hi(e,n),Pi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{wa(e.containerInfo)}catch(M){Ft(n,n.return,M)}break;case 4:hi(e,n),Pi(n);break;case 13:hi(e,n),Pi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(lp=kt())),i&4&&n0(n);break;case 22:if(c=t!==null&&t.memoizedState!==null,n.mode&1?(mn=(u=mn)||c,hi(e,n),mn=u):hi(e,n),Pi(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!c&&n.mode&1)for(De=n,c=n.child;c!==null;){for(d=De=c;De!==null;){switch(h=De,p=h.child,h.tag){case 0:case 11:case 14:case 15:fa(4,h,h.return);break;case 1:Zs(h,h.return);var x=h.stateNode;if(typeof x.componentWillUnmount=="function"){i=h,t=h.return;try{e=i,x.props=e.memoizedProps,x.state=e.memoizedState,x.componentWillUnmount()}catch(M){Ft(i,t,M)}}break;case 5:Zs(h,h.return);break;case 22:if(h.memoizedState!==null){r0(d);continue}}p!==null?(p.return=h,De=p):r0(d)}c=c.sibling}e:for(c=null,d=n;;){if(d.tag===5){if(c===null){c=d;try{r=d.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=d.stateNode,l=d.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=hv("display",o))}catch(M){Ft(n,n.return,M)}}}else if(d.tag===6){if(c===null)try{d.stateNode.nodeValue=u?"":d.memoizedProps}catch(M){Ft(n,n.return,M)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===n)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===n)break e;for(;d.sibling===null;){if(d.return===null||d.return===n)break e;c===d&&(c=null),d=d.return}c===d&&(c=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:hi(e,n),Pi(n),i&4&&n0(n);break;case 21:break;default:hi(e,n),Pi(n)}}function Pi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(k_(t)){var i=t;break e}t=t.return}throw Error(me(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(ya(r,""),i.flags&=-33);var s=t0(n);wh(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=t0(n);Eh(n,a,o);break;default:throw Error(me(161))}}catch(l){Ft(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function uM(n,e,t){De=n,H_(n)}function H_(n,e,t){for(var i=(n.mode&1)!==0;De!==null;){var r=De,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||_l;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||mn;a=_l;var u=mn;if(_l=o,(mn=l)&&!u)for(De=r;De!==null;)o=De,l=o.child,o.tag===22&&o.memoizedState!==null?s0(r):l!==null?(l.return=o,De=l):s0(r);for(;s!==null;)De=s,H_(s),s=s.sibling;De=r,_l=a,mn=u}i0(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,De=s):i0(n)}}function i0(n){for(;De!==null;){var e=De;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:mn||ac(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!mn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:_i(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Hm(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}Hm(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var d=c.dehydrated;d!==null&&wa(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(me(163))}mn||e.flags&512&&Mh(e)}catch(h){Ft(e,e.return,h)}}if(e===n){De=null;break}if(t=e.sibling,t!==null){t.return=e.return,De=t;break}De=e.return}}function r0(n){for(;De!==null;){var e=De;if(e===n){De=null;break}var t=e.sibling;if(t!==null){t.return=e.return,De=t;break}De=e.return}}function s0(n){for(;De!==null;){var e=De;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{ac(4,e)}catch(l){Ft(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Ft(e,r,l)}}var s=e.return;try{Mh(e)}catch(l){Ft(e,s,l)}break;case 5:var o=e.return;try{Mh(e)}catch(l){Ft(e,o,l)}}}catch(l){Ft(e,e.return,l)}if(e===n){De=null;break}var a=e.sibling;if(a!==null){a.return=e.return,De=a;break}De=e.return}}var cM=Math.ceil,Bu=fr.ReactCurrentDispatcher,op=fr.ReactCurrentOwner,oi=fr.ReactCurrentBatchConfig,ft=0,en=null,Xt=null,on=0,Xn=0,Js=Xr(0),Yt=0,Ua=null,_s=0,lc=0,ap=0,ha=null,In=null,lp=0,po=1/0,Ji=null,zu=!1,Th=null,Ur=null,xl=!1,br=null,Hu=0,da=0,Ah=null,uu=-1,cu=0;function An(){return ft&6?kt():uu!==-1?uu:uu=kt()}function Fr(n){return n.mode&1?ft&2&&on!==0?on&-on:YS.transition!==null?(cu===0&&(cu=Tv()),cu):(n=vt,n!==0||(n=window.event,n=n===void 0?16:Nv(n.type)),n):1}function Ai(n,e,t,i){if(50<da)throw da=0,Ah=null,Error(me(185));Ka(n,t,i),(!(ft&2)||n!==en)&&(n===en&&(!(ft&2)&&(lc|=t),Yt===4&&Er(n,on)),zn(n,i),t===1&&ft===0&&!(e.mode&1)&&(po=kt()+500,rc&&qr()))}function zn(n,e){var t=n.callbackNode;Yy(n,e);var i=wu(n,n===en?on:0);if(i===0)t!==null&&pm(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&pm(t),e===1)n.tag===0?qS(o0.bind(null,n)):Jv(o0.bind(null,n)),GS(function(){!(ft&6)&&qr()}),t=null;else{switch(Av(i)){case 1:t=Dd;break;case 4:t=Ev;break;case 16:t=Eu;break;case 536870912:t=wv;break;default:t=Eu}t=K_(t,G_.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function G_(n,e){if(uu=-1,cu=0,ft&6)throw Error(me(327));var t=n.callbackNode;if(ro()&&n.callbackNode!==t)return null;var i=wu(n,n===en?on:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Gu(n,i);else{e=i;var r=ft;ft|=2;var s=W_();(en!==n||on!==e)&&(Ji=null,po=kt()+500,cs(n,e));do try{dM();break}catch(a){V_(n,a)}while(!0);Yd(),Bu.current=s,ft=r,Xt!==null?e=0:(en=null,on=0,e=Yt)}if(e!==0){if(e===2&&(r=jf(n),r!==0&&(i=r,e=bh(n,r))),e===1)throw t=Ua,cs(n,0),Er(n,i),zn(n,kt()),t;if(e===6)Er(n,i);else{if(r=n.current.alternate,!(i&30)&&!fM(r)&&(e=Gu(n,i),e===2&&(s=jf(n),s!==0&&(i=s,e=bh(n,s))),e===1))throw t=Ua,cs(n,0),Er(n,i),zn(n,kt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(me(345));case 2:is(n,In,Ji);break;case 3:if(Er(n,i),(i&130023424)===i&&(e=lp+500-kt(),10<e)){if(wu(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){An(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=ah(is.bind(null,n,In,Ji),e);break}is(n,In,Ji);break;case 4:if(Er(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Ti(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=kt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*cM(i/1960))-i,10<i){n.timeoutHandle=ah(is.bind(null,n,In,Ji),i);break}is(n,In,Ji);break;case 5:is(n,In,Ji);break;default:throw Error(me(329))}}}return zn(n,kt()),n.callbackNode===t?G_.bind(null,n):null}function bh(n,e){var t=ha;return n.current.memoizedState.isDehydrated&&(cs(n,e).flags|=256),n=Gu(n,e),n!==2&&(e=In,In=t,e!==null&&Rh(e)),n}function Rh(n){In===null?In=n:In.push.apply(In,n)}function fM(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Ri(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Er(n,e){for(e&=~ap,e&=~lc,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Ti(e),i=1<<t;n[t]=-1,e&=~i}}function o0(n){if(ft&6)throw Error(me(327));ro();var e=wu(n,0);if(!(e&1))return zn(n,kt()),null;var t=Gu(n,e);if(n.tag!==0&&t===2){var i=jf(n);i!==0&&(e=i,t=bh(n,i))}if(t===1)throw t=Ua,cs(n,0),Er(n,e),zn(n,kt()),t;if(t===6)throw Error(me(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,is(n,In,Ji),zn(n,kt()),null}function up(n,e){var t=ft;ft|=1;try{return n(e)}finally{ft=t,ft===0&&(po=kt()+500,rc&&qr())}}function xs(n){br!==null&&br.tag===0&&!(ft&6)&&ro();var e=ft;ft|=1;var t=oi.transition,i=vt;try{if(oi.transition=null,vt=1,n)return n()}finally{vt=i,oi.transition=t,ft=e,!(ft&6)&&qr()}}function cp(){Xn=Js.current,Tt(Js)}function cs(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,HS(t)),Xt!==null)for(t=Xt.return;t!==null;){var i=t;switch(Wd(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Cu();break;case 3:fo(),Tt(kn),Tt(_n),jd();break;case 5:Qd(i);break;case 4:fo();break;case 13:Tt(Lt);break;case 19:Tt(Lt);break;case 10:$d(i.type._context);break;case 22:case 23:cp()}t=t.return}if(en=n,Xt=n=Or(n.current,null),on=Xn=e,Yt=0,Ua=null,ap=lc=_s=0,In=ha=null,as!==null){for(e=0;e<as.length;e++)if(t=as[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}as=null}return n}function V_(n,e){do{var t=Xt;try{if(Yd(),ou.current=ku,Ou){for(var i=Dt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Ou=!1}if(vs=0,jt=qt=Dt=null,ca=!1,Na=0,op.current=null,t===null||t.return===null){Yt=1,Ua=e,Xt=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=on,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,d=c.tag;if(!(c.mode&1)&&(d===0||d===11||d===15)){var h=c.alternate;h?(c.updateQueue=h.updateQueue,c.memoizedState=h.memoizedState,c.lanes=h.lanes):(c.updateQueue=null,c.memoizedState=null)}var p=Ym(o);if(p!==null){p.flags&=-257,$m(p,o,a,s,e),p.mode&1&&qm(s,u,e),e=p,l=u;var x=e.updateQueue;if(x===null){var M=new Set;M.add(l),e.updateQueue=M}else x.add(l);break e}else{if(!(e&1)){qm(s,u,e),fp();break e}l=Error(me(426))}}else if(bt&&a.mode&1){var g=Ym(o);if(g!==null){!(g.flags&65536)&&(g.flags|=256),$m(g,o,a,s,e),Xd(ho(l,a));break e}}s=l=ho(l,a),Yt!==4&&(Yt=2),ha===null?ha=[s]:ha.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var f=A_(s,l,e);zm(s,f);break e;case 1:a=l;var m=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(Ur===null||!Ur.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var v=b_(s,a,e);zm(s,v);break e}}s=s.return}while(s!==null)}q_(t)}catch(w){e=w,Xt===t&&t!==null&&(Xt=t=t.return);continue}break}while(!0)}function W_(){var n=Bu.current;return Bu.current=ku,n===null?ku:n}function fp(){(Yt===0||Yt===3||Yt===2)&&(Yt=4),en===null||!(_s&268435455)&&!(lc&268435455)||Er(en,on)}function Gu(n,e){var t=ft;ft|=2;var i=W_();(en!==n||on!==e)&&(Ji=null,cs(n,e));do try{hM();break}catch(r){V_(n,r)}while(!0);if(Yd(),ft=t,Bu.current=i,Xt!==null)throw Error(me(261));return en=null,on=0,Yt}function hM(){for(;Xt!==null;)X_(Xt)}function dM(){for(;Xt!==null&&!ky();)X_(Xt)}function X_(n){var e=$_(n.alternate,n,Xn);n.memoizedProps=n.pendingProps,e===null?q_(n):Xt=e,op.current=null}function q_(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=oM(t,e),t!==null){t.flags&=32767,Xt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Yt=6,Xt=null;return}}else if(t=sM(t,e,Xn),t!==null){Xt=t;return}if(e=e.sibling,e!==null){Xt=e;return}Xt=e=n}while(e!==null);Yt===0&&(Yt=5)}function is(n,e,t){var i=vt,r=oi.transition;try{oi.transition=null,vt=1,pM(n,e,t,i)}finally{oi.transition=r,vt=i}return null}function pM(n,e,t,i){do ro();while(br!==null);if(ft&6)throw Error(me(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(me(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if($y(n,s),n===en&&(Xt=en=null,on=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||xl||(xl=!0,K_(Eu,function(){return ro(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=oi.transition,oi.transition=null;var o=vt;vt=1;var a=ft;ft|=4,op.current=null,lM(n,t),z_(t,n),DS(sh),Tu=!!rh,sh=rh=null,n.current=t,uM(t),By(),ft=a,vt=o,oi.transition=s}else n.current=t;if(xl&&(xl=!1,br=n,Hu=r),s=n.pendingLanes,s===0&&(Ur=null),Gy(t.stateNode),zn(n,kt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(zu)throw zu=!1,n=Th,Th=null,n;return Hu&1&&n.tag!==0&&ro(),s=n.pendingLanes,s&1?n===Ah?da++:(da=0,Ah=n):da=0,qr(),null}function ro(){if(br!==null){var n=Av(Hu),e=oi.transition,t=vt;try{if(oi.transition=null,vt=16>n?16:n,br===null)var i=!1;else{if(n=br,br=null,Hu=0,ft&6)throw Error(me(331));var r=ft;for(ft|=4,De=n.current;De!==null;){var s=De,o=s.child;if(De.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(De=u;De!==null;){var c=De;switch(c.tag){case 0:case 11:case 15:fa(8,c,s)}var d=c.child;if(d!==null)d.return=c,De=d;else for(;De!==null;){c=De;var h=c.sibling,p=c.return;if(O_(c),c===u){De=null;break}if(h!==null){h.return=p,De=h;break}De=p}}}var x=s.alternate;if(x!==null){var M=x.child;if(M!==null){x.child=null;do{var g=M.sibling;M.sibling=null,M=g}while(M!==null)}}De=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,De=o;else e:for(;De!==null;){if(s=De,s.flags&2048)switch(s.tag){case 0:case 11:case 15:fa(9,s,s.return)}var f=s.sibling;if(f!==null){f.return=s.return,De=f;break e}De=s.return}}var m=n.current;for(De=m;De!==null;){o=De;var y=o.child;if(o.subtreeFlags&2064&&y!==null)y.return=o,De=y;else e:for(o=m;De!==null;){if(a=De,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:ac(9,a)}}catch(w){Ft(a,a.return,w)}if(a===o){De=null;break e}var v=a.sibling;if(v!==null){v.return=a.return,De=v;break e}De=a.return}}if(ft=r,qr(),ki&&typeof ki.onPostCommitFiberRoot=="function")try{ki.onPostCommitFiberRoot(ju,n)}catch{}i=!0}return i}finally{vt=t,oi.transition=e}}return!1}function a0(n,e,t){e=ho(t,e),e=A_(n,e,1),n=Dr(n,e,1),e=An(),n!==null&&(Ka(n,1,e),zn(n,e))}function Ft(n,e,t){if(n.tag===3)a0(n,n,t);else for(;e!==null;){if(e.tag===3){a0(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Ur===null||!Ur.has(i))){n=ho(t,n),n=b_(e,n,1),e=Dr(e,n,1),n=An(),e!==null&&(Ka(e,1,n),zn(e,n));break}}e=e.return}}function mM(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=An(),n.pingedLanes|=n.suspendedLanes&t,en===n&&(on&t)===t&&(Yt===4||Yt===3&&(on&130023424)===on&&500>kt()-lp?cs(n,0):ap|=t),zn(n,e)}function Y_(n,e){e===0&&(n.mode&1?(e=ul,ul<<=1,!(ul&130023424)&&(ul=4194304)):e=1);var t=An();n=lr(n,e),n!==null&&(Ka(n,e,t),zn(n,t))}function gM(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),Y_(n,t)}function vM(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(me(314))}i!==null&&i.delete(e),Y_(n,t)}var $_;$_=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||kn.current)Un=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Un=!1,rM(n,e,t);Un=!!(n.flags&131072)}else Un=!1,bt&&e.flags&1048576&&Qv(e,Nu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;lu(n,e),n=e.pendingProps;var r=lo(e,_n.current);io(e,t),r=tp(null,e,i,n,r,t);var s=np();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Bn(i)?(s=!0,Pu(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Zd(e),r.updater=oc,e.stateNode=r,r._reactInternals=e,ph(e,i,n,t),e=vh(null,e,i,!0,s,t)):(e.tag=0,bt&&s&&Vd(e),En(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(lu(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=xM(i),n=_i(i,n),r){case 0:e=gh(null,e,i,n,t);break e;case 1:e=Jm(null,e,i,n,t);break e;case 11:e=Km(null,e,i,n,t);break e;case 14:e=Zm(null,e,i,_i(i.type,n),t);break e}throw Error(me(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:_i(i,r),gh(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:_i(i,r),Jm(n,e,i,r,t);case 3:e:{if(L_(e),n===null)throw Error(me(387));i=e.pendingProps,s=e.memoizedState,r=s.element,r_(n,e),Uu(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=ho(Error(me(423)),e),e=Qm(n,e,i,t,r);break e}else if(i!==r){r=ho(Error(me(424)),e),e=Qm(n,e,i,t,r);break e}else for(Kn=Ir(e.stateNode.containerInfo.firstChild),Zn=e,bt=!0,yi=null,t=n_(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(uo(),i===r){e=ur(n,e,t);break e}En(n,e,i,t)}e=e.child}return e;case 5:return s_(e),n===null&&fh(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,oh(i,r)?o=null:s!==null&&oh(i,s)&&(e.flags|=32),P_(n,e),En(n,e,o,t),e.child;case 6:return n===null&&fh(e),null;case 13:return N_(n,e,t);case 4:return Jd(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=co(e,null,i,t):En(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:_i(i,r),Km(n,e,i,r,t);case 7:return En(n,e,e.pendingProps,t),e.child;case 8:return En(n,e,e.pendingProps.children,t),e.child;case 12:return En(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Mt(Iu,i._currentValue),i._currentValue=o,s!==null)if(Ri(s.value,o)){if(s.children===r.children&&!kn.current){e=ur(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=ir(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),hh(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(me(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),hh(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}En(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,io(e,t),r=ai(r),i=i(r),e.flags|=1,En(n,e,i,t),e.child;case 14:return i=e.type,r=_i(i,e.pendingProps),r=_i(i.type,r),Zm(n,e,i,r,t);case 15:return R_(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:_i(i,r),lu(n,e),e.tag=1,Bn(i)?(n=!0,Pu(e)):n=!1,io(e,t),T_(e,i,r),ph(e,i,r,t),vh(null,e,i,!0,n,t);case 19:return I_(n,e,t);case 22:return C_(n,e,t)}throw Error(me(156,e.tag))};function K_(n,e){return Mv(n,e)}function _M(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function si(n,e,t,i){return new _M(n,e,t,i)}function hp(n){return n=n.prototype,!(!n||!n.isReactComponent)}function xM(n){if(typeof n=="function")return hp(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Ld)return 11;if(n===Nd)return 14}return 2}function Or(n,e){var t=n.alternate;return t===null?(t=si(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function fu(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")hp(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case Hs:return fs(t.children,r,s,e);case Pd:o=8,r|=8;break;case kf:return n=si(12,t,e,r|2),n.elementType=kf,n.lanes=s,n;case Bf:return n=si(13,t,e,r),n.elementType=Bf,n.lanes=s,n;case zf:return n=si(19,t,e,r),n.elementType=zf,n.lanes=s,n;case sv:return uc(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case iv:o=10;break e;case rv:o=9;break e;case Ld:o=11;break e;case Nd:o=14;break e;case xr:o=16,i=null;break e}throw Error(me(130,n==null?n:typeof n,""))}return e=si(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function fs(n,e,t,i){return n=si(7,n,i,e),n.lanes=t,n}function uc(n,e,t,i){return n=si(22,n,i,e),n.elementType=sv,n.lanes=t,n.stateNode={isHidden:!1},n}function Wc(n,e,t){return n=si(6,n,null,e),n.lanes=t,n}function Xc(n,e,t){return e=si(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function yM(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Tc(0),this.expirationTimes=Tc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Tc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function dp(n,e,t,i,r,s,o,a,l){return n=new yM(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=si(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Zd(s),n}function SM(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:zs,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function Z_(n){if(!n)return Br;n=n._reactInternals;e:{if(Es(n)!==n||n.tag!==1)throw Error(me(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Bn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(me(171))}if(n.tag===1){var t=n.type;if(Bn(t))return Zv(n,t,e)}return e}function J_(n,e,t,i,r,s,o,a,l){return n=dp(t,i,!0,n,r,s,o,a,l),n.context=Z_(null),t=n.current,i=An(),r=Fr(t),s=ir(i,r),s.callback=e??null,Dr(t,s,r),n.current.lanes=r,Ka(n,r,i),zn(n,i),n}function cc(n,e,t,i){var r=e.current,s=An(),o=Fr(r);return t=Z_(t),e.context===null?e.context=t:e.pendingContext=t,e=ir(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Dr(r,e,o),n!==null&&(Ai(n,r,o,s),su(n,r,o)),o}function Vu(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function l0(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function pp(n,e){l0(n,e),(n=n.alternate)&&l0(n,e)}function MM(){return null}var Q_=typeof reportError=="function"?reportError:function(n){console.error(n)};function mp(n){this._internalRoot=n}fc.prototype.render=mp.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(me(409));cc(n,e,null,null)};fc.prototype.unmount=mp.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;xs(function(){cc(null,n,null,null)}),e[ar]=null}};function fc(n){this._internalRoot=n}fc.prototype.unstable_scheduleHydration=function(n){if(n){var e=Cv();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Mr.length&&e!==0&&e<Mr[t].priority;t++);Mr.splice(t,0,n),t===0&&Lv(n)}};function gp(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function hc(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function u0(){}function EM(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=Vu(o);s.call(u)}}var o=J_(e,i,n,0,null,!1,!1,"",u0);return n._reactRootContainer=o,n[ar]=o.current,ba(n.nodeType===8?n.parentNode:n),xs(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=Vu(l);a.call(u)}}var l=dp(n,0,!1,null,null,!1,!1,"",u0);return n._reactRootContainer=l,n[ar]=l.current,ba(n.nodeType===8?n.parentNode:n),xs(function(){cc(e,l,t,i)}),l}function dc(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Vu(o);a.call(l)}}cc(e,o,n,r)}else o=EM(t,e,n,r,i);return Vu(o)}bv=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=Qo(e.pendingLanes);t!==0&&(Ud(e,t|1),zn(e,kt()),!(ft&6)&&(po=kt()+500,qr()))}break;case 13:xs(function(){var i=lr(n,1);if(i!==null){var r=An();Ai(i,n,1,r)}}),pp(n,1)}};Fd=function(n){if(n.tag===13){var e=lr(n,134217728);if(e!==null){var t=An();Ai(e,n,134217728,t)}pp(n,134217728)}};Rv=function(n){if(n.tag===13){var e=Fr(n),t=lr(n,e);if(t!==null){var i=An();Ai(t,n,e,i)}pp(n,e)}};Cv=function(){return vt};Pv=function(n,e){var t=vt;try{return vt=n,e()}finally{vt=t}};Zf=function(n,e,t){switch(e){case"input":if(Vf(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=ic(i);if(!r)throw Error(me(90));av(i),Vf(i,r)}}}break;case"textarea":uv(n,t);break;case"select":e=t.value,e!=null&&js(n,!!t.multiple,e,!1)}};gv=up;vv=xs;var wM={usingClientEntryPoint:!1,Events:[Ja,Xs,ic,pv,mv,up]},zo={findFiberByHostInstance:os,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},TM={bundleType:zo.bundleType,version:zo.version,rendererPackageName:zo.rendererPackageName,rendererConfig:zo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:fr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=yv(n),n===null?null:n.stateNode},findFiberByHostInstance:zo.findFiberByHostInstance||MM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var yl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!yl.isDisabled&&yl.supportsFiber)try{ju=yl.inject(TM),ki=yl}catch{}}Qn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=wM;Qn.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!gp(e))throw Error(me(200));return SM(n,e,null,t)};Qn.createRoot=function(n,e){if(!gp(n))throw Error(me(299));var t=!1,i="",r=Q_;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=dp(n,1,!1,null,null,t,!1,i,r),n[ar]=e.current,ba(n.nodeType===8?n.parentNode:n),new mp(e)};Qn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(me(188)):(n=Object.keys(n).join(","),Error(me(268,n)));return n=yv(e),n=n===null?null:n.stateNode,n};Qn.flushSync=function(n){return xs(n)};Qn.hydrate=function(n,e,t){if(!hc(e))throw Error(me(200));return dc(null,n,e,!0,t)};Qn.hydrateRoot=function(n,e,t){if(!gp(n))throw Error(me(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=Q_;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=J_(e,null,n,1,t??null,r,!1,s,o),n[ar]=e.current,ba(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new fc(e)};Qn.render=function(n,e,t){if(!hc(e))throw Error(me(200));return dc(null,n,e,!1,t)};Qn.unmountComponentAtNode=function(n){if(!hc(n))throw Error(me(40));return n._reactRootContainer?(xs(function(){dc(null,null,n,!1,function(){n._reactRootContainer=null,n[ar]=null})}),!0):!1};Qn.unstable_batchedUpdates=up;Qn.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!hc(t))throw Error(me(200));if(n==null||n._reactInternals===void 0)throw Error(me(38));return dc(n,e,t,!1,i)};Qn.version="18.3.1-next-f1338f8080-20240426";function j_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(j_)}catch(n){console.error(n)}}j_(),jg.exports=Qn;var AM=jg.exports,ex,c0=AM;ex=c0.createRoot,c0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const vp="187",bM=0,f0=1,RM=2,hu=1,tx=2,ea=3,zi=0,bn=1,Yn=2,hs=0,pa=1,zr=2,h0=3,d0=4,CM=5,Bs=100,PM=101,LM=102,NM=103,IM=104,DM=200,UM=201,FM=202,OM=203,nx=204,ix=205,kM=206,BM=207,zM=208,HM=209,GM=210,VM=211,WM=212,XM=213,qM=214,Ch=0,Ph=1,Lh=2,Fa=3,Nh=4,Ih=5,Dh=6,Uh=7,pc=0,YM=1,$M=2,rr=0,_p=1,xp=2,yp=3,mc=4,Sp=5,Mp=6,Ep=7,rx=300,mo=301,Oa=302,qc=303,Yc=304,ka=1e3,tr=1001,Fh=1002,sn=1003,KM=1004,Sl=1005,Fn=1006,$c=1007,Rr=1008,$n=1009,sx=1010,ox=1011,Ba=1012,wp=1013,Hi=1014,Mi=1015,Rn=1016,Tp=1017,Ap=1018,go=1020,ax=35902,lx=35899,ux=1021,cx=1022,Oi=1023,Hr=1026,Cr=1027,bp=1028,Rp=1029,ys=1030,Cp=1031,Pp=1033,du=33776,pu=33777,mu=33778,gu=33779,Oh=35840,kh=35841,Bh=35842,zh=35843,Hh=36196,Gh=37492,Vh=37496,Wh=37488,Xh=37489,Wu=37490,qh=37491,Yh=37808,$h=37809,Kh=37810,Zh=37811,Jh=37812,Qh=37813,jh=37814,ed=37815,td=37816,nd=37817,id=37818,rd=37819,sd=37820,od=37821,ad=36492,ld=36494,ud=36495,cd=36283,fd=36284,Xu=36285,hd=36286,ZM=3200,vo=0,JM=1,wr="",qn="srgb",qu="srgb-linear",Yu="linear",mt="srgb",Kc=7680,QM=519,jM=512,e1=513,t1=514,fx=515,n1=516,i1=517,hx=518,dx=519,r1=35044,p0=35048,m0="300 es",Ei=2e3,za=2001;function s1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $u(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function o1(){const n=$u("canvas");return n.style.display="block",n}const g0={};function v0(...n){const e="THREE."+n.shift();console.log(e,...n)}function px(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function $e(...n){n=px(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ht(...n){n=px(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function vu(...n){const e=n.join(" ");e in g0||(g0[e]=!0,$e(...n))}function a1(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const l1={[Ch]:Ch,[Lh]:Dh,[Nh]:Nh,[Fa]:Ih,[Ph]:Ph,[Dh]:Lh,[Uh]:Uh,[Ih]:Fa};class ws{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zc=Math.PI/180,dd=180/Math.PI;function Ro(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function u1(n,e){return(n%e+e)%e}function Jc(n,e,t){return(1-t)*n+t*e}function c1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Lp(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function f1(n,e){if(e.constructor===Float32Array)return n;const t=Lp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function h1(n,e){if(e.constructor===Float32Array)return n;const t=Lp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Xp=class Xp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Xp.prototype.isVector2=!0;let fe=Xp;class Co{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],d=i[r+3],h=s[o+0],p=s[o+1],x=s[o+2],M=s[o+3];if(d!==M||l!==h||u!==p||c!==x){let g=l*h+u*p+c*x+d*M;g<0&&(h=-h,p=-p,x=-x,M=-M,g=-g);let f=1-a;if(g<.9995){const m=Math.acos(g),y=Math.sin(m);f=Math.sin(f*m)/y,a=Math.sin(a*m)/y,l=l*f+h*a,u=u*f+p*a,c=c*f+x*a,d=d*f+M*a}else{l=l*f+h*a,u=u*f+p*a,c=c*f+x*a,d=d*f+M*a;const m=1/Math.sqrt(l*l+u*u+c*c+d*d);l*=m,u*=m,c*=m,d*=m}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],d=s[o],h=s[o+1],p=s[o+2],x=s[o+3];return e[t]=a*x+c*d+l*p-u*h,e[t+1]=l*x+c*h+u*d-a*p,e[t+2]=u*x+c*p+a*h-l*d,e[t+3]=c*x-a*d-l*h-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),d=a(s/2),h=l(i/2),p=l(r/2),x=l(s/2);switch(o){case"XYZ":this._x=h*c*d+u*p*x,this._y=u*p*d-h*c*x,this._z=u*c*x+h*p*d,this._w=u*c*d-h*p*x;break;case"YXZ":this._x=h*c*d+u*p*x,this._y=u*p*d-h*c*x,this._z=u*c*x-h*p*d,this._w=u*c*d+h*p*x;break;case"ZXY":this._x=h*c*d-u*p*x,this._y=u*p*d+h*c*x,this._z=u*c*x+h*p*d,this._w=u*c*d-h*p*x;break;case"ZYX":this._x=h*c*d-u*p*x,this._y=u*p*d+h*c*x,this._z=u*c*x-h*p*d,this._w=u*c*d+h*p*x;break;case"YZX":this._x=h*c*d+u*p*x,this._y=u*p*d+h*c*x,this._z=u*c*x-h*p*d,this._w=u*c*d-h*p*x;break;case"XZY":this._x=h*c*d-u*p*x,this._y=u*p*d-h*c*x,this._z=u*c*x+h*p*d,this._w=u*c*d+h*p*x;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],c=t[6],d=t[10],h=i+a+d;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(o-r)*p}else if(i>a&&i>d){const p=2*Math.sqrt(1+i-a-d);this._w=(c-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+u)/p}else if(a>d){const p=2*Math.sqrt(1+a-i-d);this._w=(s-u)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+d-i-a);this._w=(o-r)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const qp=class qp{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+l*u+o*d-a*c,this.y=i+l*c+a*u-s*d,this.z=r+l*d+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Qc.copy(this).projectOnVector(e),this.sub(Qc)}reflect(e){return this.sub(Qc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qp.prototype.isVector3=!0;let O=qp;const Qc=new O,_0=new Co,Yp=class Yp{constructor(e,t,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u)}set(e,t,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],d=i[7],h=i[2],p=i[5],x=i[8],M=r[0],g=r[3],f=r[6],m=r[1],y=r[4],v=r[7],w=r[2],E=r[5],_=r[8];return s[0]=o*M+a*m+l*w,s[3]=o*g+a*y+l*E,s[6]=o*f+a*v+l*_,s[1]=u*M+c*m+d*w,s[4]=u*g+c*y+d*E,s[7]=u*f+c*v+d*_,s[2]=h*M+p*m+x*w,s[5]=h*g+p*y+x*E,s[8]=h*f+p*v+x*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],d=c*o-a*u,h=a*l-c*s,p=u*s-o*l,x=t*d+i*h+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/x;return e[0]=d*M,e[1]=(r*u-c*i)*M,e[2]=(a*i-r*o)*M,e[3]=h*M,e[4]=(c*t-r*l)*M,e[5]=(r*s-a*t)*M,e[6]=p*M,e[7]=(i*l-u*t)*M,e[8]=(o*t-i*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return vu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jc.makeScale(e,t)),this}rotate(e){return vu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jc.makeRotation(-e)),this}translate(e,t){return vu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Yp.prototype.isMatrix3=!0;let Ke=Yp;const jc=new Ke,x0=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),y0=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function d1(){const n={enabled:!0,workingColorSpace:qu,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===mt&&(r.r=sr(r.r),r.g=sr(r.g),r.b=sr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(r.r=so(r.r),r.g=so(r.g),r.b=so(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===wr?Yu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qu]:{primaries:e,whitePoint:i,transfer:Yu,toXYZ:x0,fromXYZ:y0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qn},outputColorSpaceConfig:{drawingBufferColorSpace:qn}},[qn]:{primaries:e,whitePoint:i,transfer:mt,toXYZ:x0,fromXYZ:y0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qn}}}),n}const ut=d1();function sr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function so(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let As;class p1{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{As===void 0&&(As=$u("canvas")),As.width=e.width,As.height=e.height;const r=As.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=As}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=$u("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=sr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(sr(t[i]/255)*255):t[i]=sr(t[i]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let m1=0;class Np{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=Ro(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ef(r[o].image)):s.push(ef(r[o]))}else s=ef(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function ef(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?p1.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}let g1=0;const tf=new O;class vn extends ws{constructor(e=vn.DEFAULT_IMAGE,t=vn.DEFAULT_MAPPING,i=tr,r=tr,s=Fn,o=Rr,a=Oi,l=$n,u=vn.DEFAULT_ANISOTROPY,c=wr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=Ro(),this.name="",this.source=new Np(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tf).x}get height(){return this.source.getSize(tf).y}get depth(){return this.source.getSize(tf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ka:e.x=e.x-Math.floor(e.x);break;case tr:e.x=e.x<0?0:1;break;case Fh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ka:e.y=e.y-Math.floor(e.y);break;case tr:e.y=e.y<0?0:1;break;case Fh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=rx;vn.DEFAULT_ANISOTROPY=1;const $p=class $p{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],d=l[8],h=l[1],p=l[5],x=l[9],M=l[2],g=l[6],f=l[10];if(Math.abs(c-h)<.01&&Math.abs(d-M)<.01&&Math.abs(x-g)<.01){if(Math.abs(c+h)<.1&&Math.abs(d+M)<.1&&Math.abs(x+g)<.1&&Math.abs(u+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(u+1)/2,v=(p+1)/2,w=(f+1)/2,E=(c+h)/4,_=(d+M)/4,S=(x+g)/4;return y>v&&y>w?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=E/i,s=_/i):v>w?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=E/r,s=S/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=_/s,r=S/s),this.set(i,r,s,t),this}let m=Math.sqrt((g-x)*(g-x)+(d-M)*(d-M)+(h-c)*(h-c));return Math.abs(m)<.001&&(m=1),this.x=(g-x)/m,this.y=(d-M)/m,this.z=(h-c)/m,this.w=Math.acos((u+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$p.prototype.isVector4=!0;let Nt=$p;class v1 extends ws{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new vn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Np(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Cn extends v1{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class mx extends vn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class _1 extends vn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ju=class Ju{constructor(e,t,i,r,s,o,a,l,u,c,d,h,p,x,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u,c,d,h,p,x,M,g)}set(e,t,i,r,s,o,a,l,u,c,d,h,p,x,M,g){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=u,f[6]=c,f[10]=d,f[14]=h,f[3]=p,f[7]=x,f[11]=M,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ju().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/bs.setFromMatrixColumn(e,0).length(),s=1/bs.setFromMatrixColumn(e,1).length(),o=1/bs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const h=o*c,p=o*d,x=a*c,M=a*d;t[0]=l*c,t[4]=-l*d,t[8]=u,t[1]=p+x*u,t[5]=h-M*u,t[9]=-a*l,t[2]=M-h*u,t[6]=x+p*u,t[10]=o*l}else if(e.order==="YXZ"){const h=l*c,p=l*d,x=u*c,M=u*d;t[0]=h+M*a,t[4]=x*a-p,t[8]=o*u,t[1]=o*d,t[5]=o*c,t[9]=-a,t[2]=p*a-x,t[6]=M+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*c,p=l*d,x=u*c,M=u*d;t[0]=h-M*a,t[4]=-o*d,t[8]=x+p*a,t[1]=p+x*a,t[5]=o*c,t[9]=M-h*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*c,p=o*d,x=a*c,M=a*d;t[0]=l*c,t[4]=x*u-p,t[8]=h*u+M,t[1]=l*d,t[5]=M*u+h,t[9]=p*u-x,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,p=o*u,x=a*l,M=a*u;t[0]=l*c,t[4]=M-h*d,t[8]=x*d+p,t[1]=d,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=p*d+x,t[10]=h-M*d}else if(e.order==="XZY"){const h=o*l,p=o*u,x=a*l,M=a*u;t[0]=l*c,t[4]=-d,t[8]=u*c,t[1]=h*d+M,t[5]=o*c,t[9]=p*d-x,t[2]=x*d-p,t[6]=a*c,t[10]=M*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(x1,e,y1)}lookAt(e,t,i){const r=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),pr.crossVectors(i,Vn),pr.lengthSq()===0&&(Math.abs(i.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),pr.crossVectors(i,Vn)),pr.normalize(),Ml.crossVectors(Vn,pr),r[0]=pr.x,r[4]=Ml.x,r[8]=Vn.x,r[1]=pr.y,r[5]=Ml.y,r[9]=Vn.y,r[2]=pr.z,r[6]=Ml.z,r[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],d=i[5],h=i[9],p=i[13],x=i[2],M=i[6],g=i[10],f=i[14],m=i[3],y=i[7],v=i[11],w=i[15],E=r[0],_=r[4],S=r[8],N=r[12],R=r[1],T=r[5],C=r[9],F=r[13],I=r[2],G=r[6],K=r[10],H=r[14],V=r[3],L=r[7],B=r[11],X=r[15];return s[0]=o*E+a*R+l*I+u*V,s[4]=o*_+a*T+l*G+u*L,s[8]=o*S+a*C+l*K+u*B,s[12]=o*N+a*F+l*H+u*X,s[1]=c*E+d*R+h*I+p*V,s[5]=c*_+d*T+h*G+p*L,s[9]=c*S+d*C+h*K+p*B,s[13]=c*N+d*F+h*H+p*X,s[2]=x*E+M*R+g*I+f*V,s[6]=x*_+M*T+g*G+f*L,s[10]=x*S+M*C+g*K+f*B,s[14]=x*N+M*F+g*H+f*X,s[3]=m*E+y*R+v*I+w*V,s[7]=m*_+y*T+v*G+w*L,s[11]=m*S+y*C+v*K+w*B,s[15]=m*N+y*F+v*H+w*X,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],d=e[6],h=e[10],p=e[14],x=e[3],M=e[7],g=e[11],f=e[15],m=l*p-u*h,y=a*p-u*d,v=a*h-l*d,w=o*p-u*c,E=o*h-l*c,_=o*d-a*c;return t*(M*m-g*y+f*v)-i*(x*m-g*w+f*E)+r*(x*y-M*w+f*_)-s*(x*v-M*E+g*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],d=e[9],h=e[10],p=e[11],x=e[12],M=e[13],g=e[14],f=e[15],m=t*a-i*o,y=t*l-r*o,v=t*u-s*o,w=i*l-r*a,E=i*u-s*a,_=r*u-s*l,S=c*M-d*x,N=c*g-h*x,R=c*f-p*x,T=d*g-h*M,C=d*f-p*M,F=h*f-p*g,I=m*F-y*C+v*T+w*R-E*N+_*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/I;return e[0]=(a*F-l*C+u*T)*G,e[1]=(r*C-i*F-s*T)*G,e[2]=(M*_-g*E+f*w)*G,e[3]=(h*E-d*_-p*w)*G,e[4]=(l*R-o*F-u*N)*G,e[5]=(t*F-r*R+s*N)*G,e[6]=(g*v-x*_-f*y)*G,e[7]=(c*_-h*v+p*y)*G,e[8]=(o*C-a*R+u*S)*G,e[9]=(i*R-t*C-s*S)*G,e[10]=(x*E-M*v+f*m)*G,e[11]=(d*v-c*E-p*m)*G,e[12]=(a*N-o*T-l*S)*G,e[13]=(t*T-i*N+r*S)*G,e[14]=(M*y-x*w-g*m)*G,e[15]=(c*w-d*y+h*m)*G,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,c=o+o,d=a+a,h=s*u,p=s*c,x=s*d,M=o*c,g=o*d,f=a*d,m=l*u,y=l*c,v=l*d,w=i.x,E=i.y,_=i.z;return r[0]=(1-(M+f))*w,r[1]=(p+v)*w,r[2]=(x-y)*w,r[3]=0,r[4]=(p-v)*E,r[5]=(1-(h+f))*E,r[6]=(g+m)*E,r[7]=0,r[8]=(x+y)*_,r[9]=(g-m)*_,r[10]=(1-(h+M))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=bs.set(r[0],r[1],r[2]).length();const a=bs.set(r[4],r[5],r[6]).length(),l=bs.set(r[8],r[9],r[10]).length();s<0&&(o=-o),di.copy(this);const u=1/o,c=1/a,d=1/l;return di.elements[0]*=u,di.elements[1]*=u,di.elements[2]*=u,di.elements[4]*=c,di.elements[5]*=c,di.elements[6]*=c,di.elements[8]*=d,di.elements[9]*=d,di.elements[10]*=d,t.setFromRotationMatrix(di),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Ei,l=!1){const u=this.elements,c=2*s/(t-e),d=2*s/(i-r),h=(t+e)/(t-e),p=(i+r)/(i-r);let x,M;if(l)x=s/(o-s),M=o*s/(o-s);else if(a===Ei)x=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(a===za)x=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=d,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=x,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Ei,l=!1){const u=this.elements,c=2/(t-e),d=2/(i-r),h=-(t+e)/(t-e),p=-(i+r)/(i-r);let x,M;if(l)x=1/(o-s),M=o/(o-s);else if(a===Ei)x=-2/(o-s),M=-(o+s)/(o-s);else if(a===za)x=-1/(o-s),M=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=d,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=x,u[14]=M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Ju.prototype.isMatrix4=!0;let xt=Ju;const bs=new O,di=new xt,x1=new O(0,0,0),y1=new O(1,1,1),pr=new O,Ml=new O,Vn=new O,S0=new xt,M0=new Co;class Gi{constructor(e=0,t=0,i=0,r=Gi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],d=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-rt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return S0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(S0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return M0.setFromEuler(this),this.setFromQuaternion(M0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gi.DEFAULT_ORDER="XYZ";class gx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let S1=0;const E0=new O,Rs=new Co,qi=new xt,El=new O,Ho=new O,M1=new O,E1=new Co,w0=new O(1,0,0),T0=new O(0,1,0),A0=new O(0,0,1),b0={type:"added"},w1={type:"removed"},Cs={type:"childadded",child:null},nf={type:"childremoved",child:null};class tn extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:S1++}),this.uuid=Ro(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=tn.DEFAULT_UP.clone();const e=new O,t=new Gi,i=new Co,r=new O(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new xt},normalMatrix:{value:new Ke}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=tn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(w0,e)}rotateY(e){return this.rotateOnAxis(T0,e)}rotateZ(e){return this.rotateOnAxis(A0,e)}translateOnAxis(e,t){return E0.copy(e).applyQuaternion(this.quaternion),this.position.add(E0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(w0,e)}translateY(e){return this.translateOnAxis(T0,e)}translateZ(e){return this.translateOnAxis(A0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?El.copy(e):El.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Ho,El,this.up):qi.lookAt(El,Ho,this.up),this.quaternion.setFromRotationMatrix(qi),r&&(qi.extractRotation(r.matrixWorld),Rs.setFromRotationMatrix(qi),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(b0),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(w1),nf.child=e,this.dispatchEvent(nf),nf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(b0),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,e,M1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,E1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const d=l[u];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),d=o(e.shapes),h=o(e.skeletons),p=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}tn.DEFAULT_UP=new O(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class gn extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const T1={type:"move"};class rf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const M of e.hand.values()){const g=t.getJointPose(M,i),f=this._getHandJoint(u,M);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const c=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],h=c.position.distanceTo(d.position),p=.02,x=.005;u.inputState.pinching&&h>p+x?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=p-x&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(T1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new gn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const vx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mr={h:0,s:0,l:0},wl={h:0,s:0,l:0};function sf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ve{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ut.workingColorSpace){if(e=u1(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=sf(o,s,e+1/3),this.g=sf(o,s,e),this.b=sf(o,s,e-1/3)}return ut.colorSpaceToWorking(this,r),this}setStyle(e,t=qn){function i(s){s!==void 0&&parseFloat(s)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qn){const i=vx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=so(e.r),this.g=so(e.g),this.b=so(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qn){return ut.workingToColorSpace(pn.copy(this),e),Math.round(rt(pn.r*255,0,255))*65536+Math.round(rt(pn.g*255,0,255))*256+Math.round(rt(pn.b*255,0,255))}getHexString(e=qn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(pn.copy(this),t);const i=pn.r,r=pn.g,s=pn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const d=o-a;switch(u=c<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=qn){ut.workingToColorSpace(pn.copy(this),e);const t=pn.r,i=pn.g,r=pn.b;return e!==qn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(mr),this.setHSL(mr.h+e,mr.s+t,mr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(mr),e.getHSL(wl);const i=Jc(mr.h,wl.h,t),r=Jc(mr.s,wl.s,t),s=Jc(mr.l,wl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new Ve;Ve.NAMES=vx;class Ip{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ve(e),this.near=t,this.far=i}clone(){return new Ip(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Dp extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const pi=new O,Yi=new O,of=new O,$i=new O,Ps=new O,Ls=new O,R0=new O,af=new O,lf=new O,uf=new O,cf=new Nt,ff=new Nt,hf=new Nt;class Si{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),pi.subVectors(e,t),r.cross(pi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){pi.subVectors(r,t),Yi.subVectors(i,t),of.subVectors(e,t);const o=pi.dot(pi),a=pi.dot(Yi),l=pi.dot(of),u=Yi.dot(Yi),c=Yi.dot(of),d=o*u-a*a;if(d===0)return s.set(0,0,0),null;const h=1/d,p=(u*l-a*c)*h,x=(o*c-a*l)*h;return s.set(1-p-x,x,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,$i.x),l.addScaledVector(o,$i.y),l.addScaledVector(a,$i.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return cf.setScalar(0),ff.setScalar(0),hf.setScalar(0),cf.fromBufferAttribute(e,t),ff.fromBufferAttribute(e,i),hf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(cf,s.x),o.addScaledVector(ff,s.y),o.addScaledVector(hf,s.z),o}static isFrontFacing(e,t,i,r){return pi.subVectors(i,t),Yi.subVectors(e,t),pi.cross(Yi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),pi.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Si.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Si.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Ps.subVectors(r,i),Ls.subVectors(s,i),af.subVectors(e,i);const l=Ps.dot(af),u=Ls.dot(af);if(l<=0&&u<=0)return t.copy(i);lf.subVectors(e,r);const c=Ps.dot(lf),d=Ls.dot(lf);if(c>=0&&d<=c)return t.copy(r);const h=l*d-c*u;if(h<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),t.copy(i).addScaledVector(Ps,o);uf.subVectors(e,s);const p=Ps.dot(uf),x=Ls.dot(uf);if(x>=0&&p<=x)return t.copy(s);const M=p*u-l*x;if(M<=0&&u>=0&&x<=0)return a=u/(u-x),t.copy(i).addScaledVector(Ls,a);const g=c*x-p*d;if(g<=0&&d-c>=0&&p-x>=0)return R0.subVectors(s,r),a=(d-c)/(d-c+(p-x)),t.copy(r).addScaledVector(R0,a);const f=1/(g+M+h);return o=M*f,a=h*f,t.copy(i).addScaledVector(Ps,o).addScaledVector(Ls,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Yr{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,mi):mi.fromBufferAttribute(s,o),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tl.copy(i.boundingBox)),Tl.applyMatrix4(e.matrixWorld),this.union(Tl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Go),Al.subVectors(this.max,Go),Ns.subVectors(e.a,Go),Is.subVectors(e.b,Go),Ds.subVectors(e.c,Go),gr.subVectors(Is,Ns),vr.subVectors(Ds,Is),Jr.subVectors(Ns,Ds);let t=[0,-gr.z,gr.y,0,-vr.z,vr.y,0,-Jr.z,Jr.y,gr.z,0,-gr.x,vr.z,0,-vr.x,Jr.z,0,-Jr.x,-gr.y,gr.x,0,-vr.y,vr.x,0,-Jr.y,Jr.x,0];return!df(t,Ns,Is,Ds,Al)||(t=[1,0,0,0,1,0,0,0,1],!df(t,Ns,Is,Ds,Al))?!1:(bl.crossVectors(gr,vr),t=[bl.x,bl.y,bl.z],df(t,Ns,Is,Ds,Al))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ki=[new O,new O,new O,new O,new O,new O,new O,new O],mi=new O,Tl=new Yr,Ns=new O,Is=new O,Ds=new O,gr=new O,vr=new O,Jr=new O,Go=new O,Al=new O,bl=new O,Qr=new O;function df(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Qr.fromArray(n,s);const a=r.x*Math.abs(Qr.x)+r.y*Math.abs(Qr.y)+r.z*Math.abs(Qr.z),l=e.dot(Qr),u=t.dot(Qr),c=i.dot(Qr);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const Gt=new O,Rl=new fe;let A1=0;class bi extends ws{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:A1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=r1,this.updateRanges=[],this.gpuType=Mi,this.version=0,this._normalizationScale=e!==void 0?Lp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Rl.fromBufferAttribute(this,t),Rl.applyMatrix3(e),this.setXY(t,Rl.x,Rl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):f1(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):h1(e,this.array)}}class _x extends bi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class xx extends bi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class nt extends bi{constructor(e,t,i){super(new Float32Array(e),t,i)}}const b1=new Yr,Vo=new O,pf=new O;class ja{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):b1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vo.subVectors(e,this.center);const t=Vo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Vo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vo.copy(e.center).add(pf)),this.expandByPoint(Vo.copy(e.center).sub(pf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let R1=0;const ti=new xt,mf=new tn,Us=new O,Wn=new Yr,Wo=new Yr,Qt=new O;class Zt extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=Ro(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(s1(e)?xx:_x)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ke().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,i){return ti.makeTranslation(e,t,i),this.applyMatrix4(ti),this}scale(e,t,i){return ti.makeScale(e,t,i),this.applyMatrix4(ti),this}lookAt(e){return mf.lookAt(e),mf.updateMatrix(),this.applyMatrix4(mf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new nt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Wn.setFromBufferAttribute(s),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ja);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const i=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Wo.setFromBufferAttribute(a),this.morphTargetsRelative?(Qt.addVectors(Wn.min,Wo.min),Wn.expandByPoint(Qt),Qt.addVectors(Wn.max,Wo.max),Wn.expandByPoint(Qt)):(Wn.expandByPoint(Wo.min),Wn.expandByPoint(Wo.max))}Wn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Qt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Qt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)Qt.fromBufferAttribute(a,u),l&&(Us.fromBufferAttribute(e,u),Qt.add(Us)),r=Math.max(r,i.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new bi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let N=0;N<i.count;N++)a[N]=new O,l[N]=new O;const c=new O,d=new O,h=new O,p=new fe,x=new fe,M=new fe,g=new O,f=new O;function m(N,R,T){u[N]=u[R]=u[T]=1,c.fromBufferAttribute(i,N),d.fromBufferAttribute(i,R),h.fromBufferAttribute(i,T),p.fromBufferAttribute(s,N),x.fromBufferAttribute(s,R),M.fromBufferAttribute(s,T),d.sub(c),h.sub(c),x.sub(p),M.sub(p);const C=1/(x.x*M.y-M.x*x.y);isFinite(C)&&(g.copy(d).multiplyScalar(M.y).addScaledVector(h,-x.y).multiplyScalar(C),f.copy(h).multiplyScalar(x.x).addScaledVector(d,-M.x).multiplyScalar(C),a[N].add(g),a[R].add(g),a[T].add(g),l[N].add(f),l[R].add(f),l[T].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let N=0,R=y.length;N<R;++N){const T=y[N],C=T.start,F=T.count;for(let I=C,G=C+F;I<G;I+=3)m(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const v=new O,w=new O,E=new O,_=new O;function S(N){E.fromBufferAttribute(r,N),_.copy(E);const R=a[N];v.copy(R),v.sub(E.multiplyScalar(E.dot(R))).normalize(),w.crossVectors(_,R);const C=w.dot(l[N])<0?-1:1;o.setXYZW(N,v.x,v.y,v.z,C)}for(let N=0,R=i.count;N<R;++N)u[N]&&S(N);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new bi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const r=new O,s=new O,o=new O,a=new O,l=new O,u=new O,c=new O,d=new O;if(e)for(let h=0,p=e.count;h<p;h+=3){const x=e.getX(h+0),M=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,M),o.fromBufferAttribute(t,g),c.subVectors(o,s),d.subVectors(r,s),c.cross(d),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,M),u.fromBufferAttribute(i,g),a.add(c),l.add(c),u.add(c),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),c.subVectors(o,s),d.subVectors(r,s),c.cross(d),i.setXYZ(h+0,c.x,c.y,c.z),i.setXYZ(h+1,c.x,c.y,c.z),i.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,d=a.normalized,h=new u.constructor(l.length*c);let p=0,x=0;for(let M=0,g=l.length;M<g;M++){a.isInterleavedBufferAttribute?p=l[M]*a.data.stride+a.offset:p=l[M]*c;for(let f=0;f<c;f++)h[x++]=u[p++]}return new bi(h,c,d)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Zt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,d=u.length;c<d;c++){const h=u[c],p=e(h,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let d=0,h=u.length;d<h;d++){const p=u[d];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],d=s[u];for(let h=0,p=d.length;h<p;h++)c.push(d[h].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const d=o[u];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gf=new O,C1=new O,P1=new Ke;class Sr{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=gf.subVectors(i,t).cross(C1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(gf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||P1.getNormalMatrix(e),r=this.coplanarPoint(gf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let L1=0;class $r extends ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=Ro(),this.name="",this.type="Material",this.blending=pa,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nx,this.blendDst=ix,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Fa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=QM,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kc,this.stencilZFail=Kc,this.stencilZPass=Kc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Sr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new fe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Zi=new O,vf=new O,Cl=new O,Pl=new O;class N1{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){vf.copy(e).add(t).multiplyScalar(.5),Cl.copy(t).sub(e).normalize(),Pl.copy(this.origin).sub(vf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Cl),a=Pl.dot(this.direction),l=-Pl.dot(Cl),u=Pl.lengthSq(),c=Math.abs(1-o*o);let d,h,p,x;if(c>0)if(d=o*l-a,h=o*a-l,x=s*c,d>=0)if(h>=-x)if(h<=x){const M=1/c;d*=M,h*=M,p=d*(d+o*h+2*a)+h*(o*d+h+2*l)+u}else h=s,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+u;else h=-s,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+u;else h<=-x?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+h*(h+2*l)+u):h<=x?(d=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+u):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+h*(h+2*l)+u);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(vf).addScaledVector(Cl,h),p}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);const i=Zi.dot(this.direction),r=Zi.dot(Zi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,h=this.origin;return u>=0?(i=(e.min.x-h.x)*u,r=(e.max.x-h.x)*u):(i=(e.max.x-h.x)*u,r=(e.min.x-h.x)*u),c>=0?(s=(e.min.y-h.y)*c,o=(e.max.y-h.y)*c):(s=(e.max.y-h.y)*c,o=(e.min.y-h.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,d=e.x-o.x,h=e.y-o.y,p=e.z-o.z,x=t.x-o.x,M=t.y-o.y,g=t.z-o.z,f=i.x-o.x,m=i.y-o.y,y=i.z-o.z,v=Math.abs(l),w=Math.abs(u),E=Math.abs(c);let _,S,N,R,T,C,F,I,G,K,H,V;if(v>=w&&v>=E?(N=l,C=d,G=x,V=f,l>=0?(_=u,S=c,R=h,T=p,F=M,I=g,K=m,H=y):(_=c,S=u,R=p,T=h,F=g,I=M,K=y,H=m)):w>=E?(N=u,C=h,G=M,V=m,u>=0?(_=c,S=l,R=p,T=d,F=g,I=x,K=y,H=f):(_=l,S=c,R=d,T=p,F=x,I=g,K=f,H=y)):(N=c,C=p,G=g,V=y,c>=0?(_=l,S=u,R=d,T=h,F=x,I=M,K=f,H=m):(_=u,S=l,R=h,T=d,F=M,I=x,K=m,H=f)),N===0)return null;const L=_/N,B=S/N,X=1/N,ne=R-L*C,de=T-B*C,W=F-L*G,ce=I-B*G,ge=K-L*V,re=H-B*V,ae=ge*ce-re*W,Ne=ne*re-de*ge,je=W*de-ce*ne;if(r){if(ae<0||Ne<0||je<0)return null}else if((ae<0||Ne<0||je<0)&&(ae>0||Ne>0||je>0))return null;const Oe=ae+Ne+je;if(Oe===0)return null;const Xe=X*(ae*C+Ne*G+je*V);return(Oe>0?Xe<0:Xe>0)?null:this.at(Xe/Oe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class cr extends $r{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const C0=new xt,jr=new N1,Ll=new ja,P0=new O,Nl=new O,Il=new O,Dl=new O,_f=new O,Ul=new O,L0=new O,Fl=new O;class Rt extends tn{constructor(e=new Zt,t=new cr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Ul.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],d=s[l];c!==0&&(_f.fromBufferAttribute(d,e),o?Ul.addScaledVector(_f,c):Ul.addScaledVector(_f.sub(t),c))}t.add(Ul)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ll.copy(i.boundingSphere),Ll.applyMatrix4(s),jr.copy(e.ray).recast(e.near),!(Ll.containsPoint(jr.origin)===!1&&(jr.intersectSphere(Ll,P0)===null||jr.origin.distanceToSquared(P0)>(e.far-e.near)**2))&&(C0.copy(s).invert(),jr.copy(e.ray).applyMatrix4(C0),!(i.boundingBox!==null&&jr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,jr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,d=s.attributes.normal,h=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,M=h.length;x<M;x++){const g=h[x],f=o[g.materialIndex],m=Math.max(g.start,p.start),y=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let v=m,w=y;v<w;v+=3){const E=a.getX(v),_=a.getX(v+1),S=a.getX(v+2);r=Ol(this,f,e,i,u,c,d,E,_,S),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const x=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let g=x,f=M;g<f;g+=3){const m=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);r=Ol(this,o,e,i,u,c,d,m,y,v),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,M=h.length;x<M;x++){const g=h[x],f=o[g.materialIndex],m=Math.max(g.start,p.start),y=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let v=m,w=y;v<w;v+=3){const E=v,_=v+1,S=v+2;r=Ol(this,f,e,i,u,c,d,E,_,S),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const x=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let g=x,f=M;g<f;g+=3){const m=g,y=g+1,v=g+2;r=Ol(this,o,e,i,u,c,d,m,y,v),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function I1(n,e,t,i,r,s,o,a){let l;if(e.side===bn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===zi,a),l===null)return null;Fl.copy(a),Fl.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(Fl);return u<t.near||u>t.far?null:{distance:u,point:Fl.clone(),object:n}}function Ol(n,e,t,i,r,s,o,a,l,u){n.getVertexPosition(a,Nl),n.getVertexPosition(l,Il),n.getVertexPosition(u,Dl);const c=I1(n,e,t,i,Nl,Il,Dl,L0);if(c){const d=new O;Si.getBarycoord(L0,Nl,Il,Dl,d),r&&(c.uv=Si.getInterpolatedAttribute(r,a,l,u,d,new fe)),s&&(c.uv1=Si.getInterpolatedAttribute(s,a,l,u,d,new fe)),o&&(c.normal=Si.getInterpolatedAttribute(o,a,l,u,d,new O),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const h={a,b:l,c:u,normal:new O,materialIndex:0};Si.getNormal(Nl,Il,Dl,h.normal),c.face=h,c.barycoord=d}return c}class yx extends vn{constructor(e=null,t=1,i=1,r,s,o,a,l,u=sn,c=sn,d,h){super(null,o,a,l,u,c,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class N0 extends bi{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Fs=new xt,I0=new xt,kl=[],D0=new Yr,D1=new xt,Xo=new Rt,qo=new ja;class U0 extends Rt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new N0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,D1)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fs),D0.copy(e.boundingBox).applyMatrix4(Fs),this.boundingBox.union(D0)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ja),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fs),qo.copy(e.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(qo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Xo.geometry=this.geometry,Xo.material=this.material,Xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qo.copy(this.boundingSphere),qo.applyMatrix4(i),e.ray.intersectsSphere(qo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Fs),I0.multiplyMatrices(i,Fs),Xo.matrixWorld=I0,Xo.raycast(e,kl);for(let o=0,a=kl.length;o<a;o++){const l=kl[o];l.instanceId=s,l.object=this,t.push(l)}kl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new N0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new yx(new Float32Array(r*this.count),r,this.count,bp,Mi));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const es=new ja,U1=new fe(.5,.5),Bl=new O;class Ha{constructor(e=new Sr,t=new Sr,i=new Sr,r=new Sr,s=new Sr,o=new Sr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ei,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],d=s[5],h=s[6],p=s[7],x=s[8],M=s[9],g=s[10],f=s[11],m=s[12],y=s[13],v=s[14],w=s[15];if(r[0].setComponents(u-o,p-c,f-x,w-m).normalize(),r[1].setComponents(u+o,p+c,f+x,w+m).normalize(),r[2].setComponents(u+a,p+d,f+M,w+y).normalize(),r[3].setComponents(u-a,p-d,f-M,w-y).normalize(),i)r[4].setComponents(l,h,g,v).normalize(),r[5].setComponents(u-l,p-h,f-g,w-v).normalize();else if(r[4].setComponents(u-l,p-h,f-g,w-v).normalize(),t===Ei)r[5].setComponents(u+l,p+h,f+g,w+v).normalize();else if(t===za)r[5].setComponents(l,h,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){es.center.set(0,0,0);const t=U1.distanceTo(e.center);return es.radius=.7071067811865476+t,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Bl.x=r.normal.x>0?e.max.x:e.min.x,Bl.y=r.normal.y>0?e.max.y:e.min.y,Bl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Bl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const F0=new xt;class Up{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];F0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ha),i[r].setFromProjectionMatrix(F0,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ha),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new Up().copy(this)}}class Sx extends vn{constructor(e=[],t=mo,i,r,s,o,a,l,u,c){super(e,t,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class F1 extends vn{constructor(e,t,i,r,s,o,a,l,u){super(e,t,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _o extends vn{constructor(e,t,i=Hi,r,s,o,a=sn,l=sn,u,c=Hr,d=1){if(c!==Hr&&c!==Cr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Np(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Mx extends _o{constructor(e,t=Hi,i=mo,r,s,o=sn,a=sn,l,u=Hr){const c={width:e,height:e,depth:1},d=[c,c,c,c,c,c];super(e,e,t,i,r,s,o,a,l,u),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Ex extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class wi extends Zt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],d=[];let h=0,p=0;x("z","y","x",-1,-1,i,t,e,o,s,0),x("z","y","x",1,-1,i,t,-e,o,s,1),x("x","z","y",1,1,e,i,t,r,o,2),x("x","z","y",1,-1,e,i,-t,r,o,3),x("x","y","z",1,-1,e,t,i,r,s,4),x("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(d,2));function x(M,g,f,m,y,v,w,E,_,S,N){const R=v/_,T=w/S,C=v/2,F=w/2,I=E/2,G=_+1,K=S+1;let H=0,V=0;const L=new O;for(let B=0;B<K;B++){const X=B*T-F;for(let ne=0;ne<G;ne++){const de=ne*R-C;L[M]=de*m,L[g]=X*y,L[f]=I,u.push(L.x,L.y,L.z),L[M]=0,L[g]=0,L[f]=E>0?1:-1,c.push(L.x,L.y,L.z),d.push(ne/_),d.push(1-B/S),H+=1}}for(let B=0;B<S;B++)for(let X=0;X<_;X++){const ne=h+X+G*B,de=h+X+G*(B+1),W=h+(X+1)+G*(B+1),ce=h+(X+1)+G*B;l.push(ne,de,ce),l.push(de,W,ce),V+=6}a.addGroup(p,V,N),p+=V,h+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ma extends Zt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],u=[],c=t/2,d=Math.PI/2*e,h=t,p=2*d+h,x=i*2+s,M=r+1,g=new O,f=new O;for(let m=0;m<=x;m++){let y=0,v=0,w=0,E=0;if(m<=i){const N=m/i,R=N*Math.PI/2;v=-c-e*Math.cos(R),w=e*Math.sin(R),E=-e*Math.cos(R),y=N*d}else if(m<=i+s){const N=(m-i)/s;v=-c+N*t,w=e,E=0,y=d+N*h}else{const N=(m-i-s)/i,R=N*Math.PI/2;v=c+e*Math.sin(R),w=e*Math.cos(R),E=e*Math.sin(R),y=d+h+N*d}const _=Math.max(0,Math.min(1,y/p));let S=0;m===0?S=.5/r:m===x&&(S=-.5/r);for(let N=0;N<=r;N++){const R=N/r,T=R*Math.PI*2,C=Math.sin(T),F=Math.cos(T);f.x=-w*F,f.y=v,f.z=w*C,a.push(f.x,f.y,f.z),g.set(-w*F,E,w*C),g.normalize(),l.push(g.x,g.y,g.z),u.push(R+S,_)}if(m>0){const N=(m-1)*M;for(let R=0;R<r;R++){const T=N+R,C=N+R+1,F=m*M+R,I=m*M+R+1;o.push(T,C,F),o.push(C,I,F)}}}this.setIndex(o),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ma(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ga extends Zt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],u=new O,c=new fe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const p=i+d/t*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[h]/e+1)/2,c.y=(o[h+1]/e+1)/2,l.push(c.x,c.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new nt(o,3)),this.setAttribute("normal",new nt(a,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ga(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Di extends Zt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],d=[],h=[],p=[];let x=0;const M=[],g=i/2;let f=0;m(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new nt(d,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(p,2));function m(){const v=new O,w=new O;let E=0;const _=(t-e)/i;for(let S=0;S<=s;S++){const N=[],R=S/s,T=R*(t-e)+e;for(let C=0;C<=r;C++){const F=C/r,I=F*l+a,G=Math.sin(I),K=Math.cos(I);w.x=T*G,w.y=-R*i+g,w.z=T*K,d.push(w.x,w.y,w.z),v.set(G,_,K).normalize(),h.push(v.x,v.y,v.z),p.push(F,1-R),N.push(x++)}M.push(N)}for(let S=0;S<r;S++)for(let N=0;N<s;N++){const R=M[N][S],T=M[N+1][S],C=M[N+1][S+1],F=M[N][S+1];(e>0||N!==0)&&(c.push(R,T,F),E+=3),(t>0||N!==s-1)&&(c.push(T,C,F),E+=3)}u.addGroup(f,E,0),f+=E}function y(v){const w=x,E=new fe,_=new O;let S=0;const N=v===!0?e:t,R=v===!0?1:-1;for(let C=1;C<=r;C++)d.push(0,g*R,0),h.push(0,R,0),p.push(.5,.5),x++;const T=x;for(let C=0;C<=r;C++){const I=C/r*l+a,G=Math.cos(I),K=Math.sin(I);_.x=N*K,_.y=g*R,_.z=N*G,d.push(_.x,_.y,_.z),h.push(0,R,0),E.x=G*.5+.5,E.y=K*.5*R+.5,p.push(E.x,E.y),x++}for(let C=0;C<r;C++){const F=w+C,I=T+C;v===!0?c.push(I,I+1,F):c.push(I+1,I,F),S+=3}u.addGroup(f,S,v===!0?1:2),f+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Di(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Fp extends Zt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),u(i),c(),this.setAttribute("position",new nt(s,3)),this.setAttribute("normal",new nt(s.slice(),3)),this.setAttribute("uv",new nt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(m){const y=new O,v=new O,w=new O;for(let E=0;E<t.length;E+=3)p(t[E+0],y),p(t[E+1],v),p(t[E+2],w),l(y,v,w,m)}function l(m,y,v,w){const E=w+1,_=[];for(let S=0;S<=E;S++){_[S]=[];const N=m.clone().lerp(v,S/E),R=y.clone().lerp(v,S/E),T=E-S;for(let C=0;C<=T;C++)C===0&&S===E?_[S][C]=N:_[S][C]=N.clone().lerp(R,C/T)}for(let S=0;S<E;S++)for(let N=0;N<2*(E-S)-1;N++){const R=Math.floor(N/2);N%2===0?(h(_[S][R+1]),h(_[S+1][R]),h(_[S][R])):(h(_[S][R+1]),h(_[S+1][R+1]),h(_[S+1][R]))}}function u(m){const y=new O;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(m),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function c(){const m=new O;for(let y=0;y<s.length;y+=3){m.x=s[y+0],m.y=s[y+1],m.z=s[y+2];const v=g(m)/2/Math.PI+.5,w=f(m)/Math.PI+.5;o.push(v,1-w)}x(),d()}function d(){for(let m=0;m<o.length;m+=6){const y=o[m+0],v=o[m+2],w=o[m+4],E=Math.max(y,v,w),_=Math.min(y,v,w);E>.9&&_<.1&&(y<.2&&(o[m+0]+=1),v<.2&&(o[m+2]+=1),w<.2&&(o[m+4]+=1))}}function h(m){s.push(m.x,m.y,m.z)}function p(m,y){const v=m*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function x(){const m=new O,y=new O,v=new O,w=new O,E=new fe,_=new fe,S=new fe;for(let N=0,R=0;N<s.length;N+=9,R+=6){m.set(s[N+0],s[N+1],s[N+2]),y.set(s[N+3],s[N+4],s[N+5]),v.set(s[N+6],s[N+7],s[N+8]),E.set(o[R+0],o[R+1]),_.set(o[R+2],o[R+3]),S.set(o[R+4],o[R+5]),w.copy(m).add(y).add(v).divideScalar(3);const T=g(w);M(E,R+0,m,T),M(_,R+2,y,T),M(S,R+4,v,T)}}function M(m,y,v,w){w<0&&m.x===1&&(o[y]=m.x-1),v.x===0&&v.z===0&&(o[y]=w/2/Math.PI+.5)}function g(m){return Math.atan2(m.z,-m.x)}function f(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fp(e.vertices,e.indices,e.radius,e.detail)}}class Vi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$e("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const c=i[r],h=i[r+1]-c,p=(o-c)/h;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new fe:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new O,r=[],s=[],o=[],a=new O,l=new xt;for(let p=0;p<=e;p++){const x=p/e;r[p]=this.getTangentAt(x,new O)}s[0]=new O,o[0]=new O;let u=Number.MAX_VALUE;const c=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);c<=u&&(u=c,i.set(1,0,0)),d<=u&&(u=d,i.set(0,1,0)),h<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(rt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,x))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(rt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let x=1;x<=e;x++)s[x].applyMatrix4(l.makeRotationAxis(r[x],p*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Op extends Vi{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new fe){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,p=u-this.aY;l=h*c-p*d+this.aX,u=h*d+p*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class O1 extends Op{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function kp(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,c,d){let h=(o-s)/u-(a-s)/(u+c)+(a-o)/c,p=(a-o)/c-(l-o)/(c+d)+(l-a)/d;h*=c,p*=c,r(o,a,h,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const O0=new O,k0=new O,xf=new kp,yf=new kp,Sf=new kp;class k1 extends Vi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new O){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,c;this.closed||a>0?u=r[(a-1)%s]:(k0.subVectors(r[0],r[1]).add(r[0]),u=k0);const d=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?c=r[(a+2)%s]:(O0.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=O0),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let x=Math.pow(u.distanceToSquared(d),p),M=Math.pow(d.distanceToSquared(h),p),g=Math.pow(h.distanceToSquared(c),p);M<1e-4&&(M=1),x<1e-4&&(x=M),g<1e-4&&(g=M),xf.initNonuniformCatmullRom(u.x,d.x,h.x,c.x,x,M,g),yf.initNonuniformCatmullRom(u.y,d.y,h.y,c.y,x,M,g),Sf.initNonuniformCatmullRom(u.z,d.z,h.z,c.z,x,M,g)}else this.curveType==="catmullrom"&&(xf.initCatmullRom(u.x,d.x,h.x,c.x,this.tension),yf.initCatmullRom(u.y,d.y,h.y,c.y,this.tension),Sf.initCatmullRom(u.z,d.z,h.z,c.z,this.tension));return i.set(xf.calc(l),yf.calc(l),Sf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new O().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function B0(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function B1(n,e){const t=1-n;return t*t*e}function z1(n,e){return 2*(1-n)*n*e}function H1(n,e){return n*n*e}function ga(n,e,t,i){return B1(n,e)+z1(n,t)+H1(n,i)}function G1(n,e){const t=1-n;return t*t*t*e}function V1(n,e){const t=1-n;return 3*t*t*n*e}function W1(n,e){return 3*(1-n)*n*n*e}function X1(n,e){return n*n*n*e}function va(n,e,t,i,r){return G1(n,e)+V1(n,t)+W1(n,i)+X1(n,r)}class wx extends Vi{constructor(e=new fe,t=new fe,i=new fe,r=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new fe){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(va(e,r.x,s.x,o.x,a.x),va(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class q1 extends Vi{constructor(e=new O,t=new O,i=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new O){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(va(e,r.x,s.x,o.x,a.x),va(e,r.y,s.y,o.y,a.y),va(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Tx extends Vi{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Y1 extends Vi{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ax extends Vi{constructor(e=new fe,t=new fe,i=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new fe){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(ga(e,r.x,s.x,o.x),ga(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $1 extends Vi{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(ga(e,r.x,s.x,o.x),ga(e,r.y,s.y,o.y),ga(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bx extends Vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],c=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return i.set(B0(a,l.x,u.x,c.x,d.x),B0(a,l.y,u.y,c.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new fe().fromArray(r))}return this}}var pd=Object.freeze({__proto__:null,ArcCurve:O1,CatmullRomCurve3:k1,CubicBezierCurve:wx,CubicBezierCurve3:q1,EllipseCurve:Op,LineCurve:Tx,LineCurve3:Y1,QuadraticBezierCurve:Ax,QuadraticBezierCurve3:$1,SplineCurve:bx});class K1 extends Vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pd[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){const c=l[u];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new pd[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class Ku extends K1{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Tx(this.currentPoint.clone(),new fe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new Ax(this.currentPoint.clone(),new fe(e,t),new fe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new wx(this.currentPoint.clone(),new fe(e,t),new fe(i,r),new fe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new bx(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const u=new Op(e,t,i,r,s,o,a,l);if(this.curves.length>0){const d=u.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class el extends Ku{constructor(e){super(e),this.uuid=Ro(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new Ku().fromJSON(r))}return this}}function Z1(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=Rx(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(i&&(s=tE(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let c=a,d=l;for(let h=t;h<r;h+=t){const p=n[h],x=n[h+1];p<a&&(a=p),x<l&&(l=x),p>c&&(c=p),x>d&&(d=x)}u=Math.max(c-a,d-l),u=u!==0?32767/u:0}return Va(s,o,t,a,l,u,0),o}function Rx(n,e,t,i,r){let s;if(r===hE(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=z0(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=z0(o/i|0,n[o],n[o+1],s);return s&&xo(s,s.next)&&(Xa(s),s=s.next),s}function Ss(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(xo(t,t.next)||It(t.prev,t,t.next)===0)){if(Xa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Va(n,e,t,i,r,s,o){if(!n)return;!o&&s&&oE(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,u=n.next;if(s?Q1(n,i,r,s):J1(n)){e.push(l.i,n.i,u.i),Xa(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=j1(Ss(n),e),Va(n,e,t,i,r,s,2)):o===2&&eE(n,e,t,i,r,s):Va(Ss(n),e,t,i,r,s,1);break}}}function J1(n){const e=n.prev,t=n,i=n.next;if(It(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,u=i.y,c=Math.min(r,s,o),d=Math.min(a,l,u),h=Math.max(r,s,o),p=Math.max(a,l,u);let x=i.next;for(;x!==e;){if(x.x>=c&&x.x<=h&&x.y>=d&&x.y<=p&&ta(r,a,s,l,o,u,x.x,x.y)&&It(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Q1(n,e,t,i){const r=n.prev,s=n,o=n.next;if(It(r,s,o)>=0)return!1;const a=r.x,l=s.x,u=o.x,c=r.y,d=s.y,h=o.y,p=Math.min(a,l,u),x=Math.min(c,d,h),M=Math.max(a,l,u),g=Math.max(c,d,h),f=md(p,x,e,t,i),m=md(M,g,e,t,i);let y=n.prevZ,v=n.nextZ;for(;y&&y.z>=f&&v&&v.z<=m;){if(y.x>=p&&y.x<=M&&y.y>=x&&y.y<=g&&y!==r&&y!==o&&ta(a,c,l,d,u,h,y.x,y.y)&&It(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=p&&v.x<=M&&v.y>=x&&v.y<=g&&v!==r&&v!==o&&ta(a,c,l,d,u,h,v.x,v.y)&&It(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=f;){if(y.x>=p&&y.x<=M&&y.y>=x&&y.y<=g&&y!==r&&y!==o&&ta(a,c,l,d,u,h,y.x,y.y)&&It(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=m;){if(v.x>=p&&v.x<=M&&v.y>=x&&v.y<=g&&v!==r&&v!==o&&ta(a,c,l,d,u,h,v.x,v.y)&&It(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function j1(n,e){let t=n;do{const i=t.prev,r=t.next.next;!xo(i,r)&&Px(i,t,t.next,r)&&Wa(i,r)&&Wa(r,i)&&(e.push(i.i,t.i,r.i),Xa(t),Xa(t.next),t=n=r),t=t.next}while(t!==n);return Ss(t)}function eE(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&uE(o,a)){let l=Lx(o,a);o=Ss(o,o.next),l=Ss(l,l.next),Va(o,e,t,i,r,s,0),Va(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function tE(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,u=Rx(n,a,l,i,!1);u===u.next&&(u.steiner=!0),r.push(lE(u))}r.sort(nE);for(let s=0;s<r.length;s++)t=iE(r[s],t);return t}function nE(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function iE(n,e){const t=rE(n,e);if(!t)return e;const i=Lx(t,n);return Ss(i,i.next),Ss(t,t.next)}function rE(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(xo(n,t))return t;do{if(xo(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>s&&(s=d,o=t.x<t.next.x?t:t.next,d===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,u=o.y;let c=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Cx(r<u?i:s,r,l,u,r<u?s:i,r,t.x,t.y)){const d=Math.abs(r-t.y)/(i-t.x);Wa(t,n)&&(d<c||d===c&&(t.x>o.x||t.x===o.x&&sE(o,t)))&&(o=t,c=d)}t=t.next}while(t!==a);return o}function sE(n,e){return It(n.prev,n,e.prev)<0&&It(e.next,n,n.next)<0}function oE(n,e,t,i){let r=n;do r.z===0&&(r.z=md(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,aE(r)}function aE(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function md(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function lE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Cx(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function ta(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&Cx(n,e,t,i,r,s,o,a)}function uE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!cE(n,e)&&(Wa(n,e)&&Wa(e,n)&&fE(n,e)&&(It(n.prev,n,e.prev)||It(n,e.prev,e))||xo(n,e)&&It(n.prev,n,n.next)>0&&It(e.prev,e,e.next)>0)}function It(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function xo(n,e){return n.x===e.x&&n.y===e.y}function Px(n,e,t,i){const r=Hl(It(n,e,t)),s=Hl(It(n,e,i)),o=Hl(It(t,i,n)),a=Hl(It(t,i,e));return!!(r!==s&&o!==a||r===0&&zl(n,t,e)||s===0&&zl(n,i,e)||o===0&&zl(t,n,i)||a===0&&zl(t,e,i))}function zl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Hl(n){return n>0?1:n<0?-1:0}function cE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Px(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Wa(n,e){return It(n.prev,n,n.next)<0?It(n,e,n.next)>=0&&It(n,n.prev,e)>=0:It(n,e,n.prev)<0||It(n,n.next,e)<0}function fE(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Lx(n,e){const t=gd(n.i,n.x,n.y),i=gd(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function z0(n,e,t,i){const r=gd(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Xa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function gd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hE(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class dE{static triangulate(e,t,i=2){return Z1(e,t,i)}}class nr{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return nr.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];H0(e),G0(i,e);let o=e.length;t.forEach(H0);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,G0(i,t[l]);const a=dE.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function H0(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function G0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class gc extends Zt{constructor(e=new el([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];o(u)}this.setAttribute("position",new nt(r,3)),this.setAttribute("uv",new nt(s,2)),this.computeVertexNormals();function o(a){const l=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:p-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const f=t.extrudePath,m=t.UVGenerator!==void 0?t.UVGenerator:pE;let y,v=!1,w,E,_,S;if(f){y=f.getSpacedPoints(c),v=!0,h=!1;const oe=f.isCatmullRomCurve3?f.closed:!1;w=f.computeFrenetFrames(c,oe),E=new O,_=new O,S=new O}h||(g=0,p=0,x=0,M=0);const N=a.extractPoints(u);let R=N.shape;const T=N.holes;if(!nr.isClockWise(R)){R=R.reverse();for(let oe=0,Se=T.length;oe<Se;oe++){const Me=T[oe];nr.isClockWise(Me)&&(T[oe]=Me.reverse())}}function F(oe){const Me=10000000000000001e-36;let pe=oe[0];for(let Te=1;Te<=oe.length;Te++){const qe=Te%oe.length,ze=oe[qe],Je=ze.x-pe.x,Qe=ze.y-pe.y,ot=Je*Je+Qe*Qe,z=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(pe.x),Math.abs(pe.y)),Ct=Me*z*z;if(ot<=Ct){oe.splice(qe,1),Te--;continue}pe=ze}}F(R),T.forEach(F);const I=T.length,G=R;for(let oe=0;oe<I;oe++){const Se=T[oe];R=R.concat(Se)}function K(oe,Se,Me){return Se||ht("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(Se,Me)}const H=R.length;function V(oe,Se,Me){let pe,Te,qe;const ze=oe.x-Se.x,Je=oe.y-Se.y,Qe=Me.x-oe.x,ot=Me.y-oe.y,z=ze*ze+Je*Je,Ct=ze*ot-Je*Qe;if(Math.abs(Ct)>Number.EPSILON){const Ye=Math.sqrt(z),pt=Math.sqrt(Qe*Qe+ot*ot),Ae=Se.x-Je/Ye,gt=Se.y+ze/Ye,Ie=Me.x-ot/pt,We=Me.y+Qe/pt,P=((Ie-Ae)*ot-(We-gt)*Qe)/(ze*ot-Je*Qe);pe=Ae+ze*P-oe.x,Te=gt+Je*P-oe.y;const A=pe*pe+Te*Te;if(A<=2)return new fe(pe,Te);qe=Math.sqrt(A/2)}else{let Ye=!1;ze>Number.EPSILON?Qe>Number.EPSILON&&(Ye=!0):ze<-Number.EPSILON?Qe<-Number.EPSILON&&(Ye=!0):Math.sign(Je)===Math.sign(ot)&&(Ye=!0),Ye?(pe=-Je,Te=ze,qe=Math.sqrt(z)):(pe=ze,Te=Je,qe=Math.sqrt(z/2))}return new fe(pe/qe,Te/qe)}const L=[];for(let oe=0,Se=G.length,Me=Se-1,pe=oe+1;oe<Se;oe++,Me++,pe++)Me===Se&&(Me=0),pe===Se&&(pe=0),L[oe]=V(G[oe],G[Me],G[pe]);const B=[];let X,ne=L.concat();for(let oe=0,Se=I;oe<Se;oe++){const Me=T[oe];X=[];for(let pe=0,Te=Me.length,qe=Te-1,ze=pe+1;pe<Te;pe++,qe++,ze++)qe===Te&&(qe=0),ze===Te&&(ze=0),X[pe]=V(Me[pe],Me[qe],Me[ze]);B.push(X),ne=ne.concat(X)}let de;if(g===0)de=nr.triangulateShape(G,T);else{const oe=[],Se=[];for(let Me=0;Me<g;Me++){const pe=Me/g,Te=p*Math.cos(pe*Math.PI/2),qe=x*Math.sin(pe*Math.PI/2)+M;for(let ze=0,Je=G.length;ze<Je;ze++){const Qe=K(G[ze],L[ze],qe);Ne(Qe.x,Qe.y,-Te),pe===0&&oe.push(Qe)}for(let ze=0,Je=I;ze<Je;ze++){const Qe=T[ze];X=B[ze];const ot=[];for(let z=0,Ct=Qe.length;z<Ct;z++){const Ye=K(Qe[z],X[z],qe);Ne(Ye.x,Ye.y,-Te),pe===0&&ot.push(Ye)}pe===0&&Se.push(ot)}}de=nr.triangulateShape(oe,Se)}const W=de.length,ce=x+M;for(let oe=0;oe<H;oe++){const Se=h?K(R[oe],ne[oe],ce):R[oe];v?(_.copy(w.normals[0]).multiplyScalar(Se.x),E.copy(w.binormals[0]).multiplyScalar(Se.y),S.copy(y[0]).add(_).add(E),Ne(S.x,S.y,S.z)):Ne(Se.x,Se.y,0)}for(let oe=1;oe<=c;oe++)for(let Se=0;Se<H;Se++){const Me=h?K(R[Se],ne[Se],ce):R[Se];v?(_.copy(w.normals[oe]).multiplyScalar(Me.x),E.copy(w.binormals[oe]).multiplyScalar(Me.y),S.copy(y[oe]).add(_).add(E),Ne(S.x,S.y,S.z)):Ne(Me.x,Me.y,d/c*oe)}for(let oe=g-1;oe>=0;oe--){const Se=oe/g,Me=p*Math.cos(Se*Math.PI/2),pe=x*Math.sin(Se*Math.PI/2)+M;for(let Te=0,qe=G.length;Te<qe;Te++){const ze=K(G[Te],L[Te],pe);Ne(ze.x,ze.y,d+Me)}for(let Te=0,qe=T.length;Te<qe;Te++){const ze=T[Te];X=B[Te];for(let Je=0,Qe=ze.length;Je<Qe;Je++){const ot=K(ze[Je],X[Je],pe);v?Ne(ot.x,ot.y+y[c-1].y,y[c-1].x+Me):Ne(ot.x,ot.y,d+Me)}}}ge(),re();function ge(){const oe=r.length/3;if(h){let Se=0,Me=H*Se;for(let pe=0;pe<W;pe++){const Te=de[pe];je(Te[2]+Me,Te[1]+Me,Te[0]+Me)}Se=c+g*2,Me=H*Se;for(let pe=0;pe<W;pe++){const Te=de[pe];je(Te[0]+Me,Te[1]+Me,Te[2]+Me)}}else{for(let Se=0;Se<W;Se++){const Me=de[Se];je(Me[2],Me[1],Me[0])}for(let Se=0;Se<W;Se++){const Me=de[Se];je(Me[0]+H*c,Me[1]+H*c,Me[2]+H*c)}}i.addGroup(oe,r.length/3-oe,0)}function re(){const oe=r.length/3;let Se=0;ae(G,Se),Se+=G.length;for(let Me=0,pe=T.length;Me<pe;Me++){const Te=T[Me];ae(Te,Se),Se+=Te.length}i.addGroup(oe,r.length/3-oe,1)}function ae(oe,Se){let Me=oe.length;for(;--Me>=0;){const pe=Me;let Te=Me-1;Te<0&&(Te=oe.length-1);for(let qe=0,ze=c+g*2;qe<ze;qe++){const Je=H*qe,Qe=H*(qe+1),ot=Se+pe+Je,z=Se+Te+Je,Ct=Se+Te+Qe,Ye=Se+pe+Qe;Oe(ot,z,Ct,Ye)}}}function Ne(oe,Se,Me){l.push(oe),l.push(Se),l.push(Me)}function je(oe,Se,Me){Xe(oe),Xe(Se),Xe(Me);const pe=r.length/3,Te=m.generateTopUV(i,r,pe-3,pe-2,pe-1);Ge(Te[0]),Ge(Te[1]),Ge(Te[2])}function Oe(oe,Se,Me,pe){Xe(oe),Xe(Se),Xe(pe),Xe(Se),Xe(Me),Xe(pe);const Te=r.length/3,qe=m.generateSideWallUV(i,r,Te-6,Te-3,Te-2,Te-1);Ge(qe[0]),Ge(qe[1]),Ge(qe[3]),Ge(qe[1]),Ge(qe[2]),Ge(qe[3])}function Xe(oe){r.push(l[oe*3+0]),r.push(l[oe*3+1]),r.push(l[oe*3+2])}function Ge(oe){s.push(oe.x),s.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return mE(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new pd[r.type]().fromJSON(r)),new gc(i,e.options)}}const pE={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],u=e[r*3],c=e[r*3+1];return[new fe(s,o),new fe(a,l),new fe(u,c)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],u=e[i*3],c=e[i*3+1],d=e[i*3+2],h=e[r*3],p=e[r*3+1],x=e[r*3+2],M=e[s*3],g=e[s*3+1],f=e[s*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new fe(o,1-l),new fe(u,1-d),new fe(h,1-x),new fe(M,1-f)]:[new fe(a,1-l),new fe(c,1-d),new fe(p,1-x),new fe(g,1-f)]}};function mE(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Bp extends Fp{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Bp(e.radius,e.detail)}}class zp extends Zt{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=rt(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],u=[],c=1/t,d=new O,h=new fe,p=new O,x=new O,M=new O;let g=0,f=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:g=e[m+1].x-e[m].x,f=e[m+1].y-e[m].y,p.x=f*1,p.y=-g,p.z=f*0,M.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:g=e[m+1].x-e[m].x,f=e[m+1].y-e[m].y,p.x=f*1,p.y=-g,p.z=f*0,x.copy(p),p.x+=M.x,p.y+=M.y,p.z+=M.z,p.normalize(),l.push(p.x,p.y,p.z),M.copy(x)}for(let m=0;m<=t;m++){const y=i+m*c*r,v=Math.sin(y),w=Math.cos(y);for(let E=0;E<=e.length-1;E++){d.x=e[E].x*v,d.y=e[E].y,d.z=e[E].x*w,o.push(d.x,d.y,d.z),h.x=m/t,h.y=E/(e.length-1),a.push(h.x,h.y);const _=l[3*E+0]*v,S=l[3*E+1],N=l[3*E+0]*w;u.push(_,S,N)}}for(let m=0;m<t;m++)for(let y=0;y<e.length-1;y++){const v=y+m*e.length,w=v,E=v+e.length,_=v+e.length+1,S=v+1;s.push(w,E,S),s.push(_,S,E)}this.setIndex(s),this.setAttribute("position",new nt(o,3)),this.setAttribute("uv",new nt(a,2)),this.setAttribute("normal",new nt(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zp(e.points,e.segments,e.phiStart,e.phiLength)}}class yo extends Zt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,d=e/a,h=t/l,p=[],x=[],M=[],g=[];for(let f=0;f<c;f++){const m=f*h-o;for(let y=0;y<u;y++){const v=y*d-s;x.push(v,-m,0),M.push(0,0,1),g.push(y/a),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let m=0;m<a;m++){const y=m+u*f,v=m+u*(f+1),w=m+1+u*(f+1),E=m+1+u*f;p.push(y,v,E),p.push(v,w,E)}this.setIndex(p),this.setAttribute("position",new nt(x,3)),this.setAttribute("normal",new nt(M,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yo(e.width,e.height,e.widthSegments,e.heightSegments)}}class ds extends Zt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],u=[],c=[];let d=e;const h=(t-e)/r,p=new O,x=new fe;for(let M=0;M<=r;M++){for(let g=0;g<=i;g++){const f=s+g/i*o;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),u.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,c.push(x.x,x.y)}d+=h}for(let M=0;M<r;M++){const g=M*(i+1);for(let f=0;f<i;f++){const m=f+g,y=m,v=m+i+1,w=m+i+2,E=m+1;a.push(y,v,E),a.push(v,w,E)}}this.setIndex(a),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ds(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class So extends Zt{constructor(e=new el([new fe(0,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)u(e);else for(let c=0;c<e.length;c++)u(e[c]),this.addGroup(a,l,c),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new nt(r,3)),this.setAttribute("normal",new nt(s,3)),this.setAttribute("uv",new nt(o,2));function u(c){const d=r.length/3,h=c.extractPoints(t);let p=h.shape;const x=h.holes;nr.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,f=x.length;g<f;g++){const m=x[g];nr.isClockWise(m)===!0&&(x[g]=m.reverse())}const M=nr.triangulateShape(p,x);for(let g=0,f=x.length;g<f;g++){const m=x[g];p=p.concat(m)}for(let g=0,f=p.length;g<f;g++){const m=p[g];r.push(m.x,m.y,0),s.push(0,0,1),o.push(m.x,m.y)}for(let g=0,f=M.length;g<f;g++){const m=M[g],y=m[0]+d,v=m[1]+d,w=m[2]+d;i.push(y,v,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return gE(t,e)}static fromJSON(e,t){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];i.push(o)}return new So(i,e.curveSegments)}}function gE(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}class Tr extends Zt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],d=new O,h=new O,p=[],x=[],M=[],g=[];for(let f=0;f<=i;f++){const m=[],y=f/i,v=o+y*a,w=e*Math.cos(v),E=Math.sqrt(e*e-w*w);let _=0;f===0&&o===0?_=.5/t:f===i&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){const N=S/t,R=r+N*s;d.x=-E*Math.cos(R),d.y=w,d.z=E*Math.sin(R),x.push(d.x,d.y,d.z),h.copy(d).normalize(),M.push(h.x,h.y,h.z),g.push(N+_,1-y),m.push(u++)}c.push(m)}for(let f=0;f<i;f++)for(let m=0;m<t;m++){const y=c[f][m+1],v=c[f][m],w=c[f+1][m],E=c[f+1][m+1];(f!==0||o>0)&&p.push(y,v,E),(f!==i-1||l<Math.PI)&&p.push(v,w,E)}this.setIndex(p),this.setAttribute("position",new nt(x,3)),this.setAttribute("normal",new nt(M,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Nn extends Zt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],d=[],h=new O,p=new O,x=new O;for(let M=0;M<=i;M++){const g=o+M/i*a;for(let f=0;f<=r;f++){const m=f/r*s;p.x=(e+t*Math.cos(g))*Math.cos(m),p.y=(e+t*Math.cos(g))*Math.sin(m),p.z=t*Math.sin(g),u.push(p.x,p.y,p.z),h.x=e*Math.cos(m),h.y=e*Math.sin(m),x.subVectors(p,h).normalize(),c.push(x.x,x.y,x.z),d.push(f/r),d.push(M/i)}}for(let M=1;M<=i;M++)for(let g=1;g<=r;g++){const f=(r+1)*M+g-1,m=(r+1)*(M-1)+g-1,y=(r+1)*(M-1)+g,v=(r+1)*M+g;l.push(f,m,v),l.push(m,y,v)}this.setIndex(l),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Mo(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(V0(r))r.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(V0(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Mn(n){const e={};for(let t=0;t<n.length;t++){const i=Mo(n[t]);for(const r in i)e[r]=i[r]}return e}function V0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function vE(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Nx(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const qa={clone:Mo,merge:Mn};var _E=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class On extends $r{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_E,this.fragmentShader=xE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mo(e.uniforms),this.uniformsGroups=vE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ve().setHex(r.value);break;case"v2":this.uniforms[i].value=new fe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new O().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Nt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ke().fromArray(r.value);break;case"m4":this.uniforms[i].value=new xt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Ix extends On{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ni extends $r{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vo,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class yE extends $r{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ve(16777215),this.specular=new Ve(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vo,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=pc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class W0 extends $r{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ve(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vo,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class SE extends $r{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vo,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=pc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ME extends $r{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ZM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class EE extends $r{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class vc extends tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Dx extends vc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Mf=new xt,X0=new O,q0=new O;class Ux{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ha,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;X0.setFromMatrixPosition(e.matrixWorld),t.position.copy(X0),q0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(q0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Mf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Mf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===za||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(Mf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Gl=new O,Vl=new Co,Li=new O;class Fx extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Gl,Vl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gl,Vl,Li.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Gl,Vl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gl,Vl,Li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const _r=new O,Y0=new fe,$0=new fe;class Dn extends Fx{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=dd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Zc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dd*2*Math.atan(Math.tan(Zc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){_r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_r.x,_r.y).multiplyScalar(-e/_r.z),_r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_r.x,_r.y).multiplyScalar(-e/_r.z)}getViewSize(e,t){return this.getViewBounds(e,Y0,$0),t.subVectors($0,Y0)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Zc*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class wE extends Ux{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0}}class vd extends vc{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new wE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Hp extends Fx{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class TE extends Ux{constructor(){super(new Hp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _d extends vc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new TE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Os=-90,ks=1;class xd extends tn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Dn(Os,ks,e,t);r.layers=this.layers,this.add(r);const s=new Dn(Os,ks,e,t);s.layers=this.layers,this.add(s);const o=new Dn(Os,ks,e,t);o.layers=this.layers,this.add(o);const a=new Dn(Os,ks,e,t);a.layers=this.layers,this.add(a);const l=new Dn(Os,ks,e,t);l.layers=this.layers,this.add(l);const u=new Dn(Os,ks,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===za)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(d,h,p),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class AE extends Dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class bE{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=RE.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function RE(){this._document.hidden===!1&&this.reset()}function K0(n,e,t,i){const r=CE(i);switch(t){case ux:return n*e;case bp:return n*e/r.components*r.byteLength;case Rp:return n*e/r.components*r.byteLength;case ys:return n*e*2/r.components*r.byteLength;case Cp:return n*e*2/r.components*r.byteLength;case cx:return n*e*3/r.components*r.byteLength;case Oi:return n*e*4/r.components*r.byteLength;case Pp:return n*e*4/r.components*r.byteLength;case du:case pu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case mu:case gu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kh:case zh:return Math.max(n,16)*Math.max(e,8)/4;case Oh:case Bh:return Math.max(n,8)*Math.max(e,8)/2;case Hh:case Gh:case Wh:case Xh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Vh:case Wu:case qh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $h:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Kh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Zh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Jh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Qh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case jh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ed:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case td:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case nd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case id:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case rd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case sd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case od:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ad:case ld:case ud:return Math.ceil(n/4)*Math.ceil(e/4)*16;case cd:case fd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Xu:case hd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function CE(n){switch(n){case $n:case sx:return{byteLength:1,components:1};case Ba:case ox:case Rn:return{byteLength:2,components:1};case Tp:case Ap:return{byteLength:2,components:4};case Hi:case wp:case Mi:return{byteLength:4,components:1};case ax:case lx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vp}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ox(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function PE(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,d=u.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,u,c),a.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,u){const c=l.array,d=l.updateRanges;if(n.bindBuffer(u,a),d.length===0)n.bufferSubData(u,0,c);else{d.sort((p,x)=>p.start-x.start);let h=0;for(let p=1;p<d.length;p++){const x=d[h],M=d[p];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++h,d[h]=M)}d.length=h+1;for(let p=0,x=d.length;p<x;p++){const M=d[p];n.bufferSubData(u,M.start*c.BYTES_PER_ELEMENT,c,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var LE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,NE=`#ifdef USE_ALPHAHASH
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
#endif`,IE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,DE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,UE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,FE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,OE=`#ifdef USE_AOMAP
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
#endif`,kE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,BE=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,zE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,HE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,GE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,VE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,WE=`#ifdef USE_IRIDESCENCE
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
#endif`,XE=`#ifdef USE_BUMPMAP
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
#endif`,qE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,YE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$E=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,KE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ZE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,JE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,QE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,ew=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,tw=`vec3 transformedNormal = objectNormal;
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
#endif`,nw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,iw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ow="gl_FragColor = linearToOutputTexel( gl_FragColor );",aw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,uw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cw=`#ifdef USE_ENVMAP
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
#endif`,fw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,dw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vw=`#ifdef USE_GRADIENTMAP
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
}`,_w=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sw=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Mw=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ew=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ww=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Aw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bw=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Rw=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Cw=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Pw=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lw=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nw=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Iw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ow=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zw=`#if defined( USE_POINTS_UV )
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
#endif`,Hw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ww=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qw=`#ifdef USE_MORPHTARGETS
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
#endif`,Yw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$w=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Kw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Zw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jw=`#ifdef USE_NORMALMAP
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
#endif`,eT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,oT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,aT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hT=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,dT=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,pT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,mT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,gT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vT=`#ifdef USE_SKINNING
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
#endif`,_T=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xT=`#ifdef USE_SKINNING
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
#endif`,yT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ST=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,MT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ET=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wT=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,TT=`#ifdef USE_TRANSMISSION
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
#endif`,AT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,bT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,RT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,CT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const PT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,LT=`uniform sampler2D t2D;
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
}`,NT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,IT=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,UT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FT=`#include <common>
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
}`,OT=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,kT=`#define DISTANCE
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
}`,BT=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,zT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,HT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,GT=`uniform float scale;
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
}`,VT=`uniform vec3 diffuse;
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
}`,WT=`#include <common>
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
}`,XT=`uniform vec3 diffuse;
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
}`,qT=`#define LAMBERT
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
}`,YT=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,$T=`#define MATCAP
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
}`,KT=`#define MATCAP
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
}`,ZT=`#define NORMAL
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
}`,JT=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,QT=`#define PHONG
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
}`,jT=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,eA=`#define STANDARD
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
}`,tA=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,nA=`#define TOON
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
}`,iA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,rA=`uniform float size;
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
}`,sA=`uniform vec3 diffuse;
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
}`,oA=`#include <common>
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
}`,aA=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,lA=`uniform float rotation;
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
}`,uA=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:LE,alphahash_pars_fragment:NE,alphamap_fragment:IE,alphamap_pars_fragment:DE,alphatest_fragment:UE,alphatest_pars_fragment:FE,aomap_fragment:OE,aomap_pars_fragment:kE,batching_pars_vertex:BE,batching_vertex:zE,begin_vertex:HE,beginnormal_vertex:GE,bsdfs:VE,iridescence_fragment:WE,bumpmap_pars_fragment:XE,clipping_planes_fragment:qE,clipping_planes_pars_fragment:YE,clipping_planes_pars_vertex:$E,clipping_planes_vertex:KE,color_fragment:ZE,color_pars_fragment:JE,color_pars_vertex:QE,color_vertex:jE,common:ew,defaultnormal_vertex:tw,displacementmap_pars_vertex:nw,displacementmap_vertex:iw,emissivemap_fragment:rw,emissivemap_pars_fragment:sw,colorspace_fragment:ow,colorspace_pars_fragment:aw,envmap_fragment:lw,envmap_common_pars_fragment:uw,envmap_pars_fragment:cw,envmap_pars_vertex:fw,envmap_physical_pars_fragment:Mw,envmap_vertex:hw,fog_vertex:dw,fog_pars_vertex:pw,fog_fragment:mw,fog_pars_fragment:gw,gradientmap_pars_fragment:vw,lightmap_pars_fragment:_w,lights_lambert_fragment:xw,lights_lambert_pars_fragment:yw,lights_pars_begin:Sw,lights_toon_fragment:Ew,lights_toon_pars_fragment:ww,lights_phong_fragment:Tw,lights_phong_pars_fragment:Aw,lights_physical_fragment:bw,lights_physical_pars_fragment:Rw,lights_fragment_begin:Cw,lights_fragment_maps:Pw,lights_fragment_end:Lw,lightprobes_pars_fragment:Nw,logdepthbuf_fragment:Iw,logdepthbuf_pars_fragment:Dw,logdepthbuf_pars_vertex:Uw,logdepthbuf_vertex:Fw,map_fragment:Ow,map_pars_fragment:kw,map_particle_fragment:Bw,map_particle_pars_fragment:zw,metalnessmap_fragment:Hw,metalnessmap_pars_fragment:Gw,morphinstance_vertex:Vw,morphcolor_vertex:Ww,morphnormal_vertex:Xw,morphtarget_pars_vertex:qw,morphtarget_vertex:Yw,normal_fragment_begin:$w,normal_fragment_maps:Kw,normal_pars_fragment:Zw,normal_pars_vertex:Jw,normal_vertex:Qw,normalmap_pars_fragment:jw,clearcoat_normal_fragment_begin:eT,clearcoat_normal_fragment_maps:tT,clearcoat_pars_fragment:nT,iridescence_pars_fragment:iT,opaque_fragment:rT,packing:sT,premultiplied_alpha_fragment:oT,project_vertex:aT,dithering_fragment:lT,dithering_pars_fragment:uT,roughnessmap_fragment:cT,roughnessmap_pars_fragment:fT,shadowmap_pars_fragment:hT,shadowmap_pars_vertex:dT,shadowmap_vertex:pT,shadowmask_pars_fragment:mT,skinbase_vertex:gT,skinning_pars_vertex:vT,skinning_vertex:_T,skinnormal_vertex:xT,specularmap_fragment:yT,specularmap_pars_fragment:ST,tonemapping_fragment:MT,tonemapping_pars_fragment:ET,transmission_fragment:wT,transmission_pars_fragment:TT,uv_pars_fragment:AT,uv_pars_vertex:bT,uv_vertex:RT,worldpos_vertex:CT,background_vert:PT,background_frag:LT,backgroundCube_vert:NT,backgroundCube_frag:IT,cube_vert:DT,cube_frag:UT,depth_vert:FT,depth_frag:OT,distance_vert:kT,distance_frag:BT,equirect_vert:zT,equirect_frag:HT,linedashed_vert:GT,linedashed_frag:VT,meshbasic_vert:WT,meshbasic_frag:XT,meshlambert_vert:qT,meshlambert_frag:YT,meshmatcap_vert:$T,meshmatcap_frag:KT,meshnormal_vert:ZT,meshnormal_frag:JT,meshphong_vert:QT,meshphong_frag:jT,meshphysical_vert:eA,meshphysical_frag:tA,meshtoon_vert:nA,meshtoon_frag:iA,points_vert:rA,points_frag:sA,shadow_vert:oA,shadow_frag:aA,sprite_vert:lA,sprite_frag:uA},Pe={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Ui={basic:{uniforms:Mn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:Mn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:Mn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:Mn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:Mn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Ve(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:Mn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:Mn([Pe.points,Pe.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:Mn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:Mn([Pe.common,Pe.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:Mn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:Mn([Pe.sprite,Pe.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:Mn([Pe.common,Pe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:Mn([Pe.lights,Pe.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Ui.physical={uniforms:Mn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};const Wl={r:0,b:0,g:0},cA=new xt,kx=new Ke;kx.set(-1,0,0,0,1,0,0,0,1);function fA(n,e,t,i,r,s){const o=new Ve(0);let a=r===!0?0:1,l,u,c=null,d=0,h=null;function p(m){let y=m.isScene===!0?m.background:null;if(y&&y.isTexture){const v=m.backgroundBlurriness>0;y=e.get(y,v)}return y}function x(m){let y=!1;const v=p(m);v===null?g(o,a):v&&v.isColor&&(g(v,1),y=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(m,y){const v=p(y);v&&v.isCubeTexture?(u===void 0&&(u=new Rt(new wi(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:Mo(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=v,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(cA.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(kx),u.material.toneMapped=ut.getTransfer(v.colorSpace)!==mt,(c!==v||d!==v.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,c=v,d=v.version,h=n.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Rt(new yo(2,2),new On({name:"BackgroundMaterial",uniforms:Mo(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ut.getTransfer(v.colorSpace)!==mt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(c!==v||d!==v.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,c=v,d=v.version,h=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,y){m.getRGB(Wl,Nx(n)),t.buffers.color.setClear(Wl.r,Wl.g,Wl.b,y,s)}function f(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(m,y=1){o.set(m),a=y,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(m){a=m,g(o,a)},render:x,addToRenderList:M,dispose:f}}function hA(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(T,C,F,I,G){let K=!1;const H=d(T,I,F,C);s!==H&&(s=H,u(s.object)),K=p(T,I,F,G),K&&x(T,I,F,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,v(T,C,F,I),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function u(T){return n.bindVertexArray(T)}function c(T){return n.deleteVertexArray(T)}function d(T,C,F,I){const G=I.wireframe===!0;let K=i[C.id];K===void 0&&(K={},i[C.id]=K);const H=T.isInstancedMesh===!0?T.id:0;let V=K[H];V===void 0&&(V={},K[H]=V);let L=V[F.id];L===void 0&&(L={},V[F.id]=L);let B=L[G];return B===void 0&&(B=h(l()),L[G]=B),B}function h(T){const C=[],F=[],I=[];for(let G=0;G<t;G++)C[G]=0,F[G]=0,I[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:F,attributeDivisors:I,object:T,attributes:{},index:null}}function p(T,C,F,I){const G=s.attributes,K=C.attributes;let H=0;const V=F.getAttributes();for(const L in V)if(V[L].location>=0){const X=G[L];let ne=K[L];if(ne===void 0&&(L==="instanceMatrix"&&T.instanceMatrix&&(ne=T.instanceMatrix),L==="instanceColor"&&T.instanceColor&&(ne=T.instanceColor)),X===void 0||X.attribute!==ne||ne&&X.data!==ne.data)return!0;H++}return s.attributesNum!==H||s.index!==I}function x(T,C,F,I){const G={},K=C.attributes;let H=0;const V=F.getAttributes();for(const L in V)if(V[L].location>=0){let X=K[L];X===void 0&&(L==="instanceMatrix"&&T.instanceMatrix&&(X=T.instanceMatrix),L==="instanceColor"&&T.instanceColor&&(X=T.instanceColor));const ne={};ne.attribute=X,X&&X.data&&(ne.data=X.data),G[L]=ne,H++}s.attributes=G,s.attributesNum=H,s.index=I}function M(){const T=s.newAttributes;for(let C=0,F=T.length;C<F;C++)T[C]=0}function g(T){f(T,0)}function f(T,C){const F=s.newAttributes,I=s.enabledAttributes,G=s.attributeDivisors;F[T]=1,I[T]===0&&(n.enableVertexAttribArray(T),I[T]=1),G[T]!==C&&(n.vertexAttribDivisor(T,C),G[T]=C)}function m(){const T=s.newAttributes,C=s.enabledAttributes;for(let F=0,I=C.length;F<I;F++)C[F]!==T[F]&&(n.disableVertexAttribArray(F),C[F]=0)}function y(T,C,F,I,G,K,H){H===!0?n.vertexAttribIPointer(T,C,F,G,K):n.vertexAttribPointer(T,C,F,I,G,K)}function v(T,C,F,I){M();const G=I.attributes,K=F.getAttributes(),H=C.defaultAttributeValues;for(const V in K){const L=K[V];if(L.location>=0){let B=G[V];if(B===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(B=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(B=T.instanceColor)),B!==void 0){const X=B.normalized,ne=B.itemSize,de=e.get(B);if(de===void 0)continue;const W=de.buffer,ce=de.type,ge=de.bytesPerElement,re=ce===n.INT||ce===n.UNSIGNED_INT||B.gpuType===wp;if(B.isInterleavedBufferAttribute){const ae=B.data,Ne=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,je=B.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Oe=0;Oe<L.locationSize;Oe++)f(L.location+Oe,ae.meshPerAttribute);T.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Oe=0;Oe<L.locationSize;Oe++)g(L.location+Oe);n.bindBuffer(n.ARRAY_BUFFER,W);for(let Oe=0;Oe<L.locationSize;Oe++)y(L.location+Oe,ne/L.locationSize,ce,X,Ne*ge,(je+ne/L.locationSize*Oe)*ge,re)}else{if(B.isInstancedBufferAttribute){for(let ae=0;ae<L.locationSize;ae++)f(L.location+ae,B.meshPerAttribute);T.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ae=0;ae<L.locationSize;ae++)g(L.location+ae);n.bindBuffer(n.ARRAY_BUFFER,W);for(let ae=0;ae<L.locationSize;ae++)y(L.location+ae,ne/L.locationSize,ce,X,ne*ge,ne/L.locationSize*ae*ge,re)}}else if(H!==void 0){const X=H[V];if(X!==void 0)switch(X.length){case 2:n.vertexAttrib2fv(L.location,X);break;case 3:n.vertexAttrib3fv(L.location,X);break;case 4:n.vertexAttrib4fv(L.location,X);break;default:n.vertexAttrib1fv(L.location,X)}}}}m()}function w(){N();for(const T in i){const C=i[T];for(const F in C){const I=C[F];for(const G in I){const K=I[G];for(const H in K)c(K[H].object),delete K[H];delete I[G]}}delete i[T]}}function E(T){if(i[T.id]===void 0)return;const C=i[T.id];for(const F in C){const I=C[F];for(const G in I){const K=I[G];for(const H in K)c(K[H].object),delete K[H];delete I[G]}}delete i[T.id]}function _(T){for(const C in i){const F=i[C];for(const I in F){const G=F[I];if(G[T.id]===void 0)continue;const K=G[T.id];for(const H in K)c(K[H].object),delete K[H];delete G[T.id]}}}function S(T){for(const C in i){const F=i[C],I=T.isInstancedMesh===!0?T.id:0,G=F[I];if(G!==void 0){for(const K in G){const H=G[K];for(const V in H)c(H[V].object),delete H[V];delete G[K]}delete F[I],Object.keys(F).length===0&&delete i[C]}}}function N(){R(),o=!0,s!==r&&(s=r,u(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:N,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:g,disableUnusedAttributes:m}}function dA(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let h=0;for(let p=0;p<c;p++)h+=u[p];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function pA(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==Oi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const S=_===Rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==$n&&_!==Mi&&!S&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&($e("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:m,maxVaryings:y,maxFragmentUniforms:v,maxSamples:w,samples:E}}function mA(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Sr,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const p=d.length!==0||h||i!==0||r;return r=h,i=d.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=c(d,h,0)},this.setState=function(d,h,p){const x=d.clippingPlanes,M=d.clipIntersection,g=d.clipShadows,f=n.get(d);if(!r||x===null||x.length===0||s&&!g)s?c(null):u();else{const m=s?0:i,y=m*4;let v=f.clippingState||null;l.value=v,v=c(x,h,y,p);for(let w=0;w!==y;++w)v[w]=t[w];f.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=m}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(d,h,p,x){const M=d!==null?d.length:0;let g=null;if(M!==0){if(g=l.value,x!==!0||g===null){const f=p+M*4,m=h.matrixWorldInverse;a.getNormalMatrix(m),(g===null||g.length<f)&&(g=new Float32Array(f));for(let y=0,v=p;y!==M;++y,v+=4)o.copy(d[y]).applyMatrix4(m,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}class Gp extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Sx(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new wi(5,5,5),s=new On({name:"CubemapFromEquirect",uniforms:Mo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:hs});s.uniforms.tEquirect.value=t;const o=new Rt(r,s),a=t.minFilter;return t.minFilter===Rr&&(t.minFilter=Fn),new xd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Z0=256,gA=3,vA=20,Bx=256,zx=16,_A=3,xA=new O,yA=new Ve;class Ya{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new xd(1,10,null),this._boxMesh=new Rt(new wi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=xA}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,x=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(yA));const g=new xd(i,r,c);return g.position.copy(a),g.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=x,e.background=M,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=j0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Q0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Z0,c1(e))}_fromTexture(e,t){e.mapping===mo||e.mapping===Oa?this._setSize(e.image.length===0?Z0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=J0(e,!1,!1),i=Math.log2(e)-gA;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=J0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===mo||e.mapping===Oa?(this._cubemapMaterial===null&&(this._cubemapMaterial=j0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Q0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=SA(),this._integrationMaterial=MA());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/zx);for(let o=0;o<=i;o++){const a=Ya.lodToRoughness(o,i);if(o>i-_A)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(Bx*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=EA());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function J0(n,e,t){return new Gp(n,{minFilter:Rr,generateMipmaps:e,type:Rn,colorSpace:qu,depthBuffer:t})}function tl(n,e,t){return new On({name:n,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:bn,blending:hs,depthTest:!1,depthWrite:!1})}function SA(){return tl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bx}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function MA(){return tl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zx}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function EA(){return tl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vA}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Q0(){return tl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function j0(){return tl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function wA(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,p=!1){return h==null?null:p?o(h):s(h)}function s(h){if(h&&h.isTexture){const p=h.mapping;if(p===qc||p===Yc)if(e.has(h)){const x=e.get(h).texture;return a(x,h.mapping)}else{const x=h.image;if(x&&x.height>0){const M=new Gp(x.height);return M.fromEquirectangularTexture(n,h),e.set(h,M),h.addEventListener("dispose",u),a(M.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const p=h.mapping,x=p===qc||p===Yc,M=p===mo||p===Oa;if(x||M){let g=t.get(h);const f=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return i===null&&(i=new Ya(n)),g=x?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{const m=h.image;return x&&m&&m.height>0||M&&m&&l(m)?(i===null&&(i=new Ya(n)),g=x?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",c),g.texture):null}}}return h}function a(h,p){return p===qc?h.mapping=mo:p===Yc&&(h.mapping=Oa),h}function l(h){let p=0;const x=6;for(let M=0;M<x;M++)h[M]!==void 0&&p++;return p===x}function u(h){const p=h.target;p.removeEventListener("dispose",u);const x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function c(h){const p=h.target;p.removeEventListener("dispose",c);const x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function TA(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&vu("WebGLRenderer: "+i+" extension not supported."),r}}}function AA(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(x=>delete r[x]);function a(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(const g in x.attributes)e.remove(x.attributes[g]);x.removeEventListener("dispose",a),delete r[x.id],o.unregister(x);const M=s.get(x);M&&(e.remove(M),s.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function u(x,M){return r[M.id]!==void 0||(M.addEventListener("dispose",a),r[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function c(x){const M=x.attributes;for(const g in M)e.update(M[g],n.ARRAY_BUFFER)}function d(x){const M=x.index,g=x.attributes.position;let f=0;if(g===void 0)return;const m=M!==null?M.array.length:g.array.length/3-1,y=g.count>=65535?xx:_x,v=new y(Math.ceil(m/3)*6,1),w=v.array;if(M!==null){const _=M.array;f=M.version;for(let S=0,N=0;S<m;S+=3){const R=_[S+0],T=_[S+1],C=_[S+2];w[N++]=R,w[N++]=T,w[N++]=T,w[N++]=C,w[N++]=C,w[N++]=R}}else{f=g.version;for(let _=0,S=0;_<m;_+=3){const N=_+0,R=_+1,T=_+2;w[S++]=N,w[S++]=R,w[S++]=R,w[S++]=T,w[S++]=T,w[S++]=N}}v.version=f;const E=s.get(x);E&&e.remove(E),s.set(x,v)}function h(x){const M=s.get(x);if(M){const g=x.index;g!==null&&M.version<g.version&&d(x)}else d(x);return s.get(x)}function p(){for(const x in r){const M=r[x].deref();M!==void 0&&l(M)}}return{get:u,update:c,getWireframeAttribute:h,dispose:p}}function bA(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,h){n.drawElements(i,h,s,d*o),t.update(h,i,1)}function u(d,h,p){p!==0&&(n.drawElementsInstanced(i,h,s,d*o,p),t.update(h,i,p))}function c(d,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,d,0,p);let M=0;for(let g=0;g<p;g++)M+=h[g];t.update(M,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function RA(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:ht("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function CA(n,e,t){const i=new WeakMap,r=new Nt;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=c!==void 0?c.length:0;let h=i.get(a);if(h===void 0||h.count!==d){let R=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",R)};var p=R;h!==void 0&&h.texture.dispose();const x=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let v=0;x===!0&&(v=1),M===!0&&(v=2),g===!0&&(v=3);let w=a.attributes.position.count*v,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const _=new Float32Array(w*E*4*d),S=new mx(_,w,E,d);S.type=Mi,S.needsUpdate=!0;const N=v*4;for(let T=0;T<d;T++){const C=f[T],F=m[T],I=y[T],G=w*E*4*T;for(let K=0;K<C.count;K++){const H=K*N;x===!0&&(r.fromBufferAttribute(C,K),_[G+H+0]=r.x,_[G+H+1]=r.y,_[G+H+2]=r.z,_[G+H+3]=0),M===!0&&(r.fromBufferAttribute(F,K),_[G+H+4]=r.x,_[G+H+5]=r.y,_[G+H+6]=r.z,_[G+H+7]=0),g===!0&&(r.fromBufferAttribute(I,K),_[G+H+8]=r.x,_[G+H+9]=r.y,_[G+H+10]=r.z,_[G+H+11]=I.itemSize===4?r.w:1)}}h={count:d,texture:S,size:new fe(w,E)},i.set(a,h),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let x=0;for(let g=0;g<u.length;g++)x+=u[g];const M=a.morphTargetsRelative?1:1-x;l.getUniforms().setValue(n,"morphTargetBaseInfluence",M),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function PA(n,e,t,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,d=u.geometry,h=e.get(u,d);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return h}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}const LA={[_p]:"LINEAR_TONE_MAPPING",[xp]:"REINHARD_TONE_MAPPING",[yp]:"CINEON_TONE_MAPPING",[mc]:"ACES_FILMIC_TONE_MAPPING",[Mp]:"AGX_TONE_MAPPING",[Ep]:"NEUTRAL_TONE_MAPPING",[Sp]:"CUSTOM_TONE_MAPPING"};function NA(n,e,t,i,r,s){const o=new Cn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new Zt;c.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new nt([0,2,0,0,2,0],2));const d=new Ix({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Rt(c,d),p=new Hp(-1,1,1,-1,0,1);let x=null,M=null,g=!1,f,m=null,y=[],v=!1;this.setSize=function(w,E){o.setSize(w,E),a!==null&&a.setSize(w,E),l!==null&&l.setSize(w,E);for(let _=0;_<y.length;_++){const S=y[_];S.setSize&&S.setSize(w,E)}},this.setEffects=function(w){y=w,v=y.length>0&&y[0].isRenderPass===!0;const E=o.width,_=o.height;y.length>0&&a===null&&(a=new Cn(E,_,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(E,_,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&y.some(N=>N.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&u===null&&(u=new _o(E,_),s===!0&&(u.format=Cr,u.type=go)),o.dispose(),o.depthTexture=S?u:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let N=0;N<y.length;N++){const R=y[N];R.setSize&&R.setSize(E,_),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(u)}},this.begin=function(w,E){if(g||w.toneMapping===rr&&y.length===0)return!1;if(m=E,E!==null){const _=E.width,S=E.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return v===!1&&w.setRenderTarget(o),f=w.toneMapping,w.toneMapping=rr,!0},this.hasRenderPass=function(){return v},this.end=function(w,E){w.toneMapping=f,g=!0;let _=o,S=a;for(let N=0;N<y.length;N++){const R=y[N];R.enabled!==!1&&(R.render(w,S,_,E),R.needsSwap!==!1&&(_=S,S=S===a?l:a))}if(x!==w.outputColorSpace||M!==w.toneMapping){x=w.outputColorSpace,M=w.toneMapping,d.defines={},ut.getTransfer(x)===mt&&(d.defines.SRGB_TRANSFER="");const N=LA[M];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(m),w.render(h,p),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}const Hx=new vn,Gx=new _o(1,1),Vx=new Mx(1),Wx=new mx,Xx=new _1,qx=new Sx,eg=[],tg=[],ng=new Float32Array(16),ig=new Float32Array(9),rg=new Float32Array(4);function Po(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=eg[r];if(s===void 0&&(s=new Float32Array(r),eg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function $t(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function _c(n,e){let t=tg[e];t===void 0&&(t=new Int32Array(e),tg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function IA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function DA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2fv(this.addr,e),Kt(t,e)}}function UA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;n.uniform3fv(this.addr,e),Kt(t,e)}}function FA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4fv(this.addr,e),Kt(t,e)}}function OA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,i))return;rg.set(i),n.uniformMatrix2fv(this.addr,!1,rg),Kt(t,i)}}function kA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,i))return;ig.set(i),n.uniformMatrix3fv(this.addr,!1,ig),Kt(t,i)}}function BA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,i))return;ng.set(i),n.uniformMatrix4fv(this.addr,!1,ng),Kt(t,i)}}function zA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function HA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2iv(this.addr,e),Kt(t,e)}}function GA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3iv(this.addr,e),Kt(t,e)}}function VA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4iv(this.addr,e),Kt(t,e)}}function WA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function XA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2uiv(this.addr,e),Kt(t,e)}}function qA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3uiv(this.addr,e),Kt(t,e)}}function YA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4uiv(this.addr,e),Kt(t,e)}}function xc(n){return n.version===0&&(n.compareFunction=dx,n.needsUpdate=!0),n}function $A(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=xc(Gx):s=Hx,t.setTexture2D(e||s,r)}function KA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Xx,r)}function ZA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=xc(Vx):s=qx,t.setTextureCube(e||s,r)}function JA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Wx,r)}function QA(n){switch(n){case 5126:return IA;case 35664:return DA;case 35665:return UA;case 35666:return FA;case 35674:return OA;case 35675:return kA;case 35676:return BA;case 5124:case 35670:return zA;case 35667:case 35671:return HA;case 35668:case 35672:return GA;case 35669:case 35673:return VA;case 5125:return WA;case 36294:return XA;case 36295:return qA;case 36296:return YA;case 35678:case 36198:case 36298:case 36306:case 35682:return $A;case 35679:case 36299:case 36307:return KA;case 35680:case 36300:case 36308:case 36293:return ZA;case 36289:case 36303:case 36311:case 36292:return JA}}function jA(n,e){n.uniform1fv(this.addr,e)}function eb(n,e){const t=Po(e,this.size,2);n.uniform2fv(this.addr,t)}function tb(n,e){const t=Po(e,this.size,3);n.uniform3fv(this.addr,t)}function nb(n,e){const t=Po(e,this.size,4);n.uniform4fv(this.addr,t)}function ib(n,e){const t=Po(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function rb(n,e){const t=Po(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function sb(n,e){const t=Po(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ob(n,e){n.uniform1iv(this.addr,e)}function ab(n,e){n.uniform2iv(this.addr,e)}function lb(n,e){n.uniform3iv(this.addr,e)}function ub(n,e){n.uniform4iv(this.addr,e)}function cb(n,e){n.uniform1uiv(this.addr,e)}function fb(n,e){n.uniform2uiv(this.addr,e)}function hb(n,e){n.uniform3uiv(this.addr,e)}function db(n,e){n.uniform4uiv(this.addr,e)}function pb(n,e,t){const i=this.cache,r=e.length,s=_c(t,r);$t(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=xc(Gx):o=Hx;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function mb(n,e,t){const i=this.cache,r=e.length,s=_c(t,r);$t(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Xx,s[o])}function gb(n,e,t){const i=this.cache,r=e.length,s=_c(t,r);$t(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=xc(Vx):o=qx;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function vb(n,e,t){const i=this.cache,r=e.length,s=_c(t,r);$t(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Wx,s[o])}function _b(n){switch(n){case 5126:return jA;case 35664:return eb;case 35665:return tb;case 35666:return nb;case 35674:return ib;case 35675:return rb;case 35676:return sb;case 5124:case 35670:return ob;case 35667:case 35671:return ab;case 35668:case 35672:return lb;case 35669:case 35673:return ub;case 5125:return cb;case 36294:return fb;case 36295:return hb;case 36296:return db;case 35678:case 36198:case 36298:case 36306:case 35682:return pb;case 35679:case 36299:case 36307:return mb;case 35680:case 36300:case 36308:case 36293:return gb;case 36289:case 36303:case 36311:case 36292:return vb}}class xb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=QA(t.type)}}class yb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_b(t.type)}}class Sb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Ef=/(\w+)(\])?(\[|\.)?/g;function sg(n,e){n.seq.push(e),n.map[e.id]=e}function Mb(n,e,t){const i=n.name,r=i.length;for(Ef.lastIndex=0;;){const s=Ef.exec(i),o=Ef.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){sg(t,u===void 0?new xb(a,n,e):new yb(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Sb(a),sg(t,d)),t=d}}}class _u{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Mb(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function og(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Eb=37297;let wb=0;function Tb(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const ag=new Ke;function Ab(n){ut._getMatrix(ag,ut.workingColorSpace,n);const e=`mat3( ${ag.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case Yu:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function lg(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Tb(n.getShaderSource(e),a)}else return s}function bb(n,e){const t=Ab(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Rb={[_p]:"Linear",[xp]:"Reinhard",[yp]:"Cineon",[mc]:"ACESFilmic",[Mp]:"AgX",[Ep]:"Neutral",[Sp]:"Custom"};function Cb(n,e){const t=Rb[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Xl=new O;function Pb(){ut.getLuminanceCoefficients(Xl);const n=Xl.x.toFixed(4),e=Xl.y.toFixed(4),t=Xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(na).join(`
`)}function Nb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ib(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function na(n){return n!==""}function ug(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function cg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Db=/^[ \t]*#include +<([\w\d./]+)>/gm;function yd(n){return n.replace(Db,Ub)}function Ub(n,e){const t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return yd(t)}const Fb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fg(n){return n.replace(Fb,Ob)}function Ob(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function hg(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const kb={[hu]:"SHADOWMAP_TYPE_PCF",[ea]:"SHADOWMAP_TYPE_VSM"};function Bb(n){return kb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const zb={[Oa]:"ENVMAP_MODE_REFRACTION"};function Hb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":zb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Gb={[pc]:"ENVMAP_BLENDING_MULTIPLY",[YM]:"ENVMAP_BLENDING_MIX",[$M]:"ENVMAP_BLENDING_ADD"};function Vb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Gb[n.combine]||"ENVMAP_BLENDING_NONE"}function Wb(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Bb(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Hb(t),d=Vb(t),h=Lb(t),p=Nb(s),x=r.createProgram();let M,g,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(na).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(na).join(`
`),g.length>0&&(g+=`
`)):(M=[hg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(na).join(`
`),g=[hg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rr?"#define TONE_MAPPING":"",t.toneMapping!==rr?tt.tonemapping_pars_fragment:"",t.toneMapping!==rr?Cb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,bb("linearToOutputTexel",t.outputColorSpace),Pb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(na).join(`
`)),o=yd(o),o=ug(o,t),o=cg(o,t),a=yd(a),a=ug(a,t),a=cg(a,t),o=fg(o),a=fg(a),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",t.glslVersion===m0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===m0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const m=f+M+o,y=f+g+a,v=og(r,r.VERTEX_SHADER,m),w=og(r,r.FRAGMENT_SHADER,y);r.attachShader(x,v),r.attachShader(x,w),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function E(R){if(n.debug.checkShaderErrors){const T=r.getProgramInfoLog(x)||"",C=r.getShaderInfoLog(v)||"",F=r.getShaderInfoLog(w)||"",I=T.trim(),G=C.trim(),K=F.trim();let H=!0,V=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,v,w);else{const L=lg(r,v,"vertex"),B=lg(r,w,"fragment");ht("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+L+`
`+B)}else I!==""?$e("WebGLProgram: Program Info Log:",I):(G===""||K==="")&&(V=!1);V&&(R.diagnostics={runnable:H,programLog:I,vertexShader:{log:G,prefix:M},fragmentShader:{log:K,prefix:g}})}r.deleteShader(v),r.deleteShader(w),_=new _u(r,x),S=Ib(r,x)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(x,Eb)),N},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wb++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=v,this.fragmentShader=w,this}let Xb=0;class qb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Yb(e),t.set(e,i)),i}}class Yb{constructor(e){this.id=Xb++,this.code=e,this.usedTimes=0}}function $b(n){return n===ys||n===Wu||n===Xu}function Kb(n,e,t,i,r,s){const o=new gx,a=new qb,l=new Set,u=[],c=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,S,N,R,T,C){const F=R.fog,I=T.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=e.get(_.envMap||G,K),V=h[_.type];let L=i.precision;_.precision!==null&&(L=i.getMaxPrecision(_.precision),L!==_.precision&&$e("WebGLProgram.getParameters:",_.precision,"not supported, using",L,"instead."));const B=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,X=B!==void 0?B.length:0;let ne=0;I.morphAttributes.position!==void 0&&(ne=1),I.morphAttributes.normal!==void 0&&(ne=2),I.morphAttributes.color!==void 0&&(ne=3);let de,W,ce,ge;if(V){const _e=Ui[V];de=_e.vertexShader,W=_e.fragmentShader}else{de=_.vertexShader,W=_.fragmentShader;const _e=a.getVertexShaderStage(_),et=a.getFragmentShaderStage(_);a.update(_,_e,et),ce=_e.id,ge=et.id}const re=n.getRenderTarget(),ae=n.state.buffers.depth.getReversed(),Ne=T.isInstancedMesh===!0,je=T.isBatchedMesh===!0,Oe=!!_.map,Xe=!!_.matcap,Ge=!!H,oe=Ge&&H.isPMREMTexture===!0,Se=!!_.aoMap,Me=!!_.lightMap,pe=!!_.bumpMap&&_.wireframe===!1,Te=!!_.normalMap,qe=!!_.displacementMap,ze=!!_.emissiveMap,Je=!!_.metalnessMap,Qe=!!_.roughnessMap,ot=_.anisotropy>0,z=_.clearcoat>0,Ct=_.diffuseRoughness>0,Ye=_.dispersion>0,pt=_.retroreflectivity>0,Ae=_.iridescence>0,gt=_.sheen>0,Ie=_.transmission>0,We=ot&&!!_.anisotropyMap,P=z&&!!_.clearcoatMap,A=z&&!!_.clearcoatNormalMap,Y=z&&!!_.clearcoatRoughnessMap,ue=Ct&&!!_.diffuseRoughnessMap,se=Ae&&!!_.iridescenceMap,ye=Ae&&!!_.iridescenceThicknessMap,Ee=gt&&!!_.sheenColorMap,ee=gt&&!!_.sheenRoughnessMap,ie=!!_.specularMap,ve=!!_.specularColorMap,D=!!_.specularIntensityMap,te=Ie&&!!_.transmissionMap,j=Ie&&!!_.thicknessMap,we=!!_.gradientMap,xe=!!_.alphaMap,U=_.alphaTest>0,J=!!_.alphaHash,le=!!_.extensions;let q=rr;_.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(q=n.toneMapping);const he=oe?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ue={shaderID:V,shaderType:_.type,shaderName:_.name,vertexShader:de,fragmentShader:W,defines:_.defines,customVertexShaderID:ce,customFragmentShaderID:ge,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:L,batching:je,batchingColor:je&&T._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&T.instanceColor!==null,instancingMorph:Ne&&T.morphTexture!==null,outputColorSpace:re===null?n.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Oe,matcap:Xe,envMap:Ge,envMapMode:Ge&&H.mapping,envMapPMREM:oe,envMapMaxLod:oe?he.length-1:null,envMapSize:oe?he[0].width:null,aoMap:Se,lightMap:Me,bumpMap:pe,normalMap:Te,displacementMap:qe,emissiveMap:ze,normalMapObjectSpace:Te&&_.normalMapType===JM,normalMapTangentSpace:Te&&_.normalMapType===vo,packedNormalMap:Te&&_.normalMapType===vo&&$b(_.normalMap.format),metalnessMap:Je,roughnessMap:Qe,anisotropy:ot,anisotropyMap:We,clearcoat:z,clearcoatMap:P,clearcoatNormalMap:A,clearcoatRoughnessMap:Y,diffuseRoughness:Ct,diffuseRoughnessMap:ue,dispersion:Ye,retroreflection:pt,iridescence:Ae,iridescenceMap:se,iridescenceThicknessMap:ye,sheen:gt,sheenColorMap:Ee,sheenRoughnessMap:ee,specularMap:ie,specularColorMap:ve,specularIntensityMap:D,transmission:Ie,transmissionMap:te,thicknessMap:j,gradientMap:we,opaque:_.transparent===!1&&_.blending===pa&&_.alphaToCoverage===!1,alphaMap:xe,alphaTest:U,alphaHash:J,combine:_.combine,mapUv:Oe&&p(_.map.channel),aoMapUv:Se&&p(_.aoMap.channel),lightMapUv:Me&&p(_.lightMap.channel),bumpMapUv:pe&&p(_.bumpMap.channel),normalMapUv:Te&&p(_.normalMap.channel),displacementMapUv:qe&&p(_.displacementMap.channel),emissiveMapUv:ze&&p(_.emissiveMap.channel),metalnessMapUv:Je&&p(_.metalnessMap.channel),roughnessMapUv:Qe&&p(_.roughnessMap.channel),anisotropyMapUv:We&&p(_.anisotropyMap.channel),clearcoatMapUv:P&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:se&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:ee&&p(_.sheenRoughnessMap.channel),specularMapUv:ie&&p(_.specularMap.channel),specularColorMapUv:ve&&p(_.specularColorMap.channel),specularIntensityMapUv:D&&p(_.specularIntensityMap.channel),transmissionMapUv:te&&p(_.transmissionMap.channel),thicknessMapUv:j&&p(_.thicknessMap.channel),alphaMapUv:xe&&p(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Te||ot),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!I.attributes.uv&&(Oe||xe),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&Te===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ae,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:ne,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:C.filter(_e=>_e.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:q,decodeVideoTexture:Oe&&_.map.isVideoTexture===!0&&ut.getTransfer(_.map.colorSpace)===mt,decodeVideoTextureEmissive:ze&&_.emissiveMap.isVideoTexture===!0&&ut.getTransfer(_.emissiveMap.colorSpace)===mt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Yn,flipSided:_.side===bn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:le&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&_.extensions.multiDraw===!0||je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function M(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const N in _.defines)S.push(N),S.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(g(S,_),f(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function g(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function f(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function m(_){const S=h[_.type];let N;if(S){const R=Ui[S];N=qa.clone(R.uniforms)}else N=_.uniforms;return N}function y(_,S){let N=c.get(S);return N!==void 0?++N.usedTimes:(N=new Wb(n,S,_,r),u.push(N),c.set(S,N)),N}function v(_){if(--_.usedTimes===0){const S=u.indexOf(_);u[S]=u[u.length-1],u.pop(),c.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function E(){a.dispose()}return{getParameters:x,getProgramCacheKey:M,getUniforms:m,acquireProgram:y,releaseProgram:v,releaseShaderCache:w,programs:u,dispose:E}}function Zb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Jb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function dg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function pg(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function a(h,p,x,M,g,f){let m=n[e];return m===void 0?(m={id:h.id,object:h,geometry:p,material:x,materialVariant:o(h),groupOrder:M,renderOrder:h.renderOrder,z:g,group:f},n[e]=m):(m.id=h.id,m.object=h,m.geometry=p,m.material=x,m.materialVariant=o(h),m.groupOrder=M,m.renderOrder=h.renderOrder,m.z=g,m.group=f),e++,m}function l(h,p,x,M,g,f,m){m.reversedDepth===!0&&(g=-g);const y=a(h,p,x,M,g,f);x.transmission>0?i.push(y):x.transparent===!0?r.push(y):t.push(y)}function u(h,p,x,M,g,f){const m=a(h,p,x,M,g,f);x.transmission>0?i.unshift(m):x.transparent===!0?r.unshift(m):t.unshift(m)}function c(h,p){t.length>1&&t.sort(h||Jb),i.length>1&&i.sort(p||dg),r.length>1&&r.sort(p||dg)}function d(){for(let h=e,p=n.length;h<p;h++){const x=n[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:d,sort:c}}function Qb(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new pg,n.set(i,[o])):r>=s.length?(o=new pg,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function jb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Ve};break;case"SpotLight":t={position:new O,direction:new O,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function eR(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let tR=0;function nR(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function iR(n){const e=new jb,t=eR(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new O);const r=new O,s=new xt,o=new xt;function a(u){let c=0,d=0,h=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let p=0,x=0,M=0,g=0,f=0,m=0,y=0,v=0,w=0,E=0,_=0,S=0,N=0,R=0;u.sort(nR);for(let C=0,F=u.length;C<F;C++){const I=u[C],G=I.color,K=I.intensity,H=I.distance;let V=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ys?V=I.shadow.map.texture:V=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)c+=G.r*K,d+=G.g*K,h+=G.b*K;else if(I.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(I.sh.coefficients[L],K);R++}else if(I.isSunLight){const L=e.get(I);if(L.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const B=I.shadow,X=t.get(I);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[x]=X,i.sunShadowMap[x]=V;const ne=B.getViewportCount();for(let de=0;de<ne;de++)i.sunShadowMatrix[M+de]=B.getMatrix(de),i.sunShadowCascade[M+de]=B._cascadeData[de];M+=ne,x++}i.sun[p]=L,p++}else if(I.isDirectionalLight){const L=e.get(I);if(L.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const B=I.shadow,X=t.get(I);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,i.directionalShadow[g]=X,i.directionalShadowMap[g]=V,i.directionalShadowMatrix[g]=I.shadow.matrix,w++}i.directional[g]=L,g++}else if(I.isSpotLight){const L=e.get(I);L.position.setFromMatrixPosition(I.matrixWorld),L.color.copy(G).multiplyScalar(K),L.distance=H,L.coneCos=Math.cos(I.angle),L.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),L.decay=I.decay,i.spot[m]=L;const B=I.shadow;if(I.map&&(i.spotLightMap[S]=I.map,S++,B.updateMatrices(I),I.castShadow&&N++),i.spotLightMatrix[m]=B.matrix,I.castShadow){const X=t.get(I);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,i.spotShadow[m]=X,i.spotShadowMap[m]=V,_++}m++}else if(I.isRectAreaLight){const L=e.get(I);L.color.copy(G).multiplyScalar(K),L.halfWidth.set(I.width*.5,0,0),L.halfHeight.set(0,I.height*.5,0),i.rectArea[y]=L,y++}else if(I.isPointLight){const L=e.get(I);if(L.color.copy(I.color).multiplyScalar(I.intensity),L.distance=I.distance,L.decay=I.decay,I.castShadow){const B=I.shadow,X=t.get(I);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,X.shadowCameraNear=B.camera.near,X.shadowCameraFar=B.camera.far,i.pointShadow[f]=X,i.pointShadowMap[f]=V,i.pointShadowMatrix[f]=I.shadow.matrix,E++}i.point[f]=L,f++}else if(I.isHemisphereLight){const L=e.get(I);L.skyColor.copy(I.color).multiplyScalar(K),L.groundColor.copy(I.groundColor).multiplyScalar(K),i.hemi[v]=L,v++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=h;const T=i.hash;(T.sunLength!==p||T.directionalLength!==g||T.pointLength!==f||T.spotLength!==m||T.rectAreaLength!==y||T.hemiLength!==v||T.numSunShadows!==x||T.numDirectionalShadows!==w||T.numPointShadows!==E||T.numSpotShadows!==_||T.numSpotMaps!==S||T.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=g,i.spot.length=m,i.rectArea.length=y,i.point.length=f,i.hemi.length=v,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-N,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=R,T.sunLength=p,T.directionalLength=g,T.pointLength=f,T.spotLength=m,T.rectAreaLength=y,T.hemiLength=v,T.numSunShadows=x,T.numDirectionalShadows=w,T.numPointShadows=E,T.numSpotShadows=_,T.numSpotMaps=S,T.numLightProbes=R,i.version=tR++)}function l(u,c){let d=0,h=0,p=0,x=0,M=0,g=0;const f=c.matrixWorldInverse;for(let m=0,y=u.length;m<y;m++){const v=u[m];if(v.isSunLight){const w=i.sun[d];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(f),d++}else if(v.isDirectionalLight){const w=i.directional[h];w.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(f),h++}else if(v.isSpotLight){const w=i.spot[x];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(f),x++}else if(v.isRectAreaLight){const w=i.rectArea[M];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(f),o.identity(),s.copy(v.matrixWorld),s.premultiply(f),o.extractRotation(s),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),M++}else if(v.isPointLight){const w=i.point[p];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(f),p++}else if(v.isHemisphereLight){const w=i.hemi[g];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(f),g++}}}return{setup:a,setupView:l,state:i}}function mg(n){const e=new iR(n),t=[],i=[],r=[];function s(d){c.camera=d,t.length=0,i.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):t.push(d)}function a(d){i.push(d)}function l(){e.setup(t),r.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function u(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function rR(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new mg(n),e.set(r,[a])):s>=o.length?(a=new mg(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const sR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oR=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,aR=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],lR=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],gg=new xt,Yo=new O,wf=new O;function uR(n,e,t){let i=new Ha;const r=new fe,s=new fe,o=new Nt,a=new ME,l=new EE,u={},c=t.maxTextureSize,d={[zi]:bn,[bn]:zi,[Yn]:Yn},h=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:sR,fragmentShader:oR}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const x=new Zt;x.setAttribute("position",new bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Rt(x,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hu;let f=this.type;this.render=function(E,_,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===tx&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hu);const N=n.getRenderTarget(),R=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),C=n.state;C.setBlending(hs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const F=f!==this.type;F&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(G=>G.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,G=E.length;I<G;I++){const K=E[I],H=K.shadow;if(H===void 0){$e("WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const V=H.getFrameExtents();r.multiply(V),s.copy(H.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/V.x),r.x=s.x*V.x,H.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/V.y),r.y=s.y*V.y,H.mapSize.y=s.y));const L=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=L,H.map===null||F===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ea){if(K.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Cn(r.x,r.y,{format:ys,type:Rn,minFilter:Fn,magFilter:Fn,generateMipmaps:!1}),H.map.texture.name=K.name+".shadowMap",H.map.depthTexture=new _o(r.x,r.y,Mi),H.map.depthTexture.name=K.name+".shadowMapDepth",H.map.depthTexture.format=Hr,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=sn,H.map.depthTexture.magFilter=sn}else K.isPointLight?(H.map=new Gp(r.x),H.map.depthTexture=new Mx(r.x,Hi)):(H.map=new Cn(r.x,r.y),H.map.depthTexture=new _o(r.x,r.y,Hi)),H.map.depthTexture.name=K.name+".shadowMap",H.map.depthTexture.format=Hr,this.type===hu?(H.map.depthTexture.compareFunction=L?hx:fx,H.map.depthTexture.minFilter=Fn,H.map.depthTexture.magFilter=Fn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=sn,H.map.depthTexture.magFilter=sn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);const B=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();K.isPointLight!==!0&&H.updateMatrices(K,S);const X=H.camera.layers.mask&4294967294?H.camera.layers:S.layers;for(let ne=0;ne<B;ne++){const de=H.getCamera(ne);if(K.isPointLight){const W=H.camera,ce=H.matrix,ge=K.distance||W.far;ge!==W.far&&(W.far=ge,W.updateProjectionMatrix()),Yo.setFromMatrixPosition(K.matrixWorld),W.position.copy(Yo),wf.copy(W.position),wf.add(aR[ne]),W.up.copy(lR[ne]),W.lookAt(wf),W.updateMatrixWorld(),ce.makeTranslation(-Yo.x,-Yo.y,-Yo.z),gg.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),H._frustum.setFromProjectionMatrix(gg,W.coordinateSystem,W.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,ne),n.clear();else{ne===0&&(n.setRenderTarget(H.map),n.clear());const W=H.getViewport(ne);o.set(s.x*W.x,s.y*W.y,s.x*W.z,s.y*W.w),C.viewport(o)}i=H.getFrustum(ne),v(_,S,de,K,X,this.type)}H.isPointLightShadow!==!0&&this.type===ea&&m(H,S),H.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(N,R,T)};function m(E,_){const S=e.update(M);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Cn(r.x,r.y,{format:ys,type:Rn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(_,null,S,h,M,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(_,null,S,p,M,null)}function y(E,_,S,N){let R=null;const T=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)R=T;else if(R=S.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const C=R.uuid,F=_.uuid;let I=u[C];I===void 0&&(I={},u[C]=I);let G=I[F];G===void 0&&(G=R.clone(),I[F]=G,_.addEventListener("dispose",w)),R=G}if(R.visible=_.visible,R.wireframe=_.wireframe,N===ea?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:d[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const C=n.properties.get(R);C.light=S}return R}function v(E,_,S,N,R,T){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&T===ea)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const I=e.update(E),G=E.material;if(Array.isArray(G)){const K=I.groups;for(let H=0,V=K.length;H<V;H++){const L=K[H],B=G[L.materialIndex];if(B&&B.visible){const X=y(E,B,N,T);E.onBeforeShadow(n,E,_,S,I,X,L),n.renderBufferDirect(S,null,I,X,E,L),E.onAfterShadow(n,E,_,S,I,X,L)}}}else if(G.visible){const K=y(E,G,N,T);E.onBeforeShadow(n,E,_,S,I,K,null),n.renderBufferDirect(S,null,I,K,E,null),E.onAfterShadow(n,E,_,S,I,K,null)}}const F=E.children;for(let I=0,G=F.length;I<G;I++)v(F[I],_,S,N,R,T)}function w(E){E.target.removeEventListener("dispose",w);for(const S in u){const N=u[S],R=E.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function cR(n,e){function t(){let D=!1;const te=new Nt;let j=null;const we=new Nt(0,0,0,0);return{setMask:function(xe){j!==xe&&!D&&(n.colorMask(xe,xe,xe,xe),j=xe)},setLocked:function(xe){D=xe},setClear:function(xe,U,J,le,q){q===!0&&(xe*=le,U*=le,J*=le),te.set(xe,U,J,le),we.equals(te)===!1&&(n.clearColor(xe,U,J,le),we.copy(te))},reset:function(){D=!1,j=null,we.set(-1,0,0,0)}}}function i(){let D=!1,te=!1,j=null,we=null,xe=null;return{setReversed:function(U){if(te!==U){const J=e.get("EXT_clip_control");U?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT),te=U;const le=xe;xe=null,this.setClear(le)}},getReversed:function(){return te},setTest:function(U){U?ae(n.DEPTH_TEST):Ne(n.DEPTH_TEST)},setMask:function(U){j!==U&&!D&&(n.depthMask(U),j=U)},setFunc:function(U){if(te&&(U=l1[U]),we!==U){switch(U){case Ch:n.depthFunc(n.NEVER);break;case Ph:n.depthFunc(n.ALWAYS);break;case Lh:n.depthFunc(n.LESS);break;case Fa:n.depthFunc(n.LEQUAL);break;case Nh:n.depthFunc(n.EQUAL);break;case Ih:n.depthFunc(n.GEQUAL);break;case Dh:n.depthFunc(n.GREATER);break;case Uh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}we=U}},setLocked:function(U){D=U},setClear:function(U){xe!==U&&(xe=U,te&&(U=1-U),n.clearDepth(U))},reset:function(){D=!1,j=null,we=null,xe=null,te=!1}}}function r(){let D=!1,te=null,j=null,we=null,xe=null,U=null,J=null,le=null,q=null;return{setTest:function(he){D||(he?ae(n.STENCIL_TEST):Ne(n.STENCIL_TEST))},setMask:function(he){te!==he&&!D&&(n.stencilMask(he),te=he)},setFunc:function(he,Ue,_e){(j!==he||we!==Ue||xe!==_e)&&(n.stencilFunc(he,Ue,_e),j=he,we=Ue,xe=_e)},setOp:function(he,Ue,_e){(U!==he||J!==Ue||le!==_e)&&(n.stencilOp(he,Ue,_e),U=he,J=Ue,le=_e)},setLocked:function(he){D=he},setClear:function(he){q!==he&&(n.clearStencil(he),q=he)},reset:function(){D=!1,te=null,j=null,we=null,xe=null,U=null,J=null,le=null,q=null}}}const s=new t,o=new i,a=new r;let l={};const u=new WeakMap;let c={},d={},h={},p=new WeakMap,x=[],M=null,g=!1,f=null,m=null,y=null,v=null,w=null,E=null,_=null,S=new Ve(0,0,0),N=0,R=!1,T=null,C=null,F=null,I=null,G=null;const K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,V=0;const L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(L)[1]),H=V>=1):L.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),H=V>=2);let B=null,X={};const ne=n.getParameter(n.SCISSOR_BOX),de=n.getParameter(n.VIEWPORT),W=new Nt().fromArray(ne),ce=new Nt().fromArray(de);function ge(D,te,j,we){const xe=new Uint8Array(4),U=n.createTexture();n.bindTexture(D,U),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let J=0;J<j;J++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,we,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(te+J,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return U}const re={};re[n.TEXTURE_2D]=ge(n.TEXTURE_2D,n.TEXTURE_2D,1),re[n.TEXTURE_CUBE_MAP]=ge(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[n.TEXTURE_2D_ARRAY]=ge(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),re[n.TEXTURE_3D]=ge(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(n.DEPTH_TEST),o.setFunc(Fa),pe(!1),Te(f0),ae(n.CULL_FACE),Se(hs);function ae(D){c[D]!==!0&&(n.enable(D),c[D]=!0)}function Ne(D){c[D]!==!1&&(n.disable(D),c[D]=!1)}function je(D,te){return h[D]!==te?(n.bindFramebuffer(D,te),h[D]=te,D===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=te),D===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=te),!0):!1}function Oe(D,te){let j=x,we=!1;if(D){j=p.get(te),j===void 0&&(j=[],p.set(te,j));const xe=D.textures;if(j.length!==xe.length||j[0]!==n.COLOR_ATTACHMENT0){for(let U=0,J=xe.length;U<J;U++)j[U]=n.COLOR_ATTACHMENT0+U;j.length=xe.length,we=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,we=!0);we&&n.drawBuffers(j)}function Xe(D){return M!==D?(n.useProgram(D),M=D,!0):!1}const Ge={[Bs]:n.FUNC_ADD,[PM]:n.FUNC_SUBTRACT,[LM]:n.FUNC_REVERSE_SUBTRACT};Ge[NM]=n.MIN,Ge[IM]=n.MAX;const oe={[DM]:n.ZERO,[UM]:n.ONE,[FM]:n.SRC_COLOR,[nx]:n.SRC_ALPHA,[GM]:n.SRC_ALPHA_SATURATE,[zM]:n.DST_COLOR,[kM]:n.DST_ALPHA,[OM]:n.ONE_MINUS_SRC_COLOR,[ix]:n.ONE_MINUS_SRC_ALPHA,[HM]:n.ONE_MINUS_DST_COLOR,[BM]:n.ONE_MINUS_DST_ALPHA,[VM]:n.CONSTANT_COLOR,[WM]:n.ONE_MINUS_CONSTANT_COLOR,[XM]:n.CONSTANT_ALPHA,[qM]:n.ONE_MINUS_CONSTANT_ALPHA};function Se(D,te,j,we,xe,U,J,le,q,he){if(D===hs){g===!0&&(Ne(n.BLEND),g=!1);return}if(g===!1&&(ae(n.BLEND),g=!0),D!==CM){if(D!==f||he!==R){if((m!==Bs||w!==Bs)&&(n.blendEquation(n.FUNC_ADD),m=Bs,w=Bs),he)switch(D){case pa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zr:n.blendFunc(n.ONE,n.ONE);break;case h0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case d0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ht("WebGLState: Invalid blending: ",D);break}else switch(D){case pa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case h0:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case d0:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",D);break}y=null,v=null,E=null,_=null,S.set(0,0,0),N=0,f=D,R=he}return}xe=xe||te,U=U||j,J=J||we,(te!==m||xe!==w)&&(n.blendEquationSeparate(Ge[te],Ge[xe]),m=te,w=xe),(j!==y||we!==v||U!==E||J!==_)&&(n.blendFuncSeparate(oe[j],oe[we],oe[U],oe[J]),y=j,v=we,E=U,_=J),(le.equals(S)===!1||q!==N)&&(n.blendColor(le.r,le.g,le.b,q),S.copy(le),N=q),f=D,R=!1}function Me(D,te){D.side===Yn?Ne(n.CULL_FACE):ae(n.CULL_FACE);let j=D.side===bn;te&&(j=!j),pe(j),D.blending===pa&&D.transparent===!1?Se(hs):Se(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);const we=D.stencilWrite;a.setTest(we),we&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ze(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):Ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function pe(D){T!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),T=D)}function Te(D){D!==bM?(ae(n.CULL_FACE),D!==C&&(D===f0?n.cullFace(n.BACK):D===RM?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ne(n.CULL_FACE),C=D}function qe(D){D!==F&&(H&&n.lineWidth(D),F=D)}function ze(D,te,j){D?(ae(n.POLYGON_OFFSET_FILL),(I!==te||G!==j)&&(I=te,G=j,o.getReversed()&&(te=-te,j=-j),n.polygonOffset(te,j))):Ne(n.POLYGON_OFFSET_FILL)}function Je(D){D?ae(n.SCISSOR_TEST):Ne(n.SCISSOR_TEST)}function Qe(D){D===void 0&&(D=n.TEXTURE0+K-1),B!==D&&(n.activeTexture(D),B=D)}function ot(D,te,j){j===void 0&&(B===null?j=n.TEXTURE0+K-1:j=B);let we=X[j];we===void 0&&(we={type:void 0,texture:void 0},X[j]=we),(we.type!==D||we.texture!==te)&&(B!==j&&(n.activeTexture(j),B=j),n.bindTexture(D,te||re[D]),we.type=D,we.texture=te)}function z(){const D=X[B];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Ct(){try{n.compressedTexImage2D(...arguments)}catch(D){ht("WebGLState:",D)}}function Ye(){try{n.compressedTexImage3D(...arguments)}catch(D){ht("WebGLState:",D)}}function pt(){try{n.texSubImage2D(...arguments)}catch(D){ht("WebGLState:",D)}}function Ae(){try{n.texSubImage3D(...arguments)}catch(D){ht("WebGLState:",D)}}function gt(){try{n.compressedTexSubImage2D(...arguments)}catch(D){ht("WebGLState:",D)}}function Ie(){try{n.compressedTexSubImage3D(...arguments)}catch(D){ht("WebGLState:",D)}}function We(){try{n.texStorage2D(...arguments)}catch(D){ht("WebGLState:",D)}}function P(){try{n.texStorage3D(...arguments)}catch(D){ht("WebGLState:",D)}}function A(){try{n.texImage2D(...arguments)}catch(D){ht("WebGLState:",D)}}function Y(){try{n.texImage3D(...arguments)}catch(D){ht("WebGLState:",D)}}function ue(D){return d[D]!==void 0?d[D]:n.getParameter(D)}function se(D,te){d[D]!==te&&(n.pixelStorei(D,te),d[D]=te)}function ye(D){W.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),W.copy(D))}function Ee(D){ce.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),ce.copy(D))}function ee(D,te){let j=u.get(te);j===void 0&&(j=new WeakMap,u.set(te,j));let we=j.get(D);we===void 0&&(we=n.getUniformBlockIndex(te,D.name),n.uniformBlockBinding(te,we,we),j.set(D,we))}function ie(D,te,j){const xe=u.get(te).get(D);l[xe]!==j&&(n.bindBufferBase(n.UNIFORM_BUFFER,xe,j),l[xe]=j)}function ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},d={},B=null,X={},h={},l={},p=new WeakMap,x=[],M=null,g=!1,f=null,m=null,y=null,v=null,w=null,E=null,_=null,S=new Ve(0,0,0),N=0,R=!1,T=null,C=null,F=null,I=null,G=null,W.set(0,0,n.canvas.width,n.canvas.height),ce.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ae,disable:Ne,bindFramebuffer:je,drawBuffers:Oe,useProgram:Xe,setBlending:Se,setMaterial:Me,setFlipSided:pe,setCullFace:Te,setLineWidth:qe,setPolygonOffset:ze,setScissorTest:Je,activeTexture:Qe,bindTexture:ot,unbindTexture:z,compressedTexImage2D:Ct,compressedTexImage3D:Ye,texImage2D:A,texImage3D:Y,pixelStorei:se,getParameter:ue,updateUBOMapping:ee,uniformBlockBinding:ie,texStorage2D:We,texStorage3D:P,texSubImage2D:pt,texSubImage3D:Ae,compressedTexSubImage2D:gt,compressedTexSubImage3D:Ie,scissor:ye,viewport:Ee,reset:ve}}function fR(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new fe,c=new WeakMap,d=new Set;let h;const p=new WeakMap,x=new Set,M=new FinalizationRegistry(P=>x.delete(P));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(P,A){return g?new OffscreenCanvas(P,A):$u("canvas")}function m(P,A,Y){let ue=1;const se=We(P);if((se.width>Y||se.height>Y)&&(ue=Y/Math.max(se.width,se.height)),ue<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const ye=Math.floor(ue*se.width),Ee=Math.floor(ue*se.height);h===void 0&&(h=f(ye,Ee));const ee=A?f(ye,Ee):h;return ee.width=ye,ee.height=Ee,ee.getContext("2d").drawImage(P,0,0,ye,Ee),$e("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ye+"x"+Ee+")."),ee}else return"data"in P&&$e("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),P;return P}function y(P){return P.generateMipmaps}function v(P){n.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(P,A,Y,ue,se,ye=!1){if(P!==null){if(n[P]!==void 0)return n[P];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ee;ue&&(Ee=e.get("EXT_texture_norm16"),Ee||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=A;if(A===n.RED&&(Y===n.FLOAT&&(ee=n.R32F),Y===n.HALF_FLOAT&&(ee=n.R16F),Y===n.UNSIGNED_BYTE&&(ee=n.R8),Y===n.UNSIGNED_SHORT&&Ee&&(ee=Ee.R16_EXT),Y===n.SHORT&&Ee&&(ee=Ee.R16_SNORM_EXT)),A===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ee=n.R8UI),Y===n.UNSIGNED_SHORT&&(ee=n.R16UI),Y===n.UNSIGNED_INT&&(ee=n.R32UI),Y===n.BYTE&&(ee=n.R8I),Y===n.SHORT&&(ee=n.R16I),Y===n.INT&&(ee=n.R32I)),A===n.RG&&(Y===n.FLOAT&&(ee=n.RG32F),Y===n.HALF_FLOAT&&(ee=n.RG16F),Y===n.UNSIGNED_BYTE&&(ee=n.RG8),Y===n.UNSIGNED_SHORT&&Ee&&(ee=Ee.RG16_EXT),Y===n.SHORT&&Ee&&(ee=Ee.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ee=n.RG8UI),Y===n.UNSIGNED_SHORT&&(ee=n.RG16UI),Y===n.UNSIGNED_INT&&(ee=n.RG32UI),Y===n.BYTE&&(ee=n.RG8I),Y===n.SHORT&&(ee=n.RG16I),Y===n.INT&&(ee=n.RG32I)),A===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),Y===n.UNSIGNED_INT&&(ee=n.RGB32UI),Y===n.BYTE&&(ee=n.RGB8I),Y===n.SHORT&&(ee=n.RGB16I),Y===n.INT&&(ee=n.RGB32I)),A===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),Y===n.UNSIGNED_INT&&(ee=n.RGBA32UI),Y===n.BYTE&&(ee=n.RGBA8I),Y===n.SHORT&&(ee=n.RGBA16I),Y===n.INT&&(ee=n.RGBA32I)),A===n.RGB&&(Y===n.UNSIGNED_SHORT&&Ee&&(ee=Ee.RGB16_EXT),Y===n.SHORT&&Ee&&(ee=Ee.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),A===n.RGBA){const ie=ye?Yu:ut.getTransfer(se);Y===n.FLOAT&&(ee=n.RGBA32F),Y===n.HALF_FLOAT&&(ee=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(ee=ie===mt?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&Ee&&(ee=Ee.RGBA16_EXT),Y===n.SHORT&&Ee&&(ee=Ee.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function _(P,A){let Y;return P?A===null||A===Hi||A===go?Y=n.DEPTH24_STENCIL8:A===Mi?Y=n.DEPTH32F_STENCIL8:A===Ba&&(Y=n.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Hi||A===go?Y=n.DEPTH_COMPONENT24:A===Mi?Y=n.DEPTH_COMPONENT32F:A===Ba&&(Y=n.DEPTH_COMPONENT16),Y}function S(P,A){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==sn&&P.minFilter!==Fn?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function N(P){const A=new WeakRef(P);i.get(P).__ref=A,x.add(A),M.register(P,A,A)}function R(P){const A=i.get(P).__ref;A!==void 0&&(x.delete(A),M.unregister(A))}function T(P){F(P.target)}function C(P){I(P.target)}function F(P){P.removeEventListener("dispose",T),R(P),K(P),P.isVideoTexture&&c.delete(P),P.isHTMLTexture&&d.delete(P)}function I(P){P.removeEventListener("dispose",C),R(P),V(P)}function G(){for(const P of x){const A=P.deref();A!==void 0&&(A.isRenderTarget===!0?I(A):F(A))}x.clear(),d.clear()}function K(P){const A=i.get(P);if(A.__webglInit===void 0)return;const Y=P.source,ue=p.get(Y);if(ue){const se=ue[A.__cacheKey];se.usedTimes--,se.usedTimes===0&&H(P),Object.keys(ue).length===0&&p.delete(Y)}i.remove(P)}function H(P){const A=i.get(P);n.deleteTexture(A.__webglTexture);const Y=P.source,ue=p.get(Y);delete ue[A.__cacheKey],o.memory.textures--}function V(P){const A=i.get(P);A.__depthDisposeCallback&&A.__depthDisposeCallback();const Y=P.depthTexture;if(Y&&Y.renderTarget===P&&F(Y),P.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(A.__webglFramebuffer[se]))for(let ye=0;ye<A.__webglFramebuffer[se].length;ye++)n.deleteFramebuffer(A.__webglFramebuffer[se][ye]);else n.deleteFramebuffer(A.__webglFramebuffer[se]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[se])}else{if(Array.isArray(A.__webglFramebuffer))for(let se=0;se<A.__webglFramebuffer.length;se++)n.deleteFramebuffer(A.__webglFramebuffer[se]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let se=0;se<A.__webglColorRenderbuffer.length;se++)A.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[se]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const ue=P.textures;for(let se=0,ye=ue.length;se<ye;se++){const Ee=i.get(ue[se]);Ee.__webglTexture&&(n.deleteTexture(Ee.__webglTexture),o.memory.textures--),i.remove(ue[se])}i.remove(P)}let L=0;function B(){L=0}function X(){return L}function ne(P){L=P}function de(){const P=L;return P>=r.maxTextures&&$e("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),L+=1,P}function W(P){const A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.mipmapsAutoUpdate),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function ce(P,A){const Y=i.get(P);if(P.isVideoTexture&&gt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){const ue=P.image;if(ue===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(Y,P,A);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+A)}function ge(P,A){const Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){Me(Y,P,A);return}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+A)}function re(P,A){const Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){Me(Y,P,A);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+A)}function ae(P,A){const Y=i.get(P);if(P.version>0&&Y.__version!==P.version){pe(Y,P,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+A)}const Ne={[ka]:n.REPEAT,[tr]:n.CLAMP_TO_EDGE,[Fh]:n.MIRRORED_REPEAT},je={[sn]:n.NEAREST,[KM]:n.NEAREST_MIPMAP_NEAREST,[Sl]:n.NEAREST_MIPMAP_LINEAR,[Fn]:n.LINEAR,[$c]:n.LINEAR_MIPMAP_NEAREST,[Rr]:n.LINEAR_MIPMAP_LINEAR},Oe={[jM]:n.NEVER,[dx]:n.ALWAYS,[e1]:n.LESS,[fx]:n.LEQUAL,[t1]:n.EQUAL,[hx]:n.GEQUAL,[n1]:n.GREATER,[i1]:n.NOTEQUAL};function Xe(P,A){if(A.type===Mi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Fn||A.magFilter===$c||A.magFilter===Sl||A.magFilter===Rr||A.minFilter===Fn||A.minFilter===$c||A.minFilter===Sl||A.minFilter===Rr)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Ne[A.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Ne[A.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Ne[A.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,je[A.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,je[A.minFilter]),A.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Oe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===sn||A.minFilter!==Sl&&A.minFilter!==Rr||A.type===Mi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Ge(P,A){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",T),N(A));const ue=A.source;let se=p.get(ue);se===void 0&&(se={},p.set(ue,se));const ye=W(A);if(ye!==P.__cacheKey){se[ye]===void 0&&(se[ye]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),se[ye].usedTimes++;const Ee=se[P.__cacheKey];Ee!==void 0&&(se[P.__cacheKey].usedTimes--,Ee.usedTimes===0&&H(A)),P.__cacheKey=ye,P.__webglTexture=se[ye].texture}return Y}function oe(P,A,Y){return Math.floor(Math.floor(P/Y)/A)}function Se(P,A,Y,ue){const ye=P.updateRanges;if(ye.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,Y,ue,A.data);else{ye.sort((D,te)=>D.start-te.start);let Ee=0;for(let D=1;D<ye.length;D++){const te=ye[Ee],j=ye[D],we=te.start+te.count,xe=oe(j.start,A.width,4),U=oe(te.start,A.width,4);j.start<=we+1&&xe===U&&oe(j.start+j.count-1,A.width,4)===xe?te.count=Math.max(te.count,j.start+j.count-te.start):(++Ee,ye[Ee]=j)}ye.length=Ee+1;const ee=t.getParameter(n.UNPACK_ROW_LENGTH),ie=t.getParameter(n.UNPACK_SKIP_PIXELS),ve=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let D=0,te=ye.length;D<te;D++){const j=ye[D],we=Math.floor(j.start/4),xe=Math.ceil(j.count/4),U=we%A.width,J=Math.floor(we/A.width),le=xe,q=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,U),t.pixelStorei(n.UNPACK_SKIP_ROWS,J),t.texSubImage2D(n.TEXTURE_2D,0,U,J,le,q,Y,ue,A.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,ve)}}function Me(P,A,Y){let ue=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ue=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ue=n.TEXTURE_3D);const se=Ge(P,A),ye=A.source;t.bindTexture(ue,P.__webglTexture,n.TEXTURE0+Y);const Ee=i.get(ye);if(ye.version!==Ee.__version||se===!0){if(t.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const q=ut.getPrimaries(ut.workingColorSpace),he=A.colorSpace===wr?null:ut.getPrimaries(A.colorSpace),Ue=A.colorSpace===wr||q===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let ie=m(A.image,!1,r.maxTextureSize);ie=Ie(A,ie);const ve=s.convert(A.format,A.colorSpace),D=s.convert(A.type);let te=E(A.internalFormat,ve,D,A.normalized,A.colorSpace,A.isVideoTexture);Xe(ue,A);let j;const we=A.mipmaps,xe=A.isVideoTexture!==!0,U=Ee.__version===void 0||se===!0,J=ye.dataReady,le=S(A,ie);if(A.isDepthTexture)te=_(A.format===Cr,A.type),U&&(xe?t.texStorage2D(n.TEXTURE_2D,1,te,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,te,ie.width,ie.height,0,ve,D,null));else if(A.isDataTexture)if(we.length>0){xe&&U&&t.texStorage2D(n.TEXTURE_2D,le,te,we[0].width,we[0].height);for(let q=0,he=we.length;q<he;q++)j=we[q],xe?J&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,j.width,j.height,ve,D,j.data):t.texImage2D(n.TEXTURE_2D,q,te,j.width,j.height,0,ve,D,j.data);A.generateMipmaps=!1}else xe?(U&&t.texStorage2D(n.TEXTURE_2D,le,te,ie.width,ie.height),J&&Se(A,ie,ve,D)):t.texImage2D(n.TEXTURE_2D,0,te,ie.width,ie.height,0,ve,D,ie.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){xe&&U&&t.texStorage3D(n.TEXTURE_2D_ARRAY,le,te,we[0].width,we[0].height,ie.depth);for(let q=0,he=we.length;q<he;q++)if(j=we[q],A.format!==Oi)if(ve!==null)if(xe){if(J)if(A.layerUpdates.size>0){const Ue=K0(j.width,j.height,A.format,A.type);for(const _e of A.layerUpdates){const et=j.data.subarray(_e*Ue/j.data.BYTES_PER_ELEMENT,(_e+1)*Ue/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,_e,j.width,j.height,1,ve,et)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,j.width,j.height,ie.depth,ve,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,te,j.width,j.height,ie.depth,0,j.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?J&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,j.width,j.height,ie.depth,ve,D,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,q,te,j.width,j.height,ie.depth,0,ve,D,j.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{xe&&U&&t.texStorage2D(n.TEXTURE_2D,le,te,we[0].width,we[0].height);for(let q=0,he=we.length;q<he;q++)j=we[q],A.format!==Oi?ve!==null?xe?J&&t.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,j.width,j.height,ve,j.data):t.compressedTexImage2D(n.TEXTURE_2D,q,te,j.width,j.height,0,j.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?J&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,j.width,j.height,ve,D,j.data):t.texImage2D(n.TEXTURE_2D,q,te,j.width,j.height,0,ve,D,j.data)}else if(A.isDataArrayTexture)if(xe){if(U&&t.texStorage3D(n.TEXTURE_2D_ARRAY,le,te,ie.width,ie.height,ie.depth),J)if(A.layerUpdates.size>0){const q=K0(ie.width,ie.height,A.format,A.type);for(const he of A.layerUpdates){const Ue=ie.data.subarray(he*q/ie.data.BYTES_PER_ELEMENT,(he+1)*q/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,he,ie.width,ie.height,1,ve,D,Ue)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ve,D,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,ie.width,ie.height,ie.depth,0,ve,D,ie.data);else if(A.isData3DTexture)xe?(U&&t.texStorage3D(n.TEXTURE_3D,le,te,ie.width,ie.height,ie.depth),J&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ve,D,ie.data)):t.texImage3D(n.TEXTURE_3D,0,te,ie.width,ie.height,ie.depth,0,ve,D,ie.data);else if(A.isFramebufferTexture){if(U)if(xe)t.texStorage2D(n.TEXTURE_2D,le,te,ie.width,ie.height);else{let q=ie.width,he=ie.height;for(let Ue=0;Ue<le;Ue++)t.texImage2D(n.TEXTURE_2D,Ue,te,q,he,0,ve,D,null),q>>=1,he>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){const q=n.canvas;if(q.hasAttribute("layoutsubtree")||q.setAttribute("layoutsubtree","true"),ie.parentNode!==q){q.appendChild(ie),d.add(A),q.onpaint=he=>{const Ue=he.changedElements;for(const _e of d)Ue.includes(_e.image)&&(_e.needsUpdate=!0)},q.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ie);else{const Ue=n.RGBA,_e=n.RGBA,et=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ue,_e,et,ie)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(we.length>0){if(xe&&U){const q=We(we[0]);t.texStorage2D(n.TEXTURE_2D,le,te,q.width,q.height)}for(let q=0,he=we.length;q<he;q++)j=we[q],xe?J&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,ve,D,j):t.texImage2D(n.TEXTURE_2D,q,te,ve,D,j);A.generateMipmaps=!1}else if(xe){if(U){const q=We(ie);t.texStorage2D(n.TEXTURE_2D,le,te,q.width,q.height)}J&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,D,ie)}else t.texImage2D(n.TEXTURE_2D,0,te,ve,D,ie);y(A)&&A.mipmapsAutoUpdate===!0&&v(ue),Ee.__version=ye.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function pe(P,A,Y){if(A.image.length!==6)return;const ue=Ge(P,A),se=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Y);const ye=i.get(se);if(se.version!==ye.__version||ue===!0){t.activeTexture(n.TEXTURE0+Y);const Ee=ut.getPrimaries(ut.workingColorSpace),ee=A.colorSpace===wr?null:ut.getPrimaries(A.colorSpace),ie=A.colorSpace===wr||Ee===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);const ve=A.isCompressedTexture||A.image[0].isCompressedTexture,D=A.image[0]&&A.image[0].isDataTexture,te=[];for(let _e=0;_e<6;_e++)!ve&&!D?te[_e]=m(A.image[_e],!0,r.maxCubemapSize):te[_e]=D?A.image[_e].image:A.image[_e],te[_e]=Ie(A,te[_e]);const j=te[0],we=s.convert(A.format,A.colorSpace),xe=s.convert(A.type);let U=E(A.internalFormat,we,xe,A.normalized,A.colorSpace);const J=A.isVideoTexture!==!0,le=ye.__version===void 0||ue===!0,q=se.dataReady;let he=S(A,j);Xe(n.TEXTURE_CUBE_MAP,A);let Ue;if(A.isDepthTexture){if(U=_(A.format===Cr,A.type),le)if(J)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,U,j.width,j.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,U,j.width,j.height,0,we,xe,null)}else if(ve){J&&le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,he,U,j.width,j.height);for(let _e=0;_e<6;_e++){Ue=te[_e].mipmaps;for(let et=0;et<Ue.length;et++){const yt=Ue[et];A.format!==Oi?we!==null?J?q&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et,0,0,yt.width,yt.height,we,yt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et,U,yt.width,yt.height,0,yt.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et,0,0,yt.width,yt.height,we,xe,yt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et,U,yt.width,yt.height,0,we,xe,yt.data)}}}else{if(Ue=A.mipmaps,J&&le){Ue.length>0&&he++;const _e=We(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,he,U,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(D){J?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,te[_e].width,te[_e].height,we,xe,te[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,U,te[_e].width,te[_e].height,0,we,xe,te[_e].data);for(let et=0;et<Ue.length;et++){const At=Ue[et].image[_e].image;J?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et+1,0,0,At.width,At.height,we,xe,At.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et+1,U,At.width,At.height,0,we,xe,At.data)}}else{J?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,we,xe,te[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,U,we,xe,te[_e]);for(let et=0;et<Ue.length;et++){const yt=Ue[et];J?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et+1,0,0,we,xe,yt.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,et+1,U,we,xe,yt.image[_e])}}}y(A)&&A.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),ye.__version=se.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Te(P,A,Y,ue,se,ye){const Ee=s.convert(Y.format,Y.colorSpace),ee=s.convert(Y.type),ie=E(Y.internalFormat,Ee,ee,Y.normalized,Y.colorSpace),ve=i.get(A),D=i.get(Y);if(D.__renderTarget=A,!ve.__hasExternalTextures){const te=Math.max(1,A.width>>ye),j=Math.max(1,A.height>>ye);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,ye,ie,te,j,A.depth,0,Ee,ee,null):t.texImage2D(se,ye,ie,te,j,0,Ee,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Ae(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,se,D.__webglTexture,0,pt(A)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ue,se,D.__webglTexture,ye),t.bindFramebuffer(n.FRAMEBUFFER,null)}function qe(P,A,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,P),A.depthBuffer){const ue=A.depthTexture,se=ue&&ue.isDepthTexture?ue.type:null,ye=_(A.stencilBuffer,se),Ee=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ae(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt(A),ye,A.width,A.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt(A),ye,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ye,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ee,n.RENDERBUFFER,P)}else{const ue=A.textures;for(let se=0;se<ue.length;se++){const ye=ue[se],Ee=s.convert(ye.format,ye.colorSpace),ee=s.convert(ye.type),ie=E(ye.internalFormat,Ee,ee,ye.normalized,ye.colorSpace);Ae(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt(A),ie,A.width,A.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt(A),ie,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ie,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ze(P,A,Y){const ue=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const se=i.get(A.depthTexture);se.__renderTarget=A;const ye=ue?A.depthTexture.image[0]:A.depthTexture.image;(!se.__webglTexture||ye.width!==A.width||ye.height!==A.height)&&(ye.width=A.width,ye.height=A.height,A.depthTexture.needsUpdate=!0),ue?ae(A.depthTexture,0):ce(A.depthTexture,0);const Ee=se.__webglTexture,ee=pt(A),ie=ue?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,ve=A.depthTexture.format===Cr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Hr)Ae(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,ie,Ee,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,ve,ie,Ee,0);else if(A.depthTexture.format===Cr)Ae(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,ie,Ee,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,ve,ie,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Je(P){const A=i.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){const ue=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ue){const se=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ue.removeEventListener("dispose",se)};ue.addEventListener("dispose",se),A.__depthDisposeCallback=se}A.__boundDepthTexture=ue}if(P.depthTexture&&!A.__autoAllocateDepthBuffer)if(Y)for(let ue=0;ue<6;ue++)ze(A.__webglFramebuffer[ue],P,ue);else P.texture.mipmaps.length>0?ze(A.__webglFramebuffer[0],P,0):ze(A.__webglFramebuffer,P,0);else if(Y){A.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ue]),A.__webglDepthbuffer[ue]===void 0)A.__webglDepthbuffer[ue]=n.createRenderbuffer(),qe(A.__webglDepthbuffer[ue],P,!1);else{const se=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=A.__webglDepthbuffer[ue];n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ye)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),qe(A.__webglDepthbuffer,P,!1);else{const se=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ye)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qe(P,A,Y){const ue=i.get(P);A!==void 0&&Te(ue.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&Je(P)}function ot(P){const A=P.texture,Y=i.get(P),ue=i.get(A);P.addEventListener("dispose",C),N(P);const se=P.textures,ye=P.isWebGLCubeRenderTarget===!0,Ee=se.length>1;if(Ee||(ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture()),ue.__version=A.version,o.memory.textures++),ye){Y.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(A.mipmaps.length>0){Y.__webglFramebuffer[ee]=[];for(let ie=0;ie<A.mipmaps.length;ie++)Y.__webglFramebuffer[ee][ie]=n.createFramebuffer()}else Y.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(A.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ee=0;ee<A.mipmaps.length;ee++)Y.__webglFramebuffer[ee]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Ee)for(let ee=0,ie=se.length;ee<ie;ee++){const ve=i.get(se[ee]);ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Ae(P)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ee=0;ee<se.length;ee++){const ie=se[ee];Y.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[ee]);const ve=s.convert(ie.format,ie.colorSpace),D=s.convert(ie.type),te=E(ie.internalFormat,ve,D,ie.normalized,ie.colorSpace,P.isXRRenderTarget===!0),j=pt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,te,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,Y.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),qe(Y.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ye){t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),Xe(n.TEXTURE_CUBE_MAP,A);for(let ee=0;ee<6;ee++)if(A.mipmaps.length>0)for(let ie=0;ie<A.mipmaps.length;ie++)Te(Y.__webglFramebuffer[ee][ie],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ie);else Te(Y.__webglFramebuffer[ee],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);y(A)?v(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let ee=0,ie=se.length;ee<ie;ee++){const ve=se[ee],D=i.get(ve);let te=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(te=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,D.__webglTexture),Xe(te,ve),Te(Y.__webglFramebuffer,P,ve,n.COLOR_ATTACHMENT0+ee,te,0),y(ve)&&v(te)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ee=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,ue.__webglTexture),Xe(ee,A),A.mipmaps.length>0)for(let ie=0;ie<A.mipmaps.length;ie++)Te(Y.__webglFramebuffer[ie],P,A,n.COLOR_ATTACHMENT0,ee,ie);else Te(Y.__webglFramebuffer,P,A,n.COLOR_ATTACHMENT0,ee,0);y(A)?v(ee):A.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Je(P)}function z(P){const A=P.textures;for(let Y=0,ue=A.length;Y<ue;Y++){const se=A[Y];if(y(se)&&se.mipmapsAutoUpdate===!0){const ye=w(P),Ee=i.get(se).__webglTexture;t.bindTexture(ye,Ee),v(ye),t.unbindTexture()}}}const Ct=[];function Ye(P){if(P.samples>0){if(Ae(P)===!1){const A=P.textures,Y=P.width,ue=P.height;let se=n.COLOR_BUFFER_BIT;const ye=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=i.get(P),ee=A.length>1;if(ee)for(let ve=0;ve<A.length;ve++)t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let ve=0;ve<A.length;ve++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[ve]);const D=i.get(A[ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,Y,ue,0,0,Y,ue,se,n.NEAREST),l===!0&&(Ct.length=0,Ct.push(n.COLOR_ATTACHMENT0+ve),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ct.push(ye),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ct))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let ve=0;ve<A.length;ve++){t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[ve]);const D=i.get(A[ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,D,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const A=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function pt(P){return Math.min(r.maxSamples,P.samples)}function Ae(P){const A=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function gt(P){const A=o.render.frame;c.get(P)!==A&&(c.set(P,A),P.update())}function Ie(P,A){const Y=P.colorSpace,ue=P.format,se=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==qu&&Y!==wr&&(ut.getTransfer(Y)===mt?(ue!==Oi||se!==$n)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",Y)),A}function We(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=de,this.resetTextureUnits=B,this.getTextureUnits=X,this.setTextureUnits=ne,this.setTexture2D=ce,this.setTexture2DArray=ge,this.setTexture3D=re,this.setTextureCube=ae,this.rebindTextures=Qe,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=Ae,this.dispose=G}function hR(n,e){function t(i,r=wr){let s;const o=ut.getTransfer(r);if(i===$n)return n.UNSIGNED_BYTE;if(i===Tp)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ap)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ax)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===lx)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===sx)return n.BYTE;if(i===ox)return n.SHORT;if(i===Ba)return n.UNSIGNED_SHORT;if(i===wp)return n.INT;if(i===Hi)return n.UNSIGNED_INT;if(i===Mi)return n.FLOAT;if(i===Rn)return n.HALF_FLOAT;if(i===ux)return n.ALPHA;if(i===cx)return n.RGB;if(i===Oi)return n.RGBA;if(i===Hr)return n.DEPTH_COMPONENT;if(i===Cr)return n.DEPTH_STENCIL;if(i===bp)return n.RED;if(i===Rp)return n.RED_INTEGER;if(i===ys)return n.RG;if(i===Cp)return n.RG_INTEGER;if(i===Pp)return n.RGBA_INTEGER;if(i===du||i===pu||i===mu||i===gu)if(o===mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===du)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===mu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===gu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===du)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===mu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===gu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Oh||i===kh||i===Bh||i===zh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Oh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hh||i===Gh||i===Vh||i===Wh||i===Xh||i===Wu||i===qh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Hh||i===Gh)return o===mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Vh)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Wh)return s.COMPRESSED_R11_EAC;if(i===Xh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Wu)return s.COMPRESSED_RG11_EAC;if(i===qh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Yh||i===$h||i===Kh||i===Zh||i===Jh||i===Qh||i===jh||i===ed||i===td||i===nd||i===id||i===rd||i===sd||i===od)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Yh)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$h)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Kh)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zh)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jh)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qh)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jh)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ed)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===td)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nd)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===id)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rd)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sd)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===od)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ad||i===ld||i===ud)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ad)return o===mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ld)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ud)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cd||i===fd||i===Xu||i===hd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===cd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===fd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===go?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const dR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pR=`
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

}`;class mR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Ex(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new On({vertexShader:dR,fragmentShader:pR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new yo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class gR extends ws{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,d=null,h=null,p=null,x=null;const M=typeof XRWebGLBinding<"u",g=new mR,f={},m=t.getContextAttributes();let y=null,v=null;const w=[],E=[],_=new fe;let S=null,N=null;const R=new Dn;R.viewport=new Nt;const T=new Dn;T.viewport=new Nt;const C=[R,T],F=new AE;let I=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ce=w[W];return ce===void 0&&(ce=new rf,w[W]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(W){let ce=w[W];return ce===void 0&&(ce=new rf,w[W]=ce),ce.getGripSpace()},this.getHand=function(W){let ce=w[W];return ce===void 0&&(ce=new rf,w[W]=ce),ce.getHandSpace()};function K(W){const ce=E.indexOf(W.inputSource);if(ce===-1)return;const ge=w[ce];ge!==void 0&&(ge.update(W.inputSource,W.frame,u||o),ge.dispatchEvent({type:W.type,data:W.inputSource}))}function H(){r.removeEventListener("select",K),r.removeEventListener("selectstart",K),r.removeEventListener("selectend",K),r.removeEventListener("squeeze",K),r.removeEventListener("squeezestart",K),r.removeEventListener("squeezeend",K),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",V);for(let W=0;W<w.length;W++){const ce=E[W];ce!==null&&(E[W]=null,w[W].disconnect(ce))}I=null,G=null,g.reset();for(const W in f)delete f[W];if(e.setRenderTarget(y),p=null,h=null,d=null,r=null,v=null,de.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),N!==null){const W=N.camera;W.fov=N.fov,W.zoom=N.zoom,W.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,i.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(W){u=W},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",K),r.addEventListener("selectstart",K),r.addEventListener("selectend",K),r.addEventListener("squeeze",K),r.addEventListener("squeezestart",K),r.addEventListener("squeezeend",K),r.addEventListener("end",H),r.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,re=null,ae=null;m.depth&&(ae=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=m.stencil?Cr:Hr,re=m.stencil?go:Hi);const Ne={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(Ne),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new Cn(h.textureWidth,h.textureHeight,{format:Oi,type:$n,depthTexture:new _o(h.textureWidth,h.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const ge={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ge),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Cn(p.framebufferWidth,p.framebufferHeight,{format:Oi,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),de.setContext(r),de.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(W){for(let ce=0;ce<W.removed.length;ce++){const ge=W.removed[ce],re=E.indexOf(ge);re>=0&&(E[re]=null,w[re].disconnect(ge))}for(let ce=0;ce<W.added.length;ce++){const ge=W.added[ce];let re=E.indexOf(ge);if(re===-1){for(let Ne=0;Ne<w.length;Ne++)if(Ne>=E.length){E.push(ge),re=Ne;break}else if(E[Ne]===null){E[Ne]=ge,re=Ne;break}if(re===-1)break}const ae=w[re];ae&&ae.connect(ge)}}function L(W,ce){ce===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ce.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let ce=W.near,ge=W.far;g.texture!==null&&(g.depthNear>0&&(ce=g.depthNear),g.depthFar>0&&(ge=g.depthFar)),F.near=T.near=R.near=ce,F.far=T.far=R.far=ge,(I!==F.near||G!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),I=F.near,G=F.far),F.layers.mask=W.layers.mask|6,R.layers.mask=F.layers.mask&-5,T.layers.mask=F.layers.mask&-3;const re=W.parent,ae=F.cameras;L(F,re);for(let Ne=0;Ne<ae.length;Ne++)L(ae[Ne],re);F.projectionMatrix.copy(R.projectionMatrix),F.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&W.isPerspectiveCamera&&(N={camera:W,fov:W.fov,zoom:W.zoom}),B(W,F,re)};function B(W,ce,ge){ge===null?W.matrix.copy(ce.matrixWorld):(W.matrix.copy(ge.matrixWorld),W.matrix.invert(),W.matrix.multiply(ce.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ce.projectionMatrix),W.projectionMatrixInverse.copy(ce.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=dd*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(W){l=W,h!==null&&(h.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(W){return f[W]};let X=null;function ne(W,ce){if(c=ce.getViewerPose(u||o),x=ce,c!==null){const ge=c.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let re=!1;ge.length!==F.cameras.length&&(F.cameras.length=0,re=!0);for(let Oe=0;Oe<ge.length;Oe++){const Xe=ge[Oe];let Ge=null;if(p!==null)Ge=p.getViewport(Xe);else{const Se=d.getViewSubImage(h,Xe);Ge=Se.viewport,Oe===0&&(e.setRenderTargetTextures(v,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(v))}let oe=C[Oe];oe===void 0&&(oe=new Dn,oe.layers.enable(Oe),oe.viewport=new Nt,C[Oe]=oe),oe.matrix.fromArray(Xe.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Xe.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),Oe===0&&(F.matrix.copy(oe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),re===!0&&F.cameras.push(oe)}const ae=r.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){d=i.getBinding();const Oe=d.getDepthInformation(ge[0]);Oe&&Oe.isValid&&Oe.texture&&g.init(Oe,r.renderState)}if(ae&&ae.includes("camera-access")&&M){e.state.unbindTexture(),d=i.getBinding();for(let Oe=0;Oe<ge.length;Oe++){const Xe=ge[Oe].camera;if(Xe){let Ge=f[Xe];Ge||(Ge=new Ex,f[Xe]=Ge);const oe=d.getCameraImage(Xe);Ge.sourceTexture=oe}}}}for(let ge=0;ge<w.length;ge++){const re=E[ge],ae=w[ge];re!==null&&ae!==void 0&&ae.update(re,ce,u||o)}X&&X(W,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),x=null}const de=new Ox;de.setAnimationLoop(ne),this.setAnimationLoop=function(W){X=W},this.dispose=function(){}}}const vR=new xt,Yx=new Ke;Yx.set(-1,0,0,0,1,0,0,0,1);function _R(n,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,Nx(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function r(g,f,m,y,v){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(g,f):f.isMeshLambertMaterial?(s(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(g,f),d(g,f)):f.isMeshPhongMaterial?(s(g,f),c(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(g,f),h(g,f),f.isMeshPhysicalMaterial&&p(g,f,v)):f.isMeshMatcapMaterial?(s(g,f),x(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),M(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?l(g,f,m,y):f.isSpriteMaterial?u(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===bn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===bn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const m=e.get(f),y=m.envMap,v=m.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(vR.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Yx),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,m,y){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*m,g.scale.value=y*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function h(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,m){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===bn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,f){f.matcap&&(g.matcap.value=f.matcap)}function M(g,f){const m=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function xR(n,e,t,i){let r={},s={};function o(m,y){const v=y.program;i.uniformBlockBinding(m,v,r[m.id])}function a(m,y){let v=r[m.id];v===void 0&&(x(m),v=l(m),r[m.id]=v,m.addEventListener("dispose",g));const w=y.program;i.updateUBOMapping(m,w);const E=e.render.frame;s[m.id]!==E&&(u(m),s[m.id]=E)}function l(m){const y=n.createBuffer(),v=m.__size,w=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,v,w),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function u(m){const y=r[m.id],v=m.uniforms,w=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,_=v.length;E<_;E++){const S=v[E];if(Array.isArray(S))for(let N=0,R=S.length;N<R;N++)c(S[N],E,N,w);else c(S,E,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(m,y,v,w){if(h(m,y,v,w)===!0){const E=m.__offset,_=m.value;if(Array.isArray(_)){let S=0;for(let N=0;N<_.length;N++){const R=_[N],T=M(R,!0);d(R,m.__data,S),S+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,m.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,m.__data)}}function d(m,y,v){typeof m=="number"||typeof m=="boolean"?y[v]=m:m.isMatrix3?(y[v]=m.elements[0],y[v+1]=m.elements[1],y[v+2]=m.elements[2],y[v+3]=0,y[v+4]=m.elements[3],y[v+5]=m.elements[4],y[v+6]=m.elements[5],y[v+7]=0,y[v+8]=m.elements[6],y[v+9]=m.elements[7],y[v+10]=m.elements[8],y[v+11]=0):ArrayBuffer.isView(m)?y.set(m.subarray(0,y.length-v),v):m.toArray(y,v)}function h(m,y,v,w){const E=m.value,_=y+"_"+v;if(Array.isArray(E)){w[_]===void 0&&(w[_]=[]);const S=w[_];let N=!1;for(let R=0;R<E.length;R++)p(E[R],S,R)===!0&&(N=!0);return N}return p(E,w,_)}function p(m,y,v){if(y[v]===void 0)return typeof m=="number"||typeof m=="boolean"?y[v]=m:ArrayBuffer.isView(m)?y[v]=m.slice():y[v]=m.clone(),!0;{const w=y[v];if(typeof m=="number"||typeof m=="boolean"){if(w!==m)return y[v]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(w.equals(m)===!1)return w.copy(m),!0}}return!1}function x(m){const y=m.uniforms;let v=0;const w=16;for(let _=0,S=y.length;_<S;_++){const N=Array.isArray(y[_])?y[_]:[y[_]];for(let R=0,T=N.length;R<T;R++){const C=N[R],F=Array.isArray(C.value)?C.value:[C.value],I=Array.isArray(y[_])||Array.isArray(C.value);let G=v;for(let H=0,V=F.length;H<V;H++){const L=F[H],B=M(L,I),X=v%w,ne=X%B.boundary,de=X+ne;v+=ne,de!==0&&w-de<B.storage&&(v+=w-de),H===0&&(G=v),v+=B.storage}const K=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new K((v-G)/Float32Array.BYTES_PER_ELEMENT),C.__offset=G}}const E=v%w;return E>0&&(v+=w-E),m.__size=v,m.__cache={},this}function M(m,y){const v={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(v.boundary=4,v.storage=4):m.isVector2?(v.boundary=8,v.storage=8):m.isVector3||m.isColor?(v.boundary=16,v.storage=12):m.isVector4?(v.boundary=16,v.storage=16):m.isMatrix3?(v.boundary=16,v.storage=48):m.isMatrix4?(v.boundary=16,v.storage=64):m.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(v.boundary=16,v.storage=m.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",m),y===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(m){const y=m.target;y.removeEventListener("dispose",g),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function f(){for(const m in r)n.deleteBuffer(r[m]);r={},s={}}return{bind:o,update:a,dispose:f}}const yR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ni=null;function SR(){return Ni===null&&(Ni=new yx(yR,16,16,ys,Rn),Ni.name="DFG_LUT",Ni.minFilter=Fn,Ni.magFilter=Fn,Ni.wrapS=tr,Ni.wrapT=tr,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}class MR{constructor(e={}){const{canvas:t=o1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:p=$n}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=o;const M=p,g=new Set([Pp,Cp,Rp]),f=new Set([$n,Hi,Ba,go,Tp,Ap]),m=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const _=[],S=[];let N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let T=!1,C=null,F=null,I=null,G=null;this._outputColorSpace=qn;let K=0,H=0,V=null,L=-1,B=null;const X=new Nt,ne=new Nt;let de=null;const W=new Ve(0);let ce=0,ge=t.width,re=t.height,ae=1,Ne=null,je=null;const Oe=new Nt(0,0,ge,re),Xe=new Nt(0,0,ge,re);let Ge=!1;const oe=new Ha,Se=new Up;let Me=!1,pe=!1;const Te=new xt,qe=new O,ze=new Nt,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Qe=!1;function ot(){return V===null?ae:1}let z=i;function Ct(b,k){return t.getContext(b,k)}let Ye,pt,Ae,gt,Ie,We,P,A,Y,ue,se,ye,Ee,ee,ie,ve,D,te,j,we,xe,U,J;try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${vp}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",_e,!1),z===null){const k="webgl2";if(z=Ct(k,b),z===null)throw Ct(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}le()}catch(b){throw t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),ht("WebGLRenderer: "+b.message),b}function le(){Ye=new TA(z),Ye.init(),xe=new hR(z,Ye),pt=new pA(z,Ye,e,xe),Ae=new cR(z,Ye),pt.reversedDepthBuffer&&h&&Ae.buffers.depth.setReversed(!0),F=z.createFramebuffer(),I=z.createFramebuffer(),G=z.createFramebuffer(),gt=new RA(z),Ie=new Zb,We=new fR(z,Ye,Ae,Ie,pt,xe,gt),P=new wA(R),A=new PE(z),U=new hA(z,A),Y=new AA(z,A,gt,U),ue=new PA(z,Y,A,U,gt),te=new CA(z,pt,We),ie=new mA(Ie),se=new Kb(R,P,Ye,pt,U,ie),ye=new _R(R,Ie),Ee=new Qb,ee=new rR(Ye),D=new fA(R,P,Ae,ue,x,l),ve=new uR(R,ue,pt),J=new xR(z,gt,pt,Ae),j=new dA(z,Ye,gt),we=new bA(z,Ye,gt),gt.programs=se.programs,R.capabilities=pt,R.extensions=Ye,R.properties=Ie,R.renderLists=Ee,R.shadowMap=ve,R.state=Ae,R.info=gt}M!==$n&&(N=new NA(M,t.width,t.height,a,r,s));const q=new gR(R,z);this.xr=q,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const b=Ye.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ye.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(b){b!==void 0&&(ae=b,this.setSize(ge,re,!1))},this.getSize=function(b){return b.set(ge,re)},this.setSize=function(b,k,Q=!0){if(q.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=b,re=k,t.width=Math.floor(b*ae),t.height=Math.floor(k*ae),Q===!0&&(t.style.width=b+"px",t.style.height=k+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(ge*ae,re*ae).floor()},this.setDrawingBufferSize=function(b,k,Q){ge=b,re=k,ae=Q,t.width=Math.floor(b*Q),t.height=Math.floor(k*Q),this.setViewport(0,0,b,k)},this.setEffects=function(b){if(M===$n){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let k=0;k<b.length;k++)if(b[k].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(X)},this.getViewport=function(b){return b.copy(Oe)},this.setViewport=function(b,k,Q,$){b.isVector4?Oe.set(b.x,b.y,b.z,b.w):Oe.set(b,k,Q,$),Ae.viewport(X.copy(Oe).multiplyScalar(ot()).round())},this.getScissor=function(b){return b.copy(Xe)},this.setScissor=function(b,k,Q,$){b.isVector4?Xe.set(b.x,b.y,b.z,b.w):Xe.set(b,k,Q,$),Ae.scissor(ne.copy(Xe).multiplyScalar(ot()).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(b){Ae.setScissorTest(Ge=b)},this.setOpaqueSort=function(b){Ne=b},this.setTransparentSort=function(b){je=b},this.getClearColor=function(b){return b.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(b=!0,k=!0,Q=!0){let $=0;if(b){let Z=!1;if(V!==null){const Re=V.texture.format;Z=g.has(Re)}if(Z){const Re=V.texture.type,Fe=f.has(Re),be=D.getClearColor(),Le=D.getClearAlpha(),He=be.r,Ze=be.g,at=be.b;Fe?(m[0]=He,m[1]=Ze,m[2]=at,m[3]=Le,z.clearBufferuiv(z.COLOR,0,m)):(y[0]=He,y[1]=Ze,y[2]=at,y[3]=Le,z.clearBufferiv(z.COLOR,0,y))}else $|=z.COLOR_BUFFER_BIT}k&&($|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&($|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&z.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),C=b},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),D.dispose(),Ee.dispose(),ee.dispose(),We.dispose(),Ie.dispose(),P.dispose(),ue.dispose(),Y.dispose(),U.dispose(),J.dispose(),se.dispose(),q.dispose(),q.removeEventListener("sessionstart",Wi),q.removeEventListener("sessionend",Ci),zt.stop()};function he(b){b.preventDefault(),v0("WebGLRenderer: Context Lost."),T=!0}function Ue(){v0("WebGLRenderer: Context Restored."),T=!1;const b=gt.autoReset,k=ve.enabled,Q=ve.autoUpdate,$=ve.needsUpdate,Z=ve.type;le(),gt.autoReset=b,ve.enabled=k,ve.autoUpdate=Q,ve.needsUpdate=$,ve.type=Z}function _e(b){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function et(b){const k=b.target;k.removeEventListener("dispose",et),yt(k)}function yt(b){At(b),Ie.remove(b)}function At(b){const k=Ie.get(b).programs;k!==void 0&&(k.forEach(function(Q){se.releaseProgram(Q)}),b.isShaderMaterial&&se.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,Q,$,Z,Re){k===null&&(k=Je);const Fe=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,be=Kx(b,k,Q,$,Z);Ae.setMaterial($,Fe);let Le=Q.index,He=1;if($.wireframe===!0){if(Le=Y.getWireframeAttribute(Q),Le===void 0)return;He=2}const Ze=Q.drawRange,at=Q.attributes.position;let ke=Ze.start*He,lt=(Ze.start+Ze.count)*He;Re!==null&&(ke=Math.max(ke,Re.start*He),lt=Math.min(lt,(Re.start+Re.count)*He)),Le!==null?(ke=Math.max(ke,0),lt=Math.min(lt,Le.count)):at!=null&&(ke=Math.max(ke,0),lt=Math.min(lt,at.count));const Ht=lt-ke;if(Ht<0||Ht===1/0)return;U.setup(Z,$,be,Q,Le);let St,_t=j;if(Le!==null&&(St=A.get(Le),_t=we,_t.setIndex(St)),Z.isMesh)$.wireframe===!0?(Ae.setLineWidth($.wireframeLinewidth*ot()),_t.setMode(z.LINES)):_t.setMode(z.TRIANGLES);else if(Z.isLine){let ln=$.linewidth;ln===void 0&&(ln=1),Ae.setLineWidth(ln*ot()),Z.isLineSegments?_t.setMode(z.LINES):Z.isLineLoop?_t.setMode(z.LINE_LOOP):_t.setMode(z.LINE_STRIP)}else Z.isPoints?_t.setMode(z.POINTS):Z.isSprite&&_t.setMode(z.TRIANGLES);if(Z.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))_t.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const ln=Z._multiDrawStarts,Be=Z._multiDrawCounts,yn=Z._multiDrawCount,dt=Le?A.get(Le).bytesPerElement:1,Kr=Ie.get($).currentProgram.getUniforms();for(let un=0;un<yn;un++)Kr.setValue(z,"_gl_DrawID",un),_t.render(ln[un]/dt,Be[un])}else if(Z.isInstancedMesh)_t.renderInstances(ke,Ht,Z.count);else if(Q.isInstancedBufferGeometry){const ln=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Be=Math.min(Q.instanceCount,ln);_t.renderInstances(ke,Ht,Be)}else _t.render(ke,Ht)};function Bt(b,k,Q,$){C!==null&&b.isNodeMaterial&&C.setObject($,b),Me===!0&&ie.setState(b,Q,!1),b.transparent===!0&&b.side===Yn&&b.forceSinglePass===!1?(b.side=bn,b.needsUpdate=!0,No(b,k,$),b.side=zi,b.needsUpdate=!0,No(b,k,$),b.side=Yn):No(b,k,$)}this.compile=function(b,k,Q=null){Q===null&&(Q=b),C!==null&&C.renderStart(b,k,Q),E=ee.get(Q),E.init(k),S.push(E),Q.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(E.pushLight(Z),Z.castShadow&&E.pushShadow(Z))}),b!==Q&&b.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(E.pushLight(Z),Z.castShadow&&E.pushShadow(Z))}),E.setupLights(),C!==null&&C.updateLights(E.state.lightsArray),pe=this.localClippingEnabled,Me=ie.init(this.clippingPlanes,pe),Me===!0&&ie.setGlobalState(this.clippingPlanes,k),C!==null&&ve.render(E.state.shadowsArray,Q,k);const $=new Set;return b.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Re=Z.material;if(Re)if(Array.isArray(Re))for(let Fe=0;Fe<Re.length;Fe++){const be=Re[Fe];Bt(be,Q,k,Z),$.add(be)}else Bt(Re,Q,k,Z),$.add(Re)}),E=S.pop(),C!==null&&C.renderEnd(),$},this.compileAsync=function(b,k,Q=null){const $=this.compile(b,k,Q);return new Promise(Z=>{function Re(){if($.forEach(function(Fe){const Le=Ie.get(Fe).currentProgram;(Le===void 0||Le.isReady())&&$.delete(Fe)}),$.size===0){Z(b);return}setTimeout(Re,10)}Ye.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let xn=null;function Hn(b){xn&&xn(b)}function Wi(){zt.stop()}function Ci(){zt.start()}const zt=new Ox;zt.setAnimationLoop(Hn),typeof self<"u"&&zt.setContext(self),this.setAnimationLoop=function(b){xn=b,q.setAnimationLoop(b),b===null?zt.stop():zt.start()},q.addEventListener("sessionstart",Wi),q.addEventListener("sessionend",Ci),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;C!==null&&C.renderStart(b,k);const Q=q.enabled===!0&&q.isPresenting===!0,$=N!==null&&(V===null||Q)&&N.begin(R,V);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(q.cameraAutoUpdate===!0&&q.updateCamera(k),k=q.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,k,V),E=ee.get(b,S.length),E.init(k),E.state.textureUnits=We.getTextureUnits(),S.push(E),Te.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Se.setFromArrayCamera(k):oe.setFromProjectionMatrix(Te,Ei,k.reversedDepth),pe=this.localClippingEnabled,Me=ie.init(this.clippingPlanes,pe),w=Ee.get(b,_.length),w.init(),_.push(w),this.info.render.frame++,q.enabled===!0&&q.isPresenting===!0){const Fe=R.xr.getDepthSensingMesh();Fe!==null&&Gn(Fe,k,-1/0,R.sortObjects)}Gn(b,k,0,R.sortObjects),w.finish(),C!==null&&C.updateLights(E.state.lightsArray),R.sortObjects===!0&&w.sort(Ne,je),Qe=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Qe&&D.addToRenderList(w,b),this.info.autoReset===!0&&this.info.reset(),Me===!0&&ie.beginShadows();const Z=E.state.shadowsArray;if(ve.render(Z,b,k),Me===!0&&ie.endShadows(),($&&N.hasRenderPass())===!1){const Fe=w.opaque,be=w.transmissive;if(E.setupLights(),k.isArrayCamera){const Le=k.cameras;if(be.length>0)for(let He=0,Ze=Le.length;He<Ze;He++){const at=Le[He];ei(Fe,be,b,at)}Qe&&D.render(b);for(let He=0,Ze=Le.length;He<Ze;He++){const at=Le[He];ui(w,b,at,at.viewport)}}else be.length>0&&ei(Fe,be,b,k),Qe&&D.render(b),ui(w,b,k)}V!==null&&H===0&&(We.updateMultisampleRenderTarget(V),We.updateRenderTargetMipmap(V)),$&&N.end(R),b.isScene===!0&&b.onAfterRender(R,b,k),U.resetDefaultState(),L=-1,B=null,S.pop(),S.length>0?(E=S[S.length-1],We.setTextureUnits(E.state.textureUnits),Me===!0&&ie.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,C!==null&&C.renderEnd()};function Gn(b,k,Q,$){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)Q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){const Fe=k.isArrayCamera?Se:oe;if(!b.frustumCulled||b.intersectsFrustum(Fe)){$&&ze.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Te);const be=ue.update(b),Le=b.material;Le.visible&&w.push(b,be,Le,Q,ze.z,null,k)}}else if(b.isMesh||b.isLine||b.isPoints){const Fe=k.isArrayCamera?Se:oe;if(!b.frustumCulled||b.intersectsFrustum(Fe)){const be=ue.update(b),Le=b.material;if($&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ze.copy(b.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),ze.copy(be.boundingSphere.center)),ze.applyMatrix4(b.matrixWorld).applyMatrix4(Te)),Array.isArray(Le)){const He=be.groups;for(let Ze=0,at=He.length;Ze<at;Ze++){const ke=He[Ze],lt=Le[ke.materialIndex];lt&&lt.visible&&w.push(b,be,lt,Q,ze.z,ke,k)}}else Le.visible&&w.push(b,be,Le,Q,ze.z,null,k)}}}const Re=b.children;for(let Fe=0,be=Re.length;Fe<be;Fe++)Gn(Re[Fe],k,Q,$)}function ui(b,k,Q,$){const{opaque:Z,transmissive:Re,transparent:Fe}=b;E.setupLightsView(Q),Me===!0&&ie.setGlobalState(R.clippingPlanes,Q),$&&Ae.viewport(X.copy($)),Z.length>0&&ci(Z,k,Q),Re.length>0&&ci(Re,k,Q),Fe.length>0&&ci(Fe,k,Q),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function ei(b,k,Q,$){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[$.id]===void 0){const ke=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[$.id]=new Cn(1,1,{generateMipmaps:!0,type:ke?Rn:$n,minFilter:Rr,samples:Math.max(4,pt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}const Re=E.state.transmissionRenderTarget[$.id],Fe=$.viewport||X;Re.setSize(Fe.z*R.transmissionResolutionScale,Fe.w*R.transmissionResolutionScale);const be=R.getRenderTarget(),Le=R.getActiveCubeFace(),He=R.getActiveMipmapLevel();R.setRenderTarget(Re),R.getClearColor(W),ce=R.getClearAlpha(),ce<1&&R.setClearColor(16777215,.5),R.clear(),Qe&&D.render(Q);const Ze=R.toneMapping;R.toneMapping=rr;const at=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),E.setupLightsView($),Me===!0&&ie.setGlobalState(R.clippingPlanes,$),ci(b,Q,$),We.updateMultisampleRenderTarget(Re),We.updateRenderTargetMipmap(Re),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let lt=0,Ht=k.length;lt<Ht;lt++){const St=k[lt],{object:_t,geometry:ln,material:Be,group:yn}=St;if(Be.side===Yn&&_t.layers.test($.layers)){const dt=Be.side;Be.side=bn,Be.needsUpdate=!0,Kp(_t,Q,$,ln,Be,yn),Be.side=dt,Be.needsUpdate=!0,ke=!0}}ke===!0&&(We.updateMultisampleRenderTarget(Re),We.updateRenderTargetMipmap(Re))}R.setRenderTarget(be,Le,He),R.setClearColor(W,ce),at!==void 0&&($.viewport=at),R.toneMapping=Ze}function ci(b,k,Q){const $=k.isScene===!0?k.overrideMaterial:null;for(let Z=0,Re=b.length;Z<Re;Z++){const Fe=b[Z],{object:be,geometry:Le,group:He}=Fe;let Ze=Fe.material;Ze.allowOverride===!0&&$!==null&&(Ze=$),be.layers.test(Q.layers)&&Kp(be,k,Q,Le,Ze,He)}}function Kp(b,k,Q,$,Z,Re){C!==null&&Z.isNodeMaterial&&C.setObject(b,Z),b.onBeforeRender(R,k,Q,$,Z,Re),b.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Z.onBeforeRender(R,k,Q,$,b,Re),Z.transparent===!0&&Z.side===Yn&&Z.forceSinglePass===!1?(Z.side=bn,Z.needsUpdate=!0,R.renderBufferDirect(Q,k,$,Z,b,Re),Z.side=zi,Z.needsUpdate=!0,R.renderBufferDirect(Q,k,$,Z,b,Re),Z.side=Yn):R.renderBufferDirect(Q,k,$,Z,b,Re),b.onAfterRender(R,k,Q,$,Z,Re)}function Zp(b){let k=0;for(const Q of b)Q.texture!==null&&k++;return k}function No(b,k,Q){k.isScene!==!0&&(k=Je);const $=Ie.get(b),Z=E.state.lights,Re=E.state.shadowsArray,Fe=Z.state.version,be=se.getParameters(b,Z.state,Re,k,Q,E.state.lightProbeGridArray),Le=se.getProgramCacheKey(be);let He=$.programs;$.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?k.environment:null,$.fog=k.fog;const Ze=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;$.envMap=P.get(b.envMap||$.environment,Ze),$.envMapRotation=$.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,He===void 0&&(b.addEventListener("dispose",et),He=new Map,$.programs=He,$.programVariants=new Map);let at=He.get(Le);if(at!==void 0){if($.currentProgram===at&&$.lightsStateVersion===Fe)return Qp(b,be),at}else be.uniforms=se.getUniforms(b),C!==null&&b.isNodeMaterial&&C.build(b,Q,be),b.onBeforeCompile(be,R),at=se.acquireProgram(be,Le),He.set(Le,at),$.uniforms=be.uniforms;const ke=$.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ke.clippingPlanes=ie.uniform),Qp(b,be),$.needsLights=Jx(b),$.lightsStateVersion=Fe,$.needsLights&&(ke.ambientLightColor.value=Z.state.ambient,ke.lightProbe.value=Z.state.probe,ke.sunLights.value=Z.state.sun,ke.sunLightShadows.value=Z.state.sunShadow,ke.directionalLights.value=Z.state.directional,ke.directionalLightShadows.value=Z.state.directionalShadow,ke.spotLights.value=Z.state.spot,ke.spotLightShadows.value=Z.state.spotShadow,ke.rectAreaLights.value=Z.state.rectArea,ke.ltc_1.value=Z.state.rectAreaLTC1,ke.ltc_2.value=Z.state.rectAreaLTC2,ke.pointLights.value=Z.state.point,ke.pointLightShadows.value=Z.state.pointShadow,ke.hemisphereLights.value=Z.state.hemi,ke.sunShadowMatrix.value=Z.state.sunShadowMatrix,ke.sunShadowCascade.value=Z.state.sunShadowCascade,ke.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,ke.spotLightMatrix.value=Z.state.spotLightMatrix,ke.spotLightMap.value=Z.state.spotLightMap,ke.pointShadowMatrix.value=Z.state.pointShadowMatrix),$.numLightProbeGrids=Zp(E.state.lightProbeGridArray),$.currentProgram=at,$.uniformsList=null,at}function $x(b,k,Q,$,Z){const Re=Ie.get(b),Fe=Re.currentProgram.id+","+$+","+Z;let be=Re.programVariants.get(Fe);return be===void 0?(be=No(b,k,Q),Re.programVariants.set(Fe,be)):(Re.currentProgram=be,Re.uniformsList=null,Re.outputColorSpace=$,Re.toneMapping=Z),be}function Jp(b){if(b.uniformsList===null){const k=b.currentProgram.getUniforms();b.uniformsList=_u.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function Qp(b,k){const Q=Ie.get(b);Q.outputColorSpace=k.outputColorSpace,Q.batching=k.batching,Q.batchingColor=k.batchingColor,Q.instancing=k.instancing,Q.instancingColor=k.instancingColor,Q.instancingMorph=k.instancingMorph,Q.skinning=k.skinning,Q.morphTargets=k.morphTargets,Q.morphNormals=k.morphNormals,Q.morphColors=k.morphColors,Q.morphTargetsCount=k.morphTargetsCount,Q.numClippingPlanes=k.numClippingPlanes,Q.numIntersection=k.numClipIntersection,Q.vertexAlphas=k.vertexAlphas,Q.vertexTangents=k.vertexTangents,Q.toneMapping=k.toneMapping}function Kx(b,k,Q,$,Z){k.isScene!==!0&&(k=Je),We.resetTextureUnits();const Re=k.fog,Fe=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?k.environment:null,be=V===null?R.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ut.workingColorSpace,Le=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,He=P.get($.envMap||Fe,Le),Ze=$.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,at=!!Q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),ke=!!Q.morphAttributes.position,lt=!!Q.morphAttributes.normal,Ht=!!Q.morphAttributes.color;let St=rr;$.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(St=R.toneMapping);const _t=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ln=_t!==void 0?_t.length:0,Be=Ie.get($),yn=E.state.lights;if(Me===!0&&(pe===!0||b!==B)){const Pt=b===B&&$.id===L;ie.setState($,b,Pt)}let dt=!1,Kr=!1;$.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==yn.state.version||Z.isBatchedMesh&&Be.batching===!1||!Z.isBatchedMesh&&Be.batching===!0||Z.isBatchedMesh&&Be.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Be.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Be.instancing===!1||!Z.isInstancedMesh&&Be.instancing===!0||Z.isSkinnedMesh&&Be.skinning===!1||!Z.isSkinnedMesh&&Be.skinning===!0||Z.isInstancedMesh&&Be.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Be.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Be.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Be.instancingMorph===!1&&Z.morphTexture!==null||Be.envMap!==He||$.fog===!0&&Be.fog!==Re||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ie.numPlanes||Be.numIntersection!==ie.numIntersection)||Be.vertexAlphas!==Ze||Be.vertexTangents!==at||Be.morphTargets!==ke||Be.morphNormals!==lt||Be.morphColors!==Ht||Be.morphTargetsCount!==ln||Be.numLightProbeGrids!==Zp(E.state.lightProbeGridArray)?dt=!0:(Be.outputColorSpace!==be||Be.toneMapping!==St)&&(Kr=!0):(dt=!0,Be.__version=$.version);let un=Be.currentProgram;(dt===!0||Kr===!0)&&(un=Kr===!0?$x($,k,Z,be,St):No($,k,Z),C&&$.isNodeMaterial&&C.onUpdateProgram($,un,Be));let il=!1,hr=!1,Zr=!1;const ct=un.getUniforms(),nn=Be.uniforms;if(Ae.useProgram(un.program)&&(il=!0,hr=!0,Zr=!0),$.id!==L&&(L=$.id,hr=!0),il||B!==b){Ae.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ct.setValue(z,"projectionMatrix",b.projectionMatrix),ct.setValue(z,"viewMatrix",b.matrixWorldInverse);const Jt=ct.map.cameraPosition;Jt!==void 0&&Jt.setValue(z,qe.setFromMatrixPosition(b.matrixWorld)),pt.logarithmicDepthBuffer&&ct.setValue(z,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ct.setValue(z,"isOrthographic",b.isOrthographicCamera===!0),B!==b&&(B=b,hr=!0,Zr=!0)}if(Be.needsLights&&(yn.state.sunShadowMap.length>0&&ct.setValue(z,"sunShadowMap",yn.state.sunShadowMap,We),yn.state.directionalShadowMap.length>0&&ct.setValue(z,"directionalShadowMap",yn.state.directionalShadowMap,We),yn.state.spotShadowMap.length>0&&ct.setValue(z,"spotShadowMap",yn.state.spotShadowMap,We),yn.state.pointShadowMap.length>0&&ct.setValue(z,"pointShadowMap",yn.state.pointShadowMap,We)),Z.isSkinnedMesh){ct.setOptional(z,Z,"bindMatrix"),ct.setOptional(z,Z,"bindMatrixInverse");const Pt=Z.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),ct.setValue(z,"boneTexture",Pt.boneTexture,We))}Z.isBatchedMesh&&(ct.setOptional(z,Z,"batchingTexture"),ct.setValue(z,"batchingTexture",Z._matricesTexture,We),ct.setOptional(z,Z,"batchingIdTexture"),ct.setValue(z,"batchingIdTexture",Z._indirectTexture,We),ct.setOptional(z,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ct.setValue(z,"batchingColorTexture",Z._colorsTexture,We));const fi=Q.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&te.update(Z,Q,un),(hr||Be.receiveShadow!==Z.receiveShadow)&&(Be.receiveShadow=Z.receiveShadow,ct.setValue(z,"receiveShadow",Z.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&k.environment!==null&&(nn.envMapIntensity.value=k.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=SR()),hr){if(ct.setValue(z,"toneMappingExposure",R.toneMappingExposure),Be.needsLights&&Zx(nn,Zr),Re&&$.fog===!0&&ye.refreshFogUniforms(nn,Re),ye.refreshMaterialUniforms(nn,$,ae,re,E.state.transmissionRenderTarget[b.id]),Be.needsLights&&Be.numLightProbeGrids>0){const Pt=v;let Jt=0;for(const Xi of E.state.lightProbeGridArray)Xi.texture!==null&&(Pt.textures[Jt]=Xi.texture,Pt.min[Jt]=Xi.boundingBox.min,Pt.max[Jt]=Xi.boundingBox.max,Pt.resolution[Jt]=Xi.resolution,Jt++);for(const Xi in Pt)Pt[Xi].length=Jt;nn.probesSH.value=Pt.textures,nn.probesMin.value=Pt.min,nn.probesMax.value=Pt.max,nn.probesResolution.value=Pt.resolution}_u.upload(z,Jp(Be),nn,We)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(_u.upload(z,Jp(Be),nn,We),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ct.setValue(z,"center",Z.center),ct.setValue(z,"modelViewMatrix",Z.modelViewMatrix),ct.setValue(z,"normalMatrix",Z.normalMatrix),ct.setValue(z,"modelMatrix",Z.matrixWorld),$.uniformsGroups!==void 0){const Pt=$.uniformsGroups;for(let Jt=0,Xi=Pt.length;Jt<Xi;Jt++){const em=Pt[Jt];J.update(em,un),J.bind(em,un)}}return un}function Zx(b,k){b.ambientLightColor.needsUpdate=k,b.lightProbe.needsUpdate=k,b.sunLights.needsUpdate=k,b.sunLightShadows.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function Jx(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(b,k,Q){const $=Ie.get(b);$.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ie.get(b.texture).__webglTexture=k,Ie.get(b.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Q,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,k){const Q=Ie.get(b);Q.__webglFramebuffer=k,Q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(b,k=0,Q=0){V=b,K=k,H=Q;let $=null,Z=!1,Re=!1;if(b){const be=Ie.get(b);if(be.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(z.FRAMEBUFFER,be.__webglFramebuffer),X.copy(b.viewport),ne.copy(b.scissor),de=b.scissorTest,Ae.viewport(X),Ae.scissor(ne),Ae.setScissorTest(de),L=-1;return}else if(be.__webglFramebuffer===void 0)We.setupRenderTarget(b);else if(be.__hasExternalTextures)We.rebindTextures(b,Ie.get(b.texture).__webglTexture,Ie.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ze=b.depthTexture;if(be.__boundDepthTexture!==Ze){if(Ze!==null&&Ie.has(Ze)&&(b.width!==Ze.image.width||b.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(b)}}const Le=b.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Re=!0);const He=Ie.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(He[k])?$=He[k][Q]:$=He[k],Z=!0):b.samples>0&&We.useMultisampledRTT(b)===!1?$=Ie.get(b).__webglMultisampledFramebuffer:Array.isArray(He)?$=He[Q]:$=He,X.copy(b.viewport),ne.copy(b.scissor),de=b.scissorTest}else X.copy(Oe).multiplyScalar(ae).floor(),ne.copy(Xe).multiplyScalar(ae).floor(),de=Ge;if(Q!==0&&($=F),Ae.bindFramebuffer(z.FRAMEBUFFER,$)&&Ae.drawBuffers(b,$),Ae.viewport(X),Ae.scissor(ne),Ae.setScissorTest(de),Z){const be=Ie.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,be.__webglTexture,Q)}else if(Re){const be=k;for(let Le=0;Le<b.textures.length;Le++){const He=Ie.get(b.textures[Le]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Le,He.__webglTexture,Q,be)}}else if(b!==null&&Q!==0){const be=Ie.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,be.__webglTexture,Q)}L=-1};function jp(b){const k=Ie.get(b);return(k.__readFormat!==b.format||k.__readType!==b.type)&&(k.__readFormat=b.format,k.__readType=b.type,k.__formatReadable=pt.textureFormatReadable(b.format),k.__typeReadable=pt.textureTypeReadable(b.type)),k}this.readRenderTargetPixels=function(b,k,Q,$,Z,Re,Fe,be=0){if(!(b&&b.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Ie.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Fe!==void 0&&(Le=Le[Fe],Array.isArray(Le)&&(Le=Le[0])),Le){Ae.bindFramebuffer(z.FRAMEBUFFER,Le);try{const He=b.textures[be],Ze=He.format,at=He.type;b.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+be);const ke=jp(He);if(ke.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-$&&Q>=0&&Q<=b.height-Z&&z.readPixels(k,Q,$,Z,xe.convert(Ze),xe.convert(at),Re)}finally{const He=V!==null?Ie.get(V).__webglFramebuffer:null;Ae.bindFramebuffer(z.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(b,k,Q,$,Z,Re,Fe,be=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Ie.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Fe!==void 0&&(Le=Le[Fe],Array.isArray(Le)&&(Le=Le[0])),Le)if(k>=0&&k<=b.width-$&&Q>=0&&Q<=b.height-Z){Ae.bindFramebuffer(z.FRAMEBUFFER,Le);const He=b.textures[be],Ze=He.format,at=He.type;b.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+be);const ke=jp(He);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const lt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,lt),z.bufferData(z.PIXEL_PACK_BUFFER,Re.byteLength,z.STREAM_READ),z.readPixels(k,Q,$,Z,xe.convert(Ze),xe.convert(at),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const Ht=V!==null?Ie.get(V).__webglFramebuffer:null;Ae.bindFramebuffer(z.FRAMEBUFFER,Ht);const St=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await a1(z,St,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,lt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Re),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(lt),z.deleteSync(St),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,k=null,Q=0){const $=Math.pow(2,-Q),Z=Math.floor(b.image.width*$),Re=Math.floor(b.image.height*$),Fe=k!==null?k.x:0,be=k!==null?k.y:0;We.setTexture2D(b,0),z.copyTexSubImage2D(z.TEXTURE_2D,Q,0,0,Fe,be,Z,Re),Ae.unbindTexture()},this.copyTextureToTexture=function(b,k,Q=null,$=null,Z=0,Re=0){let Fe,be,Le,He,Ze,at,ke,lt,Ht;const St=b.isCompressedTexture?b.mipmaps[Re]:b.image;if(Q!==null)Fe=Q.max.x-Q.min.x,be=Q.max.y-Q.min.y,Le=Q.isBox3?Q.max.z-Q.min.z:1,He=Q.min.x,Ze=Q.min.y,at=Q.isBox3?Q.min.z:0;else{const ct=Math.pow(2,-Z);Fe=Math.floor(St.width*ct),be=Math.floor(St.height*ct),b.isDataArrayTexture?Le=St.depth:b.isData3DTexture?Le=Math.floor(St.depth*ct):Le=1,He=0,Ze=0,at=0}$!==null?(ke=$.x,lt=$.y,Ht=$.z):(ke=0,lt=0,Ht=0);const _t=xe.convert(k.format),ln=xe.convert(k.type);let Be;k.isData3DTexture?(We.setTexture3D(k,0),Be=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(We.setTexture2DArray(k,0),Be=z.TEXTURE_2D_ARRAY):(We.setTexture2D(k,0),Be=z.TEXTURE_2D),Ae.activeTexture(z.TEXTURE0),Ae.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),Ae.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Ae.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);const yn=Ae.getParameter(z.UNPACK_ROW_LENGTH),dt=Ae.getParameter(z.UNPACK_IMAGE_HEIGHT),Kr=Ae.getParameter(z.UNPACK_SKIP_PIXELS),un=Ae.getParameter(z.UNPACK_SKIP_ROWS),il=Ae.getParameter(z.UNPACK_SKIP_IMAGES);Ae.pixelStorei(z.UNPACK_ROW_LENGTH,St.width),Ae.pixelStorei(z.UNPACK_IMAGE_HEIGHT,St.height),Ae.pixelStorei(z.UNPACK_SKIP_PIXELS,He),Ae.pixelStorei(z.UNPACK_SKIP_ROWS,Ze),Ae.pixelStorei(z.UNPACK_SKIP_IMAGES,at);const hr=b.isDataArrayTexture||b.isData3DTexture,Zr=k.isDataArrayTexture||k.isData3DTexture;if(b.isDepthTexture){const ct=Ie.get(b),nn=Ie.get(k),fi=Ie.get(ct.__renderTarget),Pt=Ie.get(nn.__renderTarget);Ae.bindFramebuffer(z.READ_FRAMEBUFFER,fi.__webglFramebuffer),Ae.bindFramebuffer(z.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Jt=0;Jt<Le;Jt++)hr&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ie.get(b).__webglTexture,Z,at+Jt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ie.get(k).__webglTexture,Re,Ht+Jt)),z.blitFramebuffer(He,Ze,He+Fe,Ze+be,ke,lt,ke+Fe,lt+be,z.DEPTH_BUFFER_BIT,z.NEAREST);Ae.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Z!==0||b.isRenderTargetTexture||Ie.has(b)){const ct=Ie.get(b),nn=Ie.get(k);Ae.bindFramebuffer(z.READ_FRAMEBUFFER,I),Ae.bindFramebuffer(z.DRAW_FRAMEBUFFER,G);for(let fi=0;fi<Le;fi++)hr?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ct.__webglTexture,Z,at+fi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ct.__webglTexture,Z),Zr?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,nn.__webglTexture,Re,Ht+fi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,nn.__webglTexture,Re),Z!==0?z.blitFramebuffer(He,Ze,He+Fe,Ze+be,ke,lt,ke+Fe,lt+be,z.COLOR_BUFFER_BIT,z.NEAREST):Zr?z.copyTexSubImage3D(Be,Re,ke,lt,Ht+fi,He,Ze,Fe,be):z.copyTexSubImage2D(Be,Re,ke,lt,He,Ze,Fe,be);Ae.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Zr?b.isDataTexture||b.isData3DTexture?z.texSubImage3D(Be,Re,ke,lt,Ht,Fe,be,Le,_t,ln,St.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(Be,Re,ke,lt,Ht,Fe,be,Le,_t,St.data):z.texSubImage3D(Be,Re,ke,lt,Ht,Fe,be,Le,_t,ln,St):b.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Re,ke,lt,Fe,be,_t,ln,St.data):b.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Re,ke,lt,St.width,St.height,_t,St.data):z.texSubImage2D(z.TEXTURE_2D,Re,ke,lt,Fe,be,_t,ln,St);Ae.pixelStorei(z.UNPACK_ROW_LENGTH,yn),Ae.pixelStorei(z.UNPACK_IMAGE_HEIGHT,dt),Ae.pixelStorei(z.UNPACK_SKIP_PIXELS,Kr),Ae.pixelStorei(z.UNPACK_SKIP_ROWS,un),Ae.pixelStorei(z.UNPACK_SKIP_IMAGES,il),Re===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&z.generateMipmap(Be),Ae.unbindTexture()},this.initRenderTarget=function(b){Ie.get(b).__webglFramebuffer===void 0&&We.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?We.setTextureCube(b,0):b.isData3DTexture?We.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?We.setTexture2DArray(b,0):We.setTexture2D(b,0),Ae.unbindTexture()},this.resetState=function(){K=0,H=0,V=null,Ae.reset(),U.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}const it=[{name:"Copper",r:1,g:.27,b:.02,css:"#ff9a4a",angle:0,note:0},{name:"Cobalt",r:.04,g:.3,b:1,css:"#74b4ff",angle:Math.PI/2,note:1},{name:"Jade",r:.05,g:.85,b:.2,css:"#6bea8c",angle:Math.PI,note:2},{name:"Rose",r:1,g:.05,b:.42,css:"#ff7fb4",angle:-Math.PI/2,note:3}],gi={r:.62,g:.6,b:.66,css:"#d5d2da"},Ot=Math.PI*2;function ps(n,e){let t=(e-n)%Ot;return t>Math.PI&&(t-=Ot),t<-Math.PI&&(t+=Ot),t}const Vt=(n,e)=>Math.sin(n)*e,Wt=(n,e)=>-Math.cos(n)*e;function oo(n,e){const t=new el;if(n===0)return t.absarc(0,0,e*.95,0,Ot,!1),t;let i;return n===1?i=[[-.86,-.86],[.86,-.86],[.86,.86],[-.86,.86]]:n===2?i=[[-1.08,-.74],[1.08,-.74],[0,1.13]]:i=[[-.36,-1],[.36,-1],[.36,-.36],[1,-.36],[1,.36],[.36,.36],[.36,1],[-.36,1],[-.36,.36],[-1,.36],[-1,-.36],[-.36,-.36]],i.forEach(([r,s],o)=>{o===0?t.moveTo(r*e,s*e):t.lineTo(r*e,s*e)}),t.closePath(),t}function Sd(n,e,t){const i=oo(n,e);return i.holes.push(new Ku(oo(n,e*t).getPoints(24).reverse())),new So(i,24).rotateX(-Math.PI/2)}function vg(n,e){const t=[];for(let i=0;i<8;i+=1){const r=i/8*Ot,s=new el;s.absarc(0,0,n,r,r+Ot/13,!1),s.absarc(0,0,n*e,r+Ot/13,r,!0),s.closePath(),t.push(s)}return new So(t,8).rotateX(-Math.PI/2)}function ER(n){const e=new Bp(n,1),t=e.attributes.position;for(let i=0;i<t.count;i+=1){const r=t.getX(i),s=t.getY(i),o=t.getZ(i),a=1+.24*Math.sin(r*11.3+1)*Math.cos(o*9.1)+.14*Math.sin(s*17.7+r*5.3);t.setXYZ(i,r*a,s*a*.85,o*a)}return e.computeVertexNormals(),e}const _g=3.2,xg=.35,Tf=Math.PI/2;class wR{constructor(){this.angle=0,this.mould=0,this.px=0,this.py=1,this.gap=-1}reset(){this.angle=0,this.mould=0,this.px=0,this.py=1,this.gap=-1}face(e){this.mould=e,this.angle=it[e].angle}update(e){const{move:t,look:i}=e;if(Math.hypot(t.x,t.y)>xg){this.point(Math.atan2(t.x,t.y)),this.px=Math.sin(this.angle),this.py=Math.cos(this.angle);return}if(i.x===0&&i.y===0)return;this.px+=i.x*_g,this.py+=i.y*_g;const r=Math.hypot(this.px,this.py);r>1&&(this.px/=r,this.py/=r),r>xg&&this.point(Math.atan2(this.px,this.py))}point(e){const t=Math.round(e/Tf);let i=(t%4+4)%4;const r=ps(t*Tf,e);if(Math.abs(r)>Tf*.36){const s=(i+(r>0?1:3))%4,o=Math.min(i,s)*4+Math.max(i,s);(o===this.gap||i===this.mould)&&(i=o===this.gap?this.mould:s),this.gap=o,this.angle=it[i].angle+ps(it[i].angle,e)*.4}else this.gap=-1,this.angle=e;this.mould=i}}const rs=146.83,yg=[0,3,5,7,10,12,15,17,19,22,24],Et=n=>rs*Math.pow(2,yg[Math.max(0,Math.min(yg.length-1,n))]/12);function TR(n){const{ctx:e,out:t}=n.audio,i=e.createGain();i.gain.value=1.15;const r=e.createDynamicsCompressor();r.threshold.value=-14,r.ratio.value=5,i.connect(r).connect(t);const s=e.createBuffer(2,Math.floor(e.sampleRate*1.7),e.sampleRate);for(let v=0;v<2;v+=1){const w=s.getChannelData(v);for(let E=0;E<w.length;E+=1)w[E]=(Math.random()*2-1)*Math.pow(1-E/w.length,3.5)}const o=e.createConvolver();o.buffer=s;const a=e.createGain();a.gain.value=.22,i.connect(o).connect(a).connect(r);const l=e.createBuffer(1,e.sampleRate*2,e.sampleRate),u=l.getChannelData(0);for(let v=0;v<u.length;v+=1)u[v]=Math.random()*2-1;const c=e.createGain();c.gain.value=0,c.connect(t);const d=e.createBufferSource();d.buffer=l,d.loop=!0;const h=e.createBiquadFilter();h.type="lowpass",h.frequency.value=220;const p=e.createGain();p.gain.value=.5,d.connect(h).connect(p).connect(c),d.start();const x=e.createBiquadFilter();x.type="lowpass",x.frequency.value=180,x.Q.value=3;const M=e.createGain();M.gain.value=.16,x.connect(M).connect(c);for(const[v,w]of[[.5,-6],[.5,7],[.75,0]]){const E=e.createOscillator();E.type="sawtooth",E.frequency.value=rs*v,E.detune.value=w,E.connect(x),E.start()}const g=(v,w,E,_,S,N=0)=>{const R=e.currentTime+N,T=e.createOscillator();T.type=v,T.frequency.setValueAtTime(w,R),T.frequency.exponentialRampToValueAtTime(Math.max(20,E),R+_);const C=e.createGain();C.gain.setValueAtTime(1e-4,R),C.gain.exponentialRampToValueAtTime(S,R+.004),C.gain.exponentialRampToValueAtTime(1e-4,R+_),T.connect(C).connect(i),T.start(R),T.stop(R+_+.02)},f=(v,w,E,_,S,N,R=0)=>{const T=e.currentTime+R,C=e.createBufferSource();C.buffer=l;const F=e.createBiquadFilter();F.type=v,F.Q.value=_,F.frequency.setValueAtTime(w,T),F.frequency.exponentialRampToValueAtTime(Math.max(30,E),T+S);const I=e.createGain();I.gain.setValueAtTime(1e-4,T),I.gain.exponentialRampToValueAtTime(N,T+.008),I.gain.exponentialRampToValueAtTime(1e-4,T+S),C.connect(F).connect(I).connect(i),C.start(T,Math.random()*1.2),C.stop(T+S+.02)};let m=0,y=0;return{update(v,w,E){const _=e.currentTime;if(c.gain.setTargetAtTime(w?.42:.24,_,.4),h.frequency.setTargetAtTime(200+Math.min(900,(E-1)*260),_,.5),x.frequency.setTargetAtTime(170+Math.min(700,(E-1)*190),_,.5),!w){m=0,y=0;return}if(m-=v*Math.min(3.4,.75+E*.55),m>0)return;m+=.5;const S=y%4;y+=1,S===0?(g("sine",92,40,.24,.5),f("lowpass",500,120,.7,.1,.18)):f("bandpass",S===2?2300:4200,1800,5,.05,S===2?.1:.05),E>1.25&&S===2&&g("triangle",rs/2,rs/2,.2,.16),E>1.6&&S%2===1&&g("triangle",Et(y%8<4?1:2)/2,Et(1)/2,.14,.1)},start(){g("triangle",Et(0),Et(0),.3,.2),g("triangle",Et(3),Et(3),.5,.2,.1)},swing(){f("bandpass",500,1700,1.4,.15,.3)},whiff(v){f("lowpass",v?700:900,200,.8,v?.34:.18,v?.3:.14),v&&g("triangle",120,62,.26,.25)},ricochet(v){const w=Et(v+3)*2;for(const[E,_]of[[1,.34],[1.5,.2],[2.76,.16],[5.4,.08]])g("sine",w*E,w*E*1.004,1.1/Math.sqrt(E),_);f("highpass",2400,7e3,.7,.16,.42),g("sine",240,48,.2,.7)},bounce(v){const w=Et(v+5)*2;for(const[E,_]of[[1,.24],[2.4,.14],[4.1,.08]])g("sine",w*E,w*E,.45/Math.sqrt(E),_);f("highpass",4e3,6500,.7,.06,.26)},slag(v){if(f("lowpass",v?3200:1100,180,.7,v?.3:.24,.55),f("bandpass",1500,500,2,.12,.35,.03),v){g("triangle",Et(5),Et(5),.25,.2,.03);return}g("square",104,58,.3,.2),g("sine",88,40,.3,.6)},crumble(){f("lowpass",700,160,.8,.22,.12)},sweep(){[2,4,6,8].forEach((v,w)=>{g("triangle",Et(v),Et(v),.3,.18,w*.06)}),f("bandpass",700,4200,.9,.5,.12)},best(){[3,5,7,10].forEach((v,w)=>{g("triangle",Et(v),Et(v),.4,.2,w*.09),g("sine",Et(v)*2,Et(v)*2,.5,.08,w*.09)})},strike(v,w){const E=Et(v+3)*1.5,_=w?.95:.5;for(const[S,N]of[[1,.3],[2.32,.18],[3.87,.11],[5.61,.07]])g("sine",E*S,E*S*.997,_/Math.sqrt(S),N*(w?1.15:.85));f("highpass",3200,5200,.7,.07,.34),g("sine",180,60,.1,.4)},pour(v,w){f("bandpass",2600,500,.8,.4,.16);const E=Math.min(6,Math.floor(w/4))+v%2;g("triangle",Et(E+2),Et(E+2),.28,.2,.02),g("sine",Et(E+4),Et(E+4),.34,.14,.08)},reject(){g("square",150,92,.2,.12),g("square",159,97,.2,.1)},spill(v){g("sine",130,34,.4,.75),f("lowpass",900,160,.8,.28,.5),f("highpass",5200,2600,.6,.9,.12,.05),g("sawtooth",rs*(v>1?.94:1.06),rs*.7,.45,.1)},chain(v){for(let w=0;w<3;w+=1)g("triangle",Et(w*2+Math.min(4,v-2)),Et(w*2+Math.min(4,v-2)),.22,.15,.1+w*.07)},step(v){const w=rs*Math.pow(2,v%12/12);for(const E of[0,.22])g("sawtooth",w*1.5,w*1.5,.18,.12,E),g("sawtooth",w*1.51,w*1.51,.18,.1,E);f("bandpass",300,2600,.8,.8,.2)},over(){[4,3,1,0].forEach((v,w)=>g("triangle",Et(v),Et(v)*.98,.5,.22,.12+w*.17)),g("sine",70,28,1.3,.6,.1)}}}const us=1.8,wn=1.1,Tn=4.6,ss=.62,Qs=3,Af=9.4,AR=3.35,bf=.17,Sg=1.36,Mg=.13,bR=.17,RR=.4,CR=.14,PR=.06,LR=.13,Eg=.04,wg=.095,NR=.5,IR=75,Tg=.72,DR=.13,UR=1.2,Ag=.33,FR=40,OR=.45,kR=12,Zu=16,BR=200,_a=[{id:"easy",name:"Easy",start:1,rise:.1,pairsFrom:1,slagFrom:2,threesFrom:3,pay:1},{id:"hard",name:"Hard",start:1.25,rise:.12,pairsFrom:0,slagFrom:1,threesFrom:2,pay:1.5},{id:"max",name:"Max",start:1.5,rise:.15,pairsFrom:0,slagFrom:0,threesFrom:1,pay:2}];class ql{constructor(e,t,i=_a[0]){this.events=e,this.random=t,this.shift=i,this.time=0,this.score=0,this.chain=0,this.bestChain=0,this.poured=0,this.perfects=0,this.ricochets=0,this.smashed=0,this.sweeps=0,this.level=0,this.onFloor=0,this.over=!1,this.lastSpill="missed",this.ingots=[],this.nextBeat=2.5,this.biggest=1,this.slagSeen=!1,this.power=!1,this.swinging=!1,this.lastMetal=-1,this.swingFor=0,this.busy=0,this.buffered=0,this.landed=!1,this.side=1}get heat(){return this.shift.start+this.level*this.shift.rise}get fallSpeed(){return AR*this.heat}get multiplier(){return Math.min(8,1+Math.floor(this.chain/4))}get progress(){return 1-1/(1+this.time/60)}update(e,t,i,r){if(!this.over){this.time+=e;const s=Math.floor(this.time/kR);s>this.level&&(this.level=s,this.events.step(this.news())),this.schedule()}for(const s of this.ingots)this.move(s,e);this.ingots=this.ingots.filter(s=>s.phase!=="gone"),this.swing(e,t,i,r)}news(){return this.level===this.shift.pairsFrom?"pairs":this.level===this.shift.slagFrom?"slag":this.level===this.shift.threesFrom?"threes":"faster"}schedule(){const e=this.fallSpeed,t=(Af-wn)/e;if(this.time+t/Tg<this.nextBeat)return;const i=this.waveSize();this.biggest=Math.max(this.biggest,i);const r=.82/Math.pow(this.heat,.85);let s=Math.max(0,this.nextBeat-this.time-t);const o=this.slagPlace(),a=s;o==="before"&&(s+=this.slagSeen?Ag:.8);let l=this.pickMetal(-1);const u=l;let c=this.random()<.5?-1:1;for(let d=0;d<i;d+=1)d>0&&(c=-c,this.random()>=.28?(s+=r,l=this.pickMetal(l)):d>1&&(s+=r)),this.ingots.push(this.make(l,c,s,e));if(this.lastMetal=l,o!=="none"){let d=a,h=it[u].angle;o==="after"?(s+=Ag,d=s,h=it[l].angle):o==="behind"&&(d=s,h=it[l].angle+Math.PI);const p=e*Tg,x=this.make(0,0,d+t-(Af-wn)/p,p);x.slag=!0,x.phi=h+(this.random()-.5)*.7,x.x=Vt(x.phi,us),x.z=Wt(x.phi,us),this.ingots.push(x),this.slagSeen=!0}this.nextBeat=this.time+t+s+1.95/Math.pow(this.heat,1.15)}slagPlace(){if(this.level<this.shift.slagFrom)return"none";if(!this.slagSeen)return"before";if(this.random()>Math.min(.5,.26+(this.level-this.shift.slagFrom)*.03))return"none";const e=this.random();return e<.4?"before":e<.72?"after":"behind"}waveSize(){if(this.level<this.shift.pairsFrom)return 1;if(this.biggest<2)return 2;if(this.level>=this.shift.threesFrom&&this.biggest<3)return 3;const e=this.random(),t=this.level<this.shift.threesFrom?0:Math.min(.6,.12+(this.level-this.shift.threesFrom)*.06),i=Math.min(.6,.3+(this.level-this.shift.pairsFrom)*.1);return e<t?3:e<t+i?2:1}pickMetal(e){const t=e>=0?e:this.random()<.6?this.lastMetal:-1;let i=Math.floor(this.random()*it.length)%it.length;return i===t&&(i=(i+1+Math.floor(this.random()*(it.length-1)))%it.length),i}make(e,t,i,r){const s=it[e].angle+t*(.42+this.random()*.62);return{slag:!1,metal:e,phase:"wait",delay:i,phi:s,speed:r,x:Vt(s,us),y:Af,z:Wt(s,us),fx:0,fy:0,fz:0,tx:0,ty:0,tz:0,along:0,lasts:1,arc:0,mould:-1,bounce:-1,swept:!1,grade:"rough",paired:!1,rested:0,seed:this.random()}}move(e,t){if(e.phase==="wait"){if(e.delay-=t,e.delay>0)return;e.phase="fall",e.y+=e.delay*e.speed}else if(e.phase==="fall"){if(e.y-=e.speed*t,e.y>bf)return;if(e.slag){e.phase="gone",this.events.crumble(e);return}this.lastSpill="missed",this.spill(e)}else if(e.phase==="fly"){e.along=Math.min(1,e.along+t/e.lasts);const i=e.along;e.x=e.fx+(e.tx-e.fx)*i,e.y=e.fy+(e.ty-e.fy)*i+4*e.arc*i*(1-i),e.z=e.fz+(e.tz-e.fz)*i,i>=1&&this.arrive(e)}else e.phase==="floor"&&(e.rested+=t)}launch(e,t,i,r,s,o){e.phase="fly",e.fx=e.x,e.fy=e.y,e.fz=e.z,e.tx=t,e.ty=i,e.tz=r,e.along=0,e.lasts=s,e.arc=o}arrive(e){if(e.bounce>=0){this.events.bounce(e),e.bounce=-1,this.toMould(e,e.mould,.38,1.5);return}if(e.mould<0){this.lastSpill="wrong",this.spill(e);return}if(e.mould!==e.metal){this.events.reject(e);const s=it[e.mould].angle+(e.seed<.5?-.5:.5);e.mould=-1,this.launch(e,Vt(s,3.2),bf,Wt(s,3.2),.42,1.1);return}if(e.phase="gone",this.over)return;if(e.swept){this.events.pour(e,0);return}const t=e.grade==="ricochet",i=t?IR:e.grade==="perfect"?25:e.grade==="clean"?15:10,r=this.earn(i+(e.paired?10:0));this.poured+=1,e.grade==="perfect"&&(this.perfects+=1),t&&(this.ricochets+=1),this.events.pour(e,r),this.link(t?2:1)}earn(e){const t=Math.round(e*this.multiplier*this.shift.pay);return this.score+=t,t}link(e){const t=this.multiplier;if(this.chain+=e,this.sweeps+=e,this.bestChain=Math.max(this.bestChain,this.chain),this.multiplier>t&&this.events.chain(this.multiplier),this.sweeps<Zu)return;this.sweeps-=Zu;let i=null;for(const r of this.ingots)r.phase==="floor"&&(!i||r.rested<i.rested)&&(i=r);if(!i){this.events.sweep(null,this.earn(BR));return}this.onFloor-=1,i.swept=!0,i.mould=i.metal,this.toMould(i,i.metal,.6,2.2),this.events.sweep(i,0)}unlink(){this.chain=0,this.sweeps=0}toMould(e,t,i,r){const s=it[t].angle;this.launch(e,Vt(s,Tn),ss,Wt(s,Tn),i/Math.pow(this.heat,.3),r)}spill(e){if(e.phase="floor",e.y=bf,e.rested=0,!this.over&&(this.onFloor+=1,this.unlink(),this.nextBeat+=.35,this.onFloor>=Qs&&(this.over=!0),this.events.spill(e),!!this.over))for(const t of this.ingots)t.phase!=="floor"&&(t.phase!=="wait"&&!t.slag&&this.events.fade(t),t.phase="gone")}cool(e){for(const t of this.ingots)t.phase==="floor"&&(t.rested+=e)}swing(e,t,i,r){this.busy=Math.max(0,this.busy-e),this.buffered=i||r?CR:Math.max(0,this.buffered-e),(i||r)&&(this.power=r),!this.over&&(this.buffered>0&&this.busy<=0&&this.swingFor<=0&&(this.buffered=0,this.swinging=this.power,this.swingFor=this.swinging?Eg:Mg,this.landed=!1,this.side=-this.side,this.events.swing(this.side,this.swinging)),!(this.swingFor<=0)&&(this.swinging?this.ricochet(t):this.meet(t),this.swingFor-=e,this.landed?(this.swingFor=0,this.busy=Math.max(this.busy,bR)):this.swingFor<=0&&(this.busy=this.swinging?NR-Eg:RR-Mg,this.events.whiff(this.swinging))))}lumps(e,t){return this.ingots.filter(i=>i.slag&&i.phase==="fall"&&Math.abs(i.y-wn)<=i.speed*t&&Math.abs(ps(it[e].angle,i.phi))<=UR)}meet(e){const t=this.lumps(e,DR);if(t.length>0){this.landed=!0,this.busy=OR,this.unlink();for(const r of t)r.phase="gone",this.events.slag(r,0);return}const i=this.ingots.filter(r=>{if(r.phase!=="fall"||r.slag)return!1;const s=Math.max(.8,r.speed*.115);return r.y<wn+s&&r.y>Math.max(.24,wn-s)&&Math.abs(ps(it[e].angle,r.phi))<=Sg});for(const r of this.sameMetal(i,e)){const s=Math.abs(r.y-wn)/r.speed;r.grade=s<=PR?"perfect":s<=LR?"clean":"rough",r.mould=e,this.toMould(r,e,.42,1),this.events.strike(r)}}ricochet(e){for(const i of this.lumps(e,wg))this.landed=!0,i.phase="gone",this.smashed+=1,this.events.slag(i,this.earn(FR)),this.link(1);const t=this.ingots.filter(i=>i.phase==="fall"&&!i.slag&&Math.abs(i.y-wn)<=i.speed*wg&&Math.abs(ps(it[e].angle,i.phi))<=Sg);for(const i of this.sameMetal(t,e))i.grade="ricochet",i.mould=e,i.bounce=(e+2)%it.length,this.toMould(i,i.bounce,.3,1.7),this.events.strike(i)}sameMetal(e,t){if(e.length===0)return e;const i=e.find(s=>s.metal===t)??e.reduce((s,o)=>o.y<s.y?o:s),r=e.filter(s=>s.metal===i.metal);this.landed=!0;for(const s of r)s.paired=r.length>1;return r}}function zR(n){let e=null;for(const r of n.ingots)r.phase!=="fall"||r.slag||r.y<.4||(!e||(r.y-wn)/r.speed<(e.y-wn)/e.speed)&&(e=r);if(!e)return{facing:-1,press:!1,power:!1};const t=(e.y-wn)/e.speed<.02,i=e.seed<.3;return{facing:e.metal,press:t&&!i,power:t&&i}}function nl(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Gr(n,e,t,i){const r=n.canvas2d(e,t),s=r.getContext("2d");return s.fillStyle=i,s.fillRect(0,0,e,t),{canvas:r,ctx:s}}function Vr(n,e,t){const i=new F1(n.canvas);return e&&(i.colorSpace=qn),t&&(i.wrapS=ka,i.wrapT=ka),i.anisotropy=4,i}function Eo(n,e,t,i,r,s,o){for(let a=0;a<i;a+=1){const l=t()*e,u=t()*e,c=e*(.02+t()*.12),d=n.createRadialGradient(l,u,0,l,u,c);d.addColorStop(0,t()<.6?s:o),d.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=d,n.fillRect(l-c,u-c,c*2,c*2)}n.lineWidth=1;for(let a=0;a<r;a+=1){const l=t()*e,u=t()*e,c=t()*Ot,d=e*(.01+t()*.05);n.strokeStyle=t()<.5?s:o,n.beginPath(),n.moveTo(l,u),n.lineTo(l+Math.cos(c)*d,u+Math.sin(c)*d),n.stroke()}}const vi=7;function HR(n){const e=n.quality==="low"?512:1024,t=nl(7),i=Gr(n,e,e,"#6a625c"),r=Gr(n,e,e,"#8a8a8a"),s=i.ctx,o=r.ctx,a=e/2,l=a/vi;Eo(s,e,t,170,500,"rgba(12,10,10,0.35)","rgba(150,128,112,0.10)"),Eo(o,e,t,90,700,"rgba(60,60,60,0.35)","rgba(190,190,190,0.25)");const u=p=>{s.strokeStyle="rgba(8,7,7,0.9)",s.lineWidth=l*.05,p(s),o.strokeStyle="#1c1c1c",o.lineWidth=l*.06,p(o)},c=[2.55,3.7,5.55];for(const p of c)u(x=>{x.beginPath(),x.arc(a,a,p*l,0,Ot),x.stroke()});const d=[8,12,16,24],h=[.9,2.55,3.7,5.55,vi];for(let p=0;p<d.length;p+=1)for(let x=0;x<d[p];x+=1){const M=(x+.5)/d[p]*Ot;u(g=>{g.beginPath(),g.moveTo(a+Math.cos(M)*h[p]*l,a+Math.sin(M)*h[p]*l),g.lineTo(a+Math.cos(M)*h[p+1]*l,a+Math.sin(M)*h[p+1]*l),g.stroke()});for(const g of[h[p]+.22,h[p+1]-.22])for(const f of[-.17,.17]){const m=a+Math.cos(M)*g*l-Math.sin(M)*f*l,y=a+Math.sin(M)*g*l+Math.cos(M)*f*l;s.fillStyle="rgba(20,17,16,0.9)",s.beginPath(),s.arc(m,y,l*.06,0,Ot),s.fill(),s.fillStyle="rgba(150,135,122,0.7)",s.beginPath(),s.arc(m,y,l*.035,0,Ot),s.fill(),o.fillStyle="#f2f2f2",o.beginPath(),o.arc(m,y,l*.05,0,Ot),o.fill()}}s.strokeStyle="rgba(10,8,8,0.55)",s.lineWidth=l*1.15,s.beginPath(),s.arc(a,a,us*l,0,Ot),s.stroke(),s.strokeStyle="rgba(214,190,166,0.35)",s.lineWidth=l*.035;for(const p of[us-.62,us+.62])s.beginPath(),s.arc(a,a,p*l,0,Ot),s.stroke();return it.forEach(p=>{for(let x=2.75;x<Tn-1.1;x+=.34){const M=a+Vt(p.angle,x)*l,g=a+Wt(p.angle,x)*l;s.save(),s.translate(M,g),s.rotate(p.angle),s.globalAlpha=.4,s.strokeStyle=p.css,s.lineWidth=l*.07,s.beginPath(),s.moveTo(-l*.2,l*.09),s.lineTo(0,-l*.09),s.lineTo(l*.2,l*.09),s.stroke(),s.restore()}}),{map:Vr(i,!0,!1),bump:Vr(r,!1,!1)}}function GR(n){const e=nl(21),t=Gr(n,256,256,"#d9d4cf"),i=Gr(n,256,256,"#808080");return Eo(t.ctx,256,e,50,160,"rgba(60,48,40,0.30)","rgba(255,250,244,0.25)"),Eo(i.ctx,256,e,40,260,"rgba(40,40,40,0.35)","rgba(210,210,210,0.3)"),{map:Vr(t,!0,!0),bump:Vr(i,!1,!0)}}function VR(n){const e=nl(33),t=Gr(n,256,256,"#171210"),i=Gr(n,256,256,"#202020");for(let r=0;r<8;r+=1)for(let s=-1;s<5;s+=1){const o=s*64+r%2*32+2,a=r*32+2,l=46+e()*30;t.ctx.fillStyle=`rgb(${Math.round(l*1.5)},${Math.round(l*.92)},${Math.round(l*.74)})`,t.ctx.fillRect(o,a,60,28),i.ctx.fillStyle=`rgb(${Math.round(120+e()*70)},0,0)`,i.ctx.fillRect(o+1,a+1,58,26)}return Eo(t.ctx,256,e,50,60,"rgba(8,6,6,0.5)","rgba(160,120,90,0.12)"),{map:Vr(t,!0,!0),bump:Vr(i,!1,!0)}}function WR(n){const e=nl(58),t=Gr(n,512,512,"#3a1408"),i=t.ctx;Eo(i,512,e,90,0,"rgba(10,4,2,0.8)","rgba(190,80,30,0.5)"),i.lineCap="round";for(let s=0;s<90;s+=1){let o=e()*512,a=e()*512,l=e()*Ot;i.strokeStyle=e()<.4?"rgba(255,214,150,0.85)":"rgba(255,130,60,0.75)",i.lineWidth=1+e()*3,i.beginPath(),i.moveTo(o,a);for(let u=0;u<6;u+=1)l+=(e()-.5)*1.5,o+=Math.cos(l)*16,a+=Math.sin(l)*16,i.lineTo(o,a);i.stroke()}const r=Vr(t,!0,!0);return r.repeat.set(3,3),r}function XR(n){const e=Gr(n,128,128,"#000000"),t=e.ctx.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,0.5)"),t.addColorStop(.6,"rgba(255,255,255,0.12)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.ctx.fillStyle=t,e.ctx.fillRect(0,0,128,128),Vr(e,!0,!1)}function qR(n){const e=new Dp,t=(s,o,a,l,u,c,d,h)=>{const p=new cr({side:h});p.color.setRGB(u,c,d);const x=new Rt(new Tr(l,20,12),p);x.position.set(s,o,a),e.add(x)};t(0,0,0,20,.035,.03,.035,bn),t(0,4,-14,4,7,2.6,.7,zi),t(-13,6,5,2.5,4,1.8,.7,zi),t(5,15,6,4,1.6,2,2.8,zi);const i=new Ya(n.renderer),r=i.fromScene(e,.05).texture;return i.dispose(),r}function YR(n,e){e.background=new Ve(722951),e.environment=qR(n),e.environmentIntensity=.55;const t=GR(n),i=VR(n),r=HR(n),s=new ni({color:4867138,map:t.map,bumpMap:t.bump,bumpScale:1.2,metalness:.75,roughness:.5}),o=new ni({color:2498847,map:t.map,bumpMap:t.bump,bumpScale:1.2,metalness:.6,roughness:.65}),a=new ni({color:12100244,map:i.map,bumpMap:i.bump,bumpScale:3,metalness:0,roughness:.95}),l=WR(n),u=new ni({color:1838344,emissive:16730640,emissiveMap:l,emissiveIntensity:1,roughness:.75,bumpMap:l,bumpScale:-2}),c=(L,B,X,ne,de,W=e,ce=!0)=>{const ge=new Rt(L,B);return ge.position.set(X,ne,de),ge.castShadow=ce,ge.receiveShadow=!0,W.add(ge),ge},d=new ni({map:r.map,bumpMap:r.bump,bumpScale:2.2,metalness:.3,roughness:.44,transparent:!0,opacity:.84}),h=c(new Ga(vi,72),d,0,0,0,e,!1);h.rotation.x=-Math.PI/2,c(new Di(vi+.12,vi+.3,.5,72,1,!0),s,0,-.26,0);const p=c(new Nn(vi+.04,.09,10,96),s,0,.02,0);p.rotation.x=Math.PI/2;const x=c(new Ga(vi,48),new cr({color:328708}),0,-12,0,e,!1);x.rotation.x=-Math.PI/2;const M=c(new ds(vi+.2,vi+1.05,96,3),u,0,-.5,0,e,!1);M.rotation.x=-Math.PI/2,i.map.repeat.set(1,1);const g=c(new ds(vi+1,60,64,1),a,0,-.3,0,e,!1);g.rotation.x=-Math.PI/2;const f=g.geometry.attributes.uv;for(let L=0;L<f.count;L+=1)f.setXY(L,f.getX(L)*40,f.getY(L)*40);const m=c(new Nn(vi+1.1,.13,8,96),o,0,-.26,0);m.rotation.x=Math.PI/2;const y=it.map((L,B)=>{const X=new gn;X.position.set(Vt(L.angle,Tn),0,Wt(L.angle,Tn)),e.add(X);const ne=c(new Di(1.08,1.24,ss-.1,8),s,0,(ss-.1)/2,0,X);ne.rotation.y=Math.PI/8;for(let Oe=0;Oe<8;Oe+=1){const Xe=Oe/8*Ot;c(new Di(.075,.075,.1,6),o,Math.sin(Xe)*1,ss-.07,Math.cos(Xe)*1,X)}const de=new gn;X.add(de);const W=oo(B,.82);W.holes.push(new Ku(oo(B,.62).getPoints(24).reverse()));const ce=new ni({map:t.map,bumpMap:t.bump,metalness:.3,roughness:.45});ce.color.setRGB(L.r*.5,L.g*.5,L.b*.5),ce.emissive.setRGB(L.r,L.g,L.b),c(new gc(W,{depth:.16,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:24}).rotateX(-Math.PI/2),ce,0,ss-.1,0,de);const ge=new ni({color:788744,bumpMap:t.bump,bumpScale:2,roughness:.4,metalness:.2});ge.emissive.setRGB(L.r,L.g,L.b);const re=c(new So(oo(B,.66),24),ge,0,ss-.04,0,de,!1);re.rotation.x=-Math.PI/2;const ae=new cr({transparent:!0,opacity:0,blending:zr,depthWrite:!1});ae.color.setRGB(L.r,L.g,L.b);const Ne=c(new ds(2.6,Tn-1.2,24,1,Math.PI/2-L.angle-.24,.48),ae,0,.012,0,e,!1);Ne.rotation.x=-Math.PI/2,Ne.renderOrder=2;const je=c(Sd(B,1.5,.93),ae,X.position.x,.014,X.position.z,e,!1);return je.renderOrder=2,{band:ce,pool:ge,lane:ae,top:de,glow:0,shake:0,lit:0}}),v=nl(5),w=[],E=(L,B,X)=>{const ne=new gn;ne.position.set(Vt(L,B),-.3,Wt(L,B)),ne.rotation.y=-L,ne.scale.setScalar(X),e.add(ne),c(new wi(3.6,3.2,2.2),a,0,1.6,0,ne),c(new wi(4,.35,2.6),o,0,3.3,0,ne),c(new Di(.55,.75,4,12),o,0,5.2,-.3,ne);const de=new el;de.moveTo(-.95,.35),de.lineTo(.95,.35),de.lineTo(.95,1.3),de.absarc(0,1.3,.95,0,Math.PI,!1),de.closePath();const W=u.clone();W.emissiveMap=null,W.emissiveIntensity=1.8,w.push(W),c(new So(de,16),W,0,0,1.12,ne,!1);const ce=c(new Nn(1.05,.14,8,20,Math.PI),s,0,1.3,1.14,ne);ce.scale.z=1.4;for(const ge of[-1.05,1.05])c(new wi(.28,1.3,.34),s,ge,.65,1.14,ne)};E(0,10.8,1.15),E(-.62,12,1),E(.62,12,1),E(-1.5,13,1),E(1.5,13,1);for(const L of[-1.08,-.31,.31,1.08,-1.95,1.95]){const B=Vt(L,10.6),X=Wt(L,10.6);c(new Di(.34,.4,8,10),s,B,3.6,X),c(new Di(.62,.7,.5,10),o,B,-.05,X)}for(const L of[2.6,3.1]){const B=c(new Nn(10.6,.13,8,80,4.4),o,0,L,0);B.rotation.x=Math.PI/2,B.rotation.z=Math.PI*1.5-2.2}const _=new U0(new wi(.9,.24,.4),s,48),S=new tn;for(let L=0;L<48;L+=1){const B=L%4,X=Math.floor(L/12),ne=Math.floor(L%12/4),de=[-.95,.95,-2.25,2.25][B],W=X%2===0;S.position.set(Vt(de,9.2)+(W?0:(ne-1)*.42),-.18+X*.25,Wt(de,9.2)+(W?(ne-1)*.42:0)),S.rotation.y=(W?0:Math.PI/2)+(v()-.5)*.12,S.updateMatrix(),_.setMatrixAt(L,S.matrix)}_.castShadow=!0,_.receiveShadow=!0,e.add(_);for(const[L,B]of[[-1.25,9.1],[-1.33,9.5],[1.27,9.3],[2.5,9.4],[-2.6,9.2],[1.72,9.2]]){c(new Di(.36,.36,.9,16),o,Vt(L,B),.15,Wt(L,B));const X=c(new Nn(.37,.03,6,20),s,Vt(L,B),.35,Wt(L,B));X.rotation.x=Math.PI/2}const N=[];for(const L of[-.8,.8,-1.7,1.7]){const B=new gn;B.position.set(Vt(L,9.2),7.5,Wt(L,9.2)),e.add(B);const X=new U0(new Nn(.1,.03,6,10),s,26);for(let de=0;de<26;de+=1)S.position.set(0,-de*.17,0),S.rotation.set(0,de%2*(Math.PI/2),0),S.updateMatrix(),X.setMatrixAt(de,S.matrix);B.add(X);const ne=c(new Nn(.22,.05,8,16,4.2),o,0,-4.7,0,B);ne.rotation.z=2.6,N.push(B)}e.add(new Dx(11121876,4859924,1.5));const R=new _d(16770764,4.2);R.position.set(-2.4,14,2.8),R.castShadow=!0;const T=n.quality==="high"?2048:1024;R.shadow.mapSize.set(T,T),R.shadow.camera.left=-8,R.shadow.camera.right=8,R.shadow.camera.top=8,R.shadow.camera.bottom=-8,R.shadow.camera.near=2,R.shadow.camera.far=30,R.shadow.bias=-6e-4,R.shadow.normalBias=.03,e.add(R);const C=new vd(16742960,60,22,1.8);C.position.set(0,2.2,-8.4),e.add(C);const F=new vd(16777215,0,9,1.8);e.add(F);let I=0,G=0,K=0;const H=new Ve(16742960),V=new Ve(16716805);return{plate:t,flash(L,B){const X=y[L],ne=it[L];X.glow=B?1:0,X.shake=B?.4:1,B&&(F.color.setRGB(ne.r,ne.g,ne.b),F.position.set(Vt(ne.angle,Tn),1.7,Wt(ne.angle,Tn)),F.intensity=55)},alarm(){G=1},surge(){K=1},update(L,B,X){I+=L;const ne=.92+Math.sin(I*11)*.05+Math.sin(I*23.7)*.04;G=Math.max(0,G-L*1.5),K=Math.max(0,K-L*.8);const de=n.reducedMotion?0:K*K;C.color.copy(H).lerp(V,G),C.intensity=(55+X*60+G*90+de*130)*ne,F.intensity*=Math.exp(-L*7),u.emissiveIntensity=(1.1+X*1.3+G*1.6+de*1.8)*ne,w.forEach((W,ce)=>{W.emissiveIntensity=1.5+X*.8+de*2+Math.sin(I*(9+ce*1.7)+ce)*.16}),N.forEach((W,ce)=>{W.rotation.z=Math.sin(I*.7+ce*1.9)*.05,W.rotation.x=Math.sin(I*.53+ce)*.04}),y.forEach((W,ce)=>{W.glow*=Math.exp(-L*2.6),W.shake=Math.max(0,W.shake-L*3);const ge=ce===B?1:0;W.lit+=(ge-W.lit)*Math.min(1,L*18),W.band.emissiveIntensity=.5+W.lit*.5+W.glow*1.1,W.pool.emissiveIntensity=.13+W.lit*.12+W.glow*1.9,W.lane.opacity=W.lit*.5+W.glow*.35,W.top.position.y=n.reducedMotion?0:Math.abs(Math.sin(W.shake*14))*W.shake*.12})}}}const Rf=24,Cf=3,bg=.46;function $R(n,e,t,i){const r=it.map((g,f)=>{const m=new gc(oo(f,bg),{depth:.2,bevelEnabled:!0,bevelSize:.05,bevelThickness:.06,bevelSegments:2,curveSegments:20});return m.translate(0,0,-.1),m.rotateX(-Math.PI/2)}),s=it.map((g,f)=>Sd(f,.62,.86)),o=it.map((g,f)=>Sd(f,.62,.68)),a=ER(bg),l=vg(.62,.8),u=vg(.62,.62),c=new yo(.05,1).translate(0,.5,0),d=new yo(1,1).rotateX(-Math.PI/2),h=g=>new cr({map:g,transparent:!0,opacity:0,blending:zr,depthWrite:!1}),p=[];for(let g=0;g<Rf;g+=1){const f=()=>new ni({map:t.map,bumpMap:t.bump,bumpScale:1.4,metalness:.1,roughness:.55}),m={bar:new Rt(r[0],f()),mirror:new Rt(r[0],f()),ring:new Rt(s[0],h(null)),spot:new Rt(o[0],h(null)),line:new Rt(c,h(null)),glow:new Rt(d,h(i))};m.bar.castShadow=!0,m.mirror.scale.y=-1,m.glow.renderOrder=1,m.spot.renderOrder=3,m.ring.renderOrder=3,m.line.renderOrder=3,e.add(m.bar,m.mirror,m.ring,m.spot,m.line,m.glow),p.push(m)}const x=[];for(let g=0;g<Cf;g+=1){const f=new vd(16777215,0,6.5,1.7);f.position.y=2,e.add(f),x.push(f)}const M=g=>{g.bar.visible=!1,g.mirror.visible=!1,g.ring.visible=!1,g.spot.visible=!1,g.line.visible=!1,g.glow.visible=!1};return{update(g,f){let m=0,y=0;for(const v of g){if(m>=Rf)break;if(v.phase==="wait"||v.phase==="gone")continue;const w=p[m];m+=1;const E=v.slag?gi:it[v.metal],_=v.phase==="floor"?Math.min(.9,v.rested*.45):0,S=v.phase==="floor"?0:1,N=v.phase==="fly"?v.along*Math.PI*2:0,R=v.phase==="floor"?1+Math.min(.22,v.rested*.9):1;for(const H of[w.bar,w.mirror]){const V=H===w.bar?1:-1;H.visible=!0,H.geometry=v.slag?a:r[v.metal],H.position.set(v.x,v.y*V,v.z),H.rotation.set((Math.sin(f*5+v.seed*9)*.14*S+N)*V,v.phase==="floor"?v.seed-.5:0,Math.cos(f*4+v.seed*5)*.12*S*V),H.scale.set(R,V*(2-R),R);const L=H.material,B=.16-_*.08;L.color.setRGB(E.r*B+.05,E.g*B+.05,E.b*B+.05),L.emissive.setRGB(E.r,E.g,E.b),L.emissiveIntensity=(1.05-_*1)*(V>0?1:.8),v.slag&&(H.rotation.set((f*1.7+v.seed*9)*V,v.seed*6,f*1.1*V),L.color.setRGB(.27,.27,.31),L.emissive.setRGB(.5,.13,.03),L.emissiveIntensity=.22),L.roughness=v.slag?.95:.55}const T=v.phase==="fall",C=Math.max(0,v.y-wn),F=T?Math.max(0,1-C/8.3):0,I=T&&v.y<wn?Math.max(0,v.y/wn):1;if(w.ring.visible=T,w.spot.visible=T,w.line.visible=T,T){w.ring.geometry=v.slag?l:s[v.metal],w.ring.position.set(v.x,.03,v.z);const H=1+C/8.3*1.35;w.ring.scale.set(H,1,H),w.ring.material.color.setRGB(E.r,E.g,E.b),w.ring.material.opacity=(.12+F*F*.88)*I,w.spot.geometry=v.slag?u:o[v.metal],w.spot.position.set(v.x,.025,v.z),w.spot.material.color.setRGB(E.r,E.g,E.b),w.spot.material.opacity=.35+F*F*.65,w.line.position.set(v.x,.02,v.z),w.line.scale.set(1,Math.max(.01,v.y),1),w.line.material.color.setRGB(E.r,E.g,E.b),w.line.material.opacity=.22}const G=Math.max(0,1-Math.max(0,v.y-.2)/7),K=1-_;if(w.glow.visible=!0,w.glow.position.set(v.x,.018,v.z),w.glow.scale.set(5.2-G*2,1,5.2-G*2),w.glow.material.color.setRGB(E.r,E.g,E.b),w.glow.material.opacity=v.slag?0:(.08+G*G*.5)*K,y<Cf&&!v.slag&&v.phase!=="floor"&&G>.05){const H=x[y];y+=1,H.position.set(v.x,v.y+1.7,v.z),H.color.setRGB(E.r,E.g,E.b),H.intensity=26*G}}for(let v=m;v<Rf;v+=1)M(p[v]);for(let v=y;v<Cf;v+=1)x[v].intensity=0}}}const Rg="ui-sans-serif, system-ui, sans-serif";class KR{constructor(e,t){this.kit=e,this.view=t,this.notes=[],this.pulse=0,this.cleared=0}clear(){var t;this.notes=[],this.pulse=0,this.cleared=0;const e=this.kit.hud.canvas;(t=e.getContext("2d"))==null||t.clearRect(0,0,e.width,e.height)}rise(e,t,i,r,s,o){this.notes.push({text:e,css:t,x:i,y:r,z:s,age:0,big:o}),this.notes.length>8&&this.notes.shift()}spill(){this.pulse=1}sweep(){this.cleared=1}draw(e,t){const i=this.kit.hud.canvas,r=i.getContext("2d");if(!r)return;const s=this.kit.hud.layout();r.clearRect(0,0,i.width,i.height),this.pulse=Math.max(0,this.pulse-e*1.8),this.cleared=Math.max(0,this.cleared-e*1.4),r.save(),r.beginPath(),r.rect(s.free.left,s.free.top,s.free.right-s.free.left,s.free.bottom-s.free.top),r.clip(),this.floorCount(r,s,t),this.points(r,s,e),r.restore()}floorCount(e,t,i){const r=t.shape==="wide"?20:14,s=t.free.left+r,o=t.free.top+10;e.font=`700 13px ${Rg}`,e.textAlign="left",e.textBaseline="middle",e.lineJoin="round",e.lineWidth=4,e.strokeStyle="rgba(12, 8, 6, 0.85)",e.fillStyle="#f6ece1";const a="On the floor";e.strokeText(a,s,o+7),e.fillText(a,s,o+7);for(let l=0;l<Qs;l+=1){const u=l===i-1&&!this.kit.reducedMotion?this.pulse*3:0,c=s+l*28,d=l===i?this.cleared:0;e.beginPath(),e.rect(c-u,o+20-u,22+u*2,11+u*2),e.fillStyle=l<i?"#ff5b3d":"rgba(12, 8, 6, 0.6)",e.fill(),d>0&&(e.globalAlpha=d,e.fillStyle="#ffe7b0",e.fill(),e.globalAlpha=1),e.lineWidth=2,e.strokeStyle=l<i?"#ffd9cf":"rgba(246, 236, 225, 0.75)",e.stroke()}}points(e,t,i){e.textAlign="center",e.textBaseline="middle";for(const r of this.notes){r.age+=i;const s=this.view.project(r.x,r.y,r.z,t),o=r.big?20:18;e.font=`800 ${o}px ${Rg}`;const a=e.measureText(r.text).width/2+6,l=Math.max(t.free.left+a,Math.min(t.free.right-a,s.x)),u=this.kit.reducedMotion?0:r.age*34,c=Math.max(t.free.top+o,Math.min(t.free.bottom-o,s.y-u));e.globalAlpha=Math.max(0,Math.min(1,(.95-r.age)*3)),e.lineWidth=5,e.lineJoin="round",e.strokeStyle="rgba(12, 8, 6, 0.85)",e.strokeText(r.text,l,c),e.fillStyle=r.css,e.fillText(r.text,l,c)}e.globalAlpha=1,this.notes=this.notes.filter(r=>r.age<.95)}}const Cg=14;class ZR{constructor(e,t){this.kit=e,this.rings=[],this.next=0;const i=new ds(.86,1,64).rotateX(-Math.PI/2);for(let r=0;r<Cg;r+=1){const s=new cr({transparent:!0,opacity:0,blending:zr,depthWrite:!1}),o=new Rt(i,s);o.visible=!1,o.renderOrder=4,t.add(o),this.rings.push({mesh:o,age:0,lasts:0,from:0,to:1,strength:0})}}go(e,t,i,r,s,o,a,l,u,c){if(this.kit.reducedMotion&&s>2.2)return;const d=this.rings[this.next];this.next=(this.next+1)%Cg,d.age=0,d.lasts=o,d.from=r,d.to=s,d.strength=a,d.mesh.position.set(e,t,i),d.mesh.material.color.setRGB(l,u,c),d.mesh.visible=!0}clear(){for(const e of this.rings)e.lasts=0,e.mesh.visible=!1}update(e){for(const t of this.rings){if(!t.mesh.visible)continue;t.age+=e;const i=t.age/Math.max(.01,t.lasts);if(i>=1){t.mesh.visible=!1;continue}const r=t.from+(t.to-t.from)*(1-(1-i)*(1-i));t.mesh.scale.set(r,1,r),t.mesh.material.opacity=t.strength*(1-i)*(1-i)}}}const JR=1.35,Yl=.2;function QR(n,e,t){const i=(re,ae,Ne)=>new ni({color:re,metalness:ae,roughness:Ne,map:t.map,bumpMap:t.bump,bumpScale:.8}),r=i(8360888,0,.9),s=i(12614213,.05,.8),o=i(15133682,.62,.3),a=i(13736517,.9,.35),l=i(13209451,0,.8),u=new ni({color:1707526,emissive:16752704,emissiveIntensity:1.3,roughness:.3,bumpMap:t.bump}),c=new gn;c.scale.setScalar(1.18),e.add(c);const d=(re,ae,Ne,je,Oe,Xe)=>{const Ge=new Rt(re,ae);return Ge.position.set(Ne,je,Oe),Ge.castShadow=!0,Ge.receiveShadow=!0,Xe.add(Ge),Ge};for(const re of[-.17,.17])d(new ma(.12,.26,4,12),r,re,.34,.02,c),d(new wi(.2,.16,.34),s,re,.08,-.05,c);const h=new gn;c.add(h),d(new ma(.3,.3,6,18),r,0,.88,0,h).scale.set(1.12,1,.85);const x=d(new Di(.33,.4,.72,18,1,!0,Math.PI-1.15,2.3),s,0,.72,0,h);x.material=s.clone(),x.material.side=Yn;const M=d(new Nn(.345,.04,8,28),a,0,.7,0,h);M.rotation.x=Math.PI/2;for(const re of[-.38,.38])d(new Tr(.155,16,12),o,re,1.12,0,h);const g=new gn;g.position.y=1.46,h.add(g),d(new Tr(.2,18,14),l,0,-.02,0,g),d(new Tr(.25,22,14,0,Ot,0,Math.PI*.55),o,0,.02,0,g);const f=d(new Nn(.25,.035,8,28),a,0,0,0,g);f.rotation.x=Math.PI/2;const m=d(new Nn(.25,.035,8,18,Math.PI),a,0,.02,0,g);m.rotation.y=Math.PI/2,d(new wi(.28,.07,.08),u,0,-.05,-.19,g);const y=new gn;e.add(y);const v=new gn;v.position.set(0,wn-.05,-1.12),y.add(v);const w=new gn;w.rotation.x=-.5,v.add(w);const E=[[0,.17],[.13,.165],[.16,.1],[.4,.075],[.6,.01],[.68,-.05],[.66,-.08],[.55,-.04],[0,.03]].map(([re,ae])=>new fe(re,ae)),_=d(new zp(E,44),o,0,0,0,w);o.side=Yn,_.castShadow=!0;const S=d(new Nn(.67,.05,10,44),a,0,-.05,0,w);S.rotation.x=Math.PI/2;const N=d(new Nn(.4,.022,8,36),a,0,.08,0,w);N.rotation.x=Math.PI/2;for(let re=0;re<8;re+=1){const ae=re/8*Ot;d(new Tr(.035,8,6),a,Math.cos(ae)*.54,.045,Math.sin(ae)*.54,w)}for(const re of[-.3,.3]){const ae=d(new ma(.085,.52,4,10),r,re*.8,1.02,-.42,y);ae.rotation.x=Math.PI/2-.1,ae.rotation.z=re*.7,d(new Tr(.11,12,10),s,re*.5,1,-.78,y)}const R=new cr({color:16767400,transparent:!0,opacity:0,blending:zr,depthWrite:!1,side:Yn}),T=[-1,1].map(re=>{const ae=new Rt(new ds(.75,1.65,28,1,Math.PI/2+(re>0?.15:-1.35),1.2),R);return ae.rotation.x=-Math.PI/2,ae.position.y=wn-.12,ae.renderOrder=4,y.add(ae),ae});let C=0,F=0,I=Yl,G=0,K=0,H=0,V=0,L=0,B=0,X=0,ne=0,de=0,W=0;const ce=new Ve(16767400),ge=new Ve(14216447);return{reset(){C=0,I=Yl,G=0,K=0,H=0,V=0,L=0,B=0,X=0,ne=0,de=0,W=0},swing(re,ae){G=-re*JR,K=re*.9,I=0,ne=ae?1:0,ae&&!n.reducedMotion&&(X=re*Ot)},strike(re,ae){G=Math.max(-1.3,Math.min(1.3,ps(C,re))),K=-Math.sign(G||1)*.35,I=0,V=ae?1.5:1,ne=ae?1:0,ae||(X=0)},stagger(re){de=re},flinch(){L=1},update(re,ae,Ne){F+=re,C+=ps(C,ae)*(1-Math.exp(-re*26)),I=Math.min(Yl,I+re);const je=I/Yl;je<1?H=G+(K-G)*(1-(1-je)*(1-je)):H*=Math.exp(-re*13),V*=Math.exp(-re*11),X*=Math.exp(-re*13),de=Math.max(0,de-re),W+=((de>0?1:0)-W)*Math.min(1,re*16),L=Math.max(0,L-re*3),B+=((Ne?1:0)-B)*Math.min(1,re*6);const Oe=Math.sin(F*2.4)*.014;c.rotation.y=-(C+X),y.rotation.y=-(C+H+X),h.rotation.y=-H*.45,h.rotation.x=-V*.22+L*.3-(B+W*.35)*.55,h.position.y=Oe-B*.22,g.rotation.x=L*.3-B*.4,y.position.y=Oe-(B+W*.5)*.5,v.position.z=-1.12-V*.42,v.rotation.x=-V*.35-(B+W)*.7,R.opacity=je<1?(1-je)*(.34+ne*.4):0,R.color.copy(ne>0?ge:ce),T[0].visible=K<0||ne>0,T[1].visible=K>=0||ne>0}}}const jR=`
attribute vec4 aColor;
varying vec4 vColor;
varying vec2 vAt;
void main() {
  vColor = aColor;
  vAt = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,eC=`
varying vec4 vColor;
varying vec2 vAt;
void main() {
  float across = 1.0 - abs(vAt.x * 2.0 - 1.0);
  float along = smoothstep(0.0, 0.7, vAt.y) * smoothstep(1.0, 0.85, vAt.y);
  gl_FragColor = vec4(vColor.rgb * across * along * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;class tC{constructor(e){this.capacity=e,this.live=[],this.spare=[],this.geometry=new Zt,this.embers=0,this.tail=new O,this.side=new O,this.eye=new O;const t=new Float32Array(e*8),i=[];for(let r=0;r<e;r+=1){t.set([0,0,1,0,0,1,1,1],r*8);const s=r*4;i.push(s,s+1,s+2,s+2,s+1,s+3)}this.at=new bi(new Float32Array(e*12),3).setUsage(p0),this.tint=new bi(new Float32Array(e*16),4).setUsage(p0),this.geometry.setAttribute("position",this.at),this.geometry.setAttribute("aColor",this.tint),this.geometry.setAttribute("uv",new bi(t,2)),this.geometry.setIndex(i),this.geometry.setDrawRange(0,0),this.mesh=new Rt(this.geometry,new On({vertexShader:jR,fragmentShader:eC,transparent:!0,depthWrite:!1,blending:zr,side:Yn})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6}emit(e,t,i,r,s,o,a,l,u,c,d,h){if(this.live.length>=this.capacity)return;const p=this.spare.pop()??{x:e,y:t,z:i,vx:r,vy:s,vz:o,life:a,full:a,size:l,r:u,g:c,b:d,fall:h};p.x=e,p.y=t,p.z=i,p.vx=r,p.vy=s,p.vz=o,p.life=a,p.full=a,p.size=l,p.r=u,p.g=c,p.b=d,p.fall=h,this.live.push(p)}burst(e,t,i,r,s,o,a,l,u,c){for(let d=0;d<r;d+=1){const h=Math.random()*Math.PI*2,p=s*(.25+Math.random()*.85),x=Math.random()<.35?.7:.12;this.emit(e,t,i,(Math.cos(h)*.75+o*1.1)*p,(.25+Math.random()*.95)*p*.8,(Math.sin(h)*.75+a*1.1)*p,.25+Math.random()*.5,.024+Math.random()*.026,(l+x)*2.4,(u+x*.8)*2.4,(c+x*.55)*2.4,13)}}clear(){for(;this.live.length>0;){const e=this.live.pop();e&&this.spare.push(e)}}update(e,t,i){for(this.embers+=e*(5+i*16);this.embers>1;){this.embers-=1;const o=Math.random()*Math.PI*2,a=7.3+Math.random()*.7;this.emit(Math.sin(o)*a,-.4,Math.cos(o)*a,(Math.random()-.5)*.7,.8+Math.random()*1.2,(Math.random()-.5)*.7,1.4+Math.random()*1.6,.035,2.2,.75,.15,-.25)}t.getWorldPosition(this.eye);const r=this.at.array,s=this.tint.array;for(let o=this.live.length-1;o>=0;o-=1){const a=this.live[o];if(a.life-=e,a.life>0)continue;this.spare.push(a);const l=this.live.pop();l&&l!==a&&(this.live[o]=l)}this.live.forEach((o,a)=>{o.vy-=o.fall*e,o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e,o.fall>0&&o.y<.03&&o.vy<0&&(o.y=.03,o.vy*=-.42,o.vx*=.7,o.vz*=.7),this.tail.set(o.vx,o.vy,o.vz);const l=this.tail.length()||1,u=Math.min(.7,o.size+l*.055)/l;this.side.set(this.eye.x-o.x,this.eye.y-o.y,this.eye.z-o.z).cross(this.tail).normalize().multiplyScalar(o.size);const c=o.x-o.vx*u,d=o.y-o.vy*u,h=o.z-o.vz*u,p=a*12;r[p]=c-this.side.x,r[p+1]=d-this.side.y,r[p+2]=h-this.side.z,r[p+3]=c+this.side.x,r[p+4]=d+this.side.y,r[p+5]=h+this.side.z,r[p+6]=o.x-this.side.x,r[p+7]=o.y-this.side.y,r[p+8]=o.z-this.side.z,r[p+9]=o.x+this.side.x,r[p+10]=o.y+this.side.y,r[p+11]=o.z+this.side.z;const x=Math.min(1,o.life/o.full*1.8);for(let M=0;M<4;M+=1){const g=a*16+M*4;s[g]=o.r,s[g+1]=o.g,s[g+2]=o.b,s[g+3]=x}}),this.geometry.setDrawRange(0,this.live.length*6),this.at.needsUpdate=!0,this.tint.needsUpdate=!0}}const xu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Lo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const nC=new Hp(-1,1,1,-1,0,1);class iC extends Zt{constructor(){super(),this.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new nt([0,2,0,0,2,0],2))}}const rC=new iC;class Vp{constructor(e){this._mesh=new Rt(rC,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,nC)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class sC extends Lo{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof On?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=qa.clone(e.uniforms),this.material=new On({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Vp(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Pg extends Lo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class oC extends Lo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class aC{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new fe);this._width=i.width,this._height=i.height,t=new Cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Rn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new sC(xu),this.copyPass.material.blending=hs,this.timer=new bE}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Pg!==void 0&&(o instanceof Pg?i=!0:o instanceof oC&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new fe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class lC extends Lo{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ve}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const uC={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ve(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class wo extends Lo{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new fe(e.x,e.y):new fe(256,256),this.clearColor=new Ve(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Cn(s,o,{type:Rn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const d=new Cn(s,o,{type:Rn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+c,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const h=new Cn(s,o,{type:Rn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+c,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),o=Math.round(o/2)}const a=uC;this.highPassUniforms=qa.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new On({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new fe(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=qa.clone(xu.uniforms),this.blendMaterial=new On({uniforms:this.copyUniforms,vertexShader:xu.vertexShader,fragmentShader:xu.fragmentShader,premultipliedAlpha:!0,blending:zr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ve,this._oldClearAlpha=1,this._basic=new cr,this._fsQuad=new Vp(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new fe(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=wo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=wo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new On({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new fe(.5,.5)},direction:{value:new fe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new On({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}wo.BlurDirectionX=new fe(1,0);wo.BlurDirectionY=new fe(0,1);const $l={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class cC extends Lo{constructor(){super(),this.isOutputPass=!0,this.uniforms=qa.clone($l.uniforms),this.material=new Ix({name:$l.name,uniforms:this.uniforms,vertexShader:$l.vertexShader,fragmentShader:$l.fragmentShader}),this._fsQuad=new Vp(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)===mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===_p?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===xp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===yp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===mc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Mp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ep?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Sp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Lg=1.02,Ng=32,Ig=8;class fC{constructor(e,t){this.kit=e,this.scene=t,this.camera=new Dn(Ng,1,1,170),this.probe=new Dn(Ng,1,1,170),this.points=[],this.at=new O,this.seen=null,this.goal=null,this.now=null,this.menu=!1,this.jolt=0,this.time=0,this.composer=null,this.composed="",this.size=new fe,this.haze=new Ip(722951,40,90),t.fog=this.haze;for(let i=0;i<24;i+=1){const r=i/24*Ot,s=Math.max(Math.abs(Math.sin(r)),Math.abs(Math.cos(r))),o=Tn+(s>.95?1.2:.4);this.points.push(new O(Math.sin(r)*o,0,Math.cos(r)*o),new O(Math.sin(r)*o,.7,Math.cos(r)*o))}}knock(e){this.kit.reducedMotion||(this.jolt=Math.min(1,this.jolt+e))}update(e,t=!1){this.time+=e;const i=this.kit.hud.layout();(i!==this.seen||t!==this.menu)&&(this.seen=i,this.menu=t,this.goal=this.stand(i));const r=this.goal;if(!r)return;(!this.now||this.kit.reducedMotion)&&(this.now={...r});const s=1-Math.exp(-e*7);this.now.distance+=(r.distance-this.now.distance)*s,this.now.x+=(r.x-this.now.x)*s,this.now.y+=(r.y-this.now.y)*s,this.jolt*=Math.exp(-e*9),this.pose(this.camera,this.now.distance),this.camera.position.x+=Math.sin(this.time*71)*this.jolt*.16,this.camera.position.y+=Math.sin(this.time*57)*this.jolt*.16,this.haze.near=this.now.distance+5,this.haze.far=this.now.distance+42,this.camera.setViewOffset(i.width,i.height,-this.now.x,-this.now.y,i.width,i.height)}project(e,t,i,r){return this.at.set(e,t,i).project(this.camera),{x:(this.at.x*.5+.5)*r.width,y:(.5-this.at.y*.5)*r.height}}pose(e,t){e.position.set(0,Math.sin(Lg)*t,Math.cos(Lg)*t),e.lookAt(0,0,0),e.updateMatrixWorld()}stand(e){const{free:t}=e,i=e.shape==="upright"?{left:t.left,top:t.top,right:t.right,bottom:t.top+(t.bottom-t.top)*.215}:{left:t.left+(t.right-t.left)*(e.shape==="short"?.56:.42),top:t.top,right:t.right,bottom:t.bottom},r=[this.menu?i:t];!this.menu&&e.shape==="short"&&e.say&&r.push({left:e.say.right,top:e.free.top,right:e.actions?e.actions.left:e.free.right,bottom:e.height-e.inset.bottom});let s={distance:150,x:0,y:0};this.probe.aspect=e.width/Math.max(1,e.height),this.probe.updateProjectionMatrix();for(const o of r){const a=o.right-o.left-Ig*2,l=o.bottom-o.top-Ig*2;if(a<40||l<40)continue;let u=8,c=150;for(let h=0;h<20;h+=1){const p=(u+c)/2,x=this.extent(p,e);x.right-x.left<=a&&x.bottom-x.top<=l?c=p:u=p}if(c>=s.distance)continue;const d=this.extent(c,e);s={distance:c,x:(o.left+o.right-d.left-d.right)/2,y:(o.top+o.bottom-d.top-d.bottom)/2}}return s}extent(e,t){this.pose(this.probe,e);let i=1/0,r=1/0,s=-1/0,o=-1/0;for(const a of this.points){this.at.copy(a).project(this.probe);const l=(this.at.x*.5+.5)*t.width,u=(.5-this.at.y*.5)*t.height;i=Math.min(i,l),s=Math.max(s,l),r=Math.min(r,u),o=Math.max(o,u)}return{left:i,top:r,right:s,bottom:o}}render(e){if(this.kit.quality==="low"){e.render(this.scene,this.camera);return}if(e.getDrawingBufferSize(this.size),!this.composer){const i=new Cn(this.size.x,this.size.y,{type:Rn,samples:this.kit.quality==="high"?4:0});this.composer=new aC(e,i),this.composer.addPass(new lC(this.scene,this.camera)),this.composer.addPass(new wo(new fe(this.size.x/2,this.size.y/2),.42,.55,.95)),this.composer.addPass(new cC)}const t=`${this.size.x}x${this.size.y}`;t!==this.composed&&(this.composed=t,this.composer.setSize(this.size.x,this.size.y)),this.composer.render()}}const Dg="best",hC=1;function dC(n){const e=new Dp,t=YR(n,e),i=QR(n,e,t.plate),r=$R(n,e,t.plate,XR(n)),s=new tC(n.quality==="low"?220:520);e.add(s.mesh);const o=new ZR(n,e),a=new fC(n,e),l=new KR(n,a),u=TR(n),c=new wR,d=n.store.get(Dg);let h=typeof d=="number"?d:0,p=0,x=0,M=0,g=!1,f=!1,m=!1;const y={pairs:"Faster, and in pairs",slag:"Faster. Never swing at grey slag: let it fall",threes:"Faster, and in threes",faster:"Faster"},v={swing(T,C){i.swing(T,C)},whiff(T){const C=Vt(c.angle,1.5),F=Wt(c.angle,1.5);s.burst(C,.25,F,T?12:5,T?2.6:1.8,0,0,.5,.35,.2),T&&(i.stagger(.42),a.knock(.2))},strike(T){const C=it[T.metal],F=T.grade==="ricochet",I=F||T.grade==="perfect",G=it[F?T.bounce:T.mould].angle;i.strike(T.phi,F),s.burst(T.x,T.y,T.z,F?72:I?46:26,F?8:I?6.4:4.6,Vt(G,.6),Wt(G,.6),C.r,C.g,C.b),o.go(T.x,.05,T.z,.5,I?1.9:1.3,I?.36:.26,I?.9:.55,C.r,C.g,C.b),F&&o.go(0,.06,0,1,6.6,.55,.5,C.r+.3,C.g+.3,C.b+.3),a.knock(F?.6:I?.35:.18)},bounce(T){const C=it[T.metal],F=it[T.mould].angle;t.flash(T.bounce,!1),s.burst(T.x,T.y+.1,T.z,40,6.5,Vt(F,.8),Wt(F,.8),C.r,C.g,C.b),o.go(T.x,.7,T.z,.4,2,.3,.9,C.r,C.g,C.b),a.knock(.3)},pour(T){const C=it[T.metal],F=T.grade==="ricochet";t.flash(T.metal,!0),s.burst(Vt(C.angle,Tn),ss+.1,Wt(C.angle,Tn),F?44:20,F?5.4:3.6,0,0,C.r,C.g,C.b),o.go(Vt(C.angle,Tn),.05,Wt(C.angle,Tn),1.1,F?2.2:1.8,.35,.7,C.r,C.g,C.b)},reject(T){t.flash(T.mould,!1)},spill(T){const C=it[T.metal];t.alarm(),i.flinch(),a.knock(.9),s.burst(T.x,.1,T.z,30,4,0,0,C.r,C.g,C.b),o.go(T.x,.05,T.z,.4,2.1,.45,.9,1,.12,.05)},fade(T){const C=it[T.metal];s.burst(T.x,T.y,T.z,14,3,0,0,C.r,C.g,C.b)},slag(T,C){const F=C>0;s.burst(T.x,T.y,T.z,F?50:24,F?6.5:3,0,0,gi.r,gi.g,gi.b),F?i.strike(T.phi,!0):(i.flinch(),i.stagger(.4)),a.knock(F?.4:.6),o.go(T.x,.05,T.z,.4,1.8,.35,.7,gi.r,gi.g,gi.b)},crumble(T){s.burst(T.x,.12,T.z,12,2,0,0,gi.r*.4,gi.g*.4,gi.b*.4)},sweep(T){o.go(0,.05,0,.8,6.8,.7,.6,1,.72,.3),T&&s.burst(T.x,.3,T.z,30,4.5,0,0,1,.7,.25)},step(){t.surge(),o.go(0,.04,0,6.8,1.2,.8,.5,1,.35,.08)},chain(){}},w=(T,C,F,I,G)=>l.rise(T,C,F,1.5,I,G),E={swing(T,C){v.swing(T,C),u.swing()},whiff(T){v.whiff(T),u.whiff(T),T&&w("Off the ring","#f6ece1",Vt(c.angle,1.5),Wt(c.angle,1.5),!1)},strike(T){v.strike(T);const C=it[T.metal].note;if(T.grade==="ricochet"){m=!0,x=.08,u.ricochet(C);return}u.strike(C,T.grade==="perfect"),T.grade==="perfect"&&(x=.045)},bounce(T){v.bounce(T),u.bounce(it[T.metal].note)},pour(T,C){if(v.pour(T,C),u.pour(it[T.metal].note,_.chain),C===0)return;const F=it[T.metal],I=T.grade==="ricochet"?"Ricochet ":T.paired?"Double ":T.grade==="perfect"?"Perfect ":"";w(`${I}+${C}`,F.css,Vt(F.angle,Tn)+(T.paired&&T.seed<.5?.5:0),Wt(F.angle,Tn),T.grade==="perfect"||T.grade==="ricochet")},reject(T){v.reject(T),u.reject(),n.hud.say(`${it[T.metal].name} does not fit the ${it[T.mould].name.toLowerCase()} mould`,1.8)},spill(T){v.spill(T),l.spill(),u.spill(_.onFloor),_.over?(M=hC,u.over()):_.onFloor===Qs-1&&n.hud.say("One more on the floor ends the run",2.4)},fade(T){v.fade(T)},slag(T,C){if(v.slag(T,C),u.slag(C>0),C>0){x=.05,w(`Smashed +${C}`,gi.css,T.x,T.z,!0);return}w("Chain lost","#ff9a86",T.x,T.z,!0),n.hud.say("That was slag. Let it fall, or ricochet it",2.4)},crumble(T){v.crumble(T),u.crumble()},sweep(T,C){if(v.sweep(T,C),u.sweep(),T){l.sweep(),n.hud.say(`${Zu} in a row: one off the floor`,2.2);return}w(`Clean floor +${C}`,"#ffe7b0",0,0,!0)},step(T){v.step(T),u.step(_.level),n.hud.say(y[T],T==="slag"?3.4:1.8)},chain(T){u.chain(T),!m&&(m=!0,n.hud.say("Ricochet when the ring is shut: triple points. Miss, and it drops",4))}};let _=new ql(E,Math.random),S=new ql(v,Math.random);const N=()=>{n.hud.counter("score","Score",String(_.score)),n.hud.counter("best","Best",String(Math.max(h,_.score))),n.hud.counter("chain","Chain",`x${_.multiplier}`),n.hud.counter("speed","Speed",`${_.heat.toFixed(1)}x`),n.hud.meter("sweep","Streak bonus",_.sweeps/Zu)},R=(T,C,F,I,G)=>{p+=T,t.update(T,F,I),i.update(T,c.angle,C.over),r.update(C.ingots,p),a.update(T,G);for(const K of C.ingots){if(K.phase!=="fly"||K.grade!=="ricochet"&&!K.swept)continue;const H=it[K.metal];s.burst(K.x,K.y,K.z,2,1.2,0,0,H.r,H.g,H.b)}o.update(T),s.update(T,a.camera,I)};return a.update(0),{scene:e,camera:a.camera,start(T){_=new ql(E,Math.random,_a.find(C=>C.id===T.difficulty)??_a[0]),f=!1,M=0,x=0,g=!1,c.reset(),i.reset(),s.clear(),o.clear(),l.clear(),u.start(),n.hud.objective(h>0?`Match the colour. Beat ${h}`:"Match the colour"),n.hud.say(_.shift.slagFrom===0?"Swing as the ring closes. Let grey slag fall":"Face the mould of the same colour. Swing as the ring closes",5),N()},update(T,C){_.over||c.update(C);const F=x>0?T*.25:T;x=Math.max(0,x-T),_.update(F,c.mould,C.pressed("primary"),C.pressed("secondary")),!f&&h>0&&_.score>h&&(f=!0,n.hud.objective("New best. Keep it going"),n.hud.say("New best",2),o.go(0,.05,0,.8,6.8,.9,.8,1,.8,.4),u.best()),N(),R(T,_,_.over?-1:c.mould,_.progress,!1),l.draw(T,_.onFloor),u.update(T,!_.over,_.heat),!(!_.over||g)&&(M-=T,!(M>0)&&(g=!0,l.clear(),_.score>h&&(h=_.score,n.store.set(Dg,h)),n.end({won:!1,title:"Three on the floor",reason:_.lastSpill==="wrong"?"The last ingot went to the wrong mould and spilled.":"The last ingot got past the shield.",results:[{label:"Time",value:`${Math.floor(_.time/60)}:${String(Math.floor(_.time%60)).padStart(2,"0")}`},{label:"Ingots poured",value:String(_.poured)},{label:"Perfect swings",value:String(_.perfects)},{label:"Ricochets",value:String(_.ricochets+_.smashed)},{label:"Longest chain",value:String(_.bestChain)},{label:`${_.shift.name}, top speed`,value:`${_.heat.toFixed(1)}x`}]})))},idle(T){if(u.update(T,!1,1),g){_.cool(T),R(T,_,-1,_.progress,!0);return}S.time>40&&(S=new ql(v,Math.random));const C=zR(S);C.facing>=0&&c.face(C.facing),S.update(T,c.mould,C.press,C.power),R(T,S,c.mould,.2,!0)},render(T){a.render(T)},snapshot(){return{score:_.score,progress:_.progress,health:Math.max(0,1-_.onFloor/Qs),stats:{speed:Math.round(_.fallSpeed*100)/100,heat:Math.round(_.heat*100)/100,lives:Math.max(0,Qs-_.onFloor),maxLives:Qs,onFloor:_.onFloor,multiplier:_.multiplier,chain:_.chain,poured:_.poured,perfects:_.perfects,ricochets:_.ricochets,smashed:_.smashed,sweep:_.sweeps,step:_.level,difficulty:_a.indexOf(_.shift),falling:_.ingots.filter(T=>T.phase==="fall"&&!T.slag).length,slag:_.ingots.filter(T=>T.phase==="fall"&&T.slag).length,facing:c.mould}}}}}const pC={title:"Ricochet Foundry",tagline:"Bat hot metal into its mould",briefing:"Face the mould of the same colour as the ingot and swing as the ring closes. Ricochet pays triple but must be exact. Three on the floor ends the run.",theme:{accent:"#ff9d3f",ink:"#f6ece1",surface:"#140d0a"},actions:{primary:"Swing",secondary:"Ricochet"},options:[{id:"difficulty",label:"Level",choices:_a.map(n=>({id:n.id,label:n.name}))}],setup:dC},mC=["primary","secondary","jump","dash","use"],Ug=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],Fg={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Kl={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},gC={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Pf=56,vC=.16;class _C{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,Pf);this.stickVector={x:s/a*(l/Pf),y:-o/a*(l/Pf)};const u=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var h,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const x of t)Kl[x]&&a.add(Kl[x]);for(const x of this.tapped)Kl[x]&&a.add(Kl[x]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const x of l){if(!x||!x.connected)continue;const M=w=>Math.abs(x.axes[w]??0)>vC?x.axes[w]:0,g=M(0),f=M(1),m=M(2),y=M(3);let v=g!==0||f!==0||m!==0||y!==0;i+=g,r-=f,s+=m*2.6*e,o-=y*1.8*e;for(const[w,E]of Object.entries(gC))(h=x.buttons[Number(w)])!=null&&h.pressed&&(a.add(E),v=!0);(p=x.buttons[9])!=null&&p.pressed&&(u=!0),v&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const d=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*d,y:o*d*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const xC=[],Lf={items:xC},Og=Lf==null?void 0:Lf.items,Wp=(Array.isArray(Og)?Og:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),yC=new Set(Wp.map(n=>n.id)),kg=Wp.some(n=>n.kind==="coin"),Zl={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},SC={low:1,medium:1.5,high:2},MC={low:1e6,medium:16e5,high:16e5},Md=new Set,Sn=n=>(n&&Md.size<4e3&&Md.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...Md],writable:!1,configurable:!1});function Ce(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function EC(n,e){var xe;await Sy();let t={...Zl},i={},r=0;try{const U=JSON.parse(cn.loadSaved()||"{}");if(U&&typeof U=="object"){const J=U.settings||{};t={volume:typeof J.volume=="number"?Math.min(1,Math.max(0,J.volume)):Zl.volume,sensitivity:typeof J.sensitivity=="number"?Math.min(3,Math.max(.2,J.sensitivity)):Zl.sensitivity,invertY:J.invertY===!0,quality:["low","medium","high"].includes(J.quality)?J.quality:Zl.quality,reducedMotion:typeof J.reducedMotion=="boolean"?J.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},U.store&&typeof U.store=="object"&&(i=U.store),typeof U.best=="number"&&Number.isFinite(U.best)&&(r=Math.max(0,Math.floor(U.best)))}}catch{}const s=()=>cn.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=Ce("canvas",{id:"toki-view",tabindex:0}),c=Ce("canvas",{id:"toki-hud-canvas"}),d=Ce("div",{class:"toki-objective"}),h=Ce("div",{class:"toki-meters"}),p=Ce("div",{class:"toki-counters"}),x=Ce("div",{class:"toki-say",role:"status"}),M=Ce("div",{class:"toki-crosshair",hidden:!0}),g=Ce("div",{class:"toki-say-room"},[x]),f=Ce("div",{id:"toki-hud"},[d,h,p,g,M]),m=Ce("div",{class:"toki-safe"}),y=Ce("div",{class:"toki-stick",hidden:!0},[Ce("div",{class:"toki-knob"})]),v=Ce("div",{class:"toki-touch-buttons",hidden:!0}),w=Ce("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Qe()}),E=Ce("div",{id:"toki-screen",hidden:!0}),_=Ce("div",{id:"toki-shell"},[u,c,f,y,v,w,E,m]);_.style.setProperty("--accent",n.theme.accent),_.style.setProperty("--ink",n.theme.ink),_.style.setProperty("--surface",n.theme.surface),e.replaceChildren(_),document.title=n.title;const S=new MR({canvas:u,antialias:t.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=t.quality!=="low",S.shadowMap.type=tx,S.toneMapping=mc,S.info.autoReset=!1;let N=1,R=0,T=!1;const C=()=>{const U=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),J=Math.sqrt(MC[t.quality]/U),le=Math.min(window.devicePixelRatio||1,SC[t.quality],J)*N;Math.abs(le-S.getPixelRatio())>.01&&S.setPixelRatio(le)};C();const F=new AudioContext,I=F.createGain(),G=F.createAnalyser();G.fftSize=512,I.gain.value=t.volume,I.connect(G),G.connect(F.destination);const K=new Float32Array(G.fftSize);let H=0;const V=new Map,L=new Map;let B=0,X=null,ne=!1;const de=[],W=()=>{const U=_.getBoundingClientRect(),J=e.clientWidth||1,le=e.clientHeight||1,q=ei=>{const ci=ei.getBoundingClientRect();return ci.width<1||ci.height<1?null:Object.freeze({left:Math.floor(ci.left-U.left),top:Math.floor(ci.top-U.top),right:Math.ceil(ci.right-U.left),bottom:Math.ceil(ci.bottom-U.top)})},he=window.getComputedStyle(m),Ue=ei=>Math.max(0,Math.round(parseFloat(ei)||0)),_e=Object.freeze({top:Ue(he.paddingTop),right:Ue(he.paddingRight),bottom:Ue(he.paddingBottom),left:Ue(he.paddingLeft)}),et=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),yt=q(d),At=q(h),Bt=q(p),xn=q(g),Hn=q(v),Wi=q(w);let Ci=_e.left,zt=_e.top,Gn=J-_e.right,ui=le-_e.bottom;for(const ei of[yt,Wi,Bt,At,xn])ei&&(ei.top+ei.bottom<le?zt=Math.max(zt,ei.bottom):ui=Math.min(ui,ei.top));return Hn&&Hn.top<ui&&Hn.bottom>zt&&((Hn.left-Ci)*(ui-zt)>=(Gn-Ci)*(Hn.top-zt)?Gn=Math.min(Gn,Hn.left):ui=Hn.top),Gn=Math.max(Ci,Gn),ui=Math.max(zt,ui),Object.freeze({width:J,height:le,shape:et==="upright"||et==="short"?et:"wide",touch:!w.hidden,inset:_e,objective:yt,meters:At,counters:Bt,say:xn,actions:Hn,pause:Wi,free:Object.freeze({left:Ci,top:zt,right:Gn,bottom:ui})})},ce={layout(){return X??(X=W())},onLayout(U){typeof U=="function"&&de.length<8&&de.push(U)},objective(U){d.textContent!==U&&(X=null),d.textContent=Sn(U),d.hidden=!U},meter(U,J,le){let q=V.get(U);if(le===null){q==null||q.row.remove(),V.delete(U),X=null;return}if(!q){X=null;const he=Ce("div",{class:"toki-meter-fill"}),Ue=Ce("div",{class:"toki-meter"},[Ce("span",{text:Sn(J)}),Ce("div",{class:"toki-meter-track"},[he])]);h.append(Ue),q={row:Ue,fill:he},V.set(U,q)}q.fill.style.width=`${Math.round(Math.min(1,Math.max(0,le))*100)}%`},counter(U,J,le){let q=L.get(U);if(le===null){q==null||q.row.remove(),L.delete(U),X=null;return}if(!q){X=null;const he=Ce("strong"),Ue=Ce("div",{class:"toki-counter"},[Ce("span",{text:Sn(J)}),he]);p.append(Ue),q={row:Ue,value:he},L.set(U,q)}q.value.textContent!==le&&((q.value.textContent||"").length!==le.length&&(X=null),q.value.textContent=Sn(le))},say(U,J=4){x.textContent=Sn(U),x.hidden=!U,X=null,window.clearTimeout(B),U&&(B=window.setTimeout(()=>{x.hidden=!0,X=null},J*1e3))},crosshair(U){M.hidden=!U},canvas:c},ge=()=>{var U;ce.objective("");for(const J of[...V.keys()])ce.meter(J,"",null);for(const J of[...L.keys()])ce.counter(J,"",null);ce.say(""),ce.crosshair(!1),(U=c.getContext("2d"))==null||U.clearRect(0,0,c.width,c.height)};let re=a?"preview":"title",ae=!1,Ne={title:"",reason:"",results:[],newBest:!1};const je=(U,J)=>typeof U=="string"||typeof U=="number"?String(U).replace(/\s+/g," ").trim().slice(0,J):"",Oe={renderer:S,audio:{ctx:F,out:I},hud:ce,owns:U=>yC.has(U)&&cn.owns(U),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(U,J){const le=document.createElement("canvas");return le.width=Math.max(1,Math.min(4096,Math.floor(U))),le.height=Math.max(1,Math.min(4096,Math.floor(J))),le},end(U){if(re!=="playing")return;re="ended",ae=!!(U!=null&&U.won),Ge.releaseAll(),Me();const J=Math.max(0,Math.floor(pe.snapshot().score||0)),le=(Array.isArray(U==null?void 0:U.results)?U.results:[]).slice(0,6).map(he=>({label:je(he==null?void 0:he.label,24),value:je(he==null?void 0:he.value,24)})).filter(he=>he.label&&he.value),q=J>r;q&&(r=J,s()),Ne={title:je(U==null?void 0:U.title,40),reason:je(U==null?void 0:U.reason,160),results:le,newBest:q},cn.gameOver(J,ae),ue("ended")},store:{get:U=>i[U],set(U,J){U.length>32||Object.keys(i).length>=16&&!(U in i)||(i[U]=typeof J=="string"?J.slice(0,120):J,s())}}};if(a){const U=(o.get("preview")||"").split(",").filter(Boolean);cn.setOwnedForPreview(U),f.hidden=!0;const J=new Dp;J.background=new Ve(1645345),J.add(new Dx(14673663,2105898,1.1));const le=new _d(16777215,2.4);le.position.set(3,5,4),le.castShadow=!0,J.add(le);const q=new _d(10467327,1.2);q.position.set(-4,2,-3),J.add(q);const he=new Rt(new Ga(1.6,48),new ni({color:2369070,roughness:.9}));he.rotation.x=-Math.PI/2,he.receiveShadow=!0,J.add(he);const Ue=n.preview?n.preview(Oe,U):new gn,_e=new Yr().setFromObject(Ue),et=_e.getSize(new O),yt=_e.getCenter(new O),At=1.5/Math.max(et.x,et.y,et.z,.001),Bt=new gn;Ue.position.sub(yt),Bt.add(Ue),Bt.scale.setScalar(At),Bt.position.y=et.y*At/2+.02,J.add(Bt);const xn=new Dn(38,1,.1,50);xn.position.set(2.1,1.5,2.6),xn.lookAt(0,.7,0);const Hn=()=>{const zt=e.clientWidth||1,Gn=e.clientHeight||1;S.setSize(zt,Gn,!1),xn.aspect=zt/Gn,xn.updateProjectionMatrix()};new ResizeObserver(Hn).observe(e),Hn();let Wi=0;const Ci=zt=>{l||(Bt.rotation.y=zt*6e-4),S.info.reset(),S.render(J,xn),Wi+=1,cn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Wi,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:jl,audioPeak:0,camera:[xn.position.x,xn.position.y,xn.position.z],yaw:0,pitch:0,device:"keyboard"}),Wi===3&&cn.ready(),window.requestAnimationFrame(Ci)};window.requestAnimationFrame(Ci);return}const Xe=mC.filter(U=>typeof n.actions[U]=="string"),Ge=new _C({surface:u,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{re==="playing"?Qe():re==="paused"&&Ye==="pause"&&ot()},onTouch:()=>{pt=!0,Ae()},onStick:U=>{y.hidden=!U,U&&(y.style.left=`${U.x}px`,y.style.top=`${U.y}px`,y.firstElementChild.style.transform=`translate(${U.dx}px, ${U.dy}px)`)}});for(const U of Xe){const J=Ce("button",{type:"button",class:`toki-touch toki-touch-${U}`,text:Sn(n.actions[U])}),le=q=>he=>{he.preventDefault(),Ge.setTouchAction(U,q)};J.addEventListener("pointerdown",le(!0));for(const q of["pointerup","pointercancel","pointerleave"])J.addEventListener(q,le(!1));v.append(J)}let oe=!1;const Se=()=>{var U;if(Ge.device==="keyboard")try{const J=u.requestPointerLock();(U=J==null?void 0:J.catch)==null||U.call(J,()=>{})}catch{}},Me=()=>{document.pointerLockElement&&document.exitPointerLock(),oe=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?oe=!0:oe&&re==="playing"&&(oe=!1,Qe())}),document.addEventListener("visibilitychange",()=>{document.hidden&&re==="playing"&&Qe()}),u.addEventListener("pointerdown",U=>{window.focus(),re==="playing"&&U.pointerType==="mouse"&&Se()});const pe=n.setup(Oe),Te={};for(const U of n.options||[])Te[U.id]=((xe=U.choices[0])==null?void 0:xe.id)??"";let qe=0,ze=0;const Je=()=>{ge(),Ge.releaseAll(),pe.start({...Te}),qe=0,ze=0,H=0,re="playing",ue(null),F.resume(),cn.gameplayStart(),Se(),T=!1,R=0},Qe=()=>{re==="playing"&&(re="paused",Ge.releaseAll(),Me(),F.suspend(),ue("pause"))},ot=()=>{re==="paused"&&(re="playing",ue(null),F.resume(),Se())},z=()=>{ge(),re="title",F.resume(),ue("title")};cn.onPause(()=>Qe()),cn.onContinue(()=>{re!=="ended"||ae||!kg||!pe.resume||(Ge.releaseAll(),pe.resume(),re="playing",ue(null),F.resume())}),window.addEventListener("keydown",U=>{U.code!=="Enter"||U.repeat||Ye!=="title"&&Ye!=="ended"&&Ye!=="pause"||(U.preventDefault(),Ye==="pause"?ot():Je())});const Ct=U=>{var J;U&&(window.parent===window||(J=navigator.userActivation)!=null&&J.hasBeenActive)&&U.focus({preventScroll:!0})};let Ye=null,pt=!1;function Ae(){const U=pt&&Ye===null;v.hidden===U&&(X=null,ne=!0),v.hidden=!U,w.hidden=!U}let gt="title";const Ie=(U,J,le,q=!1)=>Ce("button",{id:U,type:"button",class:q?"toki-button toki-primary":"toki-button",text:J,onclick:le}),We=(U,J,le,q)=>Ce("div",{class:"toki-field"},[Ce("span",{class:"toki-label",text:U}),Ce("div",{class:"toki-segmented",role:"group","aria-label":U},J.map(he=>Ce("button",{type:"button",class:"toki-segment","aria-pressed":String(le()===he.id),text:he.label,onclick:()=>{q(he.id),ue(Ye)}})))]),P=(U,J,le,q,he,Ue)=>{const _e=Ce("input",{type:"range",min:J,max:le,step:q,value:he,"aria-label":U,oninput:()=>{Ue(Number(_e.value)),s()}});return Ce("label",{class:"toki-field"},[Ce("span",{class:"toki-label",text:U}),_e])},A=(U,J,le)=>{const q=Ce("input",{type:"checkbox","aria-label":U,oninput:()=>{le(q.checked),s()}});return q.checked=J,Ce("label",{class:"toki-field toki-toggle"},[Ce("span",{class:"toki-label",text:U}),q])},Y=()=>Wp.length>0&&cn.hasStore()?Ie("toki-store","Store",()=>cn.openStore()):null;function ue(U){if(Ye=U,Ae(),E.hidden=U===null,E.dataset.screen=U??"",f.hidden=re!=="playing"&&re!=="paused",X=null,U===null){E.replaceChildren(),Ct(u);return}let J;if(U==="title")J=Ce("div",{class:"toki-panel toki-title"},[Ce("h1",{text:Sn(n.title)}),Ce("p",{class:"toki-tagline",text:Sn(n.tagline)}),Ce("p",{class:"toki-briefing",text:Sn(n.briefing)}),...(n.options||[]).map(le=>We(Sn(le.label),le.choices.map(q=>({id:q.id,label:Sn(q.label)})),()=>Te[le.id],q=>{Te[le.id]=q})),Ce("div",{class:"toki-row"},[Ie("toki-play","Play",Je,!0),Y(),Ie("toki-settings","Settings",()=>{gt="title",ue("settings")}),Ie("toki-controls","Controls",()=>{gt="title",ue("controls")})])]);else if(U==="pause")J=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Paused"}),Ce("div",{class:"toki-column"},[Ie("toki-resume","Resume",ot,!0),Y(),Ie("toki-settings","Settings",()=>{gt="pause",ue("settings")}),Ie("toki-controls","Controls",()=>{gt="pause",ue("controls")}),Ie("toki-restart","Restart",Je),Ie("toki-title","Quit to title",z)])]);else if(U==="ended"){const le=Math.max(0,Math.floor(pe.snapshot().score||0)),q=he=>he.toLocaleString("en-US");J=Ce("div",{class:`toki-panel toki-ended ${ae?"toki-won":"toki-lost"}`},[Ce("p",{class:"toki-tagline",text:ae?"Run complete":"Run over"}),Ce("h2",{text:Sn(Ne.title)||(ae?"You made it":"Not this time")}),Ne.reason?Ce("p",{class:"toki-briefing",text:Sn(Ne.reason)}):null,Ce("div",{class:"toki-scoreline"},[Ce("div",{class:"toki-score"},[Ce("span",{class:"toki-label",text:"Score"}),Ce("strong",{text:q(le)})]),Ce("div",{class:"toki-score toki-best"},[Ce("span",{class:"toki-label",text:Ne.newBest?"New best":"Best"}),Ce("strong",{text:q(Math.max(r,le))})])]),Ne.results.length?Ce("dl",{class:"toki-results"},Ne.results.flatMap(he=>[Ce("dt",{text:Sn(he.label)}),Ce("dd",{text:Sn(he.value)})])):null,Ce("div",{class:"toki-row"},[Ie("toki-again","Play again",Je,!0),!ae&&kg&&pe.resume&&cn.hasContinue()?Ie("toki-continue","Continue",()=>cn.offerContinue()):null,Y(),Ie("toki-title","Title",z)])])}else if(U==="settings")J=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Settings"}),P("Volume",0,1,.05,t.volume,le=>{t.volume=le,I.gain.value=le}),P("Look sensitivity",.2,3,.1,t.sensitivity,le=>{t.sensitivity=le}),A("Invert look up and down",t.invertY,le=>{t.invertY=le}),We("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,le=>{t.quality=le,S.shadowMap.enabled=le!=="low",N=1,T=!1,R=0,C(),s()}),A("Reduce motion",t.reducedMotion,le=>{t.reducedMotion=le}),Ce("div",{class:"toki-row"},[Ie("toki-back","Back",()=>ue(gt),!0)])]);else{const le=[["Move",Ug[0][1],"Left stick"],["Look",Ug[1][1],"Right stick"],...Xe.map(q=>[n.actions[q],Fg[q].keyboard,Fg[q].controller]),["Pause","Esc or P","Start"]];J=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Controls"}),Ce("table",{class:"toki-table"},[Ce("thead",{},[Ce("tr",{},[Ce("th",{text:""}),Ce("th",{text:"Keyboard and mouse"}),Ce("th",{text:"Controller"})])]),Ce("tbody",{},le.map(([q,he,Ue])=>Ce("tr",{},[Ce("th",{text:q}),Ce("td",{text:he}),Ce("td",{text:Ue})])))]),Ce("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ce("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ce("div",{class:"toki-row"},[Ie("toki-back","Back",()=>ue(gt),!0)])])}E.replaceChildren(J),E.scrollTop=0,Ct(J.querySelector(".toki-primary"))}const se=()=>{var le;const U=e.clientWidth||1,J=e.clientHeight||1;C(),S.setSize(U,J,!1),pe.camera.aspect=U/J,pe.camera.updateProjectionMatrix(),c.width=U,c.height=J,X=null,ne=!0,(le=pe.resize)==null||le.call(pe,U,J)};new ResizeObserver(se).observe(e),se();const ye=new O,Ee=new O;let ee=jl;const ie=()=>{const U=pe.scene,J={...jl,environment:U.environment!==null,fog:U.fog!==null,post:typeof pe.render=="function"};return U.traverseVisible(le=>{if(le instanceof vc){J.lights+=1,le.castShadow&&(J.shadowLights+=1);return}if(!(le instanceof Rt))return;J.meshes+=1,le.castShadow&&(J.casters+=1);const q=Array.isArray(le.material)?le.material[0]:le.material;q&&(q instanceof ni?(J.lit+=1,(q.map||q.bumpMap||q.normalMap||q.roughnessMap)&&(J.textured+=1),(q.bumpMap||q.normalMap)&&(J.relief+=1),(J.environment||q.envMap)&&(J.reflecting+=1)):q instanceof SE||q instanceof yE||q instanceof W0?(J.lit+=1,(q.map||q.bumpMap||q.normalMap)&&(J.textured+=1),(q.bumpMap||q.normalMap)&&(J.relief+=1),!(q instanceof W0)&&q.envMap&&(J.reflecting+=1)):q instanceof cr?J.unlit+=1:J.custom+=1)}),J},ve=[];let D=performance.now(),te=0,j=0;const we=U=>{var yt;const J=(U-D)/1e3;D=U;const le=Math.min(Math.max(J,0),1/20);if(j+=1,ne){ne=!1;const At=ce.layout();for(const Bt of de)Bt(At)}re==="playing"?(Ge.beginFrame(le),pe.update(le,Ge),qe+=1,ze+=le):(re==="title"||re==="ended")&&((yt=pe.idle)==null||yt.call(pe,le)),S.info.reset(),pe.render?pe.render(S):S.render(pe.scene,pe.camera);const q=J>.25;re!=="paused"&&!q&&(ve.push(J),ve.length>90&&ve.shift());const he=ve.reduce((At,Bt)=>At+Bt,0)/Math.max(1,ve.length),Ue=he>0?1/he:0;if(j%6===0&&F.state==="running"){G.getFloatTimeDomainData(K);let At=0;for(let Bt=0;Bt<K.length;Bt+=1)At+=K[Bt]*K[Bt];H=Math.max(H,Math.sqrt(At/K.length))}if(q)te=0;else if(re!=="paused"&&ve.length>=45&&!T){if(R>0)Ue<R*1.1&&(T=!0,N=1,C(),ve.length=0),R=0,te=0;else if(te=Ue<50?te+J:0,te>1.5&&N>.5){const At=N===1;At&&(R=Ue),N=Math.max(.5,N*(At?.7:.85)),C(),te=0,ve.length=0}}(j===2||j%60===0)&&(ee=ie());const _e=pe.snapshot();pe.camera.getWorldPosition(Ee),pe.camera.getWorldDirection(ye);const et={phase:re,score:Math.max(0,Math.floor(_e.score||0)),progress:Math.min(1,Math.max(0,_e.progress||0)),health:Math.min(1,Math.max(0,_e.health??1)),stats:_e.stats||{},tick:qe,runSeconds:ze,fps:Ue,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:ee,audioPeak:H,camera:[Ee.x,Ee.y,Ee.z],yaw:Math.atan2(ye.x,ye.z),pitch:Math.asin(Math.max(-1,Math.min(1,ye.y))),device:Ge.device};cn.report(et),j===2&&cn.ready(),window.requestAnimationFrame(we)};ue("title"),window.requestAnimationFrame(we)}function wC(){const n=ia.useRef(null),e=ia.useRef(!1);return ia.useEffect(()=>{e.current||!n.current||(e.current=!0,EC(pC,n.current))},[]),Zg.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}ex(document.getElementById("root")).render(Zg.jsx(wC,{}));
