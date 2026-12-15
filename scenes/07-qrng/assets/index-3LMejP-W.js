(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(a){if(a.ep)return;a.ep=!0;const l=t(a);fetch(a.href,l)}})();var lh={exports:{}},Lo={},uh={exports:{}},At={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var K0;function cy(){if(K0)return At;K0=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),x=Symbol.iterator;function g(I){return I===null||typeof I!="object"?null:(I=x&&I[x]||I["@@iterator"],typeof I=="function"?I:null)}var y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,w={};function S(I,ae,Ie){this.props=I,this.context=ae,this.refs=w,this.updater=Ie||y}S.prototype.isReactComponent={},S.prototype.setState=function(I,ae){if(typeof I!="object"&&typeof I!="function"&&I!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,I,ae,"setState")},S.prototype.forceUpdate=function(I){this.updater.enqueueForceUpdate(this,I,"forceUpdate")};function _(){}_.prototype=S.prototype;function A(I,ae,Ie){this.props=I,this.context=ae,this.refs=w,this.updater=Ie||y}var P=A.prototype=new _;P.constructor=A,M(P,S.prototype),P.isPureReactComponent=!0;var C=Array.isArray,U=Object.prototype.hasOwnProperty,D={current:null},E={key:!0,ref:!0,__self:!0,__source:!0};function L(I,ae,Ie){var ie,ge={},be=null,Oe=null;if(ae!=null)for(ie in ae.ref!==void 0&&(Oe=ae.ref),ae.key!==void 0&&(be=""+ae.key),ae)U.call(ae,ie)&&!E.hasOwnProperty(ie)&&(ge[ie]=ae[ie]);var ee=arguments.length-2;if(ee===1)ge.children=Ie;else if(1<ee){for(var Te=Array(ee),Ye=0;Ye<ee;Ye++)Te[Ye]=arguments[Ye+2];ge.children=Te}if(I&&I.defaultProps)for(ie in ee=I.defaultProps,ee)ge[ie]===void 0&&(ge[ie]=ee[ie]);return{$$typeof:s,type:I,key:be,ref:Oe,props:ge,_owner:D.current}}function Y(I,ae){return{$$typeof:s,type:I.type,key:ae,ref:I.ref,props:I.props,_owner:I._owner}}function H(I){return typeof I=="object"&&I!==null&&I.$$typeof===s}function j(I){var ae={"=":"=0",":":"=2"};return"$"+I.replace(/[=:]/g,function(Ie){return ae[Ie]})}var re=/\/+/g;function ue(I,ae){return typeof I=="object"&&I!==null&&I.key!=null?j(""+I.key):ae.toString(36)}function O(I,ae,Ie,ie,ge){var be=typeof I;(be==="undefined"||be==="boolean")&&(I=null);var Oe=!1;if(I===null)Oe=!0;else switch(be){case"string":case"number":Oe=!0;break;case"object":switch(I.$$typeof){case s:case e:Oe=!0}}if(Oe)return Oe=I,ge=ge(Oe),I=ie===""?"."+ue(Oe,0):ie,C(ge)?(Ie="",I!=null&&(Ie=I.replace(re,"$&/")+"/"),O(ge,ae,Ie,"",function(Ye){return Ye})):ge!=null&&(H(ge)&&(ge=Y(ge,Ie+(!ge.key||Oe&&Oe.key===ge.key?"":(""+ge.key).replace(re,"$&/")+"/")+I)),ae.push(ge)),1;if(Oe=0,ie=ie===""?".":ie+":",C(I))for(var ee=0;ee<I.length;ee++){be=I[ee];var Te=ie+ue(be,ee);Oe+=O(be,ae,Ie,Te,ge)}else if(Te=g(I),typeof Te=="function")for(I=Te.call(I),ee=0;!(be=I.next()).done;)be=be.value,Te=ie+ue(be,ee++),Oe+=O(be,ae,Ie,Te,ge);else if(be==="object")throw ae=String(I),Error("Objects are not valid as a React child (found: "+(ae==="[object Object]"?"object with keys {"+Object.keys(I).join(", ")+"}":ae)+"). If you meant to render a collection of children, use an array instead.");return Oe}function ne(I,ae,Ie){if(I==null)return I;var ie=[],ge=0;return O(I,ie,"","",function(be){return ae.call(Ie,be,ge++)}),ie}function fe(I){if(I._status===-1){var ae=I._result;ae=ae(),ae.then(function(Ie){(I._status===0||I._status===-1)&&(I._status=1,I._result=Ie)},function(Ie){(I._status===0||I._status===-1)&&(I._status=2,I._result=Ie)}),I._status===-1&&(I._status=0,I._result=ae)}if(I._status===1)return I._result.default;throw I._result}var Z={current:null},Q={transition:null},G={ReactCurrentDispatcher:Z,ReactCurrentBatchConfig:Q,ReactCurrentOwner:D};function te(){throw Error("act(...) is not supported in production builds of React.")}return At.Children={map:ne,forEach:function(I,ae,Ie){ne(I,function(){ae.apply(this,arguments)},Ie)},count:function(I){var ae=0;return ne(I,function(){ae++}),ae},toArray:function(I){return ne(I,function(ae){return ae})||[]},only:function(I){if(!H(I))throw Error("React.Children.only expected to receive a single React element child.");return I}},At.Component=S,At.Fragment=t,At.Profiler=a,At.PureComponent=A,At.StrictMode=r,At.Suspense=h,At.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=G,At.act=te,At.cloneElement=function(I,ae,Ie){if(I==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+I+".");var ie=M({},I.props),ge=I.key,be=I.ref,Oe=I._owner;if(ae!=null){if(ae.ref!==void 0&&(be=ae.ref,Oe=D.current),ae.key!==void 0&&(ge=""+ae.key),I.type&&I.type.defaultProps)var ee=I.type.defaultProps;for(Te in ae)U.call(ae,Te)&&!E.hasOwnProperty(Te)&&(ie[Te]=ae[Te]===void 0&&ee!==void 0?ee[Te]:ae[Te])}var Te=arguments.length-2;if(Te===1)ie.children=Ie;else if(1<Te){ee=Array(Te);for(var Ye=0;Ye<Te;Ye++)ee[Ye]=arguments[Ye+2];ie.children=ee}return{$$typeof:s,type:I.type,key:ge,ref:be,props:ie,_owner:Oe}},At.createContext=function(I){return I={$$typeof:u,_currentValue:I,_currentValue2:I,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},I.Provider={$$typeof:l,_context:I},I.Consumer=I},At.createElement=L,At.createFactory=function(I){var ae=L.bind(null,I);return ae.type=I,ae},At.createRef=function(){return{current:null}},At.forwardRef=function(I){return{$$typeof:f,render:I}},At.isValidElement=H,At.lazy=function(I){return{$$typeof:v,_payload:{_status:-1,_result:I},_init:fe}},At.memo=function(I,ae){return{$$typeof:p,type:I,compare:ae===void 0?null:ae}},At.startTransition=function(I){var ae=Q.transition;Q.transition={};try{I()}finally{Q.transition=ae}},At.unstable_act=te,At.useCallback=function(I,ae){return Z.current.useCallback(I,ae)},At.useContext=function(I){return Z.current.useContext(I)},At.useDebugValue=function(){},At.useDeferredValue=function(I){return Z.current.useDeferredValue(I)},At.useEffect=function(I,ae){return Z.current.useEffect(I,ae)},At.useId=function(){return Z.current.useId()},At.useImperativeHandle=function(I,ae,Ie){return Z.current.useImperativeHandle(I,ae,Ie)},At.useInsertionEffect=function(I,ae){return Z.current.useInsertionEffect(I,ae)},At.useLayoutEffect=function(I,ae){return Z.current.useLayoutEffect(I,ae)},At.useMemo=function(I,ae){return Z.current.useMemo(I,ae)},At.useReducer=function(I,ae,Ie){return Z.current.useReducer(I,ae,Ie)},At.useRef=function(I){return Z.current.useRef(I)},At.useState=function(I){return Z.current.useState(I)},At.useSyncExternalStore=function(I,ae,Ie){return Z.current.useSyncExternalStore(I,ae,Ie)},At.useTransition=function(){return Z.current.useTransition()},At.version="18.3.1",At}var Z0;function ep(){return Z0||(Z0=1,uh.exports=cy()),uh.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Q0;function fy(){if(Q0)return Lo;Q0=1;var s=ep(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,a=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(f,h,p){var v,x={},g=null,y=null;p!==void 0&&(g=""+p),h.key!==void 0&&(g=""+h.key),h.ref!==void 0&&(y=h.ref);for(v in h)r.call(h,v)&&!l.hasOwnProperty(v)&&(x[v]=h[v]);if(f&&f.defaultProps)for(v in h=f.defaultProps,h)x[v]===void 0&&(x[v]=h[v]);return{$$typeof:e,type:f,key:g,ref:y,props:x,_owner:a.current}}return Lo.Fragment=t,Lo.jsx=u,Lo.jsxs=u,Lo}var J0;function hy(){return J0||(J0=1,lh.exports=fy()),lh.exports}var se=hy(),vu={},ch={exports:{}},ai={},fh={exports:{}},hh={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var eg;function dy(){return eg||(eg=1,(function(s){function e(Q,G){var te=Q.length;Q.push(G);e:for(;0<te;){var I=te-1>>>1,ae=Q[I];if(0<a(ae,G))Q[I]=G,Q[te]=ae,te=I;else break e}}function t(Q){return Q.length===0?null:Q[0]}function r(Q){if(Q.length===0)return null;var G=Q[0],te=Q.pop();if(te!==G){Q[0]=te;e:for(var I=0,ae=Q.length,Ie=ae>>>1;I<Ie;){var ie=2*(I+1)-1,ge=Q[ie],be=ie+1,Oe=Q[be];if(0>a(ge,te))be<ae&&0>a(Oe,ge)?(Q[I]=Oe,Q[be]=te,I=be):(Q[I]=ge,Q[ie]=te,I=ie);else if(be<ae&&0>a(Oe,te))Q[I]=Oe,Q[be]=te,I=be;else break e}}return G}function a(Q,G){var te=Q.sortIndex-G.sortIndex;return te!==0?te:Q.id-G.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,f=u.now();s.unstable_now=function(){return u.now()-f}}var h=[],p=[],v=1,x=null,g=3,y=!1,M=!1,w=!1,S=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,A=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function P(Q){for(var G=t(p);G!==null;){if(G.callback===null)r(p);else if(G.startTime<=Q)r(p),G.sortIndex=G.expirationTime,e(h,G);else break;G=t(p)}}function C(Q){if(w=!1,P(Q),!M)if(t(h)!==null)M=!0,fe(U);else{var G=t(p);G!==null&&Z(C,G.startTime-Q)}}function U(Q,G){M=!1,w&&(w=!1,_(L),L=-1),y=!0;var te=g;try{for(P(G),x=t(h);x!==null&&(!(x.expirationTime>G)||Q&&!j());){var I=x.callback;if(typeof I=="function"){x.callback=null,g=x.priorityLevel;var ae=I(x.expirationTime<=G);G=s.unstable_now(),typeof ae=="function"?x.callback=ae:x===t(h)&&r(h),P(G)}else r(h);x=t(h)}if(x!==null)var Ie=!0;else{var ie=t(p);ie!==null&&Z(C,ie.startTime-G),Ie=!1}return Ie}finally{x=null,g=te,y=!1}}var D=!1,E=null,L=-1,Y=5,H=-1;function j(){return!(s.unstable_now()-H<Y)}function re(){if(E!==null){var Q=s.unstable_now();H=Q;var G=!0;try{G=E(!0,Q)}finally{G?ue():(D=!1,E=null)}}else D=!1}var ue;if(typeof A=="function")ue=function(){A(re)};else if(typeof MessageChannel<"u"){var O=new MessageChannel,ne=O.port2;O.port1.onmessage=re,ue=function(){ne.postMessage(null)}}else ue=function(){S(re,0)};function fe(Q){E=Q,D||(D=!0,ue())}function Z(Q,G){L=S(function(){Q(s.unstable_now())},G)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(Q){Q.callback=null},s.unstable_continueExecution=function(){M||y||(M=!0,fe(U))},s.unstable_forceFrameRate=function(Q){0>Q||125<Q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Y=0<Q?Math.floor(1e3/Q):5},s.unstable_getCurrentPriorityLevel=function(){return g},s.unstable_getFirstCallbackNode=function(){return t(h)},s.unstable_next=function(Q){switch(g){case 1:case 2:case 3:var G=3;break;default:G=g}var te=g;g=G;try{return Q()}finally{g=te}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(Q,G){switch(Q){case 1:case 2:case 3:case 4:case 5:break;default:Q=3}var te=g;g=Q;try{return G()}finally{g=te}},s.unstable_scheduleCallback=function(Q,G,te){var I=s.unstable_now();switch(typeof te=="object"&&te!==null?(te=te.delay,te=typeof te=="number"&&0<te?I+te:I):te=I,Q){case 1:var ae=-1;break;case 2:ae=250;break;case 5:ae=1073741823;break;case 4:ae=1e4;break;default:ae=5e3}return ae=te+ae,Q={id:v++,callback:G,priorityLevel:Q,startTime:te,expirationTime:ae,sortIndex:-1},te>I?(Q.sortIndex=te,e(p,Q),t(h)===null&&Q===t(p)&&(w?(_(L),L=-1):w=!0,Z(C,te-I))):(Q.sortIndex=ae,e(h,Q),M||y||(M=!0,fe(U))),Q},s.unstable_shouldYield=j,s.unstable_wrapCallback=function(Q){var G=g;return function(){var te=g;g=G;try{return Q.apply(this,arguments)}finally{g=te}}}})(hh)),hh}var tg;function py(){return tg||(tg=1,fh.exports=dy()),fh.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ng;function my(){if(ng)return ai;ng=1;var s=ep(),e=py();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,o=1;o<arguments.length;o++)i+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,a={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(a[n]=i,n=0;n<i.length;n++)r.add(i[n])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,v={},x={};function g(n){return h.call(x,n)?!0:h.call(v,n)?!1:p.test(n)?x[n]=!0:(v[n]=!0,!1)}function y(n,i,o,c){if(o!==null&&o.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:o!==null?!o.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,i,o,c){if(i===null||typeof i>"u"||y(n,i,o,c))return!0;if(c)return!1;if(o!==null)switch(o.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function w(n,i,o,c,d,m,T){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=d,this.mustUseProperty=o,this.propertyName=n,this.type=i,this.sanitizeURL=m,this.removeEmptyString=T}var S={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){S[n]=new w(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];S[i]=new w(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){S[n]=new w(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){S[n]=new w(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){S[n]=new w(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){S[n]=new w(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){S[n]=new w(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){S[n]=new w(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){S[n]=new w(n,5,!1,n.toLowerCase(),null,!1,!1)});var _=/[\-:]([a-z])/g;function A(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(_,A);S[i]=new w(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(_,A);S[i]=new w(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(_,A);S[i]=new w(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){S[n]=new w(n,1,!1,n.toLowerCase(),null,!1,!1)}),S.xlinkHref=new w("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){S[n]=new w(n,1,!1,n.toLowerCase(),null,!0,!0)});function P(n,i,o,c){var d=S.hasOwnProperty(i)?S[i]:null;(d!==null?d.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(M(i,o,d,c)&&(o=null),c||d===null?g(i)&&(o===null?n.removeAttribute(i):n.setAttribute(i,""+o)):d.mustUseProperty?n[d.propertyName]=o===null?d.type===3?!1:"":o:(i=d.attributeName,c=d.attributeNamespace,o===null?n.removeAttribute(i):(d=d.type,o=d===3||d===4&&o===!0?"":""+o,c?n.setAttributeNS(c,i,o):n.setAttribute(i,o))))}var C=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,U=Symbol.for("react.element"),D=Symbol.for("react.portal"),E=Symbol.for("react.fragment"),L=Symbol.for("react.strict_mode"),Y=Symbol.for("react.profiler"),H=Symbol.for("react.provider"),j=Symbol.for("react.context"),re=Symbol.for("react.forward_ref"),ue=Symbol.for("react.suspense"),O=Symbol.for("react.suspense_list"),ne=Symbol.for("react.memo"),fe=Symbol.for("react.lazy"),Z=Symbol.for("react.offscreen"),Q=Symbol.iterator;function G(n){return n===null||typeof n!="object"?null:(n=Q&&n[Q]||n["@@iterator"],typeof n=="function"?n:null)}var te=Object.assign,I;function ae(n){if(I===void 0)try{throw Error()}catch(o){var i=o.stack.trim().match(/\n( *(at )?)/);I=i&&i[1]||""}return`
`+I+n}var Ie=!1;function ie(n,i){if(!n||Ie)return"";Ie=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(xe){var c=xe}Reflect.construct(n,[],i)}else{try{i.call()}catch(xe){c=xe}n.call(i.prototype)}else{try{throw Error()}catch(xe){c=xe}n()}}catch(xe){if(xe&&c&&typeof xe.stack=="string"){for(var d=xe.stack.split(`
`),m=c.stack.split(`
`),T=d.length-1,B=m.length-1;1<=T&&0<=B&&d[T]!==m[B];)B--;for(;1<=T&&0<=B;T--,B--)if(d[T]!==m[B]){if(T!==1||B!==1)do if(T--,B--,0>B||d[T]!==m[B]){var q=`
`+d[T].replace(" at new "," at ");return n.displayName&&q.includes("<anonymous>")&&(q=q.replace("<anonymous>",n.displayName)),q}while(1<=T&&0<=B);break}}}finally{Ie=!1,Error.prepareStackTrace=o}return(n=n?n.displayName||n.name:"")?ae(n):""}function ge(n){switch(n.tag){case 5:return ae(n.type);case 16:return ae("Lazy");case 13:return ae("Suspense");case 19:return ae("SuspenseList");case 0:case 2:case 15:return n=ie(n.type,!1),n;case 11:return n=ie(n.type.render,!1),n;case 1:return n=ie(n.type,!0),n;default:return""}}function be(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case E:return"Fragment";case D:return"Portal";case Y:return"Profiler";case L:return"StrictMode";case ue:return"Suspense";case O:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case j:return(n.displayName||"Context")+".Consumer";case H:return(n._context.displayName||"Context")+".Provider";case re:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ne:return i=n.displayName||null,i!==null?i:be(n.type)||"Memo";case fe:i=n._payload,n=n._init;try{return be(n(i))}catch{}}return null}function Oe(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return be(i);case 8:return i===L?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function ee(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Te(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Ye(n){var i=Te(n)?"checked":"value",o=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var d=o.get,m=o.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return d.call(this)},set:function(T){c=""+T,m.call(this,T)}}),Object.defineProperty(n,i,{enumerable:o.enumerable}),{getValue:function(){return c},setValue:function(T){c=""+T},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function ke(n){n._valueTracker||(n._valueTracker=Ye(n))}function dt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var o=i.getValue(),c="";return n&&(c=Te(n)?n.checked?"true":"false":n.value),n=c,n!==o?(i.setValue(n),!0):!1}function yt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function vt(n,i){var o=i.checked;return te({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??n._wrapperState.initialChecked})}function Bt(n,i){var o=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;o=ee(i.value!=null?i.value:o),n._wrapperState={initialChecked:c,initialValue:o,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Rt(n,i){i=i.checked,i!=null&&P(n,"checked",i,!1)}function Kt(n,i){Rt(n,i);var o=ee(i.value),c=i.type;if(o!=null)c==="number"?(o===0&&n.value===""||n.value!=o)&&(n.value=""+o):n.value!==""+o&&(n.value=""+o);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?pn(n,i.type,o):i.hasOwnProperty("defaultValue")&&pn(n,i.type,ee(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Tt(n,i,o){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,o||i===n.value||(n.value=i),n.defaultValue=i}o=n.name,o!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,o!==""&&(n.name=o)}function pn(n,i,o){(i!=="number"||yt(n.ownerDocument)!==n)&&(o==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+o&&(n.defaultValue=""+o))}var Ct=Array.isArray;function _t(n,i,o,c){if(n=n.options,i){i={};for(var d=0;d<o.length;d++)i["$"+o[d]]=!0;for(o=0;o<n.length;o++)d=i.hasOwnProperty("$"+n[o].value),n[o].selected!==d&&(n[o].selected=d),d&&c&&(n[o].defaultSelected=!0)}else{for(o=""+ee(o),i=null,d=0;d<n.length;d++){if(n[d].value===o){n[d].selected=!0,c&&(n[d].defaultSelected=!0);return}i!==null||n[d].disabled||(i=n[d])}i!==null&&(i.selected=!0)}}function Zt(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return te({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Qt(n,i){var o=i.value;if(o==null){if(o=i.children,i=i.defaultValue,o!=null){if(i!=null)throw Error(t(92));if(Ct(o)){if(1<o.length)throw Error(t(93));o=o[0]}i=o}i==null&&(i=""),o=i}n._wrapperState={initialValue:ee(o)}}function K(n,i){var o=ee(i.value),c=ee(i.defaultValue);o!=null&&(o=""+o,o!==n.value&&(n.value=o),i.defaultValue==null&&n.defaultValue!==o&&(n.defaultValue=o)),c!=null&&(n.defaultValue=""+c)}function Pt(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function Lt(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ze(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?Lt(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Fe,zt=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,o,c,d){MSApp.execUnsafeLocalFunction(function(){return n(i,o,c,d)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Fe=Fe||document.createElement("div"),Fe.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Fe.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function it(n,i){if(i){var o=n.firstChild;if(o&&o===n.lastChild&&o.nodeType===3){o.nodeValue=i;return}}n.textContent=i}var ut={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},F=["Webkit","ms","Moz","O"];Object.keys(ut).forEach(function(n){F.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),ut[i]=ut[n]})});function b(n,i,o){return i==null||typeof i=="boolean"||i===""?"":o||typeof i!="number"||i===0||ut.hasOwnProperty(n)&&ut[n]?(""+i).trim():i+"px"}function le(n,i){n=n.style;for(var o in i)if(i.hasOwnProperty(o)){var c=o.indexOf("--")===0,d=b(o,i[o],c);o==="float"&&(o="cssFloat"),c?n.setProperty(o,d):n[o]=d}}var Pe=te({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ee(n,i){if(i){if(Pe[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function we(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Le=null;function ve(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Me=null,Ne=null,z=null;function Se(n){if(n=go(n)){if(typeof Me!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Nl(i),Me(n.stateNode,n.type,i))}}function ye(n){Ne?z?z.push(n):z=[n]:Ne=n}function Be(){if(Ne){var n=Ne,i=z;if(z=Ne=null,Se(n),i)for(n=0;n<i.length;n++)Se(i[n])}}function Ue(n,i){return n(i)}function He(){}var N=!1;function $(n,i,o){if(N)return n(i,o);N=!0;try{return Ue(n,i,o)}finally{N=!1,(Ne!==null||z!==null)&&(He(),Be())}}function k(n,i){var o=n.stateNode;if(o===null)return null;var c=Nl(o);if(c===null)return null;o=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(o&&typeof o!="function")throw Error(t(231,i,typeof o));return o}var X=!1;if(f)try{var _e={};Object.defineProperty(_e,"passive",{get:function(){X=!0}}),window.addEventListener("test",_e,_e),window.removeEventListener("test",_e,_e)}catch{X=!1}function oe(n,i,o,c,d,m,T,B,q){var xe=Array.prototype.slice.call(arguments,3);try{i.apply(o,xe)}catch(Ce){this.onError(Ce)}}var Ze=!1,Ae=null,ct=!1,mn=null,Ei={onError:function(n){Ze=!0,Ae=n}};function Or(n,i,o,c,d,m,T,B,q){Ze=!1,Ae=null,oe.apply(Ei,arguments)}function Fr(n,i,o,c,d,m,T,B,q){if(Or.apply(this,arguments),Ze){if(Ze){var xe=Ae;Ze=!1,Ae=null}else throw Error(t(198));ct||(ct=!0,mn=xe)}}function qn(n){var i=n,o=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(o=i.return),n=i.return;while(n)}return i.tag===3?o:null}function ei(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function kr(n){if(qn(n)!==n)throw Error(t(188))}function ys(n){var i=n.alternate;if(!i){if(i=qn(n),i===null)throw Error(t(188));return i!==n?null:n}for(var o=n,c=i;;){var d=o.return;if(d===null)break;var m=d.alternate;if(m===null){if(c=d.return,c!==null){o=c;continue}break}if(d.child===m.child){for(m=d.child;m;){if(m===o)return kr(d),n;if(m===c)return kr(d),i;m=m.sibling}throw Error(t(188))}if(o.return!==c.return)o=d,c=m;else{for(var T=!1,B=d.child;B;){if(B===o){T=!0,o=d,c=m;break}if(B===c){T=!0,c=d,o=m;break}B=B.sibling}if(!T){for(B=m.child;B;){if(B===o){T=!0,o=m,c=d;break}if(B===c){T=!0,c=m,o=d;break}B=B.sibling}if(!T)throw Error(t(189))}}if(o.alternate!==c)throw Error(t(190))}if(o.tag!==3)throw Error(t(188));return o.stateNode.current===o?n:i}function Br(n){return n=ys(n),n!==null?bn(n):null}function bn(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=bn(n);if(i!==null)return i;n=n.sibling}return null}var hr=e.unstable_scheduleCallback,Ss=e.unstable_cancelCallback,$i=e.unstable_shouldYield,js=e.unstable_requestPaint,Jt=e.unstable_now,ml=e.unstable_getCurrentPriorityLevel,Ja=e.unstable_ImmediatePriority,gl=e.unstable_UserBlockingPriority,Ks=e.unstable_NormalPriority,vl=e.unstable_LowPriority,R=e.unstable_IdlePriority,W=null,pe=null;function he(n){if(pe&&typeof pe.onCommitFiberRoot=="function")try{pe.onCommitFiberRoot(W,n,void 0,(n.current.flags&128)===128)}catch{}}var ce=Math.clz32?Math.clz32:We,Xe=Math.log,Qe=Math.LN2;function We(n){return n>>>=0,n===0?32:31-(Xe(n)/Qe|0)|0}var qe=64,et=4194304;function pt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Mt(n,i){var o=n.pendingLanes;if(o===0)return 0;var c=0,d=n.suspendedLanes,m=n.pingedLanes,T=o&268435455;if(T!==0){var B=T&~d;B!==0?c=pt(B):(m&=T,m!==0&&(c=pt(m)))}else T=o&~d,T!==0?c=pt(T):m!==0&&(c=pt(m));if(c===0)return 0;if(i!==0&&i!==c&&(i&d)===0&&(d=c&-c,m=i&-i,d>=m||d===16&&(m&4194240)!==0))return i;if((c&4)!==0&&(c|=o&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)o=31-ce(i),d=1<<o,c|=n[o],i&=~d;return c}function tt(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function bt(n,i){for(var o=n.suspendedLanes,c=n.pingedLanes,d=n.expirationTimes,m=n.pendingLanes;0<m;){var T=31-ce(m),B=1<<T,q=d[T];q===-1?((B&o)===0||(B&c)!==0)&&(d[T]=tt(B,i)):q<=i&&(n.expiredLanes|=B),m&=~B}}function rn(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function qt(){var n=qe;return qe<<=1,(qe&4194240)===0&&(qe=64),n}function Ht(n){for(var i=[],o=0;31>o;o++)i.push(n);return i}function cn(n,i,o){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-ce(i),n[i]=o}function nt(n,i){var o=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<o;){var d=31-ce(o),m=1<<d;i[d]=0,c[d]=-1,n[d]=-1,o&=~m}}function _n(n,i){var o=n.entangledLanes|=i;for(n=n.entanglements;o;){var c=31-ce(o),d=1<<c;d&i|n[c]&i&&(n[c]|=i),o&=~d}}var ot=0;function ji(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var xn,zr,Ii,Ki,Nt,hn=!1,Fn=[],Ot=null,$t=null,An=null,Hr=new Map,eo=new Map,Gr=[],N_="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Dp(n,i){switch(n){case"focusin":case"focusout":Ot=null;break;case"dragenter":case"dragleave":$t=null;break;case"mouseover":case"mouseout":An=null;break;case"pointerover":case"pointerout":Hr.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":eo.delete(i.pointerId)}}function to(n,i,o,c,d,m){return n===null||n.nativeEvent!==m?(n={blockedOn:i,domEventName:o,eventSystemFlags:c,nativeEvent:m,targetContainers:[d]},i!==null&&(i=go(i),i!==null&&zr(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,d!==null&&i.indexOf(d)===-1&&i.push(d),n)}function D_(n,i,o,c,d){switch(i){case"focusin":return Ot=to(Ot,n,i,o,c,d),!0;case"dragenter":return $t=to($t,n,i,o,c,d),!0;case"mouseover":return An=to(An,n,i,o,c,d),!0;case"pointerover":var m=d.pointerId;return Hr.set(m,to(Hr.get(m)||null,n,i,o,c,d)),!0;case"gotpointercapture":return m=d.pointerId,eo.set(m,to(eo.get(m)||null,n,i,o,c,d)),!0}return!1}function Ip(n){var i=Ms(n.target);if(i!==null){var o=qn(i);if(o!==null){if(i=o.tag,i===13){if(i=ei(o),i!==null){n.blockedOn=i,Nt(n.priority,function(){Ii(o)});return}}else if(i===3&&o.stateNode.current.memoizedState.isDehydrated){n.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}n.blockedOn=null}function _l(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var o=Ic(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(o===null){o=n.nativeEvent;var c=new o.constructor(o.type,o);Le=c,o.target.dispatchEvent(c),Le=null}else return i=go(o),i!==null&&zr(i),n.blockedOn=o,!1;i.shift()}return!0}function Up(n,i,o){_l(n)&&o.delete(i)}function I_(){hn=!1,Ot!==null&&_l(Ot)&&(Ot=null),$t!==null&&_l($t)&&($t=null),An!==null&&_l(An)&&(An=null),Hr.forEach(Up),eo.forEach(Up)}function no(n,i){n.blockedOn===i&&(n.blockedOn=null,hn||(hn=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,I_)))}function io(n){function i(d){return no(d,n)}if(0<Fn.length){no(Fn[0],n);for(var o=1;o<Fn.length;o++){var c=Fn[o];c.blockedOn===n&&(c.blockedOn=null)}}for(Ot!==null&&no(Ot,n),$t!==null&&no($t,n),An!==null&&no(An,n),Hr.forEach(i),eo.forEach(i),o=0;o<Gr.length;o++)c=Gr[o],c.blockedOn===n&&(c.blockedOn=null);for(;0<Gr.length&&(o=Gr[0],o.blockedOn===null);)Ip(o),o.blockedOn===null&&Gr.shift()}var Zs=C.ReactCurrentBatchConfig,xl=!0;function U_(n,i,o,c){var d=ot,m=Zs.transition;Zs.transition=null;try{ot=1,Dc(n,i,o,c)}finally{ot=d,Zs.transition=m}}function O_(n,i,o,c){var d=ot,m=Zs.transition;Zs.transition=null;try{ot=4,Dc(n,i,o,c)}finally{ot=d,Zs.transition=m}}function Dc(n,i,o,c){if(xl){var d=Ic(n,i,o,c);if(d===null)Zc(n,i,c,yl,o),Dp(n,c);else if(D_(d,n,i,o,c))c.stopPropagation();else if(Dp(n,c),i&4&&-1<N_.indexOf(n)){for(;d!==null;){var m=go(d);if(m!==null&&xn(m),m=Ic(n,i,o,c),m===null&&Zc(n,i,c,yl,o),m===d)break;d=m}d!==null&&c.stopPropagation()}else Zc(n,i,c,null,o)}}var yl=null;function Ic(n,i,o,c){if(yl=null,n=ve(c),n=Ms(n),n!==null)if(i=qn(n),i===null)n=null;else if(o=i.tag,o===13){if(n=ei(i),n!==null)return n;n=null}else if(o===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return yl=n,null}function Op(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ml()){case Ja:return 1;case gl:return 4;case Ks:case vl:return 16;case R:return 536870912;default:return 16}default:return 16}}var Vr=null,Uc=null,Sl=null;function Fp(){if(Sl)return Sl;var n,i=Uc,o=i.length,c,d="value"in Vr?Vr.value:Vr.textContent,m=d.length;for(n=0;n<o&&i[n]===d[n];n++);var T=o-n;for(c=1;c<=T&&i[o-c]===d[m-c];c++);return Sl=d.slice(n,1<c?1-c:void 0)}function Ml(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function El(){return!0}function kp(){return!1}function hi(n){function i(o,c,d,m,T){this._reactName=o,this._targetInst=d,this.type=c,this.nativeEvent=m,this.target=T,this.currentTarget=null;for(var B in n)n.hasOwnProperty(B)&&(o=n[B],this[B]=o?o(m):m[B]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?El:kp,this.isPropagationStopped=kp,this}return te(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=El)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=El)},persist:function(){},isPersistent:El}),i}var Qs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Oc=hi(Qs),ro=te({},Qs,{view:0,detail:0}),F_=hi(ro),Fc,kc,so,wl=te({},ro,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:zc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==so&&(so&&n.type==="mousemove"?(Fc=n.screenX-so.screenX,kc=n.screenY-so.screenY):kc=Fc=0,so=n),Fc)},movementY:function(n){return"movementY"in n?n.movementY:kc}}),Bp=hi(wl),k_=te({},wl,{dataTransfer:0}),B_=hi(k_),z_=te({},ro,{relatedTarget:0}),Bc=hi(z_),H_=te({},Qs,{animationName:0,elapsedTime:0,pseudoElement:0}),G_=hi(H_),V_=te({},Qs,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),W_=hi(V_),X_=te({},Qs,{data:0}),zp=hi(X_),q_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Y_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},$_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function j_(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=$_[n])?!!i[n]:!1}function zc(){return j_}var K_=te({},ro,{key:function(n){if(n.key){var i=q_[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Ml(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Y_[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:zc,charCode:function(n){return n.type==="keypress"?Ml(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Ml(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Z_=hi(K_),Q_=te({},wl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Hp=hi(Q_),J_=te({},ro,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:zc}),ex=hi(J_),tx=te({},Qs,{propertyName:0,elapsedTime:0,pseudoElement:0}),nx=hi(tx),ix=te({},wl,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),rx=hi(ix),sx=[9,13,27,32],Hc=f&&"CompositionEvent"in window,ao=null;f&&"documentMode"in document&&(ao=document.documentMode);var ax=f&&"TextEvent"in window&&!ao,Gp=f&&(!Hc||ao&&8<ao&&11>=ao),Vp=" ",Wp=!1;function Xp(n,i){switch(n){case"keyup":return sx.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function qp(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Js=!1;function ox(n,i){switch(n){case"compositionend":return qp(i);case"keypress":return i.which!==32?null:(Wp=!0,Vp);case"textInput":return n=i.data,n===Vp&&Wp?null:n;default:return null}}function lx(n,i){if(Js)return n==="compositionend"||!Hc&&Xp(n,i)?(n=Fp(),Sl=Uc=Vr=null,Js=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Gp&&i.locale!=="ko"?null:i.data;default:return null}}var ux={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Yp(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!ux[n.type]:i==="textarea"}function $p(n,i,o,c){ye(c),i=Cl(i,"onChange"),0<i.length&&(o=new Oc("onChange","change",null,o,c),n.push({event:o,listeners:i}))}var oo=null,lo=null;function cx(n){hm(n,0)}function Tl(n){var i=ra(n);if(dt(i))return n}function fx(n,i){if(n==="change")return i}var jp=!1;if(f){var Gc;if(f){var Vc="oninput"in document;if(!Vc){var Kp=document.createElement("div");Kp.setAttribute("oninput","return;"),Vc=typeof Kp.oninput=="function"}Gc=Vc}else Gc=!1;jp=Gc&&(!document.documentMode||9<document.documentMode)}function Zp(){oo&&(oo.detachEvent("onpropertychange",Qp),lo=oo=null)}function Qp(n){if(n.propertyName==="value"&&Tl(lo)){var i=[];$p(i,lo,n,ve(n)),$(cx,i)}}function hx(n,i,o){n==="focusin"?(Zp(),oo=i,lo=o,oo.attachEvent("onpropertychange",Qp)):n==="focusout"&&Zp()}function dx(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Tl(lo)}function px(n,i){if(n==="click")return Tl(i)}function mx(n,i){if(n==="input"||n==="change")return Tl(i)}function gx(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var Ui=typeof Object.is=="function"?Object.is:gx;function uo(n,i){if(Ui(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var o=Object.keys(n),c=Object.keys(i);if(o.length!==c.length)return!1;for(c=0;c<o.length;c++){var d=o[c];if(!h.call(i,d)||!Ui(n[d],i[d]))return!1}return!0}function Jp(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function em(n,i){var o=Jp(n);n=0;for(var c;o;){if(o.nodeType===3){if(c=n+o.textContent.length,n<=i&&c>=i)return{node:o,offset:i-n};n=c}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=Jp(o)}}function tm(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?tm(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function nm(){for(var n=window,i=yt();i instanceof n.HTMLIFrameElement;){try{var o=typeof i.contentWindow.location.href=="string"}catch{o=!1}if(o)n=i.contentWindow;else break;i=yt(n.document)}return i}function Wc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function vx(n){var i=nm(),o=n.focusedElem,c=n.selectionRange;if(i!==o&&o&&o.ownerDocument&&tm(o.ownerDocument.documentElement,o)){if(c!==null&&Wc(o)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in o)o.selectionStart=i,o.selectionEnd=Math.min(n,o.value.length);else if(n=(i=o.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var d=o.textContent.length,m=Math.min(c.start,d);c=c.end===void 0?m:Math.min(c.end,d),!n.extend&&m>c&&(d=c,c=m,m=d),d=em(o,m);var T=em(o,c);d&&T&&(n.rangeCount!==1||n.anchorNode!==d.node||n.anchorOffset!==d.offset||n.focusNode!==T.node||n.focusOffset!==T.offset)&&(i=i.createRange(),i.setStart(d.node,d.offset),n.removeAllRanges(),m>c?(n.addRange(i),n.extend(T.node,T.offset)):(i.setEnd(T.node,T.offset),n.addRange(i)))}}for(i=[],n=o;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<i.length;o++)n=i[o],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var _x=f&&"documentMode"in document&&11>=document.documentMode,ea=null,Xc=null,co=null,qc=!1;function im(n,i,o){var c=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;qc||ea==null||ea!==yt(c)||(c=ea,"selectionStart"in c&&Wc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),co&&uo(co,c)||(co=c,c=Cl(Xc,"onSelect"),0<c.length&&(i=new Oc("onSelect","select",null,i,o),n.push({event:i,listeners:c}),i.target=ea)))}function bl(n,i){var o={};return o[n.toLowerCase()]=i.toLowerCase(),o["Webkit"+n]="webkit"+i,o["Moz"+n]="moz"+i,o}var ta={animationend:bl("Animation","AnimationEnd"),animationiteration:bl("Animation","AnimationIteration"),animationstart:bl("Animation","AnimationStart"),transitionend:bl("Transition","TransitionEnd")},Yc={},rm={};f&&(rm=document.createElement("div").style,"AnimationEvent"in window||(delete ta.animationend.animation,delete ta.animationiteration.animation,delete ta.animationstart.animation),"TransitionEvent"in window||delete ta.transitionend.transition);function Al(n){if(Yc[n])return Yc[n];if(!ta[n])return n;var i=ta[n],o;for(o in i)if(i.hasOwnProperty(o)&&o in rm)return Yc[n]=i[o];return n}var sm=Al("animationend"),am=Al("animationiteration"),om=Al("animationstart"),lm=Al("transitionend"),um=new Map,cm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Wr(n,i){um.set(n,i),l(i,[n])}for(var $c=0;$c<cm.length;$c++){var jc=cm[$c],xx=jc.toLowerCase(),yx=jc[0].toUpperCase()+jc.slice(1);Wr(xx,"on"+yx)}Wr(sm,"onAnimationEnd"),Wr(am,"onAnimationIteration"),Wr(om,"onAnimationStart"),Wr("dblclick","onDoubleClick"),Wr("focusin","onFocus"),Wr("focusout","onBlur"),Wr(lm,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var fo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Sx=new Set("cancel close invalid load scroll toggle".split(" ").concat(fo));function fm(n,i,o){var c=n.type||"unknown-event";n.currentTarget=o,Fr(c,i,void 0,n),n.currentTarget=null}function hm(n,i){i=(i&4)!==0;for(var o=0;o<n.length;o++){var c=n[o],d=c.event;c=c.listeners;e:{var m=void 0;if(i)for(var T=c.length-1;0<=T;T--){var B=c[T],q=B.instance,xe=B.currentTarget;if(B=B.listener,q!==m&&d.isPropagationStopped())break e;fm(d,B,xe),m=q}else for(T=0;T<c.length;T++){if(B=c[T],q=B.instance,xe=B.currentTarget,B=B.listener,q!==m&&d.isPropagationStopped())break e;fm(d,B,xe),m=q}}}if(ct)throw n=mn,ct=!1,mn=null,n}function tn(n,i){var o=i[rf];o===void 0&&(o=i[rf]=new Set);var c=n+"__bubble";o.has(c)||(dm(i,n,2,!1),o.add(c))}function Kc(n,i,o){var c=0;i&&(c|=4),dm(o,n,c,i)}var Rl="_reactListening"+Math.random().toString(36).slice(2);function ho(n){if(!n[Rl]){n[Rl]=!0,r.forEach(function(o){o!=="selectionchange"&&(Sx.has(o)||Kc(o,!1,n),Kc(o,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Rl]||(i[Rl]=!0,Kc("selectionchange",!1,i))}}function dm(n,i,o,c){switch(Op(i)){case 1:var d=U_;break;case 4:d=O_;break;default:d=Dc}o=d.bind(null,i,o,n),d=void 0,!X||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(d=!0),c?d!==void 0?n.addEventListener(i,o,{capture:!0,passive:d}):n.addEventListener(i,o,!0):d!==void 0?n.addEventListener(i,o,{passive:d}):n.addEventListener(i,o,!1)}function Zc(n,i,o,c,d){var m=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var T=c.tag;if(T===3||T===4){var B=c.stateNode.containerInfo;if(B===d||B.nodeType===8&&B.parentNode===d)break;if(T===4)for(T=c.return;T!==null;){var q=T.tag;if((q===3||q===4)&&(q=T.stateNode.containerInfo,q===d||q.nodeType===8&&q.parentNode===d))return;T=T.return}for(;B!==null;){if(T=Ms(B),T===null)return;if(q=T.tag,q===5||q===6){c=m=T;continue e}B=B.parentNode}}c=c.return}$(function(){var xe=m,Ce=ve(o),De=[];e:{var Re=um.get(n);if(Re!==void 0){var Ke=Oc,rt=n;switch(n){case"keypress":if(Ml(o)===0)break e;case"keydown":case"keyup":Ke=Z_;break;case"focusin":rt="focus",Ke=Bc;break;case"focusout":rt="blur",Ke=Bc;break;case"beforeblur":case"afterblur":Ke=Bc;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ke=Bp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ke=B_;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ke=ex;break;case sm:case am:case om:Ke=G_;break;case lm:Ke=nx;break;case"scroll":Ke=F_;break;case"wheel":Ke=rx;break;case"copy":case"cut":case"paste":Ke=W_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ke=Hp}var at=(i&4)!==0,dn=!at&&n==="scroll",de=at?Re!==null?Re+"Capture":null:Re;at=[];for(var J=xe,me;J!==null;){me=J;var Ge=me.stateNode;if(me.tag===5&&Ge!==null&&(me=Ge,de!==null&&(Ge=k(J,de),Ge!=null&&at.push(po(J,Ge,me)))),dn)break;J=J.return}0<at.length&&(Re=new Ke(Re,rt,null,o,Ce),De.push({event:Re,listeners:at}))}}if((i&7)===0){e:{if(Re=n==="mouseover"||n==="pointerover",Ke=n==="mouseout"||n==="pointerout",Re&&o!==Le&&(rt=o.relatedTarget||o.fromElement)&&(Ms(rt)||rt[dr]))break e;if((Ke||Re)&&(Re=Ce.window===Ce?Ce:(Re=Ce.ownerDocument)?Re.defaultView||Re.parentWindow:window,Ke?(rt=o.relatedTarget||o.toElement,Ke=xe,rt=rt?Ms(rt):null,rt!==null&&(dn=qn(rt),rt!==dn||rt.tag!==5&&rt.tag!==6)&&(rt=null)):(Ke=null,rt=xe),Ke!==rt)){if(at=Bp,Ge="onMouseLeave",de="onMouseEnter",J="mouse",(n==="pointerout"||n==="pointerover")&&(at=Hp,Ge="onPointerLeave",de="onPointerEnter",J="pointer"),dn=Ke==null?Re:ra(Ke),me=rt==null?Re:ra(rt),Re=new at(Ge,J+"leave",Ke,o,Ce),Re.target=dn,Re.relatedTarget=me,Ge=null,Ms(Ce)===xe&&(at=new at(de,J+"enter",rt,o,Ce),at.target=me,at.relatedTarget=dn,Ge=at),dn=Ge,Ke&&rt)t:{for(at=Ke,de=rt,J=0,me=at;me;me=na(me))J++;for(me=0,Ge=de;Ge;Ge=na(Ge))me++;for(;0<J-me;)at=na(at),J--;for(;0<me-J;)de=na(de),me--;for(;J--;){if(at===de||de!==null&&at===de.alternate)break t;at=na(at),de=na(de)}at=null}else at=null;Ke!==null&&pm(De,Re,Ke,at,!1),rt!==null&&dn!==null&&pm(De,dn,rt,at,!0)}}e:{if(Re=xe?ra(xe):window,Ke=Re.nodeName&&Re.nodeName.toLowerCase(),Ke==="select"||Ke==="input"&&Re.type==="file")var lt=fx;else if(Yp(Re))if(jp)lt=mx;else{lt=dx;var ft=hx}else(Ke=Re.nodeName)&&Ke.toLowerCase()==="input"&&(Re.type==="checkbox"||Re.type==="radio")&&(lt=px);if(lt&&(lt=lt(n,xe))){$p(De,lt,o,Ce);break e}ft&&ft(n,Re,xe),n==="focusout"&&(ft=Re._wrapperState)&&ft.controlled&&Re.type==="number"&&pn(Re,"number",Re.value)}switch(ft=xe?ra(xe):window,n){case"focusin":(Yp(ft)||ft.contentEditable==="true")&&(ea=ft,Xc=xe,co=null);break;case"focusout":co=Xc=ea=null;break;case"mousedown":qc=!0;break;case"contextmenu":case"mouseup":case"dragend":qc=!1,im(De,o,Ce);break;case"selectionchange":if(_x)break;case"keydown":case"keyup":im(De,o,Ce)}var ht;if(Hc)e:{switch(n){case"compositionstart":var xt="onCompositionStart";break e;case"compositionend":xt="onCompositionEnd";break e;case"compositionupdate":xt="onCompositionUpdate";break e}xt=void 0}else Js?Xp(n,o)&&(xt="onCompositionEnd"):n==="keydown"&&o.keyCode===229&&(xt="onCompositionStart");xt&&(Gp&&o.locale!=="ko"&&(Js||xt!=="onCompositionStart"?xt==="onCompositionEnd"&&Js&&(ht=Fp()):(Vr=Ce,Uc="value"in Vr?Vr.value:Vr.textContent,Js=!0)),ft=Cl(xe,xt),0<ft.length&&(xt=new zp(xt,n,null,o,Ce),De.push({event:xt,listeners:ft}),ht?xt.data=ht:(ht=qp(o),ht!==null&&(xt.data=ht)))),(ht=ax?ox(n,o):lx(n,o))&&(xe=Cl(xe,"onBeforeInput"),0<xe.length&&(Ce=new zp("onBeforeInput","beforeinput",null,o,Ce),De.push({event:Ce,listeners:xe}),Ce.data=ht))}hm(De,i)})}function po(n,i,o){return{instance:n,listener:i,currentTarget:o}}function Cl(n,i){for(var o=i+"Capture",c=[];n!==null;){var d=n,m=d.stateNode;d.tag===5&&m!==null&&(d=m,m=k(n,o),m!=null&&c.unshift(po(n,m,d)),m=k(n,i),m!=null&&c.push(po(n,m,d))),n=n.return}return c}function na(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function pm(n,i,o,c,d){for(var m=i._reactName,T=[];o!==null&&o!==c;){var B=o,q=B.alternate,xe=B.stateNode;if(q!==null&&q===c)break;B.tag===5&&xe!==null&&(B=xe,d?(q=k(o,m),q!=null&&T.unshift(po(o,q,B))):d||(q=k(o,m),q!=null&&T.push(po(o,q,B)))),o=o.return}T.length!==0&&n.push({event:i,listeners:T})}var Mx=/\r\n?/g,Ex=/\u0000|\uFFFD/g;function mm(n){return(typeof n=="string"?n:""+n).replace(Mx,`
`).replace(Ex,"")}function Pl(n,i,o){if(i=mm(i),mm(n)!==i&&o)throw Error(t(425))}function Ll(){}var Qc=null,Jc=null;function ef(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var tf=typeof setTimeout=="function"?setTimeout:void 0,wx=typeof clearTimeout=="function"?clearTimeout:void 0,gm=typeof Promise=="function"?Promise:void 0,Tx=typeof queueMicrotask=="function"?queueMicrotask:typeof gm<"u"?function(n){return gm.resolve(null).then(n).catch(bx)}:tf;function bx(n){setTimeout(function(){throw n})}function nf(n,i){var o=i,c=0;do{var d=o.nextSibling;if(n.removeChild(o),d&&d.nodeType===8)if(o=d.data,o==="/$"){if(c===0){n.removeChild(d),io(i);return}c--}else o!=="$"&&o!=="$?"&&o!=="$!"||c++;o=d}while(o);io(i)}function Xr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function vm(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="$"||o==="$!"||o==="$?"){if(i===0)return n;i--}else o==="/$"&&i++}n=n.previousSibling}return null}var ia=Math.random().toString(36).slice(2),Zi="__reactFiber$"+ia,mo="__reactProps$"+ia,dr="__reactContainer$"+ia,rf="__reactEvents$"+ia,Ax="__reactListeners$"+ia,Rx="__reactHandles$"+ia;function Ms(n){var i=n[Zi];if(i)return i;for(var o=n.parentNode;o;){if(i=o[dr]||o[Zi]){if(o=i.alternate,i.child!==null||o!==null&&o.child!==null)for(n=vm(n);n!==null;){if(o=n[Zi])return o;n=vm(n)}return i}n=o,o=n.parentNode}return null}function go(n){return n=n[Zi]||n[dr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function ra(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Nl(n){return n[mo]||null}var sf=[],sa=-1;function qr(n){return{current:n}}function nn(n){0>sa||(n.current=sf[sa],sf[sa]=null,sa--)}function en(n,i){sa++,sf[sa]=n.current,n.current=i}var Yr={},kn=qr(Yr),ti=qr(!1),Es=Yr;function aa(n,i){var o=n.type.contextTypes;if(!o)return Yr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var d={},m;for(m in o)d[m]=i[m];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=d),d}function ni(n){return n=n.childContextTypes,n!=null}function Dl(){nn(ti),nn(kn)}function _m(n,i,o){if(kn.current!==Yr)throw Error(t(168));en(kn,i),en(ti,o)}function xm(n,i,o){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return o;c=c.getChildContext();for(var d in c)if(!(d in i))throw Error(t(108,Oe(n)||"Unknown",d));return te({},o,c)}function Il(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Yr,Es=kn.current,en(kn,n),en(ti,ti.current),!0}function ym(n,i,o){var c=n.stateNode;if(!c)throw Error(t(169));o?(n=xm(n,i,Es),c.__reactInternalMemoizedMergedChildContext=n,nn(ti),nn(kn),en(kn,n)):nn(ti),en(ti,o)}var pr=null,Ul=!1,af=!1;function Sm(n){pr===null?pr=[n]:pr.push(n)}function Cx(n){Ul=!0,Sm(n)}function $r(){if(!af&&pr!==null){af=!0;var n=0,i=ot;try{var o=pr;for(ot=1;n<o.length;n++){var c=o[n];do c=c(!0);while(c!==null)}pr=null,Ul=!1}catch(d){throw pr!==null&&(pr=pr.slice(n+1)),hr(Ja,$r),d}finally{ot=i,af=!1}}return null}var oa=[],la=0,Ol=null,Fl=0,wi=[],Ti=0,ws=null,mr=1,gr="";function Ts(n,i){oa[la++]=Fl,oa[la++]=Ol,Ol=n,Fl=i}function Mm(n,i,o){wi[Ti++]=mr,wi[Ti++]=gr,wi[Ti++]=ws,ws=n;var c=mr;n=gr;var d=32-ce(c)-1;c&=~(1<<d),o+=1;var m=32-ce(i)+d;if(30<m){var T=d-d%5;m=(c&(1<<T)-1).toString(32),c>>=T,d-=T,mr=1<<32-ce(i)+d|o<<d|c,gr=m+n}else mr=1<<m|o<<d|c,gr=n}function of(n){n.return!==null&&(Ts(n,1),Mm(n,1,0))}function lf(n){for(;n===Ol;)Ol=oa[--la],oa[la]=null,Fl=oa[--la],oa[la]=null;for(;n===ws;)ws=wi[--Ti],wi[Ti]=null,gr=wi[--Ti],wi[Ti]=null,mr=wi[--Ti],wi[Ti]=null}var di=null,pi=null,sn=!1,Oi=null;function Em(n,i){var o=Ci(5,null,null,0);o.elementType="DELETED",o.stateNode=i,o.return=n,i=n.deletions,i===null?(n.deletions=[o],n.flags|=16):i.push(o)}function wm(n,i){switch(n.tag){case 5:var o=n.type;return i=i.nodeType!==1||o.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,di=n,pi=Xr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,di=n,pi=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(o=ws!==null?{id:mr,overflow:gr}:null,n.memoizedState={dehydrated:i,treeContext:o,retryLane:1073741824},o=Ci(18,null,null,0),o.stateNode=i,o.return=n,n.child=o,di=n,pi=null,!0):!1;default:return!1}}function uf(n){return(n.mode&1)!==0&&(n.flags&128)===0}function cf(n){if(sn){var i=pi;if(i){var o=i;if(!wm(n,i)){if(uf(n))throw Error(t(418));i=Xr(o.nextSibling);var c=di;i&&wm(n,i)?Em(c,o):(n.flags=n.flags&-4097|2,sn=!1,di=n)}}else{if(uf(n))throw Error(t(418));n.flags=n.flags&-4097|2,sn=!1,di=n}}}function Tm(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;di=n}function kl(n){if(n!==di)return!1;if(!sn)return Tm(n),sn=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!ef(n.type,n.memoizedProps)),i&&(i=pi)){if(uf(n))throw bm(),Error(t(418));for(;i;)Em(n,i),i=Xr(i.nextSibling)}if(Tm(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="/$"){if(i===0){pi=Xr(n.nextSibling);break e}i--}else o!=="$"&&o!=="$!"&&o!=="$?"||i++}n=n.nextSibling}pi=null}}else pi=di?Xr(n.stateNode.nextSibling):null;return!0}function bm(){for(var n=pi;n;)n=Xr(n.nextSibling)}function ua(){pi=di=null,sn=!1}function ff(n){Oi===null?Oi=[n]:Oi.push(n)}var Px=C.ReactCurrentBatchConfig;function vo(n,i,o){if(n=o.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(t(309));var c=o.stateNode}if(!c)throw Error(t(147,n));var d=c,m=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===m?i.ref:(i=function(T){var B=d.refs;T===null?delete B[m]:B[m]=T},i._stringRef=m,i)}if(typeof n!="string")throw Error(t(284));if(!o._owner)throw Error(t(290,n))}return n}function Bl(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Am(n){var i=n._init;return i(n._payload)}function Rm(n){function i(de,J){if(n){var me=de.deletions;me===null?(de.deletions=[J],de.flags|=16):me.push(J)}}function o(de,J){if(!n)return null;for(;J!==null;)i(de,J),J=J.sibling;return null}function c(de,J){for(de=new Map;J!==null;)J.key!==null?de.set(J.key,J):de.set(J.index,J),J=J.sibling;return de}function d(de,J){return de=ns(de,J),de.index=0,de.sibling=null,de}function m(de,J,me){return de.index=me,n?(me=de.alternate,me!==null?(me=me.index,me<J?(de.flags|=2,J):me):(de.flags|=2,J)):(de.flags|=1048576,J)}function T(de){return n&&de.alternate===null&&(de.flags|=2),de}function B(de,J,me,Ge){return J===null||J.tag!==6?(J=nh(me,de.mode,Ge),J.return=de,J):(J=d(J,me),J.return=de,J)}function q(de,J,me,Ge){var lt=me.type;return lt===E?Ce(de,J,me.props.children,Ge,me.key):J!==null&&(J.elementType===lt||typeof lt=="object"&&lt!==null&&lt.$$typeof===fe&&Am(lt)===J.type)?(Ge=d(J,me.props),Ge.ref=vo(de,J,me),Ge.return=de,Ge):(Ge=uu(me.type,me.key,me.props,null,de.mode,Ge),Ge.ref=vo(de,J,me),Ge.return=de,Ge)}function xe(de,J,me,Ge){return J===null||J.tag!==4||J.stateNode.containerInfo!==me.containerInfo||J.stateNode.implementation!==me.implementation?(J=ih(me,de.mode,Ge),J.return=de,J):(J=d(J,me.children||[]),J.return=de,J)}function Ce(de,J,me,Ge,lt){return J===null||J.tag!==7?(J=Ds(me,de.mode,Ge,lt),J.return=de,J):(J=d(J,me),J.return=de,J)}function De(de,J,me){if(typeof J=="string"&&J!==""||typeof J=="number")return J=nh(""+J,de.mode,me),J.return=de,J;if(typeof J=="object"&&J!==null){switch(J.$$typeof){case U:return me=uu(J.type,J.key,J.props,null,de.mode,me),me.ref=vo(de,null,J),me.return=de,me;case D:return J=ih(J,de.mode,me),J.return=de,J;case fe:var Ge=J._init;return De(de,Ge(J._payload),me)}if(Ct(J)||G(J))return J=Ds(J,de.mode,me,null),J.return=de,J;Bl(de,J)}return null}function Re(de,J,me,Ge){var lt=J!==null?J.key:null;if(typeof me=="string"&&me!==""||typeof me=="number")return lt!==null?null:B(de,J,""+me,Ge);if(typeof me=="object"&&me!==null){switch(me.$$typeof){case U:return me.key===lt?q(de,J,me,Ge):null;case D:return me.key===lt?xe(de,J,me,Ge):null;case fe:return lt=me._init,Re(de,J,lt(me._payload),Ge)}if(Ct(me)||G(me))return lt!==null?null:Ce(de,J,me,Ge,null);Bl(de,me)}return null}function Ke(de,J,me,Ge,lt){if(typeof Ge=="string"&&Ge!==""||typeof Ge=="number")return de=de.get(me)||null,B(J,de,""+Ge,lt);if(typeof Ge=="object"&&Ge!==null){switch(Ge.$$typeof){case U:return de=de.get(Ge.key===null?me:Ge.key)||null,q(J,de,Ge,lt);case D:return de=de.get(Ge.key===null?me:Ge.key)||null,xe(J,de,Ge,lt);case fe:var ft=Ge._init;return Ke(de,J,me,ft(Ge._payload),lt)}if(Ct(Ge)||G(Ge))return de=de.get(me)||null,Ce(J,de,Ge,lt,null);Bl(J,Ge)}return null}function rt(de,J,me,Ge){for(var lt=null,ft=null,ht=J,xt=J=0,Pn=null;ht!==null&&xt<me.length;xt++){ht.index>xt?(Pn=ht,ht=null):Pn=ht.sibling;var Ft=Re(de,ht,me[xt],Ge);if(Ft===null){ht===null&&(ht=Pn);break}n&&ht&&Ft.alternate===null&&i(de,ht),J=m(Ft,J,xt),ft===null?lt=Ft:ft.sibling=Ft,ft=Ft,ht=Pn}if(xt===me.length)return o(de,ht),sn&&Ts(de,xt),lt;if(ht===null){for(;xt<me.length;xt++)ht=De(de,me[xt],Ge),ht!==null&&(J=m(ht,J,xt),ft===null?lt=ht:ft.sibling=ht,ft=ht);return sn&&Ts(de,xt),lt}for(ht=c(de,ht);xt<me.length;xt++)Pn=Ke(ht,de,xt,me[xt],Ge),Pn!==null&&(n&&Pn.alternate!==null&&ht.delete(Pn.key===null?xt:Pn.key),J=m(Pn,J,xt),ft===null?lt=Pn:ft.sibling=Pn,ft=Pn);return n&&ht.forEach(function(is){return i(de,is)}),sn&&Ts(de,xt),lt}function at(de,J,me,Ge){var lt=G(me);if(typeof lt!="function")throw Error(t(150));if(me=lt.call(me),me==null)throw Error(t(151));for(var ft=lt=null,ht=J,xt=J=0,Pn=null,Ft=me.next();ht!==null&&!Ft.done;xt++,Ft=me.next()){ht.index>xt?(Pn=ht,ht=null):Pn=ht.sibling;var is=Re(de,ht,Ft.value,Ge);if(is===null){ht===null&&(ht=Pn);break}n&&ht&&is.alternate===null&&i(de,ht),J=m(is,J,xt),ft===null?lt=is:ft.sibling=is,ft=is,ht=Pn}if(Ft.done)return o(de,ht),sn&&Ts(de,xt),lt;if(ht===null){for(;!Ft.done;xt++,Ft=me.next())Ft=De(de,Ft.value,Ge),Ft!==null&&(J=m(Ft,J,xt),ft===null?lt=Ft:ft.sibling=Ft,ft=Ft);return sn&&Ts(de,xt),lt}for(ht=c(de,ht);!Ft.done;xt++,Ft=me.next())Ft=Ke(ht,de,xt,Ft.value,Ge),Ft!==null&&(n&&Ft.alternate!==null&&ht.delete(Ft.key===null?xt:Ft.key),J=m(Ft,J,xt),ft===null?lt=Ft:ft.sibling=Ft,ft=Ft);return n&&ht.forEach(function(uy){return i(de,uy)}),sn&&Ts(de,xt),lt}function dn(de,J,me,Ge){if(typeof me=="object"&&me!==null&&me.type===E&&me.key===null&&(me=me.props.children),typeof me=="object"&&me!==null){switch(me.$$typeof){case U:e:{for(var lt=me.key,ft=J;ft!==null;){if(ft.key===lt){if(lt=me.type,lt===E){if(ft.tag===7){o(de,ft.sibling),J=d(ft,me.props.children),J.return=de,de=J;break e}}else if(ft.elementType===lt||typeof lt=="object"&&lt!==null&&lt.$$typeof===fe&&Am(lt)===ft.type){o(de,ft.sibling),J=d(ft,me.props),J.ref=vo(de,ft,me),J.return=de,de=J;break e}o(de,ft);break}else i(de,ft);ft=ft.sibling}me.type===E?(J=Ds(me.props.children,de.mode,Ge,me.key),J.return=de,de=J):(Ge=uu(me.type,me.key,me.props,null,de.mode,Ge),Ge.ref=vo(de,J,me),Ge.return=de,de=Ge)}return T(de);case D:e:{for(ft=me.key;J!==null;){if(J.key===ft)if(J.tag===4&&J.stateNode.containerInfo===me.containerInfo&&J.stateNode.implementation===me.implementation){o(de,J.sibling),J=d(J,me.children||[]),J.return=de,de=J;break e}else{o(de,J);break}else i(de,J);J=J.sibling}J=ih(me,de.mode,Ge),J.return=de,de=J}return T(de);case fe:return ft=me._init,dn(de,J,ft(me._payload),Ge)}if(Ct(me))return rt(de,J,me,Ge);if(G(me))return at(de,J,me,Ge);Bl(de,me)}return typeof me=="string"&&me!==""||typeof me=="number"?(me=""+me,J!==null&&J.tag===6?(o(de,J.sibling),J=d(J,me),J.return=de,de=J):(o(de,J),J=nh(me,de.mode,Ge),J.return=de,de=J),T(de)):o(de,J)}return dn}var ca=Rm(!0),Cm=Rm(!1),zl=qr(null),Hl=null,fa=null,hf=null;function df(){hf=fa=Hl=null}function pf(n){var i=zl.current;nn(zl),n._currentValue=i}function mf(n,i,o){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===o)break;n=n.return}}function ha(n,i){Hl=n,hf=fa=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(ii=!0),n.firstContext=null)}function bi(n){var i=n._currentValue;if(hf!==n)if(n={context:n,memoizedValue:i,next:null},fa===null){if(Hl===null)throw Error(t(308));fa=n,Hl.dependencies={lanes:0,firstContext:n}}else fa=fa.next=n;return i}var bs=null;function gf(n){bs===null?bs=[n]:bs.push(n)}function Pm(n,i,o,c){var d=i.interleaved;return d===null?(o.next=o,gf(i)):(o.next=d.next,d.next=o),i.interleaved=o,vr(n,c)}function vr(n,i){n.lanes|=i;var o=n.alternate;for(o!==null&&(o.lanes|=i),o=n,n=n.return;n!==null;)n.childLanes|=i,o=n.alternate,o!==null&&(o.childLanes|=i),o=n,n=n.return;return o.tag===3?o.stateNode:null}var jr=!1;function vf(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Lm(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function _r(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function Kr(n,i,o){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(It&2)!==0){var d=c.pending;return d===null?i.next=i:(i.next=d.next,d.next=i),c.pending=i,vr(n,o)}return d=c.interleaved,d===null?(i.next=i,gf(c)):(i.next=d.next,d.next=i),c.interleaved=i,vr(n,o)}function Gl(n,i,o){if(i=i.updateQueue,i!==null&&(i=i.shared,(o&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,o|=c,i.lanes=o,_n(n,o)}}function Nm(n,i){var o=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,o===c)){var d=null,m=null;if(o=o.firstBaseUpdate,o!==null){do{var T={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};m===null?d=m=T:m=m.next=T,o=o.next}while(o!==null);m===null?d=m=i:m=m.next=i}else d=m=i;o={baseState:c.baseState,firstBaseUpdate:d,lastBaseUpdate:m,shared:c.shared,effects:c.effects},n.updateQueue=o;return}n=o.lastBaseUpdate,n===null?o.firstBaseUpdate=i:n.next=i,o.lastBaseUpdate=i}function Vl(n,i,o,c){var d=n.updateQueue;jr=!1;var m=d.firstBaseUpdate,T=d.lastBaseUpdate,B=d.shared.pending;if(B!==null){d.shared.pending=null;var q=B,xe=q.next;q.next=null,T===null?m=xe:T.next=xe,T=q;var Ce=n.alternate;Ce!==null&&(Ce=Ce.updateQueue,B=Ce.lastBaseUpdate,B!==T&&(B===null?Ce.firstBaseUpdate=xe:B.next=xe,Ce.lastBaseUpdate=q))}if(m!==null){var De=d.baseState;T=0,Ce=xe=q=null,B=m;do{var Re=B.lane,Ke=B.eventTime;if((c&Re)===Re){Ce!==null&&(Ce=Ce.next={eventTime:Ke,lane:0,tag:B.tag,payload:B.payload,callback:B.callback,next:null});e:{var rt=n,at=B;switch(Re=i,Ke=o,at.tag){case 1:if(rt=at.payload,typeof rt=="function"){De=rt.call(Ke,De,Re);break e}De=rt;break e;case 3:rt.flags=rt.flags&-65537|128;case 0:if(rt=at.payload,Re=typeof rt=="function"?rt.call(Ke,De,Re):rt,Re==null)break e;De=te({},De,Re);break e;case 2:jr=!0}}B.callback!==null&&B.lane!==0&&(n.flags|=64,Re=d.effects,Re===null?d.effects=[B]:Re.push(B))}else Ke={eventTime:Ke,lane:Re,tag:B.tag,payload:B.payload,callback:B.callback,next:null},Ce===null?(xe=Ce=Ke,q=De):Ce=Ce.next=Ke,T|=Re;if(B=B.next,B===null){if(B=d.shared.pending,B===null)break;Re=B,B=Re.next,Re.next=null,d.lastBaseUpdate=Re,d.shared.pending=null}}while(!0);if(Ce===null&&(q=De),d.baseState=q,d.firstBaseUpdate=xe,d.lastBaseUpdate=Ce,i=d.shared.interleaved,i!==null){d=i;do T|=d.lane,d=d.next;while(d!==i)}else m===null&&(d.shared.lanes=0);Cs|=T,n.lanes=T,n.memoizedState=De}}function Dm(n,i,o){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],d=c.callback;if(d!==null){if(c.callback=null,c=o,typeof d!="function")throw Error(t(191,d));d.call(c)}}}var _o={},Qi=qr(_o),xo=qr(_o),yo=qr(_o);function As(n){if(n===_o)throw Error(t(174));return n}function _f(n,i){switch(en(yo,i),en(xo,n),en(Qi,_o),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:ze(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=ze(i,n)}nn(Qi),en(Qi,i)}function da(){nn(Qi),nn(xo),nn(yo)}function Im(n){As(yo.current);var i=As(Qi.current),o=ze(i,n.type);i!==o&&(en(xo,n),en(Qi,o))}function xf(n){xo.current===n&&(nn(Qi),nn(xo))}var an=qr(0);function Wl(n){for(var i=n;i!==null;){if(i.tag===13){var o=i.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var yf=[];function Sf(){for(var n=0;n<yf.length;n++)yf[n]._workInProgressVersionPrimary=null;yf.length=0}var Xl=C.ReactCurrentDispatcher,Mf=C.ReactCurrentBatchConfig,Rs=0,on=null,yn=null,Rn=null,ql=!1,So=!1,Mo=0,Lx=0;function Bn(){throw Error(t(321))}function Ef(n,i){if(i===null)return!1;for(var o=0;o<i.length&&o<n.length;o++)if(!Ui(n[o],i[o]))return!1;return!0}function wf(n,i,o,c,d,m){if(Rs=m,on=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Xl.current=n===null||n.memoizedState===null?Ux:Ox,n=o(c,d),So){m=0;do{if(So=!1,Mo=0,25<=m)throw Error(t(301));m+=1,Rn=yn=null,i.updateQueue=null,Xl.current=Fx,n=o(c,d)}while(So)}if(Xl.current=jl,i=yn!==null&&yn.next!==null,Rs=0,Rn=yn=on=null,ql=!1,i)throw Error(t(300));return n}function Tf(){var n=Mo!==0;return Mo=0,n}function Ji(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Rn===null?on.memoizedState=Rn=n:Rn=Rn.next=n,Rn}function Ai(){if(yn===null){var n=on.alternate;n=n!==null?n.memoizedState:null}else n=yn.next;var i=Rn===null?on.memoizedState:Rn.next;if(i!==null)Rn=i,yn=n;else{if(n===null)throw Error(t(310));yn=n,n={memoizedState:yn.memoizedState,baseState:yn.baseState,baseQueue:yn.baseQueue,queue:yn.queue,next:null},Rn===null?on.memoizedState=Rn=n:Rn=Rn.next=n}return Rn}function Eo(n,i){return typeof i=="function"?i(n):i}function bf(n){var i=Ai(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var c=yn,d=c.baseQueue,m=o.pending;if(m!==null){if(d!==null){var T=d.next;d.next=m.next,m.next=T}c.baseQueue=d=m,o.pending=null}if(d!==null){m=d.next,c=c.baseState;var B=T=null,q=null,xe=m;do{var Ce=xe.lane;if((Rs&Ce)===Ce)q!==null&&(q=q.next={lane:0,action:xe.action,hasEagerState:xe.hasEagerState,eagerState:xe.eagerState,next:null}),c=xe.hasEagerState?xe.eagerState:n(c,xe.action);else{var De={lane:Ce,action:xe.action,hasEagerState:xe.hasEagerState,eagerState:xe.eagerState,next:null};q===null?(B=q=De,T=c):q=q.next=De,on.lanes|=Ce,Cs|=Ce}xe=xe.next}while(xe!==null&&xe!==m);q===null?T=c:q.next=B,Ui(c,i.memoizedState)||(ii=!0),i.memoizedState=c,i.baseState=T,i.baseQueue=q,o.lastRenderedState=c}if(n=o.interleaved,n!==null){d=n;do m=d.lane,on.lanes|=m,Cs|=m,d=d.next;while(d!==n)}else d===null&&(o.lanes=0);return[i.memoizedState,o.dispatch]}function Af(n){var i=Ai(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var c=o.dispatch,d=o.pending,m=i.memoizedState;if(d!==null){o.pending=null;var T=d=d.next;do m=n(m,T.action),T=T.next;while(T!==d);Ui(m,i.memoizedState)||(ii=!0),i.memoizedState=m,i.baseQueue===null&&(i.baseState=m),o.lastRenderedState=m}return[m,c]}function Um(){}function Om(n,i){var o=on,c=Ai(),d=i(),m=!Ui(c.memoizedState,d);if(m&&(c.memoizedState=d,ii=!0),c=c.queue,Rf(Bm.bind(null,o,c,n),[n]),c.getSnapshot!==i||m||Rn!==null&&Rn.memoizedState.tag&1){if(o.flags|=2048,wo(9,km.bind(null,o,c,d,i),void 0,null),Cn===null)throw Error(t(349));(Rs&30)!==0||Fm(o,i,d)}return d}function Fm(n,i,o){n.flags|=16384,n={getSnapshot:i,value:o},i=on.updateQueue,i===null?(i={lastEffect:null,stores:null},on.updateQueue=i,i.stores=[n]):(o=i.stores,o===null?i.stores=[n]:o.push(n))}function km(n,i,o,c){i.value=o,i.getSnapshot=c,zm(i)&&Hm(n)}function Bm(n,i,o){return o(function(){zm(i)&&Hm(n)})}function zm(n){var i=n.getSnapshot;n=n.value;try{var o=i();return!Ui(n,o)}catch{return!0}}function Hm(n){var i=vr(n,1);i!==null&&zi(i,n,1,-1)}function Gm(n){var i=Ji();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Eo,lastRenderedState:n},i.queue=n,n=n.dispatch=Ix.bind(null,on,n),[i.memoizedState,n]}function wo(n,i,o,c){return n={tag:n,create:i,destroy:o,deps:c,next:null},i=on.updateQueue,i===null?(i={lastEffect:null,stores:null},on.updateQueue=i,i.lastEffect=n.next=n):(o=i.lastEffect,o===null?i.lastEffect=n.next=n:(c=o.next,o.next=n,n.next=c,i.lastEffect=n)),n}function Vm(){return Ai().memoizedState}function Yl(n,i,o,c){var d=Ji();on.flags|=n,d.memoizedState=wo(1|i,o,void 0,c===void 0?null:c)}function $l(n,i,o,c){var d=Ai();c=c===void 0?null:c;var m=void 0;if(yn!==null){var T=yn.memoizedState;if(m=T.destroy,c!==null&&Ef(c,T.deps)){d.memoizedState=wo(i,o,m,c);return}}on.flags|=n,d.memoizedState=wo(1|i,o,m,c)}function Wm(n,i){return Yl(8390656,8,n,i)}function Rf(n,i){return $l(2048,8,n,i)}function Xm(n,i){return $l(4,2,n,i)}function qm(n,i){return $l(4,4,n,i)}function Ym(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function $m(n,i,o){return o=o!=null?o.concat([n]):null,$l(4,4,Ym.bind(null,i,n),o)}function Cf(){}function jm(n,i){var o=Ai();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&Ef(i,c[1])?c[0]:(o.memoizedState=[n,i],n)}function Km(n,i){var o=Ai();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&Ef(i,c[1])?c[0]:(n=n(),o.memoizedState=[n,i],n)}function Zm(n,i,o){return(Rs&21)===0?(n.baseState&&(n.baseState=!1,ii=!0),n.memoizedState=o):(Ui(o,i)||(o=qt(),on.lanes|=o,Cs|=o,n.baseState=!0),i)}function Nx(n,i){var o=ot;ot=o!==0&&4>o?o:4,n(!0);var c=Mf.transition;Mf.transition={};try{n(!1),i()}finally{ot=o,Mf.transition=c}}function Qm(){return Ai().memoizedState}function Dx(n,i,o){var c=es(n);if(o={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null},Jm(n))e0(i,o);else if(o=Pm(n,i,o,c),o!==null){var d=$n();zi(o,n,c,d),t0(o,i,c)}}function Ix(n,i,o){var c=es(n),d={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null};if(Jm(n))e0(i,d);else{var m=n.alternate;if(n.lanes===0&&(m===null||m.lanes===0)&&(m=i.lastRenderedReducer,m!==null))try{var T=i.lastRenderedState,B=m(T,o);if(d.hasEagerState=!0,d.eagerState=B,Ui(B,T)){var q=i.interleaved;q===null?(d.next=d,gf(i)):(d.next=q.next,q.next=d),i.interleaved=d;return}}catch{}finally{}o=Pm(n,i,d,c),o!==null&&(d=$n(),zi(o,n,c,d),t0(o,i,c))}}function Jm(n){var i=n.alternate;return n===on||i!==null&&i===on}function e0(n,i){So=ql=!0;var o=n.pending;o===null?i.next=i:(i.next=o.next,o.next=i),n.pending=i}function t0(n,i,o){if((o&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,o|=c,i.lanes=o,_n(n,o)}}var jl={readContext:bi,useCallback:Bn,useContext:Bn,useEffect:Bn,useImperativeHandle:Bn,useInsertionEffect:Bn,useLayoutEffect:Bn,useMemo:Bn,useReducer:Bn,useRef:Bn,useState:Bn,useDebugValue:Bn,useDeferredValue:Bn,useTransition:Bn,useMutableSource:Bn,useSyncExternalStore:Bn,useId:Bn,unstable_isNewReconciler:!1},Ux={readContext:bi,useCallback:function(n,i){return Ji().memoizedState=[n,i===void 0?null:i],n},useContext:bi,useEffect:Wm,useImperativeHandle:function(n,i,o){return o=o!=null?o.concat([n]):null,Yl(4194308,4,Ym.bind(null,i,n),o)},useLayoutEffect:function(n,i){return Yl(4194308,4,n,i)},useInsertionEffect:function(n,i){return Yl(4,2,n,i)},useMemo:function(n,i){var o=Ji();return i=i===void 0?null:i,n=n(),o.memoizedState=[n,i],n},useReducer:function(n,i,o){var c=Ji();return i=o!==void 0?o(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=Dx.bind(null,on,n),[c.memoizedState,n]},useRef:function(n){var i=Ji();return n={current:n},i.memoizedState=n},useState:Gm,useDebugValue:Cf,useDeferredValue:function(n){return Ji().memoizedState=n},useTransition:function(){var n=Gm(!1),i=n[0];return n=Nx.bind(null,n[1]),Ji().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,o){var c=on,d=Ji();if(sn){if(o===void 0)throw Error(t(407));o=o()}else{if(o=i(),Cn===null)throw Error(t(349));(Rs&30)!==0||Fm(c,i,o)}d.memoizedState=o;var m={value:o,getSnapshot:i};return d.queue=m,Wm(Bm.bind(null,c,m,n),[n]),c.flags|=2048,wo(9,km.bind(null,c,m,o,i),void 0,null),o},useId:function(){var n=Ji(),i=Cn.identifierPrefix;if(sn){var o=gr,c=mr;o=(c&~(1<<32-ce(c)-1)).toString(32)+o,i=":"+i+"R"+o,o=Mo++,0<o&&(i+="H"+o.toString(32)),i+=":"}else o=Lx++,i=":"+i+"r"+o.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},Ox={readContext:bi,useCallback:jm,useContext:bi,useEffect:Rf,useImperativeHandle:$m,useInsertionEffect:Xm,useLayoutEffect:qm,useMemo:Km,useReducer:bf,useRef:Vm,useState:function(){return bf(Eo)},useDebugValue:Cf,useDeferredValue:function(n){var i=Ai();return Zm(i,yn.memoizedState,n)},useTransition:function(){var n=bf(Eo)[0],i=Ai().memoizedState;return[n,i]},useMutableSource:Um,useSyncExternalStore:Om,useId:Qm,unstable_isNewReconciler:!1},Fx={readContext:bi,useCallback:jm,useContext:bi,useEffect:Rf,useImperativeHandle:$m,useInsertionEffect:Xm,useLayoutEffect:qm,useMemo:Km,useReducer:Af,useRef:Vm,useState:function(){return Af(Eo)},useDebugValue:Cf,useDeferredValue:function(n){var i=Ai();return yn===null?i.memoizedState=n:Zm(i,yn.memoizedState,n)},useTransition:function(){var n=Af(Eo)[0],i=Ai().memoizedState;return[n,i]},useMutableSource:Um,useSyncExternalStore:Om,useId:Qm,unstable_isNewReconciler:!1};function Fi(n,i){if(n&&n.defaultProps){i=te({},i),n=n.defaultProps;for(var o in n)i[o]===void 0&&(i[o]=n[o]);return i}return i}function Pf(n,i,o,c){i=n.memoizedState,o=o(c,i),o=o==null?i:te({},i,o),n.memoizedState=o,n.lanes===0&&(n.updateQueue.baseState=o)}var Kl={isMounted:function(n){return(n=n._reactInternals)?qn(n)===n:!1},enqueueSetState:function(n,i,o){n=n._reactInternals;var c=$n(),d=es(n),m=_r(c,d);m.payload=i,o!=null&&(m.callback=o),i=Kr(n,m,d),i!==null&&(zi(i,n,d,c),Gl(i,n,d))},enqueueReplaceState:function(n,i,o){n=n._reactInternals;var c=$n(),d=es(n),m=_r(c,d);m.tag=1,m.payload=i,o!=null&&(m.callback=o),i=Kr(n,m,d),i!==null&&(zi(i,n,d,c),Gl(i,n,d))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var o=$n(),c=es(n),d=_r(o,c);d.tag=2,i!=null&&(d.callback=i),i=Kr(n,d,c),i!==null&&(zi(i,n,c,o),Gl(i,n,c))}};function n0(n,i,o,c,d,m,T){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,m,T):i.prototype&&i.prototype.isPureReactComponent?!uo(o,c)||!uo(d,m):!0}function i0(n,i,o){var c=!1,d=Yr,m=i.contextType;return typeof m=="object"&&m!==null?m=bi(m):(d=ni(i)?Es:kn.current,c=i.contextTypes,m=(c=c!=null)?aa(n,d):Yr),i=new i(o,m),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Kl,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=d,n.__reactInternalMemoizedMaskedChildContext=m),i}function r0(n,i,o,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(o,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(o,c),i.state!==n&&Kl.enqueueReplaceState(i,i.state,null)}function Lf(n,i,o,c){var d=n.stateNode;d.props=o,d.state=n.memoizedState,d.refs={},vf(n);var m=i.contextType;typeof m=="object"&&m!==null?d.context=bi(m):(m=ni(i)?Es:kn.current,d.context=aa(n,m)),d.state=n.memoizedState,m=i.getDerivedStateFromProps,typeof m=="function"&&(Pf(n,i,m,o),d.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(i=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),i!==d.state&&Kl.enqueueReplaceState(d,d.state,null),Vl(n,o,d,c),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308)}function pa(n,i){try{var o="",c=i;do o+=ge(c),c=c.return;while(c);var d=o}catch(m){d=`
Error generating stack: `+m.message+`
`+m.stack}return{value:n,source:i,stack:d,digest:null}}function Nf(n,i,o){return{value:n,source:null,stack:o??null,digest:i??null}}function Df(n,i){try{console.error(i.value)}catch(o){setTimeout(function(){throw o})}}var kx=typeof WeakMap=="function"?WeakMap:Map;function s0(n,i,o){o=_r(-1,o),o.tag=3,o.payload={element:null};var c=i.value;return o.callback=function(){iu||(iu=!0,$f=c),Df(n,i)},o}function a0(n,i,o){o=_r(-1,o),o.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var d=i.value;o.payload=function(){return c(d)},o.callback=function(){Df(n,i)}}var m=n.stateNode;return m!==null&&typeof m.componentDidCatch=="function"&&(o.callback=function(){Df(n,i),typeof c!="function"&&(Qr===null?Qr=new Set([this]):Qr.add(this));var T=i.stack;this.componentDidCatch(i.value,{componentStack:T!==null?T:""})}),o}function o0(n,i,o){var c=n.pingCache;if(c===null){c=n.pingCache=new kx;var d=new Set;c.set(i,d)}else d=c.get(i),d===void 0&&(d=new Set,c.set(i,d));d.has(o)||(d.add(o),n=Qx.bind(null,n,i,o),i.then(n,n))}function l0(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function u0(n,i,o,c,d){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(i=_r(-1,1),i.tag=2,Kr(o,i,1))),o.lanes|=1),n):(n.flags|=65536,n.lanes=d,n)}var Bx=C.ReactCurrentOwner,ii=!1;function Yn(n,i,o,c){i.child=n===null?Cm(i,null,o,c):ca(i,n.child,o,c)}function c0(n,i,o,c,d){o=o.render;var m=i.ref;return ha(i,d),c=wf(n,i,o,c,m,d),o=Tf(),n!==null&&!ii?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,xr(n,i,d)):(sn&&o&&of(i),i.flags|=1,Yn(n,i,c,d),i.child)}function f0(n,i,o,c,d){if(n===null){var m=o.type;return typeof m=="function"&&!th(m)&&m.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(i.tag=15,i.type=m,h0(n,i,m,c,d)):(n=uu(o.type,null,c,i,i.mode,d),n.ref=i.ref,n.return=i,i.child=n)}if(m=n.child,(n.lanes&d)===0){var T=m.memoizedProps;if(o=o.compare,o=o!==null?o:uo,o(T,c)&&n.ref===i.ref)return xr(n,i,d)}return i.flags|=1,n=ns(m,c),n.ref=i.ref,n.return=i,i.child=n}function h0(n,i,o,c,d){if(n!==null){var m=n.memoizedProps;if(uo(m,c)&&n.ref===i.ref)if(ii=!1,i.pendingProps=c=m,(n.lanes&d)!==0)(n.flags&131072)!==0&&(ii=!0);else return i.lanes=n.lanes,xr(n,i,d)}return If(n,i,o,c,d)}function d0(n,i,o){var c=i.pendingProps,d=c.children,m=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},en(ga,mi),mi|=o;else{if((o&1073741824)===0)return n=m!==null?m.baseLanes|o:o,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,en(ga,mi),mi|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=m!==null?m.baseLanes:o,en(ga,mi),mi|=c}else m!==null?(c=m.baseLanes|o,i.memoizedState=null):c=o,en(ga,mi),mi|=c;return Yn(n,i,d,o),i.child}function p0(n,i){var o=i.ref;(n===null&&o!==null||n!==null&&n.ref!==o)&&(i.flags|=512,i.flags|=2097152)}function If(n,i,o,c,d){var m=ni(o)?Es:kn.current;return m=aa(i,m),ha(i,d),o=wf(n,i,o,c,m,d),c=Tf(),n!==null&&!ii?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,xr(n,i,d)):(sn&&c&&of(i),i.flags|=1,Yn(n,i,o,d),i.child)}function m0(n,i,o,c,d){if(ni(o)){var m=!0;Il(i)}else m=!1;if(ha(i,d),i.stateNode===null)Ql(n,i),i0(i,o,c),Lf(i,o,c,d),c=!0;else if(n===null){var T=i.stateNode,B=i.memoizedProps;T.props=B;var q=T.context,xe=o.contextType;typeof xe=="object"&&xe!==null?xe=bi(xe):(xe=ni(o)?Es:kn.current,xe=aa(i,xe));var Ce=o.getDerivedStateFromProps,De=typeof Ce=="function"||typeof T.getSnapshotBeforeUpdate=="function";De||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(B!==c||q!==xe)&&r0(i,T,c,xe),jr=!1;var Re=i.memoizedState;T.state=Re,Vl(i,c,T,d),q=i.memoizedState,B!==c||Re!==q||ti.current||jr?(typeof Ce=="function"&&(Pf(i,o,Ce,c),q=i.memoizedState),(B=jr||n0(i,o,B,c,Re,q,xe))?(De||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(i.flags|=4194308)):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=q),T.props=c,T.state=q,T.context=xe,c=B):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{T=i.stateNode,Lm(n,i),B=i.memoizedProps,xe=i.type===i.elementType?B:Fi(i.type,B),T.props=xe,De=i.pendingProps,Re=T.context,q=o.contextType,typeof q=="object"&&q!==null?q=bi(q):(q=ni(o)?Es:kn.current,q=aa(i,q));var Ke=o.getDerivedStateFromProps;(Ce=typeof Ke=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(B!==De||Re!==q)&&r0(i,T,c,q),jr=!1,Re=i.memoizedState,T.state=Re,Vl(i,c,T,d);var rt=i.memoizedState;B!==De||Re!==rt||ti.current||jr?(typeof Ke=="function"&&(Pf(i,o,Ke,c),rt=i.memoizedState),(xe=jr||n0(i,o,xe,c,Re,rt,q)||!1)?(Ce||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(c,rt,q),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(c,rt,q)),typeof T.componentDidUpdate=="function"&&(i.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof T.componentDidUpdate!="function"||B===n.memoizedProps&&Re===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||B===n.memoizedProps&&Re===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=rt),T.props=c,T.state=rt,T.context=q,c=xe):(typeof T.componentDidUpdate!="function"||B===n.memoizedProps&&Re===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||B===n.memoizedProps&&Re===n.memoizedState||(i.flags|=1024),c=!1)}return Uf(n,i,o,c,m,d)}function Uf(n,i,o,c,d,m){p0(n,i);var T=(i.flags&128)!==0;if(!c&&!T)return d&&ym(i,o,!1),xr(n,i,m);c=i.stateNode,Bx.current=i;var B=T&&typeof o.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&T?(i.child=ca(i,n.child,null,m),i.child=ca(i,null,B,m)):Yn(n,i,B,m),i.memoizedState=c.state,d&&ym(i,o,!0),i.child}function g0(n){var i=n.stateNode;i.pendingContext?_m(n,i.pendingContext,i.pendingContext!==i.context):i.context&&_m(n,i.context,!1),_f(n,i.containerInfo)}function v0(n,i,o,c,d){return ua(),ff(d),i.flags|=256,Yn(n,i,o,c),i.child}var Of={dehydrated:null,treeContext:null,retryLane:0};function Ff(n){return{baseLanes:n,cachePool:null,transitions:null}}function _0(n,i,o){var c=i.pendingProps,d=an.current,m=!1,T=(i.flags&128)!==0,B;if((B=T)||(B=n!==null&&n.memoizedState===null?!1:(d&2)!==0),B?(m=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(d|=1),en(an,d&1),n===null)return cf(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(T=c.children,n=c.fallback,m?(c=i.mode,m=i.child,T={mode:"hidden",children:T},(c&1)===0&&m!==null?(m.childLanes=0,m.pendingProps=T):m=cu(T,c,0,null),n=Ds(n,c,o,null),m.return=i,n.return=i,m.sibling=n,i.child=m,i.child.memoizedState=Ff(o),i.memoizedState=Of,n):kf(i,T));if(d=n.memoizedState,d!==null&&(B=d.dehydrated,B!==null))return zx(n,i,T,c,B,d,o);if(m){m=c.fallback,T=i.mode,d=n.child,B=d.sibling;var q={mode:"hidden",children:c.children};return(T&1)===0&&i.child!==d?(c=i.child,c.childLanes=0,c.pendingProps=q,i.deletions=null):(c=ns(d,q),c.subtreeFlags=d.subtreeFlags&14680064),B!==null?m=ns(B,m):(m=Ds(m,T,o,null),m.flags|=2),m.return=i,c.return=i,c.sibling=m,i.child=c,c=m,m=i.child,T=n.child.memoizedState,T=T===null?Ff(o):{baseLanes:T.baseLanes|o,cachePool:null,transitions:T.transitions},m.memoizedState=T,m.childLanes=n.childLanes&~o,i.memoizedState=Of,c}return m=n.child,n=m.sibling,c=ns(m,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=o),c.return=i,c.sibling=null,n!==null&&(o=i.deletions,o===null?(i.deletions=[n],i.flags|=16):o.push(n)),i.child=c,i.memoizedState=null,c}function kf(n,i){return i=cu({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function Zl(n,i,o,c){return c!==null&&ff(c),ca(i,n.child,null,o),n=kf(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function zx(n,i,o,c,d,m,T){if(o)return i.flags&256?(i.flags&=-257,c=Nf(Error(t(422))),Zl(n,i,T,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(m=c.fallback,d=i.mode,c=cu({mode:"visible",children:c.children},d,0,null),m=Ds(m,d,T,null),m.flags|=2,c.return=i,m.return=i,c.sibling=m,i.child=c,(i.mode&1)!==0&&ca(i,n.child,null,T),i.child.memoizedState=Ff(T),i.memoizedState=Of,m);if((i.mode&1)===0)return Zl(n,i,T,null);if(d.data==="$!"){if(c=d.nextSibling&&d.nextSibling.dataset,c)var B=c.dgst;return c=B,m=Error(t(419)),c=Nf(m,c,void 0),Zl(n,i,T,c)}if(B=(T&n.childLanes)!==0,ii||B){if(c=Cn,c!==null){switch(T&-T){case 4:d=2;break;case 16:d=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:d=32;break;case 536870912:d=268435456;break;default:d=0}d=(d&(c.suspendedLanes|T))!==0?0:d,d!==0&&d!==m.retryLane&&(m.retryLane=d,vr(n,d),zi(c,n,d,-1))}return eh(),c=Nf(Error(t(421))),Zl(n,i,T,c)}return d.data==="$?"?(i.flags|=128,i.child=n.child,i=Jx.bind(null,n),d._reactRetry=i,null):(n=m.treeContext,pi=Xr(d.nextSibling),di=i,sn=!0,Oi=null,n!==null&&(wi[Ti++]=mr,wi[Ti++]=gr,wi[Ti++]=ws,mr=n.id,gr=n.overflow,ws=i),i=kf(i,c.children),i.flags|=4096,i)}function x0(n,i,o){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),mf(n.return,i,o)}function Bf(n,i,o,c,d){var m=n.memoizedState;m===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:o,tailMode:d}:(m.isBackwards=i,m.rendering=null,m.renderingStartTime=0,m.last=c,m.tail=o,m.tailMode=d)}function y0(n,i,o){var c=i.pendingProps,d=c.revealOrder,m=c.tail;if(Yn(n,i,c.children,o),c=an.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&x0(n,o,i);else if(n.tag===19)x0(n,o,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(en(an,c),(i.mode&1)===0)i.memoizedState=null;else switch(d){case"forwards":for(o=i.child,d=null;o!==null;)n=o.alternate,n!==null&&Wl(n)===null&&(d=o),o=o.sibling;o=d,o===null?(d=i.child,i.child=null):(d=o.sibling,o.sibling=null),Bf(i,!1,d,o,m);break;case"backwards":for(o=null,d=i.child,i.child=null;d!==null;){if(n=d.alternate,n!==null&&Wl(n)===null){i.child=d;break}n=d.sibling,d.sibling=o,o=d,d=n}Bf(i,!0,o,null,m);break;case"together":Bf(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Ql(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function xr(n,i,o){if(n!==null&&(i.dependencies=n.dependencies),Cs|=i.lanes,(o&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,o=ns(n,n.pendingProps),i.child=o,o.return=i;n.sibling!==null;)n=n.sibling,o=o.sibling=ns(n,n.pendingProps),o.return=i;o.sibling=null}return i.child}function Hx(n,i,o){switch(i.tag){case 3:g0(i),ua();break;case 5:Im(i);break;case 1:ni(i.type)&&Il(i);break;case 4:_f(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,d=i.memoizedProps.value;en(zl,c._currentValue),c._currentValue=d;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(en(an,an.current&1),i.flags|=128,null):(o&i.child.childLanes)!==0?_0(n,i,o):(en(an,an.current&1),n=xr(n,i,o),n!==null?n.sibling:null);en(an,an.current&1);break;case 19:if(c=(o&i.childLanes)!==0,(n.flags&128)!==0){if(c)return y0(n,i,o);i.flags|=128}if(d=i.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),en(an,an.current),c)break;return null;case 22:case 23:return i.lanes=0,d0(n,i,o)}return xr(n,i,o)}var S0,zf,M0,E0;S0=function(n,i){for(var o=i.child;o!==null;){if(o.tag===5||o.tag===6)n.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},zf=function(){},M0=function(n,i,o,c){var d=n.memoizedProps;if(d!==c){n=i.stateNode,As(Qi.current);var m=null;switch(o){case"input":d=vt(n,d),c=vt(n,c),m=[];break;case"select":d=te({},d,{value:void 0}),c=te({},c,{value:void 0}),m=[];break;case"textarea":d=Zt(n,d),c=Zt(n,c),m=[];break;default:typeof d.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=Ll)}Ee(o,c);var T;o=null;for(xe in d)if(!c.hasOwnProperty(xe)&&d.hasOwnProperty(xe)&&d[xe]!=null)if(xe==="style"){var B=d[xe];for(T in B)B.hasOwnProperty(T)&&(o||(o={}),o[T]="")}else xe!=="dangerouslySetInnerHTML"&&xe!=="children"&&xe!=="suppressContentEditableWarning"&&xe!=="suppressHydrationWarning"&&xe!=="autoFocus"&&(a.hasOwnProperty(xe)?m||(m=[]):(m=m||[]).push(xe,null));for(xe in c){var q=c[xe];if(B=d!=null?d[xe]:void 0,c.hasOwnProperty(xe)&&q!==B&&(q!=null||B!=null))if(xe==="style")if(B){for(T in B)!B.hasOwnProperty(T)||q&&q.hasOwnProperty(T)||(o||(o={}),o[T]="");for(T in q)q.hasOwnProperty(T)&&B[T]!==q[T]&&(o||(o={}),o[T]=q[T])}else o||(m||(m=[]),m.push(xe,o)),o=q;else xe==="dangerouslySetInnerHTML"?(q=q?q.__html:void 0,B=B?B.__html:void 0,q!=null&&B!==q&&(m=m||[]).push(xe,q)):xe==="children"?typeof q!="string"&&typeof q!="number"||(m=m||[]).push(xe,""+q):xe!=="suppressContentEditableWarning"&&xe!=="suppressHydrationWarning"&&(a.hasOwnProperty(xe)?(q!=null&&xe==="onScroll"&&tn("scroll",n),m||B===q||(m=[])):(m=m||[]).push(xe,q))}o&&(m=m||[]).push("style",o);var xe=m;(i.updateQueue=xe)&&(i.flags|=4)}},E0=function(n,i,o,c){o!==c&&(i.flags|=4)};function To(n,i){if(!sn)switch(n.tailMode){case"hidden":i=n.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?n.tail=null:o.sibling=null;break;case"collapsed":o=n.tail;for(var c=null;o!==null;)o.alternate!==null&&(c=o),o=o.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function zn(n){var i=n.alternate!==null&&n.alternate.child===n.child,o=0,c=0;if(i)for(var d=n.child;d!==null;)o|=d.lanes|d.childLanes,c|=d.subtreeFlags&14680064,c|=d.flags&14680064,d.return=n,d=d.sibling;else for(d=n.child;d!==null;)o|=d.lanes|d.childLanes,c|=d.subtreeFlags,c|=d.flags,d.return=n,d=d.sibling;return n.subtreeFlags|=c,n.childLanes=o,i}function Gx(n,i,o){var c=i.pendingProps;switch(lf(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return zn(i),null;case 1:return ni(i.type)&&Dl(),zn(i),null;case 3:return c=i.stateNode,da(),nn(ti),nn(kn),Sf(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(kl(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,Oi!==null&&(Zf(Oi),Oi=null))),zf(n,i),zn(i),null;case 5:xf(i);var d=As(yo.current);if(o=i.type,n!==null&&i.stateNode!=null)M0(n,i,o,c,d),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return zn(i),null}if(n=As(Qi.current),kl(i)){c=i.stateNode,o=i.type;var m=i.memoizedProps;switch(c[Zi]=i,c[mo]=m,n=(i.mode&1)!==0,o){case"dialog":tn("cancel",c),tn("close",c);break;case"iframe":case"object":case"embed":tn("load",c);break;case"video":case"audio":for(d=0;d<fo.length;d++)tn(fo[d],c);break;case"source":tn("error",c);break;case"img":case"image":case"link":tn("error",c),tn("load",c);break;case"details":tn("toggle",c);break;case"input":Bt(c,m),tn("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!m.multiple},tn("invalid",c);break;case"textarea":Qt(c,m),tn("invalid",c)}Ee(o,m),d=null;for(var T in m)if(m.hasOwnProperty(T)){var B=m[T];T==="children"?typeof B=="string"?c.textContent!==B&&(m.suppressHydrationWarning!==!0&&Pl(c.textContent,B,n),d=["children",B]):typeof B=="number"&&c.textContent!==""+B&&(m.suppressHydrationWarning!==!0&&Pl(c.textContent,B,n),d=["children",""+B]):a.hasOwnProperty(T)&&B!=null&&T==="onScroll"&&tn("scroll",c)}switch(o){case"input":ke(c),Tt(c,m,!0);break;case"textarea":ke(c),Pt(c);break;case"select":case"option":break;default:typeof m.onClick=="function"&&(c.onclick=Ll)}c=d,i.updateQueue=c,c!==null&&(i.flags|=4)}else{T=d.nodeType===9?d:d.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Lt(o)),n==="http://www.w3.org/1999/xhtml"?o==="script"?(n=T.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=T.createElement(o,{is:c.is}):(n=T.createElement(o),o==="select"&&(T=n,c.multiple?T.multiple=!0:c.size&&(T.size=c.size))):n=T.createElementNS(n,o),n[Zi]=i,n[mo]=c,S0(n,i,!1,!1),i.stateNode=n;e:{switch(T=we(o,c),o){case"dialog":tn("cancel",n),tn("close",n),d=c;break;case"iframe":case"object":case"embed":tn("load",n),d=c;break;case"video":case"audio":for(d=0;d<fo.length;d++)tn(fo[d],n);d=c;break;case"source":tn("error",n),d=c;break;case"img":case"image":case"link":tn("error",n),tn("load",n),d=c;break;case"details":tn("toggle",n),d=c;break;case"input":Bt(n,c),d=vt(n,c),tn("invalid",n);break;case"option":d=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},d=te({},c,{value:void 0}),tn("invalid",n);break;case"textarea":Qt(n,c),d=Zt(n,c),tn("invalid",n);break;default:d=c}Ee(o,d),B=d;for(m in B)if(B.hasOwnProperty(m)){var q=B[m];m==="style"?le(n,q):m==="dangerouslySetInnerHTML"?(q=q?q.__html:void 0,q!=null&&zt(n,q)):m==="children"?typeof q=="string"?(o!=="textarea"||q!=="")&&it(n,q):typeof q=="number"&&it(n,""+q):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(a.hasOwnProperty(m)?q!=null&&m==="onScroll"&&tn("scroll",n):q!=null&&P(n,m,q,T))}switch(o){case"input":ke(n),Tt(n,c,!1);break;case"textarea":ke(n),Pt(n);break;case"option":c.value!=null&&n.setAttribute("value",""+ee(c.value));break;case"select":n.multiple=!!c.multiple,m=c.value,m!=null?_t(n,!!c.multiple,m,!1):c.defaultValue!=null&&_t(n,!!c.multiple,c.defaultValue,!0);break;default:typeof d.onClick=="function"&&(n.onclick=Ll)}switch(o){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return zn(i),null;case 6:if(n&&i.stateNode!=null)E0(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(o=As(yo.current),As(Qi.current),kl(i)){if(c=i.stateNode,o=i.memoizedProps,c[Zi]=i,(m=c.nodeValue!==o)&&(n=di,n!==null))switch(n.tag){case 3:Pl(c.nodeValue,o,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Pl(c.nodeValue,o,(n.mode&1)!==0)}m&&(i.flags|=4)}else c=(o.nodeType===9?o:o.ownerDocument).createTextNode(c),c[Zi]=i,i.stateNode=c}return zn(i),null;case 13:if(nn(an),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(sn&&pi!==null&&(i.mode&1)!==0&&(i.flags&128)===0)bm(),ua(),i.flags|=98560,m=!1;else if(m=kl(i),c!==null&&c.dehydrated!==null){if(n===null){if(!m)throw Error(t(318));if(m=i.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(t(317));m[Zi]=i}else ua(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;zn(i),m=!1}else Oi!==null&&(Zf(Oi),Oi=null),m=!0;if(!m)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=o,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(an.current&1)!==0?Sn===0&&(Sn=3):eh())),i.updateQueue!==null&&(i.flags|=4),zn(i),null);case 4:return da(),zf(n,i),n===null&&ho(i.stateNode.containerInfo),zn(i),null;case 10:return pf(i.type._context),zn(i),null;case 17:return ni(i.type)&&Dl(),zn(i),null;case 19:if(nn(an),m=i.memoizedState,m===null)return zn(i),null;if(c=(i.flags&128)!==0,T=m.rendering,T===null)if(c)To(m,!1);else{if(Sn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(T=Wl(n),T!==null){for(i.flags|=128,To(m,!1),c=T.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=o,o=i.child;o!==null;)m=o,n=c,m.flags&=14680066,T=m.alternate,T===null?(m.childLanes=0,m.lanes=n,m.child=null,m.subtreeFlags=0,m.memoizedProps=null,m.memoizedState=null,m.updateQueue=null,m.dependencies=null,m.stateNode=null):(m.childLanes=T.childLanes,m.lanes=T.lanes,m.child=T.child,m.subtreeFlags=0,m.deletions=null,m.memoizedProps=T.memoizedProps,m.memoizedState=T.memoizedState,m.updateQueue=T.updateQueue,m.type=T.type,n=T.dependencies,m.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),o=o.sibling;return en(an,an.current&1|2),i.child}n=n.sibling}m.tail!==null&&Jt()>va&&(i.flags|=128,c=!0,To(m,!1),i.lanes=4194304)}else{if(!c)if(n=Wl(T),n!==null){if(i.flags|=128,c=!0,o=n.updateQueue,o!==null&&(i.updateQueue=o,i.flags|=4),To(m,!0),m.tail===null&&m.tailMode==="hidden"&&!T.alternate&&!sn)return zn(i),null}else 2*Jt()-m.renderingStartTime>va&&o!==1073741824&&(i.flags|=128,c=!0,To(m,!1),i.lanes=4194304);m.isBackwards?(T.sibling=i.child,i.child=T):(o=m.last,o!==null?o.sibling=T:i.child=T,m.last=T)}return m.tail!==null?(i=m.tail,m.rendering=i,m.tail=i.sibling,m.renderingStartTime=Jt(),i.sibling=null,o=an.current,en(an,c?o&1|2:o&1),i):(zn(i),null);case 22:case 23:return Jf(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(mi&1073741824)!==0&&(zn(i),i.subtreeFlags&6&&(i.flags|=8192)):zn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function Vx(n,i){switch(lf(i),i.tag){case 1:return ni(i.type)&&Dl(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return da(),nn(ti),nn(kn),Sf(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return xf(i),null;case 13:if(nn(an),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));ua()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return nn(an),null;case 4:return da(),null;case 10:return pf(i.type._context),null;case 22:case 23:return Jf(),null;case 24:return null;default:return null}}var Jl=!1,Hn=!1,Wx=typeof WeakSet=="function"?WeakSet:Set,Je=null;function ma(n,i){var o=n.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(c){fn(n,i,c)}else o.current=null}function Hf(n,i,o){try{o()}catch(c){fn(n,i,c)}}var w0=!1;function Xx(n,i){if(Qc=xl,n=nm(),Wc(n)){if("selectionStart"in n)var o={start:n.selectionStart,end:n.selectionEnd};else e:{o=(o=n.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var d=c.anchorOffset,m=c.focusNode;c=c.focusOffset;try{o.nodeType,m.nodeType}catch{o=null;break e}var T=0,B=-1,q=-1,xe=0,Ce=0,De=n,Re=null;t:for(;;){for(var Ke;De!==o||d!==0&&De.nodeType!==3||(B=T+d),De!==m||c!==0&&De.nodeType!==3||(q=T+c),De.nodeType===3&&(T+=De.nodeValue.length),(Ke=De.firstChild)!==null;)Re=De,De=Ke;for(;;){if(De===n)break t;if(Re===o&&++xe===d&&(B=T),Re===m&&++Ce===c&&(q=T),(Ke=De.nextSibling)!==null)break;De=Re,Re=De.parentNode}De=Ke}o=B===-1||q===-1?null:{start:B,end:q}}else o=null}o=o||{start:0,end:0}}else o=null;for(Jc={focusedElem:n,selectionRange:o},xl=!1,Je=i;Je!==null;)if(i=Je,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Je=n;else for(;Je!==null;){i=Je;try{var rt=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(rt!==null){var at=rt.memoizedProps,dn=rt.memoizedState,de=i.stateNode,J=de.getSnapshotBeforeUpdate(i.elementType===i.type?at:Fi(i.type,at),dn);de.__reactInternalSnapshotBeforeUpdate=J}break;case 3:var me=i.stateNode.containerInfo;me.nodeType===1?me.textContent="":me.nodeType===9&&me.documentElement&&me.removeChild(me.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ge){fn(i,i.return,Ge)}if(n=i.sibling,n!==null){n.return=i.return,Je=n;break}Je=i.return}return rt=w0,w0=!1,rt}function bo(n,i,o){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var d=c=c.next;do{if((d.tag&n)===n){var m=d.destroy;d.destroy=void 0,m!==void 0&&Hf(i,o,m)}d=d.next}while(d!==c)}}function eu(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var o=i=i.next;do{if((o.tag&n)===n){var c=o.create;o.destroy=c()}o=o.next}while(o!==i)}}function Gf(n){var i=n.ref;if(i!==null){var o=n.stateNode;switch(n.tag){case 5:n=o;break;default:n=o}typeof i=="function"?i(n):i.current=n}}function T0(n){var i=n.alternate;i!==null&&(n.alternate=null,T0(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Zi],delete i[mo],delete i[rf],delete i[Ax],delete i[Rx])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function b0(n){return n.tag===5||n.tag===3||n.tag===4}function A0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||b0(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Vf(n,i,o){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?o.nodeType===8?o.parentNode.insertBefore(n,i):o.insertBefore(n,i):(o.nodeType===8?(i=o.parentNode,i.insertBefore(n,o)):(i=o,i.appendChild(n)),o=o._reactRootContainer,o!=null||i.onclick!==null||(i.onclick=Ll));else if(c!==4&&(n=n.child,n!==null))for(Vf(n,i,o),n=n.sibling;n!==null;)Vf(n,i,o),n=n.sibling}function Wf(n,i,o){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?o.insertBefore(n,i):o.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(Wf(n,i,o),n=n.sibling;n!==null;)Wf(n,i,o),n=n.sibling}var In=null,ki=!1;function Zr(n,i,o){for(o=o.child;o!==null;)R0(n,i,o),o=o.sibling}function R0(n,i,o){if(pe&&typeof pe.onCommitFiberUnmount=="function")try{pe.onCommitFiberUnmount(W,o)}catch{}switch(o.tag){case 5:Hn||ma(o,i);case 6:var c=In,d=ki;In=null,Zr(n,i,o),In=c,ki=d,In!==null&&(ki?(n=In,o=o.stateNode,n.nodeType===8?n.parentNode.removeChild(o):n.removeChild(o)):In.removeChild(o.stateNode));break;case 18:In!==null&&(ki?(n=In,o=o.stateNode,n.nodeType===8?nf(n.parentNode,o):n.nodeType===1&&nf(n,o),io(n)):nf(In,o.stateNode));break;case 4:c=In,d=ki,In=o.stateNode.containerInfo,ki=!0,Zr(n,i,o),In=c,ki=d;break;case 0:case 11:case 14:case 15:if(!Hn&&(c=o.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){d=c=c.next;do{var m=d,T=m.destroy;m=m.tag,T!==void 0&&((m&2)!==0||(m&4)!==0)&&Hf(o,i,T),d=d.next}while(d!==c)}Zr(n,i,o);break;case 1:if(!Hn&&(ma(o,i),c=o.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=o.memoizedProps,c.state=o.memoizedState,c.componentWillUnmount()}catch(B){fn(o,i,B)}Zr(n,i,o);break;case 21:Zr(n,i,o);break;case 22:o.mode&1?(Hn=(c=Hn)||o.memoizedState!==null,Zr(n,i,o),Hn=c):Zr(n,i,o);break;default:Zr(n,i,o)}}function C0(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var o=n.stateNode;o===null&&(o=n.stateNode=new Wx),i.forEach(function(c){var d=ey.bind(null,n,c);o.has(c)||(o.add(c),c.then(d,d))})}}function Bi(n,i){var o=i.deletions;if(o!==null)for(var c=0;c<o.length;c++){var d=o[c];try{var m=n,T=i,B=T;e:for(;B!==null;){switch(B.tag){case 5:In=B.stateNode,ki=!1;break e;case 3:In=B.stateNode.containerInfo,ki=!0;break e;case 4:In=B.stateNode.containerInfo,ki=!0;break e}B=B.return}if(In===null)throw Error(t(160));R0(m,T,d),In=null,ki=!1;var q=d.alternate;q!==null&&(q.return=null),d.return=null}catch(xe){fn(d,i,xe)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)P0(i,n),i=i.sibling}function P0(n,i){var o=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Bi(i,n),er(n),c&4){try{bo(3,n,n.return),eu(3,n)}catch(at){fn(n,n.return,at)}try{bo(5,n,n.return)}catch(at){fn(n,n.return,at)}}break;case 1:Bi(i,n),er(n),c&512&&o!==null&&ma(o,o.return);break;case 5:if(Bi(i,n),er(n),c&512&&o!==null&&ma(o,o.return),n.flags&32){var d=n.stateNode;try{it(d,"")}catch(at){fn(n,n.return,at)}}if(c&4&&(d=n.stateNode,d!=null)){var m=n.memoizedProps,T=o!==null?o.memoizedProps:m,B=n.type,q=n.updateQueue;if(n.updateQueue=null,q!==null)try{B==="input"&&m.type==="radio"&&m.name!=null&&Rt(d,m),we(B,T);var xe=we(B,m);for(T=0;T<q.length;T+=2){var Ce=q[T],De=q[T+1];Ce==="style"?le(d,De):Ce==="dangerouslySetInnerHTML"?zt(d,De):Ce==="children"?it(d,De):P(d,Ce,De,xe)}switch(B){case"input":Kt(d,m);break;case"textarea":K(d,m);break;case"select":var Re=d._wrapperState.wasMultiple;d._wrapperState.wasMultiple=!!m.multiple;var Ke=m.value;Ke!=null?_t(d,!!m.multiple,Ke,!1):Re!==!!m.multiple&&(m.defaultValue!=null?_t(d,!!m.multiple,m.defaultValue,!0):_t(d,!!m.multiple,m.multiple?[]:"",!1))}d[mo]=m}catch(at){fn(n,n.return,at)}}break;case 6:if(Bi(i,n),er(n),c&4){if(n.stateNode===null)throw Error(t(162));d=n.stateNode,m=n.memoizedProps;try{d.nodeValue=m}catch(at){fn(n,n.return,at)}}break;case 3:if(Bi(i,n),er(n),c&4&&o!==null&&o.memoizedState.isDehydrated)try{io(i.containerInfo)}catch(at){fn(n,n.return,at)}break;case 4:Bi(i,n),er(n);break;case 13:Bi(i,n),er(n),d=n.child,d.flags&8192&&(m=d.memoizedState!==null,d.stateNode.isHidden=m,!m||d.alternate!==null&&d.alternate.memoizedState!==null||(Yf=Jt())),c&4&&C0(n);break;case 22:if(Ce=o!==null&&o.memoizedState!==null,n.mode&1?(Hn=(xe=Hn)||Ce,Bi(i,n),Hn=xe):Bi(i,n),er(n),c&8192){if(xe=n.memoizedState!==null,(n.stateNode.isHidden=xe)&&!Ce&&(n.mode&1)!==0)for(Je=n,Ce=n.child;Ce!==null;){for(De=Je=Ce;Je!==null;){switch(Re=Je,Ke=Re.child,Re.tag){case 0:case 11:case 14:case 15:bo(4,Re,Re.return);break;case 1:ma(Re,Re.return);var rt=Re.stateNode;if(typeof rt.componentWillUnmount=="function"){c=Re,o=Re.return;try{i=c,rt.props=i.memoizedProps,rt.state=i.memoizedState,rt.componentWillUnmount()}catch(at){fn(c,o,at)}}break;case 5:ma(Re,Re.return);break;case 22:if(Re.memoizedState!==null){D0(De);continue}}Ke!==null?(Ke.return=Re,Je=Ke):D0(De)}Ce=Ce.sibling}e:for(Ce=null,De=n;;){if(De.tag===5){if(Ce===null){Ce=De;try{d=De.stateNode,xe?(m=d.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none"):(B=De.stateNode,q=De.memoizedProps.style,T=q!=null&&q.hasOwnProperty("display")?q.display:null,B.style.display=b("display",T))}catch(at){fn(n,n.return,at)}}}else if(De.tag===6){if(Ce===null)try{De.stateNode.nodeValue=xe?"":De.memoizedProps}catch(at){fn(n,n.return,at)}}else if((De.tag!==22&&De.tag!==23||De.memoizedState===null||De===n)&&De.child!==null){De.child.return=De,De=De.child;continue}if(De===n)break e;for(;De.sibling===null;){if(De.return===null||De.return===n)break e;Ce===De&&(Ce=null),De=De.return}Ce===De&&(Ce=null),De.sibling.return=De.return,De=De.sibling}}break;case 19:Bi(i,n),er(n),c&4&&C0(n);break;case 21:break;default:Bi(i,n),er(n)}}function er(n){var i=n.flags;if(i&2){try{e:{for(var o=n.return;o!==null;){if(b0(o)){var c=o;break e}o=o.return}throw Error(t(160))}switch(c.tag){case 5:var d=c.stateNode;c.flags&32&&(it(d,""),c.flags&=-33);var m=A0(n);Wf(n,m,d);break;case 3:case 4:var T=c.stateNode.containerInfo,B=A0(n);Vf(n,B,T);break;default:throw Error(t(161))}}catch(q){fn(n,n.return,q)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function qx(n,i,o){Je=n,L0(n)}function L0(n,i,o){for(var c=(n.mode&1)!==0;Je!==null;){var d=Je,m=d.child;if(d.tag===22&&c){var T=d.memoizedState!==null||Jl;if(!T){var B=d.alternate,q=B!==null&&B.memoizedState!==null||Hn;B=Jl;var xe=Hn;if(Jl=T,(Hn=q)&&!xe)for(Je=d;Je!==null;)T=Je,q=T.child,T.tag===22&&T.memoizedState!==null?I0(d):q!==null?(q.return=T,Je=q):I0(d);for(;m!==null;)Je=m,L0(m),m=m.sibling;Je=d,Jl=B,Hn=xe}N0(n)}else(d.subtreeFlags&8772)!==0&&m!==null?(m.return=d,Je=m):N0(n)}}function N0(n){for(;Je!==null;){var i=Je;if((i.flags&8772)!==0){var o=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Hn||eu(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!Hn)if(o===null)c.componentDidMount();else{var d=i.elementType===i.type?o.memoizedProps:Fi(i.type,o.memoizedProps);c.componentDidUpdate(d,o.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var m=i.updateQueue;m!==null&&Dm(i,m,c);break;case 3:var T=i.updateQueue;if(T!==null){if(o=null,i.child!==null)switch(i.child.tag){case 5:o=i.child.stateNode;break;case 1:o=i.child.stateNode}Dm(i,T,o)}break;case 5:var B=i.stateNode;if(o===null&&i.flags&4){o=B;var q=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":q.autoFocus&&o.focus();break;case"img":q.src&&(o.src=q.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var xe=i.alternate;if(xe!==null){var Ce=xe.memoizedState;if(Ce!==null){var De=Ce.dehydrated;De!==null&&io(De)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Hn||i.flags&512&&Gf(i)}catch(Re){fn(i,i.return,Re)}}if(i===n){Je=null;break}if(o=i.sibling,o!==null){o.return=i.return,Je=o;break}Je=i.return}}function D0(n){for(;Je!==null;){var i=Je;if(i===n){Je=null;break}var o=i.sibling;if(o!==null){o.return=i.return,Je=o;break}Je=i.return}}function I0(n){for(;Je!==null;){var i=Je;try{switch(i.tag){case 0:case 11:case 15:var o=i.return;try{eu(4,i)}catch(q){fn(i,o,q)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var d=i.return;try{c.componentDidMount()}catch(q){fn(i,d,q)}}var m=i.return;try{Gf(i)}catch(q){fn(i,m,q)}break;case 5:var T=i.return;try{Gf(i)}catch(q){fn(i,T,q)}}}catch(q){fn(i,i.return,q)}if(i===n){Je=null;break}var B=i.sibling;if(B!==null){B.return=i.return,Je=B;break}Je=i.return}}var Yx=Math.ceil,tu=C.ReactCurrentDispatcher,Xf=C.ReactCurrentOwner,Ri=C.ReactCurrentBatchConfig,It=0,Cn=null,gn=null,Un=0,mi=0,ga=qr(0),Sn=0,Ao=null,Cs=0,nu=0,qf=0,Ro=null,ri=null,Yf=0,va=1/0,yr=null,iu=!1,$f=null,Qr=null,ru=!1,Jr=null,su=0,Co=0,jf=null,au=-1,ou=0;function $n(){return(It&6)!==0?Jt():au!==-1?au:au=Jt()}function es(n){return(n.mode&1)===0?1:(It&2)!==0&&Un!==0?Un&-Un:Px.transition!==null?(ou===0&&(ou=qt()),ou):(n=ot,n!==0||(n=window.event,n=n===void 0?16:Op(n.type)),n)}function zi(n,i,o,c){if(50<Co)throw Co=0,jf=null,Error(t(185));cn(n,o,c),((It&2)===0||n!==Cn)&&(n===Cn&&((It&2)===0&&(nu|=o),Sn===4&&ts(n,Un)),si(n,c),o===1&&It===0&&(i.mode&1)===0&&(va=Jt()+500,Ul&&$r()))}function si(n,i){var o=n.callbackNode;bt(n,i);var c=Mt(n,n===Cn?Un:0);if(c===0)o!==null&&Ss(o),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(o!=null&&Ss(o),i===1)n.tag===0?Cx(O0.bind(null,n)):Sm(O0.bind(null,n)),Tx(function(){(It&6)===0&&$r()}),o=null;else{switch(ji(c)){case 1:o=Ja;break;case 4:o=gl;break;case 16:o=Ks;break;case 536870912:o=R;break;default:o=Ks}o=W0(o,U0.bind(null,n))}n.callbackPriority=i,n.callbackNode=o}}function U0(n,i){if(au=-1,ou=0,(It&6)!==0)throw Error(t(327));var o=n.callbackNode;if(_a()&&n.callbackNode!==o)return null;var c=Mt(n,n===Cn?Un:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=lu(n,c);else{i=c;var d=It;It|=2;var m=k0();(Cn!==n||Un!==i)&&(yr=null,va=Jt()+500,Ls(n,i));do try{Kx();break}catch(B){F0(n,B)}while(!0);df(),tu.current=m,It=d,gn!==null?i=0:(Cn=null,Un=0,i=Sn)}if(i!==0){if(i===2&&(d=rn(n),d!==0&&(c=d,i=Kf(n,d))),i===1)throw o=Ao,Ls(n,0),ts(n,c),si(n,Jt()),o;if(i===6)ts(n,c);else{if(d=n.current.alternate,(c&30)===0&&!$x(d)&&(i=lu(n,c),i===2&&(m=rn(n),m!==0&&(c=m,i=Kf(n,m))),i===1))throw o=Ao,Ls(n,0),ts(n,c),si(n,Jt()),o;switch(n.finishedWork=d,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:Ns(n,ri,yr);break;case 3:if(ts(n,c),(c&130023424)===c&&(i=Yf+500-Jt(),10<i)){if(Mt(n,0)!==0)break;if(d=n.suspendedLanes,(d&c)!==c){$n(),n.pingedLanes|=n.suspendedLanes&d;break}n.timeoutHandle=tf(Ns.bind(null,n,ri,yr),i);break}Ns(n,ri,yr);break;case 4:if(ts(n,c),(c&4194240)===c)break;for(i=n.eventTimes,d=-1;0<c;){var T=31-ce(c);m=1<<T,T=i[T],T>d&&(d=T),c&=~m}if(c=d,c=Jt()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*Yx(c/1960))-c,10<c){n.timeoutHandle=tf(Ns.bind(null,n,ri,yr),c);break}Ns(n,ri,yr);break;case 5:Ns(n,ri,yr);break;default:throw Error(t(329))}}}return si(n,Jt()),n.callbackNode===o?U0.bind(null,n):null}function Kf(n,i){var o=Ro;return n.current.memoizedState.isDehydrated&&(Ls(n,i).flags|=256),n=lu(n,i),n!==2&&(i=ri,ri=o,i!==null&&Zf(i)),n}function Zf(n){ri===null?ri=n:ri.push.apply(ri,n)}function $x(n){for(var i=n;;){if(i.flags&16384){var o=i.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var c=0;c<o.length;c++){var d=o[c],m=d.getSnapshot;d=d.value;try{if(!Ui(m(),d))return!1}catch{return!1}}}if(o=i.child,i.subtreeFlags&16384&&o!==null)o.return=i,i=o;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function ts(n,i){for(i&=~qf,i&=~nu,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var o=31-ce(i),c=1<<o;n[o]=-1,i&=~c}}function O0(n){if((It&6)!==0)throw Error(t(327));_a();var i=Mt(n,0);if((i&1)===0)return si(n,Jt()),null;var o=lu(n,i);if(n.tag!==0&&o===2){var c=rn(n);c!==0&&(i=c,o=Kf(n,c))}if(o===1)throw o=Ao,Ls(n,0),ts(n,i),si(n,Jt()),o;if(o===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Ns(n,ri,yr),si(n,Jt()),null}function Qf(n,i){var o=It;It|=1;try{return n(i)}finally{It=o,It===0&&(va=Jt()+500,Ul&&$r())}}function Ps(n){Jr!==null&&Jr.tag===0&&(It&6)===0&&_a();var i=It;It|=1;var o=Ri.transition,c=ot;try{if(Ri.transition=null,ot=1,n)return n()}finally{ot=c,Ri.transition=o,It=i,(It&6)===0&&$r()}}function Jf(){mi=ga.current,nn(ga)}function Ls(n,i){n.finishedWork=null,n.finishedLanes=0;var o=n.timeoutHandle;if(o!==-1&&(n.timeoutHandle=-1,wx(o)),gn!==null)for(o=gn.return;o!==null;){var c=o;switch(lf(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&Dl();break;case 3:da(),nn(ti),nn(kn),Sf();break;case 5:xf(c);break;case 4:da();break;case 13:nn(an);break;case 19:nn(an);break;case 10:pf(c.type._context);break;case 22:case 23:Jf()}o=o.return}if(Cn=n,gn=n=ns(n.current,null),Un=mi=i,Sn=0,Ao=null,qf=nu=Cs=0,ri=Ro=null,bs!==null){for(i=0;i<bs.length;i++)if(o=bs[i],c=o.interleaved,c!==null){o.interleaved=null;var d=c.next,m=o.pending;if(m!==null){var T=m.next;m.next=d,c.next=T}o.pending=c}bs=null}return n}function F0(n,i){do{var o=gn;try{if(df(),Xl.current=jl,ql){for(var c=on.memoizedState;c!==null;){var d=c.queue;d!==null&&(d.pending=null),c=c.next}ql=!1}if(Rs=0,Rn=yn=on=null,So=!1,Mo=0,Xf.current=null,o===null||o.return===null){Sn=1,Ao=i,gn=null;break}e:{var m=n,T=o.return,B=o,q=i;if(i=Un,B.flags|=32768,q!==null&&typeof q=="object"&&typeof q.then=="function"){var xe=q,Ce=B,De=Ce.tag;if((Ce.mode&1)===0&&(De===0||De===11||De===15)){var Re=Ce.alternate;Re?(Ce.updateQueue=Re.updateQueue,Ce.memoizedState=Re.memoizedState,Ce.lanes=Re.lanes):(Ce.updateQueue=null,Ce.memoizedState=null)}var Ke=l0(T);if(Ke!==null){Ke.flags&=-257,u0(Ke,T,B,m,i),Ke.mode&1&&o0(m,xe,i),i=Ke,q=xe;var rt=i.updateQueue;if(rt===null){var at=new Set;at.add(q),i.updateQueue=at}else rt.add(q);break e}else{if((i&1)===0){o0(m,xe,i),eh();break e}q=Error(t(426))}}else if(sn&&B.mode&1){var dn=l0(T);if(dn!==null){(dn.flags&65536)===0&&(dn.flags|=256),u0(dn,T,B,m,i),ff(pa(q,B));break e}}m=q=pa(q,B),Sn!==4&&(Sn=2),Ro===null?Ro=[m]:Ro.push(m),m=T;do{switch(m.tag){case 3:m.flags|=65536,i&=-i,m.lanes|=i;var de=s0(m,q,i);Nm(m,de);break e;case 1:B=q;var J=m.type,me=m.stateNode;if((m.flags&128)===0&&(typeof J.getDerivedStateFromError=="function"||me!==null&&typeof me.componentDidCatch=="function"&&(Qr===null||!Qr.has(me)))){m.flags|=65536,i&=-i,m.lanes|=i;var Ge=a0(m,B,i);Nm(m,Ge);break e}}m=m.return}while(m!==null)}z0(o)}catch(lt){i=lt,gn===o&&o!==null&&(gn=o=o.return);continue}break}while(!0)}function k0(){var n=tu.current;return tu.current=jl,n===null?jl:n}function eh(){(Sn===0||Sn===3||Sn===2)&&(Sn=4),Cn===null||(Cs&268435455)===0&&(nu&268435455)===0||ts(Cn,Un)}function lu(n,i){var o=It;It|=2;var c=k0();(Cn!==n||Un!==i)&&(yr=null,Ls(n,i));do try{jx();break}catch(d){F0(n,d)}while(!0);if(df(),It=o,tu.current=c,gn!==null)throw Error(t(261));return Cn=null,Un=0,Sn}function jx(){for(;gn!==null;)B0(gn)}function Kx(){for(;gn!==null&&!$i();)B0(gn)}function B0(n){var i=V0(n.alternate,n,mi);n.memoizedProps=n.pendingProps,i===null?z0(n):gn=i,Xf.current=null}function z0(n){var i=n;do{var o=i.alternate;if(n=i.return,(i.flags&32768)===0){if(o=Gx(o,i,mi),o!==null){gn=o;return}}else{if(o=Vx(o,i),o!==null){o.flags&=32767,gn=o;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Sn=6,gn=null;return}}if(i=i.sibling,i!==null){gn=i;return}gn=i=n}while(i!==null);Sn===0&&(Sn=5)}function Ns(n,i,o){var c=ot,d=Ri.transition;try{Ri.transition=null,ot=1,Zx(n,i,o,c)}finally{Ri.transition=d,ot=c}return null}function Zx(n,i,o,c){do _a();while(Jr!==null);if((It&6)!==0)throw Error(t(327));o=n.finishedWork;var d=n.finishedLanes;if(o===null)return null;if(n.finishedWork=null,n.finishedLanes=0,o===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var m=o.lanes|o.childLanes;if(nt(n,m),n===Cn&&(gn=Cn=null,Un=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||ru||(ru=!0,W0(Ks,function(){return _a(),null})),m=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||m){m=Ri.transition,Ri.transition=null;var T=ot;ot=1;var B=It;It|=4,Xf.current=null,Xx(n,o),P0(o,n),vx(Jc),xl=!!Qc,Jc=Qc=null,n.current=o,qx(o),js(),It=B,ot=T,Ri.transition=m}else n.current=o;if(ru&&(ru=!1,Jr=n,su=d),m=n.pendingLanes,m===0&&(Qr=null),he(o.stateNode),si(n,Jt()),i!==null)for(c=n.onRecoverableError,o=0;o<i.length;o++)d=i[o],c(d.value,{componentStack:d.stack,digest:d.digest});if(iu)throw iu=!1,n=$f,$f=null,n;return(su&1)!==0&&n.tag!==0&&_a(),m=n.pendingLanes,(m&1)!==0?n===jf?Co++:(Co=0,jf=n):Co=0,$r(),null}function _a(){if(Jr!==null){var n=ji(su),i=Ri.transition,o=ot;try{if(Ri.transition=null,ot=16>n?16:n,Jr===null)var c=!1;else{if(n=Jr,Jr=null,su=0,(It&6)!==0)throw Error(t(331));var d=It;for(It|=4,Je=n.current;Je!==null;){var m=Je,T=m.child;if((Je.flags&16)!==0){var B=m.deletions;if(B!==null){for(var q=0;q<B.length;q++){var xe=B[q];for(Je=xe;Je!==null;){var Ce=Je;switch(Ce.tag){case 0:case 11:case 15:bo(8,Ce,m)}var De=Ce.child;if(De!==null)De.return=Ce,Je=De;else for(;Je!==null;){Ce=Je;var Re=Ce.sibling,Ke=Ce.return;if(T0(Ce),Ce===xe){Je=null;break}if(Re!==null){Re.return=Ke,Je=Re;break}Je=Ke}}}var rt=m.alternate;if(rt!==null){var at=rt.child;if(at!==null){rt.child=null;do{var dn=at.sibling;at.sibling=null,at=dn}while(at!==null)}}Je=m}}if((m.subtreeFlags&2064)!==0&&T!==null)T.return=m,Je=T;else e:for(;Je!==null;){if(m=Je,(m.flags&2048)!==0)switch(m.tag){case 0:case 11:case 15:bo(9,m,m.return)}var de=m.sibling;if(de!==null){de.return=m.return,Je=de;break e}Je=m.return}}var J=n.current;for(Je=J;Je!==null;){T=Je;var me=T.child;if((T.subtreeFlags&2064)!==0&&me!==null)me.return=T,Je=me;else e:for(T=J;Je!==null;){if(B=Je,(B.flags&2048)!==0)try{switch(B.tag){case 0:case 11:case 15:eu(9,B)}}catch(lt){fn(B,B.return,lt)}if(B===T){Je=null;break e}var Ge=B.sibling;if(Ge!==null){Ge.return=B.return,Je=Ge;break e}Je=B.return}}if(It=d,$r(),pe&&typeof pe.onPostCommitFiberRoot=="function")try{pe.onPostCommitFiberRoot(W,n)}catch{}c=!0}return c}finally{ot=o,Ri.transition=i}}return!1}function H0(n,i,o){i=pa(o,i),i=s0(n,i,1),n=Kr(n,i,1),i=$n(),n!==null&&(cn(n,1,i),si(n,i))}function fn(n,i,o){if(n.tag===3)H0(n,n,o);else for(;i!==null;){if(i.tag===3){H0(i,n,o);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Qr===null||!Qr.has(c))){n=pa(o,n),n=a0(i,n,1),i=Kr(i,n,1),n=$n(),i!==null&&(cn(i,1,n),si(i,n));break}}i=i.return}}function Qx(n,i,o){var c=n.pingCache;c!==null&&c.delete(i),i=$n(),n.pingedLanes|=n.suspendedLanes&o,Cn===n&&(Un&o)===o&&(Sn===4||Sn===3&&(Un&130023424)===Un&&500>Jt()-Yf?Ls(n,0):qf|=o),si(n,i)}function G0(n,i){i===0&&((n.mode&1)===0?i=1:(i=et,et<<=1,(et&130023424)===0&&(et=4194304)));var o=$n();n=vr(n,i),n!==null&&(cn(n,i,o),si(n,o))}function Jx(n){var i=n.memoizedState,o=0;i!==null&&(o=i.retryLane),G0(n,o)}function ey(n,i){var o=0;switch(n.tag){case 13:var c=n.stateNode,d=n.memoizedState;d!==null&&(o=d.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),G0(n,o)}var V0;V0=function(n,i,o){if(n!==null)if(n.memoizedProps!==i.pendingProps||ti.current)ii=!0;else{if((n.lanes&o)===0&&(i.flags&128)===0)return ii=!1,Hx(n,i,o);ii=(n.flags&131072)!==0}else ii=!1,sn&&(i.flags&1048576)!==0&&Mm(i,Fl,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;Ql(n,i),n=i.pendingProps;var d=aa(i,kn.current);ha(i,o),d=wf(null,i,c,n,d,o);var m=Tf();return i.flags|=1,typeof d=="object"&&d!==null&&typeof d.render=="function"&&d.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,ni(c)?(m=!0,Il(i)):m=!1,i.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,vf(i),d.updater=Kl,i.stateNode=d,d._reactInternals=i,Lf(i,c,n,o),i=Uf(null,i,c,!0,m,o)):(i.tag=0,sn&&m&&of(i),Yn(null,i,d,o),i=i.child),i;case 16:c=i.elementType;e:{switch(Ql(n,i),n=i.pendingProps,d=c._init,c=d(c._payload),i.type=c,d=i.tag=ny(c),n=Fi(c,n),d){case 0:i=If(null,i,c,n,o);break e;case 1:i=m0(null,i,c,n,o);break e;case 11:i=c0(null,i,c,n,o);break e;case 14:i=f0(null,i,c,Fi(c.type,n),o);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:Fi(c,d),If(n,i,c,d,o);case 1:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:Fi(c,d),m0(n,i,c,d,o);case 3:e:{if(g0(i),n===null)throw Error(t(387));c=i.pendingProps,m=i.memoizedState,d=m.element,Lm(n,i),Vl(i,c,null,o);var T=i.memoizedState;if(c=T.element,m.isDehydrated)if(m={element:c,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},i.updateQueue.baseState=m,i.memoizedState=m,i.flags&256){d=pa(Error(t(423)),i),i=v0(n,i,c,o,d);break e}else if(c!==d){d=pa(Error(t(424)),i),i=v0(n,i,c,o,d);break e}else for(pi=Xr(i.stateNode.containerInfo.firstChild),di=i,sn=!0,Oi=null,o=Cm(i,null,c,o),i.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(ua(),c===d){i=xr(n,i,o);break e}Yn(n,i,c,o)}i=i.child}return i;case 5:return Im(i),n===null&&cf(i),c=i.type,d=i.pendingProps,m=n!==null?n.memoizedProps:null,T=d.children,ef(c,d)?T=null:m!==null&&ef(c,m)&&(i.flags|=32),p0(n,i),Yn(n,i,T,o),i.child;case 6:return n===null&&cf(i),null;case 13:return _0(n,i,o);case 4:return _f(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=ca(i,null,c,o):Yn(n,i,c,o),i.child;case 11:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:Fi(c,d),c0(n,i,c,d,o);case 7:return Yn(n,i,i.pendingProps,o),i.child;case 8:return Yn(n,i,i.pendingProps.children,o),i.child;case 12:return Yn(n,i,i.pendingProps.children,o),i.child;case 10:e:{if(c=i.type._context,d=i.pendingProps,m=i.memoizedProps,T=d.value,en(zl,c._currentValue),c._currentValue=T,m!==null)if(Ui(m.value,T)){if(m.children===d.children&&!ti.current){i=xr(n,i,o);break e}}else for(m=i.child,m!==null&&(m.return=i);m!==null;){var B=m.dependencies;if(B!==null){T=m.child;for(var q=B.firstContext;q!==null;){if(q.context===c){if(m.tag===1){q=_r(-1,o&-o),q.tag=2;var xe=m.updateQueue;if(xe!==null){xe=xe.shared;var Ce=xe.pending;Ce===null?q.next=q:(q.next=Ce.next,Ce.next=q),xe.pending=q}}m.lanes|=o,q=m.alternate,q!==null&&(q.lanes|=o),mf(m.return,o,i),B.lanes|=o;break}q=q.next}}else if(m.tag===10)T=m.type===i.type?null:m.child;else if(m.tag===18){if(T=m.return,T===null)throw Error(t(341));T.lanes|=o,B=T.alternate,B!==null&&(B.lanes|=o),mf(T,o,i),T=m.sibling}else T=m.child;if(T!==null)T.return=m;else for(T=m;T!==null;){if(T===i){T=null;break}if(m=T.sibling,m!==null){m.return=T.return,T=m;break}T=T.return}m=T}Yn(n,i,d.children,o),i=i.child}return i;case 9:return d=i.type,c=i.pendingProps.children,ha(i,o),d=bi(d),c=c(d),i.flags|=1,Yn(n,i,c,o),i.child;case 14:return c=i.type,d=Fi(c,i.pendingProps),d=Fi(c.type,d),f0(n,i,c,d,o);case 15:return h0(n,i,i.type,i.pendingProps,o);case 17:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:Fi(c,d),Ql(n,i),i.tag=1,ni(c)?(n=!0,Il(i)):n=!1,ha(i,o),i0(i,c,d),Lf(i,c,d,o),Uf(null,i,c,!0,n,o);case 19:return y0(n,i,o);case 22:return d0(n,i,o)}throw Error(t(156,i.tag))};function W0(n,i){return hr(n,i)}function ty(n,i,o,c){this.tag=n,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ci(n,i,o,c){return new ty(n,i,o,c)}function th(n){return n=n.prototype,!(!n||!n.isReactComponent)}function ny(n){if(typeof n=="function")return th(n)?1:0;if(n!=null){if(n=n.$$typeof,n===re)return 11;if(n===ne)return 14}return 2}function ns(n,i){var o=n.alternate;return o===null?(o=Ci(n.tag,i,n.key,n.mode),o.elementType=n.elementType,o.type=n.type,o.stateNode=n.stateNode,o.alternate=n,n.alternate=o):(o.pendingProps=i,o.type=n.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=n.flags&14680064,o.childLanes=n.childLanes,o.lanes=n.lanes,o.child=n.child,o.memoizedProps=n.memoizedProps,o.memoizedState=n.memoizedState,o.updateQueue=n.updateQueue,i=n.dependencies,o.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},o.sibling=n.sibling,o.index=n.index,o.ref=n.ref,o}function uu(n,i,o,c,d,m){var T=2;if(c=n,typeof n=="function")th(n)&&(T=1);else if(typeof n=="string")T=5;else e:switch(n){case E:return Ds(o.children,d,m,i);case L:T=8,d|=8;break;case Y:return n=Ci(12,o,i,d|2),n.elementType=Y,n.lanes=m,n;case ue:return n=Ci(13,o,i,d),n.elementType=ue,n.lanes=m,n;case O:return n=Ci(19,o,i,d),n.elementType=O,n.lanes=m,n;case Z:return cu(o,d,m,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case H:T=10;break e;case j:T=9;break e;case re:T=11;break e;case ne:T=14;break e;case fe:T=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=Ci(T,o,i,d),i.elementType=n,i.type=c,i.lanes=m,i}function Ds(n,i,o,c){return n=Ci(7,n,c,i),n.lanes=o,n}function cu(n,i,o,c){return n=Ci(22,n,c,i),n.elementType=Z,n.lanes=o,n.stateNode={isHidden:!1},n}function nh(n,i,o){return n=Ci(6,n,null,i),n.lanes=o,n}function ih(n,i,o){return i=Ci(4,n.children!==null?n.children:[],n.key,i),i.lanes=o,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function iy(n,i,o,c,d){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ht(0),this.expirationTimes=Ht(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ht(0),this.identifierPrefix=c,this.onRecoverableError=d,this.mutableSourceEagerHydrationData=null}function rh(n,i,o,c,d,m,T,B,q){return n=new iy(n,i,o,B,q),i===1?(i=1,m===!0&&(i|=8)):i=0,m=Ci(3,null,null,i),n.current=m,m.stateNode=n,m.memoizedState={element:c,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},vf(m),n}function ry(n,i,o){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:D,key:c==null?null:""+c,children:n,containerInfo:i,implementation:o}}function X0(n){if(!n)return Yr;n=n._reactInternals;e:{if(qn(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(ni(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var o=n.type;if(ni(o))return xm(n,o,i)}return i}function q0(n,i,o,c,d,m,T,B,q){return n=rh(o,c,!0,n,d,m,T,B,q),n.context=X0(null),o=n.current,c=$n(),d=es(o),m=_r(c,d),m.callback=i??null,Kr(o,m,d),n.current.lanes=d,cn(n,d,c),si(n,c),n}function fu(n,i,o,c){var d=i.current,m=$n(),T=es(d);return o=X0(o),i.context===null?i.context=o:i.pendingContext=o,i=_r(m,T),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=Kr(d,i,T),n!==null&&(zi(n,d,T,m),Gl(n,d,T)),T}function hu(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Y0(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var o=n.retryLane;n.retryLane=o!==0&&o<i?o:i}}function sh(n,i){Y0(n,i),(n=n.alternate)&&Y0(n,i)}function sy(){return null}var $0=typeof reportError=="function"?reportError:function(n){console.error(n)};function ah(n){this._internalRoot=n}du.prototype.render=ah.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));fu(n,i,null,null)},du.prototype.unmount=ah.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Ps(function(){fu(null,n,null,null)}),i[dr]=null}};function du(n){this._internalRoot=n}du.prototype.unstable_scheduleHydration=function(n){if(n){var i=Ki();n={blockedOn:null,target:n,priority:i};for(var o=0;o<Gr.length&&i!==0&&i<Gr[o].priority;o++);Gr.splice(o,0,n),o===0&&Ip(n)}};function oh(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function pu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function j0(){}function ay(n,i,o,c,d){if(d){if(typeof c=="function"){var m=c;c=function(){var xe=hu(T);m.call(xe)}}var T=q0(i,c,n,0,null,!1,!1,"",j0);return n._reactRootContainer=T,n[dr]=T.current,ho(n.nodeType===8?n.parentNode:n),Ps(),T}for(;d=n.lastChild;)n.removeChild(d);if(typeof c=="function"){var B=c;c=function(){var xe=hu(q);B.call(xe)}}var q=rh(n,0,!1,null,null,!1,!1,"",j0);return n._reactRootContainer=q,n[dr]=q.current,ho(n.nodeType===8?n.parentNode:n),Ps(function(){fu(i,q,o,c)}),q}function mu(n,i,o,c,d){var m=o._reactRootContainer;if(m){var T=m;if(typeof d=="function"){var B=d;d=function(){var q=hu(T);B.call(q)}}fu(i,T,n,d)}else T=ay(o,i,n,d,c);return hu(T)}xn=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var o=pt(i.pendingLanes);o!==0&&(_n(i,o|1),si(i,Jt()),(It&6)===0&&(va=Jt()+500,$r()))}break;case 13:Ps(function(){var c=vr(n,1);if(c!==null){var d=$n();zi(c,n,1,d)}}),sh(n,1)}},zr=function(n){if(n.tag===13){var i=vr(n,134217728);if(i!==null){var o=$n();zi(i,n,134217728,o)}sh(n,134217728)}},Ii=function(n){if(n.tag===13){var i=es(n),o=vr(n,i);if(o!==null){var c=$n();zi(o,n,i,c)}sh(n,i)}},Ki=function(){return ot},Nt=function(n,i){var o=ot;try{return ot=n,i()}finally{ot=o}},Me=function(n,i,o){switch(i){case"input":if(Kt(n,o),i=o.name,o.type==="radio"&&i!=null){for(o=n;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<o.length;i++){var c=o[i];if(c!==n&&c.form===n.form){var d=Nl(c);if(!d)throw Error(t(90));dt(c),Kt(c,d)}}}break;case"textarea":K(n,o);break;case"select":i=o.value,i!=null&&_t(n,!!o.multiple,i,!1)}},Ue=Qf,He=Ps;var oy={usingClientEntryPoint:!1,Events:[go,ra,Nl,ye,Be,Qf]},Po={findFiberByHostInstance:Ms,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},ly={bundleType:Po.bundleType,version:Po.version,rendererPackageName:Po.rendererPackageName,rendererConfig:Po.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:C.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Br(n),n===null?null:n.stateNode},findFiberByHostInstance:Po.findFiberByHostInstance||sy,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var gu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!gu.isDisabled&&gu.supportsFiber)try{W=gu.inject(ly),pe=gu}catch{}}return ai.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=oy,ai.createPortal=function(n,i){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!oh(i))throw Error(t(200));return ry(n,i,null,o)},ai.createRoot=function(n,i){if(!oh(n))throw Error(t(299));var o=!1,c="",d=$0;return i!=null&&(i.unstable_strictMode===!0&&(o=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(d=i.onRecoverableError)),i=rh(n,1,!1,null,null,o,!1,c,d),n[dr]=i.current,ho(n.nodeType===8?n.parentNode:n),new ah(i)},ai.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=Br(i),n=n===null?null:n.stateNode,n},ai.flushSync=function(n){return Ps(n)},ai.hydrate=function(n,i,o){if(!pu(i))throw Error(t(200));return mu(null,n,i,!0,o)},ai.hydrateRoot=function(n,i,o){if(!oh(n))throw Error(t(405));var c=o!=null&&o.hydratedSources||null,d=!1,m="",T=$0;if(o!=null&&(o.unstable_strictMode===!0&&(d=!0),o.identifierPrefix!==void 0&&(m=o.identifierPrefix),o.onRecoverableError!==void 0&&(T=o.onRecoverableError)),i=q0(i,null,n,1,o??null,d,!1,m,T),n[dr]=i.current,ho(n),c)for(n=0;n<c.length;n++)o=c[n],d=o._getVersion,d=d(o._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[o,d]:i.mutableSourceEagerHydrationData.push(o,d);return new du(i)},ai.render=function(n,i,o){if(!pu(i))throw Error(t(200));return mu(null,n,i,!1,o)},ai.unmountComponentAtNode=function(n){if(!pu(n))throw Error(t(40));return n._reactRootContainer?(Ps(function(){mu(null,null,n,!1,function(){n._reactRootContainer=null,n[dr]=null})}),!0):!1},ai.unstable_batchedUpdates=Qf,ai.unstable_renderSubtreeIntoContainer=function(n,i,o,c){if(!pu(o))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return mu(n,i,o,!1,c)},ai.version="18.3.1-next-f1338f8080-20240426",ai}var ig;function gy(){if(ig)return ch.exports;ig=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),ch.exports=my(),ch.exports}var rg;function vy(){if(rg)return vu;rg=1;var s=gy();return vu.createRoot=s.createRoot,vu.hydrateRoot=s.hydrateRoot,vu}var _y=vy(),st=ep();let Zo=null;const id=new Set,sg=()=>id.forEach(s=>s());function Cv(){return st.useSyncExternalStore(s=>(id.add(s),()=>{id.delete(s)}),()=>Zo)}function xy(s,e){const t=st.useRef(e);t.current=e,st.useEffect(()=>{if(!s)return;const r=()=>t.current();return Zo=r,sg(),()=>{Zo===r&&(Zo=null,sg())}},[s])}const yy=()=>window.__btbMode!=="live",Sy=()=>Zo;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const tp="187",Ga={ROTATE:0,DOLLY:1,PAN:2},Ha={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},My=0,ag=1,Ey=2,Qo=1,wy=2,qo=3,Vs=0,Jn=1,lr=2,Gs=0,Jo=1,Va=2,og=3,lg=4,Ty=5,ka=100,by=101,Ay=102,Ry=103,Cy=104,Py=200,Ly=201,Ny=202,Dy=203,Pv=204,Lv=205,Iy=206,Uy=207,Oy=208,Fy=209,ky=210,By=211,zy=212,Hy=213,Gy=214,rd=0,sd=1,ad=2,rl=3,od=4,ld=5,ud=6,cd=7,np=0,Vy=1,Wy=2,Pr=0,ip=1,rp=2,sp=3,Ac=4,ap=5,op=6,lp=7,Nv=300,qa=301,sl=302,dh=303,ph=304,dc=1e3,Cr=1001,fd=1002,On=1003,Xy=1004,_u=1005,ui=1006,mh=1007,ds=1008,yi=1009,Dv=1010,Iv=1011,al=1012,up=1013,fr=1014,Xi=1015,ci=1016,cp=1017,fp=1018,Ya=1020,Uv=35902,Ov=35899,Fv=1021,kv=1022,ur=1023,vs=1026,ps=1027,hp=1028,dp=1029,Ws=1030,pp=1031,mp=1033,rc=33776,sc=33777,ac=33778,oc=33779,hd=35840,dd=35841,pd=35842,md=35843,gd=36196,vd=37492,_d=37496,xd=37488,yd=37489,pc=37490,Sd=37491,Md=37808,Ed=37809,wd=37810,Td=37811,bd=37812,Ad=37813,Rd=37814,Cd=37815,Pd=37816,Ld=37817,Nd=37818,Dd=37819,Id=37820,Ud=37821,Od=36492,Fd=36494,kd=36495,Bd=36283,zd=36284,mc=36285,Hd=36286,qy=3200,gc=0,Yy=1,fs="",li="srgb",vc="srgb-linear",_c="linear",Vt="srgb",gh=7680,$y=519,jy=512,Ky=513,Zy=514,Bv=515,Qy=516,Jy=517,zv=518,Hv=519,Gv=35044,ug="300 es",qi=2e3,ol=2001;function eS(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function xc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function tS(){const s=xc("canvas");return s.style.display="block",s}const cg={};function yc(...s){const e="THREE."+s.shift();console.log(e,...s)}function Vv(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function gt(...s){s=Vv(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function kt(...s){s=Vv(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Wa(...s){const e=s.join(" ");e in cg||(cg[e]=!0,gt(...s))}function nS(s,e,t){return new Promise(function(r,a){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:a();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}const iS={[rd]:rd,[ad]:ud,[od]:od,[rl]:ld,[sd]:sd,[ud]:ad,[cd]:cd,[ld]:rl};class xs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const a=r[e];if(a!==void 0){const l=a.indexOf(t);l!==-1&&a.splice(l,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const a=r.slice(0);for(let l=0,u=a.length;l<u;l++)a[l].call(this,e);e.target=null}}}const Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],el=Math.PI/180,Sc=180/Math.PI;function qs(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Gn[s&255]+Gn[s>>8&255]+Gn[s>>16&255]+Gn[s>>24&255]+"-"+Gn[e&255]+Gn[e>>8&255]+"-"+Gn[e>>16&15|64]+Gn[e>>24&255]+"-"+Gn[t&63|128]+Gn[t>>8&255]+"-"+Gn[t>>16&255]+Gn[t>>24&255]+Gn[r&255]+Gn[r>>8&255]+Gn[r>>16&255]+Gn[r>>24&255]).toLowerCase()}function wt(s,e,t){return Math.max(e,Math.min(t,s))}function rS(s,e){return(s%e+e)%e}function vh(s,e,t){return(1-t)*s+t*e}function sS(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Rc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wv(s,e){if(e.constructor===Float32Array)return s;const t=Rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Xv(s,e){if(e.constructor===Float32Array)return s;const t=Rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const aS={DEG2RAD:el},Cp=class Cp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6],this.y=a[1]*t+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(wt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(wt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),a=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*a+e.x,this.y=l*a+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Cp.prototype.isVector2=!0;let Ve=Cp;class _s{constructor(e=0,t=0,r=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=a}static slerpFlat(e,t,r,a,l,u,f){let h=r[a+0],p=r[a+1],v=r[a+2],x=r[a+3],g=l[u+0],y=l[u+1],M=l[u+2],w=l[u+3];if(x!==w||h!==g||p!==y||v!==M){let S=h*g+p*y+v*M+x*w;S<0&&(g=-g,y=-y,M=-M,w=-w,S=-S);let _=1-f;if(S<.9995){const A=Math.acos(S),P=Math.sin(A);_=Math.sin(_*A)/P,f=Math.sin(f*A)/P,h=h*_+g*f,p=p*_+y*f,v=v*_+M*f,x=x*_+w*f}else{h=h*_+g*f,p=p*_+y*f,v=v*_+M*f,x=x*_+w*f;const A=1/Math.sqrt(h*h+p*p+v*v+x*x);h*=A,p*=A,v*=A,x*=A}}e[t]=h,e[t+1]=p,e[t+2]=v,e[t+3]=x}static multiplyQuaternionsFlat(e,t,r,a,l,u){const f=r[a],h=r[a+1],p=r[a+2],v=r[a+3],x=l[u],g=l[u+1],y=l[u+2],M=l[u+3];return e[t]=f*M+v*x+h*y-p*g,e[t+1]=h*M+v*g+p*x-f*y,e[t+2]=p*M+v*y+f*g-h*x,e[t+3]=v*M-f*x-h*g-p*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,a){return this._x=e,this._y=t,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,a=e._y,l=e._z,u=e._order,f=Math.cos,h=Math.sin,p=f(r/2),v=f(a/2),x=f(l/2),g=h(r/2),y=h(a/2),M=h(l/2);switch(u){case"XYZ":this._x=g*v*x+p*y*M,this._y=p*y*x-g*v*M,this._z=p*v*M+g*y*x,this._w=p*v*x-g*y*M;break;case"YXZ":this._x=g*v*x+p*y*M,this._y=p*y*x-g*v*M,this._z=p*v*M-g*y*x,this._w=p*v*x+g*y*M;break;case"ZXY":this._x=g*v*x-p*y*M,this._y=p*y*x+g*v*M,this._z=p*v*M+g*y*x,this._w=p*v*x-g*y*M;break;case"ZYX":this._x=g*v*x-p*y*M,this._y=p*y*x+g*v*M,this._z=p*v*M-g*y*x,this._w=p*v*x+g*y*M;break;case"YZX":this._x=g*v*x+p*y*M,this._y=p*y*x+g*v*M,this._z=p*v*M-g*y*x,this._w=p*v*x-g*y*M;break;case"XZY":this._x=g*v*x-p*y*M,this._y=p*y*x-g*v*M,this._z=p*v*M+g*y*x,this._w=p*v*x+g*y*M;break;default:gt("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,a=Math.sin(r);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],a=t[4],l=t[8],u=t[1],f=t[5],h=t[9],p=t[2],v=t[6],x=t[10],g=r+f+x;if(g>0){const y=.5/Math.sqrt(g+1);this._w=.25/y,this._x=(v-h)*y,this._y=(l-p)*y,this._z=(u-a)*y}else if(r>f&&r>x){const y=2*Math.sqrt(1+r-f-x);this._w=(v-h)/y,this._x=.25*y,this._y=(a+u)/y,this._z=(l+p)/y}else if(f>x){const y=2*Math.sqrt(1+f-r-x);this._w=(l-p)/y,this._x=(a+u)/y,this._y=.25*y,this._z=(h+v)/y}else{const y=2*Math.sqrt(1+x-r-f);this._w=(u-a)/y,this._x=(l+p)/y,this._y=(h+v)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const a=Math.min(1,t/r);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,a=e._y,l=e._z,u=e._w,f=t._x,h=t._y,p=t._z,v=t._w;return this._x=r*v+u*f+a*p-l*h,this._y=a*v+u*h+l*f-r*p,this._z=l*v+u*p+r*h-a*f,this._w=u*v-r*f-a*h-l*p,this._onChangeCallback(),this}slerp(e,t){let r=e._x,a=e._y,l=e._z,u=e._w,f=this.dot(e);f<0&&(r=-r,a=-a,l=-l,u=-u,f=-f);let h=1-t;if(f<.9995){const p=Math.acos(f),v=Math.sin(p);h=Math.sin(h*p)/v,t=Math.sin(t*p)/v,this._x=this._x*h+r*t,this._y=this._y*h+a*t,this._z=this._z*h+l*t,this._w=this._w*h+u*t,this._onChangeCallback()}else this._x=this._x*h+r*t,this._y=this._y*h+a*t,this._z=this._z*h+l*t,this._w=this._w*h+u*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(a*Math.sin(e),a*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Pp=class Pp{constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*a,this.y=l[1]*t+l[4]*r+l[7]*a,this.z=l[2]*t+l[5]*r+l[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*a+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*a+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*a+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*a+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,a=this.z,l=e.x,u=e.y,f=e.z,h=e.w,p=2*(u*a-f*r),v=2*(f*t-l*a),x=2*(l*r-u*t);return this.x=t+h*p+u*x-f*v,this.y=r+h*v+f*p-l*x,this.z=a+h*x+l*v-u*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*a,this.y=l[1]*t+l[5]*r+l[9]*a,this.z=l[2]*t+l[6]*r+l[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(wt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,a=e.y,l=e.z,u=t.x,f=t.y,h=t.z;return this.x=a*h-l*f,this.y=l*u-r*h,this.z=r*f-a*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return _h.copy(this).projectOnVector(e),this.sub(_h)}reflect(e){return this.sub(_h.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(wt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return t*t+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const a=Math.sin(t)*e;return this.x=a*Math.sin(r),this.y=Math.cos(t)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Pp.prototype.isVector3=!0;let V=Pp;const _h=new V,fg=new _s,Lp=class Lp{constructor(e,t,r,a,l,u,f,h,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,u,f,h,p)}set(e,t,r,a,l,u,f,h,p){const v=this.elements;return v[0]=e,v[1]=a,v[2]=f,v[3]=t,v[4]=l,v[5]=h,v[6]=r,v[7]=u,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,u=r[0],f=r[3],h=r[6],p=r[1],v=r[4],x=r[7],g=r[2],y=r[5],M=r[8],w=a[0],S=a[3],_=a[6],A=a[1],P=a[4],C=a[7],U=a[2],D=a[5],E=a[8];return l[0]=u*w+f*A+h*U,l[3]=u*S+f*P+h*D,l[6]=u*_+f*C+h*E,l[1]=p*w+v*A+x*U,l[4]=p*S+v*P+x*D,l[7]=p*_+v*C+x*E,l[2]=g*w+y*A+M*U,l[5]=g*S+y*P+M*D,l[8]=g*_+y*C+M*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],f=e[5],h=e[6],p=e[7],v=e[8];return t*u*v-t*f*p-r*l*v+r*f*h+a*l*p-a*u*h}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],f=e[5],h=e[6],p=e[7],v=e[8],x=v*u-f*p,g=f*h-v*l,y=p*l-u*h,M=t*x+r*g+a*y;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/M;return e[0]=x*w,e[1]=(a*p-v*r)*w,e[2]=(f*r-a*u)*w,e[3]=g*w,e[4]=(v*t-a*h)*w,e[5]=(a*l-f*t)*w,e[6]=y*w,e[7]=(r*h-p*t)*w,e[8]=(u*t-r*l)*w,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,a,l,u,f){const h=Math.cos(l),p=Math.sin(l);return this.set(r*h,r*p,-r*(h*u+p*f)+u+e,-a*p,a*h,-a*(-p*u+h*f)+f+t,0,0,1),this}scale(e,t){return Wa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xh.makeScale(e,t)),this}rotate(e){return Wa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xh.makeRotation(-e)),this}translate(e,t){return Wa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<9;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Lp.prototype.isMatrix3=!0;let St=Lp;const xh=new St,hg=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dg=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function oS(){const s={enabled:!0,workingColorSpace:vc,spaces:{},convert:function(a,l,u){return this.enabled===!1||l===u||!l||!u||(this.spaces[l].transfer===Vt&&(a.r=Lr(a.r),a.g=Lr(a.g),a.b=Lr(a.b)),this.spaces[l].primaries!==this.spaces[u].primaries&&(a.applyMatrix3(this.spaces[l].toXYZ),a.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Vt&&(a.r=Xa(a.r),a.g=Xa(a.g),a.b=Xa(a.b))),a},workingToColorSpace:function(a,l){return this.convert(a,this.workingColorSpace,l)},colorSpaceToWorking:function(a,l){return this.convert(a,l,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===fs?_c:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,l=this.workingColorSpace){return a.fromArray(this.spaces[l].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,l,u){return a.copy(this.spaces[u].fromXYZ).multiply(this.spaces[l].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[vc]:{primaries:e,whitePoint:r,transfer:_c,toXYZ:hg,fromXYZ:dg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:li},outputColorSpaceConfig:{drawingBufferColorSpace:li}},[li]:{primaries:e,whitePoint:r,transfer:Vt,toXYZ:hg,fromXYZ:dg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:li}}}),s}const Dt=oS();function Lr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Xa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let xa;class lS{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{xa===void 0&&(xa=xc("canvas")),xa.width=e.width,xa.height=e.height;const a=xa.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),r=xa}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=xc("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const a=r.getImageData(0,0,e.width,e.height),l=a.data;for(let u=0;u<l.length;u++)l[u]=Lr(l[u]/255)*255;return r.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Lr(t[r]/255)*255):t[r]=Lr(t[r]);return{data:t,width:e.width,height:e.height}}else return gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let uS=0;class gp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:uS++}),this.uuid=qs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let l;if(Array.isArray(a)){l=[];for(let u=0,f=a.length;u<f;u++)a[u].isDataTexture?l.push(yh(a[u].image)):l.push(yh(a[u]))}else l=yh(a);r.url=l}return t||(e.images[this.uuid]=r),r}}function yh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?lS.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(gt("Texture: Unable to serialize Texture."),{})}let cS=0;const Sh=new V;class Xn extends xs{constructor(e=Xn.DEFAULT_IMAGE,t=Xn.DEFAULT_MAPPING,r=Cr,a=Cr,l=ui,u=ds,f=ur,h=yi,p=Xn.DEFAULT_ANISOTROPY,v=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cS++}),this.uuid=qs(),this.name="",this.source=new gp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=f,this.internalFormat=null,this.type=h,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sh).x}get height(){return this.source.getSize(Sh).y}get depth(){return this.source.getSize(Sh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const r=e[t];if(r===void 0){gt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){gt(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dc:e.x=e.x-Math.floor(e.x);break;case Cr:e.x=e.x<0?0:1;break;case fd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case dc:e.y=e.y-Math.floor(e.y);break;case Cr:e.y=e.y<0?0:1;break;case fd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=Nv;Xn.DEFAULT_ANISOTROPY=1;const Np=class Np{constructor(e=0,t=0,r=0,a=1){this.x=e,this.y=t,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,a){return this.x=e,this.y=t,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*a+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*a+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*a+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*a+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,a,l;const h=e.elements,p=h[0],v=h[4],x=h[8],g=h[1],y=h[5],M=h[9],w=h[2],S=h[6],_=h[10];if(Math.abs(v-g)<.01&&Math.abs(x-w)<.01&&Math.abs(M-S)<.01){if(Math.abs(v+g)<.1&&Math.abs(x+w)<.1&&Math.abs(M+S)<.1&&Math.abs(p+y+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const P=(p+1)/2,C=(y+1)/2,U=(_+1)/2,D=(v+g)/4,E=(x+w)/4,L=(M+S)/4;return P>C&&P>U?P<.01?(r=0,a=.707106781,l=.707106781):(r=Math.sqrt(P),a=D/r,l=E/r):C>U?C<.01?(r=.707106781,a=0,l=.707106781):(a=Math.sqrt(C),r=D/a,l=L/a):U<.01?(r=.707106781,a=.707106781,l=0):(l=Math.sqrt(U),r=E/l,a=L/l),this.set(r,a,l,t),this}let A=Math.sqrt((S-M)*(S-M)+(x-w)*(x-w)+(g-v)*(g-v));return Math.abs(A)<.001&&(A=1),this.x=(S-M)/A,this.y=(x-w)/A,this.z=(g-v)/A,this.w=Math.acos((p+y+_-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this.w=wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this.w=wt(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(wt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Np.prototype.isVector4=!0;let ln=Np;class fS extends xs{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new ln(0,0,e,t),this.scissorTest=!1,this.viewport=new ln(0,0,e,t),this.textures=[];const a=r.count;for(let l=0;l<a;l++)this.textures[l]=new Xn({width:e,height:t,depth:r.depth}),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:ui,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let a=0,l=this.textures.length;a<l;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=r,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const a=Object.assign({},e.textures[t].image);this.textures[t].source=new gp(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fi extends fS{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class qv extends Xn{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=On,this.minFilter=On,this.wrapR=Cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class hS extends Xn{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=On,this.minFilter=On,this.wrapR=Cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const bc=class bc{constructor(e,t,r,a,l,u,f,h,p,v,x,g,y,M,w,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,u,f,h,p,v,x,g,y,M,w,S)}set(e,t,r,a,l,u,f,h,p,v,x,g,y,M,w,S){const _=this.elements;return _[0]=e,_[4]=t,_[8]=r,_[12]=a,_[1]=l,_[5]=u,_[9]=f,_[13]=h,_[2]=p,_[6]=v,_[10]=x,_[14]=g,_[3]=y,_[7]=M,_[11]=w,_[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bc().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,r=e.elements,a=1/ya.setFromMatrixColumn(e,0).length(),l=1/ya.setFromMatrixColumn(e,1).length(),u=1/ya.setFromMatrixColumn(e,2).length();return t[0]=r[0]*a,t[1]=r[1]*a,t[2]=r[2]*a,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,a=e.y,l=e.z,u=Math.cos(r),f=Math.sin(r),h=Math.cos(a),p=Math.sin(a),v=Math.cos(l),x=Math.sin(l);if(e.order==="XYZ"){const g=u*v,y=u*x,M=f*v,w=f*x;t[0]=h*v,t[4]=-h*x,t[8]=p,t[1]=y+M*p,t[5]=g-w*p,t[9]=-f*h,t[2]=w-g*p,t[6]=M+y*p,t[10]=u*h}else if(e.order==="YXZ"){const g=h*v,y=h*x,M=p*v,w=p*x;t[0]=g+w*f,t[4]=M*f-y,t[8]=u*p,t[1]=u*x,t[5]=u*v,t[9]=-f,t[2]=y*f-M,t[6]=w+g*f,t[10]=u*h}else if(e.order==="ZXY"){const g=h*v,y=h*x,M=p*v,w=p*x;t[0]=g-w*f,t[4]=-u*x,t[8]=M+y*f,t[1]=y+M*f,t[5]=u*v,t[9]=w-g*f,t[2]=-u*p,t[6]=f,t[10]=u*h}else if(e.order==="ZYX"){const g=u*v,y=u*x,M=f*v,w=f*x;t[0]=h*v,t[4]=M*p-y,t[8]=g*p+w,t[1]=h*x,t[5]=w*p+g,t[9]=y*p-M,t[2]=-p,t[6]=f*h,t[10]=u*h}else if(e.order==="YZX"){const g=u*h,y=u*p,M=f*h,w=f*p;t[0]=h*v,t[4]=w-g*x,t[8]=M*x+y,t[1]=x,t[5]=u*v,t[9]=-f*v,t[2]=-p*v,t[6]=y*x+M,t[10]=g-w*x}else if(e.order==="XZY"){const g=u*h,y=u*p,M=f*h,w=f*p;t[0]=h*v,t[4]=-x,t[8]=p*v,t[1]=g*x+w,t[5]=u*v,t[9]=y*x-M,t[2]=M*x-y,t[6]=f*v,t[10]=w*x+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dS,e,pS)}lookAt(e,t,r){const a=this.elements;return gi.subVectors(e,t),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),rs.crossVectors(r,gi),rs.lengthSq()===0&&(Math.abs(r.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),rs.crossVectors(r,gi)),rs.normalize(),xu.crossVectors(gi,rs),a[0]=rs.x,a[4]=xu.x,a[8]=gi.x,a[1]=rs.y,a[5]=xu.y,a[9]=gi.y,a[2]=rs.z,a[6]=xu.z,a[10]=gi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,u=r[0],f=r[4],h=r[8],p=r[12],v=r[1],x=r[5],g=r[9],y=r[13],M=r[2],w=r[6],S=r[10],_=r[14],A=r[3],P=r[7],C=r[11],U=r[15],D=a[0],E=a[4],L=a[8],Y=a[12],H=a[1],j=a[5],re=a[9],ue=a[13],O=a[2],ne=a[6],fe=a[10],Z=a[14],Q=a[3],G=a[7],te=a[11],I=a[15];return l[0]=u*D+f*H+h*O+p*Q,l[4]=u*E+f*j+h*ne+p*G,l[8]=u*L+f*re+h*fe+p*te,l[12]=u*Y+f*ue+h*Z+p*I,l[1]=v*D+x*H+g*O+y*Q,l[5]=v*E+x*j+g*ne+y*G,l[9]=v*L+x*re+g*fe+y*te,l[13]=v*Y+x*ue+g*Z+y*I,l[2]=M*D+w*H+S*O+_*Q,l[6]=M*E+w*j+S*ne+_*G,l[10]=M*L+w*re+S*fe+_*te,l[14]=M*Y+w*ue+S*Z+_*I,l[3]=A*D+P*H+C*O+U*Q,l[7]=A*E+P*j+C*ne+U*G,l[11]=A*L+P*re+C*fe+U*te,l[15]=A*Y+P*ue+C*Z+U*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],a=e[8],l=e[12],u=e[1],f=e[5],h=e[9],p=e[13],v=e[2],x=e[6],g=e[10],y=e[14],M=e[3],w=e[7],S=e[11],_=e[15],A=h*y-p*g,P=f*y-p*x,C=f*g-h*x,U=u*y-p*v,D=u*g-h*v,E=u*x-f*v;return t*(w*A-S*P+_*C)-r*(M*A-S*U+_*D)+a*(M*P-w*U+_*E)-l*(M*C-w*D+S*E)}determinantAffine(){const e=this.elements,t=e[0],r=e[4],a=e[8],l=e[1],u=e[5],f=e[9],h=e[2],p=e[6],v=e[10];return t*(u*v-f*p)-r*(l*v-f*h)+a*(l*p-u*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],f=e[5],h=e[6],p=e[7],v=e[8],x=e[9],g=e[10],y=e[11],M=e[12],w=e[13],S=e[14],_=e[15],A=t*f-r*u,P=t*h-a*u,C=t*p-l*u,U=r*h-a*f,D=r*p-l*f,E=a*p-l*h,L=v*w-x*M,Y=v*S-g*M,H=v*_-y*M,j=x*S-g*w,re=x*_-y*w,ue=g*_-y*S,O=A*ue-P*re+C*j+U*H-D*Y+E*L;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const ne=1/O;return e[0]=(f*ue-h*re+p*j)*ne,e[1]=(a*re-r*ue-l*j)*ne,e[2]=(w*E-S*D+_*U)*ne,e[3]=(g*D-x*E-y*U)*ne,e[4]=(h*H-u*ue-p*Y)*ne,e[5]=(t*ue-a*H+l*Y)*ne,e[6]=(S*C-M*E-_*P)*ne,e[7]=(v*E-g*C+y*P)*ne,e[8]=(u*re-f*H+p*L)*ne,e[9]=(r*H-t*re-l*L)*ne,e[10]=(M*D-w*C+_*A)*ne,e[11]=(x*C-v*D-y*A)*ne,e[12]=(f*Y-u*j-h*L)*ne,e[13]=(t*j-r*Y+a*L)*ne,e[14]=(w*P-M*U-S*A)*ne,e[15]=(v*U-x*P+g*A)*ne,this}scale(e){const t=this.elements,r=e.x,a=e.y,l=e.z;return t[0]*=r,t[4]*=a,t[8]*=l,t[1]*=r,t[5]*=a,t[9]*=l,t[2]*=r,t[6]*=a,t[10]*=l,t[3]*=r,t[7]*=a,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,a))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),a=Math.sin(t),l=1-r,u=e.x,f=e.y,h=e.z,p=l*u,v=l*f;return this.set(p*u+r,p*f-a*h,p*h+a*f,0,p*f+a*h,v*f+r,v*h-a*u,0,p*h-a*f,v*h+a*u,l*h*h+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,a,l,u){return this.set(1,r,l,0,e,1,u,0,t,a,1,0,0,0,0,1),this}compose(e,t,r){const a=this.elements,l=t._x,u=t._y,f=t._z,h=t._w,p=l+l,v=u+u,x=f+f,g=l*p,y=l*v,M=l*x,w=u*v,S=u*x,_=f*x,A=h*p,P=h*v,C=h*x,U=r.x,D=r.y,E=r.z;return a[0]=(1-(w+_))*U,a[1]=(y+C)*U,a[2]=(M-P)*U,a[3]=0,a[4]=(y-C)*D,a[5]=(1-(g+_))*D,a[6]=(S+A)*D,a[7]=0,a[8]=(M+P)*E,a[9]=(S-A)*E,a[10]=(1-(g+w))*E,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,r){const a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];const l=this.determinantAffine();if(l===0)return r.set(1,1,1),t.identity(),this;let u=ya.set(a[0],a[1],a[2]).length();const f=ya.set(a[4],a[5],a[6]).length(),h=ya.set(a[8],a[9],a[10]).length();l<0&&(u=-u),Hi.copy(this);const p=1/u,v=1/f,x=1/h;return Hi.elements[0]*=p,Hi.elements[1]*=p,Hi.elements[2]*=p,Hi.elements[4]*=v,Hi.elements[5]*=v,Hi.elements[6]*=v,Hi.elements[8]*=x,Hi.elements[9]*=x,Hi.elements[10]*=x,t.setFromRotationMatrix(Hi),r.x=u,r.y=f,r.z=h,this}makePerspective(e,t,r,a,l,u,f=qi,h=!1){const p=this.elements,v=2*l/(t-e),x=2*l/(r-a),g=(t+e)/(t-e),y=(r+a)/(r-a);let M,w;if(h)M=l/(u-l),w=u*l/(u-l);else if(f===qi)M=-(u+l)/(u-l),w=-2*u*l/(u-l);else if(f===ol)M=-u/(u-l),w=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return p[0]=v,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=x,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=w,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,t,r,a,l,u,f=qi,h=!1){const p=this.elements,v=2/(t-e),x=2/(r-a),g=-(t+e)/(t-e),y=-(r+a)/(r-a);let M,w;if(h)M=1/(u-l),w=u/(u-l);else if(f===qi)M=-2/(u-l),w=-(u+l)/(u-l);else if(f===ol)M=-1/(u-l),w=-l/(u-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return p[0]=v,p[4]=0,p[8]=0,p[12]=g,p[1]=0,p[5]=x,p[9]=0,p[13]=y,p[2]=0,p[6]=0,p[10]=M,p[14]=w,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<16;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}};bc.prototype.isMatrix4=!0;let Wt=bc;const ya=new V,Hi=new Wt,dS=new V(0,0,0),pS=new V(1,1,1),rs=new V,xu=new V,gi=new V,pg=new Wt,mg=new _s;class Dr{constructor(e=0,t=0,r=0,a=Dr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,a=this._order){return this._x=e,this._y=t,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const a=e.elements,l=a[0],u=a[4],f=a[8],h=a[1],p=a[5],v=a[9],x=a[2],g=a[6],y=a[10];switch(t){case"XYZ":this._y=Math.asin(wt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-v,y),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(g,p),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(f,y),this._z=Math.atan2(h,p)):(this._y=Math.atan2(-x,l),this._z=0);break;case"ZXY":this._x=Math.asin(wt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-x,y),this._z=Math.atan2(-u,p)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-wt(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(g,y),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-u,p));break;case"YZX":this._z=Math.asin(wt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-x,l)):(this._x=0,this._y=Math.atan2(f,y));break;case"XZY":this._z=Math.asin(-wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(g,p),this._y=Math.atan2(f,l)):(this._x=Math.atan2(-v,y),this._y=0);break;default:gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return pg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pg,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mg.setFromEuler(this),this.setFromQuaternion(mg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Dr.DEFAULT_ORDER="XYZ";class Yv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let mS=0;const gg=new V,Sa=new _s,Sr=new Wt,yu=new V,No=new V,gS=new V,vS=new _s,vg=new V(1,0,0),_g=new V(0,1,0),xg=new V(0,0,1),yg={type:"added"},_S={type:"removed"},Ma={type:"childadded",child:null},Mh={type:"childremoved",child:null};class un extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mS++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=un.DEFAULT_UP.clone();const e=new V,t=new Dr,r=new _s,a=new V(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Wt},normalMatrix:{value:new St}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=un.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sa.setFromAxisAngle(e,t),this.quaternion.multiply(Sa),this}rotateOnWorldAxis(e,t){return Sa.setFromAxisAngle(e,t),this.quaternion.premultiply(Sa),this}rotateX(e){return this.rotateOnAxis(vg,e)}rotateY(e){return this.rotateOnAxis(_g,e)}rotateZ(e){return this.rotateOnAxis(xg,e)}translateOnAxis(e,t){return gg.copy(e).applyQuaternion(this.quaternion),this.position.add(gg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vg,e)}translateY(e){return this.translateOnAxis(_g,e)}translateZ(e){return this.translateOnAxis(xg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sr.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?yu.copy(e):yu.set(e,t,r);const a=this.parent;this.updateWorldMatrix(!0,!1),No.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sr.lookAt(No,yu,this.up):Sr.lookAt(yu,No,this.up),this.quaternion.setFromRotationMatrix(Sr),a&&(Sr.extractRotation(a.matrixWorld),Sa.setFromRotationMatrix(Sr),this.quaternion.premultiply(Sa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(kt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yg),Ma.child=e,this.dispatchEvent(Ma),Ma.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_S),Mh.child=e,this.dispatchEvent(Mh),Mh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yg),Ma.child=e,this.dispatchEvent(Ma),Ma.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,a=this.children.length;r<a;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,e,gS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,vS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,r=e.y,a=e.z,l=this.matrix.elements;l[12]+=t-l[0]*t-l[4]*r-l[8]*a,l[13]+=r-l[1]*t-l[5]*r-l[9]*a,l[14]+=a-l[2]*t-l[6]*r-l[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t,r=!1){const a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),t===!0){const l=this.children;for(let u=0,f=l.length;u<f;u++)l[u].updateWorldMatrix(!1,!0,r)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(f=>({...f,boundingBox:f.boundingBox?f.boundingBox.toJSON():void 0,boundingSphere:f.boundingSphere?f.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(f=>({...f})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function l(f,h){return f[h.uuid]===void 0&&(f[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=l(e.geometries,this.geometry);const f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){const h=f.shapes;if(Array.isArray(h))for(let p=0,v=h.length;p<v;p++){const x=h[p];l(e.shapes,x)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const f=[];for(let h=0,p=this.material.length;h<p;h++)f.push(l(e.materials,this.material[h]));a.material=f}else a.material=l(e.materials,this.material);if(this.children.length>0){a.children=[];for(let f=0;f<this.children.length;f++)a.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let f=0;f<this.animations.length;f++){const h=this.animations[f];a.animations.push(l(e.animations,h))}}if(t){const f=u(e.geometries),h=u(e.materials),p=u(e.textures),v=u(e.images),x=u(e.shapes),g=u(e.skeletons),y=u(e.animations),M=u(e.nodes);f.length>0&&(r.geometries=f),h.length>0&&(r.materials=h),p.length>0&&(r.textures=p),v.length>0&&(r.images=v),x.length>0&&(r.shapes=x),g.length>0&&(r.skeletons=g),y.length>0&&(r.animations=y),M.length>0&&(r.nodes=M)}return r.object=a,r;function u(f){const h=[];for(const p in f){const v=f[p];delete v.metadata,h.push(v)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const a=e.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}un.DEFAULT_UP=new V(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Wn extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xS={type:"move"};class Eh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let a=null,l=null,u=null;const f=this._targetRay,h=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){u=!0;for(const w of e.hand.values()){const S=t.getJointPose(w,r),_=this._getHandJoint(p,w);S!==null&&(_.matrix.fromArray(S.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=S.radius),_.visible=S!==null}const v=p.joints["index-finger-tip"],x=p.joints["thumb-tip"],g=v.position.distanceTo(x.position),y=.02,M=.005;p.inputState.pinching&&g>y+M?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&g<=y-M&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));f!==null&&(a=t.getPose(e.targetRaySpace,r),a===null&&l!==null&&(a=l),a!==null&&(f.matrix.fromArray(a.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,a.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(a.linearVelocity)):f.hasLinearVelocity=!1,a.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(a.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(xS)))}return f!==null&&(f.visible=a!==null),h!==null&&(h.visible=l!==null),p!==null&&(p.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new Wn;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const $v={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},Su={h:0,s:0,l:0};function wh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class mt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=li){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,r,a=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=r,Dt.colorSpaceToWorking(this,a),this}setHSL(e,t,r,a=Dt.workingColorSpace){if(e=rS(e,1),t=wt(t,0,1),r=wt(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=wh(u,l,e+1/3),this.g=wh(u,l,e),this.b=wh(u,l,e-1/3)}return Dt.colorSpaceToWorking(this,a),this}setStyle(e,t=li){function r(l){l!==void 0&&parseFloat(l)<1&&gt("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=a[1],f=a[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return r(l[4]),this.setRGB(Math.min(100,parseFloat(l[1]))/100,Math.min(100,parseFloat(l[2]))/100,Math.min(100,parseFloat(l[3]))/100,t);break;case"hsl":case"hsla":if(l=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:gt("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=a[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);gt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=li){const r=$v[e.toLowerCase()];return r!==void 0?this.setHex(r,t):gt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}copyLinearToSRGB(e){return this.r=Xa(e.r),this.g=Xa(e.g),this.b=Xa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=li){return Dt.workingToColorSpace(Vn.copy(this),e),Math.round(wt(Vn.r*255,0,255))*65536+Math.round(wt(Vn.g*255,0,255))*256+Math.round(wt(Vn.b*255,0,255))}getHexString(e=li){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(Vn.copy(this),t);const r=Vn.r,a=Vn.g,l=Vn.b,u=Math.max(r,a,l),f=Math.min(r,a,l);let h,p;const v=(f+u)/2;if(f===u)h=0,p=0;else{const x=u-f;switch(p=v<=.5?x/(u+f):x/(2-u-f),u){case r:h=(a-l)/x+(a<l?6:0);break;case a:h=(l-r)/x+2;break;case l:h=(r-a)/x+4;break}h/=6}return e.h=h,e.s=p,e.l=v,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(Vn.copy(this),t),e.r=Vn.r,e.g=Vn.g,e.b=Vn.b,e}getStyle(e=li){Dt.workingToColorSpace(Vn.copy(this),e);const t=Vn.r,r=Vn.g,a=Vn.b;return e!==li?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(a*255)})`}offsetHSL(e,t,r){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+t,ss.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(ss),e.getHSL(Su);const r=vh(ss.h,Su.h,t),a=vh(ss.s,Su.s,t),l=vh(ss.l,Su.l,t);return this.setHSL(r,a,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,a=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*a,this.g=l[1]*t+l[4]*r+l[7]*a,this.b=l[2]*t+l[5]*r+l[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vn=new mt;mt.NAMES=$v;class vp{constructor(e,t=1,r=1e3){this.isFog=!0,this.name="",this.color=new mt(e),this.near=t,this.far=r}clone(){return new vp(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class jv extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dr,this.environmentIntensity=1,this.environmentRotation=new Dr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Gi=new V,Mr=new V,Th=new V,Er=new V,Ea=new V,wa=new V,Sg=new V,bh=new V,Ah=new V,Rh=new V,Ch=new ln,Ph=new ln,Lh=new ln;class Si{constructor(e=new V,t=new V,r=new V){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,a){a.subVectors(r,t),Gi.subVectors(e,t),a.cross(Gi);const l=a.lengthSq();return l>0?a.multiplyScalar(1/Math.sqrt(l)):a.set(0,0,0)}static getBarycoord(e,t,r,a,l){Gi.subVectors(a,t),Mr.subVectors(r,t),Th.subVectors(e,t);const u=Gi.dot(Gi),f=Gi.dot(Mr),h=Gi.dot(Th),p=Mr.dot(Mr),v=Mr.dot(Th),x=u*p-f*f;if(x===0)return l.set(0,0,0),null;const g=1/x,y=(p*h-f*v)*g,M=(u*v-f*h)*g;return l.set(1-y-M,M,y)}static containsPoint(e,t,r,a){return this.getBarycoord(e,t,r,a,Er)===null?!1:Er.x>=0&&Er.y>=0&&Er.x+Er.y<=1}static getInterpolation(e,t,r,a,l,u,f,h){return this.getBarycoord(e,t,r,a,Er)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,Er.x),h.addScaledVector(u,Er.y),h.addScaledVector(f,Er.z),h)}static getInterpolatedAttribute(e,t,r,a,l,u){return Ch.setScalar(0),Ph.setScalar(0),Lh.setScalar(0),Ch.fromBufferAttribute(e,t),Ph.fromBufferAttribute(e,r),Lh.fromBufferAttribute(e,a),u.setScalar(0),u.addScaledVector(Ch,l.x),u.addScaledVector(Ph,l.y),u.addScaledVector(Lh,l.z),u}static isFrontFacing(e,t,r,a){return Gi.subVectors(r,t),Mr.subVectors(e,t),Gi.cross(Mr).dot(a)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,a){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,r,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gi.subVectors(this.c,this.b),Mr.subVectors(this.a,this.b),Gi.cross(Mr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Si.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,a,l){return Si.getInterpolation(e,this.a,this.b,this.c,t,r,a,l)}containsPoint(e){return Si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,a=this.b,l=this.c;let u,f;Ea.subVectors(a,r),wa.subVectors(l,r),bh.subVectors(e,r);const h=Ea.dot(bh),p=wa.dot(bh);if(h<=0&&p<=0)return t.copy(r);Ah.subVectors(e,a);const v=Ea.dot(Ah),x=wa.dot(Ah);if(v>=0&&x<=v)return t.copy(a);const g=h*x-v*p;if(g<=0&&h>=0&&v<=0&&h-v>0)return u=h/(h-v),t.copy(r).addScaledVector(Ea,u);Rh.subVectors(e,l);const y=Ea.dot(Rh),M=wa.dot(Rh);if(M>=0&&y<=M)return t.copy(l);const w=y*p-h*M;if(w<=0&&p>=0&&M<=0)return f=p/(p-M),t.copy(r).addScaledVector(wa,f);const S=v*M-y*x;if(S<=0&&x-v>=0&&y-M>=0)return Sg.subVectors(l,a),f=(x-v)/(x-v+(y-M)),t.copy(a).addScaledVector(Sg,f);const _=1/(S+w+g);return u=w*_,f=g*_,t.copy(r).addScaledVector(Ea,u).addScaledVector(wa,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ys{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=Vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let u=0,f=l.count;u<f;u++)e.isMesh===!0?e.getVertexPosition(u,Vi):Vi.fromBufferAttribute(l,u),Vi.applyMatrix4(e.matrixWorld),this.expandByPoint(Vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mu.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Mu.copy(r.boundingBox)),Mu.applyMatrix4(e.matrixWorld),this.union(Mu)}const a=e.children;for(let l=0,u=a.length;l<u;l++)this.expandByObject(a[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vi),Vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Do),Eu.subVectors(this.max,Do),Ta.subVectors(e.a,Do),ba.subVectors(e.b,Do),Aa.subVectors(e.c,Do),as.subVectors(ba,Ta),os.subVectors(Aa,ba),Is.subVectors(Ta,Aa);let t=[0,-as.z,as.y,0,-os.z,os.y,0,-Is.z,Is.y,as.z,0,-as.x,os.z,0,-os.x,Is.z,0,-Is.x,-as.y,as.x,0,-os.y,os.x,0,-Is.y,Is.x,0];return!Nh(t,Ta,ba,Aa,Eu)||(t=[1,0,0,0,1,0,0,0,1],!Nh(t,Ta,ba,Aa,Eu))?!1:(wu.crossVectors(as,os),t=[wu.x,wu.y,wu.z],Nh(t,Ta,ba,Aa,Eu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const wr=[new V,new V,new V,new V,new V,new V,new V,new V],Vi=new V,Mu=new Ys,Ta=new V,ba=new V,Aa=new V,as=new V,os=new V,Is=new V,Do=new V,Eu=new V,wu=new V,Us=new V;function Nh(s,e,t,r,a){for(let l=0,u=s.length-3;l<=u;l+=3){Us.fromArray(s,l);const f=a.x*Math.abs(Us.x)+a.y*Math.abs(Us.y)+a.z*Math.abs(Us.z),h=e.dot(Us),p=t.dot(Us),v=r.dot(Us);if(Math.max(-Math.max(h,p,v),Math.min(h,p,v))>f)return!1}return!0}const vn=new V,Tu=new Ve;let yS=0;class Nr extends xs{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yS++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Gv,this.updateRanges=[],this.gpuType=Xi,this.version=0,this._normalizationScale=e!==void 0?Rc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let a=0,l=this.itemSize;a<l;a++)this.array[e+a]=t.array[r+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Tu.fromBufferAttribute(this,t),Tu.applyMatrix3(e),this.setXY(t,Tu.x,Tu.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix3(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this}setXYZW(e,t,r,a,l){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),a=this._normalize(a),l=this._normalize(l)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Wv(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Xv(e,this.array)}}class Kv extends Nr{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class Zv extends Nr{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Xt extends Nr{constructor(e,t,r){super(new Float32Array(e),t,r)}}const SS=new Ys,Io=new V,Dh=new V;class $s{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):SS.setFromPoints(e).getCenter(r);let a=0;for(let l=0,u=e.length;l<u;l++)a=Math.max(a,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Io.subVectors(e,this.center);const t=Io.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),a=(r-this.radius)*.5;this.center.addScaledVector(Io,a/r),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Io.copy(e.center).add(Dh)),this.expandByPoint(Io.copy(e.center).sub(Dh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let MS=0;const Pi=new Wt,Ih=new un,Ra=new V,vi=new Ys,Uo=new Ys,Ln=new V;class Dn extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:MS++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(eS(e)?Zv:Kv)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new St().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pi.makeRotationFromQuaternion(e),this.applyMatrix4(Pi),this}rotateX(e){return Pi.makeRotationX(e),this.applyMatrix4(Pi),this}rotateY(e){return Pi.makeRotationY(e),this.applyMatrix4(Pi),this}rotateZ(e){return Pi.makeRotationZ(e),this.applyMatrix4(Pi),this}translate(e,t,r){return Pi.makeTranslation(e,t,r),this.applyMatrix4(Pi),this}scale(e,t,r){return Pi.makeScale(e,t,r),this.applyMatrix4(Pi),this}lookAt(e){return Ih.lookAt(e),Ih.updateMatrix(),this.applyMatrix4(Ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ra).negate(),this.translate(Ra.x,Ra.y,Ra.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Xt(r,3))}else{const r=Math.min(e.length,t.count);for(let a=0;a<r;a++){const l=e[a];t.setXYZ(a,l.x,l.y,l.z||0)}e.length>t.count&&gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ys);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const l=t[r];vi.setFromBufferAttribute(l),this.morphTargetsRelative?(Ln.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(Ln),Ln.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Ln)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const r=this.boundingSphere.center;if(vi.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const f=t[l];Uo.setFromBufferAttribute(f),this.morphTargetsRelative?(Ln.addVectors(vi.min,Uo.min),vi.expandByPoint(Ln),Ln.addVectors(vi.max,Uo.max),vi.expandByPoint(Ln)):(vi.expandByPoint(Uo.min),vi.expandByPoint(Uo.max))}vi.getCenter(r);let a=0;for(let l=0,u=e.count;l<u;l++)Ln.fromBufferAttribute(e,l),a=Math.max(a,r.distanceToSquared(Ln));if(t)for(let l=0,u=t.length;l<u;l++){const f=t[l],h=this.morphTargetsRelative;for(let p=0,v=f.count;p<v;p++)Ln.fromBufferAttribute(f,p),h&&(Ra.fromBufferAttribute(e,p),Ln.add(Ra)),a=Math.max(a,r.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,a=t.normal,l=t.uv;let u=this.getAttribute("tangent");(u===void 0||u.count!==r.count)&&(u=new Nr(new Float32Array(4*r.count),4),this.setAttribute("tangent",u));const f=[],h=[],p=new Uint8Array(r.count);for(let Y=0;Y<r.count;Y++)f[Y]=new V,h[Y]=new V;const v=new V,x=new V,g=new V,y=new Ve,M=new Ve,w=new Ve,S=new V,_=new V;function A(Y,H,j){p[Y]=p[H]=p[j]=1,v.fromBufferAttribute(r,Y),x.fromBufferAttribute(r,H),g.fromBufferAttribute(r,j),y.fromBufferAttribute(l,Y),M.fromBufferAttribute(l,H),w.fromBufferAttribute(l,j),x.sub(v),g.sub(v),M.sub(y),w.sub(y);const re=1/(M.x*w.y-w.x*M.y);isFinite(re)&&(S.copy(x).multiplyScalar(w.y).addScaledVector(g,-M.y).multiplyScalar(re),_.copy(g).multiplyScalar(M.x).addScaledVector(x,-w.x).multiplyScalar(re),f[Y].add(S),f[H].add(S),f[j].add(S),h[Y].add(_),h[H].add(_),h[j].add(_))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let Y=0,H=P.length;Y<H;++Y){const j=P[Y],re=j.start,ue=j.count;for(let O=re,ne=re+ue;O<ne;O+=3)A(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const C=new V,U=new V,D=new V,E=new V;function L(Y){D.fromBufferAttribute(a,Y),E.copy(D);const H=f[Y];C.copy(H),C.sub(D.multiplyScalar(D.dot(H))).normalize(),U.crossVectors(E,H);const re=U.dot(h[Y])<0?-1:1;u.setXYZW(Y,C.x,C.y,C.z,re)}for(let Y=0,H=r.count;Y<H;++Y)p[Y]&&L(Y);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new Nr(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let g=0,y=r.count;g<y;g++)r.setXYZ(g,0,0,0);const a=new V,l=new V,u=new V,f=new V,h=new V,p=new V,v=new V,x=new V;if(e)for(let g=0,y=e.count;g<y;g+=3){const M=e.getX(g+0),w=e.getX(g+1),S=e.getX(g+2);a.fromBufferAttribute(t,M),l.fromBufferAttribute(t,w),u.fromBufferAttribute(t,S),v.subVectors(u,l),x.subVectors(a,l),v.cross(x),f.fromBufferAttribute(r,M),h.fromBufferAttribute(r,w),p.fromBufferAttribute(r,S),f.add(v),h.add(v),p.add(v),r.setXYZ(M,f.x,f.y,f.z),r.setXYZ(w,h.x,h.y,h.z),r.setXYZ(S,p.x,p.y,p.z)}else for(let g=0,y=t.count;g<y;g+=3)a.fromBufferAttribute(t,g+0),l.fromBufferAttribute(t,g+1),u.fromBufferAttribute(t,g+2),v.subVectors(u,l),x.subVectors(a,l),v.cross(x),r.setXYZ(g+0,v.x,v.y,v.z),r.setXYZ(g+1,v.x,v.y,v.z),r.setXYZ(g+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)Ln.fromBufferAttribute(e,t),Ln.normalize(),e.setXYZ(t,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function e(f,h){const p=f.array,v=f.itemSize,x=f.normalized,g=new p.constructor(h.length*v);let y=0,M=0;for(let w=0,S=h.length;w<S;w++){f.isInterleavedBufferAttribute?y=h[w]*f.data.stride+f.offset:y=h[w]*v;for(let _=0;_<v;_++)g[M++]=p[y++]}return new Nr(g,v,x)}if(this.index===null)return gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Dn,r=this.index.array,a=this.attributes;for(const f in a){const h=a[f],p=e(h,r);t.setAttribute(f,p)}const l=this.morphAttributes;for(const f in l){const h=[],p=l[f];for(let v=0,x=p.length;v<x;v++){const g=p[v],y=e(g,r);h.push(y)}t.morphAttributes[f]=h}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let f=0,h=u.length;f<h;f++){const p=u[f];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const h=this.parameters;for(const p in h)h[p]!==void 0&&(e[p]=h[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const h in r){const p=r[h];e.data.attributes[h]=p.toJSON(e.data)}const a={};let l=!1;for(const h in this.morphAttributes){const p=this.morphAttributes[h],v=[];for(let x=0,g=p.length;x<g;x++){const y=p[x];v.push(y.toJSON(e.data))}v.length>0&&(a[h]=v,l=!0)}l&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const f=this.boundingSphere;return f!==null&&(e.data.boundingSphere=f.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const a=e.attributes;for(const p in a){const v=a[p];this.setAttribute(p,v.clone(t))}const l=e.morphAttributes;for(const p in l){const v=[],x=l[p];for(let g=0,y=x.length;g<y;g++)v.push(x[g].clone(t));this.morphAttributes[p]=v}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let p=0,v=u.length;p<v;p++){const x=u[p];this.addGroup(x.start,x.count,x.materialIndex)}const f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ES{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Gv,this.updateRanges=[],this.version=0,this.uuid=qs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let a=0,l=this.stride;a<l;a++)this.array[e+a]=t.array[r+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Mg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const r=new this.array.constructor(e.arrayBuffers[t]),a=new this.constructor(r,this.stride);return a.setUsage(this.usage),a}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Mg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const r={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return r.usage=this.usage,r}}function Mg(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=qs()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const jn=new V;class Mc{constructor(e,t,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=r,this.normalized=a,this._normalizationScale=e!==void 0?Rc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,r=this.data.count;t<r;t++)jn.fromBufferAttribute(this,t),jn.applyMatrix4(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)jn.fromBufferAttribute(this,t),jn.applyNormalMatrix(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)jn.fromBufferAttribute(this,t),jn.transformDirection(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}getComponent(e,t){let r=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.data.array[e*this.data.stride+this.offset+t]=r,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=r,this}setXYZ(e,t,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),r=this._normalize(r),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=a,this}setXYZW(e,t,r,a,l){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),r=this._normalize(r),a=this._normalize(a),l=this._normalize(l)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=a,this.data.array[e+3]=l,this}clone(e){if(e===void 0){yc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const a=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[a+l])}return new Nr(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Mc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){yc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const a=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[a+l])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Wv(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Xv(e,this.data.array)}}const Uh=new V,wS=new V,TS=new St;class Rr{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,a){return this.normal.set(e,t,r),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const a=Uh.subVectors(r,t).cross(wS.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){const a=e.delta(Uh),l=this.normal.dot(a);if(l===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return r===!0&&(u<0||u>1)?null:t.copy(e.start).addScaledVector(a,u)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||TS.getNormalMatrix(e),a=this.coplanarPoint(Uh).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let bS=0;class Ir extends xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bS++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=Jo,this.side=Vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pv,this.blendDst=Lv,this.blendEquation=ka,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=rl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$y,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gh,this.stencilZFail=gh,this.stencilZPass=gh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){gt(`Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){gt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(r):a&&a.isVector2&&r&&r.isVector2||a&&a.isEuler&&r&&r.isEuler||a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(l=>l.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(l){const u=[];for(const f in l){const h=l[f];delete h.metadata,u.push(h)}return u}if(t){const l=a(e.textures),u=a(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new mt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new Rr().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Ve().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const a=t.length;r=new Array(a);for(let l=0;l!==a;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Gd extends Ir{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ca;const Oo=new V,Pa=new V,La=new V,Na=new Ve,Fo=new Ve,Qv=new Wt,bu=new V,ko=new V,Au=new V,Eg=new Ve,Oh=new Ve,wg=new Ve;class Tg extends un{constructor(e=new Gd){if(super(),this.isSprite=!0,this.type="Sprite",Ca===void 0){Ca=new Dn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new ES(t,5);Ca.setIndex([0,1,2,0,2,3]),Ca.setAttribute("position",new Mc(r,3,0,!1)),Ca.setAttribute("uv",new Mc(r,2,3,!1))}this.geometry=Ca,this.material=e,this.center=new Ve(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&kt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Pa.setFromMatrixScale(this.matrixWorld),Qv.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),La.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Pa.multiplyScalar(-La.z);const r=this.material.rotation;let a,l;r!==0&&(l=Math.cos(r),a=Math.sin(r));const u=this.center;Ru(bu.set(-.5,-.5,0),La,u,Pa,a,l),Ru(ko.set(.5,-.5,0),La,u,Pa,a,l),Ru(Au.set(.5,.5,0),La,u,Pa,a,l),Eg.set(0,0),Oh.set(1,0),wg.set(1,1);let f=e.ray.intersectTriangle(bu,ko,Au,!1,Oo);if(f===null&&(Ru(ko.set(-.5,.5,0),La,u,Pa,a,l),Oh.set(0,1),f=e.ray.intersectTriangle(bu,Au,ko,!1,Oo),f===null))return;const h=e.ray.origin.distanceTo(Oo);h<e.near||h>e.far||t.push({distance:h,point:Oo.clone(),uv:Si.getInterpolation(Oo,bu,ko,Au,Eg,Oh,wg,new Ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Ru(s,e,t,r,a,l){Na.subVectors(s,t).addScalar(.5).multiply(r),a!==void 0?(Fo.x=l*Na.x-a*Na.y,Fo.y=a*Na.x+l*Na.y):Fo.copy(Na),s.copy(e),s.x+=Fo.x,s.y+=Fo.y,s.applyMatrix4(Qv)}const Tr=new V,Fh=new V,Cu=new V,Pu=new V;class Cc{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Tr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tr.copy(this.origin).addScaledVector(this.direction,t),Tr.distanceToSquared(e))}distanceSqToSegment(e,t,r,a){Fh.copy(e).add(t).multiplyScalar(.5),Cu.copy(t).sub(e).normalize(),Pu.copy(this.origin).sub(Fh);const l=e.distanceTo(t)*.5,u=-this.direction.dot(Cu),f=Pu.dot(this.direction),h=-Pu.dot(Cu),p=Pu.lengthSq(),v=Math.abs(1-u*u);let x,g,y,M;if(v>0)if(x=u*h-f,g=u*f-h,M=l*v,x>=0)if(g>=-M)if(g<=M){const w=1/v;x*=w,g*=w,y=x*(x+u*g+2*f)+g*(u*x+g+2*h)+p}else g=l,x=Math.max(0,-(u*g+f)),y=-x*x+g*(g+2*h)+p;else g=-l,x=Math.max(0,-(u*g+f)),y=-x*x+g*(g+2*h)+p;else g<=-M?(x=Math.max(0,-(-u*l+f)),g=x>0?-l:Math.min(Math.max(-l,-h),l),y=-x*x+g*(g+2*h)+p):g<=M?(x=0,g=Math.min(Math.max(-l,-h),l),y=g*(g+2*h)+p):(x=Math.max(0,-(u*l+f)),g=x>0?l:Math.min(Math.max(-l,-h),l),y=-x*x+g*(g+2*h)+p);else g=u>0?-l:l,x=Math.max(0,-(u*g+f)),y=-x*x+g*(g+2*h)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,x),a&&a.copy(Fh).addScaledVector(Cu,g),y}intersectSphere(e,t){if(e.radius<0)return null;Tr.subVectors(e.center,this.origin);const r=Tr.dot(this.direction),a=Tr.dot(Tr)-r*r,l=e.radius*e.radius;if(a>l)return null;const u=Math.sqrt(l-a),f=r-u,h=r+u;return h<0?null:f<0?this.at(h,t):this.at(f,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,a,l,u,f,h;const p=1/this.direction.x,v=1/this.direction.y,x=1/this.direction.z,g=this.origin;return p>=0?(r=(e.min.x-g.x)*p,a=(e.max.x-g.x)*p):(r=(e.max.x-g.x)*p,a=(e.min.x-g.x)*p),v>=0?(l=(e.min.y-g.y)*v,u=(e.max.y-g.y)*v):(l=(e.max.y-g.y)*v,u=(e.min.y-g.y)*v),r>u||l>a||((l>r||isNaN(r))&&(r=l),(u<a||isNaN(a))&&(a=u),x>=0?(f=(e.min.z-g.z)*x,h=(e.max.z-g.z)*x):(f=(e.max.z-g.z)*x,h=(e.min.z-g.z)*x),r>h||f>a)||((f>r||r!==r)&&(r=f),(h<a||a!==a)&&(a=h),a<0)?null:this.at(r>=0?r:a,t)}intersectsBox(e){return this.intersectBox(e,Tr)!==null}intersectTriangle(e,t,r,a,l){const u=this.origin,f=this.direction,h=f.x,p=f.y,v=f.z,x=e.x-u.x,g=e.y-u.y,y=e.z-u.z,M=t.x-u.x,w=t.y-u.y,S=t.z-u.z,_=r.x-u.x,A=r.y-u.y,P=r.z-u.z,C=Math.abs(h),U=Math.abs(p),D=Math.abs(v);let E,L,Y,H,j,re,ue,O,ne,fe,Z,Q;if(C>=U&&C>=D?(Y=h,re=x,ne=M,Q=_,h>=0?(E=p,L=v,H=g,j=y,ue=w,O=S,fe=A,Z=P):(E=v,L=p,H=y,j=g,ue=S,O=w,fe=P,Z=A)):U>=D?(Y=p,re=g,ne=w,Q=A,p>=0?(E=v,L=h,H=y,j=x,ue=S,O=M,fe=P,Z=_):(E=h,L=v,H=x,j=y,ue=M,O=S,fe=_,Z=P)):(Y=v,re=y,ne=S,Q=P,v>=0?(E=h,L=p,H=x,j=g,ue=M,O=w,fe=_,Z=A):(E=p,L=h,H=g,j=x,ue=w,O=M,fe=A,Z=_)),Y===0)return null;const G=E/Y,te=L/Y,I=1/Y,ae=H-G*re,Ie=j-te*re,ie=ue-G*ne,ge=O-te*ne,be=fe-G*Q,Oe=Z-te*Q,ee=be*ge-Oe*ie,Te=ae*Oe-Ie*be,Ye=ie*Ie-ge*ae;if(a){if(ee<0||Te<0||Ye<0)return null}else if((ee<0||Te<0||Ye<0)&&(ee>0||Te>0||Ye>0))return null;const ke=ee+Te+Ye;if(ke===0)return null;const dt=I*(ee*re+Te*ne+Ye*Q);return(ke>0?dt<0:dt>0)?null:this.at(dt/ke,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ni extends Ir{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dr,this.combine=np,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const bg=new Wt,Os=new Cc,Lu=new $s,Ag=new V,Nu=new V,Du=new V,Iu=new V,kh=new V,Uu=new V,Rg=new V,Ou=new V;class je extends un{constructor(e=new Dn,t=new Ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const f=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}getVertexPosition(e,t){const r=this.geometry,a=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(a,e);const f=this.morphTargetInfluences;if(l&&f){Uu.set(0,0,0);for(let h=0,p=l.length;h<p;h++){const v=f[h],x=l[h];v!==0&&(kh.fromBufferAttribute(x,e),u?Uu.addScaledVector(kh,v):Uu.addScaledVector(kh.sub(t),v))}t.add(Uu)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,a=this.material,l=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Lu.copy(r.boundingSphere),Lu.applyMatrix4(l),Os.copy(e.ray).recast(e.near),!(Lu.containsPoint(Os.origin)===!1&&(Os.intersectSphere(Lu,Ag)===null||Os.origin.distanceToSquared(Ag)>(e.far-e.near)**2))&&(bg.copy(l).invert(),Os.copy(e.ray).applyMatrix4(bg),!(r.boundingBox!==null&&Os.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Os)))}_computeIntersections(e,t,r){let a;const l=this.geometry,u=this.material,f=l.index,h=l.attributes.position,p=l.attributes.uv,v=l.attributes.uv1,x=l.attributes.normal,g=l.groups,y=l.drawRange;if(f!==null)if(Array.isArray(u))for(let M=0,w=g.length;M<w;M++){const S=g[M],_=u[S.materialIndex],A=Math.max(S.start,y.start),P=Math.min(f.count,Math.min(S.start+S.count,y.start+y.count));for(let C=A,U=P;C<U;C+=3){const D=f.getX(C),E=f.getX(C+1),L=f.getX(C+2);a=Fu(this,_,e,r,p,v,x,D,E,L),a&&(a.faceIndex=Math.floor(C/3),a.face.materialIndex=S.materialIndex,t.push(a))}}else{const M=Math.max(0,y.start),w=Math.min(f.count,y.start+y.count);for(let S=M,_=w;S<_;S+=3){const A=f.getX(S),P=f.getX(S+1),C=f.getX(S+2);a=Fu(this,u,e,r,p,v,x,A,P,C),a&&(a.faceIndex=Math.floor(S/3),t.push(a))}}else if(h!==void 0)if(Array.isArray(u))for(let M=0,w=g.length;M<w;M++){const S=g[M],_=u[S.materialIndex],A=Math.max(S.start,y.start),P=Math.min(h.count,Math.min(S.start+S.count,y.start+y.count));for(let C=A,U=P;C<U;C+=3){const D=C,E=C+1,L=C+2;a=Fu(this,_,e,r,p,v,x,D,E,L),a&&(a.faceIndex=Math.floor(C/3),a.face.materialIndex=S.materialIndex,t.push(a))}}else{const M=Math.max(0,y.start),w=Math.min(h.count,y.start+y.count);for(let S=M,_=w;S<_;S+=3){const A=S,P=S+1,C=S+2;a=Fu(this,u,e,r,p,v,x,A,P,C),a&&(a.faceIndex=Math.floor(S/3),t.push(a))}}}}function AS(s,e,t,r,a,l,u,f){let h;if(e.side===Jn?h=r.intersectTriangle(u,l,a,!0,f):h=r.intersectTriangle(a,l,u,e.side===Vs,f),h===null)return null;Ou.copy(f),Ou.applyMatrix4(s.matrixWorld);const p=t.ray.origin.distanceTo(Ou);return p<t.near||p>t.far?null:{distance:p,point:Ou.clone(),object:s}}function Fu(s,e,t,r,a,l,u,f,h,p){s.getVertexPosition(f,Nu),s.getVertexPosition(h,Du),s.getVertexPosition(p,Iu);const v=AS(s,e,t,r,Nu,Du,Iu,Rg);if(v){const x=new V;Si.getBarycoord(Rg,Nu,Du,Iu,x),a&&(v.uv=Si.getInterpolatedAttribute(a,f,h,p,x,new Ve)),l&&(v.uv1=Si.getInterpolatedAttribute(l,f,h,p,x,new Ve)),u&&(v.normal=Si.getInterpolatedAttribute(u,f,h,p,x,new V),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const g={a:f,b:h,c:p,normal:new V,materialIndex:0};Si.getNormal(Nu,Du,Iu,g.normal),v.face=g,v.barycoord=x}return v}class Jv extends Xn{constructor(e=null,t=1,r=1,a,l,u,f,h,p=On,v=On,x,g){super(null,u,f,h,p,v,a,l,x,g),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cg extends Nr{constructor(e,t,r,a=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Da=new Wt,Pg=new Wt,ku=[],Lg=new Ys,RS=new Wt,Bo=new je,zo=new $s;class CS extends je{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cg(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<r;a++)this.setMatrixAt(a,RS)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ys),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,Da),Lg.copy(e.boundingBox).applyMatrix4(Da),this.boundingBox.union(Lg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $s),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,Da),zo.copy(e.boundingSphere).applyMatrix4(Da),this.boundingSphere.union(zo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const r=t.morphTargetInfluences,a=this.morphTexture.source.data.data,l=r.length+1,u=e*l+1;for(let f=0;f<r.length;f++)r[f]=a[u+f]}raycast(e,t){const r=this.matrixWorld,a=this.count;if(Bo.geometry=this.geometry,Bo.material=this.material,Bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zo.copy(this.boundingSphere),zo.applyMatrix4(r),e.ray.intersectsSphere(zo)!==!1))for(let l=0;l<a;l++){this.getMatrixAt(l,Da),Pg.multiplyMatrices(r,Da),Bo.matrixWorld=Pg,Bo.raycast(e,ku);for(let u=0,f=ku.length;u<f;u++){const h=ku[u];h.instanceId=l,h.object=this,t.push(h)}ku.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Cg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const r=t.morphTargetInfluences,a=r.length+1;this.morphTexture===null&&(this.morphTexture=new Jv(new Float32Array(a*this.count),a,this.count,hp,Xi));const l=this.morphTexture.source.data.data;let u=0;for(let p=0;p<r.length;p++)u+=r[p];const f=this.geometry.morphTargetsRelative?1:1-u,h=a*e;return l[h]=f,l.set(r,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Fs=new $s,PS=new Ve(.5,.5),Bu=new V;class ll{constructor(e=new Rr,t=new Rr,r=new Rr,a=new Rr,l=new Rr,u=new Rr){this.planes=[e,t,r,a,l,u]}set(e,t,r,a,l,u){const f=this.planes;return f[0].copy(e),f[1].copy(t),f[2].copy(r),f[3].copy(a),f[4].copy(l),f[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=qi,r=!1){const a=this.planes,l=e.elements,u=l[0],f=l[1],h=l[2],p=l[3],v=l[4],x=l[5],g=l[6],y=l[7],M=l[8],w=l[9],S=l[10],_=l[11],A=l[12],P=l[13],C=l[14],U=l[15];if(a[0].setComponents(p-u,y-v,_-M,U-A).normalize(),a[1].setComponents(p+u,y+v,_+M,U+A).normalize(),a[2].setComponents(p+f,y+x,_+w,U+P).normalize(),a[3].setComponents(p-f,y-x,_-w,U-P).normalize(),r)a[4].setComponents(h,g,S,C).normalize(),a[5].setComponents(p-h,y-g,_-S,U-C).normalize();else if(a[4].setComponents(p-h,y-g,_-S,U-C).normalize(),t===qi)a[5].setComponents(p+h,y+g,_+S,U+C).normalize();else if(t===ol)a[5].setComponents(h,g,S,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){Fs.center.set(0,0,0);const t=PS.distanceTo(e.center);return Fs.radius=.7071067811865476+t,Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){const t=this.planes,r=e.center,a=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const a=t[r];if(Bu.x=a.normal.x>0?e.max.x:e.min.x,Bu.y=a.normal.y>0?e.max.y:e.min.y,Bu.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Bu)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Ng=new Wt;class _p{constructor(){this.coordinateSystem=qi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,r=this._frustums;for(let a=0;a<t.length;a++){const l=t[a];Ng.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),r[a]===void 0&&(r[a]=new ll),r[a].setFromProjectionMatrix(Ng,l.coordinateSystem,l.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,r=e._frustums;for(let a=0;a<e._count;a++)t[a]===void 0&&(t[a]=new ll),t[a].copy(r[a]);return this._count=e._count,this}clone(){return new _p().copy(this)}}class e_ extends Ir{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ec=new V,wc=new V,Dg=new Wt,Ho=new Cc,zu=new $s,Bh=new V,Ig=new V;class LS extends un{constructor(e=new Dn,t=new e_){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let a=1,l=t.count;a<l;a++)Ec.fromBufferAttribute(t,a-1),wc.fromBufferAttribute(t,a),r[a]=r[a-1],r[a]+=Ec.distanceTo(wc);e.setAttribute("lineDistance",new Xt(r,1))}else gt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,a=this.matrixWorld,l=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),zu.copy(r.boundingSphere),zu.applyMatrix4(a),zu.radius+=l,e.ray.intersectsSphere(zu)===!1)return;Dg.copy(a).invert(),Ho.copy(e.ray).applyMatrix4(Dg);const f=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=f*f,p=this.isLineSegments?2:1,v=r.index,g=r.attributes.position;if(v!==null){const y=Math.max(0,u.start),M=Math.min(v.count,u.start+u.count);for(let w=y,S=M-1;w<S;w+=p){const _=v.getX(w),A=v.getX(w+1),P=Hu(this,e,Ho,h,_,A,w);P&&t.push(P)}if(this.isLineLoop){const w=v.getX(M-1),S=v.getX(y),_=Hu(this,e,Ho,h,w,S,M-1);_&&t.push(_)}}else{const y=Math.max(0,u.start),M=Math.min(g.count,u.start+u.count);for(let w=y,S=M-1;w<S;w+=p){const _=Hu(this,e,Ho,h,w,w+1,w);_&&t.push(_)}if(this.isLineLoop){const w=Hu(this,e,Ho,h,M-1,y,M-1);w&&t.push(w)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const f=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}}function Hu(s,e,t,r,a,l,u){const f=s.geometry.attributes.position;if(Ec.fromBufferAttribute(f,a),wc.fromBufferAttribute(f,l),t.distanceSqToSegment(Ec,wc,Bh,Ig)>r)return;Bh.applyMatrix4(s.matrixWorld);const p=e.ray.origin.distanceTo(Bh);if(!(p<e.near||p>e.far))return{distance:p,point:Ig.clone().applyMatrix4(s.matrixWorld),index:u,face:null,faceIndex:null,barycoord:null,object:s}}const Ug=new V,Og=new V;class NS extends LS{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[];for(let a=0,l=t.count;a<l;a+=2)Ug.fromBufferAttribute(t,a),Og.fromBufferAttribute(t,a+1),r[a]=a===0?0:r[a-1],r[a+1]=r[a]+Ug.distanceTo(Og);e.setAttribute("lineDistance",new Xt(r,1))}else gt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class t_ extends Ir{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Fg=new Wt,Vd=new Cc,Gu=new $s,Vu=new V;class DS extends un{constructor(e=new Dn,t=new t_){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,a=this.matrixWorld,l=e.params.Points.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Gu.copy(r.boundingSphere),Gu.applyMatrix4(a),Gu.radius+=l,e.ray.intersectsSphere(Gu)===!1)return;Fg.copy(a).invert(),Vd.copy(e.ray).applyMatrix4(Fg);const f=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=f*f,p=r.index,x=r.attributes.position;if(p!==null){const g=Math.max(0,u.start),y=Math.min(p.count,u.start+u.count);for(let M=g,w=y;M<w;M++){const S=p.getX(M);Vu.fromBufferAttribute(x,S),kg(Vu,S,h,a,e,t,this)}}else{const g=Math.max(0,u.start),y=Math.min(x.count,u.start+u.count);for(let M=g,w=y;M<w;M++)Vu.fromBufferAttribute(x,M),kg(Vu,M,h,a,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const f=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}}function kg(s,e,t,r,a,l,u){const f=Vd.distanceSqToPoint(s);if(f<t){const h=new V;Vd.closestPointToPoint(s,h),h.applyMatrix4(r);const p=a.ray.origin.distanceTo(h);if(p<a.near||p>a.far)return;l.push({distance:p,distanceToRay:Math.sqrt(f),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}class n_ extends Xn{constructor(e=[],t=qa,r,a,l,u,f,h,p,v){super(e,t,r,a,l,u,f,h,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class i_ extends Xn{constructor(e,t,r,a,l,u,f,h,p){super(e,t,r,a,l,u,f,h,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $a extends Xn{constructor(e,t,r=fr,a,l,u,f=On,h=On,p,v=vs,x=1){if(v!==vs&&v!==ps)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:e,height:t,depth:x};super(g,a,l,u,f,h,v,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class r_ extends $a{constructor(e,t=fr,r=qa,a,l,u=On,f=On,h,p=vs){const v={width:e,height:e,depth:1},x=[v,v,v,v,v,v];super(e,e,t,r,a,l,u,f,h,p),this.image=x,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class s_ extends Xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Nn extends Dn{constructor(e=1,t=1,r=1,a=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:a,heightSegments:l,depthSegments:u};const f=this;a=Math.floor(a),l=Math.floor(l),u=Math.floor(u);const h=[],p=[],v=[],x=[];let g=0,y=0;M("z","y","x",-1,-1,r,t,e,u,l,0),M("z","y","x",1,-1,r,t,-e,u,l,1),M("x","z","y",1,1,e,r,t,a,u,2),M("x","z","y",1,-1,e,r,-t,a,u,3),M("x","y","z",1,-1,e,t,r,a,l,4),M("x","y","z",-1,-1,e,t,-r,a,l,5),this.setIndex(h),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(x,2));function M(w,S,_,A,P,C,U,D,E,L,Y){const H=C/E,j=U/L,re=C/2,ue=U/2,O=D/2,ne=E+1,fe=L+1;let Z=0,Q=0;const G=new V;for(let te=0;te<fe;te++){const I=te*j-ue;for(let ae=0;ae<ne;ae++){const Ie=ae*H-re;G[w]=Ie*A,G[S]=I*P,G[_]=O,p.push(G.x,G.y,G.z),G[w]=0,G[S]=0,G[_]=D>0?1:-1,v.push(G.x,G.y,G.z),x.push(ae/E),x.push(1-te/L),Z+=1}}for(let te=0;te<L;te++)for(let I=0;I<E;I++){const ae=g+I+ne*te,Ie=g+I+ne*(te+1),ie=g+(I+1)+ne*(te+1),ge=g+(I+1)+ne*te;h.push(ae,Ie,ge),h.push(Ie,ie,ge),Q+=6}f.addGroup(y,Q,Y),y+=Q,g+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class xp extends Dn{constructor(e=1,t=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:r,thetaLength:a},t=Math.max(3,t);const l=[],u=[],f=[],h=[],p=new V,v=new Ve;u.push(0,0,0),f.push(0,0,1),h.push(.5,.5);for(let x=0,g=3;x<=t;x++,g+=3){const y=r+x/t*a;p.x=e*Math.cos(y),p.y=e*Math.sin(y),u.push(p.x,p.y,p.z),f.push(0,0,1),v.x=(u[g]/e+1)/2,v.y=(u[g+1]/e+1)/2,h.push(v.x,v.y)}for(let x=1;x<=t;x++)l.push(x,x+1,0);this.setIndex(l),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xp(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Zn extends Dn{constructor(e=1,t=1,r=1,a=32,l=1,u=!1,f=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:a,heightSegments:l,openEnded:u,thetaStart:f,thetaLength:h};const p=this;a=Math.floor(a),l=Math.floor(l);const v=[],x=[],g=[],y=[];let M=0;const w=[],S=r/2;let _=0;A(),u===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(v),this.setAttribute("position",new Xt(x,3)),this.setAttribute("normal",new Xt(g,3)),this.setAttribute("uv",new Xt(y,2));function A(){const C=new V,U=new V;let D=0;const E=(t-e)/r;for(let L=0;L<=l;L++){const Y=[],H=L/l,j=H*(t-e)+e;for(let re=0;re<=a;re++){const ue=re/a,O=ue*h+f,ne=Math.sin(O),fe=Math.cos(O);U.x=j*ne,U.y=-H*r+S,U.z=j*fe,x.push(U.x,U.y,U.z),C.set(ne,E,fe).normalize(),g.push(C.x,C.y,C.z),y.push(ue,1-H),Y.push(M++)}w.push(Y)}for(let L=0;L<a;L++)for(let Y=0;Y<l;Y++){const H=w[Y][L],j=w[Y+1][L],re=w[Y+1][L+1],ue=w[Y][L+1];(e>0||Y!==0)&&(v.push(H,j,ue),D+=3),(t>0||Y!==l-1)&&(v.push(j,re,ue),D+=3)}p.addGroup(_,D,0),_+=D}function P(C){const U=M,D=new Ve,E=new V;let L=0;const Y=C===!0?e:t,H=C===!0?1:-1;for(let re=1;re<=a;re++)x.push(0,S*H,0),g.push(0,H,0),y.push(.5,.5),M++;const j=M;for(let re=0;re<=a;re++){const O=re/a*h+f,ne=Math.cos(O),fe=Math.sin(O);E.x=Y*fe,E.y=S*H,E.z=Y*ne,x.push(E.x,E.y,E.z),g.push(0,H,0),D.x=ne*.5+.5,D.y=fe*.5*H+.5,y.push(D.x,D.y),M++}for(let re=0;re<a;re++){const ue=U+re,O=j+re;C===!0?v.push(O,O+1,ue):v.push(O+1,O,ue),L+=3}p.addGroup(_,L,C===!0?1:2),_+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const Wu=new V,Xu=new V,zh=new V,qu=new Si;class IS extends Dn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const a=Math.pow(10,4),l=Math.cos(el*t),u=e.getIndex(),f=e.getAttribute("position"),h=u?u.count:f.count,p=[0,0,0],v=["a","b","c"],x=new Array(3),g=new Map,y=[];for(let M=0;M<h;M+=3){u?(p[0]=u.getX(M),p[1]=u.getX(M+1),p[2]=u.getX(M+2)):(p[0]=M,p[1]=M+1,p[2]=M+2);const{a:w,b:S,c:_}=qu;if(w.fromBufferAttribute(f,p[0]),S.fromBufferAttribute(f,p[1]),_.fromBufferAttribute(f,p[2]),qu.getNormal(zh),x[0]=`${Math.round(w.x*a)},${Math.round(w.y*a)},${Math.round(w.z*a)}`,x[1]=`${Math.round(S.x*a)},${Math.round(S.y*a)},${Math.round(S.z*a)}`,x[2]=`${Math.round(_.x*a)},${Math.round(_.y*a)},${Math.round(_.z*a)}`,!(x[0]===x[1]||x[1]===x[2]||x[2]===x[0]))for(let A=0;A<3;A++){const P=(A+1)%3,C=x[A],U=x[P],D=qu[v[A]],E=qu[v[P]],L=`${C}_${U}`,Y=`${U}_${C}`,H=g.get(Y);H?(zh.dot(H.normal)<=l&&(y.push(D.x,D.y,D.z),y.push(E.x,E.y,E.z)),g.set(Y,null)):g.has(L)||g.set(L,{index0:p[A],index1:p[P],normal:zh.clone()})}}for(const M of g.values())if(M){const{index0:w,index1:S}=M;Wu.fromBufferAttribute(f,w),Xu.fromBufferAttribute(f,S),y.push(Wu.x,Wu.y,Wu.z),y.push(Xu.x,Xu.y,Xu.z)}this.setAttribute("position",new Xt(y,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Ur{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){gt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let r,a=this.getPoint(0),l=0;t.push(0);for(let u=1;u<=e;u++)r=this.getPoint(u/e),l+=r.distanceTo(a),t.push(l),a=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const r=this.getLengths();let a=0;const l=r.length;let u;t?u=t:u=e*r[l-1];let f=0,h=l-1,p;for(;f<=h;)if(a=Math.floor(f+(h-f)/2),p=r[a]-u,p<0)f=a+1;else if(p>0)h=a-1;else{h=a;break}if(a=h,r[a]===u)return a/(l-1);const v=r[a],g=r[a+1]-v,y=(u-v)/g;return(a+y)/(l-1)}getTangent(e,t){let a=e-1e-4,l=e+1e-4;a<0&&(a=0),l>1&&(l=1);const u=this.getPoint(a),f=this.getPoint(l),h=t||(u.isVector2?new Ve:new V);return h.copy(f).sub(u).normalize(),h}getTangentAt(e,t){const r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t=!1){const r=new V,a=[],l=[],u=[],f=new V,h=new Wt;for(let y=0;y<=e;y++){const M=y/e;a[y]=this.getTangentAt(M,new V)}l[0]=new V,u[0]=new V;let p=Number.MAX_VALUE;const v=Math.abs(a[0].x),x=Math.abs(a[0].y),g=Math.abs(a[0].z);v<=p&&(p=v,r.set(1,0,0)),x<=p&&(p=x,r.set(0,1,0)),g<=p&&r.set(0,0,1),f.crossVectors(a[0],r).normalize(),l[0].crossVectors(a[0],f),u[0].crossVectors(a[0],l[0]);for(let y=1;y<=e;y++){if(l[y]=l[y-1].clone(),u[y]=u[y-1].clone(),f.crossVectors(a[y-1],a[y]),f.length()>Number.EPSILON){f.normalize();const M=Math.acos(wt(a[y-1].dot(a[y]),-1,1));l[y].applyMatrix4(h.makeRotationAxis(f,M))}u[y].crossVectors(a[y],l[y])}if(t===!0){let y=Math.acos(wt(l[0].dot(l[e]),-1,1));y/=e,a[0].dot(f.crossVectors(l[0],l[e]))>0&&(y=-y);for(let M=1;M<=e;M++)l[M].applyMatrix4(h.makeRotationAxis(a[M],y*M)),u[M].crossVectors(a[M],l[M])}return{tangents:a,normals:l,binormals:u}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class a_ extends Ur{constructor(e=0,t=0,r=1,a=1,l=0,u=Math.PI*2,f=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=a,this.aStartAngle=l,this.aEndAngle=u,this.aClockwise=f,this.aRotation=h}getPoint(e,t=new Ve){const r=t,a=Math.PI*2;let l=this.aEndAngle-this.aStartAngle;const u=Math.abs(l)<Number.EPSILON;for(;l<0;)l+=a;for(;l>a;)l-=a;l<Number.EPSILON&&(u?l=0:l=a),this.aClockwise===!0&&!u&&(l===a?l=-a:l=l-a);const f=this.aStartAngle+e*l;let h=this.aX+this.xRadius*Math.cos(f),p=this.aY+this.yRadius*Math.sin(f);if(this.aRotation!==0){const v=Math.cos(this.aRotation),x=Math.sin(this.aRotation),g=h-this.aX,y=p-this.aY;h=g*v-y*x+this.aX,p=g*x+y*v+this.aY}return r.set(h,p)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class US extends a_{constructor(e,t,r,a,l,u){super(e,t,r,r,a,l,u),this.isArcCurve=!0,this.type="ArcCurve"}}function yp(){let s=0,e=0,t=0,r=0;function a(l,u,f,h){s=l,e=f,t=-3*l+3*u-2*f-h,r=2*l-2*u+f+h}return{initCatmullRom:function(l,u,f,h,p){a(u,f,p*(f-l),p*(h-u))},initNonuniformCatmullRom:function(l,u,f,h,p,v,x){let g=(u-l)/p-(f-l)/(p+v)+(f-u)/v,y=(f-u)/v-(h-u)/(v+x)+(h-f)/x;g*=v,y*=v,a(u,f,g,y)},calc:function(l){const u=l*l,f=u*l;return s+e*l+t*u+r*f}}}const Bg=new V,zg=new V,Hh=new yp,Gh=new yp,Vh=new yp;class Wd extends Ur{constructor(e=[],t=!1,r="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=a}getPoint(e,t=new V){const r=t,a=this.points,l=a.length,u=(l-(this.closed?0:1))*e;let f=Math.floor(u),h=u-f;this.closed?f+=f>0?0:(Math.floor(Math.abs(f)/l)+1)*l:h===0&&f===l-1&&(f=l-2,h=1);let p,v;this.closed||f>0?p=a[(f-1)%l]:(zg.subVectors(a[0],a[1]).add(a[0]),p=zg);const x=a[f%l],g=a[(f+1)%l];if(this.closed||f+2<l?v=a[(f+2)%l]:(Bg.subVectors(a[l-1],a[l-2]).add(a[l-1]),v=Bg),this.curveType==="centripetal"||this.curveType==="chordal"){const y=this.curveType==="chordal"?.5:.25;let M=Math.pow(p.distanceToSquared(x),y),w=Math.pow(x.distanceToSquared(g),y),S=Math.pow(g.distanceToSquared(v),y);w<1e-4&&(w=1),M<1e-4&&(M=w),S<1e-4&&(S=w),Hh.initNonuniformCatmullRom(p.x,x.x,g.x,v.x,M,w,S),Gh.initNonuniformCatmullRom(p.y,x.y,g.y,v.y,M,w,S),Vh.initNonuniformCatmullRom(p.z,x.z,g.z,v.z,M,w,S)}else this.curveType==="catmullrom"&&(Hh.initCatmullRom(p.x,x.x,g.x,v.x,this.tension),Gh.initCatmullRom(p.y,x.y,g.y,v.y,this.tension),Vh.initCatmullRom(p.z,x.z,g.z,v.z,this.tension));return r.set(Hh.calc(h),Gh.calc(h),Vh.calc(h)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(new V().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Hg(s,e,t,r,a){const l=(r-e)*.5,u=(a-t)*.5,f=s*s,h=s*f;return(2*t-2*r+l+u)*h+(-3*t+3*r-2*l-u)*f+l*s+t}function OS(s,e){const t=1-s;return t*t*e}function FS(s,e){return 2*(1-s)*s*e}function kS(s,e){return s*s*e}function tl(s,e,t,r){return OS(s,e)+FS(s,t)+kS(s,r)}function BS(s,e){const t=1-s;return t*t*t*e}function zS(s,e){const t=1-s;return 3*t*t*s*e}function HS(s,e){return 3*(1-s)*s*s*e}function GS(s,e){return s*s*s*e}function nl(s,e,t,r,a){return BS(s,e)+zS(s,t)+HS(s,r)+GS(s,a)}class VS extends Ur{constructor(e=new Ve,t=new Ve,r=new Ve,a=new Ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=a}getPoint(e,t=new Ve){const r=t,a=this.v0,l=this.v1,u=this.v2,f=this.v3;return r.set(nl(e,a.x,l.x,u.x,f.x),nl(e,a.y,l.y,u.y,f.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class WS extends Ur{constructor(e=new V,t=new V,r=new V,a=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=a}getPoint(e,t=new V){const r=t,a=this.v0,l=this.v1,u=this.v2,f=this.v3;return r.set(nl(e,a.x,l.x,u.x,f.x),nl(e,a.y,l.y,u.y,f.y),nl(e,a.z,l.z,u.z,f.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class XS extends Ur{constructor(e=new Ve,t=new Ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ve){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qS extends Ur{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class YS extends Ur{constructor(e=new Ve,t=new Ve,r=new Ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new Ve){const r=t,a=this.v0,l=this.v1,u=this.v2;return r.set(tl(e,a.x,l.x,u.x),tl(e,a.y,l.y,u.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Sp extends Ur{constructor(e=new V,t=new V,r=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new V){const r=t,a=this.v0,l=this.v1,u=this.v2;return r.set(tl(e,a.x,l.x,u.x),tl(e,a.y,l.y,u.y),tl(e,a.z,l.z,u.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $S extends Ur{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ve){const r=t,a=this.points,l=(a.length-1)*e,u=Math.floor(l),f=l-u,h=a[u===0?u:u-1],p=a[u],v=a[u>a.length-2?a.length-1:u+1],x=a[u>a.length-3?a.length-1:u+2];return r.set(Hg(f,h.x,p.x,v.x,x.x),Hg(f,h.y,p.y,v.y,x.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(a.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(new Ve().fromArray(a))}return this}}var jS=Object.freeze({__proto__:null,ArcCurve:US,CatmullRomCurve3:Wd,CubicBezierCurve:VS,CubicBezierCurve3:WS,EllipseCurve:a_,LineCurve:XS,LineCurve3:qS,QuadraticBezierCurve:YS,QuadraticBezierCurve3:Sp,SplineCurve:$S});class Di extends Dn{constructor(e=1,t=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:a};const l=e/2,u=t/2,f=Math.floor(r),h=Math.floor(a),p=f+1,v=h+1,x=e/f,g=t/h,y=[],M=[],w=[],S=[];for(let _=0;_<v;_++){const A=_*g-u;for(let P=0;P<p;P++){const C=P*x-l;M.push(C,-A,0),w.push(0,0,1),S.push(P/f),S.push(1-_/h)}}for(let _=0;_<h;_++)for(let A=0;A<f;A++){const P=A+p*_,C=A+p*(_+1),U=A+1+p*(_+1),D=A+1+p*_;y.push(P,C,D),y.push(C,U,D)}this.setIndex(y),this.setAttribute("position",new Xt(M,3)),this.setAttribute("normal",new Xt(w,3)),this.setAttribute("uv",new Xt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Di(e.width,e.height,e.widthSegments,e.heightSegments)}}class sr extends Dn{constructor(e=1,t=32,r=16,a=0,l=Math.PI*2,u=0,f=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:a,phiLength:l,thetaStart:u,thetaLength:f},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const h=Math.min(u+f,Math.PI);let p=0;const v=[],x=new V,g=new V,y=[],M=[],w=[],S=[];for(let _=0;_<=r;_++){const A=[],P=_/r,C=u+P*f,U=e*Math.cos(C),D=Math.sqrt(e*e-U*U);let E=0;_===0&&u===0?E=.5/t:_===r&&h===Math.PI&&(E=-.5/t);for(let L=0;L<=t;L++){const Y=L/t,H=a+Y*l;x.x=-D*Math.cos(H),x.y=U,x.z=D*Math.sin(H),M.push(x.x,x.y,x.z),g.copy(x).normalize(),w.push(g.x,g.y,g.z),S.push(Y+E,1-P),A.push(p++)}v.push(A)}for(let _=0;_<r;_++)for(let A=0;A<t;A++){const P=v[_][A+1],C=v[_][A],U=v[_+1][A],D=v[_+1][A+1];(_!==0||u>0)&&y.push(P,C,D),(_!==r-1||h<Math.PI)&&y.push(C,U,D)}this.setIndex(y),this.setAttribute("position",new Xt(M,3)),this.setAttribute("normal",new Xt(w,3)),this.setAttribute("uv",new Xt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Xs extends Dn{constructor(e=1,t=.4,r=12,a=48,l=Math.PI*2,u=0,f=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:a,arc:l,thetaStart:u,thetaLength:f},r=Math.floor(r),a=Math.floor(a);const h=[],p=[],v=[],x=[],g=new V,y=new V,M=new V;for(let w=0;w<=r;w++){const S=u+w/r*f;for(let _=0;_<=a;_++){const A=_/a*l;y.x=(e+t*Math.cos(S))*Math.cos(A),y.y=(e+t*Math.cos(S))*Math.sin(A),y.z=t*Math.sin(S),p.push(y.x,y.y,y.z),g.x=e*Math.cos(A),g.y=e*Math.sin(A),M.subVectors(y,g).normalize(),v.push(M.x,M.y,M.z),x.push(_/a),x.push(w/r)}}for(let w=1;w<=r;w++)for(let S=1;S<=a;S++){const _=(a+1)*w+S-1,A=(a+1)*(w-1)+S-1,P=(a+1)*(w-1)+S,C=(a+1)*w+S;h.push(_,A,C),h.push(A,P,C)}this.setIndex(h),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xs(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class il extends Dn{constructor(e=new Sp(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,r=1,a=8,l=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:r,radialSegments:a,closed:l};const u=e.computeFrenetFrames(t,l);this.tangents=u.tangents,this.normals=u.normals,this.binormals=u.binormals;const f=new V,h=new V,p=new Ve;let v=new V;const x=[],g=[],y=[],M=[];w(),this.setIndex(M),this.setAttribute("position",new Xt(x,3)),this.setAttribute("normal",new Xt(g,3)),this.setAttribute("uv",new Xt(y,2));function w(){for(let P=0;P<t;P++)S(P);S(l===!1?t:0),A(),_()}function S(P){v=e.getPointAt(P/t,v);const C=u.normals[P],U=u.binormals[P];for(let D=0;D<=a;D++){const E=D/a*Math.PI*2,L=Math.sin(E),Y=-Math.cos(E);h.x=Y*C.x+L*U.x,h.y=Y*C.y+L*U.y,h.z=Y*C.z+L*U.z,h.normalize(),g.push(h.x,h.y,h.z),f.x=v.x+r*h.x,f.y=v.y+r*h.y,f.z=v.z+r*h.z,x.push(f.x,f.y,f.z)}}function _(){for(let P=1;P<=t;P++)for(let C=1;C<=a;C++){const U=(a+1)*(P-1)+(C-1),D=(a+1)*P+(C-1),E=(a+1)*P+C,L=(a+1)*(P-1)+C;M.push(U,D,L),M.push(D,E,L)}}function A(){for(let P=0;P<=t;P++)for(let C=0;C<=a;C++)p.x=P/t,p.y=C/a,y.push(p.x,p.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new il(new jS[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function ja(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const a=s[t][r];if(Gg(a))a.isRenderTargetTexture?(gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=a.clone();else if(Array.isArray(a))if(Gg(a[0])){const l=[];for(let u=0,f=a.length;u<f;u++)l[u]=a[u].clone();e[t][r]=l}else e[t][r]=a.slice();else e[t][r]=a}}return e}function Kn(s){const e={};for(let t=0;t<s.length;t++){const r=ja(s[t]);for(const a in r)e[a]=r[a]}return e}function Gg(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function KS(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function o_(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}const ul={clone:ja,merge:Kn};var ZS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,QS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qn extends Ir{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ZS,this.fragmentShader=QS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ja(e.uniforms),this.uniformsGroups=KS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const u=this.uniforms[a].value;u&&u.isTexture?t.uniforms[a]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[a]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[a]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[a]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[a]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[a]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[a]={type:"m4",value:u.toArray()}:t.uniforms[a]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const r in e.uniforms){const a=e.uniforms[r];switch(this.uniforms[r]={},a.type){case"t":this.uniforms[r].value=t[a.value]||null;break;case"c":this.uniforms[r].value=new mt().setHex(a.value);break;case"v2":this.uniforms[r].value=new Ve().fromArray(a.value);break;case"v3":this.uniforms[r].value=new V().fromArray(a.value);break;case"v4":this.uniforms[r].value=new ln().fromArray(a.value);break;case"m3":this.uniforms[r].value=new St().fromArray(a.value);break;case"m4":this.uniforms[r].value=new Wt().fromArray(a.value);break;default:this.uniforms[r].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class l_ extends Qn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Mi extends Ir{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gc,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Yi extends Mi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ve(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Wa('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Wa('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class JS extends Ir{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gc,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dr,this.combine=np,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class eM extends Ir{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class tM extends Ir{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Pc extends un{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class nM extends Pc{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Wh=new Wt,Vg=new V,Wg=new V;class Mp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=yi,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ll,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new ln(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Vg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vg),Wg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,a){Wh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(Wh,e.coordinateSystem,e.reversedDepth);const l=this._frameExtents,u=a?a.z/l.x:1,f=a?a.w/l.y:1,h=a?a.x/l.x:0,p=a?a.y/l.y:0;e.coordinateSystem===ol||e.reversedDepth?t.set(.5*u,0,0,.5*u+h,0,.5*f,0,.5*f+p,0,0,1,0,0,0,0,1):t.set(.5*u,0,0,.5*u+h,0,.5*f,0,.5*f+p,0,0,.5,.5,0,0,0,1),t.multiply(Wh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Yu=new V,$u=new _s,tr=new V;class u_ extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Yu,$u,tr),tr.x===1&&tr.y===1&&tr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yu,$u,tr.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){super.updateWorldMatrix(e,t,r),this.matrixWorld.decompose(Yu,$u,tr),tr.x===1&&tr.y===1&&tr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yu,$u,tr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ls=new V,Xg=new Ve,qg=new Ve;class xi extends u_{constructor(e=50,t=1,r=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Sc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(el*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sc*2*Math.atan(Math.tan(el*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,Xg,qg),t.subVectors(qg,Xg)}setViewOffset(e,t,r,a,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(el*.5*this.fov)/this.zoom,r=2*t,a=this.aspect*r,l=-.5*a;const u=this.view;if(this.view!==null&&this.view.enabled){const h=u.fullWidth,p=u.fullHeight;l+=u.offsetX*a/h,t-=u.offsetY*r/p,a*=u.width/h,r*=u.height/p}const f=this.filmOffset;f!==0&&(l+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+a,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class iM extends Mp{constructor(){super(new xi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,r=Sc*2*e.angle*this.focus,a=this.mapSize.width/this.mapSize.height*this.aspect,l=e.distance||t.far;(r!==t.fov||a!==t.aspect||l!==t.far)&&(t.fov=r,t.aspect=a,t.far=l,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class rM extends Pc{constructor(e,t,r=0,a=Math.PI/3,l=0,u=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.distance=r,this.angle=a,this.penumbra=l,this.decay=u,this.map=null,this.shadow=new iM}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class sM extends Mp{constructor(){super(new xi(90,1,.5,500)),this.isPointLightShadow=!0}}class aM extends Pc{constructor(e,t,r=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=a,this.shadow=new sM}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Ep extends u_{constructor(e=-1,t=1,r=1,a=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=a,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,a,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let l=r-e,u=r+e,f=a+t,h=a-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,u=l+p*this.view.width,f-=v*this.view.offsetY,h=f-v*this.view.height}this.projectionMatrix.makeOrthographic(l,u,f,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class oM extends Mp{constructor(){super(new Ep(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yg extends Pc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new oM}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Ia=-90,Ua=1;class Xd extends un{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new xi(Ia,Ua,e,t);a.layers=this.layers,this.add(a);const l=new xi(Ia,Ua,e,t);l.layers=this.layers,this.add(l);const u=new xi(Ia,Ua,e,t);u.layers=this.layers,this.add(u);const f=new xi(Ia,Ua,e,t);f.layers=this.layers,this.add(f);const h=new xi(Ia,Ua,e,t);h.layers=this.layers,this.add(h);const p=new xi(Ia,Ua,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,a,l,u,f,h]=t;for(const p of t)this.remove(p);if(e===qi)r.up.set(0,1,0),r.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===ol)r.up.set(0,-1,0),r.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,f,h,p,v]=this.children,x=e.getRenderTarget(),g=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const w=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let S=!1;e.isWebGLRenderer===!0?S=e.state.buffers.depth.getReversed():S=e.reversedDepthBuffer,e.setRenderTarget(r,0,a),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(r,1,a),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(r,2,a),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(r,3,a),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(r,4,a),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),r.texture.mipmapsAutoUpdate=w,e.setRenderTarget(r,5,a),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,v),e.setRenderTarget(x,g,y),e.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class lM extends xi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class uM{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=cM.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function cM(){this._document.hidden===!1&&this.reset()}class $g{constructor(e=1,t=0,r=0){this.radius=e,this.phi=t,this.theta=r}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=wt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(wt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class fM extends xs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function jg(s,e,t,r){const a=hM(r);switch(t){case Fv:return s*e;case hp:return s*e/a.components*a.byteLength;case dp:return s*e/a.components*a.byteLength;case Ws:return s*e*2/a.components*a.byteLength;case pp:return s*e*2/a.components*a.byteLength;case kv:return s*e*3/a.components*a.byteLength;case ur:return s*e*4/a.components*a.byteLength;case mp:return s*e*4/a.components*a.byteLength;case rc:case sc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ac:case oc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case dd:case md:return Math.max(s,16)*Math.max(e,8)/4;case hd:case pd:return Math.max(s,8)*Math.max(e,8)/2;case gd:case vd:case xd:case yd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case _d:case pc:case Sd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Md:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ed:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case wd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Td:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case bd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ad:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Rd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Cd:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Pd:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ld:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Nd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Dd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Id:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ud:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Od:case Fd:case kd:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Bd:case zd:return Math.ceil(s/4)*Math.ceil(e/4)*8;case mc:case Hd:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hM(s){switch(s){case yi:case Dv:return{byteLength:1,components:1};case al:case Iv:case ci:return{byteLength:2,components:1};case cp:case fp:return{byteLength:2,components:4};case fr:case up:case Xi:return{byteLength:4,components:1};case Uv:case Ov:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tp}}));typeof window<"u"&&(window.__THREE__?gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function c_(){let s=null,e=!1,t=null,r=null;function a(l,u){r=s.requestAnimationFrame(a),t(l,u)}return{start:function(){e!==!0&&t!==null&&s!==null&&(r=s.requestAnimationFrame(a),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function dM(s){const e=new WeakMap;function t(f,h){const p=f.array,v=f.usage,x=p.byteLength,g=s.createBuffer();s.bindBuffer(h,g),s.bufferData(h,p,v),f.onUploadCallback();let y;if(p instanceof Float32Array)y=s.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)y=s.HALF_FLOAT;else if(p instanceof Uint16Array)f.isFloat16BufferAttribute?y=s.HALF_FLOAT:y=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=s.SHORT;else if(p instanceof Uint32Array)y=s.UNSIGNED_INT;else if(p instanceof Int32Array)y=s.INT;else if(p instanceof Int8Array)y=s.BYTE;else if(p instanceof Uint8Array)y=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:g,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:f.version,size:x}}function r(f,h,p){const v=h.array,x=h.updateRanges;if(s.bindBuffer(p,f),x.length===0)s.bufferSubData(p,0,v);else{x.sort((y,M)=>y.start-M.start);let g=0;for(let y=1;y<x.length;y++){const M=x[g],w=x[y];w.start<=M.start+M.count+1?M.count=Math.max(M.count,w.start+w.count-M.start):(++g,x[g]=w)}x.length=g+1;for(let y=0,M=x.length;y<M;y++){const w=x[y];s.bufferSubData(p,w.start*v.BYTES_PER_ELEMENT,v,w.start,w.count)}h.clearUpdateRanges()}h.onUploadCallback()}function a(f){return f.isInterleavedBufferAttribute&&(f=f.data),e.get(f)}function l(f){f.isInterleavedBufferAttribute&&(f=f.data);const h=e.get(f);h&&(s.deleteBuffer(h.buffer),e.delete(f))}function u(f,h){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const v=e.get(f);(!v||v.version<f.version)&&e.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const p=e.get(f);if(p===void 0)e.set(f,t(f,h));else if(p.version<f.version){if(p.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,f,h),p.version=f.version}}return{get:a,remove:l,update:u}}var pM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mM=`#ifdef USE_ALPHAHASH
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
#endif`,gM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_M=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yM=`#ifdef USE_AOMAP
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
#endif`,SM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,MM=`#ifdef USE_BATCHING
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
#endif`,EM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,TM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,AM=`#ifdef USE_IRIDESCENCE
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
#endif`,RM=`#ifdef USE_BUMPMAP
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
#endif`,CM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,PM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,LM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,NM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,DM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,IM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,UM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,OM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,FM=`#define PI 3.141592653589793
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
} // validated`,kM=`vec3 transformedNormal = objectNormal;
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
#endif`,BM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,HM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,GM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,VM="gl_FragColor = linearToOutputTexel( gl_FragColor );",WM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,XM=`#ifdef USE_ENVMAP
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
#endif`,qM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,YM=`#ifdef USE_ENVMAP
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
#endif`,$M=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jM=`#ifdef USE_ENVMAP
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
#endif`,KM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ZM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,QM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,JM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e1=`#ifdef USE_GRADIENTMAP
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
}`,t1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,s1=`#ifdef USE_ENVMAP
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
#endif`,a1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c1=`PhysicalMaterial material;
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
#endif`,f1=`uniform sampler2D dfgLUT;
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
}`,h1=`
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
#endif`,d1=`#if defined( RE_IndirectDiffuse )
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
#endif`,p1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,g1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,E1=`#if defined( USE_POINTS_UV )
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
#endif`,w1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A1=`#if defined( USE_MORPHCOLORS )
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
#endif`,R1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C1=`#ifdef USE_MORPHTARGETS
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
#endif`,P1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,N1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,O1=`#ifdef USE_NORMALMAP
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
#endif`,F1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q1=`float getShadowMask() {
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
}`,J1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eE=`#ifdef USE_SKINNING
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
#endif`,tE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nE=`#ifdef USE_SKINNING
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
#endif`,iE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,aE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,oE=`#ifdef USE_TRANSMISSION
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
#endif`,lE=`#ifdef USE_TRANSMISSION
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
#endif`,uE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pE=`uniform sampler2D t2D;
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
}`,mE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gE=`uniform float backgroundBlurriness;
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
}`,vE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_E=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xE=`#include <common>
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
}`,yE=`#if DEPTH_PACKING == 3200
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
}`,SE=`#define DISTANCE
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
}`,ME=`#define DISTANCE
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
}`,EE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TE=`uniform float scale;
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
}`,bE=`uniform vec3 diffuse;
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
}`,AE=`#include <common>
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
}`,RE=`uniform vec3 diffuse;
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
}`,CE=`#define LAMBERT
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
}`,PE=`#define LAMBERT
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
}`,LE=`#define MATCAP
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
}`,NE=`#define MATCAP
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
}`,DE=`#define NORMAL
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
}`,IE=`#define NORMAL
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
}`,UE=`#define PHONG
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
}`,OE=`#define PHONG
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
}`,FE=`#define STANDARD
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
}`,kE=`#define STANDARD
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
}`,BE=`#define TOON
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
}`,zE=`#define TOON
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
}`,HE=`uniform float size;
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
}`,GE=`uniform vec3 diffuse;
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
}`,VE=`#include <common>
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
}`,WE=`uniform vec3 color;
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
}`,XE=`uniform float rotation;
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
}`,qE=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:pM,alphahash_pars_fragment:mM,alphamap_fragment:gM,alphamap_pars_fragment:vM,alphatest_fragment:_M,alphatest_pars_fragment:xM,aomap_fragment:yM,aomap_pars_fragment:SM,batching_pars_vertex:MM,batching_vertex:EM,begin_vertex:wM,beginnormal_vertex:TM,bsdfs:bM,iridescence_fragment:AM,bumpmap_pars_fragment:RM,clipping_planes_fragment:CM,clipping_planes_pars_fragment:PM,clipping_planes_pars_vertex:LM,clipping_planes_vertex:NM,color_fragment:DM,color_pars_fragment:IM,color_pars_vertex:UM,color_vertex:OM,common:FM,defaultnormal_vertex:kM,displacementmap_pars_vertex:BM,displacementmap_vertex:zM,emissivemap_fragment:HM,emissivemap_pars_fragment:GM,colorspace_fragment:VM,colorspace_pars_fragment:WM,envmap_fragment:XM,envmap_common_pars_fragment:qM,envmap_pars_fragment:YM,envmap_pars_vertex:$M,envmap_physical_pars_fragment:s1,envmap_vertex:jM,fog_vertex:KM,fog_pars_vertex:ZM,fog_fragment:QM,fog_pars_fragment:JM,gradientmap_pars_fragment:e1,lightmap_pars_fragment:t1,lights_lambert_fragment:n1,lights_lambert_pars_fragment:i1,lights_pars_begin:r1,lights_toon_fragment:a1,lights_toon_pars_fragment:o1,lights_phong_fragment:l1,lights_phong_pars_fragment:u1,lights_physical_fragment:c1,lights_physical_pars_fragment:f1,lights_fragment_begin:h1,lights_fragment_maps:d1,lights_fragment_end:p1,lightprobes_pars_fragment:m1,logdepthbuf_fragment:g1,logdepthbuf_pars_fragment:v1,logdepthbuf_pars_vertex:_1,logdepthbuf_vertex:x1,map_fragment:y1,map_pars_fragment:S1,map_particle_fragment:M1,map_particle_pars_fragment:E1,metalnessmap_fragment:w1,metalnessmap_pars_fragment:T1,morphinstance_vertex:b1,morphcolor_vertex:A1,morphnormal_vertex:R1,morphtarget_pars_vertex:C1,morphtarget_vertex:P1,normal_fragment_begin:L1,normal_fragment_maps:N1,normal_pars_fragment:D1,normal_pars_vertex:I1,normal_vertex:U1,normalmap_pars_fragment:O1,clearcoat_normal_fragment_begin:F1,clearcoat_normal_fragment_maps:k1,clearcoat_pars_fragment:B1,iridescence_pars_fragment:z1,opaque_fragment:H1,packing:G1,premultiplied_alpha_fragment:V1,project_vertex:W1,dithering_fragment:X1,dithering_pars_fragment:q1,roughnessmap_fragment:Y1,roughnessmap_pars_fragment:$1,shadowmap_pars_fragment:j1,shadowmap_pars_vertex:K1,shadowmap_vertex:Z1,shadowmask_pars_fragment:Q1,skinbase_vertex:J1,skinning_pars_vertex:eE,skinning_vertex:tE,skinnormal_vertex:nE,specularmap_fragment:iE,specularmap_pars_fragment:rE,tonemapping_fragment:sE,tonemapping_pars_fragment:aE,transmission_fragment:oE,transmission_pars_fragment:lE,uv_pars_fragment:uE,uv_pars_vertex:cE,uv_vertex:fE,worldpos_vertex:hE,background_vert:dE,background_frag:pE,backgroundCube_vert:mE,backgroundCube_frag:gE,cube_vert:vE,cube_frag:_E,depth_vert:xE,depth_frag:yE,distance_vert:SE,distance_frag:ME,equirect_vert:EE,equirect_frag:wE,linedashed_vert:TE,linedashed_frag:bE,meshbasic_vert:AE,meshbasic_frag:RE,meshlambert_vert:CE,meshlambert_frag:PE,meshmatcap_vert:LE,meshmatcap_frag:NE,meshnormal_vert:DE,meshnormal_frag:IE,meshphong_vert:UE,meshphong_frag:OE,meshphysical_vert:FE,meshphysical_frag:kE,meshtoon_vert:BE,meshtoon_frag:zE,points_vert:HE,points_frag:GE,shadow_vert:VE,shadow_frag:WE,sprite_vert:XE,sprite_frag:qE},$e={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},ar={basic:{uniforms:Kn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:Kn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new mt(0)},envMapIntensity:{value:1}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:Kn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:Kn([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:Kn([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new mt(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:Kn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:Kn([$e.points,$e.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:Kn([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:Kn([$e.common,$e.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:Kn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:Kn([$e.sprite,$e.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distance:{uniforms:Kn([$e.common,$e.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distance_vert,fragmentShader:Et.distance_frag},shadow:{uniforms:Kn([$e.lights,$e.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};ar.physical={uniforms:Kn([ar.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new St},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};const ju={r:0,b:0,g:0},YE=new Wt,f_=new St;f_.set(-1,0,0,0,1,0,0,0,1);function $E(s,e,t,r,a,l){const u=new mt(0);let f=a===!0?0:1,h,p,v=null,x=0,g=null;function y(A){let P=A.isScene===!0?A.background:null;if(P&&P.isTexture){const C=A.backgroundBlurriness>0;P=e.get(P,C)}return P}function M(A){let P=!1;const C=y(A);C===null?S(u,f):C&&C.isColor&&(S(C,1),P=!0);const U=s.xr.getEnvironmentBlendMode();U==="additive"?t.buffers.color.setClear(0,0,0,1,l):U==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,l),(s.autoClear||P)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function w(A,P){const C=y(P);C&&C.isCubeTexture?(p===void 0&&(p=new je(new Nn(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:ja(ar.backgroundCube.uniforms),vertexShader:ar.backgroundCube.vertexShader,fragmentShader:ar.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(U,D,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),p.material.uniforms.envMap.value=C,p.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(YE.makeRotationFromEuler(P.backgroundRotation)).transpose(),C.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(f_),p.material.toneMapped=Dt.getTransfer(C.colorSpace)!==Vt,(v!==C||x!==C.version||g!==s.toneMapping)&&(p.material.needsUpdate=!0,v=C,x=C.version,g=s.toneMapping),p.layers.enableAll(),A.unshift(p,p.geometry,p.material,0,0,null)):C&&C.isTexture&&(h===void 0&&(h=new je(new Di(2,2),new Qn({name:"BackgroundMaterial",uniforms:ja(ar.background.uniforms),vertexShader:ar.background.vertexShader,fragmentShader:ar.background.fragmentShader,side:Vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=C,h.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,h.material.toneMapped=Dt.getTransfer(C.colorSpace)!==Vt,C.matrixAutoUpdate===!0&&C.updateMatrix(),h.material.uniforms.uvTransform.value.copy(C.matrix),(v!==C||x!==C.version||g!==s.toneMapping)&&(h.material.needsUpdate=!0,v=C,x=C.version,g=s.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null))}function S(A,P){A.getRGB(ju,o_(s)),t.buffers.color.setClear(ju.r,ju.g,ju.b,P,l)}function _(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return u},setClearColor:function(A,P=1){u.set(A),f=P,S(u,f)},getClearAlpha:function(){return f},setClearAlpha:function(A){f=A,S(u,f)},render:M,addToRenderList:w,dispose:_}}function jE(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},a=g(null);let l=a,u=!1;function f(j,re,ue,O,ne){let fe=!1;const Z=x(j,O,ue,re);l!==Z&&(l=Z,p(l.object)),fe=y(j,O,ue,ne),fe&&M(j,O,ue,ne),ne!==null&&e.update(ne,s.ELEMENT_ARRAY_BUFFER),(fe||u)&&(u=!1,C(j,re,ue,O),ne!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ne).buffer))}function h(){return s.createVertexArray()}function p(j){return s.bindVertexArray(j)}function v(j){return s.deleteVertexArray(j)}function x(j,re,ue,O){const ne=O.wireframe===!0;let fe=r[re.id];fe===void 0&&(fe={},r[re.id]=fe);const Z=j.isInstancedMesh===!0?j.id:0;let Q=fe[Z];Q===void 0&&(Q={},fe[Z]=Q);let G=Q[ue.id];G===void 0&&(G={},Q[ue.id]=G);let te=G[ne];return te===void 0&&(te=g(h()),G[ne]=te),te}function g(j){const re=[],ue=[],O=[];for(let ne=0;ne<t;ne++)re[ne]=0,ue[ne]=0,O[ne]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:re,enabledAttributes:ue,attributeDivisors:O,object:j,attributes:{},index:null}}function y(j,re,ue,O){const ne=l.attributes,fe=re.attributes;let Z=0;const Q=ue.getAttributes();for(const G in Q)if(Q[G].location>=0){const I=ne[G];let ae=fe[G];if(ae===void 0&&(G==="instanceMatrix"&&j.instanceMatrix&&(ae=j.instanceMatrix),G==="instanceColor"&&j.instanceColor&&(ae=j.instanceColor)),I===void 0||I.attribute!==ae||ae&&I.data!==ae.data)return!0;Z++}return l.attributesNum!==Z||l.index!==O}function M(j,re,ue,O){const ne={},fe=re.attributes;let Z=0;const Q=ue.getAttributes();for(const G in Q)if(Q[G].location>=0){let I=fe[G];I===void 0&&(G==="instanceMatrix"&&j.instanceMatrix&&(I=j.instanceMatrix),G==="instanceColor"&&j.instanceColor&&(I=j.instanceColor));const ae={};ae.attribute=I,I&&I.data&&(ae.data=I.data),ne[G]=ae,Z++}l.attributes=ne,l.attributesNum=Z,l.index=O}function w(){const j=l.newAttributes;for(let re=0,ue=j.length;re<ue;re++)j[re]=0}function S(j){_(j,0)}function _(j,re){const ue=l.newAttributes,O=l.enabledAttributes,ne=l.attributeDivisors;ue[j]=1,O[j]===0&&(s.enableVertexAttribArray(j),O[j]=1),ne[j]!==re&&(s.vertexAttribDivisor(j,re),ne[j]=re)}function A(){const j=l.newAttributes,re=l.enabledAttributes;for(let ue=0,O=re.length;ue<O;ue++)re[ue]!==j[ue]&&(s.disableVertexAttribArray(ue),re[ue]=0)}function P(j,re,ue,O,ne,fe,Z){Z===!0?s.vertexAttribIPointer(j,re,ue,ne,fe):s.vertexAttribPointer(j,re,ue,O,ne,fe)}function C(j,re,ue,O){w();const ne=O.attributes,fe=ue.getAttributes(),Z=re.defaultAttributeValues;for(const Q in fe){const G=fe[Q];if(G.location>=0){let te=ne[Q];if(te===void 0&&(Q==="instanceMatrix"&&j.instanceMatrix&&(te=j.instanceMatrix),Q==="instanceColor"&&j.instanceColor&&(te=j.instanceColor)),te!==void 0){const I=te.normalized,ae=te.itemSize,Ie=e.get(te);if(Ie===void 0)continue;const ie=Ie.buffer,ge=Ie.type,be=Ie.bytesPerElement,Oe=ge===s.INT||ge===s.UNSIGNED_INT||te.gpuType===up;if(te.isInterleavedBufferAttribute){const ee=te.data,Te=ee.isInterleavedBuffer===!0?ee.stride:ee.itemSize,Ye=te.offset;if(ee.isInstancedInterleavedBuffer||ee.isInstancedBufferAttribute){for(let ke=0;ke<G.locationSize;ke++)_(G.location+ke,ee.meshPerAttribute);j.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ke=0;ke<G.locationSize;ke++)S(G.location+ke);s.bindBuffer(s.ARRAY_BUFFER,ie);for(let ke=0;ke<G.locationSize;ke++)P(G.location+ke,ae/G.locationSize,ge,I,Te*be,(Ye+ae/G.locationSize*ke)*be,Oe)}else{if(te.isInstancedBufferAttribute){for(let ee=0;ee<G.locationSize;ee++)_(G.location+ee,te.meshPerAttribute);j.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ee=0;ee<G.locationSize;ee++)S(G.location+ee);s.bindBuffer(s.ARRAY_BUFFER,ie);for(let ee=0;ee<G.locationSize;ee++)P(G.location+ee,ae/G.locationSize,ge,I,ae*be,ae/G.locationSize*ee*be,Oe)}}else if(Z!==void 0){const I=Z[Q];if(I!==void 0)switch(I.length){case 2:s.vertexAttrib2fv(G.location,I);break;case 3:s.vertexAttrib3fv(G.location,I);break;case 4:s.vertexAttrib4fv(G.location,I);break;default:s.vertexAttrib1fv(G.location,I)}}}}A()}function U(){Y();for(const j in r){const re=r[j];for(const ue in re){const O=re[ue];for(const ne in O){const fe=O[ne];for(const Z in fe)v(fe[Z].object),delete fe[Z];delete O[ne]}}delete r[j]}}function D(j){if(r[j.id]===void 0)return;const re=r[j.id];for(const ue in re){const O=re[ue];for(const ne in O){const fe=O[ne];for(const Z in fe)v(fe[Z].object),delete fe[Z];delete O[ne]}}delete r[j.id]}function E(j){for(const re in r){const ue=r[re];for(const O in ue){const ne=ue[O];if(ne[j.id]===void 0)continue;const fe=ne[j.id];for(const Z in fe)v(fe[Z].object),delete fe[Z];delete ne[j.id]}}}function L(j){for(const re in r){const ue=r[re],O=j.isInstancedMesh===!0?j.id:0,ne=ue[O];if(ne!==void 0){for(const fe in ne){const Z=ne[fe];for(const Q in Z)v(Z[Q].object),delete Z[Q];delete ne[fe]}delete ue[O],Object.keys(ue).length===0&&delete r[re]}}}function Y(){H(),u=!0,l!==a&&(l=a,p(l.object))}function H(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:f,reset:Y,resetDefaultState:H,dispose:U,releaseStatesOfGeometry:D,releaseStatesOfObject:L,releaseStatesOfProgram:E,initAttributes:w,enableAttribute:S,disableUnusedAttributes:A}}function KE(s,e,t){let r;function a(h){r=h}function l(h,p){s.drawArrays(r,h,p),t.update(p,r,1)}function u(h,p,v){v!==0&&(s.drawArraysInstanced(r,h,p,v),t.update(p,r,v))}function f(h,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,h,0,p,0,v);let g=0;for(let y=0;y<v;y++)g+=p[y];t.update(g,r,1)}this.setMode=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=f}function ZE(s,e,t,r){let a;function l(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");a=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function u(E){return!(E!==ur&&r.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(E){const L=E===ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==yi&&E!==Xi&&!L&&r.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function h(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const v=h(p);v!==p&&(gt("WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const x=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=t.logarithmicDepthBuffer===!0&&x===!1;t.reversedDepthBuffer===!0&&x===!1&&gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&x===!0&&gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const y=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_TEXTURE_SIZE),S=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),A=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),P=s.getParameter(s.MAX_VARYING_VECTORS),C=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),U=s.getParameter(s.MAX_SAMPLES),D=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:u,textureTypeReadable:f,precision:p,logarithmicDepthBuffer:g,reversedDepthBuffer:x,maxTextures:y,maxVertexTextures:M,maxTextureSize:w,maxCubemapSize:S,maxAttributes:_,maxVertexUniforms:A,maxVaryings:P,maxFragmentUniforms:C,maxSamples:U,samples:D}}function QE(s){const e=this;let t=null,r=0,a=!1,l=!1;const u=new Rr,f=new St,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(x,g){const y=x.length!==0||g||r!==0||a;return a=g,r=x.length,y},this.beginShadows=function(){l=!0,v(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(x,g){t=v(x,g,0)},this.setState=function(x,g,y){const M=x.clippingPlanes,w=x.clipIntersection,S=x.clipShadows,_=s.get(x);if(!a||M===null||M.length===0||l&&!S)l?v(null):p();else{const A=l?0:r,P=A*4;let C=_.clippingState||null;h.value=C,C=v(M,g,P,y);for(let U=0;U!==P;++U)C[U]=t[U];_.clippingState=C,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=A}};function p(){h.value!==t&&(h.value=t,h.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(x,g,y,M){const w=x!==null?x.length:0;let S=null;if(w!==0){if(S=h.value,M!==!0||S===null){const _=y+w*4,A=g.matrixWorldInverse;f.getNormalMatrix(A),(S===null||S.length<_)&&(S=new Float32Array(_));for(let P=0,C=y;P!==w;++P,C+=4)u.copy(x[P]).applyMatrix4(A,f),u.normal.toArray(S,C),S[C+3]=u.constant}h.value=S,h.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,S}}class wp extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},a=[r,r,r,r,r,r];this.texture=new n_(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Nn(5,5,5),l=new Qn({name:"CubemapFromEquirect",uniforms:ja(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Jn,blending:Gs});l.uniforms.tEquirect.value=t;const u=new je(a,l),f=t.minFilter;return t.minFilter===ds&&(t.minFilter=ui),new Xd(1,10,this).update(e,u),t.minFilter=f,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,r=!0,a=!0){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,a);e.setRenderTarget(l)}}const Kg=256,JE=3,ew=20,h_=256,d_=16,tw=3,nw=new V,iw=new mt;class cl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xd(1,10,null),this._boxMesh=new je(new Nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,r=.1,a=100,l={}){const{size:u=256,position:f=nw}=l,h=this._renderer;this._setSize(u);const p=this._allocateTarget(),v=this._getSourceTarget(!0);t>0&&(v.texture.mipmapsAutoUpdate=!1);const x=h.autoClear,g=h.autoClearColor,y=h.autoClearDepth,M=h.autoClearStencil,w=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,w===null&&(e.background=h.getClearColor(iw));const S=new Xd(r,a,v);return S.position.copy(f),S.update(h,e),h.autoClear=x,h.autoClearColor=g,h.autoClearDepth=y,h.autoClearStencil=M,e.background=w,t>0&&(v.texture.mipmapsAutoUpdate=!0,this._blur(p,t)),this._applyPMREM(p),p}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Kg,sS(e))}_fromTexture(e,t){e.mapping===qa||e.mapping===sl?this._setSize(e.image.length===0?Kg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const r=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(r),r}_allocateTarget(){const e=this._cubeSize,t=Zg(e,!1,!1),r=Math.log2(e)-JE;for(let a=0;a<=r;a++)t.texture.mipmaps.push({width:e>>a,height:e>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==t||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Zg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,r){const a=this._boxMesh,l=this._cubeCamera;a.material=r,l.renderTarget=e,l.activeMipmapLevel=t;const u=e.width>>t;e.viewport.set(0,0,u,u),l.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===qa||e.mapping===sl?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=rw(),this._integrationMaterial=sw());const t=this._cubeSize,r=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;const l=this._integrationMaterial.uniforms;l.envMap.value=this._sourceTarget.texture,l.sourceLod.value=Math.log2(t/d_);for(let u=0;u<=r;u++){const f=cl.lodToRoughness(u,r);if(u>r-tw)l.roughness.value=f,this._renderCube(e,u,this._integrationMaterial);else{const h=f>0?Math.log2(t)+.5*Math.log2(6/(h_*Math.pow(f,4)))+.5:0;a.roughness.value=f,a.lodBias.value=h,this._renderCube(e,u,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=aw());const r=this._blurMaterial,a=r.uniforms,l=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=l.texture,this._renderCube(e,0,r),a.envMap.value=e.texture,this._renderCube(l,0,r)}}function Zg(s,e,t){return new wp(s,{minFilter:ds,generateMipmaps:e,type:ci,colorSpace:vc,depthBuffer:t})}function pl(s,e,t){return new Qn({name:s,uniforms:e,vertexShader:Et.cube_vert,fragmentShader:t,side:Jn,blending:Gs,depthTest:!1,depthWrite:!1})}function rw(){return pl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${h_}u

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
	`)}function sw(){return pl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:d_}},`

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
	`)}function aw(){return pl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ew}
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
	`)}function Qg(){return pl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jg(){return pl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ow(s){let e=new WeakMap,t=new WeakMap,r=null;function a(g,y=!1){return g==null?null:y?u(g):l(g)}function l(g){if(g&&g.isTexture){const y=g.mapping;if(y===dh||y===ph)if(e.has(g)){const M=e.get(g).texture;return f(M,g.mapping)}else{const M=g.image;if(M&&M.height>0){const w=new wp(M.height);return w.fromEquirectangularTexture(s,g),e.set(g,w),g.addEventListener("dispose",p),f(w.texture,g.mapping)}else return null}}return g}function u(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){const y=g.mapping,M=y===dh||y===ph,w=y===qa||y===sl;if(M||w){let S=t.get(g);const _=S!==void 0?S.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==_)return r===null&&(r=new cl(s)),S=M?r.fromEquirectangular(g,S):r.fromCubemap(g,S),S.texture.pmremVersion=g.pmremVersion,t.set(g,S),S.texture;if(S!==void 0)return S.texture;{const A=g.image;return M&&A&&A.height>0||w&&A&&h(A)?(r===null&&(r=new cl(s)),S=M?r.fromEquirectangular(g):r.fromCubemap(g),S.texture.pmremVersion=g.pmremVersion,t.set(g,S),g.addEventListener("dispose",v),S.texture):null}}}return g}function f(g,y){return y===dh?g.mapping=qa:y===ph&&(g.mapping=sl),g}function h(g){let y=0;const M=6;for(let w=0;w<M;w++)g[w]!==void 0&&y++;return y===M}function p(g){const y=g.target;y.removeEventListener("dispose",p);const M=e.get(y);M!==void 0&&(e.delete(y),M.dispose())}function v(g){const y=g.target;y.removeEventListener("dispose",v);const M=t.get(y);M!==void 0&&(t.delete(y),M.dispose())}function x(){e=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:x}}function lw(s){const e={};function t(r){if(e[r]!==void 0)return e[r];const a=s.getExtension(r);return e[r]=a,a}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const a=t(r);return a===null&&Wa("WebGLRenderer: "+r+" extension not supported."),a}}}function uw(s,e,t,r){const a={},l=new WeakMap,u=new FinalizationRegistry(M=>delete a[M]);function f(M){h(M.target)}function h(M){M.index!==null&&e.remove(M.index);for(const S in M.attributes)e.remove(M.attributes[S]);M.removeEventListener("dispose",f),delete a[M.id],u.unregister(M);const w=l.get(M);w&&(e.remove(w),l.delete(M)),r.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,t.memory.geometries--}function p(M,w){return a[w.id]!==void 0||(w.addEventListener("dispose",f),a[w.id]=new WeakRef(w),u.register(w,w.id,w),t.memory.geometries++),w}function v(M){const w=M.attributes;for(const S in w)e.update(w[S],s.ARRAY_BUFFER)}function x(M){const w=M.index,S=M.attributes.position;let _=0;if(S===void 0)return;const A=w!==null?w.array.length:S.array.length/3-1,P=S.count>=65535?Zv:Kv,C=new P(Math.ceil(A/3)*6,1),U=C.array;if(w!==null){const E=w.array;_=w.version;for(let L=0,Y=0;L<A;L+=3){const H=E[L+0],j=E[L+1],re=E[L+2];U[Y++]=H,U[Y++]=j,U[Y++]=j,U[Y++]=re,U[Y++]=re,U[Y++]=H}}else{_=S.version;for(let E=0,L=0;E<A;E+=3){const Y=E+0,H=E+1,j=E+2;U[L++]=Y,U[L++]=H,U[L++]=H,U[L++]=j,U[L++]=j,U[L++]=Y}}C.version=_;const D=l.get(M);D&&e.remove(D),l.set(M,C)}function g(M){const w=l.get(M);if(w){const S=M.index;S!==null&&w.version<S.version&&x(M)}else x(M);return l.get(M)}function y(){for(const M in a){const w=a[M].deref();w!==void 0&&h(w)}}return{get:p,update:v,getWireframeAttribute:g,dispose:y}}function cw(s,e,t){let r;function a(x){r=x}let l,u;function f(x){l=x.type,u=x.bytesPerElement}function h(x,g){s.drawElements(r,g,l,x*u),t.update(g,r,1)}function p(x,g,y){y!==0&&(s.drawElementsInstanced(r,g,l,x*u,y),t.update(g,r,y))}function v(x,g,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,g,0,l,x,0,y);let w=0;for(let S=0;S<y;S++)w+=g[S];t.update(w,r,1)}this.setMode=a,this.setIndex=f,this.render=h,this.renderInstances=p,this.renderMultiDraw=v}function fw(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,f){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=f*(l/3);break;case s.LINES:t.lines+=f*(l/2);break;case s.LINE_STRIP:t.lines+=f*(l-1);break;case s.LINE_LOOP:t.lines+=f*l;break;case s.POINTS:t.points+=f*l;break;default:kt("WebGLInfo: Unknown draw mode:",u);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:r}}function hw(s,e,t){const r=new WeakMap,a=new ln;function l(u,f,h){const p=u.morphTargetInfluences,v=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,x=v!==void 0?v.length:0;let g=r.get(f);if(g===void 0||g.count!==x){let Y=function(){E.dispose(),r.delete(f),f.removeEventListener("dispose",Y)};g!==void 0&&g.texture.dispose();const y=f.morphAttributes.position!==void 0,M=f.morphAttributes.normal!==void 0,w=f.morphAttributes.color!==void 0,S=f.morphAttributes.position||[],_=f.morphAttributes.normal||[],A=f.morphAttributes.color||[];let P=0;y===!0&&(P=1),M===!0&&(P=2),w===!0&&(P=3);let C=f.attributes.position.count*P,U=1;C>e.maxTextureSize&&(U=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const D=new Float32Array(C*U*4*x),E=new qv(D,C,U,x);E.type=Xi,E.needsUpdate=!0;const L=P*4;for(let H=0;H<x;H++){const j=S[H],re=_[H],ue=A[H],O=C*U*4*H;for(let ne=0;ne<j.count;ne++){const fe=ne*L;y===!0&&(a.fromBufferAttribute(j,ne),D[O+fe+0]=a.x,D[O+fe+1]=a.y,D[O+fe+2]=a.z,D[O+fe+3]=0),M===!0&&(a.fromBufferAttribute(re,ne),D[O+fe+4]=a.x,D[O+fe+5]=a.y,D[O+fe+6]=a.z,D[O+fe+7]=0),w===!0&&(a.fromBufferAttribute(ue,ne),D[O+fe+8]=a.x,D[O+fe+9]=a.y,D[O+fe+10]=a.z,D[O+fe+11]=ue.itemSize===4?a.w:1)}}g={count:x,texture:E,size:new Ve(C,U)},r.set(f,g),f.addEventListener("dispose",Y)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let y=0;for(let w=0;w<p.length;w++)y+=p[w];const M=f.morphTargetsRelative?1:1-y;h.getUniforms().setValue(s,"morphTargetBaseInfluence",M),h.getUniforms().setValue(s,"morphTargetInfluences",p)}h.getUniforms().setValue(s,"morphTargetsTexture",g.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",g.size)}return{update:l}}function dw(s,e,t,r,a){let l=new WeakMap;function u(p){const v=a.render.frame,x=p.geometry,g=e.get(p,x);if(l.get(g)!==v&&(e.update(g),l.set(g,v)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),l.get(p)!==v&&(t.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,s.ARRAY_BUFFER),l.set(p,v))),p.isSkinnedMesh){const y=p.skeleton;l.get(y)!==v&&(y.update(),l.set(y,v))}return g}function f(){l=new WeakMap}function h(p){const v=p.target;v.removeEventListener("dispose",h),r.releaseStatesOfObject(v),t.remove(v.instanceMatrix),v.instanceColor!==null&&t.remove(v.instanceColor)}return{update:u,dispose:f}}const pw={[ip]:"LINEAR_TONE_MAPPING",[rp]:"REINHARD_TONE_MAPPING",[sp]:"CINEON_TONE_MAPPING",[Ac]:"ACES_FILMIC_TONE_MAPPING",[op]:"AGX_TONE_MAPPING",[lp]:"NEUTRAL_TONE_MAPPING",[ap]:"CUSTOM_TONE_MAPPING"};function mw(s,e,t,r,a,l){const u=new fi(e,t,{type:s,depthBuffer:a,stencilBuffer:l,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let f=null,h=null,p=null;const v=new Dn;v.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),v.setAttribute("uv",new Xt([0,2,0,0,2,0],2));const x=new l_({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new je(v,x),y=new Ep(-1,1,1,-1,0,1);let M=null,w=null,S=!1,_,A=null,P=[],C=!1;this.setSize=function(U,D){u.setSize(U,D),f!==null&&f.setSize(U,D),h!==null&&h.setSize(U,D);for(let E=0;E<P.length;E++){const L=P[E];L.setSize&&L.setSize(U,D)}},this.setEffects=function(U){P=U,C=P.length>0&&P[0].isRenderPass===!0;const D=u.width,E=u.height;P.length>0&&f===null&&(f=new fi(D,E,{type:ci,depthBuffer:!1,stencilBuffer:!1}),h=new fi(D,E,{type:ci,depthBuffer:!1,stencilBuffer:!1}));const L=a===!0&&P.some(Y=>Y.needsDepthTexture===!0);L!==(u.depthTexture!==null)&&(L===!0&&p===null&&(p=new $a(D,E),l===!0&&(p.format=ps,p.type=Ya)),u.dispose(),u.depthTexture=L?p:null,u.resolveDepthBuffer=L,u.storeMultisampledDepthBuffer=L);for(let Y=0;Y<P.length;Y++){const H=P[Y];H.setSize&&H.setSize(D,E),L&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(p)}},this.begin=function(U,D){if(S||U.toneMapping===Pr&&P.length===0)return!1;if(A=D,D!==null){const E=D.width,L=D.height;(u.width!==E||u.height!==L)&&this.setSize(E,L)}return C===!1&&U.setRenderTarget(u),_=U.toneMapping,U.toneMapping=Pr,!0},this.hasRenderPass=function(){return C},this.end=function(U,D){U.toneMapping=_,S=!0;let E=u,L=f;for(let Y=0;Y<P.length;Y++){const H=P[Y];H.enabled!==!1&&(H.render(U,L,E,D),H.needsSwap!==!1&&(E=L,L=L===f?h:f))}if(M!==U.outputColorSpace||w!==U.toneMapping){M=U.outputColorSpace,w=U.toneMapping,x.defines={},Dt.getTransfer(M)===Vt&&(x.defines.SRGB_TRANSFER="");const Y=pw[w];Y&&(x.defines[Y]=""),x.needsUpdate=!0}x.uniforms.tDiffuse.value=E.texture,U.setRenderTarget(A),U.render(g,y),A=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){u.dispose(),f!==null&&f.dispose(),h!==null&&h.dispose(),v.dispose(),x.dispose()}}const p_=new Xn,m_=new $a(1,1),g_=new r_(1),v_=new qv,__=new hS,x_=new n_,ev=[],tv=[],nv=new Float32Array(16),iv=new Float32Array(9),rv=new Float32Array(4);function Za(s,e,t){const r=s[0];if(r<=0||r>0)return s;const a=e*t;let l=ev[a];if(l===void 0&&(l=new Float32Array(a),ev[a]=l),e!==0){r.toArray(l,0);for(let u=1,f=0;u!==e;++u)f+=t,s[u].toArray(l,f)}return l}function wn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function Tn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function Lc(s,e){let t=tv[e];t===void 0&&(t=new Int32Array(e),tv[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function gw(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function vw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;s.uniform2fv(this.addr,e),Tn(t,e)}}function _w(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wn(t,e))return;s.uniform3fv(this.addr,e),Tn(t,e)}}function xw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;s.uniform4fv(this.addr,e),Tn(t,e)}}function yw(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(wn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Tn(t,e)}else{if(wn(t,r))return;rv.set(r),s.uniformMatrix2fv(this.addr,!1,rv),Tn(t,r)}}function Sw(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(wn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Tn(t,e)}else{if(wn(t,r))return;iv.set(r),s.uniformMatrix3fv(this.addr,!1,iv),Tn(t,r)}}function Mw(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(wn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Tn(t,e)}else{if(wn(t,r))return;nv.set(r),s.uniformMatrix4fv(this.addr,!1,nv),Tn(t,r)}}function Ew(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function ww(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;s.uniform2iv(this.addr,e),Tn(t,e)}}function Tw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;s.uniform3iv(this.addr,e),Tn(t,e)}}function bw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;s.uniform4iv(this.addr,e),Tn(t,e)}}function Aw(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Rw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;s.uniform2uiv(this.addr,e),Tn(t,e)}}function Cw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;s.uniform3uiv(this.addr,e),Tn(t,e)}}function Pw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;s.uniform4uiv(this.addr,e),Tn(t,e)}}function Nc(s){return s.version===0&&(s.compareFunction=Hv,s.needsUpdate=!0),s}function Lw(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a);let l;this.type===s.SAMPLER_2D_SHADOW?l=Nc(m_):l=p_,t.setTexture2D(e||l,a)}function Nw(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture3D(e||__,a)}function Dw(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a);let l;this.type===s.SAMPLER_CUBE_SHADOW?l=Nc(g_):l=x_,t.setTextureCube(e||l,a)}function Iw(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture2DArray(e||v_,a)}function Uw(s){switch(s){case 5126:return gw;case 35664:return vw;case 35665:return _w;case 35666:return xw;case 35674:return yw;case 35675:return Sw;case 35676:return Mw;case 5124:case 35670:return Ew;case 35667:case 35671:return ww;case 35668:case 35672:return Tw;case 35669:case 35673:return bw;case 5125:return Aw;case 36294:return Rw;case 36295:return Cw;case 36296:return Pw;case 35678:case 36198:case 36298:case 36306:case 35682:return Lw;case 35679:case 36299:case 36307:return Nw;case 35680:case 36300:case 36308:case 36293:return Dw;case 36289:case 36303:case 36311:case 36292:return Iw}}function Ow(s,e){s.uniform1fv(this.addr,e)}function Fw(s,e){const t=Za(e,this.size,2);s.uniform2fv(this.addr,t)}function kw(s,e){const t=Za(e,this.size,3);s.uniform3fv(this.addr,t)}function Bw(s,e){const t=Za(e,this.size,4);s.uniform4fv(this.addr,t)}function zw(s,e){const t=Za(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Hw(s,e){const t=Za(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Gw(s,e){const t=Za(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Vw(s,e){s.uniform1iv(this.addr,e)}function Ww(s,e){s.uniform2iv(this.addr,e)}function Xw(s,e){s.uniform3iv(this.addr,e)}function qw(s,e){s.uniform4iv(this.addr,e)}function Yw(s,e){s.uniform1uiv(this.addr,e)}function $w(s,e){s.uniform2uiv(this.addr,e)}function jw(s,e){s.uniform3uiv(this.addr,e)}function Kw(s,e){s.uniform4uiv(this.addr,e)}function Zw(s,e,t){const r=this.cache,a=e.length,l=Lc(t,a);wn(r,l)||(s.uniform1iv(this.addr,l),Tn(r,l));let u;this.type===s.SAMPLER_2D_SHADOW?u=Nc(m_):u=p_;for(let f=0;f!==a;++f)t.setTexture2D(e[f]||u,l[f])}function Qw(s,e,t){const r=this.cache,a=e.length,l=Lc(t,a);wn(r,l)||(s.uniform1iv(this.addr,l),Tn(r,l));for(let u=0;u!==a;++u)t.setTexture3D(e[u]||__,l[u])}function Jw(s,e,t){const r=this.cache,a=e.length,l=Lc(t,a);wn(r,l)||(s.uniform1iv(this.addr,l),Tn(r,l));let u;this.type===s.SAMPLER_CUBE_SHADOW?u=Nc(g_):u=x_;for(let f=0;f!==a;++f)t.setTextureCube(e[f]||u,l[f])}function eT(s,e,t){const r=this.cache,a=e.length,l=Lc(t,a);wn(r,l)||(s.uniform1iv(this.addr,l),Tn(r,l));for(let u=0;u!==a;++u)t.setTexture2DArray(e[u]||v_,l[u])}function tT(s){switch(s){case 5126:return Ow;case 35664:return Fw;case 35665:return kw;case 35666:return Bw;case 35674:return zw;case 35675:return Hw;case 35676:return Gw;case 5124:case 35670:return Vw;case 35667:case 35671:return Ww;case 35668:case 35672:return Xw;case 35669:case 35673:return qw;case 5125:return Yw;case 36294:return $w;case 36295:return jw;case 36296:return Kw;case 35678:case 36198:case 36298:case 36306:case 35682:return Zw;case 35679:case 36299:case 36307:return Qw;case 35680:case 36300:case 36308:case 36293:return Jw;case 36289:case 36303:case 36311:case 36292:return eT}}class nT{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=Uw(t.type)}}class iT{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tT(t.type)}}class rT{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const a=this.seq;for(let l=0,u=a.length;l!==u;++l){const f=a[l];f.setValue(e,t[f.id],r)}}}const Xh=/(\w+)(\])?(\[|\.)?/g;function sv(s,e){s.seq.push(e),s.map[e.id]=e}function sT(s,e,t){const r=s.name,a=r.length;for(Xh.lastIndex=0;;){const l=Xh.exec(r),u=Xh.lastIndex;let f=l[1];const h=l[2]==="]",p=l[3];if(h&&(f=f|0),p===void 0||p==="["&&u+2===a){sv(t,p===void 0?new nT(f,s,e):new iT(f,s,e));break}else{let x=t.map[f];x===void 0&&(x=new rT(f),sv(t,x)),t=x}}}class lc{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let u=0;u<r;++u){const f=e.getActiveUniform(t,u),h=e.getUniformLocation(t,f.name);sT(f,h,this)}const a=[],l=[];for(const u of this.seq)u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(u):l.push(u);a.length>0&&(this.seq=a.concat(l))}setValue(e,t,r,a){const l=this.map[t];l!==void 0&&l.setValue(e,r,a)}setOptional(e,t,r){const a=t[r];a!==void 0&&this.setValue(e,r,a)}static upload(e,t,r,a){for(let l=0,u=t.length;l!==u;++l){const f=t[l],h=r[f.id];h.needsUpdate!==!1&&f.setValue(e,h.value,a)}}static seqWithValue(e,t){const r=[];for(let a=0,l=e.length;a!==l;++a){const u=e[a];u.id in t&&r.push(u)}return r}}function av(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const aT=37297;let oT=0;function lT(s,e){const t=s.split(`
`),r=[],a=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=a;u<l;u++){const f=u+1;r.push(`${f===e?">":" "} ${f}: ${t[u]}`)}return r.join(`
`)}const ov=new St;function uT(s){Dt._getMatrix(ov,Dt.workingColorSpace,s);const e=`mat3( ${ov.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(s)){case _c:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return gt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function lv(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),l=(s.getShaderInfoLog(e)||"").trim();if(r&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const f=parseInt(u[1]);return t.toUpperCase()+`

`+l+`

`+lT(s.getShaderSource(e),f)}else return l}function cT(s,e){const t=uT(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const fT={[ip]:"Linear",[rp]:"Reinhard",[sp]:"Cineon",[Ac]:"ACESFilmic",[op]:"AgX",[lp]:"Neutral",[ap]:"Custom"};function hT(s,e){const t=fT[e];return t===void 0?(gt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ku=new V;function dT(){Dt.getLuminanceCoefficients(Ku);const s=Ku.x.toFixed(4),e=Ku.y.toFixed(4),t=Ku.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pT(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yo).join(`
`)}function mT(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function gT(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){const l=s.getActiveAttrib(e,a),u=l.name;let f=1;l.type===s.FLOAT_MAT2&&(f=2),l.type===s.FLOAT_MAT3&&(f=3),l.type===s.FLOAT_MAT4&&(f=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:f}}return t}function Yo(s){return s!==""}function uv(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function cv(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const vT=/^[ \t]*#include +<([\w\d./]+)>/gm;function qd(s){return s.replace(vT,_T)}function _T(s,e){const t=Et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return qd(t)}const xT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fv(s){return s.replace(xT,yT)}function yT(s,e,t,r){let a="";for(let l=parseInt(e);l<parseInt(t);l++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function hv(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const ST={[Qo]:"SHADOWMAP_TYPE_PCF",[qo]:"SHADOWMAP_TYPE_VSM"};function MT(s){return ST[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ET={[sl]:"ENVMAP_MODE_REFRACTION"};function wT(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":ET[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const TT={[np]:"ENVMAP_BLENDING_MULTIPLY",[Vy]:"ENVMAP_BLENDING_MIX",[Wy]:"ENVMAP_BLENDING_ADD"};function bT(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":TT[s.combine]||"ENVMAP_BLENDING_NONE"}function AT(s,e,t,r){const a=s.getContext(),l=t.defines;let u=t.vertexShader,f=t.fragmentShader;const h=MT(t),p=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",v=wT(t),x=bT(t),g=pT(t),y=mT(l),M=a.createProgram();let w,S,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Yo).join(`
`),w.length>0&&(w+=`
`),S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Yo).join(`
`),S.length>0&&(S+=`
`)):(w=[hv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+v:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yo).join(`
`),S=[hv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+v:"",t.envMap?"#define "+x:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pr?"#define TONE_MAPPING":"",t.toneMapping!==Pr?Et.tonemapping_pars_fragment:"",t.toneMapping!==Pr?hT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,cT("linearToOutputTexel",t.outputColorSpace),dT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yo).join(`
`)),u=qd(u),u=uv(u,t),u=cv(u,t),f=qd(f),f=uv(f,t),f=cv(f,t),u=fv(u),f=fv(f),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,w=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,S=["#define varying in",t.glslVersion===ug?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ug?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const A=_+w+u,P=_+S+f,C=av(a,a.VERTEX_SHADER,A),U=av(a,a.FRAGMENT_SHADER,P);a.attachShader(M,C),a.attachShader(M,U),t.index0AttributeName!==void 0?a.bindAttribLocation(M,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(M,0,"position"),a.linkProgram(M);function D(H){if(s.debug.checkShaderErrors){const j=a.getProgramInfoLog(M)||"",re=a.getShaderInfoLog(C)||"",ue=a.getShaderInfoLog(U)||"",O=j.trim(),ne=re.trim(),fe=ue.trim();let Z=!0,Q=!0;if(a.getProgramParameter(M,a.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(a,M,C,U);else{const G=lv(a,C,"vertex"),te=lv(a,U,"fragment");kt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(M,a.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+O+`
`+G+`
`+te)}else O!==""?gt("WebGLProgram: Program Info Log:",O):(ne===""||fe==="")&&(Q=!1);Q&&(H.diagnostics={runnable:Z,programLog:O,vertexShader:{log:ne,prefix:w},fragmentShader:{log:fe,prefix:S}})}a.deleteShader(C),a.deleteShader(U),E=new lc(a,M),L=gT(a,M)}let E;this.getUniforms=function(){return E===void 0&&D(this),E};let L;this.getAttributes=function(){return L===void 0&&D(this),L};let Y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Y===!1&&(Y=a.getProgramParameter(M,aT)),Y},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=oT++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=C,this.fragmentShader=U,this}let RT=0;class CT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){const a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new PT(e),t.set(e,r)),r}}class PT{constructor(e){this.id=RT++,this.code=e,this.usedTimes=0}}function LT(s){return s===Ws||s===pc||s===mc}function NT(s,e,t,r,a,l){const u=new Yv,f=new CT,h=new Set,p=[],v=new Map,x=r.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(E){return h.add(E),E===0?"uv":`uv${E}`}function M(E,L,Y,H,j,re){const ue=H.fog,O=j.geometry,ne=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?H.environment:null,fe=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,Z=e.get(E.envMap||ne,fe),Q=g[E.type];let G=r.precision;E.precision!==null&&(G=r.getMaxPrecision(E.precision),G!==E.precision&&gt("WebGLProgram.getParameters:",E.precision,"not supported, using",G,"instead."));const te=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,I=te!==void 0?te.length:0;let ae=0;O.morphAttributes.position!==void 0&&(ae=1),O.morphAttributes.normal!==void 0&&(ae=2),O.morphAttributes.color!==void 0&&(ae=3);let Ie,ie,ge,be;if(Q){const oe=ar[Q];Ie=oe.vertexShader,ie=oe.fragmentShader}else{Ie=E.vertexShader,ie=E.fragmentShader;const oe=f.getVertexShaderStage(E),Ze=f.getFragmentShaderStage(E);f.update(E,oe,Ze),ge=oe.id,be=Ze.id}const Oe=s.getRenderTarget(),ee=s.state.buffers.depth.getReversed(),Te=j.isInstancedMesh===!0,Ye=j.isBatchedMesh===!0,ke=!!E.map,dt=!!E.matcap,yt=!!Z,vt=yt&&Z.isPMREMTexture===!0,Bt=!!E.aoMap,Rt=!!E.lightMap,Kt=!!E.bumpMap&&E.wireframe===!1,Tt=!!E.normalMap,pn=!!E.displacementMap,Ct=!!E.emissiveMap,_t=!!E.metalnessMap,Zt=!!E.roughnessMap,Qt=E.anisotropy>0,K=E.clearcoat>0,Pt=E.diffuseRoughness>0,Lt=E.dispersion>0,ze=E.retroreflectivity>0,Fe=E.iridescence>0,zt=E.sheen>0,it=E.transmission>0,ut=Qt&&!!E.anisotropyMap,F=K&&!!E.clearcoatMap,b=K&&!!E.clearcoatNormalMap,le=K&&!!E.clearcoatRoughnessMap,Pe=Pt&&!!E.diffuseRoughnessMap,Ee=Fe&&!!E.iridescenceMap,we=Fe&&!!E.iridescenceThicknessMap,Le=zt&&!!E.sheenColorMap,ve=zt&&!!E.sheenRoughnessMap,Me=!!E.specularMap,Ne=!!E.specularColorMap,z=!!E.specularIntensityMap,Se=it&&!!E.transmissionMap,ye=it&&!!E.thicknessMap,Be=!!E.gradientMap,Ue=!!E.alphaMap,He=E.alphaTest>0,N=!!E.alphaHash,$=!!E.extensions;let k=Pr;E.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(k=s.toneMapping);const X=vt?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,_e={shaderID:Q,shaderType:E.type,shaderName:E.name,vertexShader:Ie,fragmentShader:ie,defines:E.defines,customVertexShaderID:ge,customFragmentShaderID:be,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:G,batching:Ye,batchingColor:Ye&&j._colorsTexture!==null,instancing:Te,instancingColor:Te&&j.instanceColor!==null,instancingMorph:Te&&j.morphTexture!==null,outputColorSpace:Oe===null?s.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:Dt.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:ke,matcap:dt,envMap:yt,envMapMode:yt&&Z.mapping,envMapPMREM:vt,envMapMaxLod:vt?X.length-1:null,envMapSize:vt?X[0].width:null,aoMap:Bt,lightMap:Rt,bumpMap:Kt,normalMap:Tt,displacementMap:pn,emissiveMap:Ct,normalMapObjectSpace:Tt&&E.normalMapType===Yy,normalMapTangentSpace:Tt&&E.normalMapType===gc,packedNormalMap:Tt&&E.normalMapType===gc&&LT(E.normalMap.format),metalnessMap:_t,roughnessMap:Zt,anisotropy:Qt,anisotropyMap:ut,clearcoat:K,clearcoatMap:F,clearcoatNormalMap:b,clearcoatRoughnessMap:le,diffuseRoughness:Pt,diffuseRoughnessMap:Pe,dispersion:Lt,retroreflection:ze,iridescence:Fe,iridescenceMap:Ee,iridescenceThicknessMap:we,sheen:zt,sheenColorMap:Le,sheenRoughnessMap:ve,specularMap:Me,specularColorMap:Ne,specularIntensityMap:z,transmission:it,transmissionMap:Se,thicknessMap:ye,gradientMap:Be,opaque:E.transparent===!1&&E.blending===Jo&&E.alphaToCoverage===!1,alphaMap:Ue,alphaTest:He,alphaHash:N,combine:E.combine,mapUv:ke&&y(E.map.channel),aoMapUv:Bt&&y(E.aoMap.channel),lightMapUv:Rt&&y(E.lightMap.channel),bumpMapUv:Kt&&y(E.bumpMap.channel),normalMapUv:Tt&&y(E.normalMap.channel),displacementMapUv:pn&&y(E.displacementMap.channel),emissiveMapUv:Ct&&y(E.emissiveMap.channel),metalnessMapUv:_t&&y(E.metalnessMap.channel),roughnessMapUv:Zt&&y(E.roughnessMap.channel),anisotropyMapUv:ut&&y(E.anisotropyMap.channel),clearcoatMapUv:F&&y(E.clearcoatMap.channel),clearcoatNormalMapUv:b&&y(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&y(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Pe&&y(E.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&y(E.iridescenceMap.channel),iridescenceThicknessMapUv:we&&y(E.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&y(E.sheenColorMap.channel),sheenRoughnessMapUv:ve&&y(E.sheenRoughnessMap.channel),specularMapUv:Me&&y(E.specularMap.channel),specularColorMapUv:Ne&&y(E.specularColorMap.channel),specularIntensityMapUv:z&&y(E.specularIntensityMap.channel),transmissionMapUv:Se&&y(E.transmissionMap.channel),thicknessMapUv:ye&&y(E.thicknessMap.channel),alphaMapUv:Ue&&y(E.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Tt||Qt),vertexNormals:!!O.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!O.attributes.uv&&(ke||Ue),fog:!!ue,useFog:E.fog===!0,fogExp2:!!ue&&ue.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||O.attributes.normal===void 0&&Tt===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:ee,skinning:j.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:ae,numSunLights:L.sun.length,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numSunLightShadows:L.sunShadowMap.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numLightProbeGrids:re.filter(oe=>oe.texture!==null).length,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&Y.length>0,shadowMapType:s.shadowMap.type,toneMapping:k,decodeVideoTexture:ke&&E.map.isVideoTexture===!0&&Dt.getTransfer(E.map.colorSpace)===Vt,decodeVideoTextureEmissive:Ct&&E.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(E.emissiveMap.colorSpace)===Vt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===lr,flipSided:E.side===Jn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:$&&E.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($&&E.extensions.multiDraw===!0||Ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return _e.vertexUv1s=h.has(1),_e.vertexUv2s=h.has(2),_e.vertexUv3s=h.has(3),h.clear(),_e}function w(E){const L=[];if(E.shaderID?L.push(E.shaderID):(L.push(E.customVertexShaderID),L.push(E.customFragmentShaderID)),E.defines!==void 0)for(const Y in E.defines)L.push(Y),L.push(E.defines[Y]);return E.isRawShaderMaterial===!1&&(S(L,E),_(L,E),L.push(s.outputColorSpace)),L.push(E.customProgramCacheKey),L.join()}function S(E,L){E.push(L.precision),E.push(L.outputColorSpace),E.push(L.envMapMode),E.push(L.envMapPMREM),E.push(L.envMapMaxLod),E.push(L.envMapSize),E.push(L.mapUv),E.push(L.alphaMapUv),E.push(L.lightMapUv),E.push(L.aoMapUv),E.push(L.bumpMapUv),E.push(L.normalMapUv),E.push(L.displacementMapUv),E.push(L.emissiveMapUv),E.push(L.metalnessMapUv),E.push(L.roughnessMapUv),E.push(L.anisotropyMapUv),E.push(L.clearcoatMapUv),E.push(L.clearcoatNormalMapUv),E.push(L.clearcoatRoughnessMapUv),E.push(L.diffuseRoughnessMapUv),E.push(L.iridescenceMapUv),E.push(L.iridescenceThicknessMapUv),E.push(L.sheenColorMapUv),E.push(L.sheenRoughnessMapUv),E.push(L.specularMapUv),E.push(L.specularColorMapUv),E.push(L.specularIntensityMapUv),E.push(L.transmissionMapUv),E.push(L.thicknessMapUv),E.push(L.combine),E.push(L.fogExp2),E.push(L.sizeAttenuation),E.push(L.morphTargetsCount),E.push(L.numSunLights),E.push(L.numDirLights),E.push(L.numPointLights),E.push(L.numSpotLights),E.push(L.numSpotLightMaps),E.push(L.numHemiLights),E.push(L.numRectAreaLights),E.push(L.numSunLightShadows),E.push(L.numDirLightShadows),E.push(L.numPointLightShadows),E.push(L.numSpotLightShadows),E.push(L.numSpotLightShadowsWithMaps),E.push(L.numLightProbes),E.push(L.numLightProbeGrids),E.push(L.shadowMapType),E.push(L.toneMapping),E.push(L.numClippingPlanes),E.push(L.numClipIntersection),E.push(L.depthPacking)}function _(E,L){u.disableAll(),L.instancing&&u.enable(0),L.instancingColor&&u.enable(1),L.instancingMorph&&u.enable(2),L.matcap&&u.enable(3),L.envMap&&u.enable(4),L.normalMapObjectSpace&&u.enable(5),L.normalMapTangentSpace&&u.enable(6),L.clearcoat&&u.enable(7),L.iridescence&&u.enable(8),L.alphaTest&&u.enable(9),L.vertexColors&&u.enable(10),L.vertexAlphas&&u.enable(11),L.vertexUv1s&&u.enable(12),L.vertexUv2s&&u.enable(13),L.vertexUv3s&&u.enable(14),L.vertexTangents&&u.enable(15),L.anisotropy&&u.enable(16),L.alphaHash&&u.enable(17),L.batching&&u.enable(18),L.dispersion&&u.enable(19),L.retroreflection&&u.enable(24),L.diffuseRoughness&&u.enable(25),L.batchingColor&&u.enable(20),L.gradientMap&&u.enable(21),L.packedNormalMap&&u.enable(22),L.vertexNormals&&u.enable(23),E.push(u.mask),u.disableAll(),L.fog&&u.enable(0),L.useFog&&u.enable(1),L.flatShading&&u.enable(2),L.logarithmicDepthBuffer&&u.enable(3),L.reversedDepthBuffer&&u.enable(4),L.skinning&&u.enable(5),L.morphTargets&&u.enable(6),L.morphNormals&&u.enable(7),L.morphColors&&u.enable(8),L.premultipliedAlpha&&u.enable(9),L.shadowMapEnabled&&u.enable(10),L.doubleSided&&u.enable(11),L.flipSided&&u.enable(12),L.useDepthPacking&&u.enable(13),L.dithering&&u.enable(14),L.transmission&&u.enable(15),L.sheen&&u.enable(16),L.opaque&&u.enable(17),L.pointsUvs&&u.enable(18),L.decodeVideoTexture&&u.enable(19),L.decodeVideoTextureEmissive&&u.enable(20),L.alphaToCoverage&&u.enable(21),L.numLightProbeGrids>0&&u.enable(22),L.hasPositionAttribute&&u.enable(23),E.push(u.mask)}function A(E){const L=g[E.type];let Y;if(L){const H=ar[L];Y=ul.clone(H.uniforms)}else Y=E.uniforms;return Y}function P(E,L){let Y=v.get(L);return Y!==void 0?++Y.usedTimes:(Y=new AT(s,L,E,a),p.push(Y),v.set(L,Y)),Y}function C(E){if(--E.usedTimes===0){const L=p.indexOf(E);p[L]=p[p.length-1],p.pop(),v.delete(E.cacheKey),E.destroy()}}function U(E){f.remove(E)}function D(){f.dispose()}return{getParameters:M,getProgramCacheKey:w,getUniforms:A,acquireProgram:P,releaseProgram:C,releaseShaderCache:U,programs:p,dispose:D}}function DT(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let f=s.get(u);return f===void 0&&(f={},s.set(u,f)),f}function r(u){s.delete(u)}function a(u,f,h){s.get(u)[f]=h}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:a,dispose:l}}function IT(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function dv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function pv(){const s=[];let e=0;const t=[],r=[],a=[];function l(){e=0,t.length=0,r.length=0,a.length=0}function u(g){let y=0;return g.isInstancedMesh&&(y+=2),g.isSkinnedMesh&&(y+=1),y}function f(g,y,M,w,S,_){let A=s[e];return A===void 0?(A={id:g.id,object:g,geometry:y,material:M,materialVariant:u(g),groupOrder:w,renderOrder:g.renderOrder,z:S,group:_},s[e]=A):(A.id=g.id,A.object=g,A.geometry=y,A.material=M,A.materialVariant=u(g),A.groupOrder=w,A.renderOrder=g.renderOrder,A.z=S,A.group=_),e++,A}function h(g,y,M,w,S,_,A){A.reversedDepth===!0&&(S=-S);const P=f(g,y,M,w,S,_);M.transmission>0?r.push(P):M.transparent===!0?a.push(P):t.push(P)}function p(g,y,M,w,S,_){const A=f(g,y,M,w,S,_);M.transmission>0?r.unshift(A):M.transparent===!0?a.unshift(A):t.unshift(A)}function v(g,y){t.length>1&&t.sort(g||IT),r.length>1&&r.sort(y||dv),a.length>1&&a.sort(y||dv)}function x(){for(let g=e,y=s.length;g<y;g++){const M=s[g];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:r,transparent:a,init:l,push:h,unshift:p,finish:x,sort:v}}function UT(){let s=new WeakMap;function e(r,a){const l=s.get(r);let u;return l===void 0?(u=new pv,s.set(r,[u])):a>=l.length?(u=new pv,l.push(u)):u=l[a],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function OT(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new mt};break;case"SpotLight":t={position:new V,direction:new V,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":t={color:new mt,position:new V,halfWidth:new V,halfHeight:new V};break}return s[e.id]=t,t}}}function FT(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let kT=0;function BT(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function zT(s){const e=new OT,t=FT(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new V);const a=new V,l=new Wt,u=new Wt;function f(p){let v=0,x=0,g=0;for(let re=0;re<9;re++)r.probe[re].set(0,0,0);let y=0,M=0,w=0,S=0,_=0,A=0,P=0,C=0,U=0,D=0,E=0,L=0,Y=0,H=0;p.sort(BT);for(let re=0,ue=p.length;re<ue;re++){const O=p[re],ne=O.color,fe=O.intensity,Z=O.distance;let Q=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Ws?Q=O.shadow.map.texture:Q=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)v+=ne.r*fe,x+=ne.g*fe,g+=ne.b*fe;else if(O.isLightProbe){for(let G=0;G<9;G++)r.probe[G].addScaledVector(O.sh.coefficients[G],fe);H++}else if(O.isSunLight){const G=e.get(O);if(G.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const te=O.shadow,I=t.get(O);I.shadowIntensity=te.intensity,I.shadowBias=te.bias,I.shadowNormalBias=te.normalBias,I.shadowRadius=te.radius,I.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),r.sunShadow[M]=I,r.sunShadowMap[M]=Q;const ae=te.getViewportCount();for(let Ie=0;Ie<ae;Ie++)r.sunShadowMatrix[w+Ie]=te.getMatrix(Ie),r.sunShadowCascade[w+Ie]=te._cascadeData[Ie];w+=ae,M++}r.sun[y]=G,y++}else if(O.isDirectionalLight){const G=e.get(O);if(G.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const te=O.shadow,I=t.get(O);I.shadowIntensity=te.intensity,I.shadowBias=te.bias,I.shadowNormalBias=te.normalBias,I.shadowRadius=te.radius,I.shadowMapSize=te.mapSize,r.directionalShadow[S]=I,r.directionalShadowMap[S]=Q,r.directionalShadowMatrix[S]=O.shadow.matrix,U++}r.directional[S]=G,S++}else if(O.isSpotLight){const G=e.get(O);G.position.setFromMatrixPosition(O.matrixWorld),G.color.copy(ne).multiplyScalar(fe),G.distance=Z,G.coneCos=Math.cos(O.angle),G.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),G.decay=O.decay,r.spot[A]=G;const te=O.shadow;if(O.map&&(r.spotLightMap[L]=O.map,L++,te.updateMatrices(O),O.castShadow&&Y++),r.spotLightMatrix[A]=te.matrix,O.castShadow){const I=t.get(O);I.shadowIntensity=te.intensity,I.shadowBias=te.bias,I.shadowNormalBias=te.normalBias,I.shadowRadius=te.radius,I.shadowMapSize=te.mapSize,r.spotShadow[A]=I,r.spotShadowMap[A]=Q,E++}A++}else if(O.isRectAreaLight){const G=e.get(O);G.color.copy(ne).multiplyScalar(fe),G.halfWidth.set(O.width*.5,0,0),G.halfHeight.set(0,O.height*.5,0),r.rectArea[P]=G,P++}else if(O.isPointLight){const G=e.get(O);if(G.color.copy(O.color).multiplyScalar(O.intensity),G.distance=O.distance,G.decay=O.decay,O.castShadow){const te=O.shadow,I=t.get(O);I.shadowIntensity=te.intensity,I.shadowBias=te.bias,I.shadowNormalBias=te.normalBias,I.shadowRadius=te.radius,I.shadowMapSize=te.mapSize,I.shadowCameraNear=te.camera.near,I.shadowCameraFar=te.camera.far,r.pointShadow[_]=I,r.pointShadowMap[_]=Q,r.pointShadowMatrix[_]=O.shadow.matrix,D++}r.point[_]=G,_++}else if(O.isHemisphereLight){const G=e.get(O);G.skyColor.copy(O.color).multiplyScalar(fe),G.groundColor.copy(O.groundColor).multiplyScalar(fe),r.hemi[C]=G,C++}}P>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=$e.LTC_FLOAT_1,r.rectAreaLTC2=$e.LTC_FLOAT_2):(r.rectAreaLTC1=$e.LTC_HALF_1,r.rectAreaLTC2=$e.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=x,r.ambient[2]=g;const j=r.hash;(j.sunLength!==y||j.directionalLength!==S||j.pointLength!==_||j.spotLength!==A||j.rectAreaLength!==P||j.hemiLength!==C||j.numSunShadows!==M||j.numDirectionalShadows!==U||j.numPointShadows!==D||j.numSpotShadows!==E||j.numSpotMaps!==L||j.numLightProbes!==H)&&(r.sun.length=y,r.directional.length=S,r.spot.length=A,r.rectArea.length=P,r.point.length=_,r.hemi.length=C,r.sunShadow.length=M,r.sunShadowMap.length=M,r.sunShadowMatrix.length=w,r.sunShadowCascade.length=w,r.directionalShadow.length=U,r.directionalShadowMap.length=U,r.directionalShadowMatrix.length=U,r.pointShadow.length=D,r.pointShadowMap.length=D,r.pointShadowMatrix.length=D,r.spotShadow.length=E,r.spotShadowMap.length=E,r.spotLightMatrix.length=E+L-Y,r.spotLightMap.length=L,r.numSpotLightShadowsWithMaps=Y,r.numLightProbes=H,j.sunLength=y,j.directionalLength=S,j.pointLength=_,j.spotLength=A,j.rectAreaLength=P,j.hemiLength=C,j.numSunShadows=M,j.numDirectionalShadows=U,j.numPointShadows=D,j.numSpotShadows=E,j.numSpotMaps=L,j.numLightProbes=H,r.version=kT++)}function h(p,v){let x=0,g=0,y=0,M=0,w=0,S=0;const _=v.matrixWorldInverse;for(let A=0,P=p.length;A<P;A++){const C=p[A];if(C.isSunLight){const U=r.sun[x];U.direction.setFromMatrixPosition(C.matrixWorld),U.direction.transformDirection(_),x++}else if(C.isDirectionalLight){const U=r.directional[g];U.direction.setFromMatrixPosition(C.matrixWorld),a.setFromMatrixPosition(C.target.matrixWorld),U.direction.sub(a),U.direction.transformDirection(_),g++}else if(C.isSpotLight){const U=r.spot[M];U.position.setFromMatrixPosition(C.matrixWorld),U.position.applyMatrix4(_),U.direction.setFromMatrixPosition(C.matrixWorld),a.setFromMatrixPosition(C.target.matrixWorld),U.direction.sub(a),U.direction.transformDirection(_),M++}else if(C.isRectAreaLight){const U=r.rectArea[w];U.position.setFromMatrixPosition(C.matrixWorld),U.position.applyMatrix4(_),u.identity(),l.copy(C.matrixWorld),l.premultiply(_),u.extractRotation(l),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),U.halfWidth.applyMatrix4(u),U.halfHeight.applyMatrix4(u),w++}else if(C.isPointLight){const U=r.point[y];U.position.setFromMatrixPosition(C.matrixWorld),U.position.applyMatrix4(_),y++}else if(C.isHemisphereLight){const U=r.hemi[S];U.direction.setFromMatrixPosition(C.matrixWorld),U.direction.transformDirection(_),S++}}}return{setup:f,setupView:h,state:r}}function mv(s){const e=new zT(s),t=[],r=[],a=[];function l(x){v.camera=x,t.length=0,r.length=0,a.length=0}function u(x){x.isLightProbeGrid?a.push(x):t.push(x)}function f(x){r.push(x)}function h(){e.setup(t),a.sort((x,g)=>x.priority-g.priority||x.id-g.id)}function p(x){e.setupView(t,x)}const v={lightsArray:t,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:l,state:v,setupLights:h,setupLightsView:p,pushLight:u,pushShadow:f}}function HT(s){let e=new WeakMap;function t(a,l=0){const u=e.get(a);let f;return u===void 0?(f=new mv(s),e.set(a,[f])):l>=u.length?(f=new mv(s),u.push(f)):f=u[l],f}function r(){e=new WeakMap}return{get:t,dispose:r}}const GT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VT=`uniform sampler2D shadow_pass;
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
}`,WT=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],XT=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],gv=new Wt,Go=new V,qh=new V;function qT(s,e,t){let r=new ll;const a=new Ve,l=new Ve,u=new ln,f=new eM,h=new tM,p={},v=t.maxTextureSize,x={[Vs]:Jn,[Jn]:Vs,[lr]:lr},g=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:GT,fragmentShader:VT}),y=g.clone();y.defines.HORIZONTAL_PASS=1;const M=new Dn;M.setAttribute("position",new Nr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new je(M,g),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qo;let _=this.type;this.render=function(D,E,L){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||D.length===0)return;this.type===wy&&(gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qo);const Y=s.getRenderTarget(),H=s.getActiveCubeFace(),j=s.getActiveMipmapLevel(),re=s.state;re.setBlending(Gs),re.buffers.depth.getReversed()===!0?re.buffers.color.setClear(0,0,0,0):re.buffers.color.setClear(1,1,1,1),re.buffers.depth.setTest(!0),re.setScissorTest(!1);const ue=_!==this.type;ue&&E.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(ne=>ne.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,ne=D.length;O<ne;O++){const fe=D[O],Z=fe.shadow;if(Z===void 0){gt("WebGLShadowMap:",fe,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;a.copy(Z.mapSize);const Q=Z.getFrameExtents();a.multiply(Q),l.copy(Z.mapSize),(a.x>v||a.y>v)&&(a.x>v&&(l.x=Math.floor(v/Q.x),a.x=l.x*Q.x,Z.mapSize.x=l.x),a.y>v&&(l.y=Math.floor(v/Q.y),a.y=l.y*Q.y,Z.mapSize.y=l.y));const G=s.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=G,Z.map===null||ue===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===qo){if(fe.isPointLight){gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new fi(a.x,a.y,{format:Ws,type:ci,minFilter:ui,magFilter:ui,generateMipmaps:!1}),Z.map.texture.name=fe.name+".shadowMap",Z.map.depthTexture=new $a(a.x,a.y,Xi),Z.map.depthTexture.name=fe.name+".shadowMapDepth",Z.map.depthTexture.format=vs,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=On,Z.map.depthTexture.magFilter=On}else fe.isPointLight?(Z.map=new wp(a.x),Z.map.depthTexture=new r_(a.x,fr)):(Z.map=new fi(a.x,a.y),Z.map.depthTexture=new $a(a.x,a.y,fr)),Z.map.depthTexture.name=fe.name+".shadowMap",Z.map.depthTexture.format=vs,this.type===Qo?(Z.map.depthTexture.compareFunction=G?zv:Bv,Z.map.depthTexture.minFilter=ui,Z.map.depthTexture.magFilter=ui):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=On,Z.map.depthTexture.magFilter=On);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==a.x||Z.map.height!==a.y)&&Z.map.setSize(a.x,a.y);const te=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();fe.isPointLight!==!0&&Z.updateMatrices(fe,L);const I=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:L.layers;for(let ae=0;ae<te;ae++){const Ie=Z.getCamera(ae);if(fe.isPointLight){const ie=Z.camera,ge=Z.matrix,be=fe.distance||ie.far;be!==ie.far&&(ie.far=be,ie.updateProjectionMatrix()),Go.setFromMatrixPosition(fe.matrixWorld),ie.position.copy(Go),qh.copy(ie.position),qh.add(WT[ae]),ie.up.copy(XT[ae]),ie.lookAt(qh),ie.updateMatrixWorld(),ge.makeTranslation(-Go.x,-Go.y,-Go.z),gv.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(gv,ie.coordinateSystem,ie.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)s.setRenderTarget(Z.map,ae),s.clear();else{ae===0&&(s.setRenderTarget(Z.map),s.clear());const ie=Z.getViewport(ae);u.set(l.x*ie.x,l.y*ie.y,l.x*ie.z,l.y*ie.w),re.viewport(u)}r=Z.getFrustum(ae),C(E,L,Ie,fe,I,this.type)}Z.isPointLightShadow!==!0&&this.type===qo&&A(Z,L),Z.needsUpdate=!1}_=this.type,S.needsUpdate=!1,s.setRenderTarget(Y,H,j)};function A(D,E){const L=e.update(w);g.defines.VSM_SAMPLES!==D.blurSamples&&(g.defines.VSM_SAMPLES=D.blurSamples,y.defines.VSM_SAMPLES=D.blurSamples,g.needsUpdate=!0,y.needsUpdate=!0),D.mapPass===null?D.mapPass=new fi(a.x,a.y,{format:Ws,type:ci}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),g.uniforms.shadow_pass.value=D.map.depthTexture,g.uniforms.resolution.value.set(D.map.width,D.map.height),g.uniforms.radius.value=D.radius,s.setRenderTarget(D.mapPass),s.clear(),s.renderBufferDirect(E,null,L,g,w,null),y.uniforms.shadow_pass.value=D.mapPass.texture,y.uniforms.resolution.value.set(D.map.width,D.map.height),y.uniforms.radius.value=D.radius,s.setRenderTarget(D.map),s.clear(),s.renderBufferDirect(E,null,L,y,w,null)}function P(D,E,L,Y){let H=null;const j=L.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(j!==void 0)H=j;else if(H=L.isPointLight===!0?h:f,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const re=H.uuid,ue=E.uuid;let O=p[re];O===void 0&&(O={},p[re]=O);let ne=O[ue];ne===void 0&&(ne=H.clone(),O[ue]=ne,E.addEventListener("dispose",U)),H=ne}if(H.visible=E.visible,H.wireframe=E.wireframe,Y===qo?H.side=E.shadowSide!==null?E.shadowSide:E.side:H.side=E.shadowSide!==null?E.shadowSide:x[E.side],H.alphaMap=E.alphaMap,H.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,H.map=E.map,H.clipShadows=E.clipShadows,H.clippingPlanes=E.clippingPlanes,H.clipIntersection=E.clipIntersection,H.displacementMap=E.displacementMap,H.displacementScale=E.displacementScale,H.displacementBias=E.displacementBias,H.wireframeLinewidth=E.wireframeLinewidth,H.linewidth=E.linewidth,L.isPointLight===!0&&H.isMeshDistanceMaterial===!0){const re=s.properties.get(H);re.light=L}return H}function C(D,E,L,Y,H,j){if(D.visible===!1)return;if(D.layers.test(H)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&j===qo)&&(!D.frustumCulled||D.intersectsFrustum(r))){D.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,D.matrixWorld);const O=e.update(D),ne=D.material;if(Array.isArray(ne)){const fe=O.groups;for(let Z=0,Q=fe.length;Z<Q;Z++){const G=fe[Z],te=ne[G.materialIndex];if(te&&te.visible){const I=P(D,te,Y,j);D.onBeforeShadow(s,D,E,L,O,I,G),s.renderBufferDirect(L,null,O,I,D,G),D.onAfterShadow(s,D,E,L,O,I,G)}}}else if(ne.visible){const fe=P(D,ne,Y,j);D.onBeforeShadow(s,D,E,L,O,fe,null),s.renderBufferDirect(L,null,O,fe,D,null),D.onAfterShadow(s,D,E,L,O,fe,null)}}const ue=D.children;for(let O=0,ne=ue.length;O<ne;O++)C(ue[O],E,L,Y,H,j)}function U(D){D.target.removeEventListener("dispose",U);for(const L in p){const Y=p[L],H=D.target.uuid;H in Y&&(Y[H].dispose(),delete Y[H])}}}function YT(s,e){function t(){let z=!1;const Se=new ln;let ye=null;const Be=new ln(0,0,0,0);return{setMask:function(Ue){ye!==Ue&&!z&&(s.colorMask(Ue,Ue,Ue,Ue),ye=Ue)},setLocked:function(Ue){z=Ue},setClear:function(Ue,He,N,$,k){k===!0&&(Ue*=$,He*=$,N*=$),Se.set(Ue,He,N,$),Be.equals(Se)===!1&&(s.clearColor(Ue,He,N,$),Be.copy(Se))},reset:function(){z=!1,ye=null,Be.set(-1,0,0,0)}}}function r(){let z=!1,Se=!1,ye=null,Be=null,Ue=null;return{setReversed:function(He){if(Se!==He){const N=e.get("EXT_clip_control");He?N.clipControlEXT(N.LOWER_LEFT_EXT,N.ZERO_TO_ONE_EXT):N.clipControlEXT(N.LOWER_LEFT_EXT,N.NEGATIVE_ONE_TO_ONE_EXT),Se=He;const $=Ue;Ue=null,this.setClear($)}},getReversed:function(){return Se},setTest:function(He){He?ee(s.DEPTH_TEST):Te(s.DEPTH_TEST)},setMask:function(He){ye!==He&&!z&&(s.depthMask(He),ye=He)},setFunc:function(He){if(Se&&(He=iS[He]),Be!==He){switch(He){case rd:s.depthFunc(s.NEVER);break;case sd:s.depthFunc(s.ALWAYS);break;case ad:s.depthFunc(s.LESS);break;case rl:s.depthFunc(s.LEQUAL);break;case od:s.depthFunc(s.EQUAL);break;case ld:s.depthFunc(s.GEQUAL);break;case ud:s.depthFunc(s.GREATER);break;case cd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Be=He}},setLocked:function(He){z=He},setClear:function(He){Ue!==He&&(Ue=He,Se&&(He=1-He),s.clearDepth(He))},reset:function(){z=!1,ye=null,Be=null,Ue=null,Se=!1}}}function a(){let z=!1,Se=null,ye=null,Be=null,Ue=null,He=null,N=null,$=null,k=null;return{setTest:function(X){z||(X?ee(s.STENCIL_TEST):Te(s.STENCIL_TEST))},setMask:function(X){Se!==X&&!z&&(s.stencilMask(X),Se=X)},setFunc:function(X,_e,oe){(ye!==X||Be!==_e||Ue!==oe)&&(s.stencilFunc(X,_e,oe),ye=X,Be=_e,Ue=oe)},setOp:function(X,_e,oe){(He!==X||N!==_e||$!==oe)&&(s.stencilOp(X,_e,oe),He=X,N=_e,$=oe)},setLocked:function(X){z=X},setClear:function(X){k!==X&&(s.clearStencil(X),k=X)},reset:function(){z=!1,Se=null,ye=null,Be=null,Ue=null,He=null,N=null,$=null,k=null}}}const l=new t,u=new r,f=new a;let h={};const p=new WeakMap;let v={},x={},g={},y=new WeakMap,M=[],w=null,S=!1,_=null,A=null,P=null,C=null,U=null,D=null,E=null,L=new mt(0,0,0),Y=0,H=!1,j=null,re=null,ue=null,O=null,ne=null;const fe=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,Q=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),Z=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),Z=Q>=2);let te=null,I={};const ae=s.getParameter(s.SCISSOR_BOX),Ie=s.getParameter(s.VIEWPORT),ie=new ln().fromArray(ae),ge=new ln().fromArray(Ie);function be(z,Se,ye,Be){const Ue=new Uint8Array(4),He=s.createTexture();s.bindTexture(z,He),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let N=0;N<ye;N++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(Se,0,s.RGBA,1,1,Be,0,s.RGBA,s.UNSIGNED_BYTE,Ue):s.texImage2D(Se+N,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ue);return He}const Oe={};Oe[s.TEXTURE_2D]=be(s.TEXTURE_2D,s.TEXTURE_2D,1),Oe[s.TEXTURE_CUBE_MAP]=be(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[s.TEXTURE_2D_ARRAY]=be(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Oe[s.TEXTURE_3D]=be(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),f.setClear(0),ee(s.DEPTH_TEST),u.setFunc(rl),Kt(!1),Tt(ag),ee(s.CULL_FACE),Bt(Gs);function ee(z){v[z]!==!0&&(s.enable(z),v[z]=!0)}function Te(z){v[z]!==!1&&(s.disable(z),v[z]=!1)}function Ye(z,Se){return g[z]!==Se?(s.bindFramebuffer(z,Se),g[z]=Se,z===s.DRAW_FRAMEBUFFER&&(g[s.FRAMEBUFFER]=Se),z===s.FRAMEBUFFER&&(g[s.DRAW_FRAMEBUFFER]=Se),!0):!1}function ke(z,Se){let ye=M,Be=!1;if(z){ye=y.get(Se),ye===void 0&&(ye=[],y.set(Se,ye));const Ue=z.textures;if(ye.length!==Ue.length||ye[0]!==s.COLOR_ATTACHMENT0){for(let He=0,N=Ue.length;He<N;He++)ye[He]=s.COLOR_ATTACHMENT0+He;ye.length=Ue.length,Be=!0}}else ye[0]!==s.BACK&&(ye[0]=s.BACK,Be=!0);Be&&s.drawBuffers(ye)}function dt(z){return w!==z?(s.useProgram(z),w=z,!0):!1}const yt={[ka]:s.FUNC_ADD,[by]:s.FUNC_SUBTRACT,[Ay]:s.FUNC_REVERSE_SUBTRACT};yt[Ry]=s.MIN,yt[Cy]=s.MAX;const vt={[Py]:s.ZERO,[Ly]:s.ONE,[Ny]:s.SRC_COLOR,[Pv]:s.SRC_ALPHA,[ky]:s.SRC_ALPHA_SATURATE,[Oy]:s.DST_COLOR,[Iy]:s.DST_ALPHA,[Dy]:s.ONE_MINUS_SRC_COLOR,[Lv]:s.ONE_MINUS_SRC_ALPHA,[Fy]:s.ONE_MINUS_DST_COLOR,[Uy]:s.ONE_MINUS_DST_ALPHA,[By]:s.CONSTANT_COLOR,[zy]:s.ONE_MINUS_CONSTANT_COLOR,[Hy]:s.CONSTANT_ALPHA,[Gy]:s.ONE_MINUS_CONSTANT_ALPHA};function Bt(z,Se,ye,Be,Ue,He,N,$,k,X){if(z===Gs){S===!0&&(Te(s.BLEND),S=!1);return}if(S===!1&&(ee(s.BLEND),S=!0),z!==Ty){if(z!==_||X!==H){if((A!==ka||U!==ka)&&(s.blendEquation(s.FUNC_ADD),A=ka,U=ka),X)switch(z){case Jo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Va:s.blendFunc(s.ONE,s.ONE);break;case og:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case lg:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:kt("WebGLState: Invalid blending: ",z);break}else switch(z){case Jo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Va:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case og:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lg:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",z);break}P=null,C=null,D=null,E=null,L.set(0,0,0),Y=0,_=z,H=X}return}Ue=Ue||Se,He=He||ye,N=N||Be,(Se!==A||Ue!==U)&&(s.blendEquationSeparate(yt[Se],yt[Ue]),A=Se,U=Ue),(ye!==P||Be!==C||He!==D||N!==E)&&(s.blendFuncSeparate(vt[ye],vt[Be],vt[He],vt[N]),P=ye,C=Be,D=He,E=N),($.equals(L)===!1||k!==Y)&&(s.blendColor($.r,$.g,$.b,k),L.copy($),Y=k),_=z,H=!1}function Rt(z,Se){z.side===lr?Te(s.CULL_FACE):ee(s.CULL_FACE);let ye=z.side===Jn;Se&&(ye=!ye),Kt(ye),z.blending===Jo&&z.transparent===!1?Bt(Gs):Bt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),u.setFunc(z.depthFunc),u.setTest(z.depthTest),u.setMask(z.depthWrite),l.setMask(z.colorWrite);const Be=z.stencilWrite;f.setTest(Be),Be&&(f.setMask(z.stencilWriteMask),f.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),f.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ct(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ee(s.SAMPLE_ALPHA_TO_COVERAGE):Te(s.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(z){j!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),j=z)}function Tt(z){z!==My?(ee(s.CULL_FACE),z!==re&&(z===ag?s.cullFace(s.BACK):z===Ey?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Te(s.CULL_FACE),re=z}function pn(z){z!==ue&&(Z&&s.lineWidth(z),ue=z)}function Ct(z,Se,ye){z?(ee(s.POLYGON_OFFSET_FILL),(O!==Se||ne!==ye)&&(O=Se,ne=ye,u.getReversed()&&(Se=-Se,ye=-ye),s.polygonOffset(Se,ye))):Te(s.POLYGON_OFFSET_FILL)}function _t(z){z?ee(s.SCISSOR_TEST):Te(s.SCISSOR_TEST)}function Zt(z){z===void 0&&(z=s.TEXTURE0+fe-1),te!==z&&(s.activeTexture(z),te=z)}function Qt(z,Se,ye){ye===void 0&&(te===null?ye=s.TEXTURE0+fe-1:ye=te);let Be=I[ye];Be===void 0&&(Be={type:void 0,texture:void 0},I[ye]=Be),(Be.type!==z||Be.texture!==Se)&&(te!==ye&&(s.activeTexture(ye),te=ye),s.bindTexture(z,Se||Oe[z]),Be.type=z,Be.texture=Se)}function K(){const z=I[te];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Pt(){try{s.compressedTexImage2D(...arguments)}catch(z){kt("WebGLState:",z)}}function Lt(){try{s.compressedTexImage3D(...arguments)}catch(z){kt("WebGLState:",z)}}function ze(){try{s.texSubImage2D(...arguments)}catch(z){kt("WebGLState:",z)}}function Fe(){try{s.texSubImage3D(...arguments)}catch(z){kt("WebGLState:",z)}}function zt(){try{s.compressedTexSubImage2D(...arguments)}catch(z){kt("WebGLState:",z)}}function it(){try{s.compressedTexSubImage3D(...arguments)}catch(z){kt("WebGLState:",z)}}function ut(){try{s.texStorage2D(...arguments)}catch(z){kt("WebGLState:",z)}}function F(){try{s.texStorage3D(...arguments)}catch(z){kt("WebGLState:",z)}}function b(){try{s.texImage2D(...arguments)}catch(z){kt("WebGLState:",z)}}function le(){try{s.texImage3D(...arguments)}catch(z){kt("WebGLState:",z)}}function Pe(z){return x[z]!==void 0?x[z]:s.getParameter(z)}function Ee(z,Se){x[z]!==Se&&(s.pixelStorei(z,Se),x[z]=Se)}function we(z){ie.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),ie.copy(z))}function Le(z){ge.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),ge.copy(z))}function ve(z,Se){let ye=p.get(Se);ye===void 0&&(ye=new WeakMap,p.set(Se,ye));let Be=ye.get(z);Be===void 0&&(Be=s.getUniformBlockIndex(Se,z.name),s.uniformBlockBinding(Se,Be,Be),ye.set(z,Be))}function Me(z,Se,ye){const Ue=p.get(Se).get(z);h[Ue]!==ye&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ue,ye),h[Ue]=ye)}function Ne(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),v={},x={},te=null,I={},g={},h={},y=new WeakMap,M=[],w=null,S=!1,_=null,A=null,P=null,C=null,U=null,D=null,E=null,L=new mt(0,0,0),Y=0,H=!1,j=null,re=null,ue=null,O=null,ne=null,ie.set(0,0,s.canvas.width,s.canvas.height),ge.set(0,0,s.canvas.width,s.canvas.height),l.reset(),u.reset(),f.reset()}return{buffers:{color:l,depth:u,stencil:f},enable:ee,disable:Te,bindFramebuffer:Ye,drawBuffers:ke,useProgram:dt,setBlending:Bt,setMaterial:Rt,setFlipSided:Kt,setCullFace:Tt,setLineWidth:pn,setPolygonOffset:Ct,setScissorTest:_t,activeTexture:Zt,bindTexture:Qt,unbindTexture:K,compressedTexImage2D:Pt,compressedTexImage3D:Lt,texImage2D:b,texImage3D:le,pixelStorei:Ee,getParameter:Pe,updateUBOMapping:ve,uniformBlockBinding:Me,texStorage2D:ut,texStorage3D:F,texSubImage2D:ze,texSubImage3D:Fe,compressedTexSubImage2D:zt,compressedTexSubImage3D:it,scissor:we,viewport:Le,reset:Ne}}function $T(s,e,t,r,a,l,u){const f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Ve,v=new WeakMap,x=new Set;let g;const y=new WeakMap,M=new Set,w=new FinalizationRegistry(F=>M.delete(F));let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(F,b){return S?new OffscreenCanvas(F,b):xc("canvas")}function A(F,b,le){let Pe=1;const Ee=ut(F);if((Ee.width>le||Ee.height>le)&&(Pe=le/Math.max(Ee.width,Ee.height)),Pe<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const we=Math.floor(Pe*Ee.width),Le=Math.floor(Pe*Ee.height);g===void 0&&(g=_(we,Le));const ve=b?_(we,Le):g;return ve.width=we,ve.height=Le,ve.getContext("2d").drawImage(F,0,0,we,Le),gt("WebGLRenderer: Texture has been resized from ("+Ee.width+"x"+Ee.height+") to ("+we+"x"+Le+")."),ve}else return"data"in F&&gt("WebGLRenderer: Image in DataTexture is too big ("+Ee.width+"x"+Ee.height+")."),F;return F}function P(F){return F.generateMipmaps}function C(F){s.generateMipmap(F)}function U(F){return F.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?s.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function D(F,b,le,Pe,Ee,we=!1){if(F!==null){if(s[F]!==void 0)return s[F];gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Le;Pe&&(Le=e.get("EXT_texture_norm16"),Le||gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ve=b;if(b===s.RED&&(le===s.FLOAT&&(ve=s.R32F),le===s.HALF_FLOAT&&(ve=s.R16F),le===s.UNSIGNED_BYTE&&(ve=s.R8),le===s.UNSIGNED_SHORT&&Le&&(ve=Le.R16_EXT),le===s.SHORT&&Le&&(ve=Le.R16_SNORM_EXT)),b===s.RED_INTEGER&&(le===s.UNSIGNED_BYTE&&(ve=s.R8UI),le===s.UNSIGNED_SHORT&&(ve=s.R16UI),le===s.UNSIGNED_INT&&(ve=s.R32UI),le===s.BYTE&&(ve=s.R8I),le===s.SHORT&&(ve=s.R16I),le===s.INT&&(ve=s.R32I)),b===s.RG&&(le===s.FLOAT&&(ve=s.RG32F),le===s.HALF_FLOAT&&(ve=s.RG16F),le===s.UNSIGNED_BYTE&&(ve=s.RG8),le===s.UNSIGNED_SHORT&&Le&&(ve=Le.RG16_EXT),le===s.SHORT&&Le&&(ve=Le.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(le===s.UNSIGNED_BYTE&&(ve=s.RG8UI),le===s.UNSIGNED_SHORT&&(ve=s.RG16UI),le===s.UNSIGNED_INT&&(ve=s.RG32UI),le===s.BYTE&&(ve=s.RG8I),le===s.SHORT&&(ve=s.RG16I),le===s.INT&&(ve=s.RG32I)),b===s.RGB_INTEGER&&(le===s.UNSIGNED_BYTE&&(ve=s.RGB8UI),le===s.UNSIGNED_SHORT&&(ve=s.RGB16UI),le===s.UNSIGNED_INT&&(ve=s.RGB32UI),le===s.BYTE&&(ve=s.RGB8I),le===s.SHORT&&(ve=s.RGB16I),le===s.INT&&(ve=s.RGB32I)),b===s.RGBA_INTEGER&&(le===s.UNSIGNED_BYTE&&(ve=s.RGBA8UI),le===s.UNSIGNED_SHORT&&(ve=s.RGBA16UI),le===s.UNSIGNED_INT&&(ve=s.RGBA32UI),le===s.BYTE&&(ve=s.RGBA8I),le===s.SHORT&&(ve=s.RGBA16I),le===s.INT&&(ve=s.RGBA32I)),b===s.RGB&&(le===s.UNSIGNED_SHORT&&Le&&(ve=Le.RGB16_EXT),le===s.SHORT&&Le&&(ve=Le.RGB16_SNORM_EXT),le===s.UNSIGNED_INT_5_9_9_9_REV&&(ve=s.RGB9_E5),le===s.UNSIGNED_INT_10F_11F_11F_REV&&(ve=s.R11F_G11F_B10F)),b===s.RGBA){const Me=we?_c:Dt.getTransfer(Ee);le===s.FLOAT&&(ve=s.RGBA32F),le===s.HALF_FLOAT&&(ve=s.RGBA16F),le===s.UNSIGNED_BYTE&&(ve=Me===Vt?s.SRGB8_ALPHA8:s.RGBA8),le===s.UNSIGNED_SHORT&&Le&&(ve=Le.RGBA16_EXT),le===s.SHORT&&Le&&(ve=Le.RGBA16_SNORM_EXT),le===s.UNSIGNED_SHORT_4_4_4_4&&(ve=s.RGBA4),le===s.UNSIGNED_SHORT_5_5_5_1&&(ve=s.RGB5_A1)}return(ve===s.R16F||ve===s.R32F||ve===s.RG16F||ve===s.RG32F||ve===s.RGBA16F||ve===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function E(F,b){let le;return F?b===null||b===fr||b===Ya?le=s.DEPTH24_STENCIL8:b===Xi?le=s.DEPTH32F_STENCIL8:b===al&&(le=s.DEPTH24_STENCIL8,gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===fr||b===Ya?le=s.DEPTH_COMPONENT24:b===Xi?le=s.DEPTH_COMPONENT32F:b===al&&(le=s.DEPTH_COMPONENT16),le}function L(F,b){return P(F)===!0||F.isFramebufferTexture&&F.minFilter!==On&&F.minFilter!==ui?Math.log2(Math.max(b.width,b.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?b.mipmaps.length:1}function Y(F){const b=new WeakRef(F);r.get(F).__ref=b,M.add(b),w.register(F,b,b)}function H(F){const b=r.get(F).__ref;b!==void 0&&(M.delete(b),w.unregister(b))}function j(F){ue(F.target)}function re(F){O(F.target)}function ue(F){F.removeEventListener("dispose",j),H(F),fe(F),F.isVideoTexture&&v.delete(F),F.isHTMLTexture&&x.delete(F)}function O(F){F.removeEventListener("dispose",re),H(F),Q(F)}function ne(){for(const F of M){const b=F.deref();b!==void 0&&(b.isRenderTarget===!0?O(b):ue(b))}M.clear(),x.clear()}function fe(F){const b=r.get(F);if(b.__webglInit===void 0)return;const le=F.source,Pe=y.get(le);if(Pe){const Ee=Pe[b.__cacheKey];Ee.usedTimes--,Ee.usedTimes===0&&Z(F),Object.keys(Pe).length===0&&y.delete(le)}r.remove(F)}function Z(F){const b=r.get(F);s.deleteTexture(b.__webglTexture);const le=F.source,Pe=y.get(le);delete Pe[b.__cacheKey],u.memory.textures--}function Q(F){const b=r.get(F);b.__depthDisposeCallback&&b.__depthDisposeCallback();const le=F.depthTexture;if(le&&le.renderTarget===F&&ue(le),F.isWebGLCubeRenderTarget)for(let Ee=0;Ee<6;Ee++){if(Array.isArray(b.__webglFramebuffer[Ee]))for(let we=0;we<b.__webglFramebuffer[Ee].length;we++)s.deleteFramebuffer(b.__webglFramebuffer[Ee][we]);else s.deleteFramebuffer(b.__webglFramebuffer[Ee]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[Ee])}else{if(Array.isArray(b.__webglFramebuffer))for(let Ee=0;Ee<b.__webglFramebuffer.length;Ee++)s.deleteFramebuffer(b.__webglFramebuffer[Ee]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Ee=0;Ee<b.__webglColorRenderbuffer.length;Ee++)b.__webglColorRenderbuffer[Ee]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[Ee]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const Pe=F.textures;for(let Ee=0,we=Pe.length;Ee<we;Ee++){const Le=r.get(Pe[Ee]);Le.__webglTexture&&(s.deleteTexture(Le.__webglTexture),u.memory.textures--),r.remove(Pe[Ee])}r.remove(F)}let G=0;function te(){G=0}function I(){return G}function ae(F){G=F}function Ie(){const F=G;return F>=a.maxTextures&&gt("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+a.maxTextures),G+=1,F}function ie(F){const b=[];return b.push(F.wrapS),b.push(F.wrapT),b.push(F.wrapR||0),b.push(F.magFilter),b.push(F.minFilter),b.push(F.anisotropy),b.push(F.internalFormat),b.push(F.format),b.push(F.type),b.push(F.generateMipmaps),b.push(F.mipmapsAutoUpdate),b.push(F.premultiplyAlpha),b.push(F.flipY),b.push(F.unpackAlignment),b.push(F.colorSpace),b.join()}function ge(F,b){const le=r.get(F);if(F.isVideoTexture&&zt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&le.__version!==F.version){const Pe=F.image;if(Pe===null)gt("WebGLRenderer: Texture marked for update but no image data found.");else if(Pe.complete===!1)gt("WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(le,F,b);return}}else F.isExternalTexture&&(le.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,le.__webglTexture,s.TEXTURE0+b)}function be(F,b){const le=r.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&le.__version!==F.version){Rt(le,F,b);return}else F.isExternalTexture&&(le.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,le.__webglTexture,s.TEXTURE0+b)}function Oe(F,b){const le=r.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&le.__version!==F.version){Rt(le,F,b);return}t.bindTexture(s.TEXTURE_3D,le.__webglTexture,s.TEXTURE0+b)}function ee(F,b){const le=r.get(F);if(F.version>0&&le.__version!==F.version){Kt(le,F,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,le.__webglTexture,s.TEXTURE0+b)}const Te={[dc]:s.REPEAT,[Cr]:s.CLAMP_TO_EDGE,[fd]:s.MIRRORED_REPEAT},Ye={[On]:s.NEAREST,[Xy]:s.NEAREST_MIPMAP_NEAREST,[_u]:s.NEAREST_MIPMAP_LINEAR,[ui]:s.LINEAR,[mh]:s.LINEAR_MIPMAP_NEAREST,[ds]:s.LINEAR_MIPMAP_LINEAR},ke={[jy]:s.NEVER,[Hv]:s.ALWAYS,[Ky]:s.LESS,[Bv]:s.LEQUAL,[Zy]:s.EQUAL,[zv]:s.GEQUAL,[Qy]:s.GREATER,[Jy]:s.NOTEQUAL};function dt(F,b){if(b.type===Xi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===ui||b.magFilter===mh||b.magFilter===_u||b.magFilter===ds||b.minFilter===ui||b.minFilter===mh||b.minFilter===_u||b.minFilter===ds)&&gt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(F,s.TEXTURE_WRAP_S,Te[b.wrapS]),s.texParameteri(F,s.TEXTURE_WRAP_T,Te[b.wrapT]),(F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY)&&s.texParameteri(F,s.TEXTURE_WRAP_R,Te[b.wrapR]),s.texParameteri(F,s.TEXTURE_MAG_FILTER,Ye[b.magFilter]),s.texParameteri(F,s.TEXTURE_MIN_FILTER,Ye[b.minFilter]),b.compareFunction&&(s.texParameteri(F,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(F,s.TEXTURE_COMPARE_FUNC,ke[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===On||b.minFilter!==_u&&b.minFilter!==ds||b.type===Xi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||r.get(b).__currentAnisotropy){const le=e.get("EXT_texture_filter_anisotropic");s.texParameterf(F,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,a.getMaxAnisotropy())),r.get(b).__currentAnisotropy=b.anisotropy}}}function yt(F,b){let le=!1;F.__webglInit===void 0&&(F.__webglInit=!0,b.addEventListener("dispose",j),Y(b));const Pe=b.source;let Ee=y.get(Pe);Ee===void 0&&(Ee={},y.set(Pe,Ee));const we=ie(b);if(we!==F.__cacheKey){Ee[we]===void 0&&(Ee[we]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,le=!0),Ee[we].usedTimes++;const Le=Ee[F.__cacheKey];Le!==void 0&&(Ee[F.__cacheKey].usedTimes--,Le.usedTimes===0&&Z(b)),F.__cacheKey=we,F.__webglTexture=Ee[we].texture}return le}function vt(F,b,le){return Math.floor(Math.floor(F/le)/b)}function Bt(F,b,le,Pe){const we=F.updateRanges;if(we.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,le,Pe,b.data);else{we.sort((z,Se)=>z.start-Se.start);let Le=0;for(let z=1;z<we.length;z++){const Se=we[Le],ye=we[z],Be=Se.start+Se.count,Ue=vt(ye.start,b.width,4),He=vt(Se.start,b.width,4);ye.start<=Be+1&&Ue===He&&vt(ye.start+ye.count-1,b.width,4)===Ue?Se.count=Math.max(Se.count,ye.start+ye.count-Se.start):(++Le,we[Le]=ye)}we.length=Le+1;const ve=t.getParameter(s.UNPACK_ROW_LENGTH),Me=t.getParameter(s.UNPACK_SKIP_PIXELS),Ne=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let z=0,Se=we.length;z<Se;z++){const ye=we[z],Be=Math.floor(ye.start/4),Ue=Math.ceil(ye.count/4),He=Be%b.width,N=Math.floor(Be/b.width),$=Ue,k=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,He),t.pixelStorei(s.UNPACK_SKIP_ROWS,N),t.texSubImage2D(s.TEXTURE_2D,0,He,N,$,k,le,Pe,b.data)}F.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ve),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ne)}}function Rt(F,b,le){let Pe=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Pe=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Pe=s.TEXTURE_3D);const Ee=yt(F,b),we=b.source;t.bindTexture(Pe,F.__webglTexture,s.TEXTURE0+le);const Le=r.get(we);if(we.version!==Le.__version||Ee===!0){if(t.activeTexture(s.TEXTURE0+le),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const k=Dt.getPrimaries(Dt.workingColorSpace),X=b.colorSpace===fs?null:Dt.getPrimaries(b.colorSpace),_e=b.colorSpace===fs||k===X?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e)}t.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let Me=A(b.image,!1,a.maxTextureSize);Me=it(b,Me);const Ne=l.convert(b.format,b.colorSpace),z=l.convert(b.type);let Se=D(b.internalFormat,Ne,z,b.normalized,b.colorSpace,b.isVideoTexture);dt(Pe,b);let ye;const Be=b.mipmaps,Ue=b.isVideoTexture!==!0,He=Le.__version===void 0||Ee===!0,N=we.dataReady,$=L(b,Me);if(b.isDepthTexture)Se=E(b.format===ps,b.type),He&&(Ue?t.texStorage2D(s.TEXTURE_2D,1,Se,Me.width,Me.height):t.texImage2D(s.TEXTURE_2D,0,Se,Me.width,Me.height,0,Ne,z,null));else if(b.isDataTexture)if(Be.length>0){Ue&&He&&t.texStorage2D(s.TEXTURE_2D,$,Se,Be[0].width,Be[0].height);for(let k=0,X=Be.length;k<X;k++)ye=Be[k],Ue?N&&t.texSubImage2D(s.TEXTURE_2D,k,0,0,ye.width,ye.height,Ne,z,ye.data):t.texImage2D(s.TEXTURE_2D,k,Se,ye.width,ye.height,0,Ne,z,ye.data);b.generateMipmaps=!1}else Ue?(He&&t.texStorage2D(s.TEXTURE_2D,$,Se,Me.width,Me.height),N&&Bt(b,Me,Ne,z)):t.texImage2D(s.TEXTURE_2D,0,Se,Me.width,Me.height,0,Ne,z,Me.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ue&&He&&t.texStorage3D(s.TEXTURE_2D_ARRAY,$,Se,Be[0].width,Be[0].height,Me.depth);for(let k=0,X=Be.length;k<X;k++)if(ye=Be[k],b.format!==ur)if(Ne!==null)if(Ue){if(N)if(b.layerUpdates.size>0){const _e=jg(ye.width,ye.height,b.format,b.type);for(const oe of b.layerUpdates){const Ze=ye.data.subarray(oe*_e/ye.data.BYTES_PER_ELEMENT,(oe+1)*_e/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,k,0,0,oe,ye.width,ye.height,1,Ne,Ze)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,k,0,0,0,ye.width,ye.height,Me.depth,Ne,ye.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,k,Se,ye.width,ye.height,Me.depth,0,ye.data,0,0);else gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?N&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,k,0,0,0,ye.width,ye.height,Me.depth,Ne,z,ye.data):t.texImage3D(s.TEXTURE_2D_ARRAY,k,Se,ye.width,ye.height,Me.depth,0,Ne,z,ye.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Ue&&He&&t.texStorage2D(s.TEXTURE_2D,$,Se,Be[0].width,Be[0].height);for(let k=0,X=Be.length;k<X;k++)ye=Be[k],b.format!==ur?Ne!==null?Ue?N&&t.compressedTexSubImage2D(s.TEXTURE_2D,k,0,0,ye.width,ye.height,Ne,ye.data):t.compressedTexImage2D(s.TEXTURE_2D,k,Se,ye.width,ye.height,0,ye.data):gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?N&&t.texSubImage2D(s.TEXTURE_2D,k,0,0,ye.width,ye.height,Ne,z,ye.data):t.texImage2D(s.TEXTURE_2D,k,Se,ye.width,ye.height,0,Ne,z,ye.data)}else if(b.isDataArrayTexture)if(Ue){if(He&&t.texStorage3D(s.TEXTURE_2D_ARRAY,$,Se,Me.width,Me.height,Me.depth),N)if(b.layerUpdates.size>0){const k=jg(Me.width,Me.height,b.format,b.type);for(const X of b.layerUpdates){const _e=Me.data.subarray(X*k/Me.data.BYTES_PER_ELEMENT,(X+1)*k/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,X,Me.width,Me.height,1,Ne,z,_e)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,Ne,z,Me.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Se,Me.width,Me.height,Me.depth,0,Ne,z,Me.data);else if(b.isData3DTexture)Ue?(He&&t.texStorage3D(s.TEXTURE_3D,$,Se,Me.width,Me.height,Me.depth),N&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,Ne,z,Me.data)):t.texImage3D(s.TEXTURE_3D,0,Se,Me.width,Me.height,Me.depth,0,Ne,z,Me.data);else if(b.isFramebufferTexture){if(He)if(Ue)t.texStorage2D(s.TEXTURE_2D,$,Se,Me.width,Me.height);else{let k=Me.width,X=Me.height;for(let _e=0;_e<$;_e++)t.texImage2D(s.TEXTURE_2D,_e,Se,k,X,0,Ne,z,null),k>>=1,X>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in s){const k=s.canvas;if(k.hasAttribute("layoutsubtree")||k.setAttribute("layoutsubtree","true"),Me.parentNode!==k){k.appendChild(Me),x.add(b),k.onpaint=X=>{const _e=X.changedElements;for(const oe of x)_e.includes(oe.image)&&(oe.needsUpdate=!0)},k.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Me);else{const _e=s.RGBA,oe=s.RGBA,Ze=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,_e,oe,Ze,Me)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Be.length>0){if(Ue&&He){const k=ut(Be[0]);t.texStorage2D(s.TEXTURE_2D,$,Se,k.width,k.height)}for(let k=0,X=Be.length;k<X;k++)ye=Be[k],Ue?N&&t.texSubImage2D(s.TEXTURE_2D,k,0,0,Ne,z,ye):t.texImage2D(s.TEXTURE_2D,k,Se,Ne,z,ye);b.generateMipmaps=!1}else if(Ue){if(He){const k=ut(Me);t.texStorage2D(s.TEXTURE_2D,$,Se,k.width,k.height)}N&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ne,z,Me)}else t.texImage2D(s.TEXTURE_2D,0,Se,Ne,z,Me);P(b)&&b.mipmapsAutoUpdate===!0&&C(Pe),Le.__version=we.version,b.onUpdate&&b.onUpdate(b)}F.__version=b.version}function Kt(F,b,le){if(b.image.length!==6)return;const Pe=yt(F,b),Ee=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+le);const we=r.get(Ee);if(Ee.version!==we.__version||Pe===!0){t.activeTexture(s.TEXTURE0+le);const Le=Dt.getPrimaries(Dt.workingColorSpace),ve=b.colorSpace===fs?null:Dt.getPrimaries(b.colorSpace),Me=b.colorSpace===fs||Le===ve?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);const Ne=b.isCompressedTexture||b.image[0].isCompressedTexture,z=b.image[0]&&b.image[0].isDataTexture,Se=[];for(let oe=0;oe<6;oe++)!Ne&&!z?Se[oe]=A(b.image[oe],!0,a.maxCubemapSize):Se[oe]=z?b.image[oe].image:b.image[oe],Se[oe]=it(b,Se[oe]);const ye=Se[0],Be=l.convert(b.format,b.colorSpace),Ue=l.convert(b.type);let He=D(b.internalFormat,Be,Ue,b.normalized,b.colorSpace);const N=b.isVideoTexture!==!0,$=we.__version===void 0||Pe===!0,k=Ee.dataReady;let X=L(b,ye);dt(s.TEXTURE_CUBE_MAP,b);let _e;if(b.isDepthTexture){if(He=E(b.format===ps,b.type),$)if(N)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,He,ye.width,ye.height);else for(let oe=0;oe<6;oe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,He,ye.width,ye.height,0,Be,Ue,null)}else if(Ne){N&&$&&t.texStorage2D(s.TEXTURE_CUBE_MAP,X,He,ye.width,ye.height);for(let oe=0;oe<6;oe++){_e=Se[oe].mipmaps;for(let Ze=0;Ze<_e.length;Ze++){const Ae=_e[Ze];b.format!==ur?Be!==null?N?k&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ze,0,0,Ae.width,Ae.height,Be,Ae.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ze,He,Ae.width,Ae.height,0,Ae.data):gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?k&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ze,0,0,Ae.width,Ae.height,Be,Ue,Ae.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ze,He,Ae.width,Ae.height,0,Be,Ue,Ae.data)}}}else{if(_e=b.mipmaps,N&&$){_e.length>0&&X++;const oe=ut(Se[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,X,He,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(z){N?k&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Se[oe].width,Se[oe].height,Be,Ue,Se[oe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,He,Se[oe].width,Se[oe].height,0,Be,Ue,Se[oe].data);for(let Ze=0;Ze<_e.length;Ze++){const ct=_e[Ze].image[oe].image;N?k&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ze+1,0,0,ct.width,ct.height,Be,Ue,ct.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ze+1,He,ct.width,ct.height,0,Be,Ue,ct.data)}}else{N?k&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Be,Ue,Se[oe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,He,Be,Ue,Se[oe]);for(let Ze=0;Ze<_e.length;Ze++){const Ae=_e[Ze];N?k&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ze+1,0,0,Be,Ue,Ae.image[oe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ze+1,He,Be,Ue,Ae.image[oe])}}}P(b)&&b.mipmapsAutoUpdate===!0&&C(s.TEXTURE_CUBE_MAP),we.__version=Ee.version,b.onUpdate&&b.onUpdate(b)}F.__version=b.version}function Tt(F,b,le,Pe,Ee,we){const Le=l.convert(le.format,le.colorSpace),ve=l.convert(le.type),Me=D(le.internalFormat,Le,ve,le.normalized,le.colorSpace),Ne=r.get(b),z=r.get(le);if(z.__renderTarget=b,!Ne.__hasExternalTextures){const Se=Math.max(1,b.width>>we),ye=Math.max(1,b.height>>we);Ee===s.TEXTURE_3D||Ee===s.TEXTURE_2D_ARRAY?t.texImage3D(Ee,we,Me,Se,ye,b.depth,0,Le,ve,null):t.texImage2D(Ee,we,Me,Se,ye,0,Le,ve,null)}t.bindFramebuffer(s.FRAMEBUFFER,F),Fe(b)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pe,Ee,z.__webglTexture,0,ze(b)):(Ee===s.TEXTURE_2D||Ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Pe,Ee,z.__webglTexture,we),t.bindFramebuffer(s.FRAMEBUFFER,null)}function pn(F,b,le){if(s.bindRenderbuffer(s.RENDERBUFFER,F),b.depthBuffer){const Pe=b.depthTexture,Ee=Pe&&Pe.isDepthTexture?Pe.type:null,we=E(b.stencilBuffer,Ee),Le=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Fe(b)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ze(b),we,b.width,b.height):le?s.renderbufferStorageMultisample(s.RENDERBUFFER,ze(b),we,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,we,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Le,s.RENDERBUFFER,F)}else{const Pe=b.textures;for(let Ee=0;Ee<Pe.length;Ee++){const we=Pe[Ee],Le=l.convert(we.format,we.colorSpace),ve=l.convert(we.type),Me=D(we.internalFormat,Le,ve,we.normalized,we.colorSpace);Fe(b)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ze(b),Me,b.width,b.height):le?s.renderbufferStorageMultisample(s.RENDERBUFFER,ze(b),Me,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Me,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ct(F,b,le){const Pe=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,F),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Ee=r.get(b.depthTexture);Ee.__renderTarget=b;const we=Pe?b.depthTexture.image[0]:b.depthTexture.image;(!Ee.__webglTexture||we.width!==b.width||we.height!==b.height)&&(we.width=b.width,we.height=b.height,b.depthTexture.needsUpdate=!0),Pe?ee(b.depthTexture,0):ge(b.depthTexture,0);const Le=Ee.__webglTexture,ve=ze(b),Me=Pe?s.TEXTURE_CUBE_MAP_POSITIVE_X+le:s.TEXTURE_2D,Ne=b.depthTexture.format===ps?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===vs)Fe(b)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ne,Me,Le,0,ve):s.framebufferTexture2D(s.FRAMEBUFFER,Ne,Me,Le,0);else if(b.depthTexture.format===ps)Fe(b)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ne,Me,Le,0,ve):s.framebufferTexture2D(s.FRAMEBUFFER,Ne,Me,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _t(F){const b=r.get(F),le=F.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==F.depthTexture){const Pe=F.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Pe){const Ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Pe.removeEventListener("dispose",Ee)};Pe.addEventListener("dispose",Ee),b.__depthDisposeCallback=Ee}b.__boundDepthTexture=Pe}if(F.depthTexture&&!b.__autoAllocateDepthBuffer)if(le)for(let Pe=0;Pe<6;Pe++)Ct(b.__webglFramebuffer[Pe],F,Pe);else F.texture.mipmaps.length>0?Ct(b.__webglFramebuffer[0],F,0):Ct(b.__webglFramebuffer,F,0);else if(le){b.__webglDepthbuffer=[];for(let Pe=0;Pe<6;Pe++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[Pe]),b.__webglDepthbuffer[Pe]===void 0)b.__webglDepthbuffer[Pe]=s.createRenderbuffer(),pn(b.__webglDepthbuffer[Pe],F,!1);else{const Ee=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=b.__webglDepthbuffer[Pe];s.bindRenderbuffer(s.RENDERBUFFER,we),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ee,s.RENDERBUFFER,we)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),pn(b.__webglDepthbuffer,F,!1);else{const Ee=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,we),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ee,s.RENDERBUFFER,we)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Zt(F,b,le){const Pe=r.get(F);b!==void 0&&Tt(Pe.__webglFramebuffer,F,F.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),le!==void 0&&_t(F)}function Qt(F){const b=F.texture,le=r.get(F),Pe=r.get(b);F.addEventListener("dispose",re),Y(F);const Ee=F.textures,we=F.isWebGLCubeRenderTarget===!0,Le=Ee.length>1;if(Le||(Pe.__webglTexture===void 0&&(Pe.__webglTexture=s.createTexture()),Pe.__version=b.version,u.memory.textures++),we){le.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(b.mipmaps.length>0){le.__webglFramebuffer[ve]=[];for(let Me=0;Me<b.mipmaps.length;Me++)le.__webglFramebuffer[ve][Me]=s.createFramebuffer()}else le.__webglFramebuffer[ve]=s.createFramebuffer()}else{if(b.mipmaps.length>0){le.__webglFramebuffer=[];for(let ve=0;ve<b.mipmaps.length;ve++)le.__webglFramebuffer[ve]=s.createFramebuffer()}else le.__webglFramebuffer=s.createFramebuffer();if(Le)for(let ve=0,Me=Ee.length;ve<Me;ve++){const Ne=r.get(Ee[ve]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=s.createTexture(),u.memory.textures++)}if(F.samples>0&&Fe(F)===!1){le.__webglMultisampledFramebuffer=s.createFramebuffer(),le.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,le.__webglMultisampledFramebuffer);for(let ve=0;ve<Ee.length;ve++){const Me=Ee[ve];le.__webglColorRenderbuffer[ve]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,le.__webglColorRenderbuffer[ve]);const Ne=l.convert(Me.format,Me.colorSpace),z=l.convert(Me.type),Se=D(Me.internalFormat,Ne,z,Me.normalized,Me.colorSpace,F.isXRRenderTarget===!0),ye=ze(F);s.renderbufferStorageMultisample(s.RENDERBUFFER,ye,Se,F.width,F.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,le.__webglColorRenderbuffer[ve])}s.bindRenderbuffer(s.RENDERBUFFER,null),F.depthBuffer&&(le.__webglDepthRenderbuffer=s.createRenderbuffer(),pn(le.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(we){t.bindTexture(s.TEXTURE_CUBE_MAP,Pe.__webglTexture),dt(s.TEXTURE_CUBE_MAP,b);for(let ve=0;ve<6;ve++)if(b.mipmaps.length>0)for(let Me=0;Me<b.mipmaps.length;Me++)Tt(le.__webglFramebuffer[ve][Me],F,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Me);else Tt(le.__webglFramebuffer[ve],F,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);P(b)?C(s.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let ve=0,Me=Ee.length;ve<Me;ve++){const Ne=Ee[ve],z=r.get(Ne);let Se=s.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Se=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Se,z.__webglTexture),dt(Se,Ne),Tt(le.__webglFramebuffer,F,Ne,s.COLOR_ATTACHMENT0+ve,Se,0),P(Ne)&&C(Se)}t.unbindTexture()}else{let ve=s.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ve=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ve,Pe.__webglTexture),dt(ve,b),b.mipmaps.length>0)for(let Me=0;Me<b.mipmaps.length;Me++)Tt(le.__webglFramebuffer[Me],F,b,s.COLOR_ATTACHMENT0,ve,Me);else Tt(le.__webglFramebuffer,F,b,s.COLOR_ATTACHMENT0,ve,0);P(b)?C(ve):b.mipmaps.length>0&&s.texParameteri(ve,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&_t(F)}function K(F){const b=F.textures;for(let le=0,Pe=b.length;le<Pe;le++){const Ee=b[le];if(P(Ee)&&Ee.mipmapsAutoUpdate===!0){const we=U(F),Le=r.get(Ee).__webglTexture;t.bindTexture(we,Le),C(we),t.unbindTexture()}}}const Pt=[];function Lt(F){if(F.samples>0){if(Fe(F)===!1){const b=F.textures,le=F.width,Pe=F.height;let Ee=s.COLOR_BUFFER_BIT;const we=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Le=r.get(F),ve=b.length>1;if(ve)for(let Ne=0;Ne<b.length;Ne++)t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ne=0;Ne<b.length;Ne++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(Ee|=s.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(Ee|=s.STENCIL_BUFFER_BIT)),ve){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Le.__webglColorRenderbuffer[Ne]);const z=r.get(b[Ne]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,z,0)}s.blitFramebuffer(0,0,le,Pe,0,0,le,Pe,Ee,s.NEAREST),h===!0&&(Pt.length=0,Pt.push(s.COLOR_ATTACHMENT0+Ne),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&Pt.push(we),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Pt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ve)for(let Ne=0;Ne<b.length;Ne++){t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,Le.__webglColorRenderbuffer[Ne]);const z=r.get(b[Ne]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,z,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&h){const b=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function ze(F){return Math.min(a.maxSamples,F.samples)}function Fe(F){const b=r.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function zt(F){const b=u.render.frame;v.get(F)!==b&&(v.set(F,b),F.update())}function it(F,b){const le=F.colorSpace,Pe=F.format,Ee=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||le!==vc&&le!==fs&&(Dt.getTransfer(le)===Vt?(Pe!==ur||Ee!==yi)&&gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",le)),b}function ut(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(p.width=F.naturalWidth||F.width,p.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(p.width=F.displayWidth,p.height=F.displayHeight):(p.width=F.width,p.height=F.height),p}this.allocateTextureUnit=Ie,this.resetTextureUnits=te,this.getTextureUnits=I,this.setTextureUnits=ae,this.setTexture2D=ge,this.setTexture2DArray=be,this.setTexture3D=Oe,this.setTextureCube=ee,this.rebindTextures=Zt,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=Fe,this.dispose=ne}function jT(s,e){function t(r,a=fs){let l;const u=Dt.getTransfer(a);if(r===yi)return s.UNSIGNED_BYTE;if(r===cp)return s.UNSIGNED_SHORT_4_4_4_4;if(r===fp)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Uv)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===Ov)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===Dv)return s.BYTE;if(r===Iv)return s.SHORT;if(r===al)return s.UNSIGNED_SHORT;if(r===up)return s.INT;if(r===fr)return s.UNSIGNED_INT;if(r===Xi)return s.FLOAT;if(r===ci)return s.HALF_FLOAT;if(r===Fv)return s.ALPHA;if(r===kv)return s.RGB;if(r===ur)return s.RGBA;if(r===vs)return s.DEPTH_COMPONENT;if(r===ps)return s.DEPTH_STENCIL;if(r===hp)return s.RED;if(r===dp)return s.RED_INTEGER;if(r===Ws)return s.RG;if(r===pp)return s.RG_INTEGER;if(r===mp)return s.RGBA_INTEGER;if(r===rc||r===sc||r===ac||r===oc)if(u===Vt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===rc)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===sc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ac)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===oc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===rc)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===sc)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ac)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===oc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===hd||r===dd||r===pd||r===md)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===hd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===dd)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===pd)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===md)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===gd||r===vd||r===_d||r===xd||r===yd||r===pc||r===Sd)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===gd||r===vd)return u===Vt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===_d)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(r===xd)return l.COMPRESSED_R11_EAC;if(r===yd)return l.COMPRESSED_SIGNED_R11_EAC;if(r===pc)return l.COMPRESSED_RG11_EAC;if(r===Sd)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Md||r===Ed||r===wd||r===Td||r===bd||r===Ad||r===Rd||r===Cd||r===Pd||r===Ld||r===Nd||r===Dd||r===Id||r===Ud)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===Md)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ed)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===wd)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Td)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===bd)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ad)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Rd)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Cd)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Pd)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ld)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Nd)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Dd)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Id)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ud)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Od||r===Fd||r===kd)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===Od)return u===Vt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Fd)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===kd)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Bd||r===zd||r===mc||r===Hd)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===Bd)return l.COMPRESSED_RED_RGTC1_EXT;if(r===zd)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===mc)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Hd)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ya?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}const KT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ZT=`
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

}`;class QT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const r=new s_(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Qn({vertexShader:KT,fragmentShader:ZT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new Di(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class JT extends xs{constructor(e,t){super();const r=this;let a=null,l=1,u=null,f="local-floor",h=1,p=null,v=null,x=null,g=null,y=null,M=null;const w=typeof XRWebGLBinding<"u",S=new QT,_={},A=t.getContextAttributes();let P=null,C=null;const U=[],D=[],E=new Ve;let L=null,Y=null;const H=new xi;H.viewport=new ln;const j=new xi;j.viewport=new ln;const re=[H,j],ue=new lM;let O=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let ge=U[ie];return ge===void 0&&(ge=new Eh,U[ie]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(ie){let ge=U[ie];return ge===void 0&&(ge=new Eh,U[ie]=ge),ge.getGripSpace()},this.getHand=function(ie){let ge=U[ie];return ge===void 0&&(ge=new Eh,U[ie]=ge),ge.getHandSpace()};function fe(ie){const ge=D.indexOf(ie.inputSource);if(ge===-1)return;const be=U[ge];be!==void 0&&(be.update(ie.inputSource,ie.frame,p||u),be.dispatchEvent({type:ie.type,data:ie.inputSource}))}function Z(){a.removeEventListener("select",fe),a.removeEventListener("selectstart",fe),a.removeEventListener("selectend",fe),a.removeEventListener("squeeze",fe),a.removeEventListener("squeezestart",fe),a.removeEventListener("squeezeend",fe),a.removeEventListener("end",Z),a.removeEventListener("inputsourceschange",Q);for(let ie=0;ie<U.length;ie++){const ge=D[ie];ge!==null&&(D[ie]=null,U[ie].disconnect(ge))}O=null,ne=null,S.reset();for(const ie in _)delete _[ie];if(e.setRenderTarget(P),y=null,g=null,x=null,a=null,C=null,Ie.stop(),r.isPresenting=!1,e.setPixelRatio(L),e.setSize(E.width,E.height,!1),Y!==null){const ie=Y.camera;ie.fov=Y.fov,ie.zoom=Y.zoom,ie.updateProjectionMatrix(),Y=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){l=ie,r.isPresenting===!0&&gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){f=ie,r.isPresenting===!0&&gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(ie){p=ie},this.getBaseLayer=function(){return g!==null?g:y},this.getBinding=function(){return x===null&&w&&(x=new XRWebGLBinding(a,t)),x},this.getFrame=function(){return M},this.getSession=function(){return a},this.setSession=async function(ie){if(a=ie,a!==null){if(P=e.getRenderTarget(),a.addEventListener("select",fe),a.addEventListener("selectstart",fe),a.addEventListener("selectend",fe),a.addEventListener("squeeze",fe),a.addEventListener("squeezestart",fe),a.addEventListener("squeezeend",fe),a.addEventListener("end",Z),a.addEventListener("inputsourceschange",Q),A.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(E),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Oe=null,ee=null;A.depth&&(ee=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=A.stencil?ps:vs,Oe=A.stencil?Ya:fr);const Te={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:l};x=this.getBinding(),g=x.createProjectionLayer(Te),a.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),C=new fi(g.textureWidth,g.textureHeight,{format:ur,type:yi,depthTexture:new $a(g.textureWidth,g.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{const be={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:l};y=new XRWebGLLayer(a,t,be),a.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),C=new fi(y.framebufferWidth,y.framebufferHeight,{format:ur,type:yi,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:y.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(h),p=null,u=await a.requestReferenceSpace(f),Ie.setContext(a),Ie.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function Q(ie){for(let ge=0;ge<ie.removed.length;ge++){const be=ie.removed[ge],Oe=D.indexOf(be);Oe>=0&&(D[Oe]=null,U[Oe].disconnect(be))}for(let ge=0;ge<ie.added.length;ge++){const be=ie.added[ge];let Oe=D.indexOf(be);if(Oe===-1){for(let Te=0;Te<U.length;Te++)if(Te>=D.length){D.push(be),Oe=Te;break}else if(D[Te]===null){D[Te]=be,Oe=Te;break}if(Oe===-1)break}const ee=U[Oe];ee&&ee.connect(be)}}function G(ie,ge){ge===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(ge.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(a===null)return;let ge=ie.near,be=ie.far;S.texture!==null&&(S.depthNear>0&&(ge=S.depthNear),S.depthFar>0&&(be=S.depthFar)),ue.near=j.near=H.near=ge,ue.far=j.far=H.far=be,(O!==ue.near||ne!==ue.far)&&(a.updateRenderState({depthNear:ue.near,depthFar:ue.far}),O=ue.near,ne=ue.far),ue.layers.mask=ie.layers.mask|6,H.layers.mask=ue.layers.mask&-5,j.layers.mask=ue.layers.mask&-3;const Oe=ie.parent,ee=ue.cameras;G(ue,Oe);for(let Te=0;Te<ee.length;Te++)G(ee[Te],Oe);ue.projectionMatrix.copy(H.projectionMatrix),ue.projectionMatrixInverse.copy(H.projectionMatrixInverse),Y===null&&ie.isPerspectiveCamera&&(Y={camera:ie,fov:ie.fov,zoom:ie.zoom}),te(ie,ue,Oe)};function te(ie,ge,be){be===null?ie.matrix.copy(ge.matrixWorld):(ie.matrix.copy(be.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(ge.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(ge.projectionMatrix),ie.projectionMatrixInverse.copy(ge.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=Sc*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return ue},this.getFoveation=function(){if(!(g===null&&y===null))return h},this.setFoveation=function(ie){h=ie,g!==null&&(g.fixedFoveation=ie),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=ie)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(ue)},this.getCameraTexture=function(ie){return _[ie]};let I=null;function ae(ie,ge){if(v=ge.getViewerPose(p||u),M=ge,v!==null){const be=v.views;y!==null&&(e.setRenderTargetFramebuffer(C,y.framebuffer),e.setRenderTarget(C));let Oe=!1;be.length!==ue.cameras.length&&(ue.cameras.length=0,Oe=!0);for(let ke=0;ke<be.length;ke++){const dt=be[ke];let yt=null;if(y!==null)yt=y.getViewport(dt);else{const Bt=x.getViewSubImage(g,dt);yt=Bt.viewport,ke===0&&(e.setRenderTargetTextures(C,Bt.colorTexture,Bt.depthStencilTexture),e.setRenderTarget(C))}let vt=re[ke];vt===void 0&&(vt=new xi,vt.layers.enable(ke),vt.viewport=new ln,re[ke]=vt),vt.matrix.fromArray(dt.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(dt.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(yt.x,yt.y,yt.width,yt.height),ke===0&&(ue.matrix.copy(vt.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale)),Oe===!0&&ue.cameras.push(vt)}const ee=a.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&w){x=r.getBinding();const ke=x.getDepthInformation(be[0]);ke&&ke.isValid&&ke.texture&&S.init(ke,a.renderState)}if(ee&&ee.includes("camera-access")&&w){e.state.unbindTexture(),x=r.getBinding();for(let ke=0;ke<be.length;ke++){const dt=be[ke].camera;if(dt){let yt=_[dt];yt||(yt=new s_,_[dt]=yt);const vt=x.getCameraImage(dt);yt.sourceTexture=vt}}}}for(let be=0;be<U.length;be++){const Oe=D[be],ee=U[be];Oe!==null&&ee!==void 0&&ee.update(Oe,ge,p||u)}I&&I(ie,ge),ge.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ge}),M=null}const Ie=new c_;Ie.setAnimationLoop(ae),this.setAnimationLoop=function(ie){I=ie},this.dispose=function(){}}}const eb=new Wt,y_=new St;y_.set(-1,0,0,0,1,0,0,0,1);function tb(s,e){function t(S,_){S.matrixAutoUpdate===!0&&S.updateMatrix(),_.value.copy(S.matrix)}function r(S,_){_.color.getRGB(S.fogColor.value,o_(s)),_.isFog?(S.fogNear.value=_.near,S.fogFar.value=_.far):_.isFogExp2&&(S.fogDensity.value=_.density)}function a(S,_,A,P,C){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?l(S,_):_.isMeshLambertMaterial?(l(S,_),_.envMap&&(S.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(l(S,_),x(S,_)):_.isMeshPhongMaterial?(l(S,_),v(S,_),_.envMap&&(S.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(l(S,_),g(S,_),_.isMeshPhysicalMaterial&&y(S,_,C)):_.isMeshMatcapMaterial?(l(S,_),M(S,_)):_.isMeshDepthMaterial?l(S,_):_.isMeshDistanceMaterial?(l(S,_),w(S,_)):_.isMeshNormalMaterial?l(S,_):_.isLineBasicMaterial?(u(S,_),_.isLineDashedMaterial&&f(S,_)):_.isPointsMaterial?h(S,_,A,P):_.isSpriteMaterial?p(S,_):_.isShadowMaterial?(S.color.value.copy(_.color),S.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function l(S,_){S.opacity.value=_.opacity,_.color&&S.diffuse.value.copy(_.color),_.emissive&&S.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(S.map.value=_.map,t(_.map,S.mapTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,t(_.alphaMap,S.alphaMapTransform)),_.bumpMap&&(S.bumpMap.value=_.bumpMap,t(_.bumpMap,S.bumpMapTransform),S.bumpScale.value=_.bumpScale,_.side===Jn&&(S.bumpScale.value*=-1)),_.normalMap&&(S.normalMap.value=_.normalMap,t(_.normalMap,S.normalMapTransform),S.normalScale.value.copy(_.normalScale),_.side===Jn&&S.normalScale.value.negate()),_.displacementMap&&(S.displacementMap.value=_.displacementMap,t(_.displacementMap,S.displacementMapTransform),S.displacementScale.value=_.displacementScale,S.displacementBias.value=_.displacementBias),_.emissiveMap&&(S.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,S.emissiveMapTransform)),_.specularMap&&(S.specularMap.value=_.specularMap,t(_.specularMap,S.specularMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest);const A=e.get(_),P=A.envMap,C=A.envMapRotation;P&&(S.envMap.value=P,S.envMapRotation.value.setFromMatrix4(eb.makeRotationFromEuler(C)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(y_),S.reflectivity.value=_.reflectivity,S.ior.value=_.ior,S.refractionRatio.value=_.refractionRatio),_.lightMap&&(S.lightMap.value=_.lightMap,S.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,S.lightMapTransform)),_.aoMap&&(S.aoMap.value=_.aoMap,S.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,S.aoMapTransform))}function u(S,_){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,_.map&&(S.map.value=_.map,t(_.map,S.mapTransform))}function f(S,_){S.dashSize.value=_.dashSize,S.totalSize.value=_.dashSize+_.gapSize,S.scale.value=_.scale}function h(S,_,A,P){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,S.size.value=_.size*A,S.scale.value=P*.5,_.map&&(S.map.value=_.map,t(_.map,S.uvTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,t(_.alphaMap,S.alphaMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest)}function p(S,_){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,S.rotation.value=_.rotation,_.map&&(S.map.value=_.map,t(_.map,S.mapTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,t(_.alphaMap,S.alphaMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest)}function v(S,_){S.specular.value.copy(_.specular),S.shininess.value=Math.max(_.shininess,1e-4)}function x(S,_){_.gradientMap&&(S.gradientMap.value=_.gradientMap)}function g(S,_){S.metalness.value=_.metalness,_.metalnessMap&&(S.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,S.metalnessMapTransform)),S.roughness.value=_.roughness,_.roughnessMap&&(S.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,S.roughnessMapTransform)),_.envMap&&(S.envMapIntensity.value=_.envMapIntensity)}function y(S,_,A){S.ior.value=_.ior,_.diffuseRoughness>0&&(S.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(S.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,S.diffuseRoughnessMapTransform))),_.sheen>0&&(S.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),S.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(S.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,S.sheenColorMapTransform)),_.sheenRoughnessMap&&(S.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,S.sheenRoughnessMapTransform))),_.clearcoat>0&&(S.clearcoat.value=_.clearcoat,S.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(S.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,S.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(S.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Jn&&S.clearcoatNormalScale.value.negate())),_.dispersion>0&&(S.dispersion.value=_.dispersion),_.retroreflectivity>0&&(S.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(S.iridescence.value=_.iridescence,S.iridescenceIOR.value=_.iridescenceIOR,S.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,S.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(S.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,S.iridescenceMapTransform)),_.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),_.transmission>0&&(S.transmission.value=_.transmission,S.transmissionSamplerMap.value=A.texture,S.transmissionSamplerSize.value.set(A.width,A.height),_.transmissionMap&&(S.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,S.transmissionMapTransform)),S.thickness.value=_.thickness,_.thicknessMap&&(S.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=_.attenuationDistance,S.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(S.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(S.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=_.specularIntensity,S.specularColor.value.copy(_.specularColor),_.specularColorMap&&(S.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,S.specularColorMapTransform)),_.specularIntensityMap&&(S.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,S.specularIntensityMapTransform))}function M(S,_){_.matcap&&(S.matcap.value=_.matcap)}function w(S,_){const A=e.get(_).light;S.referencePosition.value.setFromMatrixPosition(A.matrixWorld),S.nearDistance.value=A.shadow.camera.near,S.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function nb(s,e,t,r){let a={},l={};function u(A,P){const C=P.program;r.uniformBlockBinding(A,C,a[A.id])}function f(A,P){let C=a[A.id];C===void 0&&(M(A),C=h(A),a[A.id]=C,A.addEventListener("dispose",S));const U=P.program;r.updateUBOMapping(A,U);const D=e.render.frame;l[A.id]!==D&&(p(A),l[A.id]=D)}function h(A){const P=s.createBuffer(),C=A.__size,U=A.usage;return s.bindBuffer(s.UNIFORM_BUFFER,P),s.bufferData(s.UNIFORM_BUFFER,C,U),s.bindBuffer(s.UNIFORM_BUFFER,null),P}function p(A){const P=a[A.id],C=A.uniforms,U=A.__cache;s.bindBuffer(s.UNIFORM_BUFFER,P);for(let D=0,E=C.length;D<E;D++){const L=C[D];if(Array.isArray(L))for(let Y=0,H=L.length;Y<H;Y++)v(L[Y],D,Y,U);else v(L,D,0,U)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function v(A,P,C,U){if(g(A,P,C,U)===!0){const D=A.__offset,E=A.value;if(Array.isArray(E)){let L=0;for(let Y=0;Y<E.length;Y++){const H=E[Y],j=w(H,!0);x(H,A.__data,L),L+=j.storage/Float32Array.BYTES_PER_ELEMENT}}else x(E,A.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,D,A.__data)}}function x(A,P,C){typeof A=="number"||typeof A=="boolean"?P[C]=A:A.isMatrix3?(P[C]=A.elements[0],P[C+1]=A.elements[1],P[C+2]=A.elements[2],P[C+3]=0,P[C+4]=A.elements[3],P[C+5]=A.elements[4],P[C+6]=A.elements[5],P[C+7]=0,P[C+8]=A.elements[6],P[C+9]=A.elements[7],P[C+10]=A.elements[8],P[C+11]=0):ArrayBuffer.isView(A)?P.set(A.subarray(0,P.length-C),C):A.toArray(P,C)}function g(A,P,C,U){const D=A.value,E=P+"_"+C;if(Array.isArray(D)){U[E]===void 0&&(U[E]=[]);const L=U[E];let Y=!1;for(let H=0;H<D.length;H++)y(D[H],L,H)===!0&&(Y=!0);return Y}return y(D,U,E)}function y(A,P,C){if(P[C]===void 0)return typeof A=="number"||typeof A=="boolean"?P[C]=A:ArrayBuffer.isView(A)?P[C]=A.slice():P[C]=A.clone(),!0;{const U=P[C];if(typeof A=="number"||typeof A=="boolean"){if(U!==A)return P[C]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(U.equals(A)===!1)return U.copy(A),!0}}return!1}function M(A){const P=A.uniforms;let C=0;const U=16;for(let E=0,L=P.length;E<L;E++){const Y=Array.isArray(P[E])?P[E]:[P[E]];for(let H=0,j=Y.length;H<j;H++){const re=Y[H],ue=Array.isArray(re.value)?re.value:[re.value],O=Array.isArray(P[E])||Array.isArray(re.value);let ne=C;for(let Z=0,Q=ue.length;Z<Q;Z++){const G=ue[Z],te=w(G,O),I=C%U,ae=I%te.boundary,Ie=I+ae;C+=ae,Ie!==0&&U-Ie<te.storage&&(C+=U-Ie),Z===0&&(ne=C),C+=te.storage}const fe=re.type==="int"?Int32Array:re.type==="uint"?Uint32Array:Float32Array;re.__data=new fe((C-ne)/Float32Array.BYTES_PER_ELEMENT),re.__offset=ne}}const D=C%U;return D>0&&(C+=U-D),A.__size=C,A.__cache={},this}function w(A,P){const C={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(C.boundary=4,C.storage=4):A.isVector2?(C.boundary=8,C.storage=8):A.isVector3||A.isColor?(C.boundary=16,C.storage=12):A.isVector4?(C.boundary=16,C.storage=16):A.isMatrix3?(C.boundary=16,C.storage=48):A.isMatrix4?(C.boundary=16,C.storage=64):A.isTexture?gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(C.boundary=16,C.storage=A.byteLength):gt("WebGLRenderer: Unsupported uniform value type.",A),P===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function S(A){const P=A.target;P.removeEventListener("dispose",S),s.deleteBuffer(a[P.id]),delete a[P.id],delete l[P.id]}function _(){for(const A in a)s.deleteBuffer(a[A]);a={},l={}}return{bind:u,update:f,dispose:_}}const ib=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let nr=null;function rb(){return nr===null&&(nr=new Jv(ib,16,16,Ws,ci),nr.name="DFG_LUT",nr.minFilter=ui,nr.magFilter=ui,nr.wrapS=Cr,nr.wrapT=Cr,nr.generateMipmaps=!1,nr.needsUpdate=!0),nr}class sb{constructor(e={}){const{canvas:t=tS(),context:r=null,depth:a=!0,stencil:l=!1,alpha:u=!1,antialias:f=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:x=!1,reversedDepthBuffer:g=!1,outputBufferType:y=yi}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=u;const w=y,S=new Set([mp,pp,dp]),_=new Set([yi,fr,al,Ya,cp,fp]),A=new Uint32Array(4),P=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]};let U=null,D=null;const E=[],L=[];let Y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const H=this;let j=!1,re=null,ue=null,O=null,ne=null;this._outputColorSpace=li;let fe=0,Z=0,Q=null,G=-1,te=null;const I=new ln,ae=new ln;let Ie=null;const ie=new mt(0);let ge=0,be=t.width,Oe=t.height,ee=1,Te=null,Ye=null;const ke=new ln(0,0,be,Oe),dt=new ln(0,0,be,Oe);let yt=!1;const vt=new ll,Bt=new _p;let Rt=!1,Kt=!1;const Tt=new Wt,pn=new V,Ct=new ln,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Zt=!1;function Qt(){return Q===null?ee:1}let K=r;function Pt(R,W){return t.getContext(R,W)}let Lt,ze,Fe,zt,it,ut,F,b,le,Pe,Ee,we,Le,ve,Me,Ne,z,Se,ye,Be,Ue,He,N;try{const R={alpha:!0,depth:a,stencil:l,antialias:f,premultipliedAlpha:h,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:x};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${tp}`),t.addEventListener("webglcontextlost",X,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",oe,!1),K===null){const W="webgl2";if(K=Pt(W,R),K===null)throw Pt(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$()}catch(R){throw t.removeEventListener("webglcontextlost",X,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),kt("WebGLRenderer: "+R.message),R}function $(){Lt=new lw(K),Lt.init(),Ue=new jT(K,Lt),ze=new ZE(K,Lt,e,Ue),Fe=new YT(K,Lt),ze.reversedDepthBuffer&&g&&Fe.buffers.depth.setReversed(!0),ue=K.createFramebuffer(),O=K.createFramebuffer(),ne=K.createFramebuffer(),zt=new fw(K),it=new DT,ut=new $T(K,Lt,Fe,it,ze,Ue,zt),F=new ow(H),b=new dM(K),He=new jE(K,b),le=new uw(K,b,zt,He),Pe=new dw(K,le,b,He,zt),Se=new hw(K,ze,ut),Me=new QE(it),Ee=new NT(H,F,Lt,ze,He,Me),we=new tb(H,it),Le=new UT,ve=new HT(Lt),z=new $E(H,F,Fe,Pe,M,h),Ne=new qT(H,Pe,ze),N=new nb(K,zt,ze,Fe),ye=new KE(K,Lt,zt),Be=new cw(K,Lt,zt),zt.programs=Ee.programs,H.capabilities=ze,H.extensions=Lt,H.properties=it,H.renderLists=Le,H.shadowMap=Ne,H.state=Fe,H.info=zt}w!==yi&&(Y=new mw(w,t.width,t.height,f,a,l));const k=new JT(H,K);this.xr=k,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){const R=Lt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Lt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(R){R!==void 0&&(ee=R,this.setSize(be,Oe,!1))},this.getSize=function(R){return R.set(be,Oe)},this.setSize=function(R,W,pe=!0){if(k.isPresenting){gt("WebGLRenderer: Can't change size while VR device is presenting.");return}be=R,Oe=W,t.width=Math.floor(R*ee),t.height=Math.floor(W*ee),pe===!0&&(t.style.width=R+"px",t.style.height=W+"px"),Y!==null&&Y.setSize(t.width,t.height),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(be*ee,Oe*ee).floor()},this.setDrawingBufferSize=function(R,W,pe){be=R,Oe=W,ee=pe,t.width=Math.floor(R*pe),t.height=Math.floor(W*pe),this.setViewport(0,0,R,W)},this.setEffects=function(R){if(w===yi){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let W=0;W<R.length;W++)if(R[W].isOutputPass===!0){gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Y.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(I)},this.getViewport=function(R){return R.copy(ke)},this.setViewport=function(R,W,pe,he){R.isVector4?ke.set(R.x,R.y,R.z,R.w):ke.set(R,W,pe,he),Fe.viewport(I.copy(ke).multiplyScalar(Qt()).round())},this.getScissor=function(R){return R.copy(dt)},this.setScissor=function(R,W,pe,he){R.isVector4?dt.set(R.x,R.y,R.z,R.w):dt.set(R,W,pe,he),Fe.scissor(ae.copy(dt).multiplyScalar(Qt()).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(R){Fe.setScissorTest(yt=R)},this.setOpaqueSort=function(R){Te=R},this.setTransparentSort=function(R){Ye=R},this.getClearColor=function(R){return R.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,pe=!0){let he=0;if(R){let ce=!1;if(Q!==null){const Xe=Q.texture.format;ce=S.has(Xe)}if(ce){const Xe=Q.texture.type,Qe=_.has(Xe),We=z.getClearColor(),qe=z.getClearAlpha(),et=We.r,pt=We.g,Mt=We.b;Qe?(A[0]=et,A[1]=pt,A[2]=Mt,A[3]=qe,K.clearBufferuiv(K.COLOR,0,A)):(P[0]=et,P[1]=pt,P[2]=Mt,P[3]=qe,K.clearBufferiv(K.COLOR,0,P))}else he|=K.COLOR_BUFFER_BIT}W&&(he|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pe&&(he|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),he!==0&&K.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),re=R},this.dispose=function(){t.removeEventListener("webglcontextlost",X,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),z.dispose(),Le.dispose(),ve.dispose(),ut.dispose(),it.dispose(),F.dispose(),Pe.dispose(),le.dispose(),He.dispose(),N.dispose(),Ee.dispose(),k.dispose(),k.removeEventListener("sessionstart",Fr),k.removeEventListener("sessionend",qn),ei.stop()};function X(R){R.preventDefault(),yc("WebGLRenderer: Context Lost."),j=!0}function _e(){yc("WebGLRenderer: Context Restored."),j=!1;const R=zt.autoReset,W=Ne.enabled,pe=Ne.autoUpdate,he=Ne.needsUpdate,ce=Ne.type;$(),zt.autoReset=R,Ne.enabled=W,Ne.autoUpdate=pe,Ne.needsUpdate=he,Ne.type=ce}function oe(R){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ze(R){const W=R.target;W.removeEventListener("dispose",Ze),Ae(W)}function Ae(R){ct(R),it.remove(R)}function ct(R){const W=it.get(R).programs;W!==void 0&&(W.forEach(function(pe){Ee.releaseProgram(pe)}),R.isShaderMaterial&&Ee.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,pe,he,ce,Xe){W===null&&(W=_t);const Qe=ce.isMesh&&ce.matrixWorld.determinantAffine()<0,We=Ja(R,W,pe,he,ce);Fe.setMaterial(he,Qe);let qe=pe.index,et=1;if(he.wireframe===!0){if(qe=le.getWireframeAttribute(pe),qe===void 0)return;et=2}const pt=pe.drawRange,Mt=pe.attributes.position;let tt=pt.start*et,bt=(pt.start+pt.count)*et;Xe!==null&&(tt=Math.max(tt,Xe.start*et),bt=Math.min(bt,(Xe.start+Xe.count)*et)),qe!==null?(tt=Math.max(tt,0),bt=Math.min(bt,qe.count)):Mt!=null&&(tt=Math.max(tt,0),bt=Math.min(bt,Mt.count));const rn=bt-tt;if(rn<0||rn===1/0)return;He.setup(ce,he,We,pe,qe);let qt,Ht=ye;if(qe!==null&&(qt=b.get(qe),Ht=Be,Ht.setIndex(qt)),ce.isMesh)he.wireframe===!0?(Fe.setLineWidth(he.wireframeLinewidth*Qt()),Ht.setMode(K.LINES)):Ht.setMode(K.TRIANGLES);else if(ce.isLine){let cn=he.linewidth;cn===void 0&&(cn=1),Fe.setLineWidth(cn*Qt()),ce.isLineSegments?Ht.setMode(K.LINES):ce.isLineLoop?Ht.setMode(K.LINE_LOOP):Ht.setMode(K.LINE_STRIP)}else ce.isPoints?Ht.setMode(K.POINTS):ce.isSprite&&Ht.setMode(K.TRIANGLES);if(ce.isBatchedMesh)if(Lt.get("WEBGL_multi_draw"))Ht.renderMultiDraw(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount);else{const cn=ce._multiDrawStarts,nt=ce._multiDrawCounts,_n=ce._multiDrawCount,ot=qe?b.get(qe).bytesPerElement:1,ji=it.get(he).currentProgram.getUniforms();for(let xn=0;xn<_n;xn++)ji.setValue(K,"_gl_DrawID",xn),Ht.render(cn[xn]/ot,nt[xn])}else if(ce.isInstancedMesh)Ht.renderInstances(tt,rn,ce.count);else if(pe.isInstancedBufferGeometry){const cn=pe._maxInstanceCount!==void 0?pe._maxInstanceCount:1/0,nt=Math.min(pe.instanceCount,cn);Ht.renderInstances(tt,rn,nt)}else Ht.render(tt,rn)};function mn(R,W,pe,he){re!==null&&R.isNodeMaterial&&re.setObject(he,R),Rt===!0&&Me.setState(R,pe,!1),R.transparent===!0&&R.side===lr&&R.forceSinglePass===!1?(R.side=Jn,R.needsUpdate=!0,$i(R,W,he),R.side=Vs,R.needsUpdate=!0,$i(R,W,he),R.side=lr):$i(R,W,he)}this.compile=function(R,W,pe=null){pe===null&&(pe=R),re!==null&&re.renderStart(R,W,pe),D=ve.get(pe),D.init(W),L.push(D),pe.traverseVisible(function(ce){ce.isLight&&ce.layers.test(W.layers)&&(D.pushLight(ce),ce.castShadow&&D.pushShadow(ce))}),R!==pe&&R.traverseVisible(function(ce){ce.isLight&&ce.layers.test(W.layers)&&(D.pushLight(ce),ce.castShadow&&D.pushShadow(ce))}),D.setupLights(),re!==null&&re.updateLights(D.state.lightsArray),Kt=this.localClippingEnabled,Rt=Me.init(this.clippingPlanes,Kt),Rt===!0&&Me.setGlobalState(this.clippingPlanes,W),re!==null&&Ne.render(D.state.shadowsArray,pe,W);const he=new Set;return R.traverse(function(ce){if(!(ce.isMesh||ce.isPoints||ce.isLine||ce.isSprite))return;const Xe=ce.material;if(Xe)if(Array.isArray(Xe))for(let Qe=0;Qe<Xe.length;Qe++){const We=Xe[Qe];mn(We,pe,W,ce),he.add(We)}else mn(Xe,pe,W,ce),he.add(Xe)}),D=L.pop(),re!==null&&re.renderEnd(),he},this.compileAsync=function(R,W,pe=null){const he=this.compile(R,W,pe);return new Promise(ce=>{function Xe(){if(he.forEach(function(Qe){const qe=it.get(Qe).currentProgram;(qe===void 0||qe.isReady())&&he.delete(Qe)}),he.size===0){ce(R);return}setTimeout(Xe,10)}Lt.get("KHR_parallel_shader_compile")!==null?Xe():setTimeout(Xe,10)})};let Ei=null;function Or(R){Ei&&Ei(R)}function Fr(){ei.stop()}function qn(){ei.start()}const ei=new c_;ei.setAnimationLoop(Or),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(R){Ei=R,k.setAnimationLoop(R),R===null?ei.stop():ei.start()},k.addEventListener("sessionstart",Fr),k.addEventListener("sessionend",qn),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;re!==null&&re.renderStart(R,W);const pe=k.enabled===!0&&k.isPresenting===!0,he=Y!==null&&(Q===null||pe)&&Y.begin(H,Q);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),k.enabled===!0&&k.isPresenting===!0&&(Y===null||Y.isCompositing()===!1)&&(k.cameraAutoUpdate===!0&&k.updateCamera(W),W=k.getCamera()),R.isScene===!0&&R.onBeforeRender(H,R,W,Q),D=ve.get(R,L.length),D.init(W),D.state.textureUnits=ut.getTextureUnits(),L.push(D),Tt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Bt.setFromArrayCamera(W):vt.setFromProjectionMatrix(Tt,qi,W.reversedDepth),Kt=this.localClippingEnabled,Rt=Me.init(this.clippingPlanes,Kt),U=Le.get(R,E.length),U.init(),E.push(U),this.info.render.frame++,k.enabled===!0&&k.isPresenting===!0){const Qe=H.xr.getDepthSensingMesh();Qe!==null&&kr(Qe,W,-1/0,H.sortObjects)}kr(R,W,0,H.sortObjects),U.finish(),re!==null&&re.updateLights(D.state.lightsArray),H.sortObjects===!0&&U.sort(Te,Ye),Zt=k.enabled===!1||k.isPresenting===!1||k.hasDepthSensing()===!1,Zt&&z.addToRenderList(U,R),this.info.autoReset===!0&&this.info.reset(),Rt===!0&&Me.beginShadows();const ce=D.state.shadowsArray;if(Ne.render(ce,R,W),Rt===!0&&Me.endShadows(),(he&&Y.hasRenderPass())===!1){const Qe=U.opaque,We=U.transmissive;if(D.setupLights(),W.isArrayCamera){const qe=W.cameras;if(We.length>0)for(let et=0,pt=qe.length;et<pt;et++){const Mt=qe[et];Br(Qe,We,R,Mt)}Zt&&z.render(R);for(let et=0,pt=qe.length;et<pt;et++){const Mt=qe[et];ys(U,R,Mt,Mt.viewport)}}else We.length>0&&Br(Qe,We,R,W),Zt&&z.render(R),ys(U,R,W)}Q!==null&&Z===0&&(ut.updateMultisampleRenderTarget(Q),ut.updateRenderTargetMipmap(Q)),he&&Y.end(H),R.isScene===!0&&R.onAfterRender(H,R,W),He.resetDefaultState(),G=-1,te=null,L.pop(),L.length>0?(D=L[L.length-1],ut.setTextureUnits(D.state.textureUnits),Rt===!0&&Me.setGlobalState(H.clippingPlanes,D.state.camera)):D=null,E.pop(),E.length>0?U=E[E.length-1]:U=null,re!==null&&re.renderEnd()};function kr(R,W,pe,he){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)pe=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)D.pushLight(R),R.castShadow&&D.pushShadow(R);else if(R.isSprite){const Qe=W.isArrayCamera?Bt:vt;if(!R.frustumCulled||R.intersectsFrustum(Qe)){he&&Ct.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Tt);const We=Pe.update(R),qe=R.material;qe.visible&&U.push(R,We,qe,pe,Ct.z,null,W)}}else if(R.isMesh||R.isLine||R.isPoints){const Qe=W.isArrayCamera?Bt:vt;if(!R.frustumCulled||R.intersectsFrustum(Qe)){const We=Pe.update(R),qe=R.material;if(he&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ct.copy(R.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),Ct.copy(We.boundingSphere.center)),Ct.applyMatrix4(R.matrixWorld).applyMatrix4(Tt)),Array.isArray(qe)){const et=We.groups;for(let pt=0,Mt=et.length;pt<Mt;pt++){const tt=et[pt],bt=qe[tt.materialIndex];bt&&bt.visible&&U.push(R,We,bt,pe,Ct.z,tt,W)}}else qe.visible&&U.push(R,We,qe,pe,Ct.z,null,W)}}}const Xe=R.children;for(let Qe=0,We=Xe.length;Qe<We;Qe++)kr(Xe[Qe],W,pe,he)}function ys(R,W,pe,he){const{opaque:ce,transmissive:Xe,transparent:Qe}=R;D.setupLightsView(pe),Rt===!0&&Me.setGlobalState(H.clippingPlanes,pe),he&&Fe.viewport(I.copy(he)),ce.length>0&&bn(ce,W,pe),Xe.length>0&&bn(Xe,W,pe),Qe.length>0&&bn(Qe,W,pe),Fe.buffers.depth.setTest(!0),Fe.buffers.depth.setMask(!0),Fe.buffers.color.setMask(!0),Fe.setPolygonOffset(!1)}function Br(R,W,pe,he){if((pe.isScene===!0?pe.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[he.id]===void 0){const tt=Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[he.id]=new fi(1,1,{generateMipmaps:!0,type:tt?ci:yi,minFilter:ds,samples:Math.max(4,ze.samples),stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Dt.workingColorSpace})}const Xe=D.state.transmissionRenderTarget[he.id],Qe=he.viewport||I;Xe.setSize(Qe.z*H.transmissionResolutionScale,Qe.w*H.transmissionResolutionScale);const We=H.getRenderTarget(),qe=H.getActiveCubeFace(),et=H.getActiveMipmapLevel();H.setRenderTarget(Xe),H.getClearColor(ie),ge=H.getClearAlpha(),ge<1&&H.setClearColor(16777215,.5),H.clear(),Zt&&z.render(pe);const pt=H.toneMapping;H.toneMapping=Pr;const Mt=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),D.setupLightsView(he),Rt===!0&&Me.setGlobalState(H.clippingPlanes,he),bn(R,pe,he),ut.updateMultisampleRenderTarget(Xe),ut.updateRenderTargetMipmap(Xe),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let bt=0,rn=W.length;bt<rn;bt++){const qt=W[bt],{object:Ht,geometry:cn,material:nt,group:_n}=qt;if(nt.side===lr&&Ht.layers.test(he.layers)){const ot=nt.side;nt.side=Jn,nt.needsUpdate=!0,hr(Ht,pe,he,cn,nt,_n),nt.side=ot,nt.needsUpdate=!0,tt=!0}}tt===!0&&(ut.updateMultisampleRenderTarget(Xe),ut.updateRenderTargetMipmap(Xe))}H.setRenderTarget(We,qe,et),H.setClearColor(ie,ge),Mt!==void 0&&(he.viewport=Mt),H.toneMapping=pt}function bn(R,W,pe){const he=W.isScene===!0?W.overrideMaterial:null;for(let ce=0,Xe=R.length;ce<Xe;ce++){const Qe=R[ce],{object:We,geometry:qe,group:et}=Qe;let pt=Qe.material;pt.allowOverride===!0&&he!==null&&(pt=he),We.layers.test(pe.layers)&&hr(We,W,pe,qe,pt,et)}}function hr(R,W,pe,he,ce,Xe){re!==null&&ce.isNodeMaterial&&re.setObject(R,ce),R.onBeforeRender(H,W,pe,he,ce,Xe),R.modelViewMatrix.multiplyMatrices(pe.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ce.onBeforeRender(H,W,pe,he,R,Xe),ce.transparent===!0&&ce.side===lr&&ce.forceSinglePass===!1?(ce.side=Jn,ce.needsUpdate=!0,H.renderBufferDirect(pe,W,he,ce,R,Xe),ce.side=Vs,ce.needsUpdate=!0,H.renderBufferDirect(pe,W,he,ce,R,Xe),ce.side=lr):H.renderBufferDirect(pe,W,he,ce,R,Xe),R.onAfterRender(H,W,pe,he,ce,Xe)}function Ss(R){let W=0;for(const pe of R)pe.texture!==null&&W++;return W}function $i(R,W,pe){W.isScene!==!0&&(W=_t);const he=it.get(R),ce=D.state.lights,Xe=D.state.shadowsArray,Qe=ce.state.version,We=Ee.getParameters(R,ce.state,Xe,W,pe,D.state.lightProbeGridArray),qe=Ee.getProgramCacheKey(We);let et=he.programs;he.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?W.environment:null,he.fog=W.fog;const pt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;he.envMap=F.get(R.envMap||he.environment,pt),he.envMapRotation=he.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,et===void 0&&(R.addEventListener("dispose",Ze),et=new Map,he.programs=et,he.programVariants=new Map);let Mt=et.get(qe);if(Mt!==void 0){if(he.currentProgram===Mt&&he.lightsStateVersion===Qe)return ml(R,We),Mt}else We.uniforms=Ee.getUniforms(R),re!==null&&R.isNodeMaterial&&re.build(R,pe,We),R.onBeforeCompile(We,H),Mt=Ee.acquireProgram(We,qe),et.set(qe,Mt),he.uniforms=We.uniforms;const tt=he.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(tt.clippingPlanes=Me.uniform),ml(R,We),he.needsLights=Ks(R),he.lightsStateVersion=Qe,he.needsLights&&(tt.ambientLightColor.value=ce.state.ambient,tt.lightProbe.value=ce.state.probe,tt.sunLights.value=ce.state.sun,tt.sunLightShadows.value=ce.state.sunShadow,tt.directionalLights.value=ce.state.directional,tt.directionalLightShadows.value=ce.state.directionalShadow,tt.spotLights.value=ce.state.spot,tt.spotLightShadows.value=ce.state.spotShadow,tt.rectAreaLights.value=ce.state.rectArea,tt.ltc_1.value=ce.state.rectAreaLTC1,tt.ltc_2.value=ce.state.rectAreaLTC2,tt.pointLights.value=ce.state.point,tt.pointLightShadows.value=ce.state.pointShadow,tt.hemisphereLights.value=ce.state.hemi,tt.sunShadowMatrix.value=ce.state.sunShadowMatrix,tt.sunShadowCascade.value=ce.state.sunShadowCascade,tt.directionalShadowMatrix.value=ce.state.directionalShadowMatrix,tt.spotLightMatrix.value=ce.state.spotLightMatrix,tt.spotLightMap.value=ce.state.spotLightMap,tt.pointShadowMatrix.value=ce.state.pointShadowMatrix),he.numLightProbeGrids=Ss(D.state.lightProbeGridArray),he.currentProgram=Mt,he.uniformsList=null,Mt}function js(R,W,pe,he,ce){const Xe=it.get(R),Qe=Xe.currentProgram.id+","+he+","+ce;let We=Xe.programVariants.get(Qe);return We===void 0?(We=$i(R,W,pe),Xe.programVariants.set(Qe,We)):(Xe.currentProgram=We,Xe.uniformsList=null,Xe.outputColorSpace=he,Xe.toneMapping=ce),We}function Jt(R){if(R.uniformsList===null){const W=R.currentProgram.getUniforms();R.uniformsList=lc.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function ml(R,W){const pe=it.get(R);pe.outputColorSpace=W.outputColorSpace,pe.batching=W.batching,pe.batchingColor=W.batchingColor,pe.instancing=W.instancing,pe.instancingColor=W.instancingColor,pe.instancingMorph=W.instancingMorph,pe.skinning=W.skinning,pe.morphTargets=W.morphTargets,pe.morphNormals=W.morphNormals,pe.morphColors=W.morphColors,pe.morphTargetsCount=W.morphTargetsCount,pe.numClippingPlanes=W.numClippingPlanes,pe.numIntersection=W.numClipIntersection,pe.vertexAlphas=W.vertexAlphas,pe.vertexTangents=W.vertexTangents,pe.toneMapping=W.toneMapping}function Ja(R,W,pe,he,ce){W.isScene!==!0&&(W=_t),ut.resetTextureUnits();const Xe=W.fog,Qe=he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial?W.environment:null,We=Q===null?H.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Dt.workingColorSpace,qe=he.isMeshStandardMaterial||he.isMeshLambertMaterial&&!he.envMap||he.isMeshPhongMaterial&&!he.envMap,et=F.get(he.envMap||Qe,qe),pt=he.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,Mt=!!pe.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),tt=!!pe.morphAttributes.position,bt=!!pe.morphAttributes.normal,rn=!!pe.morphAttributes.color;let qt=Pr;he.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(qt=H.toneMapping);const Ht=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,cn=Ht!==void 0?Ht.length:0,nt=it.get(he),_n=D.state.lights;if(Rt===!0&&(Kt===!0||R!==te)){const Ot=R===te&&he.id===G;Me.setState(he,R,Ot)}let ot=!1,ji=!1;he.version===nt.__version?nt.needsLights&&nt.lightsStateVersion!==_n.state.version||ce.isBatchedMesh&&nt.batching===!1||!ce.isBatchedMesh&&nt.batching===!0||ce.isBatchedMesh&&nt.batchingColor===!0&&ce._colorsTexture===null||ce.isBatchedMesh&&nt.batchingColor===!1&&ce._colorsTexture!==null||ce.isInstancedMesh&&nt.instancing===!1||!ce.isInstancedMesh&&nt.instancing===!0||ce.isSkinnedMesh&&nt.skinning===!1||!ce.isSkinnedMesh&&nt.skinning===!0||ce.isInstancedMesh&&nt.instancingColor===!0&&ce.instanceColor===null||ce.isInstancedMesh&&nt.instancingColor===!1&&ce.instanceColor!==null||ce.isInstancedMesh&&nt.instancingMorph===!0&&ce.morphTexture===null||ce.isInstancedMesh&&nt.instancingMorph===!1&&ce.morphTexture!==null||nt.envMap!==et||he.fog===!0&&nt.fog!==Xe||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==Me.numPlanes||nt.numIntersection!==Me.numIntersection)||nt.vertexAlphas!==pt||nt.vertexTangents!==Mt||nt.morphTargets!==tt||nt.morphNormals!==bt||nt.morphColors!==rn||nt.morphTargetsCount!==cn||nt.numLightProbeGrids!==Ss(D.state.lightProbeGridArray)?ot=!0:(nt.outputColorSpace!==We||nt.toneMapping!==qt)&&(ji=!0):(ot=!0,nt.__version=he.version);let xn=nt.currentProgram;(ot===!0||ji===!0)&&(xn=ji===!0?js(he,W,ce,We,qt):$i(he,W,ce),re&&he.isNodeMaterial&&re.onUpdateProgram(he,xn,nt));let zr=!1,Ii=!1,Ki=!1;const Nt=xn.getUniforms(),hn=nt.uniforms;if(Fe.useProgram(xn.program)&&(zr=!0,Ii=!0,Ki=!0),he.id!==G&&(G=he.id,Ii=!0),zr||te!==R){Fe.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Nt.setValue(K,"projectionMatrix",R.projectionMatrix),Nt.setValue(K,"viewMatrix",R.matrixWorldInverse);const $t=Nt.map.cameraPosition;$t!==void 0&&$t.setValue(K,pn.setFromMatrixPosition(R.matrixWorld)),ze.logarithmicDepthBuffer&&Nt.setValue(K,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&Nt.setValue(K,"isOrthographic",R.isOrthographicCamera===!0),te!==R&&(te=R,Ii=!0,Ki=!0)}if(nt.needsLights&&(_n.state.sunShadowMap.length>0&&Nt.setValue(K,"sunShadowMap",_n.state.sunShadowMap,ut),_n.state.directionalShadowMap.length>0&&Nt.setValue(K,"directionalShadowMap",_n.state.directionalShadowMap,ut),_n.state.spotShadowMap.length>0&&Nt.setValue(K,"spotShadowMap",_n.state.spotShadowMap,ut),_n.state.pointShadowMap.length>0&&Nt.setValue(K,"pointShadowMap",_n.state.pointShadowMap,ut)),ce.isSkinnedMesh){Nt.setOptional(K,ce,"bindMatrix"),Nt.setOptional(K,ce,"bindMatrixInverse");const Ot=ce.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),Nt.setValue(K,"boneTexture",Ot.boneTexture,ut))}ce.isBatchedMesh&&(Nt.setOptional(K,ce,"batchingTexture"),Nt.setValue(K,"batchingTexture",ce._matricesTexture,ut),Nt.setOptional(K,ce,"batchingIdTexture"),Nt.setValue(K,"batchingIdTexture",ce._indirectTexture,ut),Nt.setOptional(K,ce,"batchingColorTexture"),ce._colorsTexture!==null&&Nt.setValue(K,"batchingColorTexture",ce._colorsTexture,ut));const Fn=pe.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&Se.update(ce,pe,xn),(Ii||nt.receiveShadow!==ce.receiveShadow)&&(nt.receiveShadow=ce.receiveShadow,Nt.setValue(K,"receiveShadow",ce.receiveShadow)),(he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial)&&he.envMap===null&&W.environment!==null&&(hn.envMapIntensity.value=W.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=rb()),Ii){if(Nt.setValue(K,"toneMappingExposure",H.toneMappingExposure),nt.needsLights&&gl(hn,Ki),Xe&&he.fog===!0&&we.refreshFogUniforms(hn,Xe),we.refreshMaterialUniforms(hn,he,ee,Oe,D.state.transmissionRenderTarget[R.id]),nt.needsLights&&nt.numLightProbeGrids>0){const Ot=C;let $t=0;for(const An of D.state.lightProbeGridArray)An.texture!==null&&(Ot.textures[$t]=An.texture,Ot.min[$t]=An.boundingBox.min,Ot.max[$t]=An.boundingBox.max,Ot.resolution[$t]=An.resolution,$t++);for(const An in Ot)Ot[An].length=$t;hn.probesSH.value=Ot.textures,hn.probesMin.value=Ot.min,hn.probesMax.value=Ot.max,hn.probesResolution.value=Ot.resolution}lc.upload(K,Jt(nt),hn,ut)}if(he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(lc.upload(K,Jt(nt),hn,ut),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&Nt.setValue(K,"center",ce.center),Nt.setValue(K,"modelViewMatrix",ce.modelViewMatrix),Nt.setValue(K,"normalMatrix",ce.normalMatrix),Nt.setValue(K,"modelMatrix",ce.matrixWorld),he.uniformsGroups!==void 0){const Ot=he.uniformsGroups;for(let $t=0,An=Ot.length;$t<An;$t++){const Hr=Ot[$t];N.update(Hr,xn),N.bind(Hr,xn)}}return xn}function gl(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.sunLights.needsUpdate=W,R.sunLightShadows.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function Ks(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return fe},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(R,W,pe){const he=it.get(R);he.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,he.__autoAllocateDepthBuffer===!1&&(he.__useRenderToTexture=!1),it.get(R.texture).__webglTexture=W,it.get(R.depthTexture).__webglTexture=he.__autoAllocateDepthBuffer?void 0:pe,he.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){const pe=it.get(R);pe.__webglFramebuffer=W,pe.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,pe=0){Q=R,fe=W,Z=pe;let he=null,ce=!1,Xe=!1;if(R){const We=it.get(R);if(We.__useDefaultFramebuffer!==void 0){Fe.bindFramebuffer(K.FRAMEBUFFER,We.__webglFramebuffer),I.copy(R.viewport),ae.copy(R.scissor),Ie=R.scissorTest,Fe.viewport(I),Fe.scissor(ae),Fe.setScissorTest(Ie),G=-1;return}else if(We.__webglFramebuffer===void 0)ut.setupRenderTarget(R);else if(We.__hasExternalTextures)ut.rebindTextures(R,it.get(R.texture).__webglTexture,it.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const pt=R.depthTexture;if(We.__boundDepthTexture!==pt){if(pt!==null&&it.has(pt)&&(R.width!==pt.image.width||R.height!==pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ut.setupDepthRenderbuffer(R)}}const qe=R.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Xe=!0);const et=it.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(et[W])?he=et[W][pe]:he=et[W],ce=!0):R.samples>0&&ut.useMultisampledRTT(R)===!1?he=it.get(R).__webglMultisampledFramebuffer:Array.isArray(et)?he=et[pe]:he=et,I.copy(R.viewport),ae.copy(R.scissor),Ie=R.scissorTest}else I.copy(ke).multiplyScalar(ee).floor(),ae.copy(dt).multiplyScalar(ee).floor(),Ie=yt;if(pe!==0&&(he=ue),Fe.bindFramebuffer(K.FRAMEBUFFER,he)&&Fe.drawBuffers(R,he),Fe.viewport(I),Fe.scissor(ae),Fe.setScissorTest(Ie),ce){const We=it.get(R.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+W,We.__webglTexture,pe)}else if(Xe){const We=W;for(let qe=0;qe<R.textures.length;qe++){const et=it.get(R.textures[qe]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+qe,et.__webglTexture,pe,We)}}else if(R!==null&&pe!==0){const We=it.get(R.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,We.__webglTexture,pe)}G=-1};function vl(R){const W=it.get(R);return(W.__readFormat!==R.format||W.__readType!==R.type)&&(W.__readFormat=R.format,W.__readType=R.type,W.__formatReadable=ze.textureFormatReadable(R.format),W.__typeReadable=ze.textureTypeReadable(R.type)),W}this.readRenderTargetPixels=function(R,W,pe,he,ce,Xe,Qe,We=0){if(!(R&&R.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=it.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Qe!==void 0&&(qe=qe[Qe],Array.isArray(qe)&&(qe=qe[0])),qe){Fe.bindFramebuffer(K.FRAMEBUFFER,qe);try{const et=R.textures[We],pt=et.format,Mt=et.type;R.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+We);const tt=vl(et);if(tt.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-he&&pe>=0&&pe<=R.height-ce&&K.readPixels(W,pe,he,ce,Ue.convert(pt),Ue.convert(Mt),Xe)}finally{const et=Q!==null?it.get(Q).__webglFramebuffer:null;Fe.bindFramebuffer(K.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(R,W,pe,he,ce,Xe,Qe,We=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=it.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Qe!==void 0&&(qe=qe[Qe],Array.isArray(qe)&&(qe=qe[0])),qe)if(W>=0&&W<=R.width-he&&pe>=0&&pe<=R.height-ce){Fe.bindFramebuffer(K.FRAMEBUFFER,qe);const et=R.textures[We],pt=et.format,Mt=et.type;R.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+We);const tt=vl(et);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const bt=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,bt),K.bufferData(K.PIXEL_PACK_BUFFER,Xe.byteLength,K.STREAM_READ),K.readPixels(W,pe,he,ce,Ue.convert(pt),Ue.convert(Mt),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);const rn=Q!==null?it.get(Q).__webglFramebuffer:null;Fe.bindFramebuffer(K.FRAMEBUFFER,rn);const qt=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await nS(K,qt,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,bt),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Xe),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(bt),K.deleteSync(qt),Xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,pe=0){const he=Math.pow(2,-pe),ce=Math.floor(R.image.width*he),Xe=Math.floor(R.image.height*he),Qe=W!==null?W.x:0,We=W!==null?W.y:0;ut.setTexture2D(R,0),K.copyTexSubImage2D(K.TEXTURE_2D,pe,0,0,Qe,We,ce,Xe),Fe.unbindTexture()},this.copyTextureToTexture=function(R,W,pe=null,he=null,ce=0,Xe=0){let Qe,We,qe,et,pt,Mt,tt,bt,rn;const qt=R.isCompressedTexture?R.mipmaps[Xe]:R.image;if(pe!==null)Qe=pe.max.x-pe.min.x,We=pe.max.y-pe.min.y,qe=pe.isBox3?pe.max.z-pe.min.z:1,et=pe.min.x,pt=pe.min.y,Mt=pe.isBox3?pe.min.z:0;else{const Nt=Math.pow(2,-ce);Qe=Math.floor(qt.width*Nt),We=Math.floor(qt.height*Nt),R.isDataArrayTexture?qe=qt.depth:R.isData3DTexture?qe=Math.floor(qt.depth*Nt):qe=1,et=0,pt=0,Mt=0}he!==null?(tt=he.x,bt=he.y,rn=he.z):(tt=0,bt=0,rn=0);const Ht=Ue.convert(W.format),cn=Ue.convert(W.type);let nt;W.isData3DTexture?(ut.setTexture3D(W,0),nt=K.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(ut.setTexture2DArray(W,0),nt=K.TEXTURE_2D_ARRAY):(ut.setTexture2D(W,0),nt=K.TEXTURE_2D),Fe.activeTexture(K.TEXTURE0),Fe.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,W.flipY),Fe.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Fe.pixelStorei(K.UNPACK_ALIGNMENT,W.unpackAlignment);const _n=Fe.getParameter(K.UNPACK_ROW_LENGTH),ot=Fe.getParameter(K.UNPACK_IMAGE_HEIGHT),ji=Fe.getParameter(K.UNPACK_SKIP_PIXELS),xn=Fe.getParameter(K.UNPACK_SKIP_ROWS),zr=Fe.getParameter(K.UNPACK_SKIP_IMAGES);Fe.pixelStorei(K.UNPACK_ROW_LENGTH,qt.width),Fe.pixelStorei(K.UNPACK_IMAGE_HEIGHT,qt.height),Fe.pixelStorei(K.UNPACK_SKIP_PIXELS,et),Fe.pixelStorei(K.UNPACK_SKIP_ROWS,pt),Fe.pixelStorei(K.UNPACK_SKIP_IMAGES,Mt);const Ii=R.isDataArrayTexture||R.isData3DTexture,Ki=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){const Nt=it.get(R),hn=it.get(W),Fn=it.get(Nt.__renderTarget),Ot=it.get(hn.__renderTarget);Fe.bindFramebuffer(K.READ_FRAMEBUFFER,Fn.__webglFramebuffer),Fe.bindFramebuffer(K.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let $t=0;$t<qe;$t++)Ii&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,it.get(R).__webglTexture,ce,Mt+$t),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,it.get(W).__webglTexture,Xe,rn+$t)),K.blitFramebuffer(et,pt,et+Qe,pt+We,tt,bt,tt+Qe,bt+We,K.DEPTH_BUFFER_BIT,K.NEAREST);Fe.bindFramebuffer(K.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(ce!==0||R.isRenderTargetTexture||it.has(R)){const Nt=it.get(R),hn=it.get(W);Fe.bindFramebuffer(K.READ_FRAMEBUFFER,O),Fe.bindFramebuffer(K.DRAW_FRAMEBUFFER,ne);for(let Fn=0;Fn<qe;Fn++)Ii?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Nt.__webglTexture,ce,Mt+Fn):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Nt.__webglTexture,ce),Ki?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,hn.__webglTexture,Xe,rn+Fn):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,hn.__webglTexture,Xe),ce!==0?K.blitFramebuffer(et,pt,et+Qe,pt+We,tt,bt,tt+Qe,bt+We,K.COLOR_BUFFER_BIT,K.NEAREST):Ki?K.copyTexSubImage3D(nt,Xe,tt,bt,rn+Fn,et,pt,Qe,We):K.copyTexSubImage2D(nt,Xe,tt,bt,et,pt,Qe,We);Fe.bindFramebuffer(K.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else Ki?R.isDataTexture||R.isData3DTexture?K.texSubImage3D(nt,Xe,tt,bt,rn,Qe,We,qe,Ht,cn,qt.data):W.isCompressedArrayTexture?K.compressedTexSubImage3D(nt,Xe,tt,bt,rn,Qe,We,qe,Ht,qt.data):K.texSubImage3D(nt,Xe,tt,bt,rn,Qe,We,qe,Ht,cn,qt):R.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Xe,tt,bt,Qe,We,Ht,cn,qt.data):R.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Xe,tt,bt,qt.width,qt.height,Ht,qt.data):K.texSubImage2D(K.TEXTURE_2D,Xe,tt,bt,Qe,We,Ht,cn,qt);Fe.pixelStorei(K.UNPACK_ROW_LENGTH,_n),Fe.pixelStorei(K.UNPACK_IMAGE_HEIGHT,ot),Fe.pixelStorei(K.UNPACK_SKIP_PIXELS,ji),Fe.pixelStorei(K.UNPACK_SKIP_ROWS,xn),Fe.pixelStorei(K.UNPACK_SKIP_IMAGES,zr),Xe===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&K.generateMipmap(nt),Fe.unbindTexture()},this.initRenderTarget=function(R){it.get(R).__webglFramebuffer===void 0&&ut.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ut.setTextureCube(R,0):R.isData3DTexture?ut.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ut.setTexture2DArray(R,0):ut.setTexture2D(R,0),Fe.unbindTexture()},this.resetState=function(){fe=0,Z=0,Q=null,Fe.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}}const vv={type:"change"},Tp={type:"start"},S_={type:"end"},Zu=new Cc,_v=new Rr,ab=Math.cos(70*aS.DEG2RAD),Mn=new V,oi=2*Math.PI,Gt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Yh=1e-6;class ob extends fM{constructor(e,t=null){super(e,t),this.state=Gt.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ga.ROTATE,MIDDLE:Ga.DOLLY,RIGHT:Ga.PAN},this.touches={ONE:Ha.ROTATE,TWO:Ha.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new _s,this._lastTargetPosition=new V,this._quat=new _s().setFromUnitVectors(e.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new $g,this._sphericalDelta=new $g,this._scale=1,this._panOffset=new V,this._rotateStart=new Ve,this._rotateEnd=new Ve,this._rotateDelta=new Ve,this._panStart=new Ve,this._panEnd=new Ve,this._panDelta=new Ve,this._dollyStart=new Ve,this._dollyEnd=new Ve,this._dollyDelta=new Ve,this._dollyDirection=new V,this._mouse=new Ve,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ub.bind(this),this._onPointerDown=lb.bind(this),this._onPointerUp=cb.bind(this),this._onContextMenu=vb.bind(this),this._onMouseWheel=db.bind(this),this._onKeyDown=pb.bind(this),this._onTouchStart=mb.bind(this),this._onTouchMove=gb.bind(this),this._onMouseDown=fb.bind(this),this._onMouseMove=hb.bind(this),this._interceptControlDown=_b.bind(this),this._interceptControlUp=xb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Gt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(vv),this.update(),this.state=Gt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;Mn.copy(t).sub(this.target),Mn.applyQuaternion(this._quat),this._spherical.setFromVector3(Mn),this.autoRotate&&this.state===Gt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(r)&&isFinite(a)&&(r<-Math.PI?r+=oi:r>Math.PI&&(r-=oi),a<-Math.PI?a+=oi:a>Math.PI&&(a-=oi),r<=a?this._spherical.theta=Math.max(r,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+a)/2?Math.max(r,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=u!=this._spherical.radius}if(Mn.setFromSpherical(this._spherical),Mn.applyQuaternion(this._quatInverse),t.copy(this.target).add(Mn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){const f=Mn.length();u=this._clampDistance(f*this._scale);const h=f-u;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),l=!!h}else if(this.object.isOrthographicCamera){const f=new V(this._mouse.x,this._mouse.y,0);f.unproject(this.object);const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=h!==this.object.zoom;const p=new V(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(f),this.object.updateMatrixWorld(),u=Mn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):(Zu.origin.copy(this.object.position),Zu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Zu.direction))<ab?this.object.lookAt(this.target):(_v.setFromNormalAndCoplanarPoint(this.object.up,this.target),Zu.intersectPlane(_v,this.target))))}else if(this.object.isOrthographicCamera){const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>Yh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Yh||this._lastTargetPosition.distanceToSquared(this.target)>Yh?(this.dispatchEvent(vv),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?oi/60*this.autoRotateSpeed*e:oi/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Mn.setFromMatrixColumn(t,0),Mn.multiplyScalar(-e),this._panOffset.add(Mn)}_panUp(e,t){this.screenSpacePanning===!0?Mn.setFromMatrixColumn(t,1):(Mn.setFromMatrixColumn(t,0),Mn.crossVectors(this.object.up,Mn)),Mn.multiplyScalar(e),this._panOffset.add(Mn)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const a=this.object.position;Mn.copy(a).sub(this.target);let l=Mn.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/r.clientHeight,this.object.matrix),this._panUp(2*t*l/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),a=e-r.left,l=t-r.top,u=r.width,f=r.height;this._mouse.x=a/u*2-1,this._mouse.y=-(l/f)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(oi*this._rotateDelta.x/t.clientHeight),this._rotateUp(oi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._rotateStart.set(r,a)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panStart.set(r,a)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,a=e.pageY-t.y,l=Math.sqrt(r*r+a*a);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),a=.5*(e.pageX+r.x),l=.5*(e.pageY+r.y);this._rotateEnd.set(a,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(oi*this._rotateDelta.x/t.clientHeight),this._rotateUp(oi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panEnd.set(r,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,a=e.pageY-t.y,l=Math.sqrt(r*r+a*a);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const u=(e.pageX+t.x)*.5,f=(e.pageY+t.y)*.5;this._updateZoomParameters(u,f)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ve,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function lb(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function ub(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function cb(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(S_),this.state=Gt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function fb(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ga.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Gt.DOLLY;break;case Ga.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Gt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Gt.ROTATE}break;case Ga.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Gt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Gt.PAN}break;default:this.state=Gt.NONE}this.state!==Gt.NONE&&this.dispatchEvent(Tp)}function hb(s){switch(this.state){case Gt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Gt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Gt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function db(s){this.enabled===!1||this.enableZoom===!1||this.state!==Gt.NONE||(s.preventDefault(),this.dispatchEvent(Tp),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(S_))}function pb(s){this.enabled!==!1&&this._handleKeyDown(s)}function mb(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Ha.ROTATE:if(this.enableRotate===!1){this.state=Gt.NONE;break}this._handleTouchStartRotate(s),this.state=Gt.TOUCH_ROTATE;break;case Ha.PAN:if(this.enablePan===!1){this.state=Gt.NONE;break}this._handleTouchStartPan(s),this.state=Gt.TOUCH_PAN;break;default:this.state=Gt.NONE}break;case 2:switch(this.touches.TWO){case Ha.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Gt.TOUCH_DOLLY_PAN;break;case Ha.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Gt.TOUCH_DOLLY_ROTATE;break;default:this.state=Gt.NONE}break;default:this.state=Gt.NONE}this.state!==Gt.NONE&&this.dispatchEvent(Tp)}function gb(s){switch(this._trackPointer(s),this.state){case Gt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Gt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Gt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Gt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Gt.NONE}}function vb(s){this.enabled!==!1&&s.preventDefault()}function _b(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function xb(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const uc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Qa{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const yb=new Ep(-1,1,1,-1,0,1);class Sb extends Dn{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}}const Mb=new Sb;class bp{constructor(e){this._mesh=new je(Mb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,yb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Eb extends Qa{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Qn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ul.clone(e.uniforms),this.material=new Qn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new bp(this.material)}render(e,t,r){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=r.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class xv extends Qa{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,r){const a=e.getContext(),l=e.state;l.buffers.color.setMask(!1),l.buffers.depth.setMask(!1),l.buffers.color.setLocked(!0),l.buffers.depth.setLocked(!0);let u,f;this.inverse?(u=0,f=1):(u=1,f=0),l.buffers.stencil.setTest(!0),l.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),l.buffers.stencil.setFunc(a.ALWAYS,u,4294967295),l.buffers.stencil.setClear(f),l.buffers.stencil.setLocked(!0),e.setRenderTarget(r),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),l.buffers.color.setLocked(!1),l.buffers.depth.setLocked(!1),l.buffers.color.setMask(!0),l.buffers.depth.setMask(!0),l.buffers.stencil.setLocked(!1),l.buffers.stencil.setFunc(a.EQUAL,1,4294967295),l.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),l.buffers.stencil.setLocked(!0)}}class wb extends Qa{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Tb{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const r=e.getSize(new Ve);this._width=r.width,this._height=r.height,t=new fi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ci}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Eb(uc),this.copyPass.material.blending=Gs,this.timer=new uM}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let r=!1;for(let a=0,l=this.passes.length;a<l;a++){const u=this.passes[a];if(u.enabled!==!1){if(u.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),u.render(this.renderer,this.writeBuffer,this.readBuffer,e,r),u.needsSwap){if(r){const f=this.renderer.getContext(),h=this.renderer.state.buffers.stencil;h.setFunc(f.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),h.setFunc(f.EQUAL,1,4294967295)}this.swapBuffers()}xv!==void 0&&(u instanceof xv?r=!0:u instanceof wb&&(r=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ve);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const r=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(r,a),this.renderTarget2.setSize(r,a);for(let l=0;l<this.passes.length;l++)this.passes[l].setSize(r,a)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class bb extends Qa{constructor(e,t,r=null,a=null,l=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=r,this.clearColor=a,this.clearAlpha=l,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new mt}render(e,t,r){const a=e.autoClear;e.autoClear=!1;let l,u;this.overrideMaterial!==null&&(u=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(l=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:r),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(l),this.overrideMaterial!==null&&(this.scene.overrideMaterial=u),e.autoClear=a}}const Ab={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new mt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ka extends Qa{constructor(e,t=1,r,a){super(),this.strength=t,this.radius=r,this.threshold=a,this.resolution=e!==void 0?new Ve(e.x,e.y):new Ve(256,256),this.clearColor=new mt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let l=Math.round(this.resolution.x/2),u=Math.round(this.resolution.y/2);this.renderTargetBright=new fi(l,u,{type:ci,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let v=0;v<this.nMips;v++){const x=new fi(l,u,{type:ci,depthBuffer:!1});x.texture.name="UnrealBloomPass.h"+v,x.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(x);const g=new fi(l,u,{type:ci,depthBuffer:!1});g.texture.name="UnrealBloomPass.v"+v,g.texture.generateMipmaps=!1,this.renderTargetsVertical.push(g),l=Math.round(l/2),u=Math.round(u/2)}const f=Ab;this.highPassUniforms=ul.clone(f.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Qn({uniforms:this.highPassUniforms,vertexShader:f.vertexShader,fragmentShader:f.fragmentShader}),this.separableBlurMaterials=[];const h=[6,10,14,18,22];l=Math.round(this.resolution.x/2),u=Math.round(this.resolution.y/2);for(let v=0;v<this.nMips;v++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(h[v])),this.separableBlurMaterials[v].uniforms.invSize.value=new Ve(1/l,1/u),l=Math.round(l/2),u=Math.round(u/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const p=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=p,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ul.clone(uc.uniforms),this.blendMaterial=new Qn({uniforms:this.copyUniforms,vertexShader:uc.vertexShader,fragmentShader:uc.fragmentShader,premultipliedAlpha:!0,blending:Va,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new mt,this._oldClearAlpha=1,this._basic=new Ni,this._fsQuad=new bp(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let r=Math.round(e/2),a=Math.round(t/2);this.renderTargetBright.setSize(r,a);for(let l=0;l<this.nMips;l++)this.renderTargetsHorizontal[l].setSize(r,a),this.renderTargetsVertical[l].setSize(r,a),this.separableBlurMaterials[l].uniforms.invSize.value=new Ve(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2)}render(e,t,r,a,l){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const u=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),l&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let f=this.renderTargetBright;for(let h=0;h<this.nMips;h++)this._fsQuad.material=this.separableBlurMaterials[h],this.separableBlurMaterials[h].uniforms.colorTexture.value=f.texture,this.separableBlurMaterials[h].uniforms.direction.value=Ka.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[h]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[h].uniforms.colorTexture.value=this.renderTargetsHorizontal[h].texture,this.separableBlurMaterials[h].uniforms.direction.value=Ka.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[h]),e.clear(),this._fsQuad.render(e),f=this.renderTargetsVertical[h];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,l&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(r),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=u}_getSeparableBlurMaterial(e){const t=[],r=e/3;for(let u=0;u<e;u++)t.push(.39894*Math.exp(-.5*u*u/(r*r))/r);const a=[],l=[];for(let u=1;u<e;u+=2){const f=t[u],h=u+1<e?t[u+1]:0,p=f+h;a.push((u*f+(u+1)*h)/p),l.push(p)}return new Qn({defines:{KERNEL_PAIRS:a.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ve(.5,.5)},direction:{value:new Ve(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:a},gaussianWeights:{value:l}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Qn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Ka.BlurDirectionX=new Ve(1,0);Ka.BlurDirectionY=new Ve(0,1);const Qu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Rb extends Qa{constructor(){super(),this.isOutputPass=!0,this.uniforms=ul.clone(Qu.uniforms),this.material=new l_({name:Qu.name,uniforms:this.uniforms,vertexShader:Qu.vertexShader,fragmentShader:Qu.fragmentShader}),this._fsQuad=new bp(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,r){this.uniforms.tDiffuse.value=r.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Dt.getTransfer(this._outputColorSpace)===Vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ip?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===rp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===sp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ac?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===op?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===lp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ap&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Cb extends jv{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new Nn;e.deleteAttribute("uv");const t=new Mi({side:Jn}),r=new Mi,a=new aM(16777215,900,28,2);a.position.set(.418,16.199,.3),this.add(a);const l=new je(e,t);l.position.set(-.757,13.219,.717),l.scale.set(31.713,28.305,28.591),this.add(l);const u=new CS(e,r,6),f=new un;f.position.set(-10.906,2.009,1.846),f.rotation.set(0,-.195,0),f.scale.set(2.328,7.905,4.651),f.updateMatrix(),u.setMatrixAt(0,f.matrix),f.position.set(-5.607,-.754,-.758),f.rotation.set(0,.994,0),f.scale.set(1.97,1.534,3.955),f.updateMatrix(),u.setMatrixAt(1,f.matrix),f.position.set(6.167,.857,7.803),f.rotation.set(0,.561,0),f.scale.set(3.927,6.285,3.687),f.updateMatrix(),u.setMatrixAt(2,f.matrix),f.position.set(-2.017,.018,6.124),f.rotation.set(0,.333,0),f.scale.set(2.002,4.566,2.064),f.updateMatrix(),u.setMatrixAt(3,f.matrix),f.position.set(2.291,-.756,-2.621),f.rotation.set(0,-.286,0),f.scale.set(1.546,1.552,1.496),f.updateMatrix(),u.setMatrixAt(4,f.matrix),f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),f.updateMatrix(),u.setMatrixAt(5,f.matrix),this.add(u);const h=new je(e,Oa(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const p=new je(e,Oa(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const v=new je(e,Oa(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);const x=new je(e,Oa(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);const g=new je(e,Oa(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);const y=new je(e,Oa(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Oa(s){return new JS({color:0,emissive:16777215,emissiveIntensity:s})}const $h=(1n<<64n)-1n,Pb=6364136223846793005n;class M_{constructor(e,t=54n){this.state=0n,this.inc=(BigInt(t)<<1n|1n)&$h,this.next(),this.state=this.state+BigInt(e)&$h,this.next()}next(){const e=this.state;this.state=e*Pb+this.inc&$h;const t=Number((e>>18n^e)>>27n&0xffffffffn),r=Number(e>>59n);return(t>>>r|t<<(-r&31))>>>0}bit(){return this.next()>>>31}}const Vo=new V;function Li(s,e,t,r,a,l){const u=2*Math.PI*a/4,f=Math.max(l-2*a,0),h=Math.PI/4;Vo.copy(e),Vo[r]=0,Vo.normalize();const p=.5*u/(u+f),v=1-Vo.angleTo(s)/h;return Math.sign(Vo[t])===1?v*p:f/(u+f)+p+p*(1-v)}class cr extends Nn{constructor(e=1,t=1,r=1,a=2,l=.1){const u=a*2+1;if(l=Math.min(e/2,t/2,r/2,l),super(1,1,1,u,u,u),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:r,segments:a,radius:l},u===1)return;const f=this.toNonIndexed();this.index=null,this.attributes.position=f.attributes.position,this.attributes.normal=f.attributes.normal,this.attributes.uv=f.attributes.uv;const h=new V,p=new V,v=new V(e,t,r).divideScalar(2).subScalar(l),x=this.attributes.position.array,g=this.attributes.normal.array,y=this.attributes.uv.array,M=x.length/6,w=new V,S=.5/u;for(let _=0,A=0;_<x.length;_+=3,A+=2)switch(h.fromArray(x,_),p.copy(h),p.x-=Math.sign(p.x)*S,p.y-=Math.sign(p.y)*S,p.z-=Math.sign(p.z)*S,p.normalize(),x[_+0]=v.x*Math.sign(h.x)+p.x*l,x[_+1]=v.y*Math.sign(h.y)+p.y*l,x[_+2]=v.z*Math.sign(h.z)+p.z*l,g[_+0]=p.x,g[_+1]=p.y,g[_+2]=p.z,Math.floor(_/M)){case 0:w.set(1,0,0),y[A+0]=Li(w,p,"z","y",l,r),y[A+1]=1-Li(w,p,"y","z",l,t);break;case 1:w.set(-1,0,0),y[A+0]=1-Li(w,p,"z","y",l,r),y[A+1]=1-Li(w,p,"y","z",l,t);break;case 2:w.set(0,1,0),y[A+0]=1-Li(w,p,"x","z",l,e),y[A+1]=Li(w,p,"z","x",l,r);break;case 3:w.set(0,-1,0),y[A+0]=1-Li(w,p,"x","z",l,e),y[A+1]=1-Li(w,p,"z","x",l,r);break;case 4:w.set(0,0,1),y[A+0]=1-Li(w,p,"x","y",l,e),y[A+1]=1-Li(w,p,"y","x",l,t);break;case 5:w.set(0,0,-1),y[A+0]=Li(w,p,"x","y",l,e),y[A+1]=1-Li(w,p,"y","x",l,t);break}}static fromJSON(e){return new cr(e.width,e.height,e.depth,e.segments,e.radius)}}function fl(s,e){const t=document.createElement("canvas");return t.width=s,t.height=e,[t,t.getContext("2d")]}function hl(s,{srgb:e=!0,repeat:t=[1,1]}={}){const r=new i_(s);return e&&(r.colorSpace=li),r.wrapS=r.wrapT=dc,r.repeat.set(...t),r.anisotropy=8,r}let yv=11;const Yt=()=>(yv=yv*16807%2147483647)/2147483647;function Sv(s=150,e=40,t=512,r=512){const[a,l]=fl(t,r);l.fillStyle=`rgb(${s},${s},${s})`,l.fillRect(0,0,t,r);for(let u=0;u<2600;u++){const f=s+(Yt()-.5)*e;l.fillStyle=`rgba(${f},${f},${f},0.35)`,l.fillRect(Yt()*t-60,Yt()*r,40+Yt()*260,1)}return hl(a,{srgb:!1})}function Lb(){const[s,e]=fl(1024,1024);e.fillStyle="#15181f",e.fillRect(0,0,1024,1024);for(let l=0;l<9e3;l++){const u=18+Yt()*16;e.fillStyle=`rgba(${u},${u+2},${u+6},${.25+Yt()*.3})`;const f=Yt()*3;e.fillRect(Yt()*1024,Yt()*1024,f,f)}for(let l=0;l<40;l++)e.strokeStyle=`rgba(40,46,58,${.08+Yt()*.08})`,e.lineWidth=6+Yt()*30,e.beginPath(),e.moveTo(Yt()*1024,Yt()*1024),e.bezierCurveTo(Yt()*1024,Yt()*1024,Yt()*1024,Yt()*1024,Yt()*1024,Yt()*1024),e.stroke();e.strokeStyle="rgba(8,9,12,.9)",e.lineWidth=3,e.strokeRect(0,0,1024,1024);const t=hl(s,{repeat:[24,24]}),[r,a]=fl(512,512);a.fillStyle="#7a7a7a",a.fillRect(0,0,512,512);for(let l=0;l<60;l++){const u=70+Yt()*90;a.fillStyle=`rgba(${u},${u},${u},.25)`,a.beginPath(),a.arc(Yt()*512,Yt()*512,20+Yt()*90,0,7),a.fill()}return{map:t,roughnessMap:hl(r,{srgb:!1,repeat:[24,24]})}}function Nb(){const[t,r]=fl(2048,768),a=r.createLinearGradient(0,0,2048,768);a.addColorStop(0,"#1b2233"),a.addColorStop(1,"#121826"),r.fillStyle=a,r.fillRect(0,0,2048,768),r.fillStyle="rgba(140,160,200,.05)";for(let l=8;l<2048;l+=16)for(let u=8;u<768;u+=16)r.fillRect(l,u,3,3);r.strokeStyle="#c9a24a",r.lineCap="round";for(let l=0;l<26;l++){r.lineWidth=3+Yt()*3,r.beginPath();let u=Yt()*2048,f=Yt()<.5?0:768;r.moveTo(u,f);for(let h=0;h<5;h++)h%2?u+=(Yt()-.5)*500:f=f===0?Yt()*768*.5+60:768-(Yt()*768*.5+60),r.lineTo(u,f);r.stroke()}r.lineWidth=4,r.strokeStyle="#d8b35a";for(let l=0;l<12;l++){const u=120+l*160,f=768*.18;r.beginPath(),r.moveTo(u,f);for(let h=0;h<7;h++)r.lineTo(u+(h%2?60:0),f+h*14);r.stroke()}return r.fillStyle="rgba(220,190,110,.85)",r.font="600 28px monospace",r.fillText("BtB-Q12  ·  Al/Si  ·  10 mK",40,738),r.strokeStyle="rgba(220,190,110,.6)",r.lineWidth=6,r.strokeRect(10,10,2028,748),hl(t)}function Db(s){const e=Sv(),t=new Yi({color:13212232,metalness:1,roughness:.34,roughnessMap:e,clearcoat:.2,clearcoatRoughness:.3}),r=new Yi({color:13662794,metalness:1,roughness:.3,roughnessMap:e}),a=new Mi({color:12173513,metalness:1,roughness:.32,roughnessMap:e}),l=new Mi({color:10134189,metalness:.9,roughness:.38,roughnessMap:Sv(160,60)}),u=new Mi({color:2303791,metalness:.75,roughness:.4,roughnessMap:e}),f=new Mi({color:855827,roughness:.55,metalness:.05}),h=new Yi({color:658448,roughness:.05,metalness:0,clearcoat:1,clearcoatRoughness:.02});return{gold:t,copper:r,steel:a,alu:l,darkAlu:u,blackPlastic:f,glass:h}}function Ib(){const{map:s,roughnessMap:e}=Lb(),t=new je(new Di(240,240),new Mi({map:s,roughnessMap:e,roughness:.62,metalness:.25,envMapIntensity:.7}));return t.rotation.x=-Math.PI/2,t.receiveShadow=!0,t}function Ub(s){const e=new Wn;e.name="quantum-computer";const t=_=>(_.castShadow=!0,_.receiveShadow=!0,_),r=t(new je(new cr(10.4,.28,4.2,4,.05),s.gold));r.position.set(0,.14,-.6),e.add(r);const a=t(new je(new cr(9.4,.04,3.4,2,.01),[s.steel,s.steel,new Yi({map:Nb(),roughness:.18,metalness:.4,clearcoat:.6}),s.steel,s.steel,s.steel]));a.position.set(0,.3,-.6),e.add(a);const l=new Mi({color:15123307,metalness:1,roughness:.25});for(let _=0;_<46;_++){const A=-4.5+_*.2,P=new Sp(new V(A,.32,-2.2),new V(A,.42,-2.38),new V(A,.29,-2.56));e.add(new je(new il(P,8,.006,4),l))}const u=[];for(let _=0;_<12;_++){const A=-4.4+_*.8;u.push(A);const P=t(new je(new Zn(.12,.12,.14,6),s.gold));P.rotation.x=Math.PI/2,P.position.set(A,.16,-2.78),e.add(P);const C=new je(new Zn(.07,.07,.22,16),s.steel);C.rotation.x=Math.PI/2,C.position.set(A,.16,-2.92),e.add(C)}for(const[_,A]of[[-5,-2.5],[5,-2.5],[-5,1.3],[5,1.3]]){const P=new je(new Zn(.09,.09,.04,16),s.steel);P.position.set(_,.3,A),e.add(P)}const f=new Wn;f.position.set(0,0,-.6),e.add(f);const h=[[3.2,3.6],[5,3.1],[6.8,2.7],[8.6,2.3],[10.4,2]];h.forEach(([_,A],P)=>{const C=t(new je(new Zn(A,A,.16,96),s.gold));C.position.y=_,f.add(C);const U=new je(new Xs(A,.035,8,120),s.gold);if(U.rotation.x=Math.PI/2,U.position.y=_-.08,f.add(U),P<h.length-1){const D=h[P+1][0];for(let L=0;L<6;L++){const Y=L/6*Math.PI*2+P*.3,H=Math.min(A,h[P+1][1])*.82,j=t(new je(new Zn(.05,.05,D-_,12),s.steel));j.position.set(Math.cos(Y)*H,(_+D)/2,Math.sin(Y)*H),f.add(j)}const E=[];for(let L=0;L<=180;L++){const Y=L/180,H=Y*Math.PI*2*6;E.push(new V(Math.cos(H)*.42,_+.2+Y*(D-_-.4),Math.sin(H)*.42))}f.add(t(new je(new il(new Wd(E),400,.035,8),s.copper)))}});const p=t(new je(new Zn(.5,.65,2.8,48),s.gold));p.position.set(0,1.85-0,-2.35+.6),f.add(p);const v=new Mi({color:13159634,metalness:1,roughness:.28}),x=[];u.forEach((_,A)=>{const P=-Math.PI/2+(A-5.5)*.12,C=new V(Math.cos(P)*1.7,10.4,Math.sin(P)*1.7),U=new Wd([C,new V(C.x*1.15,7,C.z*1.15-.2),new V(_*.55,3.4,-1.9),new V(_,1.2,-2.6),new V(_,.16,-3.05+.6)]),D=t(new je(new il(U,120,.028,8),v));f.add(D),x.push(U)});const g=new Ni({color:16756848,toneMapped:!1,transparent:!0}),y=x.map(()=>{const _=new je(new sr(.075,16,12),g.clone());return _.visible=!1,f.add(_),_});function M(_,A){const P=y[_];if(!P||(P.visible=A>0&&A<1,!P.visible))return;const C=x[_];P.position.copy(C.getPoint(A)),P.position.z+=0,P.scale.setScalar(1+.6*Math.sin(A*Math.PI)),P.material.opacity=Math.sin(A*Math.PI)}const w=new Mi({color:15254378,metalness:1,roughness:.2,emissive:3810568}),S=[];for(let _=0;_<12;_++){const A=new Wn,P=new je(new Nn(.62,.012,.09),w),C=new je(new Nn(.09,.012,.62),w);A.add(P,C);const U=new je(new Xs(.4,.012,6,48),w);U.rotation.x=Math.PI/2,A.add(U),A.position.y=.325,e.add(A),S.push(A)}return{group:e,fridge:f,pulse:M,pads:S,chipTop:.32}}function Ob(s,e){const t=new Wn,r=M=>(M.castShadow=!0,M.receiveShadow=!0,M),a=r(new je(new cr(3.3,2.3,1.7,6,.12),s.alu));a.position.y=1.2,t.add(a);const l=r(new je(new cr(3.06,2.06,.08,4,.04),s.darkAlu));l.position.set(0,1.22,.83),t.add(l);const u=new je(new cr(2.72,1.72,.06,4,.05),s.blackPlastic);u.position.set(0,1.3,.88),t.add(u);const f=new je(new Di(2.6,1.62),new Ni({map:e,toneMapped:!1}));f.position.set(0,1.3,.915),t.add(f);const h=new je(new Di(2.62,1.64),new Yi({color:16777215,transparent:!0,opacity:.06,roughness:.02,metalness:0,clearcoat:1}));h.position.set(0,1.3,.92),t.add(h);for(const[M,w]of[[-1.42,.3],[1.42,.3],[-1.42,2.13],[1.42,2.13]]){const S=new je(new Zn(.05,.05,.03,16),s.steel);S.rotation.x=Math.PI/2,S.position.set(M,w,.88),t.add(S)}for(let M=0;M<9;M++){const w=new je(new Nn(.06,.02,1.1),s.blackPlastic);w.position.set(-.8+M*.2,2.36,-.05),t.add(w)}for(const M of[-1.3,1.3])for(const w of[-.6,.6]){const S=new je(new Zn(.14,.16,.06,20),s.blackPlastic);S.position.set(M,.03,w),t.add(S)}const p=new je(new sr(.035,12,8),new Ni({color:6160282,toneMapped:!1}));p.position.set(1.3,.32,.9),t.add(p);const v=new je(new Di(.9,.16),new Ni({map:Fb("PRNG · PCG32"),transparent:!0}));v.position.set(-.85,.33,.885),t.add(v);const x=new Wn,g=r(new je(new Xs(.42,.06,16,48),s.steel));x.add(g);for(let M=0;M<5;M++){const w=new je(new Nn(.05,.8,.05),s.steel);w.rotation.z=M/5*Math.PI,x.add(w)}const y=new je(new Zn(.1,.1,.14,20),s.darkAlu);return y.rotation.x=Math.PI/2,x.add(y),x.rotation.y=Math.PI/2,x.position.set(1.72,1.25,0),t.add(x),{group:t,wheel:x,led:p}}function Fb(s){const[e,t]=fl(512,96);return t.fillStyle="#b9c0c9",t.font="600 46px ui-monospace, DejaVu Sans Mono, monospace",t.textBaseline="middle",t.fillText(s,8,50),hl(e)}function kb(s){const e=new cr(.9,.9,.9,6,.12),t=[1,6,2,5,3,4].map(a=>new Yi({map:s(a),color:14672872,roughness:.35,metalness:0,clearcoat:.8,clearcoatRoughness:.15})),r=new je(e,t);return r.castShadow=!0,r}function Bb(s,e){const t=new Wn,r=new je(new cr(1.5,3,.14,6,.07),new Yi({color:1777189,metalness:.9,roughness:.25,clearcoat:1}));r.castShadow=!0,t.add(r);const a=new je(new Di(1.38,2.86),new Ni({map:e,toneMapped:!1}));a.position.z=.072,t.add(a);const l=new je(new cr(.5,.5,.05,4,.06),s.darkAlu);l.position.set(-.4,1.1,-.09),t.add(l);for(const[u,f]of[[-.52,1.22],[-.28,1.22],[-.52,.98]]){const h=new je(new Zn(.08,.08,.04,24),s.glass);h.rotation.x=Math.PI/2,h.position.set(u,f,-.13),t.add(h)}return{group:t,screen:a}}const jh=1280,Kh=720,Ju=15763518,zb=8037119,Mv=197,zs=s=>s<=0?0:s>=1?1:s*s*(3-2*s),jt=(s,e,t)=>zs((s-e)/(t-e)),_i=(s,e,t,r=.4)=>jt(s,e,e+r)*(1-jt(s,t-r,t)),Fa=(s,e,t)=>s+(e-s)*t,En=s=>s.split("").map(Number),br=s=>parseInt(s,2),ir="1000110",Ba="1111011",cs="1010000",$o="1111110",Hs="1110111",hs=new M_(2026n).next()>>>25,E_=s=>.5+.38*s,za=s=>92+.9*s,w_=s=>114.2+.75*s,Yd=113,$d=s=>132.4+.45*s,rr=[136.2,137,137.8,138.8],cc=s=>146+.2*s,fc=s=>157+.2*s,jo=149,T_=158.8,jd=s=>164.4+.12*s,Kd=s=>169.4+.12*s,Ev=[31.6,34.4,36,164.4,169.4],Ko=187,Wo=196,ks={pos:new V(2.4,2.7,11.6),target:new V(2.4,1,.6)},Tc="FRIEND: ",Hb=[[.4,3.6,"In a minute, you're going to make a number"],[3.6,6.8,`that nobody in the universe
could have predicted.`],[7,11.2,`Not me. Not this computer.
Not even the laws of physics.`],[12.2,15,"To see why that's such a big deal..."],[15,17.8,"...we need to go back to the seed."],[18.4,21.6,`I used to think my phone could flip a coin.
It can't.`],[21.8,24.6,"Remember the Galton board?"],[24.6,28.6,`Every random number your phone
has ever given you started from a seed.`],[29,32.6,`Watch. Seed 2026. It says... ${hs}.`],[32.8,36.8,`Same seed again... ${hs}. Again... ${hs}.`],[37.2,39.4,Tc+"So it's broken?"],[39.6,42,"Not broken. It's a recipe."],[42,44.8,`Same recipe, same cake,
every single time.`],[45.4,49.4,`Back in 1951, the mathematician
John von Neumann joked that anyone`],[49.4,53.4,`who makes random digits with arithmetic
is “in a state of sin”.`],[53.6,57,`He knew the secret: a recipe
can only look random.`],[57.2,59.8,"But what if there was no recipe at all?"],[60.4,63.4,"Pick how many qubits you want."],[63.4,67.4,`Think of each one as a single photon
at the beam splitter you saw earlier.`],[67.4,70.4,"Each one will hand us one 0 or one 1."],[70.6,74.6,`Try zero. With no qubits, there's only
one possible answer: zero.`],[74.6,76.4,"No qubits... no surprise."],[76.6,80.2,`Now slide it up to seven. Every qubit
you add doubles the possible answers.`],[80.2,83.6,"Two, four, eight..."],[84,87.6,`Seven qubits:
one hundred and twenty-eight.`],[88.4,91.6,"Each qubit starts as a definite zero."],[91.8,94.4,"Then it goes through a Hadamard gate,"],[94.4,97.8,`which does to the qubit what
the beam splitter did to the photon.`],[98.4,101.4,"Now it isn't zero. It isn't one."],[101.4,104.4,"And it isn't secretly one of them."],[104.6,107,"Remember peeking at the slits?"],[107,109.8,`That's how we know there's
no hidden answer inside.`],[110.6,112.8,"Press Measure."],[114.4,117.2,"This is the moment the answer is made."],[117.2,119.8,"Right now. One qubit at a time."],[120.2,123,"Nobody knew these bits a second ago."],[123,125.8,`The laws of physics only gave the odds.
Fifty-fifty.`],[126.4,128.8,"Now you do the adding."],[128.8,132.2,`Each place is worth double
the one to its right.`],[132.4,135.8,"One, two, four, eight..."],[136,139,"Add up the places that came out as 1..."],[139,141.8,"...and that's your number."],[142.4,145.4,"Say you ask for a number from 1 to 100."],[145.4,148,"Seven qubits give anything from 0 to 127."],[148.2,150.4,Tc+"What if it lands above 100?"],[150.6,152.8,"We don't squash it to fit."],[152.8,156.2,`That would quietly make
some numbers more likely.`],[156.4,159.2,"We throw it away and ask the qubits again."],[159.4,161.6,"Fair stays fair."],[162.4,164.6,"Run them both again."],[164.8,167.6,`The seed gives ${hs}. Again, ${hs}.`],[169.6,172.4,"The qubits give something new."],[172.6,175.8,`There's no seed to find...
because there is no seed.`],[176.4,179.6,`The ball on the Galton board
knew where it would land.`],[179.6,182.6,"The perfume knew where it would drift."],[182.8,186.8,`This number didn't exist
until you pressed that button.`],[187.4,190,"It's yours."],[190,192.6,"Take it home."]],Gb=[],Ut=(s,e,t=0)=>Gb.push({t:+s.toFixed(3),type:e,p:t});En(ir).forEach((s,e)=>Ut(E_(e),"snap",s));Ut(4,"rewind");Ut(5.5,"boom");[31.6,34.4,36].forEach(s=>{Ut(s-.8,"gear"),Ut(s,"thud")});Ut(60.6,"pop");Ut(71,"unpop");for(let s=2;s<=7;s++)Ut(77+1.2*(s-2),"pop",s);for(let s=0;s<7;s++)Ut(za(s)+.55,"shimmer",s);Ut(Yd,"click");En(ir).forEach((s,e)=>Ut(w_(e),"ping",s+(e===0?2:0)));for(let s=0;s<7;s++)Ut($d(s),"tick",s);Ut(rr[0]-.05,"riser",rr[3]);Ut(rr[3],"chime");Ut(142.4,"shimmer",3);En(Ba).forEach((s,e)=>Ut(cc(e),"ping",s));Ut(jo,"reject");Ut(153,"shimmer",4);En(cs).forEach((s,e)=>Ut(fc(e),"ping",s));Ut(T_,"chime");Ut(162.6,"shimmer",5);Ut(168.2,"shimmer",6);[164.4,169.4].forEach(s=>{Ut(s-.8,"gear"),Ut(s,"thud")});En($o).forEach((s,e)=>Ut(jd(e),"ping",s));En(Hs).forEach((s,e)=>Ut(Kd(e),"ping",s));Ut(176.2,"whoosh");[18.35,19.18,20.06].forEach(s=>Ut(s,"dice"));Ut(21,"tap");Ut(21.9,"thud");Ut(Ko,"chime",1);Ut(193,"boom");[18,25,45,60,88,110,162].forEach(s=>Ut(s,"whoosh",1));function Vb(s){const{canvas:e,overlayRoot:t}=s;let r="director",a=0;const l=new sb({canvas:e,antialias:!0,preserveDrawingBuffer:!!s.preserveDrawingBuffer});l.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),l.setSize(jh,Kh,!1),l.toneMapping=Ac,l.toneMappingExposure=1.05;const u=new jv;u.background=new mt(724242),u.fog=new vp(724242,16,40);const f=new cl(l);u.environment=f.fromScene(new Cb,.04).texture,u.environmentIntensity=.22;const h=new xi(38,jh/Kh,.1,120);l.shadowMap.enabled=!0,l.shadowMap.type=Qo,u.environmentIntensity=.3,u.add(new nM(9414344,724242,.4));const p=new Yg(16774376,1.9);p.position.set(-6,12,9),p.castShadow=!0,p.shadow.mapSize.set(2048,2048),Object.assign(p.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:1,far:50}),p.shadow.bias=-4e-4,p.shadow.normalBias=.02,u.add(p);const v=new rM(16769728,22,18,.55,.7,1.6);v.position.set(0,9,3.5),v.target.position.set(0,0,-.4),u.add(v,v.target);const x=new Yg(7310591,1);x.position.set(6,3,-6),u.add(x);const g=Db(),y=Ib();u.add(y);const M=Ub(g);u.add(M.group);const w=new Tb(l);w.addPass(new bb(u,h));const S=new Ka(new Ve(jh,Kh),.6,.5,.86);w.addPass(S),w.addPass(new Rb);function _(N,$){const k=document.createElement("canvas");k.width=N,k.height=$;const X=new i_(k);return X.colorSpace=li,X.anisotropy=4,{c:k,g:k.getContext("2d"),tx:X}}function A(N=.5,$=256,k=128){const{g:X,tx:_e}=_($,k),oe=new Gd({map:_e,transparent:!0,depthWrite:!1}),Ze=new Tg(oe);Ze.scale.set(N*$/k,N,1);let Ae=null;return Ze.set=(ct,mn="#e6e9ef",Ei="700 88px Inter, system-ui, sans-serif")=>{const Or=ct+mn+Ei;Or!==Ae&&(Ae=Or,X.clearRect(0,0,$,k),X.font=Ei,X.fillStyle=mn,X.textAlign="center",X.textBaseline="middle",X.fillText(ct,$/2,k/2+4),_e.needsUpdate=!0)},Ze}function P(){const{g:N,tx:$}=_(128,128),k=N.createRadialGradient(64,64,0,64,64,64);return k.addColorStop(0,"rgba(255,255,255,1)"),k.addColorStop(.25,"rgba(255,200,150,.5)"),k.addColorStop(1,"rgba(255,140,60,0)"),N.fillStyle=k,N.fillRect(0,0,128,128),$.needsUpdate=!0,$}const C=P(),U=`varying vec3 vP; varying vec3 vN; varying vec3 vV;
void main(){ vP=position; vN=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,D=`uniform float uT; uniform float uCloud; uniform vec3 uCol; uniform float uGlow; uniform float uSeed;
varying vec3 vP; varying vec3 vN; varying vec3 vV;
void main(){
  vec3 p=vP*7.0+uSeed;
  float a=sin(p.x*1.7+uT*1.4+sin(p.y*2.3+uT*0.9)*1.6);
  float b=sin(p.y*1.9-uT*1.2+sin(p.z*2.1-uT*0.8)*1.7);
  float c=sin(p.z*2.2+uT*1.0+sin(p.x*1.6+uT*1.1)*1.5);
  float sw=smoothstep(-0.35,0.35,a*0.5+b*0.35+c*0.3);
  vec3 cloud=mix(vec3(0.42,0.58,1.25),vec3(1.45,0.66,0.26),sw);
  float fres=pow(1.0-max(dot(vN,vV),0.0),2.0);
  vec3 solid=uCol*(0.75+0.6*fres);
  vec3 col=mix(solid,cloud*(0.8+0.5*fres),uCloud)*uGlow;
  gl_FragColor=vec4(col,1.0);
}`,E=`uniform float uO; varying vec3 vN; varying vec3 vV; varying vec3 vP;
void main(){ float f=pow(1.0-max(dot(vN,vV),0.0),2.5); gl_FragColor=vec4(vec3(0.75,0.82,1.0)*f*1.1*uO, f*uO); }`,L=new mt(zb).multiplyScalar(1),Y=new mt(Ju).multiplyScalar(1.25),H=12,j=[];for(let N=0;N<H;N++){const $=new Wn,k=new je(new sr(.29,48,32),new Qn({vertexShader:U,fragmentShader:D,uniforms:{uT:{value:0},uCloud:{value:0},uCol:{value:L.clone()},uGlow:{value:1},uSeed:{value:N*3.7}}})),X=new je(new sr(.45,48,32),new Yi({color:14673663,roughness:.06,metalness:0,transparent:!0,opacity:.16,clearcoat:1,clearcoatRoughness:.04,depthWrite:!1})),_e=new je(new sr(.455,48,32),new Qn({vertexShader:U,fragmentShader:E,uniforms:{uO:{value:1}},transparent:!0,depthWrite:!1,blending:Va})),oe=new je(new Xs(.5,.02,8,80),new Ni({color:16762774,transparent:!0,opacity:0,depthWrite:!1,blending:Va})),Ze=new Tg(new Gd({map:C,transparent:!0,opacity:0,depthWrite:!1,blending:Va})),Ae=A(.42);Ae.position.y=.8;const ct=A(.34);ct.position.y=1.32,k.castShadow=!0,$.add(k,X,_e,oe,Ze,Ae,ct),u.add($),j.push({g:$,core:k,shell:X,rimM:_e,ring:oe,flash:Ze,label:Ae,place:ct})}const re=[];for(let N=0;N<H;N++){const $=new je(new xp(.5,40),new Ni({map:C,color:0,transparent:!0,opacity:0,depthWrite:!1}));$.rotation.x=-Math.PI/2,u.add($),re.push($)}const ue=new Wn,O=new je(new Nn(9.4,1.7,.16),new Yi({color:16765613,roughness:.05,transparent:!0,opacity:.18,clearcoat:1,depthWrite:!1,emissive:15763518,emissiveIntensity:.15,side:lr}));O.position.y=.95,ue.add(O);const ne=new e_({color:16757370,transparent:!0,opacity:.5}),fe=new NS(new IS(O.geometry),ne);fe.position.copy(O.position),ue.add(fe);const Z=A(.9);Z.set("H","#ffd7b5","700 100px Inter, system-ui, sans-serif"),Z.position.set(-5.3,.95,0),ue.add(Z);const Q=A(.32,512,96);Q.set("Hadamard gate","#f0b27a","500 52px ui-monospace, DejaVu Sans Mono, Menlo, monospace"),Q.position.set(0,2.15,0),ue.add(Q),ue.position.z=-.6,u.add(ue);const G=new Wn,te=_(512,320),I=Ob(g,te.tx);G.add(I.group);const ae=I.wheel,Ie=A(.3,512,96);Ie.set("PRNG · a recipe","#9aa4b2","500 50px ui-monospace, DejaVu Sans Mono, Menlo, monospace"),Ie.position.set(0,2.85,0),G.add(Ie),u.add(G);let ie="";function ge(N,$,k,X=2026){const _e=`${N}|${$.toFixed(2)}|${k}|${X}`;if(_e===ie)return;ie=_e;const oe=te.g;if(oe.fillStyle="#07090d",oe.fillRect(0,0,512,320),oe.strokeStyle="#2a3140",oe.lineWidth=6,oe.strokeRect(3,3,506,314),oe.font="500 30px ui-monospace, DejaVu Sans Mono, Menlo, monospace",oe.fillStyle="#f0883e",oe.textAlign="left",oe.fillText(`SEED ${X}`,28,52),oe.fillStyle="#5b6476",oe.textAlign="right",oe.fillText(k?"RUNNING":"READY",484,52),N!==null){oe.textAlign="center",oe.font="700 170px Inter, system-ui, sans-serif";const Ze=Math.round(Fa(230,255,$));oe.fillStyle=`rgb(${Ze},${Math.round(Fa(233,200,$))},${Math.round(Fa(239,150,$))})`,oe.fillText(String(N),256,250)}te.tx.needsUpdate=!0}const Oe=kb(N=>{const{g:$,tx:k}=_(256,256);return $.fillStyle="#e9edf3",$.fillRect(0,0,256,256),$.fillStyle="#141820",{1:[[128,128]],2:[[70,70],[186,186]],3:[[64,64],[128,128],[192,192]],4:[[70,70],[186,70],[70,186],[186,186]],5:[[64,64],[192,64],[128,128],[64,192],[192,192]],6:[[70,60],[186,60],[70,128],[186,128],[70,196],[186,196]]}[N].forEach(([_e,oe])=>{$.beginPath(),$.arc(_e,oe,22,0,7),$.fill()}),k.needsUpdate=!0,k});u.add(Oe);const ee=_(300,600),Ye=Bb(g,ee.tx).group;u.add(Ye);let ke="";function dt(N,$){const k=N+"|"+$;if(k===ke)return;ke=k;const X=ee.g;X.fillStyle="#0b0d12",X.fillRect(0,0,300,600),X.textAlign="center",X.fillStyle="#8b95a5",X.font="500 20px ui-monospace, DejaVu Sans Mono, Menlo, monospace",X.fillText("RANDOM NUMBER",150,150),X.fillStyle=$?"#5b6476":"#ffffff",X.font="700 150px Inter, system-ui, sans-serif",X.fillText(String(N),150,330),X.fillStyle="#f0883e",X.beginPath(),X.roundRect(60,430,180,60,14),X.fill(),X.fillStyle="#0b0d12",X.font="600 26px Inter, system-ui, sans-serif",X.fillText("ROLL",150,470),X.fillStyle="#5b6476",X.font="400 16px ui-monospace, DejaVu Sans Mono, Menlo, monospace",X.fillText("seed inside: 2026",150,560),ee.tx.needsUpdate=!0}const yt=A(.34,512,96);yt.set("a hidden seed decides both","#f0b27a","500 40px ui-monospace, DejaVu Sans Mono, Menlo, monospace"),yt.position.set(-28,3.9,0),u.add(yt);function vt(N){const $=N>=18&&N<25;if(Oe.visible=Ye.visible=yt.visible=$,!$)return;const k=Math.min(1,(N-18.3)/2.2),X=-30.6+1.6*zs(k),_e=.45+Math.abs(Math.sin(k*Math.PI*2.5))*1.4*(1-k)*(1-k);Oe.position.set(X,Math.max(.45,_e),.6);const oe=(1-zs(k))*14;Oe.rotation.set(oe*1.1,oe*.7+.5,Math.PI/2*zs(k)*0+oe*.4),k>=1&&Oe.rotation.set(0,.5,0),Ye.position.set(-26.6,1.9+.05*Math.sin(N*1.4),.2),Ye.rotation.set(-.05,-.32,.03);const Ze=N>=21&&N<21.9;dt(Ze?Math.floor(N*20)%90+10:hs,Ze),yt.material.opacity=jt(N,22,22.6)}const Bt=_(1600,900),Rt=new je(new Di(6.4,3.6),new Ni({map:Bt.tx,transparent:!0,color:12106948}));Rt.position.set(-28,2.2,0),u.add(Rt);function Kt(N,$,k,X,_e,oe){const Ze=$.split(" ");let Ae="";for(const ct of Ze){const mn=Ae?Ae+" "+ct:ct;N.measureText(mn).width>_e&&Ae?(N.fillText(Ae,k,X),X+=oe,Ae=ct):Ae=mn}return N.fillText(Ae,k,X),X}let Tt="";function pn(N){const $=N.toFixed(2);if($===Tt)return;Tt=$;const k=Bt.g;k.clearRect(0,0,1600,900),k.fillStyle="rgba(16,20,28,0.92)",k.beginPath(),k.roundRect(20,20,1560,860,30),k.fill(),k.strokeStyle="#f0883e55",k.lineWidth=4,k.stroke(),k.textAlign="left",k.fillStyle="#f0883e",k.font="500 36px ui-monospace, DejaVu Sans Mono, Menlo, monospace",k.fillText("1951 · JOHN VON NEUMANN",120,150);const _e="“Anyone who considers arithmetical methods of producing random digits is, of course, in a state of sin.”".split(" "),oe=_e.slice(0,Math.ceil(_e.length*N)).join(" ");k.fillStyle="#e6e9ef",k.font="italic 500 72px Inter, system-ui, sans-serif",Kt(k,oe,120,300,1360,100),k.fillStyle="#8b95a5",k.font="400 30px ui-monospace, DejaVu Sans Mono, Menlo, monospace",k.fillText("“Various techniques used in connection with random digits”",120,800),Bt.tx.needsUpdate=!0}function Ct(N){const $=N>=45&&N<60;Rt.visible=$,$&&(pn(jt(N,46,52.5)),Rt.rotation.y=.08*Math.sin((N-45)*.25))}const _t=new Wn;u.add(_t);const Zt=new Mi({color:11187136,metalness:.85,roughness:.4}),Qt=new Mi({color:1711914,metalness:.6,roughness:.4}),K=N=>new Ni({color:N,toneMapped:!1});function Pt(N,$,k){const X=new Wn;X.position.set(N,0,$);const _e=new je(new Zn(1.5,1.7,.3,64),g.darkAlu);_e.castShadow=_e.receiveShadow=!0,_e.position.y=.15,X.add(_e);const oe=new je(new Xs(1.5,.025,6,80),K(Ju));oe.rotation.x=Math.PI/2,oe.position.y=.31,X.add(oe);const Ze=A(.6,512,96);return Ze.set(k,"#f0b27a","600 46px ui-monospace, DejaVu Sans Mono, Menlo, monospace"),Ze.position.y=3.4,X.add(Ze),_t.add(X),X}{const N=Pt(-14,-9,"01 · SEED"),$=new je(new Nn(2,2.6,.1),Qt);$.position.y=1.65,N.add($);for(let X=0;X<7;X++)for(let _e=0;_e<=X;_e++){const oe=new je(new sr(.045,12,8),Zt);oe.position.set((_e-X/2)*.24,2.6-X*.24,.08),N.add(oe)}const k=new je(new sr(.08,16,12),K(16762774));k.position.set(.12,.75,.1),N.add(k)}{const N=Pt(-9.5,-11,"02 · ENTROPY"),$=new je(new Zn(.28,.32,.8,32),new Yi({color:16765613,transparent:!0,opacity:.5,roughness:.1}));$.position.set(-.7,.7,0),N.add($);const k=[];let X=7;const _e=()=>(X=X*16807%2147483647)/2147483647;for(let Ze=0;Ze<500;Ze++){const Ae=Math.pow(_e(),.6)*1.1,ct=_e()*6.28,mn=_e()*3.14;k.push(.3+Ae*Math.sin(mn)*Math.cos(ct),1.6+Ae*Math.cos(mn)*.8,Ae*Math.sin(mn)*Math.sin(ct))}const oe=new Dn;oe.setAttribute("position",new Xt(k,3)),N.add(new DS(oe,new t_({color:16757370,size:.05,transparent:!0,opacity:.85,toneMapped:!1})))}{const N=Pt(-5,-12.5,"03 · BEAM SPLITTER"),$=new je(new Nn(.7,.7,.7),new Yi({color:12571903,transparent:!0,opacity:.35,roughness:.05,clearcoat:1}));$.position.y=1,$.rotation.y=Math.PI/4,N.add($);const k=(X,_e,oe,Ze)=>{const Ae=new je(new Zn(.03,.03,X,8),K(16752736));Ae.rotation.z=Math.PI/2;const ct=new Wn;ct.add(Ae),ct.position.set(_e,1,oe),ct.rotation.y=Ze,N.add(ct)};k(1.2,-.95,0,0),k(1.1,.9,0,0),k(1.1,0,-.9,Math.PI/2);for(const[X,_e]of[[1.5,0],[0,-1.45]]){const oe=new je(new Nn(.2,.5,.2),Qt);oe.position.set(X,1,_e),N.add(oe)}}{const N=Pt(5,-12.5,"04 · PEEK OR NOT"),$=new je(new Nn(2.2,1.6,.1),Qt);$.position.set(0,1.3,.4),N.add($);for(const _e of[-.25,.25]){const oe=new je(new Di(.08,.9),K(16762774));oe.position.set(_e,1.3,.46),N.add(oe)}const k=_(256,64);for(let _e=0;_e<256;_e++){const oe=Math.pow(Math.cos((_e-128)/9),2)*Math.exp(-Math.pow((_e-128)/80,2));k.g.fillStyle=`rgba(255,170,100,${oe})`,k.g.fillRect(_e,0,1,64)}k.tx.needsUpdate=!0;const X=new je(new Di(2.2,1.4),new Ni({map:k.tx,transparent:!0,toneMapped:!1}));X.position.set(0,1.3,-.6),N.add(X)}{const N=Pt(9.5,-11,"05 · LOOKS RANDOM?");for(const[$,k]of[[-.45,1.3],[.05,1.32]]){const X=new je(new Nn(.4,k,.4),K($<0?8037119:Ju));X.position.set($,.3+k/2,0),N.add(X)}for(let $=0;$<4;$++){const k=new je(new Nn(.3,.3,.05),K($===1||$===2?16752736:2238515));k.position.set(.75+$%2*.34,1.1+Math.floor($/2)*.34,0),N.add(k)}}const Lt=Pt(14,-9,"06 · YOUR NUMBER");for(let N=0;N<3;N++){const $=new je(new sr(.25,24,16),K(N===1?8037119:Ju));$.position.set((N-1)*.6,1,0),Lt.add($)}const ze=(N,$,k)=>new V(N,$,k),Fe=[[0,4,ze(.6,2.4,9.6),ze(0,2.1,8.6),ze(0,.6,.6),ze(0,.6,.6)],[4,5.2,ze(0,2.1,8.6),ze(.6,2.4,9.6),ze(0,.6,.6),ze(0,.6,.6)],[5.2,18,ze(-2,4,12),ze(0,3,9),ze(0,.4,0),ze(0,.5,0)],[18,25,ze(-30,2.4,6.6),ze(-27.4,2.3,6.2),ze(-28.6,1.4,0),ze(-27.6,1.7,0)],[25,45,ze(-11.2,2.6,6.4),ze(-15.6,2.2,5.4),ze(-14,1.3,0),ze(-14,1.3,0)],[45,60,ze(-28.4,2.3,7.8),ze(-27.6,2.2,7.1),ze(-28,2.2,0),ze(-28,2.2,0)],[60,88,ze(0,2.6,9),ze(0,2.4,8.2),ze(0,.7,-1.8),ze(0,.7,-1.8)],[88,110,ze(6,3.4,5.2),ze(4.2,2.6,6.8),ze(0,.7,-.6),ze(0,.7,-.4)],[110,126,ze(0,2,9.2),ze(0,1.8,8.4),ze(0,.65,.6),ze(0,.65,.6)],[126,142,ze(0,2.3,9.4),ze(0,2.1,8.8),ze(0,1.2,.6),ze(0,1.2,.6)],[142,162,ze(0,2.3,9.4),ze(-.5,2.1,9),ze(0,1,.6),ze(0,1,.6)],[162,176,ze(-.6,3,12.4),ze(-.6,2.7,11.6),ze(-.6,1.2,.3),ze(-.6,1.2,.3)],[176,187,ze(0,2,8.6),ze(0,6.2,15),ze(0,.8,.6),ze(0,1,-7)],[187,193.2,ze(0,6.2,15),ze(0,6.4,15.5),ze(0,1,-7),ze(0,1,-7)],[193.2,Wo,ze(0,6.4,15.5),ks.pos,ze(0,1,-7),ks.target],[Wo,1e9,ks.pos,ks.pos,ks.target,ks.target]],zt=new V,it=new V;function ut(N){const $=Fe.find(_e=>N>=_e[0]&&N<_e[1])||Fe[Fe.length-1],k=$[1]>1e8?0:zs((N-$[0])/($[1]-$[0])),X=$[0]===176?k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2:k;return zt.lerpVectors($[2],$[3],X),it.lerpVectors($[4],$[5],X),{pos:zt,target:it}}function F(N){const $=Fe.findIndex(k=>N>=k[0]&&N<k[1]);return $<0?Fe.length-1:$}function b(N){ut(N),r==="director"&&(h.position.copy(zt),h.lookAt(it)),h.updateMatrixWorld()}function le(N,$,k){return $.map((X,_e)=>{const oe=k(_e);return{cloud:N<oe?1:0,bit:N<oe?-1:X,ring:N>=oe?(N-oe)/.55:-1}})}function Pe(N){const $={n:0,nf:0,spacing:1.15,xoff:0,z:.6,scale:1,q:[],show:!1,places:0},k=X=>{$.q=X};if(N<5.2){let X=N;N>=4&&(X=Math.max(0,4-(N-4)*4.2)),$.show=!0,$.n=$.nf=7,k(le(X,En(ir),E_)),N>=4&&$.q.forEach(_e=>_e.ring=-1),$.fade=1-jt(N,4.9,5.2)}else if(N>=60&&N<88){$.show=!0,$.z=-1.8;let X,_e;if(N<71)X=1,_e=1,$.popT=[60.6];else if(N<77)X=1,_e=1,$.unpop=jt(N,71,71.35);else{const oe=Math.min(5,Math.floor((N-77)/1.2));X=2+oe,_e=X-1+jt(N,77+1.2*oe,77+1.2*oe+.35)}$.n=X,$.nf=_e,$.appear=oe=>oe===0?N<71?jt(N,60.6,60.95):N<77?1-$.unpop:jt(N,77-.35,77):jt(N,77+1.2*(oe-1),77+1.2*(oe-1)+.35),k([...Array(7)].map(()=>({cloud:0,bit:0,ring:-1,ground:!0})))}else N>=88&&N<110?($.show=!0,$.n=$.nf=7,$.zf=X=>Fa(-1.8,.6,zs((N-za(X))/1.2)),k([...Array(7)].map((X,_e)=>{const oe=jt(N,za(_e)+.45,za(_e)+.8);return{cloud:oe,bit:0,ring:-1,ground:oe<.5}}))):N>=110&&N<126?($.show=!0,$.n=$.nf=7,k(le(N,En(ir),w_))):N>=126&&N<142?($.show=!0,$.n=$.nf=7,k(le(N,En(ir),()=>0)),$.q.forEach(X=>X.ring=-1),$.places=1):N>=142&&N<162?($.show=!0,$.n=$.nf=7,N<153?(k(le(N,En(Ba),cc)),N<143.2&&$.q.forEach((X,_e)=>{X.cloud=jt(N,142.4,143.2),X.bit=X.cloud<.5?En(ir)[_e]:-1}),N>jo&&($.reject=jt(N,jo,jo+.3)*(1-jt(N,152.6,153)))):(k(le(N,En(cs),fc)),N<153.8&&$.q.forEach((X,_e)=>{X.cloud=jt(N,153,153.8),X.bit=X.cloud<.5?En(Ba)[_e]:-1}))):N>=162&&N<176?($.show=!0,$.n=$.nf=7,$.spacing=.95,$.scale=.8,$.xoff=1.8,N<168.2?(k(le(N,En($o),jd)),N<163.4&&$.q.forEach((X,_e)=>{X.cloud=jt(N,162.6,163.4),X.bit=X.cloud<.5?En(cs)[_e]:-1})):(k(le(N,En(Hs),Kd)),N<169&&$.q.forEach((X,_e)=>{X.cloud=jt(N,168.2,169),X.bit=X.cloud<.5?En($o)[_e]:-1}))):N>=176&&($.show=!0,$.n=$.nf=7,k(le(N,En(Hs),()=>0)),$.q.forEach(X=>X.ring=-1));return $}function Ee(N,$){const k=$||Pe(N);return M.pads.forEach(X=>X.visible=!1),j.forEach((X,_e)=>{var ys,Br;const oe=k.q[_e];let Ae=k.show&&_e<k.n&&oe?k.appear?k.appear(_e):1:0;if(k.fade!==void 0&&(Ae*=k.fade),X.g.visible=Ae>.001,re[_e].visible=X.g.visible,!X.g.visible)return;const ct=M.pads[_e],mn=k.xoff+(_e-(k.nf-1)/2)*k.spacing,Ei=k.zf?k.zf(_e):k.z,Or=.04*Math.sin(N*1.3+_e*.9);X.g.position.set(mn,.62*k.scale+Or,Ei);const Fr=k.scale*(Ae<1?(.2+.8*Ae)*(1+.15*Math.sin(Ae*Math.PI)):1);X.g.scale.setScalar(Fr),X.g.quaternion.copy(h.quaternion),ct.visible=!0,ct.position.x=mn,ct.position.z=Ei,ct.scale.setScalar(Math.max(.01,Fr)),re[_e].position.set(mn,.33,Ei),re[_e].material.opacity=.5*Ae,re[_e].scale.setScalar(Fr*1.4);const qn=X.core.material.uniforms;qn.uT.value=a,qn.uCloud.value=oe.cloud,qn.uCol.value.copy(oe.bit===1?Y:L);let ei=1;if(oe.ring>=0&&oe.ring<1&&(ei=1+1.6*(1-oe.ring)),k.reject&&(ei*=1-.55*k.reject),qn.uGlow.value=ei*Ae,X.rimM.material.uniforms.uO.value=Ae,X.shell.material.opacity=.16*Ae,oe.ring>=0&&oe.ring<1){const bn=oe.ring;X.ring.scale.setScalar(Fa(1.8,.95,zs(bn))),X.ring.material.opacity=(1-bn)*.7,X.flash.material.opacity=(1-bn)*.55,X.flash.scale.setScalar(1+1.6*(1-bn))}else X.ring.material.opacity=0,X.flash.material.opacity=0;const kr=oe.cloud>.5?"?":String(oe.bit===-1?0:oe.bit);if(X.label.set(kr,oe.cloud>.5?"#9aa4b2":oe.bit===1?"#ffb27a":"#a9c1ff"),X.label.material.opacity=Ae*(k.reject?1-.5*k.reject:1),k.places==="live"){const bn=k.n-1-_e,hr=2**bn;X.place.set(String(hr),(ys=k.placeHot)!=null&&ys[_e]?"#ffb27a":"#e6e9ef","700 72px ui-monospace, DejaVu Sans Mono, Menlo, monospace"),X.place.material.opacity=(k.placeOpacity??1)*((Br=k.placeDim)!=null&&Br[_e]?.35:1),X.place.visible=!0}else if(k.places){const bn=6-_e,hr=1<<bn,Ss=jt(N,$d(bn),$d(bn)+.25),$i=En(ir)[_e]===1,js=[0,4,5].indexOf(_e),Jt=$i&&js>=0&&N>=rr[js];X.place.set(String(hr),Jt?"#ffb27a":Ss>.5?"#e6e9ef":"#5b6476","700 72px ui-monospace, DejaVu Sans Mono, Menlo, monospace"),X.place.material.opacity=jt(N,126.5,127.2)*($i||N<rr[0]?1:.35),X.place.visible=!0}else X.place.visible=!1}),k}const we={};["eyebrow","tag","info","slider","big","sum","btn","rew","card","sub","title","hint"].forEach(N=>we[N]=t.querySelector(`[data-ov=${N}]`));const Le=(N,$)=>{N._h!==$&&(N.innerHTML=$,N._h=$)},ve=(N,$)=>{N.style.opacity=$.toFixed(3)};function Me(N){ve(we.eyebrow,N>18&&N<186.5?1:0),N>=193.2&&ve(we.tag,1-jt(N,193.2,Wo)),ve(we.title,Math.max(_i(N,5.5,11.6,.6),s.burnSubs?_i(N,193,Mv+1,.8):0)),Le(we.title,N<100?"<b>Before the Bit</b><i>CHECKPOINT 06 · A NUMBER NOBODY DECIDED</i>":"<b>Before the Bit</b><i>YOUR NUMBER · MADE BY NOBODY</i>");let $="SIMULATION · EXAMPLE RUN";N>=18&&N<25?$="SIMULATION · PRNG":N>=45&&N<60?$="QUOTE · 1951":N>=25&&N<45?$="SIMULATION · PRNG":N>=60&&N<110?$="SIMULATION":N>=142&&N<162&&($="SIMULATION · EXAMPLE RUN · RANGE 1–100"),Le(we.tag,$);const k=s.burnSubs&&Hb.find(Ae=>N>=Ae[0]&&N<Ae[1]);if(k){const Ae=k[2].startsWith(Tc)?`<i>Friend: ${k[2].slice(Tc.length)}</i>`:k[2].replace(/\n/g,"<br>");Le(we.sub,Ae),ve(we.sub,Math.min(1,(N-k[0])/.12,(k[1]-N)/.12))}else ve(we.sub,0);if(N<5.2){const Ae=N<4?N:Math.max(0,4-(N-4)*4.2);Le(we.big,`<small>EXAMPLE RUN</small><b>${br(ir)}</b>`),ve(we.big,jt(Ae,3.25,3.55))}else ve(we.big,0);ve(we.rew,N>=4&&N<5.2?(.6+.4*Math.sin(N*30))*_i(N,4,5.2,.1):0);let X=null,_e=0;if(N>=25&&N<45?(X="<b>Seed: 2026</b><small>PRNG · PCG32 · a recipe for numbers<br>same seed <em>→</em> same number, every time</small>",_e=_i(N,25.4,45)):N>=92&&N<110?(X="<b>Hadamard gate</b><small>a definite <em>0</em> goes in<br>an even mix of <em>0</em> and <em>1</em> comes out<br>(no hidden answer inside)</small>",_e=_i(N,92,110)):N>=119.4&&N<126?(X="<b>Measurement</b><small>each qubit gives one 0 or one 1<br>the odds: <em>50% / 50%</em><br>(this video: a simulated example)</small>",_e=_i(N,119.4,126)):N>=142&&N<162&&(X="<b>Range: 1 to 100</b><small>7 qubits give 0 to 127<br>keep 0–99, then add 1 <em>→</em> 1–100<br>anything else: throw it away,<br>measure again</small>",_e=_i(N,142.4,162)),X&&Le(we.info,X),ve(we.info,_e),N>=60&&N<88){let Ae=1;N>=71&&N<77?Ae=0:N>=77&&(Ae=2+Math.min(5,Math.floor((N-77)/1.2)));const ct=Ae/12;we.slider.querySelector(".fill").style.width=ct*100+"%",we.slider.querySelector(".knob").style.left=ct*100+"%",Le(we.slider.querySelector(".val"),`${Ae} qubit${Ae===1?"":"s"}`),Le(we.slider.querySelector(".out"),Ae===0?"possible answers: <em>1</em> (always 0)<br>randomness: <em>0 bits</em>":`possible answers: 2<sup>${Ae}</sup> = <em>${2**Ae}</em><br>randomness: <em>${Ae} bit${Ae===1?"":"s"}</em>`),ve(we.slider,_i(N,60.4,88))}else ve(we.slider,0);if(N>=110.4&&N<114.2){ve(we.btn,_i(N,110.4,114.2,.3));const Ae=N>=Yd&&N<Yd+.25;we.btn.style.transform=`translateX(-50%) scale(${Ae?.93:1})`,we.btn.style.boxShadow=Ae?"0 0 60px rgba(255,190,130,.95)":"0 0 30px rgba(240,136,62,.6)"}else ve(we.btn,0);let oe=null,Ze=0;N>=rr[0]&&N<142?(oe=["64","4","2"].slice(0,N>=rr[2]?3:N>=rr[1]?2:1).join(" + ")+(N>=rr[3]?` = <span>${br(ir)}</span>`:""),Ze=_i(N,rr[0],142)):N>=cc(6)+.2&&N<153?(oe=`${Ba} → <span>${br(Ba)}</span>`+(N>=jo?' <b style="color:#ff6b6b">✗ outside 1–100</b>':""),Ze=_i(N,cc(6)+.2,153,.3)):N>=fc(6)+.2&&N<162&&(oe=`${cs} → ${br(cs)}`+(N>=T_?` <b style="color:#7ee2a8">✓</b> → ${br(cs)} + 1 = <span>${br(cs)+1}</span>`:""),Ze=_i(N,fc(6)+.2,162,.3)),oe&&Le(we.sum,oe),ve(we.sum,Ze),N>=Ko?(Le(we.card.querySelector(".n"),String(br(Hs))),Le(we.card.querySelector(".bits"),Hs),Le(we.card.querySelector(".m"),"7 qubits · 128 possible answers · 7 bits of randomness<br>EXAMPLE RUN · SIMULATION (in the app: your own run)"),ve(we.card,_i(N,Ko,193.2,.6)),we.card.style.transform=`translate(-50%,-50%) scale(${Fa(.92,1,jt(N,Ko,Ko+.6))})`):ve(we.card,0),ve(we.hint,0)}const Ne=A(.9,512,160);Ne.position.set(1.8,2.3,.6),u.add(Ne);const z=A(.3,512,96);z.set("QUBITS · no seed","#9aa4b2","500 48px ui-monospace, DejaVu Sans Mono, Menlo, monospace"),z.position.set(1.8,3,.6),u.add(z);const Se=A(2.6,256,256);Se.set("✗","#ff6b6b","700 220px Inter, system-ui, sans-serif"),Se.position.set(0,.7,1.2),u.add(Se);let ye=null;function Be(N,$=N){a=$,b(N);const k=ye&&N>=Wo?ye($):null,X=Ee(N,k&&k.qubits);for(let Ae=0;Ae<12;Ae++)M.pulse(Ae,-1);if(k&&k.pulses)k.pulses.forEach((Ae,ct)=>M.pulse(ct,Ae));else if(N>=88&&N<110)for(let Ae=0;Ae<7;Ae++)M.pulse(Math.round(Ae*11/6),(N-(za(Ae)-.7))/1.2);M.group.visible=N<5.2||N>=60,ue.visible=N>=88&&N<110,O.material.opacity=.18*jt(N,88.3,89.2),ne.opacity=.9*jt(N,88.3,89.2),Z.material.opacity=jt(N,88.6,89.4),Q.material.opacity=jt(N,92,92.6),O.material.emissiveIntensity=.15+.6*Math.max(0,...[...Array(7)].map((Ae,ct)=>Math.max(0,1-Math.abs(N-za(ct)-.6)/.3))),G.visible=N>=25&&N<45||N>=162&&N<176||!!(k&&k.prng),k&&k.prng?G.position.set(-7.4,0,.6):N<100?G.position.set(-14,0,0):G.position.set(-5.6,0,.3);const _e=N<100?Ev.slice(0,3):Ev.slice(3),oe=_e.filter(Ae=>N>=Ae).pop(),Ze=_e.some(Ae=>N>=Ae-.8&&N<Ae);if(ae.rotation.z=_e.reduce((Ae,ct)=>Ae+Math.max(0,Math.min(N,ct)-(ct-.8)),0)*9,k&&k.prng?(ge(k.prng.value,k.prng.flash||0,!!k.prng.running,k.prng.seed),ae.rotation.z=k.prng.spin||0):ge(oe!==void 0?hs:null,oe!==void 0?Math.max(0,1-(N-oe)/.5):0,Ze),Ie.material.opacity=1,vt(N),Ct(N),_t.visible=N>=176,_t.children.forEach((Ae,ct)=>{Ae.scale.setScalar(jt(N,178+ct*.7,179+ct*.7))}),Ne.visible=z.visible=N>=162&&N<176,Ne.visible){const Ae=N>=jd(6)&&N<168.2,ct=N>=Kd(6);Ne.set(ct?String(br(Hs)):Ae?String(br($o)):"?",Ae||ct?"#ffffff":"#5b6476","700 130px Inter, system-ui, sans-serif"),z.material.opacity=1}Se.visible=!!X.reject,X.reject&&(Se.material.opacity=X.reject),k&&(Ne.visible=z.visible=Se.visible=!1,_t.visible=!0),Me(N),w.render()}function Ue(N,$){var k;l.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),l.setSize(N,$,!1),(k=w.setPixelRatio)==null||k.call(w,l.getPixelRatio()),w.setSize(N,$),h.aspect=N/$,h.updateProjectionMatrix()}function He(){l.dispose(),u.traverse(N=>{var k,X;(X=(k=N.geometry)==null?void 0:k.dispose)==null||X.call(k);const $=N.material;(Array.isArray($)?$:$?[$]:[]).forEach(_e=>{var oe,Ze,Ae;(Ze=(oe=_e.map)==null?void 0:oe.dispose)==null||Ze.call(oe),(Ae=_e.dispose)==null||Ae.call(_e)})})}return Be(100),Be(0),{renderAt:Be,resize:Ue,dispose:He,directorPose:ut,shotIndex:F,setCameraMode(N){r=N},setLive(N){ye=N},quantumComputer:M,NQ:H,camera:h,scene:u,renderer:l,qubits:j,gate:ue,machine:G,stations:_t,meta:{end:Mv,prng:hs,runs:{A:ir,R1:Ba,R2:cs,Q2:$o,Q3:Hs},home:ks,handoffEnd:Wo}}}const Wb=[[0,7,1],[15,17.9,1],[28.9,36.9,1],[57.1,60,1],[60,63.4,1],[76.5,84,1.4],[84,88,1],[88,91.6,1],[91.6,98.4,1.3],[98.4,104.4,1],[110.3,120,1],[122.9,126,1],[128.8,132.3,1],[135.9,142,1],[162.2,176,1],[176,179.6,1.4],[182.7,187,1.4],[187,193.2,1],[193.2,196,1]],Xb=[{a:.4,b:3.6,text:"In a minute, you're going to make a number"},{a:3.6,b:6.8,text:`that nobody in the universe
could have predicted.`},{a:7,b:9.8,text:"...we need to go back to the seed."},{a:10,b:13.6,text:"Watch. Seed 2026. It says... 4."},{a:13.8,b:17.8,text:"Same seed again... 4. Again... 4."},{a:18,b:20.6,text:"But what if there was no recipe at all?"},{a:21.2,b:24.2,text:"Pick how many qubits you want."},{a:24.271,b:26.843,text:`Now slide it up to seven. Every qubit
you add doubles the possible answers.`},{a:26.843,b:29.271,text:"Two, four, eight..."},{a:29.557,b:33.157,text:`Seven qubits:
one hundred and twenty-eight.`},{a:33.957,b:37.157,text:"Each qubit starts as a definite zero."},{a:37.311,b:39.311,text:"Then it goes through a Hadamard gate,"},{a:39.311,b:41.926,text:`which does to the qubit what
the beam splitter did to the photon.`},{a:42.388,b:45.388,text:"Now it isn't zero. It isn't one."},{a:45.388,b:48.388,text:"And it isn't secretly one of them."},{a:48.688,b:50.888,text:"Press Measure."},{a:52.488,b:55.288,text:"This is the moment the answer is made."},{a:55.288,b:57.888,text:"Right now. One qubit at a time."},{a:58.188,b:60.988,text:`The laws of physics only gave the odds.
Fifty-fifty.`},{a:61.188,b:64.588,text:`Each place is worth double
the one to its right.`},{a:64.788,b:67.788,text:"Add up the places that came out as 1..."},{a:67.788,b:70.588,text:"...and that's your number."},{a:70.988,b:73.188,text:"Run them both again."},{a:73.388,b:76.188,text:"The seed gives 4. Again, 4."},{a:78.188,b:80.988,text:"The qubits give something new."},{a:81.188,b:84.388,text:`There's no seed to find...
because there is no seed.`},{a:84.874,b:87.159,text:`The ball on the Galton board
knew where it would land.`},{a:87.231,b:90.088,text:`This number didn't exist
until you pressed that button.`},{a:90.631,b:93.231,text:"It's yours."},{a:93.231,b:95.831,text:"Take it home."}],b_={segments:Wb,subs:Xb},qb=b_.segments.map(([s,e,t])=>({a:s,b:e,s:t,d:(e-s)/t}));let hc=0;const Zh=qb.map(s=>{const e=hc;return hc+=s.d,{...s,n0:e,n1:hc}}),Ar=hc,Yb=b_.subs;function Qh(s){for(const t of Zh)if(s<t.n1)return t.a+(Math.max(s,t.n0)-t.n0)*t.s;return Zh[Zh.length-1].b+(s-Ar)}function $b(s){return Yb.find(e=>s>=e.a&&s<e.b)}const jb=`<div data-ov="eyebrow" class="ov">CHECKPOINT 06 · A NUMBER NOBODY DECIDED</div>
<div data-ov="tag" class="ov">SIMULATION · EXAMPLE RUN</div>
<div data-ov="hint" class="ov"></div>
<div data-ov="info" class="ov"></div>
<div data-ov="slider" class="ov"><div class="lab">HOW MANY QUBITS?</div><div class="track"><div class="fill"></div><div class="knob"></div></div><div class="val"></div><div class="out"></div></div>
<div data-ov="big" class="ov"><small></small><b></b></div>
<div data-ov="sum" class="ov"></div>
<div data-ov="btn" class="ov">MEASURE</div>
<div data-ov="rew" class="ov">◀◀</div>
<div data-ov="card" class="ov"><div class="e">YOUR QUANTUM RANDOM NUMBER</div><div class="n"></div><div class="bits"></div><div class="m"></div></div>
<div data-ov="sub" class="ov"></div>
<div data-ov="title" class="ov"><b>Before the Bit</b><i>CHECKPOINT 06 · A NUMBER NOBODY DECIDED</i></div>`,Kb=""+new URL("cp6-cutscene-BSRwtM6w.mp3",import.meta.url).href,wv=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`;function Zb({onHandoff:s,voice:e=[],live:t=!1}){const r=st.useRef(null),a=st.useRef(null),l=st.useRef(null),u=st.useRef(null),f=st.useRef([]),h=st.useRef({t:0,playing:!1,free:!1,blend:-1,last:0,dragging:!1,lastTouch:0,freeShot:-1,handed:!1,stage:null,controls:null,from:{p:new V,q:new V}}),[p,v]=st.useState(0),[x,g]=st.useState(!1),[y,M]=st.useState(!1),[w,S]=st.useState(!1),[_,A]=st.useState(!0),[P,C]=st.useState(!1),[U,D]=st.useState(!1);function E(){const O=h.current,ne=O.stage.camera;O.from.p.copy(ne.position),O.from.q.copy(O.controls.target),O.free=!1,O.blend=0,O.dragging=!1,S(!1)}st.useEffect(()=>{const O=a.current,ne=r.current,fe=l.current;fe.innerHTML=jb;const Z=Vb({canvas:O,overlayRoot:fe}),Q=new ob(Z.camera,O);Q.enableDamping=!0,Q.dampingFactor=.08,Q.minDistance=2,Q.maxDistance=40,Q.maxPolarAngle=Math.PI*.495,Q.enabled=!0,Q.addEventListener("end",()=>{const ie=h.current;ie.dragging=!1,ie.lastTouch=performance.now()}),Q.addEventListener("start",()=>{const ie=h.current;if(ie.dragging=!0,ie.lastTouch=performance.now(),ie.freeShot=Z.shotIndex(Qh(ie.t)),!ie.free){const ge=Z.directorPose(Qh(ie.t));Q.target.copy(ge.target),ie.free=!0,ie.blend=-1,Z.setCameraMode("manual"),S(!0)}}),h.current.stage=Z,h.current.controls=Q;const G=()=>{const ie=ne.clientWidth,ge=ne.clientHeight;Z.resize(ie,ge);const be=Math.min(ie/1280,ge/720);fe.style.transform=`translate(${(ie-1280*be)/2}px, ${(ge-720*be)/2}px) scale(${be})`},te=new ResizeObserver(G);te.observe(ne),G();let I=0,ae=0;const Ie=ie=>{const ge=h.current,be=ge.last?Math.min(.1,(ie-ge.last)/1e3):0;ge.last=ie;const Oe=u.current;ge.playing&&(Oe&&!Oe.paused&&!Oe.ended&&Oe.readyState>=2?ge.t=Oe.currentTime:ge.t+=be,ge.t>=Ar&&(ge.t=Ar,ge.playing=!1,g(!1)));const ee=Qh(ge.t);if(ge.blend>=0){ge.blend=Math.min(1,ge.blend+be/.9);const Te=ge.blend<.5?2*ge.blend*ge.blend:1-Math.pow(-2*ge.blend+2,2)/2,Ye=Z.directorPose(ee);Z.camera.position.lerpVectors(ge.from.p,Ye.pos,Te),Z.camera.lookAt(new V().lerpVectors(ge.from.q,Ye.target,Te)),ge.blend>=1&&(ge.blend=-1,Z.setCameraMode("director"))}else ge.free&&(Q.update(),ge.playing&&!ge.handed&&!ge.dragging&&ie-ge.lastTouch>2500&&Z.shotIndex(ee)!==ge.freeShot&&E());Z.renderAt(ee,ie/1e3),!ge.handed&&ge.t>=Ar&&(ge.handed=!0,D(!0),ge.free||(Q.target.copy(Z.meta.home.target),Z.setCameraMode("manual"),ge.free=!0,ge.blend=-1),s==null||s({stage:Z,controls:Q,stageTime:ee})),++ae%6===0&&v(ge.t),I=requestAnimationFrame(Ie)};return I=requestAnimationFrame(Ie),()=>{cancelAnimationFrame(I),te.disconnect(),Q.dispose(),Z.dispose()}},[]);const L=st.useCallback(()=>{const O=h.current;e.forEach((ne,fe)=>{const Z=f.current[fe];if(!Z)return;const Q=O.t-ne.start,G=isFinite(Z.duration)?Z.duration:0;O.playing&&Q>=0&&(G===0||Q<G)?(Math.abs(Z.currentTime-Q)>.15&&(Z.currentTime=Q),Z.paused&&Z.play().catch(()=>{})):Z.paused||Z.pause()})},[e]);st.useEffect(()=>{const O=setInterval(L,100);return()=>clearInterval(O)},[L]);const Y=()=>{const O=h.current,ne=u.current;O.t>=Ar&&j(0),O.playing=!0,g(!0),M(!0),ne&&(ne.currentTime=Math.min(O.t,ne.duration||O.t),ne.play().catch(()=>{}))},H=()=>{var O;h.current.playing=!1,g(!1),(O=u.current)==null||O.pause(),f.current.forEach(ne=>ne==null?void 0:ne.pause())},j=O=>{const ne=h.current;ne.t=O,v(O),ne.t<Ar&&(ne.handed=!1,D(!1));const fe=u.current;fe&&isFinite(fe.duration)&&(O<fe.duration?(fe.currentTime=O,ne.playing&&fe.paused&&fe.play().catch(()=>{})):fe.pause())},re=()=>E();st.useEffect(()=>{yy()&&Y()},[]),xy(!t&&!U,()=>{var ne;H(),M(!0);const O=h.current;O.free=!1,O.blend=-1,(ne=O.stage)==null||ne.setCameraMode("director"),S(!1),j(Ar)});const ue=$b(p);return se.jsxs("div",{ref:r,className:"cp6-root",onKeyDown:O=>{O.key===" "&&(O.preventDefault(),x?H():Y())},tabIndex:0,children:[se.jsx("canvas",{ref:a,"aria-label":"Checkpoint 6 cutscene. Drag to rotate, scroll or pinch to zoom, right-drag or two fingers to pan."}),se.jsx("div",{ref:l,className:"cp6-ov"}),_&&!t&&ue&&se.jsx("div",{className:`cp6-sub${ue.text.startsWith("FRIEND: ")?" friend":""}`,children:ue.text.startsWith("FRIEND: ")?"Friend: "+ue.text.slice(8):ue.text}),w&&!U&&se.jsx("button",{className:"cp6-director",onClick:re,children:"Back to director view"}),!w&&!t&&y&&p<6&&se.jsx("div",{className:"cp6-hint",children:"Drag to look around · scroll or pinch to zoom · the camera rejoins the story at the next shot"}),!y&&se.jsxs("button",{className:"cp6-play",onClick:Y,"aria-label":"Play",children:[se.jsx("span",{children:"▶"}),"Play checkpoint 6"]}),!t&&se.jsxs("div",{className:`cp6-bar${x?"":" show"}`,children:[se.jsx("button",{onClick:x?H:Y,"aria-label":x?"Pause":"Play",children:x?"❚❚":"▶"}),se.jsx("input",{type:"range",min:0,max:Ar,step:.01,value:p,onChange:O=>j(+O.target.value),"aria-label":"Timeline"}),se.jsxs("span",{children:[wv(p)," / ",wv(Ar)]}),se.jsx("button",{"aria-pressed":_,onClick:()=>A(O=>!O),title:"Subtitles",children:"CC"}),se.jsx("button",{"aria-pressed":P,onClick:()=>{C(O=>{const ne=!O;return u.current&&(u.current.muted=ne),f.current.forEach(fe=>fe&&(fe.muted=ne)),ne})},title:"Mute",children:P?"Sound off":"Sound on"})]}),se.jsx("audio",{ref:u,src:Kb,preload:"auto"}),e.map((O,ne)=>se.jsx("audio",{ref:fe=>{fe&&(f.current[ne]=fe)},src:O.src,preload:"auto"},O.src))]})}function Qb({title:s,tag:e,side:t="right",className:r="",style:a,children:l,onPointerDown:u,onWheel:f,label:h}){const p=st.useRef(null),[v,x]=st.useState({w:0,h:0});return st.useLayoutEffect(()=>{const g=p.current;if(!g)return;const y=new ResizeObserver(()=>x({w:g.offsetWidth,h:g.offsetHeight}));return y.observe(g),x({w:g.offsetWidth,h:g.offsetHeight}),()=>y.disconnect()},[]),se.jsxs("aside",{ref:p,className:`lf lf-${t} ${r}`,style:a,"aria-label":h,onPointerDown:u,onWheel:f,children:[se.jsx("div",{className:"lf-bg"}),v.w>0&&se.jsx(Jb,{w:v.w,h:v.h,side:t}),se.jsxs("div",{className:"lf-body",children:[se.jsxs("header",{className:"lf-head",children:[se.jsx("div",{className:"lf-title",children:s}),e&&se.jsxs("div",{className:"lf-tag",children:["[ ",e," ]"]})]}),l]})]})}const or=26,ms=16,gs=30,Tv=(s,e,t=0)=>{const r=t*.42;return[[or+r,t],[s-or-r,t],[s-t,or+r],[s-ms-t,e-gs-r],[s-ms-gs-r,e-t],[ms+gs+r,e-t],[ms+t,e-gs-r],[t,or+r]]},bv=s=>"M"+s.map(([e,t])=>`${e.toFixed(1)},${t.toFixed(1)}`).join("L")+"Z";function Jb({w:s,h:e,side:t}){const r=bv(Tv(s,e)),a=bv(Tv(s,e,6)),l=e*.52,u=Array.from({length:13},(p,v)=>v-6),f=t==="right"?-10:s+10,h=t==="right"?-1:1;return se.jsxs("svg",{className:"lf-art",width:s+40,height:e+24,viewBox:`-20 -12 ${s+40} ${e+24}`,"aria-hidden":!0,children:[se.jsx("defs",{children:se.jsxs("linearGradient",{id:"lf-rim",x1:"0",y1:"0",x2:"1",y2:"1",children:[se.jsx("stop",{offset:"0",stopColor:"#fff",stopOpacity:".85"}),se.jsx("stop",{offset:".3",stopColor:"#dce4f0",stopOpacity:".35"}),se.jsx("stop",{offset:".75",stopColor:"#dce4f0",stopOpacity:".18"}),se.jsx("stop",{offset:"1",stopColor:"#fff",stopOpacity:".6"})]})}),se.jsx("path",{d:r,fill:"none",stroke:"url(#lf-rim)",strokeWidth:"1.6"}),se.jsx("path",{d:a,fill:"none",stroke:"rgba(220,228,240,.16)",strokeWidth:"1"}),se.jsx("path",{d:`M${or-4},-6 L${or+40},-6 M${s-or+4},-6 L${s-or-40},-6`,stroke:"rgba(220,228,240,.6)",strokeWidth:"1.4"}),se.jsx("path",{d:`M${s/2-30},-6 L${s/2+30},-6`,stroke:"var(--accent)",strokeWidth:"2",style:{filter:"drop-shadow(0 0 4px var(--accent))"}}),se.jsx("circle",{cx:or+48,cy:-6,r:"1.6",fill:"rgba(220,228,240,.7)"}),se.jsx("circle",{cx:s-or-48,cy:-6,r:"1.6",fill:"rgba(220,228,240,.7)"}),se.jsx("path",{d:`M${ms+gs-6},${e+6} L${ms+4},${e-gs+10} M${s-ms-gs+6},${e+6} L${s-ms-4},${e-gs+10}`,stroke:"rgba(220,228,240,.55)",strokeWidth:"1.4",fill:"none"}),se.jsx("path",{d:`M${s/2-44},${e+5} L${s/2+44},${e+5}`,stroke:"rgba(220,228,240,.4)",strokeWidth:"1"}),e>260&&se.jsxs("g",{stroke:"rgba(220,228,240,.42)",strokeWidth:"1",children:[se.jsx("path",{d:`M${f},${l-92} L${f},${l+92}`,strokeOpacity:".5"}),u.map(p=>se.jsx("path",{d:`M${f},${l+p*14} L${f+h*(p===0?9:p%3===0?6:3.5)},${l+p*14}`},p)),se.jsx("path",{d:`M${f-4},${l-104} L${f+4},${l-112} M${f-4},${l+104} L${f+4},${l+112}`})]})]})}function Jh({title:s,children:e,className:t=""}){return se.jsxs("section",{className:`lf-sec ${t}`,children:[se.jsx("h3",{className:"lf-sec-h",children:s}),e]})}function ec({label:s,value:e,children:t,htmlFor:r}){return se.jsxs("div",{className:"lf-row",children:[se.jsx("label",{className:"lf-row-l",htmlFor:r,children:s}),e!==void 0&&se.jsx("b",{className:"lf-row-v",children:e}),se.jsx("div",{className:"lf-row-c",children:t})]})}function eA(s){const e=(s.value-s.min)/Math.max(1,s.max-s.min)*100;return se.jsx("input",{type:"range",...s,className:`lf-range ${s.className??""}`,style:{...s.style,"--p":`${e}%`}})}function tA({title:s="LOG",children:e,live:t=!0}){return se.jsxs("div",{className:"lf-log","aria-live":t?"polite":void 0,children:[se.jsx("div",{className:"lf-log-h",children:s}),se.jsx("div",{className:"lf-log-b",children:e}),se.jsx("svg",{className:"lf-star",viewBox:"0 0 40 40","aria-hidden":!0,children:se.jsx("path",{d:"M20 0 C22 14 26 18 40 20 C26 22 22 26 20 40 C18 26 14 22 0 20 C14 18 18 14 20 0Z"})})]})}function Zd(s){if(s===0)return{bits:"",value:0};const e=1<<s;let t=new Float64Array(e),r=new Float64Array(e);t[0]=1;const a=Math.SQRT1_2;for(let h=0;h<s;h++){const p=1<<h;for(let v=0;v<e;v++)if(!(v&p)){const x=v|p,g=t[v],y=r[v],M=t[x],w=r[x];t[v]=a*(g+M),r[v]=a*(y+w),t[x]=a*(g-M),r[x]=a*(y-w)}}const l=nA();let u=0,f=e-1;for(let h=0;h<e;h++)if(u+=t[h]*t[h]+r[h]*r[h],l<u){f=h;break}return t=r=new Float64Array(0),{bits:f.toString(2).padStart(s,"0"),value:f}}function nA(){const s=new Uint32Array(2);return crypto.getRandomValues(s),(s[0]*2**21+(s[1]>>>11))/2**53}const iA=1500;function rA(s,e={}){const t=navigator,a=(e.weak?5e-7:t.deviceMemory??4)*1e9*.25,l=g=>16*2**g*2,u=performance.now();Zd(Math.min(s,12));const f=(performance.now()-u)*(e.weak?5e3:1),h=g=>l(g)<=a&&f/2**(s-g)<=iA;let p=s;for(;p>0&&!h(p);)p--;const v=h(s),x=s===0?"0 qubits: only one possible answer (0), so no randomness at all.":v?`This device can simulate ${s} qubit${s===1?"":"s"}: ${(2**s).toLocaleString()} possible answers.`:`This device can't simulate ${s} qubits. Please lower the number. Recommended: ${p} qubit${p===1?"":"s"}.`;return{qubits:s,ok:v,memoryNeeded:l(s),memoryBudget:a,benchmarkMs:+f.toFixed(2),recommended:p,message:x}}const ed={},tc={browser:"Simulation (your browser)",server:"Simulation (Qiskit Aer)",ibm:"Live quantum hardware (IBM)"};function Ap(){return(new URLSearchParams(location.search).get("api")||(ed==null?void 0:ed.VITE_QRNG_API)||"").replace(/\/$/,"")}async function sA(){const s=Ap();if(!s)return{server:!1,ibm:!1};try{const e=new AbortController,t=setTimeout(()=>e.abort(),2e3),r=await fetch(`${s}/api/health`,{signal:e.signal});clearTimeout(t);const a=await r.json();return{server:!!a.ok,ibm:!!a.ibm_available}}catch{return{server:!1,ibm:!1}}}async function aA(s,e){if(e==="browser")return rA(s,{weak:new URLSearchParams(location.search).has("weakdevice")});const r=await(await fetch(`${Ap()}/api/check?qubits=${s}`)).json();return{qubits:s,ok:r.ok,memoryNeeded:r.memory_needed_bytes,memoryBudget:r.memory_available_bytes,benchmarkMs:r.benchmark_ms,recommended:r.recommended_qubits,message:r.message}}async function oA(s,e){const t=new Date().toISOString();if(e==="browser"){if(s.low!=null&&s.high!=null){const v=s.high-s.low+1,x=v>1?Math.ceil(Math.log2(v)):0,g=[];for(let y=0;y<64;y++){const M=Zd(x),w=M.value<v;if(g.push({...M,kept:w}),w)return{value:s.low+M.value,bits:M.bits,qubits:x,attempts:g,low:s.low,high:s.high,source:e,device:"your browser (statevector)",jobIds:[],timestamp:t}}throw new Error("no in-range result")}const h=s.qubits??0,p=Zd(h);return{value:p.value,bits:p.bits,qubits:h,attempts:[{...p,kept:!0}],low:null,high:null,source:e,device:"your browser (statevector)",jobIds:[],timestamp:t}}const r=await fetch(`${Ap()}/api/generate`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...s,source:e==="ibm"?"ibm":"simulator"})}),a=await r.json();if(!r.ok)throw new Error(a.detail||"server error");const l=a.qubits,u=h=>l?h.toString(2).padStart(l,"0"):"",f=[...a.rejected.map(h=>({bits:u(h),value:h,kept:!1})),{bits:a.bits,value:parseInt(a.bits||"0",2),kept:!0}];return{value:a.value,bits:a.bits,qubits:l,attempts:f,low:a.low,high:a.high,source:e,device:a.device,jobIds:a.job_ids,timestamp:a.timestamp}}let lA=null;const uA=()=>lA??(lA=new AudioContext);function Bs(s,e,t=.12,r="sine",a=0){const l=uA(),u=l.currentTime+a,f=l.createOscillator(),h=l.createGain();f.type=r,f.frequency.setValueAtTime(s,u),h.gain.setValueAtTime(0,u),h.gain.linearRampToValueAtTime(t,u+.005),h.gain.exponentialRampToValueAtTime(1e-4,u+e),f.connect(h).connect(l.destination),f.start(u),f.stop(u+e+.05)}const us={muted:!1,ping(s){this.muted||(Bs(s?1320:990,.9,.12),Bs((s?1320:990)*2.76,.15,.03))},shimmer(){this.muted||[1568,1976,2349,2637].forEach((s,e)=>Bs(s,.35,.03,"sine",e*.06))},thud(){this.muted||Bs(80,.35,.25,"sine")},chime(){this.muted||[784,1046.5,1318.5].forEach((s,e)=>Bs(s,1.2,.07,"sine",e*.07))},reject(){this.muted||Bs(138,.4,.1,"square")},click(){this.muted||Bs(1800,.05,.08,"square")}},cA=`"""Before the Bit, checkpoint 06: the quantum random number generator.

This is the exact code the sandbox shows under "View the code".

The idea in one paragraph: every qubit starts as a definite 0. A Hadamard gate
turns it into an even superposition of 0 and 1. Measuring it gives 0 or 1 with
50% odds each, and nothing (no seed, no hidden value) decides which one.
n qubits measured together give n random bits, so 2**n equally likely numbers.

Sources:
  "simulator" - Qiskit Aer on this machine. It reproduces the quantum odds, but the
                randomness itself comes from the simulator's classical RNG, so the
                app must label it "Simulation".
  "ibm"       - a real IBM Quantum computer (needs IBM_QUANTUM_TOKEN on the server).
                Label it "Live quantum hardware".
"""
from __future__ import annotations

import math
import os
import time
from dataclasses import dataclass, asdict, field
from datetime import datetime, timezone

from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

MAX_QUBITS = 12          # the sandbox allows 0..12 qubits
TIME_BUDGET_MS = 2000    # a run must finish within this on the device, or we suggest fewer qubits
MEMORY_FRACTION = 0.25   # use at most a quarter of the free memory for the simulation


# ---------------------------------------------------------------- the circuit
def build_circuit(n: int) -> QuantumCircuit:
    """n qubits, each: start at 0 -> Hadamard -> measure."""
    qc = QuantumCircuit(n, n, name=f"qrng_{n}")
    if n == 0:
        return qc
    qc.h(range(n))                      # every qubit into an even superposition
    qc.measure(range(n), range(n))      # measuring makes each one pick 0 or 1
    return qc


# ---------------------------------------------------------------- device check
@dataclass
class DeviceCheck:
    qubits: int
    ok: bool
    amplitudes: int            # numbers the simulator must track: 2**n
    memory_needed_bytes: int
    memory_available_bytes: int
    benchmark_ms: float
    recommended_qubits: int
    message: str


def _available_memory() -> int:
    forced = os.environ.get("QRNG_MAX_MEMORY_BYTES")   # lets you rehearse the warning on a strong laptop
    if forced:
        return int(forced)
    try:
        import psutil
        return int(psutil.virtual_memory().available)
    except Exception:  # pragma: no cover
        return 1 << 30


def _memory_needed(n: int) -> int:
    # statevector: 2**n complex numbers x 16 bytes, x4 for the simulator's working copies
    return 4 * 16 * (2 ** n)


def _benchmark_ms(n: int) -> float:
    sim = AerSimulator(method="statevector")
    qc = transpile(build_circuit(max(n, 1)), sim)
    t0 = time.perf_counter()
    sim.run(qc, shots=1).result()
    return (time.perf_counter() - t0) * 1000


def check_device(n: int) -> DeviceCheck:
    """Can this machine simulate n qubits? If not, say so and suggest a qubit count it can handle."""
    if not 0 <= n <= MAX_QUBITS:
        raise ValueError(f"qubits must be between 0 and {MAX_QUBITS}")
    avail = _available_memory()
    budget = avail * MEMORY_FRACTION
    bench = _benchmark_ms(n) if _memory_needed(n) <= budget else float("inf")
    forced_slow = float(os.environ.get("QRNG_SLOWDOWN", "1"))   # rehearsal knob: pretend the device is k times slower
    bench *= forced_slow

    def fits(k: int) -> bool:
        est = bench / (2 ** (n - k)) if math.isfinite(bench) else _benchmark_ms(k) * forced_slow
        return _memory_needed(k) <= budget and est <= TIME_BUDGET_MS

    ok = fits(n)
    rec = n
    while rec > 0 and not fits(rec):
        rec -= 1
    if n == 0:
        msg = "0 qubits: there is only one possible answer (0), so there is no randomness at all."
    elif ok:
        msg = f"This device can simulate {n} qubit{'s' if n != 1 else ''}: {2 ** n:,} possible answers."
    else:
        msg = (f"This device can't simulate {n} qubits. Please lower the number. "
               f"Recommended: {rec} qubit{'s' if rec != 1 else ''}.")
    return DeviceCheck(n, ok, 2 ** n, _memory_needed(n), avail,
                       round(bench, 2) if math.isfinite(bench) else -1.0, rec, msg)


# ---------------------------------------------------------------- bit sources
class SimulatorSource:
    label = "Simulation"
    device = "qiskit-aer (statevector)"

    def __init__(self):
        self.sim = AerSimulator(method="statevector")

    def bits(self, n: int) -> tuple[str, str | None]:
        qc = transpile(build_circuit(n), self.sim)
        mem = self.sim.run(qc, shots=1, memory=True).result().get_memory()[0]
        return mem.replace(" ", ""), None


class IBMSource:
    """Real hardware. Asks for a batch of shots per job, because each job can wait in a queue."""
    label = "Live quantum hardware"

    def __init__(self, backend_name: str | None = None, batch: int = 32):
        from qiskit_ibm_runtime import QiskitRuntimeService, SamplerV2
        token = os.environ["IBM_QUANTUM_TOKEN"]          # keep this on the server, never in the browser
        instance = os.environ.get("IBM_QUANTUM_INSTANCE")
        self.service = QiskitRuntimeService(channel="ibm_quantum_platform", token=token, instance=instance)
        self.backend = (self.service.backend(backend_name) if backend_name
                        else self.service.least_busy(operational=True, simulator=False))
        self.device = self.backend.name
        self.Sampler = SamplerV2
        self.batch = batch
        self._queue: list[str] = []
        self._n = None
        self.job_ids: list[str] = []

    def bits(self, n: int) -> tuple[str, str | None]:
        if n != self._n or not self._queue:
            isa = transpile(build_circuit(n), self.backend, optimization_level=1)
            job = self.Sampler(mode=self.backend).run([isa], shots=self.batch)
            self.job_ids.append(job.job_id())
            self._queue = list(job.result()[0].data.c.get_bitstrings())   # shots in the order they were measured
            self._n = n
        return self._queue.pop(0), self.job_ids[-1]


# ---------------------------------------------------------------- the number
@dataclass
class Result:
    value: int
    bits: str                   # as measured; qubit 0 is the rightmost bit (Qiskit's convention)
    qubits: int
    outcomes: int               # 2**qubits
    entropy_bits: int           # = qubits, for ideal fair qubits
    mode: str                   # "bits" or "range"
    low: int | None
    high: int | None
    attempts: int               # range mode: how many measurements until one landed in range
    rejected: list[int] = field(default_factory=list)
    source: str = ""
    device: str = ""
    job_ids: list[str] = field(default_factory=list)
    timestamp: str = ""
    circuit: str = ""

    def to_dict(self):
        return asdict(self)


def generate(qubits: int | None = None, low: int | None = None, high: int | None = None,
             source: SimulatorSource | IBMSource | None = None, max_attempts: int = 64) -> Result:
    """Either pick n qubits (0..12) -> a number from 0 to 2**n - 1,
    or pick a range low..high -> rejection sampling, so every number in the range is equally likely."""
    src = source or SimulatorSource()
    now = datetime.now(timezone.utc).isoformat(timespec="seconds")

    if low is not None or high is not None:
        if low is None or high is None or high < low:
            raise ValueError("range needs low <= high")
        size = high - low + 1
        n = math.ceil(math.log2(size)) if size > 1 else 0
        if n > MAX_QUBITS:
            raise ValueError(f"range too big: it needs {n} qubits, the limit is {MAX_QUBITS}")
        rejected, jobs = [], []
        for attempt in range(1, max_attempts + 1):
            b, job = src.bits(n) if n else ("", None)
            if job and job not in jobs:
                jobs.append(job)
            v = int(b, 2) if b else 0
            if v < size:     # in range: keep it.  Out of range: throw it away and measure again.
                return Result(low + v, b, n, 2 ** n, n, "range", low, high, attempt, rejected,
                              src.label, src.device, jobs, now, str(build_circuit(n).draw("text")))
            rejected.append(v)
        raise RuntimeError("no in-range result after many attempts (this should almost never happen)")

    n = 0 if qubits is None else int(qubits)
    if not 0 <= n <= MAX_QUBITS:
        raise ValueError(f"qubits must be between 0 and {MAX_QUBITS}")
    b, job = src.bits(n) if n else ("", None)
    return Result(int(b, 2) if b else 0, b, n, 2 ** n, n, "bits", None, None, 1, [],
                  src.label, src.device, [job] if job else [], now, str(build_circuit(n).draw("text")))


if __name__ == "__main__":
    import json, sys
    n = int(sys.argv[1]) if len(sys.argv) > 1 else 7
    print(json.dumps(asdict(check_device(n)), indent=1))
    r = generate(n)
    print(r.circuit)
    print(f"bits {r.bits} -> your quantum random number: {r.value}  ({r.source})")
`,fA=`// In-browser quantum simulator for checkpoint 6 (used when the Qiskit server isn't reachable).
// It really simulates the circuit: it tracks all 2^n amplitudes, applies a Hadamard to every qubit,
// then measures by sampling from |amplitude|^2. The dice roll for that sample comes from the browser's
// cryptographic RNG, so the app labels this "Simulation (your browser)", never quantum hardware.

export interface Run { bits: string; value: number }

/** Simulate H on each of n qubits starting from |0...0>, then measure all of them. */
export function simulate(n: number): Run {
  if (n === 0) return { bits: '', value: 0 };
  const N = 1 << n;
  let re = new Float64Array(N), im = new Float64Array(N);
  re[0] = 1;                                     // |00...0>
  const h = Math.SQRT1_2;
  for (let q = 0; q < n; q++) {                  // Hadamard on qubit q
    const bit = 1 << q;
    for (let i = 0; i < N; i++) if (!(i & bit)) {
      const j = i | bit;
      const ar = re[i], ai = im[i], br = re[j], bi = im[j];
      re[i] = h * (ar + br); im[i] = h * (ai + bi);
      re[j] = h * (ar - br); im[j] = h * (ai - bi);
    }
  }
  // measure: pick basis state k with probability |amp_k|^2
  const r = uniform();
  let acc = 0, k = N - 1;
  for (let i = 0; i < N; i++) { acc += re[i] * re[i] + im[i] * im[i]; if (r < acc) { k = i; break; } }
  re = im = new Float64Array(0);
  return { bits: k.toString(2).padStart(n, '0'), value: k };   // qubit 0 = rightmost bit, like Qiskit
}

function uniform(): number {                     // [0,1) with 53 random bits
  const u = new Uint32Array(2); crypto.getRandomValues(u);
  return (u[0] * 2 ** 21 + (u[1] >>> 11)) / 2 ** 53;
}

export interface DeviceCheck { qubits: number; ok: boolean; memoryNeeded: number; memoryBudget: number; benchmarkMs: number; recommended: number; message: string }

const TIME_BUDGET_MS = 1500;
/** Can this device simulate n qubits? Same rule as the server: memory and a timed run. */
export function checkDevice(n: number, opts: { weak?: boolean } = {}): DeviceCheck {
  const nav = navigator as Navigator & { deviceMemory?: number };
  const gb = opts.weak ? 0.0000005 : (nav.deviceMemory ?? 4);          // deviceMemory is capped at 8 by browsers
  const budget = gb * 1e9 * 0.25;
  const need = (k: number) => 2 * 8 * 2 ** k * 2;                        // re + im float64, plus a working copy
  const t0 = performance.now(); simulate(Math.min(n, 12)); const bench = (performance.now() - t0) * (opts.weak ? 5000 : 1);
  const fits = (k: number) => need(k) <= budget && bench / 2 ** (n - k) <= TIME_BUDGET_MS;
  let rec = n; while (rec > 0 && !fits(rec)) rec--;
  const ok = fits(n);
  const message = n === 0 ? '0 qubits: only one possible answer (0), so no randomness at all.'
    : ok ? \`This device can simulate \${n} qubit\${n === 1 ? '' : 's'}: \${(2 ** n).toLocaleString()} possible answers.\`
    : \`This device can't simulate \${n} qubits. Please lower the number. Recommended: \${rec} qubit\${rec === 1 ? '' : 's'}.\`;
  return { qubits: n, ok, memoryNeeded: need(n), memoryBudget: budget, benchmarkMs: +bench.toFixed(2), recommended: rec, message };
}
`,hA=s=>s<=0?0:s>=1?1:s*s*(3-2*s),nc=(s,e,t)=>hA((s-e)/(t-e)),ic=12;function dA(s,e,t,r){const a=new M_(BigInt(s));if(t!=null&&r!=null){const l=r-t+1,u=l>1?Math.ceil(Math.log2(l)):0;for(let f=0;f<64;f++){const h=u?a.next()>>>32-u:0;if(h<l)return t+h}return t}return e?a.next()>>>32-e:0}function pA({handoff:s,onReplay:e}){const{stage:t}=s,[r,a]=st.useState("qubits"),[l,u]=st.useState(7),[f,h]=st.useState(1),[p,v]=st.useState(100),[x,g]=st.useState(["browser"]),[y,M]=st.useState("browser"),[w,S]=st.useState(null),[_,A]=st.useState(!1),[P,C]=st.useState(null),[U,D]=st.useState(!1),[E,L]=st.useState(""),[Y,H]=st.useState(2026),[j,re]=st.useState([]),[ue,O]=st.useState(null),[ne,fe]=st.useState(!0),[Z,Q]=st.useState(!1),G=p-f+1,te=Number.isInteger(f)&&Number.isInteger(p)&&G>=1&&G<=2**ic,I=r==="qubits"?l:te&&G>1?Math.ceil(Math.log2(G)):0,ae=st.useRef({n:7,nPrev:7,nT:-10,bits:t.meta.runs.Q3,anim:null,fired:new Set,hot:!1,prng:{value:null,flash:0,t0:-10,seed:2026}});st.useEffect(()=>{const ee=ae.current;t.setLive(Ye=>{const ke=ee.anim,dt=ke?ke.n:ee.n,yt=ke?dt:ee.nPrev+(ee.n-ee.nPrev)*nc(Ye,ee.nT,ee.nT+.35),vt=Math.min(1.15,9/Math.max(1,Math.max(yt,dt))),Bt=[];let Rt,Kt,Tt,pn=0;if(ke){Rt=Array(12).fill(-1);let _t=ke.starts.findIndex((Pt,Lt)=>Ye>=Pt&&(Lt===ke.starts.length-1||Ye<ke.starts[Lt+1]));_t<0&&(_t=0);const Zt=ke.attempts[_t],Qt=Ye-ke.starts[_t];for(let Pt=0;Pt<dt;Pt++){const Lt=.25+Pt*.04,ze=nc(Qt,Lt,Lt+.3),Fe=ke.prep+Pt*ke.snapDt[_t],zt=Qt>=Fe;Bt.push({cloud:zt?0:ze,bit:zt?+Zt.bits[Pt]:0,ring:zt?(Qt-Fe)/.55:-1});const it=dt>1?Math.round(Pt*11/(dt-1)):6;Rt[it]=Math.max(Rt[it],(Qt-Pt*.04)/.7);const ut=`${_t}:${Pt}`;zt&&!ee.fired.has(ut)&&(ee.fired.add(ut),us.ping(+Zt.bits[Pt])),Qt>=Lt&&!ee.fired.has(`s${_t}`)&&(ee.fired.add(`s${_t}`),us.shimmer())}const K=Qt>=ke.prep+dt*ke.snapDt[_t];K&&!Zt.kept&&!ee.fired.has(`r${_t}`)&&(ee.fired.add(`r${_t}`),us.reject()),_t===ke.attempts.length-1&&K&&(Kt="live",Tt=[...Zt.bits].map(Pt=>Pt==="1"),pn=nc(Ye,ke.end-.4,ke.end),ee.fired.has("end")||(ee.fired.add("end"),ee.bits=Zt.bits,us.chime(),setTimeout(()=>D(!0),0)))}else{for(let _t=0;_t<dt;_t++){const Zt=ee.bits[_t];Bt.push({cloud:0,bit:Zt==="1"?1:0,ring:-1})}ee.hot&&ee.bits.length===dt&&(Kt="live",Tt=[...ee.bits].map(_t=>_t==="1"),pn=1)}const Ct=ee.prng;return{qubits:{show:!0,n:Math.max(dt,Math.ceil(yt)),nf:yt,spacing:vt,xoff:0,z:.6,scale:Math.min(1,vt/1.15),q:Bt,places:Kt,placeHot:Tt,placeOpacity:pn,appear:_t=>_t<dt?1:1-nc(Ye,ee.nT,ee.nT+.3)},pulses:Rt,prng:Ct.value===null&&Ct.t0<0?null:{value:Ye<Ct.t0?null:Ct.value,flash:Math.max(0,1-(Ye-Ct.t0)/.5),running:Ye-Ct.t0<0&&Ye-Ct.t0>-.8,seed:Ct.seed,spin:Math.max(0,Math.min(.8,Ye-(Ct.t0-.8)))*9}}});const Te=setTimeout(()=>fe(!1),6500);return sA().then(Ye=>{const ke=["browser"];Ye.server&&ke.push("server"),Ye.ibm&&ke.push("ibm"),g(ke),Ye.server&&M("server")}),()=>{clearTimeout(Te),t.setLive(null)}},[]),st.useEffect(()=>{const ee=ae.current;ee.anim||I!==ee.n&&(ee.nPrev=ee.n,ee.n=I,ee.nT=performance.now()/1e3,ee.bits="0".repeat(I),ee.hot=!1,C(null),D(!1))},[I]),st.useEffect(()=>{let ee=!0;return aA(I,y).then(Te=>ee&&S(Te)).catch(()=>ee&&S(null)),()=>{ee=!1}},[I,y]);async function Ie(){if(!_&&(L(""),D(!1),C(null),us.click(),!(w&&!w.ok))){if(r==="range"&&!te){L(`Pick a range of 1 to ${2**ic} numbers.`);return}A(!0);try{const ee=await oA(r==="qubits"?{qubits:l}:{low:f,high:p},y),Te=performance.now()/1e3,Ye=ae.current,ke=ee.qubits,dt=ee.attempts,yt=1.1,vt=dt.map((Kt,Tt)=>Tt<dt.length-1?.1:ke>8?.22:.32),Bt=[];let Rt=Te;dt.forEach((Kt,Tt)=>{Bt.push(Rt),Rt+=yt+ke*vt[Tt]+(Tt<dt.length-1?.45:.4)}),Ye.fired=new Set,Ye.hot=!0,Ye.n=Ye.nPrev=ke,Ye.anim={t0:Te,n:ke,attempts:dt,starts:Bt,snapDt:vt,prep:yt,end:Rt},C(ee),setTimeout(()=>{Ye.anim=null,Ye.bits=ee.bits,A(!1)},(Rt-Te)*1e3+50),ke===0&&(D(!0),A(!1),Ye.anim=null)}catch(ee){L(ee.message||String(ee)),A(!1)}}}function ie(){us.click();const ee=ae.current,Te=dA(Y,l,r==="range"?f:void 0,r==="range"?p:void 0);ee.prng={value:Te,flash:1,t0:performance.now()/1e3+.8,seed:Y},setTimeout(()=>us.thud(),800),re(Ye=>[...Ye.slice(-4),Te])}const ge=st.useMemo(()=>{if(!P||!P.bits)return[];const ee=P.bits,Te=ee.length;return[...ee].map((Ye,ke)=>Ye==="1"?2**(Te-1-ke):0).filter(Boolean)},[P]),be=P&&P.bits?parseInt(P.bits,2):0;function Oe(){if(!P)return;const ee=document.createElement("canvas");ee.width=1200,ee.height=630;const Te=ee.getContext("2d"),Ye=Te.createLinearGradient(0,0,1200,630);Ye.addColorStop(0,"#151a24"),Ye.addColorStop(1,"#0b0d12"),Te.fillStyle=Ye,Te.fillRect(0,0,1200,630),Te.strokeStyle="#f0883e88",Te.lineWidth=4,Te.strokeRect(24,24,1152,582),Te.textAlign="center",Te.fillStyle="#f0883e",Te.font="600 28px ui-monospace, Menlo, monospace",Te.fillText("BEFORE THE BIT · YOUR QUANTUM RANDOM NUMBER",600,110),Te.fillStyle="#fff",Te.font="800 240px Inter, system-ui, sans-serif",Te.fillText(String(P.value),600,360),Te.fillStyle="#9aa4b2",Te.font="500 34px ui-monospace, Menlo, monospace",Te.fillText(P.bits||"(0 qubits)",600,430),Te.font="400 24px ui-monospace, Menlo, monospace",Te.fillStyle="#7d8798",Te.fillText(`${P.qubits} qubits · ${(2**P.qubits).toLocaleString()} possible answers · ${tc[P.source]}`,600,500),Te.fillText(`${P.device}${P.jobIds.length?" · job "+P.jobIds.join(", "):""} · ${new Date(P.timestamp).toLocaleString()}`,600,540);const ke=document.createElement("a");ke.href=ee.toDataURL("image/png"),ke.download=`quantum-number-${P.value}.png`,ke.click()}return se.jsxs("div",{className:"sbx",children:[ne&&se.jsxs("div",{className:"sbx-toast",role:"status",children:[se.jsx("b",{children:"● LIVE"})," You're in the live demo now. Your turn: the controls are yours."]}),se.jsxs(Qb,{className:"sbx-panel",side:"right",title:se.jsx(se.Fragment,{children:"Checkpoint 06 // Quantum number"}),tag:"Live · make your own",label:"Quantum number sandbox",children:[se.jsxs("div",{className:"lf-grid2",role:"tablist",style:{marginTop:12},children:[se.jsx("button",{role:"tab","aria-selected":r==="qubits",className:`lf-btn${r==="qubits"?" on":""}`,onClick:()=>a("qubits"),children:"Pick qubits"}),se.jsx("button",{role:"tab","aria-selected":r==="range",className:`lf-btn${r==="range"?" on":""}`,onClick:()=>a("range"),children:"Pick a range"})]}),se.jsxs(Jh,{title:"Qubits & range",children:[r==="qubits"?se.jsx(ec,{label:"Qubits",value:l,htmlFor:"sbx-n",children:se.jsx(eA,{id:"sbx-n",min:0,max:ic,value:l,onChange:ee=>u(+ee.target.value),disabled:_})}):se.jsxs(se.Fragment,{children:[se.jsx(ec,{label:"From",children:se.jsx("input",{className:"lf-input",type:"number",value:f,onChange:ee=>h(Math.trunc(+ee.target.value)),disabled:_,"aria-label":"From"})}),se.jsx(ec,{label:"To",children:se.jsx("input",{className:"lf-input",type:"number",value:p,onChange:ee=>v(Math.trunc(+ee.target.value)),disabled:_,"aria-label":"To"})}),se.jsx("div",{className:"lf-hint",children:te?`${G} numbers → ${I} qubits give 0 to ${2**I-1}. Results past ${G-1} are thrown away and measured again, so every number stays equally likely.`:`Choose a range of 1 to ${2**ic} numbers.`})]}),se.jsxs("div",{className:"lf-stats",style:{"--cols":2,marginTop:8},children:[se.jsxs("div",{children:[se.jsx("b",{children:(2**I).toLocaleString()}),se.jsx("span",{children:"possible answers"})]}),se.jsxs("div",{children:[se.jsx("b",{children:I}),se.jsxs("span",{children:["bit",I===1?"":"s"," of randomness"]})]})]})]}),se.jsxs(Jh,{title:"Bit source",children:[se.jsx("select",{className:"lf-input",value:y,onChange:ee=>M(ee.target.value),disabled:_,"aria-label":"Where the bits come from",children:x.map(ee=>se.jsx("option",{value:ee,children:tc[ee]},ee))}),w&&se.jsxs("div",{className:`sbx-check ${w.ok?"ok":"bad"}`,children:[w.ok?"✓ ":"⚠ ",w.message,!w.ok&&r==="qubits"&&se.jsxs("button",{onClick:()=>u(w.recommended),children:["Use ",w.recommended]})]})]}),se.jsx("button",{className:"lf-primary sbx-measure",onClick:Ie,disabled:_||!!w&&!w.ok,children:_?"Measuring…":"MEASURE"}),se.jsxs("div",{className:"lf-caption",children:["[ ",y!=="ibm"?"quantum odds · classical dice roll":"real quantum hardware"," ]"]}),E&&se.jsx("div",{className:"sbx-check bad",children:E}),se.jsx(Jh,{title:"Compare · PRNG",children:se.jsxs(ec,{label:"Seed",children:[se.jsx("input",{className:"lf-input",type:"number",value:Y,onChange:ee=>H(Math.trunc(+ee.target.value)||0),"aria-label":"Seed"}),se.jsx("button",{className:"lf-btn sm",onClick:ie,children:"Run PRNG"})]})}),se.jsxs(tA,{title:"Generator log",children:[j.length>0?se.jsxs(se.Fragment,{children:["Same seed, same answer: ",se.jsx("b",{children:j.join(" · ")}),se.jsx("br",{})]}):null,tc[y],y!=="ibm"?": the odds are quantum, the dice roll is classical.":"."]}),se.jsxs("div",{className:"lf-btns",style:{marginTop:12},children:[se.jsx("button",{className:"lf-btn",onClick:()=>O("py"),children:"View the code"}),se.jsx("button",{className:"lf-btn",onClick:()=>{Q(ee=>(us.muted=!ee,!ee))},children:Z?"Sound off":"Sound on"}),e&&se.jsx("button",{className:"lf-btn",onClick:e,children:"Replay cutscene"})]})]}),P&&U&&se.jsxs("div",{className:"sbx-sum","aria-live":"polite",children:[P.attempts.length>1&&se.jsx("div",{className:"sbx-rej",children:P.attempts.filter(ee=>!ee.kept).map((ee,Te)=>se.jsxs("span",{children:[ee.bits," = ",ee.value," ✗ outside, measured again"]},Te))}),se.jsx("div",{className:"sbx-eq",children:P.bits?se.jsxs(se.Fragment,{children:[P.bits," → ",ge.length?ge.join(" + "):"0"," = ",se.jsx("b",{children:be}),P.low!=null&&P.low!==0&&se.jsxs(se.Fragment,{children:[" → ",be," + ",P.low," = ",se.jsx("b",{children:P.value})]})]}):se.jsxs(se.Fragment,{children:["0 qubits → always ",se.jsx("b",{children:"0"})]})})]}),P&&U&&se.jsxs("div",{className:"sbx-card",children:[se.jsx("div",{className:"sbx-eyebrow",children:"YOUR QUANTUM RANDOM NUMBER"}),se.jsx("div",{className:"sbx-num",children:P.value}),se.jsx("div",{className:"sbx-bits",children:P.bits||"—"}),se.jsxs("div",{className:"sbx-meta",children:[tc[P.source]," · ",P.device,P.jobIds.length?` · job ${P.jobIds.join(", ")}`:"",se.jsx("br",{}),new Date(P.timestamp).toLocaleString()]}),se.jsxs("div",{className:"sbx-row",children:[window.top===window&&se.jsx("button",{onClick:Oe,children:"Download card"}),se.jsx("button",{onClick:()=>{var ee;return(ee=navigator.clipboard)==null?void 0:ee.writeText(`My quantum random number: ${P.value} (${P.bits}) · Before the Bit`)},children:"Copy"})]})]}),ue&&se.jsxs("div",{className:"sbx-code",role:"dialog","aria-label":"Generator code",children:[se.jsxs("div",{className:"sbx-code-head",children:[se.jsx("button",{"aria-pressed":ue==="py",onClick:()=>O("py"),children:"qrng.py · Qiskit (server)"}),se.jsx("button",{"aria-pressed":ue==="ts",onClick:()=>O("ts"),children:"simulator.ts · in your browser"}),se.jsx("button",{onClick:()=>O(null),"aria-label":"Close",children:"✕"})]}),se.jsx("pre",{children:se.jsx("code",{children:ue==="py"?cA:fA})})]})]})}function mA({onComplete:s}){const[e,t]=st.useState(null),[r,a]=st.useState(0);return se.jsxs("div",{style:{position:"relative",width:"100%",height:"100%",minHeight:"100vh"},children:[se.jsx(Zb,{live:!!e,onHandoff:l=>{t(l),s==null||s()}},r),e&&se.jsx(pA,{handoff:e,onReplay:()=>{t(null),a(l=>l+1)}},r)]})}function gA(){const s=Cv();return s?se.jsxs("button",{type:"button","data-skip-live":!0,onClick:e=>{e.stopPropagation(),s()},onPointerDown:e=>e.stopPropagation(),title:"Skip the video and go straight to the live demo","aria-label":"Skip to live demo",className:"btb-skip fixed z-[54]",children:["Skip ",se.jsx("span",{"aria-hidden":!0,children:"▸▸"}),se.jsx("style",{children:`
        .btb-skip{right:16px;bottom:76px;height:28px;padding:0 11px;display:inline-flex;align-items:center;gap:6px;
          font:600 12px/1 ui-monospace,'DejaVu Sans Mono',Menlo,monospace;letter-spacing:.12em;text-transform:uppercase;
          color:#c9d1dc;background:rgba(11,13,18,.62);border:1px solid #2a3140;border-radius:8px;cursor:pointer;
          backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:.78;transition:opacity .2s,color .2s,border-color .2s}
        .btb-skip span{letter-spacing:-.15em;font-size:11px}
        .btb-skip:hover,.btb-skip:focus-visible{opacity:1;color:#f0883e;border-color:#f0883e;outline:none}
      `})]}):null}let Qd=1;const Jd=new Set,A_=new Set;let Av=!1;function vA(){if(Av)return;Av=!0;const s=Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype,"volume"),e=a=>a.dataset.vo==="1";Object.defineProperty(HTMLMediaElement.prototype,"volume",{configurable:!0,get(){return this.__v??s.get.call(this)},set(a){this.__v=a,s.set.call(this,Math.max(0,Math.min(1,a*(e(this)?1:Qd))))}});const t=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){return e(this)||(Jd.add(new WeakRef(this)),this.volume=this.volume),t.call(this)};const r=AudioNode.prototype.connect;AudioNode.prototype.connect=function(a,...l){if(a instanceof AudioDestinationNode&&!this.__duck){const u=this.context;if(!u.__duckGain){const f=u.createGain();f.__duck=!0,f.gain.value=Qd,r.call(f,u.destination),u.__duckGain=f,A_.add(f)}return r.call(this,u.__duckGain,...l)}return r.call(this,a,...l)}}function td(s){Qd=s;for(const e of Jd){const t=e.deref();if(!t){Jd.delete(e);continue}t.volume=t.volume}for(const e of A_)try{e.gain.setTargetAtTime(s,e.context.currentTime,.15)}catch{e.gain.value=s}}vA();const _A="./",xA=()=>document.querySelector('#chapter-host input[type=range][aria-label*="imeline" i], #chapter-host input[type=range][aria-label*="crub" i]');function yA({n:s}){const e=Cv(),t=st.useRef(null),[r,a]=st.useState(!1),l=!!e;st.useEffect(()=>{const f=new Audio(`${_A}audio/vo/cp${s}.m4a`);return f.dataset.vo="1",window.__vo=f,f.preload="auto",t.current=f,()=>{f.pause(),f.src="",t.current=null,td(1)}},[s]),st.useEffect(()=>{const f=t.current;if(!f)return;if(!l){f.pause(),a(!1),td(1);return}td(.18),f.play().then(()=>a(!1)).catch(()=>a(!0));let h=-1,p=0;const v=setInterval(()=>{const x=xA();if(!x||!t.current)return;const g=+x.value;h>=0&&Math.abs(g-h)<.01?++p>=4&&!f.paused&&f.pause():(p=0,h>=0&&Math.abs(g-h)>2.5&&(f.currentTime=Math.min(g,(f.duration||g)-.1)),f.paused&&!u.current&&f.play().catch(()=>a(!0))),h=g},400);return()=>clearInterval(v)},[l]);const u=st.useRef(r);return u.current=r,!l||!r?null:se.jsx("button",{onClick:()=>{var f;(f=t.current)==null||f.play().then(()=>a(!1)).catch(()=>{})},className:"hud-btn fixed bottom-[92px] left-1/2 z-[57] -translate-x-1/2 !px-3 !py-2 !text-[13px]",style:{background:"rgba(14,16,21,.8)"},children:"🔊 Tap for voice-over"})}const R_="btb.v1",Xo=()=>{try{return{visited:[],tut:{},gate:!1,...JSON.parse(localStorage.getItem(R_)||"{}")}}catch{return{visited:[],tut:{},gate:!1}}},Wi={get:Xo,set(s){localStorage.setItem(R_,JSON.stringify({...Xo(),...s}))},visit(s){const e=Xo();e.visited.includes(s)||Wi.set({visited:[...e.visited,s]})},tutDone(s){return!!Xo().tut[s]},setTut(s){Wi.set({tut:{...Xo().tut,[s]:!0}})},resetTutorials(){Wi.set({tut:{}})}},Rp=s=>{const e=s.getBoundingClientRect(),t=getComputedStyle(s);return e.width>2&&e.height>2&&t.visibility!=="hidden"&&+t.opacity>.05&&e.bottom>0&&e.right>0&&e.top<innerHeight&&e.left<innerWidth},C_=(s,e=document)=>[...e.querySelectorAll(s)].find(Rp)??null,P_=(s,e="button, [role=button], label",t=document)=>[...t.querySelectorAll(e)].find(r=>s.test((r.textContent||"").trim())&&Rp(r)&&!r.disabled)??null;function SA({id:s,steps:e,onDone:t}){const[r,a]=st.useState(()=>Wi.tutDone(s)||Wi.tutDone("off")?e.length:0),[l,u]=st.useState(null),[f,h]=st.useState(null),[p,v]=st.useState(0),[x,g]=st.useState(0),y=st.useRef(null),M=e[r];window.__tut={id:s,i:r,title:M==null?void 0:M.title,kind:M==null?void 0:M.kind,active:!!l,n:e.length};const w=()=>S(r),S=P=>{const C=e[P];C!=null&&C.once&&Wi.setTut(C.once),u(null),h(null),v(0),a(U=>U===P?U+1:U)},_=()=>{Wi.setTut(s),a(e.length),u(null),t==null||t()};if(st.useEffect(()=>{r>=e.length&&!Wi.tutDone(s)&&(Wi.setTut(s),t==null||t())},[r]),st.useEffect(()=>{var E;if(!M)return;let P=!0,C=0;if(M.once&&Wi.tutDone(M.once)||(E=M.skipIf)!=null&&E.call(M)){w();return}const U=performance.now(),D=setInterval(()=>{if(!P)return;const L=M.target();if(!L){C=0,M.timeout&&performance.now()-U>M.timeout&&(clearInterval(D),w());return}C||(C=performance.now()),performance.now()-C>=(M.delay??250)&&(u(L),clearInterval(D))},150);return()=>{P=!1,clearInterval(D)}},[r,x]),st.useLayoutEffect(()=>{if(!l)return;let P=0;const C=()=>{if(!l.isConnected||!Rp(l)){const D=M==null?void 0:M.target();if(D&&D!==l){u(D);return}if(!D){u(null),h(null),g(E=>E+1);return}}const U=l.getBoundingClientRect();h(D=>D&&D.x===U.x&&D.y===U.y&&D.w===U.width&&D.h===U.height?D:{x:U.x,y:U.y,w:U.width,h:U.height}),P=requestAnimationFrame(C)};return C(),()=>cancelAnimationFrame(P)},[l]),st.useEffect(()=>{if(!l||!M)return;const P=M.kind==="drag"||M.kind==="zoom"||M.kind==="pan",C="button, input, select, textarea, a, label, [role=button], [role=tab], [role=slider]",U=G=>G instanceof Element&&l.contains(G)&&(!P||!G.closest(C));let D=0,E=null,L=0;const Y=r,H=()=>{L||(L=window.setTimeout(()=>S(Y),M.kind==="click"?60:500))},j=G=>{M.kind==="click"&&U(G.target)&&H()},re=G=>{U(G.target)&&(E={x:G.clientX,y:G.clientY})},ue=()=>{E=null},O=new Map,ne=G=>{if(!E)return;const te=Math.hypot(G.clientX-E.x,G.clientY-E.y);E={x:G.clientX,y:G.clientY};const I=G.buttons&2||G.buttons&4||G.shiftKey||G.ctrlKey||G.metaKey||O.size>=2;M.kind==="drag"&&G.buttons&1&&!I&&(D+=te),M.kind==="pan"&&I&&(D+=te),M.kind==="zoom"&&O.size>=2&&(D+=te);const ae=M.kind==="zoom"?160:220;v(Math.min(1,D/ae)),D>=ae&&H()},fe=G=>{M.kind==="zoom"&&U(G.target)&&(D+=Math.min(60,Math.abs(G.deltaY)),v(Math.min(1,D/240)),D>=240&&H())},Z=G=>{G.pointerType==="touch"&&O.set(G.pointerId,{x:G.clientX,y:G.clientY})},Q=G=>O.delete(G.pointerId);return addEventListener("click",j,!0),addEventListener("pointerdown",re,!0),addEventListener("pointerdown",Z,!0),addEventListener("pointerup",ue,!0),addEventListener("pointerup",Q,!0),addEventListener("pointercancel",Q,!0),addEventListener("pointermove",ne,!0),addEventListener("wheel",fe,!0),()=>{removeEventListener("click",j,!0),removeEventListener("pointerdown",re,!0),removeEventListener("pointerdown",Z,!0),removeEventListener("pointerup",ue,!0),removeEventListener("pointerup",Q,!0),removeEventListener("pointercancel",Q,!0),removeEventListener("pointermove",ne,!0),removeEventListener("wheel",fe,!0)}},[l,r]),!M||!l||!f)return null;const A=M.kind==="drag"||M.kind==="zoom"||M.kind==="pan";return se.jsx(MA,{uiRef:y,step:M,rect:f,area:A,idx:r,total:e.length,progress:p,onNext:M.kind==="info"?w:void 0,onSkipStep:M.kind!=="info"?w:void 0,onSkipAll:_})}function MA({uiRef:s,step:e,rect:t,area:r,idx:a,total:l,progress:u,onNext:f,onSkipStep:h,onSkipAll:p}){const v=innerWidth,x=innerHeight,g=8,y=t.x+t.w/2,M=t.y+t.h/2,w={left:t.x,right:v-(t.x+t.w),top:t.y,bottom:x-(t.y+t.h)},S=Object.entries(w).sort((C,U)=>U[1]-C[1])[0][0],_={left:0,right:180,top:90,bottom:-90}[S],A={left:{x:t.x-g-4,y:M},right:{x:t.x+t.w+g+4,y:M},top:{x:y,y:t.y-g-4},bottom:{x:y,y:t.y+t.h+g+4}}[S],P=v<640;return st.useEffect(()=>{const C=U=>{U.key==="Escape"&&p()};return addEventListener("keydown",C),()=>removeEventListener("keydown",C)},[p]),se.jsxs("div",{style:{position:"fixed",inset:0,zIndex:1e4,pointerEvents:"none"},children:[!r&&se.jsxs(se.Fragment,{children:[se.jsx("div",{style:{position:"absolute",left:t.x-g,top:t.y-g,width:t.w+g*2,height:t.h+g*2,borderRadius:10,border:"1.5px solid rgba(255,255,255,.7)",boxShadow:"0 0 8px rgba(255,255,255,.45), 0 0 18px rgba(160,200,255,.3)",opacity:.85,animation:"tut-pulse 1.6s ease-in-out infinite"}}),se.jsx("div",{style:{position:"absolute",left:A.x,top:A.y,transform:`rotate(${_}deg) scale(.8)`,transformOrigin:"0 0",opacity:.85},children:se.jsx("div",{style:{animation:"tut-arrow .9s cubic-bezier(.45,0,.55,1) infinite alternate"},children:se.jsxs("svg",{width:"56",height:"28",viewBox:"0 0 56 28",style:{position:"absolute",left:-56,top:-14,overflow:"visible",filter:"drop-shadow(0 0 3px #fff) drop-shadow(0 0 9px rgba(170,205,255,.9))"},children:[se.jsx("path",{d:"M3 14 H40",stroke:"#fff",strokeWidth:"3.5",strokeLinecap:"round"}),se.jsx("path",{d:"M32 4 L52 14 L32 24",fill:"none",stroke:"#fff",strokeWidth:"3.5",strokeLinecap:"round",strokeLinejoin:"round"})]})})})]}),se.jsxs("div",{ref:s,role:"status","aria-live":"polite",style:{position:"absolute",left:P?12:20,right:P?12:"auto",bottom:P?150:140,width:P?"auto":280,padding:"12px 14px 10px",pointerEvents:"auto",background:"rgba(8,10,14,.28)",border:"1px solid rgba(255,255,255,.28)",backdropFilter:"blur(3px)",clipPath:"polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",animation:"tut-in .35s ease-out"},children:[se.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8},children:[se.jsxs("span",{className:"neon-dim",style:{fontSize:11,opacity:.8},children:["Tip ",a+1,"/",l]}),se.jsx("button",{className:"neon-dim",onClick:p,"aria-label":"Hide tips",title:"Hide tips for this checkpoint (Esc)",style:{background:"transparent",border:0,fontSize:15,cursor:"pointer",padding:"0 2px",lineHeight:1},children:"✕"})]}),se.jsx("div",{className:"neon",style:{fontSize:20,lineHeight:1.1,textTransform:"uppercase",marginTop:4},children:e.title}),e.text&&se.jsx("div",{className:"neon-dim",style:{fontSize:14,marginTop:5,textTransform:"none",letterSpacing:".02em",lineHeight:1.3},children:e.text}),r&&se.jsx(EA,{kind:e.kind,progress:u}),se.jsxs("div",{style:{marginTop:8,display:"flex",gap:14,alignItems:"center"},children:[(f||h)&&se.jsx("button",{className:"neon",onClick:f??h,style:{background:"transparent",border:"1px solid rgba(255,255,255,.8)",padding:"4px 10px",fontSize:13,cursor:"pointer"},children:f?"GOT IT ▸":"NEXT ▸"}),se.jsx("button",{className:"neon-dim",onClick:()=>{Wi.setTut("off"),p()},title:"Turn tips off everywhere (Menu → Replay tutorials turns them back on)",style:{background:"transparent",border:0,fontSize:11,cursor:"pointer",opacity:.6},children:"No tips, thanks"})]})]}),se.jsx("style",{children:`@keyframes tut-arrow { from { transform: translateX(-16px) } to { transform: translateX(0) } }
        @keyframes tut-in { from { opacity: 0; transform: translateY(10px) } to { opacity: 1; transform: none } }
        @keyframes tut-hand { 0% { transform: translate(-6px,0) } 50% { transform: translate(6px,0) } 100% { transform: translate(-6px,0) } }
        @keyframes tut-zoom { 0%,100% { transform: scale(.85) } 50% { transform: scale(1.15) } }
        @keyframes tut-pan { 0% { transform: translate(-5px,-3px) } 50% { transform: translate(5px,3px) } 100% { transform: translate(-5px,-3px) } }`})]})}function EA({kind:s,progress:e}){const t=s==="drag"?"tut-hand 2.2s ease-in-out infinite":s==="zoom"?"tut-zoom 1.6s ease-in-out infinite":"tut-pan 2.4s ease-in-out infinite";return se.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,marginTop:8},children:[se.jsx("div",{style:{width:28,height:28,flex:"none",display:"grid",placeItems:"center",filter:"drop-shadow(0 0 3px #fff)"},children:se.jsx("div",{style:{animation:t},children:s==="zoom"?se.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 90 90",children:[se.jsx("circle",{cx:"38",cy:"38",r:"24",fill:"none",stroke:"#fff",strokeWidth:"7"}),se.jsx("path",{d:"M56 56 L80 80",stroke:"#fff",strokeWidth:"9",strokeLinecap:"round"}),se.jsx("path",{d:"M28 38 H48 M38 28 V48",stroke:"#fff",strokeWidth:"7",strokeLinecap:"round"})]}):se.jsx("svg",{width:"20",height:"24",viewBox:"0 0 80 96",children:se.jsx("path",{d:"M30 46 V14 a7 7 0 0 1 14 0 V40 l18 4 a8 8 0 0 1 6 9 l-4 26 a10 10 0 0 1 -10 8 H34 a10 10 0 0 1 -8 -4 L10 62 a7 7 0 0 1 10 -9 Z",fill:"none",stroke:"#fff",strokeWidth:"7",strokeLinejoin:"round"})})})}),se.jsx("div",{style:{flex:1,height:2,background:"rgba(255,255,255,.18)"},children:se.jsx("div",{style:{width:`${e*100}%`,height:"100%",background:"#fff",boxShadow:"0 0 8px #fff",transition:"width .15s"}})})]})}const wA=()=>document.getElementById("chapter-host"),dl=s=>()=>{const e=wA();return e?s(e):null},nd=s=>dl(e=>window.__btbMode==="video"||s()?null:e);function TA(s,e){return[{kind:"drag",once:"cam-drag",target:nd(s),delay:2500,title:"Drag to look around",text:"The camera is yours: hold and drag anywhere on the 3D scene."},{kind:"zoom",once:"cam-zoom",target:nd(s),title:"Scroll to zoom",text:"Mouse wheel or trackpad scroll. On a phone, pinch with two fingers."},{kind:"pan",once:"cam-pan",target:nd(s),title:"Right-drag to pan",text:"Right mouse button (or Shift + drag). On a phone, drag with two fingers."},{kind:"click",once:"cam-director",target:e,delay:300,timeout:5e3,title:"Back to the director",text:"Lost? This puts the scripted camera back in charge. Feel free to wander again any time."}]}const Rv=dl(s=>C_(".cp6-play",s)),bA=dl(s=>P_(/back to director view/i,"button",s)),AA=s=>()=>{const e=s();return e?[...e.querySelectorAll("span, svg, div")].find(r=>{const a=r.getBoundingClientRect();return a.width>30&&a.width<220&&a.height>30&&a.height<220})??e:null},RA=(s,e)=>({kind:"click",skipIf:()=>window.__btbMode!=="3d",timeout:6e3,target:AA(s),delay:500,title:"Press play",text:`Checkpoint ${e} starts as a short 3D cutscene. Press play to start it.`}),CA={6:[RA(Rv,"06"),...TA(Rv,bA),{kind:"click",target:dl(s=>C_(".sbx-measure",s)),delay:1500,title:"Measure",text:"Each qubit goes through a Hadamard gate and is measured. The bits become your number."},{kind:"info",target:dl(s=>P_(/View the code/,"button",s)),delay:2500,title:"No black box",text:"Open the exact code that made your number."}]},L_=new URLSearchParams(location.search).has("live");window.__btbMode=L_?"live":"3d";function PA(){return st.useEffect(()=>{if(!L_)return;let s=0;const e=setInterval(()=>{const t=Sy();t?(clearInterval(e),t()):++s>60&&clearInterval(e)},250);return()=>clearInterval(e)},[]),se.jsxs("div",{style:{position:"fixed",inset:0,background:"#0b0d12"},children:[se.jsx("div",{id:"chapter-host",style:{position:"absolute",inset:0,overflow:"hidden"},children:se.jsx("div",{style:{position:"absolute",inset:0},children:se.jsx(mA,{})})}),se.jsx(gA,{}),se.jsx(yA,{n:6}),se.jsx(SA,{id:"cp6",steps:CA[6]})]})}_y.createRoot(document.getElementById("root")).render(se.jsx(PA,{}));
