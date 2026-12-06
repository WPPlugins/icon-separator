(()=>{"use strict";var e,t={819(e,t,n){const r=window.wp.blocks,o=window.lodash,a=window.wp.i18n,i=window.wp.components,s=window.wp.blockEditor,l=window.wp.data,c=window.wp.element;function u(){return u=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},u.apply(null,arguments)}const p=window.React;var d=function(){function e(e){var t=this;this._insertTag=function(e){var n;n=0===t.tags.length?t.insertionPoint?t.insertionPoint.nextSibling:t.prepend?t.container.firstChild:t.before:t.tags[t.tags.length-1].nextSibling,t.container.insertBefore(e,n),t.tags.push(e)},this.isSpeedy=void 0===e.speedy||e.speedy,this.tags=[],this.ctr=0,this.nonce=e.nonce,this.key=e.key,this.container=e.container,this.prepend=e.prepend,this.insertionPoint=e.insertionPoint,this.before=null}var t=e.prototype;return t.hydrate=function(e){e.forEach(this._insertTag)},t.insert=function(e){this.ctr%(this.isSpeedy?65e3:1)==0&&this._insertTag(function(e){var t=document.createElement("style");return t.setAttribute("data-emotion",e.key),void 0!==e.nonce&&t.setAttribute("nonce",e.nonce),t.appendChild(document.createTextNode("")),t.setAttribute("data-s",""),t}(this));var t=this.tags[this.tags.length-1];if(this.isSpeedy){var n=function(e){if(e.sheet)return e.sheet;for(var t=0;t<document.styleSheets.length;t++)if(document.styleSheets[t].ownerNode===e)return document.styleSheets[t]}(t);try{n.insertRule(e,n.cssRules.length)}catch(e){}}else t.appendChild(document.createTextNode(e));this.ctr++},t.flush=function(){this.tags.forEach((function(e){var t;return null==(t=e.parentNode)?void 0:t.removeChild(e)})),this.tags=[],this.ctr=0},e}(),f=Math.abs,m=String.fromCharCode,h=Object.assign;function g(e){return e.trim()}function b(e,t,n){return e.replace(t,n)}function y(e,t){return e.indexOf(t)}function v(e,t){return 0|e.charCodeAt(t)}function x(e,t,n){return e.slice(t,n)}function _(e){return e.length}function w(e){return e.length}function k(e,t){return t.push(e),e}var S=1,T=1,A=0,C=0,E=0,N="";function O(e,t,n,r,o,a,i){return{value:e,root:t,parent:n,type:r,props:o,children:a,line:S,column:T,length:i,return:""}}function j(e,t){return h(O("",null,null,"",null,null,0),e,{length:-e.length},t)}function I(){return E=C>0?v(N,--C):0,T--,10===E&&(T=1,S--),E}function R(){return E=C<A?v(N,C++):0,T++,10===E&&(T=1,S++),E}function D(){return v(N,C)}function P(){return C}function L(e,t){return x(N,e,t)}function M(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function z(e){return S=T=1,A=_(N=e),C=0,[]}function B(e){return N="",e}function F(e){return g(L(C-1,$(91===e?e+2:40===e?e+1:e)))}function U(e){for(;(E=D())&&E<33;)R();return M(e)>2||M(E)>3?"":" "}function V(e,t){for(;--t&&R()&&!(E<48||E>102||E>57&&E<65||E>70&&E<97););return L(e,P()+(t<6&&32==D()&&32==R()))}function $(e){for(;R();)switch(E){case e:return C;case 34:case 39:34!==e&&39!==e&&$(E);break;case 40:41===e&&$(e);break;case 92:R()}return C}function H(e,t){for(;R()&&e+E!==57&&(e+E!==84||47!==D()););return"/*"+L(t,C-1)+"*"+m(47===e?e:R())}function G(e){for(;!M(D());)R();return L(e,C)}var W="-ms-",Y="-moz-",X="-webkit-",q="comm",K="rule",Q="decl",J="@keyframes";function Z(e,t){for(var n="",r=w(e),o=0;o<r;o++)n+=t(e[o],o,e,t)||"";return n}function ee(e,t,n,r){switch(e.type){case"@layer":if(e.children.length)break;case"@import":case Q:return e.return=e.return||e.value;case q:return"";case J:return e.return=e.value+"{"+Z(e.children,r)+"}";case K:e.value=e.props.join(",")}return _(n=Z(e.children,r))?e.return=e.value+"{"+n+"}":""}function te(e){return B(ne("",null,null,null,[""],e=z(e),0,[0],e))}function ne(e,t,n,r,o,a,i,s,l){for(var c=0,u=0,p=i,d=0,f=0,h=0,g=1,x=1,w=1,S=0,T="",A=o,C=a,E=r,N=T;x;)switch(h=S,S=R()){case 40:if(108!=h&&58==v(N,p-1)){-1!=y(N+=b(F(S),"&","&\f"),"&\f")&&(w=-1);break}case 34:case 39:case 91:N+=F(S);break;case 9:case 10:case 13:case 32:N+=U(h);break;case 92:N+=V(P()-1,7);continue;case 47:switch(D()){case 42:case 47:k(oe(H(R(),P()),t,n),l);break;default:N+="/"}break;case 123*g:s[c++]=_(N)*w;case 125*g:case 59:case 0:switch(S){case 0:case 125:x=0;case 59+u:-1==w&&(N=b(N,/\f/g,"")),f>0&&_(N)-p&&k(f>32?ae(N+";",r,n,p-1):ae(b(N," ","")+";",r,n,p-2),l);break;case 59:N+=";";default:if(k(E=re(N,t,n,c,u,o,s,T,A=[],C=[],p),a),123===S)if(0===u)ne(N,t,E,E,A,a,p,s,C);else switch(99===d&&110===v(N,3)?100:d){case 100:case 108:case 109:case 115:ne(e,E,E,r&&k(re(e,E,E,0,0,o,s,T,o,A=[],p),C),o,C,p,s,r?A:C);break;default:ne(N,E,E,E,[""],C,0,s,C)}}c=u=f=0,g=w=1,T=N="",p=i;break;case 58:p=1+_(N),f=h;default:if(g<1)if(123==S)--g;else if(125==S&&0==g++&&125==I())continue;switch(N+=m(S),S*g){case 38:w=u>0?1:(N+="\f",-1);break;case 44:s[c++]=(_(N)-1)*w,w=1;break;case 64:45===D()&&(N+=F(R())),d=D(),u=p=_(T=N+=G(P())),S++;break;case 45:45===h&&2==_(N)&&(g=0)}}return a}function re(e,t,n,r,o,a,i,s,l,c,u){for(var p=o-1,d=0===o?a:[""],m=w(d),h=0,y=0,v=0;h<r;++h)for(var _=0,k=x(e,p+1,p=f(y=i[h])),S=e;_<m;++_)(S=g(y>0?d[_]+" "+k:b(k,/&\f/g,d[_])))&&(l[v++]=S);return O(e,t,n,0===o?K:s,l,c,u)}function oe(e,t,n){return O(e,t,n,q,m(E),x(e,2,-2),0)}function ae(e,t,n,r){return O(e,t,n,Q,x(e,0,r),x(e,r+1,-1),r)}var ie=function(e,t,n){for(var r=0,o=0;r=o,o=D(),38===r&&12===o&&(t[n]=1),!M(o);)R();return L(e,C)},se=new WeakMap,le=function(e){if("rule"===e.type&&e.parent&&!(e.length<1)){for(var t=e.value,n=e.parent,r=e.column===n.column&&e.line===n.line;"rule"!==n.type;)if(!(n=n.parent))return;if((1!==e.props.length||58===t.charCodeAt(0)||se.get(n))&&!r){se.set(e,!0);for(var o=[],a=function(e,t){return B(function(e,t){var n=-1,r=44;do{switch(M(r)){case 0:38===r&&12===D()&&(t[n]=1),e[n]+=ie(C-1,t,n);break;case 2:e[n]+=F(r);break;case 4:if(44===r){e[++n]=58===D()?"&\f":"",t[n]=e[n].length;break}default:e[n]+=m(r)}}while(r=R());return e}(z(e),t))}(t,o),i=n.props,s=0,l=0;s<a.length;s++)for(var c=0;c<i.length;c++,l++)e.props[l]=o[s]?a[s].replace(/&\f/g,i[c]):i[c]+" "+a[s]}}},ce=function(e){if("decl"===e.type){var t=e.value;108===t.charCodeAt(0)&&98===t.charCodeAt(2)&&(e.return="",e.value="")}};function ue(e,t){switch(function(e,t){return 45^v(e,0)?(((t<<2^v(e,0))<<2^v(e,1))<<2^v(e,2))<<2^v(e,3):0}(e,t)){case 5103:return X+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 6391:case 5879:case 5623:case 6135:case 4599:case 4855:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:return X+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return X+e+Y+e+W+e+e;case 6828:case 4268:return X+e+W+e+e;case 6165:return X+e+W+"flex-"+e+e;case 5187:return X+e+b(e,/(\w+).+(:[^]+)/,X+"box-$1$2"+W+"flex-$1$2")+e;case 5443:return X+e+W+"flex-item-"+b(e,/flex-|-self/,"")+e;case 4675:return X+e+W+"flex-line-pack"+b(e,/align-content|flex-|-self/,"")+e;case 5548:return X+e+W+b(e,"shrink","negative")+e;case 5292:return X+e+W+b(e,"basis","preferred-size")+e;case 6060:return X+"box-"+b(e,"-grow","")+X+e+W+b(e,"grow","positive")+e;case 4554:return X+b(e,/([^-])(transform)/g,"$1"+X+"$2")+e;case 6187:return b(b(b(e,/(zoom-|grab)/,X+"$1"),/(image-set)/,X+"$1"),e,"")+e;case 5495:case 3959:return b(e,/(image-set\([^]*)/,X+"$1$`$1");case 4968:return b(b(e,/(.+:)(flex-)?(.*)/,X+"box-pack:$3"+W+"flex-pack:$3"),/s.+-b[^;]+/,"justify")+X+e+e;case 4095:case 3583:case 4068:case 2532:return b(e,/(.+)-inline(.+)/,X+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(_(e)-1-t>6)switch(v(e,t+1)){case 109:if(45!==v(e,t+4))break;case 102:return b(e,/(.+:)(.+)-([^]+)/,"$1"+X+"$2-$3$1"+Y+(108==v(e,t+3)?"$3":"$2-$3"))+e;case 115:return~y(e,"stretch")?ue(b(e,"stretch","fill-available"),t)+e:e}break;case 4949:if(115!==v(e,t+1))break;case 6444:switch(v(e,_(e)-3-(~y(e,"!important")&&10))){case 107:return b(e,":",":"+X)+e;case 101:return b(e,/(.+:)([^;!]+)(;|!.+)?/,"$1"+X+(45===v(e,14)?"inline-":"")+"box$3$1"+X+"$2$3$1"+W+"$2box$3")+e}break;case 5936:switch(v(e,t+11)){case 114:return X+e+W+b(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return X+e+W+b(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return X+e+W+b(e,/[svh]\w+-[tblr]{2}/,"lr")+e}return X+e+W+e+e}return e}var pe=[function(e,t,n,r){if(e.length>-1&&!e.return)switch(e.type){case Q:e.return=ue(e.value,e.length);break;case J:return Z([j(e,{value:b(e.value,"@","@"+X)})],r);case K:if(e.length)return function(e,t){return e.map(t).join("")}(e.props,(function(t){switch(function(e,t){return(e=/(::plac\w+|:read-\w+)/.exec(e))?e[0]:e}(t)){case":read-only":case":read-write":return Z([j(e,{props:[b(t,/:(read-\w+)/,":-moz-$1")]})],r);case"::placeholder":return Z([j(e,{props:[b(t,/:(plac\w+)/,":"+X+"input-$1")]}),j(e,{props:[b(t,/:(plac\w+)/,":-moz-$1")]}),j(e,{props:[b(t,/:(plac\w+)/,W+"input-$1")]})],r)}return""}))}}],de=function(e){var t=e.key;if("css"===t){var n=document.querySelectorAll("style[data-emotion]:not([data-s])");Array.prototype.forEach.call(n,(function(e){-1!==e.getAttribute("data-emotion").indexOf(" ")&&(document.head.appendChild(e),e.setAttribute("data-s",""))}))}var r,o,a=e.stylisPlugins||pe,i={},s=[];r=e.container||document.head,Array.prototype.forEach.call(document.querySelectorAll('style[data-emotion^="'+t+' "]'),(function(e){for(var t=e.getAttribute("data-emotion").split(" "),n=1;n<t.length;n++)i[t[n]]=!0;s.push(e)}));var l,c,u,p,f=[ee,(p=function(e){l.insert(e)},function(e){e.root||(e=e.return)&&p(e)})],m=(c=[le,ce].concat(a,f),u=w(c),function(e,t,n,r){for(var o="",a=0;a<u;a++)o+=c[a](e,t,n,r)||"";return o});o=function(e,t,n,r){l=n,Z(te(e?e+"{"+t.styles+"}":t.styles),m),r&&(h.inserted[t.name]=!0)};var h={key:t,sheet:new d({key:t,container:r,nonce:e.nonce,speedy:e.speedy,prepend:e.prepend,insertionPoint:e.insertionPoint}),nonce:e.nonce,inserted:i,registered:{},insert:o};return h.sheet.hydrate(s),h},fe={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function me(e){var t=Object.create(null);return function(n){return void 0===t[n]&&(t[n]=e(n)),t[n]}}var he=/[A-Z]|^ms/g,ge=/_EMO_([^_]+?)_([^]*?)_EMO_/g,be=function(e){return 45===e.charCodeAt(1)},ye=function(e){return null!=e&&"boolean"!=typeof e},ve=me((function(e){return be(e)?e:e.replace(he,"-$&").toLowerCase()})),xe=function(e,t){switch(e){case"animation":case"animationName":if("string"==typeof t)return t.replace(ge,(function(e,t,n){return we={name:t,styles:n,next:we},t}))}return 1===fe[e]||be(e)||"number"!=typeof t||0===t?t:t+"px"};function _e(e,t,n){if(null==n)return"";var r=n;if(void 0!==r.__emotion_styles)return r;switch(typeof n){case"boolean":return"";case"object":var o=n;if(1===o.anim)return we={name:o.name,styles:o.styles,next:we},o.name;var a=n;if(void 0!==a.styles){var i=a.next;if(void 0!==i)for(;void 0!==i;)we={name:i.name,styles:i.styles,next:we},i=i.next;return a.styles+";"}return function(e,t,n){var r="";if(Array.isArray(n))for(var o=0;o<n.length;o++)r+=_e(e,t,n[o])+";";else for(var a in n){var i=n[a];if("object"!=typeof i){var s=i;null!=t&&void 0!==t[s]?r+=a+"{"+t[s]+"}":ye(s)&&(r+=ve(a)+":"+xe(a,s)+";")}else if(!Array.isArray(i)||"string"!=typeof i[0]||null!=t&&void 0!==t[i[0]]){var l=_e(e,t,i);switch(a){case"animation":case"animationName":r+=ve(a)+":"+l+";";break;default:r+=a+"{"+l+"}"}}else for(var c=0;c<i.length;c++)ye(i[c])&&(r+=ve(a)+":"+xe(a,i[c])+";")}return r}(e,t,n);case"function":if(void 0!==e){var s=we,l=n(e);return we=s,_e(e,t,l)}}var c=n;if(null==t)return c;var u=t[c];return void 0!==u?u:c}var we,ke=/label:\s*([^\s;{]+)\s*(;|$)/g,Se=!!p.useInsertionEffect&&p.useInsertionEffect,Te=Se||function(e){return e()},Ae=(Se||p.useLayoutEffect,p.createContext("undefined"!=typeof HTMLElement?de({key:"css"}):null)),Ce=(Ae.Provider,function(e){return(0,p.forwardRef)((function(t,n){var r=(0,p.useContext)(Ae);return e(t,r,n)}))}),Ee=p.createContext({}),Ne=function(e,t,n){var r=e.key+"-"+t.name;!1===n&&void 0===e.registered[r]&&(e.registered[r]=t.styles)},Oe=/^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/,je=me((function(e){return Oe.test(e)||111===e.charCodeAt(0)&&110===e.charCodeAt(1)&&e.charCodeAt(2)<91})),Ie=function(e){return"theme"!==e},Re=function(e){return"string"==typeof e&&e.charCodeAt(0)>96?je:Ie},De=function(e,t,n){var r;if(t){var o=t.shouldForwardProp;r=e.__emotion_forwardProp&&o?function(t){return e.__emotion_forwardProp(t)&&o(t)}:o}return"function"!=typeof r&&n&&(r=e.__emotion_forwardProp),r},Pe=function(e){var t=e.cache,n=e.serialized,r=e.isStringTag;return Ne(t,n,r),Te((function(){return function(e,t,n){Ne(e,t,n);var r=e.key+"-"+t.name;if(void 0===e.inserted[t.name]){var o=t;do{e.insert(t===o?"."+r:"",o,e.sheet,!0),o=o.next}while(void 0!==o)}}(t,n,r)})),null},Le=function e(t,n){var r,o,a=t.__emotion_real===t,i=a&&t.__emotion_base||t;void 0!==n&&(r=n.label,o=n.target);var s=De(t,n,a),l=s||Re(i),c=!l("as");return function(){var d=arguments,f=a&&void 0!==t.__emotion_styles?t.__emotion_styles.slice(0):[];if(void 0!==r&&f.push("label:"+r+";"),null==d[0]||void 0===d[0].raw)f.push.apply(f,d);else{var m=d[0];f.push(m[0]);for(var h=d.length,g=1;g<h;g++)f.push(d[g],m[g])}var b=Ce((function(e,t,n){var r,a,u,d,m=c&&e.as||i,h="",g=[],b=e;if(null==e.theme){for(var y in b={},e)b[y]=e[y];b.theme=p.useContext(Ee)}"string"==typeof e.className?(r=t.registered,a=g,u=e.className,d="",u.split(" ").forEach((function(e){void 0!==r[e]?a.push(r[e]+";"):e&&(d+=e+" ")})),h=d):null!=e.className&&(h=e.className+" ");var v=function(e,t,n){if(1===e.length&&"object"==typeof e[0]&&null!==e[0]&&void 0!==e[0].styles)return e[0];var r=!0,o="";we=void 0;var a=e[0];null==a||void 0===a.raw?(r=!1,o+=_e(n,t,a)):o+=a[0];for(var i=1;i<e.length;i++)o+=_e(n,t,e[i]),r&&(o+=a[i]);ke.lastIndex=0;for(var s,l="";null!==(s=ke.exec(o));)l+="-"+s[1];var c=function(e){for(var t,n=0,r=0,o=e.length;o>=4;++r,o-=4)t=1540483477*(65535&(t=255&e.charCodeAt(r)|(255&e.charCodeAt(++r))<<8|(255&e.charCodeAt(++r))<<16|(255&e.charCodeAt(++r))<<24))+(59797*(t>>>16)<<16),n=1540483477*(65535&(t^=t>>>24))+(59797*(t>>>16)<<16)^1540483477*(65535&n)+(59797*(n>>>16)<<16);switch(o){case 3:n^=(255&e.charCodeAt(r+2))<<16;case 2:n^=(255&e.charCodeAt(r+1))<<8;case 1:n=1540483477*(65535&(n^=255&e.charCodeAt(r)))+(59797*(n>>>16)<<16)}return(((n=1540483477*(65535&(n^=n>>>13))+(59797*(n>>>16)<<16))^n>>>15)>>>0).toString(36)}(o)+l;return{name:c,styles:o,next:we}}(f.concat(g),t.registered,b);h+=t.key+"-"+v.name,void 0!==o&&(h+=" "+o);var x=c&&void 0===s?Re(m):l,_={};for(var w in e)c&&"as"===w||x(w)&&(_[w]=e[w]);return _.className=h,n&&(_.ref=n),p.createElement(p.Fragment,null,p.createElement(Pe,{cache:t,serialized:v,isStringTag:"string"==typeof m}),p.createElement(m,_))}));return b.displayName=void 0!==r?r:"Styled("+("string"==typeof i?i:i.displayName||i.name||"Component")+")",b.defaultProps=t.defaultProps,b.__emotion_real=b,b.__emotion_base=i,b.__emotion_styles=f,b.__emotion_forwardProp=s,Object.defineProperty(b,"toString",{value:function(){return"."+o}}),b.withComponent=function(t,r){return e(t,u({},n,r,{shouldForwardProp:De(b,r,!0)})).apply(void 0,f)},b}}.bind(null);["a","abbr","address","area","article","aside","audio","b","base","bdi","bdo","big","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","keygen","label","legend","li","link","main","map","mark","marquee","menu","menuitem","meta","meter","nav","noscript","object","ol","optgroup","option","output","p","param","picture","pre","progress","q","rp","rt","ruby","s","samp","script","section","select","small","source","span","strong","style","sub","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","title","tr","track","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","foreignObject","g","image","line","linearGradient","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","text","tspan"].forEach((function(e){Le[e]=Le(e)}));const Me=window.ReactJSXRuntime,ze=Le.div`
  flex-wrap: wrap;

  .block-editor-block-variation-picker__variations > li {
    margin-right: 8px;
  }

  .block-editor-block-variation-picker.has-many-variations
    .components-placeholder__fieldset {
    max-width: 100%;
  }

  .placeholder__footer {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    flex-basis: 100%;
    padding: 1em;
    background-color: #fff;
    box-shadow: inset 0 -1px 0 1px #1e1e1e;
  }
`;function Be({clientId:e,name:t,setAttributes:n,allowSkip:a=!1,skipVariation:i,footer:c=null}){const{blockType:u,defaultVariation:p,variations:d}=(0,l.useSelect)((e=>{const{getBlockVariations:n,getBlockType:o,getDefaultBlockVariation:a}=e(r.store);return{blockType:o(t),defaultVariation:a(t,"block"),variations:n(t,"block")}}),[t]),f=a&&i?i:p,{replaceInnerBlocks:m}=(0,l.useDispatch)(s.store),h=(0,s.useBlockProps)();return(0,Me.jsxs)(ze,{...h,children:[(0,Me.jsx)(s.__experimentalBlockVariationPicker,{icon:(0,o.get)(u,["icon","src"]),label:(0,o.get)(u,["title"]),variations:d,onSelect:(t=f)=>{t.attributes&&n(t.attributes),t.innerBlocks&&m(e,(0,r.createBlocksFromInnerBlocksTemplate)(t.innerBlocks),!0)},allowSkip:a}),c&&(0,Me.jsx)("div",{className:"placeholder__footer",children:c})]})}const Fe=window.wp.primitives,Ue=(0,c.createElement)(Fe.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24"},(0,c.createElement)(Fe.Path,{d:"M20.5 16h-.7V8c0-1.1-.9-2-2-2H6.2c-1.1 0-2 .9-2 2v8h-.7c-.8 0-1.5.7-1.5 1.5h20c0-.8-.7-1.5-1.5-1.5zM5.7 8c0-.3.2-.5.5-.5h11.6c.3 0 .5.2.5.5v7.6H5.7V8z"}));n(625);const Ve=window.wp.apiFetch;var $e=n.n(Ve);function He(e){return!((0,o.isNil)(e)||(0,o.isObject)(e)&&(0,o.isEmpty)(e))}function Ge(e){return(0,o.isNil)(e)||""===e}function We(){const{colors:e}=(0,s.__experimentalUseMultipleOriginColorsAndGradients)();return{colors:e,allColors:e.reduce(((e,t)=>e.concat(t.colors)),[])}}function Ye(e,t=null,n=!1,r=null){const{clientId:o}=(0,s.useBlockEditContext)();t||(t=We().allColors);const a=(0,l.useSelect)((t=>{const{getBlockAttributes:n}=t(s.store);return(n(o)||{})[e]??{}}),[o,e]),i=(0,c.useRef)(a);(0,c.useEffect)((()=>{i.current=a}),[a]);const{updateBlockAttributes:u}=(0,l.useDispatch)(s.store),p=(0,c.useCallback)((n=>{const r={...i.current,value:n,slug:(0,s.getColorObjectByColorValue)(t,n)?.slug};u(o,{[e]:r}),i.current=r}),[t,o,u]),d=[i.current,p];if(n){r||(r=function(){const{gradients:e}=(0,s.__experimentalUseMultipleOriginColorsAndGradients)();return e}().gradients);const t=(0,c.useCallback)((t=>{const n={...i.current,gradientValue:t,gradientSlug:(0,s.getGradientSlugByValue)(r,t)};u(o,{[e]:n}),i.current=n}),[r,o,u]);d.push(t)}return d}function Xe(e){return e?((0,o.isString)(e)&&(e={value:e}),He(e)?e?.gradientSlug||e?.gradientValue?e?.gradientSlug?`var(--wp--preset--gradient--${e.gradientSlug}, ${e?.gradientValue})`:e?.gradientValue:e?.slug?`var(--wp--preset--color--${e.slug}, ${e?.value})`:e?.value:void 0):""}const{entries:qe,setPrototypeOf:Ke,isFrozen:Qe,getPrototypeOf:Je,getOwnPropertyDescriptor:Ze}=Object;let{freeze:et,seal:tt,create:nt}=Object,{apply:rt,construct:ot}="undefined"!=typeof Reflect&&Reflect;et||(et=function(e){return e}),tt||(tt=function(e){return e}),rt||(rt=function(e,t){for(var n=arguments.length,r=new Array(n>2?n-2:0),o=2;o<n;o++)r[o-2]=arguments[o];return e.apply(t,r)}),ot||(ot=function(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];return new e(...n)});const at=At(Array.prototype.forEach),it=At(Array.prototype.lastIndexOf),st=At(Array.prototype.pop),lt=At(Array.prototype.push),ct=At(Array.prototype.splice),ut=Array.isArray,pt=At(String.prototype.toLowerCase),dt=At(String.prototype.toString),ft=At(String.prototype.match),mt=At(String.prototype.replace),ht=At(String.prototype.indexOf),gt=At(String.prototype.trim),bt=At(Number.prototype.toString),yt=At(Boolean.prototype.toString),vt="undefined"==typeof BigInt?null:At(BigInt.prototype.toString),xt="undefined"==typeof Symbol?null:At(Symbol.prototype.toString),_t=At(Object.prototype.hasOwnProperty),wt=At(Object.prototype.toString),kt=At(RegExp.prototype.test),St=(Tt=TypeError,function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return ot(Tt,t)});var Tt;function At(e){return function(t){t instanceof RegExp&&(t.lastIndex=0);for(var n=arguments.length,r=new Array(n>1?n-1:0),o=1;o<n;o++)r[o-1]=arguments[o];return rt(e,t,r)}}function Ct(e,t){let n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:pt;if(Ke&&Ke(e,null),!ut(t))return e;let r=t.length;for(;r--;){let o=t[r];if("string"==typeof o){const e=n(o);e!==o&&(Qe(t)||(t[r]=e),o=e)}e[o]=!0}return e}function Et(e){for(let t=0;t<e.length;t++)_t(e,t)||(e[t]=null);return e}function Nt(e){const t=nt(null);for(const[n,r]of qe(e))_t(e,n)&&(ut(r)?t[n]=Et(r):r&&"object"==typeof r&&r.constructor===Object?t[n]=Nt(r):t[n]=r);return t}function Ot(e,t){for(;null!==e;){const n=Ze(e,t);if(n){if(n.get)return At(n.get);if("function"==typeof n.value)return At(n.value)}e=Je(e)}return function(){return null}}const jt=et(["a","abbr","acronym","address","area","article","aside","audio","b","bdi","bdo","big","blink","blockquote","body","br","button","canvas","caption","center","cite","code","col","colgroup","content","data","datalist","dd","decorator","del","details","dfn","dialog","dir","div","dl","dt","element","em","fieldset","figcaption","figure","font","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","img","input","ins","kbd","label","legend","li","main","map","mark","marquee","menu","menuitem","meter","nav","nobr","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","shadow","slot","small","source","spacer","span","strike","strong","style","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","track","tt","u","ul","var","video","wbr"]),It=et(["svg","a","altglyph","altglyphdef","altglyphitem","animatecolor","animatemotion","animatetransform","circle","clippath","defs","desc","ellipse","enterkeyhint","exportparts","filter","font","g","glyph","glyphref","hkern","image","inputmode","line","lineargradient","marker","mask","metadata","mpath","part","path","pattern","polygon","polyline","radialgradient","rect","stop","style","switch","symbol","text","textpath","title","tref","tspan","view","vkern"]),Rt=et(["feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence"]),Dt=et(["animate","color-profile","cursor","discard","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","foreignobject","hatch","hatchpath","mesh","meshgradient","meshpatch","meshrow","missing-glyph","script","set","solidcolor","unknown","use"]),Pt=et(["math","menclose","merror","mfenced","mfrac","mglyph","mi","mlabeledtr","mmultiscripts","mn","mo","mover","mpadded","mphantom","mroot","mrow","ms","mspace","msqrt","mstyle","msub","msup","msubsup","mtable","mtd","mtext","mtr","munder","munderover","mprescripts"]),Lt=et(["maction","maligngroup","malignmark","mlongdiv","mscarries","mscarry","msgroup","mstack","msline","msrow","semantics","annotation","annotation-xml","mprescripts","none"]),Mt=et(["#text"]),zt=et(["accept","action","align","alt","autocapitalize","autocomplete","autopictureinpicture","autoplay","background","bgcolor","border","capture","cellpadding","cellspacing","checked","cite","class","clear","color","cols","colspan","controls","controlslist","coords","crossorigin","datetime","decoding","default","dir","disabled","disablepictureinpicture","disableremoteplayback","download","draggable","enctype","enterkeyhint","exportparts","face","for","headers","height","hidden","high","href","hreflang","id","inert","inputmode","integrity","ismap","kind","label","lang","list","loading","loop","low","max","maxlength","media","method","min","minlength","multiple","muted","name","nonce","noshade","novalidate","nowrap","open","optimum","part","pattern","placeholder","playsinline","popover","popovertarget","popovertargetaction","poster","preload","pubdate","radiogroup","readonly","rel","required","rev","reversed","role","rows","rowspan","spellcheck","scope","selected","shape","size","sizes","slot","span","srclang","start","src","srcset","step","style","summary","tabindex","title","translate","type","usemap","valign","value","width","wrap","xmlns"]),Bt=et(["accent-height","accumulate","additive","alignment-baseline","amplitude","ascent","attributename","attributetype","azimuth","basefrequency","baseline-shift","begin","bias","by","class","clip","clippathunits","clip-path","clip-rule","color","color-interpolation","color-interpolation-filters","color-profile","color-rendering","cx","cy","d","dx","dy","diffuseconstant","direction","display","divisor","dur","edgemode","elevation","end","exponent","fill","fill-opacity","fill-rule","filter","filterunits","flood-color","flood-opacity","font-family","font-size","font-size-adjust","font-stretch","font-style","font-variant","font-weight","fx","fy","g1","g2","glyph-name","glyphref","gradientunits","gradienttransform","height","href","id","image-rendering","in","in2","intercept","k","k1","k2","k3","k4","kerning","keypoints","keysplines","keytimes","lang","lengthadjust","letter-spacing","kernelmatrix","kernelunitlength","lighting-color","local","marker-end","marker-mid","marker-start","markerheight","markerunits","markerwidth","maskcontentunits","maskunits","max","mask","mask-type","media","method","mode","min","name","numoctaves","offset","operator","opacity","order","orient","orientation","origin","overflow","paint-order","path","pathlength","patterncontentunits","patterntransform","patternunits","points","preservealpha","preserveaspectratio","primitiveunits","r","rx","ry","radius","refx","refy","repeatcount","repeatdur","restart","result","rotate","scale","seed","shape-rendering","slope","specularconstant","specularexponent","spreadmethod","startoffset","stddeviation","stitchtiles","stop-color","stop-opacity","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke","stroke-width","style","surfacescale","systemlanguage","tabindex","tablevalues","targetx","targety","transform","transform-origin","text-anchor","text-decoration","text-rendering","textlength","type","u1","u2","unicode","values","viewbox","visibility","version","vert-adv-y","vert-origin-x","vert-origin-y","width","word-spacing","wrap","writing-mode","xchannelselector","ychannelselector","x","x1","x2","xmlns","y","y1","y2","z","zoomandpan"]),Ft=et(["accent","accentunder","align","bevelled","close","columnalign","columnlines","columnspacing","columnspan","denomalign","depth","dir","display","displaystyle","encoding","fence","frame","height","href","id","largeop","length","linethickness","lquote","lspace","mathbackground","mathcolor","mathsize","mathvariant","maxsize","minsize","movablelimits","notation","numalign","open","rowalign","rowlines","rowspacing","rowspan","rspace","rquote","scriptlevel","scriptminsize","scriptsizemultiplier","selection","separator","separators","stretchy","subscriptshift","supscriptshift","symmetric","voffset","width","xmlns"]),Ut=et(["xlink:href","xml:id","xlink:title","xml:space","xmlns:xlink"]),Vt=tt(/\{\{[\w\W]*|[\w\W]*\}\}/gm),$t=tt(/<%[\w\W]*|[\w\W]*%>/gm),Ht=tt(/\$\{[\w\W]*/gm),Gt=tt(/^data-[\-\w.\u00B7-\uFFFF]+$/),Wt=tt(/^aria-[\-\w]+$/),Yt=tt(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),Xt=tt(/^(?:\w+script|data):/i),qt=tt(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),Kt=tt(/^html$/i),Qt=tt(/^[a-z][.\w]*(-[.\w]+)+$/i);var Jt=Object.freeze({__proto__:null,ARIA_ATTR:Wt,ATTR_WHITESPACE:qt,CUSTOM_ELEMENT:Qt,DATA_ATTR:Gt,DOCTYPE_NAME:Kt,ERB_EXPR:$t,IS_ALLOWED_URI:Yt,IS_SCRIPT_OR_DATA:Xt,MUSTACHE_EXPR:Vt,TMPLIT_EXPR:Ht});const Zt=function(){return"undefined"==typeof window?null:window};var en=function e(){let t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:Zt();const n=t=>e(t);if(n.version="3.4.2",n.removed=[],!t||!t.document||9!==t.document.nodeType||!t.Element)return n.isSupported=!1,n;let{document:r}=t;const o=r,a=o.currentScript,{DocumentFragment:i,HTMLTemplateElement:s,Node:l,Element:c,NodeFilter:u,NamedNodeMap:p=t.NamedNodeMap||t.MozNamedAttrMap,HTMLFormElement:d,DOMParser:f,trustedTypes:m}=t,h=c.prototype,g=Ot(h,"cloneNode"),b=Ot(h,"remove"),y=Ot(h,"nextSibling"),v=Ot(h,"childNodes"),x=Ot(h,"parentNode");if("function"==typeof s){const e=r.createElement("template");e.content&&e.content.ownerDocument&&(r=e.content.ownerDocument)}let _,w="";const{implementation:k,createNodeIterator:S,createDocumentFragment:T,getElementsByTagName:A}=r,{importNode:C}=o;let E={afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]};n.isSupported="function"==typeof qe&&"function"==typeof x&&k&&void 0!==k.createHTMLDocument;const{MUSTACHE_EXPR:N,ERB_EXPR:O,TMPLIT_EXPR:j,DATA_ATTR:I,ARIA_ATTR:R,IS_SCRIPT_OR_DATA:D,ATTR_WHITESPACE:P,CUSTOM_ELEMENT:L}=Jt;let{IS_ALLOWED_URI:M}=Jt,z=null;const B=Ct({},[...jt,...It,...Rt,...Pt,...Mt]);let F=null;const U=Ct({},[...zt,...Bt,...Ft,...Ut]);let V=Object.seal(nt(null,{tagNameCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeNameCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},allowCustomizedBuiltInElements:{writable:!0,configurable:!1,enumerable:!0,value:!1}})),$=null,H=null;const G=Object.seal(nt(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}}));let W=!0,Y=!0,X=!1,q=!0,K=!1,Q=!0,J=!1,Z=!1,ee=!1,te=!1,ne=!1,re=!1,oe=!0,ae=!1;const ie="user-content-";let se=!0,le=!1,ce={},ue=null;const pe=Ct({},["annotation-xml","audio","colgroup","desc","foreignobject","head","iframe","math","mi","mn","mo","ms","mtext","noembed","noframes","noscript","plaintext","script","style","svg","template","thead","title","video","xmp"]);let de=null;const fe=Ct({},["audio","video","img","source","image","track"]);let me=null;const he=Ct({},["alt","class","for","id","label","name","pattern","placeholder","role","summary","title","value","style","xmlns"]),ge="http://www.w3.org/1998/Math/MathML",be="http://www.w3.org/2000/svg",ye="http://www.w3.org/1999/xhtml";let ve=ye,xe=!1,_e=null;const we=Ct({},[ge,be,ye],dt);let ke=Ct({},["mi","mo","mn","ms","mtext"]),Se=Ct({},["annotation-xml"]);const Te=Ct({},["title","style","font","a","script"]);let Ae=null;const Ce=["application/xhtml+xml","text/html"];let Ee=null,Ne=null;const Oe=r.createElement("form"),je=function(e){return e instanceof RegExp||e instanceof Function},Ie=function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(Ne&&Ne===e)return;e&&"object"==typeof e||(e={}),e=Nt(e),Ae=-1===Ce.indexOf(e.PARSER_MEDIA_TYPE)?"text/html":e.PARSER_MEDIA_TYPE,Ee="application/xhtml+xml"===Ae?dt:pt,z=_t(e,"ALLOWED_TAGS")&&ut(e.ALLOWED_TAGS)?Ct({},e.ALLOWED_TAGS,Ee):B,F=_t(e,"ALLOWED_ATTR")&&ut(e.ALLOWED_ATTR)?Ct({},e.ALLOWED_ATTR,Ee):U,_e=_t(e,"ALLOWED_NAMESPACES")&&ut(e.ALLOWED_NAMESPACES)?Ct({},e.ALLOWED_NAMESPACES,dt):we,me=_t(e,"ADD_URI_SAFE_ATTR")&&ut(e.ADD_URI_SAFE_ATTR)?Ct(Nt(he),e.ADD_URI_SAFE_ATTR,Ee):he,de=_t(e,"ADD_DATA_URI_TAGS")&&ut(e.ADD_DATA_URI_TAGS)?Ct(Nt(fe),e.ADD_DATA_URI_TAGS,Ee):fe,ue=_t(e,"FORBID_CONTENTS")&&ut(e.FORBID_CONTENTS)?Ct({},e.FORBID_CONTENTS,Ee):pe,$=_t(e,"FORBID_TAGS")&&ut(e.FORBID_TAGS)?Ct({},e.FORBID_TAGS,Ee):Nt({}),H=_t(e,"FORBID_ATTR")&&ut(e.FORBID_ATTR)?Ct({},e.FORBID_ATTR,Ee):Nt({}),ce=!!_t(e,"USE_PROFILES")&&(e.USE_PROFILES&&"object"==typeof e.USE_PROFILES?Nt(e.USE_PROFILES):e.USE_PROFILES),W=!1!==e.ALLOW_ARIA_ATTR,Y=!1!==e.ALLOW_DATA_ATTR,X=e.ALLOW_UNKNOWN_PROTOCOLS||!1,q=!1!==e.ALLOW_SELF_CLOSE_IN_ATTR,K=e.SAFE_FOR_TEMPLATES||!1,Q=!1!==e.SAFE_FOR_XML,J=e.WHOLE_DOCUMENT||!1,te=e.RETURN_DOM||!1,ne=e.RETURN_DOM_FRAGMENT||!1,re=e.RETURN_TRUSTED_TYPE||!1,ee=e.FORCE_BODY||!1,oe=!1!==e.SANITIZE_DOM,ae=e.SANITIZE_NAMED_PROPS||!1,se=!1!==e.KEEP_CONTENT,le=e.IN_PLACE||!1,M=function(e){try{return kt(e,""),!0}catch(e){return!1}}(e.ALLOWED_URI_REGEXP)?e.ALLOWED_URI_REGEXP:Yt,ve="string"==typeof e.NAMESPACE?e.NAMESPACE:ye,ke=_t(e,"MATHML_TEXT_INTEGRATION_POINTS")&&e.MATHML_TEXT_INTEGRATION_POINTS&&"object"==typeof e.MATHML_TEXT_INTEGRATION_POINTS?Nt(e.MATHML_TEXT_INTEGRATION_POINTS):Ct({},["mi","mo","mn","ms","mtext"]),Se=_t(e,"HTML_INTEGRATION_POINTS")&&e.HTML_INTEGRATION_POINTS&&"object"==typeof e.HTML_INTEGRATION_POINTS?Nt(e.HTML_INTEGRATION_POINTS):Ct({},["annotation-xml"]);const t=_t(e,"CUSTOM_ELEMENT_HANDLING")&&e.CUSTOM_ELEMENT_HANDLING&&"object"==typeof e.CUSTOM_ELEMENT_HANDLING?Nt(e.CUSTOM_ELEMENT_HANDLING):nt(null);if(V=nt(null),_t(t,"tagNameCheck")&&je(t.tagNameCheck)&&(V.tagNameCheck=t.tagNameCheck),_t(t,"attributeNameCheck")&&je(t.attributeNameCheck)&&(V.attributeNameCheck=t.attributeNameCheck),_t(t,"allowCustomizedBuiltInElements")&&"boolean"==typeof t.allowCustomizedBuiltInElements&&(V.allowCustomizedBuiltInElements=t.allowCustomizedBuiltInElements),K&&(Y=!1),ne&&(te=!0),ce&&(z=Ct({},Mt),F=nt(null),!0===ce.html&&(Ct(z,jt),Ct(F,zt)),!0===ce.svg&&(Ct(z,It),Ct(F,Bt),Ct(F,Ut)),!0===ce.svgFilters&&(Ct(z,Rt),Ct(F,Bt),Ct(F,Ut)),!0===ce.mathMl&&(Ct(z,Pt),Ct(F,Ft),Ct(F,Ut))),G.tagCheck=null,G.attributeCheck=null,_t(e,"ADD_TAGS")&&("function"==typeof e.ADD_TAGS?G.tagCheck=e.ADD_TAGS:ut(e.ADD_TAGS)&&(z===B&&(z=Nt(z)),Ct(z,e.ADD_TAGS,Ee))),_t(e,"ADD_ATTR")&&("function"==typeof e.ADD_ATTR?G.attributeCheck=e.ADD_ATTR:ut(e.ADD_ATTR)&&(F===U&&(F=Nt(F)),Ct(F,e.ADD_ATTR,Ee))),_t(e,"ADD_URI_SAFE_ATTR")&&ut(e.ADD_URI_SAFE_ATTR)&&Ct(me,e.ADD_URI_SAFE_ATTR,Ee),_t(e,"FORBID_CONTENTS")&&ut(e.FORBID_CONTENTS)&&(ue===pe&&(ue=Nt(ue)),Ct(ue,e.FORBID_CONTENTS,Ee)),_t(e,"ADD_FORBID_CONTENTS")&&ut(e.ADD_FORBID_CONTENTS)&&(ue===pe&&(ue=Nt(ue)),Ct(ue,e.ADD_FORBID_CONTENTS,Ee)),se&&(z["#text"]=!0),J&&Ct(z,["html","head","body"]),z.table&&(Ct(z,["tbody"]),delete $.tbody),e.TRUSTED_TYPES_POLICY){if("function"!=typeof e.TRUSTED_TYPES_POLICY.createHTML)throw St('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');if("function"!=typeof e.TRUSTED_TYPES_POLICY.createScriptURL)throw St('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');_=e.TRUSTED_TYPES_POLICY,w=_.createHTML("")}else void 0===_&&(_=function(e,t){if("object"!=typeof e||"function"!=typeof e.createPolicy)return null;let n=null;const r="data-tt-policy-suffix";t&&t.hasAttribute(r)&&(n=t.getAttribute(r));const o="dompurify"+(n?"#"+n:"");try{return e.createPolicy(o,{createHTML:e=>e,createScriptURL:e=>e})}catch(e){return console.warn("TrustedTypes policy "+o+" could not be created."),null}}(m,a)),null!==_&&"string"==typeof w&&(w=_.createHTML(""));et&&et(e),Ne=e},Re=Ct({},[...It,...Rt,...Dt]),De=Ct({},[...Pt,...Lt]),Pe=function(e){lt(n.removed,{element:e});try{x(e).removeChild(e)}catch(t){b(e)}},Le=function(e,t){try{lt(n.removed,{attribute:t.getAttributeNode(e),from:t})}catch(e){lt(n.removed,{attribute:null,from:t})}if(t.removeAttribute(e),"is"===e)if(te||ne)try{Pe(t)}catch(e){}else try{t.setAttribute(e,"")}catch(e){}},Me=function(e){let t=null,n=null;if(ee)e="<remove></remove>"+e;else{const t=ft(e,/^[\r\n\t ]+/);n=t&&t[0]}"application/xhtml+xml"===Ae&&ve===ye&&(e='<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>'+e+"</body></html>");const o=_?_.createHTML(e):e;if(ve===ye)try{t=(new f).parseFromString(o,Ae)}catch(e){}if(!t||!t.documentElement){t=k.createDocument(ve,"template",null);try{t.documentElement.innerHTML=xe?w:o}catch(e){}}const a=t.body||t.documentElement;return e&&n&&a.insertBefore(r.createTextNode(n),a.childNodes[0]||null),ve===ye?A.call(t,J?"html":"body")[0]:J?t.documentElement:a},ze=function(e){return S.call(e.ownerDocument||e,e,u.SHOW_ELEMENT|u.SHOW_COMMENT|u.SHOW_TEXT|u.SHOW_PROCESSING_INSTRUCTION|u.SHOW_CDATA_SECTION,null)},Be=function(e){return e instanceof d&&("string"!=typeof e.nodeName||"string"!=typeof e.textContent||"function"!=typeof e.removeChild||!(e.attributes instanceof p)||"function"!=typeof e.removeAttribute||"function"!=typeof e.setAttribute||"string"!=typeof e.namespaceURI||"function"!=typeof e.insertBefore||"function"!=typeof e.hasChildNodes)},Fe=function(e){return"function"==typeof l&&e instanceof l};function Ue(e,t,r){at(e,(e=>{e.call(n,t,r,Ne)}))}const Ve=function(e){let t=null;if(Ue(E.beforeSanitizeElements,e,null),Be(e))return Pe(e),!0;const r=Ee(e.nodeName);if(Ue(E.uponSanitizeElement,e,{tagName:r,allowedTags:z}),Q&&e.hasChildNodes()&&!Fe(e.firstElementChild)&&kt(/<[/\w!]/g,e.innerHTML)&&kt(/<[/\w!]/g,e.textContent))return Pe(e),!0;if(Q&&e.namespaceURI===ye&&"style"===r&&Fe(e.firstElementChild))return Pe(e),!0;if(7===e.nodeType)return Pe(e),!0;if(Q&&8===e.nodeType&&kt(/<[/\w]/g,e.data))return Pe(e),!0;if($[r]||!(G.tagCheck instanceof Function&&G.tagCheck(r))&&!z[r]){if(!$[r]&&Ge(r)){if(V.tagNameCheck instanceof RegExp&&kt(V.tagNameCheck,r))return!1;if(V.tagNameCheck instanceof Function&&V.tagNameCheck(r))return!1}if(se&&!ue[r]){const t=x(e)||e.parentNode,n=v(e)||e.childNodes;if(n&&t)for(let r=n.length-1;r>=0;--r){const o=g(n[r],!0);t.insertBefore(o,y(e))}}return Pe(e),!0}return e instanceof c&&!function(e){let t=x(e);t&&t.tagName||(t={namespaceURI:ve,tagName:"template"});const n=pt(e.tagName),r=pt(t.tagName);return!!_e[e.namespaceURI]&&(e.namespaceURI===be?t.namespaceURI===ye?"svg"===n:t.namespaceURI===ge?"svg"===n&&("annotation-xml"===r||ke[r]):Boolean(Re[n]):e.namespaceURI===ge?t.namespaceURI===ye?"math"===n:t.namespaceURI===be?"math"===n&&Se[r]:Boolean(De[n]):e.namespaceURI===ye?!(t.namespaceURI===be&&!Se[r])&&!(t.namespaceURI===ge&&!ke[r])&&!De[n]&&(Te[n]||!Re[n]):!("application/xhtml+xml"!==Ae||!_e[e.namespaceURI]))}(e)?(Pe(e),!0):"noscript"!==r&&"noembed"!==r&&"noframes"!==r||!kt(/<\/no(script|embed|frames)/i,e.innerHTML)?(K&&3===e.nodeType&&(t=e.textContent,at([N,O,j],(e=>{t=mt(t,e," ")})),e.textContent!==t&&(lt(n.removed,{element:e.cloneNode()}),e.textContent=t)),Ue(E.afterSanitizeElements,e,null),!1):(Pe(e),!0)},$e=function(e,t,n){if(H[t])return!1;if(oe&&("id"===t||"name"===t)&&(n in r||n in Oe))return!1;const o=F[t]||G.attributeCheck instanceof Function&&G.attributeCheck(t,e);if(Y&&!H[t]&&kt(I,t));else if(W&&kt(R,t));else if(!o||H[t]){if(!(Ge(e)&&(V.tagNameCheck instanceof RegExp&&kt(V.tagNameCheck,e)||V.tagNameCheck instanceof Function&&V.tagNameCheck(e))&&(V.attributeNameCheck instanceof RegExp&&kt(V.attributeNameCheck,t)||V.attributeNameCheck instanceof Function&&V.attributeNameCheck(t,e))||"is"===t&&V.allowCustomizedBuiltInElements&&(V.tagNameCheck instanceof RegExp&&kt(V.tagNameCheck,n)||V.tagNameCheck instanceof Function&&V.tagNameCheck(n))))return!1}else if(me[t]);else if(kt(M,mt(n,P,"")));else if("src"!==t&&"xlink:href"!==t&&"href"!==t||"script"===e||0!==ht(n,"data:")||!de[e])if(X&&!kt(D,mt(n,P,"")));else if(n)return!1;return!0},He=Ct({},["annotation-xml","color-profile","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","missing-glyph"]),Ge=function(e){return!He[pt(e)]&&kt(L,e)},We=function(e){Ue(E.beforeSanitizeAttributes,e,null);const{attributes:t}=e;if(!t||Be(e))return;const r={attrName:"",attrValue:"",keepAttr:!0,allowedAttributes:F,forceKeepAttr:void 0};let o=t.length;for(;o--;){const a=t[o],{name:i,namespaceURI:s,value:l}=a,c=Ee(i),u=l;let p="value"===i?u:gt(u);if(r.attrName=c,r.attrValue=p,r.keepAttr=!0,r.forceKeepAttr=void 0,Ue(E.uponSanitizeAttribute,e,r),p=r.attrValue,!ae||"id"!==c&&"name"!==c||0===ht(p,ie)||(Le(i,e),p=ie+p),Q&&kt(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i,p)){Le(i,e);continue}if("attributename"===c&&ft(p,"href")){Le(i,e);continue}if(r.forceKeepAttr)continue;if(!r.keepAttr){Le(i,e);continue}if(!q&&kt(/\/>/i,p)){Le(i,e);continue}K&&at([N,O,j],(e=>{p=mt(p,e," ")}));const d=Ee(e.nodeName);if($e(d,c,p)){if(_&&"object"==typeof m&&"function"==typeof m.getAttributeType)if(s);else switch(m.getAttributeType(d,c)){case"TrustedHTML":p=_.createHTML(p);break;case"TrustedScriptURL":p=_.createScriptURL(p)}if(p!==u)try{s?e.setAttributeNS(s,i,p):e.setAttribute(i,p),Be(e)?Pe(e):st(n.removed)}catch(t){Le(i,e)}}else Le(i,e)}Ue(E.afterSanitizeAttributes,e,null)},Ye=function(e){let t=null;const n=ze(e);for(Ue(E.beforeSanitizeShadowDOM,e,null);t=n.nextNode();)Ue(E.uponSanitizeShadowNode,t,null),Ve(t),We(t),t.content instanceof i&&Ye(t.content);Ue(E.afterSanitizeShadowDOM,e,null)};return n.sanitize=function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=null,a=null,s=null,c=null;if(xe=!e,xe&&(e="\x3c!--\x3e"),"string"!=typeof e&&!Fe(e)&&"string"!=typeof(e=function(e){switch(typeof e){case"string":return e;case"number":return bt(e);case"boolean":return yt(e);case"bigint":return vt?vt(e):"0";case"symbol":return xt?xt(e):"Symbol()";case"undefined":default:return wt(e);case"function":case"object":{if(null===e)return wt(e);const t=e,n=Ot(t,"toString");if("function"==typeof n){const e=n(t);return"string"==typeof e?e:wt(e)}return wt(e)}}}(e)))throw St("dirty is not a string, aborting");if(!n.isSupported)return e;if(Z||Ie(t),n.removed=[],"string"==typeof e&&(le=!1),le){const t=e.nodeName;if("string"==typeof t){const e=Ee(t);if(!z[e]||$[e])throw St("root node is forbidden and cannot be sanitized in-place")}}else if(e instanceof l)r=Me("\x3c!----\x3e"),a=r.ownerDocument.importNode(e,!0),1===a.nodeType&&"BODY"===a.nodeName||"HTML"===a.nodeName?r=a:r.appendChild(a);else{if(!te&&!K&&!J&&-1===e.indexOf("<"))return _&&re?_.createHTML(e):e;if(r=Me(e),!r)return te?null:re?w:""}r&&ee&&Pe(r.firstChild);const u=ze(le?e:r);for(;s=u.nextNode();)Ve(s),We(s),s.content instanceof i&&Ye(s.content);if(le)return e;if(te){if(K){r.normalize();let e=r.innerHTML;at([N,O,j],(t=>{e=mt(e,t," ")})),r.innerHTML=e}if(ne)for(c=T.call(r.ownerDocument);r.firstChild;)c.appendChild(r.firstChild);else c=r;return(F.shadowroot||F.shadowrootmode)&&(c=C.call(o,c,!0)),c}let p=J?r.outerHTML:r.innerHTML;return J&&z["!doctype"]&&r.ownerDocument&&r.ownerDocument.doctype&&r.ownerDocument.doctype.name&&kt(Kt,r.ownerDocument.doctype.name)&&(p="<!DOCTYPE "+r.ownerDocument.doctype.name+">\n"+p),K&&at([N,O,j],(e=>{p=mt(p,e," ")})),_&&re?_.createHTML(p):p},n.setConfig=function(){Ie(arguments.length>0&&void 0!==arguments[0]?arguments[0]:{}),Z=!0},n.clearConfig=function(){Ne=null,Z=!1},n.isValidAttribute=function(e,t,n){Ne||Ie({});const r=Ee(e),o=Ee(t);return $e(r,o,n)},n.addHook=function(e,t){"function"==typeof t&&lt(E[e],t)},n.removeHook=function(e,t){if(void 0!==t){const n=it(E[e],t);return-1===n?void 0:ct(E[e],n,1)[0]}return st(E[e])},n.removeHooks=function(e){E[e]=[]},n.removeAllHooks=function(){E={afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},n}();const tn=window.wp.url,nn=e=>e&&"string"==typeof e?en.sanitize(e,{USE_PROFILES:{svg:!0,svgFilters:!0}}):"";function rn(e){const t=document.createElement("template");return t.setAttribute("style",e),Object.entries(t.style).filter((([e])=>!/^[0-9]+$/.test(e))).filter((([,e])=>Boolean(e))).reduce(((e,[t,n])=>({...e,[t]:n})),{})}const on=e=>null==e?`${e}`:Object.prototype.toString.call(e).match(/\s([a-z]+)/i)[1].toLowerCase(),an=(0,c.createElement)(Fe.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24"},(0,c.createElement)(Fe.Path,{d:"M15 4H9c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h6c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm.5 14c0 .3-.2.5-.5.5H9c-.3 0-.5-.2-.5-.5V6c0-.3.2-.5.5-.5h6c.3 0 .5.2.5.5v12zm-4.5-.5h2V16h-2v1.5z"})),sn=(0,c.createElement)(Fe.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24"},(0,c.createElement)(Fe.Path,{d:"M17 4H7c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm.5 14c0 .3-.2.5-.5.5H7c-.3 0-.5-.2-.5-.5V6c0-.3.2-.5.5-.5h10c.3 0 .5.2.5.5v12zm-7.5-.5h4V16h-4v1.5z"})),ln=window.wp.hooks,cn="Mobile",un="Tablet",pn="Desktop",dn={},fn=getComputedStyle(document.documentElement);dn[cn]=fn.getPropertyValue("--wp--custom--breakpoint--sm")||"576px",dn[un]=fn.getPropertyValue("--wp--custom--breakpoint--md")||"768px",dn[pn]=fn.getPropertyValue("--wp--custom--breakpoint--lg")||"1024px";const mn={};Object.keys(dn).forEach((e=>{mn[e]=e===cn?"":`@media (min-width: ${dn[e]})`}));const hn=[{icon:an,title:(0,a.__)("Mobile","icon-separator"),device:cn,breakpoint:"sm",mediaQuery:mn[cn]},{icon:sn,title:(0,a.__)("Tablet","icon-separator"),device:un,breakpoint:"md",mediaQuery:mn[un]},{icon:Ue,title:(0,a.__)("Desktop","icon-separator"),device:pn,breakpoint:"lg",mediaQuery:mn[pn]}];function gn(){return hn}function bn(){return(0,l.useSelect)((e=>e("core/editor").getDeviceType()),[])}function yn(){return(0,l.useDispatch)("core/editor").setDeviceType}function vn(){return(0,ln.applyFilters)("boldblocks.breakpoints",["sm","md","lg"])}function xn({fieldName:e,breakpoint:t,setAttributes:n,attributes:r,allBreakpoints:a=vn()}){return i=>{let{[e]:s={}}=r;s=function({breakpoint:e,allBreakpoints:t,fieldValue:n={},newValue:r}){return t.forEach((t=>{t===e?n={...n,[e]:{value:r,inherit:null}}:n[t]&&(0,o.isObject)(n[t])||(n={...n,[t]:{inherit:e}})})),n}({newValue:i,fieldValue:s,breakpoint:t,allBreakpoints:a}),n({[e]:s})}}function wn({fieldName:e,attributes:t,breakpoint:n,defaultValue:r}){const{[e]:a}=t;return function({fieldValue:e,breakpoint:t,defaultValue:n}){if(!e||!(0,o.isObject)(e))return n;const{[t]:{value:r,inherit:a}={}}=e;return(0,o.isUndefined)(r)?a&&e[a]&&!(0,o.isUndefined)(e[a].value)?e[a].value:n:r}({fieldValue:a,breakpoint:n,defaultValue:r})}function kn(e){return e?.gradientSlug||e?.gradientValue?e?.gradientSlug?`var(--wp--preset--gradient--${e.gradientSlug})`:e?.gradientValue:e?.slug?`var(--wp--preset--color--${e.slug})`:e?.value}function Sn(e){if(!yn())return null;const{label:t=(0,a.__)("Change device preview","icon-separator"),isCollapsed:n=!0,deviceTypes:r=gn(),deviceType:s=bn(),setDeviceType:l=yn()}=e,c=(0,o.find)(r,(e=>e.device===s));return(0,Me.jsx)(i.ToolbarGroup,{isCollapsed:n,icon:c?c.icon:Ue,label:t,popoverProps:{variant:"toolbar"},controls:r.map((e=>{const{device:t}=e,r=s.deviceType===t;return{...e,isActive:r,role:n?"menuitemradio":void 0,onClick:(o=t,()=>l(o))};var o}))})}const Tn="http://www.w3.org/2000/svg",An=({instanceId:e,markup:t="",title:n="",description:r="",preserveAspectRatio:o,sanitizeAttribute:a=((e,t)=>t),deprecatedSVGLabelledby:i=!1,...s})=>{const l=(e=>{if(!e)return null;const t=document.createElement("div");return t.innerHTML=nn(e),t.firstElementChild&&"svg"===t.firstElementChild?.nodeName?t.firstElementChild:null})(t);if(!l)return null;if(o&&l.setAttribute("preserveAspectRatio",o),n||r){let t=l.getAttribute("id");t||(t=`svg_block_${e}`,l.setAttribute("id",t));const o=`${t}_title`,a=`${t}_desc`;let s,c;if(i?n&&r?s=`${o} ${a}`:n?s=`${o}`:r&&(s=`${a}`):(n&&(s=`${o}`),r&&(c=`${a}`)),r){const e=document.createElementNS(Tn,"desc");e.setAttribute("id",a),e.textContent=r,l.insertBefore(e,l.firstChild)}if(n){const e=document.createElementNS(Tn,"title");e.setAttribute("id",o),e.textContent=n,l.insertBefore(e,l.firstChild)}s&&l.setAttribute("aria-labelledby",s),c&&l.setAttribute("aria-describedby",c),l.setAttribute("role","img")}const c={},u=l.attributes;if(u&&u.length>0)for(let e=0;e<u.length;e++){let t=u[e].name,n=u[e].value;"class"===t?t="className":"style"===t&&(n=n?rn(n):{}),c[t]=a(t,n)}return(0,Me.jsx)("svg",{...c,...s,dangerouslySetInnerHTML:{__html:l.innerHTML}})};function Cn(e){var t,n,r="";if("string"==typeof e||"number"==typeof e)r+=e;else if("object"==typeof e)if(Array.isArray(e)){var o=e.length;for(t=0;t<o;t++)e[t]&&(n=Cn(e[t]))&&(r&&(r+=" "),r+=n)}else for(n in e)e[n]&&(r&&(r+=" "),r+=n);return r}const En=function(){for(var e,t,n=0,r="",o=arguments.length;n<o;n++)(e=arguments[n])&&(t=Cn(e))&&(r&&(r+=" "),r+=t);return r},Nn=window.wp.notices,On=({label:e=(0,a.__)("Upload SVG","icon-separator"),onChange:t,...n})=>{const{createWarningNotice:r}=(0,l.useDispatch)(Nn.store);return(0,Me.jsx)(i.FormFileUpload,{accept:".svg",variant:"primary",onChange:e=>{const n=e.target.files[0];if("image/svg+xml"!==n.type)r((0,a.__)("Only support SVG format. Please upload a SVG file.","icon-separator"),{type:"snackbar"});else if(n.size>5e5)r((0,a.__)("Max file size is 0.5Mb. Please upload a smaller SVG file.","icon-separator"),{type:"snackbar"});else{const e=new FileReader;e.onload=function(e){t(e.target.result)},e.readAsText(n)}},...n,children:e})},jn=Le.div`
  .svg-input-control {
    &__label {
      font-size: 11px;
      font-weight: 500;
      text-transform: uppercase;
    }

    &__actions {
      display: flex;
      gap: 8px;
      margin: 6px 0;
    }

    &__input {
      margin: 8px 0 4px;

      > * {
        margin-bottom: 0;
      }
    }
  }
`,In=({label:e=(0,a.__)("Input SVG","icon-separator"),inputLabel:t=(0,a.__)("Or input SVG markup","icon-separator"),browseLibraryLabel:n=(0,a.__)("Get icon from library","icon-separator"),uploadLabel:r=(0,a.__)("Upload SVG","icon-separator"),clearLabel:o=(0,a.__)("Clear SVG","icon-separator"),toggleLibraryModal:s,value:l,onChange:c,help:u=(0,Me.jsxs)(Me.Fragment,{children:[(0,a.__)("You can upload an SVG file or input SVG markup directly or choose an icon from the library - a collection of icons from Dashicons, WordPress, Ionicons, Bootstrap Icons.","icon-separator"),(0,Me.jsx)("br",{}),(0,a.__)("We recommend using SVGO to optimize custom SVG files before uploading them. Here is the","icon-separator")," ",(0,Me.jsx)(i.ExternalLink,{href:"https://jakearchibald.github.io/svgomg/",children:(0,a.__)("Web GUI for SVGO","icon-separator")})]}),Actions:p=null,placeholder:d,rows:f=4,className:m,...h})=>(0,Me.jsxs)(jn,{className:En("svg-input-control",m),...h,children:[!!e&&(0,Me.jsx)("div",{className:"svg-input-control__label",children:e}),(0,Me.jsxs)("div",{className:"svg-input-control__actions",children:[s&&(0,Me.jsx)(i.Button,{variant:"primary",size:"small",onClick:()=>s(!0),children:n}),(0,Me.jsx)(On,{label:r,size:"small",onChange:c})]}),(0,Me.jsx)(i.TextareaControl,{label:t,value:l,onChange:c,rows:f,placeholder:d,className:"svg-input-control__input",__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0}),(0,Me.jsxs)("div",{className:"svg-input-control__actions",children:[(0,Me.jsx)(i.Button,{variant:"primary",disabled:!l,size:"small",onClick:()=>c(""),children:o}),p]}),u&&(0,Me.jsx)("div",{className:"svg-input-control__help",children:u})]}),Rn=Le(i.BaseControl)`
  margin-bottom: 8px !important;

  &.is-bold {
    font-weight: 600;
  }

  &.h3 {
    font-size: 13px;
    font-weight: bold;
  }

  .components-base-control__field {
    display: flex;
    align-items: center;
    margin-bottom: 0;
  }

  .components-base-control__label {
    margin-bottom: 0;
  }

  div.components-dropdown {
    min-height: 30px;
    margin-bottom: 0;
    border: 0;

    &:first-of-type {
      margin-left: 10px;
    }

    .components-button {
      min-width: 36px;
      height: 30px;

      &.has-icon {
        min-width: 48px;
      }
    }
  }
`;function Dn({label:e,isResponsive:t=!0,className:n,isBold:r=!1,OtherControls:o=null,...a}){return(0,Me.jsxs)(Rn,{label:e,...a,className:En("label-control",n,{"is-bold":r}),children:[t&&(0,Me.jsx)(Sn,{}),o]})}const Pn=Le.fieldset`
  .components-range-control > .components-base-control__field {
    margin-bottom: 0;
  }
`,Ln={px:{max:1920,step:1},"%":{max:100,step:1},vw:{max:100,step:1},vh:{max:100,step:1},em:{max:100,step:.1},rem:{max:100,step:.1}};function Mn({label:e,hideLabelFromVision:t,placeholder:n,onChange:r,value:o,units:a,unitsProp:l={},size:u="__unstable-large",className:p}){const d=parseFloat(o);l={...Ln,...l};const[f]=(0,s.useSettings)("spacing.units"),m=(0,i.__experimentalUseCustomUnits)({availableUnits:f||["%","px","em","rem","vh","vw"]});a||(a=m);const h=(0,c.useMemo)((()=>(0,i.__experimentalParseQuantityAndUnitFromRawValue)(o)),[o])[1]||a[0]?.value||"px";return(0,Me.jsxs)(Pn,{className:En("unit-range-control",p),children:[!t&&(0,Me.jsx)(i.BaseControl.VisualLabel,{as:"legend",children:e}),(0,Me.jsxs)(i.Flex,{gap:4,children:[(0,Me.jsx)(i.FlexItem,{isBlock:!0,className:"unit-control",children:(0,Me.jsx)(i.__experimentalUnitControl,{placeholder:n,value:o,units:a,onChange:r,onUnitChange:e=>{const[t,n]=(0,i.__experimentalParseQuantityAndUnitFromRawValue)(o);["em","rem"].includes(e)&&"px"===n?r((t/16).toFixed(2)+e):["em","rem"].includes(n)&&"px"===e?r(Math.round(16*t)+e):["vh","vw","%"].includes(e)&&t>100&&r(100+e)},min:l[h]?.min??0,max:l[h]?.max??100,step:l[h]?.step??.1,size:u,__next40pxDefaultSize:!0})}),(0,Me.jsx)(i.FlexItem,{isBlock:!0,className:"range-control",children:(0,Me.jsx)(i.RangeControl,{value:d,min:l[h]?.min??0,max:l[h]?.max??100,step:l[h]?.step??.1,withInputField:!1,onChange:e=>{r([e,h].join(""))},__next40pxDefaultSize:!0})})]})]})}const zn="#1e1e1e",Bn="2px",Fn=Le.div`
  margin-top: 1px;
  margin-left: 1px;

  .components-button {
    margin: -1px 0 0 -1px;
    vertical-align: middle;
    border-radius: 0;
    display: inline-flex;
    box-shadow: inset 0 0 0 ${"1px"} ${zn};

    &:first-of-type {
      border-radius: ${Bn} 0 0 ${Bn};
    }

    &:last-of-type {
      border-radius: 0 ${Bn} ${Bn} 0;
    }

    // The active button should look pressed.
    &.is-primary {
      box-shadow: inset 0 0 0 ${"1px"} ${zn};
    }
  }
`,Un=Le(i.BaseControl)`
  *:empty {
    display: none;
  }
`,Vn=({help:e})=>e?(0,Me.jsx)(Un,{className:"toggle-group__help",help:e}):null,$n=({label:e,value:t,options:n,onChange:r=o.noop,toggleOff:a=!0,isResponsive:s=!1,isMultiple:l=!1,help:c,className:u})=>{const p=e=>l?(t??[]).includes(e):e===t;return(0,Me.jsxs)("div",{className:En("toggle-group-control",u),children:[(0,Me.jsx)(Dn,{label:e,isResponsive:s,isBold:!0}),(0,Me.jsx)(Fn,{"aria-label":e,className:"toggle-group-buttons",children:n.map((({label:e,value:n,disabled:o=!1})=>(0,Me.jsx)(i.Button,{size:"small",variant:p(n)?"primary":void 0,onClick:()=>(e=>{let n=e;p(e)&&a?n=l?(t??[]).filter((t=>t!==e)):void 0:l&&(n=[...t??[],e]),r(n)})(n),disabled:o,children:e},n)))}),(0,Me.jsx)(Vn,{help:c})]})},Hn=({name:e,label:t,value:n={},options:r,onChange:s=o.noop,toggleOff:l=!0,customControlProps:c,help:u,...p})=>{const{label:d=(0,a.__)("Custom","icon-separator"),toggleValue:f="custom",name:m="value",renderControl:h=(({label:e,value:t,onChange:n,...r})=>(0,Me.jsx)(Mn,{label:e,value:t,onChange:n,...r})),...g}=c??{},{[e]:b="",[m]:y}=n;return(0,Me.jsxs)(i.__experimentalVStack,{className:"toggle-group",spacing:2,children:[(0,Me.jsx)($n,{label:t,value:b,options:r,toggleOff:l,onChange:t=>{let r;r=t===f?{...n,[e]:t}:{...n,[e]:t,[m]:t},s(r)},...p}),b===f&&(0,Me.jsx)("div",{className:"toggle-group__custom-control",children:h({label:d,value:y,onChange:e=>{s({...n,[m]:e})},...g})}),(0,Me.jsx)(Vn,{help:u})]})},Gn=Le(s.__experimentalPanelColorGradientSettings)`
  padding: 0 !important;
  margin-top: 0 !important;
  border-top: 0 !important;

  > .first {
    margin-top: 0 !important;
  }

  &.is-inner-control {
    .block-editor-panel-color-gradient-settings__dropdown {
      height: 32px;
      padding: 5px;
    }

    .block-editor-panel-color-gradient-settings__reset {
      margin-top: -4px;
    }

    .block-editor-panel-color-gradient-settings__color-name {
      overflow: visible;
    }
  }

  &.is-hidden-reset {
    .block-editor-panel-color-gradient-settings__reset {
      display: none;
    }
  }
`,Wn=({enableAlpha:e,settings:t,className:n,...r})=>(0,Me.jsx)(Gn,{__experimentalIsRenderedInSidebar:!0,enableAlpha:e,className:En("panel-color-gradient",n),settings:t.map((e=>({...e,clearable:!0}))),...r}),Yn=window.wp.keycodes,Xn=new Map,qn=e=>e&&"string"==typeof e?(Xn.has(e)||Xn.set(e,(e=>e&&"string"==typeof e?nn(e):"")(e)),Xn.get(e)):"",Kn=Le(i.Modal)`
  // Modal content
  .components-modal__content {
    display: flex;
    flex-direction: column;
    // The focus ring of the search control is an outline that draws
    // outside of the control. Reserve the room of the top of the ring,
    // the content clips the children that overflow the box.
    padding: 6px 20px 20px;
    margin-top: 50px;
    margin-bottom: 0;
    overflow: hidden;

    // The content takes the space of the frame of the modal, the grid
    // inside it scrolls between the header and the actions.
    flex: 1 1 auto;
    min-height: 0;
    max-height: 100%;
  }

  // The editor wraps the children of the modal in a container, the box
  // of the library inside it takes the height of the content.
  .components-modal__children-container {
    display: contents;
  }

  // The box of the library below the header of the editor, it takes the
  // height of the content and passes it to the grid.
  .icon-library-content {
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    flex-direction: column;
  }

  // The spinner takes the space of the grid while the icons of the
  // library load, the actions stay at the bottom of the modal.
  .icon-library-loading {
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  // The host of the grid of the icons takes the space between the
  // header of the editor and the actions.
  .icon-library-host {
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    flex-direction: column;
  }

  // The element of the portal of the grid is detached while the modal
  // is closed, it passes the height of the host to the wrapper.
  .icon-library-grid {
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    flex-direction: column;
  }

  // Modal header
  .components-modal__header {
    height: 50px;
    padding: 0 20px;
  }

  // The focus ring of the search control is an outline, it draws outside
  // of the control and the wrapper of the library must not clip it.
  .icon-library-wrapper {
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    flex-direction: column;
    overflow: visible;
    content-visibility: hidden;

    &.is-loading,
    &.show-library {
      content-visibility: visible;
    }
  }

  .icon-filter {
    flex: 0 0 auto;
    flex-wrap: nowrap;
    align-items: flex-start;
    justify-content: flex-start;
    margin-bottom: 20px;

    &__search {
      min-width: 220px;
    }

    .keywords {
      display: flex;
      flex-wrap: wrap;
      margin: 0;
      font-size: 14px;

      > li {
        margin: 0;
      }

      .keyword-label {
        font-weight: 500;
      }

      span {
        display: block;
        padding: 3px 5px;
      }

      .keyword:not( .is-selected ) {
        color: var( --wp-admin-theme-color, #007cba );
        cursor: pointer;
      }

      .is-selected {
        font-weight: 500;
        pointer-events: none;
      }
    }

    @media ( max-width: 781px ) {
      flex-wrap: wrap;

      &__search {
        width: 100%;
      }

      &__keywords {
        margin-top: 8px;
        margin-left: 0 !important;
      }
    }
  }

  // The search control of the editor is styled with the cache of the
  // iframe of the canvas, the modal is rendered into the document of the
  // editor and the classes of the cache do not apply to it. The layout of
  // the control is repeated here, it keeps the layout of the editor on
  // every version of WordPress.
  .components-search-control {
    width: 100%;

    > * {
      margin-bottom: 0;
    }

    .components-input-control__container {
      position: relative;
      display: flex;
      align-items: center;
      width: 100%;
      height: 40px;
      background: #fff;
      border-radius: 2px;
    }

    // The prefix and the suffix stretch with the height of the control
    // and center the icons. The line box of the wrappers of WordPress
    // 7.1 is taller than the icons, it draws them above the center.
    .components-input-control__prefix,
    .components-input-control__suffix {
      display: flex;
      flex: 0 0 auto;
      align-items: center;
      align-self: stretch;
      justify-content: center;
    }

    .components-input-control__prefix {
      pointer-events: none;
    }

    // WordPress 7.2 pads the wrappers of the icons by 12px, it insets
    // the icon and the clear button by the same amount. WordPress 7.1
    // does not have the padding, the two icons draw at the edges of the
    // control and they are not aligned with each other.
    .components-input-control-prefix-wrapper,
    .components-input-control-suffix-wrapper {
      display: flex;
      align-items: center;
    }

    .components-input-control-prefix-wrapper {
      padding-inline-start: 12px;
    }

    .components-input-control-suffix-wrapper {
      padding-inline-end: 12px;
    }

    .components-input-control__input {
      flex: 1 1 auto;
      min-width: 0;
      height: 40px;
      margin: 0;
      padding: 0 4px;
      background: transparent;
      border: 0;
      border-radius: 0;
      box-shadow: none;
      outline: none;
      font-size: 13px;

      // The browser shows a clear button of its own in a search input,
      // the control already has a reset button in the suffix.
      &::-webkit-search-decoration,
      &::-webkit-search-cancel-button,
      &::-webkit-search-results-button,
      &::-webkit-search-results-decoration {
        -webkit-appearance: none;
        appearance: none;
      }
    }

    .components-input-control__backdrop {
      position: absolute;
      inset: 0;
      border: 1px solid #8d8d8d;
      border-radius: 2px;
      pointer-events: none;
    }

    .components-input-control__container:hover
      .components-input-control__backdrop {
      border-color: #1e1e1e;
    }

    // WordPress 7.2 draws the focus of the input controls with an
    // outline. Use an outline here too, a border and a box shadow would
    // draw a second focus ring on newer versions of WordPress.
    .components-input-control__container:focus-within
      .components-input-control__backdrop {
      outline: var( --wp-admin-border-width-focus, 2px ) solid
        var( --wp-admin-theme-color, #007cba );
      outline-offset: var( --wp-admin-border-width-focus, 2px );
    }
  }

  // Icons list
  .icon-library {
    display: grid;
    grid-template-columns: repeat( auto-fit, minmax( 9em, 1fr ) );
    grid-auto-rows: max-content;
    gap: 0.5em;
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;

    /* box-shadow: inset 0 0 2px rgba(0, 0, 0, 0.4); */

    svg {
      width: 4em;
      height: 4em;
    }

    .title {
      max-height: 1.7em;
      font-size: 0.85em;
      line-height: 1.5;
      text-align: center;
      word-break: break-word;
    }

    > * {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 1.5em 1em;
      overflow: hidden;
      border: 1px solid #ddd;
      border-radius: 4px;
      cursor: pointer;
    }

    .selected {
      background-color: #ccc;
    }

    &:empty::before {
      display: block;
      width: 100%;
      padding: 2rem;
      text-align: center;
      content: attr( data-empty );
      border: 1px solid #ddd;
      border-radius: 4px;
    }
  }

  // Pagination
  .pagination {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 8px 0;
    font-size: 1.5em;

    > li {
      margin: 0 5px;

      &:only-child {
        display: none;
      }

      &.active {
        a {
          color: #3c434a;
        }
      }

      &:not( .active ) {
        a {
          cursor: pointer;
        }
      }

      &.ellipsis span {
        display: block;
        padding: 5px 10px;
        color: #757575;
      }
    }

    a {
      display: block;
      padding: 5px 10px;
    }
  }

  // The actions keep their height, the grid takes the space that is
  // left above them.
  .icon-submit {
    flex: 0 0 auto;
    margin-top: 12px;
  }
`,Qn=[],Jn=[],Zn=({name:e,title:t,categories:n,tags:r})=>[e,t,Array.isArray(n)?n.join(" "):n,Array.isArray(r)?r.join(" "):r].filter(Boolean).join(" ").toLowerCase(),er=(0,c.memo)((function({item:e,isSelected:t,onSelect:n}){const{name:r,title:o,safeIcon:a,categories:i,tags:s,provider:l}=e;return(0,Me.jsxs)("div",{"data-name":r,"data-categories":i,"data-tags":s,"data-provider":l,className:En({selected:t}),onClick:t=>n(e,t),children:[(0,Me.jsx)("div",{dangerouslySetInnerHTML:{__html:a},className:"icon"}),(0,Me.jsx)("span",{className:"title",children:o})]})})),tr=(0,c.memo)((function({icons:e,selectedIcon:t,onSelect:n}){return e.map(((e,r)=>(0,Me.jsx)(er,{item:e,isSelected:t===e.safeIcon,onSelect:n},(0,tn.cleanForSlug)(`${e.provider}-${e.name}-${r}`))))})),nr=(0,c.memo)((function({title:e=(0,a.__)("Icon library","icon-separator"),isModalOpen:t=!1,setIsModalOpen:n,icons:r,keywords:s=Qn,value:l="",onSubmit:u=o.noop,onCancel:p=o.noop,className:d}){const[f,m]=(0,c.useState)(l),h=!f;(0,c.useEffect)((()=>{m(l)}),[l]);const g=(0,c.useRef)(null),b=(0,c.useRef)(null),y=r&&!!r.length,v=y&&t,x=(0,c.useRef)(null);x.current||(x.current=document.createElement("div"),x.current.className="icon-library-grid");const _=(0,c.useRef)(!1);t&&(_.current=!0);const w=(0,c.useRef)(null);(0,c.useEffect)((()=>{v&&w.current?.focus()}),[v]);const k=(0,c.useRef)(null),[S,T]=(0,c.useState)(""),[A,C]=(0,c.useState)(""),[E,N]=(0,c.useState)(1),O=(0,c.useRef)(null),j=(0,c.useMemo)((()=>(r??[]).map(Zn)),[r]),I=(0,c.useMemo)((()=>{const e=A.trim().toLowerCase();return e?(r??[]).filter(((t,n)=>j[n]?.includes(e))):r??[]}),[r,j,A]),R=Math.max(1,Math.ceil(I.length/120)),D=Math.min(E,R),[P,L]=(0,c.useState)(!1);(0,c.useEffect)((()=>{if(!y||P)return;const e=setTimeout((()=>L(!0)),1200);return()=>clearTimeout(e)}),[y,P]);const M=(0,c.useCallback)((e=>{N(e),b.current&&(b.current.scrollTop=0)}),[]),z=(0,c.useCallback)((e=>{C(e),N(1),b.current&&(b.current.scrollTop=0)}),[]),B=(0,c.useCallback)((e=>{T(e),O.current&&(clearTimeout(O.current),O.current=null),e.trim()?O.current=setTimeout((()=>{O.current=null,z(e)}),150):z(e)}),[z]),F=(0,c.useCallback)((e=>{O.current&&(clearTimeout(O.current),O.current=null),T(e),z(e)}),[z]);(0,c.useEffect)((()=>()=>{O.current&&clearTimeout(O.current)}),[]);const U=(0,c.useCallback)((()=>{n(!1),p()}),[n,p]),V=(0,c.useCallback)(((e,t)=>{2===t?.detail?(u(e.safeIcon),U()):m(e.safeIcon)}),[u,U]),$=y&&(P||_.current),H=(0,c.useMemo)((()=>{if(!$)return Jn;const e=120*(D-1);return I.slice(e,e+120)}),[$,I,D]),G=(0,c.useMemo)((()=>H.slice(0,16).map((e=>({...e,safeIcon:qn(e.icon)})))),[H]),[W,Y]=(0,c.useState)({pageIcons:null,icons:Jn}),X=W.pageIcons===H?W.icons:Jn,q=(0,c.useMemo)((()=>G.concat(X)),[G,X]);(0,c.useEffect)((()=>{if(H.length<=16)return;let e,t=!1,n=16;const r=()=>{if(t)return;const o=Math.min(n+16,H.length),a=H.slice(n,o).map((e=>({...e,safeIcon:qn(e.icon)})));n=o,Y((e=>e.pageIcons===H?{pageIcons:H,icons:e.icons.concat(a)}:{pageIcons:H,icons:a})),n<H.length&&(e=setTimeout(r,0))};return e=setTimeout(r,0),()=>{t=!0,clearTimeout(e)}}),[H]);const K=(0,c.useMemo)((()=>((e,t)=>{if(t<=7)return Array.from({length:t},((e,t)=>t+1));const n=Math.max(2,e-2),r=Math.min(t-1,e+2),o=[1];n>2&&o.push("ellipsis");for(let e=n;e<=r;e++)o.push(e);return r<t-1&&o.push("ellipsis"),o.push(t),o})(D,R)),[D,R]),Q=(0,c.useMemo)((()=>$?(0,Me.jsxs)("div",{ref:g,id:"icon-library",className:"icon-library-wrapper show-library",children:[(0,Me.jsxs)(i.Flex,{className:"icon-filter",children:[(0,Me.jsx)(i.FlexItem,{className:"icon-filter__search",children:(0,Me.jsx)(i.SearchControl,{ref:w,placeholder:(0,a.__)("Search icon…","icon-separator"),value:S,onChange:B,className:"js-search-icons"})}),(0,Me.jsx)(i.FlexItem,{className:"icon-filter__keywords",children:s&&!!s.length&&(0,Me.jsxs)("ul",{className:"keywords",children:[(0,Me.jsx)("li",{children:(0,Me.jsx)("span",{className:"keyword-label",children:(0,a.__)("Quick search:","icon-separator")})}),s.map((e=>(0,Me.jsx)("li",{children:(0,Me.jsx)("span",{className:En("keyword",{"is-selected":e===S}),onClick:()=>F(e),children:e})},e)))]})})]}),(0,Me.jsx)("div",{ref:b,className:"icon-library list","data-empty":(0,a.__)("Nothing found, try searching again.","icon-separator"),children:(0,Me.jsx)(tr,{icons:q,selectedIcon:f,onSelect:V})}),(0,Me.jsx)("ul",{className:"pagination",children:K.map(((e,t)=>"ellipsis"===e?(0,Me.jsx)("li",{className:"ellipsis",children:(0,Me.jsx)("span",{children:"..."})},`ellipsis-${t}`):(0,Me.jsx)("li",{className:En({active:e===D}),children:(0,Me.jsx)("a",{className:"page",href:`#page-${e}`,"aria-label":(0,a.sprintf)(/* translators: %d: the number of the page. */ /* translators: %d: the number of the page. */
(0,a.__)("Page %d","icon-separator"),e),"aria-current":e===D?"page":void 0,onClick:t=>{t.preventDefault(),M(e)},children:e})},e)))})]}):null),[$,q,S,f,s,V,F,M,D,K]),J=(0,c.useMemo)((()=>Q?(0,c.createPortal)(Q,x.current):null),[Q]);return(0,Me.jsxs)(Me.Fragment,{children:[J,t?(0,Me.jsx)(Kn,{title:e,closeLabel:(0,a.__)("Close","icon-separator"),onRequestClose:()=>U(),className:En("icon-libary-modal",d),isFullScreen:!0,onKeyDown:e=>{if(e.keyCode===Yn.ENTER&&!h){const t=w.current?.ownerDocument.activeElement,n=t?.nodeName?.toLowerCase()??"";t===w.current||"button"===n&&t!==k.current||(e.preventDefault(),u(f),U())}},children:(0,Me.jsxs)("div",{className:"icon-library-content",children:[y?(0,Me.jsx)("div",{className:"icon-library-host",ref:e=>{e&&x.current&&x.current.parentNode!==e&&e.appendChild(x.current)}}):(0,Me.jsx)("div",{className:"icon-library-loading",children:(0,Me.jsx)(i.Spinner,{})}),(0,Me.jsxs)(i.Flex,{className:"icon-submit",children:[(0,Me.jsx)(i.FlexItem,{children:(0,Me.jsx)(i.Button,{variant:"secondary",onClick:()=>U(),children:(0,a.__)("Cancel","icon-separator")})}),(0,Me.jsx)(i.FlexItem,{children:(0,Me.jsx)(i.Button,{disabled:h,variant:"primary",type:"submit",ref:k,onClick:()=>{u(f),U()},children:(0,a.__)("Insert icon","icon-separator")})})]})]})}):null]})}));function rr(e){var t,n,r="";if("string"==typeof e||"number"==typeof e)r+=e;else if("object"==typeof e)if(Array.isArray(e)){var o=e.length;for(t=0;t<o;t++)e[t]&&(n=rr(e[t]))&&(r&&(r+=" "),r+=n)}else for(n in e)e[n]&&(r&&(r+=" "),r+=n);return r}const or=function(){for(var e,t,n=0,r="",o=arguments.length;n<o;n++)(e=arguments[n])&&(t=rr(e))&&(r&&(r+=" "),r+=t);return r};function ar(e){return t=e,t?.includes&&("0"===t||t.includes("var:preset|spacing|"))?function(e){if(!e)return;const t=e.match(/var:preset\|spacing\|(.+)/);return t?`var(--wp--preset--spacing--${t[1]})`:e}(e):e+"";var t}function ir(e){const{margin:t}=e;let n={};return He(t)&&Object.keys(t).forEach((e=>{const{value:r,inherit:a}=t[e];if((0,o.isUndefined)(r)){if(a&&(0,o.isString)(a)){const{value:r}=t[a]??{};if(He(r)){const{top:t,bottom:o}=r;t&&(n={...n,[`--bb--margin-top--${e}`]:`var(--bb--margin-top--${a})`}),o&&(n={...n,[`--bb--margin-bottom--${e}`]:`var(--bb--margin-bottom--${a})`})}}}else if(He(r)){const{top:t,bottom:o}=r;t&&(n={...n,[`--bb--margin-top--${e}`]:ar(t)}),o&&(n={...n,[`--bb--margin-bottom--${e}`]:ar(o)})}})),n}function sr(e){const{attributes:t}=e;let n={};return n={...ir(t)},n}function lr(e){const{width:t}=e;let n={};return He(t)&&Object.keys(t).forEach((e=>{const{value:{value:r}={},inherit:a}=t[e];if((0,o.isUndefined)(r)){if(a&&(0,o.isString)(a)){const{value:r}=t[a]??{};r&&(n={...n,[`--bb--width--${e}`]:`var(--bb--width--${a})`})}}else r&&(n={...n,[`--bb--width--${e}`]:r+""})})),n}function cr(e){const{attributes:t,attributes:{iconWidth:{value:n="1em"}={},iconSpacing:{value:r=".5em"}={},iconFillColor:a,iconStrokeColor:i,border:s={width:"1px",style:"solid"},deprecatedCSSColorV1:l}}=e;let c={};const u=l?kn:Xe;c={...c,...lr(t)},c["--bb-border"]=((e,t=Xe)=>{const n=[];if((0,o.isObject)(e)){const{width:r,style:a,color:i}=e;!Ge(r)&&(0,o.isString)(r)&&n.push(r),!Ge(a)&&(0,o.isString)(a)&&n.push(a),(!Ge(i)&&(0,o.isString)(i)||(0,o.isObject)(i))&&n.push(t(i))}return n.join(" ").trim()})(s,u),c["--bb--icon-width"]=n,c["--bb--icon-spacing"]=r;const p=u(a);p&&(c["--bb--icon-fill-color"]=p);const d=u(i);return d&&(c["--bb--icon-stroke-color"]=d),c}const ur=["flower","star","gear","sharp","shape","arrow","diamond","circle","heart","sign","shield","man","person","car","logo","alert","smile","bell","outline"],pr="1em",dr=".5em",fr={width:"100%",value:"100%"},mr={width:"1px",style:"solid"},hr=e=>{const{icon:t,iconPosition:n="center",justifyAlignment:r="center",ariaHidden:o=!0}=e;return(0,Me.jsx)("div",{className:or("wp-block-boldblocks-icon-separator__inner",`icon-${n}`,`is-align-${r}`),style:{...cr({attributes:e})},children:(0,Me.jsx)(An,{"aria-hidden":o?"true":void 0,markup:t})})},gr="boldblocks/icon-separator";(e=>{let t=null;const n=(0,l.createReduxStore)(e,{selectors:{getIconLibrary:e=>e?.icons??[]},actions:{loadIconLibrary:e=>async({select:n,dispatch:r})=>{if(!e)return;const o=n.getIconLibrary();return o&&o.length?o:t||(t=$e()({path:e}).then((e=>(e?.success&&r({type:"UPDATE_ICONS",payload:e?.data??[]}),e?.data??[]))).finally((()=>{t=null})),t)}},reducer:(e={icons:[]},t)=>"UPDATE_ICONS"===t.type?{...e,icons:t.payload}:e});(0,l.select)(e)||(0,l.register)(n)})(gr);const br=(e=!0,t)=>n=>{let r=n;if(n&&"object"===on(n)&&n?.color){let a=n.color;const i=on(a);e?"object"===i&&(a=a?.value):"string"===i&&(a=((e,t)=>(0,o.isString)(e)?{value:e,slug:(0,s.getColorObjectByColorValue)(t,e)?.slug}:(0,o.isObject)(e)?e??{}:{})(a,t)),r={...n,color:a}}return r},yr=JSON.parse('{"$schema":"https://schemas.wp.org/trunk/block.json","apiVersion":3,"name":"boldblocks/icon-separator","title":"Icon Separator","category":"design","description":"A simple horizontal separator with icon.","keywords":["separator","icon","divider","svg","image"],"attributes":{"icon":{"type":"string"},"iconWidth":{"type":"object"},"iconSpacing":{"type":"object"},"iconPosition":{"type":"string"},"iconFillColor":{"type":"object"},"iconStrokeColor":{"type":"object"},"width":{"type":"object"},"margin":{"type":"object"},"justifyAlignment":{"type":"string"},"border":{"type":"object","default":{"width":"1px","style":"solid"}}},"supports":{"html":false,"align":true,"interactivity":{"clientNavigation":true}},"textdomain":"icon-separator","editorScript":"file:./index.js","style":"file:./style-index.css"}'),vr=e=>({...yr.attributes,deprecatedCSSColorV1:{type:"boolean",default:e}}),xr=e=>{const{className:t,attributes:n}=e;return(0,Me.jsx)("div",{...s.useBlockProps.save({className:t,style:sr(e),role:"separator"}),children:(0,Me.jsx)(hr,{ariaHidden:!1,...n})})},_r=[{attributes:vr(!0),save(e){const{className:t,attributes:n}=e;return(0,Me.jsx)("div",{...s.useBlockProps.save({className:t,style:sr(e)}),children:(0,Me.jsx)(hr,{ariaHidden:!1,...n})})}},{attributes:vr(!0),save:xr},{attributes:vr(!1),save:xr}];var wr,kr;function Sr(){return Sr=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Sr.apply(this,arguments)}const Tr={from:[{type:"block",blocks:["core/separator"],transform:e=>{const{align:t,backgroundColor:n,style:{color:o={}}={}}=e;let a,i;return n?a={slug:n}:o?.background&&(a={value:o?.background}),a&&(i={width:"2px",style:"solid",color:a}),(0,r.createBlock)(yr.name,{align:t,border:i})}}],to:[{type:"block",blocks:["core/separator"],transform:e=>{const{align:t,border:{color:n={}}={}}=e;let o,a;return n?.slug&&(o=n.slug),n?.value&&(a={color:{background:n?.value}}),(0,r.createBlock)("core/separator",{align:t,backgroundColor:o,style:a})}}]};(0,r.registerBlockType)(yr,{icon:function(e){return p.createElement("svg",Sr({width:24,height:24,viewBox:"0 0 512 512"},e),wr||(wr=p.createElement("path",{stroke:"currentColor",strokeLinejoin:"round",strokeWidth:2,d:"M320.548 242.088h-49.564L256 195.487l-14.984 46.6h-49.564l40.342 27.962-15.56 46.6L256 287.525l39.766 29.126-15.56-46.601z"})),kr||(kr=p.createElement("path",{fill:"none",stroke:"#000",strokeWidth:5,d:"M-.786 256.068h160m193.572 0h160"})))},example:{attributes:{icon:'<svg class="bb-icon bb-icon--star-filled" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="m10 1 3 6 6 .75-4.12 4.62L16 19l-6-3-6 3 1.13-6.63L1 7.75 7 7z"></path></svg>'}},deprecated:_r,transforms:Tr,edit:function(e){const{attributes:t,setAttributes:n,name:u,clientId:p,isSelected:d}=e,{icon:f,iconWidth:m={iconWidth:pr,value:pr},iconSpacing:h={iconSpacing:dr,value:dr},iconPosition:g="center",justifyAlignment:b="center",width:y,border:v=mr}=t,x=vn(),_=function(){let e="";switch(bn()){case cn:e="sm";break;case un:e="md";break;case pn:e="lg";break;default:e="sm"}return e}(),{colors:w,allColors:k}=We(),[S,T]=Ye("iconFillColor",k),[A,C]=Ye("iconStrokeColor",k),E=(0,l.useSelect)((e=>e(r.store).getBlockVariations(u).length>0),[u]),[N,O]=(0,c.useState)(!1),[j,I]=((e,t)=>{const[r,o]=(0,c.useState)(e);return(0,c.useEffect)((()=>{const t=nn(r);e!==t&&n({icon:t})}),[e,r]),[r,o]})(f),R=(({isloadData:e,storeName:t,apiPath:n})=>{const{loadIconLibrary:r}=(0,l.useDispatch)(t),[o,a]=(0,c.useState)([]);return(0,c.useEffect)((()=>{if(!e||o.length)return;let t=!1;return r(n).then((e=>{t||a(e??[])})).catch((()=>{t||a([])})),()=>{t=!0}}),[e,o.length,n,r]),o})({isloadData:N,storeName:gr,apiPath:"icon-separator/v1/getIconLibrary"}),D=(0,c.useRef)(!1);(0,c.useEffect)((()=>{d&&!D.current&&(D.current=!0,(0,l.dispatch)(gr).loadIconLibrary("icon-separator/v1/getIconLibrary"))}),[d]);const P=wn({fieldName:"margin",attributes:t,breakpoint:_}),L=wn({fieldName:"width",attributes:t,breakpoint:_,defaultValue:fr}),M=br(!0,k)(v),z=(e=>(0,c.useMemo)((()=>(0,Me.jsx)(hr,{...e})),[e]))(t),B=(0,s.useBlockProps)({style:sr(e)}),F=(0,a.__)("Icon width","icon-separator"),U=(0,a.__)("Icon spacing","icon-separator"),V=(0,a.__)("Icon position","icon-separator"),$=(0,a.__)("Icon color","icon-separator"),H=(0,a.__)("Margin"),G=(0,a.__)("Width","icon-separator"),W=(0,a.__)("Line style","icon-separator"),Y=(0,a.__)("Justify alignment","icon-separator");return(0,Me.jsxs)(Me.Fragment,{children:[(0,Me.jsx)(nr,{title:(0,a.__)("Icon library","icon-separator"),isModalOpen:N,setIsModalOpen:O,icons:R,onSubmit:I,value:j,keywords:ur}),(0,Me.jsx)("div",{...B,children:(0,o.isUndefined)(f)&&E?(0,Me.jsx)(Me.Fragment,{children:(0,Me.jsx)(Be,{name:u,setAttributes:n,clientId:p,allowSkip:!0,footer:(0,Me.jsx)(i.Button,{variant:"primary",onClick:()=>{O(!0)},children:(0,a.__)("Get icon from library","icon-separator")})})}):z}),d&&(0,Me.jsxs)(Me.Fragment,{children:[(0,Me.jsxs)(s.BlockControls,{children:[(0,Me.jsx)(s.JustifyToolbar,{allowedControls:["left","center","right"],value:b,onChange:e=>n({justifyAlignment:e})}),(0,Me.jsx)(Sn,{})]}),(0,Me.jsxs)(s.InspectorControls,{group:"settings",children:[(0,Me.jsxs)(i.__experimentalToolsPanel,{label:(0,a.__)("Icon settings","icon-separator"),resetAll:()=>{I(""),n({iconWidth:{iconWidth:pr,value:pr},iconSpacing:{iconSpacing:dr,value:dr},iconPosition:"center",iconFillColor:null,iconStrokeColor:null})},children:[(0,Me.jsx)(i.__experimentalToolsPanelItem,{label:(0,a.__)("Icon","icon-separator"),hasValue:()=>!!f,onDeselect:()=>I(""),isShownByDefault:!0,children:(0,Me.jsx)(In,{value:j,label:(0,a.__)("Input icon","icon-separator"),uploadLabel:(0,a.__)("Upload SVG icon","icon-separator"),inputLabel:(0,a.__)("Or input SVG icon markup","icon-separator"),onChange:I,toggleLibraryModal:O,rows:6,placeholder:(0,a.__)("Input SVG markup…","icon-separator")})}),!!f&&(0,Me.jsxs)(Me.Fragment,{children:[(0,Me.jsx)(i.__experimentalToolsPanelItem,{label:F,hasValue:()=>!!m&&(m?.iconWidth!==pr||m?.value!==pr),onDeselect:()=>n({iconWidth:{iconWidth:pr,value:pr}}),isShownByDefault:!0,children:(0,Me.jsx)(Hn,{name:"iconWidth",label:F,options:[{value:"1em",label:"1em"},{value:"2em",label:"2em"},{value:"3em",label:"3em"},{value:"custom",label:(0,a.__)("Custom")}],value:m,onChange:e=>n({iconWidth:e}),isResponsive:!1})}),(0,Me.jsx)(i.__experimentalToolsPanelItem,{label:U,hasValue:()=>!!h&&(h?.iconSpacing!==dr||h?.value!==dr),onDeselect:()=>n({iconSpacing:{iconSpacing:dr,value:dr}}),isShownByDefault:!0,children:(0,Me.jsx)(Hn,{name:"iconSpacing",label:U,options:[{value:".5em",label:".5em"},{value:"1em",label:"1em"},{value:"2em",label:"2em"},{value:"custom",label:(0,a.__)("Custom")}],value:h,onChange:e=>n({iconSpacing:e}),isResponsive:!1})}),(0,Me.jsx)(i.__experimentalToolsPanelItem,{label:V,hasValue:()=>"center"!==g,onDeselect:()=>n({iconPosition:"center"}),isShownByDefault:!0,children:(0,Me.jsx)($n,{label:V,options:[{value:"left",label:(0,a.__)("Left")},{value:"center",label:(0,a.__)("Center")},{value:"right",label:(0,a.__)("Right")}],value:g,onChange:e=>n({iconPosition:e}),isResponsive:!1})}),(0,Me.jsxs)(i.__experimentalToolsPanelItem,{label:$,hasValue:()=>!(0,o.isEmpty)(S)&&S?.value||!(0,o.isEmpty)(A)&&A?.value,onDeselect:()=>{T(""),C("")},isShownByDefault:!0,children:[(0,Me.jsx)(Dn,{label:$,isResponsive:!1,isBold:!0}),(0,Me.jsx)(Wn,{enableAlpha:!0,settings:[{label:(0,a.__)("Fill color","icon-separator"),onColorChange:T,colorValue:S?.value},{label:(0,a.__)("Stroke color","icon-separator"),onColorChange:C,colorValue:A?.value}]})]})]})]}),(0,Me.jsxs)(i.__experimentalToolsPanel,{label:(0,a.__)("Separator settings","icon-separator"),resetAll:()=>{n({margin:{},width:{},border:mr})},children:[(0,Me.jsxs)(i.__experimentalToolsPanelItem,{label:H,hasValue:()=>!(0,o.isEmpty)(P),onDeselect:()=>n({margin:{}}),isShownByDefault:!0,children:[(0,Me.jsx)(Dn,{label:H,isResponsive:!0}),(0,Me.jsx)(s.__experimentalSpacingSizesControl,{label:(0,a.__)("Top and Bottom","icon-separator"),values:P,onChange:xn({fieldName:"margin",setAttributes:n,attributes:t,breakpoint:_,allBreakpoints:x}),sides:["top","bottom"]})]}),(0,Me.jsx)(i.__experimentalToolsPanelItem,{label:G,hasValue:()=>!(0,o.isEmpty)(y),onDeselect:()=>n({width:{}}),isShownByDefault:!1,children:(0,Me.jsx)(Hn,{name:"width",label:G,options:[{value:"100%",label:"100%"},{value:"75%",label:"3/4"},{value:"50%",label:"1/2"},{value:"33.33333%",label:"1/3"},{value:"25%",label:"1/4"},{value:"custom",label:(0,a.__)("Custom")}],value:L,onChange:xn({fieldName:"width",setAttributes:n,attributes:t,breakpoint:_,allBreakpoints:x}),isResponsive:!0})}),(0,Me.jsx)(i.__experimentalToolsPanelItem,{label:W,hasValue:()=>M&&(M?.width!==mr.width||M?.style!==mr.style||M?.color),onDeselect:()=>n({border:mr}),isShownByDefault:!1,children:(0,Me.jsx)(i.__experimentalBorderControl,{colors:w,label:W,value:M,onChange:e=>n({border:br(!1,k)(e)}),enableAlpha:!0,enableStyle:!0,__unstablePopoverProps:{placement:"left-start",offset:40,shift:!0},__experimentalIsRenderedInSidebar:!0})}),(0,Me.jsx)(i.__experimentalToolsPanelItem,{label:Y,hasValue:()=>!b||"center"!==b,onDeselect:()=>n({justifyAlignment:"center"}),isShownByDefault:!1,children:(0,Me.jsx)($n,{label:Y,options:[{value:"left",label:(0,a.__)("Left")},{value:"center",label:(0,a.__)("Center")},{value:"right",label:(0,a.__)("Right")}],value:b,onChange:e=>n({justifyAlignment:e}),isResponsive:!1})})]})]})]})]})},save:function(e){const{className:t,attributes:n}=e;return(0,Me.jsx)("div",{...s.useBlockProps.save({className:t,style:sr(e),role:"separator"}),children:(0,Me.jsx)(hr,{...n})})}})},625(e){e.exports=function e(t,n){if(t===n)return!0;if(t&&n&&"object"==typeof t&&"object"==typeof n){if(t.constructor!==n.constructor)return!1;var r,o,a;if(Array.isArray(t)){if((r=t.length)!=n.length)return!1;for(o=r;0!=o--;)if(!e(t[o],n[o]))return!1;return!0}if(t instanceof Map&&n instanceof Map){if(t.size!==n.size)return!1;for(o of t.entries())if(!n.has(o[0]))return!1;for(o of t.entries())if(!e(o[1],n.get(o[0])))return!1;return!0}if(t instanceof Set&&n instanceof Set){if(t.size!==n.size)return!1;for(o of t.entries())if(!n.has(o[0]))return!1;return!0}if(ArrayBuffer.isView(t)&&ArrayBuffer.isView(n)){if((r=t.length)!=n.length)return!1;for(o=r;0!=o--;)if(t[o]!==n[o])return!1;return!0}if(t.constructor===RegExp)return t.source===n.source&&t.flags===n.flags;if(t.valueOf!==Object.prototype.valueOf)return t.valueOf()===n.valueOf();if(t.toString!==Object.prototype.toString)return t.toString()===n.toString();if((r=(a=Object.keys(t)).length)!==Object.keys(n).length)return!1;for(o=r;0!=o--;)if(!Object.prototype.hasOwnProperty.call(n,a[o]))return!1;for(o=r;0!=o--;){var i=a[o];if(!e(t[i],n[i]))return!1}return!0}return t!=t&&n!=n}}},n={};function r(e){var o=n[e];if(void 0!==o)return o.exports;var a=n[e]={exports:{}};return t[e](a,a.exports,r),a.exports}r.m=t,e=[],r.O=(t,n,o,a)=>{if(!n){var i=1/0;for(u=0;u<e.length;u++){for(var[n,o,a]=e[u],s=!0,l=0;l<n.length;l++)(!1&a||i>=a)&&Object.keys(r.O).every((e=>r.O[e](n[l])))?n.splice(l--,1):(s=!1,a<i&&(i=a));if(s){e.splice(u--,1);var c=o();void 0!==c&&(t=c)}}return t}a=a||0;for(var u=e.length;u>0&&e[u-1][2]>a;u--)e[u]=e[u-1];e[u]=[n,o,a]},r.n=e=>{var t=e&&e.__esModule?()=>e.default:()=>e;return r.d(t,{a:t}),t},r.d=(e,t)=>{for(var n in t)r.o(t,n)&&!r.o(e,n)&&Object.defineProperty(e,n,{enumerable:!0,get:t[n]})},r.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),(()=>{var e={57:0,350:0};r.O.j=t=>0===e[t];var t=(t,n)=>{var o,a,[i,s,l]=n,c=0;if(i.some((t=>0!==e[t]))){for(o in s)r.o(s,o)&&(r.m[o]=s[o]);if(l)var u=l(r)}for(t&&t(n);c<i.length;c++)a=i[c],r.o(e,a)&&e[a]&&e[a][0](),e[a]=0;return r.O(u)},n=globalThis.webpackChunkicon_separator=globalThis.webpackChunkicon_separator||[];n.forEach(t.bind(null,0)),n.push=t.bind(null,n.push.bind(n))})();var o=r.O(void 0,[350],(()=>r(819)));o=r.O(o)})();