(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var Jg={exports:{}},oc={},Zg={exports:{}},at={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Za=Symbol.for("react.element"),hy=Symbol.for("react.portal"),dy=Symbol.for("react.fragment"),py=Symbol.for("react.strict_mode"),my=Symbol.for("react.profiler"),gy=Symbol.for("react.provider"),vy=Symbol.for("react.context"),_y=Symbol.for("react.forward_ref"),xy=Symbol.for("react.suspense"),yy=Symbol.for("react.memo"),My=Symbol.for("react.lazy"),fm=Symbol.iterator;function Sy(n){return n===null||typeof n!="object"?null:(n=fm&&n[fm]||n["@@iterator"],typeof n=="function"?n:null)}var Qg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},jg=Object.assign,ev={};function Ro(n,e,t){this.props=n,this.context=e,this.refs=ev,this.updater=t||Qg}Ro.prototype.isReactComponent={};Ro.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Ro.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function tv(){}tv.prototype=Ro.prototype;function Id(n,e,t){this.props=n,this.context=e,this.refs=ev,this.updater=t||Qg}var Nd=Id.prototype=new tv;Nd.constructor=Id;jg(Nd,Ro.prototype);Nd.isPureReactComponent=!0;var hm=Array.isArray,nv=Object.prototype.hasOwnProperty,Dd={current:null},iv={key:!0,ref:!0,__self:!0,__source:!0};function rv(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)nv.call(e,i)&&!iv.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Za,type:n,key:s,ref:o,props:r,_owner:Dd.current}}function wy(n,e){return{$$typeof:Za,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function Ud(n){return typeof n=="object"&&n!==null&&n.$$typeof===Za}function Ey(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var dm=/\/+/g;function Rc(n,e){return typeof n=="object"&&n!==null&&n.key!=null?Ey(""+n.key):e.toString(36)}function nu(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case Za:case hy:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Rc(o,0):i,hm(r)?(t="",n!=null&&(t=n.replace(dm,"$&/")+"/"),nu(r,e,t,"",function(u){return u})):r!=null&&(Ud(r)&&(r=wy(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(dm,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",hm(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Rc(s,a);o+=nu(s,e,t,l,r)}else if(l=Sy(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Rc(s,a++),o+=nu(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function al(n,e,t){if(n==null)return n;var i=[],r=0;return nu(n,i,"","",function(s){return e.call(t,s,r++)}),i}function Ty(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Fn={current:null},iu={transition:null},Ay={ReactCurrentDispatcher:Fn,ReactCurrentBatchConfig:iu,ReactCurrentOwner:Dd};function sv(){throw Error("act(...) is not supported in production builds of React.")}at.Children={map:al,forEach:function(n,e,t){al(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return al(n,function(){e++}),e},toArray:function(n){return al(n,function(e){return e})||[]},only:function(n){if(!Ud(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};at.Component=Ro;at.Fragment=dy;at.Profiler=my;at.PureComponent=Id;at.StrictMode=py;at.Suspense=xy;at.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Ay;at.act=sv;at.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=jg({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Dd.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)nv.call(e,l)&&!iv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:Za,type:n.type,key:r,ref:s,props:i,_owner:o}};at.createContext=function(n){return n={$$typeof:vy,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:gy,_context:n},n.Consumer=n};at.createElement=rv;at.createFactory=function(n){var e=rv.bind(null,n);return e.type=n,e};at.createRef=function(){return{current:null}};at.forwardRef=function(n){return{$$typeof:_y,render:n}};at.isValidElement=Ud;at.lazy=function(n){return{$$typeof:My,_payload:{_status:-1,_result:n},_init:Ty}};at.memo=function(n,e){return{$$typeof:yy,type:n,compare:e===void 0?null:e}};at.startTransition=function(n){var e=iu.transition;iu.transition={};try{n()}finally{iu.transition=e}};at.unstable_act=sv;at.useCallback=function(n,e){return Fn.current.useCallback(n,e)};at.useContext=function(n){return Fn.current.useContext(n)};at.useDebugValue=function(){};at.useDeferredValue=function(n){return Fn.current.useDeferredValue(n)};at.useEffect=function(n,e){return Fn.current.useEffect(n,e)};at.useId=function(){return Fn.current.useId()};at.useImperativeHandle=function(n,e,t){return Fn.current.useImperativeHandle(n,e,t)};at.useInsertionEffect=function(n,e){return Fn.current.useInsertionEffect(n,e)};at.useLayoutEffect=function(n,e){return Fn.current.useLayoutEffect(n,e)};at.useMemo=function(n,e){return Fn.current.useMemo(n,e)};at.useReducer=function(n,e,t){return Fn.current.useReducer(n,e,t)};at.useRef=function(n){return Fn.current.useRef(n)};at.useState=function(n){return Fn.current.useState(n)};at.useSyncExternalStore=function(n,e,t){return Fn.current.useSyncExternalStore(n,e,t)};at.useTransition=function(){return Fn.current.useTransition()};at.version="18.3.1";Zg.exports=at;var aa=Zg.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var by=aa,Ry=Symbol.for("react.element"),Cy=Symbol.for("react.fragment"),Py=Object.prototype.hasOwnProperty,Ly=by.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Iy={key:!0,ref:!0,__self:!0,__source:!0};function ov(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)Py.call(e,i)&&!Iy.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Ry,type:n,key:s,ref:o,props:r,_owner:Ly.current}}oc.Fragment=Cy;oc.jsx=ov;oc.jsxs=ov;Jg.exports=oc;var av=Jg.exports;const ru={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},Ny="arcade-sdk",Dy="arcade-host",lv=2,Gf=/^[a-z][a-z0-9-]{1,23}$/,uv=4096;let su={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:ru,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},pm=!1,Hf=new Set,Vf="",Wf=null,la=!1,Xf=null,Qo=!1,ou="",jo=null;function as(n){window.parent!==window&&window.parent.postMessage({ns:Ny,v:lv,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==Dy||e.v!==lv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Hf=new Set(e.owned.filter(t=>typeof t=="string"&&Gf.test(t))),typeof e.saved=="string"&&e.saved.length<=uv&&(Vf=e.saved),Qo=e.store===!0,ou=typeof e.coin=="string"&&Gf.test(e.coin)?e.coin:"",jo==null||jo(),jo=null):e.type==="continue"&&la&&Wf?(la=!1,Wf()):e.type==="pause"&&Xf&&Xf())});function Uy(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);jo=()=>{window.clearTimeout(t),e()},as({type:"hello"})})}const pn={ready(){pm||(pm=!0,as({type:"ready"}))},gameplayStart(){la=!1,as({type:"gameplayStart"})},gameOver(n,e){la=!e,as({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){su=n},owns(n){return Hf.has(n)},setOwnedForPreview(n){Hf=new Set(n.filter(e=>Gf.test(e)))},onContinue(n){Wf=n},onPause(n){Xf=n},hasStore(){return Qo},hasContinue(){return Qo&&ou!==""},openStore(){Qo&&as({type:"store"})},offerContinue(){Qo&&ou&&la&&as({type:"store",item:ou})},loadSaved(){return Vf},save(n){n.length>uv||(Vf=n,as({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...su,stats:{...su.stats},camera:[...su.camera]}),writable:!1,configurable:!1});var cv={exports:{}},oi={},fv={exports:{}},hv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(W,C){var U=W.length;W.push(C);e:for(;0<U;){var k=U-1>>>1,j=W[k];if(0<r(j,C))W[k]=C,W[U]=j,U=k;else break e}}function t(W){return W.length===0?null:W[0]}function i(W){if(W.length===0)return null;var C=W[0],U=W.pop();if(U!==C){W[0]=U;e:for(var k=0,j=W.length,ae=j>>>1;k<ae;){var X=2*(k+1)-1,se=W[X],ge=X+1,ve=W[ge];if(0>r(se,U))ge<j&&0>r(ve,se)?(W[k]=ve,W[ge]=U,k=ge):(W[k]=se,W[X]=U,k=X);else if(ge<j&&0>r(ve,U))W[k]=ve,W[ge]=U,k=ge;else break e}}return C}function r(W,C){var U=W.sortIndex-C.sortIndex;return U!==0?U:W.id-C.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,h=null,d=3,p=!1,g=!1,M=!1,v=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(W){for(var C=t(u);C!==null;){if(C.callback===null)i(u);else if(C.startTime<=W)i(u),C.sortIndex=C.expirationTime,e(l,C);else break;C=t(u)}}function x(W){if(M=!1,y(W),!g)if(t(l)!==null)g=!0,K(E);else{var C=t(u);C!==null&&H(x,C.startTime-W)}}function E(W,C){g=!1,M&&(M=!1,f(S),S=-1),p=!0;var U=d;try{for(y(C),h=t(l);h!==null&&(!(h.expirationTime>C)||W&&!D());){var k=h.callback;if(typeof k=="function"){h.callback=null,d=h.priorityLevel;var j=k(h.expirationTime<=C);C=n.unstable_now(),typeof j=="function"?h.callback=j:h===t(l)&&i(l),y(C)}else i(l);h=t(l)}if(h!==null)var ae=!0;else{var X=t(u);X!==null&&H(x,X.startTime-C),ae=!1}return ae}finally{h=null,d=U,p=!1}}var w=!1,_=null,S=-1,N=5,R=-1;function D(){return!(n.unstable_now()-R<N)}function T(){if(_!==null){var W=n.unstable_now();R=W;var C=!0;try{C=_(!0,W)}finally{C?L():(w=!1,_=null)}}else w=!1}var L;if(typeof m=="function")L=function(){m(T)};else if(typeof MessageChannel<"u"){var I=new MessageChannel,V=I.port2;I.port1.onmessage=T,L=function(){V.postMessage(null)}}else L=function(){v(T,0)};function K(W){_=W,w||(w=!0,L())}function H(W,C){S=v(function(){W(n.unstable_now())},C)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(W){W.callback=null},n.unstable_continueExecution=function(){g||p||(g=!0,K(E))},n.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<W?Math.floor(1e3/W):5},n.unstable_getCurrentPriorityLevel=function(){return d},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(W){switch(d){case 1:case 2:case 3:var C=3;break;default:C=d}var U=d;d=C;try{return W()}finally{d=U}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(W,C){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var U=d;d=W;try{return C()}finally{d=U}},n.unstable_scheduleCallback=function(W,C,U){var k=n.unstable_now();switch(typeof U=="object"&&U!==null?(U=U.delay,U=typeof U=="number"&&0<U?k+U:k):U=k,W){case 1:var j=-1;break;case 2:j=250;break;case 5:j=1073741823;break;case 4:j=1e4;break;default:j=5e3}return j=U+j,W={id:c++,callback:C,priorityLevel:W,startTime:U,expirationTime:j,sortIndex:-1},U>k?(W.sortIndex=U,e(u,W),t(l)===null&&W===t(u)&&(M?(f(S),S=-1):M=!0,H(x,U-k))):(W.sortIndex=j,e(l,W),g||p||(g=!0,K(E))),W},n.unstable_shouldYield=D,n.unstable_wrapCallback=function(W){var C=d;return function(){var U=d;d=C;try{return W.apply(this,arguments)}finally{d=U}}}})(hv);fv.exports=hv;var Fy=fv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Oy=aa,si=Fy;function Se(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var dv=new Set,wa={};function bs(n,e){ho(n,e),ho(n+"Capture",e)}function ho(n,e){for(wa[n]=e,n=0;n<e.length;n++)dv.add(e[n])}var mr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),qf=Object.prototype.hasOwnProperty,By=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,mm={},gm={};function ky(n){return qf.call(gm,n)?!0:qf.call(mm,n)?!1:By.test(n)?gm[n]=!0:(mm[n]=!0,!1)}function zy(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function Gy(n,e,t,i){if(e===null||typeof e>"u"||zy(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function On(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var fn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){fn[n]=new On(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];fn[e]=new On(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){fn[n]=new On(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){fn[n]=new On(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){fn[n]=new On(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){fn[n]=new On(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){fn[n]=new On(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){fn[n]=new On(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){fn[n]=new On(n,5,!1,n.toLowerCase(),null,!1,!1)});var Fd=/[\-:]([a-z])/g;function Od(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(Fd,Od);fn[e]=new On(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(Fd,Od);fn[e]=new On(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(Fd,Od);fn[e]=new On(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){fn[n]=new On(n,1,!1,n.toLowerCase(),null,!1,!1)});fn.xlinkHref=new On("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){fn[n]=new On(n,1,!1,n.toLowerCase(),null,!0,!0)});function Bd(n,e,t,i){var r=fn.hasOwnProperty(e)?fn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Gy(e,t,r,i)&&(t=null),i||r===null?ky(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var xr=Oy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ll=Symbol.for("react.element"),Xs=Symbol.for("react.portal"),qs=Symbol.for("react.fragment"),kd=Symbol.for("react.strict_mode"),Yf=Symbol.for("react.profiler"),pv=Symbol.for("react.provider"),mv=Symbol.for("react.context"),zd=Symbol.for("react.forward_ref"),$f=Symbol.for("react.suspense"),Kf=Symbol.for("react.suspense_list"),Gd=Symbol.for("react.memo"),br=Symbol.for("react.lazy"),gv=Symbol.for("react.offscreen"),vm=Symbol.iterator;function Fo(n){return n===null||typeof n!="object"?null:(n=vm&&n[vm]||n["@@iterator"],typeof n=="function"?n:null)}var kt=Object.assign,Cc;function ea(n){if(Cc===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Cc=e&&e[1]||""}return`
`+Cc+n}var Pc=!1;function Lc(n,e){if(!n||Pc)return"";Pc=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{Pc=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?ea(n):""}function Hy(n){switch(n.tag){case 5:return ea(n.type);case 16:return ea("Lazy");case 13:return ea("Suspense");case 19:return ea("SuspenseList");case 0:case 2:case 15:return n=Lc(n.type,!1),n;case 11:return n=Lc(n.type.render,!1),n;case 1:return n=Lc(n.type,!0),n;default:return""}}function Jf(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case qs:return"Fragment";case Xs:return"Portal";case Yf:return"Profiler";case kd:return"StrictMode";case $f:return"Suspense";case Kf:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case mv:return(n.displayName||"Context")+".Consumer";case pv:return(n._context.displayName||"Context")+".Provider";case zd:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Gd:return e=n.displayName||null,e!==null?e:Jf(n.type)||"Memo";case br:e=n._payload,n=n._init;try{return Jf(n(e))}catch{}}return null}function Vy(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Jf(e);case 8:return e===kd?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Yr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function vv(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Wy(n){var e=vv(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function ul(n){n._valueTracker||(n._valueTracker=Wy(n))}function _v(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=vv(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Tu(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Zf(n,e){var t=e.checked;return kt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function _m(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=Yr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function xv(n,e){e=e.checked,e!=null&&Bd(n,"checked",e,!1)}function Qf(n,e){xv(n,e);var t=Yr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?jf(n,e.type,t):e.hasOwnProperty("defaultValue")&&jf(n,e.type,Yr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function xm(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function jf(n,e,t){(e!=="number"||Tu(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var ta=Array.isArray;function ro(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+Yr(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function eh(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Se(91));return kt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function ym(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(Se(92));if(ta(t)){if(1<t.length)throw Error(Se(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:Yr(t)}}function yv(n,e){var t=Yr(e.value),i=Yr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function Mm(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Mv(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function th(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Mv(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var cl,Sv=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(cl=cl||document.createElement("div"),cl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=cl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Ea(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var ua={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Xy=["Webkit","ms","Moz","O"];Object.keys(ua).forEach(function(n){Xy.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),ua[e]=ua[n]})});function wv(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||ua.hasOwnProperty(n)&&ua[n]?(""+e).trim():e+"px"}function Ev(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=wv(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var qy=kt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function nh(n,e){if(e){if(qy[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Se(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Se(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Se(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Se(62))}}function ih(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var rh=null;function Hd(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var sh=null,so=null,oo=null;function Sm(n){if(n=el(n)){if(typeof sh!="function")throw Error(Se(280));var e=n.stateNode;e&&(e=fc(e),sh(n.stateNode,n.type,e))}}function Tv(n){so?oo?oo.push(n):oo=[n]:so=n}function Av(){if(so){var n=so,e=oo;if(oo=so=null,Sm(n),e)for(n=0;n<e.length;n++)Sm(e[n])}}function bv(n,e){return n(e)}function Rv(){}var Ic=!1;function Cv(n,e,t){if(Ic)return n(e,t);Ic=!0;try{return bv(n,e,t)}finally{Ic=!1,(so!==null||oo!==null)&&(Rv(),Av())}}function Ta(n,e){var t=n.stateNode;if(t===null)return null;var i=fc(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(Se(231,e,typeof t));return t}var oh=!1;if(mr)try{var Oo={};Object.defineProperty(Oo,"passive",{get:function(){oh=!0}}),window.addEventListener("test",Oo,Oo),window.removeEventListener("test",Oo,Oo)}catch{oh=!1}function Yy(n,e,t,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(c){this.onError(c)}}var ca=!1,Au=null,bu=!1,ah=null,$y={onError:function(n){ca=!0,Au=n}};function Ky(n,e,t,i,r,s,o,a,l){ca=!1,Au=null,Yy.apply($y,arguments)}function Jy(n,e,t,i,r,s,o,a,l){if(Ky.apply(this,arguments),ca){if(ca){var u=Au;ca=!1,Au=null}else throw Error(Se(198));bu||(bu=!0,ah=u)}}function Rs(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function Pv(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function wm(n){if(Rs(n)!==n)throw Error(Se(188))}function Zy(n){var e=n.alternate;if(!e){if(e=Rs(n),e===null)throw Error(Se(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return wm(r),n;if(s===i)return wm(r),e;s=s.sibling}throw Error(Se(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(Se(189))}}if(t.alternate!==i)throw Error(Se(190))}if(t.tag!==3)throw Error(Se(188));return t.stateNode.current===t?n:e}function Lv(n){return n=Zy(n),n!==null?Iv(n):null}function Iv(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=Iv(n);if(e!==null)return e;n=n.sibling}return null}var Nv=si.unstable_scheduleCallback,Em=si.unstable_cancelCallback,Qy=si.unstable_shouldYield,jy=si.unstable_requestPaint,Vt=si.unstable_now,eM=si.unstable_getCurrentPriorityLevel,Vd=si.unstable_ImmediatePriority,Dv=si.unstable_UserBlockingPriority,Ru=si.unstable_NormalPriority,tM=si.unstable_LowPriority,Uv=si.unstable_IdlePriority,ac=null,Vi=null;function nM(n){if(Vi&&typeof Vi.onCommitFiberRoot=="function")try{Vi.onCommitFiberRoot(ac,n,void 0,(n.current.flags&128)===128)}catch{}}var Li=Math.clz32?Math.clz32:sM,iM=Math.log,rM=Math.LN2;function sM(n){return n>>>=0,n===0?32:31-(iM(n)/rM|0)|0}var fl=64,hl=4194304;function na(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Cu(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=na(a):(s&=o,s!==0&&(i=na(s)))}else o=t&~r,o!==0?i=na(o):s!==0&&(i=na(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Li(e),r=1<<t,i|=n[t],e&=~r;return i}function oM(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function aM(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Li(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=oM(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function lh(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Fv(){var n=fl;return fl<<=1,!(fl&4194240)&&(fl=64),n}function Nc(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Qa(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Li(e),n[e]=t}function lM(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Li(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function Wd(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Li(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var xt=0;function Ov(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var Bv,Xd,kv,zv,Gv,uh=!1,dl=[],kr=null,zr=null,Gr=null,Aa=new Map,ba=new Map,Pr=[],uM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Tm(n,e){switch(n){case"focusin":case"focusout":kr=null;break;case"dragenter":case"dragleave":zr=null;break;case"mouseover":case"mouseout":Gr=null;break;case"pointerover":case"pointerout":Aa.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":ba.delete(e.pointerId)}}function Bo(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=el(e),e!==null&&Xd(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function cM(n,e,t,i,r){switch(e){case"focusin":return kr=Bo(kr,n,e,t,i,r),!0;case"dragenter":return zr=Bo(zr,n,e,t,i,r),!0;case"mouseover":return Gr=Bo(Gr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Aa.set(s,Bo(Aa.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,ba.set(s,Bo(ba.get(s)||null,n,e,t,i,r)),!0}return!1}function Hv(n){var e=fs(n.target);if(e!==null){var t=Rs(e);if(t!==null){if(e=t.tag,e===13){if(e=Pv(t),e!==null){n.blockedOn=e,Gv(n.priority,function(){kv(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function au(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=ch(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);rh=i,t.target.dispatchEvent(i),rh=null}else return e=el(t),e!==null&&Xd(e),n.blockedOn=t,!1;e.shift()}return!0}function Am(n,e,t){au(n)&&t.delete(e)}function fM(){uh=!1,kr!==null&&au(kr)&&(kr=null),zr!==null&&au(zr)&&(zr=null),Gr!==null&&au(Gr)&&(Gr=null),Aa.forEach(Am),ba.forEach(Am)}function ko(n,e){n.blockedOn===e&&(n.blockedOn=null,uh||(uh=!0,si.unstable_scheduleCallback(si.unstable_NormalPriority,fM)))}function Ra(n){function e(r){return ko(r,n)}if(0<dl.length){ko(dl[0],n);for(var t=1;t<dl.length;t++){var i=dl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(kr!==null&&ko(kr,n),zr!==null&&ko(zr,n),Gr!==null&&ko(Gr,n),Aa.forEach(e),ba.forEach(e),t=0;t<Pr.length;t++)i=Pr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Pr.length&&(t=Pr[0],t.blockedOn===null);)Hv(t),t.blockedOn===null&&Pr.shift()}var ao=xr.ReactCurrentBatchConfig,Pu=!0;function hM(n,e,t,i){var r=xt,s=ao.transition;ao.transition=null;try{xt=1,qd(n,e,t,i)}finally{xt=r,ao.transition=s}}function dM(n,e,t,i){var r=xt,s=ao.transition;ao.transition=null;try{xt=4,qd(n,e,t,i)}finally{xt=r,ao.transition=s}}function qd(n,e,t,i){if(Pu){var r=ch(n,e,t,i);if(r===null)Vc(n,e,i,Lu,t),Tm(n,i);else if(cM(r,n,e,t,i))i.stopPropagation();else if(Tm(n,i),e&4&&-1<uM.indexOf(n)){for(;r!==null;){var s=el(r);if(s!==null&&Bv(s),s=ch(n,e,t,i),s===null&&Vc(n,e,i,Lu,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else Vc(n,e,i,null,t)}}var Lu=null;function ch(n,e,t,i){if(Lu=null,n=Hd(i),n=fs(n),n!==null)if(e=Rs(n),e===null)n=null;else if(t=e.tag,t===13){if(n=Pv(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Lu=n,null}function Vv(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(eM()){case Vd:return 1;case Dv:return 4;case Ru:case tM:return 16;case Uv:return 536870912;default:return 16}default:return 16}}var Dr=null,Yd=null,lu=null;function Wv(){if(lu)return lu;var n,e=Yd,t=e.length,i,r="value"in Dr?Dr.value:Dr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return lu=r.slice(n,1<i?1-i:void 0)}function uu(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function pl(){return!0}function bm(){return!1}function ai(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?pl:bm,this.isPropagationStopped=bm,this}return kt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=pl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=pl)},persist:function(){},isPersistent:pl}),e}var Co={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},$d=ai(Co),ja=kt({},Co,{view:0,detail:0}),pM=ai(ja),Dc,Uc,zo,lc=kt({},ja,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Kd,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==zo&&(zo&&n.type==="mousemove"?(Dc=n.screenX-zo.screenX,Uc=n.screenY-zo.screenY):Uc=Dc=0,zo=n),Dc)},movementY:function(n){return"movementY"in n?n.movementY:Uc}}),Rm=ai(lc),mM=kt({},lc,{dataTransfer:0}),gM=ai(mM),vM=kt({},ja,{relatedTarget:0}),Fc=ai(vM),_M=kt({},Co,{animationName:0,elapsedTime:0,pseudoElement:0}),xM=ai(_M),yM=kt({},Co,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),MM=ai(yM),SM=kt({},Co,{data:0}),Cm=ai(SM),wM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},EM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},TM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function AM(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=TM[n])?!!e[n]:!1}function Kd(){return AM}var bM=kt({},ja,{key:function(n){if(n.key){var e=wM[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=uu(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?EM[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Kd,charCode:function(n){return n.type==="keypress"?uu(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?uu(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),RM=ai(bM),CM=kt({},lc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Pm=ai(CM),PM=kt({},ja,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Kd}),LM=ai(PM),IM=kt({},Co,{propertyName:0,elapsedTime:0,pseudoElement:0}),NM=ai(IM),DM=kt({},lc,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),UM=ai(DM),FM=[9,13,27,32],Jd=mr&&"CompositionEvent"in window,fa=null;mr&&"documentMode"in document&&(fa=document.documentMode);var OM=mr&&"TextEvent"in window&&!fa,Xv=mr&&(!Jd||fa&&8<fa&&11>=fa),Lm=" ",Im=!1;function qv(n,e){switch(n){case"keyup":return FM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Yv(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Ys=!1;function BM(n,e){switch(n){case"compositionend":return Yv(e);case"keypress":return e.which!==32?null:(Im=!0,Lm);case"textInput":return n=e.data,n===Lm&&Im?null:n;default:return null}}function kM(n,e){if(Ys)return n==="compositionend"||!Jd&&qv(n,e)?(n=Wv(),lu=Yd=Dr=null,Ys=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Xv&&e.locale!=="ko"?null:e.data;default:return null}}var zM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Nm(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!zM[n.type]:e==="textarea"}function $v(n,e,t,i){Tv(i),e=Iu(e,"onChange"),0<e.length&&(t=new $d("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var ha=null,Ca=null;function GM(n){s_(n,0)}function uc(n){var e=Js(n);if(_v(e))return n}function HM(n,e){if(n==="change")return e}var Kv=!1;if(mr){var Oc;if(mr){var Bc="oninput"in document;if(!Bc){var Dm=document.createElement("div");Dm.setAttribute("oninput","return;"),Bc=typeof Dm.oninput=="function"}Oc=Bc}else Oc=!1;Kv=Oc&&(!document.documentMode||9<document.documentMode)}function Um(){ha&&(ha.detachEvent("onpropertychange",Jv),Ca=ha=null)}function Jv(n){if(n.propertyName==="value"&&uc(Ca)){var e=[];$v(e,Ca,n,Hd(n)),Cv(GM,e)}}function VM(n,e,t){n==="focusin"?(Um(),ha=e,Ca=t,ha.attachEvent("onpropertychange",Jv)):n==="focusout"&&Um()}function WM(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return uc(Ca)}function XM(n,e){if(n==="click")return uc(e)}function qM(n,e){if(n==="input"||n==="change")return uc(e)}function YM(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Ni=typeof Object.is=="function"?Object.is:YM;function Pa(n,e){if(Ni(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!qf.call(e,r)||!Ni(n[r],e[r]))return!1}return!0}function Fm(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Om(n,e){var t=Fm(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Fm(t)}}function Zv(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?Zv(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function Qv(){for(var n=window,e=Tu();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Tu(n.document)}return e}function Zd(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function $M(n){var e=Qv(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&Zv(t.ownerDocument.documentElement,t)){if(i!==null&&Zd(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=Om(t,s);var o=Om(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var KM=mr&&"documentMode"in document&&11>=document.documentMode,$s=null,fh=null,da=null,hh=!1;function Bm(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;hh||$s==null||$s!==Tu(i)||(i=$s,"selectionStart"in i&&Zd(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),da&&Pa(da,i)||(da=i,i=Iu(fh,"onSelect"),0<i.length&&(e=new $d("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=$s)))}function ml(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Ks={animationend:ml("Animation","AnimationEnd"),animationiteration:ml("Animation","AnimationIteration"),animationstart:ml("Animation","AnimationStart"),transitionend:ml("Transition","TransitionEnd")},kc={},jv={};mr&&(jv=document.createElement("div").style,"AnimationEvent"in window||(delete Ks.animationend.animation,delete Ks.animationiteration.animation,delete Ks.animationstart.animation),"TransitionEvent"in window||delete Ks.transitionend.transition);function cc(n){if(kc[n])return kc[n];if(!Ks[n])return n;var e=Ks[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in jv)return kc[n]=e[t];return n}var e_=cc("animationend"),t_=cc("animationiteration"),n_=cc("animationstart"),i_=cc("transitionend"),r_=new Map,km="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Jr(n,e){r_.set(n,e),bs(e,[n])}for(var zc=0;zc<km.length;zc++){var Gc=km[zc],JM=Gc.toLowerCase(),ZM=Gc[0].toUpperCase()+Gc.slice(1);Jr(JM,"on"+ZM)}Jr(e_,"onAnimationEnd");Jr(t_,"onAnimationIteration");Jr(n_,"onAnimationStart");Jr("dblclick","onDoubleClick");Jr("focusin","onFocus");Jr("focusout","onBlur");Jr(i_,"onTransitionEnd");ho("onMouseEnter",["mouseout","mouseover"]);ho("onMouseLeave",["mouseout","mouseover"]);ho("onPointerEnter",["pointerout","pointerover"]);ho("onPointerLeave",["pointerout","pointerover"]);bs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));bs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));bs("onBeforeInput",["compositionend","keypress","textInput","paste"]);bs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));bs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));bs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ia="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),QM=new Set("cancel close invalid load scroll toggle".split(" ").concat(ia));function zm(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,Jy(i,e,void 0,n),n.currentTarget=null}function s_(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;zm(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;zm(r,a,u),s=l}}}if(bu)throw n=ah,bu=!1,ah=null,n}function At(n,e){var t=e[vh];t===void 0&&(t=e[vh]=new Set);var i=n+"__bubble";t.has(i)||(o_(e,n,2,!1),t.add(i))}function Hc(n,e,t){var i=0;e&&(i|=4),o_(t,n,i,e)}var gl="_reactListening"+Math.random().toString(36).slice(2);function La(n){if(!n[gl]){n[gl]=!0,dv.forEach(function(t){t!=="selectionchange"&&(QM.has(t)||Hc(t,!1,n),Hc(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[gl]||(e[gl]=!0,Hc("selectionchange",!1,e))}}function o_(n,e,t,i){switch(Vv(e)){case 1:var r=hM;break;case 4:r=dM;break;default:r=qd}t=r.bind(null,e,t,n),r=void 0,!oh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function Vc(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=fs(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Cv(function(){var u=s,c=Hd(t),h=[];e:{var d=r_.get(n);if(d!==void 0){var p=$d,g=n;switch(n){case"keypress":if(uu(t)===0)break e;case"keydown":case"keyup":p=RM;break;case"focusin":g="focus",p=Fc;break;case"focusout":g="blur",p=Fc;break;case"beforeblur":case"afterblur":p=Fc;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Rm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=gM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=LM;break;case e_:case t_:case n_:p=xM;break;case i_:p=NM;break;case"scroll":p=pM;break;case"wheel":p=UM;break;case"copy":case"cut":case"paste":p=MM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Pm}var M=(e&4)!==0,v=!M&&n==="scroll",f=M?d!==null?d+"Capture":null:d;M=[];for(var m=u,y;m!==null;){y=m;var x=y.stateNode;if(y.tag===5&&x!==null&&(y=x,f!==null&&(x=Ta(m,f),x!=null&&M.push(Ia(m,x,y)))),v)break;m=m.return}0<M.length&&(d=new p(d,g,null,t,c),h.push({event:d,listeners:M}))}}if(!(e&7)){e:{if(d=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",d&&t!==rh&&(g=t.relatedTarget||t.fromElement)&&(fs(g)||g[gr]))break e;if((p||d)&&(d=c.window===c?c:(d=c.ownerDocument)?d.defaultView||d.parentWindow:window,p?(g=t.relatedTarget||t.toElement,p=u,g=g?fs(g):null,g!==null&&(v=Rs(g),g!==v||g.tag!==5&&g.tag!==6)&&(g=null)):(p=null,g=u),p!==g)){if(M=Rm,x="onMouseLeave",f="onMouseEnter",m="mouse",(n==="pointerout"||n==="pointerover")&&(M=Pm,x="onPointerLeave",f="onPointerEnter",m="pointer"),v=p==null?d:Js(p),y=g==null?d:Js(g),d=new M(x,m+"leave",p,t,c),d.target=v,d.relatedTarget=y,x=null,fs(c)===u&&(M=new M(f,m+"enter",g,t,c),M.target=y,M.relatedTarget=v,x=M),v=x,p&&g)t:{for(M=p,f=g,m=0,y=M;y;y=Ps(y))m++;for(y=0,x=f;x;x=Ps(x))y++;for(;0<m-y;)M=Ps(M),m--;for(;0<y-m;)f=Ps(f),y--;for(;m--;){if(M===f||f!==null&&M===f.alternate)break t;M=Ps(M),f=Ps(f)}M=null}else M=null;p!==null&&Gm(h,d,p,M,!1),g!==null&&v!==null&&Gm(h,v,g,M,!0)}}e:{if(d=u?Js(u):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var E=HM;else if(Nm(d))if(Kv)E=qM;else{E=WM;var w=VM}else(p=d.nodeName)&&p.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(E=XM);if(E&&(E=E(n,u))){$v(h,E,t,c);break e}w&&w(n,d,u),n==="focusout"&&(w=d._wrapperState)&&w.controlled&&d.type==="number"&&jf(d,"number",d.value)}switch(w=u?Js(u):window,n){case"focusin":(Nm(w)||w.contentEditable==="true")&&($s=w,fh=u,da=null);break;case"focusout":da=fh=$s=null;break;case"mousedown":hh=!0;break;case"contextmenu":case"mouseup":case"dragend":hh=!1,Bm(h,t,c);break;case"selectionchange":if(KM)break;case"keydown":case"keyup":Bm(h,t,c)}var _;if(Jd)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else Ys?qv(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(Xv&&t.locale!=="ko"&&(Ys||S!=="onCompositionStart"?S==="onCompositionEnd"&&Ys&&(_=Wv()):(Dr=c,Yd="value"in Dr?Dr.value:Dr.textContent,Ys=!0)),w=Iu(u,S),0<w.length&&(S=new Cm(S,n,null,t,c),h.push({event:S,listeners:w}),_?S.data=_:(_=Yv(t),_!==null&&(S.data=_)))),(_=OM?BM(n,t):kM(n,t))&&(u=Iu(u,"onBeforeInput"),0<u.length&&(c=new Cm("onBeforeInput","beforeinput",null,t,c),h.push({event:c,listeners:u}),c.data=_))}s_(h,e)})}function Ia(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Iu(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Ta(n,t),s!=null&&i.unshift(Ia(n,s,r)),s=Ta(n,e),s!=null&&i.push(Ia(n,s,r))),n=n.return}return i}function Ps(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Gm(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=Ta(t,s),l!=null&&o.unshift(Ia(t,l,a))):r||(l=Ta(t,s),l!=null&&o.push(Ia(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var jM=/\r\n?/g,eS=/\u0000|\uFFFD/g;function Hm(n){return(typeof n=="string"?n:""+n).replace(jM,`
`).replace(eS,"")}function vl(n,e,t){if(e=Hm(e),Hm(n)!==e&&t)throw Error(Se(425))}function Nu(){}var dh=null,ph=null;function mh(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var gh=typeof setTimeout=="function"?setTimeout:void 0,tS=typeof clearTimeout=="function"?clearTimeout:void 0,Vm=typeof Promise=="function"?Promise:void 0,nS=typeof queueMicrotask=="function"?queueMicrotask:typeof Vm<"u"?function(n){return Vm.resolve(null).then(n).catch(iS)}:gh;function iS(n){setTimeout(function(){throw n})}function Wc(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Ra(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Ra(e)}function Hr(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function Wm(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Po=Math.random().toString(36).slice(2),Gi="__reactFiber$"+Po,Na="__reactProps$"+Po,gr="__reactContainer$"+Po,vh="__reactEvents$"+Po,rS="__reactListeners$"+Po,sS="__reactHandles$"+Po;function fs(n){var e=n[Gi];if(e)return e;for(var t=n.parentNode;t;){if(e=t[gr]||t[Gi]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=Wm(n);n!==null;){if(t=n[Gi])return t;n=Wm(n)}return e}n=t,t=n.parentNode}return null}function el(n){return n=n[Gi]||n[gr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Js(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(Se(33))}function fc(n){return n[Na]||null}var _h=[],Zs=-1;function Zr(n){return{current:n}}function bt(n){0>Zs||(n.current=_h[Zs],_h[Zs]=null,Zs--)}function Tt(n,e){Zs++,_h[Zs]=n.current,n.current=e}var $r={},En=Zr($r),Wn=Zr(!1),xs=$r;function po(n,e){var t=n.type.contextTypes;if(!t)return $r;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Xn(n){return n=n.childContextTypes,n!=null}function Du(){bt(Wn),bt(En)}function Xm(n,e,t){if(En.current!==$r)throw Error(Se(168));Tt(En,e),Tt(Wn,t)}function a_(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Se(108,Vy(n)||"Unknown",r));return kt({},t,i)}function Uu(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||$r,xs=En.current,Tt(En,n),Tt(Wn,Wn.current),!0}function qm(n,e,t){var i=n.stateNode;if(!i)throw Error(Se(169));t?(n=a_(n,e,xs),i.__reactInternalMemoizedMergedChildContext=n,bt(Wn),bt(En),Tt(En,n)):bt(Wn),Tt(Wn,t)}var or=null,hc=!1,Xc=!1;function l_(n){or===null?or=[n]:or.push(n)}function oS(n){hc=!0,l_(n)}function Qr(){if(!Xc&&or!==null){Xc=!0;var n=0,e=xt;try{var t=or;for(xt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}or=null,hc=!1}catch(r){throw or!==null&&(or=or.slice(n+1)),Nv(Vd,Qr),r}finally{xt=e,Xc=!1}}return null}var Qs=[],js=0,Fu=null,Ou=0,ci=[],fi=0,ys=null,ar=1,lr="";function ls(n,e){Qs[js++]=Ou,Qs[js++]=Fu,Fu=n,Ou=e}function u_(n,e,t){ci[fi++]=ar,ci[fi++]=lr,ci[fi++]=ys,ys=n;var i=ar;n=lr;var r=32-Li(i)-1;i&=~(1<<r),t+=1;var s=32-Li(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,ar=1<<32-Li(e)+r|t<<r|i,lr=s+n}else ar=1<<s|t<<r|i,lr=n}function Qd(n){n.return!==null&&(ls(n,1),u_(n,1,0))}function jd(n){for(;n===Fu;)Fu=Qs[--js],Qs[js]=null,Ou=Qs[--js],Qs[js]=null;for(;n===ys;)ys=ci[--fi],ci[fi]=null,lr=ci[--fi],ci[fi]=null,ar=ci[--fi],ci[fi]=null}var ri=null,ii=null,Pt=!1,bi=null;function c_(n,e){var t=di(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function Ym(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,ri=n,ii=Hr(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,ri=n,ii=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=ys!==null?{id:ar,overflow:lr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=di(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,ri=n,ii=null,!0):!1;default:return!1}}function xh(n){return(n.mode&1)!==0&&(n.flags&128)===0}function yh(n){if(Pt){var e=ii;if(e){var t=e;if(!Ym(n,e)){if(xh(n))throw Error(Se(418));e=Hr(t.nextSibling);var i=ri;e&&Ym(n,e)?c_(i,t):(n.flags=n.flags&-4097|2,Pt=!1,ri=n)}}else{if(xh(n))throw Error(Se(418));n.flags=n.flags&-4097|2,Pt=!1,ri=n}}}function $m(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ri=n}function _l(n){if(n!==ri)return!1;if(!Pt)return $m(n),Pt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!mh(n.type,n.memoizedProps)),e&&(e=ii)){if(xh(n))throw f_(),Error(Se(418));for(;e;)c_(n,e),e=Hr(e.nextSibling)}if($m(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Se(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){ii=Hr(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}ii=null}}else ii=ri?Hr(n.stateNode.nextSibling):null;return!0}function f_(){for(var n=ii;n;)n=Hr(n.nextSibling)}function mo(){ii=ri=null,Pt=!1}function ep(n){bi===null?bi=[n]:bi.push(n)}var aS=xr.ReactCurrentBatchConfig;function Go(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(Se(309));var i=t.stateNode}if(!i)throw Error(Se(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(Se(284));if(!t._owner)throw Error(Se(290,n))}return n}function xl(n,e){throw n=Object.prototype.toString.call(e),Error(Se(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function Km(n){var e=n._init;return e(n._payload)}function h_(n){function e(f,m){if(n){var y=f.deletions;y===null?(f.deletions=[m],f.flags|=16):y.push(m)}}function t(f,m){if(!n)return null;for(;m!==null;)e(f,m),m=m.sibling;return null}function i(f,m){for(f=new Map;m!==null;)m.key!==null?f.set(m.key,m):f.set(m.index,m),m=m.sibling;return f}function r(f,m){return f=qr(f,m),f.index=0,f.sibling=null,f}function s(f,m,y){return f.index=y,n?(y=f.alternate,y!==null?(y=y.index,y<m?(f.flags|=2,m):y):(f.flags|=2,m)):(f.flags|=1048576,m)}function o(f){return n&&f.alternate===null&&(f.flags|=2),f}function a(f,m,y,x){return m===null||m.tag!==6?(m=Qc(y,f.mode,x),m.return=f,m):(m=r(m,y),m.return=f,m)}function l(f,m,y,x){var E=y.type;return E===qs?c(f,m,y.props.children,x,y.key):m!==null&&(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===br&&Km(E)===m.type)?(x=r(m,y.props),x.ref=Go(f,m,y),x.return=f,x):(x=gu(y.type,y.key,y.props,null,f.mode,x),x.ref=Go(f,m,y),x.return=f,x)}function u(f,m,y,x){return m===null||m.tag!==4||m.stateNode.containerInfo!==y.containerInfo||m.stateNode.implementation!==y.implementation?(m=jc(y,f.mode,x),m.return=f,m):(m=r(m,y.children||[]),m.return=f,m)}function c(f,m,y,x,E){return m===null||m.tag!==7?(m=gs(y,f.mode,x,E),m.return=f,m):(m=r(m,y),m.return=f,m)}function h(f,m,y){if(typeof m=="string"&&m!==""||typeof m=="number")return m=Qc(""+m,f.mode,y),m.return=f,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case ll:return y=gu(m.type,m.key,m.props,null,f.mode,y),y.ref=Go(f,null,m),y.return=f,y;case Xs:return m=jc(m,f.mode,y),m.return=f,m;case br:var x=m._init;return h(f,x(m._payload),y)}if(ta(m)||Fo(m))return m=gs(m,f.mode,y,null),m.return=f,m;xl(f,m)}return null}function d(f,m,y,x){var E=m!==null?m.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return E!==null?null:a(f,m,""+y,x);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case ll:return y.key===E?l(f,m,y,x):null;case Xs:return y.key===E?u(f,m,y,x):null;case br:return E=y._init,d(f,m,E(y._payload),x)}if(ta(y)||Fo(y))return E!==null?null:c(f,m,y,x,null);xl(f,y)}return null}function p(f,m,y,x,E){if(typeof x=="string"&&x!==""||typeof x=="number")return f=f.get(y)||null,a(m,f,""+x,E);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case ll:return f=f.get(x.key===null?y:x.key)||null,l(m,f,x,E);case Xs:return f=f.get(x.key===null?y:x.key)||null,u(m,f,x,E);case br:var w=x._init;return p(f,m,y,w(x._payload),E)}if(ta(x)||Fo(x))return f=f.get(y)||null,c(m,f,x,E,null);xl(m,x)}return null}function g(f,m,y,x){for(var E=null,w=null,_=m,S=m=0,N=null;_!==null&&S<y.length;S++){_.index>S?(N=_,_=null):N=_.sibling;var R=d(f,_,y[S],x);if(R===null){_===null&&(_=N);break}n&&_&&R.alternate===null&&e(f,_),m=s(R,m,S),w===null?E=R:w.sibling=R,w=R,_=N}if(S===y.length)return t(f,_),Pt&&ls(f,S),E;if(_===null){for(;S<y.length;S++)_=h(f,y[S],x),_!==null&&(m=s(_,m,S),w===null?E=_:w.sibling=_,w=_);return Pt&&ls(f,S),E}for(_=i(f,_);S<y.length;S++)N=p(_,f,S,y[S],x),N!==null&&(n&&N.alternate!==null&&_.delete(N.key===null?S:N.key),m=s(N,m,S),w===null?E=N:w.sibling=N,w=N);return n&&_.forEach(function(D){return e(f,D)}),Pt&&ls(f,S),E}function M(f,m,y,x){var E=Fo(y);if(typeof E!="function")throw Error(Se(150));if(y=E.call(y),y==null)throw Error(Se(151));for(var w=E=null,_=m,S=m=0,N=null,R=y.next();_!==null&&!R.done;S++,R=y.next()){_.index>S?(N=_,_=null):N=_.sibling;var D=d(f,_,R.value,x);if(D===null){_===null&&(_=N);break}n&&_&&D.alternate===null&&e(f,_),m=s(D,m,S),w===null?E=D:w.sibling=D,w=D,_=N}if(R.done)return t(f,_),Pt&&ls(f,S),E;if(_===null){for(;!R.done;S++,R=y.next())R=h(f,R.value,x),R!==null&&(m=s(R,m,S),w===null?E=R:w.sibling=R,w=R);return Pt&&ls(f,S),E}for(_=i(f,_);!R.done;S++,R=y.next())R=p(_,f,S,R.value,x),R!==null&&(n&&R.alternate!==null&&_.delete(R.key===null?S:R.key),m=s(R,m,S),w===null?E=R:w.sibling=R,w=R);return n&&_.forEach(function(T){return e(f,T)}),Pt&&ls(f,S),E}function v(f,m,y,x){if(typeof y=="object"&&y!==null&&y.type===qs&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case ll:e:{for(var E=y.key,w=m;w!==null;){if(w.key===E){if(E=y.type,E===qs){if(w.tag===7){t(f,w.sibling),m=r(w,y.props.children),m.return=f,f=m;break e}}else if(w.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===br&&Km(E)===w.type){t(f,w.sibling),m=r(w,y.props),m.ref=Go(f,w,y),m.return=f,f=m;break e}t(f,w);break}else e(f,w);w=w.sibling}y.type===qs?(m=gs(y.props.children,f.mode,x,y.key),m.return=f,f=m):(x=gu(y.type,y.key,y.props,null,f.mode,x),x.ref=Go(f,m,y),x.return=f,f=x)}return o(f);case Xs:e:{for(w=y.key;m!==null;){if(m.key===w)if(m.tag===4&&m.stateNode.containerInfo===y.containerInfo&&m.stateNode.implementation===y.implementation){t(f,m.sibling),m=r(m,y.children||[]),m.return=f,f=m;break e}else{t(f,m);break}else e(f,m);m=m.sibling}m=jc(y,f.mode,x),m.return=f,f=m}return o(f);case br:return w=y._init,v(f,m,w(y._payload),x)}if(ta(y))return g(f,m,y,x);if(Fo(y))return M(f,m,y,x);xl(f,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,m!==null&&m.tag===6?(t(f,m.sibling),m=r(m,y),m.return=f,f=m):(t(f,m),m=Qc(y,f.mode,x),m.return=f,f=m),o(f)):t(f,m)}return v}var go=h_(!0),d_=h_(!1),Bu=Zr(null),ku=null,eo=null,tp=null;function np(){tp=eo=ku=null}function ip(n){var e=Bu.current;bt(Bu),n._currentValue=e}function Mh(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function lo(n,e){ku=n,tp=eo=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Hn=!0),n.firstContext=null)}function gi(n){var e=n._currentValue;if(tp!==n)if(n={context:n,memoizedValue:e,next:null},eo===null){if(ku===null)throw Error(Se(308));eo=n,ku.dependencies={lanes:0,firstContext:n}}else eo=eo.next=n;return e}var hs=null;function rp(n){hs===null?hs=[n]:hs.push(n)}function p_(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,rp(e)):(t.next=r.next,r.next=t),e.interleaved=t,vr(n,i)}function vr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Rr=!1;function sp(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function m_(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function fr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Vr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,mt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,vr(n,t)}return r=i.interleaved,r===null?(e.next=e,rp(i)):(e.next=r.next,r.next=e),i.interleaved=e,vr(n,t)}function cu(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Wd(n,t)}}function Jm(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function zu(n,e,t,i){var r=n.updateQueue;Rr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=n.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,c=u=l=null,a=s;do{var d=a.lane,p=a.eventTime;if((i&d)===d){c!==null&&(c=c.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var g=n,M=a;switch(d=e,p=t,M.tag){case 1:if(g=M.payload,typeof g=="function"){h=g.call(p,h,d);break e}h=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=M.payload,d=typeof g=="function"?g.call(p,h,d):g,d==null)break e;h=kt({},h,d);break e;case 2:Rr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,d=r.effects,d===null?r.effects=[a]:d.push(a))}else p={eventTime:p,lane:d,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=p,l=h):c=c.next=p,o|=d;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;d=a,a=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(c===null&&(l=h),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Ss|=o,n.lanes=o,n.memoizedState=h}}function Zm(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(Se(191,r));r.call(i)}}}var tl={},Wi=Zr(tl),Da=Zr(tl),Ua=Zr(tl);function ds(n){if(n===tl)throw Error(Se(174));return n}function op(n,e){switch(Tt(Ua,e),Tt(Da,n),Tt(Wi,tl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:th(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=th(e,n)}bt(Wi),Tt(Wi,e)}function vo(){bt(Wi),bt(Da),bt(Ua)}function g_(n){ds(Ua.current);var e=ds(Wi.current),t=th(e,n.type);e!==t&&(Tt(Da,n),Tt(Wi,t))}function ap(n){Da.current===n&&(bt(Wi),bt(Da))}var Ut=Zr(0);function Gu(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var qc=[];function lp(){for(var n=0;n<qc.length;n++)qc[n]._workInProgressVersionPrimary=null;qc.length=0}var fu=xr.ReactCurrentDispatcher,Yc=xr.ReactCurrentBatchConfig,Ms=0,Bt=null,Zt=null,rn=null,Hu=!1,pa=!1,Fa=0,lS=0;function mn(){throw Error(Se(321))}function up(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Ni(n[t],e[t]))return!1;return!0}function cp(n,e,t,i,r,s){if(Ms=s,Bt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,fu.current=n===null||n.memoizedState===null?hS:dS,n=t(i,r),pa){s=0;do{if(pa=!1,Fa=0,25<=s)throw Error(Se(301));s+=1,rn=Zt=null,e.updateQueue=null,fu.current=pS,n=t(i,r)}while(pa)}if(fu.current=Vu,e=Zt!==null&&Zt.next!==null,Ms=0,rn=Zt=Bt=null,Hu=!1,e)throw Error(Se(300));return n}function fp(){var n=Fa!==0;return Fa=0,n}function Bi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return rn===null?Bt.memoizedState=rn=n:rn=rn.next=n,rn}function vi(){if(Zt===null){var n=Bt.alternate;n=n!==null?n.memoizedState:null}else n=Zt.next;var e=rn===null?Bt.memoizedState:rn.next;if(e!==null)rn=e,Zt=n;else{if(n===null)throw Error(Se(310));Zt=n,n={memoizedState:Zt.memoizedState,baseState:Zt.baseState,baseQueue:Zt.baseQueue,queue:Zt.queue,next:null},rn===null?Bt.memoizedState=rn=n:rn=rn.next=n}return rn}function Oa(n,e){return typeof e=="function"?e(n):e}function $c(n){var e=vi(),t=e.queue;if(t===null)throw Error(Se(311));t.lastRenderedReducer=n;var i=Zt,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((Ms&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var h={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Bt.lanes|=c,Ss|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Ni(i,e.memoizedState)||(Hn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Bt.lanes|=s,Ss|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Kc(n){var e=vi(),t=e.queue;if(t===null)throw Error(Se(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Ni(s,e.memoizedState)||(Hn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function v_(){}function __(n,e){var t=Bt,i=vi(),r=e(),s=!Ni(i.memoizedState,r);if(s&&(i.memoizedState=r,Hn=!0),i=i.queue,hp(M_.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||rn!==null&&rn.memoizedState.tag&1){if(t.flags|=2048,Ba(9,y_.bind(null,t,i,r,e),void 0,null),sn===null)throw Error(Se(349));Ms&30||x_(t,e,r)}return r}function x_(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Bt.updateQueue,e===null?(e={lastEffect:null,stores:null},Bt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function y_(n,e,t,i){e.value=t,e.getSnapshot=i,S_(e)&&w_(n)}function M_(n,e,t){return t(function(){S_(e)&&w_(n)})}function S_(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Ni(n,t)}catch{return!0}}function w_(n){var e=vr(n,1);e!==null&&Ii(e,n,1,-1)}function Qm(n){var e=Bi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Oa,lastRenderedState:n},e.queue=n,n=n.dispatch=fS.bind(null,Bt,n),[e.memoizedState,n]}function Ba(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Bt.updateQueue,e===null?(e={lastEffect:null,stores:null},Bt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function E_(){return vi().memoizedState}function hu(n,e,t,i){var r=Bi();Bt.flags|=n,r.memoizedState=Ba(1|e,t,void 0,i===void 0?null:i)}function dc(n,e,t,i){var r=vi();i=i===void 0?null:i;var s=void 0;if(Zt!==null){var o=Zt.memoizedState;if(s=o.destroy,i!==null&&up(i,o.deps)){r.memoizedState=Ba(e,t,s,i);return}}Bt.flags|=n,r.memoizedState=Ba(1|e,t,s,i)}function jm(n,e){return hu(8390656,8,n,e)}function hp(n,e){return dc(2048,8,n,e)}function T_(n,e){return dc(4,2,n,e)}function A_(n,e){return dc(4,4,n,e)}function b_(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function R_(n,e,t){return t=t!=null?t.concat([n]):null,dc(4,4,b_.bind(null,e,n),t)}function dp(){}function C_(n,e){var t=vi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&up(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function P_(n,e){var t=vi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&up(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function L_(n,e,t){return Ms&21?(Ni(t,e)||(t=Fv(),Bt.lanes|=t,Ss|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Hn=!0),n.memoizedState=t)}function uS(n,e){var t=xt;xt=t!==0&&4>t?t:4,n(!0);var i=Yc.transition;Yc.transition={};try{n(!1),e()}finally{xt=t,Yc.transition=i}}function I_(){return vi().memoizedState}function cS(n,e,t){var i=Xr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},N_(n))D_(e,t);else if(t=p_(n,e,t,i),t!==null){var r=In();Ii(t,n,i,r),U_(t,e,i)}}function fS(n,e,t){var i=Xr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(N_(n))D_(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Ni(a,o)){var l=e.interleaved;l===null?(r.next=r,rp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=p_(n,e,r,i),t!==null&&(r=In(),Ii(t,n,i,r),U_(t,e,i))}}function N_(n){var e=n.alternate;return n===Bt||e!==null&&e===Bt}function D_(n,e){pa=Hu=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function U_(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Wd(n,t)}}var Vu={readContext:gi,useCallback:mn,useContext:mn,useEffect:mn,useImperativeHandle:mn,useInsertionEffect:mn,useLayoutEffect:mn,useMemo:mn,useReducer:mn,useRef:mn,useState:mn,useDebugValue:mn,useDeferredValue:mn,useTransition:mn,useMutableSource:mn,useSyncExternalStore:mn,useId:mn,unstable_isNewReconciler:!1},hS={readContext:gi,useCallback:function(n,e){return Bi().memoizedState=[n,e===void 0?null:e],n},useContext:gi,useEffect:jm,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,hu(4194308,4,b_.bind(null,e,n),t)},useLayoutEffect:function(n,e){return hu(4194308,4,n,e)},useInsertionEffect:function(n,e){return hu(4,2,n,e)},useMemo:function(n,e){var t=Bi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Bi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=cS.bind(null,Bt,n),[i.memoizedState,n]},useRef:function(n){var e=Bi();return n={current:n},e.memoizedState=n},useState:Qm,useDebugValue:dp,useDeferredValue:function(n){return Bi().memoizedState=n},useTransition:function(){var n=Qm(!1),e=n[0];return n=uS.bind(null,n[1]),Bi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Bt,r=Bi();if(Pt){if(t===void 0)throw Error(Se(407));t=t()}else{if(t=e(),sn===null)throw Error(Se(349));Ms&30||x_(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,jm(M_.bind(null,i,s,n),[n]),i.flags|=2048,Ba(9,y_.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Bi(),e=sn.identifierPrefix;if(Pt){var t=lr,i=ar;t=(i&~(1<<32-Li(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Fa++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=lS++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},dS={readContext:gi,useCallback:C_,useContext:gi,useEffect:hp,useImperativeHandle:R_,useInsertionEffect:T_,useLayoutEffect:A_,useMemo:P_,useReducer:$c,useRef:E_,useState:function(){return $c(Oa)},useDebugValue:dp,useDeferredValue:function(n){var e=vi();return L_(e,Zt.memoizedState,n)},useTransition:function(){var n=$c(Oa)[0],e=vi().memoizedState;return[n,e]},useMutableSource:v_,useSyncExternalStore:__,useId:I_,unstable_isNewReconciler:!1},pS={readContext:gi,useCallback:C_,useContext:gi,useEffect:hp,useImperativeHandle:R_,useInsertionEffect:T_,useLayoutEffect:A_,useMemo:P_,useReducer:Kc,useRef:E_,useState:function(){return Kc(Oa)},useDebugValue:dp,useDeferredValue:function(n){var e=vi();return Zt===null?e.memoizedState=n:L_(e,Zt.memoizedState,n)},useTransition:function(){var n=Kc(Oa)[0],e=vi().memoizedState;return[n,e]},useMutableSource:v_,useSyncExternalStore:__,useId:I_,unstable_isNewReconciler:!1};function Ti(n,e){if(n&&n.defaultProps){e=kt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Sh(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:kt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var pc={isMounted:function(n){return(n=n._reactInternals)?Rs(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=In(),r=Xr(n),s=fr(i,r);s.payload=e,t!=null&&(s.callback=t),e=Vr(n,s,r),e!==null&&(Ii(e,n,r,i),cu(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=In(),r=Xr(n),s=fr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Vr(n,s,r),e!==null&&(Ii(e,n,r,i),cu(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=In(),i=Xr(n),r=fr(t,i);r.tag=2,e!=null&&(r.callback=e),e=Vr(n,r,i),e!==null&&(Ii(e,n,i,t),cu(e,n,i))}};function e0(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Pa(t,i)||!Pa(r,s):!0}function F_(n,e,t){var i=!1,r=$r,s=e.contextType;return typeof s=="object"&&s!==null?s=gi(s):(r=Xn(e)?xs:En.current,i=e.contextTypes,s=(i=i!=null)?po(n,r):$r),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=pc,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function t0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&pc.enqueueReplaceState(e,e.state,null)}function wh(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},sp(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=gi(s):(s=Xn(e)?xs:En.current,r.context=po(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Sh(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&pc.enqueueReplaceState(r,r.state,null),zu(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function _o(n,e){try{var t="",i=e;do t+=Hy(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Jc(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Eh(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var mS=typeof WeakMap=="function"?WeakMap:Map;function O_(n,e,t){t=fr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){Xu||(Xu=!0,Dh=i),Eh(n,e)},t}function B_(n,e,t){t=fr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Eh(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Eh(n,e),typeof i!="function"&&(Wr===null?Wr=new Set([this]):Wr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function n0(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new mS;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=CS.bind(null,n,e,t),e.then(n,n))}function i0(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function r0(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=fr(-1,1),e.tag=2,Vr(t,e,1))),t.lanes|=1),n)}var gS=xr.ReactCurrentOwner,Hn=!1;function Cn(n,e,t,i){e.child=n===null?d_(e,null,t,i):go(e,n.child,t,i)}function s0(n,e,t,i,r){t=t.render;var s=e.ref;return lo(e,r),i=cp(n,e,t,i,s,r),t=fp(),n!==null&&!Hn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,_r(n,e,r)):(Pt&&t&&Qd(e),e.flags|=1,Cn(n,e,i,r),e.child)}function o0(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!Mp(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,k_(n,e,s,i,r)):(n=gu(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:Pa,t(o,i)&&n.ref===e.ref)return _r(n,e,r)}return e.flags|=1,n=qr(s,i),n.ref=e.ref,n.return=e,e.child=n}function k_(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Pa(s,i)&&n.ref===e.ref)if(Hn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Hn=!0);else return e.lanes=n.lanes,_r(n,e,r)}return Th(n,e,t,i,r)}function z_(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Tt(no,jn),jn|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Tt(no,jn),jn|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Tt(no,jn),jn|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Tt(no,jn),jn|=i;return Cn(n,e,r,t),e.child}function G_(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Th(n,e,t,i,r){var s=Xn(t)?xs:En.current;return s=po(e,s),lo(e,r),t=cp(n,e,t,i,s,r),i=fp(),n!==null&&!Hn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,_r(n,e,r)):(Pt&&i&&Qd(e),e.flags|=1,Cn(n,e,t,r),e.child)}function a0(n,e,t,i,r){if(Xn(t)){var s=!0;Uu(e)}else s=!1;if(lo(e,r),e.stateNode===null)du(n,e),F_(e,t,i),wh(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=t.contextType;typeof u=="object"&&u!==null?u=gi(u):(u=Xn(t)?xs:En.current,u=po(e,u));var c=t.getDerivedStateFromProps,h=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&t0(e,o,i,u),Rr=!1;var d=e.memoizedState;o.state=d,zu(e,i,o,r),l=e.memoizedState,a!==i||d!==l||Wn.current||Rr?(typeof c=="function"&&(Sh(e,t,c,i),l=e.memoizedState),(a=Rr||e0(e,t,a,i,d,l,u))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,m_(n,e),a=e.memoizedProps,u=e.type===e.elementType?a:Ti(e.type,a),o.props=u,h=e.pendingProps,d=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=gi(l):(l=Xn(t)?xs:En.current,l=po(e,l));var p=t.getDerivedStateFromProps;(c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||d!==l)&&t0(e,o,i,l),Rr=!1,d=e.memoizedState,o.state=d,zu(e,i,o,r);var g=e.memoizedState;a!==h||d!==g||Wn.current||Rr?(typeof p=="function"&&(Sh(e,t,p,i),g=e.memoizedState),(u=Rr||e0(e,t,u,i,d,g,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,g,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,g,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),o.props=i,o.state=g,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),i=!1)}return Ah(n,e,t,i,s,r)}function Ah(n,e,t,i,r,s){G_(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&qm(e,t,!1),_r(n,e,s);i=e.stateNode,gS.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=go(e,n.child,null,s),e.child=go(e,null,a,s)):Cn(n,e,a,s),e.memoizedState=i.state,r&&qm(e,t,!0),e.child}function H_(n){var e=n.stateNode;e.pendingContext?Xm(n,e.pendingContext,e.pendingContext!==e.context):e.context&&Xm(n,e.context,!1),op(n,e.containerInfo)}function l0(n,e,t,i,r){return mo(),ep(r),e.flags|=256,Cn(n,e,t,i),e.child}var bh={dehydrated:null,treeContext:null,retryLane:0};function Rh(n){return{baseLanes:n,cachePool:null,transitions:null}}function V_(n,e,t){var i=e.pendingProps,r=Ut.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Tt(Ut,r&1),n===null)return yh(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=vc(o,i,0,null),n=gs(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=Rh(t),e.memoizedState=bh,n):pp(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return vS(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=qr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=qr(a,s):(s=gs(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?Rh(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=bh,i}return s=n.child,n=s.sibling,i=qr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function pp(n,e){return e=vc({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function yl(n,e,t,i){return i!==null&&ep(i),go(e,n.child,null,t),n=pp(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function vS(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=Jc(Error(Se(422))),yl(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=vc({mode:"visible",children:i.children},r,0,null),s=gs(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&go(e,n.child,null,o),e.child.memoizedState=Rh(o),e.memoizedState=bh,s);if(!(e.mode&1))return yl(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Se(419)),i=Jc(s,i,void 0),yl(n,e,o,i)}if(a=(o&n.childLanes)!==0,Hn||a){if(i=sn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,vr(n,r),Ii(i,n,r,-1))}return yp(),i=Jc(Error(Se(421))),yl(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=PS.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,ii=Hr(r.nextSibling),ri=e,Pt=!0,bi=null,n!==null&&(ci[fi++]=ar,ci[fi++]=lr,ci[fi++]=ys,ar=n.id,lr=n.overflow,ys=e),e=pp(e,i.children),e.flags|=4096,e)}function u0(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Mh(n.return,e,t)}function Zc(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function W_(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Cn(n,e,i.children,t),i=Ut.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&u0(n,t,e);else if(n.tag===19)u0(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Tt(Ut,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&Gu(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),Zc(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&Gu(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}Zc(e,!0,t,null,s);break;case"together":Zc(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function du(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function _r(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Ss|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(Se(153));if(e.child!==null){for(n=e.child,t=qr(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=qr(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function _S(n,e,t){switch(e.tag){case 3:H_(e),mo();break;case 5:g_(e);break;case 1:Xn(e.type)&&Uu(e);break;case 4:op(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Tt(Bu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Tt(Ut,Ut.current&1),e.flags|=128,null):t&e.child.childLanes?V_(n,e,t):(Tt(Ut,Ut.current&1),n=_r(n,e,t),n!==null?n.sibling:null);Tt(Ut,Ut.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return W_(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Tt(Ut,Ut.current),i)break;return null;case 22:case 23:return e.lanes=0,z_(n,e,t)}return _r(n,e,t)}var X_,Ch,q_,Y_;X_=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Ch=function(){};q_=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,ds(Wi.current);var s=null;switch(t){case"input":r=Zf(n,r),i=Zf(n,i),s=[];break;case"select":r=kt({},r,{value:void 0}),i=kt({},i,{value:void 0}),s=[];break;case"textarea":r=eh(n,r),i=eh(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Nu)}nh(t,i);var o;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(wa.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(wa.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&At("scroll",n),s||a===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};Y_=function(n,e,t,i){t!==i&&(e.flags|=4)};function Ho(n,e){if(!Pt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function gn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function xS(n,e,t){var i=e.pendingProps;switch(jd(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return gn(e),null;case 1:return Xn(e.type)&&Du(),gn(e),null;case 3:return i=e.stateNode,vo(),bt(Wn),bt(En),lp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(_l(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,bi!==null&&(Oh(bi),bi=null))),Ch(n,e),gn(e),null;case 5:ap(e);var r=ds(Ua.current);if(t=e.type,n!==null&&e.stateNode!=null)q_(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Se(166));return gn(e),null}if(n=ds(Wi.current),_l(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Gi]=e,i[Na]=s,n=(e.mode&1)!==0,t){case"dialog":At("cancel",i),At("close",i);break;case"iframe":case"object":case"embed":At("load",i);break;case"video":case"audio":for(r=0;r<ia.length;r++)At(ia[r],i);break;case"source":At("error",i);break;case"img":case"image":case"link":At("error",i),At("load",i);break;case"details":At("toggle",i);break;case"input":_m(i,s),At("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},At("invalid",i);break;case"textarea":ym(i,s),At("invalid",i)}nh(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&vl(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&vl(i.textContent,a,n),r=["children",""+a]):wa.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&At("scroll",i)}switch(t){case"input":ul(i),xm(i,s,!0);break;case"textarea":ul(i),Mm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Nu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Mv(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Gi]=e,n[Na]=i,X_(n,e,!1,!1),e.stateNode=n;e:{switch(o=ih(t,i),t){case"dialog":At("cancel",n),At("close",n),r=i;break;case"iframe":case"object":case"embed":At("load",n),r=i;break;case"video":case"audio":for(r=0;r<ia.length;r++)At(ia[r],n);r=i;break;case"source":At("error",n),r=i;break;case"img":case"image":case"link":At("error",n),At("load",n),r=i;break;case"details":At("toggle",n),r=i;break;case"input":_m(n,i),r=Zf(n,i),At("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=kt({},i,{value:void 0}),At("invalid",n);break;case"textarea":ym(n,i),r=eh(n,i),At("invalid",n);break;default:r=i}nh(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Ev(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Sv(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&Ea(n,l):typeof l=="number"&&Ea(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(wa.hasOwnProperty(s)?l!=null&&s==="onScroll"&&At("scroll",n):l!=null&&Bd(n,s,l,o))}switch(t){case"input":ul(n),xm(n,i,!1);break;case"textarea":ul(n),Mm(n);break;case"option":i.value!=null&&n.setAttribute("value",""+Yr(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?ro(n,!!i.multiple,s,!1):i.defaultValue!=null&&ro(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Nu)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return gn(e),null;case 6:if(n&&e.stateNode!=null)Y_(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Se(166));if(t=ds(Ua.current),ds(Wi.current),_l(e)){if(i=e.stateNode,t=e.memoizedProps,i[Gi]=e,(s=i.nodeValue!==t)&&(n=ri,n!==null))switch(n.tag){case 3:vl(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&vl(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Gi]=e,e.stateNode=i}return gn(e),null;case 13:if(bt(Ut),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Pt&&ii!==null&&e.mode&1&&!(e.flags&128))f_(),mo(),e.flags|=98560,s=!1;else if(s=_l(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(Se(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Se(317));s[Gi]=e}else mo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;gn(e),s=!1}else bi!==null&&(Oh(bi),bi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Ut.current&1?Qt===0&&(Qt=3):yp())),e.updateQueue!==null&&(e.flags|=4),gn(e),null);case 4:return vo(),Ch(n,e),n===null&&La(e.stateNode.containerInfo),gn(e),null;case 10:return ip(e.type._context),gn(e),null;case 17:return Xn(e.type)&&Du(),gn(e),null;case 19:if(bt(Ut),s=e.memoizedState,s===null)return gn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Ho(s,!1);else{if(Qt!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=Gu(n),o!==null){for(e.flags|=128,Ho(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Tt(Ut,Ut.current&1|2),e.child}n=n.sibling}s.tail!==null&&Vt()>xo&&(e.flags|=128,i=!0,Ho(s,!1),e.lanes=4194304)}else{if(!i)if(n=Gu(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Ho(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Pt)return gn(e),null}else 2*Vt()-s.renderingStartTime>xo&&t!==1073741824&&(e.flags|=128,i=!0,Ho(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Vt(),e.sibling=null,t=Ut.current,Tt(Ut,i?t&1|2:t&1),e):(gn(e),null);case 22:case 23:return xp(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?jn&1073741824&&(gn(e),e.subtreeFlags&6&&(e.flags|=8192)):gn(e),null;case 24:return null;case 25:return null}throw Error(Se(156,e.tag))}function yS(n,e){switch(jd(e),e.tag){case 1:return Xn(e.type)&&Du(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return vo(),bt(Wn),bt(En),lp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return ap(e),null;case 13:if(bt(Ut),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(Se(340));mo()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return bt(Ut),null;case 4:return vo(),null;case 10:return ip(e.type._context),null;case 22:case 23:return xp(),null;case 24:return null;default:return null}}var Ml=!1,Mn=!1,MS=typeof WeakSet=="function"?WeakSet:Set,He=null;function to(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Gt(n,e,i)}else t.current=null}function Ph(n,e,t){try{t()}catch(i){Gt(n,e,i)}}var c0=!1;function SS(n,e){if(dh=Pu,n=Qv(),Zd(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,u=0,c=0,h=n,d=null;t:for(;;){for(var p;h!==t||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(p=h.firstChild)!==null;)d=h,h=p;for(;;){if(h===n)break t;if(d===t&&++u===r&&(a=o),d===s&&++c===i&&(l=o),(p=h.nextSibling)!==null)break;h=d,d=h.parentNode}h=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(ph={focusedElem:n,selectionRange:t},Pu=!1,He=e;He!==null;)if(e=He,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,He=n;else for(;He!==null;){e=He;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var M=g.memoizedProps,v=g.memoizedState,f=e.stateNode,m=f.getSnapshotBeforeUpdate(e.elementType===e.type?M:Ti(e.type,M),v);f.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Se(163))}}catch(x){Gt(e,e.return,x)}if(n=e.sibling,n!==null){n.return=e.return,He=n;break}He=e.return}return g=c0,c0=!1,g}function ma(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&Ph(e,t,s)}r=r.next}while(r!==i)}}function mc(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Lh(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function $_(n){var e=n.alternate;e!==null&&(n.alternate=null,$_(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Gi],delete e[Na],delete e[vh],delete e[rS],delete e[sS])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function K_(n){return n.tag===5||n.tag===3||n.tag===4}function f0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||K_(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Ih(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Nu));else if(i!==4&&(n=n.child,n!==null))for(Ih(n,e,t),n=n.sibling;n!==null;)Ih(n,e,t),n=n.sibling}function Nh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(Nh(n,e,t),n=n.sibling;n!==null;)Nh(n,e,t),n=n.sibling}var an=null,Ai=!1;function Mr(n,e,t){for(t=t.child;t!==null;)J_(n,e,t),t=t.sibling}function J_(n,e,t){if(Vi&&typeof Vi.onCommitFiberUnmount=="function")try{Vi.onCommitFiberUnmount(ac,t)}catch{}switch(t.tag){case 5:Mn||to(t,e);case 6:var i=an,r=Ai;an=null,Mr(n,e,t),an=i,Ai=r,an!==null&&(Ai?(n=an,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):an.removeChild(t.stateNode));break;case 18:an!==null&&(Ai?(n=an,t=t.stateNode,n.nodeType===8?Wc(n.parentNode,t):n.nodeType===1&&Wc(n,t),Ra(n)):Wc(an,t.stateNode));break;case 4:i=an,r=Ai,an=t.stateNode.containerInfo,Ai=!0,Mr(n,e,t),an=i,Ai=r;break;case 0:case 11:case 14:case 15:if(!Mn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Ph(t,e,o),r=r.next}while(r!==i)}Mr(n,e,t);break;case 1:if(!Mn&&(to(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){Gt(t,e,a)}Mr(n,e,t);break;case 21:Mr(n,e,t);break;case 22:t.mode&1?(Mn=(i=Mn)||t.memoizedState!==null,Mr(n,e,t),Mn=i):Mr(n,e,t);break;default:Mr(n,e,t)}}function h0(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new MS),e.forEach(function(i){var r=LS.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Mi(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:an=a.stateNode,Ai=!1;break e;case 3:an=a.stateNode.containerInfo,Ai=!0;break e;case 4:an=a.stateNode.containerInfo,Ai=!0;break e}a=a.return}if(an===null)throw Error(Se(160));J_(s,o,r),an=null,Ai=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Gt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Z_(e,n),e=e.sibling}function Z_(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Mi(e,n),Ui(n),i&4){try{ma(3,n,n.return),mc(3,n)}catch(M){Gt(n,n.return,M)}try{ma(5,n,n.return)}catch(M){Gt(n,n.return,M)}}break;case 1:Mi(e,n),Ui(n),i&512&&t!==null&&to(t,t.return);break;case 5:if(Mi(e,n),Ui(n),i&512&&t!==null&&to(t,t.return),n.flags&32){var r=n.stateNode;try{Ea(r,"")}catch(M){Gt(n,n.return,M)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&xv(r,s),ih(a,o);var u=ih(a,s);for(o=0;o<l.length;o+=2){var c=l[o],h=l[o+1];c==="style"?Ev(r,h):c==="dangerouslySetInnerHTML"?Sv(r,h):c==="children"?Ea(r,h):Bd(r,c,h,u)}switch(a){case"input":Qf(r,s);break;case"textarea":yv(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?ro(r,!!s.multiple,p,!1):d!==!!s.multiple&&(s.defaultValue!=null?ro(r,!!s.multiple,s.defaultValue,!0):ro(r,!!s.multiple,s.multiple?[]:"",!1))}r[Na]=s}catch(M){Gt(n,n.return,M)}}break;case 6:if(Mi(e,n),Ui(n),i&4){if(n.stateNode===null)throw Error(Se(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(M){Gt(n,n.return,M)}}break;case 3:if(Mi(e,n),Ui(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Ra(e.containerInfo)}catch(M){Gt(n,n.return,M)}break;case 4:Mi(e,n),Ui(n);break;case 13:Mi(e,n),Ui(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(vp=Vt())),i&4&&h0(n);break;case 22:if(c=t!==null&&t.memoizedState!==null,n.mode&1?(Mn=(u=Mn)||c,Mi(e,n),Mn=u):Mi(e,n),Ui(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!c&&n.mode&1)for(He=n,c=n.child;c!==null;){for(h=He=c;He!==null;){switch(d=He,p=d.child,d.tag){case 0:case 11:case 14:case 15:ma(4,d,d.return);break;case 1:to(d,d.return);var g=d.stateNode;if(typeof g.componentWillUnmount=="function"){i=d,t=d.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(M){Gt(i,t,M)}}break;case 5:to(d,d.return);break;case 22:if(d.memoizedState!==null){p0(h);continue}}p!==null?(p.return=d,He=p):p0(h)}c=c.sibling}e:for(c=null,h=n;;){if(h.tag===5){if(c===null){c=h;try{r=h.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=wv("display",o))}catch(M){Gt(n,n.return,M)}}}else if(h.tag===6){if(c===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(M){Gt(n,n.return,M)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;c===h&&(c=null),h=h.return}c===h&&(c=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Mi(e,n),Ui(n),i&4&&h0(n);break;case 21:break;default:Mi(e,n),Ui(n)}}function Ui(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(K_(t)){var i=t;break e}t=t.return}throw Error(Se(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Ea(r,""),i.flags&=-33);var s=f0(n);Nh(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=f0(n);Ih(n,a,o);break;default:throw Error(Se(161))}}catch(l){Gt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function wS(n,e,t){He=n,Q_(n)}function Q_(n,e,t){for(var i=(n.mode&1)!==0;He!==null;){var r=He,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Ml;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Mn;a=Ml;var u=Mn;if(Ml=o,(Mn=l)&&!u)for(He=r;He!==null;)o=He,l=o.child,o.tag===22&&o.memoizedState!==null?m0(r):l!==null?(l.return=o,He=l):m0(r);for(;s!==null;)He=s,Q_(s),s=s.sibling;He=r,Ml=a,Mn=u}d0(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,He=s):d0(n)}}function d0(n){for(;He!==null;){var e=He;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Mn||mc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Mn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Ti(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Zm(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}Zm(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var h=c.dehydrated;h!==null&&Ra(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Se(163))}Mn||e.flags&512&&Lh(e)}catch(d){Gt(e,e.return,d)}}if(e===n){He=null;break}if(t=e.sibling,t!==null){t.return=e.return,He=t;break}He=e.return}}function p0(n){for(;He!==null;){var e=He;if(e===n){He=null;break}var t=e.sibling;if(t!==null){t.return=e.return,He=t;break}He=e.return}}function m0(n){for(;He!==null;){var e=He;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{mc(4,e)}catch(l){Gt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Gt(e,r,l)}}var s=e.return;try{Lh(e)}catch(l){Gt(e,s,l)}break;case 5:var o=e.return;try{Lh(e)}catch(l){Gt(e,o,l)}}}catch(l){Gt(e,e.return,l)}if(e===n){He=null;break}var a=e.sibling;if(a!==null){a.return=e.return,He=a;break}He=e.return}}var ES=Math.ceil,Wu=xr.ReactCurrentDispatcher,mp=xr.ReactCurrentOwner,mi=xr.ReactCurrentBatchConfig,mt=0,sn=null,Jt=null,cn=0,jn=0,no=Zr(0),Qt=0,ka=null,Ss=0,gc=0,gp=0,ga=null,Gn=null,vp=0,xo=1/0,sr=null,Xu=!1,Dh=null,Wr=null,Sl=!1,Ur=null,qu=0,va=0,Uh=null,pu=-1,mu=0;function In(){return mt&6?Vt():pu!==-1?pu:pu=Vt()}function Xr(n){return n.mode&1?mt&2&&cn!==0?cn&-cn:aS.transition!==null?(mu===0&&(mu=Fv()),mu):(n=xt,n!==0||(n=window.event,n=n===void 0?16:Vv(n.type)),n):1}function Ii(n,e,t,i){if(50<va)throw va=0,Uh=null,Error(Se(185));Qa(n,t,i),(!(mt&2)||n!==sn)&&(n===sn&&(!(mt&2)&&(gc|=t),Qt===4&&Lr(n,cn)),qn(n,i),t===1&&mt===0&&!(e.mode&1)&&(xo=Vt()+500,hc&&Qr()))}function qn(n,e){var t=n.callbackNode;aM(n,e);var i=Cu(n,n===sn?cn:0);if(i===0)t!==null&&Em(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&Em(t),e===1)n.tag===0?oS(g0.bind(null,n)):l_(g0.bind(null,n)),nS(function(){!(mt&6)&&Qr()}),t=null;else{switch(Ov(i)){case 1:t=Vd;break;case 4:t=Dv;break;case 16:t=Ru;break;case 536870912:t=Uv;break;default:t=Ru}t=ox(t,j_.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function j_(n,e){if(pu=-1,mu=0,mt&6)throw Error(Se(327));var t=n.callbackNode;if(uo()&&n.callbackNode!==t)return null;var i=Cu(n,n===sn?cn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Yu(n,i);else{e=i;var r=mt;mt|=2;var s=tx();(sn!==n||cn!==e)&&(sr=null,xo=Vt()+500,ms(n,e));do try{bS();break}catch(a){ex(n,a)}while(!0);np(),Wu.current=s,mt=r,Jt!==null?e=0:(sn=null,cn=0,e=Qt)}if(e!==0){if(e===2&&(r=lh(n),r!==0&&(i=r,e=Fh(n,r))),e===1)throw t=ka,ms(n,0),Lr(n,i),qn(n,Vt()),t;if(e===6)Lr(n,i);else{if(r=n.current.alternate,!(i&30)&&!TS(r)&&(e=Yu(n,i),e===2&&(s=lh(n),s!==0&&(i=s,e=Fh(n,s))),e===1))throw t=ka,ms(n,0),Lr(n,i),qn(n,Vt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(Se(345));case 2:us(n,Gn,sr);break;case 3:if(Lr(n,i),(i&130023424)===i&&(e=vp+500-Vt(),10<e)){if(Cu(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){In(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=gh(us.bind(null,n,Gn,sr),e);break}us(n,Gn,sr);break;case 4:if(Lr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Li(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Vt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*ES(i/1960))-i,10<i){n.timeoutHandle=gh(us.bind(null,n,Gn,sr),i);break}us(n,Gn,sr);break;case 5:us(n,Gn,sr);break;default:throw Error(Se(329))}}}return qn(n,Vt()),n.callbackNode===t?j_.bind(null,n):null}function Fh(n,e){var t=ga;return n.current.memoizedState.isDehydrated&&(ms(n,e).flags|=256),n=Yu(n,e),n!==2&&(e=Gn,Gn=t,e!==null&&Oh(e)),n}function Oh(n){Gn===null?Gn=n:Gn.push.apply(Gn,n)}function TS(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Ni(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Lr(n,e){for(e&=~gp,e&=~gc,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Li(e),i=1<<t;n[t]=-1,e&=~i}}function g0(n){if(mt&6)throw Error(Se(327));uo();var e=Cu(n,0);if(!(e&1))return qn(n,Vt()),null;var t=Yu(n,e);if(n.tag!==0&&t===2){var i=lh(n);i!==0&&(e=i,t=Fh(n,i))}if(t===1)throw t=ka,ms(n,0),Lr(n,e),qn(n,Vt()),t;if(t===6)throw Error(Se(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,us(n,Gn,sr),qn(n,Vt()),null}function _p(n,e){var t=mt;mt|=1;try{return n(e)}finally{mt=t,mt===0&&(xo=Vt()+500,hc&&Qr())}}function ws(n){Ur!==null&&Ur.tag===0&&!(mt&6)&&uo();var e=mt;mt|=1;var t=mi.transition,i=xt;try{if(mi.transition=null,xt=1,n)return n()}finally{xt=i,mi.transition=t,mt=e,!(mt&6)&&Qr()}}function xp(){jn=no.current,bt(no)}function ms(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,tS(t)),Jt!==null)for(t=Jt.return;t!==null;){var i=t;switch(jd(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Du();break;case 3:vo(),bt(Wn),bt(En),lp();break;case 5:ap(i);break;case 4:vo();break;case 13:bt(Ut);break;case 19:bt(Ut);break;case 10:ip(i.type._context);break;case 22:case 23:xp()}t=t.return}if(sn=n,Jt=n=qr(n.current,null),cn=jn=e,Qt=0,ka=null,gp=gc=Ss=0,Gn=ga=null,hs!==null){for(e=0;e<hs.length;e++)if(t=hs[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}hs=null}return n}function ex(n,e){do{var t=Jt;try{if(np(),fu.current=Vu,Hu){for(var i=Bt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Hu=!1}if(Ms=0,rn=Zt=Bt=null,pa=!1,Fa=0,mp.current=null,t===null||t.return===null){Qt=1,ka=e,Jt=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=cn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,h=c.tag;if(!(c.mode&1)&&(h===0||h===11||h===15)){var d=c.alternate;d?(c.updateQueue=d.updateQueue,c.memoizedState=d.memoizedState,c.lanes=d.lanes):(c.updateQueue=null,c.memoizedState=null)}var p=i0(o);if(p!==null){p.flags&=-257,r0(p,o,a,s,e),p.mode&1&&n0(s,u,e),e=p,l=u;var g=e.updateQueue;if(g===null){var M=new Set;M.add(l),e.updateQueue=M}else g.add(l);break e}else{if(!(e&1)){n0(s,u,e),yp();break e}l=Error(Se(426))}}else if(Pt&&a.mode&1){var v=i0(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),r0(v,o,a,s,e),ep(_o(l,a));break e}}s=l=_o(l,a),Qt!==4&&(Qt=2),ga===null?ga=[s]:ga.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var f=O_(s,l,e);Jm(s,f);break e;case 1:a=l;var m=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(Wr===null||!Wr.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var x=B_(s,a,e);Jm(s,x);break e}}s=s.return}while(s!==null)}ix(t)}catch(E){e=E,Jt===t&&t!==null&&(Jt=t=t.return);continue}break}while(!0)}function tx(){var n=Wu.current;return Wu.current=Vu,n===null?Vu:n}function yp(){(Qt===0||Qt===3||Qt===2)&&(Qt=4),sn===null||!(Ss&268435455)&&!(gc&268435455)||Lr(sn,cn)}function Yu(n,e){var t=mt;mt|=2;var i=tx();(sn!==n||cn!==e)&&(sr=null,ms(n,e));do try{AS();break}catch(r){ex(n,r)}while(!0);if(np(),mt=t,Wu.current=i,Jt!==null)throw Error(Se(261));return sn=null,cn=0,Qt}function AS(){for(;Jt!==null;)nx(Jt)}function bS(){for(;Jt!==null&&!Qy();)nx(Jt)}function nx(n){var e=sx(n.alternate,n,jn);n.memoizedProps=n.pendingProps,e===null?ix(n):Jt=e,mp.current=null}function ix(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=yS(t,e),t!==null){t.flags&=32767,Jt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Qt=6,Jt=null;return}}else if(t=xS(t,e,jn),t!==null){Jt=t;return}if(e=e.sibling,e!==null){Jt=e;return}Jt=e=n}while(e!==null);Qt===0&&(Qt=5)}function us(n,e,t){var i=xt,r=mi.transition;try{mi.transition=null,xt=1,RS(n,e,t,i)}finally{mi.transition=r,xt=i}return null}function RS(n,e,t,i){do uo();while(Ur!==null);if(mt&6)throw Error(Se(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(Se(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(lM(n,s),n===sn&&(Jt=sn=null,cn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Sl||(Sl=!0,ox(Ru,function(){return uo(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=mi.transition,mi.transition=null;var o=xt;xt=1;var a=mt;mt|=4,mp.current=null,SS(n,t),Z_(t,n),$M(ph),Pu=!!dh,ph=dh=null,n.current=t,wS(t),jy(),mt=a,xt=o,mi.transition=s}else n.current=t;if(Sl&&(Sl=!1,Ur=n,qu=r),s=n.pendingLanes,s===0&&(Wr=null),nM(t.stateNode),qn(n,Vt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(Xu)throw Xu=!1,n=Dh,Dh=null,n;return qu&1&&n.tag!==0&&uo(),s=n.pendingLanes,s&1?n===Uh?va++:(va=0,Uh=n):va=0,Qr(),null}function uo(){if(Ur!==null){var n=Ov(qu),e=mi.transition,t=xt;try{if(mi.transition=null,xt=16>n?16:n,Ur===null)var i=!1;else{if(n=Ur,Ur=null,qu=0,mt&6)throw Error(Se(331));var r=mt;for(mt|=4,He=n.current;He!==null;){var s=He,o=s.child;if(He.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(He=u;He!==null;){var c=He;switch(c.tag){case 0:case 11:case 15:ma(8,c,s)}var h=c.child;if(h!==null)h.return=c,He=h;else for(;He!==null;){c=He;var d=c.sibling,p=c.return;if($_(c),c===u){He=null;break}if(d!==null){d.return=p,He=d;break}He=p}}}var g=s.alternate;if(g!==null){var M=g.child;if(M!==null){g.child=null;do{var v=M.sibling;M.sibling=null,M=v}while(M!==null)}}He=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,He=o;else e:for(;He!==null;){if(s=He,s.flags&2048)switch(s.tag){case 0:case 11:case 15:ma(9,s,s.return)}var f=s.sibling;if(f!==null){f.return=s.return,He=f;break e}He=s.return}}var m=n.current;for(He=m;He!==null;){o=He;var y=o.child;if(o.subtreeFlags&2064&&y!==null)y.return=o,He=y;else e:for(o=m;He!==null;){if(a=He,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:mc(9,a)}}catch(E){Gt(a,a.return,E)}if(a===o){He=null;break e}var x=a.sibling;if(x!==null){x.return=a.return,He=x;break e}He=a.return}}if(mt=r,Qr(),Vi&&typeof Vi.onPostCommitFiberRoot=="function")try{Vi.onPostCommitFiberRoot(ac,n)}catch{}i=!0}return i}finally{xt=t,mi.transition=e}}return!1}function v0(n,e,t){e=_o(t,e),e=O_(n,e,1),n=Vr(n,e,1),e=In(),n!==null&&(Qa(n,1,e),qn(n,e))}function Gt(n,e,t){if(n.tag===3)v0(n,n,t);else for(;e!==null;){if(e.tag===3){v0(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Wr===null||!Wr.has(i))){n=_o(t,n),n=B_(e,n,1),e=Vr(e,n,1),n=In(),e!==null&&(Qa(e,1,n),qn(e,n));break}}e=e.return}}function CS(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=In(),n.pingedLanes|=n.suspendedLanes&t,sn===n&&(cn&t)===t&&(Qt===4||Qt===3&&(cn&130023424)===cn&&500>Vt()-vp?ms(n,0):gp|=t),qn(n,e)}function rx(n,e){e===0&&(n.mode&1?(e=hl,hl<<=1,!(hl&130023424)&&(hl=4194304)):e=1);var t=In();n=vr(n,e),n!==null&&(Qa(n,e,t),qn(n,t))}function PS(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),rx(n,t)}function LS(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(Se(314))}i!==null&&i.delete(e),rx(n,t)}var sx;sx=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Wn.current)Hn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Hn=!1,_S(n,e,t);Hn=!!(n.flags&131072)}else Hn=!1,Pt&&e.flags&1048576&&u_(e,Ou,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;du(n,e),n=e.pendingProps;var r=po(e,En.current);lo(e,t),r=cp(null,e,i,n,r,t);var s=fp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Xn(i)?(s=!0,Uu(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,sp(e),r.updater=pc,e.stateNode=r,r._reactInternals=e,wh(e,i,n,t),e=Ah(null,e,i,!0,s,t)):(e.tag=0,Pt&&s&&Qd(e),Cn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(du(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=NS(i),n=Ti(i,n),r){case 0:e=Th(null,e,i,n,t);break e;case 1:e=a0(null,e,i,n,t);break e;case 11:e=s0(null,e,i,n,t);break e;case 14:e=o0(null,e,i,Ti(i.type,n),t);break e}throw Error(Se(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ti(i,r),Th(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ti(i,r),a0(n,e,i,r,t);case 3:e:{if(H_(e),n===null)throw Error(Se(387));i=e.pendingProps,s=e.memoizedState,r=s.element,m_(n,e),zu(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=_o(Error(Se(423)),e),e=l0(n,e,i,t,r);break e}else if(i!==r){r=_o(Error(Se(424)),e),e=l0(n,e,i,t,r);break e}else for(ii=Hr(e.stateNode.containerInfo.firstChild),ri=e,Pt=!0,bi=null,t=d_(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(mo(),i===r){e=_r(n,e,t);break e}Cn(n,e,i,t)}e=e.child}return e;case 5:return g_(e),n===null&&yh(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,mh(i,r)?o=null:s!==null&&mh(i,s)&&(e.flags|=32),G_(n,e),Cn(n,e,o,t),e.child;case 6:return n===null&&yh(e),null;case 13:return V_(n,e,t);case 4:return op(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=go(e,null,i,t):Cn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ti(i,r),s0(n,e,i,r,t);case 7:return Cn(n,e,e.pendingProps,t),e.child;case 8:return Cn(n,e,e.pendingProps.children,t),e.child;case 12:return Cn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Tt(Bu,i._currentValue),i._currentValue=o,s!==null)if(Ni(s.value,o)){if(s.children===r.children&&!Wn.current){e=_r(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=fr(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Mh(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Se(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),Mh(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Cn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,lo(e,t),r=gi(r),i=i(r),e.flags|=1,Cn(n,e,i,t),e.child;case 14:return i=e.type,r=Ti(i,e.pendingProps),r=Ti(i.type,r),o0(n,e,i,r,t);case 15:return k_(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ti(i,r),du(n,e),e.tag=1,Xn(i)?(n=!0,Uu(e)):n=!1,lo(e,t),F_(e,i,r),wh(e,i,r,t),Ah(null,e,i,!0,n,t);case 19:return W_(n,e,t);case 22:return z_(n,e,t)}throw Error(Se(156,e.tag))};function ox(n,e){return Nv(n,e)}function IS(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function di(n,e,t,i){return new IS(n,e,t,i)}function Mp(n){return n=n.prototype,!(!n||!n.isReactComponent)}function NS(n){if(typeof n=="function")return Mp(n)?1:0;if(n!=null){if(n=n.$$typeof,n===zd)return 11;if(n===Gd)return 14}return 2}function qr(n,e){var t=n.alternate;return t===null?(t=di(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function gu(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")Mp(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case qs:return gs(t.children,r,s,e);case kd:o=8,r|=8;break;case Yf:return n=di(12,t,e,r|2),n.elementType=Yf,n.lanes=s,n;case $f:return n=di(13,t,e,r),n.elementType=$f,n.lanes=s,n;case Kf:return n=di(19,t,e,r),n.elementType=Kf,n.lanes=s,n;case gv:return vc(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case pv:o=10;break e;case mv:o=9;break e;case zd:o=11;break e;case Gd:o=14;break e;case br:o=16,i=null;break e}throw Error(Se(130,n==null?n:typeof n,""))}return e=di(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function gs(n,e,t,i){return n=di(7,n,i,e),n.lanes=t,n}function vc(n,e,t,i){return n=di(22,n,i,e),n.elementType=gv,n.lanes=t,n.stateNode={isHidden:!1},n}function Qc(n,e,t){return n=di(6,n,null,e),n.lanes=t,n}function jc(n,e,t){return e=di(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function DS(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Nc(0),this.expirationTimes=Nc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Nc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Sp(n,e,t,i,r,s,o,a,l){return n=new DS(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=di(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},sp(s),n}function US(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Xs,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function ax(n){if(!n)return $r;n=n._reactInternals;e:{if(Rs(n)!==n||n.tag!==1)throw Error(Se(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Xn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Se(171))}if(n.tag===1){var t=n.type;if(Xn(t))return a_(n,t,e)}return e}function lx(n,e,t,i,r,s,o,a,l){return n=Sp(t,i,!0,n,r,s,o,a,l),n.context=ax(null),t=n.current,i=In(),r=Xr(t),s=fr(i,r),s.callback=e??null,Vr(t,s,r),n.current.lanes=r,Qa(n,r,i),qn(n,i),n}function _c(n,e,t,i){var r=e.current,s=In(),o=Xr(r);return t=ax(t),e.context===null?e.context=t:e.pendingContext=t,e=fr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Vr(r,e,o),n!==null&&(Ii(n,r,o,s),cu(n,r,o)),o}function $u(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function _0(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function wp(n,e){_0(n,e),(n=n.alternate)&&_0(n,e)}function FS(){return null}var ux=typeof reportError=="function"?reportError:function(n){console.error(n)};function Ep(n){this._internalRoot=n}xc.prototype.render=Ep.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(Se(409));_c(n,e,null,null)};xc.prototype.unmount=Ep.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;ws(function(){_c(null,n,null,null)}),e[gr]=null}};function xc(n){this._internalRoot=n}xc.prototype.unstable_scheduleHydration=function(n){if(n){var e=zv();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Pr.length&&e!==0&&e<Pr[t].priority;t++);Pr.splice(t,0,n),t===0&&Hv(n)}};function Tp(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function yc(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function x0(){}function OS(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=$u(o);s.call(u)}}var o=lx(e,i,n,0,null,!1,!1,"",x0);return n._reactRootContainer=o,n[gr]=o.current,La(n.nodeType===8?n.parentNode:n),ws(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=$u(l);a.call(u)}}var l=Sp(n,0,!1,null,null,!1,!1,"",x0);return n._reactRootContainer=l,n[gr]=l.current,La(n.nodeType===8?n.parentNode:n),ws(function(){_c(e,l,t,i)}),l}function Mc(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=$u(o);a.call(l)}}_c(e,o,n,r)}else o=OS(t,e,n,r,i);return $u(o)}Bv=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=na(e.pendingLanes);t!==0&&(Wd(e,t|1),qn(e,Vt()),!(mt&6)&&(xo=Vt()+500,Qr()))}break;case 13:ws(function(){var i=vr(n,1);if(i!==null){var r=In();Ii(i,n,1,r)}}),wp(n,1)}};Xd=function(n){if(n.tag===13){var e=vr(n,134217728);if(e!==null){var t=In();Ii(e,n,134217728,t)}wp(n,134217728)}};kv=function(n){if(n.tag===13){var e=Xr(n),t=vr(n,e);if(t!==null){var i=In();Ii(t,n,e,i)}wp(n,e)}};zv=function(){return xt};Gv=function(n,e){var t=xt;try{return xt=n,e()}finally{xt=t}};sh=function(n,e,t){switch(e){case"input":if(Qf(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=fc(i);if(!r)throw Error(Se(90));_v(i),Qf(i,r)}}}break;case"textarea":yv(n,t);break;case"select":e=t.value,e!=null&&ro(n,!!t.multiple,e,!1)}};bv=_p;Rv=ws;var BS={usingClientEntryPoint:!1,Events:[el,Js,fc,Tv,Av,_p]},Vo={findFiberByHostInstance:fs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},kS={bundleType:Vo.bundleType,version:Vo.version,rendererPackageName:Vo.rendererPackageName,rendererConfig:Vo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:xr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Lv(n),n===null?null:n.stateNode},findFiberByHostInstance:Vo.findFiberByHostInstance||FS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var wl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!wl.isDisabled&&wl.supportsFiber)try{ac=wl.inject(kS),Vi=wl}catch{}}oi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=BS;oi.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Tp(e))throw Error(Se(200));return US(n,e,null,t)};oi.createRoot=function(n,e){if(!Tp(n))throw Error(Se(299));var t=!1,i="",r=ux;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Sp(n,1,!1,null,null,t,!1,i,r),n[gr]=e.current,La(n.nodeType===8?n.parentNode:n),new Ep(e)};oi.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(Se(188)):(n=Object.keys(n).join(","),Error(Se(268,n)));return n=Lv(e),n=n===null?null:n.stateNode,n};oi.flushSync=function(n){return ws(n)};oi.hydrate=function(n,e,t){if(!yc(e))throw Error(Se(200));return Mc(null,n,e,!0,t)};oi.hydrateRoot=function(n,e,t){if(!Tp(n))throw Error(Se(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=ux;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=lx(e,null,n,1,t??null,r,!1,s,o),n[gr]=e.current,La(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new xc(e)};oi.render=function(n,e,t){if(!yc(e))throw Error(Se(200));return Mc(null,n,e,!1,t)};oi.unmountComponentAtNode=function(n){if(!yc(n))throw Error(Se(40));return n._reactRootContainer?(ws(function(){Mc(null,null,n,!1,function(){n._reactRootContainer=null,n[gr]=null})}),!0):!1};oi.unstable_batchedUpdates=_p;oi.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!yc(t))throw Error(Se(200));if(n==null||n._reactInternals===void 0)throw Error(Se(38));return Mc(n,e,t,!1,i)};oi.version="18.3.1-next-f1338f8080-20240426";function cx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(cx)}catch(n){console.error(n)}}cx(),cv.exports=oi;var zS=cv.exports,fx,y0=zS;fx=y0.createRoot,y0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ap="187",GS=0,M0=1,HS=2,vu=1,hx=2,ra=3,Xi=0,Nn=1,ti=2,vs=0,_a=1,pi=2,S0=3,w0=4,VS=5,Ws=100,WS=101,XS=102,qS=103,YS=104,$S=200,KS=201,JS=202,ZS=203,dx=204,px=205,QS=206,jS=207,e1=208,t1=209,n1=210,i1=211,r1=212,s1=213,o1=214,Bh=0,kh=1,zh=2,za=3,Gh=4,Hh=5,Vh=6,Wh=7,Sc=0,a1=1,l1=2,hr=0,bp=1,Rp=2,Cp=3,wc=4,Pp=5,Lp=6,Ip=7,mx=300,yo=301,Ga=302,ef=303,tf=304,Ha=1e3,ur=1001,Xh=1002,un=1003,u1=1004,El=1005,Vn=1006,nf=1007,Fr=1008,ni=1009,gx=1010,vx=1011,Va=1012,Np=1013,qi=1014,Ci=1015,Dn=1016,Dp=1017,Up=1018,Mo=1020,_x=35902,xx=35899,yx=1021,Mx=1022,Hi=1023,Kr=1026,Or=1027,Fp=1028,Op=1029,Es=1030,Bp=1031,kp=1033,_u=33776,xu=33777,yu=33778,Mu=33779,qh=35840,Yh=35841,$h=35842,Kh=35843,Jh=36196,Zh=37492,Qh=37496,jh=37488,ed=37489,Ku=37490,td=37491,nd=37808,id=37809,rd=37810,sd=37811,od=37812,ad=37813,ld=37814,ud=37815,cd=37816,fd=37817,hd=37818,dd=37819,pd=37820,md=37821,gd=36492,vd=36494,_d=36495,xd=36283,yd=36284,Ju=36285,Md=36286,c1=3200,So=0,f1=1,Ir="",ei="srgb",Zu="srgb-linear",Qu="linear",_t="srgb",rf=7680,h1=519,d1=512,p1=513,m1=514,Sx=515,g1=516,v1=517,wx=518,Ex=519,_1=35044,ju=35048,E0="300 es",Pi=2e3,Wa=2001;function x1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ec(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function y1(){const n=ec("canvas");return n.style.display="block",n}const T0={};function A0(...n){const e="THREE."+n.shift();console.log(e,...n)}function Tx(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function je(...n){n=Tx(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function gt(...n){n=Tx(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Su(...n){const e=n.join(" ");e in T0||(T0[e]=!0,je(...n))}function M1(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const S1={[Bh]:Bh,[zh]:Vh,[Gh]:Gh,[za]:Hh,[kh]:kh,[Vh]:zh,[Wh]:Wh,[Hh]:za};class Cs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sf=Math.PI/180,tc=180/Math.PI;function Lo(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]).toLowerCase()}function ot(n,e,t){return Math.max(e,Math.min(t,n))}function w1(n,e){return(n%e+e)%e}function of(n,e,t){return(1-t)*n+t*e}function E1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function zp(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function T1(n,e){if(e.constructor===Float32Array)return n;const t=zp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function A1(n,e){if(e.constructor===Float32Array)return n;const t=zp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const tm=class tm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};tm.prototype.isVector2=!0;let me=tm;class Io{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],h=i[r+3],d=s[o+0],p=s[o+1],g=s[o+2],M=s[o+3];if(h!==M||l!==d||u!==p||c!==g){let v=l*d+u*p+c*g+h*M;v<0&&(d=-d,p=-p,g=-g,M=-M,v=-v);let f=1-a;if(v<.9995){const m=Math.acos(v),y=Math.sin(m);f=Math.sin(f*m)/y,a=Math.sin(a*m)/y,l=l*f+d*a,u=u*f+p*a,c=c*f+g*a,h=h*f+M*a}else{l=l*f+d*a,u=u*f+p*a,c=c*f+g*a,h=h*f+M*a;const m=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=m,u*=m,c*=m,h*=m}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],h=s[o],d=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+c*h+l*p-u*d,e[t+1]=l*g+c*d+u*h-a*p,e[t+2]=u*g+c*p+a*d-l*h,e[t+3]=c*g-a*h-l*d-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),h=a(s/2),d=l(i/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*c*h+u*p*g,this._y=u*p*h-d*c*g,this._z=u*c*g+d*p*h,this._w=u*c*h-d*p*g;break;case"YXZ":this._x=d*c*h+u*p*g,this._y=u*p*h-d*c*g,this._z=u*c*g-d*p*h,this._w=u*c*h+d*p*g;break;case"ZXY":this._x=d*c*h-u*p*g,this._y=u*p*h+d*c*g,this._z=u*c*g+d*p*h,this._w=u*c*h-d*p*g;break;case"ZYX":this._x=d*c*h-u*p*g,this._y=u*p*h+d*c*g,this._z=u*c*g-d*p*h,this._w=u*c*h+d*p*g;break;case"YZX":this._x=d*c*h+u*p*g,this._y=u*p*h+d*c*g,this._z=u*c*g-d*p*h,this._w=u*c*h-d*p*g;break;case"XZY":this._x=d*c*h-u*p*g,this._y=u*p*h-d*c*g,this._z=u*c*g+d*p*h,this._w=u*c*h+d*p*g;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],c=t[6],h=t[10],d=i+a+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(c-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+u)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-u)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const nm=class nm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(b0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(b0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*u+o*h-a*c,this.y=i+l*c+a*u-s*h,this.z=r+l*h+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return af.copy(this).projectOnVector(e),this.sub(af)}reflect(e){return this.sub(af.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nm.prototype.isVector3=!0;let z=nm;const af=new z,b0=new Io,im=class im{constructor(e,t,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u)}set(e,t,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],h=i[7],d=i[2],p=i[5],g=i[8],M=r[0],v=r[3],f=r[6],m=r[1],y=r[4],x=r[7],E=r[2],w=r[5],_=r[8];return s[0]=o*M+a*m+l*E,s[3]=o*v+a*y+l*w,s[6]=o*f+a*x+l*_,s[1]=u*M+c*m+h*E,s[4]=u*v+c*y+h*w,s[7]=u*f+c*x+h*_,s[2]=d*M+p*m+g*E,s[5]=d*v+p*y+g*w,s[8]=d*f+p*x+g*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=c*o-a*u,d=a*l-c*s,p=u*s-o*l,g=t*h+i*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return e[0]=h*M,e[1]=(r*u-c*i)*M,e[2]=(a*i-r*o)*M,e[3]=d*M,e[4]=(c*t-r*l)*M,e[5]=(r*s-a*t)*M,e[6]=p*M,e[7]=(i*l-u*t)*M,e[8]=(o*t-i*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return Su("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lf.makeScale(e,t)),this}rotate(e){return Su("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lf.makeRotation(-e)),this}translate(e,t){return Su("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};im.prototype.isMatrix3=!0;let et=im;const lf=new et,R0=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),C0=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function b1(){const n={enabled:!0,workingColorSpace:Zu,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===_t&&(r.r=dr(r.r),r.g=dr(r.g),r.b=dr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(r.r=co(r.r),r.g=co(r.g),r.b=co(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ir?Qu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Zu]:{primaries:e,whitePoint:i,transfer:Qu,toXYZ:R0,fromXYZ:C0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ei},outputColorSpaceConfig:{drawingBufferColorSpace:ei}},[ei]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:R0,fromXYZ:C0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ei}}}),n}const ct=b1();function dr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function co(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ls;class R1{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ls===void 0&&(Ls=ec("canvas")),Ls.width=e.width,Ls.height=e.height;const r=Ls.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ls}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ec("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=dr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(dr(t[i]/255)*255):t[i]=dr(t[i]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let C1=0;class Gp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:C1++}),this.uuid=Lo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(uf(r[o].image)):s.push(uf(r[o]))}else s=uf(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function uf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?R1.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}let P1=0;const cf=new z;class Sn extends Cs{constructor(e=Sn.DEFAULT_IMAGE,t=Sn.DEFAULT_MAPPING,i=ur,r=ur,s=Vn,o=Fr,a=Hi,l=ni,u=Sn.DEFAULT_ANISOTROPY,c=Ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:P1++}),this.uuid=Lo(),this.name="",this.source=new Gp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cf).x}get height(){return this.source.getSize(cf).y}get depth(){return this.source.getSize(cf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ha:e.x=e.x-Math.floor(e.x);break;case ur:e.x=e.x<0?0:1;break;case Xh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ha:e.y=e.y-Math.floor(e.y);break;case ur:e.y=e.y<0?0:1;break;case Xh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=mx;Sn.DEFAULT_ANISOTROPY=1;const rm=class rm{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],h=l[8],d=l[1],p=l[5],g=l[9],M=l[2],v=l[6],f=l[10];if(Math.abs(c-d)<.01&&Math.abs(h-M)<.01&&Math.abs(g-v)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+M)<.1&&Math.abs(g+v)<.1&&Math.abs(u+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(u+1)/2,x=(p+1)/2,E=(f+1)/2,w=(c+d)/4,_=(h+M)/4,S=(g+v)/4;return y>x&&y>E?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=w/i,s=_/i):x>E?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=w/r,s=S/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=_/s,r=S/s),this.set(i,r,s,t),this}let m=Math.sqrt((v-g)*(v-g)+(h-M)*(h-M)+(d-c)*(d-c));return Math.abs(m)<.001&&(m=1),this.x=(v-g)/m,this.y=(h-M)/m,this.z=(d-c)/m,this.w=Math.acos((u+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};rm.prototype.isVector4=!0;let Ft=rm;class L1 extends Cs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Sn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Gp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Un extends L1{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Ax extends Sn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class I1 extends Sn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const sc=class sc{constructor(e,t,i,r,s,o,a,l,u,c,h,d,p,g,M,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u,c,h,d,p,g,M,v)}set(e,t,i,r,s,o,a,l,u,c,h,d,p,g,M,v){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=u,f[6]=c,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=M,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sc().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Is.setFromMatrixColumn(e,0).length(),s=1/Is.setFromMatrixColumn(e,1).length(),o=1/Is.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=o*c,p=o*h,g=a*c,M=a*h;t[0]=l*c,t[4]=-l*h,t[8]=u,t[1]=p+g*u,t[5]=d-M*u,t[9]=-a*l,t[2]=M-d*u,t[6]=g+p*u,t[10]=o*l}else if(e.order==="YXZ"){const d=l*c,p=l*h,g=u*c,M=u*h;t[0]=d+M*a,t[4]=g*a-p,t[8]=o*u,t[1]=o*h,t[5]=o*c,t[9]=-a,t[2]=p*a-g,t[6]=M+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*c,p=l*h,g=u*c,M=u*h;t[0]=d-M*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*c,t[9]=M-d*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*c,p=o*h,g=a*c,M=a*h;t[0]=l*c,t[4]=g*u-p,t[8]=d*u+M,t[1]=l*h,t[5]=M*u+d,t[9]=p*u-g,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,p=o*u,g=a*l,M=a*u;t[0]=l*c,t[4]=M-d*h,t[8]=g*h+p,t[1]=h,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=p*h+g,t[10]=d-M*h}else if(e.order==="XZY"){const d=o*l,p=o*u,g=a*l,M=a*u;t[0]=l*c,t[4]=-h,t[8]=u*c,t[1]=d*h+M,t[5]=o*c,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*c,t[10]=M*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(N1,e,D1)}lookAt(e,t,i){const r=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Sr.crossVectors(i,Zn),Sr.lengthSq()===0&&(Math.abs(i.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Sr.crossVectors(i,Zn)),Sr.normalize(),Tl.crossVectors(Zn,Sr),r[0]=Sr.x,r[4]=Tl.x,r[8]=Zn.x,r[1]=Sr.y,r[5]=Tl.y,r[9]=Zn.y,r[2]=Sr.z,r[6]=Tl.z,r[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],h=i[5],d=i[9],p=i[13],g=i[2],M=i[6],v=i[10],f=i[14],m=i[3],y=i[7],x=i[11],E=i[15],w=r[0],_=r[4],S=r[8],N=r[12],R=r[1],D=r[5],T=r[9],L=r[13],I=r[2],V=r[6],K=r[10],H=r[14],W=r[3],C=r[7],U=r[11],k=r[15];return s[0]=o*w+a*R+l*I+u*W,s[4]=o*_+a*D+l*V+u*C,s[8]=o*S+a*T+l*K+u*U,s[12]=o*N+a*L+l*H+u*k,s[1]=c*w+h*R+d*I+p*W,s[5]=c*_+h*D+d*V+p*C,s[9]=c*S+h*T+d*K+p*U,s[13]=c*N+h*L+d*H+p*k,s[2]=g*w+M*R+v*I+f*W,s[6]=g*_+M*D+v*V+f*C,s[10]=g*S+M*T+v*K+f*U,s[14]=g*N+M*L+v*H+f*k,s[3]=m*w+y*R+x*I+E*W,s[7]=m*_+y*D+x*V+E*C,s[11]=m*S+y*T+x*K+E*U,s[15]=m*N+y*L+x*H+E*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],h=e[6],d=e[10],p=e[14],g=e[3],M=e[7],v=e[11],f=e[15],m=l*p-u*d,y=a*p-u*h,x=a*d-l*h,E=o*p-u*c,w=o*d-l*c,_=o*h-a*c;return t*(M*m-v*y+f*x)-i*(g*m-v*E+f*w)+r*(g*y-M*E+f*_)-s*(g*x-M*w+v*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=e[9],d=e[10],p=e[11],g=e[12],M=e[13],v=e[14],f=e[15],m=t*a-i*o,y=t*l-r*o,x=t*u-s*o,E=i*l-r*a,w=i*u-s*a,_=r*u-s*l,S=c*M-h*g,N=c*v-d*g,R=c*f-p*g,D=h*v-d*M,T=h*f-p*M,L=d*f-p*v,I=m*L-y*T+x*D+E*R-w*N+_*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/I;return e[0]=(a*L-l*T+u*D)*V,e[1]=(r*T-i*L-s*D)*V,e[2]=(M*_-v*w+f*E)*V,e[3]=(d*w-h*_-p*E)*V,e[4]=(l*R-o*L-u*N)*V,e[5]=(t*L-r*R+s*N)*V,e[6]=(v*x-g*_-f*y)*V,e[7]=(c*_-d*x+p*y)*V,e[8]=(o*T-a*R+u*S)*V,e[9]=(i*R-t*T-s*S)*V,e[10]=(g*w-M*x+f*m)*V,e[11]=(h*x-c*w-p*m)*V,e[12]=(a*N-o*D-l*S)*V,e[13]=(t*D-i*N+r*S)*V,e[14]=(M*y-g*E-v*m)*V,e[15]=(c*E-h*y+d*m)*V,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,c=o+o,h=a+a,d=s*u,p=s*c,g=s*h,M=o*c,v=o*h,f=a*h,m=l*u,y=l*c,x=l*h,E=i.x,w=i.y,_=i.z;return r[0]=(1-(M+f))*E,r[1]=(p+x)*E,r[2]=(g-y)*E,r[3]=0,r[4]=(p-x)*w,r[5]=(1-(d+f))*w,r[6]=(v+m)*w,r[7]=0,r[8]=(g+y)*_,r[9]=(v-m)*_,r[10]=(1-(d+M))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Is.set(r[0],r[1],r[2]).length();const a=Is.set(r[4],r[5],r[6]).length(),l=Is.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Si.copy(this);const u=1/o,c=1/a,h=1/l;return Si.elements[0]*=u,Si.elements[1]*=u,Si.elements[2]*=u,Si.elements[4]*=c,Si.elements[5]*=c,Si.elements[6]*=c,Si.elements[8]*=h,Si.elements[9]*=h,Si.elements[10]*=h,t.setFromRotationMatrix(Si),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Pi,l=!1){const u=this.elements,c=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r);let g,M;if(l)g=s/(o-s),M=o*s/(o-s);else if(a===Pi)g=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(a===Wa)g=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Pi,l=!1){const u=this.elements,c=2/(t-e),h=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r);let g,M;if(l)g=1/(o-s),M=o/(o-s);else if(a===Pi)g=-2/(o-s),M=-(o+s)/(o-s);else if(a===Wa)g=-1/(o-s),M=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=g,u[14]=M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};sc.prototype.isMatrix4=!0;let St=sc;const Is=new z,Si=new St,N1=new z(0,0,0),D1=new z(1,1,1),Sr=new z,Tl=new z,Zn=new z,P0=new St,L0=new Io;class Yi{constructor(e=0,t=0,i=0,r=Yi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],h=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return P0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(P0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return L0.setFromEuler(this),this.setFromQuaternion(L0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yi.DEFAULT_ORDER="XYZ";class bx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let U1=0;const I0=new z,Ns=new Io,Qi=new St,Al=new z,Wo=new z,F1=new z,O1=new Io,N0=new z(1,0,0),D0=new z(0,1,0),U0=new z(0,0,1),F0={type:"added"},B1={type:"removed"},Ds={type:"childadded",child:null},ff={type:"childremoved",child:null};class Ht extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:U1++}),this.uuid=Lo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ht.DEFAULT_UP.clone();const e=new z,t=new Yi,i=new Io,r=new z(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new St},normalMatrix:{value:new et}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=Ht.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.premultiply(Ns),this}rotateX(e){return this.rotateOnAxis(N0,e)}rotateY(e){return this.rotateOnAxis(D0,e)}rotateZ(e){return this.rotateOnAxis(U0,e)}translateOnAxis(e,t){return I0.copy(e).applyQuaternion(this.quaternion),this.position.add(I0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(N0,e)}translateY(e){return this.translateOnAxis(D0,e)}translateZ(e){return this.translateOnAxis(U0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Al.copy(e):Al.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Wo,Al,this.up):Qi.lookAt(Al,Wo,this.up),this.quaternion.setFromRotationMatrix(Qi),r&&(Qi.extractRotation(r.matrixWorld),Ns.setFromRotationMatrix(Qi),this.quaternion.premultiply(Ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(F0),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(B1),ff.child=e,this.dispatchEvent(ff),ff.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(F0),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,e,F1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,O1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ht.DEFAULT_UP=new z(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Kt extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}}const k1={type:"move"};class hf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const M of e.hand.values()){const v=t.getJointPose(M,i),f=this._getHandJoint(u,M);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],d=c.position.distanceTo(h.position),p=.02,g=.005;u.inputState.pinching&&d>p+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=p-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(k1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Kt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Rx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wr={h:0,s:0,l:0},bl={h:0,s:0,l:0};function df(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ze{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ct.workingColorSpace){if(e=w1(e,1),t=ot(t,0,1),i=ot(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=df(o,s,e+1/3),this.g=df(o,s,e),this.b=df(o,s,e-1/3)}return ct.colorSpaceToWorking(this,r),this}setStyle(e,t=ei){function i(s){s!==void 0&&parseFloat(s)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ei){const i=Rx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}copyLinearToSRGB(e){return this.r=co(e.r),this.g=co(e.g),this.b=co(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ei){return ct.workingToColorSpace(_n.copy(this),e),Math.round(ot(_n.r*255,0,255))*65536+Math.round(ot(_n.g*255,0,255))*256+Math.round(ot(_n.b*255,0,255))}getHexString(e=ei){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(_n.copy(this),t);const i=_n.r,r=_n.g,s=_n.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const h=o-a;switch(u=c<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=ei){ct.workingToColorSpace(_n.copy(this),e);const t=_n.r,i=_n.g,r=_n.b;return e!==ei?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(wr),this.setHSL(wr.h+e,wr.s+t,wr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(wr),e.getHSL(bl);const i=of(wr.h,bl.h,t),r=of(wr.s,bl.s,t),s=of(wr.l,bl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _n=new Ze;Ze.NAMES=Rx;class Hp{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ze(e),this.near=t,this.far=i}clone(){return new Hp(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Vp extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const wi=new z,ji=new z,pf=new z,er=new z,Us=new z,Fs=new z,O0=new z,mf=new z,gf=new z,vf=new z,_f=new Ft,xf=new Ft,yf=new Ft;class Ri{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),wi.subVectors(e,t),r.cross(wi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){wi.subVectors(r,t),ji.subVectors(i,t),pf.subVectors(e,t);const o=wi.dot(wi),a=wi.dot(ji),l=wi.dot(pf),u=ji.dot(ji),c=ji.dot(pf),h=o*u-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,p=(u*l-a*c)*d,g=(o*c-a*l)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,er)===null?!1:er.x>=0&&er.y>=0&&er.x+er.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,er)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,er.x),l.addScaledVector(o,er.y),l.addScaledVector(a,er.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return _f.setScalar(0),xf.setScalar(0),yf.setScalar(0),_f.fromBufferAttribute(e,t),xf.fromBufferAttribute(e,i),yf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(_f,s.x),o.addScaledVector(xf,s.y),o.addScaledVector(yf,s.z),o}static isFrontFacing(e,t,i,r){return wi.subVectors(i,t),ji.subVectors(e,t),wi.cross(ji).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),wi.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ri.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ri.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Ri.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Ri.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ri.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Us.subVectors(r,i),Fs.subVectors(s,i),mf.subVectors(e,i);const l=Us.dot(mf),u=Fs.dot(mf);if(l<=0&&u<=0)return t.copy(i);gf.subVectors(e,r);const c=Us.dot(gf),h=Fs.dot(gf);if(c>=0&&h<=c)return t.copy(r);const d=l*h-c*u;if(d<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),t.copy(i).addScaledVector(Us,o);vf.subVectors(e,s);const p=Us.dot(vf),g=Fs.dot(vf);if(g>=0&&p<=g)return t.copy(s);const M=p*u-l*g;if(M<=0&&u>=0&&g<=0)return a=u/(u-g),t.copy(i).addScaledVector(Fs,a);const v=c*g-p*h;if(v<=0&&h-c>=0&&p-g>=0)return O0.subVectors(s,r),a=(h-c)/(h-c+(p-g)),t.copy(r).addScaledVector(O0,a);const f=1/(v+M+d);return o=M*f,a=d*f,t.copy(i).addScaledVector(Us,o).addScaledVector(Fs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class jr{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ei):Ei.fromBufferAttribute(s,o),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Rl.copy(i.boundingBox)),Rl.applyMatrix4(e.matrixWorld),this.union(Rl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xo),Cl.subVectors(this.max,Xo),Os.subVectors(e.a,Xo),Bs.subVectors(e.b,Xo),ks.subVectors(e.c,Xo),Er.subVectors(Bs,Os),Tr.subVectors(ks,Bs),is.subVectors(Os,ks);let t=[0,-Er.z,Er.y,0,-Tr.z,Tr.y,0,-is.z,is.y,Er.z,0,-Er.x,Tr.z,0,-Tr.x,is.z,0,-is.x,-Er.y,Er.x,0,-Tr.y,Tr.x,0,-is.y,is.x,0];return!Mf(t,Os,Bs,ks,Cl)||(t=[1,0,0,0,1,0,0,0,1],!Mf(t,Os,Bs,ks,Cl))?!1:(Pl.crossVectors(Er,Tr),t=[Pl.x,Pl.y,Pl.z],Mf(t,Os,Bs,ks,Cl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const tr=[new z,new z,new z,new z,new z,new z,new z,new z],Ei=new z,Rl=new jr,Os=new z,Bs=new z,ks=new z,Er=new z,Tr=new z,is=new z,Xo=new z,Cl=new z,Pl=new z,rs=new z;function Mf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){rs.fromArray(n,s);const a=r.x*Math.abs(rs.x)+r.y*Math.abs(rs.y)+r.z*Math.abs(rs.z),l=e.dot(rs),u=t.dot(rs),c=i.dot(rs);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const $t=new z,Ll=new me;let z1=0;class wn extends Cs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:z1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=_1,this.updateRanges=[],this.gpuType=Ci,this.version=0,this._normalizationScale=e!==void 0?zp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ll.fromBufferAttribute(this,t),Ll.applyMatrix3(e),this.setXY(t,Ll.x,Ll.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):T1(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):A1(e,this.array)}}class Cx extends wn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Px extends wn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class rt extends wn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const G1=new jr,qo=new z,Sf=new z;class nl{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):G1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qo.subVectors(e,this.center);const t=qo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(qo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qo.copy(e.center).add(Sf)),this.expandByPoint(qo.copy(e.center).sub(Sf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let H1=0;const ui=new St,wf=new Ht,zs=new z,Qn=new jr,Yo=new jr,nn=new z;class Wt extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:H1++}),this.uuid=Lo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(x1(e)?Px:Cx)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new et().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,i){return ui.makeTranslation(e,t,i),this.applyMatrix4(ui),this}scale(e,t,i){return ui.makeScale(e,t,i),this.applyMatrix4(ui),this}lookAt(e){return wf.lookAt(e),wf.updateMatrix(),this.applyMatrix4(wf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Qn.setFromBufferAttribute(s),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const i=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Yo.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(Qn.min,Yo.min),Qn.expandByPoint(nn),nn.addVectors(Qn.max,Yo.max),Qn.expandByPoint(nn)):(Qn.expandByPoint(Yo.min),Qn.expandByPoint(Yo.max))}Qn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)nn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(nn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)nn.fromBufferAttribute(a,u),l&&(zs.fromBufferAttribute(e,u),nn.add(zs)),r=Math.max(r,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new wn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let N=0;N<i.count;N++)a[N]=new z,l[N]=new z;const c=new z,h=new z,d=new z,p=new me,g=new me,M=new me,v=new z,f=new z;function m(N,R,D){u[N]=u[R]=u[D]=1,c.fromBufferAttribute(i,N),h.fromBufferAttribute(i,R),d.fromBufferAttribute(i,D),p.fromBufferAttribute(s,N),g.fromBufferAttribute(s,R),M.fromBufferAttribute(s,D),h.sub(c),d.sub(c),g.sub(p),M.sub(p);const T=1/(g.x*M.y-M.x*g.y);isFinite(T)&&(v.copy(h).multiplyScalar(M.y).addScaledVector(d,-g.y).multiplyScalar(T),f.copy(d).multiplyScalar(g.x).addScaledVector(h,-M.x).multiplyScalar(T),a[N].add(v),a[R].add(v),a[D].add(v),l[N].add(f),l[R].add(f),l[D].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let N=0,R=y.length;N<R;++N){const D=y[N],T=D.start,L=D.count;for(let I=T,V=T+L;I<V;I+=3)m(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const x=new z,E=new z,w=new z,_=new z;function S(N){w.fromBufferAttribute(r,N),_.copy(w);const R=a[N];x.copy(R),x.sub(w.multiplyScalar(w.dot(R))).normalize(),E.crossVectors(_,R);const T=E.dot(l[N])<0?-1:1;o.setXYZW(N,x.x,x.y,x.z,T)}for(let N=0,R=i.count;N<R;++N)u[N]&&S(N);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new wn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new z,s=new z,o=new z,a=new z,l=new z,u=new z,c=new z,h=new z;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),M=e.getX(d+1),v=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,M),o.fromBufferAttribute(t,v),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,M),u.fromBufferAttribute(i,v),a.add(c),l.add(c),u.add(c),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(v,u.x,u.y,u.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,h=a.normalized,d=new u.constructor(l.length*c);let p=0,g=0;for(let M=0,v=l.length;M<v;M++){a.isInterleavedBufferAttribute?p=l[M]*a.data.stride+a.offset:p=l[M]*c;for(let f=0;f<c;f++)d[g++]=u[p++]}return new wn(d,c,h)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Wt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,h=u.length;c<h;c++){const d=u[c],p=e(d,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,d=u.length;h<d;h++){const p=u[h];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],h=s[u];for(let d=0,p=h.length;d<p;d++)c.push(h[d].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ef=new z,V1=new z,W1=new et;class Cr{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Ef.subVectors(i,t).cross(V1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Ef),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||W1.getNormalMatrix(e),r=this.coplanarPoint(Ef).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let X1=0;class es extends Cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:X1++}),this.uuid=Lo(),this.name="",this.type="Material",this.blending=_a,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dx,this.blendDst=px,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=za,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=h1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rf,this.stencilZFail=rf,this.stencilZPass=rf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Cr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const nr=new z,Tf=new z,Il=new z,Nl=new z;class q1{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,nr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=nr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(nr.copy(this.origin).addScaledVector(this.direction,t),nr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Tf.copy(e).add(t).multiplyScalar(.5),Il.copy(t).sub(e).normalize(),Nl.copy(this.origin).sub(Tf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Il),a=Nl.dot(this.direction),l=-Nl.dot(Il),u=Nl.lengthSq(),c=Math.abs(1-o*o);let h,d,p,g;if(c>0)if(h=o*l-a,d=o*a-l,g=s*c,h>=0)if(d>=-g)if(d<=g){const M=1/c;h*=M,d*=M,p=h*(h+o*d+2*a)+d*(o*h+d+2*l)+u}else d=s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+u;else d=-s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+u;else d<=-g?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+u):d<=g?(h=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+u):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+u);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Tf).addScaledVector(Il,d),p}intersectSphere(e,t){if(e.radius<0)return null;nr.subVectors(e.center,this.origin);const i=nr.dot(this.direction),r=nr.dot(nr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,r=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,r=(e.min.x-d.x)*u),c>=0?(s=(e.min.y-d.y)*c,o=(e.max.y-d.y)*c):(s=(e.max.y-d.y)*c,o=(e.min.y-d.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,nr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=e.x-o.x,d=e.y-o.y,p=e.z-o.z,g=t.x-o.x,M=t.y-o.y,v=t.z-o.z,f=i.x-o.x,m=i.y-o.y,y=i.z-o.z,x=Math.abs(l),E=Math.abs(u),w=Math.abs(c);let _,S,N,R,D,T,L,I,V,K,H,W;if(x>=E&&x>=w?(N=l,T=h,V=g,W=f,l>=0?(_=u,S=c,R=d,D=p,L=M,I=v,K=m,H=y):(_=c,S=u,R=p,D=d,L=v,I=M,K=y,H=m)):E>=w?(N=u,T=d,V=M,W=m,u>=0?(_=c,S=l,R=p,D=h,L=v,I=g,K=y,H=f):(_=l,S=c,R=h,D=p,L=g,I=v,K=f,H=y)):(N=c,T=p,V=v,W=y,c>=0?(_=l,S=u,R=h,D=d,L=g,I=M,K=f,H=m):(_=u,S=l,R=d,D=h,L=M,I=g,K=m,H=f)),N===0)return null;const C=_/N,U=S/N,k=1/N,j=R-C*T,ae=D-U*T,X=L-C*V,se=I-U*V,ge=K-C*W,ve=H-U*W,xe=ge*se-ve*X,Ge=j*ve-ae*ge,ft=X*ae-se*j;if(r){if(xe<0||Ge<0||ft<0)return null}else if((xe<0||Ge<0||ft<0)&&(xe>0||Ge>0||ft>0))return null;const de=xe+Ge+ft;if(de===0)return null;const De=k*(xe*T+Ge*V+ft*W);return(de>0?De<0:De>0)?null:this.at(De/de,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class hi extends es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const B0=new St,ss=new q1,Dl=new nl,k0=new z,Ul=new z,Fl=new z,Ol=new z,Af=new z,Bl=new z,z0=new z,kl=new z;class Mt extends Ht{constructor(e=new Wt,t=new hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Bl.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],h=s[l];c!==0&&(Af.fromBufferAttribute(h,e),o?Bl.addScaledVector(Af,c):Bl.addScaledVector(Af.sub(t),c))}t.add(Bl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Dl.copy(i.boundingSphere),Dl.applyMatrix4(s),ss.copy(e.ray).recast(e.near),!(Dl.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Dl,k0)===null||ss.origin.distanceToSquared(k0)>(e.far-e.near)**2))&&(B0.copy(s).invert(),ss.copy(e.ray).applyMatrix4(B0),!(i.boundingBox!==null&&ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,M=d.length;g<M;g++){const v=d[g],f=o[v.materialIndex],m=Math.max(v.start,p.start),y=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let x=m,E=y;x<E;x+=3){const w=a.getX(x),_=a.getX(x+1),S=a.getX(x+2);r=zl(this,f,e,i,u,c,h,w,_,S),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let v=g,f=M;v<f;v+=3){const m=a.getX(v),y=a.getX(v+1),x=a.getX(v+2);r=zl(this,o,e,i,u,c,h,m,y,x),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,M=d.length;g<M;g++){const v=d[g],f=o[v.materialIndex],m=Math.max(v.start,p.start),y=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let x=m,E=y;x<E;x+=3){const w=x,_=x+1,S=x+2;r=zl(this,f,e,i,u,c,h,w,_,S),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let v=g,f=M;v<f;v+=3){const m=v,y=v+1,x=v+2;r=zl(this,o,e,i,u,c,h,m,y,x),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function Y1(n,e,t,i,r,s,o,a){let l;if(e.side===Nn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Xi,a),l===null)return null;kl.copy(a),kl.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(kl);return u<t.near||u>t.far?null:{distance:u,point:kl.clone(),object:n}}function zl(n,e,t,i,r,s,o,a,l,u){n.getVertexPosition(a,Ul),n.getVertexPosition(l,Fl),n.getVertexPosition(u,Ol);const c=Y1(n,e,t,i,Ul,Fl,Ol,z0);if(c){const h=new z;Ri.getBarycoord(z0,Ul,Fl,Ol,h),r&&(c.uv=Ri.getInterpolatedAttribute(r,a,l,u,h,new me)),s&&(c.uv1=Ri.getInterpolatedAttribute(s,a,l,u,h,new me)),o&&(c.normal=Ri.getInterpolatedAttribute(o,a,l,u,h,new z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a,b:l,c:u,normal:new z,materialIndex:0};Ri.getNormal(Ul,Fl,Ol,d.normal),c.face=d,c.barycoord=h}return c}class Lx extends Sn{constructor(e=null,t=1,i=1,r,s,o,a,l,u=un,c=un,h,d){super(null,o,a,l,u,c,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class G0 extends wn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Gs=new St,H0=new St,Gl=[],V0=new jr,$1=new St,$o=new Mt,Ko=new nl;class K1 extends Mt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new G0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,$1)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new jr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gs),V0.copy(e.boundingBox).applyMatrix4(Gs),this.boundingBox.union(V0)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new nl),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gs),Ko.copy(e.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(Ko)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if($o.geometry=this.geometry,$o.material=this.material,$o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ko.copy(this.boundingSphere),Ko.applyMatrix4(i),e.ray.intersectsSphere(Ko)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Gs),H0.multiplyMatrices(i,Gs),$o.matrixWorld=H0,$o.raycast(e,Gl);for(let o=0,a=Gl.length;o<a;o++){const l=Gl[o];l.instanceId=s,l.object=this,t.push(l)}Gl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new G0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Lx(new Float32Array(r*this.count),r,this.count,Fp,Ci));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const os=new nl,J1=new me(.5,.5),Hl=new z;class Xa{constructor(e=new Cr,t=new Cr,i=new Cr,r=new Cr,s=new Cr,o=new Cr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Pi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],h=s[5],d=s[6],p=s[7],g=s[8],M=s[9],v=s[10],f=s[11],m=s[12],y=s[13],x=s[14],E=s[15];if(r[0].setComponents(u-o,p-c,f-g,E-m).normalize(),r[1].setComponents(u+o,p+c,f+g,E+m).normalize(),r[2].setComponents(u+a,p+h,f+M,E+y).normalize(),r[3].setComponents(u-a,p-h,f-M,E-y).normalize(),i)r[4].setComponents(l,d,v,x).normalize(),r[5].setComponents(u-l,p-d,f-v,E-x).normalize();else if(r[4].setComponents(u-l,p-d,f-v,E-x).normalize(),t===Pi)r[5].setComponents(u+l,p+d,f+v,E+x).normalize();else if(t===Wa)r[5].setComponents(l,d,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){os.center.set(0,0,0);const t=J1.distanceTo(e.center);return os.radius=.7071067811865476+t,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Hl.x=r.normal.x>0?e.max.x:e.min.x,Hl.y=r.normal.y>0?e.max.y:e.min.y,Hl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Hl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const W0=new St;class Wp{constructor(){this.coordinateSystem=Pi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];W0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Xa),i[r].setFromProjectionMatrix(W0,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Xa),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new Wp().copy(this)}}class Ix extends Sn{constructor(e=[],t=yo,i,r,s,o,a,l,u,c){super(e,t,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Z1 extends Sn{constructor(e,t,i,r,s,o,a,l,u){super(e,t,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class wo extends Sn{constructor(e,t,i=qi,r,s,o,a=un,l=un,u,c=Kr,h=1){if(c!==Kr&&c!==Or)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Nx extends wo{constructor(e,t=qi,i=yo,r,s,o=un,a=un,l,u=Kr){const c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,i,r,s,o,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Dx extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ct extends Wt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],h=[];let d=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(h,2));function g(M,v,f,m,y,x,E,w,_,S,N){const R=x/_,D=E/S,T=x/2,L=E/2,I=w/2,V=_+1,K=S+1;let H=0,W=0;const C=new z;for(let U=0;U<K;U++){const k=U*D-L;for(let j=0;j<V;j++){const ae=j*R-T;C[M]=ae*m,C[v]=k*y,C[f]=I,u.push(C.x,C.y,C.z),C[M]=0,C[v]=0,C[f]=w>0?1:-1,c.push(C.x,C.y,C.z),h.push(j/_),h.push(1-U/S),H+=1}}for(let U=0;U<S;U++)for(let k=0;k<_;k++){const j=d+k+V*U,ae=d+k+V*(U+1),X=d+(k+1)+V*(U+1),se=d+(k+1)+V*U;l.push(j,ae,se),l.push(ae,X,se),W+=6}a.addGroup(p,W,N),p+=W,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ct(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class xa extends Wt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],u=[],c=t/2,h=Math.PI/2*e,d=t,p=2*h+d,g=i*2+s,M=r+1,v=new z,f=new z;for(let m=0;m<=g;m++){let y=0,x=0,E=0,w=0;if(m<=i){const N=m/i,R=N*Math.PI/2;x=-c-e*Math.cos(R),E=e*Math.sin(R),w=-e*Math.cos(R),y=N*h}else if(m<=i+s){const N=(m-i)/s;x=-c+N*t,E=e,w=0,y=h+N*d}else{const N=(m-i-s)/i,R=N*Math.PI/2;x=c+e*Math.sin(R),E=e*Math.cos(R),w=e*Math.sin(R),y=h+d+N*h}const _=Math.max(0,Math.min(1,y/p));let S=0;m===0?S=.5/r:m===g&&(S=-.5/r);for(let N=0;N<=r;N++){const R=N/r,D=R*Math.PI*2,T=Math.sin(D),L=Math.cos(D);f.x=-E*L,f.y=x,f.z=E*T,a.push(f.x,f.y,f.z),v.set(-E*L,w,E*T),v.normalize(),l.push(v.x,v.y,v.z),u.push(R+S,_)}if(m>0){const N=(m-1)*M;for(let R=0;R<r;R++){const D=N+R,T=N+R+1,L=m*M+R,I=m*M+R+1;o.push(D,T,L),o.push(T,I,L)}}}this.setIndex(o),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xa(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ec extends Wt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],u=new z,c=new me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const p=i+h/t*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[d]/e+1)/2,c.y=(o[d+1]/e+1)/2,l.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(a,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ec(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class zt extends Wt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],h=[],d=[],p=[];let g=0;const M=[],v=i/2;let f=0;m(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new rt(h,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(p,2));function m(){const x=new z,E=new z;let w=0;const _=(t-e)/i;for(let S=0;S<=s;S++){const N=[],R=S/s,D=R*(t-e)+e;for(let T=0;T<=r;T++){const L=T/r,I=L*l+a,V=Math.sin(I),K=Math.cos(I);E.x=D*V,E.y=-R*i+v,E.z=D*K,h.push(E.x,E.y,E.z),x.set(V,_,K).normalize(),d.push(x.x,x.y,x.z),p.push(L,1-R),N.push(g++)}M.push(N)}for(let S=0;S<r;S++)for(let N=0;N<s;N++){const R=M[N][S],D=M[N+1][S],T=M[N+1][S+1],L=M[N][S+1];(e>0||N!==0)&&(c.push(R,D,L),w+=3),(t>0||N!==s-1)&&(c.push(D,T,L),w+=3)}u.addGroup(f,w,0),f+=w}function y(x){const E=g,w=new me,_=new z;let S=0;const N=x===!0?e:t,R=x===!0?1:-1;for(let T=1;T<=r;T++)h.push(0,v*R,0),d.push(0,R,0),p.push(.5,.5),g++;const D=g;for(let T=0;T<=r;T++){const I=T/r*l+a,V=Math.cos(I),K=Math.sin(I);_.x=N*K,_.y=v*R,_.z=N*V,h.push(_.x,_.y,_.z),d.push(0,R,0),w.x=V*.5+.5,w.y=K*.5*R+.5,p.push(w.x,w.y),g++}for(let T=0;T<r;T++){const L=E+T,I=D+T;x===!0?c.push(I,I+1,L):c.push(I+1,I,L),S+=3}u.addGroup(f,S,x===!0?1:2),f+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Xp extends Wt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),u(i),c(),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(s.slice(),3)),this.setAttribute("uv",new rt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(m){const y=new z,x=new z,E=new z;for(let w=0;w<t.length;w+=3)p(t[w+0],y),p(t[w+1],x),p(t[w+2],E),l(y,x,E,m)}function l(m,y,x,E){const w=E+1,_=[];for(let S=0;S<=w;S++){_[S]=[];const N=m.clone().lerp(x,S/w),R=y.clone().lerp(x,S/w),D=w-S;for(let T=0;T<=D;T++)T===0&&S===w?_[S][T]=N:_[S][T]=N.clone().lerp(R,T/D)}for(let S=0;S<w;S++)for(let N=0;N<2*(w-S)-1;N++){const R=Math.floor(N/2);N%2===0?(d(_[S][R+1]),d(_[S+1][R]),d(_[S][R])):(d(_[S][R+1]),d(_[S+1][R+1]),d(_[S+1][R]))}}function u(m){const y=new z;for(let x=0;x<s.length;x+=3)y.x=s[x+0],y.y=s[x+1],y.z=s[x+2],y.normalize().multiplyScalar(m),s[x+0]=y.x,s[x+1]=y.y,s[x+2]=y.z}function c(){const m=new z;for(let y=0;y<s.length;y+=3){m.x=s[y+0],m.y=s[y+1],m.z=s[y+2];const x=v(m)/2/Math.PI+.5,E=f(m)/Math.PI+.5;o.push(x,1-E)}g(),h()}function h(){for(let m=0;m<o.length;m+=6){const y=o[m+0],x=o[m+2],E=o[m+4],w=Math.max(y,x,E),_=Math.min(y,x,E);w>.9&&_<.1&&(y<.2&&(o[m+0]+=1),x<.2&&(o[m+2]+=1),E<.2&&(o[m+4]+=1))}}function d(m){s.push(m.x,m.y,m.z)}function p(m,y){const x=m*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function g(){const m=new z,y=new z,x=new z,E=new z,w=new me,_=new me,S=new me;for(let N=0,R=0;N<s.length;N+=9,R+=6){m.set(s[N+0],s[N+1],s[N+2]),y.set(s[N+3],s[N+4],s[N+5]),x.set(s[N+6],s[N+7],s[N+8]),w.set(o[R+0],o[R+1]),_.set(o[R+2],o[R+3]),S.set(o[R+4],o[R+5]),E.copy(m).add(y).add(x).divideScalar(3);const D=v(E);M(w,R+0,m,D),M(_,R+2,y,D),M(S,R+4,x,D)}}function M(m,y,x,E){E<0&&m.x===1&&(o[y]=m.x-1),x.x===0&&x.z===0&&(o[y]=E/2/Math.PI+.5)}function v(m){return Math.atan2(m.z,-m.x)}function f(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xp(e.vertices,e.indices,e.radius,e.detail)}}class Ki{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const c=i[r],d=i[r+1]-c,p=(o-c)/d;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new me:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new z,r=[],s=[],o=[],a=new z,l=new St;for(let p=0;p<=e;p++){const g=p/e;r[p]=this.getTangentAt(g,new z)}s[0]=new z,o[0]=new z;let u=Number.MAX_VALUE;const c=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);c<=u&&(u=c,i.set(1,0,0)),h<=u&&(u=h,i.set(0,1,0)),d<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ot(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(ot(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class qp extends Ki{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new me){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,p=u-this.aY;l=d*c-p*h+this.aX,u=d*h+p*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Q1 extends qp{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Yp(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,c,h){let d=(o-s)/u-(a-s)/(u+c)+(a-o)/c,p=(a-o)/c-(l-o)/(c+h)+(l-a)/h;d*=c,p*=c,r(o,a,d,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const X0=new z,q0=new z,bf=new Yp,Rf=new Yp,Cf=new Yp;class j1 extends Ki{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new z){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,c;this.closed||a>0?u=r[(a-1)%s]:(q0.subVectors(r[0],r[1]).add(r[0]),u=q0);const h=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?c=r[(a+2)%s]:(X0.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=X0),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(u.distanceToSquared(h),p),M=Math.pow(h.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(c),p);M<1e-4&&(M=1),g<1e-4&&(g=M),v<1e-4&&(v=M),bf.initNonuniformCatmullRom(u.x,h.x,d.x,c.x,g,M,v),Rf.initNonuniformCatmullRom(u.y,h.y,d.y,c.y,g,M,v),Cf.initNonuniformCatmullRom(u.z,h.z,d.z,c.z,g,M,v)}else this.curveType==="catmullrom"&&(bf.initCatmullRom(u.x,h.x,d.x,c.x,this.tension),Rf.initCatmullRom(u.y,h.y,d.y,c.y,this.tension),Cf.initCatmullRom(u.z,h.z,d.z,c.z,this.tension));return i.set(bf.calc(l),Rf.calc(l),Cf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Y0(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function ew(n,e){const t=1-n;return t*t*e}function tw(n,e){return 2*(1-n)*n*e}function nw(n,e){return n*n*e}function ya(n,e,t,i){return ew(n,e)+tw(n,t)+nw(n,i)}function iw(n,e){const t=1-n;return t*t*t*e}function rw(n,e){const t=1-n;return 3*t*t*n*e}function sw(n,e){return 3*(1-n)*n*n*e}function ow(n,e){return n*n*n*e}function Ma(n,e,t,i,r){return iw(n,e)+rw(n,t)+sw(n,i)+ow(n,r)}class Ux extends Ki{constructor(e=new me,t=new me,i=new me,r=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new me){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ma(e,r.x,s.x,o.x,a.x),Ma(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class aw extends Ki{constructor(e=new z,t=new z,i=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new z){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ma(e,r.x,s.x,o.x,a.x),Ma(e,r.y,s.y,o.y,a.y),Ma(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Fx extends Ki{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lw extends Ki{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ox extends Ki{constructor(e=new me,t=new me,i=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new me){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(ya(e,r.x,s.x,o.x),ya(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class uw extends Ki{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(ya(e,r.x,s.x,o.x),ya(e,r.y,s.y,o.y),ya(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Bx extends Ki{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],c=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(Y0(a,l.x,u.x,c.x,h.x),Y0(a,l.y,u.y,c.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new me().fromArray(r))}return this}}var Sd=Object.freeze({__proto__:null,ArcCurve:Q1,CatmullRomCurve3:j1,CubicBezierCurve:Ux,CubicBezierCurve3:aw,EllipseCurve:qp,LineCurve:Fx,LineCurve3:lw,QuadraticBezierCurve:Ox,QuadraticBezierCurve3:uw,SplineCurve:Bx});class cw extends Ki{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sd[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){const c=l[u];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Sd[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class nc extends cw{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Fx(this.currentPoint.clone(),new me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new Ox(this.currentPoint.clone(),new me(e,t),new me(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new Ux(this.currentPoint.clone(),new me(e,t),new me(i,r),new me(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Bx(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const u=new qp(e,t,i,r,s,o,a,l);if(this.curves.length>0){const h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class il extends nc{constructor(e){super(e),this.uuid=Lo(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new nc().fromJSON(r))}return this}}function fw(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=kx(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(i&&(s=gw(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let c=a,h=l;for(let d=t;d<r;d+=t){const p=n[d],g=n[d+1];p<a&&(a=p),g<l&&(l=g),p>c&&(c=p),g>h&&(h=g)}u=Math.max(c-a,h-l),u=u!==0?32767/u:0}return qa(s,o,t,a,l,u,0),o}function kx(n,e,t,i,r){let s;if(r===bw(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=$0(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=$0(o/i|0,n[o],n[o+1],s);return s&&Eo(s,s.next)&&($a(s),s=s.next),s}function Ts(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Eo(t,t.next)||Ot(t.prev,t,t.next)===0)){if($a(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function qa(n,e,t,i,r,s,o){if(!n)return;!o&&s&&Mw(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,u=n.next;if(s?dw(n,i,r,s):hw(n)){e.push(l.i,n.i,u.i),$a(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=pw(Ts(n),e),qa(n,e,t,i,r,s,2)):o===2&&mw(n,e,t,i,r,s):qa(Ts(n),e,t,i,r,s,1);break}}}function hw(n){const e=n.prev,t=n,i=n.next;if(Ot(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,u=i.y,c=Math.min(r,s,o),h=Math.min(a,l,u),d=Math.max(r,s,o),p=Math.max(a,l,u);let g=i.next;for(;g!==e;){if(g.x>=c&&g.x<=d&&g.y>=h&&g.y<=p&&sa(r,a,s,l,o,u,g.x,g.y)&&Ot(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function dw(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Ot(r,s,o)>=0)return!1;const a=r.x,l=s.x,u=o.x,c=r.y,h=s.y,d=o.y,p=Math.min(a,l,u),g=Math.min(c,h,d),M=Math.max(a,l,u),v=Math.max(c,h,d),f=wd(p,g,e,t,i),m=wd(M,v,e,t,i);let y=n.prevZ,x=n.nextZ;for(;y&&y.z>=f&&x&&x.z<=m;){if(y.x>=p&&y.x<=M&&y.y>=g&&y.y<=v&&y!==r&&y!==o&&sa(a,c,l,h,u,d,y.x,y.y)&&Ot(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=p&&x.x<=M&&x.y>=g&&x.y<=v&&x!==r&&x!==o&&sa(a,c,l,h,u,d,x.x,x.y)&&Ot(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=f;){if(y.x>=p&&y.x<=M&&y.y>=g&&y.y<=v&&y!==r&&y!==o&&sa(a,c,l,h,u,d,y.x,y.y)&&Ot(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=m;){if(x.x>=p&&x.x<=M&&x.y>=g&&x.y<=v&&x!==r&&x!==o&&sa(a,c,l,h,u,d,x.x,x.y)&&Ot(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function pw(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Eo(i,r)&&Gx(i,t,t.next,r)&&Ya(i,r)&&Ya(r,i)&&(e.push(i.i,t.i,r.i),$a(t),$a(t.next),t=n=r),t=t.next}while(t!==n);return Ts(t)}function mw(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ew(o,a)){let l=Hx(o,a);o=Ts(o,o.next),l=Ts(l,l.next),qa(o,e,t,i,r,s,0),qa(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function gw(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,u=kx(n,a,l,i,!1);u===u.next&&(u.steiner=!0),r.push(ww(u))}r.sort(vw);for(let s=0;s<r.length;s++)t=_w(r[s],t);return t}function vw(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function _w(n,e){const t=xw(n,e);if(!t)return e;const i=Hx(t,n);return Ts(i,i.next),Ts(t,t.next)}function xw(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Eo(n,t))return t;do{if(Eo(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,u=o.y;let c=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&zx(r<u?i:s,r,l,u,r<u?s:i,r,t.x,t.y)){const h=Math.abs(r-t.y)/(i-t.x);Ya(t,n)&&(h<c||h===c&&(t.x>o.x||t.x===o.x&&yw(o,t)))&&(o=t,c=h)}t=t.next}while(t!==a);return o}function yw(n,e){return Ot(n.prev,n,e.prev)<0&&Ot(e.next,n,n.next)<0}function Mw(n,e,t,i){let r=n;do r.z===0&&(r.z=wd(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Sw(r)}function Sw(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function wd(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function ww(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function zx(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function sa(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&zx(n,e,t,i,r,s,o,a)}function Ew(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Tw(n,e)&&(Ya(n,e)&&Ya(e,n)&&Aw(n,e)&&(Ot(n.prev,n,e.prev)||Ot(n,e.prev,e))||Eo(n,e)&&Ot(n.prev,n,n.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Eo(n,e){return n.x===e.x&&n.y===e.y}function Gx(n,e,t,i){const r=Wl(Ot(n,e,t)),s=Wl(Ot(n,e,i)),o=Wl(Ot(t,i,n)),a=Wl(Ot(t,i,e));return!!(r!==s&&o!==a||r===0&&Vl(n,t,e)||s===0&&Vl(n,i,e)||o===0&&Vl(t,n,i)||a===0&&Vl(t,e,i))}function Vl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Wl(n){return n>0?1:n<0?-1:0}function Tw(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Gx(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ya(n,e){return Ot(n.prev,n,n.next)<0?Ot(n,e,n.next)>=0&&Ot(n,n.prev,e)>=0:Ot(n,e,n.prev)<0||Ot(n,n.next,e)<0}function Aw(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Hx(n,e){const t=Ed(n.i,n.x,n.y),i=Ed(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function $0(n,e,t,i){const r=Ed(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function $a(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ed(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bw(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class Rw{static triangulate(e,t,i=2){return fw(e,t,i)}}class cr{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return cr.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];K0(e),J0(i,e);let o=e.length;t.forEach(K0);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,J0(i,t[l]);const a=Rw.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function K0(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function J0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Tc extends Wt{constructor(e=new il([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];o(u)}this.setAttribute("position",new rt(r,3)),this.setAttribute("uv",new rt(s,2)),this.computeVertexNormals();function o(a){const l=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const f=t.extrudePath,m=t.UVGenerator!==void 0?t.UVGenerator:Cw;let y,x=!1,E,w,_,S;if(f){y=f.getSpacedPoints(c),x=!0,d=!1;const ne=f.isCatmullRomCurve3?f.closed:!1;E=f.computeFrenetFrames(c,ne),w=new z,_=new z,S=new z}d||(v=0,p=0,g=0,M=0);const N=a.extractPoints(u);let R=N.shape;const D=N.holes;if(!cr.isClockWise(R)){R=R.reverse();for(let ne=0,pe=D.length;ne<pe;ne++){const _e=D[ne];cr.isClockWise(_e)&&(D[ne]=_e.reverse())}}function L(ne){const _e=10000000000000001e-36;let he=ne[0];for(let Re=1;Re<=ne.length;Re++){const Je=Re%ne.length,Q=ne[Je],Ae=Q.x-he.x,ce=Q.y-he.y,Le=Ae*Ae+ce*ce,F=Math.max(Math.abs(Q.x),Math.abs(Q.y),Math.abs(he.x),Math.abs(he.y)),Ue=_e*F*F;if(Le<=Ue){ne.splice(Je,1),Re--;continue}he=Q}}L(R),D.forEach(L);const I=D.length,V=R;for(let ne=0;ne<I;ne++){const pe=D[ne];R=R.concat(pe)}function K(ne,pe,_e){return pe||gt("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(pe,_e)}const H=R.length;function W(ne,pe,_e){let he,Re,Je;const Q=ne.x-pe.x,Ae=ne.y-pe.y,ce=_e.x-ne.x,Le=_e.y-ne.y,F=Q*Q+Ae*Ae,Ue=Q*Le-Ae*ce;if(Math.abs(Ue)>Number.EPSILON){const ze=Math.sqrt(F),Qe=Math.sqrt(ce*ce+Le*Le),Me=pe.x-Ae/ze,dt=pe.y+Q/ze,Oe=_e.x-Le/Qe,Ke=_e.y+ce/Qe,P=((Oe-Me)*Le-(Ke-dt)*ce)/(Q*Le-Ae*ce);he=Me+Q*P-ne.x,Re=dt+Ae*P-ne.y;const A=he*he+Re*Re;if(A<=2)return new me(he,Re);Je=Math.sqrt(A/2)}else{let ze=!1;Q>Number.EPSILON?ce>Number.EPSILON&&(ze=!0):Q<-Number.EPSILON?ce<-Number.EPSILON&&(ze=!0):Math.sign(Ae)===Math.sign(Le)&&(ze=!0),ze?(he=-Ae,Re=Q,Je=Math.sqrt(F)):(he=Q,Re=Ae,Je=Math.sqrt(F/2))}return new me(he/Je,Re/Je)}const C=[];for(let ne=0,pe=V.length,_e=pe-1,he=ne+1;ne<pe;ne++,_e++,he++)_e===pe&&(_e=0),he===pe&&(he=0),C[ne]=W(V[ne],V[_e],V[he]);const U=[];let k,j=C.concat();for(let ne=0,pe=I;ne<pe;ne++){const _e=D[ne];k=[];for(let he=0,Re=_e.length,Je=Re-1,Q=he+1;he<Re;he++,Je++,Q++)Je===Re&&(Je=0),Q===Re&&(Q=0),k[he]=W(_e[he],_e[Je],_e[Q]);U.push(k),j=j.concat(k)}let ae;if(v===0)ae=cr.triangulateShape(V,D);else{const ne=[],pe=[];for(let _e=0;_e<v;_e++){const he=_e/v,Re=p*Math.cos(he*Math.PI/2),Je=g*Math.sin(he*Math.PI/2)+M;for(let Q=0,Ae=V.length;Q<Ae;Q++){const ce=K(V[Q],C[Q],Je);Ge(ce.x,ce.y,-Re),he===0&&ne.push(ce)}for(let Q=0,Ae=I;Q<Ae;Q++){const ce=D[Q];k=U[Q];const Le=[];for(let F=0,Ue=ce.length;F<Ue;F++){const ze=K(ce[F],k[F],Je);Ge(ze.x,ze.y,-Re),he===0&&Le.push(ze)}he===0&&pe.push(Le)}}ae=cr.triangulateShape(ne,pe)}const X=ae.length,se=g+M;for(let ne=0;ne<H;ne++){const pe=d?K(R[ne],j[ne],se):R[ne];x?(_.copy(E.normals[0]).multiplyScalar(pe.x),w.copy(E.binormals[0]).multiplyScalar(pe.y),S.copy(y[0]).add(_).add(w),Ge(S.x,S.y,S.z)):Ge(pe.x,pe.y,0)}for(let ne=1;ne<=c;ne++)for(let pe=0;pe<H;pe++){const _e=d?K(R[pe],j[pe],se):R[pe];x?(_.copy(E.normals[ne]).multiplyScalar(_e.x),w.copy(E.binormals[ne]).multiplyScalar(_e.y),S.copy(y[ne]).add(_).add(w),Ge(S.x,S.y,S.z)):Ge(_e.x,_e.y,h/c*ne)}for(let ne=v-1;ne>=0;ne--){const pe=ne/v,_e=p*Math.cos(pe*Math.PI/2),he=g*Math.sin(pe*Math.PI/2)+M;for(let Re=0,Je=V.length;Re<Je;Re++){const Q=K(V[Re],C[Re],he);Ge(Q.x,Q.y,h+_e)}for(let Re=0,Je=D.length;Re<Je;Re++){const Q=D[Re];k=U[Re];for(let Ae=0,ce=Q.length;Ae<ce;Ae++){const Le=K(Q[Ae],k[Ae],he);x?Ge(Le.x,Le.y+y[c-1].y,y[c-1].x+_e):Ge(Le.x,Le.y,h+_e)}}}ge(),ve();function ge(){const ne=r.length/3;if(d){let pe=0,_e=H*pe;for(let he=0;he<X;he++){const Re=ae[he];ft(Re[2]+_e,Re[1]+_e,Re[0]+_e)}pe=c+v*2,_e=H*pe;for(let he=0;he<X;he++){const Re=ae[he];ft(Re[0]+_e,Re[1]+_e,Re[2]+_e)}}else{for(let pe=0;pe<X;pe++){const _e=ae[pe];ft(_e[2],_e[1],_e[0])}for(let pe=0;pe<X;pe++){const _e=ae[pe];ft(_e[0]+H*c,_e[1]+H*c,_e[2]+H*c)}}i.addGroup(ne,r.length/3-ne,0)}function ve(){const ne=r.length/3;let pe=0;xe(V,pe),pe+=V.length;for(let _e=0,he=D.length;_e<he;_e++){const Re=D[_e];xe(Re,pe),pe+=Re.length}i.addGroup(ne,r.length/3-ne,1)}function xe(ne,pe){let _e=ne.length;for(;--_e>=0;){const he=_e;let Re=_e-1;Re<0&&(Re=ne.length-1);for(let Je=0,Q=c+v*2;Je<Q;Je++){const Ae=H*Je,ce=H*(Je+1),Le=pe+he+Ae,F=pe+Re+Ae,Ue=pe+Re+ce,ze=pe+he+ce;de(Le,F,Ue,ze)}}}function Ge(ne,pe,_e){l.push(ne),l.push(pe),l.push(_e)}function ft(ne,pe,_e){De(ne),De(pe),De(_e);const he=r.length/3,Re=m.generateTopUV(i,r,he-3,he-2,he-1);Ye(Re[0]),Ye(Re[1]),Ye(Re[2])}function de(ne,pe,_e,he){De(ne),De(pe),De(he),De(pe),De(_e),De(he);const Re=r.length/3,Je=m.generateSideWallUV(i,r,Re-6,Re-3,Re-2,Re-1);Ye(Je[0]),Ye(Je[1]),Ye(Je[3]),Ye(Je[1]),Ye(Je[2]),Ye(Je[3])}function De(ne){r.push(l[ne*3+0]),r.push(l[ne*3+1]),r.push(l[ne*3+2])}function Ye(ne){s.push(ne.x),s.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Pw(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Sd[r.type]().fromJSON(r)),new Tc(i,e.options)}}const Cw={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],u=e[r*3],c=e[r*3+1];return[new me(s,o),new me(a,l),new me(u,c)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],u=e[i*3],c=e[i*3+1],h=e[i*3+2],d=e[r*3],p=e[r*3+1],g=e[r*3+2],M=e[s*3],v=e[s*3+1],f=e[s*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new me(o,1-l),new me(u,1-h),new me(d,1-g),new me(M,1-f)]:[new me(a,1-l),new me(c,1-h),new me(p,1-g),new me(v,1-f)]}};function Pw(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class $p extends Xp{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new $p(e.radius,e.detail)}}class Kp extends Wt{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=ot(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],u=[],c=1/t,h=new z,d=new me,p=new z,g=new z,M=new z;let v=0,f=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:v=e[m+1].x-e[m].x,f=e[m+1].y-e[m].y,p.x=f*1,p.y=-v,p.z=f*0,M.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:v=e[m+1].x-e[m].x,f=e[m+1].y-e[m].y,p.x=f*1,p.y=-v,p.z=f*0,g.copy(p),p.x+=M.x,p.y+=M.y,p.z+=M.z,p.normalize(),l.push(p.x,p.y,p.z),M.copy(g)}for(let m=0;m<=t;m++){const y=i+m*c*r,x=Math.sin(y),E=Math.cos(y);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*x,h.y=e[w].y,h.z=e[w].x*E,o.push(h.x,h.y,h.z),d.x=m/t,d.y=w/(e.length-1),a.push(d.x,d.y);const _=l[3*w+0]*x,S=l[3*w+1],N=l[3*w+0]*E;u.push(_,S,N)}}for(let m=0;m<t;m++)for(let y=0;y<e.length-1;y++){const x=y+m*e.length,E=x,w=x+e.length,_=x+e.length+1,S=x+1;s.push(E,w,S),s.push(_,S,w)}this.setIndex(s),this.setAttribute("position",new rt(o,3)),this.setAttribute("uv",new rt(a,2)),this.setAttribute("normal",new rt(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kp(e.points,e.segments,e.phiStart,e.phiLength)}}class pr extends Wt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,h=e/a,d=t/l,p=[],g=[],M=[],v=[];for(let f=0;f<c;f++){const m=f*d-o;for(let y=0;y<u;y++){const x=y*h-s;g.push(x,-m,0),M.push(0,0,1),v.push(y/a),v.push(1-f/l)}}for(let f=0;f<l;f++)for(let m=0;m<a;m++){const y=m+u*f,x=m+u*(f+1),E=m+1+u*(f+1),w=m+1+u*f;p.push(y,x,w),p.push(x,E,w)}this.setIndex(p),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(M,3)),this.setAttribute("uv",new rt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pr(e.width,e.height,e.widthSegments,e.heightSegments)}}class Br extends Wt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],u=[],c=[];let h=e;const d=(t-e)/r,p=new z,g=new me;for(let M=0;M<=r;M++){for(let v=0;v<=i;v++){const f=s+v/i*o;p.x=h*Math.cos(f),p.y=h*Math.sin(f),l.push(p.x,p.y,p.z),u.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,c.push(g.x,g.y)}h+=d}for(let M=0;M<r;M++){const v=M*(i+1);for(let f=0;f<i;f++){const m=f+v,y=m,x=m+i+1,E=m+i+2,w=m+1;a.push(y,x,w),a.push(x,E,w)}}this.setIndex(a),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Br(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class To extends Wt{constructor(e=new il([new me(0,.5),new me(-.5,-.5),new me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)u(e);else for(let c=0;c<e.length;c++)u(e[c]),this.addGroup(a,l,c),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(s,3)),this.setAttribute("uv",new rt(o,2));function u(c){const h=r.length/3,d=c.extractPoints(t);let p=d.shape;const g=d.holes;cr.isClockWise(p)===!1&&(p=p.reverse());for(let v=0,f=g.length;v<f;v++){const m=g[v];cr.isClockWise(m)===!0&&(g[v]=m.reverse())}const M=cr.triangulateShape(p,g);for(let v=0,f=g.length;v<f;v++){const m=g[v];p=p.concat(m)}for(let v=0,f=p.length;v<f;v++){const m=p[v];r.push(m.x,m.y,0),s.push(0,0,1),o.push(m.x,m.y)}for(let v=0,f=M.length;v<f;v++){const m=M[v],y=m[0]+h,x=m[1]+h,E=m[2]+h;i.push(y,x,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Lw(t,e)}static fromJSON(e,t){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];i.push(o)}return new To(i,e.curveSegments)}}function Lw(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}class Nr extends Wt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],h=new z,d=new z,p=[],g=[],M=[],v=[];for(let f=0;f<=i;f++){const m=[],y=f/i,x=o+y*a,E=e*Math.cos(x),w=Math.sqrt(e*e-E*E);let _=0;f===0&&o===0?_=.5/t:f===i&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){const N=S/t,R=r+N*s;h.x=-w*Math.cos(R),h.y=E,h.z=w*Math.sin(R),g.push(h.x,h.y,h.z),d.copy(h).normalize(),M.push(d.x,d.y,d.z),v.push(N+_,1-y),m.push(u++)}c.push(m)}for(let f=0;f<i;f++)for(let m=0;m<t;m++){const y=c[f][m+1],x=c[f][m],E=c[f+1][m],w=c[f+1][m+1];(f!==0||o>0)&&p.push(y,x,w),(f!==i-1||l<Math.PI)&&p.push(x,E,w)}this.setIndex(p),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(M,3)),this.setAttribute("uv",new rt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class xn extends Wt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],h=[],d=new z,p=new z,g=new z;for(let M=0;M<=i;M++){const v=o+M/i*a;for(let f=0;f<=r;f++){const m=f/r*s;p.x=(e+t*Math.cos(v))*Math.cos(m),p.y=(e+t*Math.cos(v))*Math.sin(m),p.z=t*Math.sin(v),u.push(p.x,p.y,p.z),d.x=e*Math.cos(m),d.y=e*Math.sin(m),g.subVectors(p,d).normalize(),c.push(g.x,g.y,g.z),h.push(f/r),h.push(M/i)}}for(let M=1;M<=i;M++)for(let v=1;v<=r;v++){const f=(r+1)*M+v-1,m=(r+1)*(M-1)+v-1,y=(r+1)*(M-1)+v,x=(r+1)*M+v;l.push(f,m,x),l.push(m,y,x)}this.setIndex(l),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Ao(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Z0(r))r.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Z0(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Rn(n){const e={};for(let t=0;t<n.length;t++){const i=Ao(n[t]);for(const r in i)e[r]=i[r]}return e}function Z0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Iw(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Vx(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const Ka={clone:Ao,merge:Rn};var Nw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ln extends es{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nw,this.fragmentShader=Dw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ao(e.uniforms),this.uniformsGroups=Iw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ze().setHex(r.value);break;case"v2":this.uniforms[i].value=new me().fromArray(r.value);break;case"v3":this.uniforms[i].value=new z().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ft().fromArray(r.value);break;case"m3":this.uniforms[i].value=new et().fromArray(r.value);break;case"m4":this.uniforms[i].value=new St().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Wx extends Ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class zn extends es{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=So,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Uw extends es{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ze(16777215),this.specular=new Ze(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=So,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=Sc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Q0 extends es{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ze(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=So,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Fw extends es{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=So,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=Sc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ow extends es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=c1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Bw extends es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class rl extends Ht{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Xx extends rl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Pf=new St,j0=new z,eg=new z;class Jp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xa,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;j0.setFromMatrixPosition(e.matrixWorld),t.position.copy(j0),eg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(eg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Pf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Pf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===Wa||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(Pf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Xl=new z,ql=new Io,Fi=new z;class qx extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Xl,ql,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xl,ql,Fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Xl,ql,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xl,ql,Fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ar=new z,tg=new me,ng=new me;class Pn extends qx{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=tc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(sf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tc*2*Math.atan(Math.tan(sf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z),Ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z)}getViewSize(e,t){return this.getViewBounds(e,tg,ng),t.subVectors(ng,tg)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(sf*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class kw extends Jp{constructor(){super(new Pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=tc*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class zw extends rl{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new kw}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Gw extends Jp{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0}}class Td extends rl{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Gw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Zp extends qx{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Hw extends Jp{constructor(){super(new Zp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ad extends rl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new Hw}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Hs=-90,Vs=1;class bd extends Ht{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Pn(Hs,Vs,e,t);r.layers=this.layers,this.add(r);const s=new Pn(Hs,Vs,e,t);s.layers=this.layers,this.add(s);const o=new Pn(Hs,Vs,e,t);o.layers=this.layers,this.add(o);const a=new Pn(Hs,Vs,e,t);a.layers=this.layers,this.add(a);const l=new Pn(Hs,Vs,e,t);l.layers=this.layers,this.add(l);const u=new Pn(Hs,Vs,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Wa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Vw extends Pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Ww{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Xw.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Xw(){this._document.hidden===!1&&this.reset()}function ig(n,e,t,i){const r=qw(i);switch(t){case yx:return n*e;case Fp:return n*e/r.components*r.byteLength;case Op:return n*e/r.components*r.byteLength;case Es:return n*e*2/r.components*r.byteLength;case Bp:return n*e*2/r.components*r.byteLength;case Mx:return n*e*3/r.components*r.byteLength;case Hi:return n*e*4/r.components*r.byteLength;case kp:return n*e*4/r.components*r.byteLength;case _u:case xu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case yu:case Mu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yh:case Kh:return Math.max(n,16)*Math.max(e,8)/4;case qh:case $h:return Math.max(n,8)*Math.max(e,8)/2;case Jh:case Zh:case jh:case ed:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qh:case Ku:case td:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case id:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case rd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case sd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case od:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ad:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ld:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ud:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case cd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case fd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case hd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case dd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case pd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case md:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case gd:case vd:case _d:return Math.ceil(n/4)*Math.ceil(e/4)*16;case xd:case yd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ju:case Md:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qw(n){switch(n){case ni:case gx:return{byteLength:1,components:1};case Va:case vx:case Dn:return{byteLength:2,components:1};case Dp:case Up:return{byteLength:2,components:4};case qi:case Np:case Ci:return{byteLength:4,components:1};case _x:case xx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ap}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ap);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Yx(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Yw(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,c),a.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const c=l.array,h=l.updateRanges;if(n.bindBuffer(u,a),h.length===0)n.bufferSubData(u,0,c);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){const g=h[d],M=h[p];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++d,h[d]=M)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){const M=h[p];n.bufferSubData(u,M.start*c.BYTES_PER_ELEMENT,c,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var $w=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kw=`#ifdef USE_ALPHAHASH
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
#endif`,Jw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eE=`#ifdef USE_AOMAP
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
#endif`,tE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nE=`#ifdef USE_BATCHING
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
#endif`,iE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,oE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,aE=`#ifdef USE_IRIDESCENCE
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
#endif`,lE=`#ifdef USE_BUMPMAP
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
#endif`,uE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vE=`#define PI 3.141592653589793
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
} // validated`,_E=`vec3 transformedNormal = objectNormal;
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
#endif`,xE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ME=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,SE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wE="gl_FragColor = linearToOutputTexel( gl_FragColor );",EE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,TE=`#ifdef USE_ENVMAP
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
#endif`,AE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bE=`#ifdef USE_ENVMAP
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
#endif`,RE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,CE=`#ifdef USE_ENVMAP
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
#endif`,PE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,LE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,IE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,NE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,DE=`#ifdef USE_GRADIENTMAP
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
}`,UE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,FE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,OE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,BE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kE=`#ifdef USE_ENVMAP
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
#endif`,zE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,GE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,HE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,VE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,WE=`PhysicalMaterial material;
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
#endif`,XE=`uniform sampler2D dfgLUT;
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
}`,qE=`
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
#endif`,YE=`#if defined( RE_IndirectDiffuse )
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
#endif`,$E=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,KE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,JE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ZE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,QE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,iT=`#if defined( USE_POINTS_UV )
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
#endif`,rT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,aT=`#if defined( USE_MORPHCOLORS )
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
#endif`,lT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uT=`#ifdef USE_MORPHTARGETS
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
#endif`,cT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gT=`#ifdef USE_NORMALMAP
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
#endif`,vT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_T=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,MT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ST=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ET=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,TT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,AT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,RT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,CT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,PT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,LT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,IT=`float getShadowMask() {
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
}`,NT=`#ifdef USE_SKINNING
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
#endif`,UT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,FT=`#ifdef USE_SKINNING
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
#endif`,OT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,BT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kT=`#if defined( TONE_MAPPING )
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,GT=`#ifdef USE_TRANSMISSION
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
#endif`,HT=`#ifdef USE_TRANSMISSION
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
#endif`,VT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const YT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$T=`uniform sampler2D t2D;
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
}`,KT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JT=`uniform float backgroundBlurriness;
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
}`,ZT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,QT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jT=`#include <common>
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
}`,eA=`#if DEPTH_PACKING == 3200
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
}`,tA=`#define DISTANCE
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
}`,nA=`#define DISTANCE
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
}`,iA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sA=`uniform float scale;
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
}`,oA=`uniform vec3 diffuse;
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
}`,aA=`#include <common>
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
}`,lA=`uniform vec3 diffuse;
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
}`,uA=`#define LAMBERT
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
}`,cA=`#define LAMBERT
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
}`,fA=`#define MATCAP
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
}`,hA=`#define MATCAP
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
}`,dA=`#define NORMAL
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
}`,pA=`#define NORMAL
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
}`,mA=`#define PHONG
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
}`,gA=`#define PHONG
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
}`,vA=`#define STANDARD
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
}`,_A=`#define STANDARD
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
}`,xA=`#define TOON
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
}`,yA=`#define TOON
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
}`,MA=`uniform float size;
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
}`,SA=`uniform vec3 diffuse;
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
}`,wA=`#include <common>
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
}`,EA=`uniform vec3 color;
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
}`,TA=`uniform float rotation;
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
}`,AA=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:$w,alphahash_pars_fragment:Kw,alphamap_fragment:Jw,alphamap_pars_fragment:Zw,alphatest_fragment:Qw,alphatest_pars_fragment:jw,aomap_fragment:eE,aomap_pars_fragment:tE,batching_pars_vertex:nE,batching_vertex:iE,begin_vertex:rE,beginnormal_vertex:sE,bsdfs:oE,iridescence_fragment:aE,bumpmap_pars_fragment:lE,clipping_planes_fragment:uE,clipping_planes_pars_fragment:cE,clipping_planes_pars_vertex:fE,clipping_planes_vertex:hE,color_fragment:dE,color_pars_fragment:pE,color_pars_vertex:mE,color_vertex:gE,common:vE,defaultnormal_vertex:_E,displacementmap_pars_vertex:xE,displacementmap_vertex:yE,emissivemap_fragment:ME,emissivemap_pars_fragment:SE,colorspace_fragment:wE,colorspace_pars_fragment:EE,envmap_fragment:TE,envmap_common_pars_fragment:AE,envmap_pars_fragment:bE,envmap_pars_vertex:RE,envmap_physical_pars_fragment:kE,envmap_vertex:CE,fog_vertex:PE,fog_pars_vertex:LE,fog_fragment:IE,fog_pars_fragment:NE,gradientmap_pars_fragment:DE,lightmap_pars_fragment:UE,lights_lambert_fragment:FE,lights_lambert_pars_fragment:OE,lights_pars_begin:BE,lights_toon_fragment:zE,lights_toon_pars_fragment:GE,lights_phong_fragment:HE,lights_phong_pars_fragment:VE,lights_physical_fragment:WE,lights_physical_pars_fragment:XE,lights_fragment_begin:qE,lights_fragment_maps:YE,lights_fragment_end:$E,lightprobes_pars_fragment:KE,logdepthbuf_fragment:JE,logdepthbuf_pars_fragment:ZE,logdepthbuf_pars_vertex:QE,logdepthbuf_vertex:jE,map_fragment:eT,map_pars_fragment:tT,map_particle_fragment:nT,map_particle_pars_fragment:iT,metalnessmap_fragment:rT,metalnessmap_pars_fragment:sT,morphinstance_vertex:oT,morphcolor_vertex:aT,morphnormal_vertex:lT,morphtarget_pars_vertex:uT,morphtarget_vertex:cT,normal_fragment_begin:fT,normal_fragment_maps:hT,normal_pars_fragment:dT,normal_pars_vertex:pT,normal_vertex:mT,normalmap_pars_fragment:gT,clearcoat_normal_fragment_begin:vT,clearcoat_normal_fragment_maps:_T,clearcoat_pars_fragment:xT,iridescence_pars_fragment:yT,opaque_fragment:MT,packing:ST,premultiplied_alpha_fragment:wT,project_vertex:ET,dithering_fragment:TT,dithering_pars_fragment:AT,roughnessmap_fragment:bT,roughnessmap_pars_fragment:RT,shadowmap_pars_fragment:CT,shadowmap_pars_vertex:PT,shadowmap_vertex:LT,shadowmask_pars_fragment:IT,skinbase_vertex:NT,skinning_pars_vertex:DT,skinning_vertex:UT,skinnormal_vertex:FT,specularmap_fragment:OT,specularmap_pars_fragment:BT,tonemapping_fragment:kT,tonemapping_pars_fragment:zT,transmission_fragment:GT,transmission_pars_fragment:HT,uv_pars_fragment:VT,uv_pars_vertex:WT,uv_vertex:XT,worldpos_vertex:qT,background_vert:YT,background_frag:$T,backgroundCube_vert:KT,backgroundCube_frag:JT,cube_vert:ZT,cube_frag:QT,depth_vert:jT,depth_frag:eA,distance_vert:tA,distance_frag:nA,equirect_vert:iA,equirect_frag:rA,linedashed_vert:sA,linedashed_frag:oA,meshbasic_vert:aA,meshbasic_frag:lA,meshlambert_vert:uA,meshlambert_frag:cA,meshmatcap_vert:fA,meshmatcap_frag:hA,meshnormal_vert:dA,meshnormal_frag:pA,meshphong_vert:mA,meshphong_frag:gA,meshphysical_vert:vA,meshphysical_frag:_A,meshtoon_vert:xA,meshtoon_frag:yA,points_vert:MA,points_frag:SA,shadow_vert:wA,shadow_frag:EA,sprite_vert:TA,sprite_frag:AA},Be={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},zi={basic:{uniforms:Rn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Rn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Rn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Rn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Rn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Ze(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Rn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Rn([Be.points,Be.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Rn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Rn([Be.common,Be.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Rn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Rn([Be.sprite,Be.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:Rn([Be.common,Be.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:Rn([Be.lights,Be.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};zi.physical={uniforms:Rn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};const Yl={r:0,b:0,g:0},bA=new St,$x=new et;$x.set(-1,0,0,0,1,0,0,0,1);function RA(n,e,t,i,r,s){const o=new Ze(0);let a=r===!0?0:1,l,u,c=null,h=0,d=null;function p(m){let y=m.isScene===!0?m.background:null;if(y&&y.isTexture){const x=m.backgroundBlurriness>0;y=e.get(y,x)}return y}function g(m){let y=!1;const x=p(m);x===null?v(o,a):x&&x.isColor&&(v(x,1),y=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(m,y){const x=p(y);x&&x.isCubeTexture?(u===void 0&&(u=new Mt(new Ct(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:Ao(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=x,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(bA.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply($x),u.material.toneMapped=ct.getTransfer(x.colorSpace)!==_t,(c!==x||h!==x.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,c=x,h=x.version,d=n.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Mt(new pr(2,2),new Ln({name:"BackgroundMaterial",uniforms:Ao(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ct.getTransfer(x.colorSpace)!==_t,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(c!==x||h!==x.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,c=x,h=x.version,d=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function v(m,y){m.getRGB(Yl,Vx(n)),t.buffers.color.setClear(Yl.r,Yl.g,Yl.b,y,s)}function f(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(m,y=1){o.set(m),a=y,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(m){a=m,v(o,a)},render:g,addToRenderList:M,dispose:f}}function CA(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(D,T,L,I,V){let K=!1;const H=h(D,I,L,T);s!==H&&(s=H,u(s.object)),K=p(D,I,L,V),K&&g(D,I,L,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,x(D,T,L,I),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function u(D){return n.bindVertexArray(D)}function c(D){return n.deleteVertexArray(D)}function h(D,T,L,I){const V=I.wireframe===!0;let K=i[T.id];K===void 0&&(K={},i[T.id]=K);const H=D.isInstancedMesh===!0?D.id:0;let W=K[H];W===void 0&&(W={},K[H]=W);let C=W[L.id];C===void 0&&(C={},W[L.id]=C);let U=C[V];return U===void 0&&(U=d(l()),C[V]=U),U}function d(D){const T=[],L=[],I=[];for(let V=0;V<t;V++)T[V]=0,L[V]=0,I[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:L,attributeDivisors:I,object:D,attributes:{},index:null}}function p(D,T,L,I){const V=s.attributes,K=T.attributes;let H=0;const W=L.getAttributes();for(const C in W)if(W[C].location>=0){const k=V[C];let j=K[C];if(j===void 0&&(C==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),C==="instanceColor"&&D.instanceColor&&(j=D.instanceColor)),k===void 0||k.attribute!==j||j&&k.data!==j.data)return!0;H++}return s.attributesNum!==H||s.index!==I}function g(D,T,L,I){const V={},K=T.attributes;let H=0;const W=L.getAttributes();for(const C in W)if(W[C].location>=0){let k=K[C];k===void 0&&(C==="instanceMatrix"&&D.instanceMatrix&&(k=D.instanceMatrix),C==="instanceColor"&&D.instanceColor&&(k=D.instanceColor));const j={};j.attribute=k,k&&k.data&&(j.data=k.data),V[C]=j,H++}s.attributes=V,s.attributesNum=H,s.index=I}function M(){const D=s.newAttributes;for(let T=0,L=D.length;T<L;T++)D[T]=0}function v(D){f(D,0)}function f(D,T){const L=s.newAttributes,I=s.enabledAttributes,V=s.attributeDivisors;L[D]=1,I[D]===0&&(n.enableVertexAttribArray(D),I[D]=1),V[D]!==T&&(n.vertexAttribDivisor(D,T),V[D]=T)}function m(){const D=s.newAttributes,T=s.enabledAttributes;for(let L=0,I=T.length;L<I;L++)T[L]!==D[L]&&(n.disableVertexAttribArray(L),T[L]=0)}function y(D,T,L,I,V,K,H){H===!0?n.vertexAttribIPointer(D,T,L,V,K):n.vertexAttribPointer(D,T,L,I,V,K)}function x(D,T,L,I){M();const V=I.attributes,K=L.getAttributes(),H=T.defaultAttributeValues;for(const W in K){const C=K[W];if(C.location>=0){let U=V[W];if(U===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(U=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(U=D.instanceColor)),U!==void 0){const k=U.normalized,j=U.itemSize,ae=e.get(U);if(ae===void 0)continue;const X=ae.buffer,se=ae.type,ge=ae.bytesPerElement,ve=se===n.INT||se===n.UNSIGNED_INT||U.gpuType===Np;if(U.isInterleavedBufferAttribute){const xe=U.data,Ge=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,ft=U.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let de=0;de<C.locationSize;de++)f(C.location+de,xe.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let de=0;de<C.locationSize;de++)v(C.location+de);n.bindBuffer(n.ARRAY_BUFFER,X);for(let de=0;de<C.locationSize;de++)y(C.location+de,j/C.locationSize,se,k,Ge*ge,(ft+j/C.locationSize*de)*ge,ve)}else{if(U.isInstancedBufferAttribute){for(let xe=0;xe<C.locationSize;xe++)f(C.location+xe,U.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let xe=0;xe<C.locationSize;xe++)v(C.location+xe);n.bindBuffer(n.ARRAY_BUFFER,X);for(let xe=0;xe<C.locationSize;xe++)y(C.location+xe,j/C.locationSize,se,k,j*ge,j/C.locationSize*xe*ge,ve)}}else if(H!==void 0){const k=H[W];if(k!==void 0)switch(k.length){case 2:n.vertexAttrib2fv(C.location,k);break;case 3:n.vertexAttrib3fv(C.location,k);break;case 4:n.vertexAttrib4fv(C.location,k);break;default:n.vertexAttrib1fv(C.location,k)}}}}m()}function E(){N();for(const D in i){const T=i[D];for(const L in T){const I=T[L];for(const V in I){const K=I[V];for(const H in K)c(K[H].object),delete K[H];delete I[V]}}delete i[D]}}function w(D){if(i[D.id]===void 0)return;const T=i[D.id];for(const L in T){const I=T[L];for(const V in I){const K=I[V];for(const H in K)c(K[H].object),delete K[H];delete I[V]}}delete i[D.id]}function _(D){for(const T in i){const L=i[T];for(const I in L){const V=L[I];if(V[D.id]===void 0)continue;const K=V[D.id];for(const H in K)c(K[H].object),delete K[H];delete V[D.id]}}}function S(D){for(const T in i){const L=i[T],I=D.isInstancedMesh===!0?D.id:0,V=L[I];if(V!==void 0){for(const K in V){const H=V[K];for(const W in H)c(H[W].object),delete H[W];delete V[K]}delete L[I],Object.keys(L).length===0&&delete i[T]}}}function N(){R(),o=!0,s!==r&&(s=r,u(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:N,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:v,disableUnusedAttributes:m}}function PA(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let d=0;for(let p=0;p<c;p++)d+=u[p];t.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function LA(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==Hi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const S=_===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==ni&&_!==Ci&&!S&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(je("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:v,maxAttributes:f,maxVertexUniforms:m,maxVaryings:y,maxFragmentUniforms:x,maxSamples:E,samples:w}}function IA(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Cr,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||r;return r=d,i=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,p){const g=h.clippingPlanes,M=h.clipIntersection,v=h.clipShadows,f=n.get(h);if(!r||g===null||g.length===0||s&&!v)s?c(null):u();else{const m=s?0:i,y=m*4;let x=f.clippingState||null;l.value=x,x=c(g,d,y,p);for(let E=0;E!==y;++E)x[E]=t[E];f.clippingState=x,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=m}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,d,p,g){const M=h!==null?h.length:0;let v=null;if(M!==0){if(v=l.value,g!==!0||v===null){const f=p+M*4,m=d.matrixWorldInverse;a.getNormalMatrix(m),(v===null||v.length<f)&&(v=new Float32Array(f));for(let y=0,x=p;y!==M;++y,x+=4)o.copy(h[y]).applyMatrix4(m,a),o.normal.toArray(v,x),v[x+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,v}}class Qp extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ix(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ct(5,5,5),s=new Ln({name:"CubemapFromEquirect",uniforms:Ao(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:vs});s.uniforms.tEquirect.value=t;const o=new Mt(r,s),a=t.minFilter;return t.minFilter===Fr&&(t.minFilter=Vn),new bd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const rg=256,NA=3,DA=20,Kx=256,Jx=16,UA=3,FA=new z,OA=new Ze;class Ja{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new bd(1,10,null),this._boxMesh=new Mt(new Ct(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=FA}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(OA));const v=new bd(i,r,c);return v.position.copy(a),v.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=g,e.background=M,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ag(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=og(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(rg,E1(e))}_fromTexture(e,t){e.mapping===yo||e.mapping===Ga?this._setSize(e.image.length===0?rg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=sg(e,!1,!1),i=Math.log2(e)-NA;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=sg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===yo||e.mapping===Ga?(this._cubemapMaterial===null&&(this._cubemapMaterial=ag()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=og()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=BA(),this._integrationMaterial=kA());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Jx);for(let o=0;o<=i;o++){const a=Ja.lodToRoughness(o,i);if(o>i-UA)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(Kx*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=zA());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function sg(n,e,t){return new Qp(n,{minFilter:Fr,generateMipmaps:e,type:Dn,colorSpace:Zu,depthBuffer:t})}function sl(n,e,t){return new Ln({name:n,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:Nn,blending:vs,depthTest:!1,depthWrite:!1})}function BA(){return sl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kx}u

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
	`)}function kA(){return sl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jx}},`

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
	`)}function zA(){return sl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${DA}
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
	`)}function og(){return sl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ag(){return sl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function GA(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,p=!1){return d==null?null:p?o(d):s(d)}function s(d){if(d&&d.isTexture){const p=d.mapping;if(p===ef||p===tf)if(e.has(d)){const g=e.get(d).texture;return a(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const M=new Qp(g.height);return M.fromEquirectangularTexture(n,d),e.set(d,M),d.addEventListener("dispose",u),a(M.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,g=p===ef||p===tf,M=p===yo||p===Ga;if(g||M){let v=t.get(d);const f=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new Ja(n)),v=g?i.fromEquirectangular(d,v):i.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,t.set(d,v),v.texture;if(v!==void 0)return v.texture;{const m=d.image;return g&&m&&m.height>0||M&&m&&l(m)?(i===null&&(i=new Ja(n)),v=g?i.fromEquirectangular(d):i.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,t.set(d,v),d.addEventListener("dispose",c),v.texture):null}}}return d}function a(d,p){return p===ef?d.mapping=yo:p===tf&&(d.mapping=Ga),d}function l(d){let p=0;const g=6;for(let M=0;M<g;M++)d[M]!==void 0&&p++;return p===g}function u(d){const p=d.target;p.removeEventListener("dispose",u);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function c(d){const p=d.target;p.removeEventListener("dispose",c);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function HA(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Su("WebGLRenderer: "+i+" extension not supported."),r}}}function VA(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const v in g.attributes)e.remove(g.attributes[v]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);const M=s.get(g);M&&(e.remove(M),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function u(g,M){return r[M.id]!==void 0||(M.addEventListener("dispose",a),r[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function c(g){const M=g.attributes;for(const v in M)e.update(M[v],n.ARRAY_BUFFER)}function h(g){const M=g.index,v=g.attributes.position;let f=0;if(v===void 0)return;const m=M!==null?M.array.length:v.array.length/3-1,y=v.count>=65535?Px:Cx,x=new y(Math.ceil(m/3)*6,1),E=x.array;if(M!==null){const _=M.array;f=M.version;for(let S=0,N=0;S<m;S+=3){const R=_[S+0],D=_[S+1],T=_[S+2];E[N++]=R,E[N++]=D,E[N++]=D,E[N++]=T,E[N++]=T,E[N++]=R}}else{f=v.version;for(let _=0,S=0;_<m;_+=3){const N=_+0,R=_+1,D=_+2;E[S++]=N,E[S++]=R,E[S++]=R,E[S++]=D,E[S++]=D,E[S++]=N}}x.version=f;const w=s.get(g);w&&e.remove(w),s.set(g,x)}function d(g){const M=s.get(g);if(M){const v=g.index;v!==null&&M.version<v.version&&h(g)}else h(g);return s.get(g)}function p(){for(const g in r){const M=r[g].deref();M!==void 0&&l(M)}}return{get:u,update:c,getWireframeAttribute:d,dispose:p}}function WA(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,s,h*o),t.update(d,i,1)}function u(h,d,p){p!==0&&(n.drawElementsInstanced(i,d,s,h*o,p),t.update(d,i,p))}function c(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,p);let M=0;for(let v=0;v<p;v++)M+=d[v];t.update(M,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function XA(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:gt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function qA(n,e,t){const i=new WeakMap,r=new Ft;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let R=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",R)};var p=R;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),M===!0&&(x=2),v===!0&&(x=3);let E=a.attributes.position.count*x,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const _=new Float32Array(E*w*4*h),S=new Ax(_,E,w,h);S.type=Ci,S.needsUpdate=!0;const N=x*4;for(let D=0;D<h;D++){const T=f[D],L=m[D],I=y[D],V=E*w*4*D;for(let K=0;K<T.count;K++){const H=K*N;g===!0&&(r.fromBufferAttribute(T,K),_[V+H+0]=r.x,_[V+H+1]=r.y,_[V+H+2]=r.z,_[V+H+3]=0),M===!0&&(r.fromBufferAttribute(L,K),_[V+H+4]=r.x,_[V+H+5]=r.y,_[V+H+6]=r.z,_[V+H+7]=0),v===!0&&(r.fromBufferAttribute(I,K),_[V+H+8]=r.x,_[V+H+9]=r.y,_[V+H+10]=r.z,_[V+H+11]=I.itemSize===4?r.w:1)}}d={count:h,texture:S,size:new me(E,w)},i.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let v=0;v<u.length;v++)g+=u[v];const M=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",M),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function YA(n,e,t,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,h=u.geometry,d=e.get(u,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return d}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}const $A={[bp]:"LINEAR_TONE_MAPPING",[Rp]:"REINHARD_TONE_MAPPING",[Cp]:"CINEON_TONE_MAPPING",[wc]:"ACES_FILMIC_TONE_MAPPING",[Lp]:"AGX_TONE_MAPPING",[Ip]:"NEUTRAL_TONE_MAPPING",[Pp]:"CUSTOM_TONE_MAPPING"};function KA(n,e,t,i,r,s){const o=new Un(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new Wt;c.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new rt([0,2,0,0,2,0],2));const h=new Wx({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Mt(c,h),p=new Zp(-1,1,1,-1,0,1);let g=null,M=null,v=!1,f,m=null,y=[],x=!1;this.setSize=function(E,w){o.setSize(E,w),a!==null&&a.setSize(E,w),l!==null&&l.setSize(E,w);for(let _=0;_<y.length;_++){const S=y[_];S.setSize&&S.setSize(E,w)}},this.setEffects=function(E){y=E,x=y.length>0&&y[0].isRenderPass===!0;const w=o.width,_=o.height;y.length>0&&a===null&&(a=new Un(w,_,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),l=new Un(w,_,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&y.some(N=>N.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&u===null&&(u=new wo(w,_),s===!0&&(u.format=Or,u.type=Mo)),o.dispose(),o.depthTexture=S?u:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let N=0;N<y.length;N++){const R=y[N];R.setSize&&R.setSize(w,_),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(u)}},this.begin=function(E,w){if(v||E.toneMapping===hr&&y.length===0)return!1;if(m=w,w!==null){const _=w.width,S=w.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return x===!1&&E.setRenderTarget(o),f=E.toneMapping,E.toneMapping=hr,!0},this.hasRenderPass=function(){return x},this.end=function(E,w){E.toneMapping=f,v=!0;let _=o,S=a;for(let N=0;N<y.length;N++){const R=y[N];R.enabled!==!1&&(R.render(E,S,_,w),R.needsSwap!==!1&&(_=S,S=S===a?l:a))}if(g!==E.outputColorSpace||M!==E.toneMapping){g=E.outputColorSpace,M=E.toneMapping,h.defines={},ct.getTransfer(g)===_t&&(h.defines.SRGB_TRANSFER="");const N=$A[M];N&&(h.defines[N]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(m),E.render(d,p),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}const Zx=new Sn,Qx=new wo(1,1),jx=new Nx(1),ey=new Ax,ty=new I1,ny=new Ix,lg=[],ug=[],cg=new Float32Array(16),fg=new Float32Array(9),hg=new Float32Array(4);function No(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=lg[r];if(s===void 0&&(s=new Float32Array(r),lg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ac(n,e){let t=ug[e];t===void 0&&(t=new Int32Array(e),ug[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function JA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ZA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function QA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function jA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function e2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(jt(t,i))return;hg.set(i),n.uniformMatrix2fv(this.addr,!1,hg),en(t,i)}}function t2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(jt(t,i))return;fg.set(i),n.uniformMatrix3fv(this.addr,!1,fg),en(t,i)}}function n2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(jt(t,i))return;cg.set(i),n.uniformMatrix4fv(this.addr,!1,cg),en(t,i)}}function i2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function r2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function s2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function o2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function a2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function l2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function u2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function c2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function bc(n){return n.version===0&&(n.compareFunction=Ex,n.needsUpdate=!0),n}function f2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=bc(Qx):s=Zx,t.setTexture2D(e||s,r)}function h2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||ty,r)}function d2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=bc(jx):s=ny,t.setTextureCube(e||s,r)}function p2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||ey,r)}function m2(n){switch(n){case 5126:return JA;case 35664:return ZA;case 35665:return QA;case 35666:return jA;case 35674:return e2;case 35675:return t2;case 35676:return n2;case 5124:case 35670:return i2;case 35667:case 35671:return r2;case 35668:case 35672:return s2;case 35669:case 35673:return o2;case 5125:return a2;case 36294:return l2;case 36295:return u2;case 36296:return c2;case 35678:case 36198:case 36298:case 36306:case 35682:return f2;case 35679:case 36299:case 36307:return h2;case 35680:case 36300:case 36308:case 36293:return d2;case 36289:case 36303:case 36311:case 36292:return p2}}function g2(n,e){n.uniform1fv(this.addr,e)}function v2(n,e){const t=No(e,this.size,2);n.uniform2fv(this.addr,t)}function _2(n,e){const t=No(e,this.size,3);n.uniform3fv(this.addr,t)}function x2(n,e){const t=No(e,this.size,4);n.uniform4fv(this.addr,t)}function y2(n,e){const t=No(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function M2(n,e){const t=No(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function S2(n,e){const t=No(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function w2(n,e){n.uniform1iv(this.addr,e)}function E2(n,e){n.uniform2iv(this.addr,e)}function T2(n,e){n.uniform3iv(this.addr,e)}function A2(n,e){n.uniform4iv(this.addr,e)}function b2(n,e){n.uniform1uiv(this.addr,e)}function R2(n,e){n.uniform2uiv(this.addr,e)}function C2(n,e){n.uniform3uiv(this.addr,e)}function P2(n,e){n.uniform4uiv(this.addr,e)}function L2(n,e,t){const i=this.cache,r=e.length,s=Ac(t,r);jt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=bc(Qx):o=Zx;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function I2(n,e,t){const i=this.cache,r=e.length,s=Ac(t,r);jt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||ty,s[o])}function N2(n,e,t){const i=this.cache,r=e.length,s=Ac(t,r);jt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=bc(jx):o=ny;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function D2(n,e,t){const i=this.cache,r=e.length,s=Ac(t,r);jt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||ey,s[o])}function U2(n){switch(n){case 5126:return g2;case 35664:return v2;case 35665:return _2;case 35666:return x2;case 35674:return y2;case 35675:return M2;case 35676:return S2;case 5124:case 35670:return w2;case 35667:case 35671:return E2;case 35668:case 35672:return T2;case 35669:case 35673:return A2;case 5125:return b2;case 36294:return R2;case 36295:return C2;case 36296:return P2;case 35678:case 36198:case 36298:case 36306:case 35682:return L2;case 35679:case 36299:case 36307:return I2;case 35680:case 36300:case 36308:case 36293:return N2;case 36289:case 36303:case 36311:case 36292:return D2}}class F2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=m2(t.type)}}class O2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=U2(t.type)}}class B2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Lf=/(\w+)(\])?(\[|\.)?/g;function dg(n,e){n.seq.push(e),n.map[e.id]=e}function k2(n,e,t){const i=n.name,r=i.length;for(Lf.lastIndex=0;;){const s=Lf.exec(i),o=Lf.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){dg(t,u===void 0?new F2(a,n,e):new O2(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new B2(a),dg(t,h)),t=h}}}class wu{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);k2(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function pg(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const z2=37297;let G2=0;function H2(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const mg=new et;function V2(n){ct._getMatrix(mg,ct.workingColorSpace,n);const e=`mat3( ${mg.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case Qu:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function gg(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+H2(n.getShaderSource(e),a)}else return s}function W2(n,e){const t=V2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const X2={[bp]:"Linear",[Rp]:"Reinhard",[Cp]:"Cineon",[wc]:"ACESFilmic",[Lp]:"AgX",[Ip]:"Neutral",[Pp]:"Custom"};function q2(n,e){const t=X2[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const $l=new z;function Y2(){ct.getLuminanceCoefficients($l);const n=$l.x.toFixed(4),e=$l.y.toFixed(4),t=$l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function K2(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function J2(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function oa(n){return n!==""}function vg(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function _g(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Z2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rd(n){return n.replace(Z2,Q2)}function Q2(n,e){const t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Rd(t)}const j2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xg(n){return n.replace(j2,eb)}function eb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function yg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const tb={[vu]:"SHADOWMAP_TYPE_PCF",[ra]:"SHADOWMAP_TYPE_VSM"};function nb(n){return tb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ib={[Ga]:"ENVMAP_MODE_REFRACTION"};function rb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ib[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const sb={[Sc]:"ENVMAP_BLENDING_MULTIPLY",[a1]:"ENVMAP_BLENDING_MIX",[l1]:"ENVMAP_BLENDING_ADD"};function ob(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":sb[n.combine]||"ENVMAP_BLENDING_NONE"}function ab(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=nb(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=rb(t),h=ob(t),d=$2(t),p=K2(s),g=r.createProgram();let M,v,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(oa).join(`
`),M.length>0&&(M+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(oa).join(`
`),v.length>0&&(v+=`
`)):(M=[yg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),v=[yg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hr?"#define TONE_MAPPING":"",t.toneMapping!==hr?it.tonemapping_pars_fragment:"",t.toneMapping!==hr?q2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,W2("linearToOutputTexel",t.outputColorSpace),Y2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oa).join(`
`)),o=Rd(o),o=vg(o,t),o=_g(o,t),a=Rd(a),a=vg(a,t),a=_g(a,t),o=xg(o),a=xg(a),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,v=["#define varying in",t.glslVersion===E0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===E0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const m=f+M+o,y=f+v+a,x=pg(r,r.VERTEX_SHADER,m),E=pg(r,r.FRAGMENT_SHADER,y);r.attachShader(g,x),r.attachShader(g,E),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function w(R){if(n.debug.checkShaderErrors){const D=r.getProgramInfoLog(g)||"",T=r.getShaderInfoLog(x)||"",L=r.getShaderInfoLog(E)||"",I=D.trim(),V=T.trim(),K=L.trim();let H=!0,W=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,x,E);else{const C=gg(r,x,"vertex"),U=gg(r,E,"fragment");gt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+C+`
`+U)}else I!==""?je("WebGLProgram: Program Info Log:",I):(V===""||K==="")&&(W=!1);W&&(R.diagnostics={runnable:H,programLog:I,vertexShader:{log:V,prefix:M},fragmentShader:{log:K,prefix:v}})}r.deleteShader(x),r.deleteShader(E),_=new wu(r,g),S=J2(r,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(g,z2)),N},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=G2++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=E,this}let lb=0;class ub{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new cb(e),t.set(e,i)),i}}class cb{constructor(e){this.id=lb++,this.code=e,this.usedTimes=0}}function fb(n){return n===Es||n===Ku||n===Ju}function hb(n,e,t,i,r,s){const o=new bx,a=new ub,l=new Set,u=[],c=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,S,N,R,D,T){const L=R.fog,I=D.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=e.get(_.envMap||V,K),W=d[_.type];let C=i.precision;_.precision!==null&&(C=i.getMaxPrecision(_.precision),C!==_.precision&&je("WebGLProgram.getParameters:",_.precision,"not supported, using",C,"instead."));const U=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,k=U!==void 0?U.length:0;let j=0;I.morphAttributes.position!==void 0&&(j=1),I.morphAttributes.normal!==void 0&&(j=2),I.morphAttributes.color!==void 0&&(j=3);let ae,X,se,ge;if(W){const Ee=zi[W];ae=Ee.vertexShader,X=Ee.fragmentShader}else{ae=_.vertexShader,X=_.fragmentShader;const Ee=a.getVertexShaderStage(_),nt=a.getFragmentShaderStage(_);a.update(_,Ee,nt),se=Ee.id,ge=nt.id}const ve=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),Ge=D.isInstancedMesh===!0,ft=D.isBatchedMesh===!0,de=!!_.map,De=!!_.matcap,Ye=!!H,ne=Ye&&H.isPMREMTexture===!0,pe=!!_.aoMap,_e=!!_.lightMap,he=!!_.bumpMap&&_.wireframe===!1,Re=!!_.normalMap,Je=!!_.displacementMap,Q=!!_.emissiveMap,Ae=!!_.metalnessMap,ce=!!_.roughnessMap,Le=_.anisotropy>0,F=_.clearcoat>0,Ue=_.diffuseRoughness>0,ze=_.dispersion>0,Qe=_.retroreflectivity>0,Me=_.iridescence>0,dt=_.sheen>0,Oe=_.transmission>0,Ke=Le&&!!_.anisotropyMap,P=F&&!!_.clearcoatMap,A=F&&!!_.clearcoatNormalMap,Y=F&&!!_.clearcoatRoughnessMap,fe=Ue&&!!_.diffuseRoughnessMap,le=Me&&!!_.iridescenceMap,be=Me&&!!_.iridescenceThicknessMap,Ce=dt&&!!_.sheenColorMap,ie=dt&&!!_.sheenRoughnessMap,oe=!!_.specularMap,we=!!_.specularColorMap,O=!!_.specularIntensityMap,re=Oe&&!!_.transmissionMap,te=Oe&&!!_.thicknessMap,Pe=!!_.gradientMap,Te=!!_.alphaMap,B=_.alphaTest>0,Z=!!_.alphaHash,ue=!!_.extensions;let q=hr;_.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(q=n.toneMapping);const ye=ne?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ve={shaderID:W,shaderType:_.type,shaderName:_.name,vertexShader:ae,fragmentShader:X,defines:_.defines,customVertexShaderID:se,customFragmentShaderID:ge,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:C,batching:ft,batchingColor:ft&&D._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&D.instanceColor!==null,instancingMorph:Ge&&D.morphTexture!==null,outputColorSpace:ve===null?n.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:de,matcap:De,envMap:Ye,envMapMode:Ye&&H.mapping,envMapPMREM:ne,envMapMaxLod:ne?ye.length-1:null,envMapSize:ne?ye[0].width:null,aoMap:pe,lightMap:_e,bumpMap:he,normalMap:Re,displacementMap:Je,emissiveMap:Q,normalMapObjectSpace:Re&&_.normalMapType===f1,normalMapTangentSpace:Re&&_.normalMapType===So,packedNormalMap:Re&&_.normalMapType===So&&fb(_.normalMap.format),metalnessMap:Ae,roughnessMap:ce,anisotropy:Le,anisotropyMap:Ke,clearcoat:F,clearcoatMap:P,clearcoatNormalMap:A,clearcoatRoughnessMap:Y,diffuseRoughness:Ue,diffuseRoughnessMap:fe,dispersion:ze,retroreflection:Qe,iridescence:Me,iridescenceMap:le,iridescenceThicknessMap:be,sheen:dt,sheenColorMap:Ce,sheenRoughnessMap:ie,specularMap:oe,specularColorMap:we,specularIntensityMap:O,transmission:Oe,transmissionMap:re,thicknessMap:te,gradientMap:Pe,opaque:_.transparent===!1&&_.blending===_a&&_.alphaToCoverage===!1,alphaMap:Te,alphaTest:B,alphaHash:Z,combine:_.combine,mapUv:de&&p(_.map.channel),aoMapUv:pe&&p(_.aoMap.channel),lightMapUv:_e&&p(_.lightMap.channel),bumpMapUv:he&&p(_.bumpMap.channel),normalMapUv:Re&&p(_.normalMap.channel),displacementMapUv:Je&&p(_.displacementMap.channel),emissiveMapUv:Q&&p(_.emissiveMap.channel),metalnessMapUv:Ae&&p(_.metalnessMap.channel),roughnessMapUv:ce&&p(_.roughnessMap.channel),anisotropyMapUv:Ke&&p(_.anisotropyMap.channel),clearcoatMapUv:P&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:le&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:ie&&p(_.sheenRoughnessMap.channel),specularMapUv:oe&&p(_.specularMap.channel),specularColorMapUv:we&&p(_.specularColorMap.channel),specularIntensityMapUv:O&&p(_.specularIntensityMap.channel),transmissionMapUv:re&&p(_.transmissionMap.channel),thicknessMapUv:te&&p(_.thicknessMap.channel),alphaMapUv:Te&&p(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Re||Le),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(de||Te),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&Re===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:xe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:j,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:T.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:q,decodeVideoTexture:de&&_.map.isVideoTexture===!0&&ct.getTransfer(_.map.colorSpace)===_t,decodeVideoTextureEmissive:Q&&_.emissiveMap.isVideoTexture===!0&&ct.getTransfer(_.emissiveMap.colorSpace)===_t,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ti,flipSided:_.side===Nn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ue&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&_.extensions.multiDraw===!0||ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function M(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const N in _.defines)S.push(N),S.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(v(S,_),f(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function v(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function f(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function m(_){const S=d[_.type];let N;if(S){const R=zi[S];N=Ka.clone(R.uniforms)}else N=_.uniforms;return N}function y(_,S){let N=c.get(S);return N!==void 0?++N.usedTimes:(N=new ab(n,S,_,r),u.push(N),c.set(S,N)),N}function x(_){if(--_.usedTimes===0){const S=u.indexOf(_);u[S]=u[u.length-1],u.pop(),c.delete(_.cacheKey),_.destroy()}}function E(_){a.remove(_)}function w(){a.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:m,acquireProgram:y,releaseProgram:x,releaseShaderCache:E,programs:u,dispose:w}}function db(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function pb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Mg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Sg(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,g,M,v,f){let m=n[e];return m===void 0?(m={id:d.id,object:d,geometry:p,material:g,materialVariant:o(d),groupOrder:M,renderOrder:d.renderOrder,z:v,group:f},n[e]=m):(m.id=d.id,m.object=d,m.geometry=p,m.material=g,m.materialVariant=o(d),m.groupOrder=M,m.renderOrder=d.renderOrder,m.z=v,m.group=f),e++,m}function l(d,p,g,M,v,f,m){m.reversedDepth===!0&&(v=-v);const y=a(d,p,g,M,v,f);g.transmission>0?i.push(y):g.transparent===!0?r.push(y):t.push(y)}function u(d,p,g,M,v,f){const m=a(d,p,g,M,v,f);g.transmission>0?i.unshift(m):g.transparent===!0?r.unshift(m):t.unshift(m)}function c(d,p){t.length>1&&t.sort(d||pb),i.length>1&&i.sort(p||Mg),r.length>1&&r.sort(p||Mg)}function h(){for(let d=e,p=n.length;d<p;d++){const g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:h,sort:c}}function mb(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Sg,n.set(i,[o])):r>=s.length?(o=new Sg,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function gb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Ze};break;case"SpotLight":t={position:new z,direction:new z,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function vb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let _b=0;function xb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function yb(n){const e=new gb,t=vb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new z);const r=new z,s=new St,o=new St;function a(u){let c=0,h=0,d=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let p=0,g=0,M=0,v=0,f=0,m=0,y=0,x=0,E=0,w=0,_=0,S=0,N=0,R=0;u.sort(xb);for(let T=0,L=u.length;T<L;T++){const I=u[T],V=I.color,K=I.intensity,H=I.distance;let W=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Es?W=I.shadow.map.texture:W=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)c+=V.r*K,h+=V.g*K,d+=V.b*K;else if(I.isLightProbe){for(let C=0;C<9;C++)i.probe[C].addScaledVector(I.sh.coefficients[C],K);R++}else if(I.isSunLight){const C=e.get(I);if(C.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const U=I.shadow,k=t.get(I);k.shadowIntensity=U.intensity,k.shadowBias=U.bias,k.shadowNormalBias=U.normalBias,k.shadowRadius=U.radius,k.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),i.sunShadow[g]=k,i.sunShadowMap[g]=W;const j=U.getViewportCount();for(let ae=0;ae<j;ae++)i.sunShadowMatrix[M+ae]=U.getMatrix(ae),i.sunShadowCascade[M+ae]=U._cascadeData[ae];M+=j,g++}i.sun[p]=C,p++}else if(I.isDirectionalLight){const C=e.get(I);if(C.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const U=I.shadow,k=t.get(I);k.shadowIntensity=U.intensity,k.shadowBias=U.bias,k.shadowNormalBias=U.normalBias,k.shadowRadius=U.radius,k.shadowMapSize=U.mapSize,i.directionalShadow[v]=k,i.directionalShadowMap[v]=W,i.directionalShadowMatrix[v]=I.shadow.matrix,E++}i.directional[v]=C,v++}else if(I.isSpotLight){const C=e.get(I);C.position.setFromMatrixPosition(I.matrixWorld),C.color.copy(V).multiplyScalar(K),C.distance=H,C.coneCos=Math.cos(I.angle),C.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),C.decay=I.decay,i.spot[m]=C;const U=I.shadow;if(I.map&&(i.spotLightMap[S]=I.map,S++,U.updateMatrices(I),I.castShadow&&N++),i.spotLightMatrix[m]=U.matrix,I.castShadow){const k=t.get(I);k.shadowIntensity=U.intensity,k.shadowBias=U.bias,k.shadowNormalBias=U.normalBias,k.shadowRadius=U.radius,k.shadowMapSize=U.mapSize,i.spotShadow[m]=k,i.spotShadowMap[m]=W,_++}m++}else if(I.isRectAreaLight){const C=e.get(I);C.color.copy(V).multiplyScalar(K),C.halfWidth.set(I.width*.5,0,0),C.halfHeight.set(0,I.height*.5,0),i.rectArea[y]=C,y++}else if(I.isPointLight){const C=e.get(I);if(C.color.copy(I.color).multiplyScalar(I.intensity),C.distance=I.distance,C.decay=I.decay,I.castShadow){const U=I.shadow,k=t.get(I);k.shadowIntensity=U.intensity,k.shadowBias=U.bias,k.shadowNormalBias=U.normalBias,k.shadowRadius=U.radius,k.shadowMapSize=U.mapSize,k.shadowCameraNear=U.camera.near,k.shadowCameraFar=U.camera.far,i.pointShadow[f]=k,i.pointShadowMap[f]=W,i.pointShadowMatrix[f]=I.shadow.matrix,w++}i.point[f]=C,f++}else if(I.isHemisphereLight){const C=e.get(I);C.skyColor.copy(I.color).multiplyScalar(K),C.groundColor.copy(I.groundColor).multiplyScalar(K),i.hemi[x]=C,x++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Be.LTC_FLOAT_1,i.rectAreaLTC2=Be.LTC_FLOAT_2):(i.rectAreaLTC1=Be.LTC_HALF_1,i.rectAreaLTC2=Be.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=d;const D=i.hash;(D.sunLength!==p||D.directionalLength!==v||D.pointLength!==f||D.spotLength!==m||D.rectAreaLength!==y||D.hemiLength!==x||D.numSunShadows!==g||D.numDirectionalShadows!==E||D.numPointShadows!==w||D.numSpotShadows!==_||D.numSpotMaps!==S||D.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=v,i.spot.length=m,i.rectArea.length=y,i.point.length=f,i.hemi.length=x,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-N,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=R,D.sunLength=p,D.directionalLength=v,D.pointLength=f,D.spotLength=m,D.rectAreaLength=y,D.hemiLength=x,D.numSunShadows=g,D.numDirectionalShadows=E,D.numPointShadows=w,D.numSpotShadows=_,D.numSpotMaps=S,D.numLightProbes=R,i.version=_b++)}function l(u,c){let h=0,d=0,p=0,g=0,M=0,v=0;const f=c.matrixWorldInverse;for(let m=0,y=u.length;m<y;m++){const x=u[m];if(x.isSunLight){const E=i.sun[h];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(f),h++}else if(x.isDirectionalLight){const E=i.directional[d];E.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),d++}else if(x.isSpotLight){const E=i.spot[g];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),g++}else if(x.isRectAreaLight){const E=i.rectArea[M];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(f),o.identity(),s.copy(x.matrixWorld),s.premultiply(f),o.extractRotation(s),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),M++}else if(x.isPointLight){const E=i.point[p];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(f),p++}else if(x.isHemisphereLight){const E=i.hemi[v];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(f),v++}}}return{setup:a,setupView:l,state:i}}function wg(n){const e=new yb(n),t=[],i=[],r=[];function s(h){c.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function u(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function Mb(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new wg(n),e.set(r,[a])):s>=o.length?(a=new wg(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Sb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wb=`uniform sampler2D shadow_pass;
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
}`,Eb=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Tb=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Eg=new St,Jo=new z,If=new z;function Ab(n,e,t){let i=new Xa;const r=new me,s=new me,o=new Ft,a=new Ow,l=new Bw,u={},c=t.maxTextureSize,h={[Xi]:Nn,[Nn]:Xi,[ti]:ti},d=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:Sb,fragmentShader:wb}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Wt;g.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Mt(g,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vu;let f=this.type;this.render=function(w,_,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||w.length===0)return;this.type===hx&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vu);const N=n.getRenderTarget(),R=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),T=n.state;T.setBlending(vs),T.buffers.depth.getReversed()===!0?T.buffers.color.setClear(0,0,0,0):T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);const L=f!==this.type;L&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(V=>V.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,V=w.length;I<V;I++){const K=w[I],H=K.shadow;if(H===void 0){je("WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const W=H.getFrameExtents();r.multiply(W),s.copy(H.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/W.x),r.x=s.x*W.x,H.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/W.y),r.y=s.y*W.y,H.mapSize.y=s.y));const C=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=C,H.map===null||L===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ra){if(K.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Un(r.x,r.y,{format:Es,type:Dn,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),H.map.texture.name=K.name+".shadowMap",H.map.depthTexture=new wo(r.x,r.y,Ci),H.map.depthTexture.name=K.name+".shadowMapDepth",H.map.depthTexture.format=Kr,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=un,H.map.depthTexture.magFilter=un}else K.isPointLight?(H.map=new Qp(r.x),H.map.depthTexture=new Nx(r.x,qi)):(H.map=new Un(r.x,r.y),H.map.depthTexture=new wo(r.x,r.y,qi)),H.map.depthTexture.name=K.name+".shadowMap",H.map.depthTexture.format=Kr,this.type===vu?(H.map.depthTexture.compareFunction=C?wx:Sx,H.map.depthTexture.minFilter=Vn,H.map.depthTexture.magFilter=Vn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=un,H.map.depthTexture.magFilter=un);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);const U=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();K.isPointLight!==!0&&H.updateMatrices(K,S);const k=H.camera.layers.mask&4294967294?H.camera.layers:S.layers;for(let j=0;j<U;j++){const ae=H.getCamera(j);if(K.isPointLight){const X=H.camera,se=H.matrix,ge=K.distance||X.far;ge!==X.far&&(X.far=ge,X.updateProjectionMatrix()),Jo.setFromMatrixPosition(K.matrixWorld),X.position.copy(Jo),If.copy(X.position),If.add(Eb[j]),X.up.copy(Tb[j]),X.lookAt(If),X.updateMatrixWorld(),se.makeTranslation(-Jo.x,-Jo.y,-Jo.z),Eg.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Eg,X.coordinateSystem,X.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,j),n.clear();else{j===0&&(n.setRenderTarget(H.map),n.clear());const X=H.getViewport(j);o.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),T.viewport(o)}i=H.getFrustum(j),x(_,S,ae,K,k,this.type)}H.isPointLightShadow!==!0&&this.type===ra&&m(H,S),H.needsUpdate=!1}f=this.type,v.needsUpdate=!1,n.setRenderTarget(N,R,D)};function m(w,_){const S=e.update(M);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Un(r.x,r.y,{format:Es,type:Dn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(_,null,S,d,M,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(_,null,S,p,M,null)}function y(w,_,S,N){let R=null;const D=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)R=D;else if(R=S.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const T=R.uuid,L=_.uuid;let I=u[T];I===void 0&&(I={},u[T]=I);let V=I[L];V===void 0&&(V=R.clone(),I[L]=V,_.addEventListener("dispose",E)),R=V}if(R.visible=_.visible,R.wireframe=_.wireframe,N===ra?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:h[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const T=n.properties.get(R);T.light=S}return R}function x(w,_,S,N,R,D){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===ra)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const I=e.update(w),V=w.material;if(Array.isArray(V)){const K=I.groups;for(let H=0,W=K.length;H<W;H++){const C=K[H],U=V[C.materialIndex];if(U&&U.visible){const k=y(w,U,N,D);w.onBeforeShadow(n,w,_,S,I,k,C),n.renderBufferDirect(S,null,I,k,w,C),w.onAfterShadow(n,w,_,S,I,k,C)}}}else if(V.visible){const K=y(w,V,N,D);w.onBeforeShadow(n,w,_,S,I,K,null),n.renderBufferDirect(S,null,I,K,w,null),w.onAfterShadow(n,w,_,S,I,K,null)}}const L=w.children;for(let I=0,V=L.length;I<V;I++)x(L[I],_,S,N,R,D)}function E(w){w.target.removeEventListener("dispose",E);for(const S in u){const N=u[S],R=w.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function bb(n,e){function t(){let O=!1;const re=new Ft;let te=null;const Pe=new Ft(0,0,0,0);return{setMask:function(Te){te!==Te&&!O&&(n.colorMask(Te,Te,Te,Te),te=Te)},setLocked:function(Te){O=Te},setClear:function(Te,B,Z,ue,q){q===!0&&(Te*=ue,B*=ue,Z*=ue),re.set(Te,B,Z,ue),Pe.equals(re)===!1&&(n.clearColor(Te,B,Z,ue),Pe.copy(re))},reset:function(){O=!1,te=null,Pe.set(-1,0,0,0)}}}function i(){let O=!1,re=!1,te=null,Pe=null,Te=null;return{setReversed:function(B){if(re!==B){const Z=e.get("EXT_clip_control");B?Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.ZERO_TO_ONE_EXT):Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.NEGATIVE_ONE_TO_ONE_EXT),re=B;const ue=Te;Te=null,this.setClear(ue)}},getReversed:function(){return re},setTest:function(B){B?xe(n.DEPTH_TEST):Ge(n.DEPTH_TEST)},setMask:function(B){te!==B&&!O&&(n.depthMask(B),te=B)},setFunc:function(B){if(re&&(B=S1[B]),Pe!==B){switch(B){case Bh:n.depthFunc(n.NEVER);break;case kh:n.depthFunc(n.ALWAYS);break;case zh:n.depthFunc(n.LESS);break;case za:n.depthFunc(n.LEQUAL);break;case Gh:n.depthFunc(n.EQUAL);break;case Hh:n.depthFunc(n.GEQUAL);break;case Vh:n.depthFunc(n.GREATER);break;case Wh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pe=B}},setLocked:function(B){O=B},setClear:function(B){Te!==B&&(Te=B,re&&(B=1-B),n.clearDepth(B))},reset:function(){O=!1,te=null,Pe=null,Te=null,re=!1}}}function r(){let O=!1,re=null,te=null,Pe=null,Te=null,B=null,Z=null,ue=null,q=null;return{setTest:function(ye){O||(ye?xe(n.STENCIL_TEST):Ge(n.STENCIL_TEST))},setMask:function(ye){re!==ye&&!O&&(n.stencilMask(ye),re=ye)},setFunc:function(ye,Ve,Ee){(te!==ye||Pe!==Ve||Te!==Ee)&&(n.stencilFunc(ye,Ve,Ee),te=ye,Pe=Ve,Te=Ee)},setOp:function(ye,Ve,Ee){(B!==ye||Z!==Ve||ue!==Ee)&&(n.stencilOp(ye,Ve,Ee),B=ye,Z=Ve,ue=Ee)},setLocked:function(ye){O=ye},setClear:function(ye){q!==ye&&(n.clearStencil(ye),q=ye)},reset:function(){O=!1,re=null,te=null,Pe=null,Te=null,B=null,Z=null,ue=null,q=null}}}const s=new t,o=new i,a=new r;let l={};const u=new WeakMap;let c={},h={},d={},p=new WeakMap,g=[],M=null,v=!1,f=null,m=null,y=null,x=null,E=null,w=null,_=null,S=new Ze(0,0,0),N=0,R=!1,D=null,T=null,L=null,I=null,V=null;const K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,W=0;const C=n.getParameter(n.VERSION);C.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(C)[1]),H=W>=1):C.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),H=W>=2);let U=null,k={};const j=n.getParameter(n.SCISSOR_BOX),ae=n.getParameter(n.VIEWPORT),X=new Ft().fromArray(j),se=new Ft().fromArray(ae);function ge(O,re,te,Pe){const Te=new Uint8Array(4),B=n.createTexture();n.bindTexture(O,B),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Z=0;Z<te;Z++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,Pe,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(re+Z,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return B}const ve={};ve[n.TEXTURE_2D]=ge(n.TEXTURE_2D,n.TEXTURE_2D,1),ve[n.TEXTURE_CUBE_MAP]=ge(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[n.TEXTURE_2D_ARRAY]=ge(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ve[n.TEXTURE_3D]=ge(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xe(n.DEPTH_TEST),o.setFunc(za),he(!1),Re(M0),xe(n.CULL_FACE),pe(vs);function xe(O){c[O]!==!0&&(n.enable(O),c[O]=!0)}function Ge(O){c[O]!==!1&&(n.disable(O),c[O]=!1)}function ft(O,re){return d[O]!==re?(n.bindFramebuffer(O,re),d[O]=re,O===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=re),O===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=re),!0):!1}function de(O,re){let te=g,Pe=!1;if(O){te=p.get(re),te===void 0&&(te=[],p.set(re,te));const Te=O.textures;if(te.length!==Te.length||te[0]!==n.COLOR_ATTACHMENT0){for(let B=0,Z=Te.length;B<Z;B++)te[B]=n.COLOR_ATTACHMENT0+B;te.length=Te.length,Pe=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,Pe=!0);Pe&&n.drawBuffers(te)}function De(O){return M!==O?(n.useProgram(O),M=O,!0):!1}const Ye={[Ws]:n.FUNC_ADD,[WS]:n.FUNC_SUBTRACT,[XS]:n.FUNC_REVERSE_SUBTRACT};Ye[qS]=n.MIN,Ye[YS]=n.MAX;const ne={[$S]:n.ZERO,[KS]:n.ONE,[JS]:n.SRC_COLOR,[dx]:n.SRC_ALPHA,[n1]:n.SRC_ALPHA_SATURATE,[e1]:n.DST_COLOR,[QS]:n.DST_ALPHA,[ZS]:n.ONE_MINUS_SRC_COLOR,[px]:n.ONE_MINUS_SRC_ALPHA,[t1]:n.ONE_MINUS_DST_COLOR,[jS]:n.ONE_MINUS_DST_ALPHA,[i1]:n.CONSTANT_COLOR,[r1]:n.ONE_MINUS_CONSTANT_COLOR,[s1]:n.CONSTANT_ALPHA,[o1]:n.ONE_MINUS_CONSTANT_ALPHA};function pe(O,re,te,Pe,Te,B,Z,ue,q,ye){if(O===vs){v===!0&&(Ge(n.BLEND),v=!1);return}if(v===!1&&(xe(n.BLEND),v=!0),O!==VS){if(O!==f||ye!==R){if((m!==Ws||E!==Ws)&&(n.blendEquation(n.FUNC_ADD),m=Ws,E=Ws),ye)switch(O){case _a:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pi:n.blendFunc(n.ONE,n.ONE);break;case S0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case w0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:gt("WebGLState: Invalid blending: ",O);break}else switch(O){case _a:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case S0:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case w0:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",O);break}y=null,x=null,w=null,_=null,S.set(0,0,0),N=0,f=O,R=ye}return}Te=Te||re,B=B||te,Z=Z||Pe,(re!==m||Te!==E)&&(n.blendEquationSeparate(Ye[re],Ye[Te]),m=re,E=Te),(te!==y||Pe!==x||B!==w||Z!==_)&&(n.blendFuncSeparate(ne[te],ne[Pe],ne[B],ne[Z]),y=te,x=Pe,w=B,_=Z),(ue.equals(S)===!1||q!==N)&&(n.blendColor(ue.r,ue.g,ue.b,q),S.copy(ue),N=q),f=O,R=!1}function _e(O,re){O.side===ti?Ge(n.CULL_FACE):xe(n.CULL_FACE);let te=O.side===Nn;re&&(te=!te),he(te),O.blending===_a&&O.transparent===!1?pe(vs):pe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);const Pe=O.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Q(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?xe(n.SAMPLE_ALPHA_TO_COVERAGE):Ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function he(O){D!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),D=O)}function Re(O){O!==GS?(xe(n.CULL_FACE),O!==T&&(O===M0?n.cullFace(n.BACK):O===HS?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ge(n.CULL_FACE),T=O}function Je(O){O!==L&&(H&&n.lineWidth(O),L=O)}function Q(O,re,te){O?(xe(n.POLYGON_OFFSET_FILL),(I!==re||V!==te)&&(I=re,V=te,o.getReversed()&&(re=-re,te=-te),n.polygonOffset(re,te))):Ge(n.POLYGON_OFFSET_FILL)}function Ae(O){O?xe(n.SCISSOR_TEST):Ge(n.SCISSOR_TEST)}function ce(O){O===void 0&&(O=n.TEXTURE0+K-1),U!==O&&(n.activeTexture(O),U=O)}function Le(O,re,te){te===void 0&&(U===null?te=n.TEXTURE0+K-1:te=U);let Pe=k[te];Pe===void 0&&(Pe={type:void 0,texture:void 0},k[te]=Pe),(Pe.type!==O||Pe.texture!==re)&&(U!==te&&(n.activeTexture(te),U=te),n.bindTexture(O,re||ve[O]),Pe.type=O,Pe.texture=re)}function F(){const O=k[U];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Ue(){try{n.compressedTexImage2D(...arguments)}catch(O){gt("WebGLState:",O)}}function ze(){try{n.compressedTexImage3D(...arguments)}catch(O){gt("WebGLState:",O)}}function Qe(){try{n.texSubImage2D(...arguments)}catch(O){gt("WebGLState:",O)}}function Me(){try{n.texSubImage3D(...arguments)}catch(O){gt("WebGLState:",O)}}function dt(){try{n.compressedTexSubImage2D(...arguments)}catch(O){gt("WebGLState:",O)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(O){gt("WebGLState:",O)}}function Ke(){try{n.texStorage2D(...arguments)}catch(O){gt("WebGLState:",O)}}function P(){try{n.texStorage3D(...arguments)}catch(O){gt("WebGLState:",O)}}function A(){try{n.texImage2D(...arguments)}catch(O){gt("WebGLState:",O)}}function Y(){try{n.texImage3D(...arguments)}catch(O){gt("WebGLState:",O)}}function fe(O){return h[O]!==void 0?h[O]:n.getParameter(O)}function le(O,re){h[O]!==re&&(n.pixelStorei(O,re),h[O]=re)}function be(O){X.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),X.copy(O))}function Ce(O){se.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),se.copy(O))}function ie(O,re){let te=u.get(re);te===void 0&&(te=new WeakMap,u.set(re,te));let Pe=te.get(O);Pe===void 0&&(Pe=n.getUniformBlockIndex(re,O.name),n.uniformBlockBinding(re,Pe,Pe),te.set(O,Pe))}function oe(O,re,te){const Te=u.get(re).get(O);l[Te]!==te&&(n.bindBufferBase(n.UNIFORM_BUFFER,Te,te),l[Te]=te)}function we(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},h={},U=null,k={},d={},l={},p=new WeakMap,g=[],M=null,v=!1,f=null,m=null,y=null,x=null,E=null,w=null,_=null,S=new Ze(0,0,0),N=0,R=!1,D=null,T=null,L=null,I=null,V=null,X.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:xe,disable:Ge,bindFramebuffer:ft,drawBuffers:de,useProgram:De,setBlending:pe,setMaterial:_e,setFlipSided:he,setCullFace:Re,setLineWidth:Je,setPolygonOffset:Q,setScissorTest:Ae,activeTexture:ce,bindTexture:Le,unbindTexture:F,compressedTexImage2D:Ue,compressedTexImage3D:ze,texImage2D:A,texImage3D:Y,pixelStorei:le,getParameter:fe,updateUBOMapping:ie,uniformBlockBinding:oe,texStorage2D:Ke,texStorage3D:P,texSubImage2D:Qe,texSubImage3D:Me,compressedTexSubImage2D:dt,compressedTexSubImage3D:Oe,scissor:be,viewport:Ce,reset:we}}function Rb(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new me,c=new WeakMap,h=new Set;let d;const p=new WeakMap,g=new Set,M=new FinalizationRegistry(P=>g.delete(P));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(P,A){return v?new OffscreenCanvas(P,A):ec("canvas")}function m(P,A,Y){let fe=1;const le=Ke(P);if((le.width>Y||le.height>Y)&&(fe=Y/Math.max(le.width,le.height)),fe<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const be=Math.floor(fe*le.width),Ce=Math.floor(fe*le.height);d===void 0&&(d=f(be,Ce));const ie=A?f(be,Ce):d;return ie.width=be,ie.height=Ce,ie.getContext("2d").drawImage(P,0,0,be,Ce),je("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+be+"x"+Ce+")."),ie}else return"data"in P&&je("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),P;return P}function y(P){return P.generateMipmaps}function x(P){n.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(P,A,Y,fe,le,be=!1){if(P!==null){if(n[P]!==void 0)return n[P];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ce;fe&&(Ce=e.get("EXT_texture_norm16"),Ce||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=A;if(A===n.RED&&(Y===n.FLOAT&&(ie=n.R32F),Y===n.HALF_FLOAT&&(ie=n.R16F),Y===n.UNSIGNED_BYTE&&(ie=n.R8),Y===n.UNSIGNED_SHORT&&Ce&&(ie=Ce.R16_EXT),Y===n.SHORT&&Ce&&(ie=Ce.R16_SNORM_EXT)),A===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ie=n.R8UI),Y===n.UNSIGNED_SHORT&&(ie=n.R16UI),Y===n.UNSIGNED_INT&&(ie=n.R32UI),Y===n.BYTE&&(ie=n.R8I),Y===n.SHORT&&(ie=n.R16I),Y===n.INT&&(ie=n.R32I)),A===n.RG&&(Y===n.FLOAT&&(ie=n.RG32F),Y===n.HALF_FLOAT&&(ie=n.RG16F),Y===n.UNSIGNED_BYTE&&(ie=n.RG8),Y===n.UNSIGNED_SHORT&&Ce&&(ie=Ce.RG16_EXT),Y===n.SHORT&&Ce&&(ie=Ce.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ie=n.RG8UI),Y===n.UNSIGNED_SHORT&&(ie=n.RG16UI),Y===n.UNSIGNED_INT&&(ie=n.RG32UI),Y===n.BYTE&&(ie=n.RG8I),Y===n.SHORT&&(ie=n.RG16I),Y===n.INT&&(ie=n.RG32I)),A===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),Y===n.UNSIGNED_INT&&(ie=n.RGB32UI),Y===n.BYTE&&(ie=n.RGB8I),Y===n.SHORT&&(ie=n.RGB16I),Y===n.INT&&(ie=n.RGB32I)),A===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),Y===n.UNSIGNED_INT&&(ie=n.RGBA32UI),Y===n.BYTE&&(ie=n.RGBA8I),Y===n.SHORT&&(ie=n.RGBA16I),Y===n.INT&&(ie=n.RGBA32I)),A===n.RGB&&(Y===n.UNSIGNED_SHORT&&Ce&&(ie=Ce.RGB16_EXT),Y===n.SHORT&&Ce&&(ie=Ce.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),A===n.RGBA){const oe=be?Qu:ct.getTransfer(le);Y===n.FLOAT&&(ie=n.RGBA32F),Y===n.HALF_FLOAT&&(ie=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(ie=oe===_t?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&Ce&&(ie=Ce.RGBA16_EXT),Y===n.SHORT&&Ce&&(ie=Ce.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function _(P,A){let Y;return P?A===null||A===qi||A===Mo?Y=n.DEPTH24_STENCIL8:A===Ci?Y=n.DEPTH32F_STENCIL8:A===Va&&(Y=n.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===qi||A===Mo?Y=n.DEPTH_COMPONENT24:A===Ci?Y=n.DEPTH_COMPONENT32F:A===Va&&(Y=n.DEPTH_COMPONENT16),Y}function S(P,A){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==un&&P.minFilter!==Vn?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function N(P){const A=new WeakRef(P);i.get(P).__ref=A,g.add(A),M.register(P,A,A)}function R(P){const A=i.get(P).__ref;A!==void 0&&(g.delete(A),M.unregister(A))}function D(P){L(P.target)}function T(P){I(P.target)}function L(P){P.removeEventListener("dispose",D),R(P),K(P),P.isVideoTexture&&c.delete(P),P.isHTMLTexture&&h.delete(P)}function I(P){P.removeEventListener("dispose",T),R(P),W(P)}function V(){for(const P of g){const A=P.deref();A!==void 0&&(A.isRenderTarget===!0?I(A):L(A))}g.clear(),h.clear()}function K(P){const A=i.get(P);if(A.__webglInit===void 0)return;const Y=P.source,fe=p.get(Y);if(fe){const le=fe[A.__cacheKey];le.usedTimes--,le.usedTimes===0&&H(P),Object.keys(fe).length===0&&p.delete(Y)}i.remove(P)}function H(P){const A=i.get(P);n.deleteTexture(A.__webglTexture);const Y=P.source,fe=p.get(Y);delete fe[A.__cacheKey],o.memory.textures--}function W(P){const A=i.get(P);A.__depthDisposeCallback&&A.__depthDisposeCallback();const Y=P.depthTexture;if(Y&&Y.renderTarget===P&&L(Y),P.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(A.__webglFramebuffer[le]))for(let be=0;be<A.__webglFramebuffer[le].length;be++)n.deleteFramebuffer(A.__webglFramebuffer[le][be]);else n.deleteFramebuffer(A.__webglFramebuffer[le]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[le])}else{if(Array.isArray(A.__webglFramebuffer))for(let le=0;le<A.__webglFramebuffer.length;le++)n.deleteFramebuffer(A.__webglFramebuffer[le]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let le=0;le<A.__webglColorRenderbuffer.length;le++)A.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[le]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const fe=P.textures;for(let le=0,be=fe.length;le<be;le++){const Ce=i.get(fe[le]);Ce.__webglTexture&&(n.deleteTexture(Ce.__webglTexture),o.memory.textures--),i.remove(fe[le])}i.remove(P)}let C=0;function U(){C=0}function k(){return C}function j(P){C=P}function ae(){const P=C;return P>=r.maxTextures&&je("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),C+=1,P}function X(P){const A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.mipmapsAutoUpdate),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function se(P,A){const Y=i.get(P);if(P.isVideoTexture&&dt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){const fe=P.image;if(fe===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(Y,P,A);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+A)}function ge(P,A){const Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){_e(Y,P,A);return}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+A)}function ve(P,A){const Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){_e(Y,P,A);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+A)}function xe(P,A){const Y=i.get(P);if(P.version>0&&Y.__version!==P.version){he(Y,P,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+A)}const Ge={[Ha]:n.REPEAT,[ur]:n.CLAMP_TO_EDGE,[Xh]:n.MIRRORED_REPEAT},ft={[un]:n.NEAREST,[u1]:n.NEAREST_MIPMAP_NEAREST,[El]:n.NEAREST_MIPMAP_LINEAR,[Vn]:n.LINEAR,[nf]:n.LINEAR_MIPMAP_NEAREST,[Fr]:n.LINEAR_MIPMAP_LINEAR},de={[d1]:n.NEVER,[Ex]:n.ALWAYS,[p1]:n.LESS,[Sx]:n.LEQUAL,[m1]:n.EQUAL,[wx]:n.GEQUAL,[g1]:n.GREATER,[v1]:n.NOTEQUAL};function De(P,A){if(A.type===Ci&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Vn||A.magFilter===nf||A.magFilter===El||A.magFilter===Fr||A.minFilter===Vn||A.minFilter===nf||A.minFilter===El||A.minFilter===Fr)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Ge[A.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Ge[A.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Ge[A.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,ft[A.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,ft[A.minFilter]),A.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,de[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===un||A.minFilter!==El&&A.minFilter!==Fr||A.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Ye(P,A){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",D),N(A));const fe=A.source;let le=p.get(fe);le===void 0&&(le={},p.set(fe,le));const be=X(A);if(be!==P.__cacheKey){le[be]===void 0&&(le[be]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),le[be].usedTimes++;const Ce=le[P.__cacheKey];Ce!==void 0&&(le[P.__cacheKey].usedTimes--,Ce.usedTimes===0&&H(A)),P.__cacheKey=be,P.__webglTexture=le[be].texture}return Y}function ne(P,A,Y){return Math.floor(Math.floor(P/Y)/A)}function pe(P,A,Y,fe){const be=P.updateRanges;if(be.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,Y,fe,A.data);else{be.sort((O,re)=>O.start-re.start);let Ce=0;for(let O=1;O<be.length;O++){const re=be[Ce],te=be[O],Pe=re.start+re.count,Te=ne(te.start,A.width,4),B=ne(re.start,A.width,4);te.start<=Pe+1&&Te===B&&ne(te.start+te.count-1,A.width,4)===Te?re.count=Math.max(re.count,te.start+te.count-re.start):(++Ce,be[Ce]=te)}be.length=Ce+1;const ie=t.getParameter(n.UNPACK_ROW_LENGTH),oe=t.getParameter(n.UNPACK_SKIP_PIXELS),we=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let O=0,re=be.length;O<re;O++){const te=be[O],Pe=Math.floor(te.start/4),Te=Math.ceil(te.count/4),B=Pe%A.width,Z=Math.floor(Pe/A.width),ue=Te,q=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,B),t.pixelStorei(n.UNPACK_SKIP_ROWS,Z),t.texSubImage2D(n.TEXTURE_2D,0,B,Z,ue,q,Y,fe,A.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ie),t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,we)}}function _e(P,A,Y){let fe=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(fe=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(fe=n.TEXTURE_3D);const le=Ye(P,A),be=A.source;t.bindTexture(fe,P.__webglTexture,n.TEXTURE0+Y);const Ce=i.get(be);if(be.version!==Ce.__version||le===!0){if(t.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const q=ct.getPrimaries(ct.workingColorSpace),ye=A.colorSpace===Ir?null:ct.getPrimaries(A.colorSpace),Ve=A.colorSpace===Ir||q===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let oe=m(A.image,!1,r.maxTextureSize);oe=Oe(A,oe);const we=s.convert(A.format,A.colorSpace),O=s.convert(A.type);let re=w(A.internalFormat,we,O,A.normalized,A.colorSpace,A.isVideoTexture);De(fe,A);let te;const Pe=A.mipmaps,Te=A.isVideoTexture!==!0,B=Ce.__version===void 0||le===!0,Z=be.dataReady,ue=S(A,oe);if(A.isDepthTexture)re=_(A.format===Or,A.type),B&&(Te?t.texStorage2D(n.TEXTURE_2D,1,re,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,re,oe.width,oe.height,0,we,O,null));else if(A.isDataTexture)if(Pe.length>0){Te&&B&&t.texStorage2D(n.TEXTURE_2D,ue,re,Pe[0].width,Pe[0].height);for(let q=0,ye=Pe.length;q<ye;q++)te=Pe[q],Te?Z&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,te.width,te.height,we,O,te.data):t.texImage2D(n.TEXTURE_2D,q,re,te.width,te.height,0,we,O,te.data);A.generateMipmaps=!1}else Te?(B&&t.texStorage2D(n.TEXTURE_2D,ue,re,oe.width,oe.height),Z&&pe(A,oe,we,O)):t.texImage2D(n.TEXTURE_2D,0,re,oe.width,oe.height,0,we,O,oe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Te&&B&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,re,Pe[0].width,Pe[0].height,oe.depth);for(let q=0,ye=Pe.length;q<ye;q++)if(te=Pe[q],A.format!==Hi)if(we!==null)if(Te){if(Z)if(A.layerUpdates.size>0){const Ve=ig(te.width,te.height,A.format,A.type);for(const Ee of A.layerUpdates){const nt=te.data.subarray(Ee*Ve/te.data.BYTES_PER_ELEMENT,(Ee+1)*Ve/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,Ee,te.width,te.height,1,we,nt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,te.width,te.height,oe.depth,we,te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,re,te.width,te.height,oe.depth,0,te.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?Z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,te.width,te.height,oe.depth,we,O,te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,q,re,te.width,te.height,oe.depth,0,we,O,te.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Te&&B&&t.texStorage2D(n.TEXTURE_2D,ue,re,Pe[0].width,Pe[0].height);for(let q=0,ye=Pe.length;q<ye;q++)te=Pe[q],A.format!==Hi?we!==null?Te?Z&&t.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,te.width,te.height,we,te.data):t.compressedTexImage2D(n.TEXTURE_2D,q,re,te.width,te.height,0,te.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Z&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,te.width,te.height,we,O,te.data):t.texImage2D(n.TEXTURE_2D,q,re,te.width,te.height,0,we,O,te.data)}else if(A.isDataArrayTexture)if(Te){if(B&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,re,oe.width,oe.height,oe.depth),Z)if(A.layerUpdates.size>0){const q=ig(oe.width,oe.height,A.format,A.type);for(const ye of A.layerUpdates){const Ve=oe.data.subarray(ye*q/oe.data.BYTES_PER_ELEMENT,(ye+1)*q/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ye,oe.width,oe.height,1,we,O,Ve)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,we,O,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,re,oe.width,oe.height,oe.depth,0,we,O,oe.data);else if(A.isData3DTexture)Te?(B&&t.texStorage3D(n.TEXTURE_3D,ue,re,oe.width,oe.height,oe.depth),Z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,we,O,oe.data)):t.texImage3D(n.TEXTURE_3D,0,re,oe.width,oe.height,oe.depth,0,we,O,oe.data);else if(A.isFramebufferTexture){if(B)if(Te)t.texStorage2D(n.TEXTURE_2D,ue,re,oe.width,oe.height);else{let q=oe.width,ye=oe.height;for(let Ve=0;Ve<ue;Ve++)t.texImage2D(n.TEXTURE_2D,Ve,re,q,ye,0,we,O,null),q>>=1,ye>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){const q=n.canvas;if(q.hasAttribute("layoutsubtree")||q.setAttribute("layoutsubtree","true"),oe.parentNode!==q){q.appendChild(oe),h.add(A),q.onpaint=ye=>{const Ve=ye.changedElements;for(const Ee of h)Ve.includes(Ee.image)&&(Ee.needsUpdate=!0)},q.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,oe);else{const Ve=n.RGBA,Ee=n.RGBA,nt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ve,Ee,nt,oe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Pe.length>0){if(Te&&B){const q=Ke(Pe[0]);t.texStorage2D(n.TEXTURE_2D,ue,re,q.width,q.height)}for(let q=0,ye=Pe.length;q<ye;q++)te=Pe[q],Te?Z&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,we,O,te):t.texImage2D(n.TEXTURE_2D,q,re,we,O,te);A.generateMipmaps=!1}else if(Te){if(B){const q=Ke(oe);t.texStorage2D(n.TEXTURE_2D,ue,re,q.width,q.height)}Z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,O,oe)}else t.texImage2D(n.TEXTURE_2D,0,re,we,O,oe);y(A)&&A.mipmapsAutoUpdate===!0&&x(fe),Ce.__version=be.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function he(P,A,Y){if(A.image.length!==6)return;const fe=Ye(P,A),le=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Y);const be=i.get(le);if(le.version!==be.__version||fe===!0){t.activeTexture(n.TEXTURE0+Y);const Ce=ct.getPrimaries(ct.workingColorSpace),ie=A.colorSpace===Ir?null:ct.getPrimaries(A.colorSpace),oe=A.colorSpace===Ir||Ce===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);const we=A.isCompressedTexture||A.image[0].isCompressedTexture,O=A.image[0]&&A.image[0].isDataTexture,re=[];for(let Ee=0;Ee<6;Ee++)!we&&!O?re[Ee]=m(A.image[Ee],!0,r.maxCubemapSize):re[Ee]=O?A.image[Ee].image:A.image[Ee],re[Ee]=Oe(A,re[Ee]);const te=re[0],Pe=s.convert(A.format,A.colorSpace),Te=s.convert(A.type);let B=w(A.internalFormat,Pe,Te,A.normalized,A.colorSpace);const Z=A.isVideoTexture!==!0,ue=be.__version===void 0||fe===!0,q=le.dataReady;let ye=S(A,te);De(n.TEXTURE_CUBE_MAP,A);let Ve;if(A.isDepthTexture){if(B=_(A.format===Or,A.type),ue)if(Z)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,B,te.width,te.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,B,te.width,te.height,0,Pe,Te,null)}else if(we){Z&&ue&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,B,te.width,te.height);for(let Ee=0;Ee<6;Ee++){Ve=re[Ee].mipmaps;for(let nt=0;nt<Ve.length;nt++){const wt=Ve[nt];A.format!==Hi?Pe!==null?Z?q&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt,0,0,wt.width,wt.height,Pe,wt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt,B,wt.width,wt.height,0,wt.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt,0,0,wt.width,wt.height,Pe,Te,wt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt,B,wt.width,wt.height,0,Pe,Te,wt.data)}}}else{if(Ve=A.mipmaps,Z&&ue){Ve.length>0&&ye++;const Ee=Ke(re[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,B,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(O){Z?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,re[Ee].width,re[Ee].height,Pe,Te,re[Ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,B,re[Ee].width,re[Ee].height,0,Pe,Te,re[Ee].data);for(let nt=0;nt<Ve.length;nt++){const Rt=Ve[nt].image[Ee].image;Z?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt+1,0,0,Rt.width,Rt.height,Pe,Te,Rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt+1,B,Rt.width,Rt.height,0,Pe,Te,Rt.data)}}else{Z?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,Pe,Te,re[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,B,Pe,Te,re[Ee]);for(let nt=0;nt<Ve.length;nt++){const wt=Ve[nt];Z?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt+1,0,0,Pe,Te,wt.image[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt+1,B,Pe,Te,wt.image[Ee])}}}y(A)&&A.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),be.__version=le.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Re(P,A,Y,fe,le,be){const Ce=s.convert(Y.format,Y.colorSpace),ie=s.convert(Y.type),oe=w(Y.internalFormat,Ce,ie,Y.normalized,Y.colorSpace),we=i.get(A),O=i.get(Y);if(O.__renderTarget=A,!we.__hasExternalTextures){const re=Math.max(1,A.width>>be),te=Math.max(1,A.height>>be);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,be,oe,re,te,A.depth,0,Ce,ie,null):t.texImage2D(le,be,oe,re,te,0,Ce,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Me(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,le,O.__webglTexture,0,Qe(A)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,fe,le,O.__webglTexture,be),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Je(P,A,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,P),A.depthBuffer){const fe=A.depthTexture,le=fe&&fe.isDepthTexture?fe.type:null,be=_(A.stencilBuffer,le),Ce=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Me(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe(A),be,A.width,A.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe(A),be,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,be,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,P)}else{const fe=A.textures;for(let le=0;le<fe.length;le++){const be=fe[le],Ce=s.convert(be.format,be.colorSpace),ie=s.convert(be.type),oe=w(be.internalFormat,Ce,ie,be.normalized,be.colorSpace);Me(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe(A),oe,A.width,A.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe(A),oe,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,oe,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Q(P,A,Y){const fe=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const le=i.get(A.depthTexture);le.__renderTarget=A;const be=fe?A.depthTexture.image[0]:A.depthTexture.image;(!le.__webglTexture||be.width!==A.width||be.height!==A.height)&&(be.width=A.width,be.height=A.height,A.depthTexture.needsUpdate=!0),fe?xe(A.depthTexture,0):se(A.depthTexture,0);const Ce=le.__webglTexture,ie=Qe(A),oe=fe?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,we=A.depthTexture.format===Or?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Kr)Me(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,oe,Ce,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,we,oe,Ce,0);else if(A.depthTexture.format===Or)Me(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,oe,Ce,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,we,oe,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ae(P){const A=i.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){const fe=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),fe){const le=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,fe.removeEventListener("dispose",le)};fe.addEventListener("dispose",le),A.__depthDisposeCallback=le}A.__boundDepthTexture=fe}if(P.depthTexture&&!A.__autoAllocateDepthBuffer)if(Y)for(let fe=0;fe<6;fe++)Q(A.__webglFramebuffer[fe],P,fe);else P.texture.mipmaps.length>0?Q(A.__webglFramebuffer[0],P,0):Q(A.__webglFramebuffer,P,0);else if(Y){A.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[fe]),A.__webglDepthbuffer[fe]===void 0)A.__webglDepthbuffer[fe]=n.createRenderbuffer(),Je(A.__webglDepthbuffer[fe],P,!1);else{const le=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=A.__webglDepthbuffer[fe];n.bindRenderbuffer(n.RENDERBUFFER,be),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,be)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Je(A.__webglDepthbuffer,P,!1);else{const le=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,be),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,be)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(P,A,Y){const fe=i.get(P);A!==void 0&&Re(fe.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&Ae(P)}function Le(P){const A=P.texture,Y=i.get(P),fe=i.get(A);P.addEventListener("dispose",T),N(P);const le=P.textures,be=P.isWebGLCubeRenderTarget===!0,Ce=le.length>1;if(Ce||(fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture()),fe.__version=A.version,o.memory.textures++),be){Y.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(A.mipmaps.length>0){Y.__webglFramebuffer[ie]=[];for(let oe=0;oe<A.mipmaps.length;oe++)Y.__webglFramebuffer[ie][oe]=n.createFramebuffer()}else Y.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(A.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ie=0;ie<A.mipmaps.length;ie++)Y.__webglFramebuffer[ie]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let ie=0,oe=le.length;ie<oe;ie++){const we=i.get(le[ie]);we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Me(P)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ie=0;ie<le.length;ie++){const oe=le[ie];Y.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[ie]);const we=s.convert(oe.format,oe.colorSpace),O=s.convert(oe.type),re=w(oe.internalFormat,we,O,oe.normalized,oe.colorSpace,P.isXRRenderTarget===!0),te=Qe(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,te,re,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,Y.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),Je(Y.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(be){t.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture),De(n.TEXTURE_CUBE_MAP,A);for(let ie=0;ie<6;ie++)if(A.mipmaps.length>0)for(let oe=0;oe<A.mipmaps.length;oe++)Re(Y.__webglFramebuffer[ie][oe],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,oe);else Re(Y.__webglFramebuffer[ie],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);y(A)?x(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let ie=0,oe=le.length;ie<oe;ie++){const we=le[ie],O=i.get(we);let re=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(re=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,O.__webglTexture),De(re,we),Re(Y.__webglFramebuffer,P,we,n.COLOR_ATTACHMENT0+ie,re,0),y(we)&&x(re)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ie=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,fe.__webglTexture),De(ie,A),A.mipmaps.length>0)for(let oe=0;oe<A.mipmaps.length;oe++)Re(Y.__webglFramebuffer[oe],P,A,n.COLOR_ATTACHMENT0,ie,oe);else Re(Y.__webglFramebuffer,P,A,n.COLOR_ATTACHMENT0,ie,0);y(A)?x(ie):A.mipmaps.length>0&&n.texParameteri(ie,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Ae(P)}function F(P){const A=P.textures;for(let Y=0,fe=A.length;Y<fe;Y++){const le=A[Y];if(y(le)&&le.mipmapsAutoUpdate===!0){const be=E(P),Ce=i.get(le).__webglTexture;t.bindTexture(be,Ce),x(be),t.unbindTexture()}}}const Ue=[];function ze(P){if(P.samples>0){if(Me(P)===!1){const A=P.textures,Y=P.width,fe=P.height;let le=n.COLOR_BUFFER_BIT;const be=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(P),ie=A.length>1;if(ie)for(let we=0;we<A.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let we=0;we<A.length;we++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[we]);const O=i.get(A[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,O,0)}n.blitFramebuffer(0,0,Y,fe,0,0,Y,fe,le,n.NEAREST),l===!0&&(Ue.length=0,Ue.push(n.COLOR_ATTACHMENT0+we),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ue.push(be),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let we=0;we<A.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[we]);const O=i.get(A[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,O,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const A=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Qe(P){return Math.min(r.maxSamples,P.samples)}function Me(P){const A=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function dt(P){const A=o.render.frame;c.get(P)!==A&&(c.set(P,A),P.update())}function Oe(P,A){const Y=P.colorSpace,fe=P.format,le=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==Zu&&Y!==Ir&&(ct.getTransfer(Y)===_t?(fe!==Hi||le!==ni)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",Y)),A}function Ke(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=ae,this.resetTextureUnits=U,this.getTextureUnits=k,this.setTextureUnits=j,this.setTexture2D=se,this.setTexture2DArray=ge,this.setTexture3D=ve,this.setTextureCube=xe,this.rebindTextures=ce,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=Me,this.dispose=V}function Cb(n,e){function t(i,r=Ir){let s;const o=ct.getTransfer(r);if(i===ni)return n.UNSIGNED_BYTE;if(i===Dp)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Up)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_x)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xx)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===gx)return n.BYTE;if(i===vx)return n.SHORT;if(i===Va)return n.UNSIGNED_SHORT;if(i===Np)return n.INT;if(i===qi)return n.UNSIGNED_INT;if(i===Ci)return n.FLOAT;if(i===Dn)return n.HALF_FLOAT;if(i===yx)return n.ALPHA;if(i===Mx)return n.RGB;if(i===Hi)return n.RGBA;if(i===Kr)return n.DEPTH_COMPONENT;if(i===Or)return n.DEPTH_STENCIL;if(i===Fp)return n.RED;if(i===Op)return n.RED_INTEGER;if(i===Es)return n.RG;if(i===Bp)return n.RG_INTEGER;if(i===kp)return n.RGBA_INTEGER;if(i===_u||i===xu||i===yu||i===Mu)if(o===_t)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===_u)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Mu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===_u)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Mu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qh||i===Yh||i===$h||i===Kh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===qh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$h)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Kh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Jh||i===Zh||i===Qh||i===jh||i===ed||i===Ku||i===td)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Jh||i===Zh)return o===_t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Qh)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===jh)return s.COMPRESSED_R11_EAC;if(i===ed)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Ku)return s.COMPRESSED_RG11_EAC;if(i===td)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===nd||i===id||i===rd||i===sd||i===od||i===ad||i===ld||i===ud||i===cd||i===fd||i===hd||i===dd||i===pd||i===md)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===nd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===id)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===rd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===od)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ad)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ld)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ud)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===md)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gd||i===vd||i===_d)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===gd)return o===_t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_d)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xd||i===yd||i===Ju||i===Md)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===xd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===yd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ju)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Md)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Mo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Pb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lb=`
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

}`;class Ib{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Dx(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ln({vertexShader:Pb,fragmentShader:Lb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new pr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Nb extends Cs{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,h=null,d=null,p=null,g=null;const M=typeof XRWebGLBinding<"u",v=new Ib,f={},m=t.getContextAttributes();let y=null,x=null;const E=[],w=[],_=new me;let S=null,N=null;const R=new Pn;R.viewport=new Ft;const D=new Pn;D.viewport=new Ft;const T=[R,D],L=new Vw;let I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let se=E[X];return se===void 0&&(se=new hf,E[X]=se),se.getTargetRaySpace()},this.getControllerGrip=function(X){let se=E[X];return se===void 0&&(se=new hf,E[X]=se),se.getGripSpace()},this.getHand=function(X){let se=E[X];return se===void 0&&(se=new hf,E[X]=se),se.getHandSpace()};function K(X){const se=w.indexOf(X.inputSource);if(se===-1)return;const ge=E[se];ge!==void 0&&(ge.update(X.inputSource,X.frame,u||o),ge.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){r.removeEventListener("select",K),r.removeEventListener("selectstart",K),r.removeEventListener("selectend",K),r.removeEventListener("squeeze",K),r.removeEventListener("squeezestart",K),r.removeEventListener("squeezeend",K),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",W);for(let X=0;X<E.length;X++){const se=w[X];se!==null&&(w[X]=null,E[X].disconnect(se))}I=null,V=null,v.reset();for(const X in f)delete f[X];if(e.setRenderTarget(y),p=null,d=null,h=null,r=null,x=null,ae.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),N!==null){const X=N.camera;X.fov=N.fov,X.zoom=N.zoom,X.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(X){u=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",K),r.addEventListener("selectstart",K),r.addEventListener("selectend",K),r.addEventListener("squeeze",K),r.addEventListener("squeezestart",K),r.addEventListener("squeezeend",K),r.addEventListener("end",H),r.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,ve=null,xe=null;m.depth&&(xe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=m.stencil?Or:Kr,ve=m.stencil?Mo:qi);const Ge={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Ge),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Un(d.textureWidth,d.textureHeight,{format:Hi,type:ni,depthTexture:new wo(d.textureWidth,d.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ge={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ge),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Un(p.framebufferWidth,p.framebufferHeight,{format:Hi,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),ae.setContext(r),ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W(X){for(let se=0;se<X.removed.length;se++){const ge=X.removed[se],ve=w.indexOf(ge);ve>=0&&(w[ve]=null,E[ve].disconnect(ge))}for(let se=0;se<X.added.length;se++){const ge=X.added[se];let ve=w.indexOf(ge);if(ve===-1){for(let Ge=0;Ge<E.length;Ge++)if(Ge>=w.length){w.push(ge),ve=Ge;break}else if(w[Ge]===null){w[Ge]=ge,ve=Ge;break}if(ve===-1)break}const xe=E[ve];xe&&xe.connect(ge)}}function C(X,se){se===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(se.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let se=X.near,ge=X.far;v.texture!==null&&(v.depthNear>0&&(se=v.depthNear),v.depthFar>0&&(ge=v.depthFar)),L.near=D.near=R.near=se,L.far=D.far=R.far=ge,(I!==L.near||V!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),I=L.near,V=L.far),L.layers.mask=X.layers.mask|6,R.layers.mask=L.layers.mask&-5,D.layers.mask=L.layers.mask&-3;const ve=X.parent,xe=L.cameras;C(L,ve);for(let Ge=0;Ge<xe.length;Ge++)C(xe[Ge],ve);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&X.isPerspectiveCamera&&(N={camera:X,fov:X.fov,zoom:X.zoom}),U(X,L,ve)};function U(X,se,ge){ge===null?X.matrix.copy(se.matrixWorld):(X.matrix.copy(ge.matrixWorld),X.matrix.invert(),X.matrix.multiply(se.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(se.projectionMatrix),X.projectionMatrixInverse.copy(se.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=tc*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(L)},this.getCameraTexture=function(X){return f[X]};let k=null;function j(X,se){if(c=se.getViewerPose(u||o),g=se,c!==null){const ge=c.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let ve=!1;ge.length!==L.cameras.length&&(L.cameras.length=0,ve=!0);for(let de=0;de<ge.length;de++){const De=ge[de];let Ye=null;if(p!==null)Ye=p.getViewport(De);else{const pe=h.getViewSubImage(d,De);Ye=pe.viewport,de===0&&(e.setRenderTargetTextures(x,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(x))}let ne=T[de];ne===void 0&&(ne=new Pn,ne.layers.enable(de),ne.viewport=new Ft,T[de]=ne),ne.matrix.fromArray(De.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(De.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),de===0&&(L.matrix.copy(ne.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ve===!0&&L.cameras.push(ne)}const xe=r.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){h=i.getBinding();const de=h.getDepthInformation(ge[0]);de&&de.isValid&&de.texture&&v.init(de,r.renderState)}if(xe&&xe.includes("camera-access")&&M){e.state.unbindTexture(),h=i.getBinding();for(let de=0;de<ge.length;de++){const De=ge[de].camera;if(De){let Ye=f[De];Ye||(Ye=new Dx,f[De]=Ye);const ne=h.getCameraImage(De);Ye.sourceTexture=ne}}}}for(let ge=0;ge<E.length;ge++){const ve=w[ge],xe=E[ge];ve!==null&&xe!==void 0&&xe.update(ve,se,u||o)}k&&k(X,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),g=null}const ae=new Yx;ae.setAnimationLoop(j),this.setAnimationLoop=function(X){k=X},this.dispose=function(){}}}const Db=new St,iy=new et;iy.set(-1,0,0,0,1,0,0,0,1);function Ub(n,e){function t(v,f){v.matrixAutoUpdate===!0&&v.updateMatrix(),f.value.copy(v.matrix)}function i(v,f){f.color.getRGB(v.fogColor.value,Vx(n)),f.isFog?(v.fogNear.value=f.near,v.fogFar.value=f.far):f.isFogExp2&&(v.fogDensity.value=f.density)}function r(v,f,m,y,x){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(v,f):f.isMeshLambertMaterial?(s(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(v,f),h(v,f)):f.isMeshPhongMaterial?(s(v,f),c(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(v,f),d(v,f),f.isMeshPhysicalMaterial&&p(v,f,x)):f.isMeshMatcapMaterial?(s(v,f),g(v,f)):f.isMeshDepthMaterial?s(v,f):f.isMeshDistanceMaterial?(s(v,f),M(v,f)):f.isMeshNormalMaterial?s(v,f):f.isLineBasicMaterial?(o(v,f),f.isLineDashedMaterial&&a(v,f)):f.isPointsMaterial?l(v,f,m,y):f.isSpriteMaterial?u(v,f):f.isShadowMaterial?(v.color.value.copy(f.color),v.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(v,f){v.opacity.value=f.opacity,f.color&&v.diffuse.value.copy(f.color),f.emissive&&v.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(v.map.value=f.map,t(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,t(f.alphaMap,v.alphaMapTransform)),f.bumpMap&&(v.bumpMap.value=f.bumpMap,t(f.bumpMap,v.bumpMapTransform),v.bumpScale.value=f.bumpScale,f.side===Nn&&(v.bumpScale.value*=-1)),f.normalMap&&(v.normalMap.value=f.normalMap,t(f.normalMap,v.normalMapTransform),v.normalScale.value.copy(f.normalScale),f.side===Nn&&v.normalScale.value.negate()),f.displacementMap&&(v.displacementMap.value=f.displacementMap,t(f.displacementMap,v.displacementMapTransform),v.displacementScale.value=f.displacementScale,v.displacementBias.value=f.displacementBias),f.emissiveMap&&(v.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,v.emissiveMapTransform)),f.specularMap&&(v.specularMap.value=f.specularMap,t(f.specularMap,v.specularMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest);const m=e.get(f),y=m.envMap,x=m.envMapRotation;y&&(v.envMap.value=y,v.envMapRotation.value.setFromMatrix4(Db.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(iy),v.reflectivity.value=f.reflectivity,v.ior.value=f.ior,v.refractionRatio.value=f.refractionRatio),f.lightMap&&(v.lightMap.value=f.lightMap,v.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,v.lightMapTransform)),f.aoMap&&(v.aoMap.value=f.aoMap,v.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,v.aoMapTransform))}function o(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,f.map&&(v.map.value=f.map,t(f.map,v.mapTransform))}function a(v,f){v.dashSize.value=f.dashSize,v.totalSize.value=f.dashSize+f.gapSize,v.scale.value=f.scale}function l(v,f,m,y){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.size.value=f.size*m,v.scale.value=y*.5,f.map&&(v.map.value=f.map,t(f.map,v.uvTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,t(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function u(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.rotation.value=f.rotation,f.map&&(v.map.value=f.map,t(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,t(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function c(v,f){v.specular.value.copy(f.specular),v.shininess.value=Math.max(f.shininess,1e-4)}function h(v,f){f.gradientMap&&(v.gradientMap.value=f.gradientMap)}function d(v,f){v.metalness.value=f.metalness,f.metalnessMap&&(v.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,v.metalnessMapTransform)),v.roughness.value=f.roughness,f.roughnessMap&&(v.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,v.roughnessMapTransform)),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)}function p(v,f,m){v.ior.value=f.ior,f.diffuseRoughness>0&&(v.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),f.sheen>0&&(v.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),v.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(v.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,v.sheenColorMapTransform)),f.sheenRoughnessMap&&(v.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,v.sheenRoughnessMapTransform))),f.clearcoat>0&&(v.clearcoat.value=f.clearcoat,v.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(v.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,v.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(v.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Nn&&v.clearcoatNormalScale.value.negate())),f.dispersion>0&&(v.dispersion.value=f.dispersion),f.retroreflectivity>0&&(v.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(v.iridescence.value=f.iridescence,v.iridescenceIOR.value=f.iridescenceIOR,v.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(v.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,v.iridescenceMapTransform)),f.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),f.transmission>0&&(v.transmission.value=f.transmission,v.transmissionSamplerMap.value=m.texture,v.transmissionSamplerSize.value.set(m.width,m.height),f.transmissionMap&&(v.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,v.transmissionMapTransform)),v.thickness.value=f.thickness,f.thicknessMap&&(v.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=f.attenuationDistance,v.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(v.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(v.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=f.specularIntensity,v.specularColor.value.copy(f.specularColor),f.specularColorMap&&(v.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,v.specularColorMapTransform)),f.specularIntensityMap&&(v.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,f){f.matcap&&(v.matcap.value=f.matcap)}function M(v,f){const m=e.get(f).light;v.referencePosition.value.setFromMatrixPosition(m.matrixWorld),v.nearDistance.value=m.shadow.camera.near,v.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Fb(n,e,t,i){let r={},s={};function o(m,y){const x=y.program;i.uniformBlockBinding(m,x,r[m.id])}function a(m,y){let x=r[m.id];x===void 0&&(g(m),x=l(m),r[m.id]=x,m.addEventListener("dispose",v));const E=y.program;i.updateUBOMapping(m,E);const w=e.render.frame;s[m.id]!==w&&(u(m),s[m.id]=w)}function l(m){const y=n.createBuffer(),x=m.__size,E=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,x,E),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function u(m){const y=r[m.id],x=m.uniforms,E=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let w=0,_=x.length;w<_;w++){const S=x[w];if(Array.isArray(S))for(let N=0,R=S.length;N<R;N++)c(S[N],w,N,E);else c(S,w,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(m,y,x,E){if(d(m,y,x,E)===!0){const w=m.__offset,_=m.value;if(Array.isArray(_)){let S=0;for(let N=0;N<_.length;N++){const R=_[N],D=M(R,!0);h(R,m.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,m.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,m.__data)}}function h(m,y,x){typeof m=="number"||typeof m=="boolean"?y[x]=m:m.isMatrix3?(y[x]=m.elements[0],y[x+1]=m.elements[1],y[x+2]=m.elements[2],y[x+3]=0,y[x+4]=m.elements[3],y[x+5]=m.elements[4],y[x+6]=m.elements[5],y[x+7]=0,y[x+8]=m.elements[6],y[x+9]=m.elements[7],y[x+10]=m.elements[8],y[x+11]=0):ArrayBuffer.isView(m)?y.set(m.subarray(0,y.length-x),x):m.toArray(y,x)}function d(m,y,x,E){const w=m.value,_=y+"_"+x;if(Array.isArray(w)){E[_]===void 0&&(E[_]=[]);const S=E[_];let N=!1;for(let R=0;R<w.length;R++)p(w[R],S,R)===!0&&(N=!0);return N}return p(w,E,_)}function p(m,y,x){if(y[x]===void 0)return typeof m=="number"||typeof m=="boolean"?y[x]=m:ArrayBuffer.isView(m)?y[x]=m.slice():y[x]=m.clone(),!0;{const E=y[x];if(typeof m=="number"||typeof m=="boolean"){if(E!==m)return y[x]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(E.equals(m)===!1)return E.copy(m),!0}}return!1}function g(m){const y=m.uniforms;let x=0;const E=16;for(let _=0,S=y.length;_<S;_++){const N=Array.isArray(y[_])?y[_]:[y[_]];for(let R=0,D=N.length;R<D;R++){const T=N[R],L=Array.isArray(T.value)?T.value:[T.value],I=Array.isArray(y[_])||Array.isArray(T.value);let V=x;for(let H=0,W=L.length;H<W;H++){const C=L[H],U=M(C,I),k=x%E,j=k%U.boundary,ae=k+j;x+=j,ae!==0&&E-ae<U.storage&&(x+=E-ae),H===0&&(V=x),x+=U.storage}const K=T.type==="int"?Int32Array:T.type==="uint"?Uint32Array:Float32Array;T.__data=new K((x-V)/Float32Array.BYTES_PER_ELEMENT),T.__offset=V}}const w=x%E;return w>0&&(x+=E-w),m.__size=x,m.__cache={},this}function M(m,y){const x={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(x.boundary=4,x.storage=4):m.isVector2?(x.boundary=8,x.storage=8):m.isVector3||m.isColor?(x.boundary=16,x.storage=12):m.isVector4?(x.boundary=16,x.storage=16):m.isMatrix3?(x.boundary=16,x.storage=48):m.isMatrix4?(x.boundary=16,x.storage=64):m.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(x.boundary=16,x.storage=m.byteLength):je("WebGLRenderer: Unsupported uniform value type.",m),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function v(m){const y=m.target;y.removeEventListener("dispose",v),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function f(){for(const m in r)n.deleteBuffer(r[m]);r={},s={}}return{bind:o,update:a,dispose:f}}const Ob=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Oi=null;function Bb(){return Oi===null&&(Oi=new Lx(Ob,16,16,Es,Dn),Oi.name="DFG_LUT",Oi.minFilter=Vn,Oi.magFilter=Vn,Oi.wrapS=ur,Oi.wrapT=ur,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}class kb{constructor(e={}){const{canvas:t=y1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=ni}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const M=p,v=new Set([kp,Bp,Op]),f=new Set([ni,qi,Va,Mo,Dp,Up]),m=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let E=null,w=null;const _=[],S=[];let N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let D=!1,T=null,L=null,I=null,V=null;this._outputColorSpace=ei;let K=0,H=0,W=null,C=-1,U=null;const k=new Ft,j=new Ft;let ae=null;const X=new Ze(0);let se=0,ge=t.width,ve=t.height,xe=1,Ge=null,ft=null;const de=new Ft(0,0,ge,ve),De=new Ft(0,0,ge,ve);let Ye=!1;const ne=new Xa,pe=new Wp;let _e=!1,he=!1;const Re=new St,Je=new z,Q=new Ft,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ce=!1;function Le(){return W===null?xe:1}let F=i;function Ue(b,G){return t.getContext(b,G)}let ze,Qe,Me,dt,Oe,Ke,P,A,Y,fe,le,be,Ce,ie,oe,we,O,re,te,Pe,Te,B,Z;try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ap}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),F===null){const G="webgl2";if(F=Ue(G,b),F===null)throw Ue(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ue()}catch(b){throw t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),gt("WebGLRenderer: "+b.message),b}function ue(){ze=new HA(F),ze.init(),Te=new Cb(F,ze),Qe=new LA(F,ze,e,Te),Me=new bb(F,ze),Qe.reversedDepthBuffer&&d&&Me.buffers.depth.setReversed(!0),L=F.createFramebuffer(),I=F.createFramebuffer(),V=F.createFramebuffer(),dt=new XA(F),Oe=new db,Ke=new Rb(F,ze,Me,Oe,Qe,Te,dt),P=new GA(R),A=new Yw(F),B=new CA(F,A),Y=new VA(F,A,dt,B),fe=new YA(F,Y,A,B,dt),re=new qA(F,Qe,Ke),oe=new IA(Oe),le=new hb(R,P,ze,Qe,B,oe),be=new Ub(R,Oe),Ce=new mb,ie=new Mb(ze),O=new RA(R,P,Me,fe,g,l),we=new Ab(R,fe,Qe),Z=new Fb(F,dt,Qe,Me),te=new PA(F,ze,dt),Pe=new WA(F,ze,dt),dt.programs=le.programs,R.capabilities=Qe,R.extensions=ze,R.properties=Oe,R.renderLists=Ce,R.shadowMap=we,R.state=Me,R.info=dt}M!==ni&&(N=new KA(M,t.width,t.height,a,r,s));const q=new Nb(R,F);this.xr=q,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const b=ze.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=ze.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(b){b!==void 0&&(xe=b,this.setSize(ge,ve,!1))},this.getSize=function(b){return b.set(ge,ve)},this.setSize=function(b,G,ee=!0){if(q.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=b,ve=G,t.width=Math.floor(b*xe),t.height=Math.floor(G*xe),ee===!0&&(t.style.width=b+"px",t.style.height=G+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,b,G)},this.getDrawingBufferSize=function(b){return b.set(ge*xe,ve*xe).floor()},this.setDrawingBufferSize=function(b,G,ee){ge=b,ve=G,xe=ee,t.width=Math.floor(b*ee),t.height=Math.floor(G*ee),this.setViewport(0,0,b,G)},this.setEffects=function(b){if(M===ni){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let G=0;G<b.length;G++)if(b[G].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(k)},this.getViewport=function(b){return b.copy(de)},this.setViewport=function(b,G,ee,$){b.isVector4?de.set(b.x,b.y,b.z,b.w):de.set(b,G,ee,$),Me.viewport(k.copy(de).multiplyScalar(Le()).round())},this.getScissor=function(b){return b.copy(De)},this.setScissor=function(b,G,ee,$){b.isVector4?De.set(b.x,b.y,b.z,b.w):De.set(b,G,ee,$),Me.scissor(j.copy(De).multiplyScalar(Le()).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(b){Me.setScissorTest(Ye=b)},this.setOpaqueSort=function(b){Ge=b},this.setTransparentSort=function(b){ft=b},this.getClearColor=function(b){return b.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(b=!0,G=!0,ee=!0){let $=0;if(b){let J=!1;if(W!==null){const Ne=W.texture.format;J=v.has(Ne)}if(J){const Ne=W.texture.type,We=f.has(Ne),Ie=O.getClearColor(),ke=O.getClearAlpha(),$e=Ie.r,tt=Ie.g,lt=Ie.b;We?(m[0]=$e,m[1]=tt,m[2]=lt,m[3]=ke,F.clearBufferuiv(F.COLOR,0,m)):(y[0]=$e,y[1]=tt,y[2]=lt,y[3]=ke,F.clearBufferiv(F.COLOR,0,y))}else $|=F.COLOR_BUFFER_BIT}G&&($|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&($|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&F.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),T=b},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),O.dispose(),Ce.dispose(),ie.dispose(),Ke.dispose(),Oe.dispose(),P.dispose(),fe.dispose(),Y.dispose(),B.dispose(),Z.dispose(),le.dispose(),q.dispose(),q.removeEventListener("sessionstart",Ji),q.removeEventListener("sessionend",Di),qt.stop()};function ye(b){b.preventDefault(),A0("WebGLRenderer: Context Lost."),D=!0}function Ve(){A0("WebGLRenderer: Context Restored."),D=!1;const b=dt.autoReset,G=we.enabled,ee=we.autoUpdate,$=we.needsUpdate,J=we.type;ue(),dt.autoReset=b,we.enabled=G,we.autoUpdate=ee,we.needsUpdate=$,we.type=J}function Ee(b){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function nt(b){const G=b.target;G.removeEventListener("dispose",nt),wt(G)}function wt(b){Rt(b),Oe.remove(b)}function Rt(b){const G=Oe.get(b).programs;G!==void 0&&(G.forEach(function(ee){le.releaseProgram(ee)}),b.isShaderMaterial&&le.releaseShaderCache(b))}this.renderBufferDirect=function(b,G,ee,$,J,Ne){G===null&&(G=Ae);const We=J.isMesh&&J.matrixWorld.determinantAffine()<0,Ie=uy(b,G,ee,$,J);Me.setMaterial($,We);let ke=ee.index,$e=1;if($.wireframe===!0){if(ke=Y.getWireframeAttribute(ee),ke===void 0)return;$e=2}const tt=ee.drawRange,lt=ee.attributes.position;let Xe=tt.start*$e,ut=(tt.start+tt.count)*$e;Ne!==null&&(Xe=Math.max(Xe,Ne.start*$e),ut=Math.min(ut,(Ne.start+Ne.count)*$e)),ke!==null?(Xe=Math.max(Xe,0),ut=Math.min(ut,ke.count)):lt!=null&&(Xe=Math.max(Xe,0),ut=Math.min(ut,lt.count));const Yt=ut-Xe;if(Yt<0||Yt===1/0)return;B.setup(J,$,Ie,ee,ke);let Et,yt=te;if(ke!==null&&(Et=A.get(ke),yt=Pe,yt.setIndex(Et)),J.isMesh)$.wireframe===!0?(Me.setLineWidth($.wireframeLinewidth*Le()),yt.setMode(F.LINES)):yt.setMode(F.TRIANGLES);else if(J.isLine){let hn=$.linewidth;hn===void 0&&(hn=1),Me.setLineWidth(hn*Le()),J.isLineSegments?yt.setMode(F.LINES):J.isLineLoop?yt.setMode(F.LINE_LOOP):yt.setMode(F.LINE_STRIP)}else J.isPoints?yt.setMode(F.POINTS):J.isSprite&&yt.setMode(F.TRIANGLES);if(J.isBatchedMesh)if(ze.get("WEBGL_multi_draw"))yt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const hn=J._multiDrawStarts,qe=J._multiDrawCounts,An=J._multiDrawCount,vt=ke?A.get(ke).bytesPerElement:1,ts=Oe.get($).currentProgram.getUniforms();for(let dn=0;dn<An;dn++)ts.setValue(F,"_gl_DrawID",dn),yt.render(hn[dn]/vt,qe[dn])}else if(J.isInstancedMesh)yt.renderInstances(Xe,Yt,J.count);else if(ee.isInstancedBufferGeometry){const hn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,qe=Math.min(ee.instanceCount,hn);yt.renderInstances(Xe,Yt,qe)}else yt.render(Xe,Yt)};function Xt(b,G,ee,$){T!==null&&b.isNodeMaterial&&T.setObject($,b),_e===!0&&oe.setState(b,ee,!1),b.transparent===!0&&b.side===ti&&b.forceSinglePass===!1?(b.side=Nn,b.needsUpdate=!0,Uo(b,G,$),b.side=Xi,b.needsUpdate=!0,Uo(b,G,$),b.side=ti):Uo(b,G,$)}this.compile=function(b,G,ee=null){ee===null&&(ee=b),T!==null&&T.renderStart(b,G,ee),w=ie.get(ee),w.init(G),S.push(w),ee.traverseVisible(function(J){J.isLight&&J.layers.test(G.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),b!==ee&&b.traverseVisible(function(J){J.isLight&&J.layers.test(G.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),w.setupLights(),T!==null&&T.updateLights(w.state.lightsArray),he=this.localClippingEnabled,_e=oe.init(this.clippingPlanes,he),_e===!0&&oe.setGlobalState(this.clippingPlanes,G),T!==null&&we.render(w.state.shadowsArray,ee,G);const $=new Set;return b.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Ne=J.material;if(Ne)if(Array.isArray(Ne))for(let We=0;We<Ne.length;We++){const Ie=Ne[We];Xt(Ie,ee,G,J),$.add(Ie)}else Xt(Ne,ee,G,J),$.add(Ne)}),w=S.pop(),T!==null&&T.renderEnd(),$},this.compileAsync=function(b,G,ee=null){const $=this.compile(b,G,ee);return new Promise(J=>{function Ne(){if($.forEach(function(We){const ke=Oe.get(We).currentProgram;(ke===void 0||ke.isReady())&&$.delete(We)}),$.size===0){J(b);return}setTimeout(Ne,10)}ze.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let Tn=null;function Kn(b){Tn&&Tn(b)}function Ji(){qt.stop()}function Di(){qt.start()}const qt=new Yx;qt.setAnimationLoop(Kn),typeof self<"u"&&qt.setContext(self),this.setAnimationLoop=function(b){Tn=b,q.setAnimationLoop(b),b===null?qt.stop():qt.start()},q.addEventListener("sessionstart",Ji),q.addEventListener("sessionend",Di),this.render=function(b,G){if(G!==void 0&&G.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;T!==null&&T.renderStart(b,G);const ee=q.enabled===!0&&q.isPresenting===!0,$=N!==null&&(W===null||ee)&&N.begin(R,W);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(q.cameraAutoUpdate===!0&&q.updateCamera(G),G=q.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,G,W),w=ie.get(b,S.length),w.init(G),w.state.textureUnits=Ke.getTextureUnits(),S.push(w),Re.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?pe.setFromArrayCamera(G):ne.setFromProjectionMatrix(Re,Pi,G.reversedDepth),he=this.localClippingEnabled,_e=oe.init(this.clippingPlanes,he),E=Ce.get(b,_.length),E.init(),_.push(E),this.info.render.frame++,q.enabled===!0&&q.isPresenting===!0){const We=R.xr.getDepthSensingMesh();We!==null&&Jn(We,G,-1/0,R.sortObjects)}Jn(b,G,0,R.sortObjects),E.finish(),T!==null&&T.updateLights(w.state.lightsArray),R.sortObjects===!0&&E.sort(Ge,ft),ce=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,ce&&O.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),_e===!0&&oe.beginShadows();const J=w.state.shadowsArray;if(we.render(J,b,G),_e===!0&&oe.endShadows(),($&&N.hasRenderPass())===!1){const We=E.opaque,Ie=E.transmissive;if(w.setupLights(),G.isArrayCamera){const ke=G.cameras;if(Ie.length>0)for(let $e=0,tt=ke.length;$e<tt;$e++){const lt=ke[$e];li(We,Ie,b,lt)}ce&&O.render(b);for(let $e=0,tt=ke.length;$e<tt;$e++){const lt=ke[$e];_i(E,b,lt,lt.viewport)}}else Ie.length>0&&li(We,Ie,b,G),ce&&O.render(b),_i(E,b,G)}W!==null&&H===0&&(Ke.updateMultisampleRenderTarget(W),Ke.updateRenderTargetMipmap(W)),$&&N.end(R),b.isScene===!0&&b.onAfterRender(R,b,G),B.resetDefaultState(),C=-1,U=null,S.pop(),S.length>0?(w=S[S.length-1],Ke.setTextureUnits(w.state.textureUnits),_e===!0&&oe.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,T!==null&&T.renderEnd()};function Jn(b,G,ee,$){if(b.visible===!1)return;if(b.layers.test(G.layers)){if(b.isGroup)ee=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(G);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){const We=G.isArrayCamera?pe:ne;if(!b.frustumCulled||b.intersectsFrustum(We)){$&&Q.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Re);const Ie=fe.update(b),ke=b.material;ke.visible&&E.push(b,Ie,ke,ee,Q.z,null,G)}}else if(b.isMesh||b.isLine||b.isPoints){const We=G.isArrayCamera?pe:ne;if(!b.frustumCulled||b.intersectsFrustum(We)){const Ie=fe.update(b),ke=b.material;if($&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Q.copy(b.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Q.copy(Ie.boundingSphere.center)),Q.applyMatrix4(b.matrixWorld).applyMatrix4(Re)),Array.isArray(ke)){const $e=Ie.groups;for(let tt=0,lt=$e.length;tt<lt;tt++){const Xe=$e[tt],ut=ke[Xe.materialIndex];ut&&ut.visible&&E.push(b,Ie,ut,ee,Q.z,Xe,G)}}else ke.visible&&E.push(b,Ie,ke,ee,Q.z,null,G)}}}const Ne=b.children;for(let We=0,Ie=Ne.length;We<Ie;We++)Jn(Ne[We],G,ee,$)}function _i(b,G,ee,$){const{opaque:J,transmissive:Ne,transparent:We}=b;w.setupLightsView(ee),_e===!0&&oe.setGlobalState(R.clippingPlanes,ee),$&&Me.viewport(k.copy($)),J.length>0&&xi(J,G,ee),Ne.length>0&&xi(Ne,G,ee),We.length>0&&xi(We,G,ee),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function li(b,G,ee,$){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[$.id]===void 0){const Xe=ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[$.id]=new Un(1,1,{generateMipmaps:!0,type:Xe?Dn:ni,minFilter:Fr,samples:Math.max(4,Qe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}const Ne=w.state.transmissionRenderTarget[$.id],We=$.viewport||k;Ne.setSize(We.z*R.transmissionResolutionScale,We.w*R.transmissionResolutionScale);const Ie=R.getRenderTarget(),ke=R.getActiveCubeFace(),$e=R.getActiveMipmapLevel();R.setRenderTarget(Ne),R.getClearColor(X),se=R.getClearAlpha(),se<1&&R.setClearColor(16777215,.5),R.clear(),ce&&O.render(ee);const tt=R.toneMapping;R.toneMapping=hr;const lt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),w.setupLightsView($),_e===!0&&oe.setGlobalState(R.clippingPlanes,$),xi(b,ee,$),Ke.updateMultisampleRenderTarget(Ne),Ke.updateRenderTargetMipmap(Ne),ze.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let ut=0,Yt=G.length;ut<Yt;ut++){const Et=G[ut],{object:yt,geometry:hn,material:qe,group:An}=Et;if(qe.side===ti&&yt.layers.test($.layers)){const vt=qe.side;qe.side=Nn,qe.needsUpdate=!0,sm(yt,ee,$,hn,qe,An),qe.side=vt,qe.needsUpdate=!0,Xe=!0}}Xe===!0&&(Ke.updateMultisampleRenderTarget(Ne),Ke.updateRenderTargetMipmap(Ne))}R.setRenderTarget(Ie,ke,$e),R.setClearColor(X,se),lt!==void 0&&($.viewport=lt),R.toneMapping=tt}function xi(b,G,ee){const $=G.isScene===!0?G.overrideMaterial:null;for(let J=0,Ne=b.length;J<Ne;J++){const We=b[J],{object:Ie,geometry:ke,group:$e}=We;let tt=We.material;tt.allowOverride===!0&&$!==null&&(tt=$),Ie.layers.test(ee.layers)&&sm(Ie,G,ee,ke,tt,$e)}}function sm(b,G,ee,$,J,Ne){T!==null&&J.isNodeMaterial&&T.setObject(b,J),b.onBeforeRender(R,G,ee,$,J,Ne),b.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),J.onBeforeRender(R,G,ee,$,b,Ne),J.transparent===!0&&J.side===ti&&J.forceSinglePass===!1?(J.side=Nn,J.needsUpdate=!0,R.renderBufferDirect(ee,G,$,J,b,Ne),J.side=Xi,J.needsUpdate=!0,R.renderBufferDirect(ee,G,$,J,b,Ne),J.side=ti):R.renderBufferDirect(ee,G,$,J,b,Ne),b.onAfterRender(R,G,ee,$,J,Ne)}function om(b){let G=0;for(const ee of b)ee.texture!==null&&G++;return G}function Uo(b,G,ee){G.isScene!==!0&&(G=Ae);const $=Oe.get(b),J=w.state.lights,Ne=w.state.shadowsArray,We=J.state.version,Ie=le.getParameters(b,J.state,Ne,G,ee,w.state.lightProbeGridArray),ke=le.getProgramCacheKey(Ie);let $e=$.programs;$.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?G.environment:null,$.fog=G.fog;const tt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;$.envMap=P.get(b.envMap||$.environment,tt),$.envMapRotation=$.environment!==null&&b.envMap===null?G.environmentRotation:b.envMapRotation,$e===void 0&&(b.addEventListener("dispose",nt),$e=new Map,$.programs=$e,$.programVariants=new Map);let lt=$e.get(ke);if(lt!==void 0){if($.currentProgram===lt&&$.lightsStateVersion===We)return lm(b,Ie),lt}else Ie.uniforms=le.getUniforms(b),T!==null&&b.isNodeMaterial&&T.build(b,ee,Ie),b.onBeforeCompile(Ie,R),lt=le.acquireProgram(Ie,ke),$e.set(ke,lt),$.uniforms=Ie.uniforms;const Xe=$.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Xe.clippingPlanes=oe.uniform),lm(b,Ie),$.needsLights=fy(b),$.lightsStateVersion=We,$.needsLights&&(Xe.ambientLightColor.value=J.state.ambient,Xe.lightProbe.value=J.state.probe,Xe.sunLights.value=J.state.sun,Xe.sunLightShadows.value=J.state.sunShadow,Xe.directionalLights.value=J.state.directional,Xe.directionalLightShadows.value=J.state.directionalShadow,Xe.spotLights.value=J.state.spot,Xe.spotLightShadows.value=J.state.spotShadow,Xe.rectAreaLights.value=J.state.rectArea,Xe.ltc_1.value=J.state.rectAreaLTC1,Xe.ltc_2.value=J.state.rectAreaLTC2,Xe.pointLights.value=J.state.point,Xe.pointLightShadows.value=J.state.pointShadow,Xe.hemisphereLights.value=J.state.hemi,Xe.sunShadowMatrix.value=J.state.sunShadowMatrix,Xe.sunShadowCascade.value=J.state.sunShadowCascade,Xe.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Xe.spotLightMatrix.value=J.state.spotLightMatrix,Xe.spotLightMap.value=J.state.spotLightMap,Xe.pointShadowMatrix.value=J.state.pointShadowMatrix),$.numLightProbeGrids=om(w.state.lightProbeGridArray),$.currentProgram=lt,$.uniformsList=null,lt}function ly(b,G,ee,$,J){const Ne=Oe.get(b),We=Ne.currentProgram.id+","+$+","+J;let Ie=Ne.programVariants.get(We);return Ie===void 0?(Ie=Uo(b,G,ee),Ne.programVariants.set(We,Ie)):(Ne.currentProgram=Ie,Ne.uniformsList=null,Ne.outputColorSpace=$,Ne.toneMapping=J),Ie}function am(b){if(b.uniformsList===null){const G=b.currentProgram.getUniforms();b.uniformsList=wu.seqWithValue(G.seq,b.uniforms)}return b.uniformsList}function lm(b,G){const ee=Oe.get(b);ee.outputColorSpace=G.outputColorSpace,ee.batching=G.batching,ee.batchingColor=G.batchingColor,ee.instancing=G.instancing,ee.instancingColor=G.instancingColor,ee.instancingMorph=G.instancingMorph,ee.skinning=G.skinning,ee.morphTargets=G.morphTargets,ee.morphNormals=G.morphNormals,ee.morphColors=G.morphColors,ee.morphTargetsCount=G.morphTargetsCount,ee.numClippingPlanes=G.numClippingPlanes,ee.numIntersection=G.numClipIntersection,ee.vertexAlphas=G.vertexAlphas,ee.vertexTangents=G.vertexTangents,ee.toneMapping=G.toneMapping}function uy(b,G,ee,$,J){G.isScene!==!0&&(G=Ae),Ke.resetTextureUnits();const Ne=G.fog,We=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?G.environment:null,Ie=W===null?R.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:ct.workingColorSpace,ke=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,$e=P.get($.envMap||We,ke),tt=$.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,lt=!!ee.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Xe=!!ee.morphAttributes.position,ut=!!ee.morphAttributes.normal,Yt=!!ee.morphAttributes.color;let Et=hr;$.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Et=R.toneMapping);const yt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,hn=yt!==void 0?yt.length:0,qe=Oe.get($),An=w.state.lights;if(_e===!0&&(he===!0||b!==U)){const Lt=b===U&&$.id===C;oe.setState($,b,Lt)}let vt=!1,ts=!1;$.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==An.state.version||J.isBatchedMesh&&qe.batching===!1||!J.isBatchedMesh&&qe.batching===!0||J.isBatchedMesh&&qe.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&qe.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&qe.instancing===!1||!J.isInstancedMesh&&qe.instancing===!0||J.isSkinnedMesh&&qe.skinning===!1||!J.isSkinnedMesh&&qe.skinning===!0||J.isInstancedMesh&&qe.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&qe.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&qe.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&qe.instancingMorph===!1&&J.morphTexture!==null||qe.envMap!==$e||$.fog===!0&&qe.fog!==Ne||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==oe.numPlanes||qe.numIntersection!==oe.numIntersection)||qe.vertexAlphas!==tt||qe.vertexTangents!==lt||qe.morphTargets!==Xe||qe.morphNormals!==ut||qe.morphColors!==Yt||qe.morphTargetsCount!==hn||qe.numLightProbeGrids!==om(w.state.lightProbeGridArray)?vt=!0:(qe.outputColorSpace!==Ie||qe.toneMapping!==Et)&&(ts=!0):(vt=!0,qe.__version=$.version);let dn=qe.currentProgram;(vt===!0||ts===!0)&&(dn=ts===!0?ly($,G,J,Ie,Et):Uo($,G,J),T&&$.isNodeMaterial&&T.onUpdateProgram($,dn,qe));let ol=!1,yr=!1,ns=!1;const pt=dn.getUniforms(),on=qe.uniforms;if(Me.useProgram(dn.program)&&(ol=!0,yr=!0,ns=!0),$.id!==C&&(C=$.id,yr=!0),ol||U!==b){Me.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),pt.setValue(F,"projectionMatrix",b.projectionMatrix),pt.setValue(F,"viewMatrix",b.matrixWorldInverse);const tn=pt.map.cameraPosition;tn!==void 0&&tn.setValue(F,Je.setFromMatrixPosition(b.matrixWorld)),Qe.logarithmicDepthBuffer&&pt.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&pt.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),U!==b&&(U=b,yr=!0,ns=!0)}if(qe.needsLights&&(An.state.sunShadowMap.length>0&&pt.setValue(F,"sunShadowMap",An.state.sunShadowMap,Ke),An.state.directionalShadowMap.length>0&&pt.setValue(F,"directionalShadowMap",An.state.directionalShadowMap,Ke),An.state.spotShadowMap.length>0&&pt.setValue(F,"spotShadowMap",An.state.spotShadowMap,Ke),An.state.pointShadowMap.length>0&&pt.setValue(F,"pointShadowMap",An.state.pointShadowMap,Ke)),J.isSkinnedMesh){pt.setOptional(F,J,"bindMatrix"),pt.setOptional(F,J,"bindMatrixInverse");const Lt=J.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),pt.setValue(F,"boneTexture",Lt.boneTexture,Ke))}J.isBatchedMesh&&(pt.setOptional(F,J,"batchingTexture"),pt.setValue(F,"batchingTexture",J._matricesTexture,Ke),pt.setOptional(F,J,"batchingIdTexture"),pt.setValue(F,"batchingIdTexture",J._indirectTexture,Ke),pt.setOptional(F,J,"batchingColorTexture"),J._colorsTexture!==null&&pt.setValue(F,"batchingColorTexture",J._colorsTexture,Ke));const yi=ee.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&re.update(J,ee,dn),(yr||qe.receiveShadow!==J.receiveShadow)&&(qe.receiveShadow=J.receiveShadow,pt.setValue(F,"receiveShadow",J.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&G.environment!==null&&(on.envMapIntensity.value=G.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=Bb()),yr){if(pt.setValue(F,"toneMappingExposure",R.toneMappingExposure),qe.needsLights&&cy(on,ns),Ne&&$.fog===!0&&be.refreshFogUniforms(on,Ne),be.refreshMaterialUniforms(on,$,xe,ve,w.state.transmissionRenderTarget[b.id]),qe.needsLights&&qe.numLightProbeGrids>0){const Lt=x;let tn=0;for(const Zi of w.state.lightProbeGridArray)Zi.texture!==null&&(Lt.textures[tn]=Zi.texture,Lt.min[tn]=Zi.boundingBox.min,Lt.max[tn]=Zi.boundingBox.max,Lt.resolution[tn]=Zi.resolution,tn++);for(const Zi in Lt)Lt[Zi].length=tn;on.probesSH.value=Lt.textures,on.probesMin.value=Lt.min,on.probesMax.value=Lt.max,on.probesResolution.value=Lt.resolution}wu.upload(F,am(qe),on,Ke)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(wu.upload(F,am(qe),on,Ke),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&pt.setValue(F,"center",J.center),pt.setValue(F,"modelViewMatrix",J.modelViewMatrix),pt.setValue(F,"normalMatrix",J.normalMatrix),pt.setValue(F,"modelMatrix",J.matrixWorld),$.uniformsGroups!==void 0){const Lt=$.uniformsGroups;for(let tn=0,Zi=Lt.length;tn<Zi;tn++){const cm=Lt[tn];Z.update(cm,dn),Z.bind(cm,dn)}}return dn}function cy(b,G){b.ambientLightColor.needsUpdate=G,b.lightProbe.needsUpdate=G,b.sunLights.needsUpdate=G,b.sunLightShadows.needsUpdate=G,b.directionalLights.needsUpdate=G,b.directionalLightShadows.needsUpdate=G,b.pointLights.needsUpdate=G,b.pointLightShadows.needsUpdate=G,b.spotLights.needsUpdate=G,b.spotLightShadows.needsUpdate=G,b.rectAreaLights.needsUpdate=G,b.hemisphereLights.needsUpdate=G}function fy(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(b,G,ee){const $=Oe.get(b);$.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Oe.get(b.texture).__webglTexture=G,Oe.get(b.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:ee,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,G){const ee=Oe.get(b);ee.__webglFramebuffer=G,ee.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(b,G=0,ee=0){W=b,K=G,H=ee;let $=null,J=!1,Ne=!1;if(b){const Ie=Oe.get(b);if(Ie.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(F.FRAMEBUFFER,Ie.__webglFramebuffer),k.copy(b.viewport),j.copy(b.scissor),ae=b.scissorTest,Me.viewport(k),Me.scissor(j),Me.setScissorTest(ae),C=-1;return}else if(Ie.__webglFramebuffer===void 0)Ke.setupRenderTarget(b);else if(Ie.__hasExternalTextures)Ke.rebindTextures(b,Oe.get(b.texture).__webglTexture,Oe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const tt=b.depthTexture;if(Ie.__boundDepthTexture!==tt){if(tt!==null&&Oe.has(tt)&&(b.width!==tt.image.width||b.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(b)}}const ke=b.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Ne=!0);const $e=Oe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray($e[G])?$=$e[G][ee]:$=$e[G],J=!0):b.samples>0&&Ke.useMultisampledRTT(b)===!1?$=Oe.get(b).__webglMultisampledFramebuffer:Array.isArray($e)?$=$e[ee]:$=$e,k.copy(b.viewport),j.copy(b.scissor),ae=b.scissorTest}else k.copy(de).multiplyScalar(xe).floor(),j.copy(De).multiplyScalar(xe).floor(),ae=Ye;if(ee!==0&&($=L),Me.bindFramebuffer(F.FRAMEBUFFER,$)&&Me.drawBuffers(b,$),Me.viewport(k),Me.scissor(j),Me.setScissorTest(ae),J){const Ie=Oe.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ie.__webglTexture,ee)}else if(Ne){const Ie=G;for(let ke=0;ke<b.textures.length;ke++){const $e=Oe.get(b.textures[ke]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ke,$e.__webglTexture,ee,Ie)}}else if(b!==null&&ee!==0){const Ie=Oe.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ie.__webglTexture,ee)}C=-1};function um(b){const G=Oe.get(b);return(G.__readFormat!==b.format||G.__readType!==b.type)&&(G.__readFormat=b.format,G.__readType=b.type,G.__formatReadable=Qe.textureFormatReadable(b.format),G.__typeReadable=Qe.textureTypeReadable(b.type)),G}this.readRenderTargetPixels=function(b,G,ee,$,J,Ne,We,Ie=0){if(!(b&&b.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Oe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&We!==void 0&&(ke=ke[We],Array.isArray(ke)&&(ke=ke[0])),ke){Me.bindFramebuffer(F.FRAMEBUFFER,ke);try{const $e=b.textures[Ie],tt=$e.format,lt=$e.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ie);const Xe=um($e);if(Xe.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=b.width-$&&ee>=0&&ee<=b.height-J&&F.readPixels(G,ee,$,J,Te.convert(tt),Te.convert(lt),Ne)}finally{const $e=W!==null?Oe.get(W).__webglFramebuffer:null;Me.bindFramebuffer(F.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(b,G,ee,$,J,Ne,We,Ie=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Oe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&We!==void 0&&(ke=ke[We],Array.isArray(ke)&&(ke=ke[0])),ke)if(G>=0&&G<=b.width-$&&ee>=0&&ee<=b.height-J){Me.bindFramebuffer(F.FRAMEBUFFER,ke);const $e=b.textures[Ie],tt=$e.format,lt=$e.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ie);const Xe=um($e);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ut),F.bufferData(F.PIXEL_PACK_BUFFER,Ne.byteLength,F.STREAM_READ),F.readPixels(G,ee,$,J,Te.convert(tt),Te.convert(lt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const Yt=W!==null?Oe.get(W).__webglFramebuffer:null;Me.bindFramebuffer(F.FRAMEBUFFER,Yt);const Et=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await M1(F,Et,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ut),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ne),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ut),F.deleteSync(Et),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,G=null,ee=0){const $=Math.pow(2,-ee),J=Math.floor(b.image.width*$),Ne=Math.floor(b.image.height*$),We=G!==null?G.x:0,Ie=G!==null?G.y:0;Ke.setTexture2D(b,0),F.copyTexSubImage2D(F.TEXTURE_2D,ee,0,0,We,Ie,J,Ne),Me.unbindTexture()},this.copyTextureToTexture=function(b,G,ee=null,$=null,J=0,Ne=0){let We,Ie,ke,$e,tt,lt,Xe,ut,Yt;const Et=b.isCompressedTexture?b.mipmaps[Ne]:b.image;if(ee!==null)We=ee.max.x-ee.min.x,Ie=ee.max.y-ee.min.y,ke=ee.isBox3?ee.max.z-ee.min.z:1,$e=ee.min.x,tt=ee.min.y,lt=ee.isBox3?ee.min.z:0;else{const pt=Math.pow(2,-J);We=Math.floor(Et.width*pt),Ie=Math.floor(Et.height*pt),b.isDataArrayTexture?ke=Et.depth:b.isData3DTexture?ke=Math.floor(Et.depth*pt):ke=1,$e=0,tt=0,lt=0}$!==null?(Xe=$.x,ut=$.y,Yt=$.z):(Xe=0,ut=0,Yt=0);const yt=Te.convert(G.format),hn=Te.convert(G.type);let qe;G.isData3DTexture?(Ke.setTexture3D(G,0),qe=F.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ke.setTexture2DArray(G,0),qe=F.TEXTURE_2D_ARRAY):(Ke.setTexture2D(G,0),qe=F.TEXTURE_2D),Me.activeTexture(F.TEXTURE0),Me.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),Me.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Me.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);const An=Me.getParameter(F.UNPACK_ROW_LENGTH),vt=Me.getParameter(F.UNPACK_IMAGE_HEIGHT),ts=Me.getParameter(F.UNPACK_SKIP_PIXELS),dn=Me.getParameter(F.UNPACK_SKIP_ROWS),ol=Me.getParameter(F.UNPACK_SKIP_IMAGES);Me.pixelStorei(F.UNPACK_ROW_LENGTH,Et.width),Me.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Et.height),Me.pixelStorei(F.UNPACK_SKIP_PIXELS,$e),Me.pixelStorei(F.UNPACK_SKIP_ROWS,tt),Me.pixelStorei(F.UNPACK_SKIP_IMAGES,lt);const yr=b.isDataArrayTexture||b.isData3DTexture,ns=G.isDataArrayTexture||G.isData3DTexture;if(b.isDepthTexture){const pt=Oe.get(b),on=Oe.get(G),yi=Oe.get(pt.__renderTarget),Lt=Oe.get(on.__renderTarget);Me.bindFramebuffer(F.READ_FRAMEBUFFER,yi.__webglFramebuffer),Me.bindFramebuffer(F.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let tn=0;tn<ke;tn++)yr&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Oe.get(b).__webglTexture,J,lt+tn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Oe.get(G).__webglTexture,Ne,Yt+tn)),F.blitFramebuffer($e,tt,$e+We,tt+Ie,Xe,ut,Xe+We,ut+Ie,F.DEPTH_BUFFER_BIT,F.NEAREST);Me.bindFramebuffer(F.READ_FRAMEBUFFER,null),Me.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(J!==0||b.isRenderTargetTexture||Oe.has(b)){const pt=Oe.get(b),on=Oe.get(G);Me.bindFramebuffer(F.READ_FRAMEBUFFER,I),Me.bindFramebuffer(F.DRAW_FRAMEBUFFER,V);for(let yi=0;yi<ke;yi++)yr?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pt.__webglTexture,J,lt+yi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pt.__webglTexture,J),ns?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,on.__webglTexture,Ne,Yt+yi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,on.__webglTexture,Ne),J!==0?F.blitFramebuffer($e,tt,$e+We,tt+Ie,Xe,ut,Xe+We,ut+Ie,F.COLOR_BUFFER_BIT,F.NEAREST):ns?F.copyTexSubImage3D(qe,Ne,Xe,ut,Yt+yi,$e,tt,We,Ie):F.copyTexSubImage2D(qe,Ne,Xe,ut,$e,tt,We,Ie);Me.bindFramebuffer(F.READ_FRAMEBUFFER,null),Me.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ns?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(qe,Ne,Xe,ut,Yt,We,Ie,ke,yt,hn,Et.data):G.isCompressedArrayTexture?F.compressedTexSubImage3D(qe,Ne,Xe,ut,Yt,We,Ie,ke,yt,Et.data):F.texSubImage3D(qe,Ne,Xe,ut,Yt,We,Ie,ke,yt,hn,Et):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ne,Xe,ut,We,Ie,yt,hn,Et.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ne,Xe,ut,Et.width,Et.height,yt,Et.data):F.texSubImage2D(F.TEXTURE_2D,Ne,Xe,ut,We,Ie,yt,hn,Et);Me.pixelStorei(F.UNPACK_ROW_LENGTH,An),Me.pixelStorei(F.UNPACK_IMAGE_HEIGHT,vt),Me.pixelStorei(F.UNPACK_SKIP_PIXELS,ts),Me.pixelStorei(F.UNPACK_SKIP_ROWS,dn),Me.pixelStorei(F.UNPACK_SKIP_IMAGES,ol),Ne===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&F.generateMipmap(qe),Me.unbindTexture()},this.initRenderTarget=function(b){Oe.get(b).__webglFramebuffer===void 0&&Ke.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ke.setTextureCube(b,0):b.isData3DTexture?Ke.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ke.setTexture2DArray(b,0):Ke.setTexture2D(b,0),Me.unbindTexture()},this.resetState=function(){K=0,H=0,W=null,Me.reset(),B.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}}const st=[{name:"Copper",r:1,g:.27,b:.02,css:"#ff9a4a",angle:0,note:0},{name:"Cobalt",r:.04,g:.3,b:1,css:"#74b4ff",angle:Math.PI/2,note:1},{name:"Jade",r:.05,g:.85,b:.2,css:"#6bea8c",angle:Math.PI,note:2},{name:"Rose",r:1,g:.05,b:.42,css:"#ff7fb4",angle:-Math.PI/2,note:3}],Bn={r:.62,g:.6,b:.66,css:"#d5d2da"},ry=n=>Math.min(1,.42/(.21*n.r+.72*n.g+.07*n.b)),ht=Math.PI*2;function _s(n,e){let t=(e-n)%ht;return t>Math.PI&&(t-=ht),t<-Math.PI&&(t+=ht),t}const Nt=(n,e)=>Math.sin(n)*e,Dt=(n,e)=>-Math.cos(n)*e;function fo(n,e){const t=new il;if(n===0)return t.absarc(0,0,e*.95,0,ht,!1),t;let i;return n===1?i=[[-.86,-.86],[.86,-.86],[.86,.86],[-.86,.86]]:n===2?i=[[-1.08,-.74],[1.08,-.74],[0,1.13]]:i=[[-.36,-1],[.36,-1],[.36,-.36],[1,-.36],[1,.36],[.36,.36],[.36,1],[-.36,1],[-.36,.36],[-1,.36],[-1,-.36],[-.36,-.36]],i.forEach(([r,s],o)=>{o===0?t.moveTo(r*e,s*e):t.lineTo(r*e,s*e)}),t.closePath(),t}function Cd(n,e,t){const i=fo(n,e);return i.holes.push(new nc(fo(n,e*t).getPoints(24).reverse())),new To(i,24).rotateX(-Math.PI/2)}function Tg(n,e){const t=[];for(let i=0;i<8;i+=1){const r=i/8*ht,s=new il;s.absarc(0,0,n,r,r+ht/13,!1),s.absarc(0,0,n*e,r+ht/13,r,!0),s.closePath(),t.push(s)}return new To(t,8).rotateX(-Math.PI/2)}function sy(n){const e=new $p(n,1),t=e.attributes.position;for(let i=0;i<t.count;i+=1){const r=t.getX(i),s=t.getY(i),o=t.getZ(i),a=1+.24*Math.sin(r*11.3+1)*Math.cos(o*9.1)+.14*Math.sin(s*17.7+r*5.3);t.setXYZ(i,r*a,s*a*.85,o*a)}return e.computeVertexNormals(),e}const Ag=3.2,bg=.35,Nf=Math.PI/2;class zb{constructor(){this.angle=0,this.mould=0,this.px=0,this.py=1,this.gap=-1}reset(){this.angle=0,this.mould=0,this.px=0,this.py=1,this.gap=-1}face(e){this.mould=e,this.angle=st[e].angle}update(e){const{move:t,look:i}=e;if(Math.hypot(t.x,t.y)>bg){this.point(Math.atan2(t.x,t.y)),this.px=Math.sin(this.angle),this.py=Math.cos(this.angle);return}if(i.x===0&&i.y===0)return;this.px+=i.x*Ag,this.py+=i.y*Ag;const r=Math.hypot(this.px,this.py);r>1&&(this.px/=r,this.py/=r),r>bg&&this.point(Math.atan2(this.px,this.py))}point(e){const t=Math.round(e/Nf);let i=(t%4+4)%4;const r=_s(t*Nf,e);if(Math.abs(r)>Nf*.36){const s=(i+(r>0?1:3))%4,o=Math.min(i,s)*4+Math.max(i,s);(o===this.gap||i===this.mould)&&(i=o===this.gap?this.mould:s),this.gap=o,this.angle=st[i].angle+_s(st[i].angle,e)*.4}else this.gap=-1,this.angle=e;this.mould=i}}const io=146.83,Rg=[0,3,5,7,10,12,15,17,19,22,24],It=n=>io*Math.pow(2,Rg[Math.max(0,Math.min(Rg.length-1,n))]/12),ir=n=>io*Math.pow(2,n/12),Cg=[0,0,3,-2],Gb=[1,0,0,1,0,0,1,0,1,0,0,1,0,1,0,0],Kl=[0,7,12,7,15,12,7,12,0,7,12,19,15,12,7,3],Hb=.1;function Vb(n,e){const{ctx:t}=n.audio,i=t.createDynamicsCompressor();i.threshold.value=-9,i.knee.value=4,i.ratio.value=20,i.attack.value=.002,i.release.value=.12;const r=t.createGain();r.gain.value=.8,i.connect(r).connect(n.audio.out);const s=t.createGain();s.gain.value=1.1;const o=t.createDynamicsCompressor();o.threshold.value=-14,o.ratio.value=5,s.connect(o).connect(i);const a=t.createBuffer(2,Math.floor(t.sampleRate*1.7),t.sampleRate);for(let C=0;C<2;C+=1){const U=a.getChannelData(C);for(let k=0;k<U.length;k+=1)U[k]=(Math.random()*2-1)*Math.pow(1-k/U.length,3.5)}const l=t.createConvolver();l.buffer=a;const u=t.createGain();u.gain.value=.24,s.connect(l).connect(u).connect(o);const c=t.createBuffer(1,t.sampleRate*2,t.sampleRate),h=c.getChannelData(0);for(let C=0;C<h.length;C+=1)h[C]=Math.random()*2-1;const d=t.createGain();d.gain.value=0,d.connect(i);const p=t.createBufferSource();p.buffer=c,p.loop=!0;const g=t.createBiquadFilter();g.type="lowpass",g.frequency.value=220;const M=t.createGain();M.gain.value=.5,p.connect(g).connect(M).connect(d),p.start();const v=t.createOscillator();v.frequency.value=.17;const f=t.createGain();f.gain.value=.16,v.connect(f).connect(M.gain),v.start();const m=t.createBiquadFilter();m.type="lowpass",m.frequency.value=180,m.Q.value=3;const y=t.createGain();y.gain.value=.13,m.connect(y).connect(d);for(const[C,U]of[[.5,-6],[.5,7],[.75,0]]){const k=t.createOscillator();k.type="sawtooth",k.frequency.value=io*C,k.detune.value=U,k.connect(m),k.start()}const x=t.createGain();x.gain.value=.8;const E=t.createDynamicsCompressor();E.threshold.value=-16,E.ratio.value=4,x.connect(E).connect(i),x.connect(l);const w=(C,U)=>{const k=t.currentTime;x.gain.cancelScheduledValues(k),x.gain.setTargetAtTime(C,k,.02),x.gain.setTargetAtTime(.8,k+U,.35)},_=(C,U,k,j,ae,X,se)=>{const ge=t.createOscillator();ge.type=U,ge.frequency.setValueAtTime(k,se),ge.frequency.exponentialRampToValueAtTime(Math.max(20,j),se+ae);const ve=t.createGain();ve.gain.setValueAtTime(1e-4,se),ve.gain.exponentialRampToValueAtTime(X,se+.004),ve.gain.exponentialRampToValueAtTime(1e-4,se+ae),ge.connect(ve).connect(C),ge.start(se),ge.stop(se+ae+.02)},S=(C,U,k,j,ae,X,se,ge)=>{const ve=t.createBufferSource();ve.buffer=c,ve.loop=!0;const xe=t.createBiquadFilter();xe.type=U,xe.Q.value=ae,xe.frequency.setValueAtTime(k,ge),xe.frequency.exponentialRampToValueAtTime(Math.max(30,j),ge+X);const Ge=t.createGain();Ge.gain.setValueAtTime(1e-4,ge),Ge.gain.exponentialRampToValueAtTime(se,ge+.008),Ge.gain.exponentialRampToValueAtTime(1e-4,ge+X),ve.connect(xe).connect(Ge).connect(C),ve.start(ge,Math.random()*1.2),ve.stop(ge+X+.02)},N=[-3,-2,-1,0,1,2,3].map(C=>{const U=t.createStereoPanner();return U.pan.value=C*.24,U.connect(s),U});let R=N[3];const D=C=>{R=N[3+Math.max(-3,Math.min(3,Math.round(C/1.5)))]},T=(C,U,k,j,ae,X=0)=>_(R,C,U,k,j,ae,t.currentTime+X),L=(C,U,k,j,ae,X,se=0)=>S(R,C,U,k,j,ae,X,t.currentTime+se),I=(C,U)=>{_(x,"sine",118,42,.26,.62*U,C),S(x,"lowpass",900,140,.7,.09,.3*U,C);for(const[k,j]of[[1,.05],[2.76,.03],[5.4,.015]])_(x,"sine",392*k,390*k,.22/Math.sqrt(k),j*U,C);e()},V=(C,U,k,j)=>{const ae=t.createOscillator();ae.type="sawtooth",ae.frequency.value=U;const X=t.createBiquadFilter();X.type="lowpass",X.Q.value=6,X.frequency.setValueAtTime(j,C),X.frequency.exponentialRampToValueAtTime(110,C+k);const se=t.createGain();se.gain.setValueAtTime(1e-4,C),se.gain.exponentialRampToValueAtTime(.26,C+.008),se.gain.exponentialRampToValueAtTime(1e-4,C+k),ae.connect(X).connect(se).connect(x),ae.start(C),ae.stop(C+k+.02)},K=(C,U,k,j)=>{const ae=C%16,X=Cg[Math.floor(C/16)%Cg.length];if(!j.playing){ae===0&&I(U,.42),ae===8&&C%32===8&&_(x,"triangle",ir(X),ir(X),1.6,.07,U);return}const{level:se}=j;(ae===0||ae===8||se>=4&&ae===4||se>=4&&ae===12||se>=2&&ae===14&&C>=48)&&I(U,ae===0?1:.72),(ae===4||ae===12)&&(S(x,"bandpass",2400,1500,1.2,.12,.2,U),_(x,"sine",1180,1170,.12,.035,U)),Gb[ae]>0&&V(U,ir(X-12),k*2.2,420+Math.min(1500,se*140)),se>=1&&(se>=3||ae%2===0)&&_(x,"triangle",ir(X+Kl[ae]),ir(X+Kl[ae]),k*1.8,ae%4===0?.11:.07,U),se>=2&&ae%2===0&&S(x,"highpass",7e3,8e3,.7,ae%4===2?.07:.03,.055,U),se>=5&&ae%8===0&&_(x,"square",ir(X+Kl[C/8%16]+12),ir(X+Kl[C/8%16]+12),k*5,.022,U),j.danger&&ae%4===2&&_(x,"square",ir(X-11),ir(X-12),k*1.6,.06,U)};let H=0,W=0;return{update(C){if(t.state!=="running")return;const U=t.currentTime,{heat:k,playing:j}=C;d.gain.setTargetAtTime(j?.36:.26,U,.4),g.frequency.setTargetAtTime(200+Math.min(900,(k-1)*260),U,.5),m.frequency.setTargetAtTime(170+Math.min(700,(k-1)*190),U,.5);const ae=15/(j?Math.min(172,96+(k-1)*58):64);for(H<U&&(H=U+.01);H<U+Hb;)K(W,H,ae,C),H+=ae,W=(W+1)%64},start(){W=0,H=0,D(0),T("triangle",It(0),It(0),.3,.2),T("triangle",It(3),It(3),.5,.2,.1)},drop(C,U,k){if(D(k),U){L("bandpass",420,190,3,C,.07);return}T("sine",1250,520,C,.016)},swing(){D(0),L("bandpass",500,1700,1.4,.15,.3)},whiff(C){D(0),L("lowpass",C?700:900,200,.8,C?.34:.18,C?.3:.14),C&&T("triangle",120,62,.26,.25)},ricochet(C,U){D(U),w(.45,.12);const k=It(C+3)*2;for(const[j,ae]of[[1,.34],[1.5,.2],[2.76,.16],[5.4,.08]])T("sine",k*j,k*j*1.004,1.1/Math.sqrt(j),ae);L("highpass",2400,7e3,.7,.16,.42),T("sine",240,48,.2,.7)},bounce(C,U){D(U);const k=It(C+5)*2;for(const[j,ae]of[[1,.24],[2.4,.14],[4.1,.08]])T("sine",k*j,k*j,.45/Math.sqrt(j),ae);L("highpass",4e3,6500,.7,.06,.26)},slag(C,U){if(D(U),L("lowpass",C?3200:1100,180,.7,C?.3:.24,.55),L("bandpass",1500,500,2,.12,.35,.03),C){T("triangle",It(5),It(5),.25,.2,.03);return}w(.3,.3),T("square",104,58,.3,.2),T("sine",88,40,.3,.6)},crumble(C){D(C),L("lowpass",700,160,.8,.22,.12)},sweep(){D(0),[2,4,6,8].forEach((C,U)=>{T("triangle",It(C),It(C),.3,.18,U*.06)}),L("bandpass",700,4200,.9,.5,.12)},best(){D(0),[3,5,7,10].forEach((C,U)=>{T("triangle",It(C),It(C),.4,.2,U*.09),T("sine",It(C)*2,It(C)*2,.5,.08,U*.09)})},strike(C,U,k){D(k);const j=It(C+3)*1.5,ae=U?.95:.5;for(const[X,se]of[[1,.3],[2.32,.18],[3.87,.11],[5.61,.07]])T("sine",j*X,j*X*.997,ae/Math.sqrt(X),se*(U?1.15:.85));L("highpass",3200,5200,.7,.07,.34),T("sine",180,60,.1,.4)},pour(C,U,k){D(k),L("bandpass",2600,500,.8,.4,.16),L("highpass",6200,3e3,.6,.55,.05,.06);const j=Math.min(6,Math.floor(U/4))+C%2;T("triangle",It(j+2),It(j+2),.28,.2,.02),T("sine",It(j+4),It(j+4),.34,.14,.08)},reject(C){D(C),T("square",150,92,.2,.12),T("square",159,97,.2,.1)},spill(C,U){D(U),w(.2,.45),T("sine",130,34,.4,.75),L("lowpass",900,160,.8,.28,.5),L("highpass",5200,2600,.6,.9,.12,.05),T("sawtooth",io*(C>1?.94:1.06),io*.7,.45,.1)},chain(C){D(0);for(let U=0;U<3;U+=1)T("triangle",It(U*2+Math.min(4,C-2)),It(U*2+Math.min(4,C-2)),.22,.15,.1+U*.07)},step(C){D(0);const U=io*Math.pow(2,C%12/12);for(const k of[0,.22])T("sawtooth",U*1.5,U*1.5,.18,.12,k),T("sawtooth",U*1.51,U*1.51,.18,.1,k);L("bandpass",300,2600,.8,.8,.2)},over(){D(0),w(.05,1.6),[4,3,1,0].forEach((C,U)=>T("triangle",It(C),It(C)*.98,.5,.22,.12+U*.17)),T("sine",70,28,1.3,.6,.1),L("lowpass",1400,90,.7,1.6,.22,.1)}}}function Wb(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Wt;l.morphTargetsRelative=a;let u=0;for(let c=0;c<n.length;++c){const h=n[c];let d=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in h.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(h.attributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in h.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(h.morphAttributes[g]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,g,c),u+=g}}if(t){let c=0;const h=[];for(let d=0;d<n.length;++d){const p=n[d].index;for(let g=0;g<p.count;++g)h.push(p.getX(g)+c);c+=n[d].attributes.position.count}l.setIndex(h)}for(const c in s){const h=Pg(s[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(const c in o){const h=o[c][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<h;++d){const p=[];for(let M=0;M<o[c].length;++M)p.push(o[c][M][d]);const g=Pg(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}}return l}function Pg(n){let e,t,i,r=-1,s=0;for(let u=0;u<n.length;++u){const c=n[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}const o=new e(s),a=new wn(o,t,i);let l=0;for(let u=0;u<n.length;++u){const c=n[u];if(c.isInterleavedBufferAttribute){const h=l/t;for(let d=0,p=c.count;d<p;d++)for(let g=0;g<t;g++){const M=c.getComponent(d,g);a.setComponent(d+h,g,M)}}else o.set(c.array,l);l+=c.count*t}return r!==void 0&&(a.gpuType=r),a}class Lg{constructor(){this.parts=new Map,this.at=new Ht}add(e,t,i,r,s,o=0,a){const l=e.index?e.toNonIndexed():e;this.at.position.set(i,r,s),this.at.rotation.y=o,this.at.updateMatrix(),l.applyMatrix4(this.at.matrix),a&&l.applyMatrix4(a);const u=this.parts.get(t);u?u.push(l):this.parts.set(t,[l])}build(e,t=!0){const i=[];return this.parts.forEach((r,s)=>{const o=new Mt(Wb(r),s);o.castShadow=t,o.receiveShadow=t,e.add(o),i.push(o)}),this.parts.clear(),i}}const Jl=-.3,Df=13;function Xb(n,e,t,i,r){const{iron:s,dark:o,hot:a}=i,l=(M,v,f,m,y,x)=>{const E=new Mt(M,v);return E.position.set(f,m,y),E.castShadow=!0,E.receiveShadow=!0,x.add(E),E},u=[-1,1].map(M=>{const v=new Kt;v.position.set(Nt(M*2.2,10.1),Jl,Dt(M*2.2,10.1)),v.rotation.y=M*.32,v.updateMatrix();const{matrix:f}=v;t.add(new Ct(3.9,.22,1.5),o,M*-.5,.11,0,0,f),t.add(new zt(.42,.56,.62,8),s,M*-1.7,.5,0,Math.PI/8,f),t.add(new Ct(.95,.16,.72),s,M*-1.7,.86,0,0,f);for(const w of[-.42,.42])t.add(new Ct(.5,1.4,.2),s,M*.55,.85,w,0,f),t.add(new zt(.2,.2,.12,12).rotateX(Math.PI/2),o,M*.55,1.35,w*1.32,0,f);e.add(v);const m=l(new Ct(.62,.13,.3),a,M*-1.7,1,0,v);m.castShadow=!1;const y=new Kt;y.position.set(M*.55,1.35,0),v.add(y),l(new Ct(3,.24,.32),o,M*-.95,0,0,y);for(const w of[-.35,-1.4])l(new Ct(.14,.31,.39),s,M*w,0,0,y);l(new zt(.3,.34,.62,10),s,M*-2.25,.02,0,y);const x=new Kt;x.position.set(M*1.45,.95,0),v.add(x),l(new xn(.72,.1,8,28),s,0,0,0,x);for(let w=0;w<3;w+=1)l(new Ct(1.4,.1,.09),o,0,0,0,x).rotation.z=w/3*Math.PI;l(new zt(.16,.16,.34,10).rotateX(Math.PI/2),s,0,0,0,x);const E=m.getWorldPosition(new z);return{side:M,beam:y,wheel:x,at:E}});for(const M of[-.42,.42])t.add(new Ct(44,.1,.09),s,0,Jl+.13,Df+M);for(let M=-26;M<=26;M+=1)t.add(new Ct(.24,.08,1.35),o,M*.82,Jl+.04,Df);const c=new Kt;c.position.set(0,Jl,Df),e.add(c),l(new Ct(1.9,.12,1.02),s,0,.42,0,c);for(const M of[-.5,.5])l(new Ct(1.9,.42,.07),o,0,.66,M,c);for(const M of[-.94,.94])l(new Ct(.07,.42,1.02),o,M,.66,0,c);for(let M=0;M<5;M+=1)l(new Ct(.26,.2,.72),a,-.68+M*.34,.66+M%2*.07,0,c);const h=[-.6,.6].flatMap(M=>[-.42,.42].map(v=>l(new zt(.2,.2,.1,14).rotateX(Math.PI/2),s,M,.3,v,c)));let d=0,p=1,g=!1;return{blow(){g=!0},update(M){if(d+=M,g){if(p-=M*14,p<=0){p=0,g=!1;for(const{at:m}of u)r(m.x,m.y+.1,m.z)}}else p+=(1-p)*(1-Math.exp(-M*5));const v=n.reducedMotion?.3:1;for(const{side:m,beam:y,wheel:x}of u)y.rotation.z=m*-(.02+p*.3),x.rotation.z=-m*d*2.4*v;const f=Math.sin(d*.16)*7.5;for(const m of h)m.rotation.z=-f/.2;c.position.x=f}}}const ps=1.8,yn=1.1,ln=4.6,ki=.62,cs=3,Uf=9.4,qb=3.35,Ff=.17,Ig=1.36,Ng=.13,Yb=.17,$b=.4,Kb=.14,Jb=.06,Zb=.13,Dg=.04,Ug=.095,Qb=.5,jb=75,Fg=.72,eR=.13,tR=1.2,Og=.33,nR=40,iR=.45,rR=12,ic=16,sR=200,Sa=[{id:"easy",name:"Easy",start:1,rise:.1,pairsFrom:1,slagFrom:2,threesFrom:3,pay:1},{id:"hard",name:"Hard",start:1.25,rise:.12,pairsFrom:0,slagFrom:1,threesFrom:2,pay:1.5},{id:"max",name:"Max",start:1.5,rise:.15,pairsFrom:0,slagFrom:0,threesFrom:1,pay:2}];class Zl{constructor(e,t,i=Sa[0]){this.events=e,this.random=t,this.shift=i,this.time=0,this.score=0,this.chain=0,this.bestChain=0,this.poured=0,this.perfects=0,this.ricochets=0,this.smashed=0,this.sweeps=0,this.level=0,this.onFloor=0,this.over=!1,this.lastSpill="missed",this.ingots=[],this.nextBeat=2.5,this.biggest=1,this.slagSeen=!1,this.power=!1,this.swinging=!1,this.lastMetal=-1,this.swingFor=0,this.busy=0,this.buffered=0,this.landed=!1,this.side=1}get heat(){return this.shift.start+this.level*this.shift.rise}get fallSpeed(){return qb*this.heat}get multiplier(){return Math.min(8,1+Math.floor(this.chain/4))}get progress(){return 1-1/(1+this.time/60)}update(e,t,i,r){if(!this.over){this.time+=e;const s=Math.floor(this.time/rR);s>this.level&&(this.level=s,this.events.step(this.news())),this.schedule()}for(const s of this.ingots)this.move(s,e);this.ingots=this.ingots.filter(s=>s.phase!=="gone"),this.swing(e,t,i,r)}news(){return this.level===this.shift.pairsFrom?"pairs":this.level===this.shift.slagFrom?"slag":this.level===this.shift.threesFrom?"threes":"faster"}schedule(){const e=this.fallSpeed,t=(Uf-yn)/e;if(this.time+t/Fg<this.nextBeat)return;const i=this.waveSize();this.biggest=Math.max(this.biggest,i);const r=.82/Math.pow(this.heat,.85);let s=Math.max(0,this.nextBeat-this.time-t);const o=this.slagPlace(),a=s;o==="before"&&(s+=this.slagSeen?Og:.8);let l=this.pickMetal(-1);const u=l;let c=this.random()<.5?-1:1;for(let h=0;h<i;h+=1)h>0&&(c=-c,this.random()>=.28?(s+=r,l=this.pickMetal(l)):h>1&&(s+=r)),this.ingots.push(this.make(l,c,s,e));if(this.lastMetal=l,o!=="none"){let h=a,d=st[u].angle;o==="after"?(s+=Og,h=s,d=st[l].angle):o==="behind"&&(h=s,d=st[l].angle+Math.PI);const p=e*Fg,g=this.make(0,0,h+t-(Uf-yn)/p,p);g.slag=!0,g.phi=d+(this.random()-.5)*.7,g.x=Nt(g.phi,ps),g.z=Dt(g.phi,ps),this.ingots.push(g),this.slagSeen=!0}this.nextBeat=this.time+t+s+1.95/Math.pow(this.heat,1.15)}slagPlace(){if(this.level<this.shift.slagFrom)return"none";if(!this.slagSeen)return"before";if(this.random()>Math.min(.5,.26+(this.level-this.shift.slagFrom)*.03))return"none";const e=this.random();return e<.4?"before":e<.72?"after":"behind"}waveSize(){if(this.level<this.shift.pairsFrom)return 1;if(this.biggest<2)return 2;if(this.level>=this.shift.threesFrom&&this.biggest<3)return 3;const e=this.random(),t=this.level<this.shift.threesFrom?0:Math.min(.6,.12+(this.level-this.shift.threesFrom)*.06),i=Math.min(.6,.3+(this.level-this.shift.pairsFrom)*.1);return e<t?3:e<t+i?2:1}pickMetal(e){const t=e>=0?e:this.random()<.6?this.lastMetal:-1;let i=Math.floor(this.random()*st.length)%st.length;return i===t&&(i=(i+1+Math.floor(this.random()*(st.length-1)))%st.length),i}make(e,t,i,r){const s=st[e].angle+t*(.42+this.random()*.62);return{slag:!1,metal:e,phase:"wait",delay:i,phi:s,speed:r,x:Nt(s,ps),y:Uf,z:Dt(s,ps),fx:0,fy:0,fz:0,tx:0,ty:0,tz:0,along:0,lasts:1,arc:0,mould:-1,bounce:-1,swept:!1,grade:"rough",paired:!1,rested:0,seed:this.random()}}move(e,t){if(e.phase==="wait"){if(e.delay-=t,e.delay>0)return;e.phase="fall",e.y+=e.delay*e.speed,this.events.drop(e)}else if(e.phase==="fall"){if(e.y-=e.speed*t,e.y>Ff)return;if(e.slag){e.phase="gone",this.events.crumble(e);return}this.lastSpill="missed",this.spill(e)}else if(e.phase==="fly"){e.along=Math.min(1,e.along+t/e.lasts);const i=e.along;e.x=e.fx+(e.tx-e.fx)*i,e.y=e.fy+(e.ty-e.fy)*i+4*e.arc*i*(1-i),e.z=e.fz+(e.tz-e.fz)*i,i>=1&&this.arrive(e)}else e.phase==="floor"&&(e.rested+=t)}launch(e,t,i,r,s,o){e.phase="fly",e.fx=e.x,e.fy=e.y,e.fz=e.z,e.tx=t,e.ty=i,e.tz=r,e.along=0,e.lasts=s,e.arc=o}arrive(e){if(e.bounce>=0){this.events.bounce(e),e.bounce=-1,this.toMould(e,e.mould,.38,1.5);return}if(e.mould<0){this.lastSpill="wrong",this.spill(e);return}if(e.mould!==e.metal){this.events.reject(e);const s=st[e.mould].angle+(e.seed<.5?-.5:.5);e.mould=-1,this.launch(e,Nt(s,3.2),Ff,Dt(s,3.2),.42,1.1);return}if(e.phase="gone",this.over)return;if(e.swept){this.events.pour(e,0);return}const t=e.grade==="ricochet",i=t?jb:e.grade==="perfect"?25:e.grade==="clean"?15:10,r=this.earn(i+(e.paired?10:0));this.poured+=1,e.grade==="perfect"&&(this.perfects+=1),t&&(this.ricochets+=1),this.events.pour(e,r),this.link(t?2:1)}earn(e){const t=Math.round(e*this.multiplier*this.shift.pay);return this.score+=t,t}link(e){const t=this.multiplier;if(this.chain+=e,this.sweeps+=e,this.bestChain=Math.max(this.bestChain,this.chain),this.multiplier>t&&this.events.chain(this.multiplier),this.sweeps<ic)return;this.sweeps-=ic;let i=null;for(const r of this.ingots)r.phase==="floor"&&(!i||r.rested<i.rested)&&(i=r);if(!i){this.events.sweep(null,this.earn(sR));return}this.onFloor-=1,i.swept=!0,i.mould=i.metal,this.toMould(i,i.metal,.6,2.2),this.events.sweep(i,0)}unlink(){this.chain=0,this.sweeps=0}toMould(e,t,i,r){const s=st[t].angle;this.launch(e,Nt(s,ln),ki,Dt(s,ln),i/Math.pow(this.heat,.3),r)}spill(e){if(e.phase="floor",e.y=Ff,e.rested=0,!this.over&&(this.onFloor+=1,this.unlink(),this.nextBeat+=.35,this.onFloor>=cs&&(this.over=!0),this.events.spill(e),!!this.over))for(const t of this.ingots)t.phase!=="floor"&&(t.phase!=="wait"&&!t.slag&&this.events.fade(t),t.phase="gone")}cool(e){for(const t of this.ingots)t.phase==="floor"&&(t.rested+=e)}swing(e,t,i,r){this.busy=Math.max(0,this.busy-e),this.buffered=i||r?Kb:Math.max(0,this.buffered-e),(i||r)&&(this.power=r),!this.over&&(this.buffered>0&&this.busy<=0&&this.swingFor<=0&&(this.buffered=0,this.swinging=this.power,this.swingFor=this.swinging?Dg:Ng,this.landed=!1,this.side=-this.side,this.events.swing(this.side,this.swinging)),!(this.swingFor<=0)&&(this.swinging?this.ricochet(t):this.meet(t),this.swingFor-=e,this.landed?(this.swingFor=0,this.busy=Math.max(this.busy,Yb)):this.swingFor<=0&&(this.busy=this.swinging?Qb-Dg:$b-Ng,this.events.whiff(this.swinging))))}lumps(e,t){return this.ingots.filter(i=>i.slag&&i.phase==="fall"&&Math.abs(i.y-yn)<=i.speed*t&&Math.abs(_s(st[e].angle,i.phi))<=tR)}meet(e){const t=this.lumps(e,eR);if(t.length>0){this.landed=!0,this.busy=iR,this.unlink();for(const r of t)r.phase="gone",this.events.slag(r,0);return}const i=this.ingots.filter(r=>{if(r.phase!=="fall"||r.slag)return!1;const s=Math.max(.8,r.speed*.115);return r.y<yn+s&&r.y>Math.max(.24,yn-s)&&Math.abs(_s(st[e].angle,r.phi))<=Ig});for(const r of this.sameMetal(i,e)){const s=Math.abs(r.y-yn)/r.speed;r.grade=s<=Jb?"perfect":s<=Zb?"clean":"rough",r.mould=e,this.toMould(r,e,.42,1),this.events.strike(r)}}ricochet(e){for(const i of this.lumps(e,Ug))this.landed=!0,i.phase="gone",this.smashed+=1,this.events.slag(i,this.earn(nR)),this.link(1);const t=this.ingots.filter(i=>i.phase==="fall"&&!i.slag&&Math.abs(i.y-yn)<=i.speed*Ug&&Math.abs(_s(st[e].angle,i.phi))<=Ig);for(const i of this.sameMetal(t,e))i.grade="ricochet",i.mould=e,i.bounce=(e+2)%st.length,this.toMould(i,i.bounce,.3,1.7),this.events.strike(i)}sameMetal(e,t){if(e.length===0)return e;const i=e.find(s=>s.metal===t)??e.reduce((s,o)=>o.y<s.y?o:s),r=e.filter(s=>s.metal===i.metal);this.landed=!0;for(const s of r)s.paired=r.length>1;return r}}function oR(n){let e=null;for(const r of n.ingots)r.phase!=="fall"||r.slag||r.y<.4||(!e||(r.y-yn)/r.speed<(e.y-yn)/e.speed)&&(e=r);if(!e)return{facing:-1,press:!1,power:!1};const t=(e.y-yn)/e.speed<.02,i=e.seed<.3;return{facing:e.metal,press:t&&!i,power:t&&i}}function $i(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Yn(n,e,t,i){const r=n.canvas2d(e,t),s=r.getContext("2d");return s.fillStyle=i,s.fillRect(0,0,e,t),{canvas:r,ctx:s}}function $n(n,e,t){const i=new Z1(n.canvas);return e&&(i.colorSpace=ei),t&&(i.wrapS=Ha,i.wrapT=Ha),i.anisotropy=4,i}function As(n,e,t,i,r,s,o){for(let a=0;a<i;a+=1){const l=t()*e,u=t()*e,c=e*(.02+t()*.12),h=t()<.6?s:o;for(const d of[-e,0,e])for(const p of[-e,0,e]){const g=l+d,M=u+p;if(g+c<0||g-c>e||M+c<0||M-c>e)continue;const v=n.createRadialGradient(g,M,0,g,M,c);v.addColorStop(0,h),v.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=v,n.fillRect(g-c,M-c,c*2,c*2)}}n.lineWidth=1;for(let a=0;a<r;a+=1){const l=t()*e,u=t()*e,c=t()*ht,h=e*(.01+t()*.05);n.strokeStyle=t()<.5?s:o,n.beginPath(),n.moveTo(l,u),n.lineTo(l+Math.cos(c)*h,u+Math.sin(c)*h),n.stroke()}}function rc(n,e){const t=[],i=[],r=[];for(let o=0;o<n*n;o+=1)t.push(.12+e()*.76),i.push(.12+e()*.76),r.push(e());const s={edge:0,id:0};return(o,a)=>{const l=o*n,u=a*n,c=Math.floor(l),h=Math.floor(u);let d=9,p=9;for(let g=-1;g<=1;g+=1)for(let M=-1;M<=1;M+=1){const v=((h+g)%n+n)%n*n+((c+M)%n+n)%n,f=c+M+t[v]-l,m=h+g+i[v]-u,y=Math.sqrt(f*f+m*m);y<d?(p=d,d=y,s.id=r[v]):y<p&&(p=y)}return s.edge=p-d,s}}function Pd(n,e,t){const i=n.ctx.createImageData(e,e),r=[0,0,0];for(let s=0;s<e;s+=1)for(let o=0;o<e;o+=1){t(o/e,s/e,r);const a=(s*e+o)*4;i.data[a]=r[0],i.data[a+1]=r[1],i.data[a+2]=r[2],i.data[a+3]=255}n.ctx.putImageData(i,0,0)}const kn=7;function aR(n){const e=n.quality==="low"?512:n.quality==="medium"?1024:2048,t=$i(7),i=Yn(n,e,e,"#6a625c"),r=Yn(n,e,e,"#8a8a8a"),s=i.ctx,o=r.ctx,a=e/2,l=a/kn,u=[8,12,16,24],c=[.9,2.55,3.7,5.55,kn];for(let g=0;g<u.length;g+=1)for(let M=0;M<u[g];M+=1){const v=(M+.5)/u[g]*ht,f=v+ht/u[g],m=t(),y=t()*12;for(const[x,E]of[[s,`rgb(${Math.round(88+m*38+y)},${Math.round(82+m*36+y*.4)},${Math.round(80+m*36)})`],[o,`rgb(${Math.round(118+m*30)},0,0)`]])x.fillStyle=E,x.beginPath(),x.arc(a,a,c[g+1]*l,v,f),x.arc(a,a,c[g]*l,f,v,!0),x.fill()}As(s,e,t,150,260,"rgba(14,11,10,0.30)","rgba(170,140,118,0.10)"),As(o,e,t,90,320,"rgba(60,60,60,0.30)","rgba(190,190,190,0.2)");const h=g=>{s.strokeStyle="rgba(196,176,158,0.28)",s.lineWidth=l*.11,g(s),s.strokeStyle="rgba(8,7,7,0.95)",s.lineWidth=l*.055,g(s),o.strokeStyle="#1c1c1c",o.lineWidth=l*.06,g(o)},d=[2.55,3.7,5.55];for(const g of d)h(M=>{M.beginPath(),M.arc(a,a,g*l,0,ht),M.stroke()});for(let g=0;g<u.length;g+=1)for(let M=0;M<u[g];M+=1){const v=(M+.5)/u[g]*ht;h(f=>{f.beginPath(),f.moveTo(a+Math.cos(v)*c[g]*l,a+Math.sin(v)*c[g]*l),f.lineTo(a+Math.cos(v)*c[g+1]*l,a+Math.sin(v)*c[g+1]*l),f.stroke()});for(const f of[c[g]+.22,c[g+1]-.22])for(const m of[-.17,.17]){const y=a+Math.cos(v)*f*l-Math.sin(v)*m*l,x=a+Math.sin(v)*f*l+Math.cos(v)*m*l;s.fillStyle="rgba(20,17,16,0.9)",s.beginPath(),s.arc(y,x,l*.06,0,ht),s.fill(),s.fillStyle="rgba(150,135,122,0.7)",s.beginPath(),s.arc(y,x,l*.035,0,ht),s.fill(),o.fillStyle="#f2f2f2",o.beginPath(),o.arc(y,x,l*.05,0,ht),o.fill()}}s.strokeStyle="rgba(10,8,8,0.55)",s.lineWidth=l*1.15,s.beginPath(),s.arc(a,a,ps*l,0,ht),s.stroke(),s.strokeStyle="rgba(214,190,166,0.35)",s.lineWidth=l*.035;for(const g of[ps-.62,ps+.62])s.beginPath(),s.arc(a,a,g*l,0,ht),s.stroke();const p=s.createRadialGradient(a,a,5.7*l,a,a,kn*l);return p.addColorStop(0,"rgba(40,14,6,0)"),p.addColorStop(1,"rgba(40,14,6,0.75)"),s.fillStyle=p,s.fillRect(0,0,e,e),st.forEach(g=>{for(let M=2.75;M<ln-1.1;M+=.34){const v=a+Nt(g.angle,M)*l,f=a+Dt(g.angle,M)*l;s.save(),s.translate(v,f),s.rotate(g.angle),s.globalAlpha=.4,s.strokeStyle=g.css,s.lineWidth=l*.07,s.beginPath(),s.moveTo(-l*.2,l*.09),s.lineTo(0,-l*.09),s.lineTo(l*.2,l*.09),s.stroke(),s.restore()}}),{map:$n(i,!0,!1),bump:$n(r,!1,!1)}}function lR(n){const e=$i(21),t=Yn(n,256,256,"#d9d4cf"),i=Yn(n,256,256,"#808080");return As(t.ctx,256,e,50,160,"rgba(60,48,40,0.30)","rgba(255,250,244,0.25)"),As(i.ctx,256,e,40,260,"rgba(40,40,40,0.35)","rgba(210,210,210,0.3)"),{map:$n(t,!0,!0),bump:$n(i,!1,!0)}}function uR(n){const e=$i(33),t=Yn(n,256,256,"#171210"),i=Yn(n,256,256,"#202020");for(let r=0;r<8;r+=1)for(let s=-1;s<5;s+=1){const o=s*64+r%2*32+2,a=r*32+2,l=46+e()*30;t.ctx.fillStyle=`rgb(${Math.round(l*1.5)},${Math.round(l*.92)},${Math.round(l*.74)})`,t.ctx.fillRect(o,a,60,28),i.ctx.fillStyle=`rgb(${Math.round(120+e()*70)},0,0)`,i.ctx.fillRect(o+1,a+1,58,26)}return As(t.ctx,256,e,50,60,"rgba(8,6,6,0.5)","rgba(160,120,90,0.12)"),{map:$n(t,!0,!0),bump:$n(i,!1,!0)}}function cR(n){const e=n.quality==="low"?256:512,t=$i(58),i=Yn(n,e,e,"#3a1408"),r=rc(6,t),s=rc(15,t);return Pd(i,e,(o,a,l)=>{const u=o+Math.sin((a*3+o)*ht)*.02,c=a+Math.sin((o*2-a)*ht)*.02,h=r(u,c),d=h.id,p=Math.exp(-h.edge*13),g=Math.exp(-s(u,c).edge*9)*(.1+d*.4),M=Math.min(1,p*1.15+g*.65);l[0]=26+d*26+M*225,l[1]=7+d*6+M*M*175,l[2]=3+M*M*M*95}),$n(i,!0,!0)}function fR(n){const e=n.quality==="low"?512:1024,t=$i(91),i=Yn(n,e,e,"#2a2624"),r=Yn(n,e,e,"#808080"),s=rc(7,t);Pd(i,e,(a,l,u)=>{const c=s(a+Math.sin(l*5*ht)*.004,l+Math.sin(a*4*ht)*.004),h=Math.min(1,c.edge/.055),d=(.55+c.id*.55)*(.22+.78*h)+(t()-.5)*.07;u[0]=86*d,u[1]=77*d,u[2]=75*d});const o=rc(7,$i(91));return Pd(r,e,(a,l,u)=>{const c=o(a+Math.sin(l*5*ht)*.004,l+Math.sin(a*4*ht)*.004),h=Math.min(1,c.edge/.11);u[0]=40+h*(130+c.id*50)+(t()-.5)*10,u[1]=u[0],u[2]=u[0]}),As(i.ctx,e,t,60,40,"rgba(6,5,5,0.55)","rgba(130,104,88,0.14)"),{map:$n(i,!0,!0),bump:$n(r,!1,!0)}}function hR(n){const e=$i(12),t=Yn(n,256,256,"#8f8f8f"),i=t.ctx,r=i.createRadialGradient(128,128,10,128,128,150);r.addColorStop(0,"#ffffff"),r.addColorStop(.45,"#e6e6e6"),r.addColorStop(1,"#8a8a8a"),i.fillStyle=r,i.fillRect(0,0,256,256),As(i,256,e,34,0,"rgba(60,40,34,0.42)","rgba(255,255,255,0.4)");for(let o=0;o<70;o+=1){const a=1.5+e()*5;i.fillStyle=`rgba(36,22,18,${(.25+e()*.4).toFixed(2)})`,i.beginPath(),i.ellipse(e()*256,e()*256,a,a*(.4+e()*.5),e()*ht,0,ht),i.fill()}const s=$n(t,!0,!0);return s.offset.set(.5,.5),s}function dR(n){const e=$i(77),t=Yn(n,128,256,"#d2500f"),i=t.ctx;for(let r=0;r<130;r+=1){const s=e()*128,o=e()*256,a=5+e()*12,l=24+e()*60,u=e();i.fillStyle=u<.4?"rgba(120,26,4,0.35)":u<.8?"rgba(255,150,40,0.35)":"rgba(255,232,150,0.4)";for(const c of[-256,0,256])for(const h of[-128,0,128])i.beginPath(),i.ellipse(s+h,o+c,a,l,0,0,ht),i.fill()}return $n(t,!0,!0)}function pR(n){const e=Yn(n,256,256,"#000000"),t=e.ctx,i=t.createRadialGradient(128,128,0,128,128,126);i.addColorStop(0,"#d8d8d8"),i.addColorStop(.72,"#a0a0a0"),i.addColorStop(1,"#000000"),t.fillStyle=i,t.fillRect(0,0,256,256),t.lineCap="round";for(let r=0;r<5;r+=1){t.fillStyle="rgba(0,0,0,0.42)";for(let s=0;s<5;s+=1){const o=s/5*ht,a=.36-r*.035;t.beginPath(),t.moveTo(128,128),t.arc(128,128,128,o-a,o+a),t.fill()}t.beginPath(),t.arc(128,128,30-r*2.5,0,ht),t.fill()}return $n(e,!0,!1)}function oy(n){const e=Yn(n,128,128,"#000000"),t=e.ctx.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,0.5)"),t.addColorStop(.6,"rgba(255,255,255,0.12)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.ctx.fillStyle=t,e.ctx.fillRect(0,0,128,128),$n(e,!0,!1)}function mR(n){const e=new Vp,t=(s,o,a,l,u,c,h,d)=>{const p=new hi({side:d});p.color.setRGB(u,c,h);const g=new Mt(new Nr(l,20,12),p);g.position.set(s,o,a),e.add(g)};t(0,0,0,20,.035,.03,.035,Nn),t(0,4,-14,4,7,2.6,.7,Xi),t(-13,6,5,2.5,4,1.8,.7,Xi),t(5,15,6,4.5,2.2,2.7,3.7,Xi);const i=new Ja(n.renderer),r=i.fromScene(e,.05).texture;return i.dispose(),r}function gR(n){const e=$i(44),t=Yn(n,128,128,"#000000"),i=t.ctx;for(let s=0;s<46;s+=1){const o=e()*ht,a=Math.sqrt(e())*34,l=10+e()*20,u=64+Math.cos(o)*a,c=64+Math.sin(o)*a,h=i.createRadialGradient(u,c,0,u,c,l);h.addColorStop(0,"rgba(255,255,255,0.2)"),h.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=h,i.fillRect(u-l,c-l,l*2,l*2)}const r=i.createRadialGradient(64,64,34,64,64,63);return r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(0,0,0,1)"),i.fillStyle=r,i.fillRect(0,0,128,128),$n(t,!1,!1)}const rr=-.3;function vR(n,e,t){const i=new Ct(n,e,t),{uv:r,normal:s}=i.attributes;for(let o=0;o<r.count;o+=1){const a=Math.abs(s.getX(o))>.5?t:n,l=Math.abs(s.getY(o))>.5?t:e;r.setXY(o,r.getX(o)*a*.5,r.getY(o)*l*.5)}return i}function _R(n,e,t){e.background=new Ze(722951),e.environment=mR(n),e.environmentIntensity=.6;const i=lR(n),r=uR(n),s=fR(n),o=aR(n),a=cR(n),l=oy(n),u=hR(n),c=(Q,Ae,ce)=>new zn({color:Q,map:i.map,bumpMap:i.bump,bumpScale:1.1,metalness:Ae,roughness:ce}),h=c(8221807,.72,.42),d=c(4866365,.55,.6),p=new zn({color:12626072,map:r.map,bumpMap:r.bump,bumpScale:3,metalness:0,roughness:.95}),g=new zn({color:13616834,map:s.map,bumpMap:s.bump,bumpScale:3.2,metalness:.05,roughness:.78}),M=new zn({color:2363658,emissive:16738852,emissiveMap:a,emissiveIntensity:1,roughness:.7,bumpMap:a,bumpScale:-2.5}),v=new zn({color:3807756,emissive:16734740,emissiveMap:u,emissiveIntensity:1.25,roughness:.6,bumpMap:i.bump}),f=new Lg,m=new Lg,y=new hi({color:0,alphaMap:l,transparent:!0,opacity:.9,depthWrite:!1}),x=(Q,Ae,ce,Le=ce,F=rr+.012,Ue=0)=>m.add(new pr(ce,Le).rotateX(-Math.PI/2),y,Q,F,Ae,Ue),E=(Q,Ae,ce,Le,F,Ue=e,ze=!0)=>{const Qe=new Mt(Q,Ae);return Qe.position.set(ce,Le,F),Qe.castShadow=ze,Qe.receiveShadow=!0,Ue.add(Qe),Qe},w=new zn({map:o.map,bumpMap:o.bump,bumpScale:2.2,metalness:.3,roughness:.44,transparent:!0,opacity:.84}),_=E(new Ec(kn,72),w,0,0,0,e,!1);_.rotation.x=-Math.PI/2,f.add(new zt(kn+.12,kn+.3,.5,72,1,!0),h,0,-.26,0),f.add(new xn(kn+.04,.09,10,96).rotateX(Math.PI/2),h,0,.02,0);const S=new Br(kn+.2,kn+1.05,96,3);for(let Q=0;Q<S.attributes.uv.count;Q+=1){const Ae=Math.floor(Q/97);S.attributes.uv.setXY(Q,Q%97/96*14,Ae/3*.3)}const N=E(S,M,0,-.5,0,e,!1);N.rotation.x=-Math.PI/2;const R=new Br(kn+.9,kn+5.4,72,6),D=R.attributes.position,T=new Float32Array(D.count*3);for(let Q=0;Q<D.count;Q+=1){const Ae=(Math.hypot(D.getX(Q),D.getY(Q))-kn-.9)/4.5,ce=Math.pow(Math.max(0,1-Ae),2.4);T[Q*3]=ce,T[Q*3+1]=ce*.27,T[Q*3+2]=ce*.05}R.setAttribute("color",new wn(T,3));const L=new hi({vertexColors:!0,transparent:!0,opacity:.2,blending:pi,depthWrite:!1}),I=E(R,L,0,rr+.02,0,e,!1);I.rotation.x=-Math.PI/2,I.renderOrder=1;const V=new Br(kn+1,60,64,1),K=V.attributes.uv;for(let Q=0;Q<K.count;Q+=1)K.setXY(Q,K.getX(Q)*13.3,K.getY(Q)*13.3);const H=E(V,g,0,rr,0,e,!1);H.rotation.x=-Math.PI/2,f.add(new xn(kn+1.1,.13,8,96).rotateX(Math.PI/2),d,0,-.26,0),x(0,0,1.9,1.9,.011);const W=st.map((Q,Ae)=>{const ce=new Kt;ce.position.set(Nt(Q.angle,ln),0,Dt(Q.angle,ln)),e.add(ce),ce.updateMatrix(),x(ce.position.x,ce.position.z,4.1,4.1,.011),f.add(new zt(1.24,1.32,.14,8),d,0,.07,0,Math.PI/8,ce.matrix),f.add(new zt(1.06,1.2,ki-.2,8),d,0,(ki-.2)/2+.1,0,Math.PI/8,ce.matrix),f.add(new zt(1.1,1.14,.12,8),d,0,ki-.14,0,Math.PI/8,ce.matrix);for(let Ke=0;Ke<8;Ke+=1){const P=Ke/8*ht;Ke%2===1&&f.add(new Ct(.34,.5,.16),h,Math.sin(P)*1.12,.32,Math.cos(P)*1.12,P,ce.matrix),f.add(new zt(.07,.07,.1,6),h,Math.sin(P)*.98,ki-.06,Math.cos(P)*.98,0,ce.matrix)}const Le=new Kt;ce.add(Le);const F=fo(Ae,.82);F.holes.push(new nc(fo(Ae,.62).getPoints(24).reverse()));const Ue=new zn({map:i.map,bumpMap:i.bump,emissiveMap:u,metalness:.45,roughness:.34});Ue.color.setRGB(Q.r*.55+.03,Q.g*.55+.03,Q.b*.55+.03),Ue.emissive.setRGB(Q.r,Q.g,Q.b),E(new Tc(F,{depth:.16,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:24}).rotateX(-Math.PI/2),Ue,0,ki-.1,0,Le);const ze=new zn({color:788744,emissiveMap:u,bumpMap:i.bump,bumpScale:2,roughness:.35,metalness:.2});ze.emissive.setRGB(Q.r,Q.g,Q.b);const Qe=E(new To(fo(Ae,.66),24),ze,0,ki-.06,0,Le,!1);Qe.rotation.x=-Math.PI/2;const Me=new hi({transparent:!0,opacity:0,blending:pi,depthWrite:!1});Me.color.setRGB(Q.r,Q.g,Q.b);const dt=E(new Br(2.6,ln-1.2,24,1,Math.PI/2-Q.angle-.24,.48),Me,0,.012,0,e,!1);dt.rotation.x=-Math.PI/2,dt.renderOrder=2;const Oe=E(Cd(Ae,1.5,.93),Me,ce.position.x,.014,ce.position.z,e,!1);return Oe.renderOrder=2,{band:Ue,pool:ze,lane:Me,top:Le,surface:Qe,glow:0,shake:0,lit:0,level:0}}),C=$i(5),U=[],k=[],j=dR(n),ae=new hi({color:16738848,map:l,transparent:!0,opacity:.3,blending:pi,depthWrite:!1}),X=(Q,Ae,ce)=>{const Le=new Ht;Le.position.set(Nt(Q,Ae),rr,Dt(Q,Ae)),Le.rotation.y=-Q,Le.scale.setScalar(ce),Le.updateMatrix();const F=Le.matrix;x(Le.position.x,Le.position.z,7.2*ce,5.4*ce,rr+.012,-Q),f.add(vR(3.6,3.2,2.2),p,0,1.6,0,0,F),f.add(new Ct(4,.35,2.6),d,0,3.3,0,0,F),f.add(new zt(.55,.75,4,12),d,0,5.2,-.3,0,F);for(const Oe of[4.2,5.8])f.add(new xn(.68,.07,6,18).rotateX(Math.PI/2),h,0,Oe,-.3,0,F);const Ue=new il;Ue.moveTo(-.95,.35),Ue.lineTo(.95,.35),Ue.lineTo(.95,1.3),Ue.absarc(0,1.3,.95,0,Math.PI,!1),Ue.closePath();const ze=j.clone();ze.repeat.set(.45,.4),ze.offset.set(C(),C()),k.push(ze);const Qe=new zn({color:1312773,emissive:16747068,emissiveMap:ze,emissiveIntensity:1.8,roughness:.9,bumpMap:r.bump});U.push(Qe);const Me=E(new To(Ue,16),Qe,0,0,1.12,e,!1);Me.geometry.translate(0,0,1.12).applyMatrix4(F),Me.position.set(0,0,0),f.add(new xn(1.05,.14,8,20,Math.PI).scale(1,1,1.4),h,0,1.3,1.14,0,F);for(const Oe of[-1.05,1.05])f.add(new Ct(.28,1.3,.34),h,Oe,.65,1.14,0,F);for(const Oe of[-.6,-.2,.2,.6])f.add(new zt(.045,.045,.85,6),d,Oe,.75,1.2,0,F);const dt=E(new pr(4.4*ce,4.4*ce).rotateX(-Math.PI/2),ae,Nt(Q,Ae-2.3*ce),rr+.022,Dt(Q,Ae-2.3*ce),e,!1);dt.renderOrder=1};X(0,10.8,1.15),X(-.62,12,1),X(.62,12,1),X(-1.5,13,1),X(1.5,13,1);for(const Q of[-1.08,-.31,.31,1.08]){const Ae=Nt(Q,10.6),ce=Dt(Q,10.6);x(Ae,ce,2.9),f.add(new zt(.34,.4,8,12),h,Ae,3.6,ce),f.add(new zt(.62,.7,.5,12),d,Ae,-.05,ce);for(const Le of[1.6,3.4])f.add(new zt(.44,.44,.16,12),d,Ae,Le,ce)}for(const Q of[2.6,3.1])f.add(new xn(10.6,.13,8,48,2.5).rotateZ(Math.PI/2-1.25).rotateX(-Math.PI/2),d,0,Q,0);for(const[Q,Ae]of[[-.95,9.2],[.95,9.2],[-2.7,11.3],[2.7,11.3]]){const ce=Nt(Q,Ae),Le=Dt(Q,Ae);x(ce,Le,2.7);for(let F=0;F<12;F+=1){const Ue=Math.floor(F/3),ze=(F%3-1)*.42,Qe=Ue%2===0;f.add(new zt(.2,.27,.9,4,1).rotateY(Math.PI/4).rotateZ(Math.PI/2).scale(1,.62,1),h,ce+(Qe?0:ze),-.17+Ue*.25,Le+(Qe?ze:0),(Qe?0:Math.PI/2)+(C()-.5)*.12)}}for(const[Q,Ae]of[[-1.25,9.1],[-1.33,9.6],[1.27,9.3],[2.88,9.5],[-2.98,9.3],[-2.86,9.9],[1.72,9.2]]){const ce=Nt(Q,Ae),Le=Dt(Q,Ae);x(ce,Le,1.7),f.add(new zt(.36,.36,.9,16),d,ce,.15,Le),f.add(new zt(.3,.3,.03,16),h,ce,.61,Le);for(const F of[-.1,.4])f.add(new xn(.37,.03,6,20).rotateX(Math.PI/2),h,ce,F,Le)}for(const[Q,Ae,ce]of[[-9.6,-1.4,1.5],[10,2,1.3],[1.2,16,1.9],[-2.6,15.6,1.4]]){x(Q,Ae,ce*2.6);for(let Le=0;Le<26;Le+=1){const F=C()*ht,Ue=Math.sqrt(C())*ce*.6;f.add(sy(.16+C()*.16),d,Q+Math.cos(F)*Ue,rr+.08+(ce*.6-Ue)*.6,Ae+Math.sin(F)*Ue,F)}}const se=Xb(n,e,f,{iron:h,dark:d,hot:v},t);for(const Q of[-1,1])x(Nt(Q*2.2,10.1),Dt(Q*2.2,10.1),6.4,3.4,rr+.012,Q*.32);const ge=new Ht,ve=[];for(const Q of[-.8,.8,-1.7,1.7]){const Ae=new Kt;Ae.position.set(Nt(Q,9.6),7.5,Dt(Q,9.6)),e.add(Ae);const ce=new K1(new xn(.1,.03,6,10),h,26);for(let F=0;F<26;F+=1)ge.position.set(0,-F*.17,0),ge.rotation.set(0,F%2*(Math.PI/2),0),ge.updateMatrix(),ce.setMatrixAt(F,ge.matrix);Ae.add(ce);const Le=E(new xn(.22,.05,8,16,4.2),h,0,-4.7,0,Ae);Le.rotation.z=2.6,ve.push(Ae)}f.build(e);for(const Q of m.build(e,!1))Q.renderOrder=1;const xe=new hi({color:5997764,map:pR(n),transparent:!0,opacity:.34,blending:pi,depthWrite:!1}),Ge=[[-10.4,1.6,4.6],[10.6,-1.6,4.6],[1.6,11,4]].map(([Q,Ae,ce])=>{const Le=E(new pr(ce,ce).rotateX(-Math.PI/2),xe,Q,rr+.024,Ae,e,!1);return Le.renderOrder=1,Le});e.add(new Xx(10334430,5909526,1.9));const ft=new Ad(8824558,1.5);ft.position.set(9,9,7),e.add(ft);const de=new zw(16769730,5,0,.76,.85,0);de.position.set(-2.4,15,2.8),de.castShadow=!0;const De=n.quality==="high"?2048:1024;de.shadow.mapSize.set(De,De),de.shadow.camera.near=6,de.shadow.camera.far=24,de.shadow.bias=-8e-4,de.shadow.normalBias=.03,de.shadow.radius=2.5,e.add(de);const Ye=new Td(16742960,60,22,1.8);Ye.position.set(0,2.2,-8.4),e.add(Ye);const ne=new Td(16777215,0,9,1.8);e.add(ne);let pe=0,_e=0,he=0;const Re=new Ze(16742960),Je=new Ze(16716805);return{plate:i,hot:u,crust:a,flash(Q,Ae){const ce=W[Q],Le=st[Q];ce.glow=Ae?1:0,ce.shake=Ae?.4:1,Ae&&(ce.level=Math.min(1,ce.level+.22),ne.color.setRGB(Le.r,Le.g,Le.b),ne.position.set(Nt(Le.angle,ln),1.7,Dt(Le.angle,ln)),ne.intensity=24)},blow(){se.blow()},clear(){for(const Q of W)Q.level=0,Q.glow=0},alarm(){_e=1},surge(){he=1},update(Q,Ae,ce){pe+=Q;const Le=.92+Math.sin(pe*11)*.05+Math.sin(pe*23.7)*.04;_e=Math.max(0,_e-Q*1.5),he=Math.max(0,he-Q*.8);const F=n.reducedMotion?0:he*he;if(Ye.color.copy(Re).lerp(Je,_e),Ye.intensity=(55+ce*60+_e*90+F*130)*Le,ne.intensity*=Math.exp(-Q*7),M.emissiveIntensity=(1.1+ce*1.3+_e*1.6+F*1.8)*Le,a.offset.x+=Q*(.012+ce*.03),v.emissiveIntensity=1.2*Le,L.opacity=Math.min(.5,(.17+ce*.1+_e*.12+F*.16)*Le),ae.opacity=Math.min(.6,(.28+F*.2)*Le),se.update(Q),!n.reducedMotion)for(const Ue of Ge)Ue.rotation.y+=Q*.5;k.forEach((Ue,ze)=>{Ue.offset.y-=Q*(.32+ze*.03+ce*.2)}),U.forEach((Ue,ze)=>{Ue.emissiveIntensity=1.1+ce*.7+F*2+Math.sin(pe*(9+ze*1.7)+ze)*.16}),ve.forEach((Ue,ze)=>{Ue.rotation.z=Math.sin(pe*.7+ze*1.9)*.05,Ue.rotation.x=Math.sin(pe*.53+ze)*.04}),W.forEach((Ue,ze)=>{Ue.glow*=Math.exp(-Q*2.6),Ue.shake=Math.max(0,Ue.shake-Q*3);const Qe=ze===Ae?1:0;Ue.lit+=(Qe-Ue.lit)*Math.min(1,Q*18);const Me=ry(st[ze]);Ue.band.emissiveIntensity=(.56+Ue.lit*.6+Ue.glow*.7)*Me,Ue.level=Math.max(0,Ue.level-Q*.035),Ue.surface.position.y=ki-.06+Ue.level*.07,Ue.pool.emissiveIntensity=(.1+Ue.level*.4+Ue.lit*.1+Ue.glow*1.15)*Me,Ue.lane.opacity=Ue.lit*.42+Ue.glow*.25,Ue.top.position.y=n.reducedMotion?0:Math.abs(Math.sin(Ue.shake*14))*Ue.shake*.12})}}}const Of=24,Bf=3,Bg=.46;function xR(n,e,t,i,r,s){const o=st.map((m,y)=>{const x=new Tc(fo(y,Bg),{depth:.2,bevelEnabled:!0,bevelSize:.05,bevelThickness:.06,bevelSegments:2,curveSegments:20});return x.translate(0,0,-.1),x.rotateX(-Math.PI/2)}),a=st.map((m,y)=>Cd(y,.62,.86)),l=st.map((m,y)=>Cd(y,.62,.68)),u=sy(Bg),c=Tg(.62,.8),h=Tg(.62,.62),d=new pr(.05,1).translate(0,.5,0),p=new pr(1,1).rotateX(-Math.PI/2),g=m=>new hi({map:m,transparent:!0,opacity:0,blending:pi,depthWrite:!1}),M=[];for(let m=0;m<Of;m+=1){const y=()=>new zn({map:t.map,bumpMap:t.bump,bumpScale:1.6,emissiveMap:i,metalness:.1,roughness:.5}),x={bar:new Mt(o[0],y()),mirror:new Mt(o[0],y()),ring:new Mt(a[0],g(null)),spot:new Mt(l[0],g(null)),line:new Mt(d,g(null)),glow:new Mt(p,g(s))};x.bar.castShadow=!0,x.mirror.scale.y=-1,x.glow.renderOrder=1,x.spot.renderOrder=3,x.ring.renderOrder=3,x.line.renderOrder=3,e.add(x.bar,x.mirror,x.ring,x.spot,x.line,x.glow),M.push(x)}const v=[];for(let m=0;m<Bf;m+=1){const y=new Td(16777215,0,6.5,1.7);y.position.y=2,e.add(y),v.push(y)}const f=m=>{m.bar.visible=!1,m.mirror.visible=!1,m.ring.visible=!1,m.spot.visible=!1,m.line.visible=!1,m.glow.visible=!1};return{update(m,y){let x=0,E=0;for(const w of m){if(x>=Of)break;if(w.phase==="wait"||w.phase==="gone")continue;const _=M[x];x+=1;const S=w.slag?Bn:st[w.metal],N=w.phase==="floor"?Math.min(.9,w.rested*.45):0,R=w.phase==="floor"?0:1,D=w.phase==="fly"?w.along*Math.PI*2:0,T=w.phase==="floor"?1+Math.min(.22,w.rested*.9):1;for(const C of[_.bar,_.mirror]){const U=C===_.bar?1:-1,k=U>0?1:Math.max(0,1-w.y/3.4);C.visible=k>0,C.geometry=w.slag?u:o[w.metal],C.position.set(w.x,w.y*U,w.z),C.rotation.set((Math.sin(y*5+w.seed*9)*.14*R+D)*U,w.phase==="floor"?w.seed-.5:0,Math.cos(y*4+w.seed*5)*.12*R*U),C.scale.set(T,U*(2-T),T);const j=C.material,ae=.16-N*.08;j.color.setRGB(S.r*ae+.05,S.g*ae+.05,S.b*ae+.05),j.emissive.setRGB(S.r,S.g,S.b),j.emissiveIntensity=(1.45-N*1.33)*ry(S)*(U>0?1:k*k*.9),U<0&&j.color.multiplyScalar(k),j.emissiveMap=w.slag?r:i,w.slag&&(C.rotation.set((y*1.7+w.seed*9)*U,w.seed*6,y*1.1*U),j.color.setRGB(.2*k,.2*k,.23*k),j.emissive.setRGB(.7,.2,.05),j.emissiveIntensity=.4*k),j.roughness=w.slag?.95:.55}const L=w.phase==="fall",I=Math.max(0,w.y-yn),V=L?Math.max(0,1-I/8.3):0,K=L&&w.y<yn?Math.max(0,w.y/yn):1;if(_.ring.visible=L,_.spot.visible=L,_.line.visible=L,L){_.ring.geometry=w.slag?c:a[w.metal],_.ring.position.set(w.x,.03,w.z);const C=1+I/8.3*1.35;_.ring.scale.set(C,1,C),_.ring.material.color.setRGB(S.r,S.g,S.b),_.ring.material.opacity=(.12+V*V*.88)*K,_.spot.geometry=w.slag?h:l[w.metal],_.spot.position.set(w.x,.025,w.z),_.spot.material.color.setRGB(S.r,S.g,S.b),_.spot.material.opacity=.35+V*V*.65,_.line.position.set(w.x,.02,w.z),_.line.scale.set(1,Math.max(.01,w.y),1),_.line.material.color.setRGB(S.r,S.g,S.b),_.line.material.opacity=.22}const H=Math.max(0,1-Math.max(0,w.y-.2)/7),W=1-N;if(_.glow.visible=!0,_.glow.position.set(w.x,.018,w.z),_.glow.scale.set(5.2-H*2,1,5.2-H*2),_.glow.material.color.setRGB(S.r,S.g,S.b),_.glow.material.opacity=w.slag?0:(.08+H*H*.5)*W,E<Bf&&!w.slag&&w.phase!=="floor"&&H>.05){const C=v[E];E+=1,C.position.set(w.x,w.y+1.7,w.z),C.color.setRGB(S.r,S.g,S.b),C.intensity=26*H}}for(let w=x;w<Of;w+=1)f(M[w]);for(let w=E;w<Bf;w+=1)v[w].intensity=0}}}const kg="ui-sans-serif, system-ui, sans-serif";class yR{constructor(e,t){this.kit=e,this.view=t,this.notes=[],this.pulse=0,this.cleared=0}clear(){var t;this.notes=[],this.pulse=0,this.cleared=0;const e=this.kit.hud.canvas;(t=e.getContext("2d"))==null||t.clearRect(0,0,e.width,e.height)}rise(e,t,i,r,s,o){this.notes.push({text:e,css:t,x:i,y:r,z:s,age:0,big:o}),this.notes.length>8&&this.notes.shift()}spill(){this.pulse=1}sweep(){this.cleared=1}draw(e,t){const i=this.kit.hud.canvas,r=i.getContext("2d");if(!r)return;const s=this.kit.hud.layout();r.clearRect(0,0,i.width,i.height),this.pulse=Math.max(0,this.pulse-e*1.8),this.cleared=Math.max(0,this.cleared-e*1.4),r.save(),r.beginPath(),r.rect(s.free.left,s.free.top,s.free.right-s.free.left,s.free.bottom-s.free.top),r.clip(),this.floorCount(r,s,t),this.points(r,s,e),r.restore()}floorCount(e,t,i){const r=t.shape==="wide"?20:14,s=t.free.left+r,o=t.free.top+10;e.font=`700 13px ${kg}`,e.textAlign="left",e.textBaseline="middle",e.lineJoin="round",e.lineWidth=4,e.strokeStyle="rgba(12, 8, 6, 0.85)",e.fillStyle="#f6ece1";const a="On the floor";e.strokeText(a,s,o+7),e.fillText(a,s,o+7);for(let l=0;l<cs;l+=1){const u=l===i-1&&!this.kit.reducedMotion?this.pulse*3:0,c=s+l*28,h=l===i?this.cleared:0;e.beginPath(),e.rect(c-u,o+20-u,22+u*2,11+u*2),e.fillStyle=l<i?"#ff5b3d":"rgba(12, 8, 6, 0.6)",e.fill(),h>0&&(e.globalAlpha=h,e.fillStyle="#ffe7b0",e.fill(),e.globalAlpha=1),e.lineWidth=2,e.strokeStyle=l<i?"#ffd9cf":"rgba(246, 236, 225, 0.75)",e.stroke()}}points(e,t,i){e.textAlign="center",e.textBaseline="middle";for(const r of this.notes){r.age+=i;const s=this.view.project(r.x,r.y,r.z,t),o=r.big?20:18;e.font=`800 ${o}px ${kg}`;const a=e.measureText(r.text).width/2+6,l=Math.max(t.free.left+a,Math.min(t.free.right-a,s.x)),u=this.kit.reducedMotion?0:r.age*34,c=Math.max(t.free.top+o,Math.min(t.free.bottom-o,s.y-u));e.globalAlpha=Math.max(0,Math.min(1,(.95-r.age)*3)),e.lineWidth=5,e.lineJoin="round",e.strokeStyle="rgba(12, 8, 6, 0.85)",e.strokeText(r.text,l,c),e.fillStyle=r.css,e.fillText(r.text,l,c)}e.globalAlpha=1,this.notes=this.notes.filter(r=>r.age<.95)}}const zg=14;class MR{constructor(e,t){this.kit=e,this.rings=[],this.next=0;const i=new Br(.86,1,64).rotateX(-Math.PI/2);for(let r=0;r<zg;r+=1){const s=new hi({transparent:!0,opacity:0,blending:pi,depthWrite:!1}),o=new Mt(i,s);o.visible=!1,o.renderOrder=4,t.add(o),this.rings.push({mesh:o,age:0,lasts:0,from:0,to:1,strength:0})}}go(e,t,i,r,s,o,a,l,u,c){if(this.kit.reducedMotion&&s>2.2)return;const h=this.rings[this.next];this.next=(this.next+1)%zg,h.age=0,h.lasts=o,h.from=r,h.to=s,h.strength=a,h.mesh.position.set(e,t,i),h.mesh.material.color.setRGB(l,u,c),h.mesh.visible=!0}clear(){for(const e of this.rings)e.lasts=0,e.mesh.visible=!1}update(e){for(const t of this.rings){if(!t.mesh.visible)continue;t.age+=e;const i=t.age/Math.max(.01,t.lasts);if(i>=1){t.mesh.visible=!1;continue}const r=t.from+(t.to-t.from)*(1-(1-i)*(1-i));t.mesh.scale.set(r,1,r),t.mesh.material.opacity=t.strength*(1-i)*(1-i)}}}const SR=1.35,Ql=.2;function wR(n,e,t){const i=(de,De,Ye)=>new zn({color:de,metalness:De,roughness:Ye,map:t.map,bumpMap:t.bump,bumpScale:.8}),r=i(8360888,0,.9),s=i(12614213,.05,.8),o=i(15133682,.62,.3),a=i(15922682,.78,.22);a.emissive.setRGB(1,1,1),a.emissiveIntensity=0,a.side=ti;const l=i(13736517,.9,.35),u=i(13209451,0,.8),c=new zn({color:1707526,emissive:16752704,emissiveIntensity:1.3,roughness:.3,bumpMap:t.bump}),h=new Kt;h.scale.setScalar(1.18),e.add(h);const d=(de,De,Ye,ne,pe,_e)=>{const he=new Mt(de,De);return he.position.set(Ye,ne,pe),he.castShadow=!0,he.receiveShadow=!0,_e.add(he),he},p=[-.17,.17].map(de=>{const De=new Kt;return De.position.set(de,.55,.02),h.add(De),d(new xa(.12,.26,4,12),r,0,-.21,0,De),d(new Ct(.2,.16,.34),s,0,-.47,-.07,De),d(new zt(.135,.15,.07,12),l,0,-.32,0,De),De}),g=new Kt;h.add(g),d(new xa(.3,.3,6,18),r,0,.88,0,g).scale.set(1.12,1,.85);const v=d(new zt(.33,.4,.72,18,1,!0,Math.PI-1.15,2.3),s,0,.72,0,g);v.material=s.clone(),v.material.side=ti;const f=d(new xn(.345,.04,8,28),l,0,.7,0,g);f.rotation.x=Math.PI/2;for(const de of[-.38,.38])d(new Nr(.155,16,12),o,de,1.12,0,g);const m=new Kt;m.position.y=1.46,g.add(m),d(new Nr(.2,18,14),u,0,-.02,0,m),d(new Nr(.25,22,14,0,ht,0,Math.PI*.55),o,0,.02,0,m);const y=d(new xn(.25,.035,8,28),l,0,0,0,m);y.rotation.x=Math.PI/2;const x=d(new xn(.25,.035,8,18,Math.PI),l,0,.02,0,m);x.rotation.y=Math.PI/2,d(new Ct(.28,.07,.08),c,0,-.05,-.19,m);const E=new Kt;e.add(E);const w=new Kt;w.position.set(0,yn-.05,-1.12),E.add(w);const _=new Kt;_.rotation.x=-.5,w.add(_);const S=[[0,.17],[.13,.165],[.16,.1],[.4,.075],[.6,.01],[.68,-.05],[.66,-.08],[.55,-.04],[0,.03]].map(([de,De])=>new me(de,De)),N=d(new Kp(S,44),a,0,0,0,_);N.castShadow=!0;const R=d(new xn(.67,.05,10,44),l,0,-.05,0,_);R.rotation.x=Math.PI/2;const D=d(new xn(.4,.022,8,36),l,0,.08,0,_);D.rotation.x=Math.PI/2;for(let de=0;de<8;de+=1){const De=de/8*ht;d(new Nr(.035,8,6),l,Math.cos(De)*.54,.045,Math.sin(De)*.54,_)}for(const de of[-.3,.3]){const De=d(new xa(.085,.52,4,10),r,de*.8,1.02,-.42,E);De.rotation.x=Math.PI/2-.1,De.rotation.z=de*.7,d(new Nr(.11,12,10),s,de*.5,1,-.78,E)}const T=new hi({color:16767400,transparent:!0,opacity:0,blending:pi,depthWrite:!1,side:ti}),L=[-1,1].map(de=>{const De=new Mt(new Br(.75,1.65,28,1,Math.PI/2+(de>0?.15:-1.35),1.2),T);return De.rotation.x=-Math.PI/2,De.position.y=yn-.12,De.renderOrder=4,E.add(De),De});let I=0,V=0,K=Ql,H=0,W=0,C=0,U=0,k=0,j=0,ae=0,X=0,se=0,ge=0,ve=0,xe=0;const Ge=new Ze(16767400),ft=new Ze(14216447);return{reset(){I=0,K=Ql,H=0,W=0,C=0,U=0,k=0,j=0,ae=0,X=0,se=0,ge=0,ve=0,xe=0},swing(de,De){H=-de*SR,W=de*.9,K=0,X=De?1:0,De&&!n.reducedMotion&&(ae=de*ht)},strike(de,De,Ye,ne,pe){xe=De?1.5:1,a.emissive.setRGB(Ye,ne,pe),H=Math.max(-1.3,Math.min(1.3,_s(I,de))),W=-Math.sign(H||1)*.35,K=0,U=De?1.5:1,X=De?1:0,De||(ae=0)},stagger(de){se=de},flinch(){k=1},update(de,De,Ye){V+=de;const ne=_s(I,De)*(1-Math.exp(-de*26));I+=ne,ve=Math.max(ve*Math.exp(-de*7),Math.min(1,Math.abs(ne)*5)),xe*=Math.exp(-de*7),a.emissiveIntensity=xe*.75,p.forEach((he,Re)=>{const Je=Re===0?1:-1;he.rotation.x=Math.sin(V*24)*.55*ve*Je+U*.3*Je-j*.25,he.position.y=.55+Math.max(0,Math.sin(V*24)*Je)*.09*ve-j*.1}),K=Math.min(Ql,K+de);const pe=K/Ql;pe<1?C=H+(W-H)*(1-(1-pe)*(1-pe)):C*=Math.exp(-de*13),U*=Math.exp(-de*11),ae*=Math.exp(-de*13),se=Math.max(0,se-de),ge+=((se>0?1:0)-ge)*Math.min(1,de*16),k=Math.max(0,k-de*3),j+=((Ye?1:0)-j)*Math.min(1,de*6);const _e=Math.sin(V*2.4)*.014;h.rotation.y=-(I+ae),E.rotation.y=-(I+C+ae),g.rotation.y=-C*.45,g.rotation.x=-U*.22+k*.3-(j+ge*.35)*.55,g.position.y=_e-j*.22,m.rotation.x=k*.3-j*.4,E.position.y=_e-(j+ge*.5)*.5,w.position.z=-1.12-U*.42,w.rotation.x=-U*.35-(j+ge)*.7,T.opacity=pe<1?(1-pe)*(.28+X*.24):0,T.color.copy(X>0?ft:Ge),L[0].visible=W<0||X>0,L[1].visible=W>=0||X>0}}}const ER=`
attribute vec4 aColor;
varying vec4 vColor;
varying vec2 vAt;
void main() {
  vColor = aColor;
  vAt = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,TR=`
uniform sampler2D uPuff;
varying vec4 vColor;
varying vec2 vAt;
void main() {
  float puff = texture2D(uPuff, vAt).g;
  gl_FragColor = vec4(vColor.rgb * puff * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Zo=64;class AR{constructor(e){this.live=[],this.at=new wn(new Float32Array(Zo*12),3).setUsage(ju),this.tint=new wn(new Float32Array(Zo*16),4).setUsage(ju),this.geometry=new Wt,this.right=new z,this.up=new z,this.back=new z,this.due=0;const t={uPuff:{value:e}},i=new Float32Array(Zo*8),r=[];for(let s=0;s<Zo;s+=1){i.set([0,0,1,0,0,1,1,1],s*8);const o=s*4;r.push(o,o+1,o+2,o+2,o+1,o+3)}this.geometry.setAttribute("position",this.at),this.geometry.setAttribute("aColor",this.tint),this.geometry.setAttribute("uv",new wn(i,2)),this.geometry.setIndex(r),this.geometry.setDrawRange(0,0),this.mesh=new Mt(this.geometry,new Ln({uniforms:t,vertexShader:ER,fragmentShader:TR,transparent:!0,depthWrite:!1,blending:pi})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}add(e){this.live.length<Zo&&this.live.push(e)}puff(e,t,i,r,s,o,a){for(let l=0;l<r;l+=1){const u=Math.random()*Math.PI*2,c=.2+Math.random()*.5;this.add({x:e+Math.cos(u)*.2,y:t,z:i+Math.sin(u)*.2,vx:Math.cos(u)*c,vy:.9+Math.random()*.9,vz:Math.sin(u)*c,age:0,full:.8+Math.random()*.7,from:.5,to:1.7+Math.random()*.9,turn:u,roll:(Math.random()-.5)*1.2,r:.35+s*.6,g:.33+o*.6,b:.33+a*.6,thick:.2})}}clear(){this.live.length=0}update(e,t,i){for(this.due+=e*4.5*i;this.due>1;){this.due-=1;const a=Math.random()*Math.PI*2,l=7.6+Math.random()*3.6;this.add({x:Math.sin(a)*l,y:.1,z:Math.cos(a)*l,vx:.25+(Math.random()-.5)*.3,vy:.35+Math.random()*.4,vz:(Math.random()-.5)*.3,age:0,full:4+Math.random()*3,from:1.6,to:4.2+Math.random()*2,turn:a,roll:(Math.random()-.5)*.3,r:.62,g:.3,b:.17,thick:.13})}t.matrixWorld.extractBasis(this.right,this.up,this.back);const r=this.at.array,s=this.tint.array;let o=0;for(const a of this.live){if(a.age+=e,a.age>=a.full)continue;this.live[o]=a;const l=a.age/a.full;a.x+=a.vx*e,a.y+=a.vy*e,a.z+=a.vz*e,a.turn+=a.roll*e;const u=(a.from+(a.to-a.from)*Math.sqrt(l))/2,c=Math.cos(a.turn)*u,h=Math.sin(a.turn)*u,d=a.thick*Math.min(1,l*5)*(1-l)*(1-l);for(let p=0;p<4;p+=1){const g=p%2===0?-1:1,M=p<2?-1:1,v=c*g-h*M,f=h*g+c*M,m=o*12+p*3;r[m]=a.x+this.right.x*v+this.up.x*f,r[m+1]=a.y+this.right.y*v+this.up.y*f,r[m+2]=a.z+this.right.z*v+this.up.z*f;const y=o*16+p*4;s[y]=a.r,s[y+1]=a.g,s[y+2]=a.b,s[y+3]=d}o+=1}this.live.length=o,this.geometry.setDrawRange(0,o*6),this.at.needsUpdate=!0,this.tint.needsUpdate=!0}}const bR=`
attribute vec4 aColor;
varying vec4 vColor;
varying vec2 vAt;
void main() {
  vColor = aColor;
  vAt = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,RR=`
varying vec4 vColor;
varying vec2 vAt;
void main() {
  float across = 1.0 - abs(vAt.x * 2.0 - 1.0);
  float along = smoothstep(0.0, 0.7, vAt.y) * smoothstep(1.0, 0.85, vAt.y);
  gl_FragColor = vec4(vColor.rgb * across * along * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;class CR{constructor(e){this.live=[],this.spare=[],this.geometry=new Wt,this.embers=0,this.tail=new z,this.side=new z,this.eye=new z,this.limit=e;const t=new Float32Array(e*8),i=[];for(let r=0;r<e;r+=1){t.set([0,0,1,0,0,1,1,1],r*8);const s=r*4;i.push(s,s+1,s+2,s+2,s+1,s+3)}this.at=new wn(new Float32Array(e*12),3).setUsage(ju),this.tint=new wn(new Float32Array(e*16),4).setUsage(ju),this.geometry.setAttribute("position",this.at),this.geometry.setAttribute("aColor",this.tint),this.geometry.setAttribute("uv",new wn(t,2)),this.geometry.setIndex(i),this.geometry.setDrawRange(0,0),this.mesh=new Mt(this.geometry,new Ln({vertexShader:bR,fragmentShader:RR,transparent:!0,depthWrite:!1,blending:pi,side:ti})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6}emit(e,t,i,r,s,o,a,l,u,c,h,d){if(this.live.length>=this.limit)return;const p=this.spare.pop()??{x:e,y:t,z:i,vx:r,vy:s,vz:o,life:a,full:a,size:l,r:u,g:c,b:h,fall:d};p.x=e,p.y=t,p.z=i,p.vx=r,p.vy=s,p.vz=o,p.life=a,p.full=a,p.size=l,p.r=u,p.g=c,p.b=h,p.fall=d,this.live.push(p)}burst(e,t,i,r,s,o,a,l,u,c){for(let h=0;h<r;h+=1){const d=Math.random()*Math.PI*2,p=s*(.25+Math.random()*.85),g=Math.random()<.35?.7:.12;this.emit(e,t,i,(Math.cos(d)*.75+o*1.1)*p,(.25+Math.random()*.95)*p*.8,(Math.sin(d)*.75+a*1.1)*p,.25+Math.random()*.5,.024+Math.random()*.026,(l+g)*2.4,(u+g*.8)*2.4,(c+g*.55)*2.4,13)}}clear(){for(;this.live.length>0;){const e=this.live.pop();e&&this.spare.push(e)}}update(e,t,i){for(this.embers+=e*(5+i*16);this.embers>1;){this.embers-=1;const o=Math.random()*Math.PI*2,a=7.3+Math.random()*.7;this.emit(Math.sin(o)*a,-.4,Math.cos(o)*a,(Math.random()-.5)*.7,.8+Math.random()*1.2,(Math.random()-.5)*.7,1.4+Math.random()*1.6,.035,2.2,.75,.15,-.25)}t.getWorldPosition(this.eye);const r=this.at.array,s=this.tint.array;for(let o=this.live.length-1;o>=0;o-=1){const a=this.live[o];if(a.life-=e,a.life>0)continue;this.spare.push(a);const l=this.live.pop();l&&l!==a&&(this.live[o]=l)}this.live.forEach((o,a)=>{o.vy-=o.fall*e,o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e,o.fall>0&&o.y<.03&&o.vy<0&&(o.y=.03,o.vy*=-.42,o.vx*=.7,o.vz*=.7),this.tail.set(o.vx,o.vy,o.vz);const l=this.tail.length()||1,u=Math.min(.7,o.size+l*.055)/l;this.side.set(this.eye.x-o.x,this.eye.y-o.y,this.eye.z-o.z).cross(this.tail).normalize().multiplyScalar(o.size);const c=o.x-o.vx*u,h=o.y-o.vy*u,d=o.z-o.vz*u,p=a*12;r[p]=c-this.side.x,r[p+1]=h-this.side.y,r[p+2]=d-this.side.z,r[p+3]=c+this.side.x,r[p+4]=h+this.side.y,r[p+5]=d+this.side.z,r[p+6]=o.x-this.side.x,r[p+7]=o.y-this.side.y,r[p+8]=o.z-this.side.z,r[p+9]=o.x+this.side.x,r[p+10]=o.y+this.side.y,r[p+11]=o.z+this.side.z;const g=Math.min(1,o.life/o.full*1.8);for(let M=0;M<4;M+=1){const v=a*16+M*4;s[v]=o.r,s[v+1]=o.g,s[v+2]=o.b,s[v+3]=g}}),this.geometry.setDrawRange(0,this.live.length*6),this.at.needsUpdate=!0,this.tint.needsUpdate=!0}}const Eu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Do{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const PR=new Zp(-1,1,1,-1,0,1);class LR extends Wt{constructor(){super(),this.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new rt([0,2,0,0,2,0],2))}}const IR=new LR;class jp{constructor(e){this._mesh=new Mt(IR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,PR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class ay extends Do{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ln?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ka.clone(e.uniforms),this.material=new Ln({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new jp(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Gg extends Do{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class NR extends Do{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class DR{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new me);this._width=i.width,this._height=i.height,t=new Un(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Dn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ay(Eu),this.copyPass.material.blending=vs,this.timer=new Ww}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Gg!==void 0&&(o instanceof Gg?i=!0:o instanceof NR&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class UR extends Do{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ze}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const FR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ze(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class bo extends Do{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new me(e.x,e.y):new me(256,256),this.clearColor=new Ze(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Un(s,o,{type:Dn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new Un(s,o,{type:Dn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new Un(s,o,{type:Dn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}const a=FR;this.highPassUniforms=Ka.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ln({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new me(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ka.clone(Eu.uniforms),this.blendMaterial=new Ln({uniforms:this.copyUniforms,vertexShader:Eu.vertexShader,fragmentShader:Eu.fragmentShader,premultipliedAlpha:!0,blending:pi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ze,this._oldClearAlpha=1,this._basic=new hi,this._fsQuad=new jp(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new me(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=bo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=bo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new Ln({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new me(.5,.5)},direction:{value:new me(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Ln({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}bo.BlurDirectionX=new me(1,0);bo.BlurDirectionY=new me(0,1);const jl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class OR extends Do{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ka.clone(jl.uniforms),this.material=new Wx({name:jl.name,uniforms:this.uniforms,vertexShader:jl.vertexShader,fragmentShader:jl.fragmentShader}),this._fsQuad=new jp(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ct.getTransfer(this._outputColorSpace)===_t&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===bp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Rp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Cp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===wc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Lp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ip?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Pp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Hg=1.02,Vg=32,Wg=8,BR={uniforms:{tDiffuse:{value:null}},vertexShader:`
varying vec2 vAt;
void main() { vAt = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
uniform sampler2D tDiffuse;
varying vec2 vAt;
void main() {
  vec4 seen = texture2D(tDiffuse, vAt);
  vec2 off = (vAt - 0.5) * 1.15;
  float edge = (1.0 - 0.45 * smoothstep(0.16, 0.7, dot(off, off))) * (1.0 - 0.5 * smoothstep(0.84, 1.0, vAt.y));
  gl_FragColor = vec4(seen.rgb * edge, seen.a);
}`};class kR{constructor(e,t){this.kit=e,this.scene=t,this.camera=new Pn(Vg,1,1,170),this.probe=new Pn(Vg,1,1,170),this.points=[],this.at=new z,this.seen=null,this.goal=null,this.now=null,this.menu=!1,this.jolt=0,this.time=0,this.composer=null,this.composed="",this.made="low",this.size=new me,this.haze=new Hp(722951,40,90),t.fog=this.haze;for(let i=0;i<24;i+=1){const r=i/24*ht,s=Math.max(Math.abs(Math.sin(r)),Math.abs(Math.cos(r))),o=ln+(s>.95?1.2:.4);this.points.push(new z(Math.sin(r)*o,0,Math.cos(r)*o),new z(Math.sin(r)*o,.7,Math.cos(r)*o))}}knock(e){this.kit.reducedMotion||(this.jolt=Math.min(1,this.jolt+e))}update(e,t=!1){this.time+=e;const i=this.kit.hud.layout();(i!==this.seen||t!==this.menu)&&(this.seen=i,this.menu=t,this.goal=this.stand(i));const r=this.goal;if(!r)return;(!this.now||this.kit.reducedMotion)&&(this.now={...r});const s=1-Math.exp(-e*7);this.now.distance+=(r.distance-this.now.distance)*s,this.now.x+=(r.x-this.now.x)*s,this.now.y+=(r.y-this.now.y)*s,this.jolt*=Math.exp(-e*9),this.pose(this.camera,this.now.distance),this.camera.position.x+=Math.sin(this.time*71)*this.jolt*.16,this.camera.position.y+=Math.sin(this.time*57)*this.jolt*.16,this.haze.near=this.now.distance+5,this.haze.far=this.now.distance+42,this.camera.setViewOffset(i.width,i.height,-this.now.x,-this.now.y,i.width,i.height)}project(e,t,i,r){return this.at.set(e,t,i).project(this.camera),{x:(this.at.x*.5+.5)*r.width,y:(.5-this.at.y*.5)*r.height}}pose(e,t){e.position.set(0,Math.sin(Hg)*t,Math.cos(Hg)*t),e.lookAt(0,0,0),e.updateMatrixWorld()}stand(e){const{free:t}=e,i=e.shape==="upright"?{left:t.left,top:t.top,right:t.right,bottom:t.top+(t.bottom-t.top)*.215}:{left:t.left+(t.right-t.left)*(e.shape==="short"?.56:.42),top:t.top,right:t.right,bottom:t.bottom},r=[this.menu?i:t];!this.menu&&e.shape==="short"&&e.say&&r.push({left:e.say.right,top:e.free.top,right:e.actions?e.actions.left:e.free.right,bottom:e.height-e.inset.bottom});let s={distance:150,x:0,y:0};this.probe.aspect=e.width/Math.max(1,e.height),this.probe.updateProjectionMatrix();for(const o of r){const a=o.right-o.left-Wg*2,l=o.bottom-o.top-Wg*2;if(a<40||l<40)continue;let u=8,c=150;for(let d=0;d<20;d+=1){const p=(u+c)/2,g=this.extent(p,e);g.right-g.left<=a&&g.bottom-g.top<=l?c=p:u=p}if(c>=s.distance)continue;const h=this.extent(c,e);s={distance:c,x:(o.left+o.right-h.left-h.right)/2,y:(o.top+o.bottom-h.top-h.bottom)/2}}return s}extent(e,t){this.pose(this.probe,e);let i=1/0,r=1/0,s=-1/0,o=-1/0;for(const a of this.points){this.at.copy(a).project(this.probe);const l=(this.at.x*.5+.5)*t.width,u=(.5-this.at.y*.5)*t.height;i=Math.min(i,l),s=Math.max(s,l),r=Math.min(r,u),o=Math.max(o,u)}return{left:i,top:r,right:s,bottom:o}}render(e){if(this.kit.quality==="low"){e.render(this.scene,this.camera);return}if(e.getDrawingBufferSize(this.size),this.composer&&this.made!==this.kit.quality&&(this.composer.dispose(),this.composer=null,this.composed=""),!this.composer){this.made=this.kit.quality;const i=new Un(this.size.x,this.size.y,{type:Dn,samples:this.kit.quality==="high"?4:0});this.composer=new DR(e,i),this.composer.addPass(new UR(this.scene,this.camera)),this.composer.addPass(new bo(new me(this.size.x/2,this.size.y/2),.5,.6,.92)),this.composer.addPass(new ay(BR)),this.composer.addPass(new OR)}const t=`${this.size.x}x${this.size.y}`;t!==this.composed&&(this.composed=t,this.composer.setSize(this.size.x,this.size.y)),this.composer.render()}}const Xg="best",zR=1;function GR(n){const e=new Vp,t=_R(n,e,(T,L,I)=>s.burst(T,L,I,7,3,0,0,1,.4,.08)),i=wR(n,e,t.plate),r=xR(n,e,t.plate,t.hot,t.crust,oy(n)),s=new CR(700);e.add(s.mesh);const o=new AR(gR(n));e.add(o.mesh);const a=new MR(n,e),l=new kR(n,e),u=new yR(n,l),c=Vb(n,()=>t.blow()),h=new zb,d=n.store.get(Xg);let p=typeof d=="number"?d:0,g=0,M=0,v=0,f=!1,m=!1,y=!1;const x={pairs:"Faster, and in pairs",slag:"Faster. Never swing at grey slag: let it fall",threes:"Faster, and in threes",faster:"Faster"},E={drop(){},swing(T,L){i.swing(T,L)},whiff(T){const L=Nt(h.angle,1.5),I=Dt(h.angle,1.5);s.burst(L,.25,I,T?12:5,T?2.6:1.8,0,0,.5,.35,.2),T&&(i.stagger(.42),l.knock(.2))},strike(T){const L=st[T.metal],I=T.grade==="ricochet",V=I||T.grade==="perfect",K=st[I?T.bounce:T.mould].angle;i.strike(T.phi,I,L.r,L.g,L.b),s.burst(T.x,T.y,T.z,I?72:V?46:26,I?8:V?6.4:4.6,Nt(K,.6),Dt(K,.6),L.r,L.g,L.b),a.go(T.x,.05,T.z,.5,V?1.9:1.3,V?.36:.26,V?.9:.55,L.r,L.g,L.b),I&&a.go(0,.06,0,1,6.6,.55,.5,L.r+.3,L.g+.3,L.b+.3),l.knock(I?.6:V?.35:.18)},bounce(T){const L=st[T.metal],I=st[T.mould].angle;t.flash(T.bounce,!1),s.burst(T.x,T.y+.1,T.z,40,6.5,Nt(I,.8),Dt(I,.8),L.r,L.g,L.b),a.go(T.x,.7,T.z,.4,2,.3,.9,L.r,L.g,L.b),l.knock(.3)},pour(T){const L=st[T.metal],I=T.grade==="ricochet";t.flash(T.metal,!0),s.burst(Nt(L.angle,ln),ki+.1,Dt(L.angle,ln),I?44:20,I?5.4:3.6,0,0,L.r,L.g,L.b),o.puff(Nt(L.angle,ln),ki+.2,Dt(L.angle,ln),I?5:3,L.r,L.g,L.b),a.go(Nt(L.angle,ln),.05,Dt(L.angle,ln),1.1,I?2.2:1.8,.35,.7,L.r,L.g,L.b)},reject(T){t.flash(T.mould,!1)},spill(T){const L=st[T.metal];t.alarm(),i.flinch(),l.knock(.9),o.puff(T.x,.2,T.z,4,L.r,L.g,L.b),s.burst(T.x,.1,T.z,30,4,0,0,L.r,L.g,L.b),a.go(T.x,.05,T.z,.4,2.1,.45,.9,1,.12,.05)},fade(T){const L=st[T.metal];s.burst(T.x,T.y,T.z,14,3,0,0,L.r,L.g,L.b)},slag(T,L){const I=L>0;s.burst(T.x,T.y,T.z,I?50:24,I?6.5:3,0,0,Bn.r,Bn.g,Bn.b),I?i.strike(T.phi,!0,Bn.r,Bn.g,Bn.b):(i.flinch(),i.stagger(.4)),l.knock(I?.4:.6),a.go(T.x,.05,T.z,.4,1.8,.35,.7,Bn.r,Bn.g,Bn.b)},crumble(T){s.burst(T.x,.12,T.z,12,2,0,0,Bn.r*.4,Bn.g*.4,Bn.b*.4)},sweep(T){a.go(0,.05,0,.8,6.8,.7,.6,1,.72,.3),T&&s.burst(T.x,.3,T.z,30,4.5,0,0,1,.7,.25)},step(){t.surge(),a.go(0,.04,0,6.8,1.2,.8,.5,1,.35,.08)},chain(){}},w=(T,L,I,V,K)=>u.rise(T,L,I,1.5,V,K),_={drop(T){c.drop((T.y-yn)/T.speed,T.slag,T.x)},swing(T,L){E.swing(T,L),c.swing()},whiff(T){E.whiff(T),c.whiff(T),T&&w("Off the ring","#f6ece1",Nt(h.angle,1.5),Dt(h.angle,1.5),!1)},strike(T){E.strike(T);const L=st[T.metal].note;if(T.grade==="ricochet"){y=!0,M=.08,c.ricochet(L,T.x);return}c.strike(L,T.grade==="perfect",T.x),T.grade==="perfect"&&(M=.045)},bounce(T){E.bounce(T),c.bounce(st[T.metal].note,T.x)},pour(T,L){if(E.pour(T,L),c.pour(st[T.metal].note,S.chain,T.x),L===0)return;const I=st[T.metal],V=T.grade==="ricochet"?"Ricochet ":T.paired?"Double ":T.grade==="perfect"?"Perfect ":"";w(`${V}+${L}`,I.css,Nt(I.angle,ln)+(T.paired&&T.seed<.5?.5:0),Dt(I.angle,ln),T.grade==="perfect"||T.grade==="ricochet")},reject(T){E.reject(T),c.reject(T.x),n.hud.say(`${st[T.metal].name} does not fit the ${st[T.mould].name.toLowerCase()} mould`,1.8)},spill(T){E.spill(T),u.spill(),c.spill(S.onFloor,T.x),S.over?(v=zR,c.over()):S.onFloor===cs-1&&n.hud.say("One more on the floor ends the run",2.4)},fade(T){E.fade(T)},slag(T,L){if(E.slag(T,L),c.slag(L>0,T.x),L>0){M=.05,w(`Smashed +${L}`,Bn.css,T.x,T.z,!0);return}w("Chain lost","#ff9a86",T.x,T.z,!0),n.hud.say("That was slag. Let it fall, or ricochet it",2.4)},crumble(T){E.crumble(T),c.crumble(T.x)},sweep(T,L){if(E.sweep(T,L),c.sweep(),T){u.sweep(),n.hud.say(`${ic} in a row: one off the floor`,2.2);return}w(`Clean floor +${L}`,"#ffe7b0",0,0,!0)},step(T){E.step(T),c.step(S.level),n.hud.say(x[T],T==="slag"?3.4:1.8)},chain(T){c.chain(T),!y&&(y=!0,n.hud.say("Ricochet when the ring is shut: triple points. Miss, and it drops",4))}};let S=new Zl(_,Math.random),N=new Zl(E,Math.random);const R=()=>{n.hud.counter("score","Score",String(S.score)),n.hud.counter("best","Best",String(Math.max(p,S.score))),n.hud.counter("chain","Chain",`x${S.multiplier}`),n.hud.counter("speed","Speed",`${S.heat.toFixed(1)}x`),n.hud.meter("sweep","Streak bonus",S.sweeps/ic)},D=(T,L,I,V,K)=>{g+=T,s.limit=n.quality==="low"?220:n.quality==="medium"?450:700,t.update(T,I,V),i.update(T,h.angle,L.over),r.update(L.ingots,g),l.update(T,K);for(const H of L.ingots){if(H.phase!=="fly"||H.grade!=="ricochet"&&!H.swept)continue;const W=st[H.metal];s.burst(H.x,H.y,H.z,2,1.2,0,0,W.r,W.g,W.b)}a.update(T),o.update(T,l.camera,n.quality==="low"?.35:.7+V*.3),s.update(T,l.camera,V)};return l.update(0),{scene:e,camera:l.camera,start(T){S=new Zl(_,Math.random,Sa.find(L=>L.id===T.difficulty)??Sa[0]),m=!1,v=0,M=0,f=!1,h.reset(),i.reset(),s.clear(),a.clear(),o.clear(),t.clear(),u.clear(),c.start(),n.hud.objective(p>0?`Match the colour. Beat ${p}`:"Match the colour"),n.hud.say(S.shift.slagFrom===0?"Swing as the ring closes. Let grey slag fall":"Face the mould of the same colour. Swing as the ring closes",5),R()},update(T,L){S.over||h.update(L);const I=M>0?T*.25:T;M=Math.max(0,M-T),S.update(I,h.mould,L.pressed("primary"),L.pressed("secondary")),!m&&p>0&&S.score>p&&(m=!0,n.hud.objective("New best. Keep it going"),n.hud.say("New best",2),a.go(0,.05,0,.8,6.8,.9,.8,1,.8,.4),c.best()),R(),D(T,S,S.over?-1:h.mould,S.progress,!1),u.draw(T,S.onFloor),c.update({playing:!S.over,heat:S.heat,level:S.level,danger:S.onFloor===cs-1}),!(!S.over||f)&&(v-=T,!(v>0)&&(f=!0,u.clear(),S.score>p&&(p=S.score,n.store.set(Xg,p)),n.end({won:!1,title:"Three on the floor",reason:S.lastSpill==="wrong"?"The last ingot went to the wrong mould and spilled.":"The last ingot got past the shield.",results:[{label:"Time",value:`${Math.floor(S.time/60)}:${String(Math.floor(S.time%60)).padStart(2,"0")}`},{label:"Ingots poured",value:String(S.poured)},{label:"Perfect swings",value:String(S.perfects)},{label:"Ricochets",value:String(S.ricochets+S.smashed)},{label:"Longest chain",value:String(S.bestChain)},{label:`${S.shift.name}, top speed`,value:`${S.heat.toFixed(1)}x`}]})))},idle(T){if(c.update({playing:!1,heat:1,level:0,danger:!1}),f){S.cool(T),D(T,S,-1,S.progress,!0);return}N.time>40&&(N=new Zl(E,Math.random));const L=oR(N);L.facing>=0&&h.face(L.facing),N.update(T,h.mould,L.press,L.power),D(T,N,h.mould,.2,!0)},render(T){l.render(T)},snapshot(){return{score:S.score,progress:S.progress,health:Math.max(0,1-S.onFloor/cs),stats:{speed:Math.round(S.fallSpeed*100)/100,heat:Math.round(S.heat*100)/100,lives:Math.max(0,cs-S.onFloor),maxLives:cs,onFloor:S.onFloor,multiplier:S.multiplier,chain:S.chain,poured:S.poured,perfects:S.perfects,ricochets:S.ricochets,smashed:S.smashed,sweep:S.sweeps,step:S.level,difficulty:Sa.indexOf(S.shift),falling:S.ingots.filter(T=>T.phase==="fall"&&!T.slag).length,slag:S.ingots.filter(T=>T.phase==="fall"&&T.slag).length,facing:h.mould}}}}}const HR={title:"Ricochet Foundry",tagline:"Bat hot metal into its mould",briefing:"Hold the casting floor with your shield. Face the mould that matches the ingot and swing as its ring closes. Three on the floor ends the run.",theme:{accent:"#ff9d3f",ink:"#f6ece1",surface:"#140d0a"},actions:{primary:"Swing",secondary:"Ricochet"},options:[{id:"difficulty",label:"Level",choices:Sa.map(n=>({id:n.id,label:n.name}))}],setup:GR},VR=["primary","secondary","jump","dash","use"],qg=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],Yg={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},eu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},WR={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},kf=56,XR=.16;class qR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,kf);this.stickVector={x:s/a*(l/kf),y:-o/a*(l/kf)};const u=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var d,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const g of t)eu[g]&&a.add(eu[g]);for(const g of this.tapped)eu[g]&&a.add(eu[g]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const g of l){if(!g||!g.connected)continue;const M=E=>Math.abs(g.axes[E]??0)>XR?g.axes[E]:0,v=M(0),f=M(1),m=M(2),y=M(3);let x=v!==0||f!==0||m!==0||y!==0;i+=v,r-=f,s+=m*2.6*e,o-=y*1.8*e;for(const[E,w]of Object.entries(WR))(d=g.buttons[Number(E)])!=null&&d.pressed&&(a.add(w),x=!0);(p=g.buttons[9])!=null&&p.pressed&&(u=!0),x&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const YR=[],zf={items:YR},$g=zf==null?void 0:zf.items,em=(Array.isArray($g)?$g:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),$R=new Set(em.map(n=>n.id)),Kg=em.some(n=>n.kind==="coin"),tu={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},KR={low:1,medium:1.5,high:2},JR={low:1e6,medium:16e5,high:16e5},Ld=new Set,bn=n=>(n&&Ld.size<4e3&&Ld.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...Ld],writable:!1,configurable:!1});function Fe(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function ZR(n,e){var Te;await Uy();let t={...tu},i={},r=0;try{const B=JSON.parse(pn.loadSaved()||"{}");if(B&&typeof B=="object"){const Z=B.settings||{};t={volume:typeof Z.volume=="number"?Math.min(1,Math.max(0,Z.volume)):tu.volume,sensitivity:typeof Z.sensitivity=="number"?Math.min(3,Math.max(.2,Z.sensitivity)):tu.sensitivity,invertY:Z.invertY===!0,quality:["low","medium","high"].includes(Z.quality)?Z.quality:tu.quality,reducedMotion:typeof Z.reducedMotion=="boolean"?Z.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},B.store&&typeof B.store=="object"&&(i=B.store),typeof B.best=="number"&&Number.isFinite(B.best)&&(r=Math.max(0,Math.floor(B.best)))}}catch{}const s=()=>pn.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=Fe("canvas",{id:"toki-view",tabindex:0}),c=Fe("canvas",{id:"toki-hud-canvas"}),h=Fe("div",{class:"toki-objective"}),d=Fe("div",{class:"toki-meters"}),p=Fe("div",{class:"toki-counters"}),g=Fe("div",{class:"toki-say",role:"status"}),M=Fe("div",{class:"toki-crosshair",hidden:!0}),v=Fe("div",{class:"toki-say-room"},[g]),f=Fe("div",{id:"toki-hud"},[h,d,p,v,M]),m=Fe("div",{class:"toki-safe"}),y=Fe("div",{class:"toki-stick",hidden:!0},[Fe("div",{class:"toki-knob"})]),x=Fe("div",{class:"toki-touch-buttons",hidden:!0}),E=Fe("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>ce()}),w=Fe("div",{id:"toki-screen",hidden:!0}),_=Fe("div",{id:"toki-shell"},[u,c,f,y,x,E,w,m]);_.style.setProperty("--accent",n.theme.accent),_.style.setProperty("--ink",n.theme.ink),_.style.setProperty("--surface",n.theme.surface),e.replaceChildren(_),document.title=n.title;const S=new kb({canvas:u,antialias:t.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=t.quality!=="low",S.shadowMap.type=hx,S.toneMapping=wc,S.info.autoReset=!1;let N=1,R=0,D=!1;const T=()=>{const B=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),Z=Math.sqrt(JR[t.quality]/B),ue=Math.min(window.devicePixelRatio||1,KR[t.quality],Z)*N;Math.abs(ue-S.getPixelRatio())>.01&&S.setPixelRatio(ue)};T();const L=new AudioContext,I=L.createGain(),V=L.createAnalyser();V.fftSize=512,I.gain.value=t.volume,I.connect(V),V.connect(L.destination);const K=new Float32Array(V.fftSize);let H=0;const W=new Map,C=new Map;let U=0,k=null,j=!1;const ae=[],X=()=>{const B=_.getBoundingClientRect(),Z=e.clientWidth||1,ue=e.clientHeight||1,q=li=>{const xi=li.getBoundingClientRect();return xi.width<1||xi.height<1?null:Object.freeze({left:Math.floor(xi.left-B.left),top:Math.floor(xi.top-B.top),right:Math.ceil(xi.right-B.left),bottom:Math.ceil(xi.bottom-B.top)})},ye=window.getComputedStyle(m),Ve=li=>Math.max(0,Math.round(parseFloat(li)||0)),Ee=Object.freeze({top:Ve(ye.paddingTop),right:Ve(ye.paddingRight),bottom:Ve(ye.paddingBottom),left:Ve(ye.paddingLeft)}),nt=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),wt=q(h),Rt=q(d),Xt=q(p),Tn=q(v),Kn=q(x),Ji=q(E);let Di=Ee.left,qt=Ee.top,Jn=Z-Ee.right,_i=ue-Ee.bottom;for(const li of[wt,Ji,Xt,Rt,Tn])li&&(li.top+li.bottom<ue?qt=Math.max(qt,li.bottom):_i=Math.min(_i,li.top));return Kn&&Kn.top<_i&&Kn.bottom>qt&&((Kn.left-Di)*(_i-qt)>=(Jn-Di)*(Kn.top-qt)?Jn=Math.min(Jn,Kn.left):_i=Kn.top),Jn=Math.max(Di,Jn),_i=Math.max(qt,_i),Object.freeze({width:Z,height:ue,shape:nt==="upright"||nt==="short"?nt:"wide",touch:!E.hidden,inset:Ee,objective:wt,meters:Rt,counters:Xt,say:Tn,actions:Kn,pause:Ji,free:Object.freeze({left:Di,top:qt,right:Jn,bottom:_i})})},se={layout(){return k??(k=X())},onLayout(B){typeof B=="function"&&ae.length<8&&ae.push(B)},objective(B){h.textContent!==B&&(k=null),h.textContent=bn(B),h.hidden=!B},meter(B,Z,ue){let q=W.get(B);if(ue===null){q==null||q.row.remove(),W.delete(B),k=null;return}if(!q){k=null;const ye=Fe("div",{class:"toki-meter-fill"}),Ve=Fe("div",{class:"toki-meter"},[Fe("span",{text:bn(Z)}),Fe("div",{class:"toki-meter-track"},[ye])]);d.append(Ve),q={row:Ve,fill:ye},W.set(B,q)}q.fill.style.width=`${Math.round(Math.min(1,Math.max(0,ue))*100)}%`},counter(B,Z,ue){let q=C.get(B);if(ue===null){q==null||q.row.remove(),C.delete(B),k=null;return}if(!q){k=null;const ye=Fe("strong"),Ve=Fe("div",{class:"toki-counter"},[Fe("span",{text:bn(Z)}),ye]);p.append(Ve),q={row:Ve,value:ye},C.set(B,q)}q.value.textContent!==ue&&((q.value.textContent||"").length!==ue.length&&(k=null),q.value.textContent=bn(ue))},say(B,Z=4){g.textContent=bn(B),g.hidden=!B,k=null,window.clearTimeout(U),B&&(U=window.setTimeout(()=>{g.hidden=!0,k=null},Z*1e3))},crosshair(B){M.hidden=!B},canvas:c},ge=()=>{var B;se.objective("");for(const Z of[...W.keys()])se.meter(Z,"",null);for(const Z of[...C.keys()])se.counter(Z,"",null);se.say(""),se.crosshair(!1),(B=c.getContext("2d"))==null||B.clearRect(0,0,c.width,c.height)};let ve=a?"preview":"title",xe=!1,Ge={title:"",reason:"",results:[],newBest:!1};const ft=(B,Z)=>typeof B=="string"||typeof B=="number"?String(B).replace(/\s+/g," ").trim().slice(0,Z):"",de={renderer:S,audio:{ctx:L,out:I},hud:se,owns:B=>$R.has(B)&&pn.owns(B),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(B,Z){const ue=document.createElement("canvas");return ue.width=Math.max(1,Math.min(4096,Math.floor(B))),ue.height=Math.max(1,Math.min(4096,Math.floor(Z))),ue},end(B){if(ve!=="playing")return;ve="ended",xe=!!(B!=null&&B.won),Ye.releaseAll(),_e();const Z=Math.max(0,Math.floor(he.snapshot().score||0)),ue=(Array.isArray(B==null?void 0:B.results)?B.results:[]).slice(0,6).map(ye=>({label:ft(ye==null?void 0:ye.label,24),value:ft(ye==null?void 0:ye.value,24)})).filter(ye=>ye.label&&ye.value),q=Z>r;q&&(r=Z,s()),Ge={title:ft(B==null?void 0:B.title,40),reason:ft(B==null?void 0:B.reason,160),results:ue,newBest:q},pn.gameOver(Z,xe),fe("ended")},store:{get:B=>i[B],set(B,Z){B.length>32||Object.keys(i).length>=16&&!(B in i)||(i[B]=typeof Z=="string"?Z.slice(0,120):Z,s())}}};if(a){const B=(o.get("preview")||"").split(",").filter(Boolean);pn.setOwnedForPreview(B),f.hidden=!0;const Z=new Vp;Z.background=new Ze(1645345),Z.add(new Xx(14673663,2105898,1.1));const ue=new Ad(16777215,2.4);ue.position.set(3,5,4),ue.castShadow=!0,Z.add(ue);const q=new Ad(10467327,1.2);q.position.set(-4,2,-3),Z.add(q);const ye=new Mt(new Ec(1.6,48),new zn({color:2369070,roughness:.9}));ye.rotation.x=-Math.PI/2,ye.receiveShadow=!0,Z.add(ye);const Ve=n.preview?n.preview(de,B):new Kt,Ee=new jr().setFromObject(Ve),nt=Ee.getSize(new z),wt=Ee.getCenter(new z),Rt=1.5/Math.max(nt.x,nt.y,nt.z,.001),Xt=new Kt;Ve.position.sub(wt),Xt.add(Ve),Xt.scale.setScalar(Rt),Xt.position.y=nt.y*Rt/2+.02,Z.add(Xt);const Tn=new Pn(38,1,.1,50);Tn.position.set(2.1,1.5,2.6),Tn.lookAt(0,.7,0);const Kn=()=>{const qt=e.clientWidth||1,Jn=e.clientHeight||1;S.setSize(qt,Jn,!1),Tn.aspect=qt/Jn,Tn.updateProjectionMatrix()};new ResizeObserver(Kn).observe(e),Kn();let Ji=0;const Di=qt=>{l||(Xt.rotation.y=qt*6e-4),S.info.reset(),S.render(Z,Tn),Ji+=1,pn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Ji,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:ru,audioPeak:0,camera:[Tn.position.x,Tn.position.y,Tn.position.z],yaw:0,pitch:0,device:"keyboard"}),Ji===3&&pn.ready(),window.requestAnimationFrame(Di)};window.requestAnimationFrame(Di);return}const De=VR.filter(B=>typeof n.actions[B]=="string"),Ye=new qR({surface:u,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{ve==="playing"?ce():ve==="paused"&&ze==="pause"&&Le()},onTouch:()=>{Qe=!0,Me()},onStick:B=>{y.hidden=!B,B&&(y.style.left=`${B.x}px`,y.style.top=`${B.y}px`,y.firstElementChild.style.transform=`translate(${B.dx}px, ${B.dy}px)`)}});for(const B of De){const Z=Fe("button",{type:"button",class:`toki-touch toki-touch-${B}`,text:bn(n.actions[B])}),ue=q=>ye=>{ye.preventDefault(),Ye.setTouchAction(B,q)};Z.addEventListener("pointerdown",ue(!0));for(const q of["pointerup","pointercancel","pointerleave"])Z.addEventListener(q,ue(!1));x.append(Z)}let ne=!1;const pe=()=>{var B;if(Ye.device==="keyboard")try{const Z=u.requestPointerLock();(B=Z==null?void 0:Z.catch)==null||B.call(Z,()=>{})}catch{}},_e=()=>{document.pointerLockElement&&document.exitPointerLock(),ne=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?ne=!0:ne&&ve==="playing"&&(ne=!1,ce())}),document.addEventListener("visibilitychange",()=>{document.hidden&&ve==="playing"&&ce()}),u.addEventListener("pointerdown",B=>{window.focus(),ve==="playing"&&B.pointerType==="mouse"&&pe()});const he=n.setup(de),Re={};for(const B of n.options||[])Re[B.id]=((Te=B.choices[0])==null?void 0:Te.id)??"";let Je=0,Q=0;const Ae=()=>{ge(),Ye.releaseAll(),he.start({...Re}),Je=0,Q=0,H=0,ve="playing",fe(null),L.resume(),pn.gameplayStart(),pe(),D=!1,R=0},ce=()=>{ve==="playing"&&(ve="paused",Ye.releaseAll(),_e(),L.suspend(),fe("pause"))},Le=()=>{ve==="paused"&&(ve="playing",fe(null),L.resume(),pe())},F=()=>{ge(),ve="title",L.resume(),fe("title")};pn.onPause(()=>ce()),pn.onContinue(()=>{ve!=="ended"||xe||!Kg||!he.resume||(Ye.releaseAll(),he.resume(),ve="playing",fe(null),L.resume())}),window.addEventListener("keydown",B=>{B.code!=="Enter"||B.repeat||ze!=="title"&&ze!=="ended"&&ze!=="pause"||(B.preventDefault(),ze==="pause"?Le():Ae())});const Ue=B=>{var Z;B&&(window.parent===window||(Z=navigator.userActivation)!=null&&Z.hasBeenActive)&&B.focus({preventScroll:!0})};let ze=null,Qe=!1;function Me(){const B=Qe&&ze===null;x.hidden===B&&(k=null,j=!0),x.hidden=!B,E.hidden=!B}let dt="title";const Oe=(B,Z,ue,q=!1)=>Fe("button",{id:B,type:"button",class:q?"toki-button toki-primary":"toki-button",text:Z,onclick:ue}),Ke=(B,Z,ue,q)=>Fe("div",{class:"toki-field"},[Fe("span",{class:"toki-label",text:B}),Fe("div",{class:"toki-segmented",role:"group","aria-label":B},Z.map(ye=>Fe("button",{type:"button",class:"toki-segment","aria-pressed":String(ue()===ye.id),text:ye.label,onclick:()=>{q(ye.id),fe(ze)}})))]),P=(B,Z,ue,q,ye,Ve)=>{const Ee=Fe("input",{type:"range",min:Z,max:ue,step:q,value:ye,"aria-label":B,oninput:()=>{Ve(Number(Ee.value)),s()}});return Fe("label",{class:"toki-field"},[Fe("span",{class:"toki-label",text:B}),Ee])},A=(B,Z,ue)=>{const q=Fe("input",{type:"checkbox","aria-label":B,oninput:()=>{ue(q.checked),s()}});return q.checked=Z,Fe("label",{class:"toki-field toki-toggle"},[Fe("span",{class:"toki-label",text:B}),q])},Y=()=>em.length>0&&pn.hasStore()?Oe("toki-store","Store",()=>pn.openStore()):null;function fe(B){if(ze=B,Me(),w.hidden=B===null,w.dataset.screen=B??"",f.hidden=ve!=="playing"&&ve!=="paused",k=null,B===null){w.replaceChildren(),Ue(u);return}let Z;if(B==="title")Z=Fe("div",{class:"toki-panel toki-title"},[Fe("h1",{text:bn(n.title)}),Fe("p",{class:"toki-tagline",text:bn(n.tagline)}),Fe("p",{class:"toki-briefing",text:bn(n.briefing)}),...(n.options||[]).map(ue=>Ke(bn(ue.label),ue.choices.map(q=>({id:q.id,label:bn(q.label)})),()=>Re[ue.id],q=>{Re[ue.id]=q})),Fe("div",{class:"toki-row"},[Oe("toki-play","Play",Ae,!0),Y(),Oe("toki-settings","Settings",()=>{dt="title",fe("settings")}),Oe("toki-controls","Controls",()=>{dt="title",fe("controls")})])]);else if(B==="pause")Z=Fe("div",{class:"toki-panel"},[Fe("h2",{text:"Paused"}),Fe("div",{class:"toki-column"},[Oe("toki-resume","Resume",Le,!0),Y(),Oe("toki-settings","Settings",()=>{dt="pause",fe("settings")}),Oe("toki-controls","Controls",()=>{dt="pause",fe("controls")}),Oe("toki-restart","Restart",Ae),Oe("toki-title","Quit to title",F)])]);else if(B==="ended"){const ue=Math.max(0,Math.floor(he.snapshot().score||0)),q=ye=>ye.toLocaleString("en-US");Z=Fe("div",{class:`toki-panel toki-ended ${xe?"toki-won":"toki-lost"}`},[Fe("p",{class:"toki-tagline",text:xe?"Run complete":"Run over"}),Fe("h2",{text:bn(Ge.title)||(xe?"You made it":"Not this time")}),Ge.reason?Fe("p",{class:"toki-briefing",text:bn(Ge.reason)}):null,Fe("div",{class:"toki-scoreline"},[Fe("div",{class:"toki-score"},[Fe("span",{class:"toki-label",text:"Score"}),Fe("strong",{text:q(ue)})]),Fe("div",{class:"toki-score toki-best"},[Fe("span",{class:"toki-label",text:Ge.newBest?"New best":"Best"}),Fe("strong",{text:q(Math.max(r,ue))})])]),Ge.results.length?Fe("dl",{class:"toki-results"},Ge.results.flatMap(ye=>[Fe("dt",{text:bn(ye.label)}),Fe("dd",{text:bn(ye.value)})])):null,Fe("div",{class:"toki-row"},[Oe("toki-again","Play again",Ae,!0),!xe&&Kg&&he.resume&&pn.hasContinue()?Oe("toki-continue","Continue",()=>pn.offerContinue()):null,Y(),Oe("toki-title","Title",F)])])}else if(B==="settings")Z=Fe("div",{class:"toki-panel"},[Fe("h2",{text:"Settings"}),P("Volume",0,1,.05,t.volume,ue=>{t.volume=ue,I.gain.value=ue}),P("Look sensitivity",.2,3,.1,t.sensitivity,ue=>{t.sensitivity=ue}),A("Invert look up and down",t.invertY,ue=>{t.invertY=ue}),Ke("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,ue=>{t.quality=ue,S.shadowMap.enabled=ue!=="low",N=1,D=!1,R=0,T(),s()}),A("Reduce motion",t.reducedMotion,ue=>{t.reducedMotion=ue}),Fe("div",{class:"toki-row"},[Oe("toki-back","Back",()=>fe(dt),!0)])]);else{const ue=[["Move",qg[0][1],"Left stick"],["Look",qg[1][1],"Right stick"],...De.map(q=>[n.actions[q],Yg[q].keyboard,Yg[q].controller]),["Pause","Esc or P","Start"]];Z=Fe("div",{class:"toki-panel"},[Fe("h2",{text:"Controls"}),Fe("table",{class:"toki-table"},[Fe("thead",{},[Fe("tr",{},[Fe("th",{text:""}),Fe("th",{text:"Keyboard and mouse"}),Fe("th",{text:"Controller"})])]),Fe("tbody",{},ue.map(([q,ye,Ve])=>Fe("tr",{},[Fe("th",{text:q}),Fe("td",{text:ye}),Fe("td",{text:Ve})])))]),Fe("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Fe("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Fe("div",{class:"toki-row"},[Oe("toki-back","Back",()=>fe(dt),!0)])])}w.replaceChildren(Z),w.scrollTop=0,Ue(Z.querySelector(".toki-primary"))}const le=()=>{var ue;const B=e.clientWidth||1,Z=e.clientHeight||1;T(),S.setSize(B,Z,!1),he.camera.aspect=B/Z,he.camera.updateProjectionMatrix(),c.width=B,c.height=Z,k=null,j=!0,(ue=he.resize)==null||ue.call(he,B,Z)};new ResizeObserver(le).observe(e),le();const be=new z,Ce=new z;let ie=ru;const oe=()=>{const B=he.scene,Z={...ru,environment:B.environment!==null,fog:B.fog!==null,post:typeof he.render=="function"};return B.traverseVisible(ue=>{if(ue instanceof rl){Z.lights+=1,ue.castShadow&&(Z.shadowLights+=1);return}if(!(ue instanceof Mt))return;Z.meshes+=1,ue.castShadow&&(Z.casters+=1);const q=Array.isArray(ue.material)?ue.material[0]:ue.material;q&&(q instanceof zn?(Z.lit+=1,(q.map||q.bumpMap||q.normalMap||q.roughnessMap)&&(Z.textured+=1),(q.bumpMap||q.normalMap)&&(Z.relief+=1),(Z.environment||q.envMap)&&(Z.reflecting+=1)):q instanceof Fw||q instanceof Uw||q instanceof Q0?(Z.lit+=1,(q.map||q.bumpMap||q.normalMap)&&(Z.textured+=1),(q.bumpMap||q.normalMap)&&(Z.relief+=1),!(q instanceof Q0)&&q.envMap&&(Z.reflecting+=1)):q instanceof hi?Z.unlit+=1:Z.custom+=1)}),Z},we=[];let O=performance.now(),re=0,te=0;const Pe=B=>{var wt;const Z=(B-O)/1e3;O=B;const ue=Math.min(Math.max(Z,0),1/20);if(te+=1,j){j=!1;const Rt=se.layout();for(const Xt of ae)Xt(Rt)}ve==="playing"?(Ye.beginFrame(ue),he.update(ue,Ye),Je+=1,Q+=ue):(ve==="title"||ve==="ended")&&((wt=he.idle)==null||wt.call(he,ue)),S.info.reset(),he.render?he.render(S):S.render(he.scene,he.camera);const q=Z>.25;ve!=="paused"&&!q&&(we.push(Z),we.length>90&&we.shift());const ye=we.reduce((Rt,Xt)=>Rt+Xt,0)/Math.max(1,we.length),Ve=ye>0?1/ye:0;if(te%6===0&&L.state==="running"){V.getFloatTimeDomainData(K);let Rt=0;for(let Xt=0;Xt<K.length;Xt+=1)Rt+=K[Xt]*K[Xt];H=Math.max(H,Math.sqrt(Rt/K.length))}if(q)re=0;else if(ve!=="paused"&&we.length>=45&&!D){if(R>0)Ve<R*1.1&&(D=!0,N=1,T(),we.length=0),R=0,re=0;else if(re=Ve<50?re+Z:0,re>1.5&&N>.5){const Rt=N===1;Rt&&(R=Ve),N=Math.max(.5,N*(Rt?.7:.85)),T(),re=0,we.length=0}}(te===2||te%60===0)&&(ie=oe());const Ee=he.snapshot();he.camera.getWorldPosition(Ce),he.camera.getWorldDirection(be);const nt={phase:ve,score:Math.max(0,Math.floor(Ee.score||0)),progress:Math.min(1,Math.max(0,Ee.progress||0)),health:Math.min(1,Math.max(0,Ee.health??1)),stats:Ee.stats||{},tick:Je,runSeconds:Q,fps:Ve,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:ie,audioPeak:H,camera:[Ce.x,Ce.y,Ce.z],yaw:Math.atan2(be.x,be.z),pitch:Math.asin(Math.max(-1,Math.min(1,be.y))),device:Ye.device};pn.report(nt),te===2&&pn.ready(),window.requestAnimationFrame(Pe)};fe("title"),window.requestAnimationFrame(Pe)}function QR(){const n=aa.useRef(null),e=aa.useRef(!1);return aa.useEffect(()=>{e.current||!n.current||(e.current=!0,ZR(HR,n.current))},[]),av.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}fx(document.getElementById("root")).render(av.jsx(QR,{}));
