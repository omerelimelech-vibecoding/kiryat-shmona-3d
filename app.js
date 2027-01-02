(()=>{var mn=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var xg=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function vg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function yg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ta(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Fp(){let n=ta("canvas");return n.style.display="block",n}function hf(...n){let t="THREE."+n.shift();to?to("log",t,...n):console.log(t,...n)}function Op(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Me(...n){n=Op(n);let t="THREE."+n.shift();if(to)to("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Se(...n){n=Op(n);let t="THREE."+n.shift();if(to)to("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ci(...n){let t=n.join(" ");t in dd||(dd[t]=!0,Me(...n))}function zp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function xo(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($n[n&255]+$n[n>>8&255]+$n[n>>16&255]+$n[n>>24&255]+"-"+$n[t&255]+$n[t>>8&255]+"-"+$n[t>>16&15|64]+$n[t>>24&255]+"-"+$n[e&63|128]+$n[e>>8&255]+"-"+$n[e>>16&255]+$n[e>>24&255]+$n[i&255]+$n[i>>8&255]+$n[i>>16&255]+$n[i>>24&255]).toLowerCase()}function Le(n,t,e){return Math.max(t,Math.min(e,n))}function uf(n,t){return(n%t+t)%t}function Mg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function bg(n,t,e){return n!==t?(e-n)/(t-n):0}function Zo(n,t,e){return(1-e)*n+e*t}function Sg(n,t,e,i){return Zo(n,t,1-Math.exp(-e*i))}function Eg(n,t=1){return t-Math.abs(uf(n,t*2)-t)}function wg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Tg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Ag(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Rg(n,t){return n+Math.random()*(t-n)}function Cg(n){return n*(.5-Math.random())}function Pg(n){n!==void 0&&(pd=n);let t=pd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ig(n){return n*Yo}function Lg(n){return n*eo}function Dg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Ng(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Ia(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Ug(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),p=r((i-t)/2),d=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*d,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*d,a*c);break;case"ZYZ":n.set(l*d,l*p,a*h,a*c);break;default:Me("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ff(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ff(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Hp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ff(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}function Fg(){let n={enabled:!0,workingColorSpace:jo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===je&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===je&&(s.r=Jr(s.r),s.g=Jr(s.g),s.b=Jr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?Qo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[jo]:{primaries:t,whitePoint:i,transfer:Qo,toXYZ:gd,fromXYZ:xd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:i,transfer:je,toXYZ:gd,fromXYZ:xd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),n}function Es(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Jr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function su(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$l.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Me("Texture: Unable to serialize Texture."),{})}function cu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function xu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ur.fromArray(n,r);let a=s.x*Math.abs(ur.x)+s.y*Math.abs(ur.y)+s.z*Math.abs(ur.z),l=t.dot(ur),c=e.dot(ur),h=i.dot(ur);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function Qg(n,t,e,i,s,r,o,a){let l;if(t.side===Pn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Qs,a),l===null)return null;wl.copy(a),wl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(wl);return c<e.near||c>e.far?null:{distance:c,point:wl.clone(),object:n}}function Tl(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,vl),n.getVertexAttribute("position",l,_l),n.getVertexAttribute("position",c,yl);let h=Qg(n,t,e,i,vl,_l,yl,Id);if(h){let f=new tt;na.getBarycoord(Id,vl,_l,yl,f),s&&(n.getVertexAttribute("uv",a,Ml),n.getVertexAttribute("uv",l,bl),n.getVertexAttribute("uv",c,Sl),h.uv=new kt().addScaledVector(Ml,f.x).addScaledVector(bl,f.y).addScaledVector(Sl,f.z)),r&&(n.getVertexAttribute("uv1",a,Ml),n.getVertexAttribute("uv1",l,bl),n.getVertexAttribute("uv1",c,Sl),h.uv1=new kt().addScaledVector(Ml,f.x).addScaledVector(bl,f.y).addScaledVector(Sl,f.z)),o&&(n.getVertexAttribute("normal",a,Rd),n.getVertexAttribute("normal",l,Cd),n.getVertexAttribute("normal",c,Pd),h.normal=new tt().addScaledVector(Rd,f.x).addScaledVector(Cd,f.y).addScaledVector(Pd,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new tt,materialIndex:0};na.getNormal(vl,_l,yl,u.normal),h.face=u,h.barycoord=f}return h}function Pl(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(tc.fromBufferAttribute(a,s),ec.fromBufferAttribute(a,r),e.distanceSqToSegment(tc,ec,Su,Fd)>i)return;Su.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Su);if(!(c<t.near||c>t.far))return{distance:c,point:Fd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}function kd(n,t,e,i,s,r,o){let a=Lu.distanceSqToPoint(n);if(a<e){let l=new tt;Lu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}function df(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}function Vd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function n1(n,t){let e=1-n;return e*e*t}function i1(n,t){return 2*(1-n)*n*t}function s1(n,t){return n*n*t}function Ko(n,t,e,i){return n1(n,t)+i1(n,e)+s1(n,i)}function r1(n,t){let e=1-n;return e*e*e*t}function o1(n,t){let e=1-n;return 3*e*e*n*t}function a1(n,t){return 3*(1-n)*n*n*t}function l1(n,t){return n*n*n*t}function $o(n,t,e,i,s){return r1(n,t)+o1(n,e)+a1(n,i)+l1(n,s)}function c1(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Vp(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=p1(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,f=l;for(let u=e;u<s;u+=e){let p=n[u],d=n[u+1];p<a&&(a=p),d<l&&(l=d),p>h&&(h=p),d>f&&(f=d)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return ca(r,o,e,a,l,c,0),o}function Vp(n,t,e,i,s){let r;if(s===w1(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=qd(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=qd(o/i|0,n[o],n[o+1],r);return r&&lo(r,r.next)&&(ua(r),r=r.next),r}function gr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(lo(e,e.next)||hn(e.prev,e,e.next)===0)){if(ua(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ca(n,t,e,i,s,r,o){if(!n)return;!o&&r&&_1(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?u1(n,i,s,r):h1(n)){t.push(l.i,n.i,c.i),ua(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=f1(gr(n),t),ca(n,t,e,i,s,r,2)):o===2&&d1(n,t,e,i,s,r):ca(gr(n),t,e,i,s,r,1);break}}}function h1(n){let t=n.prev,e=n,i=n.next;if(hn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),p=Math.max(a,l,c),d=i.next;for(;d!==t;){if(d.x>=h&&d.x<=u&&d.y>=f&&d.y<=p&&Xo(s,a,r,l,o,c,d.x,d.y)&&hn(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function u1(n,t,e,i){let s=n.prev,r=n,o=n.next;if(hn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,p=Math.min(a,l,c),d=Math.min(h,f,u),_=Math.max(a,l,c),m=Math.max(h,f,u),g=Du(p,d,t,e,i),w=Du(_,m,t,e,i),A=n.prevZ,v=n.nextZ;for(;A&&A.z>=g&&v&&v.z<=w;){if(A.x>=p&&A.x<=_&&A.y>=d&&A.y<=m&&A!==s&&A!==o&&Xo(a,h,l,f,c,u,A.x,A.y)&&hn(A.prev,A,A.next)>=0||(A=A.prevZ,v.x>=p&&v.x<=_&&v.y>=d&&v.y<=m&&v!==s&&v!==o&&Xo(a,h,l,f,c,u,v.x,v.y)&&hn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;A&&A.z>=g;){if(A.x>=p&&A.x<=_&&A.y>=d&&A.y<=m&&A!==s&&A!==o&&Xo(a,h,l,f,c,u,A.x,A.y)&&hn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;v&&v.z<=w;){if(v.x>=p&&v.x<=_&&v.y>=d&&v.y<=m&&v!==s&&v!==o&&Xo(a,h,l,f,c,u,v.x,v.y)&&hn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function f1(n,t){let e=n;do{let i=e.prev,s=e.next.next;!lo(i,s)&&qp(i,e,e.next,s)&&ha(i,s)&&ha(s,i)&&(t.push(i.i,e.i,s.i),ua(e),ua(e.next),e=n=s),e=e.next}while(e!==n);return gr(e)}function d1(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&b1(o,a)){let l=Xp(o,a);o=gr(o,o.next),l=gr(l,l.next),ca(o,t,e,i,s,r,0),ca(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function p1(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Vp(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(M1(c))}s.sort(m1);for(let r=0;r<s.length;r++)e=g1(s[r],e);return e}function m1(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function g1(n,t){let e=x1(n,t);if(!e)return t;let i=Xp(e,n);return gr(i,i.next),gr(e,e.next)}function x1(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(lo(n,e))return e;do{if(lo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Wp(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);ha(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&v1(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function v1(n,t){return hn(n.prev,n,t.prev)<0&&hn(t.next,n,n.next)<0}function _1(n,t,e,i){let s=n;do s.z===0&&(s.z=Du(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,y1(s)}function y1(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Du(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function M1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Wp(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Xo(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Wp(n,t,e,i,s,r,o,a)}function b1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!S1(n,t)&&(ha(n,t)&&ha(t,n)&&E1(n,t)&&(hn(n.prev,n,t.prev)||hn(n,t.prev,t))||lo(n,t)&&hn(n.prev,n,n.next)>0&&hn(t.prev,t,t.next)>0)}function hn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function lo(n,t){return n.x===t.x&&n.y===t.y}function qp(n,t,e,i){let s=Nl(hn(n,t,e)),r=Nl(hn(n,t,i)),o=Nl(hn(e,i,n)),a=Nl(hn(e,i,t));return!!(s!==r&&o!==a||s===0&&Dl(n,e,t)||r===0&&Dl(n,i,t)||o===0&&Dl(e,n,i)||a===0&&Dl(e,t,i))}function Dl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Nl(n){return n>0?1:n<0?-1:0}function S1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&qp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ha(n,t){return hn(n.prev,n,n.next)<0?hn(n,t,n.next)>=0&&hn(n,n.prev,t)>=0:hn(n,t,n.prev)<0||hn(n,n.next,t)<0}function E1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Xp(n,t){let e=Nu(n.i,n.x,n.y),i=Nu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function qd(n,t,e,i){let s=Nu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ua(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Nu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function w1(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}function Xd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Yd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}function Tr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Zd(s))s.isRenderTargetTexture?(Me("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Zd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ei(n){let t={};for(let e=0;e<n.length;e++){let i=Tr(n[e]);for(let s in i)t[s]=i[s]}return t}function Zd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function T1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function pf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ze.workingColorSpace}function Zr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ul(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Zp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function C1(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function P1(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Zp(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=C1(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function Kd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function $d(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}function np(n,t){return n.distance-t.distance}function zu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)zu(r[o],t,e,!0)}}function xf(n,t,e,i){let s=B1(i);switch(e){case nf:return n*t;case Pc:return n*t/s.components*s.byteLength;case Ic:return n*t/s.components*s.byteLength;case er:return n*t*2/s.components*s.byteLength;case Lc:return n*t*2/s.components*s.byteLength;case wr:return n*t*3/s.components*s.byteLength;case bi:return n*t*4/s.components*s.byteLength;case Dc:return n*t*4/s.components*s.byteLength;case wa:case Ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Aa:case Ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Uc:case Oc:return Math.max(n,16)*Math.max(t,8)/4;case Nc:case Fc:return Math.max(n,8)*Math.max(t,8)/2;case zc:case Bc:case Hc:case Gc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case kc:case Ca:case Vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case $c:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case jc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case th:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case eh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case nh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ih:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case sh:case rh:case oh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ah:case lh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Pa:case ch:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function B1(n){switch(n){case ti:case Qu:return{byteLength:1,components:1};case mo:case tf:case Mi:return{byteLength:2,components:1};case Rc:case Cc:return{byteLength:2,components:4};case Yi:case Ac:case ai:return{byteLength:4,components:1};case ef:case Er:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var Di,Xi,ip,ku,sp,Mr,rp,fo,Qs,Pn,ke,br,po,Rs,Hu,Gu,op,Sr,ap,lp,cp,hp,up,fp,dp,pp,Vu,Wu,mp,gp,xp,vp,_p,yp,Mp,bp,Sp,Hl,Gl,Vl,jr,Wl,ql,Xl,Yl,Ma,Ep,wp,On,qu,Xu,Yu,ba,Zu,Ku,$u,Ju,Cs,tr,Sa,Ea,ws,rs,Zl,un,Tc,ju,Rn,Tp,Qn,ti,Qu,tf,mo,Ac,Yi,ai,Mi,Rc,Cc,Ps,ef,Er,nf,wr,bi,os,Ni,Pc,Ic,er,Lc,Dc,wa,Ta,Aa,Ra,Nc,Uc,Fc,Oc,zc,Bc,kc,Hc,Gc,Ca,Vc,Wc,qc,Xc,Yc,Zc,Kc,$c,Jc,jc,Qc,th,eh,nh,ih,sh,rh,oh,ah,lh,Pa,ch,Jo,Kl,Bl,Ru,Cu,Pu,Iu,Ap,go,Rp,Ui,Je,jo,Qo,je,kl,sf,rf,Cp,Pp,Ip,Lp,of,Dp,Np,af,lf,Up,cf,Ri,Qr,_g,dd,to,Bp,Gi,$n,pd,Yo,eo,hh,kt,We,tt,nu,md,Ce,iu,gd,xd,ze,Or,$l,Og,no,zg,ru,Cn,Fe,Jl,Vn,pr,jl,xe,zr,zi,Bg,kg,Ws,al,gi,vd,_d,vi,io,Hg,yd,Br,_s,ll,Bo,Gg,Vg,Md,bd,Sd,Ed,Wg,kr,ou,au,lu,Fn,_n,qg,so,Gp,Bi,cr,ae,Jn,ea,as,ki,ys,hu,Ms,Hr,Gr,wd,uu,fu,du,pu,mu,gu,na,ls,bs,Hi,cl,Vr,Wr,qr,qs,Xs,hr,ko,hl,ul,ur,Xg,wn,fl,Yg,Be,ro,oo,ne,Zg,Ho,vu,Pi,Kg,Ai,_u,Xr,xi,Go,is,dl,pl,ye,yu,$g,Jg,Hn,jg,Ii,Ss,Mu,ml,gl,Ts,gn,Td,fr,xl,Ad,vl,_l,yl,Rd,Cd,Pd,Ml,bl,Sl,bu,El,Id,wl,de,cs,Wn,Yr,Ld,Al,Dd,t1,Vo,Wo,yn,dr,e1,Rl,Zs,Nd,Ql,Ks,tc,ec,Ud,qo,Cl,Su,Fd,mr,Od,zd,ia,nc,Bd,Lu,Il,Ll,As,sa,jn,Vi,ra,oa,hs,Wi,Li,ic,_i,aa,sc,Hd,Gd,Eu,wu,Tu,rc,oc,ac,lc,ao,cc,hc,uc,Wd,la,Uu,us,fa,qn,qi,Yp,A1,R1,Mn,fc,co,da,pa,Ze,xr,dc,$s,pc,mc,gc,xc,yi,Js,vc,_c,yc,ma,js,Mc,bc,Kp,Sc,ga,xa,Au,Jd,jd,Ec,Fl,Ol,ss,va,Ys,Qd,tp,Gn,vr,Fu,_a,_r,Kr,$r,ho,wc,mf,I1,gf,L1,D1,N1,U1,F1,O1,z1,zl,Ou,an,f2,ep,yr,uo,Bu,ya,vf=mn(()=>{Di={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Xi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ip=0,ku=1,sp=2,Mr=1,rp=2,fo=3,Qs=0,Pn=1,ke=2,br=0,po=1,Rs=2,Hu=3,Gu=4,op=5,Sr=100,ap=101,lp=102,cp=103,hp=104,up=200,fp=201,dp=202,pp=203,Vu=204,Wu=205,mp=206,gp=207,xp=208,vp=209,_p=210,yp=211,Mp=212,bp=213,Sp=214,Hl=0,Gl=1,Vl=2,jr=3,Wl=4,ql=5,Xl=6,Yl=7,Ma=0,Ep=1,wp=2,On=0,qu=1,Xu=2,Yu=3,ba=4,Zu=5,Ku=6,$u=7,Ju=300,Cs=301,tr=302,Sa=303,Ea=304,ws=1e3,rs=1001,Zl=1002,un=1003,Tc=1004,ju=1005,Rn=1006,Tp=1007,Qn=1008,ti=1009,Qu=1010,tf=1011,mo=1012,Ac=1013,Yi=1014,ai=1015,Mi=1016,Rc=1017,Cc=1018,Ps=1020,ef=35902,Er=35899,nf=1021,wr=1022,bi=1023,os=1026,Ni=1027,Pc=1028,Ic=1029,er=1030,Lc=1031,Dc=1033,wa=33776,Ta=33777,Aa=33778,Ra=33779,Nc=35840,Uc=35841,Fc=35842,Oc=35843,zc=36196,Bc=37492,kc=37496,Hc=37488,Gc=37489,Ca=37490,Vc=37491,Wc=37808,qc=37809,Xc=37810,Yc=37811,Zc=37812,Kc=37813,$c=37814,Jc=37815,jc=37816,Qc=37817,th=37818,eh=37819,nh=37820,ih=37821,sh=36492,rh=36494,oh=36495,ah=36283,lh=36284,Pa=36285,ch=36286,Jo=2300,Kl=2301,Bl=2302,Ru=2303,Cu=2400,Pu=2401,Iu=2402,Ap=3200,go=0,Rp=1,Ui="",Je="srgb",jo="srgb-linear",Qo="linear",je="srgb",kl=7680,sf=7682,rf=514,Cp=519,Pp=512,Ip=513,Lp=514,of=515,Dp=516,Np=517,af=518,lf=519,Up=35044,cf="300 es",Ri=2e3,Qr=2001;_g={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_g.Float16Array=Float16Array);dd={},to=null;Bp={[Hl]:Hl,[Vl]:Xl,[Wl]:Wl,[jr]:ql,[Gl]:Gl,[Xl]:Vl,[Yl]:Yl,[ql]:jr},Gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},$n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pd=1234567,Yo=Math.PI/180,eo=180/Math.PI;hh={DEG2RAD:Yo,RAD2DEG:eo,generateUUID:xo,clamp:Le,euclideanModulo:uf,mapLinear:Mg,inverseLerp:bg,lerp:Zo,damp:Sg,pingpong:Eg,smoothstep:wg,smootherstep:Tg,randInt:Ag,randFloat:Rg,randFloatSpread:Cg,seededRandom:Pg,degToRad:Ig,radToDeg:Lg,isPowerOfTwo:Dg,ceilPowerOfTwo:Ng,floorPowerOfTwo:Ia,setQuaternionFromProperEuler:Ug,normalize:Hp,denormalize:kp},kt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Le(this.x,t.x,e.x),this.y=Le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Le(this.x,t,e),this.y=Le(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},We=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],p=r[o+1],d=r[o+2],_=r[o+3];if(f!==_||l!==u||c!==p||h!==d){let m=l*u+c*p+h*d+f*_;m<0&&(u=-u,p=-p,d=-d,_=-_,m=-m);let g=1-a;if(m<.9995){let w=Math.acos(m),A=Math.sin(w);g=Math.sin(g*w)/A,a=Math.sin(a*w)/A,l=l*g+u*a,c=c*g+p*a,h=h*g+d*a,f=f*g+_*a}else{l=l*g+u*a,c=c*g+p*a,h=h*g+d*a,f=f*g+_*a;let w=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=w,c*=w,h*=w,f*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],p=r[o+2],d=r[o+3];return t[e]=a*d+h*f+l*p-c*u,t[e+1]=l*d+h*u+c*f-a*p,t[e+2]=c*d+h*p+a*u-l*f,t[e+3]=h*d-a*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),p=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f-u*p*d;break;case"YXZ":this._x=u*h*f+c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f+u*p*d;break;case"ZXY":this._x=u*h*f-c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f-u*p*d;break;case"ZYX":this._x=u*h*f-c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f+u*p*d;break;case"YZX":this._x=u*h*f+c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f-u*p*d;break;case"XZY":this._x=u*h*f-c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f+u*p*d;break;default:Me("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Le(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},tt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(md.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(md.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Le(this.x,t.x,e.x),this.y=Le(this.y,t.y,e.y),this.z=Le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Le(this.x,t,e),this.y=Le(this.y,t,e),this.z=Le(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return nu.copy(this).projectOnVector(t),this.sub(nu)}reflect(t){return this.sub(nu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nu=new tt,md=new We,Ce=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],p=i[5],d=i[8],_=s[0],m=s[3],g=s[6],w=s[1],A=s[4],v=s[7],b=s[2],E=s[5],x=s[8];return r[0]=o*_+a*w+l*b,r[3]=o*m+a*A+l*E,r[6]=o*g+a*v+l*x,r[1]=c*_+h*w+f*b,r[4]=c*m+h*A+f*E,r[7]=c*g+h*v+f*x,r[2]=u*_+p*w+d*b,r[5]=u*m+p*A+d*E,r[8]=u*g+p*v+d*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,p=c*r-o*l,d=e*f+i*u+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return t[0]=f*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(iu.makeScale(t,e)),this}rotate(t){return Ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(iu.makeRotation(-t)),this}translate(t,e){return Ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(iu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},iu=new Ce,gd=new Ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xd=new Ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ze=Fg();$l=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Or===void 0&&(Or=ta("canvas")),Or.width=t.width,Or.height=t.height;let s=Or.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Or}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ta("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Es(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Es(e[i]/255)*255):e[i]=Es(e[i]);return{data:e,width:t.width,height:t.height}}else return Me("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Og=0,no=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=xo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(su(s[o].image)):r.push(su(s[o]))}else r=su(s);i.url=r}return e||(t.images[this.uuid]=i),i}};zg=0,ru=new tt,Cn=class n extends Gi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=rs,s=rs,r=Rn,o=Qn,a=bi,l=ti,c=n.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=xo(),this.name="",this.source=new no(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ru).x}get height(){return this.source.getSize(ru).y}get depth(){return this.source.getSize(ru).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Me(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Me(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ju)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ws:t.x=t.x-Math.floor(t.x);break;case rs:t.x=t.x<0?0:1;break;case Zl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ws:t.y=t.y-Math.floor(t.y);break;case rs:t.y=t.y<0?0:1;break;case Zl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=Ju;Cn.DEFAULT_ANISOTROPY=1;Fe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Le(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],d=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,v=(p+1)/2,b=(g+1)/2,E=(h+u)/4,x=(f+_)/4,y=(d+m)/4;return A>v&&A>b?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=E/i,r=x/i):v>b?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=E/s,r=y/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=x/r,s=y/r),this.set(i,s,r,e),this}let w=Math.sqrt((m-d)*(m-d)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(m-d)/w,this.y=(f-_)/w,this.z=(u-h)/w,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Le(this.x,t.x,e.x),this.y=Le(this.y,t.y,e.y),this.z=Le(this.z,t.z,e.z),this.w=Le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Le(this.x,t,e),this.y=Le(this.y,t,e),this.z=Le(this.z,t,e),this.w=Le(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jl=class extends Gi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Cn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new no(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends Jl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},pr=class extends Cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},jl=class extends Cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},xe=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,f,u,p,d,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,u,p,d,_,m)}set(t,e,i,s,r,o,a,l,c,h,f,u,p,d,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=p,g[7]=d,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/zr.setFromMatrixColumn(t,0).length(),r=1/zr.setFromMatrixColumn(t,1).length(),o=1/zr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*f,d=a*h,_=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+d*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=d+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,d=c*h,_=c*f;e[0]=u+_*a,e[4]=d*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-d,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,d=c*h,_=c*f;e[0]=u-_*a,e[4]=-o*f,e[8]=d+p*a,e[1]=p+d*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*f,d=a*h,_=a*f;e[0]=l*h,e[4]=d*c-p,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=p*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,d=a*l,_=a*c;e[0]=l*h,e[4]=_-u*f,e[8]=d*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+d,e[10]=u-_*f}else if(t.order==="XZY"){let u=o*l,p=o*c,d=a*l,_=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=o*h,e[9]=p*f-d,e[2]=d*f-p,e[6]=a*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bg,t,kg)}lookAt(t,e,i){let s=this.elements;return gi.subVectors(t,e),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),Ws.crossVectors(i,gi),Ws.lengthSq()===0&&(Math.abs(i.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),Ws.crossVectors(i,gi)),Ws.normalize(),al.crossVectors(gi,Ws),s[0]=Ws.x,s[4]=al.x,s[8]=gi.x,s[1]=Ws.y,s[5]=al.y,s[9]=gi.y,s[2]=Ws.z,s[6]=al.z,s[10]=gi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],p=i[13],d=i[2],_=i[6],m=i[10],g=i[14],w=i[3],A=i[7],v=i[11],b=i[15],E=s[0],x=s[4],y=s[8],z=s[12],P=s[1],C=s[5],N=s[9],S=s[13],D=s[2],M=s[6],T=s[10],L=s[14],H=s[3],X=s[7],V=s[11],U=s[15];return r[0]=o*E+a*P+l*D+c*H,r[4]=o*x+a*C+l*M+c*X,r[8]=o*y+a*N+l*T+c*V,r[12]=o*z+a*S+l*L+c*U,r[1]=h*E+f*P+u*D+p*H,r[5]=h*x+f*C+u*M+p*X,r[9]=h*y+f*N+u*T+p*V,r[13]=h*z+f*S+u*L+p*U,r[2]=d*E+_*P+m*D+g*H,r[6]=d*x+_*C+m*M+g*X,r[10]=d*y+_*N+m*T+g*V,r[14]=d*z+_*S+m*L+g*U,r[3]=w*E+A*P+v*D+b*H,r[7]=w*x+A*C+v*M+b*X,r[11]=w*y+A*N+v*T+b*V,r[15]=w*z+A*S+v*L+b*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],d=t[3],_=t[7],m=t[11],g=t[15],w=l*p-c*u,A=a*p-c*f,v=a*u-l*f,b=o*p-c*h,E=o*u-l*h,x=o*f-a*h;return e*(_*w-m*A+g*v)-i*(d*w-m*b+g*E)+s*(d*A-_*b+g*x)-r*(d*v-_*E+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],d=t[12],_=t[13],m=t[14],g=t[15],w=e*a-i*o,A=e*l-s*o,v=e*c-r*o,b=i*l-s*a,E=i*c-r*a,x=s*c-r*l,y=h*_-f*d,z=h*m-u*d,P=h*g-p*d,C=f*m-u*_,N=f*g-p*_,S=u*g-p*m,D=w*S-A*N+v*C+b*P-E*z+x*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/D;return t[0]=(a*S-l*N+c*C)*M,t[1]=(s*N-i*S-r*C)*M,t[2]=(_*x-m*E+g*b)*M,t[3]=(u*E-f*x-p*b)*M,t[4]=(l*P-o*S-c*z)*M,t[5]=(e*S-s*P+r*z)*M,t[6]=(m*v-d*x-g*A)*M,t[7]=(h*x-u*v+p*A)*M,t[8]=(o*N-a*P+c*y)*M,t[9]=(i*P-e*N-r*y)*M,t[10]=(d*E-_*v+g*w)*M,t[11]=(f*v-h*E-p*w)*M,t[12]=(a*z-o*C-l*y)*M,t[13]=(e*C-i*z+s*y)*M,t[14]=(_*A-d*b-m*w)*M,t[15]=(h*b-f*A+u*w)*M,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,p=r*h,d=r*f,_=o*h,m=o*f,g=a*f,w=l*c,A=l*h,v=l*f,b=i.x,E=i.y,x=i.z;return s[0]=(1-(_+g))*b,s[1]=(p+v)*b,s[2]=(d-A)*b,s[3]=0,s[4]=(p-v)*E,s[5]=(1-(u+g))*E,s[6]=(m+w)*E,s[7]=0,s[8]=(d+A)*x,s[9]=(m-w)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=zr.set(s[0],s[1],s[2]).length(),a=zr.set(s[4],s[5],s[6]).length(),l=zr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),zi.copy(this);let c=1/o,h=1/a,f=1/l;return zi.elements[0]*=c,zi.elements[1]*=c,zi.elements[2]*=c,zi.elements[4]*=h,zi.elements[5]*=h,zi.elements[6]*=h,zi.elements[8]*=f,zi.elements[9]*=f,zi.elements[10]*=f,e.setFromRotationMatrix(zi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Ri,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),p=(i+s)/(i-s),d,_;if(l)d=r/(o-r),_=o*r/(o-r);else if(a===Ri)d=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Qr)d=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ri,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),p=-(i+s)/(i-s),d,_;if(l)d=1/(o-r),_=o/(o-r);else if(a===Ri)d=-2/(o-r),_=-(o+r)/(o-r);else if(a===Qr)d=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},zr=new tt,zi=new xe,Bg=new tt(0,0,0),kg=new tt(1,1,1),Ws=new tt,al=new tt,gi=new tt,vd=new xe,_d=new We,vi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Le(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Me("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return vd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _d.setFromEuler(this),this.setFromQuaternion(_d,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";io=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hg=0,yd=new tt,Br=new We,_s=new xe,ll=new tt,Bo=new tt,Gg=new tt,Vg=new We,Md=new tt(1,0,0),bd=new tt(0,1,0),Sd=new tt(0,0,1),Ed={type:"added"},Wg={type:"removed"},kr={type:"childadded",child:null},ou={type:"childremoved",child:null},au=!0,lu=!0,Fn=class n extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=xo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new tt,e=new vi,i=new We,s=new tt(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new Ce}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=au,this.matrixWorldAutoUpdate=lu,this.matrixWorldNeedsUpdate=!1,this.layers=new io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.multiply(Br),this}rotateOnWorldAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.premultiply(Br),this}rotateX(t){return this.rotateOnAxis(Md,t)}rotateY(t){return this.rotateOnAxis(bd,t)}rotateZ(t){return this.rotateOnAxis(Sd,t)}translateOnAxis(t,e){return yd.copy(t).applyQuaternion(this.quaternion),this.position.add(yd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Md,t)}translateY(t){return this.translateOnAxis(bd,t)}translateZ(t){return this.translateOnAxis(Sd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_s.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ll.copy(t):ll.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_s.lookAt(Bo,ll,this.up):_s.lookAt(ll,Bo,this.up),this.quaternion.setFromRotationMatrix(_s),s&&(_s.extractRotation(s.matrixWorld),Br.setFromRotationMatrix(_s),this.quaternion.premultiply(Br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ed),kr.child=t,this.dispatchEvent(kr),kr.child=null):Se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wg),ou.child=t,this.dispatchEvent(ou),ou.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_s.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_s.multiply(t.parent.matrixWorld)),t.applyMatrix4(_s),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ed),kr.child=t,this.dispatchEvent(kr),kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,t,Gg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,Vg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),d=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),d.length>0&&(i.nodes=d)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),au}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),au=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lu=t}};Fn.DEFAULT_UP=new tt(0,1,0);_n=class extends Fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},qg={type:"move"},so=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,d=.005;c.inputState.pinching&&u>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new _n;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Gp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},cr={h:0,s:0,l:0};ae=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ze.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ze.workingColorSpace){return this.r=t,this.g=e,this.b=i,ze.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ze.workingColorSpace){if(t=uf(t,1),e=Le(e,0,1),i=Le(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=cu(o,r,t+1/3),this.g=cu(o,r,t),this.b=cu(o,r,t-1/3)}return ze.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function i(r){r!==void 0&&parseFloat(r)<1&&Me("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Me("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Me("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let i=Gp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Me("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}copyLinearToSRGB(t){return this.r=Jr(t.r),this.g=Jr(t.g),this.b=Jr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return ze.workingToColorSpace(Jn.copy(this),t),Math.round(Le(Jn.r*255,0,255))*65536+Math.round(Le(Jn.g*255,0,255))*256+Math.round(Le(Jn.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ze.workingColorSpace){ze.workingToColorSpace(Jn.copy(this),e);let i=Jn.r,s=Jn.g,r=Jn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ze.workingColorSpace){return ze.workingToColorSpace(Jn.copy(this),e),t.r=Jn.r,t.g=Jn.g,t.b=Jn.b,t}getStyle(t=Je){ze.workingToColorSpace(Jn.copy(this),t);let e=Jn.r,i=Jn.g,s=Jn.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Bi),this.setHSL(Bi.h+t,Bi.s+e,Bi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Bi),t.getHSL(cr),Bi.s===0&&(Bi.h=cr.h),cr.s===0&&(cr.h=Bi.h);let i=Zo(Bi.h,cr.h,e),s=Zo(Bi.s,cr.s,e),r=Zo(Bi.l,cr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new ae;ae.NAMES=Gp;ea=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ae(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},as=class extends Fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ki=new tt,ys=new tt,hu=new tt,Ms=new tt,Hr=new tt,Gr=new tt,wd=new tt,uu=new tt,fu=new tt,du=new tt,pu=new Fe,mu=new Fe,gu=new Fe,na=class n{constructor(t=new tt,e=new tt,i=new tt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ki.subVectors(t,e),s.cross(ki);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ki.subVectors(s,e),ys.subVectors(i,e),hu.subVectors(t,e);let o=ki.dot(ki),a=ki.dot(ys),l=ki.dot(hu),c=ys.dot(ys),h=ys.dot(hu),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-a*h)*u,d=(o*h-a*l)*u;return r.set(1-p-d,d,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ms)===null?!1:Ms.x>=0&&Ms.y>=0&&Ms.x+Ms.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ms)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ms.x),l.addScaledVector(o,Ms.y),l.addScaledVector(a,Ms.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return pu.setScalar(0),mu.setScalar(0),gu.setScalar(0),pu.fromBufferAttribute(t,e),mu.fromBufferAttribute(t,i),gu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(pu,r.x),o.addScaledVector(mu,r.y),o.addScaledVector(gu,r.z),o}static isFrontFacing(t,e,i,s){return ki.subVectors(i,e),ys.subVectors(t,e),ki.cross(ys).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ki.subVectors(this.c,this.b),ys.subVectors(this.a,this.b),ki.cross(ys).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Hr.subVectors(s,i),Gr.subVectors(r,i),uu.subVectors(t,i);let l=Hr.dot(uu),c=Gr.dot(uu);if(l<=0&&c<=0)return e.copy(i);fu.subVectors(t,s);let h=Hr.dot(fu),f=Gr.dot(fu);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Hr,o);du.subVectors(t,r);let p=Hr.dot(du),d=Gr.dot(du);if(d>=0&&p<=d)return e.copy(r);let _=p*c-l*d;if(_<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(i).addScaledVector(Gr,a);let m=h*d-p*f;if(m<=0&&f-h>=0&&p-d>=0)return wd.subVectors(r,s),a=(f-h)/(f-h+(p-d)),e.copy(s).addScaledVector(wd,a);let g=1/(m+_+u);return o=_*g,a=u*g,e.copy(i).addScaledVector(Hr,o).addScaledVector(Gr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ls=class{constructor(t=new tt(1/0,1/0,1/0),e=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Hi):Hi.fromBufferAttribute(r,o),Hi.applyMatrix4(t.matrixWorld),this.expandByPoint(Hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),cl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cl.copy(i.boundingBox)),cl.applyMatrix4(t.matrixWorld),this.union(cl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Hi),Hi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ko),hl.subVectors(this.max,ko),Vr.subVectors(t.a,ko),Wr.subVectors(t.b,ko),qr.subVectors(t.c,ko),!xu(Xg,Vr,Wr,qr,hl)))return!1;qs.subVectors(Wr,Vr),Xs.subVectors(qr,Wr),hr.subVectors(Vr,qr);let e=[0,-qs.z,qs.y,0,-Xs.z,Xs.y,0,-hr.z,hr.y,qs.z,0,-qs.x,Xs.z,0,-Xs.x,hr.z,0,-hr.x,-qs.y,qs.x,0,-Xs.y,Xs.x,0,-hr.y,hr.x,0];return xu(e,Vr,Wr,qr,hl)?(ul.crossVectors(qs,Xs),e=[ul.x,ul.y,ul.z],xu(e,Vr,Wr,qr,hl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},bs=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],Hi=new tt,cl=new ls,Vr=new tt,Wr=new tt,qr=new tt,qs=new tt,Xs=new tt,hr=new tt,ko=new tt,hl=new tt,ul=new tt,ur=new tt,Xg=[1,0,0,0,1,0,0,0,1];wn=new tt,fl=new kt,Yg=0,Be=class extends Gi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Up,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=t!==void 0?ff(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)fl.fromBufferAttribute(this,e),fl.applyMatrix3(t),this.setXY(e,fl.x,fl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix3(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix4(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)wn.fromBufferAttribute(this,e),wn.applyNormalMatrix(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)wn.fromBufferAttribute(this,e),wn.transformDirection(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Hp(t,this.array)}},ro=class extends Be{constructor(t,e,i){super(new Uint16Array(t),e,i)}},oo=class extends Be{constructor(t,e,i){super(new Uint32Array(t),e,i)}},ne=class extends Be{constructor(t,e,i){super(new Float32Array(t),e,i)}},Zg=new ls,Ho=new tt,vu=new tt,Pi=class{constructor(t=new tt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Zg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ho.subVectors(t,this.center);let e=Ho.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ho,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ho.copy(t.center).add(vu)),this.expandByPoint(Ho.copy(t.center).sub(vu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Kg=0,Ai=new xe,_u=new Fn,Xr=new tt,xi=new ls,Go=new ls,is=new tt,dl=new tt,pl=new tt,ye=class n extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=xo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vg(t)?oo:ro)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ce().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ai.makeRotationFromQuaternion(t),this.applyMatrix4(Ai),this}rotateX(t){return Ai.makeRotationX(t),this.applyMatrix4(Ai),this}rotateY(t){return Ai.makeRotationY(t),this.applyMatrix4(Ai),this}rotateZ(t){return Ai.makeRotationZ(t),this.applyMatrix4(Ai),this}translate(t,e,i){return Ai.makeTranslation(t,e,i),this.applyMatrix4(Ai),this}scale(t,e,i){return Ai.makeScale(t,e,i),this.applyMatrix4(Ai),this}lookAt(t){return _u.lookAt(t),_u.updateMatrix(),this.applyMatrix4(_u.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Me("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];xi.setFromBufferAttribute(r),this.morphTargetsRelative?(dl.addVectors(this.boundingBox.min,xi.min),pl.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(dl),this.boundingBox.expandByPoint(pl)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(t){let i=this.boundingSphere.center;if(xi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Go.setFromBufferAttribute(a),this.morphTargetsRelative?(dl.addVectors(xi.min,Go.min),pl.addVectors(xi.max,Go.max),xi.expandByPoint(dl),xi.expandByPoint(pl)):(xi.expandByPoint(Go.min),xi.expandByPoint(Go.max))}xi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)is.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(is));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)is.fromBufferAttribute(a,c),l&&(Xr.fromBufferAttribute(t,c),is.add(Xr)),s=Math.max(s,i.distanceToSquared(is))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Be(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let z=0;z<i.count;z++)a[z]=new tt,l[z]=new tt;let h=new tt,f=new tt,u=new tt,p=new kt,d=new kt,_=new kt,m=new tt,g=new tt;function w(z,P,C){c[z]=c[P]=c[C]=1,h.fromBufferAttribute(i,z),f.fromBufferAttribute(i,P),u.fromBufferAttribute(i,C),p.fromBufferAttribute(r,z),d.fromBufferAttribute(r,P),_.fromBufferAttribute(r,C),f.sub(h),u.sub(h),d.sub(p),_.sub(p);let N=1/(d.x*_.y-_.x*d.y);isFinite(N)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(u,-d.y).multiplyScalar(N),g.copy(u).multiplyScalar(d.x).addScaledVector(f,-_.x).multiplyScalar(N),a[z].add(m),a[P].add(m),a[C].add(m),l[z].add(g),l[P].add(g),l[C].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let z=0,P=A.length;z<P;++z){let C=A[z],N=C.start,S=C.count;for(let D=N,M=Math.min(t.count,N+S);D<M;D+=3)w(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let v=new tt,b=new tt,E=new tt,x=new tt;function y(z){E.fromBufferAttribute(s,z),x.copy(E);let P=a[z];v.copy(P),v.sub(E.multiplyScalar(E.dot(P))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),b.crossVectors(x,P);let N=b.dot(l[z])<0?-1:1;o.setXYZW(z,v.x,v.y,v.z,N)}for(let z=0,P=i.count;z<P;++z)c[z]&&y(z);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new tt,r=new tt,o=new tt,a=new tt,l=new tt,c=new tt,h=new tt,f=new tt;if(t)for(let u=0,p=t.count;u<p;u+=3){let d=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,d),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(d,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)is.fromBufferAttribute(t,e),is.normalize(),t.setXYZ(e,is.x,is.y,is.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),p=0,d=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let g=0;g<h;g++)u[d++]=c[p++]}return new Be(u,h,f)}if(this.index===null)return Me("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},yu=new tt,$g=new tt,Jg=new Ce,Hn=class{constructor(t=new tt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=yu.subVectors(i,e).cross($g.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(yu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Jg.getNormalMatrix(t),s=this.coplanarPoint(yu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},jg=0,Ii=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=xo(),this.name="",this.type="Material",this.blending=po,this.side=Qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vu,this.blendDst=Wu,this.blendEquation=Sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kl,this.stencilZFail=kl,this.stencilZPass=kl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Me(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Me(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ae().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Hn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new kt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ss=new tt,Mu=new tt,ml=new tt,gl=new tt,Ts=class{constructor(t=new tt,e=new tt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ss)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ss.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ss.copy(this.origin).addScaledVector(this.direction,e),Ss.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Mu.copy(t).add(e).multiplyScalar(.5),ml.copy(e).sub(t).normalize(),gl.copy(this.origin).sub(Mu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ml),a=gl.dot(this.direction),l=-gl.dot(ml),c=gl.lengthSq(),h=Math.abs(1-o*o),f,u,p,d;if(h>0)if(f=o*l-a,u=o*a-l,d=r*h,f>=0)if(u>=-d)if(u<=d){let _=1/h;f*=_,u*=_,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-d?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=d?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Mu).addScaledVector(ml,u),p}intersectSphere(t,e){if(t.radius<0)return null;Ss.subVectors(t.center,this.origin);let i=Ss.dot(this.direction),s=Ss.dot(Ss)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ss)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,p=t.z-o.z,d=e.x-o.x,_=e.y-o.y,m=e.z-o.z,g=i.x-o.x,w=i.y-o.y,A=i.z-o.z,v=Math.abs(l),b=Math.abs(c),E=Math.abs(h),x,y,z,P,C,N,S,D,M,T,L,H;if(v>=b&&v>=E?(z=l,N=f,M=d,H=g,l>=0?(x=c,y=h,P=u,C=p,S=_,D=m,T=w,L=A):(x=h,y=c,P=p,C=u,S=m,D=_,T=A,L=w)):b>=E?(z=c,N=u,M=_,H=w,c>=0?(x=h,y=l,P=p,C=f,S=m,D=d,T=A,L=g):(x=l,y=h,P=f,C=p,S=d,D=m,T=g,L=A)):(z=h,N=p,M=m,H=A,h>=0?(x=l,y=c,P=f,C=u,S=d,D=_,T=g,L=w):(x=c,y=l,P=u,C=f,S=_,D=d,T=w,L=g)),z===0)return null;let X=x/z,V=y/z,U=1/z,R=P-X*N,et=C-V*N,B=S-X*M,G=D-V*M,F=T-X*H,j=L-V*H,k=F*G-j*B,Z=R*j-et*F,st=B*et-G*R;if(s){if(k<0||Z<0||st<0)return null}else if((k<0||Z<0||st<0)&&(k>0||Z>0||st>0))return null;let J=k+Z+st;if(J===0)return null;let nt=U*(k*N+Z*M+st*H);return(J>0?nt<0:nt>0)?null:this.at(nt/J,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gn=class extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Ma,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Td=new xe,fr=new Ts,xl=new Pi,Ad=new tt,vl=new tt,_l=new tt,yl=new tt,Rd=new tt,Cd=new tt,Pd=new tt,Ml=new kt,bl=new kt,Sl=new kt,bu=new Fe,El=new Fe,Id=new tt,wl=new tt,de=class extends Fn{constructor(t=new ye,e=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){El.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(bu.fromBufferAttribute(o[c],e),a?El.addScaledVector(bu,f):El.addScaledVector(bu.sub(i),f))}i.add(El)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xl.copy(i.boundingSphere),xl.applyMatrix4(r),fr.copy(t.ray).recast(t.near),!(xl.containsPoint(fr.origin)===!1&&(fr.intersectSphere(xl,Ad)===null||fr.origin.distanceToSquared(Ad)>(t.far-t.near)**2))&&(Td.copy(r).invert(),fr.copy(t.ray).applyMatrix4(Td),!(i.boundingBox!==null&&fr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,fr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,_=u.length;d<_;d++){let m=u[d],g=o[m.materialIndex],w=Math.max(m.start,p.start),A=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=w,b=A;v<b;v+=3){let E=a.getX(v),x=a.getX(v+1),y=a.getX(v+2);s=Tl(this,g,t,i,c,h,f,E,x,y),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=d,g=_;m<g;m+=3){let w=a.getX(m),A=a.getX(m+1),v=a.getX(m+2);s=Tl(this,o,t,i,c,h,f,w,A,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,_=u.length;d<_;d++){let m=u[d],g=o[m.materialIndex],w=Math.max(m.start,p.start),A=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=w,b=A;v<b;v+=3){let E=v,x=v+1,y=v+2;s=Tl(this,g,t,i,c,h,f,E,x,y),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=d,g=_;m<g;m+=3){let w=m,A=m+1,v=m+2;s=Tl(this,o,t,i,c,h,f,w,A,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};cs=class extends Cn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=un,h=un,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wn=class extends Be{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Yr=new xe,Ld=new xe,Al=[],Dd=new ls,t1=new xe,Vo=new de,Wo=new Pi,yn=class extends de{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Wn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,t1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ls),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Yr),Dd.copy(t.boundingBox).applyMatrix4(Yr),this.boundingBox.union(Dd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Yr),Wo.copy(t.boundingSphere).applyMatrix4(Yr),this.boundingSphere.union(Wo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Vo.geometry=this.geometry,Vo.material=this.material,Vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wo.copy(this.boundingSphere),Wo.applyMatrix4(i),t.ray.intersectsSphere(Wo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Yr),Ld.multiplyMatrices(i,Yr),Vo.matrixWorld=Ld,Vo.raycast(t,Al);for(let o=0,a=Al.length;o<a;o++){let l=Al[o];l.instanceId=r,l.object=this,e.push(l)}Al.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Wn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new cs(new Float32Array(s*this.count),s,this.count,Pc,ai));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},dr=new Pi,e1=new kt(.5,.5),Rl=new tt,Zs=class{constructor(t=new Hn,e=new Hn,i=new Hn,s=new Hn,r=new Hn,o=new Hn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ri,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],d=r[8],_=r[9],m=r[10],g=r[11],w=r[12],A=r[13],v=r[14],b=r[15];if(s[0].setComponents(c-o,p-h,g-d,b-w).normalize(),s[1].setComponents(c+o,p+h,g+d,b+w).normalize(),s[2].setComponents(c+a,p+f,g+_,b+A).normalize(),s[3].setComponents(c-a,p-f,g-_,b-A).normalize(),i)s[4].setComponents(l,u,m,v).normalize(),s[5].setComponents(c-l,p-u,g-m,b-v).normalize();else if(s[4].setComponents(c-l,p-u,g-m,b-v).normalize(),e===Ri)s[5].setComponents(c+l,p+u,g+m,b+v).normalize();else if(e===Qr)s[5].setComponents(l,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(t){dr.center.set(0,0,0);let e=e1.distanceTo(t.center);return dr.radius=.7071067811865476+e,dr.applyMatrix4(t.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Rl.x=s.normal.x>0?t.max.x:t.min.x,Rl.y=s.normal.y>0?t.max.y:t.min.y,Rl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Rl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nd=new xe,Ql=class n{constructor(){this.coordinateSystem=Ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Nd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Zs),i[s].setFromProjectionMatrix(Nd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Zs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}},Ks=class extends Ii{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},tc=new tt,ec=new tt,Ud=new xe,qo=new Ts,Cl=new Pi,Su=new tt,Fd=new tt,mr=class extends Fn{constructor(t=new ye,e=new Ks){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)tc.fromBufferAttribute(e,s-1),ec.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=tc.distanceTo(ec);t.setAttribute("lineDistance",new ne(i,1))}else Me("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Cl.copy(i.boundingSphere),Cl.applyMatrix4(s),Cl.radius+=r,t.ray.intersectsSphere(Cl)===!1)return;Ud.copy(s).invert(),qo.copy(t.ray).applyMatrix4(Ud);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let p=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let _=p,m=d-1;_<m;_+=c){let g=h.getX(_),w=h.getX(_+1),A=Pl(this,t,qo,l,g,w,_);A&&e.push(A)}if(this.isLineLoop){let _=h.getX(d-1),m=h.getX(p),g=Pl(this,t,qo,l,_,m,d-1);g&&e.push(g)}}else{let p=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let _=p,m=d-1;_<m;_+=c){let g=Pl(this,t,qo,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=Pl(this,t,qo,l,d-1,p,d-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Od=new tt,zd=new tt,ia=class extends mr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Od.fromBufferAttribute(e,s),zd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Od.distanceTo(zd);t.setAttribute("lineDistance",new ne(i,1))}else Me("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},nc=class extends Ii{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bd=new xe,Lu=new Ts,Il=new Pi,Ll=new tt,As=class extends Fn{constructor(t=new ye,e=new nc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Il.copy(i.boundingSphere),Il.applyMatrix4(s),Il.radius+=r,t.ray.intersectsSphere(Il)===!1)return;Bd.copy(s).invert(),Lu.copy(t.ray).applyMatrix4(Bd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let d=u,_=p;d<_;d++){let m=c.getX(d);Ll.fromBufferAttribute(f,m),kd(Ll,m,l,s,t,e,this)}}else{let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let d=u,_=p;d<_;d++)Ll.fromBufferAttribute(f,d),kd(Ll,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};sa=class extends Cn{constructor(t=[],e=Cs,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},jn=class extends Cn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vi=class extends Cn{constructor(t,e,i=Yi,s,r,o,a=un,l=un,c,h=os,f=1){if(h!==os&&h!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new no(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ra=class extends Vi{constructor(t,e=Yi,i=Cs,s,r,o=un,a=un,l,c=os){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},oa=class extends Cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},hs=class n extends ye{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,p=0;d("z","y","x",-1,-1,i,e,t,o,r,0),d("z","y","x",1,-1,i,e,-t,o,r,1),d("x","z","y",1,1,t,i,e,s,o,2),d("x","z","y",1,-1,t,i,-e,s,o,3),d("x","y","z",1,-1,t,e,i,s,r,4),d("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(f,2));function d(_,m,g,w,A,v,b,E,x,y,z){let P=v/x,C=b/y,N=v/2,S=b/2,D=E/2,M=x+1,T=y+1,L=0,H=0,X=new tt;for(let V=0;V<T;V++){let U=V*C-S;for(let R=0;R<M;R++){let et=R*P-N;X[_]=et*w,X[m]=U*A,X[g]=D,c.push(X.x,X.y,X.z),X[_]=0,X[m]=0,X[g]=E>0?1:-1,h.push(X.x,X.y,X.z),f.push(R/x),f.push(1-V/y),L+=1}}for(let V=0;V<y;V++)for(let U=0;U<x;U++){let R=u+U+M*V,et=u+U+M*(V+1),B=u+(U+1)+M*(V+1),G=u+(U+1)+M*V;l.push(R,et,G),l.push(et,B,G),H+=6}a.addGroup(p,H,z),p+=H,u+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Wi=class n extends ye{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new tt,h=new kt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let p=i+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Li=class n extends ye{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],d=0,_=[],m=i/2,g=0;w(),o===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(p,2));function w(){let v=new tt,b=new tt,E=0,x=(e-t)/i;for(let y=0;y<=r;y++){let z=[],P=y/r,C=P*(e-t)+t;for(let N=0;N<=s;N++){let S=N/s,D=S*l+a,M=Math.sin(D),T=Math.cos(D);b.x=C*M,b.y=-P*i+m,b.z=C*T,f.push(b.x,b.y,b.z),v.set(M,x,T).normalize(),u.push(v.x,v.y,v.z),p.push(S,1-P),z.push(d++)}_.push(z)}for(let y=0;y<s;y++)for(let z=0;z<r;z++){let P=_[z][y],C=_[z+1][y],N=_[z+1][y+1],S=_[z][y+1];(t>0||z!==0)&&(h.push(P,C,S),E+=3),(e>0||z!==r-1)&&(h.push(C,N,S),E+=3)}c.addGroup(g,E,0),g+=E}function A(v){let b=d,E=new kt,x=new tt,y=0,z=v===!0?t:e,P=v===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,m*P,0),u.push(0,P,0),p.push(.5,.5),d++;let C=d;for(let N=0;N<=s;N++){let D=N/s*l+a,M=Math.cos(D),T=Math.sin(D);x.x=z*T,x.y=m*P,x.z=z*M,f.push(x.x,x.y,x.z),u.push(0,P,0),E.x=M*.5+.5,E.y=T*.5*P+.5,p.push(E.x,E.y),d++}for(let N=0;N<s;N++){let S=b+N,D=C+N;v===!0?h.push(D,D+1,S):h.push(D+1,D,S),y+=3}c.addGroup(g,y,v===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ic=class n extends ye{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let A=new tt,v=new tt,b=new tt;for(let E=0;E<e.length;E+=3)p(e[E+0],A),p(e[E+1],v),p(e[E+2],b),l(A,v,b,w)}function l(w,A,v,b){let E=b+1,x=[];for(let y=0;y<=E;y++){x[y]=[];let z=w.clone().lerp(v,y/E),P=A.clone().lerp(v,y/E),C=E-y;for(let N=0;N<=C;N++)N===0&&y===E?x[y][N]=z:x[y][N]=z.clone().lerp(P,N/C)}for(let y=0;y<E;y++)for(let z=0;z<2*(E-y)-1;z++){let P=Math.floor(z/2);z%2===0?(u(x[y][P+1]),u(x[y+1][P]),u(x[y][P])):(u(x[y][P+1]),u(x[y+1][P+1]),u(x[y+1][P]))}}function c(w){let A=new tt;for(let v=0;v<r.length;v+=3)A.x=r[v+0],A.y=r[v+1],A.z=r[v+2],A.normalize().multiplyScalar(w),r[v+0]=A.x,r[v+1]=A.y,r[v+2]=A.z}function h(){let w=new tt;for(let A=0;A<r.length;A+=3){w.x=r[A+0],w.y=r[A+1],w.z=r[A+2];let v=m(w)/2/Math.PI+.5,b=g(w)/Math.PI+.5;o.push(v,1-b)}d(),f()}function f(){for(let w=0;w<o.length;w+=6){let A=o[w+0],v=o[w+2],b=o[w+4],E=Math.max(A,v,b),x=Math.min(A,v,b);E>.9&&x<.1&&(A<.2&&(o[w+0]+=1),v<.2&&(o[w+2]+=1),b<.2&&(o[w+4]+=1))}}function u(w){r.push(w.x,w.y,w.z)}function p(w,A){let v=w*3;A.x=t[v+0],A.y=t[v+1],A.z=t[v+2]}function d(){let w=new tt,A=new tt,v=new tt,b=new tt,E=new kt,x=new kt,y=new kt;for(let z=0,P=0;z<r.length;z+=9,P+=6){w.set(r[z+0],r[z+1],r[z+2]),A.set(r[z+3],r[z+4],r[z+5]),v.set(r[z+6],r[z+7],r[z+8]),E.set(o[P+0],o[P+1]),x.set(o[P+2],o[P+3]),y.set(o[P+4],o[P+5]),b.copy(w).add(A).add(v).divideScalar(3);let C=m(b);_(E,P+0,w,C),_(x,P+2,A,C),_(y,P+4,v,C)}}function _(w,A,v,b){b<0&&w.x===1&&(o[A]=w.x-1),v.x===0&&v.z===0&&(o[A]=b/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function g(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},_i=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Me("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new kt:new tt);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new tt,s=[],r=[],o=[],a=new tt,l=new xe;for(let p=0;p<=t;p++){let d=p/t;s[p]=this.getTangentAt(d,new tt)}r[0]=new tt,o[0]=new tt;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(Le(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,d))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Le(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],p*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},aa=class extends _i{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new kt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},sc=class extends aa{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Hd=new tt,Gd=new tt,Eu=new df,wu=new df,Tu=new df,rc=class extends _i{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new tt){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Gd.subVectors(s[0],s[1]).add(s[0]),c=Gd);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Hd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);_<1e-4&&(_=1),d<1e-4&&(d=_),m<1e-4&&(m=_),Eu.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,d,_,m),wu.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,d,_,m),Tu.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,d,_,m)}else this.curveType==="catmullrom"&&(Eu.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),wu.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Tu.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Eu.calc(l),wu.calc(l),Tu.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new tt().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};oc=class extends _i{constructor(t=new kt,e=new kt,i=new kt,s=new kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new kt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set($o(t,s.x,r.x,o.x,a.x),$o(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ac=class extends _i{constructor(t=new tt,e=new tt,i=new tt,s=new tt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new tt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set($o(t,s.x,r.x,o.x,a.x),$o(t,s.y,r.y,o.y,a.y),$o(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},lc=class extends _i{constructor(t=new kt,e=new kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new kt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ao=class extends _i{constructor(t=new tt,e=new tt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new tt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cc=class extends _i{constructor(t=new kt,e=new kt,i=new kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new kt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ko(t,s.x,r.x,o.x),Ko(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hc=class extends _i{constructor(t=new tt,e=new tt,i=new tt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new tt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ko(t,s.x,r.x,o.x),Ko(t,s.y,r.y,o.y),Ko(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uc=class extends _i{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new kt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Vd(a,l.x,c.x,h.x,f.x),Vd(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new kt().fromArray(s))}return this}},Wd=Object.freeze({__proto__:null,ArcCurve:sc,CatmullRomCurve3:rc,CubicBezierCurve:oc,CubicBezierCurve3:ac,EllipseCurve:aa,LineCurve:lc,LineCurve3:ao,QuadraticBezierCurve:cc,QuadraticBezierCurve3:hc,SplineCurve:uc}),la=class extends _i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wd[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Wd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}};Uu=class{static triangulate(t,e,i=2){return c1(t,e,i)}},us=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Xd(t),Yd(i,t);let o=t.length;e.forEach(Xd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Yd(i,e[l]);let a=Uu.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};fa=class n extends ic{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},qn=class n extends ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,p=[],d=[],_=[],m=[];for(let g=0;g<h;g++){let w=g*u-o;for(let A=0;A<c;A++){let v=A*f-r;d.push(v,-w,0),_.push(0,0,1),m.push(A/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<a;w++){let A=w+c*g,v=w+c*(g+1),b=w+1+c*(g+1),E=w+1+c*g;p.push(A,v,E),p.push(v,b,E)}this.setIndex(p),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},qi=class n extends ye{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new tt,u=new tt,p=[],d=[],_=[],m=[];for(let g=0;g<=i;g++){let w=[],A=g/i,v=o+A*a,b=t*Math.cos(v),E=Math.sqrt(t*t-b*b),x=0;g===0&&o===0?x=.5/e:g===i&&l===Math.PI&&(x=-.5/e);for(let y=0;y<=e;y++){let z=y/e,P=s+z*r;f.x=-E*Math.cos(P),f.y=b,f.z=E*Math.sin(P),d.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),m.push(z+x,1-A),w.push(c++)}h.push(w)}for(let g=0;g<i;g++)for(let w=0;w<e;w++){let A=h[g][w+1],v=h[g][w],b=h[g+1][w],E=h[g+1][w+1];(g!==0||o>0)&&p.push(A,v,E),(g!==i-1||l<Math.PI)&&p.push(v,b,E)}this.setIndex(p),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};Yp={clone:Tr,merge:ei},A1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,R1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=A1,this.fragmentShader=R1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Tr(t.uniforms),this.uniformsGroups=T1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ae().setHex(s.value);break;case"v2":this.uniforms[i].value=new kt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new tt().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Fe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ce().fromArray(s.value);break;case"m4":this.uniforms[i].value=new xe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fc=class extends Mn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},co=class extends Ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=go,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},da=class extends co{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new kt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Le(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ci('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ci('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},pa=class extends Ii{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ae(16777215),this.specular=new ae(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=go,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Ma,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ze=class extends Ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=go,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Ma,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},xr=class extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dc=class extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};$s=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pc=class extends $s{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cu,endingEnd:Cu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pu:r=t,a=2*e-i;break;case Iu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Pu:o=t,l=2*i-e;break;case Iu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,d=(i-e)/(s-e),_=d*d,m=_*d,g=-u*m+2*u*_-u*d,w=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*d+1,A=(-1-p)*m+(1.5+p)*_+.5*d,v=p*m-p*_;for(let b=0;b!==a;++b)r[b]=g*o[h+b]+w*o[c+b]+A*o[l+b]+v*o[f+b];return r}},mc=class extends $s{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},gc=class extends $s{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xc=class extends $s{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(i-e)/(s-e),_=1-d;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*d;return r}let u=a*2,p=t-1;for(let d=0;d!==a;++d){let _=o[c+d],m=o[l+d],g=p*u+d*2,w=f[g],A=f[g+1],v=t*u+d*2,b=h[v],E=h[v+1],x=P1(i,e,w,b,s);r[d]=Zp(x,_,A,E,m)}return r}};yi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zr(e,this.TimeBufferType),this.values=Zr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Zr(t.times,Array),values:Zr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ul(t.settings)&&(i.settings={inTangents:Zr(t.settings.inTangents,Array),outTangents:Zr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Jo:e=this.InterpolantFactoryMethodDiscrete;break;case Kl:e=this.InterpolantFactoryMethodLinear;break;case Bl:e=this.InterpolantFactoryMethodSmooth;break;case Ru:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Me("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jo;case this.InterpolantFactoryMethodLinear:return Kl;case this.InterpolantFactoryMethodSmooth:return Bl;case this.InterpolantFactoryMethodBezier:return Ru}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ul(this.settings)&&(Kd(this.settings.inTangents,t),Kd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ul(this.settings)&&($d(this.settings.inTangents,t),$d(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Se("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Se("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Se("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Se("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&yg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Se("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Bl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,p=f+i;for(let d=0;d!==i;++d){let _=e[f+d];if(_!==e[u+d]||_!==e[p+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let p=0;p!==i;++p)e[u+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ul(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};yi.prototype.ValueTypeName="";yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=Kl;Js=class extends yi{constructor(t,e,i){super(t,e,i)}};Js.prototype.ValueTypeName="bool";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=Jo;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;vc=class extends yi{constructor(t,e,i,s){super(t,e,i,s)}};vc.prototype.ValueTypeName="color";_c=class extends yi{constructor(t,e,i,s){super(t,e,i,s)}};_c.prototype.ValueTypeName="number";yc=class extends $s{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)We.slerpFlat(r,0,o,c-a,o,c,l);return r}},ma=class extends yi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new yc(this.times,this.values,this.getValueSize(),t)}};ma.prototype.ValueTypeName="quaternion";ma.prototype.InterpolantFactoryMethodSmooth=void 0;js=class extends yi{constructor(t,e,i){super(t,e,i)}};js.prototype.ValueTypeName="string";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=Jo;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;Mc=class extends yi{constructor(t,e,i,s){super(t,e,i,s)}};Mc.prototype.ValueTypeName="vector";bc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],d=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Kp=new bc,Sc=class{constructor(t){this.manager=t!==void 0?t:Kp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Sc.DEFAULT_MATERIAL_NAME="__DEFAULT";ga=class extends Fn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},xa=class extends ga{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Au=new xe,Jd=new tt,jd=new tt,Ec=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zs,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Jd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jd),jd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Au.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Au,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Qr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Au)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Fl=new tt,Ol=new We,ss=new tt,va=class extends Fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fl,Ol,ss),ss.x===1&&ss.y===1&&ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fl,Ol,ss.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Fl,Ol,ss),ss.x===1&&ss.y===1&&ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fl,Ol,ss.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ys=new tt,Qd=new kt,tp=new kt,Gn=class extends va{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=eo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Yo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return eo*2*Math.atan(Math.tan(Yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ys.x,Ys.y).multiplyScalar(-t/Ys.z),Ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ys.x,Ys.y).multiplyScalar(-t/Ys.z)}getViewSize(t,e){return this.getViewBounds(t,Qd,tp),e.subVectors(tp,Qd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Yo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},vr=class extends va{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fu=class extends Ec{constructor(){super(new vr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_a=class extends ga{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.target=new Fn,this.shadow=new Fu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},_r=class extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Kr=-90,$r=1,ho=class extends Fn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gn(Kr,$r,t,e);s.layers=this.layers,this.add(s);let r=new Gn(Kr,$r,t,e);r.layers=this.layers,this.add(r);let o=new Gn(Kr,$r,t,e);o.layers=this.layers,this.add(o);let a=new Gn(Kr,$r,t,e);a.layers=this.layers,this.add(a);let l=new Gn(Kr,$r,t,e);l.layers=this.layers,this.add(l);let c=new Gn(Kr,$r,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},wc=class extends Gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},mf="\\[\\]\\.:\\/",I1=new RegExp("["+mf+"]","g"),gf="[^"+mf+"]",L1="[^"+mf.replace("\\.","")+"]",D1=/((?:WC+[\/:])*)/.source.replace("WC",gf),N1=/(WCOD+)?/.source.replace("WCOD",L1),U1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gf),F1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gf),O1=new RegExp("^"+D1+N1+U1+F1+"$"),z1=["material","materials","bones","map"],zl=["__proto__","constructor","prototype"],Ou=class{constructor(t,e,i){let s=i||an.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},an=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(I1,"")}static parseTrackName(t){let e=O1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);z1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Me("PropertyBinding: No target node found for track: "+this.path+".");return}if(zl.includes(i)||zl.includes(e.objectIndex)||zl.includes(s)||zl.includes(r)){Se("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Se("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Se("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};an.Composite=Ou;an.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};an.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};an.prototype.GetterByBindingType=[an.prototype._getValue_direct,an.prototype._getValue_array,an.prototype._getValue_arrayElement,an.prototype._getValue_toArray];an.prototype.SetterByBindingTypeAndVersioning=[[an.prototype._setValue_direct,an.prototype._setValue_direct_setNeedsUpdate,an.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[an.prototype._setValue_array,an.prototype._setValue_array_setNeedsUpdate,an.prototype._setValue_array_setMatrixWorldNeedsUpdate],[an.prototype._setValue_arrayElement,an.prototype._setValue_arrayElement_setNeedsUpdate,an.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[an.prototype._setValue_fromArray,an.prototype._setValue_fromArray_setNeedsUpdate,an.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];f2=new Float32Array(1),ep=new xe,yr=class{constructor(t,e,i=0,s=1/0){this.ray=new Ts(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new io,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Se("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ep.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ep),this}intersectObject(t,e=!0,i=[]){return zu(t,this,i,e),i.sort(np),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)zu(t[s],this,i,e);return i.sort(np),i}};uo=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Le(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Le(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Bu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}},ya=class extends Gi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Me("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function xm(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function X1(n){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,h,f),l.onUploadCallback();let d;if(h instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=n.HALF_FLOAT;else if(h instanceof Uint16Array)d=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=n.SHORT;else if(h instanceof Uint32Array)d=n.UNSIGNED_INT;else if(h instanceof Int32Array)d=n.INT;else if(h instanceof Int8Array)d=n.BYTE;else if(h instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,f);else{u.sort(s);let p=0;for(let d=1;d<u.length;d++){let _=u[p],m=u[d];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++p,u[p]=m)}u.length=p+1;for(let d=0,_=u.length;d<_;d++){let m=u[d];n.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}function ph(n,t,e){return new Na(n,{minFilter:Qn,generateMipmaps:t,type:Mi,colorSpace:jo,depthBuffer:e})}function yo(n,t,e){return new Mn({name:n,uniforms:t,vertexShader:De.cube_vert,fragmentShader:e,side:Pn,blending:br,depthTest:!1,depthWrite:!1})}function $p(n){return yo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jp(n){return yo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function R_(){return yo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function P_(n,t,e,i,s,r){let o=new ae(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,p=new WeakMap,d=null;function _(b){let E=b.isScene===!0?b.background:null;if(E&&E.isTexture){let x=E.mapping;(x===Cs||x===tr||x===Sa||x===Ea)&&b.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(b):E=t.get(E)}return E}function m(b){let E=b.background,x=p.get(b);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(b,x));let y=b.backgroundBlurriness;if(x.texture!==E||x.version!==E.pmremVersion||x.blurriness!==y){let z=E.image;if(!(z&&(E.isCubeTexture===!0?z.length===6&&z.includes(void 0)===!1:z.height>0)))return null;d===null&&(d=new Mf(n)),x.renderTarget=d.fromTexture(E,y,x.renderTarget),x.texture!==E&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),E.addEventListener("dispose",x.onTextureDispose),x.texture=E),x.version=E.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function g(b){let E=!1,x=_(b);x===null?A(o,a):x&&x.isColor&&(A(x,1),E=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function w(b,E){let x=_(E);x&&x.isCubeTexture?(c===void 0&&(c=new de(new hs(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:Tr(ds.backgroundCube.uniforms),vertexShader:ds.backgroundCube.vertexShader,fragmentShader:ds.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,z,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(C_.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(vm),c.material.toneMapped=ze.getTransfer(x.colorSpace)!==je,(h!==x||f!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new de(new qn(2,2),new Mn({name:"BackgroundMaterial",uniforms:Tr(ds.background.uniforms),vertexShader:ds.background.vertexShader,fragmentShader:ds.background.fragmentShader,side:Qs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ze.getTransfer(x.colorSpace)!==je,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function A(b,E){b.getRGB(uh,pf(n)),e.buffers.color.setClear(uh.r,uh.g,uh.b,E,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(b,E=1){o.set(b),a=E,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,A(o,a)},render:g,addToRenderList:w,dispose:v}}function I_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(C,N,S,D,M){let T=!1,L=f(C,D,S,N);r!==L&&(r=L,c(r.object)),T=p(C,D,S,M),T&&d(C,D,S,M),M!==null&&t.update(M,n.ELEMENT_ARRAY_BUFFER),(T||o)&&(o=!1,v(C,N,S,D),M!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(M).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function f(C,N,S,D){let M=D.wireframe===!0,T=i[N.id];T===void 0&&(T={},i[N.id]=T);let L=C.isInstancedMesh===!0?C.id:0,H=T[L];H===void 0&&(H={},T[L]=H);let X=H[S.id];X===void 0&&(X={},H[S.id]=X);let V=X[M];return V===void 0&&(V=u(l()),X[M]=V),V}function u(C){let N=[],S=[],D=[];for(let M=0;M<e;M++)N[M]=0,S[M]=0,D[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:S,attributeDivisors:D,object:C,attributes:{},index:null}}function p(C,N,S,D){let M=r.attributes,T=N.attributes,L=0,H=S.getAttributes();for(let X in H)if(H[X].location>=0){let U=M[X],R=T[X];if(R===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(R=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(R=C.instanceColor)),U===void 0||U.attribute!==R||R&&U.data!==R.data)return!0;L++}return r.attributesNum!==L||r.index!==D}function d(C,N,S,D){let M={},T=N.attributes,L=0,H=S.getAttributes();for(let X in H)if(H[X].location>=0){let U=T[X];U===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(U=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(U=C.instanceColor));let R={};R.attribute=U,U&&U.data&&(R.data=U.data),M[X]=R,L++}r.attributes=M,r.attributesNum=L,r.index=D}function _(){let C=r.newAttributes;for(let N=0,S=C.length;N<S;N++)C[N]=0}function m(C){g(C,0)}function g(C,N){let S=r.newAttributes,D=r.enabledAttributes,M=r.attributeDivisors;S[C]=1,D[C]===0&&(n.enableVertexAttribArray(C),D[C]=1),M[C]!==N&&(n.vertexAttribDivisor(C,N),M[C]=N)}function w(){let C=r.newAttributes,N=r.enabledAttributes;for(let S=0,D=N.length;S<D;S++)N[S]!==C[S]&&(n.disableVertexAttribArray(S),N[S]=0)}function A(C,N,S,D,M,T,L){L===!0?n.vertexAttribIPointer(C,N,S,M,T):n.vertexAttribPointer(C,N,S,D,M,T)}function v(C,N,S,D){_();let M=D.attributes,T=S.getAttributes(),L=N.defaultAttributeValues;for(let H in T){let X=T[H];if(X.location>=0){let V=M[H];if(V===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(V=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(V=C.instanceColor)),V!==void 0){let U=V.normalized,R=V.itemSize,et=t.get(V);if(et===void 0)continue;let B=et.buffer,G=et.type,F=et.bytesPerElement,j=G===n.INT||G===n.UNSIGNED_INT||V.gpuType===Ac;if(V.isInterleavedBufferAttribute){let k=V.data,Z=k.isInterleavedBuffer===!0?k.stride:k.itemSize,st=V.offset;if(k.isInstancedInterleavedBuffer||k.isInstancedBufferAttribute){for(let J=0;J<X.locationSize;J++)g(X.location+J,k.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let J=0;J<X.locationSize;J++)m(X.location+J);n.bindBuffer(n.ARRAY_BUFFER,B);for(let J=0;J<X.locationSize;J++)A(X.location+J,R/X.locationSize,G,U,Z*F,(st+R/X.locationSize*J)*F,j)}else{if(V.isInstancedBufferAttribute){for(let k=0;k<X.locationSize;k++)g(X.location+k,V.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let k=0;k<X.locationSize;k++)m(X.location+k);n.bindBuffer(n.ARRAY_BUFFER,B);for(let k=0;k<X.locationSize;k++)A(X.location+k,R/X.locationSize,G,U,R*F,R/X.locationSize*k*F,j)}}else if(L!==void 0){let U=L[H];if(U!==void 0)switch(U.length){case 2:n.vertexAttrib2fv(X.location,U);break;case 3:n.vertexAttrib3fv(X.location,U);break;case 4:n.vertexAttrib4fv(X.location,U);break;default:n.vertexAttrib1fv(X.location,U)}}}}w()}function b(){z();for(let C in i){let N=i[C];for(let S in N){let D=N[S];for(let M in D){let T=D[M];for(let L in T)h(T[L].object),delete T[L];delete D[M]}}delete i[C]}}function E(C){if(i[C.id]===void 0)return;let N=i[C.id];for(let S in N){let D=N[S];for(let M in D){let T=D[M];for(let L in T)h(T[L].object),delete T[L];delete D[M]}}delete i[C.id]}function x(C){for(let N in i){let S=i[N];for(let D in S){let M=S[D];if(M[C.id]===void 0)continue;let T=M[C.id];for(let L in T)h(T[L].object),delete T[L];delete M[C.id]}}}function y(C){for(let N in i){let S=i[N],D=C.isInstancedMesh===!0?C.id:0,M=S[D];if(M!==void 0){for(let T in M){let L=M[T];for(let H in L)h(L[H].object),delete L[H];delete M[T]}delete S[D],Object.keys(S).length===0&&delete i[N]}}}function z(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:P,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function L_(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function D_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==bi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let y=x===Mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ti&&x!==ai&&!y&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Me("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Me("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Me("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:d,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:w,maxVaryings:A,maxFragmentUniforms:v,maxSamples:b,samples:E}}function N_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Hn,a=new Ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||i!==0||s;return s=u,i=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let d=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!s||d===null||d.length===0||r&&!m)r?h(null):c();else{let w=r?0:i,A=w*4,v=g.clippingState||null;l.value=v,v=h(d,u,A,p);for(let b=0;b!==A;++b)v[b]=e[b];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,p,d){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,d!==!0||m===null){let g=p+_*4,w=u.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<g)&&(m=new Float32Array(g));for(let A=0,v=p;A!==_;++A,v+=4)o.copy(f[A]).applyMatrix4(w,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function k_(){return yo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_m}u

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
	`)}function H_(){return yo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ym}},`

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
	`)}function G_(){return yo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${F_}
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
	`)}function V_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Sa||p===Ea)if(t.has(u)){let d=t.get(u).texture;return a(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let _=new Na(d.height);return _.fromEquirectangularTexture(n,u),t.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,d=p===Sa||p===Ea,_=p===Cs||p===tr;if(d||_){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new _o(n)),m=d?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let w=u.image;return d&&w&&w.height>0||_&&w&&l(w)?(i===null&&(i=new _o(n)),m=d?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,p){return p===Sa?u.mapping=Cs:p===Ea&&(u.mapping=tr),u}function l(u){let p=0,d=6;for(let _=0;_<d;_++)u[_]!==void 0&&p++;return p===d}function c(u){let p=u.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function W_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ci("WebGLRenderer: "+i+" extension not supported."),s}}}function q_(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let _=r.get(d);_&&(t.remove(_),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(d){let _=d.attributes;for(let m in _)t.update(_[m],n.ARRAY_BUFFER)}function f(d){let _=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let w=_!==null?_.count:m.count-1,A=m.count>=65535?oo:ro,v=new A(Math.ceil(w/3)*6,1),b=v.array;if(_!==null){let x=_.array;g=_.version;for(let y=0,z=0;y<w;y+=3){let P=x[y+0],C=x[y+1],N=x[y+2];b[z++]=P,b[z++]=C,b[z++]=C,b[z++]=N,b[z++]=N,b[z++]=P}}else{g=m.version;for(let x=0,y=0;x<w;x+=3){let z=x+0,P=x+1,C=x+2;b[y++]=z,b[y++]=P,b[y++]=P,b[y++]=C,b[y++]=C,b[y++]=z}}v.version=g;let E=r.get(d);E&&t.remove(E),r.set(d,v)}function u(d){let _=r.get(d);if(_){let m=d.index;m!==null&&_.version<m.version&&f(d)}else f(d);return r.get(d)}function p(){for(let d in s){let _=s[d].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function X_(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*o),e.update(u,i,1)}function c(f,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,f*o,p),e.update(u,i,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,p);let _=0;for(let m=0;m<p;m++)_+=u[m];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Y_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Se("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Z_(n,t,e){let i=new WeakMap,s=new Fe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let z=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",z)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],A=0;p===!0&&(A=1),d===!0&&(A=2),_===!0&&(A=3);let v=a.attributes.position.count*A,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*b*4*f),x=new pr(E,v,b,f);x.type=ai,x.needsUpdate=!0;let y=A*4;for(let P=0;P<f;P++){let C=m[P],N=g[P],S=w[P],D=v*b*4*P;for(let M=0;M<C.count;M++){let T=M*y;p===!0&&(s.fromBufferAttribute(C,M),E[D+T+0]=s.x,E[D+T+1]=s.y,E[D+T+2]=s.z,E[D+T+3]=0),d===!0&&(s.fromBufferAttribute(N,M),E[D+T+4]=s.x,E[D+T+5]=s.y,E[D+T+6]=s.z,E[D+T+7]=0),_===!0&&(s.fromBufferAttribute(S,M),E[D+T+8]=s.x,E[D+T+9]=s.y,E[D+T+10]=s.z,E[D+T+11]=S.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new kt(v,b)},i.set(a,u),a.addEventListener("dispose",z)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let d=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function K_(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}function J_(n,t,e,i,s,r){let o=new Vn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ye;h.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ne([0,2,0,0,2,0],2));let f=new fc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new de(h,f),p=new vr(-1,1,1,-1,0,1),d=null,_=null,m=!1,g,w=null,A=[],v=!1,b=performance.now();this.setSize=function(E,x){o.setSize(E,x),a!==null&&a.setSize(E,x),l!==null&&l.setSize(E,x);for(let y=0;y<A.length;y++){let z=A[y];z.setSize&&z.setSize(E,x)}},this.setEffects=function(E){A=E,v=A.length>0&&A[0].isRenderPass===!0;let x=o.width,y=o.height;A.length>0&&a===null&&(a=new Vn(x,y,{type:Mi,depthBuffer:!1,stencilBuffer:!1}),l=new Vn(x,y,{type:Mi,depthBuffer:!1,stencilBuffer:!1}));let z=s===!0&&A.some(P=>P.needsDepthTexture===!0);z!==(o.depthTexture!==null)&&(z===!0&&c===null&&(c=new Vi(x,y),r===!0&&(c.format=Ni,c.type=Ps)),o.dispose(),o.depthTexture=z?c:null,o.resolveDepthBuffer=z,o.storeMultisampledDepthBuffer=z);for(let P=0;P<A.length;P++){let C=A[P];C.setSize&&C.setSize(x,y),z&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,x){if(m||E.toneMapping===On&&A.length===0)return!1;if(w=x,x!==null){let y=x.width,z=x.height;(o.width!==y||o.height!==z)&&this.setSize(y,z)}return v===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=On,!0},this.hasRenderPass=function(){return v},this.end=function(E){E.toneMapping=g,m=!0;let x=performance.now(),y=(x-b)/1e3;b=x;let z=o,P=a;for(let C=0;C<A.length;C++){let N=A[C];N.enabled!==!1&&(N.render(E,P,z,y),N.needsSwap!==!1&&(z=P,P=P===a?l:a))}if(d!==E.outputColorSpace||_!==E.toneMapping){d=E.outputColorSpace,_=E.toneMapping,f.defines={},ze.getTransfer(d)===je&&(f.defines.SRGB_TRANSFER="");let C=$_[_];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=z.texture,E.setRenderTarget(w),E.render(u,p),w=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}function Mo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=tm[s];if(r===void 0&&(r=new Float32Array(s),tm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function In(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ln(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function gh(n,t){let e=em[t];e===void 0&&(e=new Int32Array(t),em[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function j_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Q_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;n.uniform2fv(this.addr,t),Ln(e,t)}}function ty(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(In(e,t))return;n.uniform3fv(this.addr,t),Ln(e,t)}}function ey(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;n.uniform4fv(this.addr,t),Ln(e,t)}}function ny(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(In(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ln(e,t)}else{if(In(e,i))return;sm.set(i),n.uniformMatrix2fv(this.addr,!1,sm),Ln(e,i)}}function iy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(In(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ln(e,t)}else{if(In(e,i))return;im.set(i),n.uniformMatrix3fv(this.addr,!1,im),Ln(e,i)}}function sy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(In(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ln(e,t)}else{if(In(e,i))return;nm.set(i),n.uniformMatrix4fv(this.addr,!1,nm),Ln(e,i)}}function ry(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function oy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;n.uniform2iv(this.addr,t),Ln(e,t)}}function ay(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(In(e,t))return;n.uniform3iv(this.addr,t),Ln(e,t)}}function ly(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;n.uniform4iv(this.addr,t),Ln(e,t)}}function cy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function hy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;n.uniform2uiv(this.addr,t),Ln(e,t)}}function uy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(In(e,t))return;n.uniform3uiv(this.addr,t),Ln(e,t)}}function fy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;n.uniform4uiv(this.addr,t),Ln(e,t)}}function xh(n){return n.version===0&&(n.compareFunction=lf,n.needsUpdate=!0),n}function dy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=xh(bm):r=Mm,e.setTexture2D(t||r,s)}function py(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||wm,s)}function my(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=xh(Sm):r=Tm,e.setTextureCube(t||r,s)}function gy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Em,s)}function xy(n){switch(n){case 5126:return j_;case 35664:return Q_;case 35665:return ty;case 35666:return ey;case 35674:return ny;case 35675:return iy;case 35676:return sy;case 5124:case 35670:return ry;case 35667:case 35671:return oy;case 35668:case 35672:return ay;case 35669:case 35673:return ly;case 5125:return cy;case 36294:return hy;case 36295:return uy;case 36296:return fy;case 35678:case 36198:case 36298:case 36306:case 35682:return dy;case 35679:case 36299:case 36307:return py;case 35680:case 36300:case 36308:case 36293:return my;case 36289:case 36303:case 36311:case 36292:return gy}}function vy(n,t){n.uniform1fv(this.addr,t)}function _y(n,t){let e=Mo(t,this.size,2);n.uniform2fv(this.addr,e)}function yy(n,t){let e=Mo(t,this.size,3);n.uniform3fv(this.addr,e)}function My(n,t){let e=Mo(t,this.size,4);n.uniform4fv(this.addr,e)}function by(n,t){let e=Mo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Sy(n,t){let e=Mo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ey(n,t){let e=Mo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function wy(n,t){n.uniform1iv(this.addr,t)}function Ty(n,t){n.uniform2iv(this.addr,t)}function Ay(n,t){n.uniform3iv(this.addr,t)}function Ry(n,t){n.uniform4iv(this.addr,t)}function Cy(n,t){n.uniform1uiv(this.addr,t)}function Py(n,t){n.uniform2uiv(this.addr,t)}function Iy(n,t){n.uniform3uiv(this.addr,t)}function Ly(n,t){n.uniform4uiv(this.addr,t)}function Dy(n,t,e){let i=this.cache,s=t.length,r=gh(e,s);In(i,r)||(n.uniform1iv(this.addr,r),Ln(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=xh(bm):o=Mm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Ny(n,t,e){let i=this.cache,s=t.length,r=gh(e,s);In(i,r)||(n.uniform1iv(this.addr,r),Ln(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||wm,r[o])}function Uy(n,t,e){let i=this.cache,s=t.length,r=gh(e,s);In(i,r)||(n.uniform1iv(this.addr,r),Ln(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=xh(Sm):o=Tm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Fy(n,t,e){let i=this.cache,s=t.length,r=gh(e,s);In(i,r)||(n.uniform1iv(this.addr,r),Ln(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Em,r[o])}function Oy(n){switch(n){case 5126:return vy;case 35664:return _y;case 35665:return yy;case 35666:return My;case 35674:return by;case 35675:return Sy;case 35676:return Ey;case 5124:case 35670:return wy;case 35667:case 35671:return Ty;case 35668:case 35672:return Ay;case 35669:case 35673:return Ry;case 5125:return Cy;case 36294:return Py;case 36295:return Iy;case 36296:return Ly;case 35678:case 36198:case 36298:case 36306:case 35682:return Dy;case 35679:case 36299:case 36307:return Ny;case 35680:case 36300:case 36308:case 36293:return Uy;case 36289:case 36303:case 36311:case 36292:return Fy}}function rm(n,t){n.seq.push(t),n.map[t.id]=t}function zy(n,t,e){let i=n.name,s=i.length;for(_f.lastIndex=0;;){let r=_f.exec(i),o=_f.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){rm(e,c===void 0?new bf(a,n,t):new Sf(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Ef(a),rm(e,f)),e=f}}}function om(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function Hy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function Gy(n){ze._getMatrix(am,ze.workingColorSpace,n);let t=`mat3( ${am.elements.map(e=>e.toFixed(4))} )`;switch(ze.getTransfer(n)){case Qo:return[t,"LinearTransferOETF"];case je:return[t,"sRGBTransferOETF"];default:return Me("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function lm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Hy(n.getShaderSource(t),a)}else return r}function Vy(n,t){let e=Gy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function qy(n,t){let e=Wy[t];return e===void 0?(Me("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Xy(){ze.getLuminanceCoefficients(fh);let n=fh.x.toFixed(4),t=fh.y.toFixed(4),e=fh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function Zy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ky(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Da(n){return n!==""}function cm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function hm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function wf(n){return n.replace($y,Jy)}function Jy(n,t){let e=De[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wf(e)}function um(n){return n.replace(jy,Qy)}function Qy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fm(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function eM(n){return tM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function iM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":nM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function rM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":sM[n.combine]||"ENVMAP_BLENDING_NONE"}function oM(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=eM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=iM(e),f=rM(e),u=Yy(e),p=Zy(r),d=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Da).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Da).join(`
`),m.length>0&&(m+=`
`)):(_=[fm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),m=[fm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==On?"#define TONE_MAPPING":"",e.toneMapping!==On?De.tonemapping_pars_fragment:"",e.toneMapping!==On?qy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,Vy("linearToOutputTexel",e.outputColorSpace),Xy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Da).join(`
`)),o=wf(o),o=cm(o,e),o=hm(o,e),a=wf(a),a=cm(a,e),a=hm(a,e),o=um(o),a=um(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===cf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=g+_+o,A=g+m+a,v=om(s,s.VERTEX_SHADER,w),b=om(s,s.FRAGMENT_SHADER,A);s.attachShader(d,v),s.attachShader(d,b),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function E(P){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(d)||"",N=s.getShaderInfoLog(v)||"",S=s.getShaderInfoLog(b)||"",D=C.trim(),M=N.trim(),T=S.trim(),L=!0,H=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,v,b);else{let X=lm(s,v,"vertex"),V=lm(s,b,"fragment");Se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+D+`
`+X+`
`+V)}else D!==""?Me("WebGLProgram: Program Info Log:",D):(M===""||T==="")&&(H=!1);H&&(P.diagnostics={runnable:L,programLog:D,vertexShader:{log:M,prefix:_},fragmentShader:{log:T,prefix:m}})}s.deleteShader(v),s.deleteShader(b),x=new vo(s,d),y=Ky(s,d)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(d,By)),z},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ky++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=v,this.fragmentShader=b,this}function lM(n){return n===er||n===Ca||n===Pa}function cM(n,t,e,i,s,r){let o=new io,a=new Tf,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,y,z,P,C,N){let S=P.fog,D=C.geometry,M=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,T=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,L=t.get(x.envMap||M,T),H=u[x.type],X=i.precision;x.precision!==null&&(X=i.getMaxPrecision(x.precision),X!==x.precision&&Me("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let V=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,U=V!==void 0?V.length:0,R=0;D.morphAttributes.position!==void 0&&(R=1),D.morphAttributes.normal!==void 0&&(R=2),D.morphAttributes.color!==void 0&&(R=3);let et,B,G,F;if(H){let Zt=ds[H];et=Zt.vertexShader,B=Zt.fragmentShader}else{et=x.vertexShader,B=x.fragmentShader;let Zt=a.getVertexShaderStage(x),Re=a.getFragmentShaderStage(x);a.update(x,Zt,Re),G=Zt.id,F=Re.id}let j=n.getRenderTarget(),k=n.state.buffers.depth.getReversed(),Z=C.isInstancedMesh===!0,st=C.isBatchedMesh===!0,J=!!x.map,nt=!!x.matcap,q=!!L,$=q&&L.isPMREMTexture===!0,at=!!x.aoMap,rt=!!x.lightMap,mt=!!x.bumpMap&&x.wireframe===!1,lt=!!x.normalMap,pt=!!x.displacementMap,ht=!!x.emissiveMap,At=!!x.metalnessMap,Et=!!x.roughnessMap,Ft=x.anisotropy>0,Q=x.clearcoat>0,Vt=x.diffuseRoughness>0,Bt=x.dispersion>0,Lt=x.retroreflectivity>0,Mt=x.iridescence>0,ie=x.sheen>0,Pt=x.transmission>0,ee=Ft&&!!x.anisotropyMap,W=Q&&!!x.clearcoatMap,I=Q&&!!x.clearcoatNormalMap,ut=Q&&!!x.clearcoatRoughnessMap,Rt=Vt&&!!x.diffuseRoughnessMap,vt=Mt&&!!x.iridescenceMap,Dt=Mt&&!!x.iridescenceThicknessMap,Ht=ie&&!!x.sheenColorMap,St=ie&&!!x.sheenRoughnessMap,Tt=!!x.specularMap,qt=!!x.specularColorMap,re=!!x.specularIntensityMap,it=Pt&&!!x.transmissionMap,wt=Pt&&!!x.thicknessMap,Ot=!!x.gradientMap,Wt=!!x.alphaMap,$t=x.alphaTest>0,jt=!!x.alphaHash,ve=!!x.extensions,zt=On;x.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(zt=n.toneMapping);let Ae=$?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,me={shaderID:H,shaderType:x.type,shaderName:x.name,vertexShader:et,fragmentShader:B,defines:x.defines,customVertexShaderID:G,customFragmentShaderID:F,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:st,batchingColor:st&&C._colorsTexture!==null,instancing:Z,instancingColor:Z&&C.instanceColor!==null,instancingMorph:Z&&C.morphTexture!==null,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ze.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:J,matcap:nt,envMap:q,envMapMode:q&&L.mapping,envMapPMREM:$,envMapMaxLod:$?Ae.length-1:null,envMapSize:$?Ae[0].width:null,aoMap:at,lightMap:rt,bumpMap:mt,normalMap:lt,displacementMap:pt,emissiveMap:ht,normalMapObjectSpace:lt&&x.normalMapType===Rp,normalMapTangentSpace:lt&&x.normalMapType===go,packedNormalMap:lt&&x.normalMapType===go&&lM(x.normalMap.format),metalnessMap:At,roughnessMap:Et,anisotropy:Ft,anisotropyMap:ee,clearcoat:Q,clearcoatMap:W,clearcoatNormalMap:I,clearcoatRoughnessMap:ut,diffuseRoughness:Vt,diffuseRoughnessMap:Rt,dispersion:Bt,retroreflection:Lt,iridescence:Mt,iridescenceMap:vt,iridescenceThicknessMap:Dt,sheen:ie,sheenColorMap:Ht,sheenRoughnessMap:St,specularMap:Tt,specularColorMap:qt,specularIntensityMap:re,transmission:Pt,transmissionMap:it,thicknessMap:wt,gradientMap:Ot,opaque:x.transparent===!1&&x.blending===po&&x.alphaToCoverage===!1,alphaMap:Wt,alphaTest:$t,alphaHash:jt,combine:x.combine,mapUv:J&&p(x.map.channel),aoMapUv:at&&p(x.aoMap.channel),lightMapUv:rt&&p(x.lightMap.channel),bumpMapUv:mt&&p(x.bumpMap.channel),normalMapUv:lt&&p(x.normalMap.channel),displacementMapUv:pt&&p(x.displacementMap.channel),emissiveMapUv:ht&&p(x.emissiveMap.channel),metalnessMapUv:At&&p(x.metalnessMap.channel),roughnessMapUv:Et&&p(x.roughnessMap.channel),anisotropyMapUv:ee&&p(x.anisotropyMap.channel),clearcoatMapUv:W&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:I&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Rt&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:vt&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:St&&p(x.sheenRoughnessMap.channel),specularMapUv:Tt&&p(x.specularMap.channel),specularColorMapUv:qt&&p(x.specularColorMap.channel),specularIntensityMapUv:re&&p(x.specularIntensityMap.channel),transmissionMapUv:it&&p(x.transmissionMap.channel),thicknessMapUv:wt&&p(x.thicknessMap.channel),alphaMapUv:Wt&&p(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(lt||Ft),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(J||Wt),fog:!!S,useFog:x.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&lt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:k,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:R,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Zt=>Zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:zt,decodeVideoTexture:J&&x.map.isVideoTexture===!0&&ze.getTransfer(x.map.colorSpace)===je,decodeVideoTextureEmissive:ht&&x.emissiveMap.isVideoTexture===!0&&ze.getTransfer(x.emissiveMap.colorSpace)===je,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ke,flipSided:x.side===Pn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ve&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&x.extensions.multiDraw===!0||st)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return me.vertexUv1s=l.has(1),me.vertexUv2s=l.has(2),me.vertexUv3s=l.has(3),l.clear(),me}function _(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let z in x.defines)y.push(z),y.push(x.defines[z]);return x.isRawShaderMaterial===!1&&(m(y,x),g(y,x)),y.push(x.customProgramCacheKey),y.join()}function m(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function g(x,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function w(x){let y=u[x.type],z;if(y){let P=ds[y];z=Yp.clone(P.uniforms)}else z=x.uniforms;return z}function A(x,y){let z=h.get(y);return z!==void 0?++z.usedTimes:(z=new oM(n,y,x,s),c.push(z),h.set(y,z)),z}function v(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function E(){a.dispose()}return{getParameters:d,getProgramCacheKey:_,getUniforms:w,acquireProgram:A,releaseProgram:v,releaseShaderCache:b,programs:c,dispose:E}}function hM(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function uM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function dm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function pm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,d,_,m,g){let w=n[t];return w===void 0?(w={id:u.id,object:u,geometry:p,material:d,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:g},n[t]=w):(w.id=u.id,w.object=u,w.geometry=p,w.material=d,w.materialVariant=o(u),w.groupOrder=_,w.renderOrder=u.renderOrder,w.z=m,w.group=g),t++,w}function l(u,p,d,_,m,g,w){w.reversedDepth===!0&&(m=-m);let A=a(u,p,d,_,m,g);d.transmission>0?i.push(A):d.transparent===!0?s.push(A):e.push(A)}function c(u,p,d,_,m,g){let w=a(u,p,d,_,m,g);d.transmission>0?i.unshift(w):d.transparent===!0?s.unshift(w):e.unshift(w)}function h(u,p){e.length>1&&e.sort(u||uM),i.length>1&&i.sort(p||dm),s.length>1&&s.sort(p||dm)}function f(){for(let u=t,p=n.length;u<p;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function fM(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new pm,n.set(i,[o])):s>=r.length?(o=new pm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function dM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new tt,color:new ae};break;case"SpotLight":e={position:new tt,direction:new tt,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new tt,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new tt,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return n[t.id]=e,e}}}function pM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function gM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function xM(n){let t=new dM,e=pM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new tt,r=new xe,o=new xe;function a(c){let h=0,f=0,u=0,p=0,d=0,_=0,m=0,g=0,w=0,A=0,v=0,b=0,E=0,x=0,y=0,z=0;c.sort(gM);for(let C=0,N=c.length;C<N;C++){let S=c[C],D=S.color,M=S.intensity,T=S.distance,L=null;if(S.shadow&&S.shadow.map&&(S.shadow.map.texture.format===er?L=S.shadow.map.texture:L=S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)h+=D.r*M,f+=D.g*M,u+=D.b*M;else if(S.isSunLight){let H=t.get(S);if(H.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let X=S.shadow,V=e.get(S);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[d]=V,i.sunShadowMap[d]=L;let U=X.getViewportCount();for(let R=0;R<U;R++)i.sunShadowMatrix[_+R]=X.getMatrix(R),i.sunShadowCascade[_+R]=X._cascadeData[R];_+=U,d++}i.sun[p]=H,p++}else if(S.isDirectionalLight){let H=t.get(S);if(H.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let X=S.shadow,V=e.get(S);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,i.directionalShadow[m]=V,i.directionalShadowMap[m]=L,i.directionalShadowMatrix[m]=S.shadow.matrix,b++}i.directional[m]=H,m++}else if(S.isSpotLight){let H=t.get(S);H.position.setFromMatrixPosition(S.matrixWorld),H.color.copy(D).multiplyScalar(M),H.distance=T,H.coneCos=Math.cos(S.angle),H.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),H.decay=S.decay,i.spot[w]=H;let X=S.shadow;if(S.map&&(i.spotLightMap[y]=S.map,y++,X.updateMatrices(S),S.castShadow&&z++),i.spotLightMatrix[w]=X.matrix,S.castShadow){let V=e.get(S);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,i.spotShadow[w]=V,i.spotShadowMap[w]=L,x++}w++}else if(S.isRectAreaLight){let H=t.get(S);H.color.copy(D).multiplyScalar(M),H.halfWidth.set(S.width*.5,0,0),H.halfHeight.set(0,S.height*.5,0),i.rectArea[A]=H,A++}else if(S.isPointLight){let H=t.get(S);if(H.color.copy(S.color).multiplyScalar(S.intensity),H.distance=S.distance,H.decay=S.decay,S.castShadow){let X=S.shadow,V=e.get(S);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,V.shadowCameraNear=X.camera.near,V.shadowCameraFar=X.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=L,i.pointShadowMatrix[g]=S.shadow.matrix,E++}i.point[g]=H,g++}else if(S.isHemisphereLight){let H=t.get(S);H.skyColor.copy(S.color).multiplyScalar(M),H.groundColor.copy(S.groundColor).multiplyScalar(M),i.hemi[v]=H,v++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=te.LTC_FLOAT_1,i.rectAreaLTC2=te.LTC_FLOAT_2):(i.rectAreaLTC1=te.LTC_HALF_1,i.rectAreaLTC2=te.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let P=i.hash;(P.sunLength!==p||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==w||P.rectAreaLength!==A||P.hemiLength!==v||P.numSunShadows!==d||P.numDirectionalShadows!==b||P.numPointShadows!==E||P.numSpotShadows!==x||P.numSpotMaps!==y)&&(i.sun.length=p,i.directional.length=m,i.spot.length=w,i.rectArea.length=A,i.point.length=g,i.hemi.length=v,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+y-z,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=z,P.sunLength=p,P.directionalLength=m,P.pointLength=g,P.spotLength=w,P.rectAreaLength=A,P.hemiLength=v,P.numSunShadows=d,P.numDirectionalShadows=b,P.numPointShadows=E,P.numSpotShadows=x,P.numSpotMaps=y,i.version=mM++)}function l(c,h){let f=0,u=0,p=0,d=0,_=0,m=0,g=h.matrixWorldInverse;for(let w=0,A=c.length;w<A;w++){let v=c[w];if(v.isSunLight){let b=i.sun[f];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),f++}else if(v.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(v.isSpotLight){let b=i.spot[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let b=i.rectArea[_];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let b=i.point[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),p++}else if(v.isHemisphereLight){let b=i.hemi[m];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function mm(n){let t=new xM(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){i.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function vM(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new mm(n),t.set(s,[a])):r>=o.length?(a=new mm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}function SM(n,t,e){let i=new Zs,s=new kt,r=new kt,o=new Fe,a=new xr,l=new dc,c={},h=e.maxTextureSize,f={[Qs]:Pn,[Pn]:Qs,[ke]:ke},u=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:_M,fragmentShader:yM}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let d=new ye;d.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new de(d,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mr;let g=this.type;this.render=function(E,x,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===rp&&(Me("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mr);let z=n.getRenderTarget(),P=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),N=n.state;N.setBlending(br),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let S=g!==this.type;S&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(M=>M.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,M=E.length;D<M;D++){let T=E[D],L=T.shadow;if(L===void 0){Me("WebGLShadowMap:",T,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let H=L.getFrameExtents();s.multiply(H),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,L.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(L.camera._reversedDepth=X,L.map===null||S===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===fo){if(T.isPointLight){Me("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Vn(s.x,s.y,{format:er,type:Mi,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),L.map.texture.name=T.name+".shadowMap",L.map.depthTexture=new Vi(s.x,s.y,ai),L.map.depthTexture.name=T.name+".shadowMapDepth",L.map.depthTexture.format=os,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=un,L.map.depthTexture.magFilter=un}else T.isPointLight?(L.map=new Na(s.x),L.map.depthTexture=new ra(s.x,Yi)):(L.map=new Vn(s.x,s.y),L.map.depthTexture=new Vi(s.x,s.y,Yi)),L.map.depthTexture.name=T.name+".shadowMap",L.map.depthTexture.format=os,this.type===Mr?(L.map.depthTexture.compareFunction=X?af:of,L.map.depthTexture.minFilter=Rn,L.map.depthTexture.magFilter=Rn):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=un,L.map.depthTexture.magFilter=un);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let V=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();T.isPointLight!==!0&&L.updateMatrices(T,y);let U=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:y.layers;for(let R=0;R<V;R++){let et=L.getCamera(R);if(T.isPointLight){let B=L.camera,G=L.matrix,F=T.distance||B.far;F!==B.far&&(B.far=F,B.updateProjectionMatrix()),La.setFromMatrixPosition(T.matrixWorld),B.position.copy(La),yf.copy(B.position),yf.add(MM[R]),B.up.copy(bM[R]),B.lookAt(yf),B.updateMatrixWorld(),G.makeTranslation(-La.x,-La.y,-La.z),gm.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),L._frustum.setFromProjectionMatrix(gm,B.coordinateSystem,B.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)n.setRenderTarget(L.map,R),n.clear();else{R===0&&(n.setRenderTarget(L.map),n.clear());let B=L.getViewport(R);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),N.viewport(o)}i=L.getFrustum(R),v(x,y,et,T,U,this.type)}L.isPointLightShadow!==!0&&this.type===fo&&w(L,y),L.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(z,P,C)};function w(E,x){let y=t.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Vn(s.x,s.y,{format:er,type:Mi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(x,null,y,u,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(x,null,y,p,_,null)}function A(E,x,y,z){let P=null,C=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)P=C;else if(P=y.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=P.uuid,S=x.uuid,D=c[N];D===void 0&&(D={},c[N]=D);let M=D[S];M===void 0&&(M=P.clone(),D[S]=M,x.addEventListener("dispose",b)),P=M}if(P.visible=x.visible,P.wireframe=x.wireframe,z===fo?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:f[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,y.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let N=n.properties.get(P);N.light=y}return P}function v(E,x,y,z,P,C){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===fo)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);let D=t.update(E),M=E.material;if(Array.isArray(M)){let T=D.groups;for(let L=0,H=T.length;L<H;L++){let X=T[L],V=M[X.materialIndex];if(V&&V.visible){let U=A(E,V,z,C);E.onBeforeShadow(n,E,x,y,D,U,X),n.renderBufferDirect(y,null,D,U,E,X),E.onAfterShadow(n,E,x,y,D,U,X)}}}else if(M.visible){let T=A(E,M,z,C);E.onBeforeShadow(n,E,x,y,D,T,null),n.renderBufferDirect(y,null,D,T,E,null),E.onAfterShadow(n,E,x,y,D,T,null)}}let S=E.children;for(let D=0,M=S.length;D<M;D++)v(S[D],x,y,z,P,C)}function b(E){E.target.removeEventListener("dispose",b);for(let y in c){let z=c[y],P=E.target.uuid;P in z&&(z[P].dispose(),delete z[P])}}}function EM(n,t){function e(){let it=!1,wt=new Fe,Ot=null,Wt=new Fe(0,0,0,0);return{setMask:function($t){Ot!==$t&&!it&&(n.colorMask($t,$t,$t,$t),Ot=$t)},setLocked:function($t){it=$t},setClear:function($t,jt,ve,zt,Ae){Ae===!0&&($t*=zt,jt*=zt,ve*=zt),wt.set($t,jt,ve,zt),Wt.equals(wt)===!1&&(n.clearColor($t,jt,ve,zt),Wt.copy(wt))},reset:function(){it=!1,Ot=null,Wt.set(-1,0,0,0)}}}function i(){let it=!1,wt=!1,Ot=null,Wt=null,$t=null;return{setReversed:function(jt){if(wt!==jt){let ve=t.get("EXT_clip_control");jt?ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.ZERO_TO_ONE_EXT):ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.NEGATIVE_ONE_TO_ONE_EXT),wt=jt;let zt=$t;$t=null,this.setClear(zt)}},getReversed:function(){return wt},setTest:function(jt){jt?k(n.DEPTH_TEST):Z(n.DEPTH_TEST)},setMask:function(jt){Ot!==jt&&!it&&(n.depthMask(jt),Ot=jt)},setFunc:function(jt){if(wt&&(jt=Bp[jt]),Wt!==jt){switch(jt){case Hl:n.depthFunc(n.NEVER);break;case Gl:n.depthFunc(n.ALWAYS);break;case Vl:n.depthFunc(n.LESS);break;case jr:n.depthFunc(n.LEQUAL);break;case Wl:n.depthFunc(n.EQUAL);break;case ql:n.depthFunc(n.GEQUAL);break;case Xl:n.depthFunc(n.GREATER);break;case Yl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Wt=jt}},setLocked:function(jt){it=jt},setClear:function(jt){$t!==jt&&($t=jt,wt&&(jt=1-jt),n.clearDepth(jt))},reset:function(){it=!1,Ot=null,Wt=null,$t=null,wt=!1}}}function s(){let it=!1,wt=null,Ot=null,Wt=null,$t=null,jt=null,ve=null,zt=null,Ae=null;return{setTest:function(me){it||(me?k(n.STENCIL_TEST):Z(n.STENCIL_TEST))},setMask:function(me){wt!==me&&!it&&(n.stencilMask(me),wt=me)},setFunc:function(me,Zt,Re){(Ot!==me||Wt!==Zt||$t!==Re)&&(n.stencilFunc(me,Zt,Re),Ot=me,Wt=Zt,$t=Re)},setOp:function(me,Zt,Re){(jt!==me||ve!==Zt||zt!==Re)&&(n.stencilOp(me,Zt,Re),jt=me,ve=Zt,zt=Re)},setLocked:function(me){it=me},setClear:function(me){Ae!==me&&(n.clearStencil(me),Ae=me)},reset:function(){it=!1,wt=null,Ot=null,Wt=null,$t=null,jt=null,ve=null,zt=null,Ae=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,d=[],_=null,m=!1,g=null,w=null,A=null,v=null,b=null,E=null,x=null,y=new ae(0,0,0),z=0,P=!1,C=null,N=null,S=null,D=null,M=null,T=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,H=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(X)[1]),L=H>=1):X.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),L=H>=2);let V=null,U={},R=n.getParameter(n.SCISSOR_BOX),et=n.getParameter(n.VIEWPORT),B=new Fe().fromArray(R),G=new Fe().fromArray(et);function F(it,wt,Ot,Wt){let $t=new Uint8Array(4),jt=n.createTexture();n.bindTexture(it,jt),n.texParameteri(it,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(it,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ve=0;ve<Ot;ve++)it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?n.texImage3D(wt,0,n.RGBA,1,1,Wt,0,n.RGBA,n.UNSIGNED_BYTE,$t):n.texImage2D(wt+ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,$t);return jt}let j={};j[n.TEXTURE_2D]=F(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=F(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=F(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=F(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),k(n.DEPTH_TEST),o.setFunc(jr),lt(!1),pt(ku),k(n.CULL_FACE),rt(br);function k(it){h[it]!==!0&&(n.enable(it),h[it]=!0)}function Z(it){h[it]!==!1&&(n.disable(it),h[it]=!1)}function st(it,wt){return it===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===wt&&u[n.READ_FRAMEBUFFER]===wt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,wt),u[n.DRAW_FRAMEBUFFER]=wt,u[n.READ_FRAMEBUFFER]=wt,!0):u[it]===wt?!1:(n.bindFramebuffer(it,wt),u[it]=wt,!0)}function J(it){return it===n.FRAMEBUFFER&&(it=n.DRAW_FRAMEBUFFER),u[it]||null}function nt(it,wt){let Ot=d,Wt=!1;if(it){Ot=p.get(wt),Ot===void 0&&(Ot=[],p.set(wt,Ot));let $t=it.textures;if(Ot.length!==$t.length||Ot[0]!==n.COLOR_ATTACHMENT0){for(let jt=0,ve=$t.length;jt<ve;jt++)Ot[jt]=n.COLOR_ATTACHMENT0+jt;Ot.length=$t.length,Wt=!0}}else Ot[0]!==n.BACK&&(Ot[0]=n.BACK,Wt=!0);Wt&&n.drawBuffers(Ot)}function q(it){return _!==it?(n.useProgram(it),_=it,!0):!1}let $={[Sr]:n.FUNC_ADD,[ap]:n.FUNC_SUBTRACT,[lp]:n.FUNC_REVERSE_SUBTRACT};$[cp]=n.MIN,$[hp]=n.MAX;let at={[up]:n.ZERO,[fp]:n.ONE,[dp]:n.SRC_COLOR,[Vu]:n.SRC_ALPHA,[_p]:n.SRC_ALPHA_SATURATE,[xp]:n.DST_COLOR,[mp]:n.DST_ALPHA,[pp]:n.ONE_MINUS_SRC_COLOR,[Wu]:n.ONE_MINUS_SRC_ALPHA,[vp]:n.ONE_MINUS_DST_COLOR,[gp]:n.ONE_MINUS_DST_ALPHA,[yp]:n.CONSTANT_COLOR,[Mp]:n.ONE_MINUS_CONSTANT_COLOR,[bp]:n.CONSTANT_ALPHA,[Sp]:n.ONE_MINUS_CONSTANT_ALPHA};function rt(it,wt,Ot,Wt,$t,jt,ve,zt,Ae,me){if(it===br){m===!0&&(Z(n.BLEND),m=!1);return}if(m===!1&&(k(n.BLEND),m=!0),it!==op){if(it!==g||me!==P){if((w!==Sr||b!==Sr)&&(n.blendEquation(n.FUNC_ADD),w=Sr,b=Sr),me)switch(it){case po:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rs:n.blendFunc(n.ONE,n.ONE);break;case Hu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Se("WebGLState: Invalid blending: ",it);break}else switch(it){case po:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Hu:Se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gu:Se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Se("WebGLState: Invalid blending: ",it);break}A=null,v=null,E=null,x=null,y.set(0,0,0),z=0,g=it,P=me}return}$t=$t||wt,jt=jt||Ot,ve=ve||Wt,(wt!==w||$t!==b)&&(n.blendEquationSeparate($[wt],$[$t]),w=wt,b=$t),(Ot!==A||Wt!==v||jt!==E||ve!==x)&&(n.blendFuncSeparate(at[Ot],at[Wt],at[jt],at[ve]),A=Ot,v=Wt,E=jt,x=ve),(zt.equals(y)===!1||Ae!==z)&&(n.blendColor(zt.r,zt.g,zt.b,Ae),y.copy(zt),z=Ae),g=it,P=!1}function mt(it,wt){it.side===ke?Z(n.CULL_FACE):k(n.CULL_FACE);let Ot=it.side===Pn;wt&&(Ot=!Ot),lt(Ot),it.blending===po&&it.transparent===!1?rt(br):rt(it.blending,it.blendEquation,it.blendSrc,it.blendDst,it.blendEquationAlpha,it.blendSrcAlpha,it.blendDstAlpha,it.blendColor,it.blendAlpha,it.premultipliedAlpha),o.setFunc(it.depthFunc),o.setTest(it.depthTest),o.setMask(it.depthWrite),r.setMask(it.colorWrite);let Wt=it.stencilWrite;a.setTest(Wt),Wt&&(a.setMask(it.stencilWriteMask),a.setFunc(it.stencilFunc,it.stencilRef,it.stencilFuncMask),a.setOp(it.stencilFail,it.stencilZFail,it.stencilZPass)),At(it.polygonOffset,it.polygonOffsetFactor,it.polygonOffsetUnits),it.alphaToCoverage===!0?k(n.SAMPLE_ALPHA_TO_COVERAGE):Z(n.SAMPLE_ALPHA_TO_COVERAGE)}function lt(it){C!==it&&(it?n.frontFace(n.CW):n.frontFace(n.CCW),C=it)}function pt(it){it!==ip?(k(n.CULL_FACE),it!==N&&(it===ku?n.cullFace(n.BACK):it===sp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Z(n.CULL_FACE),N=it}function ht(it){it!==S&&(L&&n.lineWidth(it),S=it)}function At(it,wt,Ot){it?(k(n.POLYGON_OFFSET_FILL),(D!==wt||M!==Ot)&&(D=wt,M=Ot,o.getReversed()&&(wt=-wt,Ot=-Ot),n.polygonOffset(wt,Ot))):Z(n.POLYGON_OFFSET_FILL)}function Et(it){it?k(n.SCISSOR_TEST):Z(n.SCISSOR_TEST)}function Ft(it){it===void 0&&(it=n.TEXTURE0+T-1),V!==it&&(n.activeTexture(it),V=it)}function Q(it,wt,Ot){Ot===void 0&&(V===null?Ot=n.TEXTURE0+T-1:Ot=V);let Wt=U[Ot];Wt===void 0&&(Wt={type:void 0,texture:void 0},U[Ot]=Wt),(Wt.type!==it||Wt.texture!==wt)&&(V!==Ot&&(n.activeTexture(Ot),V=Ot),n.bindTexture(it,wt||j[it]),Wt.type=it,Wt.texture=wt)}function Vt(){let it=U[V];it!==void 0&&it.type!==void 0&&(n.bindTexture(it.type,null),it.type=void 0,it.texture=void 0)}function Bt(){try{n.compressedTexImage2D(...arguments)}catch(it){Se("WebGLState:",it)}}function Lt(){try{n.compressedTexImage3D(...arguments)}catch(it){Se("WebGLState:",it)}}function Mt(){try{n.texSubImage2D(...arguments)}catch(it){Se("WebGLState:",it)}}function ie(){try{n.texSubImage3D(...arguments)}catch(it){Se("WebGLState:",it)}}function Pt(){try{n.compressedTexSubImage2D(...arguments)}catch(it){Se("WebGLState:",it)}}function ee(){try{n.compressedTexSubImage3D(...arguments)}catch(it){Se("WebGLState:",it)}}function W(){try{n.texStorage2D(...arguments)}catch(it){Se("WebGLState:",it)}}function I(){try{n.texStorage3D(...arguments)}catch(it){Se("WebGLState:",it)}}function ut(){try{n.texImage2D(...arguments)}catch(it){Se("WebGLState:",it)}}function Rt(){try{n.texImage3D(...arguments)}catch(it){Se("WebGLState:",it)}}function vt(it){return f[it]!==void 0?f[it]:n.getParameter(it)}function Dt(it,wt){f[it]!==wt&&(n.pixelStorei(it,wt),f[it]=wt)}function Ht(it){B.equals(it)===!1&&(n.scissor(it.x,it.y,it.z,it.w),B.copy(it))}function St(it){G.equals(it)===!1&&(n.viewport(it.x,it.y,it.z,it.w),G.copy(it))}function Tt(it,wt){let Ot=c.get(wt);Ot===void 0&&(Ot=new WeakMap,c.set(wt,Ot));let Wt=Ot.get(it);Wt===void 0&&(Wt=n.getUniformBlockIndex(wt,it.name),n.uniformBlockBinding(wt,Wt,Wt),Ot.set(it,Wt))}function qt(it,wt,Ot){let $t=c.get(wt).get(it);l[$t]!==Ot&&(n.bindBufferBase(n.UNIFORM_BUFFER,$t,Ot),l[$t]=Ot)}function re(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},V=null,U={},u={},l={},p=new WeakMap,d=[],_=null,m=!1,g=null,w=null,A=null,v=null,b=null,E=null,x=null,y=new ae(0,0,0),z=0,P=!1,C=null,N=null,S=null,D=null,M=null,B.set(0,0,n.canvas.width,n.canvas.height),G.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:k,disable:Z,bindFramebuffer:st,getBoundFramebuffer:J,drawBuffers:nt,useProgram:q,setBlending:rt,setMaterial:mt,setFlipSided:lt,setCullFace:pt,setLineWidth:ht,setPolygonOffset:At,setScissorTest:Et,activeTexture:Ft,bindTexture:Q,unbindTexture:Vt,compressedTexImage2D:Bt,compressedTexImage3D:Lt,texImage2D:ut,texImage3D:Rt,pixelStorei:Dt,getParameter:vt,updateUBOMapping:Tt,uniformBlockBinding:qt,texStorage2D:W,texStorage3D:I,texSubImage2D:Mt,texSubImage3D:ie,compressedTexSubImage2D:Pt,compressedTexSubImage3D:ee,scissor:Ht,viewport:St,reset:re}}function wM(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap,f=new Set,u,p=new WeakMap,d=new Set,_=new FinalizationRegistry(W=>d.delete(W)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(W,I){return m?new OffscreenCanvas(W,I):ta("canvas")}function w(W,I,ut){let Rt=1,vt=ee(W);if((vt.width>ut||vt.height>ut)&&(Rt=ut/Math.max(vt.width,vt.height)),Rt<1)if(typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&W instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&W instanceof ImageBitmap||typeof VideoFrame<"u"&&W instanceof VideoFrame){let Dt=Math.floor(Rt*vt.width),Ht=Math.floor(Rt*vt.height);u===void 0&&(u=g(Dt,Ht));let St=I?g(Dt,Ht):u;return St.width=Dt,St.height=Ht,St.getContext("2d").drawImage(W,0,0,Dt,Ht),Me("WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+Dt+"x"+Ht+")."),St}else return"data"in W&&Me("WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),W;return W}function A(W){return W.type===ai&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:W.generateMipmaps}function v(W){n.generateMipmap(W)}function b(W){return W.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:W.isWebGL3DRenderTarget?n.TEXTURE_3D:W.isWebGLArrayRenderTarget||W.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(W,I,ut,Rt,vt,Dt=!1){if(W!==null){if(n[W]!==void 0)return n[W];Me("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+W+"'")}let Ht;Rt&&(Ht=t.get("EXT_texture_norm16"),Ht||Me("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let St=I;if(I===n.RED&&(ut===n.FLOAT&&(St=n.R32F),ut===n.HALF_FLOAT&&(St=n.R16F),ut===n.UNSIGNED_BYTE&&(St=n.R8),ut===n.UNSIGNED_SHORT&&Ht&&(St=Ht.R16_EXT),ut===n.SHORT&&Ht&&(St=Ht.R16_SNORM_EXT)),I===n.RED_INTEGER&&(ut===n.UNSIGNED_BYTE&&(St=n.R8UI),ut===n.UNSIGNED_SHORT&&(St=n.R16UI),ut===n.UNSIGNED_INT&&(St=n.R32UI),ut===n.BYTE&&(St=n.R8I),ut===n.SHORT&&(St=n.R16I),ut===n.INT&&(St=n.R32I)),I===n.RG&&(ut===n.FLOAT&&(St=n.RG32F),ut===n.HALF_FLOAT&&(St=n.RG16F),ut===n.UNSIGNED_BYTE&&(St=n.RG8),ut===n.UNSIGNED_SHORT&&Ht&&(St=Ht.RG16_EXT),ut===n.SHORT&&Ht&&(St=Ht.RG16_SNORM_EXT)),I===n.RG_INTEGER&&(ut===n.UNSIGNED_BYTE&&(St=n.RG8UI),ut===n.UNSIGNED_SHORT&&(St=n.RG16UI),ut===n.UNSIGNED_INT&&(St=n.RG32UI),ut===n.BYTE&&(St=n.RG8I),ut===n.SHORT&&(St=n.RG16I),ut===n.INT&&(St=n.RG32I)),I===n.RGB_INTEGER&&(ut===n.UNSIGNED_BYTE&&(St=n.RGB8UI),ut===n.UNSIGNED_SHORT&&(St=n.RGB16UI),ut===n.UNSIGNED_INT&&(St=n.RGB32UI),ut===n.BYTE&&(St=n.RGB8I),ut===n.SHORT&&(St=n.RGB16I),ut===n.INT&&(St=n.RGB32I)),I===n.RGBA_INTEGER&&(ut===n.UNSIGNED_BYTE&&(St=n.RGBA8UI),ut===n.UNSIGNED_SHORT&&(St=n.RGBA16UI),ut===n.UNSIGNED_INT&&(St=n.RGBA32UI),ut===n.BYTE&&(St=n.RGBA8I),ut===n.SHORT&&(St=n.RGBA16I),ut===n.INT&&(St=n.RGBA32I)),I===n.RGB&&(ut===n.UNSIGNED_SHORT&&Ht&&(St=Ht.RGB16_EXT),ut===n.SHORT&&Ht&&(St=Ht.RGB16_SNORM_EXT),ut===n.UNSIGNED_INT_5_9_9_9_REV&&(St=n.RGB9_E5),ut===n.UNSIGNED_INT_10F_11F_11F_REV&&(St=n.R11F_G11F_B10F)),I===n.RGBA){let Tt=Dt?Qo:ze.getTransfer(vt);ut===n.FLOAT&&(St=n.RGBA32F),ut===n.HALF_FLOAT&&(St=n.RGBA16F),ut===n.UNSIGNED_BYTE&&(St=Tt===je?n.SRGB8_ALPHA8:n.RGBA8),ut===n.UNSIGNED_SHORT&&Ht&&(St=Ht.RGBA16_EXT),ut===n.SHORT&&Ht&&(St=Ht.RGBA16_SNORM_EXT),ut===n.UNSIGNED_SHORT_4_4_4_4&&(St=n.RGBA4),ut===n.UNSIGNED_SHORT_5_5_5_1&&(St=n.RGB5_A1)}return(St===n.R16F||St===n.R32F||St===n.RG16F||St===n.RG32F||St===n.RGBA16F||St===n.RGBA32F)&&t.get("EXT_color_buffer_float"),St}function x(W,I){let ut;return W?I===null||I===Yi||I===Ps?ut=n.DEPTH24_STENCIL8:I===ai?ut=n.DEPTH32F_STENCIL8:I===mo&&(ut=n.DEPTH24_STENCIL8,Me("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Yi||I===Ps?ut=n.DEPTH_COMPONENT24:I===ai?ut=n.DEPTH_COMPONENT32F:I===mo&&(ut=n.DEPTH_COMPONENT16),ut}function y(W,I){return A(W)===!0||W.isFramebufferTexture&&W.minFilter!==un&&W.minFilter!==Rn?Math.log2(Math.max(I.width,I.height))+1:W.mipmaps.length>0?W.mipmaps.length:W.isCompressedTexture&&Array.isArray(W.image)?I.mipmaps.length:1}function z(W){let I=new WeakRef(W);i.get(W).__ref=I,d.add(I),_.register(W,I,I)}function P(W){let I=i.get(W).__ref;I!==void 0&&(d.delete(I),_.unregister(I))}function C(W){S(W.target)}function N(W){D(W.target)}function S(W){W.removeEventListener("dispose",C),P(W),T(W),W.isVideoTexture&&h.delete(W),W.isHTMLTexture&&f.delete(W)}function D(W){W.removeEventListener("dispose",N),P(W),H(W)}function M(){for(let W of d){let I=W.deref();I!==void 0&&(I.isRenderTarget===!0?D(I):S(I))}d.clear(),f.clear()}function T(W){let I=i.get(W);if(I.__webglInit===void 0)return;let ut=W.source,Rt=p.get(ut);if(Rt){let vt=Rt[I.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&L(W),Object.keys(Rt).length===0&&p.delete(ut)}i.remove(W)}function L(W){let I=i.get(W);n.deleteTexture(I.__webglTexture);let ut=W.source,Rt=p.get(ut);delete Rt[I.__cacheKey],o.memory.textures--}function H(W){let I=i.get(W);I.__depthDisposeCallback&&I.__depthDisposeCallback();let ut=W.depthTexture;if(ut&&ut.renderTarget===W&&S(ut),W.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(I.__webglFramebuffer[vt]))for(let Dt=0;Dt<I.__webglFramebuffer[vt].length;Dt++)n.deleteFramebuffer(I.__webglFramebuffer[vt][Dt]);else n.deleteFramebuffer(I.__webglFramebuffer[vt]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[vt])}else{if(Array.isArray(I.__webglFramebuffer))for(let vt=0;vt<I.__webglFramebuffer.length;vt++)n.deleteFramebuffer(I.__webglFramebuffer[vt]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let vt=0;vt<I.__webglColorRenderbuffer.length;vt++)I.__webglColorRenderbuffer[vt]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[vt]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let Rt=W.textures;for(let vt=0,Dt=Rt.length;vt<Dt;vt++){let Ht=i.get(Rt[vt]);Ht.__webglTexture&&(n.deleteTexture(Ht.__webglTexture),o.memory.textures--),i.remove(Rt[vt])}i.remove(W)}let X=0;function V(){X=0}function U(){return X}function R(W){X=W}function et(){let W=X;return W>=s.maxTextures&&Me("WebGLTextures: Trying to use "+(W+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,W}function B(W){let I=[];return I.push(W.wrapS),I.push(W.wrapT),I.push(W.wrapR||0),I.push(W.magFilter),I.push(W.minFilter),I.push(W.anisotropy),I.push(W.internalFormat),I.push(W.format),I.push(W.type),I.push(W.generateMipmaps),I.push(W.mipmapsAutoUpdate),I.push(W.premultiplyAlpha),I.push(W.flipY),I.push(W.unpackAlignment),I.push(W.colorSpace),I.join()}function G(W,I){let ut=i.get(W);if(W.isVideoTexture&&ie(W),W.isRenderTargetTexture===!1&&W.isExternalTexture!==!0&&W.version>0&&ut.__version!==W.version){let Rt=W.image;if(Rt===null)Me("WebGLRenderer: Texture marked for update but no image data found.");else if(Rt.complete===!1)Me("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(ut,W,I);return}}else W.isExternalTexture&&(ut.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,ut.__webglTexture,n.TEXTURE0+I)}function F(W,I){let ut=i.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&ut.__version!==W.version){rt(ut,W,I);return}else W.isExternalTexture&&(ut.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,ut.__webglTexture,n.TEXTURE0+I)}function j(W,I){let ut=i.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&ut.__version!==W.version){rt(ut,W,I);return}e.bindTexture(n.TEXTURE_3D,ut.__webglTexture,n.TEXTURE0+I)}function k(W,I){let ut=i.get(W);if(W.version>0&&ut.__version!==W.version){mt(ut,W,I);return}e.bindTexture(n.TEXTURE_CUBE_MAP,ut.__webglTexture,n.TEXTURE0+I)}let Z={[ws]:n.REPEAT,[rs]:n.CLAMP_TO_EDGE,[Zl]:n.MIRRORED_REPEAT},st={[un]:n.NEAREST,[Tc]:n.NEAREST_MIPMAP_NEAREST,[ju]:n.NEAREST_MIPMAP_LINEAR,[Rn]:n.LINEAR,[Tp]:n.LINEAR_MIPMAP_NEAREST,[Qn]:n.LINEAR_MIPMAP_LINEAR},J={[Pp]:n.NEVER,[lf]:n.ALWAYS,[Ip]:n.LESS,[of]:n.LEQUAL,[Lp]:n.EQUAL,[af]:n.GEQUAL,[Dp]:n.GREATER,[Np]:n.NOTEQUAL};function nt(W,I){let ut=I.magFilter,Rt=I.minFilter;if(I.type===ai&&I.format!==os&&I.format!==Ni&&t.has("OES_texture_float_linear")===!1&&((ut!==un||Rt!==un&&Rt!==Tc)&&Ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ut=un,Rt=Rt!==un&&Rt!==Rn&&I.mipmaps.length>0?Tc:un),n.texParameteri(W,n.TEXTURE_WRAP_S,Z[I.wrapS]),n.texParameteri(W,n.TEXTURE_WRAP_T,Z[I.wrapT]),(W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY)&&n.texParameteri(W,n.TEXTURE_WRAP_R,Z[I.wrapR]),n.texParameteri(W,n.TEXTURE_MAG_FILTER,st[ut]),n.texParameteri(W,n.TEXTURE_MIN_FILTER,st[Rt]),I.compareFunction&&(n.texParameteri(W,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(W,n.TEXTURE_COMPARE_FUNC,J[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===un||I.minFilter!==ju&&I.minFilter!==Qn||I.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let vt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(W,vt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function q(W,I){let ut=!1;W.__webglInit===void 0&&(W.__webglInit=!0,I.addEventListener("dispose",C),z(I));let Rt=I.source,vt=p.get(Rt);vt===void 0&&(vt={},p.set(Rt,vt));let Dt=B(I);if(Dt!==W.__cacheKey){vt[Dt]===void 0&&(vt[Dt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ut=!0),vt[Dt].usedTimes++;let Ht=vt[W.__cacheKey];Ht!==void 0&&(vt[W.__cacheKey].usedTimes--,Ht.usedTimes===0&&L(I)),W.__cacheKey=Dt,W.__webglTexture=vt[Dt].texture}return ut}function $(W,I,ut){return Math.floor(Math.floor(W/ut)/I)}function at(W,I,ut,Rt){let Dt=W.updateRanges;if(Dt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,ut,Rt,I.data);else{Dt.sort((re,it)=>re.start-it.start);let Ht=0;for(let re=1;re<Dt.length;re++){let it=Dt[Ht],wt=Dt[re],Ot=it.start+it.count,Wt=$(wt.start,I.width,4),$t=$(it.start,I.width,4);wt.start<=Ot+1&&Wt===$t&&$(wt.start+wt.count-1,I.width,4)===Wt?it.count=Math.max(it.count,wt.start+wt.count-it.start):(++Ht,Dt[Ht]=wt)}Dt.length=Ht+1;let St=e.getParameter(n.UNPACK_ROW_LENGTH),Tt=e.getParameter(n.UNPACK_SKIP_PIXELS),qt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let re=0,it=Dt.length;re<it;re++){let wt=Dt[re],Ot=Math.floor(wt.start/4),Wt=Math.ceil(wt.count/4),$t=Ot%I.width,jt=Math.floor(Ot/I.width),ve=Wt,zt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,$t),e.pixelStorei(n.UNPACK_SKIP_ROWS,jt),e.texSubImage2D(n.TEXTURE_2D,0,$t,jt,ve,zt,ut,Rt,I.data)}W.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,St),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,qt)}}function rt(W,I,ut){let Rt=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(Rt=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(Rt=n.TEXTURE_3D);let vt=q(W,I),Dt=I.source;e.bindTexture(Rt,W.__webglTexture,n.TEXTURE0+ut);let Ht=i.get(Dt);if(Dt.version!==Ht.__version||vt===!0){if(e.activeTexture(n.TEXTURE0+ut),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let zt=ze.getPrimaries(ze.workingColorSpace),Ae=I.colorSpace===Ui?null:ze.getPrimaries(I.colorSpace),me=I.colorSpace===Ui||zt===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,me)}e.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment);let Tt=w(I.image,!1,s.maxTextureSize);Tt=Pt(I,Tt);let qt=r.convert(I.format,I.colorSpace),re=r.convert(I.type),it=E(I.internalFormat,qt,re,I.normalized,I.colorSpace,I.isVideoTexture);nt(Rt,I);let wt,Ot=I.mipmaps,Wt=I.isVideoTexture!==!0,$t=Ht.__version===void 0||vt===!0,jt=Dt.dataReady,ve=y(I,Tt);if(I.isDepthTexture)it=x(I.format===Ni,I.type),$t&&(Wt?e.texStorage2D(n.TEXTURE_2D,1,it,Tt.width,Tt.height):e.texImage2D(n.TEXTURE_2D,0,it,Tt.width,Tt.height,0,qt,re,null));else if(I.isDataTexture)if(Ot.length>0){Wt&&$t&&e.texStorage2D(n.TEXTURE_2D,ve,it,Ot[0].width,Ot[0].height);for(let zt=0,Ae=Ot.length;zt<Ae;zt++)wt=Ot[zt],Wt?jt&&e.texSubImage2D(n.TEXTURE_2D,zt,0,0,wt.width,wt.height,qt,re,wt.data):e.texImage2D(n.TEXTURE_2D,zt,it,wt.width,wt.height,0,qt,re,wt.data);I.generateMipmaps=!1}else Wt?($t&&e.texStorage2D(n.TEXTURE_2D,ve,it,Tt.width,Tt.height),jt&&at(I,Tt,qt,re)):e.texImage2D(n.TEXTURE_2D,0,it,Tt.width,Tt.height,0,qt,re,Tt.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Wt&&$t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ve,it,Ot[0].width,Ot[0].height,Tt.depth);for(let zt=0,Ae=Ot.length;zt<Ae;zt++)if(wt=Ot[zt],I.format!==bi)if(qt!==null)if(Wt){if(jt)if(I.layerUpdates.size>0){let me=xf(wt.width,wt.height,I.format,I.type);for(let Zt of I.layerUpdates){let Re=wt.data.subarray(Zt*me/wt.data.BYTES_PER_ELEMENT,(Zt+1)*me/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,zt,0,0,Zt,wt.width,wt.height,1,qt,Re)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,zt,0,0,0,wt.width,wt.height,Tt.depth,qt,wt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,zt,it,wt.width,wt.height,Tt.depth,0,wt.data,0,0);else Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?jt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,zt,0,0,0,wt.width,wt.height,Tt.depth,qt,re,wt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,zt,it,wt.width,wt.height,Tt.depth,0,qt,re,wt.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{Wt&&$t&&e.texStorage2D(n.TEXTURE_2D,ve,it,Ot[0].width,Ot[0].height);for(let zt=0,Ae=Ot.length;zt<Ae;zt++)wt=Ot[zt],I.format!==bi?qt!==null?Wt?jt&&e.compressedTexSubImage2D(n.TEXTURE_2D,zt,0,0,wt.width,wt.height,qt,wt.data):e.compressedTexImage2D(n.TEXTURE_2D,zt,it,wt.width,wt.height,0,wt.data):Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?jt&&e.texSubImage2D(n.TEXTURE_2D,zt,0,0,wt.width,wt.height,qt,re,wt.data):e.texImage2D(n.TEXTURE_2D,zt,it,wt.width,wt.height,0,qt,re,wt.data)}else if(I.isDataArrayTexture)if(Wt){if($t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ve,it,Tt.width,Tt.height,Tt.depth),jt)if(I.layerUpdates.size>0){let zt=xf(Tt.width,Tt.height,I.format,I.type);for(let Ae of I.layerUpdates){let me=Tt.data.subarray(Ae*zt/Tt.data.BYTES_PER_ELEMENT,(Ae+1)*zt/Tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ae,Tt.width,Tt.height,1,qt,re,me)}I.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,qt,re,Tt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,it,Tt.width,Tt.height,Tt.depth,0,qt,re,Tt.data);else if(I.isData3DTexture)Wt?($t&&e.texStorage3D(n.TEXTURE_3D,ve,it,Tt.width,Tt.height,Tt.depth),jt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,qt,re,Tt.data)):e.texImage3D(n.TEXTURE_3D,0,it,Tt.width,Tt.height,Tt.depth,0,qt,re,Tt.data);else if(I.isFramebufferTexture){if($t)if(Wt)e.texStorage2D(n.TEXTURE_2D,ve,it,Tt.width,Tt.height);else{let zt=Tt.width,Ae=Tt.height;for(let me=0;me<ve;me++)e.texImage2D(n.TEXTURE_2D,me,it,zt,Ae,0,qt,re,null),zt>>=1,Ae>>=1}}else if(I.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let zt=n.canvas;if(zt.getAttribute("content")!=="drawable"&&zt.setAttribute("content","drawable"),Tt.hasAttribute("drawable")||Tt.setAttribute("drawable",""),Tt.parentNode!==zt){zt.appendChild(Tt),f.add(I),zt.onpaint=Re=>{let cn=Re.changedElements;for(let mi of f)cn.includes(mi.image)&&(mi.needsUpdate=!0)},zt.requestPaint();return}let Ae;try{Ae=zt.getElementImageDefaultSize(Tt)}catch(Re){if(Re.name!=="InvalidStateError")throw Re;zt.requestPaint();return}let me=Math.ceil(Ae.width),Zt=Math.ceil(Ae.height);if(me===0||Zt===0)return;($t||W.__width!==me||W.__height!==Zt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,me,Zt,0,n.RGBA,n.UNSIGNED_BYTE,null),W.__width=me,W.__height=Zt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Tt,{width:me,height:Zt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ot.length>0){if(Wt&&$t){let zt=ee(Ot[0]);e.texStorage2D(n.TEXTURE_2D,ve,it,zt.width,zt.height)}for(let zt=0,Ae=Ot.length;zt<Ae;zt++)wt=Ot[zt],Wt?jt&&e.texSubImage2D(n.TEXTURE_2D,zt,0,0,qt,re,wt):e.texImage2D(n.TEXTURE_2D,zt,it,qt,re,wt);I.generateMipmaps=!1}else if(Wt){if($t){let zt=ee(Tt);e.texStorage2D(n.TEXTURE_2D,ve,it,zt.width,zt.height)}jt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,qt,re,Tt)}else e.texImage2D(n.TEXTURE_2D,0,it,qt,re,Tt);A(I)&&I.mipmapsAutoUpdate===!0&&v(Rt),Ht.__version=Dt.version,I.onUpdate&&I.onUpdate(I)}W.__version=I.version}function mt(W,I,ut){if(I.image.length!==6)return;let Rt=q(W,I),vt=I.source;e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+ut);let Dt=i.get(vt);if(vt.version!==Dt.__version||Rt===!0){e.activeTexture(n.TEXTURE0+ut);let Ht=ze.getPrimaries(ze.workingColorSpace),St=I.colorSpace===Ui?null:ze.getPrimaries(I.colorSpace),Tt=I.colorSpace===Ui||Ht===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let qt=I.isCompressedTexture||I.image[0].isCompressedTexture,re=I.image[0]&&I.image[0].isDataTexture,it=[];for(let Zt=0;Zt<6;Zt++)!qt&&!re?it[Zt]=w(I.image[Zt],!0,s.maxCubemapSize):it[Zt]=re?I.image[Zt].image:I.image[Zt],it[Zt]=Pt(I,it[Zt]);let wt=it[0],Ot=r.convert(I.format,I.colorSpace),Wt=r.convert(I.type),$t=E(I.internalFormat,Ot,Wt,I.normalized,I.colorSpace),jt=I.isVideoTexture!==!0,ve=Dt.__version===void 0||Rt===!0,zt=vt.dataReady,Ae=y(I,wt);nt(n.TEXTURE_CUBE_MAP,I);let me;if(I.isDepthTexture){if($t=x(I.format===Ni,I.type),ve)if(jt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,$t,wt.width,wt.height);else for(let Zt=0;Zt<6;Zt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,$t,wt.width,wt.height,0,Ot,Wt,null)}else if(qt){jt&&ve&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,$t,wt.width,wt.height);for(let Zt=0;Zt<6;Zt++){me=it[Zt].mipmaps;for(let Re=0;Re<me.length;Re++){let cn=me[Re];I.format!==bi?Ot!==null?jt?zt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Re,0,0,cn.width,cn.height,Ot,cn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Re,$t,cn.width,cn.height,0,cn.data):Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?zt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Re,0,0,cn.width,cn.height,Ot,Wt,cn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Re,$t,cn.width,cn.height,0,Ot,Wt,cn.data)}}}else{if(me=I.mipmaps,jt&&ve){me.length>0&&Ae++;let Zt=ee(it[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,$t,Zt.width,Zt.height)}for(let Zt=0;Zt<6;Zt++)if(re){jt?zt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,0,0,it[Zt].width,it[Zt].height,Ot,Wt,it[Zt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,$t,it[Zt].width,it[Zt].height,0,Ot,Wt,it[Zt].data);for(let Re=0;Re<me.length;Re++){let mi=me[Re].image[Zt].image;jt?zt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Re+1,0,0,mi.width,mi.height,Ot,Wt,mi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Re+1,$t,mi.width,mi.height,0,Ot,Wt,mi.data)}}else{jt?zt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,0,0,Ot,Wt,it[Zt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,$t,Ot,Wt,it[Zt]);for(let Re=0;Re<me.length;Re++){let cn=me[Re];jt?zt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Re+1,0,0,Ot,Wt,cn.image[Zt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Re+1,$t,Ot,Wt,cn.image[Zt])}}}A(I)&&I.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),Dt.__version=vt.version,I.onUpdate&&I.onUpdate(I)}W.__version=I.version}function lt(W,I,ut,Rt,vt,Dt){let Ht=r.convert(ut.format,ut.colorSpace),St=r.convert(ut.type),Tt=E(ut.internalFormat,Ht,St,ut.normalized,ut.colorSpace),qt=i.get(I),re=i.get(ut);if(re.__renderTarget=I,!qt.__hasExternalTextures){let it=Math.max(1,I.width>>Dt),wt=Math.max(1,I.height>>Dt);vt===n.TEXTURE_3D||vt===n.TEXTURE_2D_ARRAY?e.texImage3D(vt,Dt,Tt,it,wt,I.depth,0,Ht,St,null):e.texImage2D(vt,Dt,Tt,it,wt,0,Ht,St,null)}e.bindFramebuffer(n.FRAMEBUFFER,W),Mt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Rt,vt,re.__webglTexture,0,Lt(I)):(vt===n.TEXTURE_2D||vt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Rt,vt,re.__webglTexture,Dt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function pt(W,I,ut){if(n.bindRenderbuffer(n.RENDERBUFFER,W),I.depthBuffer){let Rt=I.depthTexture,vt=Rt&&Rt.isDepthTexture?Rt.type:null,Dt=x(I.stencilBuffer,vt),Ht=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Mt(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt(I),Dt,I.width,I.height):ut?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt(I),Dt,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Dt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ht,n.RENDERBUFFER,W)}else{let Rt=I.textures;for(let vt=0;vt<Rt.length;vt++){let Dt=Rt[vt],Ht=r.convert(Dt.format,Dt.colorSpace),St=r.convert(Dt.type),Tt=E(Dt.internalFormat,Ht,St,Dt.normalized,Dt.colorSpace);Mt(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt(I),Tt,I.width,I.height):ut?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt(I),Tt,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Tt,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ht(W,I,ut){let Rt=I.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,W),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let vt=i.get(I.depthTexture);vt.__renderTarget=I;let Dt=Rt?I.depthTexture.image[0]:I.depthTexture.image;(!vt.__webglTexture||Dt.width!==I.width||Dt.height!==I.height)&&(Dt.width=I.width,Dt.height=I.height,I.depthTexture.needsUpdate=!0),Rt?k(I.depthTexture,0):G(I.depthTexture,0);let Ht=vt.__webglTexture,St=Lt(I),Tt=Rt?n.TEXTURE_CUBE_MAP_POSITIVE_X+ut:n.TEXTURE_2D,qt=I.depthTexture.format===Ni?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(I.depthTexture.format===os)Mt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,qt,Tt,Ht,0,St):n.framebufferTexture2D(n.FRAMEBUFFER,qt,Tt,Ht,0);else if(I.depthTexture.format===Ni)Mt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,qt,Tt,Ht,0,St):n.framebufferTexture2D(n.FRAMEBUFFER,qt,Tt,Ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function At(W){let I=i.get(W),ut=W.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==W.depthTexture){let Rt=W.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),Rt){let vt=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,Rt.removeEventListener("dispose",vt)};Rt.addEventListener("dispose",vt),I.__depthDisposeCallback=vt}I.__boundDepthTexture=Rt}if(W.depthTexture&&!I.__autoAllocateDepthBuffer)if(ut)for(let Rt=0;Rt<6;Rt++)ht(I.__webglFramebuffer[Rt],W,Rt);else W.texture.mipmaps.length>0?ht(I.__webglFramebuffer[0],W,0):ht(I.__webglFramebuffer,W,0);else if(ut){I.__webglDepthbuffer=[];for(let Rt=0;Rt<6;Rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[Rt]),I.__webglDepthbuffer[Rt]===void 0)I.__webglDepthbuffer[Rt]=n.createRenderbuffer(),pt(I.__webglDepthbuffer[Rt],W,!1);else{let vt=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=I.__webglDepthbuffer[Rt];n.bindRenderbuffer(n.RENDERBUFFER,Dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,Dt)}}else if(W.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),pt(I.__webglDepthbuffer,W,!1);else{let vt=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,Dt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Et(W,I,ut){let Rt=i.get(W);I!==void 0&&lt(Rt.__webglFramebuffer,W,W.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ut!==void 0&&At(W)}function Ft(W){let I=W.texture,ut=i.get(W),Rt=i.get(I);W.addEventListener("dispose",N),z(W);let vt=W.textures,Dt=W.isWebGLCubeRenderTarget===!0,Ht=vt.length>1;if(Ht||(Rt.__webglTexture===void 0&&(Rt.__webglTexture=n.createTexture()),Rt.__version=I.version,o.memory.textures++),Dt){ut.__webglFramebuffer=[];for(let St=0;St<6;St++)if(I.mipmaps.length>0){ut.__webglFramebuffer[St]=[];for(let Tt=0;Tt<I.mipmaps.length;Tt++)ut.__webglFramebuffer[St][Tt]=n.createFramebuffer()}else ut.__webglFramebuffer[St]=n.createFramebuffer()}else{if(I.mipmaps.length>0){ut.__webglFramebuffer=[];for(let St=0;St<I.mipmaps.length;St++)ut.__webglFramebuffer[St]=n.createFramebuffer()}else ut.__webglFramebuffer=n.createFramebuffer();if(Ht)for(let St=0,Tt=vt.length;St<Tt;St++){let qt=i.get(vt[St]);qt.__webglTexture===void 0&&(qt.__webglTexture=n.createTexture(),o.memory.textures++)}if(W.samples>0&&Mt(W)===!1){ut.__webglMultisampledFramebuffer=n.createFramebuffer(),ut.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer);for(let St=0;St<vt.length;St++){let Tt=vt[St];ut.__webglColorRenderbuffer[St]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ut.__webglColorRenderbuffer[St]);let qt=r.convert(Tt.format,Tt.colorSpace),re=r.convert(Tt.type),it=E(Tt.internalFormat,qt,re,Tt.normalized,Tt.colorSpace,W.isXRRenderTarget===!0),wt=Lt(W);n.renderbufferStorageMultisample(n.RENDERBUFFER,wt,it,W.width,W.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,ut.__webglColorRenderbuffer[St])}n.bindRenderbuffer(n.RENDERBUFFER,null),W.depthBuffer&&(ut.__webglDepthRenderbuffer=n.createRenderbuffer(),pt(ut.__webglDepthRenderbuffer,W,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Dt){e.bindTexture(n.TEXTURE_CUBE_MAP,Rt.__webglTexture),nt(n.TEXTURE_CUBE_MAP,I);for(let St=0;St<6;St++)if(I.mipmaps.length>0)for(let Tt=0;Tt<I.mipmaps.length;Tt++)lt(ut.__webglFramebuffer[St][Tt],W,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Tt);else lt(ut.__webglFramebuffer[St],W,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);A(I)?v(n.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}else if(Ht){for(let St=0,Tt=vt.length;St<Tt;St++){let qt=vt[St],re=i.get(qt),it=n.TEXTURE_2D;(W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(it=W.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(it,re.__webglTexture),nt(it,qt),lt(ut.__webglFramebuffer,W,qt,n.COLOR_ATTACHMENT0+St,it,0),A(qt)&&v(it)}e.unbindTexture()}else{let St=n.TEXTURE_2D;if((W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(St=W.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(St,Rt.__webglTexture),nt(St,I),I.mipmaps.length>0)for(let Tt=0;Tt<I.mipmaps.length;Tt++)lt(ut.__webglFramebuffer[Tt],W,I,n.COLOR_ATTACHMENT0,St,Tt);else lt(ut.__webglFramebuffer,W,I,n.COLOR_ATTACHMENT0,St,0);A(I)?v(St):I.mipmaps.length>0&&n.texParameteri(St,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}W.depthBuffer&&At(W)}function Q(W){let I=W.textures;for(let ut=0,Rt=I.length;ut<Rt;ut++){let vt=I[ut];if(A(vt)&&vt.mipmapsAutoUpdate===!0){let Dt=b(W),Ht=i.get(vt).__webglTexture;e.bindTexture(Dt,Ht),v(Dt),e.unbindTexture()}}}let Vt=[];function Bt(W){if(W.samples>0){if(Mt(W)===!1){let I=W.textures,ut=W.width,Rt=W.height,vt=n.COLOR_BUFFER_BIT,Dt=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ht=i.get(W),St=I.length>1;if(St)for(let qt=0;qt<I.length;qt++)e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+qt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+qt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),W.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let qt=0;qt<I.length;qt++){if(W.resolveDepthBuffer&&(W.depthBuffer&&(vt|=n.DEPTH_BUFFER_BIT),W.stencilBuffer&&W.resolveStencilBuffer&&(vt|=n.STENCIL_BUFFER_BIT)),St){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ht.__webglColorRenderbuffer[qt]);let re=i.get(I[qt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,re,0)}n.blitFramebuffer(0,0,ut,Rt,0,0,ut,Rt,vt,n.NEAREST),l===!0&&(Vt.length=0,Vt.push(n.COLOR_ATTACHMENT0+qt),W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&Vt.push(Dt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Vt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),St)for(let qt=0;qt<I.length;qt++){e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+qt,n.RENDERBUFFER,Ht.__webglColorRenderbuffer[qt]);let re=i.get(I[qt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+qt,n.TEXTURE_2D,re,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&l){let I=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function Lt(W){return Math.min(s.maxSamples,W.samples)}function Mt(W){let I=i.get(W);return W.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function ie(W){let I=o.render.frame;h.get(W)!==I&&(h.set(W,I),W.update())}function Pt(W,I){let ut=W.colorSpace,Rt=W.format,vt=W.type;return W.isCompressedTexture===!0||W.isVideoTexture===!0||ut!==jo&&ut!==Ui&&(ze.getTransfer(ut)===je?(Rt!==bi||vt!==ti)&&Me("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Se("WebGLTextures: Unsupported texture color space:",ut)),I}function ee(W){return typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement?(c.width=W.naturalWidth||W.width,c.height=W.naturalHeight||W.height):typeof VideoFrame<"u"&&W instanceof VideoFrame?(c.width=W.displayWidth,c.height=W.displayHeight):(c.width=W.width,c.height=W.height),c}this.allocateTextureUnit=et,this.resetTextureUnits=V,this.getTextureUnits=U,this.setTextureUnits=R,this.setTexture2D=G,this.setTexture2DArray=F,this.setTexture3D=j,this.setTextureCube=k,this.rebindTextures=Et,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=Mt,this.dispose=M}function TM(n,t){function e(i,s=Ui){let r,o=ze.getTransfer(s);if(i===ti)return n.UNSIGNED_BYTE;if(i===Rc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Cc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ef)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Er)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Qu)return n.BYTE;if(i===tf)return n.SHORT;if(i===mo)return n.UNSIGNED_SHORT;if(i===Ac)return n.INT;if(i===Yi)return n.UNSIGNED_INT;if(i===ai)return n.FLOAT;if(i===Mi)return n.HALF_FLOAT;if(i===nf)return n.ALPHA;if(i===wr)return n.RGB;if(i===bi)return n.RGBA;if(i===os)return n.DEPTH_COMPONENT;if(i===Ni)return n.DEPTH_STENCIL;if(i===Pc)return n.RED;if(i===Ic)return n.RED_INTEGER;if(i===er)return n.RG;if(i===Lc)return n.RG_INTEGER;if(i===Dc)return n.RGBA_INTEGER;if(i===wa||i===Ta||i===Aa||i===Ra)if(o===je)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nc||i===Uc||i===Fc||i===Oc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zc||i===Bc||i===kc||i===Hc||i===Gc||i===Ca||i===Vc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===zc||i===Bc)return o===je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===kc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Hc)return r.COMPRESSED_R11_EAC;if(i===Gc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ca)return r.COMPRESSED_RG11_EAC;if(i===Vc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Wc||i===qc||i===Xc||i===Yc||i===Zc||i===Kc||i===$c||i===Jc||i===jc||i===Qc||i===th||i===eh||i===nh||i===ih)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Wc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Kc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$c)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qc)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===th)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===eh)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nh)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ih)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sh||i===rh||i===oh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===sh)return o===je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===oh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ah||i===lh||i===Pa||i===ch)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ah)return r.COMPRESSED_RED_RGTC1_EXT;if(i===lh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ch)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ps?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}function PM(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,pf(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,w,A,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&p(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,w,A):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Pn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Pn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let w=t.get(g),A=w.envMap,v=w.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(CM.makeRotationFromEuler(v)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Am),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,w,A){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*w,m.scale.value=A*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,w){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Pn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let w=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function IM(n,t,e,i){let s={},r={};function o(w,A){let v=A.program;i.uniformBlockBinding(w,v,s[w.id])}function a(w,A){let v=s[w.id];v===void 0&&(d(w),v=l(w),s[w.id]=v,w.addEventListener("dispose",m));let b=A.program;i.updateUBOMapping(w,b);let E=t.render.frame;r[w.id]!==E&&(c(w),r[w.id]=E)}function l(w){let A=n.createBuffer(),v=w.__size,b=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,v,b),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(w){let A=s[w.id],v=w.uniforms,b=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let E=0,x=v.length;E<x;E++){let y=v[E];if(Array.isArray(y))for(let z=0,P=y.length;z<P;z++)h(y[z],E,z,b);else h(y,E,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(w,A,v,b){if(u(w,A,v,b)===!0){let E=w.__offset,x=w.value;if(Array.isArray(x)){let y=0;for(let z=0;z<x.length;z++){let P=x[z],C=_(P,!0);f(P,w.__data,y),y+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,w.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,w.__data)}}function f(w,A,v){typeof w=="number"||typeof w=="boolean"?A[v]=w:w.isMatrix3?(A[v]=w.elements[0],A[v+1]=w.elements[1],A[v+2]=w.elements[2],A[v+3]=0,A[v+4]=w.elements[3],A[v+5]=w.elements[4],A[v+6]=w.elements[5],A[v+7]=0,A[v+8]=w.elements[6],A[v+9]=w.elements[7],A[v+10]=w.elements[8],A[v+11]=0):ArrayBuffer.isView(w)?A.set(w.subarray(0,A.length-v),v):w.toArray(A,v)}function u(w,A,v,b){let E=w.value,x=A+"_"+v;if(Array.isArray(E)){b[x]===void 0&&(b[x]=[]);let y=b[x],z=!1;for(let P=0;P<E.length;P++)p(E[P],y,P)===!0&&(z=!0);return z}return p(E,b,x)}function p(w,A,v){if(A[v]===void 0)return typeof w=="number"||typeof w=="boolean"?A[v]=w:ArrayBuffer.isView(w)?A[v]=w.slice():A[v]=w.clone(),!0;{let b=A[v];if(typeof w=="number"||typeof w=="boolean"){if(b!==w)return A[v]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(b.equals(w)===!1)return b.copy(w),!0}}return!1}function d(w){let A=w.uniforms,v=0,b=16;for(let x=0,y=A.length;x<y;x++){let z=Array.isArray(A[x])?A[x]:[A[x]];for(let P=0,C=z.length;P<C;P++){let N=z[P],S=Array.isArray(N.value)?N.value:[N.value],D=Array.isArray(A[x])||Array.isArray(N.value),M=v;for(let L=0,H=S.length;L<H;L++){let X=S[L],V=_(X,D),U=v%b,R=U%V.boundary,et=U+R;v+=R,et!==0&&b-et<V.storage&&(v+=b-et),L===0&&(M=v),v+=V.storage}let T=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new T((v-M)/Float32Array.BYTES_PER_ELEMENT),N.__offset=M}}let E=v%b;return E>0&&(v+=b-E),w.__size=v,w.__cache={},this}function _(w,A){let v={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(v.boundary=4,v.storage=4):w.isVector2?(v.boundary=8,v.storage=8):w.isVector3||w.isColor?(v.boundary=16,v.storage=12):w.isVector4?(v.boundary=16,v.storage=16):w.isMatrix3?(v.boundary=16,v.storage=48):w.isMatrix4?(v.boundary=16,v.storage=64):w.isTexture?Me("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(v.boundary=16,v.storage=w.byteLength):Me("WebGLRenderer: Unsupported uniform value type.",w),A===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(w){let A=w.target;A.removeEventListener("dispose",m),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let w in s)n.deleteBuffer(s[w]);s={},r={}}return{bind:o,update:a,dispose:g}}function DM(){return fs===null&&(fs=new cs(LM,16,16,er,Mi),fs.name="DFG_LUT",fs.minFilter=Rn,fs.magFilter=Rn,fs.wrapS=rs,fs.wrapT=rs,fs.generateMipmaps=!1,fs.needsUpdate=!0),fs}var Y1,Z1,K1,$1,J1,j1,Q1,tx,ex,nx,ix,sx,rx,ox,ax,lx,cx,hx,ux,fx,dx,px,mx,gx,xx,vx,_x,yx,Mx,bx,Sx,Ex,wx,Tx,Ax,Rx,Cx,Px,Ix,Lx,Dx,Nx,Ux,Fx,Ox,zx,Bx,kx,Hx,Gx,Vx,Wx,qx,Xx,Yx,Zx,Kx,$x,Jx,jx,Qx,tv,ev,nv,iv,sv,rv,ov,av,lv,cv,hv,uv,fv,dv,pv,mv,gv,xv,vv,_v,yv,Mv,bv,Sv,Ev,wv,Tv,Av,Rv,Cv,Pv,Iv,Lv,Dv,Nv,Uv,Fv,Ov,zv,Bv,kv,Hv,Gv,Vv,Wv,qv,Xv,Yv,Zv,Kv,$v,Jv,jv,Qv,t_,e_,n_,i_,s_,r_,o_,a_,l_,c_,h_,u_,f_,d_,p_,m_,g_,x_,v_,__,y_,M_,b_,S_,E_,w_,De,Na,dh,T_,jp,A_,Mf,te,ds,uh,C_,vm,Qp,U_,F_,_m,ym,O_,z_,B_,_o,$_,Mm,bm,Sm,Em,wm,Tm,tm,em,nm,im,sm,bf,Sf,Ef,_f,vo,By,ky,am,Wy,fh,$y,jy,tM,nM,sM,aM,Tf,Af,mM,_M,yM,MM,bM,gm,La,yf,AM,RM,Rf,Cf,CM,Am,LM,fs,mh,Dn=mn(()=>{vf();vf();Y1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Z1=`#ifdef USE_ALPHAHASH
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
#endif`,K1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,j1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Q1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,tx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ex=`#ifdef USE_BATCHING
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
#endif`,nx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ix=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ox=`#ifdef USE_IRIDESCENCE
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
#endif`,ax=`#ifdef USE_BUMPMAP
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
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gx=`#define PI 3.141592653589793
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
} // validated`,xx=`vec3 transformedNormal = objectNormal;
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
#endif`,vx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_x=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ex=`#ifdef USE_ENVMAP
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
#endif`,wx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Cx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Px=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ix=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Nx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ux=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ox=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,zx=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Bx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vx=`PhysicalMaterial material;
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
#endif`,Wx=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,qx=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Yx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ev=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nv=`#if defined( USE_POINTS_UV )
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
#endif`,iv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ov=`#if defined( USE_MORPHCOLORS )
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
#endif`,av=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lv=`#ifdef USE_MORPHTARGETS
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
#endif`,cv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mv=`#ifdef USE_NORMALMAP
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
#endif`,gv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_v=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ev=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Av=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Iv=`float getShadowMask() {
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
}`,Lv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dv=`#ifdef USE_SKINNING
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
#endif`,Nv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Uv=`#ifdef USE_SKINNING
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
#endif`,Fv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ov=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kv=`#ifdef USE_TRANSMISSION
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
#endif`,Hv=`#ifdef USE_TRANSMISSION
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
#endif`,Gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yv=`uniform sampler2D t2D;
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
}`,Zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jv=`#include <common>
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
}`,Qv=`#if DEPTH_PACKING == 3200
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
}`,t_=`#define DISTANCE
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
}`,e_=`#define DISTANCE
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
}`,n_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s_=`uniform float scale;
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
}`,r_=`uniform vec3 diffuse;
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
}`,o_=`#include <common>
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
}`,a_=`uniform vec3 diffuse;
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
}`,l_=`#define LAMBERT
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
}`,c_=`#define LAMBERT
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
}`,h_=`#define MATCAP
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
}`,u_=`#define MATCAP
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
}`,f_=`#define NORMAL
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
}`,d_=`#define NORMAL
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
}`,p_=`#define PHONG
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
}`,m_=`#define PHONG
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
}`,g_=`#define STANDARD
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
}`,x_=`#define STANDARD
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
}`,v_=`#define TOON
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
}`,__=`#define TOON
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
}`,y_=`uniform float size;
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
}`,M_=`uniform vec3 diffuse;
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
}`,b_=`#include <common>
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
}`,S_=`uniform vec3 color;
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
}`,E_=`uniform float rotation;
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
}`,w_=`uniform vec3 diffuse;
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
}`,De={alphahash_fragment:Y1,alphahash_pars_fragment:Z1,alphamap_fragment:K1,alphamap_pars_fragment:$1,alphatest_fragment:J1,alphatest_pars_fragment:j1,aomap_fragment:Q1,aomap_pars_fragment:tx,batching_pars_vertex:ex,batching_vertex:nx,begin_vertex:ix,beginnormal_vertex:sx,bsdfs:rx,iridescence_fragment:ox,bumpmap_pars_fragment:ax,clipping_planes_fragment:lx,clipping_planes_pars_fragment:cx,clipping_planes_pars_vertex:hx,clipping_planes_vertex:ux,color_fragment:fx,color_pars_fragment:dx,color_pars_vertex:px,color_vertex:mx,common:gx,defaultnormal_vertex:xx,displacementmap_pars_vertex:vx,displacementmap_vertex:_x,emissivemap_fragment:yx,emissivemap_pars_fragment:Mx,colorspace_fragment:bx,colorspace_pars_fragment:Sx,envmap_fragment:Ex,envmap_common_pars_fragment:wx,envmap_pars_fragment:Tx,envmap_pars_vertex:Ax,envmap_physical_pars_fragment:zx,envmap_vertex:Rx,fog_vertex:Cx,fog_pars_vertex:Px,fog_fragment:Ix,fog_pars_fragment:Lx,gradientmap_pars_fragment:Dx,lightmap_pars_fragment:Nx,lights_lambert_fragment:Ux,lights_lambert_pars_fragment:Fx,lights_pars_begin:Ox,lights_toon_fragment:Bx,lights_toon_pars_fragment:kx,lights_phong_fragment:Hx,lights_phong_pars_fragment:Gx,lights_physical_fragment:Vx,lights_physical_pars_fragment:Wx,lights_fragment_begin:qx,lights_fragment_maps:Xx,lights_fragment_end:Yx,lightprobes_pars_fragment:Zx,logdepthbuf_fragment:Kx,logdepthbuf_pars_fragment:$x,logdepthbuf_pars_vertex:Jx,logdepthbuf_vertex:jx,map_fragment:Qx,map_pars_fragment:tv,map_particle_fragment:ev,map_particle_pars_fragment:nv,metalnessmap_fragment:iv,metalnessmap_pars_fragment:sv,morphinstance_vertex:rv,morphcolor_vertex:ov,morphnormal_vertex:av,morphtarget_pars_vertex:lv,morphtarget_vertex:cv,normal_fragment_begin:hv,normal_fragment_maps:uv,normal_pars_fragment:fv,normal_pars_vertex:dv,normal_vertex:pv,normalmap_pars_fragment:mv,clearcoat_normal_fragment_begin:gv,clearcoat_normal_fragment_maps:xv,clearcoat_pars_fragment:vv,iridescence_pars_fragment:_v,opaque_fragment:yv,packing:Mv,premultiplied_alpha_fragment:bv,project_vertex:Sv,dithering_fragment:Ev,dithering_pars_fragment:wv,roughnessmap_fragment:Tv,roughnessmap_pars_fragment:Av,shadowmap_pars_fragment:Rv,shadowmap_pars_vertex:Cv,shadowmap_vertex:Pv,shadowmask_pars_fragment:Iv,skinbase_vertex:Lv,skinning_pars_vertex:Dv,skinning_vertex:Nv,skinnormal_vertex:Uv,specularmap_fragment:Fv,specularmap_pars_fragment:Ov,tonemapping_fragment:zv,tonemapping_pars_fragment:Bv,transmission_fragment:kv,transmission_pars_fragment:Hv,uv_pars_fragment:Gv,uv_pars_vertex:Vv,uv_vertex:Wv,worldpos_vertex:qv,background_vert:Xv,background_frag:Yv,backgroundCube_vert:Zv,backgroundCube_frag:Kv,cube_vert:$v,cube_frag:Jv,depth_vert:jv,depth_frag:Qv,distance_vert:t_,distance_frag:e_,equirect_vert:n_,equirect_frag:i_,linedashed_vert:s_,linedashed_frag:r_,meshbasic_vert:o_,meshbasic_frag:a_,meshlambert_vert:l_,meshlambert_frag:c_,meshmatcap_vert:h_,meshmatcap_frag:u_,meshnormal_vert:f_,meshnormal_frag:d_,meshphong_vert:p_,meshphong_frag:m_,meshphysical_vert:g_,meshphysical_frag:x_,meshtoon_vert:v_,meshtoon_frag:__,points_vert:y_,points_frag:M_,shadow_vert:b_,shadow_frag:S_,sprite_vert:E_,sprite_frag:w_},Na=class extends Vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new sa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hs(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:Tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:br});r.uniforms.tEquirect.value=e;let o=new de(s,r),a=e.minFilter;return e.minFilter===Qn&&(e.minFilter=Rn),new ho(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},dh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ho(1,10,null),this._boxMesh=new de(new hs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Cs||t.mapping===tr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$p(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$p(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};T_=256,jp=256,A_=512,Mf=class{constructor(t){this._cubeMapGenerator=new dh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ia(6/r),16),T_),a=Math.min(2*o,jp),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=ph(o,!1,!1),i.texture.minFilter=Rn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=R_());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Cs||t.mapping===tr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ia(s),jp),A_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ph(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};te={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ce}},envmap:{envMap:{value:null},envMapRotation:{value:new Ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ce},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0},uvTransform:{value:new Ce}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}}},ds={basic:{uniforms:ei([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:ei([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new ae(0)},envMapIntensity:{value:1}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:ei([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:ei([te.common,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.roughnessmap,te.metalnessmap,te.fog,te.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:ei([te.common,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.gradientmap,te.fog,te.lights,{emissive:{value:new ae(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:ei([te.common,te.bumpmap,te.normalmap,te.displacementmap,te.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:ei([te.points,te.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:ei([te.common,te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:ei([te.common,te.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:ei([te.common,te.bumpmap,te.normalmap,te.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:ei([te.sprite,te.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new Ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ce}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distance:{uniforms:ei([te.common,te.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distance_vert,fragmentShader:De.distance_frag},shadow:{uniforms:ei([te.lights,te.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};ds.physical={uniforms:ei([ds.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ce},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ce},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ce},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ce},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ce},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ce}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};uh={r:0,b:0,g:0},C_=new xe,vm=new Ce;vm.set(-1,0,0,0,1,0,0,0,1);Qp=256,U_=3,F_=20,_m=256,ym=16,O_=3,z_=new tt,B_=new ae,_o=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new dh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=z_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(B_));let m=new ho(i,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=d,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Qp,Ia(t))}_fromTexture(t,e){t.mapping===Cs||t.mapping===tr?this._setSize(t.image.length===0?Qp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=ph(t,!1,!1),i=Math.log2(t)-U_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ph(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=k_(),this._integrationMaterial=H_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ym);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-O_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(_m*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=G_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};$_={[qu]:"LINEAR_TONE_MAPPING",[Xu]:"REINHARD_TONE_MAPPING",[Yu]:"CINEON_TONE_MAPPING",[ba]:"ACES_FILMIC_TONE_MAPPING",[Ku]:"AGX_TONE_MAPPING",[$u]:"NEUTRAL_TONE_MAPPING",[Zu]:"CUSTOM_TONE_MAPPING"};Mm=new Cn,bm=new Vi(1,1),Sm=new ra(1),Em=new pr,wm=new jl,Tm=new sa,tm=[],em=[],nm=new Float32Array(16),im=new Float32Array(9),sm=new Float32Array(4);bf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=xy(e.type)}},Sf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Oy(e.type)}},Ef=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},_f=/(\w+)(\])?(\[|\.)?/g;vo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);zy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};By=37297,ky=0;am=new Ce;Wy={[qu]:"Linear",[Xu]:"Reinhard",[Yu]:"Cineon",[ba]:"ACESFilmic",[Ku]:"AgX",[$u]:"Neutral",[Zu]:"Custom"};fh=new tt;$y=/^[ \t]*#include +<([\w\d./]+)>/gm;jy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;tM={[Mr]:"SHADOWMAP_TYPE_PCF",[fo]:"SHADOWMAP_TYPE_VSM"};nM={[tr]:"ENVMAP_MODE_REFRACTION"};sM={[Ma]:"ENVMAP_BLENDING_MULTIPLY",[Ep]:"ENVMAP_BLENDING_MIX",[wp]:"ENVMAP_BLENDING_ADD"};aM=0,Tf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Af(t),e.set(t,i)),i}},Af=class{constructor(t){this.id=aM++,this.code=t,this.usedTimes=0}};mM=0;_M=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yM=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,MM=[new tt(1,0,0),new tt(-1,0,0),new tt(0,1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1)],bM=[new tt(0,-1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1),new tt(0,-1,0),new tt(0,-1,0)],gm=new xe,La=new tt,yf=new tt;AM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,RM=`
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

}`,Rf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new oa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Mn({vertexShader:AM,fragmentShader:RM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new qn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cf=class extends Gi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,d=null,_=typeof XRWebGLBinding<"u",m=new Rf,g={},w=e.getContextAttributes(),A=null,v=null,b=[],E=[],x=new kt,y=null,z=null,P=new Gn;P.viewport=new Fe;let C=new Gn;C.viewport=new Fe;let N=[P,C],S=new wc,D=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let G=b[B];return G===void 0&&(G=new so,b[B]=G),G.getTargetRaySpace()},this.getControllerGrip=function(B){let G=b[B];return G===void 0&&(G=new so,b[B]=G),G.getGripSpace()},this.getHand=function(B){let G=b[B];return G===void 0&&(G=new so,b[B]=G),G.getHandSpace()};function T(B){let G=E.indexOf(B.inputSource);if(G===-1)return;let F=b[G];F!==void 0&&(F.update(B.inputSource,B.frame,c||o),F.dispatchEvent({type:B.type,data:B.inputSource}))}function L(){s.removeEventListener("select",T),s.removeEventListener("selectstart",T),s.removeEventListener("selectend",T),s.removeEventListener("squeeze",T),s.removeEventListener("squeezestart",T),s.removeEventListener("squeezeend",T),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",H);for(let B=0;B<b.length;B++){let G=E[B];G!==null&&(E[B]=null,b[B].disconnect(G))}D=null,M=null,m.reset();for(let B in g)delete g[B];if(t.setRenderTarget(A),p=null,u=null,f=null,s=null,v=null,et.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),z!==null){let B=z.camera;B.fov=z.fov,B.zoom=z.zoom,B.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&Me("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,i.isPresenting===!0&&Me("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",T),s.addEventListener("selectstart",T),s.addEventListener("selectend",T),s.addEventListener("squeeze",T),s.addEventListener("squeezestart",T),s.addEventListener("squeezeend",T),s.addEventListener("end",L),s.addEventListener("inputsourceschange",H),w.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let F=null,j=null,k=null;w.depth&&(k=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,F=w.stencil?Ni:os,j=w.stencil?Ps:Yi);let Z={colorFormat:e.RGBA8,depthFormat:k,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Z),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Vn(u.textureWidth,u.textureHeight,{format:bi,type:ti,depthTexture:new Vi(u.textureWidth,u.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let F={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,F),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Vn(p.framebufferWidth,p.framebufferHeight,{format:bi,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),et.setContext(s),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(B){for(let G=0;G<B.removed.length;G++){let F=B.removed[G],j=E.indexOf(F);j>=0&&(E[j]=null,b[j].disconnect(F))}for(let G=0;G<B.added.length;G++){let F=B.added[G],j=E.indexOf(F);if(j===-1){for(let Z=0;Z<b.length;Z++)if(Z>=E.length){E.push(F),j=Z;break}else if(E[Z]===null){E[Z]=F,j=Z;break}if(j===-1)break}let k=b[j];k&&k.connect(F)}}function X(B,G){G===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(G.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let G=B.near,F=B.far;m.texture!==null&&(m.depthNear>0&&(G=m.depthNear),m.depthFar>0&&(F=m.depthFar)),S.near=C.near=P.near=G,S.far=C.far=P.far=F,(D!==S.near||M!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),D=S.near,M=S.far),S.layers.mask=B.layers.mask|6,P.layers.mask=S.layers.mask&-5,C.layers.mask=S.layers.mask&-3;let j=B.parent,k=S.cameras;X(S,j);for(let Z=0;Z<k.length;Z++)X(k[Z],j);S.projectionMatrix.copy(P.projectionMatrix),S.projectionMatrixInverse.copy(P.projectionMatrixInverse),z===null&&B.isPerspectiveCamera&&(z={camera:B,fov:B.fov,zoom:B.zoom}),V(B,S,j)};function V(B,G,F){F===null?B.matrix.copy(G.matrixWorld):(B.matrix.copy(F.matrixWorld),B.matrix.invert(),B.matrix.multiply(G.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(G.projectionMatrix),B.projectionMatrixInverse.copy(G.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=eo*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(B){l=B,u!==null&&(u.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(S)},this.getCameraTexture=function(B){return g[B]};let U=null;function R(B,G){if(h=G.getViewerPose(c||o),d=G,h!==null){let F=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let j=!1;F.length!==S.cameras.length&&(S.cameras.length=0,j=!0);for(let J=0;J<F.length;J++){let nt=F[J],q=null;if(p!==null)q=p.getViewport(nt);else{let at=f.getViewSubImage(u,nt);q=at.viewport,J===0&&(t.setRenderTargetTextures(v,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(v))}let $=N[J];$===void 0&&($=new Gn,$.layers.enable(J),$.viewport=new Fe,N[J]=$),$.matrix.fromArray(nt.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(nt.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(q.x,q.y,q.width,q.height),J===0&&(S.matrix.copy($.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),j===!0&&S.cameras.push($)}let k=s.enabledFeatures;if(k&&k.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let J=f.getDepthInformation(F[0]);J&&J.isValid&&J.texture&&m.init(J,s.renderState)}if(k&&k.includes("camera-access")&&_){t.state.unbindTexture(),f=i.getBinding();for(let J=0;J<F.length;J++){let nt=F[J].camera;if(nt){let q=g[nt];q||(q=new oa,g[nt]=q);let $=f.getCameraImage(nt);q.sourceTexture=$}}}}for(let F=0;F<b.length;F++){let j=E[F],k=b[F];j!==null&&k!==void 0&&k.update(j,G,c||o)}U&&U(B,G),G.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:G}),d=null}let et=new xm;et.setAnimationLoop(R),this.setAnimationLoop=function(B){U=B},this.dispose=function(){}}},CM=new xe,Am=new Ce;Am.set(-1,0,0,0,1,0,0,0,1);LM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fs=null;mh=class{constructor(t={}){let{canvas:e=Fp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=ti}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let _=p,m=new Set([Dc,Lc,Ic]),g=new Set([ti,Yi,mo,Ps,Rc,Cc]),w=new Uint32Array(4),A=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,E=null,x=[],y=[],z=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,C=!1,N=null,S=null,D=null,M=null;this._outputColorSpace=Je;let T=0,L=0,H=null,X=-1,V=null,U=new Fe,R=new Fe,et=null,B=new ae(0),G=0,F=e.width,j=e.height,k=1,Z=null,st=null,J=new Fe(0,0,F,j),nt=new Fe(0,0,F,j),q=!1,$=new Zs,at=new Ql,rt=!1,mt=!1,lt=new xe,pt=new tt,ht=new Fe,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Et=!1;function Ft(){return H===null?k:1}let Q=i;function Vt(O,ot){return e.getContext(O,ot)}let Bt,Lt,Mt,ie,Pt,ee,W,I,ut,Rt,vt,Dt,Ht,St,Tt,qt,re,it,wt,Ot,Wt,$t,jt;try{let O={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ae,!1),e.addEventListener("webglcontextrestored",me,!1),e.addEventListener("webglcontextcreationerror",Zt,!1),Q===null){let ot="webgl2";if(Q=Vt(ot,O),Q===null)throw Vt(ot)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ve()}catch(O){throw e.removeEventListener("webglcontextlost",Ae,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",Zt,!1),Se("WebGLRenderer: "+O.message),O}function ve(){Bt=new W_(Q),Bt.init(),Wt=new TM(Q,Bt),Lt=new D_(Q,Bt,t,Wt),Mt=new EM(Q,Bt),Lt.reversedDepthBuffer&&u&&Mt.buffers.depth.setReversed(!0),S=Q.createFramebuffer(),D=Q.createFramebuffer(),M=Q.createFramebuffer(),ie=new Y_(Q),Pt=new hM,ee=new wM(Q,Bt,Mt,Pt,Lt,Wt,ie),W=new V_(P),I=new X1(Q),$t=new I_(Q,I),ut=new q_(Q,I,ie,$t),Rt=new K_(Q,ut,I,$t,ie),it=new Z_(Q,Lt,ee),Tt=new N_(Pt),vt=new cM(P,W,Bt,Lt,$t,Tt),Dt=new PM(P,Pt),Ht=new fM,St=new vM(Bt),re=new P_(P,W,Mt,Rt,d,l),qt=new SM(P,Rt,Lt),jt=new IM(Q,ie,Lt,Mt),wt=new L_(Q,Bt,ie),Ot=new X_(Q,Bt,ie),ie.programs=vt.programs,P.capabilities=Lt,P.extensions=Bt,P.properties=Pt,P.renderLists=Ht,P.shadowMap=qt,P.state=Mt,P.info=ie}_!==ti&&(z=new J_(_,e.width,e.height,a,s,r));let zt=new Cf(P,Q);this.xr=zt,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let O=Bt.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=Bt.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(O){O===void 0||O===k||(k=O,this.setSize(F,j,!1))},this.getSize=function(O){return O.set(F,j)},this.setSize=function(O,ot,yt=!0){if(zt.isPresenting){Me("WebGLRenderer: Can't change size while VR device is presenting.");return}F=O,j=ot,e.width=Math.floor(O*k),e.height=Math.floor(ot*k),yt===!0&&(e.style.width=O+"px",e.style.height=ot+"px"),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,O,ot)},this.getDrawingBufferSize=function(O){return O.set(F*k,j*k).floor()},this.setDrawingBufferSize=function(O,ot,yt){F=O,j=ot,k=yt,e.width=Math.floor(O*yt),e.height=Math.floor(ot*yt),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,O,ot)},this.setEffects=function(O){if(_===ti){Se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(O){for(let ot=0;ot<O.length;ot++)if(O[ot].isOutputPass===!0){Me("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(O||[])},this.getCurrentViewport=function(O){return O.copy(U)},this.getViewport=function(O){return O.copy(J)},this.setViewport=function(O,ot,yt,gt){O.isVector4?J.set(O.x,O.y,O.z,O.w):J.set(O,ot,yt,gt),Mt.viewport(U.copy(J).multiplyScalar(Ft()).round())},this.getScissor=function(O){return O.copy(nt)},this.setScissor=function(O,ot,yt,gt){O.isVector4?nt.set(O.x,O.y,O.z,O.w):nt.set(O,ot,yt,gt),Mt.scissor(R.copy(nt).multiplyScalar(Ft()).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(O){Mt.setScissorTest(q=O)},this.setOpaqueSort=function(O){Z=O},this.setTransparentSort=function(O){st=O},this.getClearColor=function(O){return O.copy(re.getClearColor())},this.setClearColor=function(){re.setClearColor(...arguments)},this.getClearAlpha=function(){return re.getClearAlpha()},this.setClearAlpha=function(){re.setClearAlpha(...arguments)},this.clear=function(O=!0,ot=!0,yt=!0){let gt=0;if(O){let xt=!1;if(H!==null){let Kt=H.texture.format;xt=m.has(Kt)}if(xt){let Kt=H.texture.type,ce=g.has(Kt),Jt=re.getClearColor(),Qt=re.getClearAlpha(),oe=Jt.r,_e=Jt.g,Ie=Jt.b;ce?(w[0]=oe,w[1]=_e,w[2]=Ie,w[3]=Qt,Q.clearBufferuiv(Q.COLOR,0,w)):(A[0]=oe,A[1]=_e,A[2]=Ie,A[3]=Qt,Q.clearBufferiv(Q.COLOR,0,A))}else gt|=Q.COLOR_BUFFER_BIT}ot&&(gt|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),yt&&(gt|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),gt!==0&&Q.clear(gt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(O){O.setRenderer(this),N=O},this.dispose=function(){e.removeEventListener("webglcontextlost",Ae,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",Zt,!1),z!==null&&z.dispose(),re.dispose(),Ht.dispose(),St.dispose(),ee.dispose(),Pt.dispose(),W.dispose(),Rt.dispose(),ut.dispose(),$t.dispose(),jt.dispose(),vt.dispose(),zt.dispose(),zt.removeEventListener("sessionstart",Ji),zt.removeEventListener("sessionend",ks),ji.stop()};function Ae(O){O.preventDefault(),hf("WebGLRenderer: Context Lost."),C=!0}function me(){hf("WebGLRenderer: Context Restored."),C=!1;let O=ie.autoReset,ot=qt.enabled,yt=qt.autoUpdate,gt=qt.needsUpdate,xt=qt.type;ve(),ie.autoReset=O,qt.enabled=ot,qt.autoUpdate=yt,qt.needsUpdate=gt,qt.type=xt}function Zt(O){Se("WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function Re(O){let ot=O.target;ot.removeEventListener("dispose",Re),cn(ot)}function cn(O){mi(O),Pt.remove(O)}function mi(O){let ot=Pt.get(O).programs;ot!==void 0&&(ot.forEach(function(yt){vt.releaseProgram(yt)}),(O.isShaderMaterial||O.isNodeMaterial)&&vt.releaseShaderCache(O))}this.renderBufferDirect=function(O,ot,yt,gt,xt,Kt){ot===null&&(ot=At);let ce=xt.isMesh&&xt.matrixWorld.determinantAffine()<0,Jt=Fr(O,ot,yt,gt,xt);Mt.setMaterial(gt,ce);let Qt=yt.index,oe=1;if(gt.wireframe===!0){if(Qt=ut.getWireframeAttribute(yt),Qt===void 0)return;oe=2}let _e=yt.drawRange,Ie=yt.attributes.position,pe=_e.start*oe,Pe=(_e.start+_e.count)*oe;Kt!==null&&(pe=Math.max(pe,Kt.start*oe),Pe=Math.min(Pe,(Kt.start+Kt.count)*oe)),Qt!==null?(pe=Math.max(pe,0),Pe=Math.min(Pe,Qt.count)):Ie!=null&&(pe=Math.max(pe,0),Pe=Math.min(Pe,Ie.count));let nn=Pe-pe;if(nn<0||nn===1/0)return;$t.setup(xt,gt,Jt,yt,Qt);let $e,Xe=wt;if(Qt!==null&&($e=I.get(Qt),Xe=Ot,Xe.setIndex($e)),xt.isMesh)gt.wireframe===!0?(Mt.setLineWidth(gt.wireframeLinewidth*Ft()),Xe.setMode(Q.LINES)):Xe.setMode(Q.TRIANGLES);else if(xt.isLine){let Tn=gt.linewidth;Tn===void 0&&(Tn=1),Mt.setLineWidth(Tn*Ft()),xt.isLineSegments?Xe.setMode(Q.LINES):xt.isLineLoop?Xe.setMode(Q.LINE_LOOP):Xe.setMode(Q.LINE_STRIP)}else xt.isPoints?Xe.setMode(Q.POINTS):xt.isSprite&&Xe.setMode(Q.TRIANGLES);if(xt.isBatchedMesh)if(Bt.get("WEBGL_multi_draw"))Xe.renderMultiDraw(xt._multiDrawStarts,xt._multiDrawCounts,xt._multiDrawCount);else{let Tn=xt._multiDrawStarts,ue=xt._multiDrawCounts,En=xt._multiDrawCount,Ve=Qt?I.get(Qt).bytesPerElement:1,ts=Pt.get(gt).currentProgram.getUniforms();for(let An=0;An<En;An++)ts.setValue(Q,"_gl_DrawID",An),Xe.render(Tn[An]/Ve,ue[An])}else if(xt.isInstancedMesh)Xe.renderInstances(pe,nn,xt.count);else if(yt.isInstancedBufferGeometry){let Tn=yt._maxInstanceCount!==void 0?yt._maxInstanceCount:1/0,ue=Math.min(yt.instanceCount,Tn);Xe.renderInstances(pe,nn,ue)}else Xe.render(pe,nn)};function nl(O,ot,yt,gt){N!==null&&O.isNodeMaterial&&N.setObject(gt,O),rt===!0&&Tt.setState(O,yt,!1),O.transparent===!0&&O.side===ke&&O.forceSinglePass===!1?(O.side=Pn,O.needsUpdate=!0,lr(O,ot,gt),O.side=Qs,O.needsUpdate=!0,lr(O,ot,gt),O.side=ke):lr(O,ot,gt)}this.compile=function(O,ot,yt=null){yt===null&&(yt=O),N!==null&&N.renderStart(O,ot,yt),E=St.get(yt),E.init(ot),y.push(E),yt.traverseVisible(function(xt){xt.isLight&&xt.layers.test(ot.layers)&&(E.pushLight(xt),xt.castShadow&&E.pushShadow(xt))}),O!==yt&&O.traverseVisible(function(xt){xt.isLight&&xt.layers.test(ot.layers)&&(E.pushLight(xt),xt.castShadow&&E.pushShadow(xt))}),E.setupLights(),N!==null&&N.updateLights(E.state.lightsArray),mt=this.localClippingEnabled,rt=Tt.init(this.clippingPlanes,mt),rt===!0&&Tt.setGlobalState(this.clippingPlanes,ot),N!==null&&qt.render(E.state.shadowsArray,yt,ot);let gt=new Set;return O.traverse(function(xt){if(!(xt.isMesh||xt.isPoints||xt.isLine||xt.isSprite))return;let Kt=xt.material;if(Kt)if(Array.isArray(Kt))for(let ce=0;ce<Kt.length;ce++){let Jt=Kt[ce];nl(Jt,yt,ot,xt),gt.add(Jt)}else nl(Kt,yt,ot,xt),gt.add(Kt)}),E=y.pop(),N!==null&&N.renderEnd(),gt},this.compileAsync=function(O,ot,yt=null){let gt=this.compile(O,ot,yt);return new Promise(xt=>{function Kt(){if(gt.forEach(function(ce){let Qt=Pt.get(ce).currentProgram;(Qt===void 0||Qt.isReady())&&gt.delete(ce)}),gt.size===0){xt(O);return}setTimeout(Kt,10)}Bt.get("KHR_parallel_shader_compile")!==null?Kt():setTimeout(Kt,10)})};let $i=null;function Bs(O){$i&&$i(O)}function Ji(){ji.stop()}function ks(){ji.start()}let ji=new xm;ji.setAnimationLoop(Bs),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(O){$i=O,zt.setAnimationLoop(O),O===null?ji.stop():ji.start()},zt.addEventListener("sessionstart",Ji),zt.addEventListener("sessionend",ks),this.render=function(O,ot){if(ot!==void 0&&ot.isCamera!==!0){Se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;N!==null&&N.renderStart(O,ot);let yt=zt.enabled===!0&&zt.isPresenting===!0,gt=z!==null&&(H===null||yt)&&z.begin(P,H);if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ot.parent===null&&ot.matrixWorldAutoUpdate===!0&&ot.updateMatrixWorld(),zt.enabled===!0&&zt.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(zt.cameraAutoUpdate===!0&&zt.updateCamera(ot),ot=zt.getCamera()),O.isScene===!0&&O.onBeforeRender(P,O,ot,H),E=St.get(O,y.length),E.init(ot),E.state.textureUnits=ee.getTextureUnits(),y.push(E),lt.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),ot.isArrayCamera?at.setFromArrayCamera(ot):$.setFromProjectionMatrix(lt,Ri,ot.reversedDepth),mt=this.localClippingEnabled,rt=Tt.init(this.clippingPlanes,mt),b=Ht.get(O,x.length),b.init(),x.push(b),this.info.render.frame++,zt.enabled===!0&&zt.isPresenting===!0){let ce=P.xr.getDepthSensingMesh();ce!==null&&Hs(ce,ot,-1/0,P.sortObjects)}Hs(O,ot,0,P.sortObjects),b.finish(),N!==null&&N.updateLights(E.state.lightsArray),P.sortObjects===!0&&b.sort(Z,st),Et=zt.enabled===!1||zt.isPresenting===!1||zt.hasDepthSensing()===!1,Et&&re.addToRenderList(b,O),this.info.autoReset===!0&&this.info.reset(),rt===!0&&Tt.beginShadows();let xt=E.state.shadowsArray;if(qt.render(xt,O,ot),rt===!0&&Tt.endShadows(),(gt&&z.hasRenderPass())===!1){let ce=b.opaque,Jt=b.transmissive;if(E.setupLights(),ot.isArrayCamera){let Qt=ot.cameras;if(Jt.length>0)for(let oe=0,_e=Qt.length;oe<_e;oe++){let Ie=Qt[oe];or(ce,Jt,O,Ie)}Et&&re.render(O);for(let oe=0,_e=Qt.length;oe<_e;oe++){let Ie=Qt[oe];rr(b,O,Ie,Ie.viewport)}}else Jt.length>0&&or(ce,Jt,O,ot),Et&&re.render(O),rr(b,O,ot)}H!==null&&L===0&&(ee.updateMultisampleRenderTarget(H),ee.updateRenderTargetMipmap(H)),gt&&z.end(P),O.isScene===!0&&O.onAfterRender(P,O,ot),$t.resetDefaultState(),X=-1,V=null,y.pop(),y.length>0?(E=y[y.length-1],ee.setTextureUnits(E.state.textureUnits),rt===!0&&Tt.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,N!==null&&N.renderEnd()};function Hs(O,ot,yt,gt){if(O.visible===!1)return;if(O.layers.test(ot.layers)){if(O.isGroup)yt=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(ot);else if(O.isLight)E.pushLight(O),O.castShadow&&E.pushShadow(O);else if(O.isSprite){let ce=ot.isArrayCamera?at:$;if(!O.frustumCulled||O.intersectsFrustum(ce)){gt&&ht.setFromMatrixPosition(O.matrixWorld).applyMatrix4(lt);let Jt=Rt.update(O),Qt=O.material;Qt.visible&&b.push(O,Jt,Qt,yt,ht.z,null,ot)}}else if(O.isMesh||O.isLine||O.isPoints){let ce=ot.isArrayCamera?at:$;if(!O.frustumCulled||O.intersectsFrustum(ce)){let Jt=Rt.update(O),Qt=O.material;if(gt&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),ht.copy(O.boundingSphere.center)):(Jt.boundingSphere===null&&Jt.computeBoundingSphere(),ht.copy(Jt.boundingSphere.center)),ht.applyMatrix4(O.matrixWorld).applyMatrix4(lt)),Array.isArray(Qt)){let oe=Jt.groups;for(let _e=0,Ie=oe.length;_e<Ie;_e++){let pe=oe[_e],Pe=Qt[pe.materialIndex];Pe&&Pe.visible&&b.push(O,Jt,Pe,yt,ht.z,pe,ot)}}else Qt.visible&&b.push(O,Jt,Qt,yt,ht.z,null,ot)}}}let Kt=O.children;for(let ce=0,Jt=Kt.length;ce<Jt;ce++)Hs(Kt[ce],ot,yt,gt)}function rr(O,ot,yt,gt){let{opaque:xt,transmissive:Kt,transparent:ce}=O;E.setupLightsView(yt),rt===!0&&Tt.setGlobalState(P.clippingPlanes,yt),gt&&Mt.viewport(U.copy(gt)),xt.length>0&&ar(xt,ot,yt),Kt.length>0&&ar(Kt,ot,yt),ce.length>0&&ar(ce,ot,yt),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function or(O,ot,yt,gt){if((yt.isScene===!0?yt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[gt.id]===void 0){let pe=Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[gt.id]=new Vn(1,1,{generateMipmaps:!0,type:pe?Mi:ti,minFilter:Qn,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ze.workingColorSpace})}let Kt=E.state.transmissionRenderTarget[gt.id],ce=gt.viewport||U;Kt.setSize(ce.z*P.transmissionResolutionScale,ce.w*P.transmissionResolutionScale);let Jt=P.getRenderTarget(),Qt=P.getActiveCubeFace(),oe=P.getActiveMipmapLevel();P.setRenderTarget(Kt),P.getClearColor(B),G=P.getClearAlpha(),G<1&&P.setClearColor(16777215,.5),P.clear(),Et&&re.render(yt);let _e=P.toneMapping;P.toneMapping=On;let Ie=gt.viewport;if(gt.viewport!==void 0&&(gt.viewport=void 0),E.setupLightsView(gt),rt===!0&&Tt.setGlobalState(P.clippingPlanes,gt),ar(O,yt,gt),ee.updateMultisampleRenderTarget(Kt),ee.updateRenderTargetMipmap(Kt),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let Pe=0,nn=ot.length;Pe<nn;Pe++){let $e=ot[Pe],{object:Xe,geometry:Tn,material:ue,group:En}=$e;if(ue.side===ke&&Xe.layers.test(gt.layers)){let Ve=ue.side;ue.side=Pn,ue.needsUpdate=!0,Ur(Xe,yt,gt,Tn,ue,En),ue.side=Ve,ue.needsUpdate=!0,pe=!0}}pe===!0&&(ee.updateMultisampleRenderTarget(Kt),ee.updateRenderTargetMipmap(Kt))}P.setRenderTarget(Jt,Qt,oe),P.setClearColor(B,G),Ie!==void 0&&(gt.viewport=Ie),P.toneMapping=_e}function ar(O,ot,yt){let gt=ot.isScene===!0?ot.overrideMaterial:null;for(let xt=0,Kt=O.length;xt<Kt;xt++){let ce=O[xt],{object:Jt,geometry:Qt,group:oe}=ce,_e=ce.material;_e.allowOverride===!0&&gt!==null&&(_e=gt),Jt.layers.test(yt.layers)&&Ur(Jt,ot,yt,Qt,_e,oe)}}function Ur(O,ot,yt,gt,xt,Kt){N!==null&&xt.isNodeMaterial&&N.setObject(O,xt),O.onBeforeRender(P,ot,yt,gt,xt,Kt),O.modelViewMatrix.multiplyMatrices(yt.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),xt.onBeforeRender(P,ot,yt,gt,O,Kt),xt.transparent===!0&&xt.side===ke&&xt.forceSinglePass===!1?(xt.side=Pn,xt.needsUpdate=!0,P.renderBufferDirect(yt,ot,gt,xt,O,Kt),xt.side=Qs,xt.needsUpdate=!0,P.renderBufferDirect(yt,ot,gt,xt,O,Kt),xt.side=ke):P.renderBufferDirect(yt,ot,gt,xt,O,Kt),O.onAfterRender(P,ot,yt,gt,xt,Kt)}function il(O){let ot=0;for(let yt of O)yt.texture!==null&&ot++;return ot}function lr(O,ot,yt){ot.isScene!==!0&&(ot=At);let gt=Pt.get(O),xt=E.state.lights,Kt=E.state.shadowsArray,ce=xt.state.version,Jt=vt.getParameters(O,xt.state,Kt,ot,yt,E.state.lightProbeGridArray),Qt=vt.getProgramCacheKey(Jt),oe=gt.programs;gt.environment=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?ot.environment:null,gt.fog=ot.fog;let _e=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap;gt.envMap=W.get(O.envMap||gt.environment,_e),gt.envMapRotation=gt.environment!==null&&O.envMap===null?ot.environmentRotation:O.envMapRotation,oe===void 0&&(O.addEventListener("dispose",Re),oe=new Map,gt.programs=oe,gt.programVariants=new Map);let Ie=oe.get(Qt);if(Ie!==void 0){if(gt.currentProgram===Ie&&gt.lightsStateVersion===ce)return sl(O,Jt),Ie}else Jt.uniforms=vt.getUniforms(O),N!==null&&O.isNodeMaterial&&N.build(O,yt,Jt),O.onBeforeCompile(Jt,P),Ie=vt.acquireProgram(Jt,Qt),oe.set(Qt,Ie),gt.uniforms=Jt.uniforms;let pe=gt.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(pe.clippingPlanes=Tt.uniform),sl(O,Jt),gt.needsLights=rl(O),gt.lightsStateVersion=ce,gt.needsLights&&(pe.ambientLightColor.value=xt.state.ambient,pe.sunLights.value=xt.state.sun,pe.sunLightShadows.value=xt.state.sunShadow,pe.directionalLights.value=xt.state.directional,pe.directionalLightShadows.value=xt.state.directionalShadow,pe.spotLights.value=xt.state.spot,pe.spotLightShadows.value=xt.state.spotShadow,pe.rectAreaLights.value=xt.state.rectArea,pe.ltc_1.value=xt.state.rectAreaLTC1,pe.ltc_2.value=xt.state.rectAreaLTC2,pe.pointLights.value=xt.state.point,pe.pointLightShadows.value=xt.state.pointShadow,pe.hemisphereLights.value=xt.state.hemi,pe.sunShadowMatrix.value=xt.state.sunShadowMatrix,pe.sunShadowCascade.value=xt.state.sunShadowCascade,pe.directionalShadowMatrix.value=xt.state.directionalShadowMatrix,pe.spotLightMatrix.value=xt.state.spotLightMatrix,pe.spotLightMap.value=xt.state.spotLightMap,pe.pointShadowMatrix.value=xt.state.pointShadowMatrix),gt.numLightProbeGrids=il(E.state.lightProbeGridArray),gt.currentProgram=Ie,gt.uniformsList=null,Ie}function Oo(O,ot,yt,gt,xt){let Kt=Pt.get(O),ce=Kt.currentProgram.id+","+gt+","+xt,Jt=Kt.programVariants.get(ce);return Jt===void 0?(Jt=lr(O,ot,yt),Kt.programVariants.set(ce,Jt)):(Kt.currentProgram=Jt,Kt.uniformsList=null,Kt.outputColorSpace=gt,Kt.toneMapping=xt),Jt}function zo(O){if(O.uniformsList===null){let ot=O.currentProgram.getUniforms();O.uniformsList=vo.seqWithValue(ot.seq,O.uniforms)}return O.uniformsList}function sl(O,ot){let yt=Pt.get(O);yt.outputColorSpace=ot.outputColorSpace,yt.batching=ot.batching,yt.batchingColor=ot.batchingColor,yt.instancing=ot.instancing,yt.instancingColor=ot.instancingColor,yt.instancingMorph=ot.instancingMorph,yt.skinning=ot.skinning,yt.morphTargets=ot.morphTargets,yt.morphNormals=ot.morphNormals,yt.morphColors=ot.morphColors,yt.morphTargetsCount=ot.morphTargetsCount,yt.numClippingPlanes=ot.numClippingPlanes,yt.numIntersection=ot.numClipIntersection,yt.vertexAlphas=ot.vertexAlphas,yt.vertexTangents=ot.vertexTangents,yt.toneMapping=ot.toneMapping}function Fr(O,ot,yt,gt,xt){ot.isScene!==!0&&(ot=At),ee.resetTextureUnits();let Kt=ot.fog,ce=gt.isMeshStandardMaterial||gt.isMeshLambertMaterial||gt.isMeshPhongMaterial?ot.environment:null,Jt=H===null?P.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ze.workingColorSpace,Qt=gt.isMeshStandardMaterial||gt.isMeshLambertMaterial&&!gt.envMap||gt.isMeshPhongMaterial&&!gt.envMap,oe=W.get(gt.envMap||ce,Qt),_e=gt.vertexColors===!0&&!!yt.attributes.color&&yt.attributes.color.itemSize===4,Ie=!!yt.attributes.tangent&&(!!gt.normalMap||gt.anisotropy>0),pe=!!yt.morphAttributes.position,Pe=!!yt.morphAttributes.normal,nn=!!yt.morphAttributes.color,$e=On;gt.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&($e=P.toneMapping);let Xe=yt.morphAttributes.position||yt.morphAttributes.normal||yt.morphAttributes.color,Tn=Xe!==void 0?Xe.length:0,ue=Pt.get(gt),En=E.state.lights;if(rt===!0&&(mt===!0||O!==V)){let ct=O===V&&gt.id===X;Tt.setState(gt,O,ct)}let Ve=!1,ts=!1;gt.version===ue.__version?ue.needsLights&&ue.lightsStateVersion!==En.state.version||xt.isBatchedMesh&&ue.batching===!1||!xt.isBatchedMesh&&ue.batching===!0||xt.isBatchedMesh&&ue.batchingColor===!0&&xt._colorsTexture===null||xt.isBatchedMesh&&ue.batchingColor===!1&&xt._colorsTexture!==null||xt.isInstancedMesh&&ue.instancing===!1||!xt.isInstancedMesh&&ue.instancing===!0||xt.isSkinnedMesh&&ue.skinning===!1||!xt.isSkinnedMesh&&ue.skinning===!0||xt.isInstancedMesh&&ue.instancingColor===!0&&xt.instanceColor===null||xt.isInstancedMesh&&ue.instancingColor===!1&&xt.instanceColor!==null||xt.isInstancedMesh&&ue.instancingMorph===!0&&xt.morphTexture===null||xt.isInstancedMesh&&ue.instancingMorph===!1&&xt.morphTexture!==null||ue.envMap!==oe||gt.fog===!0&&ue.fog!==Kt||ue.numClippingPlanes!==void 0&&(ue.numClippingPlanes!==Tt.numPlanes||ue.numIntersection!==Tt.numIntersection)||ue.vertexAlphas!==_e||ue.vertexTangents!==Ie||ue.morphTargets!==pe||ue.morphNormals!==Pe||ue.morphColors!==nn||ue.morphTargetsCount!==Tn||ue.numLightProbeGrids!==il(E.state.lightProbeGridArray)?Ve=!0:(ue.outputColorSpace!==Jt||ue.toneMapping!==$e)&&(ts=!0):(Ve=!0,ue.__version=gt.version);let An=ue.currentProgram;(Ve===!0||ts===!0)&&(An=ts===!0?Oo(gt,ot,xt,Jt,$e):lr(gt,ot,xt),N&&gt.isNodeMaterial&&N.onUpdateProgram(gt,An,ue));let Vs=!1,es=!1,vs=!1,He=An.getUniforms(),K=ue.uniforms;if(Mt.useProgram(An.program)&&(Vs=!0,es=!0,vs=!0),gt.id!==X&&(X=gt.id,es=!0),Vs||V!==O){Mt.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),He.setValue(Q,"projectionMatrix",O.projectionMatrix),He.setValue(Q,"viewMatrix",O.matrixWorldInverse);let Y=He.map.cameraPosition;Y!==void 0&&Y.setValue(Q,pt.setFromMatrixPosition(O.matrixWorld)),Lt.logarithmicDepthBuffer&&He.setValue(Q,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(gt.isMeshPhongMaterial||gt.isMeshToonMaterial||gt.isMeshLambertMaterial||gt.isMeshBasicMaterial||gt.isMeshStandardMaterial||gt.isShaderMaterial)&&He.setValue(Q,"isOrthographic",O.isOrthographicCamera===!0),V!==O&&(V=O,es=!0,vs=!0)}if(ue.needsLights&&(En.state.sunShadowMap.length>0&&He.setValue(Q,"sunShadowMap",En.state.sunShadowMap,ee),En.state.directionalShadowMap.length>0&&He.setValue(Q,"directionalShadowMap",En.state.directionalShadowMap,ee),En.state.spotShadowMap.length>0&&He.setValue(Q,"spotShadowMap",En.state.spotShadowMap,ee),En.state.pointShadowMap.length>0&&He.setValue(Q,"pointShadowMap",En.state.pointShadowMap,ee)),xt.isSkinnedMesh){He.setOptional(Q,xt,"bindMatrix"),He.setOptional(Q,xt,"bindMatrixInverse");let ct=xt.skeleton;ct&&(ct.boneTexture===null&&ct.computeBoneTexture(),He.setValue(Q,"boneTexture",ct.boneTexture,ee))}xt.isBatchedMesh&&(He.setOptional(Q,xt,"batchingTexture"),He.setValue(Q,"batchingTexture",xt._matricesTexture,ee),He.setOptional(Q,xt,"batchingIdTexture"),He.setValue(Q,"batchingIdTexture",xt._indirectTexture,ee),He.setOptional(Q,xt,"batchingColorTexture"),xt._colorsTexture!==null&&He.setValue(Q,"batchingColorTexture",xt._colorsTexture,ee));let dt=yt.morphAttributes;if((dt.position!==void 0||dt.normal!==void 0||dt.color!==void 0)&&it.update(xt,yt,An),(es||ue.receiveShadow!==xt.receiveShadow)&&(ue.receiveShadow=xt.receiveShadow,He.setValue(Q,"receiveShadow",xt.receiveShadow)),(gt.isMeshStandardMaterial||gt.isMeshLambertMaterial||gt.isMeshPhongMaterial)&&gt.envMap===null&&ot.environment!==null&&(K.envMapIntensity.value=ot.environmentIntensity),K.dfgLUT!==void 0&&(K.dfgLUT.value=DM()),es){if(He.setValue(Q,"toneMappingExposure",P.toneMappingExposure),ue.needsLights&&Qi(K,vs),Kt&&gt.fog===!0&&Dt.refreshFogUniforms(K,Kt),Dt.refreshMaterialUniforms(K,gt,k,j,E.state.transmissionRenderTarget[O.id]),ue.needsLights&&ue.numLightProbeGrids>0){let ct=v,Y=0;for(let ft of E.state.lightProbeGridArray)ft.texture!==null&&(ct.textures[Y]=ft.texture,ct.min[Y]=ft.boundingBox.min,ct.max[Y]=ft.boundingBox.max,ct.resolution[Y]=ft.resolution,ct.intensity[Y]=ft.intensity,Y++);for(let ft in ct)ct[ft].length=Y;K.probesSH.value=ct.textures,K.probesMin.value=ct.min,K.probesMax.value=ct.max,K.probesResolution.value=ct.resolution,K.probesIntensity.value=ct.intensity}vo.upload(Q,zo(ue),K,ee)}if(gt.isShaderMaterial&&gt.uniformsNeedUpdate===!0&&(vo.upload(Q,zo(ue),K,ee),gt.uniformsNeedUpdate=!1),gt.isSpriteMaterial&&He.setValue(Q,"center",xt.center),He.setValue(Q,"modelViewMatrix",xt.modelViewMatrix),He.setValue(Q,"normalMatrix",xt.normalMatrix),He.setValue(Q,"modelMatrix",xt.matrixWorld),gt.uniformsGroups!==void 0){let ct=gt.uniformsGroups;for(let Y=0,ft=ct.length;Y<ft;Y++){let _t=ct[Y];jt.update(_t,An),jt.bind(_t,An)}}return An}function Qi(O,ot){O.ambientLightColor.needsUpdate=ot,O.sunLights.needsUpdate=ot,O.sunLightShadows.needsUpdate=ot,O.directionalLights.needsUpdate=ot,O.directionalLightShadows.needsUpdate=ot,O.pointLights.needsUpdate=ot,O.pointLightShadows.needsUpdate=ot,O.spotLights.needsUpdate=ot,O.spotLightShadows.needsUpdate=ot,O.rectAreaLights.needsUpdate=ot,O.hemisphereLights.needsUpdate=ot}function rl(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(O,ot,yt){let gt=Pt.get(O);gt.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,gt.__autoAllocateDepthBuffer===!1&&(gt.__useRenderToTexture=!1),Pt.get(O.texture).__webglTexture=ot,Pt.get(O.depthTexture).__webglTexture=gt.__autoAllocateDepthBuffer?void 0:yt,gt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,ot){let yt=Pt.get(O);yt.__webglFramebuffer=ot,yt.__useDefaultFramebuffer=ot===void 0},this.setRenderTarget=function(O,ot=0,yt=0){H=O,T=ot,L=yt;let gt=null,xt=!1,Kt=!1;if(O){let Jt=Pt.get(O);if(Jt.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(Q.FRAMEBUFFER,Jt.__webglFramebuffer),U.copy(O.viewport),R.copy(O.scissor),et=O.scissorTest,Mt.viewport(U),Mt.scissor(R),Mt.setScissorTest(et),X=-1;return}else if(Jt.__webglFramebuffer===void 0)ee.setupRenderTarget(O);else if(Jt.__hasExternalTextures)ee.rebindTextures(O,Pt.get(O.texture).__webglTexture,Pt.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let _e=O.depthTexture;if(Jt.__boundDepthTexture!==_e){if(_e!==null&&Pt.has(_e)&&(O.width!==_e.image.width||O.height!==_e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(O)}}let Qt=O.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Kt=!0);let oe=Pt.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(oe[ot])?gt=oe[ot][yt]:gt=oe[ot],xt=!0):O.samples>0&&ee.useMultisampledRTT(O)===!1?gt=Pt.get(O).__webglMultisampledFramebuffer:Array.isArray(oe)?gt=oe[yt]:gt=oe,U.copy(O.viewport),R.copy(O.scissor),et=O.scissorTest}else U.copy(J).multiplyScalar(k).round(),R.copy(nt).multiplyScalar(k).round(),et=q;if(yt!==0&&(gt=S),Mt.bindFramebuffer(Q.FRAMEBUFFER,gt)&&Mt.drawBuffers(O,gt),Mt.viewport(U),Mt.scissor(R),Mt.setScissorTest(et),xt){let Jt=Pt.get(O.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Jt.__webglTexture,yt)}else if(Kt){let Jt=ot;for(let Qt=0;Qt<O.textures.length;Qt++){let oe=Pt.get(O.textures[Qt]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+Qt,oe.__webglTexture,yt,Jt)}}else if(O!==null&&yt!==0){let Jt=Pt.get(O.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Jt.__webglTexture,yt)}X=-1};function Gs(O){let ot=Pt.get(O);return(ot.__readFormat!==O.format||ot.__readType!==O.type)&&(ot.__readFormat=O.format,ot.__readType=O.type,ot.__formatReadable=Lt.textureFormatReadable(O.format),ot.__typeReadable=Lt.textureTypeReadable(O.type)),ot}this.readRenderTargetPixels=function(O,ot,yt,gt,xt,Kt,ce,Jt=0){if(!(O&&O.isWebGLRenderTarget)){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qt=Pt.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&ce!==void 0&&(Qt=Qt[ce]),Array.isArray(Qt)&&(Qt=Qt[0]),Qt){let oe=Mt.getBoundFramebuffer(Q.READ_FRAMEBUFFER);Mt.bindFramebuffer(Q.READ_FRAMEBUFFER,Qt);try{let _e=O.textures[Jt],Ie=_e.format,pe=_e.type;O.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Jt);let Pe=Gs(_e);if(Pe.__formatReadable===!1){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ot>=0&&ot<=O.width-gt&&yt>=0&&yt<=O.height-xt&&Q.readPixels(ot,yt,gt,xt,Wt.convert(Ie),Wt.convert(pe),Kt)}finally{Mt.bindFramebuffer(Q.READ_FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(O,ot,yt,gt,xt,Kt,ce,Jt=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qt=Pt.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&ce!==void 0&&(Qt=Qt[ce]),Array.isArray(Qt)&&(Qt=Qt[0]),Qt)if(ot>=0&&ot<=O.width-gt&&yt>=0&&yt<=O.height-xt){let oe=Mt.getBoundFramebuffer(Q.READ_FRAMEBUFFER);Mt.bindFramebuffer(Q.READ_FRAMEBUFFER,Qt);let _e=O.textures[Jt],Ie=_e.format,pe=_e.type;O.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Jt);let Pe=Gs(_e);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nn=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,nn),Q.bufferData(Q.PIXEL_PACK_BUFFER,Kt.byteLength,Q.STREAM_READ),Q.readPixels(ot,yt,gt,xt,Wt.convert(Ie),Wt.convert(pe),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Mt.bindFramebuffer(Q.READ_FRAMEBUFFER,oe);let $e=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await zp(Q,$e,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,nn),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,Kt),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(nn),Q.deleteSync($e),Kt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,ot=null,yt=0){let gt=Math.pow(2,-yt),xt=Math.floor(O.image.width*gt),Kt=Math.floor(O.image.height*gt),ce=ot!==null?ot.x:0,Jt=ot!==null?ot.y:0;ee.setTexture2D(O,0),Mt.activeTexture(Q.TEXTURE0),Q.copyTexSubImage2D(Q.TEXTURE_2D,yt,0,0,ce,Jt,xt,Kt),Mt.unbindTexture()},this.copyTextureToTexture=function(O,ot,yt=null,gt=null,xt=0,Kt=0){let ce,Jt,Qt,oe,_e,Ie,pe,Pe,nn,$e=O.isCompressedTexture?O.mipmaps[Kt]:O.image;if(yt!==null)ce=yt.max.x-yt.min.x,Jt=yt.max.y-yt.min.y,Qt=yt.isBox3?yt.max.z-yt.min.z:1,oe=yt.min.x,_e=yt.min.y,Ie=yt.isBox3?yt.min.z:0;else{let He=Math.pow(2,-xt);ce=Math.floor(O.width*He),Jt=Math.floor(O.height*He),O.isDataArrayTexture?Qt=$e.depth:O.isData3DTexture?Qt=Math.floor($e.depth*He):Qt=1,oe=0,_e=0,Ie=0}gt!==null?(pe=gt.x,Pe=gt.y,nn=gt.z):(pe=0,Pe=0,nn=0);let Xe=Wt.convert(ot.format),Tn=Wt.convert(ot.type),ue;ot.isData3DTexture?(ee.setTexture3D(ot,0),ue=Q.TEXTURE_3D):ot.isDataArrayTexture||ot.isCompressedArrayTexture?(ee.setTexture2DArray(ot,0),ue=Q.TEXTURE_2D_ARRAY):(ee.setTexture2D(ot,0),ue=Q.TEXTURE_2D),Mt.activeTexture(Q.TEXTURE0),Mt.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,ot.flipY),Mt.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ot.premultiplyAlpha),Mt.pixelStorei(Q.UNPACK_ALIGNMENT,ot.unpackAlignment);let En=Mt.getParameter(Q.UNPACK_ROW_LENGTH),Ve=Mt.getParameter(Q.UNPACK_IMAGE_HEIGHT),ts=Mt.getParameter(Q.UNPACK_SKIP_PIXELS),An=Mt.getParameter(Q.UNPACK_SKIP_ROWS),Vs=Mt.getParameter(Q.UNPACK_SKIP_IMAGES);Mt.pixelStorei(Q.UNPACK_ROW_LENGTH,$e.width),Mt.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,$e.height),Mt.pixelStorei(Q.UNPACK_SKIP_PIXELS,oe),Mt.pixelStorei(Q.UNPACK_SKIP_ROWS,_e),Mt.pixelStorei(Q.UNPACK_SKIP_IMAGES,Ie);let es=O.isDataArrayTexture||O.isData3DTexture,vs=ot.isDataArrayTexture||ot.isData3DTexture;if(O.isDepthTexture){let He=Pt.get(O),K=Pt.get(ot),dt=Pt.get(He.__renderTarget),ct=Pt.get(K.__renderTarget);Mt.bindFramebuffer(Q.READ_FRAMEBUFFER,dt.__webglFramebuffer),Mt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let Y=0;Y<Qt;Y++)es&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Pt.get(O).__webglTexture,xt,Ie+Y),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Pt.get(ot).__webglTexture,Kt,nn+Y)),Q.blitFramebuffer(oe,_e,oe+ce,_e+Jt,pe,Pe,pe+ce,Pe+Jt,Q.DEPTH_BUFFER_BIT,Q.NEAREST);Mt.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(xt!==0||O.isRenderTargetTexture||Pt.has(O)){let He=Pt.get(O),K=Pt.get(ot);Mt.bindFramebuffer(Q.READ_FRAMEBUFFER,D),Mt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,M);for(let dt=0;dt<Qt;dt++)es?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,He.__webglTexture,xt,Ie+dt):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,He.__webglTexture,xt),vs?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,K.__webglTexture,Kt,nn+dt):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,K.__webglTexture,Kt),xt!==0?Q.blitFramebuffer(oe,_e,oe+ce,_e+Jt,pe,Pe,pe+ce,Pe+Jt,Q.COLOR_BUFFER_BIT,Q.NEAREST):vs?Q.copyTexSubImage3D(ue,Kt,pe,Pe,nn+dt,oe,_e,ce,Jt):Q.copyTexSubImage2D(ue,Kt,pe,Pe,oe,_e,ce,Jt);Mt.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else vs?O.isDataTexture||O.isData3DTexture?Q.texSubImage3D(ue,Kt,pe,Pe,nn,ce,Jt,Qt,Xe,Tn,$e.data):ot.isCompressedArrayTexture?Q.compressedTexSubImage3D(ue,Kt,pe,Pe,nn,$e.width,$e.height,Qt,Xe,$e.data):Q.texSubImage3D(ue,Kt,pe,Pe,nn,ce,Jt,Qt,Xe,Tn,$e):O.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,Kt,pe,Pe,ce,Jt,Xe,Tn,$e.data):O.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,Kt,pe,Pe,$e.width,$e.height,Xe,$e.data):Q.texSubImage2D(Q.TEXTURE_2D,Kt,pe,Pe,ce,Jt,Xe,Tn,$e);Mt.pixelStorei(Q.UNPACK_ROW_LENGTH,En),Mt.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Ve),Mt.pixelStorei(Q.UNPACK_SKIP_PIXELS,ts),Mt.pixelStorei(Q.UNPACK_SKIP_ROWS,An),Mt.pixelStorei(Q.UNPACK_SKIP_IMAGES,Vs),Kt===0&&ot.generateMipmaps===!0&&ot.mipmapsAutoUpdate===!0&&Q.generateMipmap(ue),Mt.unbindTexture()},this.initRenderTarget=function(O){Pt.get(O).__webglFramebuffer===void 0&&ee.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?ee.setTextureCube(O,0):O.isData3DTexture?ee.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?ee.setTexture2DArray(O,0):ee.setTexture2D(O,0),Mt.unbindTexture()},this.resetState=function(){T=0,L=0,H=null,Mt.reset(),$t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ze._getDrawingBufferColorSpace(t),e.unpackColorSpace=ze._getUnpackColorSpace()}}});function UM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function FM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function OM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Pm),this.state=Ke.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function zM(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Di.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ke.DOLLY;break;case Di.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ke.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ke.ROTATE}break;case Di.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ke.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ke.PAN}break;default:this.state=Ke.NONE}this.state!==Ke.NONE&&this.dispatchEvent(If)}function BM(n){switch(this.state){case Ke.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ke.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ke.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function kM(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ke.NONE||(n.preventDefault(),this.dispatchEvent(If),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Pm))}function HM(n){this.enabled!==!1&&this._handleKeyDown(n)}function GM(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Xi.ROTATE:if(this.enableRotate===!1){this.state=Ke.NONE;break}this._handleTouchStartRotate(n),this.state=Ke.TOUCH_ROTATE;break;case Xi.PAN:if(this.enablePan===!1){this.state=Ke.NONE;break}this._handleTouchStartPan(n),this.state=Ke.TOUCH_PAN;break;default:this.state=Ke.NONE}break;case 2:switch(this.touches.TWO){case Xi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ke.TOUCH_DOLLY_PAN;break;case Xi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ke.TOUCH_DOLLY_ROTATE;break;default:this.state=Ke.NONE}break;default:this.state=Ke.NONE}this.state!==Ke.NONE&&this.dispatchEvent(If)}function VM(n){switch(this._trackPointer(n),this.state){case Ke.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ke.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ke.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ke.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ke.NONE}}function WM(n){this.enabled!==!1&&n.preventDefault()}function qM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function XM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Rm,If,Pm,vh,Cm,NM,Nn,di,Ke,Pf,_h,Im=mn(()=>{Dn();Rm={type:"change"},If={type:"start"},Pm={type:"end"},vh=new Ts,Cm=new Hn,NM=Math.cos(70*hh.DEG2RAD),Nn=new tt,di=2*Math.PI,Ke={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Pf=1e-6,_h=class extends ya{constructor(t,e=null){super(t,e),this.state=Ke.NONE,this.target=new tt,this.cursor=new tt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Di.ROTATE,MIDDLE:Di.DOLLY,RIGHT:Di.PAN},this.touches={ONE:Xi.ROTATE,TWO:Xi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new tt,this._lastQuaternion=new We,this._lastTargetPosition=new tt,this._quat=new We().setFromUnitVectors(t.up,new tt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new uo,this._sphericalDelta=new uo,this._scale=1,this._panOffset=new tt,this._rotateStart=new kt,this._rotateEnd=new kt,this._rotateDelta=new kt,this._panStart=new kt,this._panEnd=new kt,this._panDelta=new kt,this._dollyStart=new kt,this._dollyEnd=new kt,this._dollyDelta=new kt,this._dollyDirection=new tt,this._mouse=new kt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=FM.bind(this),this._onPointerDown=UM.bind(this),this._onPointerUp=OM.bind(this),this._onContextMenu=WM.bind(this),this._onMouseWheel=kM.bind(this),this._onKeyDown=HM.bind(this),this._onTouchStart=GM.bind(this),this._onTouchMove=VM.bind(this),this._onMouseDown=zM.bind(this),this._onMouseMove=BM.bind(this),this._interceptControlDown=qM.bind(this),this._interceptControlUp=XM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ke.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Rm),this.update(),this.state=Ke.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Nn.copy(e).sub(this.target),Nn.applyQuaternion(this._quat),this._spherical.setFromVector3(Nn),this.autoRotate&&this.state===Ke.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=di:i>Math.PI&&(i-=di),s<-Math.PI?s+=di:s>Math.PI&&(s-=di),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Nn.setFromSpherical(this._spherical),Nn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Nn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Nn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new tt(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new tt(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Nn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(vh.origin.copy(this.object.position),vh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(vh.direction))<NM?this.object.lookAt(this.target):(Cm.setFromNormalAndCoplanarPoint(this.object.up,this.target),vh.intersectPlane(Cm,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Pf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Pf||this._lastTargetPosition.distanceToSquared(this.target)>Pf?(this.dispatchEvent(Rm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?di/60*this.autoRotateSpeed*t:di/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Nn.setFromMatrixColumn(e,0),Nn.multiplyScalar(-t),this._panOffset.add(Nn)}_panUp(t,e){this.screenSpacePanning===!0?Nn.setFromMatrixColumn(e,1):(Nn.setFromMatrixColumn(e,0),Nn.crossVectors(this.object.up,Nn)),Nn.multiplyScalar(t),this._panOffset.add(Nn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Nn.copy(s).sub(this.target);let r=Nn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(di*this._rotateDelta.x/e.clientHeight),this._rotateUp(di*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(di*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-di*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(di*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-di*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(di*this._rotateDelta.x/e.clientHeight),this._rotateUp(di*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new kt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}});var Lf,yh,bo,Df,Mh,Lm=mn(()=>{Dn();Im();Lf=new Hn,yh=new yr,bo=new kt,Df=new tt,Mh=class extends _h{constructor(t,e){super(t,e),this.screenSpacePanning=!1,this.mouseButtons={LEFT:Di.PAN,MIDDLE:Di.DOLLY,RIGHT:Di.ROTATE},this.touches={ONE:Xi.PAN,TWO:Xi.DOLLY_ROTATE},this._panWorldStart=new tt}_handleMouseDownPan(t){if(super._handleMouseDownPan(t),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;Lf.setFromNormalAndCoplanarPoint(this.object.up,this.target);let i=this.domElement.getBoundingClientRect();bo.x=(t.clientX-i.left)/i.width*2-1,bo.y=-((t.clientY-i.top)/i.height)*2+1,yh.setFromCamera(bo,this.object),yh.ray.intersectPlane(Lf,this._panWorldStart)}_handleMouseMovePan(t){if(this.screenSpacePanning===!0){super._handleMouseMovePan(t);return}let i=this.domElement.getBoundingClientRect();bo.x=(t.clientX-i.left)/i.width*2-1,bo.y=-((t.clientY-i.top)/i.height)*2+1,yh.setFromCamera(bo,this.object),yh.ray.intersectPlane(Lf,Df)&&(Df.sub(this._panWorldStart),this._panOffset.copy(Df).negate(),this.update())}}});function YM(){let t=new Uint8Array(262144),e=h=>h*h*(3-2*h),i=(h,f)=>{let u=new Float32Array(h*h);for(let p=0;p<u.length;p++)u[p]=Un(p%h,p/h|0,f);return(p,d)=>{p*=h/256,d*=h/256;let _=p|0,m=d|0,g=e(p-_),w=e(d-m),A=_%h,v=(_+1)%h,b=m%h*h,E=(m+1)%h*h;return(u[b+A]*(1-g)+u[b+v]*g)*(1-w)+(u[E+A]*(1-g)+u[E+v]*g)*w}},s=[[4,.5],[9,.27],[21,.15],[47,.08]].map(([h,f],u)=>[i(h,u),f]),r=[[32,.3],[64,.35],[128,.35]].map(([h,f],u)=>[i(h,u+9),f]),o=[[5,.6],[13,.4]].map(([h,f],u)=>[i(h,u+20),f]),a=(h,f,u)=>{let p=0;for(let[d,_]of h)p+=d(f,u)*_;return p},l=h=>Math.max(0,Math.min(255,h*255));for(let h=0;h<256;h++)for(let f=0;f<256;f++){let u=(h*256+f)*4;t[u]=l((a(s,f,h)-.5)*1.5+.5),t[u+1]=l((a(r,f,h)-.5)*1.5+.5),t[u+2]=l(Math.pow(1-Math.min(1,Math.abs(a(o,f,h)-.5)*9),6)),t[u+3]=Un(f,h,77)*255}let c=new cs(t,256,256);return c.wrapS=c.wrapT=ws,c.magFilter=Rn,c.minFilter=Qn,c.generateMipmaps=!0,c.anisotropy=4,c.needsUpdate=!0,c}function Nm(){return new Mn({side:Pn,depthWrite:!1,fog:!1,uniforms:{uNz:Ut.nz,top:Ut.top,bot:Ut.bot,sd:Ut.sunD,sc:Ut.sunC,ng:Ut.night,tm:{value:0},uSky:Ut.sky,uSk:Ut.sk,uSu:Ut.su,uOv:Ut.ov,uTime:Ut.time,uFl:Ut.flash,hd:{value:0}},vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform sampler2D uNz;uniform vec3 top,bot,sd,sc;uniform float ng,tm,uSk,uSu,hd,uOv,uTime,uFl;uniform sampler2D uSky;
vec3 cover(vec3 c,vec3 d){if(uOv<.01)return c;vec2 q=d.xz/(max(d.y,0.)+.20);float n=texture2D(uNz,q*.05+uTime*.0011).r*.55+texture2D(uNz,q*.16-uTime*.0017).r*.3+texture2D(uNz,q*.47+uTime*.002).g*.15;vec3 o=bot*mix(.50,1.16,smoothstep(.28,.72,n))*(.86+.25*clamp(d.y,0.,1.));o=mix(bot,o,smoothstep(.0,.16,d.y));return mix(c,o,uOv)+vec3(.55,.62,.8)*uFl*(.3+n)*uOv;}
void main(){vec3 d=normalize(p);
if(uSk>.5){float e=asin(clamp(d.y,-1.,1.))*57.2958;vec3 c=textureLod(uSky,vec2(atan(d.x,-d.z)*.159155+uSu,(max(e,-5.)+5.625)/95.625),0.).rgb;float hz=1.-smoothstep(-.5,9.,e);float sg=pow(max(0.,dot(normalize(d.xz+1e-5),normalize(sd.xz))),5.);
c=mix(vec3(dot(c,vec3(.3,.6,.1))),c,1.12)*vec3(1.06,1.16,1.17);c=mix(c,mix(bot,min(vec3(1.),bot*.55+sc*.5),sg*.55),hz*.85);c+=hd*pow(max(vec3(0.),c-.55),vec3(1.4))*14.;gl_FragColor=vec4(cover(c,d),1.);
#include <colorspace_fragment>
return;}
float h=clamp(d.y,0.,1.);vec3 c=mix(bot,top,pow(clamp(h*1.6,0.,1.),.55));float s=max(0.,dot(d,sd));
c+=sc*(pow(s,900.)*3.+pow(s,60.)*.16+pow(s,7.)*.10)*(1.-ng*.75);
vec2 q=d.xz/(h+.16);float n=texture2D(uNz,q*.055+tm*.0006).r*.62+texture2D(uNz,q*.19-tm*.0009).r*.28+texture2D(uNz,q*.6).g*.10;
float k=smoothstep(.54,.78,n)*smoothstep(.015,.22,h),lit=smoothstep(.85,.5,n)*.5+.5;
c=mix(c,mix(bot*.82,sc*.55+bot*.5,lit)*(1.-ng*.72),k*.78);
if(ng>.6){float t=texture2D(uNz,d.xz/(h+.4)*1.9).a;c+=vec3(.8)*smoothstep(.985,1.,t)*h*(1.-k);}
gl_FragColor=vec4(cover(c,d),1.);
#include <colorspace_fragment>
}`})}function Um(){let n=new Ze({color:16777215});return n.onBeforeCompile=t=>{ni(t),Is(t),Ua(t),t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`vec3 nb_=vec3(-9.);
#include <map_fragment>
{vec3 vWNr=normalize((vec4(vNormal,0.)*viewMatrix).xyz);vec2 p=vGW.xz;float d=length(vViewPosition),nr=1.-smoothstep(25.,170.,d);vec4 a=texture2D(uNz,p/83.),b=texture2D(uNz,p/11.3),c=texture2D(uNz,p.yx/1.9);
#ifdef KS_TX
if(uMap>.5){vec3 g=diffuseColor.rgb;float gr=smoothstep(.02,.24,(g.g-g.r)/max(g.g,.02)),soil=smoothstep(.0,.12,(g.r-g.b)/max(g.r,.02)),lm=dot(g,vec3(.3,.6,.1));
 float h=a.r*.5+b.r*.35+c.g*.15,pt=smoothstep(.44,.60,h+gr*.16);vec2 q=mat2(.8,.6,-.6,.8)*p;float mx=smoothstep(.4,.6,b.r);
 vec3 so=mix(tx(p/3.6,6.),tx(q/5.3,6.),mx)*vec3(.285,.25,.185),sp=mix(tx(p/3.1,7.),tx(q/4.3,7.),mx)*vec3(.205,.195,.105),lu=mix(tx(p/2.7,8.),tx(q/3.9,8.),mx)*vec3(.115,.150,.055);
 vec3 t=mix(mix(so,sp,smoothstep(.36,.52,h+gr*.2)),lu,pt*(.35+.65*gr));t=mix(t,t*.35+t*lm*2.6,.35);g=mix(g*(.75+.5*b.g),mix(t,g*tx(p/3.6,6.),clamp(1.-soil*1.6-gr*2.,0.,1.)),mix(.55,.96,nr));g*=.78+.44*a.r;
 vec3 gn=normalize(cross(dFdy(vGW),dFdx(vGW)));if(gn.y<0.)gn=-gn;float rk=smoothstep(.86,.70,gn.y+(b.r-.5)*.16);if(rk>.01){vec2 rp=vec2(p.x+p.y,vGW.y*1.3);vec3 rt=tx(rp/9.,10.)*.6+tx(rp/31.,9.)*.4;g=mix(g,vec3(.30,.255,.205)*rt*(.7+.6*a.r),rk);}
 vec2 nn=mix(tn(p/3.6,6.),tn(p/2.7,8.),pt)*nr*.9;vec3 gd=mix(td(p/3.6,6.),td(p/2.7,8.),pt);g*=mix(1.,.45+.75*gd.b,nr*.8);g=mix(vec3(dot(g,vec3(.35,.5,.15))),g,.66+.16*uWet)*vec3(.94,.95,.96)*(1.-uWet*(.42-.14*pt));nb_=normalize(vWNr+vec3(nn.x,0.,-nn.y));diffuseColor.rgb=g;}else
#endif
if(uMap>.5){vec3 g=diffuseColor.rgb;float gr=smoothstep(.02,.24,(g.g-g.r)/max(g.g,.02)),soil=smoothstep(.0,.12,(g.r-g.b)/max(g.r,.02));
 float pt=smoothstep(.40,.62,a.r*.55+b.r*.45);vec3 dry=vec3(.30,.245,.145),lush=vec3(.125,.185,.055);
 g=mix(g,mix(dry,lush,pt),soil*(.30+.22*gr));g*=.70+.60*mix(.5,b.g,.55)*1.0;g*=mix(1.,.55+.9*c.g,.35+.45*nr);
 float st=smoothstep(.93,.99,texture2D(uNz,p/3.1).a)*(1.-gr)*nr;g=mix(g,vec3(.42,.39,.33),st*.55);
 vec2 bl=p*vec2(5.,1.7)+b.r*3.;g*=mix(1.,.72+.56*texture2D(uNz,bl).g,nr*.55*max(gr,pt));diffuseColor.rgb=g;}
else diffuseColor.rgb*=mix(1.,(.72+.56*c.g)*(.86+.28*b.g),nr*.6);}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*headl(vGW);`)},n.customProgramCacheKey=()=>"ks-ground"+bh.on,n}function Fm(){let n=new Ze({color:16777215});return n.onBeforeCompile=t=>{ni(t),Is(t),Ua(t),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 rc;varying vec4 vRC;varying vec3 vRN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRC=rc;vRN=normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vRC;varying vec3 vRN;`).replace("#include <map_fragment>",`vec3 nb_=vec3(-9.);
#include <map_fragment>
#ifdef KS_TX
if(uMap>.5){vec3 c=vRC.rgb;vec4 a=texture2D(uNz,vGW.xz/7.);vec3 N=normalize(vRN);vec2 h=normalize(vRN.xz+1e-4),uv=vRC.a>.5?vec2(dot(vGW.xz,vec2(-h.y,h.x)),vGW.y/max(.12,length(N.xz)))/2.6:vGW.xz/3.4;float l=vRC.a>.5?5.:3.;vec3 t=tx(uv,l);vec2 n=tn(uv,l);
 c=vRC.a>.5?mix(t*vec3(.36,.165,.095),t*c*.8,.4):c*mix(vec3(1.),t,.8)*(.72+.55*a.r);c*=.80+.4*a.r;nb_=vRC.a>.5?normalize(N+vec3(-h.y,0.,h.x)*n.x*.8+normalize(vec3(-h.x*N.y,length(N.xz),-h.y*N.y))*n.y*.8):normalize(vec3(n.x*.5,1.,-n.y*.5));c*=mix(1.,.5+.6*td(uv,l).b,.8)*(1.-.34*uWet);diffuseColor.rgb=c;}else
#endif
if(uMap>.5){vec3 c=vRC.rgb;vec4 a=texture2D(uNz,vGW.xz/7.),b=texture2D(uNz,vGW.xz/1.7);
 if(vRC.a>.5){vec2 h=normalize(vRN.xz+1e-4);float u=dot(vGW.xz,vec2(-h.y,h.x))/.24,v=vGW.y/.115,fu=clamp(fwidth(u),0.,1.),fv=clamp(fwidth(v),0.,1.);
  float t=.62+.38*sin(fract(u)*3.1416);c*=mix(t,.86,fu);c*=mix(.72+.28*smoothstep(0.,.35,fract(v)),.92,fv);c*=mix(.82+.36*fract(sin(dot(floor(vec2(u,v)),vec2(12.99,78.23)))*43758.5),1.,max(fu,fv));c*=.82+.36*a.r;}
 else{c*=.70+.6*a.r;c*=.85+.3*b.g;}
 diffuseColor.rgb=c;}`)},n.customProgramCacheKey=()=>"ks-roof"+bh.on,n}function Om(){return Uf(Nf(512,256,n=>{for(let t=0;t<900;t++){let e=Un(t,1,1)*6.283,i=Math.pow(Un(t,2,1),.62)*112,s=128+Math.cos(e)*i,r=128+Math.sin(e)*i,o=60+Un(t,3,1)*42+t/900*38-18;n.save(),n.translate(s,r),n.rotate(Un(t,4,1)*6.28),n.fillStyle=`hsl(${74+Un(t,5,1)*22},${20+Un(t,6,1)*14}%,${o*.47}%)`,n.beginPath(),n.ellipse(0,0,8+Un(t,7,1)*4,3.4+Un(t,8,1)*1.8,0,0,7),n.fill(),n.restore()}n.strokeStyle="#8d9b62",n.lineWidth=6,n.beginPath(),n.moveTo(384,254),n.lineTo(384,8),n.stroke();for(let t=0;t<40;t++){let e=246-t*6,i=92*Math.sin(Math.min(1,(t+5)/24)*1.57)*(1-Math.max(0,t-24)/22);for(let s of[-1,1])n.strokeStyle=`hsl(${76+Un(t,s,3)*14},30%,${36+Un(t,s,4)*16}%)`,n.lineWidth=4.6,n.beginPath(),n.moveTo(384,e),n.quadraticCurveTo(384+s*i*.6,e-14,384+s*i,e+6),n.stroke()}}))}function Ff(n,t=.42){let e=new Ze({map:n,vertexColors:!0,side:ke,alphaTest:t});return e.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;")},e.customProgramCacheKey=()=>"ks-leaf",e}function zm(){return Uf(Nf(256,256,n=>{n.lineCap="round";for(let t=0;t<150;t++){let e=Un(t,1,9)-.5,i=(.35+Un(t,2,9)*.62)*245*(1-Math.abs(e)*.7),s=128+e*70,r=128+e*235+(Un(t,3,9)-.5)*40,o=34+Un(t,6,9)*34,a=n.createLinearGradient(0,256,0,256-i);a.addColorStop(0,`hsl(${46+Un(t,4,9)*22},26%,${o*.5}%)`),a.addColorStop(1,`hsl(${44+Un(t,4,9)*34},32%,${o+16}%)`),n.fillStyle=a;let l=2.2+Un(t,7,9)*2.2;n.beginPath(),n.moveTo(s-l,256),n.quadraticCurveTo(s+(r-s)*.25-l,256-i*.6,r,256-i),n.quadraticCurveTo(s+(r-s)*.25+l,256-i*.6,s+l,256),n.fill(),t%9===0&&(n.fillStyle="hsl(44,36%,66%)",n.beginPath(),n.ellipse(r,256-i+6,3,9,(r-s)/260,0,7),n.fill())}}))}function So(){return Uf(Nf(64,128,(n,t,e)=>{let i=n.createImageData(t,e);for(let s=0;s<e;s++)for(let r=0;r<t;r++){let o=Math.max(0,Math.abs(r/t-.5)*2-.45)/.55,a=Math.max(0,Math.abs(s/e-.5)*2-.6)/.4,l=Math.max(0,1-Math.hypot(o,a));i.data[(s*t+r)*4+3]=215*l*l*(3-2*l)}n.putImageData(i,0,0)}))}function Of(n,{half:t=0,trunk:e}={}){let i=[],s=[],r=[],o=[],a=new We,l=new tt,c=new tt(0,0,1),h=new tt;if(n.forEach(({at:u,dir:p,s:d,w:_=d,roll:m=0,tint:g=1,nrm:w},A)=>{a.setFromUnitVectors(c,h.copy(p).normalize());let v=(w||p).clone().normalize(),b=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>{let z=x*Math.cos(m)-y*Math.sin(m),P=x*Math.sin(m)+y*Math.cos(m);return l.set(z*_,P*d,0).applyQuaternion(a).add(u).toArray()}),E=[[0,0],[1,0],[1,1],[0,1]].map(([x,y])=>[t*.5+x*.5,y]);for(let x of[0,1,2,0,2,3])i.push(...b[x]),s.push(v.x,v.y,v.z),r.push(...E[x]),o.push(g,g,g*.95)}),e){let u=e.toNonIndexed(),p=u.attributes.position;for(let d=0;d<p.count;d++)i.push(p.getX(d),p.getY(d),p.getZ(d)),s.push(u.attributes.normal.getX(d),u.attributes.normal.getY(d),u.attributes.normal.getZ(d)),r.push(.25,.5),o.push(.62,.47,.36)}let f=new ye;return f.setAttribute("position",new ne(i,3)),f.setAttribute("normal",new ne(s,3)),f.setAttribute("uv",new ne(r,2)),f.setAttribute("color",new ne(o,3)),f}var Un,Ut,bh,Dm,ni,Fi,Ua,Is,Nf,Uf,Si=mn(()=>{Dn();Un=(n,t,e)=>{let i=Math.sin(n*127.1+t*311.7+e*74.7)*43758.5453;return i-Math.floor(i)};Ut={nz:{value:YM()},map:{value:0},top:{value:new ae},bot:{value:new ae},sunD:{value:new tt(0,1,0)},sunC:{value:new ae},night:{value:0},brake:{value:0},hp:{value:new Fe},hy:{value:-9999},tc:{value:null},tn:{value:null},fc:{value:null},fn:{value:null},td:{value:null},wet:{value:0},rain:{value:0},ov:{value:0},cs:{value:0},si:{value:3},ref:{value:null},refM:{value:new xe},refK:{value:0},sky:{value:null},sk:{value:0},su:{value:0},time:{value:0},flash:{value:0}},bh={on:!1},Dm=()=>{bh.on=!0};De.fog_fragment=`#ifdef USE_FOG
#ifdef KSFOG
{vec3 fd=normalize((vec4(-vViewPosition,0.)*viewMatrix).xyz);float ff=fogNear>5000.?smoothstep(fogNear,fogFar,vFogDepth):1.-exp(-pow(max(0.,vFogDepth-20.)/(fogFar*.42),1.15));float sg=pow(max(0.,dot(normalize(fd.xz+1e-5),normalize(uSunD.xz))),5.)*(1.-uNight*.8);gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(fogColor,min(vec3(1.),fogColor*.55+uSunC*.5),sg*.55),ff);}
#else
gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,smoothstep(fogNear,fogFar,vFogDepth));
#endif
#endif`;ni=n=>{n.uniforms.uNz=Ut.nz,n.uniforms.uMap=Ut.map,n.uniforms.uTop=Ut.top,n.uniforms.uBot=Ut.bot,n.uniforms.uSunD=Ut.sunD,n.uniforms.uSunC=Ut.sunC,n.uniforms.uNight=Ut.night,n.uniforms.uBrake=Ut.brake,n.uniforms.uHP=Ut.hp,n.uniforms.uHY=Ut.hy;for(let[t,e]of[["uTC",Ut.tc],["uTN",Ut.tn],["uFC",Ut.fc],["uFN",Ut.fn],["uTD",Ut.td],["uWet",Ut.wet],["uRain",Ut.rain],["uOv",Ut.ov],["uCs",Ut.cs],["uSI",Ut.si],["uRef",Ut.ref],["uRefM",Ut.refM],["uRefK",Ut.refK],["uSky",Ut.sky],["uSk",Ut.sk],["uSu",Ut.su],["uTime",Ut.time]])n.uniforms[t]=e;bh.on&&(n.fragmentShader=`#define KS_TX 1
`+n.fragmentShader)},Fi=`#define KSFOG 1
uniform sampler2D uNz,uSky,uFC,uFN,uRef;uniform highp sampler2DArray uTC,uTN,uTD;uniform float uWet,uRain,uOv,uCs,uSI,uRefK;uniform mat4 uRefM;uniform float uSk,uSu,uTime;uniform float uMap,uNight,uBrake;uniform vec3 uTop,uBot,uSunD,uSunC;uniform vec4 uHP;uniform float uHY;
vec3 headl(vec3 p){if(uNight<.2)return vec3(0.);vec2 q=p.xz-uHP.xy;float f=dot(q,uHP.zw)-1.8,s=abs(q.x*uHP.w-q.y*uHP.z);return vec3(1.,.90,.70)*(uNight*2.6*smoothstep(0.,5.,f)*exp(-f*.042)*(1.-smoothstep(.35,1.,s/(1.5+f*.36)))*(1.-smoothstep(.4,3.2,abs(p.y-uHY))));}
vec3 over(vec3 r);
vec3 skyc(vec3 r){vec3 c=mix(uBot,uTop,pow(clamp(r.y*1.5,0.,1.),.6));return r.y<0.?mix(uBot*.75,vec3(.10,.095,.08)*(1.-uNight*.9),clamp(-r.y*5.,0.,1.)):c;}
vec3 over(vec3 r){vec2 q=r.xz/(abs(r.y)+.22);float n=textureLod(uNz,q*.05+uTime*.0011,1.).r*.6+textureLod(uNz,q*.16-uTime*.0017,1.).r*.4;return uBot*mix(.55,1.18,smoothstep(.25,.75,n))*(.82+.3*clamp(r.y,0.,1.));}
// sky seen by a surface: the rougher it is, the softer the picture
vec3 skyq(vec3 r,float ro){vec3 c=skyc(r);if(uSk>.5){float e=asin(clamp(r.y,0.,1.))*57.2958;c=textureLod(uSky,vec2(atan(r.x,-r.z)*.159155+uSu,(e+5.625)/95.625),1.+ro*7.).rgb;}return uOv>.01?mix(c,over(r),uOv):c;}
vec3 skyr(vec3 r){return r.y<0.?skyc(r):skyq(r,.2);}
// mirrored city, drawn from under the road (see mirror.js)
vec3 refl(vec3 P,vec3 R,float ro){vec3 s=skyq(vec3(R.x,abs(R.y)+.01,R.z),ro);if(uRefK<.01)return s;vec4 q=uRefM*vec4(P+R*16.,1.);vec2 u=q.xy/q.w;vec2 e=smoothstep(vec2(0.),vec2(.05),u)*smoothstep(vec2(0.),vec2(.05),1.-u);return mix(s,textureLod(uRef,u,ro*5.5).rgb,q.w>0.?e.x*e.y*uRefK:0.);}
// GGX highlight of the sun. Roughness comes from the scanned material
float ggx(vec3 N,vec3 V,float ro,float f0){vec3 H=normalize(V+uSunD);float a=max(ro*ro,.02),a2=a*a,nh=max(dot(N,H),0.),nl=max(dot(N,uSunD),0.),nv=max(dot(N,V),.05),d=nh*nh*(a2-1.)+1.,k=a*.5,F=f0+(1.-f0)*pow(1.-max(dot(H,V),0.),5.);return min(30.,a2/(3.1416*d*d)*F*nl/((nl*(1.-k)+k)*(nv*(1.-k)+k)*4.));}
float shine(vec3 N,vec3 dd,float al){return clamp(dd.g*3.1416/(max(al,.004)*max(dot(N,uSunD),.07)*uSI),0.,1.);}
float cshd(vec3 p){return uCs<.01?1.:1.-uCs*.62*smoothstep(.50,.64,textureLod(uNz,(p.xz+uSunD.xz*p.y+vec2(uTime*5.,uTime*2.))/1150.,0.).r);}
vec2 ripple(vec2 p){vec2 s=vec2(0.);if(uRain<.02)return s;for(int i=0;i<3;i++){vec2 q=p*(2.3+float(i)*1.3)+float(i)*7.31,c=floor(q),f=fract(q)-.5;float h=fract(sin(dot(c,vec2(12.99,78.23)))*43758.5),t=fract(uTime*(1.1+h*.5)+h*7.),d=length(f)-t*.46;s+=f/(length(f)+.01)*sin(d*46.)*smoothstep(.085,0.,abs(d))*(1.-t)*step(h,.25+uRain*.7);}return s*uRain;}
#ifdef KS_TX
vec3 td(vec2 p,float l){return texture(uTD,vec3(p,l)).rgb;}
vec3 tx(vec2 p,float l){return texture(uTC,vec3(p,l)).rgb*3.333;}
vec2 tn(vec2 p,float l){return texture(uTN,vec3(p,l)).xy*2.-1.;}
#endif
`,Ua=n=>{n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
#ifdef KS_TX
if(nb_.x>-8.)normal=normalize((viewMatrix*vec4(nb_,0.)).xyz);
#endif`)},Is=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGW;`).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 g_=vec4(transformed,1.);
#ifdef USE_INSTANCING
g_=instanceMatrix*g_;
#endif
vGW=(modelMatrix*g_).xyz;}`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGW;
`+Fi).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse*=cshd(vGW);`)};Nf=(n,t,e)=>{let i=document.createElement("canvas");return i.width=n,i.height=t,e(i.getContext("2d"),n,t),i},Uf=n=>{let t=new jn(n);return t.colorSpace=Je,t.anisotropy=2,t}});function zf(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new ye;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let f=n[h],u=0,p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[d].length!==n[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let u=0;u<n.length;++u){let p=n[u].index;for(let d=0;d<p.count;++d)f.push(p.getX(d)+h);h+=n[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Bm(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let _=0;_<o[h].length;++_)p.push(o[h][_][u]);let d=Bm(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function Bm(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?ai:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Be(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,p=h.count;u<p;u++)for(let d=0;d<e;d++){let _=h.getComponent(u,d);a.setComponent(u+f,d,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var ZM,pw,km=mn(()=>{Dn();ZM=new Float64Array(1),pw=new Int32Array(ZM.buffer)});function Gm({Buf:n,C:t,ground:e,scene:i,wallM:s,geo:r,U:o}){let a=new n,l=t("#77736b"),c=t("#d9c79c"),h=t("#a9583f"),f=t("#efeee8"),u=t("#ded8ca"),p=t("#6b4a33"),d=t("#32383a"),_=t("#9aa3a5"),m=t("#c23b2c"),g=t("#2f62b5"),w=t("#d98a34"),A=t("#a9aca8"),v=t("#138a78"),b=4,E=(S,D,M,T,L)=>{let H=Math.hypot(D[0]-S[0],D[1]-S[1]);a.quad([S[0],M,S[1]],[D[0],M,D[1]],[D[0],T,D[1]],[S[0],T,S[1]],L,0,0,H,T-M,[b,1])},x=(S,D,M=9)=>{let T=e(S,D);a.box(S,T,D,.12,M,.12,0,_),a.box(S+.95,T+M-1.3,D,1.8,1.2,.05,0,f);for(let L of[.12,.92])a.box(S+.95,T+M-1.3+L,D,1.8,.16,.07,0,g);a.box(S+.95,T+M-.85,D,.35,.32,.08,.78,g)},y=(S,D,M,T,L,H)=>{let X=Math.hypot(D[0]-S[0],D[1]-S[1]),V=[(D[0]-S[0])/X,(D[1]-S[1])/X],U=[-V[1],V[0]],R=Math.max(e(...S),e(...D)),et=(Z,st,J=0)=>{let nt=Z?D:S,q=Z?J:-J;return[nt[0]+U[0]*st*(M/2+J)+V[0]*q,nt[1]+U[1]*st*(M/2+J)+V[1]*q]},B=[et(0,-1),et(1,-1),et(1,1),et(0,1)];for(let Z=0;Z<4;Z++)E(B[Z],B[(Z+1)%4],R-2,R+T,H);let G=.45,F=[S[0]-V[0]*G,R+T+L,S[1]-V[1]*G],j=[D[0]+V[0]*G,R+T+L,D[1]+V[1]*G],k=Z=>[Z[0],R+T-.12,Z[1]];a.quad(k(et(0,1,G)),k(et(1,1,G)),j,F,h,0,0,X,M/2,[6,0]),a.quad(k(et(1,-1,G)),k(et(0,-1,G)),F,j,h,0,0,X,M/2,[6,0]);for(let Z of[0,1]){let st=et(Z,-1),J=et(Z,1),nt=Z?D:S;a.tri([st[0],R+T,st[1]],[J[0],R+T,J[1]],[nt[0],R+T+L,nt[1]],H,[[0,0],[M,0],[M/2,L]],[b,1])}for(let Z=3;Z<X-2;Z+=4.2)for(let st of[-1,1]){let J=S[0]+V[0]*Z+U[0]*st*M/2,nt=S[1]+V[1]*Z+U[1]*st*M/2;a.box(J,R+1.3,nt,.9,1.5,.14,Math.atan2(V[1],V[0]),d),a.box(J,R+2.8,nt,1.2,.22,.2,Math.atan2(V[1],V[0]),c)}return R};y([68.5,-2485.5],[108,-2478.7],9.5,4,2,l),y([68.4,-2479.5],[66.4,-2466],6.6,4,1.7,l),y([104.6,-2474],[102.6,-2458.6],9.2,4,2,l),y([123.5,-2469],[131,-2467.6],6.6,3.6,1.5,l);{let S=e(127,-2482),D=[[122.9,-2490.7],[132.8,-2490.7],[132.8,-2473.2],[122.9,-2473.2]].reverse();for(let M=0;M<4;M++)E(D[M],D[(M+1)%4],S-2,S+7.8,l);a.box(127.85,S+7,-2482,9.4,.2,17,0,u),a.box(121.9,S+3.6,-2482,2,.18,15,0,p);for(let M=-2489;M<=-2475;M+=3.5)a.box(121,S,M,.16,6.4,.16,0,p);a.box(121,S+4.5,-2482,.08,.1,15,0,p),a.box(121.8,S+6.4,-2482,2.6,.16,15.6,0,h),a.box(127.8,S+7.8,-2489,.1,5,.1,0,_),a.box(128.8,S+11.4,-2489,1.8,1.2,.05,0,f),a.box(128.8,S+11.5,-2489,1.8,.16,.07,0,g),a.box(128.8,S+12.3,-2489,1.8,.16,.07,0,g)}{let S=e(-173,461),D=[[-179.2,466.3],[-167.2,466.3],[-167.2,455.3],[-179.2,455.3]];for(let T=0;T<4;T++)E(D[T],D[(T+1)%4],S-1.5,S+1.7,l),E(D[T],D[(T+1)%4],S+1.7,S+4.6,c);a.box(-173.2,S+4.6,460.8,12.7,.4,11.7,0,u);for(let[T,L,H]of[[-176.4,466.35,0],[-170,466.35,0],[-167.1,463,1.57],[-167.1,458.6,1.57],[-176.2,455.25,0],[-170.2,455.25,0]])a.box(T,S+1.2,L,1.25,2.4,.16,H,c),a.box(T,S+1.3,L,.85,2.1,.24,H,d);a.box(-173.2,S+.2,455.25,1.4,2.8,.22,0,g);for(let T of[-179,-175.1,-171.3,-167.4])a.box(T,S,452.3,.4,4.2,.4,0,f);a.box(-173.2,S+4.2,452.3,12.6,.35,.4,0,f);for(let T=-179;T<=-167;T+=1.5)a.box(T,S+4.3,453.8,.22,.25,3.4,0,f);let M=(T,L,H,X,V,U=8)=>{for(let R=0;R<U;R++){let et=R/U*6.2832,B=(R+1)/U*6.2832;a.quad([-181+Math.cos(B)*T,H,457+Math.sin(B)*T],[-181+Math.cos(et)*T,H,457+Math.sin(et)*T],[-181+Math.cos(et)*L,H+X,457+Math.sin(et)*L],[-181+Math.cos(B)*L,H+X,457+Math.sin(B)*L],V,0,0,1,X,[b,1])}};for(let T=0;T<9;T++)M(1.45-T*.03,1.42-T*.03,S-.5+T*.85,.85,T%2?c:l);M(1.2,1.95,S+7.15,.5,c),M(1.95,0,S+7.65,.02,u),M(.75,.7,S+7.65,2,l),M(.85,.1,S+9.65,.9,l)}{let[S,D]=r(35.57668,33.238),M=e(S,D),T=[],L=-.6;for(let[R,et,B]of[[5.4,5.4,.9],[4.6,4.6,.5],[3.7,3.4,1.5],[3,2.1,3.1],[2.3,2.3,.22]]){let G=new Li(et/1.4142,R/1.4142,B,4,1);G.rotateY(Math.PI/4),G.scale(1,1,.82),G.translate(0,L+B/2,0);let F=G.toNonIndexed();F.computeVertexNormals(),T.push(F),L+=B}let H=(R,et,B,G,F=1,j=1,k=1)=>{let Z=new fa(R,2);Z.scale(F,j,k),Z.translate(et,L+B,G),T.push(Z)};H(.72,0,.75,-.25,1,1.05,1.1),H(.62,0,1.45,.1,1,1.25,.95),H(.55,0,2.15,.22,1.05,1,1),H(.33,0,2.62,.42,.9,1.25,.9);for(let R of[-1,1])H(.24,R*.38,.75,.62,1,3,1),H(.36,R*.62,.4,.2,.8,1,1.5),H(.22,R*.4,.12,.85,1,.6,1.4),H(.13,R*.27,2.62,.16);for(let R of T)R.deleteAttribute("uv");let X=new de(zf(T),new Ze({color:15327954}));X.position.set(S,M,D),X.rotation.y=1.9,X.castShadow=X.receiveShadow=!0,i.add(X);let V=[];for(let[R,et]of[[2.6,6],[3.3,7],[4,6.5],[4.7,7.5],[5.4,6.5]]){let B=new qi(1.15,9,9).scale(1,4.4,1),G=S+Math.cos(R)*et,F=D+Math.sin(R)*et;B.translate(G,e(G,F)+4.9,F),V.push(B)}let U=new de(zf(V),new Ze({color:3954230}));U.castShadow=!0,i.add(U)}{let S=(D,M,T,L,H,X)=>{let V=e(D,M);for(let U=0;U<H;U++)for(let R=0;R<6;R++){let et=X(U,R);a.box(D+T*U*.85,V-1,M+(R-2.5)*L/6,.85,1.4+U*.45,L/6-(R===2||R===3?.1:.5),0,et)}a.box(D+T*H*.85,V,M,.12,2+H*.45,L,0,_)};S(-20.5,419.5,1,94,18,()=>A),S(-101.5,397,-1,54,13,(D,M)=>D>8?f:M===1||M===4?w:g);{let D=e(-114,397);a.box(-114.6,D,397,2.6,7.4,18,0,A),a.box(-114.6,D+7.2,397,3.4,2.8,20,0,f),a.box(-112.8,D+7.9,397,.1,1.3,18,0,d)}for(let[D,M]of[[-106,372],[-112,470],[-12,372],[-18,478]]){let T=e(D,M);for(let L=0;L<6;L++)a.box(D,T+L*5,M,.7,5,.7,0,L%2?m:f);a.box(D,T+28.5,M,4.6,2.4,.5,D<-50?-.7:.7,f)}for(let D of[361,474.5]){let T=e(-62,D);for(let L of[-3.66,3.66])a.box(-62+L,T,D,.14,2.44,.14,0,f);a.box(-62,T+2.44,D,7.4,.14,.14,0,f)}}{let D=e(-665,243);a.box(-665,D+4.6,243,9.5,.7,56,-.08,u);for(let M=-25;M<=25;M+=6.2)for(let T of[-2.6,2.6]){let L=-665+T+M*.08,H=243+M;a.box(L,e(L,H),H,.45,4.8,.45,0,u)}for(let M=0;M<6;M++){let T=-652+M*.3,L=222+M*7.6,H=e(T,L);a.box(T,H+.4,L,11.6,1,2.5,.22,v),a.box(T,H+1.4,L,11.5,1.2,2.46,.22,d),a.box(T,H+2.6,L,11.6,.4,2.5,.22,f);for(let X of[-3.8,3.6])a.box(T+X,H,L+X*.22,.95,.9,2.55,.22,t("#141617"))}}{let M=e(-817.5,581);a.box(-817.5,M-.6,581,2.4,1.1,14,0,t("#a8987c")),a.box(-817.5,M+.5,581,.4,2.7,9.5,0,f);for(let T=0;T<6;T++)a.box(-817.5+.23,M+.9,581-3.95+T*1.58,.06,2,1.2,0,t("#cfcabd"));for(let T of[0,1.7,3.4])x(-817.5+.4,570+T)}let z=t("#4d6156"),P=t("#b98f63"),C=t("#6f6b64");{let M=e(6,-2826);a.box(6,M-.4,-2826,2.6,.8,2.6,.3,u),a.box(6,M+.4,-2826,1.5,1.3,1.5,.3,z);let T=(L,H,X,V,U=0,R=0)=>{for(let et=0;et<9;et++){let B=et/9*6.2832,G=(et+1)/9*6.2832;a.quad([6+U+Math.cos(G)*L,M+X,-2826+R+Math.sin(G)*L],[6+U+Math.cos(B)*L,M+X,-2826+R+Math.sin(B)*L],[6+U+Math.cos(B)*H,M+V,-2826+R+Math.sin(B)*H],[6+U+Math.cos(G)*H,M+V,-2826+R+Math.sin(G)*H],z,0,0,1,1,[9,0])}};T(.62,.5,1.7,3.2),T(.5,.56,3.2,4.1),T(.56,.16,4.1,4.45),T(.16,.24,4.4,4.65),T(.24,.22,4.65,4.95),T(.3,.05,4.95,5.15),a.box(6+.1,M+3.2,-2826+.52,.75,1,.14,.3,z),a.box(6-.7,M+1.7,-2826+.2,.09,3.1,.09,0,z)}{for(let M=0;M<3;M++)for(let T=0;T<11;T++){let L=Math.PI+.35+T*.22,H=6.2+M*1.5,X=-10+Math.cos(L)*H,V=-2794+Math.sin(L)*H,U=e(X,V);a.box(X,U-1,V,1.35,1.45+M*.5,H*.235,-L,C),a.box(X,U+.45+M*.5,V,1.2,.1,H*.235,-L,u)}for(let[M,T,L]of[[3.4,1.5,1.5],[4.6,-.6,1]]){let H=e(-10+M,-2794+T);a.box(-10+M,H-.2,-2794+T,L,L*1.1,.7,1.2,P)}}{let S=t("#b3a48b"),D=(M,T,L,H,X,V,U=0)=>a.box(M,e(M,T)+U-.3,T,L,H,X,V,S);D(32,-2694,.55,3.4,.55,.2),D(34.4,-2693.2,.6,3.4,.6,.1),D(33.2,-2693.6,3.6,.55,1.3,-.3,3.3),D(31,-2694.6,2,.4,.6,-.3,1.6);for(let[M,T,L]of[[29.4,-2697,2],[27.8,-2699.4,1.8],[26.4,-2701.8,1.6]])D(M,T,.5,L,.5,M)}{let M=e(-66.5,-3066);a.box(-66.5+1.6,M-.5,-3066,.5,2.1,13,0,C),a.box(-66.5,M-.3,-3066,2.2,.5,8,0,u);for(let[T,L,H]of[[-2.4,2.2,1.2],[0,2.7,1.6],[2.2,2.2,1.2]])a.box(-66.5+.3,M+.2,-3066+T,.3,L,H,0,f);a.box(-66.5-.8,M-.1,-3062,.5,2,.6,.3,P)}let N=new de(a.geo(),s);N.castShadow=N.receiveShadow=!0,i.add(N)}function Vm({D:n,Buf:t,C:e,ground:i,chunks:s,chunkOf:r,cells:o,cellOf:a,wallM:l,U:c,hs:h,lift:f=()=>0,parkedGeo:u,parkedFar:p,parkedMat:d}){let _=o.map(()=>new t),m=["#cdbf9f","#b9ab8d","#d9d0bd","#8b867b"].map(e),g=["#5f7a3f","#6d8647"].map(e),w=e("#4b5753");n.wl.forEach(([G,F,j,k,Z],st)=>{G/=10,F/=10,j/=10,k/=10;let J=_[a(G,F).id],nt=i(G,F),q=i(j,k),$=Math.hypot(j-G,k-F),at=-(k-F)/$*.13,rt=(j-G)/$*.13,mt=Z===3?.75:Z===1?1:1.3,lt=m[(Z+(st>>5))%4],pt=(ht,At,Et,Ft,Q)=>{let Vt=[at*Et,rt*Et],Bt=[G+Vt[0],F+Vt[1]],Lt=[j+Vt[0],k+Vt[1]],Mt=[j-Vt[0],k-Vt[1]],ie=[G-Vt[0],F-Vt[1]];J.quad([Bt[0],nt+ht,Bt[1]],[Lt[0],q+ht,Lt[1]],[Lt[0],q+At,Lt[1]],[Bt[0],nt+At,Bt[1]],Ft,0,0,$,At-ht,Q),J.quad([Mt[0],q+ht,Mt[1]],[ie[0],nt+ht,ie[1]],[ie[0],nt+At,ie[1]],[Mt[0],q+At,Mt[1]],Ft,0,0,$,At-ht,Q),J.quad([Bt[0],nt+At,Bt[1]],[Lt[0],q+At,Lt[1]],[Mt[0],q+At,Mt[1]],[ie[0],nt+At,ie[1]],Ft,0,0,1,1,[9,0])};if(pt(-.4,mt,1,lt,[4,1]),Z===1&&pt(mt,mt+.85+h(st)*.4,3.2,g[st%2],[7,0]),Z===3){pt(mt+.9,mt+.97,.35,w,[9,0]);for(let ht=0;ht<5;ht++){let At=ht/5;J.box(G+(j-G)*At,nt+(q-nt)*At+mt,F+(k-F)*At,.05,.95,.05,0,w)}}}),o.forEach((G,F)=>{if(_[F].p.length){let j=new de(_[F].geo(),l);j.castShadow=j.receiveShadow=!0,G.group.add(j),G.near.push([j,1100])}});let A=new Ze({vertexColors:!0,side:ke}),v=["#f1f1ee","#e9e9e6","#c9ccce","#8c9196","#3f454a","#1f2326","#a9372c","#31557d","#b9ad97"].map(e),b=(G,F,j,k,Z,st,J=o,nt=a)=>{let q=J.map(()=>[]);for(let $ of typeof G=="string"?n[G]:G)q[nt($[0]/10,$[1]/10).id].push($);J.forEach(($,at)=>{if(!q[at].length)return;let rt=new yn(F,j,q[at].length);q[at].forEach((mt,lt)=>Z(rt,mt,lt)),rt.computeBoundingSphere(),rt.castShadow=st,$.group.add(rt),$.near.push([rt,k]),F===u&&p&&($.swap??=[]).push([rt,70,u,p]),(j===D||j===M)&&$.lit.push(rt)})},E=new xe,x=new We,y=new We,z=new tt(0,1,0),P=new tt,C=new tt(1,1,1),N=new tt,S=new tt,D=new gn({color:16767392,fog:!1}),M=new gn({color:16758889,transparent:!0,depthWrite:!1,blending:Rs,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-12,vertexColors:!0});b("cr",u,d,1e3,(G,[F,j,k,Z],st)=>{F/=10,j/=10,k/=100;let J=Math.cos(k)*.8,nt=-Math.sin(k)*.8,q=f(F+J,j+nt),$=f(F-J,j-nt),at=($-q)/1.6;S.set(i(F-1.5,j)-i(F+1.5,j)+3*at*J/.8,3,i(F,j-1.5)-i(F,j+1.5)+3*at*nt/.8).normalize(),x.setFromUnitVectors(z,S).multiply(y.setFromAxisAngle(z,k)),G.setMatrixAt(st,E.compose(P.set(F,i(F,j)+.16+(q+$)/2,j),x,(rt=>rt<.34?N.set(.96,1.03,.88):rt<.58?N.set(1.04,1.17,1.02):rt<.65?N.set(1.04,1.36,1.06):N.set(1,.97,1.03))(h(st*3.7+F)))),G.setColorAt(st,v[Z])},!0);{let G=new qn(2.7,5.3);G.rotateX(-Math.PI/2);let F=new gn({map:So(),transparent:!0,opacity:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-7,polygonOffsetUnits:-14});b("cr",G,F,260,(j,[k,Z,st],J)=>{k/=10,Z/=10,S.set(i(k-1.5,Z)-i(k+1.5,Z),3,i(k,Z-1.5)-i(k,Z+1.5)).normalize(),x.setFromUnitVectors(z,S).multiply(y.setFromAxisAngle(z,st/100)),j.setMatrixAt(J,E.compose(P.set(k,i(k,Z)+.19,Z),x,C))},!1)}let T=new t,L=e("#234f4b");T.box(0,0,0,.17,1.1,.17,0,L),T.box(0,1.1,0,.11,6.5,.11,.78,L),T.box(0,7.4,.9,.07,.07,1.9,0,L),T.box(0,7.32,1.7,.3,.12,.7,0,e("#cfd3cf"));let H=new hs(.32,.1,.7);H.translate(0,7.28,1.7);let X=new Wi(11,20);X.rotateX(-Math.PI/2),X.translate(0,.35,3.2);{let G=X.attributes.position.count,F=new Float32Array(G*3);F.set([.27,.27,.27],0),X.setAttribute("color",new Be(F,3))}let V=(G,[F,j,k],Z)=>{F/=10,j/=10,G.setMatrixAt(Z,E.compose(P.set(F,i(F,j),j),x.setFromAxisAngle(z,k/100),C))},U=(G,[F,j,k],Z)=>{F/=10,j/=10,S.set(i(F-5,j)-i(F+5,j),10,i(F,j-5)-i(F,j+5)).normalize(),x.setFromUnitVectors(z,S).multiply(y.setFromAxisAngle(z,k/100)),G.setMatrixAt(Z,E.compose(P.set(F,i(F,j),j),x,C))};b("lp",T.geo(),A,800,V,!0),b("lp",H,D,5200,V,!1,s,r),b("lp",X,M,4200,U,!1,s,r),et(),B();function R(G,F,j){let k=!1;for(let Z=0,st=G.length-2;Z<G.length;st=Z,Z+=2)G[Z+1]>j!=G[st+1]>j&&F<(G[st]-G[Z])*(j-G[Z+1])/(G[st+1]-G[Z+1])+G[Z]&&(k=!k);return k}function et(){let G=[],F=[];for(let[J,,nt]of n.a){if(J!=="cemetery")continue;let q=1e9,$=-1e9,at=1e9,rt=-1e9;for(let mt=0;mt<nt.length;mt+=2)q=Math.min(q,nt[mt]),$=Math.max($,nt[mt]),at=Math.min(at,nt[mt+1]),rt=Math.max(rt,nt[mt+1]);for(let mt=at+30;mt<rt;mt+=34)for(let lt=q+30;lt<$;lt+=21){let pt=G.length,ht=Math.round((mt-at)/34),At=Math.round((lt-q)/21);ht%9===4||At%14===7||h(lt*.7+mt)<.22||[[-25,0],[25,0],[0,-25],[0,25]].every(([Et,Ft])=>R(nt,lt+Et,mt+Ft))&&G.push([lt,mt,0,h(pt)*4|0])}for(let mt=0;mt<nt.length;mt+=2){let lt=(mt+2)%nt.length,pt=Math.hypot(nt[lt]-nt[mt],nt[lt+1]-nt[mt+1]);for(let ht=40;ht<pt;ht+=95)F.push([nt[mt]+(nt[lt]-nt[mt])*ht/pt,nt[mt+1]+(nt[lt+1]-nt[mt+1])*ht/pt,0,0])}}let j=new t,k=e("#ffffff");j.box(0,0,0,.85,.45,1.8,0,k),j.box(0,.4,-.8,.75,.85,.16,0,k);let Z=["#e6e1d6","#d6cfc0","#8d8b88","#f0ede6"].map(e);b(G,j.geo(),A,420,(J,[nt,q,,$],at)=>{V(J,[nt,q,0],at),J.setColorAt(at,Z[$])},!0);let st=new qi(1,6,6).toNonIndexed();st.scale(1,5,1),st.translate(0,4.8,0),st.setAttribute("color",new ne(new Float32Array(st.attributes.position.count*3).map((J,nt)=>[.045,.095,.035][nt%3]),3)),b(F,st,A,2200,V,!0)}function B(){let G=new t,F=e("#c8352f"),j=e("#2a62c4"),k=e("#e58a2c"),Z=e("#29406b"),st=(nt,q)=>{let $=[[nt-1.1,3.6,-1.1],[nt+1.1,3.6,-1.1],[nt+1.1,3.6,1.1],[nt-1.1,3.6,1.1]],at=[nt,4.9,0];for(let rt=0;rt<4;rt++)G.tri($[(rt+1)%4],$[rt],at,q,[[0,0],[1,0],[0,1]],[9,0])};for(let nt of[-1.5,1.5]){for(let q of[-.85,.85])for(let $ of[-.85,.85])G.box(nt+q,0,$,.12,3.7,.12,0,Z);G.box(nt,1.5,0,1.8,.12,1.8,0,k);for(let q of[-.85,.85])G.box(nt,1.6,q,1.7,.75,.06,0,nt<0?k:F)}st(-1.5,k),st(1.5,F),G.box(0,1.5,0,1.4,.1,.9,0,Z);for(let nt=0;nt<7;nt++)G.box(-2.6-nt*.42,1.35-nt*.2,0,.5,.12,.75,0,F),G.box(1.5,1.35-nt*.2,1.15+nt*.42,.8,.3,.5,0,j);for(let nt of[-3.2,-5.6])G.box(4.6,0,nt,.12,2.4,.12,0,Z);G.box(4.6,2.3,-4.4,.12,.12,2.6,0,Z);for(let nt of[-3.9,-4.9]){G.box(4.6,.5,nt,.5,.08,.3,0,F);for(let q of[-.13,.13])G.box(4.6,.55,nt+q,.03,1.8,.03,0,Z)}let J=[];for(let[nt,,q]of n.a)if(nt==="playground"){let $=0,at=0;for(let rt=0;rt<q.length;rt+=2)$+=q[rt],at+=q[rt+1];$*=2/q.length,at*=2/q.length,J.push([$,at,h($)*628,0])}b(J,G.geo(),A,1e3,V,!0)}}function qm({D:n,Buf:t,C:e,ground:i,hs:s,wood:r,tiles:o,cellOf:a,wallM:l,clear:c}){let h=[],f=[];h.lamps=[];let u=new Map,p=(y,z)=>{let P=a(y,z);return u.has(P)||u.set(P,new t),u.get(P)},d=e("#a9b0b2"),_=e("#1f4b49"),m=e("#7d1c22"),g=e("#e9e7e0"),w=e("#a3a39e"),A=e("#54483a"),v=e("#dfe5e2"),b=e("#b5afa3");for(let y of n.r)if(y[0]==="trunk"&&y[2]){let z=y[7];for(let P=2;P<z.length;P+=2){let C=[z[P-2]/10,z[P-1]/10],N=[z[P]/10,z[P+1]/10],S=Math.hypot(N[0]-C[0],N[1]-C[1]);S>.5&&f.push({a:C,d:[(N[0]-C[0])/S,(N[1]-C[1])/S],L:S,w:y[1],town:!!y[5]})}}let E=0,x=0;for(let y of f){let P=Math.atan2(y.d[1],y.d[0]),C=[y.d[1],-y.d[0]];for(let N=2.5/2;N<y.L;N+=2.5,E++){let S=y.a[0]+y.d[0]*N,D=y.a[1]+y.d[1]*N;if(y.d[1]<0){let M=99;for(let T of f){if(T.d[0]*y.d[0]+T.d[1]*y.d[1]>-.8)continue;let L=S-T.a[0],H=D-T.a[1],X=L*T.d[0]+H*T.d[1];if(X<0||X>T.L)continue;let V=-(L-T.d[0]*X),U=-(H-T.d[1]*X),R=V*C[0]+U*C[1];R>0&&R<30&&(M=Math.min(M,R-y.w/2-T.w/2))}if(M>1&&M<16){let T=y.w/2+M/2,L=S+C[0]*T,H=D+C[1]*T;if(c(L,H,-1.5)&&c(L+y.d[0]*3,H+y.d[1]*3,-1.5)&&c(L-y.d[0]*3,H-y.d[1]*3,-1.5)){let X=p(L,H),V=i(L,H),U=Math.max(.35,M/2-.25);x++;for(let R of[-1,1])h.push([L+C[0]*U*R-y.d[0]*2.5/2,H+C[1]*U*R-y.d[1]*2.5/2,L+C[0]*U*R+y.d[0]*2.5/2,H+C[1]*U*R+y.d[1]*2.5/2]);M<5.5&&X.box(L,V-.3,H,2.5+.3,.46,U*2-.3,P,A);for(let R of[-1,1])X.box(L+C[0]*U*R,V-.3,H+C[1]*U*R,2.5+.02,.5,.2,P,x%2?g:w);if(y.town){let R=U-.3>.3?U-.35:0,et=L-C[0]*R,B=H-C[1]*R,G=V+.15;X.box(et,G+1,B,2.5,.045,.045,P,d),X.box(et,G+.14,B,2.5,.035,.035,P,d);for(let F of[-.5,.5])X.box(et+y.d[0]*2.5*F*.98,G,B+y.d[1]*2.5*F*.98,.05,1.08,.05,P,d);for(let F=1;F<9;F++)X.box(et+y.d[0]*2.5*(F/9-.5),G+.14,B+y.d[1]*2.5*(F/9-.5),.014,.86,.014,P,d)}for(let R=0;R<(M>3?5:3);R++){let et=(s(E*3+R)-.5)*(U*1.3);r.push([L+C[0]*et+(s(E+R)-.5)*1.6*y.d[0],H+C[1]*et+(s(E+R)-.5)*1.6*y.d[1],.3+s(E*7+R)*.26,5])}if(x%9===4&&r.push([L,H,.34,6]),M>5&&x%14===9&&r.push([L,H,.8+s(E)*.2,s(E)<.6?8:7]),x%13===0){X.box(L,V,H,.26,1,.26,P,_),X.box(L,V+1,H,.15,7.8,.15,P,_);for(let R of[-1,1]){let et=[L,V+8.2,H];for(let B=1;B<=7;B++){let G=B/7,F=1.75*R*(1-Math.cos(G*1.57)),j=[L+C[0]*F,V+8.2+1.05*Math.sin(G*1.57),H+C[1]*F];Wm(X,et,j,.035,_),et=j}h.lamps.push([L+C[0]*2.1*R,V+9.1,H+C[1]*2.1*R]),X.box(L+C[0]*2.1*R,V+9.2,H+C[1]*2.1*R,.26,.12,.85,P,_),X.box(L+C[0]*2.1*R,V+9.17,H+C[1]*2.1*R,.2,.04,.7,P,v)}}}}}if(y.town&&D>-760&&D<700){let M=y.w/2+1.98,T=S-C[0]*M,L=D-C[1]*M;if(c(T,L,-1.62)&&c(T+y.d[0]*7,L+y.d[1]*7,-1.62)&&c(T-y.d[0]*7,L-y.d[1]*7,-1.62)&&s(Math.floor(E/9)*1.7)<.72){h.push([T-y.d[0]*2.5/2,L-y.d[1]*2.5/2,T+y.d[0]*2.5/2,L+y.d[1]*2.5/2]);let H=p(T,L),X=i(T,L);for(let V of[.18,.92,1.06])H.box(T,X+V,L,2.5,.05,.05,P,m);for(let V=0;V<10;V++)H.box(T+y.d[0]*2.5*(V/10-.45),X+(V?.18:0),L+y.d[1]*2.5*(V/10-.45),V?.022:.08,V?.76:1.15,V?.022:.08,P,m)}}}}for(let[y,z]of u){let P=new de(z.geo(),l);P.castShadow=P.receiveShadow=!0,y.group.add(P),y.near.push([P,700])}return h}function Xm({D:n,Buf:t,C:e,ground:i,scene:s,wallM:r,wood:o,hit:a,clear:l}){let c=new t,h=p=>{let d=Math.sin(p*12.9898)*43758.5;return d-Math.floor(d)};{let p=i(-815,533),d=e("#efc39d"),_=e("#f3e2bf"),m=e("#a9b4c0"),g=e("#e8e8e4"),w=e("#30353a"),A=e("#c98d33"),v=e("#a9b1b5"),b=-815.8,E=518,x=549;c.box((b-6+b)/2-.1,p+3.4,(E+x)/2,6.6,.5,x-E+.8,0,d);let y=M=>p+9.6-(M-E)/(x-E)*2.1;c.quad([b,p+4.6,x],[b,p+4.6,E],[b,y(E),E],[b,y(x),x],d,0,0,1,1,[9,0]);for(let M of[E,x])c.quad([b,p+3,M],[b-11,p+3,M],[b-11,y(M),M],[b,y(M),M],d,0,0,1,1,[9,0]);c.quad([b,y(E),E],[b,y(x),x],[b-11,y(x),x],[b-11,y(E),E],e("#b9b4a8"),0,0,1,1,[9,0]);for(let M=1;M<7;M++)c.box(b+.01,p+4.6+M*.66,(E+x)/2,.02,.015,x-E-.1,0,e("#c99b78"));c.quad([b+.02,p+3.4,x-5],[b+.02,p+3.4,E+9],[b+.02,p+4.62,E+9],[b+.02,p+4.62,x-5],_,0,.28,5,.62,[2.16,4]);let z=b+3.4,P=513,C=552;c.quad([z,p-1,C],[z,p-1,P],[z,p,P],[z,p,C],_,0,0,1,1,[9,0]),c.quad([z,p,C],[z,p,P],[z,p+3.05,P],[z,p+3.05,C],_,0,0,1,1,[9,0]);for(let[M,T]of[[549,1.9],[546.4,1.9],[543.8,1.9],[539.5,1.7],[530,1.5],[526.5,1.3],[523.5,1.5],[520,1.5],[516.5,1.5]]){c.box(z+.02,p+1.2,M,.06,1.1,T,0,g),c.box(z+.04,p+1.27,M,.06,.96,T-.14,0,w);for(let L=1;L<T/.16;L++)c.box(z+.1,p+1.2,M-T/2+L*.16,.025,1.1,.025,0,g)}c.box(z+.03,p+.02,534,.06,2.15,1,0,g),c.box(z+.07,p+1.05,534.38,.05,.05,.14,0,w);for(let M of[P,C])c.quad([z,p-1,M],[z-5,p-1,M],[z-5,p+3.1,M],[z,p+3.1,M],_,0,0,1,1,[9,0]);c.box(z-2.4,p+3.05,(P+C)/2,5.4,.28,C-P+.7,0,m),c.box(z-1.2,p+3.33,(P+C)/2,.5,.75,C-P+.5,0,d);for(let M of[515.5,523,528,539,545.5,550])c.box(z+.3,p+2.25,M,.4,.62,.95,0,g),c.box(z+.51,p+2.31,M+.1,.02,.5,.5,0,w);let N=["#7d2f3a","#a8623a","#b98a35","#8c4638","#96572f","#6f2b3f"].map(e),S=["#8fc0bf","#e8dcc0","#d9b04a"].map(e);[[5,1],[3,6],[1,9],[0,11],[1,10],[3,7],[7,2]].forEach(([M,T],L)=>{for(let H=0;H<T;H++){let X=L*17+H,V=E+4.2+(M+H)*1.05,U=p+8.45-L*.52-(M+H)*.07,R=S[h(X+9)*3|0];c.box(b+.05,U,V,.1,.51,1.03,0,N[h(X)*6|0]);let et=h(X+3);if(et<.34){c.box(b+.12,U+.2,V,.05,.15,.5,0,R),c.box(b+.12,U+.3,V+.26,.05,.14,.14,0,R);for(let B of[-.18,.16])c.box(b+.12,U+.06,V+B,.05,.16,.06,0,R)}else if(et<.6){c.box(b+.12,U+.05,V,.05,.38,.05,0,R);for(let B of[.16,.3])c.box(b+.12,U+B,V,.05,.07,.4-B*.5,0,R)}else et<.78&&(c.box(b+.12,U+.12,V,.05,.1,.62,0,R),c.box(b+.12,U+.2,V,.05,.22,.2,0,R))}});for(let M=0;M<8;M++){let T=M/8*6.283,L=[x-4,p+6.55];c.quad([b+.1,L[1]+Math.sin(T-.2)*.3,L[0]+Math.cos(T-.2)*.3],[b+.1,L[1]+Math.sin(T+.2)*.3,L[0]+Math.cos(T+.2)*.3],[b+.12,L[1]+Math.sin(T+.05)*.85,L[0]+Math.cos(T+.05)*.85],[b+.12,L[1]+Math.sin(T-.05)*.85,L[0]+Math.cos(T-.05)*.85],A,0,0,1,1,[9,0])}c.box(b+.1,p+6.25,x-4,.14,.6,.6,0,A);for(let M=E+5;M<x;M+=3.4){let T=y(M);c.quad([b-1,T+.1,M+1.3],[b-8,T+.1,M+1.3],[b-8,T+1.05,M-.5],[b-1,T+1.05,M-.5],e("#1c2a3c"),0,0,1,1,[9,0])}for(let M of[524,544]){let T=z+1.9,L=i(T,M);c.box(T,L,M,.16,3.2,.16,0,v);for(let H of[-1,1]){{let X=[T,L+3.1,M];for(let V=1;V<=6;V++){let U=V/6,R=[T,L+3.1+2.8*U,M+H*1.2*U*U];Wm(c,X,R,.055,v),X=R}}c.box(T,L+5.85,M+H*1.35,.22,.09,.8,0,w)}}}for(let p=0,d=0;p<60&&d<9;p++){let _=p*2.4,m=2.5*Math.sqrt(p),g=-431+Math.sin(_)*m,w=-807+Math.cos(_)*m;l(g,w,1.2)&&!a(g,w)&&!o.some(A=>Math.hypot(A[0]-g,A[1]-w)<5)&&(o.push([g,w,.85+h(p)*.3,7]),d++)}let f=n.b.find(p=>p[6]===8923973);if(f){let p=f[4],d=[],_=e("#ead6a4"),m=e("#2f62a8"),g=e("#2a2e31"),w=e("#efeee8"),A=e("#b4402f");for(let N=0;N<p.length;N+=2)d.push([p[N]/10,p[N+1]/10]);let v=d.reduce((N,S)=>N+S[0],0)/d.length,b=d.reduce((N,S)=>N+S[1],0)/d.length,E=i(v,b),x=f[1],y=(N,S,D,M,T,L)=>{let H=Math.cos(L),X=Math.sin(L),V=(R,et)=>[N+R*H*D/2-et*X*M/2,S+R*X*D/2+et*H*M/2],U=[V(-1,1),V(1,1),V(1,-1),V(-1,-1)];for(let R=0;R<4;R++){let et=U[R],B=U[(R+1)%4],G=R%2?M:D;c.quad([et[0],E-2,et[1]],[B[0],E-2,B[1]],[B[0],E+T,B[1]],[et[0],E+T,et[1]],_,0,0,G,T+2,[4,3])}c.quad(...U.map(R=>[R[0],E+T,R[1]]),e("#b9b4a8"),0,0,1,1,[9,0])},z=Math.atan2(d[1][1]-d[0][1],d[1][0]-d[0][0]),P=[...d].sort((N,S)=>Math.hypot(S[0]-v,S[1]-b)-Math.hypot(N[0]-v,N[1]-b)),C=[];for(let N of P)C.length<2&&C.every(S=>Math.hypot(N[0]-S[0],N[1]-S[1])>40)&&C.push(N);C.forEach((N,S)=>{let D=N[0]+(v-N[0])*.12,M=N[1]+(b-N[1])*.12;y(D,M,8.5,8.5,x+5.2,z),y(D+2,M+1,4.8,4.8,x+8,z+.5);for(let T=0;T<3;T++)c.box(D,E+x+5.2+T*4,M,.35,4,.35,0,T%2?w:A);c.box(D,E+x+14,M,2.6,.1,.1,S,A)});for(let N=0;N<d.length;N++){let S=d[N],D=d[(N+1)%d.length],M=Math.hypot(D[0]-S[0],D[1]-S[1]),T=Math.atan2(D[1]-S[1],D[0]-S[0]);if(M<6)continue;for(let V=2.4;V<M-1;V+=2.6){let U=S[0]+(D[0]-S[0])*V/M,R=S[1]+(D[1]-S[1])*V/M;for(let et of[x*.62,x*.2])if(h(V+N+et)<.85){c.box(U,E+et,R,.5,1.35,.1,T,g);for(let B of[-.14,.14])c.box(U+Math.cos(T)*B,E+et,R+Math.sin(T)*B,.04,1.35,.22,T,h(V)<.5?m:w)}}let L=Math.sign((D[0]-S[0])*(b-S[1])-(D[1]-S[1])*(v-S[0])),H=(D[1]-S[1])/M*L,X=-(D[0]-S[0])/M*L;if(H>.5)for(let[V,U,R,et]of[[.25,4,8,.62],[.45,4.5,8,.55],[.62,7,6,1.35],[.67,9,6,1.5],[.72,6.5,6,1.3],[.7,11,6,1.45],[.35,3,5,.8],[.4,2.6,5,.6],[.55,3,5,.75]]){let B=S[0]+(D[0]-S[0])*V+H*U,G=S[1]+(D[1]-S[1])*V+X*U;a(B,G)||o.push([B,G,et,R])}}}let u=new de(c.geo(),r);u.castShadow=u.receiveShadow=!0,s.add(u)}var Hm,Wm,Ym=mn(()=>{Dn();Si();km();Hm=[[86,-2472],[127,-2482],[127,-2469],[-173,461],[-109.5,396.8],[-11.6,419.6],[-112,434.5]];Wm=(n,t,e,i,s)=>{let r=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],o=Math.hypot(...r)||1,a=Math.abs(r[1]/o)>.9?[1,0,0]:[0,1,0],l=(d,_)=>[d[1]*_[2]-d[2]*_[1],d[2]*_[0]-d[0]*_[2],d[0]*_[1]-d[1]*_[0]],c=d=>{let _=Math.hypot(...d);return d.map(m=>m/_*i)},h=c(l(r,a)),f=c(l(r,h)),u=(d,_,m)=>[0,1,2].map(g=>d[g]+h[g]*_+f[g]*m),p=[[1,1],[-1,1],[-1,-1],[1,-1]];for(let d=0;d<4;d++){let[_,m]=[p[d],p[(d+1)%4]];n.quad(u(t,..._),u(t,...m),u(e,...m),u(e,..._),s,0,0,1,1,[9,0])}}});function Km({Buf:n,C:t,ground:e,scene:i,wallM:s,wood:r,hit:o,clear:a,D:l}){let c=new n,h=new n,f=Object.fromEntries(Object.entries({white:"#efeee8",stone:"#e9e4d6",pink:"#dcc6b2",jer:"#dcc597",grey:"#9aa0a2",dark:"#20282b",steel:"#8f979a",lintel:"#6d7370",green:"#1d6b4c",red:"#8a1816",roof:"#b9b4a8",tile:"#633629",blue:"#2f6fae",conc:"#c9c3b6",black:"#17191b",teal:"#1f4b49"}).map(([U,R])=>[U,t(R)])),u=[9,0],p=U=>l.b.find(R=>R[6]===U),d=U=>{let R=p(U)[4],et=[];for(let B=0;B<R.length;B+=2)et.push([R[B]/10,R[B+1]/10]);return m(et)},_=U=>U.reduce((R,et,B)=>{let G=U[(B+1)%U.length];return R+et[0]*G[1]-G[0]*et[1]},0)/2;function m(U){return _(U)>0?[...U].reverse():U}let g=(U,R)=>{let et=Math.hypot(R[0]-U[0],R[1]-U[1]),B=[(R[0]-U[0])/et,(R[1]-U[1])/et],G=[-B[1],B[0]];return{a:U,b:R,L:et,r:B,n:G,at:(F,j=0)=>[U[0]+B[0]*F+G[0]*j,U[1]+B[1]*F+G[1]*j]}},w=U=>{let R=1e9,et=-1e9;for(let[B,G]of U){let F=e(B,G);R=Math.min(R,F),et=Math.max(et,F)}return[R,et]},A=(U,R,et,B,G,F,j,k=u,Z=[0,0,1,1],st=c)=>{let J=U.at(R,F),nt=U.at(et,F);st.quad([J[0],B,J[1]],[nt[0],B,nt[1]],[nt[0],G,nt[1]],[J[0],G,J[1]],j,...Z,k)},v=(U,R,et,B,G,F,j,k,Z=u)=>{let st=U.at(R,j+F/2);c.box(st[0],et,st[1],B,G,F,Math.atan2(U.r[1],U.r[0]),k,Z)},b=(U,R,et,B,G,F=1,j=1,k=.05)=>A(U,R,et,B,G,k,f.dark,KM,[0,0,F,j]),E=(U,R,et,B,G)=>A(U,R-B/2,R+B/2,et,et+G,.05,f.white,[5.05,3.4],[0,1.26,.999,1.665]),x=(U,R,et,B=u)=>{for(let G of us.triangulateShape(U.map(F=>new kt(...F)),[])){let[F,j,k]=G.map(st=>[U[st][0],typeof R=="function"?R(...U[st]):R,U[st][1]]),Z=(j[2]-F[2])*(k[0]-F[0])-(j[0]-F[0])*(k[2]-F[2])>0;c.tri(F,Z?j:k,Z?k:j,et,[[0,0],[1,0],[0,1]],B)}},y=(U,R,et,B,G=Zi,F=!0)=>{for(let j=0;j<U.length;j++){let k=g(U[j],U[(j+1)%U.length]);if(k.L<.05)continue;let Z=typeof et=="function"?et(...k.a):et,st=typeof et=="function"?et(...k.b):et;c.quad([k.a[0],R,k.a[1]],[k.b[0],R,k.b[1]],[k.b[0],st,k.b[1]],[k.a[0],Z,k.a[1]],B,0,0,1,1,G)}F&&x(U,typeof et=="function"?et:et-.5,f.roof)},z=(U,R,et,B,G,F=10)=>{let j=new tt(R[0]-U[0],R[1]-U[1],R[2]-U[2]).normalize(),k=new tt(0,Math.abs(j.y)>.9?0:1,Math.abs(j.y)>.9?1:0).cross(j).normalize(),Z=j.clone().cross(k),st=(J,nt,q)=>[0,1,2].map($=>J[$]+(k.getComponent($)*Math.cos(q)+Z.getComponent($)*Math.sin(q))*nt);for(let J=0;J<F;J++){let nt=J/F*6.2832,q=(J+1)/F*6.2832;c.quad(st(U,et,nt),st(U,et,q),st(R,B,q),st(R,B,nt),G,0,0,1,1,u),c.tri(R,st(R,B,nt),st(R,B,q),G,[[0,0],[0,0],[0,0]],u),c.tri(U,st(U,et,q),st(U,et,nt),G,[[0,0],[0,0],[0,0]],u)}},P=(U,R,et)=>{for(let B=r.length;B--;)Math.hypot(r[B][0]-U,r[B][1]-R)<et&&r.splice(B,1)},C=[["בית החייל קריית שמונה","#1d2b5a","#f1efe9"],["פארק בנצי","#ffffff","#b4b9be"],["אודיטוריום Auditorium","#3a3d3e",null],["בית קנדה   Canada House","#2a2d2e",null],["המכללה האקדמית תל-חי","#33302b",null],["ברוכים הבאים עיריית קריית שמונה","#1c4f9c","#f6f6f3"],["סופר בשר","#ffffff","#2b1a18"],["מחסני אופנה","#141414",null],["בית המדרש","#4a3d28",null]],N=96,S=document.createElement("canvas");S.width=1024,S.height=1024;let D=S.getContext("2d");D.direction="rtl",D.textAlign="center",D.textBaseline="middle",C.forEach(([U,R,et],B)=>{et&&(D.fillStyle=et,D.fillRect(0,B*N+2,1024,N-4)),D.fillStyle=R;let G=74;do D.font=`700 ${G}px Arial, sans-serif`;while(D.measureText(U).width>990&&(G-=2));D.save();let F=D.measureText(U).width;D.translate(512,B*N+N/2+4),D.scale(Math.min(1.9,985/F),1),D.fillText(U,0,0),D.restore()});let M=(U,R,et,B,G,F,j)=>A(R,et,B,G,F,j,f.white,u,[0,1-((U+1)*N-3)/1024,1,1-(U*N+3)/1024],h);{let U=(R,et,B,G)=>{let F=e(R,et)+.04,j=c.p.length,k=Math.cos(B),Z=Math.sin(B),st=(lt,pt,ht)=>[R+k*lt-Z*ht,F+pt,et+Z*lt+k*ht],J=(lt,pt,ht,At,Et,Ft,Q=G)=>{let Vt=st(lt,pt,ht);c.box(Vt[0],Vt[1],Vt[2],At,Et,Ft,B,Q)},nt=(lt,pt,ht,At,Et=G)=>c.quad(st(...lt),st(...pt),st(...ht),st(...At),Et,0,0,1,1,u),q=t("#3a3430");J(0,.45,0,5.7,.55,1.9);for(let lt of[-1,1]){J(0,.98,lt*1.27,6,.07,.6),J(0,0,lt*1.27,4.3,.08,.5,q),J(0,.86,lt*1.27,5.3,.08,.5,q);for(let[pt,ht]of[[1,2.55],[-1,2.55]])nt([pt*2.15,.02,lt*1.02],[pt*2.15,.02,lt*1.52],[pt*(ht+.42),.5,lt*1.52],[pt*(ht+.42),.5,lt*1.02],q),nt([pt*(ht+.42),.5,lt*1.02],[pt*(ht+.42),.5,lt*1.52],[pt*ht,.94,lt*1.52],[pt*ht,.94,lt*1.02],q);for(let pt of[-1.9,-.98,0,.92,1.8])z(st(pt,.47,lt*1),st(pt,.47,lt*1.5),.41,.41,G,14),z(st(pt,.47,lt*1.5),st(pt,.47,lt*1.56),.13,.1,G,8);for(let pt of[-2.6,2.6])z(st(pt,.58,lt*1.05),st(pt,.58,lt*1.48),.3,.3,G,12);z(st(-2.7,1.2,lt*1.35),st(-1.6,1.2,lt*1.35),.16,.16,G,8)}let $=[[2.75,.95],[.95,1.98],[-1.15,1.98],[-1.5,1.05]],at=[1.3,.92,.92,1.25];for(let lt=0;lt<3;lt++)nt([$[lt][0],$[lt][1],at[lt]],[$[lt][0],$[lt][1],-at[lt]],[$[lt+1][0],$[lt+1][1],-at[lt+1]],[$[lt+1][0],$[lt+1][1],at[lt+1]]);for(let lt of[-1,1])nt(...$.map((pt,ht)=>[...pt,lt*at[ht]]));nt([2.75,.95,1.3],[2.95,.5,1],[2.95,.5,-1],[2.75,.95,-1.3]),nt([-1.4,1.3,1.2],[-1.4,1.3,-1.2],[-2.95,1,-1.2],[-2.95,1,1.2]),nt([-2.95,1,1.2],[-2.95,1,-1.2],[-3.05,.5,-.95],[-3.05,.5,.95]),z(st(-.45,1.9,.62),st(-.45,2.25,.62),.42,.4,G,12),z(st(1.5,1.55,.12),st(2.3,1.66,.12),.46,.3,G,12),z(st(2.2,1.65,.12),st(6.1,2.2,.12),.115,.085,G,10),z(st(5.9,2.17,.12),st(6.12,2.2,.12),.1,.1,G,10);let rt=(e(R+2.5,et)-e(R-2.5,et))/5,mt=(e(R,et+1.5)-e(R,et-1.5))/3;for(let lt=j;lt<c.p.length;lt+=3)c.p[lt+1]+=(c.p[lt]-R)*rt+(c.p[lt+2]-et)*mt};for(let[R,et,B,G]of[[-681.3,1025,.34,"#cf2a23"],[-682.3,1020,.28,"#1c7cc0"],[-680.4,1015.2,.16,"#ead558"]])P(R,et,5.5),P(R+5,et+1.5,3.5),U(R,et,B,t(G))}{let U=[-23,-15],R=Math.hypot(...U),et=U.map(mt=>mt/R),B=[-et[1],et[0]],G=[-150+et[0]*8.5,476+et[1]*8.5],F=e(...G);P(G[0],G[1],4);let j=(mt,lt,pt=0)=>[G[0]+B[0]*mt-et[0]*pt,F+lt,G[1]+B[1]*mt-et[1]*pt],k=18,Z=4.7,st=t("#c6cacf"),J=.28,nt=(mt,lt)=>{let pt=.08+mt/k*1.62;return[-2.9+Math.cos(pt)*lt*1.16,Math.sin(pt)*lt*.92]};for(let mt=0;mt<k;mt++){let lt=.34+.16*mt/k,pt=.34+.16*(mt+1)/k,ht=nt(mt,Z-lt),At=nt(mt+1,Z-pt),Et=nt(mt+1,Z+pt),Ft=nt(mt,Z+lt);for(let Q of[-J/2,J/2])c.quad(j(...ht,Q),j(...At,Q),j(...Et,Q),j(...Ft,Q),st,0,0,1,1,u);for(let[Q,Vt]of[[ht,At],[Ft,Et]])c.quad(j(...Q,-J/2),j(...Vt,-J/2),j(...Vt,J/2),j(...Q,J/2),st,0,0,1,1,u);if(mt>9){let Q=1-(mt-10)/8,Vt=1-(mt-9)/8,Bt=[1-(2*N-8)/1024,1-(N+8)/1024],Lt=J/2+.02;h.tri(j(...At,Lt),j(...ht,Lt),j(...Ft,Lt),f.white,[[Vt,Bt[0]],[Q,Bt[0]],[Q,Bt[1]]],u),h.tri(j(...At,Lt),j(...Ft,Lt),j(...Et,Lt),f.white,[[Vt,Bt[0]],[Q,Bt[1]],[Vt,Bt[1]]],u)}}let q=Math.atan2(B[1],B[0]),$=j(.35,0,.35);c.box($[0],F-.2,$[2],.75,4.1,.45,q,f.black);let at=j(.35,0,.6);c.box(at[0],F+.9,at[2],.58,1.6,.03,q,t("#c9ccce"));let rt=j(1.1,0,0);c.box(rt[0],F-.3,rt[2],4.8,.42,1.9,q,t("#5c5a55"));for(let mt=0;mt<110;mt++){let lt=Math.sin(mt*91.7)*437.5,pt=Math.sin(mt*37.3)*251.9,ht=j(1.1+(lt-Math.floor(lt)-.5)*4.6,0,(pt-Math.floor(pt)-.5)*1.75);c.box(ht[0],F+.08,ht[2],.24,.14,.19,mt,f.white)}}{let U=d(580998228),[R,et]=w(U),B=(R+et)/2,G=21.5;y(U,R-1.5,B+4.1,t("#e2d6c6"),Zi);let F=m([[-608.7,64],[-610,96.4],[-623,95.8],[-621.7,63.4]]);y(F,B+3,B+G+1,f.pink,Zi);for(let j=0;j<4;j++){let k=g(F[j],F[(j+1)%4]);if(k.L>20)for(let Z=0;Z<6;Z++)for(let st=0;st<5;st++){let J=k.L*(st+.5)/5;b(k,J-2.4,J+2.4,B+5+Z*2.85,B+6.5+Z*2.85,4,1)}else for(let Z=0;Z<6;Z++)b(k,k.L/2-1.2,k.L/2+1.2,B+5+Z*2.85,B+6.3+Z*2.85,2,1);if(k.n[0]>.8){v(k,k.L/2,B+3.1,k.L+.6,1.3,.5,1.6,t("#eeece5")),M(0,k,6,k.L-6,B+3.2,B+4.3,2.14),b(k,1,k.L-8,B+.3,B+3,9,1,1.7);for(let Z=0;Z<9;Z++){let st=Z/9*3.1416,J=(Z+1)/9*3.1416,nt=(q,$)=>{let at=k.at(k.L-4+Math.cos(q)*2.5,$);return[at[0],B+2.5+Math.sin(q)*1.7,at[1]]};c.quad(nt(st,1.6),nt(J,1.6),nt(J,9),nt(st,9),f.green,0,0,1,1,u)}for(let Z of[-2.5,2.5])for(let st of[3,6,8.9]){let J=k.at(k.L-4+Z,st);c.box(J[0],e(...J),J[1],.12,B+2.5-e(...J),.12,0,f.steel)}v(k,k.L/2-6,B+G+1,12,1,.12,-.2,t("#e6e3dc"))}}for(let[j,k,Z]of[[-610,66,4],[-611,94,3],[-621,65,5]])c.box(j,B+G+.8,k,.12,Z,.12,0,f.steel);c.box(-616,B+G+.5,79,5,2.6,6,0,f.pink)}{let U=d(580998224),R=U.findIndex(k=>k[1]>0&&k[0]<-650),et=m([[-641.4,1.3],[-656,-3.7],[-648.6,-28],[-647,-33],[-644.6,-36],[-641.6,-37.2],[-638.8,-36],[-637.6,-32.5]]),[B,G]=w(et),F=(B+G)/2;y(et,B-1.5,F+3.6,t("#8e2a26"),u,!1),y(et,F+3.4,F+12.2,t("#aab0b2"),Zm);for(let k=0;k<et.length;k++){let Z=g(et[k],et[(k+1)%et.length]),st=Math.max(1,Math.round(Z.L/2.2));if(!(Z.n[1]>.9&&Z.L>10)){b(Z,0,Z.L,F+.5,F+3,st,1,.08);for(let J of[5.1,8.6])b(Z,.05,Z.L-.05,F+J,F+J+1.5,st,1,.1);A(Z,0,Z.L,F+3.2,F+3.8,.14,f.red)}}let j=g([-641.4,1.3],[-637.6,-32.5]);v(j,j.L-3,F-1,3.4,14.2,.4,0,t("#cfc9bd"))}{let U=[[-659.9,-69.6],[-661.2,-65.1],[-651.8,-62.4],[-657,-44.4]],R=e(-655,-66),et=R+8.2,B=t("#8d979b");for(let G=1;G<3;G++){let F=g(U[G],U[G+1]),j=F.n[0]*1+F.n[1]*-.3>0?F:g(U[G+1],U[G]);A(j,0,j.L,R+3.6,et,.16,B,Zm,[0,1,j.L/3.3,1.99]),A(j,0,j.L,R-1,R+3.6,.12,t("#d3c19c"),Zi);let k=j.at(-.3,.1),Z=j.at(j.L+.3,.1),st=j.at(j.L+.3,2.6),J=j.at(-.3,2.6);c.quad([k[0],R+4.3,k[1]],[Z[0],R+4.3,Z[1]],[st[0],R+3.4,st[1]],[J[0],R+3.4,J[1]],B,0,0,1,1,u),j.L<12&&(v(j,j.L/2,et-1.5,7,2,.3,.3,t("#2b1a18")),M(6,j,j.L/2-3.3,j.L/2+3.3,et-1.2,et+.3,.64))}}{let U=g([-692.8,-80],[-675.7,-75.4]),R=U.n[1]<0?U:g([-675.7,-75.4],[-692.8,-80]),et=e(-684,-78)+10.3;M(7,R,2.2,R.L-2.2,et,et+2.3,-.6);for(let B=2.6;B<R.L-2;B+=2){let G=R.at(B,-.7);c.box(G[0],et-.3,G[1],.07,2.4,.07,0,f.steel)}}{let U=[[[-695.6,-106.7],[-675,-100.6]],[[-675,-100.6],[-667.4,-126.4]],[[-660.2,-94.6],[-638.4,-88.1]],[[-638.4,-88.1],[-630.4,-114.9]]],R=[-650,-121];for(let[B,G]of U){let F=g(B,G),j=F.at(F.L/2,1.5);o(...j)&&(F=g(G,B));let k=Math.round(F.L/4.6),Z=F.L/k;for(let st=0;st<k;st++){let J=(st+.5)*Z,nt=Math.max(e(...F.at(J,1)),e(...F.at(J,3)))+.1,q=Z/2-.12,$=(at,rt)=>{let mt=F.at(J+Math.cos(at)*q,rt);return[mt[0],nt+3+Math.sin(at)*q*.72,mt[1]]};P(...F.at(J,1.5),3);for(let at=0;at<8;at++){let rt=at/8*3.1416,mt=(at+1)/8*3.1416;c.quad($(rt,-.1),$(mt,-.1),$(mt,3.2),$(rt,3.2),f.red,0,0,1,1,u);let lt=$(rt,3.2),pt=$(mt,3.2),ht=F.at(J+Math.cos(mt)*Z/2,3.2),At=F.at(J+Math.cos(rt)*Z/2,3.2);c.quad(lt,pt,[ht[0],nt+4.95,ht[1]],[At[0],nt+4.95,At[1]],f.red,0,0,1,1,u)}for(let at of[0,Z]){let rt=F.at(st*Z+at,3.05);(!st||at)&&c.box(rt[0],nt-.6,rt[1],.28,3.7,.28,0,f.red)}}}let et=g([-692,-100.6],[-618,-78.4]);for(let B=0;B<et.L;B+=3){let G=et.at(B,1.6);if(!(!a(G[0],G[1],.9)||o(...G)))for(let[F,j]of[[0,1.05],[1,1.05]])for(let k=0;k<2;k++){let Z=et.at(B+(F?1.1:k*.75),1.6+(F?(k-.5)*.9:k*.75));c.box(Z[0],e(...Z)+.02,Z[1],j,.26,.3,Math.atan2(et.r[1],et.r[0])+(F?1.571:.785),(k+F)%2?f.white:f.blue)}}}let T=(U,R,et,B,G)=>{y(U,R,et+B,f.stone,Zi);for(let F=0;F<U.length;F++){let j=g(U[F],U[(F+1)%U.length]);if(j.L<5||G?.(j))continue;let k=Math.max(1,Math.floor(j.L/3.7)),Z=j.L/k;for(let st=0;st<k;st++){let J=(st+.5)*Z;if(!(j.L>12&&st%7===6)){b(j,J-1.2,J+1.2,et+.25,et+3.35,2,1),A(j,J-1.2,J+1.2,et+3.35,et+4,.06,t("#566a5e")),b(j,J-1.2,J+1.2,et+4,et+6.9,2,1),v(j,J,et+6.95,3,.34,.62,0,f.lintel);for(let $ of[-1.34,1.34])v(j,J+$,et-.3,.26,7.2,.3,0,f.stone)}let q=(F*7+st*5)%4;for(let $ of q===0?[-.9,.1]:q===1?[-.6,.9]:[0])b(j,J+$-.3,J+$+.3,et+8-(B<10?.6:0),et+9.8-(B<10?.9:0),1,1)}}};{let U=d(603472160),R=d(603472161),et=w(U),B=w(R),G=et[0]*.5+et[1]*.5,F=B[0]*.5+B[1]*.5;T(U,et[0]-1.5,G,11.8),T(R,B[0]-1.5,F,11.8);{let q=g([524,-2094],[535,-2099.5]),$=Math.max(G,F)+4.4;for(let[rt,mt]of[[$,0],[$+3.4,0]])for(let lt of[-1.6,1.6]){let pt=q.at(q.L/2,lt);c.box(pt[0],rt-.2,pt[1],q.L,.35,.3,Math.atan2(q.r[1],q.r[0]),f.lintel)}let at=q.at(q.L/2,0);c.box(at[0],$-.1,at[1],q.L,.15,3.2,Math.atan2(q.r[1],q.r[0]),f.lintel),c.box(at[0],$+3.4,at[1],q.L,.2,3.6,Math.atan2(q.r[1],q.r[0]),f.lintel),b(q,0,q.L,$,$+1.2,6,1,1.6),b(g(q.b,q.a),0,q.L,$,$+1.2,6,1,1.6)}let j=d(551070572),k=w(j),Z=(k[0]+k[1])/2,st=q=>q.b[0]<434&&q.a[1]<-2078||q.a[0]<434&&q.b[1]<-2078;T(j,k[0]-1.5,Z,9.4,q=>st(q));let J=m([[418.4,-2079.6],[415.2,-2101.3],[432.9,-2104.6],[447.4,-2078.8]]),nt=(q,$)=>Z+9.6+Math.max(0,(-2079-$)/25.6)*8.4;y(J,k[0]-1.5,nt,f.stone,Zi);for(let q=0;q<4;q++){let $=g(J[q],J[(q+1)%4]);if($.n[0]>.6){b($,1,$.L-3,Z+.2,Z+3.2,10,1),b($,1,$.L-6,Z+4,Z+7.2,9,1),v($,$.L/2,Z+3.3,$.L,.5,1.8,0,f.lintel);for(let rt=1;rt<$.L-2;rt+=2.8)v($,rt,Z,.4,7.4,.5,0,f.stone);let at=$.a[1]<$.b[1];{let lt=at?15.2:9.2,pt=at?9.9:15.2,ht=$.at(3,.08),At=$.at(17,.08),Et=[1-(3*N-3)/1024,1-(2*N+3)/1024];h.quad([ht[0],Z+lt-1.4,ht[1]],[At[0],Z+pt-1.4,At[1]],[At[0],Z+pt,At[1]],[ht[0],Z+lt,ht[1]],f.white,0,Et[0],1,Et[1],u)}}if($.n[1]<-.8){b($,3,$.L-3.4,Z+.3,Z+3.4,5,1),b($,3,$.L-3.4,Z+4.4,Z+8.4,5,2);let at=$.at($.n[1]<0?.4:$.L,2);c.box(at[0],Z-1,at[1],.5,19.5,5,Math.atan2($.r[1],$.r[0]),f.stone,Zi)}}for(let q=0;q<j.length;q++){let $=g(j[q],j[(q+1)%j.length]);$.L>11&&$.L<16&&$.n[1]<-.8&&$.a[0]>440&&(v($,$.L-5,Z+7.15,9.4,2.2,.1,0,f.stone,Zi),M(3,$,$.L-9,$.L-1.2,Z+7.6,Z+8.8,.14))}for(let[q,$]of[[440,-2112],[455,-2100],[470,-2104],[488,-2112],[508,-2122],[527,-2132],[500,-2050],[520,-2060],[540,-2072]]){if(o(q,$))continue;let at=e(q,$);c.box(q,at,$,.42,.9,.42,0,f.conc),c.box(q,at,$,.13,4.6,.13,0,f.green),c.box(q+.4,at+4.5,$,1.1,.2,.4,0,f.green),c.box(q+3,at+.42,$+1,1.9,.08,.5,.3,t("#7c2026")),c.box(q+2.9,at+.5,$+1.3,1.9,.5,.07,.3,t("#7c2026"));for(let rt of[2.3,3.7])c.box(q+rt,at,$+1,.07,.45,.4,.3,f.steel)}}{let U=d(140001004),[R,et]=w(U),B=R+(et-R)*.5+9.5,G=(F,j,k,Z,st,J)=>{let nt=Math.cos(st),q=Math.sin(st),$=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([mt,lt])=>[F+mt*nt*k/2-lt*q*Z/2,B,j+mt*q*k/2+lt*nt*Z/2]),at=Math.max(0,k-Z)/2,rt=[[F-nt*at,B+J,j-q*at],[F+nt*at,B+J,j+q*at]];for(let mt of[[$[1],$[0],rt[0],rt[1]],[$[3],$[2],rt[1],rt[0]]])c.quad(...mt,f.tile,0,0,k,Z/2,[6,1]);c.tri($[0],$[3],rt[0],f.tile,[[0,0],[Z,0],[Z/2,J]],[6,1]),c.tri($[2],$[1],rt[1],f.tile,[[0,0],[Z,0],[Z/2,J]],[6,1])};G(225.5,-2689,17,13,1.45,2.6),G(213.5,-2713,24,12,.98,2.4),G(211,-2663.5,22,11,-.62,2.4),G(199,-2723,10,11,-.5,2.1);for(let F=0;F<U.length;F++){let j=g(U[F],U[(F+1)%U.length]);j.L>21&&j.n[0]>.5&&M(4,j,2,j.L-2,B-2.1,B-.4,.12)}}{let U=e(43,879)+.6,R=m([[33,870.5],[55.5,869.5],[55,886],[33,887.5]]);y(R,U+7,U+13,t("#f4f4f1"),u,!1);for(let B=0;B<4;B++){let G=g(R[B],R[(B+1)%4]);b(G,1,G.L-1,U+9.4,U+12.2,Math.round(G.L/1.6),2,.06)}let et=t("#4d7fb5");c.quad([32.2,U+13,888.3],[56.2,U+13,886.6],[55.6,U+16,877.7],[32.6,U+16,879],et,0,0,8,1,[3,.1]),c.quad([56.2,U+13,868.7],[32.2,U+13,869.8],[32.6,U+16,879],[55.6,U+16,877.7],et,0,0,8,1,[3,.1]),c.tri([33,U+13,870.5],[33,U+13,887.5],[32.8,U+16,879],f.white,[[0,0],[1,0],[0,1]],u),c.tri([55,U+13,886],[55.5,U+13,869.5],[55.4,U+16,877.7],f.white,[[0,0],[1,0],[0,1]],u)}P(-1229,797,11);{let U=d(581846515),[R,et]=w(U),B=R+(et-R)*.5,G=B+9.6,F=(Z,st)=>{y(m(Z),G-.5,G+st,f.jer,Zi);for(let J=0;J<Z.length;J++){let nt=m(Z),q=g(nt[J],nt[(J+1)%Z.length]);v(q,q.L/2,G+st-.1,q.L+.5,.55,.35,-.05,f.jer,Zi)}};F([[-1243.5,769],[-1227,751],[-1218.5,760],[-1234.5,777.5]],4.2),F([[-1229,781],[-1219,771.5],[-1212,779],[-1221,787]],5.6),F([[-1203,758],[-1194,765],[-1201,773],[-1210,766]],2.6);let j=g([-1235.4,786.3],[-1222.6,786.3]),k=e(-1229,790);v(j,j.L/2,B+5.6,j.L+2,2.3,4.4,0,f.jer,Zi),M(8,j,2,j.L-2,B+6.2,B+7.3,4.46);for(let Z of[.6,4.4,8.4,12.2]){let st=j.at(Z,3.8);z([st[0],e(...st)-.5,st[1]],[st[0],B+5.7,st[1]],.42,.42,f.jer,14)}b(j,4.4,8.4,k,k+2.9,4,2,.1);for(let Z of[1.4,3.4,9.6,11.6])b(j,Z-.7,Z+.7,B+3.6,B+4.7,3,1,.1)}{let U=g([-840.05,519.3],[-840.05,547.2]),R=e(-841,533),et=t("#d9cbb0"),B=G=>R+7.4+G/U.L*1.5;{let G=U.at(0,.02),F=U.at(U.L,.02);c.quad([G[0],R-1.5,G[1]],[F[0],R-1.5,F[1]],[F[0],B(U.L),F[1]],[G[0],B(0),G[1]],et,0,0,1,1,u);for(let[k,Z]of[[0,G],[U.L,F]])c.quad([Z[0],R-1,Z[1]],[Z[0]+13,R-1,Z[1]],[Z[0]+13,B(k),Z[1]],[Z[0],B(k),Z[1]],et,0,0,1,1,u);let j=[-841.1,-826.7];c.quad([j[0],B(0)+.35,518.6],[j[0],B(U.L)+.35,547.9],[j[1],B(U.L)+.35,547.9],[j[1],B(0)+.35,518.6],f.roof,0,0,1,1,u),c.quad([j[0],B(0)-.2,518.6],[j[0],B(U.L)-.2,547.9],[j[0],B(U.L)+.35,547.9],[j[0],B(0)+.35,518.6],t("#b7a88d"),0,0,1,1,u)}for(let G of[6.8,9.6,12.4,15.2])E(U,G,R+5.3,2.5,1.25);for(let G of[20.8,24.2])E(U,G,R+6.5,3.2,1.15);for(let G of[2.4,5.2,13.8,17.2,20.6,24.4])E(U,G,R+2.2,2.6,1);b(U,8.6,10.6,R,R+2.6,2,1,.06),v(U,10.4,R+3.65,16,1.15,.25,.1,f.white),M(5,U,2.7,18.1,R+3.72,R+4.72,.38)}for(let[U,R,et,B]of[[-434,-796,"#7c5a2f","#d9c9a4"],[-440,-799,"#4b3a66","#8d3f58"],[-437,-802,"#2d6f6a","#d9d2c4"],[-427,-797,"#e6e3da","#6a7f8c"]]){if(o(U,R)||!a(U,R,.3))continue;let G=e(U,R),F=t(et),j=t(B);P(U,R,2),z([U,G-.2,R],[U,G+.35,R],.8,.7,f.conc,12),z([U,G+.35,R],[U,G+.95,R],.62,.8,F),z([U,G+.95,R],[U,G+1.6,R],.8,.42,F),z([U,G+1.6,R],[U,G+1.85,R],.4,.22,j),z([U,G+1.85,R],[U,G+2.2,R],.2,.32,j),z([U,G+2.2,R],[U,G+2.5,R],.32,.1,j)}let L=new de(c.geo(),s);L.castShadow=L.receiveShadow=!0,i.add(L);let H=h.geo();H.setAttribute("uv",H.attributes.wuv);let X=new jn(S);X.colorSpace=Je,X.anisotropy=8;let V=new de(H,new Ze({map:X,emissive:16777215,emissiveMap:X,emissiveIntensity:.22,transparent:!0,alphaTest:.25,side:ke}));V.receiveShadow=!0,i.add(V)}function $m(n,t){let e=new n,i=t("#f2f2ef"),s=t("#22282b"),r=t("#3f7fb8"),o=t("#d9a531");e.box(0,-2.1,0,1.95,.8,1.75,0,i),e.box(0,-2.2,0,1.5,.12,1.4,0,o),e.box(0,-1.3,0,2.02,.95,1.8,0,s,[9,100.3]);for(let a of[-1,1])for(let l of[-1,1])e.box(a*.98,-1.3,l*.87,.12,.95,.12,0,i);return e.box(0,-.35,0,1.9,.2,1.7,0,i),e.box(0,-.15,0,.1,1.9,.1,0,r),e.box(0,1.65,0,1,.18,.22,0,s),e.geo()}function Jm(n,t,e,i,s,r,o=14){let a=t("#8c9290"),l=12;for(let c=0;c<l;c++){let h=c/l*6.2832,f=(c+1)/l*6.2832,u=(p,d,_)=>[e+Math.cos(p)*d,i+_,s+Math.sin(p)*d];n.quad(u(f,.85,-2),u(h,.85,-2),u(h,.55,o+.4),u(f,.55,o+.4),a,0,0,1,1,[9,0])}n.box(e,i+o+.3,s,.6,.55,7.6,r,a);for(let c of[-2.8,2.8])n.box(e-Math.sin(r)*c,i+o+.05,s+Math.cos(r)*c,4.4,.3,.35,r,t("#3b4144"))}var Bf,Sh,Zi,KM,Zm,jm=mn(()=>{Dn();Bf=new Set([580998228,580998224,551070572,603472160,603472161]),Sh={580465289:[2,"#f3f3ef",8.4,.0231],140001004:[2,"#e0cba6",8.9,.04112],140001008:[2,"#e0cba6",10,.04112],581846515:[2,"#dfc797",9.6,.02106]},Zi=[9,200.04112],KM=[9,100.3],Zm=[3,.5]});async function QM(n){Gf++;let t=[],e=0;try{let i=n.body.getReader();for(;;){let{done:s,value:r}=await i.read();if(s)break;t.push(r),e+=r.length,Hf+=r.length,JM()}return new Blob(t)}catch(i){throw Hf-=e,i}finally{Gf--,jM()}}async function Ar(n,t=!0,e=4096){let i=await tb(n);i.width>e&&(i=await createImageBitmap(i,{resizeWidth:e,resizeHeight:Math.round(i.height*e/i.width),resizeQuality:"high",premultiplyAlpha:"none"}));let s=new Cn(i);return s.flipY=!1,s.colorSpace=t?Je:Ui,s.generateMipmaps=!0,s.minFilter=Qn,s.anisotropy=4,s.needsUpdate=!0,s}async function kf(n,t){let e=await Promise.all(n.map(async l=>createImageBitmap(await wh(l),{colorSpaceConversion:"none"}))),i=Eh?256:512,s=new Uint8Array(i*i*4*12),r=document.createElement("canvas");r.width=r.height=i;let o=r.getContext("2d",{willReadFrequently:!0});for(let l=0;l<12;l++)o.save(),o.translate(0,i),o.scale(1,-1),o.drawImage(e[l/6|0],0,l%6*512,512,512,0,0,i,i),o.restore(),s.set(o.getImageData(0,0,i,i).data,l*i*i*4);let a=new pr(s,i,i,12);return a.format=bi,a.colorSpace=t?Je:Ui,a.wrapS=a.wrapT=ws,a.magFilter=Rn,a.minFilter=Qn,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}async function e0(){let[n,t,e,i,s]=await Promise.all([kf(["tc0.webp","tc1.webp"],!0),kf(["tn0.webp","tn1.webp"],!1),kf(["td0.webp","td1.webp"],!1),Ar("fc.webp",!0,Eh?1024:2048),Ar("fn.webp",!1,Eh?1024:2048)]);Ut.tc.value=n,Ut.tn.value=t,Ut.td.value=e,Ut.fc.value=i,Ut.fn.value=s}var Qm,Eh,Fa,$M,Hf,Gf,Vf,t0,JM,jM,wh,tb,Wf,eb,n0,i0=mn(()=>{Dn();Si();Qm=window.KSA||{},Eh=matchMedia("(pointer:coarse)").matches,Fa=document.getElementById("hq"),$M=4062308,Hf=0,Gf=0,Vf=!1,t0=0,JM=()=>{!Vf&&Fa&&(Fa.hidden=!1,Fa.textContent=`טוען גרפיקה מלאה ${Math.min(99,Math.round(Hf/$M*100))}%`)},jM=()=>{clearTimeout(t0),t0=setTimeout(()=>{!Gf&&!Vf&&(Vf=!0,Fa&&(Fa.hidden=!0))},2500)};wh=async(n,t=2)=>{try{let e=await fetch(`a/${n}${Qm[n]?"?"+Qm[n]:""}`);if(!e.ok)throw Error(e.status);return await QM(e)}catch(e){if(!t)throw e;return await new Promise(i=>setTimeout(i,1500)),wh(n,t-1)}},tb=async n=>createImageBitmap(await wh(n),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),Wf=async n=>new DataView(await new Response((await wh(n)).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());eb={},n0=n=>eb[n]??=Ar(`sky_${n}.webp`,!0,Eh?2048:4096).then(t=>(t.wrapS=ws,t))});function s0({scene:n,wood:t,tiles:e,cellOf:i,ground:s,hs:r,small:o,tr:a,tm:l,lf:c,bin:h}){let f=h.getUint32(0,!0),u=JSON.parse(new TextDecoder().decode(new Uint8Array(h.buffer,4,f))),p=4+f,d=(F,j)=>{let k=new F(h.buffer.slice(p,p+j*F.BYTES_PER_ELEMENT));return p+=j*F.BYTES_PER_ELEMENT,p+=-p&3,k};p+=-p&3;let _={value:new Fe(0,0,0,0)},m=new Ze({map:c,side:ke,alphaTest:.42,vertexColors:!0});m.customProgramCacheKey=()=>"ks-twig";let g="vBk=bk;{float w=smoothstep(1.5,9.,position.y)*(1.-bk*.6);vec3 o=instanceMatrix[3].xyz;transformed.x+=w*(sin(uTime*1.3+o.x+position.y*.5)*.06+sin(uTime*3.1+position.x*2.+o.z)*.022);transformed.z+=w*cos(uTime*1.1+o.z+position.z)*.05;}";m.onBeforeCompile=F=>{ni(F),F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
attribute float bk;varying float vBk;varying vec3 vGW;uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
`+g+"vGW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;"),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
varying float vBk;varying vec3 vGW;
`+Fi).replace("#include <map_fragment>","vec2 u_=vBk>.5?vec2((2.+.02+.96*fract(vMapUv.x))/3.,(1.+.02+.96*fract(vMapUv.y))/2.):vMapUv;vec4 lc=vBk>.5?textureGrad(map,u_,dFdx(vMapUv)*vec2(.33,.5),dFdy(vMapUv)*vec2(.33,.5)):texture2D(map,u_);if(vBk>.5)lc.a=1.;diffuseColor*=lc;").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{vec3 V=normalize(vGW-cameraPosition);reflectedLight.directDiffuse+=diffuseColor.rgb*uSunC*(1.-vBk)*(.10+.85*pow(max(0.,dot(V,uSunD)),3.))*(1.-uNight*.9);}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*headl(vGW);`)};let w=new xr({map:c,alphaTest:.42,side:ke});w.onBeforeCompile=F=>{F.uniforms.uTime=Ut.time,F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
attribute float bk;varying float vBk;uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
`+g),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
varying float vBk;`).replace("#include <map_fragment>","diffuseColor.a*=vBk>.5?1.:texture2D(map,vMapUv).a;")};let A=o?16:44,v=o?26:46,b=u.map(F=>{let j=d(Int16Array,F.q*12),k=d(Int8Array,F.q*3),Z=d(Int16Array,F.v*3),st=d(Int8Array,F.v*3),J=d(Int16Array,F.v*2),nt=d(Uint16Array,F.i),q=o&&!F.strip?F.q>>1:F.q,$=q*4+F.v,at=new Float32Array($*3),rt=new Float32Array($*3),mt=new Float32Array($*2),lt=new Float32Array($*3),pt=new Float32Array($),ht=[],At=F.slot%3,Et=1-(F.slot/3|0);for(let Lt=0;Lt<q;Lt++){let Mt=.58+r(Lt+F.q)*.42,ie=[0,1,2].map(ee=>(j[Lt*12+ee]+j[Lt*12+6+ee])/800),Pt=o&&!F.strip?1.35:1;for(let ee=0;ee<4;ee++){let W=Lt*4+ee;for(let ut=0;ut<3;ut++)at[W*3+ut]=ie[ut]+(j[Lt*12+ee*3+ut]/400-ie[ut])*Pt,rt[W*3+ut]=k[Lt*3+ut]/127,lt[W*3+ut]=F.tint[ut]*Mt*[1.12,.98,.8][ut]*(F.n==="cypress"?1.05:1);let I=ee===0||ee===3?1:0;F.strip&&(I=(Lt%F.strip+I)/F.strip),mt[W*2]=(At+(ee>1?.985:.015))/3,mt[W*2+1]=(Et+.015+I*.97)/2}ht.push(Lt*4,Lt*4+1,Lt*4+2,Lt*4,Lt*4+2,Lt*4+3)}let Ft=q*4;for(let Lt=0;Lt<F.v;Lt++){for(let Mt=0;Mt<3;Mt++)at[(Ft+Lt)*3+Mt]=Z[Lt*3+Mt]/400,rt[(Ft+Lt)*3+Mt]=st[Lt*3+Mt]/127,lt[(Ft+Lt)*3+Mt]=F.n==="eucalyptus"?[1.9,1.85,1.75][Mt]:F.n==="fan"?[1.25,1.2,1.1][Mt]:.95;mt[(Ft+Lt)*2]=J[Lt*2]/250,mt[(Ft+Lt)*2+1]=J[Lt*2+1]/250,pt[Ft+Lt]=1}for(let Lt of nt)ht.push(Ft+Lt);let Q=new ye,Vt=(Lt,Mt,ie)=>Q.setAttribute(Lt,new Be(Mt,ie));Vt("position",at,3),Vt("normal",rt,3),Vt("uv",mt,2),Vt("color",lt,3),Vt("bk",pt,1),Q.setIndex(ht);let Bt=new yn(Q,m,A);return Bt.customDepthMaterial=w,Bt.count=0,Bt.castShadow=Bt.receiveShadow=!0,Bt.frustumCulled=!1,n.add(Bt),Bt}),E="attribute vec4 ip;attribute vec4 it;varying vec2 vQ;varying vec3 vR,vF,vTn;uniform vec4 uNear;uniform vec3 uEye;uniform float uTime;",x=`vec3 f_=normalize(uEye-ip.xyz),h_=normalize(vec3(f_.x,0.,f_.z)+1e-5),r_=vec3(h_.z,0.,-h_.x),u_=normalize(mix(vec3(0.,1.,0.),cross(f_,r_),smoothstep(.35,.95,f_.y)));float in_=ip.w>1.7&&distance(ip.xz,uNear.xy)<uNear.z?0.:1.;
vec3 transformed=ip.xyz+(r_*position.x+u_*(position.y-.004))*ip.w*in_;transformed+=r_*sin(uTime*1.2+ip.x)*.05*position.y*position.y;vQ=vec2(mod(it.x,4.)+(it.w>.5?.5-position.x:.5+position.x),3.-floor(it.x/4.)+position.y)*.25;vR=it.w>.5?-r_:r_;vF=h_;vTn=vec3(it.y,it.z,1.);`,y={value:new tt},z={value:new tt},P=new Ze({map:a,alphaTest:.4,side:ke});P.customProgramCacheKey=()=>"ks-bill";let C={value:l};P.onBeforeCompile=F=>{ni(F),F.uniforms.uNear=_,F.uniforms.uEye=y,F.uniforms.uNm=C,F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGW;`+E).replace("#include <begin_vertex>",x+"vGW=transformed;"),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vQ;varying vec3 vR,vF,vTn,vGW;uniform sampler2D uNm;
`+Fi).replace("#include <map_fragment>",`vec4 tc_=texture2D(map,vQ);float lod_=max(length(dFdx(vQ)),length(dFdy(vQ)))*${o?1024:2048}.;tc_.a*=1.+.28*log2(max(1.,lod_));diffuseColor*=vec4(tc_.rgb*vec3(1.30,1.16,.92)*vTn,tc_.a);`).replace("#include <normal_fragment_begin>","vec3 nt_=texture2D(uNm,vQ).xyz*2.-1.;vec3 wn_=normalize(vR*nt_.x+vec3(0.,nt_.y+.25,0.)+vF*nt_.z);vec3 normal=normalize((viewMatrix*vec4(wn_,0.)).xyz);vec3 nonPerturbedNormal=normal;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{vec3 V=normalize(vGW-cameraPosition);reflectedLight.directDiffuse+=diffuseColor.rgb*uSunC*(.07+.55*pow(max(0.,dot(V,uSunD)),3.))*(1.-uNight*.9);}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*headl(vGW);`)};let N=new xr({map:a,alphaTest:.4,side:ke});N.onBeforeCompile=F=>{F.uniforms.uNear=_,F.uniforms.uEye=z,F.uniforms.uTime=Ut.time,F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
`+E).replace("#include <begin_vertex>",x),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vQ;`).replace("#include <map_fragment>","diffuseColor*=texture2D(map,vQ);")};let S=new qn(1,1);S.translate(0,.5,0);let D=new Map,M=new Map,T=24;for(let F of t){let[j,k,Z,st]=F,J=u[st],nt=r(j*.3+k),q=s(j,k)-.08;F.y=q,F.h=nt;let $=Z*J.size*(.92+nt*.2);F.s=$/J.size;let at=i(j,k);D.has(at)||D.set(at,[]),D.get(at).push([j,q,k,$,J.tiles[nt*7.7%1*J.tiles.length|0],.86+r(j+k*.3)*.3,.88+r(k+j*.3)*.22,nt>.5?1:0]);let rt=Math.floor(j/T)+","+Math.floor(k/T);M.has(rt)||M.set(rt,[]),M.get(rt).push(F)}for(let[F,j]of D){j.sort((nt,q)=>r(nt[0]+nt[2])-r(q[0]+q[2]));let k=new _r;k.index=S.index,k.setAttribute("position",S.attributes.position),k.setAttribute("normal",S.attributes.normal),k.setAttribute("uv",S.attributes.uv),k.setAttribute("ip",new Wn(new Float32Array(j.flatMap(nt=>nt.slice(0,4))),4)),k.setAttribute("it",new Wn(new Float32Array(j.flatMap(nt=>nt.slice(4))),4)),k.instanceCount=j.length;let Z=1e9,st=-1e9;for(let nt of j)Z=Math.min(Z,nt[1]),st=Math.max(st,nt[1]);k.boundingSphere=new Pi(new tt(F.x,(Z+st)/2+5,F.z),200+(st-Z)/2);let J=new de(k,P);J.customDepthMaterial=N,J.castShadow=J.receiveShadow=!0,J.userData.n=j.length,J.matrixAutoUpdate=!1,n.add(J),F.wood=J}let L=new xe,H=new We,X=new tt(0,1,0),V=new tt,U=new tt,R=1e9,et=1e9,B=1e9,G=(F,j)=>{if(y.value.copy(F),z.value.copy(F).addScaledVector(j,4e4),Math.hypot(F.x-R,F.z-et,F.y-B)<3)return;R=F.x,et=F.z,B=F.y;let k=F.y-s(F.x,F.z),Z=[];if(k<60)for(let J=-2;J<=2;J++)for(let nt=-2;nt<=2;nt++)for(let q of M.get(Math.floor(F.x/T)+J+","+(Math.floor(F.z/T)+nt))||[]){let $=Math.hypot(q[0]-F.x,q[1]-F.z);$<v&&q.s*u[q[3]].size>1.7&&Z.push([$,q])}Z.sort((J,nt)=>J[0]-nt[0]),_.value.set(F.x,F.z,Z.length>A?Z[A][0]:v,0),k>=60&&(_.value.z=0),Z=Z.slice(0,A);let st=b.map(()=>0);for(let[,J]of Z){let nt=J[3];b[nt].setMatrixAt(st[nt]++,L.compose(V.set(J[0],J.y,J[1]),H.setFromAxisAngle(X,J.h*6.283),U.setScalar(J.s)))}b.forEach((J,nt)=>{J.count=st[nt],J.visible=st[nt]>0,J.instanceMatrix.needsUpdate=!0})};return G.near=_,G}var r0=mn(()=>{Dn();Si()});function o0(n,t){let e=[],i=[],s=[],r=c=>{let h=Xf(sb,c),f=Xf(ib,c),u=Xf(nb,c,.05),p=Math.min(.95-c*.022,u-.035),d=u-p,_=h*(.93-.2*Math.min(1,d/.5));return[d,g=>{let w=[[0,0,f],[.1,h*.8,f],[.18,h*.945,f+.06],[.27,h*.988,f+.2],[.38,h,f+(p-f)*.62],[.46,h*.985,p-.07],[.52,h*.95,p],[.69,(h*.95+_)/2+.018*Math.min(1,d*2),p+(d-.06)*.5],[.86,_,u-Math.min(.06,d*.7)],[.91,_*.9,u-Math.min(.022,d*.3)],[.96,_*.55,u],[1,0,u+.006]];for(let A=1;A<w.length;A++)if(g<=w[A][0]+1e-6){let v=(g-w[A-1][0])/(w[A][0]-w[A-1][0]);return[w[A-1][1]+(w[A][1]-w[A-1][1])*v,w[A-1][2]+(w[A][2]-w[A-1][2])*v]}}]},o=t.length,a=2*o-1;for(let c of n){let[h,f]=r(c);for(let u=0;u<a;u++){let p=u<o?t[u]:t[a-1-u],[d,_]=f(p);e.push(u<o?d:-d,_,c),i.push(p,h)}}for(let c=1;c<n.length;c++)for(let h=0;h<a-1;h++){let f=(c-1)*a+h,u=f+1,p=f+a,d=p+1;s.push(f,u,p,u,d,p)}for(let[c,h]of[[0,1],[n.length-1,-1]]){let f=e.length/3;e.push(0,(e[c*a*3+1]+e[(c*a+o-1)*3+1])/2,n[c]+(c?.02:-.02)),i.push(.3,0);for(let u=0;u<a-1;u++)h>0?s.push(f,c*a+u+1,c*a+u):s.push(f,c*a+u,c*a+u+1)}let l=new ye;return l.setAttribute("position",new ne(e,3)),l.setAttribute("ka",new ne(i,2)),l.setIndex(s),l.computeVertexNormals(),l}function Oa(n=!1){let t=(n?o0([-2.2,-1.95,-1.62,-.1,.37,1.06,2,2.2],[.1,.38,.52,.86,1]):o0([-2.2,-2.1,-1.95,-1.62,-1,-.1,.37,1.06,1.6,2,2.13,2.2],[0,.1,.27,.38,.52,.69,.86,.91,1])).toNonIndexed(),e=[...t.attributes.position.array],i=[...t.attributes.normal.array],s=[...t.attributes.ka.array];for(let o of[-1,1])for(let a of[-Cr,Cr]){let l=n?new Wi(Rr,7).toNonIndexed():new Li(Rr,Rr,.22,14).toNonIndexed();n?l.rotateY(o*Math.PI/2):l.rotateZ(Math.PI/2),l.translate(o*(n?.885:.775),Rr,a),e.push(...l.attributes.position.array),i.push(...l.attributes.normal.array);for(let c=0;c<l.attributes.position.count;c++)s.push(-1,0)}if(!n)for(let o of[-1,1]){let a=new qi(.1,6,5).toNonIndexed();a.scale(1.1,.8,.7),a.translate(o*.96,1,.72),e.push(...a.attributes.position.array),i.push(...a.attributes.normal.array);for(let l=0;l<a.attributes.position.count;l++)s.push(.4,0)}let r=new ye;return r.setAttribute("position",new ne(e,3)),r.setAttribute("normal",new ne(i,3)),r.setAttribute("ka",new ne(s,2)),r}function Th(n){let t=new Ze({side:ke});return t.onBeforeCompile=e=>{ni(e),rb(e),n&&(e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 ib;varying vec2 vIB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vIB=ib;`)),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGW;varying vec3 vWN;`).replace("#include <project_vertex>",`#include <project_vertex>
{mat4 I=modelMatrix;
#ifdef USE_INSTANCING
I=modelMatrix*instanceMatrix;
#endif
vGW=(I*vec4(transformed,1.)).xyz;vWN=mat3(I)*normal;}`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGW;varying vec3 vWN;varying vec2 vIB;
`+Fi+(n?a0.replaceAll("uBrake","vIB.x").replace(`abs(z)-${Cr});float sp`,`abs(z)-${Cr})+vIB.y*sign(z);float sp`):a0)).replace("#include <color_fragment>",`vec3 em_,rf_;{float g_;vec3 b_=diffuseColor.rgb;
#ifdef USE_COLOR
b_*=vColor.rgb;
#endif
vec4 q_=carPaint(b_,em_,g_);if(!gl_FrontFacing)q_=vec4(.01);diffuseColor.rgb=q_.rgb;vec3 V=normalize(vGW-cameraPosition),N=normalize(vWN);float fr=pow(1.-clamp(-dot(V,N),0.,1.),4.);vec3 R=reflect(V,N);
rf_=(skyc(R)*mix(vec3(.05+.55*fr),vec3(.13,.115,.10)+.6*fr,g_)+uSunC*pow(max(0.,dot(R,uSunD)),160.)*1.6)*(1.-q_.a*1.4)*step(-.5,vK.x);if(!gl_FrontFacing)rf_=vec3(0.);}`).replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=rf_+em_*${n?"1.":"0."};`)},t.customProgramCacheKey=()=>"ks-parked"+!!n,t}function l0(){let n=new _n,t=new _n,e=.94;n.add(t),t.scale.setScalar(e);let i=v=>new co(v),s=v=>new da(v),r=ke,o={paint:s({color:"#0d2440",metalness:.62,roughness:.3,clearcoat:1,clearcoatRoughness:.02,side:r}),trim:s({color:"#0a0b0d",metalness:.2,roughness:.3,clearcoat:1,clearcoatRoughness:.05,side:r}),glass:i({color:"#06090b",roughness:.03,metalness:.1,transparent:!0,opacity:.62,side:r,depthWrite:!1}),head:i({color:"#dfe6ea",emissive:"#fff4dc",emissiveIntensity:1.2,roughness:.2}),brake:i({color:"#5a0505",emissive:"#ff1408",emissiveIntensity:.5,roughness:.25}),sign:i({color:"#5c1a06",emissive:"#ff3a10",emissiveIntensity:.15,roughness:.25}),mirror:i({color:"#ccd2d6",metalness:1,roughness:.04}),rim:i({color:"#b9bdc2",metalness:.95,roughness:.22,side:r}),rimd:i({color:"#17191b",metalness:.8,roughness:.35,side:r}),tyre:i({color:"#101112",roughness:.88}),disc:i({color:"#6b6e72",metalness:.9,roughness:.35}),cal:i({color:"#d6a400",roughness:.4}),chrome:i({color:"#c8ccd0",metalness:1,roughness:.15}),dash:i({color:"#0b1418",emissive:"#4cc3ff",emissiveIntensity:.25,roughness:.3}),leather:i({color:"#7a4a2c",roughness:.62,side:r}),seat:i({color:"#1b1c1e",roughness:.75,side:r}),black:i({color:"#0c0d0e",roughness:.6,side:r})},a=new de(Oa(),Th(!0));a.material.color.set("#8c1016"),n.add(a);let l=document.createElement("canvas");l.width=520,l.height=112;let c=l.getContext("2d");c.fillStyle="#f7c500",c.fillRect(0,0,520,112),c.strokeStyle="#111",c.lineWidth=7,c.strokeRect(5,5,510,102),c.fillStyle="#1d4ba0",c.fillRect(9,9,46,94),c.fillStyle="#fff",c.font="bold 26px Arial",c.textAlign="center",c.fillText("IL",32,92),c.fillStyle="#111",c.font="bold 78px Arial",c.fillText("KS · 8 · 90",288,84);let h=new jn(l);h.colorSpace=Je,h.anisotropy=4,o.plate=i({map:h,roughness:.55});let f=new de(new qn(2.9,5.2),new gn({map:So(),transparent:!0,depthWrite:!1,opacity:.92,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-16}));f.rotation.x=-Math.PI/2,f.position.y=.03,f.renderOrder=2,n.add(f);let u=new gn({color:0,transparent:!0,opacity:.5,depthWrite:!1,side:r,polygonOffset:!0,polygonOffsetFactor:-7,polygonOffsetUnits:-14,stencilWrite:!0,stencilFunc:rf,stencilRef:0,stencilZPass:sf}),p=[],d=(v,b=1)=>{let E=new de(v,u);E.matrixAutoUpdate=!1,E.renderOrder=1,E.frustumCulled=!1,E.userData.k=b,n.add(E),p.push(E)};d(a.geometry);let _=[],m=new tt,g=new We,w=new xe,A=.36;return n.userData={paint:o.paint,sun(v){m.copy(v).applyQuaternion(g.copy(n.quaternion).invert());let b=Math.max(.2,m.y);for(let E of p)E.matrix.set(1,-m.x/b,0,0,0,0,0,.025,0,-m.z/b,1,0,0,0,0,1).multiply(w.makeScale(E.userData.k,E.userData.k,E.userData.k))},sunOn(v){u.opacity=v;for(let b of p)b.visible=v>.03},pose(v,b,E,x,y,z=0,P=1,C=0){for(let N of _)N.spin.rotation.x+=(b*(N.front?1:P)+(N.front?0:C*9))*v/A,N.front&&(N.steer.rotation.y=E);t.rotation.set(y,0,x),t.position.y=z,a.rotation.copy(t.rotation),o.brake.emissiveIntensity=.35+Ut.night.value*.8+Ut.brake.value*5,o.sign.emissiveIntensity=.1+Ut.brake.value*1.2,o.head.emissiveIntensity=1+Ut.night.value*5,o.dash.emissiveIntensity=.2+Ut.night.value},env(v){for(let b in o)o[b].envMap=v;o.paint.envMapIntensity=1.15,o.glass.envMapIntensity=1.5},async load(v){let b=await v("car.bin"),E=b.getUint32(0,!0),x=JSON.parse(new TextDecoder().decode(new Uint8Array(b.buffer,4,E))),y={},z=4+E;for(let[P,C,N,S]of x){let[D,M]=P.split(":"),T=new Int16Array(b.buffer.slice(z,z+C*6)),L=new Int8Array(b.buffer.slice(z+C*6,z+C*9));z+=C*9,z+=(4-C*9%4)%4;let H=new(S===4?Uint32Array:Uint16Array)(b.buffer.slice(z,z+N*S));if(z+=N*S,z+=(4-N*S%4)%4,M==="lic")continue;let X=new ye,V=new Float32Array(C*3),U=new Float32Array(C*3);for(let R=0;R<C*3;R++)V[R]=T[R]/8e3,U[R]=L[R]/127;if(X.setAttribute("position",new Be(V,3)),X.setAttribute("normal",new Be(U,3)),X.setIndex(new Be(H,1)),D)(y[D]??=[]).push([M,X]);else{let R=new de(X,o[M]);R.receiveShadow=M!=="glass",M==="glass"&&(R.renderOrder=4),t.add(R),/paint|trim|black/.test(M)&&d(X,e)}}for(let P in y){let C=y[P].find(U=>U[0]==="tyre")[1],N=P[0]==="F";C.computeBoundingBox();let S=C.boundingBox.getCenter(new tt),D=C.attributes.position,M=0,T=0,L=0;for(let U=0;U<D.count;U++){let R=D.getX(U)-S.x,et=D.getZ(U)-S.z;M+=R*R,T+=et*et,L+=R*et}let H=.5*Math.atan2(2*L,M-T);H=Math.PI/2-H,H>Math.PI/2&&(H-=Math.PI),H<-Math.PI/2&&(H+=Math.PI);let X=new _n,V=new _n;X.scale.setScalar(e),X.position.copy(S).multiplyScalar(e),X.add(V),A=S.y*e;for(let[U,R]of y[P])R.translate(-S.x,-S.y,-S.z),R.rotateY(-H),(U==="cal"?X:V).add(new de(R,o[U]));n.add(X),_.push({steer:X,spin:V,front:N})}for(let[P,C,N,S]of[[-2,.37,Math.PI,.12],[2.4,.33,0,-.1]]){let D=new de(new qn(.5,.11),o.plate);D.position.set(0,C,P),D.rotation.set(S,N,0,"YXZ"),t.add(D)}n.remove(a,p[0]),p.shift()}},n}var nb,ib,sb,qf,Xf,Cr,Rr,a0,rb,c0=mn(()=>{Dn();Si();nb=[[-2.2,.84],[-2.15,.96],[-2.05,1.03],[-1.62,1.4],[-1.2,1.475],[-.5,1.51],[.1,1.49],[.36,1.45],[1.08,1],[1.5,.945],[1.92,.86],[2.1,.76],[2.2,.6]],ib=[[-2.2,.36],[-2.08,.28],[-1.6,.24],[1.6,.22],[2.05,.27],[2.2,.4]],sb=[[-2.2,.81],[-2.12,.86],[-1.8,.89],[-1.2,.905],[1.1,.9],[1.7,.875],[2,.8],[2.12,.7],[2.2,.52]],qf=(n,t)=>{if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++)if(t<=n[e][0]){let[i,s]=n[e-1],[r,o]=n[e];return s+(o-s)*(t-i)/(r-i)}return n[n.length-1][1]},Xf=(n,t,e=.06)=>(qf(n,t-e)+qf(n,t)*2+qf(n,t+e))/4,Cr=1.33,Rr=.335;a0=`varying vec2 vK;varying vec3 vL;
float Se(float a,float x){float f=fwidth(x)*.8+1e-4;return smoothstep(a-f,a+f,x);}
float Bd(float x,float c,float w){float f=fwidth(x)*.8+1e-4;return (1.-smoothstep(w-f,w+f,abs(x-c)))*min(1.,w/f);}
vec4 carPaint(vec3 body,out vec3 em,out float gls){em=vec3(0.);gls=0.;float k=vK.x,gh=vK.y,z=vL.z,y=vL.y,ax=abs(vL.x);
if(k<-.5){float r=length(vec2(abs(z)-${Cr},y-${Rr})),a=atan(y-${Rr},abs(z)-${Cr});float sp=smoothstep(.18,.34,abs(fract(a/6.2832*5.)-.5)*2.*(.55+r*2.2));vec3 c=mix(vec3(.022),mix(vec3(.05),vec3(.50,.51,.53),max(sp*step(.055,r),step(.195,r))),1.-step(.232,r));return vec4(c,.4);}
float dw=length(vec2(abs(z)-${Cr},y-${Rr}));if(ax>.52&&dw<.385){discard;return vec4(0.);}
vec3 c=body;float rg=.28;
float cab=step(.10,gh),sd=Se(.548,k)*(1.-Se(.828,k))*cab*Se(-1.70,z),tp=Se(.878,k),ws=tp*Se(.37,z)*(1.-Se(1.01,z)),rw=tp*Se(-1.90,z)*(1.-Se(-1.60,z));
float bl=Se(.532,k)*(1.-Se(.842,k))*cab*Se(-1.76,z);c=mix(c,vec3(.012),bl);sd*=(1.-Bd(z,-.24,.045))*(1.-Bd(z,-1.16,.03));gls=max(sd,max(ws,rw));c=mix(c,vec3(.018,.024,.028),gls);
float sdz=step(.16,k)*(1.-step(.525,k));float ln=max(max(Bd(z,.82,.005),Bd(z,-.24,.005)),Bd(z+max(0.,.62-y)*-.55,-1.14,.005))*sdz*step(.34,y);
ln=max(ln,Bd(k,.905,.004)*step(1.06,z)*(1.-step(2.02,z)));ln=max(ln,Bd(z,2.0-(ax*ax)*.22,.005)*step(.86,k));ln=max(ln,Bd(y,.60,.005)*step(z,-2.02));ln=max(ln,Bd(z,-1.93,.005)*step(.4,k)*step(k,.55));c*=1.-.75*ln*(1.-gls);
c=mix(c,body*1.12,Bd(y,.80-z*.012,.010)*sdz*.35);
c=mix(c,vec3(.02,.021,.022),max(1.-Se(.335,y),(1.-Se(.43,dw))*step(.52,ax)));rg=mix(rg,.8,1.-Se(.335,y));
for(int i=0;i<2;i++){float zz=i==0?.02:-.92;float hd=Bd(z,zz,.10)*Bd(y,.835,.016)*sdz;c=mix(c,vec3(.45),hd);}
if(z>1.72){float gl=Bd(y,.655,.055+ax*.02)*Se(.36,ax);c=mix(c,vec3(.10,.11,.12),gl);float lp=max(Bd(ax,.50,.045),Bd(ax,.64,.045))*Bd(y,.655,.036);c=mix(c,vec3(.85,.88,.9),lp);em+=vec3(1.,.95,.82)*(lp*(.35+uNight*3.)+Bd(y,.712,.006)*Se(.36,ax)*1.1);
 float gr=Bd(y,.655,.045)*(1.-Se(.34,ax))+Bd(y,.43,.062)*(1.-Se(.56,ax));c=mix(c,vec3(.014)+.06*step(.5,fract(y*44.)),min(1.,gr)*step(1.95,z));}
if(z<-1.78){float tl=Bd(y,.865,.047)*Se(.47,ax);c=mix(c,vec3(.10,.004,.005),tl);em+=vec3(1.,.035,.02)*(tl*(.10+.16*(Bd(y,.905,.008)+Bd(y,.825,.008)+Bd(ax,.50,.008))+uNight*.55+uBrake*1.5)+Bd(y,.86,.010)*Se(.2,ax)*step(z,-2.0)*(.25+uNight*.8+uBrake));c=mix(c,vec3(.018),max(Bd(y,.42,.10)*step(z,-1.95),0.));c=mix(c,body*.55,Bd(y,.70,.085)*(1.-Se(.31,ax))*step(z,-2.1));c=mix(c,vec3(.3,.02,.02),Bd(ax,.62,.09)*Bd(y,.46,.018));}
if(z<-1.55&&z>-1.605&&ax<.22&&k>.9)em+=vec3(1.,.04,.02)*(.08+uBrake*1.6);
gls=max(gls,0.);return vec4(c,mix(rg,.04,gls));}`,rb=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 ka;varying vec2 vK;varying vec3 vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vK=ka;vL=position;`)}});function u0({D:n,G:t,CS:e,NX:i,NY:s,ground:r,hit:o,cells:a,scene:l,camera:c,car:h,places:f,ribbon:u,wake:p,note:d,KIND:_,hs:m,heightOf:g,small:w,wallM:A,Buf:v,C:b,parkedGeo:E,trafficMat:x}){let y=(K,dt)=>K>t.x+3&&dt>t.z+3&&K<t.x+i*e-3&&dt<t.z+s*e-3,z=new Map,P=25,C=(K,dt)=>K*100003+dt,N=new Map,S=[],D=[],M=[],T=[],L=[],H=(K,dt)=>{let ct=K+","+dt,Y=N.get(ct);return Y===void 0&&(N.set(ct,Y=S.length),S.push(K/10),D.push(dt/10),M.push([]),T.push([])),Y},X=n.r.map(([K,dt,ct,Y,ft,_t,Nt,bt])=>{let It=bt.length,Gt=bt[0]===bt[It-2]&&bt[1]===bt[It-1],Ct=0;for(let he=2;he<It;he+=2)Ct+=Math.hypot(bt[he]-bt[he-2],bt[he+1]-bt[he-1])/10;return{k:K,w:dt,one:ct,name:_t||"",ref:Nt||"",drive:_[K]<3&&!ft&&Y!==2,circle:Gt&&ct&&Ct<260,walk:_[K]<2&&(_t||K==="residential")&&!ft,f:bt}});X.forEach((K,dt)=>{let ct=K.f;for(let Y=2;Y<ct.length;Y+=2){let ft=ct[Y-2]/10,_t=ct[Y-1]/10,Nt=ct[Y]/10,bt=ct[Y+1]/10,It=Math.hypot(Nt-ft,bt-_t);if(!It||!y(ft,_t)||!y(Nt,bt))continue;let Gt={ax:ft,az:_t,bx:Nt,bz:bt,len:It,w:K,a:-1,b:-1};if(K.drive){let he=H(ct[Y-2],ct[Y-1]),Xt=H(ct[Y],ct[Y+1]),Yt=It/(Ah(K.k)*(K.k==="service"?.55:1)/3.6);Gt.a=he,Gt.b=Xt,M[he].push({to:Xt,len:It,c:Yt,w:K}),K.one||M[Xt].push({to:he,len:It,c:Yt,w:K}),T[he].push(Xt),T[Xt].push(he)}let Ct=9;for(let he=Math.floor((Math.min(ft,Nt)-Ct)/P);he<=(Math.max(ft,Nt)+Ct)/P;he++)for(let Xt=Math.floor((Math.min(_t,bt)-Ct)/P);Xt<=(Math.max(_t,bt)+Ct)/P;Xt++){let Yt=C(he,Xt),ge=z.get(Yt);ge||z.set(Yt,ge=[]),ge.push(Gt)}}});let V=(K,dt)=>z.get(C(Math.floor(K/P),Math.floor(dt/P)))||[];function U(K,dt,ct=null){let Y=null,ft=1e9;for(let _t of V(K,dt)){if(!_t.w.drive)continue;let Nt=_t.bx-_t.ax,bt=_t.bz-_t.az,It=ci(((K-_t.ax)*Nt+(dt-_t.az)*bt)/(_t.len*_t.len),0,1),Gt=_t.ax+Nt*It,Ct=_t.az+bt*It,he=Math.hypot(Gt-K,Ct-dt),Xt=Math.atan2(Nt,bt),Yt=he;if(ct!==null){let ge=Math.abs(Eo(Xt-ct)),we=Math.min(ge,Math.PI-ge);Yt+=we*5,ge>Math.PI/2&&!_t.w.one&&(Xt+=Math.PI)}_t.w.k==="service"&&(Yt+=1.5),Yt<ft&&(ft=Yt,Y={s:_t,d:he,px:Gt,pz:Ct,a:Xt,t:It})}return Y}let R=new Map;n.wl.forEach(([K,dt,ct,Y])=>{let ft=Math.ceil(Math.hypot(ct-K,Y-dt)/8);for(let _t=0;_t<=ft;_t++){let Nt=(K+(ct-K)*_t/ft)/10,bt=(dt+(Y-dt)*_t/ft)/10,It=C(Math.floor(Nt/2),Math.floor(bt/2));R.has(It)||R.set(It,[]),R.get(It).push(Nt,bt)}});let et=(K,dt)=>{for(let ct=-1;ct<=1;ct++)for(let Y=-1;Y<=1;Y++){let ft=R.get(C(Math.floor(K/2)+ct,Math.floor(dt/2)+Y));if(ft){for(let _t=0;_t<ft.length;_t+=2)if(Math.hypot(ft[_t]-K,ft[_t+1]-dt)<.8)return!0}}return!1},B=(K,dt,ct)=>{for(let Y of V(K,dt)){let ft=Y.bx-Y.ax,_t=Y.bz-Y.az,Nt=ci(((K-Y.ax)*ft+(dt-Y.az)*_t)/(Y.len*Y.len),0,1);if(Math.hypot(Y.ax+ft*Nt-K,Y.az+_t*Nt-dt)<Y.w.w/2+(Y.w.walk?1.75:.15)+ct)return!1}return!0};function G(K){let dt=new Float64Array(S.length).fill(1e18),ct=new Int32Array(S.length).fill(-1),Y=new Array(S.length),ft=[],_t=(bt,It)=>{let Gt=ft.length;for(ft.push([bt,It]);Gt;){let Ct=Gt-1>>1;if(ft[Ct][0]<=bt)break;ft[Gt]=ft[Ct],Gt=Ct}ft[Gt]=[bt,It]},Nt=()=>{let bt=ft[0],It=ft.pop();if(ft.length){let Gt=0;for(;;){let Ct=2*Gt+1;if(Ct>=ft.length||(Ct+1<ft.length&&ft[Ct+1][0]<ft[Ct][0]&&Ct++,ft[Ct][0]>=It[0]))break;ft[Gt]=ft[Ct],Gt=Ct}ft[Gt]=It}return bt};for(let[bt,It]of K)dt[bt]=It,_t(It,bt);for(;ft.length;){let[bt,It]=Nt();if(!(bt>dt[It]))for(let Gt of M[It]){let Ct=bt+Gt.c+(T[It].length>2?1.2:0);Ct<dt[Gt.to]&&(dt[Gt.to]=Ct,ct[Gt.to]=It,Y[Gt.to]=Gt,_t(Ct,Gt.to))}}return{cost:dt,prev:ct,via:Y}}let F=null,j=new gn({color:8015359,transparent:!0,opacity:.86,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-10});j.onBeforeCompile=K=>{K.uniforms.uT=k,K.vertexShader=K.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ra;varying vec4 vA;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vA=ra;`),K.fragmentShader=K.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vA;uniform float uT;`).replace("#include <color_fragment>","{float e=abs(vA.x)/vA.z,v=fract((vA.y+abs(vA.x)*1.1)/7.-uT);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.70,1.),smoothstep(.0,.04,v)*(1.-smoothstep(.16,.20,v))*step(e,.72));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.05,.42),smoothstep(.80,.88,e));}")};let k={value:0},Z=null;function st(){Z&&(l.remove(Z),Z.geometry.dispose(),Z=null),F=null}function J(K,dt){if(st(),!K)return Bt(),!0;let ct=$(),Y=U(h.position.x,h.position.z,ct)||nt(h.position.x,h.position.z),ft=[];if(Y.s){let se=Math.cos(Eo(Math.atan2(Y.s.bx-Y.s.ax,Y.s.bz-Y.s.az)-ct))>=0;ft.push([Y.s.b,(1-Y.t)*Y.s.len/10+(se?0:25)]),Y.s.w.one||ft.push([Y.s.a,Y.t*Y.s.len/10+(se?25:0)])}else ft.push([Y.n,0]);let{cost:_t,prev:Nt,via:bt}=G(ft),It=-1,Gt=1e9;for(let se=0;se<S.length;se++)if(_t[se]<1e17){let pn=Math.hypot(S[se]-K.x,D[se]-K.z);pn<Gt&&(Gt=pn,It=se)}if(It<0)return d("לא נמצאה דרך לשם מהמקום הזה."),!1;let Ct=[],he=[];for(let se=It;se>=0;se=Nt[se])Ct.unshift(se),he.unshift(bt[se]);let Xt=[[h.position.x,h.position.z],...Ct.map(se=>[S[se],D[se]])],Yt=[null,...he];Yt[1]??={w:Y.s?Y.s.w:X[0],len:0};let ge=[0];for(let se=1;se<Xt.length;se++)ge.push(ge[se-1]+Math.hypot(Xt[se][0]-Xt[se-1][0],Xt[se][1]-Xt[se-1][1]));let we=(se,pn,Ti=11)=>{let Oi=se,oi=Xt[se];for(;Xt[Oi+pn]&&Math.abs(ge[Oi]-ge[se])<Ti;)Oi+=pn;let fi=Xt[Oi];return pn>0?Math.atan2(fi[0]-oi[0],fi[1]-oi[1]):Math.atan2(oi[0]-fi[0],oi[1]-fi[1])},fe=se=>{for(let pn=se;pn<Xt.length&&ge[pn]-ge[se]<90;pn++)if(Yt[pn]?.w.name)return Yt[pn].w.name;return""},Oe=[];for(let se=1;se<Xt.length-1;se++){let pn=Ct[se-1],Ti=Yt[se].w.circle;if(Yt[se+1].w.circle&&!Ti){let ol=0,ns=se+1;for(;ns<Xt.length-1&&(M[Ct[ns-1]].some(gg=>!gg.w.circle)&&ol++,!!Yt[ns+1].w.circle);ns++);Oe.push({s:ge[se],t:"round",n:Math.max(1,ol),a:Eo(we(Math.min(ns,Xt.length-2),1)-we(se,-1)),to:fe(ns+1)}),se=ns;continue}if(new Set(T[pn]).size<3)continue;let oi=Eo(we(se,1)-we(se,-1));if(Math.abs(oi)<.55||Yt[se].w.name&&Yt[se].w.name===Yt[se+1].w.name&&Math.abs(oi)<1.25)continue;let fi=Oe[Oe.length-1];if(fi&&ge[se]-fi.s<18&&fi.t===(oi>0?"left":"right")){fi.to=fe(se+1)||fi.to,fi.slight=!1;continue}Oe.push({s:ge[se],a:oi,t:Math.abs(oi)>2.7?"u":oi>0?"left":"right",slight:Math.abs(oi)<.85,to:fe(se+1)})}Oe.push({s:ge[ge.length-1],t:"end",a:0,to:K.n});let Ye=0;for(let se=1;se<Yt.length;se++)Ye+=(ge[se]-ge[se-1])/(Ah(Yt[se].w.k)*.72/3.6);F={p:K,P:Xt,S:ge,man:Oe,i:1,s:0,len:ge[ge.length-1],T:Ye+Oe.length*3,off:0,said:{}};let vn={p:[],a:[],b:[],i:[]};u(vn,Xt,1.15,1,1,.27);let on=new ye;return on.setAttribute("position",new ne(vn.p,3)),on.setAttribute("ra",new ne(vn.a,4)),on.setIndex(vn.i),Z=new de(on,j),Z.renderOrder=1,l.add(Z),dt||lt(`יוצאים אל ${K.n}`),Bt(),p(),!0}let nt=(K,dt)=>{let ct=0,Y=1e9;for(let ft=0;ft<S.length;ft++){let _t=Math.hypot(S[ft]-K,D[ft]-dt);_t<Y&&(Y=_t,ct=ft)}return{n:ct}},q=new tt,$=()=>(q.set(0,0,1).applyQuaternion(h.quaternion),Math.atan2(q.x,q.z)),at=!1,rt=()=>window.speechSynthesis?.getVoices().find(K=>/^he|^iw/i.test(K.lang)),mt=()=>{tn("#voice").hidden=!rt()};window.speechSynthesis&&(mt(),speechSynthesis.addEventListener?.("voiceschanged",mt)),tn("#voice").onclick=K=>{at=!at,K.currentTarget.setAttribute("aria-pressed",at),at&&lt("הקול פועל")};let lt=K=>{if(!at)return;let dt=new SpeechSynthesisUtterance(K);dt.lang="he-IL",dt.voice=rt()||null,speechSynthesis.cancel(),speechSynthesis.speak(dt)},pt={};try{pt=JSON.parse(localStorage.getItem("ks-stops")||"{}")}catch{}let ht=ab.map(([K,dt])=>({n:dt,p:f.find(ct=>K.test(ct.n))})).filter(K=>K.p),At=()=>ht.filter(K=>!pt[K.n]);tn("#sv").onclick=()=>{let dt=n.geo.k,ct=6378137*Math.asinh(Math.tan(n.geo.lat*Math.PI/180)),Y=Math.atan(Math.sinh((ct-h.position.z/dt)/6378137))*180/Math.PI,ft=n.geo.lon+h.position.x/(6378137*dt)*180/Math.PI,_t=new tt(0,0,1).applyQuaternion(h.quaternion),Nt=(Math.atan2(_t.x,-_t.z)*180/Math.PI+360)%360;window.open(`https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${Y.toFixed(6)},${ft.toFixed(6)}&heading=${Nt.toFixed(0)}`,"_blank","noopener")},tn("#stops").onclick=()=>{let K=At();if(!K.length){pt={};try{localStorage.removeItem("ks-stops")}catch{}Bt(),d("המסע אופס. אפשר לצאת אליו שוב.");return}K.sort((dt,ct)=>Math.hypot(dt.p.x-h.position.x,dt.p.z-h.position.z)-Math.hypot(ct.p.x-h.position.x,ct.p.z-h.position.z)),J({...K[0].p,n:K[0].n})};let Et={left:"M34 56V34a10 10 0 0 0-10-10H12m0 0 9-9m-9 9 9 9",right:"M22 56V34a10 10 0 0 1 10-10h12m0 0-9-9m9 9-9 9",u:"M40 56V26a11 11 0 0 0-22 0v16m0 0-8-8m8 8 8-8",round:"M28 58V46m0 0a13 13 0 1 1 13-13m0 0-8-3m8 3 4-8",end:"M16 58V8h24l-5 9 5 9H16",go:"M28 58V10m0 0L16 22m12-12 12 12",sl:"M34 58V38L18 18m0 0v13m0-13h13",sr:"M22 58V38l16-20m0 0v13m0-13H25"},Ft=K=>K>=1e3?(K/1e3).toFixed(1)+" ק״מ":Math.max(10,Math.round(K/10)*10)+" מ׳",Q=["","ראשונה","שנייה","שלישית","רביעית","חמישית"],Vt=K=>K.t==="end"?"הגעה ליעד":K.t==="u"?"פניית פרסה":K.t==="round"?`בכיכר, יציאה ${Q[K.n]||K.n}`:(K.slight?"היצמדו ":"פנו ")+(K.t==="left"?"שמאלה":"ימינה");function Bt(){let K=F;tn("#route").hidden=!K,tn("#dest").hidden=!!K;let dt=At().length;if(tn("#stops b").textContent=`${ht.length-dt}/${ht.length}`,!K)return;let ct=K.man.find(bt=>bt.s>K.s-3)||K.man[K.man.length-1],Y=Math.max(0,ct.s-K.s),ft=Math.max(0,K.len-K.s),_t=Y>600&&ct.t!=="end",Nt=K.T*ft/K.len;tn("#arrow").setAttribute("d",_t?Et.go:ct.slight?Et[ct.t==="left"?"sl":"sr"]:Et[ct.t]),tn("#r-d").textContent=Ft(Y),tn("#r-t").textContent=Vt(ct),tn("#r-n").textContent=ct.to,tn("#r-e").textContent=`${Math.max(1,Math.round(Nt/60))} דק׳ · ${Ft(ft)} · הגעה ${new Date(Date.now()+Nt*1e3).toLocaleTimeString("he",{hour:"2-digit",minute:"2-digit"})}`;for(let bt of[160,35]){let It=ct.s+"_"+bt;Y<bt&&!K.said[It]&&Y>8&&(K.said[It]=1,bt===35&&(K.said[ct.s+"_160"]=1),lt((bt===160?`בעוד ${Math.round(Y/10)*10} מטר, `:"")+Vt(ct)+(ct.to&&ct.t!=="end"?` אל ${ct.to}`:"")))}}tn("#r-x").onclick=()=>J(null);let Lt,Mt=(K,dt)=>{let ct=tn("#banner");ct.querySelector("small").textContent=K,ct.querySelector("b").textContent=dt,ct.classList.add("on"),clearTimeout(Lt),Lt=setTimeout(()=>ct.classList.remove("on"),3600)},ie=tn("#mini"),Pt=ie.getContext("2d");ie.width=ie.height=300;function ee(K){let ct=.7894736842105263,Y=h.position.x,ft=h.position.z;Pt.setTransform(1,0,0,1,0,0),Pt.fillStyle="#e8ebe2",Pt.fillRect(0,0,300,300),Pt.translate(150,175),Pt.rotate(K+Math.PI),Pt.scale(ct,ct),Pt.lineCap="round";let _t=new Set,Nt=[];for(let bt=-8;bt<=8;bt++)for(let It=-8;It<=8;It++)for(let Gt of V(Y+bt*P,ft+It*P))Gt.w.drive&&!_t.has(Gt)&&(_t.add(Gt),Nt.push(Gt));for(let[bt,It]of[["#a9b3b0",5],["#ffffff",1.5]])for(let Gt of[0,1]){Pt.strokeStyle=bt,Pt.beginPath();for(let Ct of Nt)Ct.w.w>8==!!Gt&&(Pt.moveTo(Ct.ax-Y,Ct.az-ft),Pt.lineTo(Ct.bx-Y,Ct.bz-ft));Pt.lineWidth=(Gt?11:6.5)+It,Pt.stroke()}if(F){Pt.strokeStyle="#7a4dff",Pt.lineWidth=8,Pt.beginPath(),Pt.moveTo(0,0);for(let It=F.i;It<F.P.length;It++)Pt.lineTo(F.P[It][0]-Y,F.P[It][1]-ft);Pt.stroke();let bt=F.P[F.P.length-1];Pt.fillStyle="#c8472f",Pt.beginPath(),Pt.arc(bt[0]-Y,bt[1]-ft,11,0,7),Pt.fill()}Pt.setTransform(1,0,0,1,150,175),Pt.fillStyle="#1b7fe0",Pt.strokeStyle="#fff",Pt.lineWidth=5,Pt.beginPath(),Pt.moveTo(0,-19),Pt.lineTo(14,15),Pt.lineTo(0,7),Pt.lineTo(-14,15),Pt.closePath(),Pt.stroke(),Pt.fill()}let W=K=>{let dt=new Ze(K);return dt.onBeforeCompile=ct=>{ni(ct),ct.fragmentShader=ct.fragmentShader.replace("#include <common>",`#include <common>
`+Fi).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*(.10+uNight*.75);`)},dt.customProgramCacheKey=()=>"ks-sign",dt},I=(K,dt,ct)=>{let Y=document.createElement("canvas");Y.width=K,Y.height=dt;let ft=Y.getContext("2d");ft.direction="rtl",ft.textAlign="center",ft.textBaseline="middle",ct(ft);let _t=new jn(Y);return _t.colorSpace=Je,_t.anisotropy=4,W({map:_t})},ut='"Segoe UI",Arial,sans-serif',Rt=(K,dt,ct,Y)=>{do K.font=`700 ${Y}px ${ut}`;while(K.measureText(dt).width>ct&&--Y>12)},vt=new qn(1,1),Dt=new Ze({color:7173752}),Ht=new Ze({color:9147030}),St=new Li(.045,.045,1,8),Tt=new hs(1,1,1);St.translate(0,.5,0);let qt=[],re=[],it=new Map;{let K=new Map;X.forEach(dt=>{if(!(!dt.drive||!dt.name))for(let ct=0;ct<dt.f.length;ct+=2){let Y=N.get(dt.f[ct]+","+dt.f[ct+1]);if(Y===void 0)continue;let ft=ct+2<dt.f.length?ct+2:ct-2,_t=K.get(Y);_t||K.set(Y,_t=new Map),_t.has(dt.name)||_t.set(dt.name,[Math.atan2(dt.f[ft]-dt.f[ct],dt.f[ft+1]-dt.f[ct+1]),dt.w])}});for(let[dt,ct]of K)if(ct.size>1){let Y=null,ft=Math.max(...[...ct.values()].map(_t=>_t[1]))/2;for(let _t of[2.6,4,6,8]){for(let Nt=0;Nt<8&&!Y;Nt++){let bt=m(dt)*6.28+Nt*.785,It=S[dt]+Math.sin(bt)*(ft+_t),Gt=D[dt]+Math.cos(bt)*(ft+_t);B(It,Gt,-1.1)&&!o(It,Gt)&&(Y=[It,Gt])}if(Y)break}Y&&qt.push({x:Y[0],z:Y[1],far:130,make:()=>{let _t=new _n,Nt=new de(St,Dt);return Nt.scale.set(1,3.1,1),_t.add(Nt),[...ct].slice(0,3).forEach(([bt,[It]],Gt)=>{let Ct=it.get(bt);Ct||it.set(bt,Ct=I(512,104,Xt=>{Xt.fillStyle="#f4f6f4",Xt.fillRect(0,0,512,104),Xt.fillStyle="#1c4f9c",Xt.fillRect(5,5,502,94),Xt.fillStyle="#fff",Rt(Xt,bt,470,58),Xt.fillText(bt,256,55)}));let he=2.92-Gt*.34;for(let Xt of[0,Math.PI]){let Yt=new de(vt,Ct),ge=It+Math.PI/2+Xt;Yt.scale.set(1.5,.3,1),Yt.position.set(Math.sin(It)*.8+Math.sin(ge)*.012,he,Math.cos(It)*.8+Math.cos(ge)*.012),Yt.rotation.y=ge,_t.add(Yt)}}),_t}})}}let wt=(K,dt)=>{let ct=null,Y=30;for(let ft=-1;ft<=1;ft++)for(let _t=-1;_t<=1;_t++)for(let Nt of a.get(Math.floor(K/30)+ft+","+(Math.floor(dt/30)+_t))||[])for(let bt=0;bt<Nt.length;bt++){let It=Nt[(bt+1)%Nt.length],Gt=Math.hypot((Nt[bt][0]+It[0])/2-K,(Nt[bt][1]+It[1])/2-dt);Gt<Y&&(Y=Gt,ct=Nt)}return ct},Ot=[];for(let K of f){if(K.c==="שכונות"||/wild_swimming/.test(K.t))continue;let dt=o(K.x,K.z,!0),ct=dt>=0?(a.get(Math.floor(K.x/30)+","+Math.floor(K.z/30))||[]).find(Gt=>Gt.n===dt):wt(K.x,K.z),Y=Wt(K.x,K.z),[ft,_t]=h0[K.c]||["","#1f5c4a"],Nt=/אוכל|קניות|בריאות|דלק/.test(K.c),bt=K.c==="תיירות וטבע",It=(Gt,Ct)=>I(Gt,Ct,he=>{he.fillStyle=bt?"#6b3f1d":Nt?_t:"#f3f1ea",he.fillRect(0,0,Gt,Ct),Nt||(he.strokeStyle=bt?"#fff":_t,he.lineWidth=6,he.strokeRect(7,7,Gt-14,Ct-14)),he.fillStyle=Nt||bt?"#fff":_t;let Xt=(ft?ft+" ":"")+K.n;Rt(he,Xt,Gt-50,Ct*.56),he.fillText(Xt,Gt/2,Ct*.54)});if(ct&&Y){let Gt=0;for(let Xt=0;Xt<ct.length;Xt++){let Yt=ct[Xt],ge=ct[(Xt+1)%ct.length];Gt+=Yt[0]*ge[1]-ge[0]*Yt[1]}let Ct=null,he=1e9;for(let Xt=0;Xt<ct.length;Xt++){let Yt=ct[Xt],ge=ct[(Xt+1)%ct.length],we=Math.hypot(ge[0]-Yt[0],ge[1]-Yt[1]);if(we<2.4)continue;let fe=(ge[0]-Yt[0])/we,Oe=(ge[1]-Yt[1])/we,Ye=Math.sign(Gt),vn=Oe*Ye,on=-fe*Ye,se=ci((K.x-Yt[0])*fe+(K.z-Yt[1])*Oe,1.3,we-1.3),pn=Yt[0]+fe*se,Ti=Yt[1]+Oe*se,Oi=Y[0]-pn,oi=Y[1]-Ti,fi=Math.hypot(Oi,oi)||1,ol=(Oi*vn+oi*on)/fi;if(o(pn+vn*1.2,Ti+on*1.2))continue;let ns=Math.hypot(pn-K.x,Ti-K.z)+fi*.6-ol*14;ns<he&&(he=ns,Ct={x:pn,z:Ti,nx:vn,nz:on,l:we,u:se,dx:fe,dz:Oe})}if(Ct){let Xt=n.b[ct.n],Yt=Xt?g(Xt):4,ge=Math.min(Ct.l*.92,ci(K.n.length*.36+1.2,2.6,7)),we=ge>4.5?.95:.8,fe=Math.min(3,Yt-.7);for(;Ot.some(on=>Math.hypot(on[0]-Ct.x,on[1]-Ct.z)<3&&Math.abs(on[2]-fe)<.9)&&fe<14;)fe+=1;Ot.push([Ct.x,Ct.z,fe]);let Oe=1e9,Ye=-1e9;for(let on of ct){let se=r(on[0],on[1]);Oe=Math.min(Oe,se),Ye=Math.max(Ye,se)}let vn=Math.max((Oe+Ye)/2+fe,r(Ct.x,Ct.z)+2.5);(Nt||bt||/ציבור/.test(K.c))&&re.push({x:Ct.x,z:Ct.z,nx:Ct.nx,nz:Ct.nz,place:K,building:ct.n}),qt.push({x:Ct.x,z:Ct.z,far:240,place:K,make:()=>{let on=new _n,se=Math.atan2(Ct.nx,Ct.nz),pn=new de(Tt,Ht);pn.scale.set(ge,we,.16),on.add(pn);let Ti=new de(vt,It(Math.round(ci(ge/we,2,8)*110),110));Ti.scale.set(ge*.985,we*.94,1),Ti.position.z=.085,on.add(Ti),on.rotation.y=se,on.position.set(Ct.nx*.1,vn-r(Ct.x,Ct.z),Ct.nz*.1);let Oi=new _n;return Oi.add(on),Oi}});continue}}if(Y&&Math.hypot(Y[0]-K.x,Y[1]-K.z)<160){let Gt=Math.hypot(K.x-Y[0],K.z-Y[1])||1,Ct=0,he=0,Xt=!1;for(let Yt=2.2;Yt<12&&!Xt;Yt+=1)Ct=Y[0]+(K.x-Y[0])/Gt*(Y[3]/2+Yt),he=Y[1]+(K.z-Y[1])/Gt*(Y[3]/2+Yt),Xt=B(Ct,he,-.9)&&!o(Ct,he);Xt&&qt.push({x:Ct,z:he,far:200,place:K,make:()=>{let Yt=new _n,ge=It(560,130);for(let we of[-1,1]){let fe=new de(St,Dt);fe.scale.set(1.3,2.5,1.3),fe.position.set(Math.sin(Y[2])*we,0,Math.cos(Y[2])*we),Yt.add(fe)}for(let we of[0,Math.PI]){let fe=new de(vt,ge),Oe=Y[2]+Math.PI/2+we;fe.scale.set(3,.72,1),fe.position.set(Math.sin(Oe)*.07,2.2,Math.cos(Oe)*.07),fe.rotation.y=Oe,Yt.add(fe)}return Yt}})}}function Wt(K,dt){let ct=1e9,Y=null;for(let ft=0;ft<7&&(!Y||ct>(ft-1)*P);ft++)for(let _t=-ft;_t<=ft;_t++)for(let Nt=-ft;Nt<=ft;Nt++)if(Math.max(Math.abs(_t),Math.abs(Nt))===ft)for(let bt of V(K+_t*P,dt+Nt*P)){if(!bt.w.drive)continue;let It=bt.bx-bt.ax,Gt=bt.bz-bt.az,Ct=ci(((K-bt.ax)*It+(dt-bt.az)*Gt)/(bt.len*bt.len),0,1),he=bt.ax+It*Ct,Xt=bt.az+Gt*Ct,Yt=Math.hypot(he-K,Xt-dt);Yt<ct&&(ct=Yt,Y=[he,Xt,Math.atan2(It,Gt),bt.w.w,bt])}return Y}for(let[K,dt]of[[2350,"ברוכים הבאים לקריית שמונה"],[-1750,"ברוכים הבאים לקריית שמונה"]]){let ct=null,Y=1e9;for(let ft of X)if(/^(trunk|primary)$/.test(ft.k)&&ft.drive)for(let _t=2;_t<ft.f.length;_t+=2){let Nt=Math.abs(ft.f[_t+1]/10-K)+Math.abs(ft.f[_t]/10+300)*.1;Nt<Y&&(Y=Nt,ct=[ft.f[_t]/10,ft.f[_t+1]/10,Math.atan2(ft.f[_t]-ft.f[_t-2],ft.f[_t+1]-ft.f[_t-1]),ft.w])}!ct||Y>700||(L.push(ct),qt.push({x:ct[0],z:ct[1],far:520,make:()=>{let ft=new _n,_t=ct[2],Nt=11,bt=new v,It=b("#d8cdb4"),Gt=b("#2d6b52"),Ct=Math.cos(_t),he=-Math.sin(_t),Xt=r(ct[0],ct[1]);for(let we of[-1,1]){let fe=Ct*Nt*we,Oe=he*Nt*we,Ye=r(ct[0]+fe,ct[1]+Oe)-Xt;bt.box(fe,Ye-.5,Oe,1.3,8,1.3,-_t,It,[4,1]),bt.box(fe,Ye+7.5,Oe,1.6,.3,1.6,-_t,Gt)}bt.box(0,6.1,0,Nt*2,1.7,.35,-_t,Gt);let Yt=new de(bt.geo(),A);Yt.castShadow=!0,ft.add(Yt);let ge=I(1400,150,we=>{we.fillStyle="#2d6b52",we.fillRect(0,0,1400,150),we.fillStyle="#f6efdc",Rt(we,dt,1200,92),we.fillText(dt,700,80)});for(let we of[0,Math.PI]){let fe=new de(vt,ge);fe.scale.set(15.5,1.66,1),fe.position.set(Math.sin(_t+we)*.19,6.95,Math.cos(_t+we)*.19),fe.rotation.y=_t+we,ft.add(fe)}return ft}}))}function $t(){let K=h.position.x,dt=h.position.z,ct=0;for(let Y of qt){let ft=Math.hypot(Y.x-K,Y.z-dt),_t=En&&ft<Y.far;if(_t&&!Y.g){if(ct>3)continue;ct++,Y.g=Y.make(),Y.g.position.x+=Y.x,Y.g.position.z+=Y.z,Y.g.position.y+=r(Y.x,Y.z),l.add(Y.g),p()}Y.g&&Y.g.visible!==_t&&(Y.g.visible=_t),Y.g&&ft>1500&&Y.place&&(l.remove(Y.g),Y.g.traverse(Nt=>{Nt.material?.map&&(Nt.material.map.dispose(),Nt.material.dispose())}),Y.g=null)}}let jt=Array.from({length:7},()=>{let K=document.createElement("div");return K.className="pin",K.innerHTML="<i></i><b></b><small></small>",tn("#labels").append(K),K}),ve=new tt;function zt(K,dt){tn("#banner").classList.contains("on")&&(K=!1),F&&innerWidth<760&&(dt+=120);let ct=innerWidth,Y=innerHeight,ft=[];if(K&&En)for(let bt of f){if(bt.c==="שכונות"||bt.c==="מבנים"||!bt.p)continue;let It=Math.hypot(bt.x-h.position.x,bt.z-h.position.z),Gt=F&&Math.hypot(F.p.x-bt.x,F.p.z-bt.z)<2;if((It<55||It>150+bt.p*55)&&!Gt||(ve.set(bt.x,bt.y+2,bt.z).project(c),ve.z>1||Math.abs(ve.x)>(innerWidth<760?.74:.93)))continue;let Ct=Math.max(dt+58,(1-ve.y)*Y/2);Ct>Y*.62||ft.push([Gt?1e6:bt.p*160-It,bt,(ve.x+1)*ct/2,Ct,It,Gt])}ft.sort((bt,It)=>It[0]-bt[0]);let _t=[],Nt=0;for(let[,bt,It,Gt,Ct,he]of ft){if(Nt>=(w?3:4))break;let Xt=Math.max(26,bt.n.length*4.1);if(_t.some(fe=>Math.abs(fe[0]-It)<fe[2]+Xt&&Math.abs(fe[1]-Gt)<62))continue;_t.push([It,Gt,Xt]);let Yt=jt[Nt++],[ge,we]=h0[bt.c]||["","#1f5c4a"];Yt.p!==bt&&(Yt.p=bt,Yt.children[0].textContent=ge||bt.n[0],Yt.children[1].textContent=bt.n),Yt.children[0].style.background=he?"#7a4dff":we,Yt.children[2].textContent=Ft(Ct),Yt.style.opacity=he?1:ci((150+bt.p*55-Ct)/60,0,1),Yt.style.transform=`translate(${It.toFixed(1)}px,${Gt.toFixed(1)}px) translate(-50%,-100%)`,Yt.style.display="block"}for(;Nt<7;Nt++)jt[Nt].style.display="none"}let Ae=Ff(zm(),.34),me=Ae.onBeforeCompile;Ae.onBeforeCompile=K=>{me(K),K.uniforms.uTime=Ut.time,K.uniforms.uHP=Ut.hp,K.vertexShader=K.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;uniform vec4 uHP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{vec3 o=instanceMatrix[3].xyz;float h=position.y*position.y*4.;transformed.x+=h*(sin(uTime*1.9+o.x*.35+o.z*.2)*.05+sin(uTime*5.3+o.x*2.)*.018);vec2 d=o.xz-uHP.xy;float n=exp(-dot(d,d)*.16);transformed.y*=1.-.72*n;}`)},Ae.customProgramCacheKey=()=>"ks-grass";let Zt=w?26:42,Re=w?1.35:.95,cn=w?900:4200,mi=(()=>{let K=[];for(let Y=0;Y<3;Y++){let ft=Y*1.047;K.push({at:new tt(Math.cos(Y*2.1)*.07,.23,Math.sin(Y*2.1)*.07),dir:new tt(Math.sin(ft),0,Math.cos(ft)),nrm:new tt(0,1,0),s:.24,w:.3,tint:1})}let dt=Of(K),ct=dt.attributes.uv;for(let Y=0;Y<ct.count;Y++)ct.setX(Y,ct.getX(Y)*2);return dt})(),nl=(()=>{let K=[];for(let dt=0;dt<16;dt++){let ct=1-(dt+.5)/16,Y=Math.sqrt(1-ct*ct),ft=dt*2.4,_t=new tt(Math.cos(ft)*Y,ct,Math.sin(ft)*Y);K.push({at:_t.clone().multiplyScalar(.42).add(new tt(0,.2,0)),dir:_t,nrm:_t.clone().add(new tt(0,.5,0)),s:.42,roll:dt,tint:.55+ct*.4})}return Of(K)})(),$i=new yn(mi,Ae,cn),Bs=new yn(nl,Ff(Om()),130),Ji=new xe,ks=new We,ji=new We,Hs=new tt(0,1,0),rr=new tt,or=new tt,ar=new tt,Ur=new ae;for(let K of[$i,Bs])K.frustumCulled=!1,K.visible=!1,K.receiveShadow=!0,K.setColorAt(0,Ur),l.add(K);let il=n.a.filter(K=>/parking|water|pool|pitch|playground|track/.test(K[0])).map(K=>{let dt=K[2],ct=1e9,Y=-1e9,ft=1e9,_t=-1e9;for(let Nt=0;Nt<dt.length;Nt+=2)ct=Math.min(ct,dt[Nt]),Y=Math.max(Y,dt[Nt]),ft=Math.min(ft,dt[Nt+1]),_t=Math.max(_t,dt[Nt+1]);return{r:dt,x0:ct,x1:Y,z0:ft,z1:_t}}),lr=(K,dt,ct)=>{let Y=!1;for(let ft=0,_t=K.length-2;ft<K.length;_t=ft,ft+=2)K[ft+1]>ct!=K[_t+1]>ct&&dt<(K[_t]-K[ft])*(ct-K[ft+1])/(K[_t+1]-K[ft+1])+K[ft]&&(Y=!Y);return Y},Oo=1e9,zo=1e9;function sl(){let K=h.position.x,dt=h.position.z;if(Math.hypot(K-Oo,dt-zo)<5)return;Oo=K,zo=dt;let ct=il.filter(It=>It.x1/10>K-Zt&&It.x0/10<K+Zt&&It.z1/10>dt-Zt&&It.z0/10<dt+Zt),Y=0,ft=0,_t=Math.floor((K-Zt)/Re),Nt=Math.floor((dt-Zt)/Re),bt=Math.ceil(2*Zt/Re);for(let It=_t;It<_t+bt;It++)for(let Gt=Nt;Gt<Nt+bt;Gt++){let Ct=m(It*1.37+Gt*57.31),he=m(It*7.7+Gt*3.1),Xt=m(Math.floor(It/6)*3.3+Math.floor(Gt/6)*9.1);if(Ct>.35+Xt*.6)continue;let Yt=(It+he)*Re,ge=(Gt+Ct*1.3%1)*Re,we=Math.hypot(Yt-K,ge-dt);if(we>Zt||!B(Yt,ge,.12)||o(Yt,ge)||et(Yt,ge)||ct.some(Ye=>lr(Ye.r,Yt*10,ge*10)))continue;let fe=Math.min(1,(Zt-we)/9),Oe=r(Yt,ge);if(he>.986&&ft<130&&B(Yt,ge,.6)){let Ye=(.8+Ct*1.6)*fe;Bs.setMatrixAt(ft,Ji.compose(rr.set(Yt,Oe-.1,ge),ks.setFromAxisAngle(Hs,Ct*6),or.set(Ye*(.8+Ct*.7),Ye*(.55+he*Ct*.5),Ye*(1.3-Ct*.5)))),Bs.setColorAt(ft++,Ur.setHSL(.16+Ct*.1,.22,.55+Ct*.2))}else if(Y<cn){let Ye=(.55+he*he*1.25)*fe,vn=Xt;$i.setMatrixAt(Y,Ji.compose(rr.set(Yt,Oe-.04,ge),ks.setFromAxisAngle(Hs,Ct*9),or.set(Ye*1.15,Ye*(.6+vn*.6),Ye*1.15))),$i.setColorAt(Y++,Ur.setHSL(.1+vn*.09+he*.03,.2+vn*.14,.4+Ct*.28-vn*.14))}}$i.count=Y,Bs.count=ft;for(let It of[$i,Bs])It.instanceMatrix.needsUpdate=!0,It.instanceColor.needsUpdate=!0}let Fr=w?8:14,Qi=new yn(E,x,Fr),rl=new qn(2.7,5.4);rl.rotateX(-Math.PI/2);let Gs=new yn(rl,new gn({map:So(),transparent:!0,opacity:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-16}),Fr);for(let K of[Qi,Gs])K.frustumCulled=!1,K.visible=!1,l.add(K);let O=["#f2f2ef","#d9dbdc","#9fa5aa","#44494e","#1d2124","#9b3328","#2d4f77","#c9b99c"].map(b),ot=Array.from({length:Fr},(K,dt)=>{Qi.setColorAt(dt,O[dt*5%8]);let ct={on:!1,vx:0,vz:0,kx:0,kz:0,kr:0,ko:0,stun:0,ph:0,pt:0};return ct.bump=(Y,ft)=>{ct.kx+=Y*.8,ct.kz+=ft*.8,ct.kr=ci(ct.kr+(Math.random()-.5)*Math.hypot(Y,ft)*.5,-2.5,2.5),ct.stun=2.2,ct.v=0},ct}),yt=[],gt=new Wn(new Float32Array(Fr*2),2);Qi.geometry=E.clone(),Qi.geometry.setAttribute("ib",gt);function xt(){if(yt.length=0,En){for(let K of ot)if(K.on)for(let dt of[-1.2,1.2])yt.push([K.X+Math.sin(K.H)*dt,K.Z+Math.cos(K.H)*dt,.9,K])}return yt}function Kt(K,dt){let ct=h.position.x,Y=h.position.z;for(let ft=0;ft<14;ft++){let _t=Math.random()*6.283,Nt=(dt?45:110)+Math.random()*130,bt=V(ct+Math.sin(_t)*Nt,Y+Math.cos(_t)*Nt).filter(Ct=>Ct.w.drive&&Ct.w.k!=="service"&&Ct.len>6);if(!bt.length)continue;let It=bt[Math.random()*bt.length|0],Gt=!It.w.one&&Math.random()<.5;if(Object.assign(K,{on:!0,a:Gt?It.b:It.a,b:Gt?It.a:It.b,d:Math.random()*It.len,w:It.w,v:7,h:null,kx:0,kz:0,kr:0,ko:0,ox:0,oz:0,stun:0,next:void 0,one:It.w.one}),ce(K,1),ot.some(Ct=>Ct!==K&&Ct.on&&Math.hypot(Ct.x-K.x,Ct.z-K.z)<14)||Math.hypot(K.x-ct,K.z-Y)<30){K.on=!1;continue}return}K.on=!1}function ce(K,dt){let ct=S[K.b]-S[K.a],Y=D[K.b]-D[K.a],ft=Math.hypot(ct,Y)||1,_t=K.one?0:Math.min(2,K.w.w*.2),Nt=S[K.a]+ct/ft*K.d-Y/ft*_t,bt=D[K.a]+Y/ft*K.d+ct/ft*_t,It=Math.atan2(ct,Y);K.h===null?(K.X=K.x=Nt,K.Z=K.z=bt,K.H=K.h=It):(K.x+=(Nt-K.x)*dt,K.z+=(bt-K.z)*dt,K.h+=Eo(It-K.h)*dt)}let Jt=new tt(1,0,0);function Qt(K){let dt=h.position.x,ct=h.position.z;ot.forEach((Y,ft)=>{if(Y.on&&Math.hypot(Y.x-dt,Y.z-ct)>290&&(Y.on=!1),!Y.on&&Math.random()<.08&&Kt(Y),!Y.on){Ji.makeScale(0,0,0),Qi.setMatrixAt(ft,Ji),Gs.setMatrixAt(ft,Ji);return}let _t=Ah(Y.w.k)/3.6*.72,Nt=Math.sin(Y.h),bt=Math.cos(Y.h),It=(fe,Oe)=>{let Ye=fe-Y.x,vn=Oe-Y.z,on=Ye*Nt+vn*bt,se=Math.abs(Ye*bt-vn*Nt);on>0&&on<6+Y.v*1.5&&se<1.9&&(_t=Math.min(_t,Math.max(0,(on-6.2)*.8)))};It(dt,ct);for(let fe of ot)fe!==Y&&fe.on&&It(fe.x,fe.z);let Gt=Math.hypot(S[Y.b]-S[Y.a],D[Y.b]-D[Y.a]);if(Y.next===void 0||Y.next.from!==Y.b){let fe=M[Y.b].filter(Ye=>Ye.to!==Y.a&&Ye.w.k!=="service"),Oe=fe.length?fe[Math.random()*fe.length|0]:null;Y.next={from:Y.b,e:Oe,a:Oe?Math.abs(Eo(Math.atan2(S[Oe.to]-S[Y.b],D[Oe.to]-D[Y.b])-Math.atan2(S[Y.b]-S[Y.a],D[Y.b]-D[Y.a]))):3}}Y.next.a>.5&&(_t=Math.min(_t,4+Math.max(0,Gt-Y.d)*.35)),Y.stun>0&&(Y.stun-=K,_t=0);let Ct=Y.v;Y.v+=ci(_t-Y.v,-9*K,2.6*K);let he=(Y.v-Ct)/Math.max(K,.004);if(Y.br=(Y.br||0)+((he<-.6||Y.v<.4?1:0)-(Y.br||0))*.25,Y.pt+=(ci(-he*.006,-.02,.045)-Y.pt)*(1-Math.exp(-K*7)),Y.ph+=Y.v*K/.335,Y.d+=Y.v*K,Y.d>=Gt){let fe=Y.next.e;fe?(Y.d-=Gt,Y.a=Y.b,Y.b=fe.to,Y.w=fe.w,Y.one=fe.w.one):Y.on=!1}ce(Y,1-Math.exp(-K*(3+Y.v*.35)));let Xt=Math.exp(-K*3.2);if(Y.kx*=Xt,Y.kz*=Xt,Y.kr*=Xt,Y.ox+=Y.kx*K,Y.oz+=Y.kz*K,Y.ko+=Y.kr*K,Y.stun<=0){let fe=Math.exp(-K*.9);Y.ox*=fe,Y.oz*=fe,Y.ko*=fe}let Yt=Y.X,ge=Y.Z;Y.X=Y.x+Y.ox,Y.Z=Y.z+Y.oz,Y.H=Y.h+Y.ko,Yt!==void 0&&K>0&&(Y.vx=ci((Y.X-Yt)/K,-25,25),Y.vz=ci((Y.Z-ge)/K,-25,25)),gt.setXY(ft,Y.br,Y.ph);let we=r(Y.X,Y.Z);ar.set(r(Y.X-1.5,Y.Z)-r(Y.X+1.5,Y.Z),3,r(Y.X,Y.Z-1.5)-r(Y.X,Y.Z+1.5)).normalize(),ks.setFromUnitVectors(Hs,ar).multiply(ji.setFromAxisAngle(Hs,Y.H)).multiply(ji.setFromAxisAngle(Jt,Y.pt)),Qi.setMatrixAt(ft,Ji.compose(rr.set(Y.X,we+.19,Y.Z),ks,or.set(1,.97+ft%4*.06,1))),Gs.setMatrixAt(ft,Ji.compose(rr.set(Y.X,we+.22,Y.Z),ks,or.set(1,1,1)))}),gt.needsUpdate=Qi.instanceMatrix.needsUpdate=Gs.instanceMatrix.needsUpdate=!0}let oe={x:0,y:0,gas:0,brake:0,hand:0,boost:0,touch:!1},_e=tn("#zone"),Ie=tn("#stick"),pe=tn("#stick i"),Pe=null,nn=0,$e=0,Xe=56;_e.addEventListener("pointerdown",K=>{K.preventDefault(),Pe=K.pointerId;try{_e.setPointerCapture(Pe)}catch{}let dt=_e.getBoundingClientRect();nn=ci(K.clientX,dt.left+70,dt.right-60),$e=ci(K.clientY,dt.top+60,dt.bottom-64),Ie.style.left=nn-dt.left+"px",Ie.style.top=$e-dt.top+"px",Ie.classList.add("on"),Tn(K)});let Tn=K=>{if(K.pointerId!==Pe)return;let dt=(K.clientX-nn)/Xe,ct=($e-K.clientY)/Xe,Y=Math.hypot(dt,ct);Y>1&&(dt/=Y,ct/=Y),pe.style.transform=`translate(${dt*Xe}px,${-ct*Xe}px)`;let ft=(_t,Nt)=>Math.abs(_t)<Nt?0:(_t-Math.sign(_t)*Nt)/(1-Nt);oe.x=Math.sign(dt)*Math.pow(Math.abs(ft(dt,.07)),1.25),oe.y=ft(ct,.42),oe.touch=!0,p()},ue=K=>{K.pointerId===Pe&&(Pe=null,oe.x=oe.y=0,pe.style.transform="",Ie.classList.remove("on"),Ie.style.left=Ie.style.top="",p())};_e.addEventListener("pointermove",Tn);for(let K of["pointerup","pointercancel"])_e.addEventListener(K,ue);for(let[K,dt]of[["#gas","gas"],["#brk","brake"],["#hnd","hand"],["#bst","boost"]]){let ct=tn(K),Y=ft=>_t=>{if(_t.preventDefault(),ft)try{ct.setPointerCapture(_t.pointerId)}catch{}oe[dt]=ft,ct.classList.toggle("on",!!ft),oe.touch=!0,p()};ct.addEventListener("pointerdown",Y(1));for(let ft of["pointerup","pointercancel"])ct.addEventListener(ft,Y(0))}for(let K of["contextmenu","touchstart"])for(let dt of[_e,tn("#gas"),tn("#brk"),tn("#hnd"),tn("#bst")])dt.addEventListener(K,ct=>ct.preventDefault(),{passive:!1});let En=!1,Ve=0,ts=0,An=null,Vs="",es=f.filter(K=>K.c==="שכונות"&&!/^קרי?ית שמונה$/.test(K.n));function vs(K,dt,ct){k.value=ct/1400%1;let Y=h.position.x,ft=h.position.z,_t=$();if(Qt(K),sl(),F){let Nt=F,bt=1e9,It=Nt.i,Gt=0;for(let Ct=Math.max(1,Nt.i-2);Ct<Math.min(Nt.P.length,Nt.i+14);Ct++){let[he,Xt]=Nt.P[Ct-1],[Yt,ge]=Nt.P[Ct],we=Yt-he,fe=ge-Xt,Oe=we*we+fe*fe,Ye=Oe?ci(((Y-he)*we+(ft-Xt)*fe)/Oe,0,1):0,vn=Math.hypot(he+we*Ye-Y,Xt+fe*Ye-ft);vn<bt&&(bt=vn,It=Ct,Gt=Ye)}if(Nt.i=It,Nt.s=Nt.S[It-1]+(Nt.S[It]-Nt.S[It-1])*Gt,Nt.off=bt>20?Nt.off+K:0,Nt.off>1.3){let Ct=Nt.p;J(Ct,!0),F&&lt("מחשב מסלול מחדש")}else Nt.len-Nt.s<18&&Math.abs(dt)<14&&(Mt("הגעתם",Nt.p.n),lt(`הגעתם אל ${Nt.p.n}`),J(null))}if(ct-Ve>110&&(Ve=ct,ee(_t),Bt()),ct-ts>350){ts=ct,$t();let Nt=U(Y,ft,_t),bt=Nt&&Nt.d<Nt.s.w.w/2+4?Nt.s.w:null,It=bt?bt.name||(bt.ref?"כביש "+bt.ref:bt.k==="service"?"דרך שירות":"רחוב ללא שם"):"מחוץ לכביש";It!==An&&(An=It,tn("#street").textContent=It);let Gt=bt?Ah(bt.k):0;tn("#limit").textContent=Gt||"–",tn("#gauge").classList.toggle("over",!!Gt&&Math.abs(dt)*3.6>Gt+8);let Ct=null,he=420;for(let Xt of es){let Yt=Math.hypot(Xt.x-Y,Xt.z-ft);Yt<he&&(he=Yt,Ct=Xt.n)}Ct&&Ct!==Vs&&(Vs=Ct,Mt("נכנסים אל",Ct));for(let Xt of ht)if(!pt[Xt.n]&&Math.hypot(Xt.p.x-Y,Xt.p.z-ft)<95){pt[Xt.n]=1;try{localStorage.setItem("ks-stops",JSON.stringify(pt))}catch{}let Yt=ht.length-At().length;Mt(Yt===ht.length?"השלמתם את המסע בעיר!":`תחנה ${Yt} מתוך ${ht.length} במסע בעיר`,Xt.n),navigator.vibrate?.(60),Bt()}}}function He(K){En=K;for(let dt of[$i,Bs,Qi,Gs])dt.visible=K;if(Z&&(Z.visible=K),K)Oo=1e9,Vs="",ot.forEach(dt=>{dt.on=!1,Kt(dt,!0)}),Bt();else{$t();for(let dt of jt)dt.style.display="none";st(),oe.x=oe.y=oe.gas=oe.brake=0}}return{input:oe,segsAt:V,nearSeg:Wt,doors:re,movers:xt,road:U,clear:B,step:vs,set:He,setDest:J,drawPins:zt,signs:$t,jobs:qt,stops:ht,T_:ot,gates:L,get route(){return F}}}var tn,ci,Eo,ob,Ah,h0,ab,f0=mn(()=>{Dn();Si();tn=n=>document.querySelector(n),ci=(n,t,e)=>Math.max(t,Math.min(e,n)),Eo=n=>Math.atan2(Math.sin(n),Math.cos(n)),ob={trunk:80,trunk_link:60,primary:70,primary_link:50,living_street:20,service:30},Ah=n=>ob[n]||50,h0={אוכל:["🍴","#c8472f"],קניות:["🛍️","#b0417e"],בריאות:["✚","#1f8f5c"],חינוך:["🎓","#2a64b8"],דת:["","#7a5a2e"],דלק:["⛽","#c77a12"],"שירותי ציבור":["🏛️","#33557a"],"תיירות וטבע":["⛰️","#7a4a22"],"פארקים וספורט":["🌳","#3c7a35"],תעשייה:["🏭","#5d6670"],מבנים:["🏢","#5d6670"],שכונות:["🏘️","#1f5c4a"]},ab=[[/תחנה מרכזית/,"התחנה המרכזית"],[/עיריית/,"העירייה"],[/היכל התרבות/,"היכל התרבות"],[/טגארט/,"מצודת טגארט"],[/שוק עירוני/,"השוק העירוני"],[/רכבל|מצוק רמים-אתר/,"הרכבל"],[/לתולדות העיר/,"המוזיאון לתולדות העיר"],[/האריה השואג/,"האריה השואג"]]});function d0({D:n,ground:t,hit:e,cells:i,road:s,wood:r,rails:o,parked:a,hs:l,X0:c,Z0:h,X1:f,Z1:u,small:p}){let d=new Map,_=(C,N,S,D,M)=>{for(let T=Math.floor(C/8);T<=S/8;T++)for(let L=Math.floor(N/8);L<=D/8;L++){let H=Yf(T,L),X=d.get(H);X||d.set(H,X=[]),X.push(M)}},m=(C,N,S)=>{let D=s(C,N);return!D||D.d>D.s.w.w/2+S-.25},g=(C,N,S,D)=>{m(C,N,S)&&_(C-S,N-S,C+S,N+S,{x:C,z:N,r:S,kind:D})},w=(C,N,S,D,M,T)=>{let L=Math.max(1,Math.ceil(Math.hypot(S-C,D-N)/3));for(let H=0;H<L;H++){let X=C+(S-C)*H/L,V=N+(D-N)*H/L,U=C+(S-C)*(H+1)/L,R=N+(D-N)*(H+1)/L;m((X+U)/2,(V+R)/2,M)&&_(Math.min(X,U)-M,Math.min(V,R)-M,Math.max(X,U)+M,Math.max(V,R)+M,{ax:X,az:V,bx:U,bz:R,r:M,kind:T})}};for(let[C,N,S,D]of n.wl)w(C/10,N/10,S/10,D/10,.14,"wall");for(let[C,N]of n.lp)g(C/10,N/10,.1,"pole");for(let[C,N,S,D]of r)D!==5&&S>.28&&g(C,N,Math.min(.42,.24*S+.05),"tree");for(let C of o)C.length===2?g(C[0],C[1],.14,"pole"):w(C[0],C[1],C[2],C[3],.1,"rail");for(let[C,N,S]of a)for(let D of[-1.25,0,1.25]){let M=C+Math.sin(S)*D,T=N+Math.cos(S)*D;_(M-.88,T-.88,M+.88,T+.88,{x:M,z:T,r:.86,kind:"car"})}let A=new Set;for(let C of n.r){let N=C[7];if(/trunk|primary|secondary|tertiary|residential|unclassified|living_street|service/.test(C[0]))for(let S=2;S<N.length;S+=2){let D=Math.hypot(N[S]-N[S-2],N[S+1]-N[S-1])/10,M=Math.ceil(D/4);for(let T=0;T<=M;T++){let L=e((N[S-2]+(N[S]-N[S-2])*T/M)/10,(N[S-1]+(N[S+1]-N[S-1])*T/M)/10,!0);L>=0&&A.add(L)}}}let v=[];for(let C of n.r)if(C[3]===1){let N=C[7],S=N.length,D=Math.hypot(N[S-2]-N[0],N[S-1]-N[1])/10;D>1&&v.push({ax:N[0]/10,az:N[1]/10,dx:(N[S-2]-N[0])/10/D,dz:(N[S-1]-N[1])/10/D,L:D,w:C[1]/2,y0:t(N[0]/10,N[1]/10),y1:t(N[S-2]/10,N[S-1]/10)})}function b(C,N){let S=t(C,N)+.19;for(let D of v){let M=C-D.ax,T=N-D.az,L=M*D.dx+T*D.dz;L>0&&L<D.L&&Math.abs(M*D.dz-T*D.dx)<D.w&&(S=Math.max(S,D.y0+(D.y1-D.y0)*L/D.L+.31))}return S+(x.lift?x.lift(C,N):0)}let E=[],x={nx:0,nz:0,d:0,kind:"",who:null},y=(C,N,S,D,M)=>{S>x.d&&(x.nx=C,x.nz=N,x.d=S,x.kind=D,x.who=M||null)};function z(C,N,S,D){x.d=0,x.who=null;for(let T of d.get(Yf(Math.floor(C/8),Math.floor(N/8)))||[])P(T,C,N,S);for(let[T,L]of[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]]){let H=C+T*S,X=N+L*S,V=Math.floor(H/8),U=Math.floor(X/8);if(V!==Math.floor(C/8)||U!==Math.floor(N/8))for(let R of d.get(Yf(V,U))||[])P(R,C,N,S)}let M=[];for(let T of[-S,S])for(let L of[-S,S])for(let H of i.get(Math.floor((C+T)/30)+","+Math.floor((N+L)/30))||[]){if(M.includes(H)||A.has(H.n))continue;M.push(H);let X=!1,V=1e9,U=0,R=0;for(let et=0,B=H.length-1;et<H.length;B=et++){let[G,F]=H[B],[j,k]=H[et];k>N!=F>N&&C<(G-j)*(N-k)/(F-k)+j&&(X=!X);let Z=j-G,st=k-F,J=Math.max(0,Math.min(1,((C-G)*Z+(N-F)*st)/(Z*Z+st*st||1))),nt=C-G-Z*J,q=N-F-st*J,$=Math.hypot(nt,q);$<V&&(V=$,U=nt,R=q)}if(X){let et=V||1;y(-U/et,-R/et,V+S,"building")}else V<S&&V>0&&y(U/V,R/V,S-V,"building")}for(let T of E)for(let[L,H,X,V]of T()){if(V===D)continue;let U=C-L,R=N-H,et=Math.hypot(U,R);et<S+X&&et>0&&y(U/et,R/et,S+X-et,"mover",V)}return C-S<c&&y(1,0,c-C+S,"edge"),C+S>f&&y(-1,0,C+S-f,"edge"),N-S<h&&y(0,1,h-N+S,"edge"),N+S>u&&y(0,-1,N+S-u,"edge"),x.d>0?x:null}function P(C,N,S,D){let M,T;if(C.ax===void 0)M=N-C.x,T=S-C.z;else{let H=C.bx-C.ax,X=C.bz-C.az,V=Math.max(0,Math.min(1,((N-C.ax)*H+(S-C.az)*X)/(H*H+X*X||1)));M=N-C.ax-H*V,T=S-C.az-X*V}let L=Math.hypot(M,T);L<D+C.r&&(L>1e-4?y(M/L,T/L,D+C.r-L,C.kind):y(1,0,D+C.r,C.kind))}return{get lift(){return x.lift},set lift(C){x.lift=C},push:z,height:b,ground:t,road:s,movers:E,hit:e,open:A}}var Yf,p0=mn(()=>{Yf=(n,t)=>n*100003+t});var zn,lb,cb,Rh,m0=mn(()=>{zn=(n,t,e)=>Math.max(t,Math.min(e,n)),lb=n=>Math.atan2(Math.sin(n),Math.cos(n)),cb={wb:2.66,half:1.33,body:.93,inertia:1.75,grip:1.28,power:128,push:7.4,brake:12,drag:.0011,lock:.6,tops:[13,21,30,40,51,64]},Rh=class{constructor(t,e=cb){this.w_=t,this.s=e,this.place(0,0,0),this.onHit=null}place(t,e,i){Object.assign(this,{x:t,z:e,h:i,u:0,v:0,r:0,y:this.w_.height(t,e),vy:0,heave:0,steer:0,in:0,gas:0,gear:0,rpm:.12,shift:0,pitch:0,pv:0,roll:0,rv:0,nx:0,ny:1,nz:0,slip:0,skid:0,beta:0,air:0,off:!1,ax:0,ay:0,boost:this.boost??.6,boosting:!1,drift:0,hand:!1,braking:!1,rev:!1}),this.prev={x:t,z:e,h:i,y:this.y,heave:0,pitch:0,roll:0,steer:0}}step(t,e){let i=this.s,s=this.w_;for(let ht in this.prev)this.prev[ht]=this[ht];let r=s.road(this.x,this.z,this.h);this.off=!r||r.d>r.s.w.w/2+2.2,this.rd=r;let o=e.analog?14:Math.abs(e.steer)<.01||e.steer*this.in<0?7.5:4.4;this.in+=zn(e.steer-this.in,-o*t,o*t),this.gas+=zn(e.gas-this.gas,-9*t,5*t);let a=this.gas,l=e.brake,c=Math.abs(this.u);this.hand=!!e.hand,this.stop=c<.5&&e.brake>.05?(this.stop||0)+t:this.u<-.3&&e.brake>.05?1:0,this.stop>.22&&(this.rev=!0),(e.gas>.05||this.u>1.5)&&(this.rev=!1);let h=this.rev&&l>.05;this.braking=l>.05&&!h||this.hand&&c>.5;let f=(this.off?.74:1)*(1-.17*(s.wet||0)),u=i.grip*f*(this.air?.05:1),p=Math.hypot(this.u,this.v);this.beta=p>3?Math.atan2(this.v,Math.max(.1,this.u)):0;let d=Math.min(i.lock,Math.atan(i.wb*u*9.81*.92/Math.max(1,this.u*this.u))+.075),_=this.in*d;if(this.u>5&&Math.abs(this.beta)>.1)_+=(this.beta-Math.sign(this.beta)*.1)*.68;else if(e.assist&&Math.abs(e.steer)<.04&&this.u>5&&r&&!this.off&&r.s.w.k!=="service"){let ht=lb(r.a-this.h);Math.abs(ht)<.6&&(_+=zn(ht*.42,-.05,.05)*e.assist)}this.steer+=(zn(_,-i.lock,i.lock)-this.steer)*(1-Math.exp(-t*16)),this.boosting=!!e.boost&&this.boost>.01&&a>.1&&!h,this.boosting?this.boost=Math.max(0,this.boost-t*.24):this.boost=Math.min(1,this.boost+t*.018),this.shift=Math.max(0,this.shift-t);let m=this.gas*Math.min(i.push*Math.min(1,f+.1),i.power/Math.max(6,this.u))*(this.shift>0?.35:1);this.boosting&&(m+=5.5),h&&(m=-4.6*l*(this.u>-9?1:0)),this.air&&(m=0);let g=i.tops,w=g[this.gear];this.u>w*.97&&this.gear<5?(this.gear++,this.shift=.16):this.gear&&this.u<g[this.gear-1]*.68&&(this.gear--,this.shift=.08);let A=zn(h?c/9*.6+.15:c/w*.97,.12+a*.1,1);this.rpm+=(A-this.rpm)*(1-Math.exp(-t*(this.shift?22:14)));let v=(this.braking&&!this.hand?l*i.brake*Math.min(1,u):0)+(this.hand?4.6*f:0)+.22+(a<.05&&!h?.75:0)+(this.off?.7+c*.045:0)+i.drag*c*c;this.air&&(v=0);let b=i.half,E=Math.max(2.5,c),x=zn(Math.abs(m)/(u*9.81+.1),0,1),y=u*9.81*.5,z=y*1.06*(this.hand?.3:Math.sqrt(1-.45*x*x))*(Math.abs(this.beta)>.2&&a>.5&&this.in*this.beta<-.05?.76:1),P=Math.sign(this.u)||1,C=Math.atan2(this.v+b*this.r,E)-this.steer*P,N=Math.atan2(this.v-b*this.r,E),S=ht=>Math.sin(1.42*Math.atan(9.5*ht)),D=-y*S(C),M=-z*S(N),T=1.4,L=Math.sin(this.h),H=Math.cos(this.h),X=s.height(this.x+L*b,this.z+H*b),V=s.height(this.x-L*b,this.z-H*b),U=s.height(this.x+H*.8,this.z-L*.8),R=s.height(this.x-H*.8,this.z+L*.8),et=(X-V)/(2*b),B=(U-R)/1.6,G=c<.5&&a<.05&&!h,F=this.u,j=m-D*Math.sin(this.steer)*P*.55+this.v*this.r-(G||this.air?0:9.81*zn(et,-.35,.35)*.8);this.u+=j*t;let k=v*t;this.u=Math.abs(this.u)<=k&&!(h||a>.05)?0:this.u-Math.sign(this.u)*k,G&&(this.u=0),this.v+=(D*Math.cos(this.steer)+M-this.u*this.r)*t,this.r+=(b*D*Math.cos(this.steer)-b*M)/i.inertia*t,this.r*=1-(this.hand?.7:2.1)*t;let Z=this.u<0&&Math.abs(this.v)<4?1:1-zn((c-1.5)/4,0,1);if(Z>0){let ht=this.u*Math.tan(this.steer)/i.wb;this.r+=(ht-this.r)*Z,this.v+=(ht*b*0-this.v)*Z}this.ax=(this.u-F)/t,this.ay=this.u*this.r,this.slip=Math.max(Math.abs(N)*Math.min(1,c/6),this.hand&&c>2?.5:0);let st=this.air?0:zn((Math.abs(N)-.15)*4,0,1)*zn(c/7,0,1);this.skid=Math.max(st,this.hand?zn(c/8,0,1):0,this.braking&&l>.8?zn((c-8)/20,0,.6):0,!this.off&&a>.9&&c<5&&this.u>.3?.45:0),this.drift=Math.abs(this.beta)>.2&&p>7&&!this.air?this.drift+t:0,this.drift&&(this.boost=Math.min(1,this.boost+t*.16)),this.h+=this.r*t,this.x+=(Math.sin(this.h)*this.u+Math.cos(this.h)*this.v)*t,this.z+=(Math.cos(this.h)*this.u-Math.sin(this.h)*this.v)*t,this.contact(t);let J=(X+V+U+R)/4,nt=this.gy0===void 0?0:zn((J-this.gy0)/t,-12,12);this.gy0=J,this.gv=(this.gv||0)+(nt-(this.gv||0))*(1-Math.exp(-t*30));let q=this.y-J;Math.abs(q)>3&&(this.y=J,this.vy=0),q>.13?(this.vy-=9.81*1.25*t,this.air+=t):(this.air>.25&&this.vy<-2.2&&this.onHit?.(Math.min(6,-this.vy),"land"),this.air=0,this.vy+=(-q*190-(this.vy-this.gv)*15)*t,this.off&&c>3?this.vy+=Math.sin(this.x*3.1+this.z*2.3)*Math.min(1,c/14)*26*t:c>3&&(this.vy+=Math.sin(this.x*1.7+this.z*2.1)*Math.min(1,c/25)*5*t)),this.y+=this.vy*t,this.y<J-.09&&(this.y=J-.09,this.vy=Math.max(this.vy,this.gv)),this.heave=zn(this.y-J,-.09,.07);let $=zn(-this.ax*.0052,-.05,.055),at=zn(this.ay*.0062,-.075,.075);this.pv+=(($-this.pitch)*120-this.pv*11)*t,this.pitch+=this.pv*t,this.rv+=((at-this.roll)*105-this.rv*10)*t,this.roll+=this.rv*t;let rt=1-Math.exp(-t*(this.air?1.2:13)),mt=Math.hypot(et,B,1),lt=-(et*L+B*H)/mt,pt=-(et*H-B*L)/mt;if(this.nx+=(lt-this.nx)*rt,this.nz+=(pt-this.nz)*rt,this.ny=Math.sqrt(Math.max(.2,1-this.nx*this.nx-this.nz*this.nz)),!Number.isFinite(this.x+this.z+this.h+this.u+this.v+this.r+this.y)){let ht=this.prev;this.place(ht.x||0,ht.z||0,ht.h||0)}}contact(){for(let t=0;t<2;t++)for(let e of[1.25,-1.25,0]){let i=Math.sin(this.h),s=Math.cos(this.h),r=this.w_.push(this.x+i*e,this.z+s*e,this.s.body,this);if(!r)continue;let{nx:o,nz:a,kind:l,who:c}=r;this.x+=o*(r.d+.002),this.z+=a*(r.d+.002);let h=i*this.u+s*this.v,f=s*this.u-i*this.v,u=i*e-o*.9,p=s*e-a*.9,d=h+this.r*p,_=f-this.r*u,m=c?.vx||0,g=c?.vz||0,w=(d-m)*o+(_-g)*a;if(w>=0)continue;let A=p*o-u*a,v=c?.55:1,b=-(1+(l==="car"?.25:.18))*w/(1+A*A/this.s.inertia)*v,E=-a,x=o,y=d*E+_*x,z=zn(-y*.5,-b*.16,b*.16),P=o*b+E*z,C=a*b+x*z;h+=P,f+=C,this.r=zn(this.r+(p*P-u*C)/this.s.inertia*.75,-2.6,2.6),this.u=h*i+f*s,this.v=h*s-f*i,-w>1.2&&this.onHit?.(-w,l,this.x+i*e-o,this.z+s*e-a),c?.bump?.(-o*b,-a*b)}}}});function g0(){let n=null,t=!0,e={};try{t=localStorage.getItem("ks-sound")!=="0"}catch{}function i(){n=new(window.AudioContext||window.webkitAudioContext);let r=n.createGain(),o=n.createDynamicsCompressor();r.gain.value=0,r.connect(o).connect(n.destination);let a=n.createBuffer(1,n.sampleRate*2,n.sampleRate),l=a.getChannelData(0);for(let w=0;w<l.length;w++)l[w]=Math.random()*2-1;let c=(w,A,v)=>{let b=n.createBufferSource(),E=n.createBiquadFilter(),x=n.createGain();return b.buffer=a,b.loop=!0,E.type=w,E.frequency.value=A,E.Q.value=v,x.gain.value=0,b.connect(E).connect(x).connect(r),b.start(0,Math.random()),{b:E,g:x,s:b}},h=n.createGain(),f=n.createBiquadFilter(),u=n.createWaveShaper(),p=n.createGain();f.type="lowpass",f.Q.value=1.2;let d=new Float32Array(257);for(let w=0;w<257;w++)d[w]=Math.tanh((w/128-1)*2.4);u.curve=d,h.connect(u).connect(f).connect(p).connect(r),p.gain.value=0;let _=[["sawtooth",1,.34],["sawtooth",1.006,.26],["square",.5,.22],["triangle",2,.18],["sawtooth",1.5,.1]].map(([w,A,v])=>{let b=n.createOscillator(),E=n.createGain();return b.type=w,E.gain.value=v,b.connect(E).connect(h),b.start(),[b,A]}),m=n.createOscillator(),g=n.createGain();m.frequency.value=20,g.gain.value=.12,m.connect(g).connect(h.gain),m.start(),e={out:r,osc:_,lp:f,eg:p,am:m,air:c("highpass",3200,.4),skid:c("bandpass",1050,2.6),skid2:c("bandpass",2100,4),wind:c("lowpass",520,.3),dirt:c("lowpass",260,.7),rain:c("bandpass",2600,.25),rain2:c("lowpass",700,.3),spray:c("highpass",1900,.3),nb:a}}let s=(r,o,a=.05)=>r.setTargetAtTime(o,n.currentTime,a);return{get on(){return t},start(){if(!n)try{i()}catch{return}n.resume?.(),s(e.out.gain,t?.55:0,.2)},stop(){n&&s(e.out.gain,0,.1)},toggle(){t=!t;try{localStorage.setItem("ks-sound",t?"1":"0")}catch{}return this.start(),t},update(r){if(!n||!t)return;let o=26+r.rpm*148,a=r.gas,l=Math.hypot(r.u,r.v);for(let[h,f]of e.osc)s(h.frequency,o*f,.025);s(e.am.frequency,o*.5,.03),s(e.lp.frequency,260+r.rpm*1500+a*1500,.05),s(e.eg.gain,.1+r.rpm*.1+a*.13-(r.shift>0?.08:0),.04),s(e.air.g.gain,r.boosting?.11:0,.08);let c=r.off?0:r.skid;s(e.skid.g.gain,c*c*.34,.05),s(e.skid2.g.gain,c*c*.1,.05),s(e.skid.b.frequency,850+Math.min(500,l*14),.08),s(e.wind.g.gain,Math.min(.34,l*l*22e-5)+Math.min(.06,l*.004),.15),s(e.dirt.g.gain,r.off&&!r.air?Math.min(.7,l*.05):Math.min(.1,l*.004),.06)},weather(r,o,a){!n||!t||(s(e.rain.g.gain,r*.1,.4),s(e.rain2.g.gain,r*.13,.4),s(e.spray.g.gain,o*Math.min(.13,a*.0055),.12))},thunder(r){if(!n||!t)return;let o=n.currentTime,a=n.createBufferSource(),l=n.createBiquadFilter(),c=n.createGain(),h=.35+r*.6;a.buffer=e.nb,a.loop=!0,l.type="lowpass",l.frequency.setValueAtTime(180+r*700,o),l.frequency.exponentialRampToValueAtTime(70,o+3.4),c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(h,o+.05);for(let f=1;f<7;f++)c.gain.linearRampToValueAtTime(h*(1-f/7)*(.45+Math.random()*.7),o+f*.5);c.gain.linearRampToValueAtTime(0,o+4),a.connect(l).connect(c).connect(e.out),a.start(o,Math.random()),a.stop(o+4.1)},hit(r){if(!n||!t)return;let o=n.currentTime,a=n.createGain(),l=n.createBufferSource(),c=n.createBiquadFilter(),h=n.createOscillator(),f=n.createGain(),u=Math.min(.9,.12+r*.07);l.buffer=e.nb,c.type="lowpass",c.frequency.value=500+r*220,a.gain.setValueAtTime(u,o),a.gain.exponentialRampToValueAtTime(.001,o+.28),l.connect(c).connect(a).connect(e.out),l.start(o,Math.random(),.3),h.frequency.setValueAtTime(110,o),h.frequency.exponentialRampToValueAtTime(38,o+.2),f.gain.setValueAtTime(u,o),f.gain.exponentialRampToValueAtTime(.001,o+.25),h.connect(f).connect(e.out),h.start(o),h.stop(o+.3)},horn(){if(!n||!t)return;let r=n.currentTime;for(let o of[415,520]){let a=n.createOscillator(),l=n.createGain();a.type="square",a.frequency.value=o,l.gain.setValueAtTime(0,r),l.gain.linearRampToValueAtTime(.07,r+.02),l.gain.setValueAtTime(.07,r+.35),l.gain.linearRampToValueAtTime(0,r+.42),a.connect(l).connect(e.out),a.start(r),a.stop(r+.45)}}}}var x0=mn(()=>{});function hb(n,t,e){let i={steer:0,gas:0,brake:0,hand:!1,boost:!1,analog:!1,assist:e?1:.6,lx:0,ly:0};return()=>{let s=(...a)=>a.some(l=>n[l]),r=[...navigator.getGamepads?.()||[]].find(a=>a?.connected&&a.mapping==="standard"),o=a=>Math.abs(a||0)<.14?0:(a-Math.sign(a)*.14)/.86;if(i.steer=(s("ArrowLeft","KeyA")?1:0)-(s("ArrowRight","KeyD")?1:0),i.gas=s("ArrowUp","KeyW")?1:0,i.brake=s("ArrowDown","KeyS")?1:0,i.hand=s("Space")||t.hand,i.boost=s("ShiftLeft","ShiftRight")||t.boost,i.analog=!1,i.lx=i.ly=0,Math.abs(t.x)>.01&&(i.steer=-t.x,i.analog=!0),i.gas=Math.max(i.gas,t.gas,t.brake?0:t.y),i.brake=Math.max(i.brake,t.brake,t.gas?0:-t.y),r){let a=o(r.axes[0]),l=c=>r.buttons[c]?.value||0;a&&(i.steer=-Math.sign(a)*Math.pow(Math.abs(a),1.4),i.analog=!0),i.gas=Math.max(i.gas,l(7)),i.brake=Math.max(i.brake,l(6)),i.hand||=l(0)>.5,i.boost||=l(1)>.5,i.lx=o(r.axes[2]),i.ly=o(r.axes[3])}return i.steer=wo(i.steer,-1,1),i}}function ub(n,t){let e=t?300:800,i=new Float32Array(e*18),s=new Float32Array(e*24),r=new ye,o=new Be(i,3),a=new Be(s,4);r.setAttribute("position",o),r.setAttribute("color",a);let l=new de(r,new gn({color:16777215,vertexColors:!0,transparent:!0,depthWrite:!1,side:ke,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-12}));l.frustumCulled=!1,l.renderOrder=1,n.add(l);let c=0,h={};function f(x,y,z,P,C,N,S){let D=h[x],M=.115;if(!S){h[x]=null;return}if(D&&Math.hypot(y-D.x,P-D.z)<.22)return;let T={x:y,y:z,z:P,a:[y+C*M,z,P+N*M],b:[y-C*M,z,P-N*M],k:S};if(D&&Math.hypot(y-D.x,P-D.z)<3){let L=[D.a,D.b,T.a,T.a,D.b,T.b],H=[D.k,D.k,S,S,D.k,S];L.forEach((X,V)=>{i.set(X,c*18+V*3),s.set([.012,.012,.013,H[V]],c*24+V*4)}),c=(c+1)%e,o.needsUpdate=a.needsUpdate=!0}h[x]=T}let u=t?70:170,p=new Float32Array(u*3),d=new Float32Array(u*4),_=new Float32Array(u*3),m=new ye,g=[new Be(p,3),new Be(d,4),new Be(_,3)];m.setAttribute("position",g[0]),m.setAttribute("q",g[1]),m.setAttribute("c",g[2]);let w=new Mn({transparent:!0,depthWrite:!1,uniforms:{h:{value:600},l:{value:1}},vertexShader:"attribute vec4 q;attribute vec3 c;varying vec4 k;varying vec3 o;uniform float h;void main(){k=q;o=c;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(420.,q.x*h*projectionMatrix[1][1]/max(.3,-p.z));if(q.y<=0.)gl_Position=vec4(9.);}",fragmentShader:"varying vec4 k;varying vec3 o;uniform float l;void main(){vec2 p=gl_PointCoord-.5;float d=length(p)*2.;if(d>1.)discard;float n=sin(p.x*9.+k.w*7.)*sin(p.y*8.+k.w*3.)*.3+.8;float a=k.z>.5?1.-d:pow(1.-d,1.4)*n;gl_FragColor=vec4(k.z>.5?o*6.:o*l*(1.15-.35*p.y),a*k.y);}"}),A=new As(m,w);A.frustumCulled=!1,A.renderOrder=6,n.add(A);let v=Array.from({length:u},()=>({t:0})),b=0;return{mark:f,puff:(x,y,z,P,C,N,S)=>{let D=v[b=(b+1)%u];Object.assign(D,{x,y,z,vx:P,vy:C,vz:N,t:S.life,life:S.life,r:S.r,grow:S.grow,a:S.a,hot:S.hot||0,g:S.g||0,c:S.c,s:Math.random()*9})},mesh:l,pts:A,clear(){for(let x in h)h[x]=null},step(x,y,z){w.uniforms.h.value=y,w.uniforms.l.value=z,v.forEach((P,C)=>{if(P.t<=0){d[C*4+1]=0;return}P.t-=x,P.vy-=P.g*x;let N=Math.exp(-x*(P.hot?.5:1.8));P.vx*=N,P.vz*=N,P.hot||(P.vy*=N),P.x+=P.vx*x,P.y+=P.vy*x,P.z+=P.vz*x,P.r+=P.grow*x;let S=Math.max(0,P.t/P.life);p.set([P.x,P.y,P.z],C*3),d.set([P.r,P.a*S*Math.min(1,(1-S)*8+.2),P.hot,P.s],C*4),_.set(P.c,C*3)});for(let P of g)P.needsUpdate=!0}}}function fb(n,t,e,i){let s={yaw:0,ox:0,oy:0,idle:9,dist:6.6,mode:0,fov:55,trauma:0,y:0,pull:0,look:new tt,t:0},r=new tt,o=new tt,a=null,l=0,c=0;t.addEventListener("pointerdown",f=>{!i()||a!==null||(a=f.pointerId,l=f.clientX,c=f.clientY)}),addEventListener("pointermove",f=>{if(f.pointerId!==a)return;let u=f.pointerType==="touch"?.0085:.0055;s.ox=Ih(s.ox-(f.clientX-l)*u),s.oy=wo(s.oy+(f.clientY-c)*u*.7,-.28,.85),l=f.clientX,c=f.clientY,s.idle=0});for(let f of["pointerup","pointercancel"])addEventListener(f,u=>{u.pointerId===a&&(a=null)});let h=f=>{s.near=f};return{s,next(){return s.mode=(s.mode+1)%3,s.mode},cut(f){s.yaw=f.h,s.ox=s.oy=0,s.y=f.y,s.cut=!0},shake(f){s.trauma=Math.min(1,s.trauma+f)},update(f,u,p,d,_,m){let g=innerHeight>innerWidth,w=Math.hypot(u.u,u.v),A=u.u>-1;if(s.t+=f,(_||m)&&(s.ox=_*-2.6,s.oy=m*.5,s.idle=0),s.idle+=f,a===null&&s.idle>.9){let U=Math.exp(-f*(w>2?2.6:0));s.ox*=U,s.oy*=U}let v=u.h+(A?wo(u.beta,-.9,.9)*.62+u.r*.1:0);s.yaw+=Ih(v-s.yaw)*(1-Math.exp(-f*(3.4+Math.min(4,w*.16))));let b=wo(w/42,0,1);s.fov+=((g?64:54)+b*15+(u.boosting?8:0)-s.fov)*(1-Math.exp(-f*3)),Math.abs(n.fov-s.fov)>.02&&(n.fov=s.fov,n.updateProjectionMatrix()),s.pull+=(wo(u.ax*.045,-.5,.55)-s.pull)*(1-Math.exp(-f*3.5)),s.trauma=Math.max(0,s.trauma-f*1.9);let E=s.trauma*s.trauma,x=(w>24?(w-24)*45e-5:0)+(u.off?Math.min(.02,w*.0011):0)+(u.boosting?.004:0),y=U=>Math.sin(s.t*U)*.6+Math.sin(s.t*U*1.71+1)*.4,z=y(31)*E*.22+y(23)*x,P=y(37)*E*.2+y(29)*x;if(s.y+=(u.Y-s.y)*(1-Math.exp(-f*16)),Math.abs(s.y-u.Y)>2&&(s.y=u.Y),s.mode===2){if(r.set(0,1.12,1),o.set(0,.95-s.oy*3,12),d||s.ox){let U=s.ox+(d?Math.PI:0);o.set(Math.sin(U)*12,1,Math.cos(U)*12)}p.updateMatrixWorld(),n.position.copy(p.localToWorld(r)),n.up.set(u.nx*.7,1,u.nz*.7).normalize(),n.lookAt(p.localToWorld(o)),s.near=.25;return}let C=s.mode===1,N=s.yaw+s.ox+(d?Math.PI:0),S=(g?7.6:5.9)*(C?1.55:1)+s.pull+b*.7,D=(C?.26:.185)+s.oy,M=Math.cos(D),T=-Math.sin(N),L=-Math.cos(N),H=1.5;for(;H<S&&!e.hit(u.X+T*(H+.5),u.Z+L*(H+.5));)H+=.35;H=Math.min(H,S),s.dist+=(H-s.dist)*(1-Math.exp(-f*(H<s.dist?18:3.5))),s.cut&&(s.dist=H,s.cut=!1),r.set(u.X+T*s.dist*M,s.y+.95+Math.sin(D)*s.dist,u.Z+L*s.dist*M),r.y=Math.max(r.y,e.ground(r.x,r.z)+.75);let X=Math.sin(N),V=Math.cos(N);n.position.set(r.x+V*z,r.y+P,r.z-X*z),n.up.set(0,1,0),o.set(u.X+X*3.2,s.y+(g?-.55:1.22)-s.oy*.6,u.Z+V*3.2),n.lookAt(o),n.rotateZ(wo(-u.ay*.0016,-.03,.03)+z*.12),s.near=.5}}}function v0({scene:n,camera:t,dom:e,world:i,car:s,keys:r,touch:o,small:a,L:l,note:c,sunDir:h}){let f=null,u=g0(),p=hb(r,o,a),d=ub(n,a),_=[new Rh(i)],m=fb(t,e,i,()=>g),g=!1,w=0,A=_[0],v=0,b=0,E=0,x=0,y=!1;try{E=+localStorage.getItem("ks-drift")||0}catch{}let z=new tt(0,1,0),P=new tt,C=new We,N=new We,S=[.62,.62,.64],D=[.58,.62,.66],M=[.36,.29,.2],T=[1,.62,.22],L=new tt,H=(q,$,at,rt)=>{if(u.hit(q),m.shake(Math.min(.9,q*.075)),q>2.5&&navigator.vibrate?.(Math.min(90,q*9|0)),at!==void 0&&$!=="tree"&&q>2)for(let mt=0;mt<Math.min(16,q*2);mt++)d.puff(at,A.y+.45,rt,(Math.random()-.5)*6,Math.random()*3.5,(Math.random()-.5)*6,{life:.25+Math.random()*.4,r:.035,grow:0,a:1,hot:1,g:9,c:T});b&&(b=Math.max(0,b*.4))};for(let q of _)q.onHit=H;let X={X:0,Z:0,Y:0};function V(q,$){let at=q.prev;X.X=Ch(at.x,q.x,$),X.Z=Ch(at.z,q.z,$),X.Y=Ch(at.y,q.y,$),X.h=at.h+Ih(q.h-at.h)*$;for(let rt of["heave","pitch","roll","steer"])X[rt]=Ch(at[rt],q[rt],$);for(let rt of["u","v","r","nx","nz","ny","beta","ax","ay","off","boosting","air","rpm"])X[rt]=q[rt];return X}function U(q){let $=i.near(A.x,A.z),at=q===void 0&&$.a!==void 0&&Math.abs(Ih($.a-A.h))>Math.PI/2&&!$.one?$.a+Math.PI:$.a,rt=$.one?0:Math.min(2,$.w*.2);A.place($.x+Math.cos(at)*-rt,$.z+Math.sin(at)*rt,at),m.cut(A),d.clear()}let R=["#0d2440","#7d070d","#16181a","#c9cdd0","#0f3b2a","#b8650a","#e8e4da"],et=0;try{et=(+localStorage.getItem("ks-paint")||0)%R.length}catch{}let B=()=>{s.userData.paint.color.set(R[et]);try{localStorage.setItem("ks-paint",et)}catch{}};B();let G={KeyR:()=>U(),KeyC:()=>{let q=m.next();c(["מצלמה מאחור","מצלמה רחוקה","מצלמה מהמכסה"][q],1400)},KeyH:()=>u.horn(),KeyP:()=>{et=(et+1)%R.length,B()},KeyM:()=>F(),KeyT:()=>f?.(0),KeyN:()=>f?.(1)},F=()=>{let q=u.toggle();Ei("#snd").setAttribute("aria-pressed",q)};addEventListener("keydown",q=>{!g||q.repeat||q.ctrlKey||q.metaKey||q.altKey||/INPUT|SELECT|TEXTAREA/.test(q.target.tagName)||G[q.code]?.()}),addEventListener("pointerdown",()=>{g&&u.start()}),addEventListener("visibilitychange",()=>{document.hidden?u.stop():g&&u.start()}),Ei("#snd").setAttribute("aria-pressed",u.on),Ei("#snd").onclick=F,Ei("#cam").onclick=G.KeyC,Ei("#paint").onclick=G.KeyP,Ei("#rst").onclick=G.KeyR,Ei("#wx").onclick=G.KeyT,Ei("#tod").onclick=G.KeyN,Ei("#horn").onclick=G.KeyH;let j={rpm:Ei("#rpm"),gear:Ei("#gear"),nos:Ei("#nos"),dr:Ei("#drift")},k=0,Z="",st="";function J(q,$){j.rpm.style.strokeDashoffset=100-q.rpm*100,j.nos.style.strokeDashoffset=100-q.boost*100,j.nos.classList.toggle("on",q.boosting);let at=q.rev?"R":Math.abs(q.u)<.3?"N":String(q.gear+1);if(at!==Z&&(j.gear.textContent=Z=at),q.drift>.25)b+=Math.abs(q.beta)*Math.hypot(q.u,q.v)*$*42,x=1.1;else if(b&&q.drift===0&&(x-=$,x<=0)){if(b>E&&b>300){E=b;try{localStorage.setItem("ks-drift",Math.round(E))}catch{}st="",j.dr.textContent=`שיא חדש! ${Math.round(b).toLocaleString("he")}`,setTimeout(()=>{b||j.dr.classList.remove("on")},1600)}else j.dr.classList.remove("on");b=0}if(b>60){let rt=`דריפט ${(Math.round(b/10)*10).toLocaleString("he")}`;rt!==st&&(j.dr.textContent=st=rt,j.dr.classList.add("on"))}}function nt(q,$){let at=Math.sin(q.h),rt=Math.cos(q.h),mt=Math.hypot(q.u,q.v),lt=[at*q.u+rt*q.v,rt*q.u-at*q.v];for(let pt of[-1,1]){let ht=q.x-at*1.33+rt*.78*pt,At=q.z-rt*1.33-at*.78*pt,Et=i.height(ht,At),Ft=q.air?0:q.skid;if(d.mark("r"+pt,ht,Et+.035,At,rt,-at,Ft>.12&&!q.off?Math.min(.62,Ft*.7):q.off&&mt>4?.16:0),q.braking&&Ft>.3){let Q=ht+at*2.66,Vt=At+rt*2.66;d.mark("f"+pt,Q,i.height(Q,Vt)+.035,Vt,rt,-at,q.off?0:Ft*.4)}else d.mark("f"+pt,0,0,0,0,0,0);if(!q.off&&Ft>.3&&Math.random()<$*46*Ft&&d.puff(ht,Et+.12,At,lt[0]*.25+(Math.random()-.5),.5+Math.random()*.7,lt[1]*.25+(Math.random()-.5),{life:.9+Math.random()*.8,r:.35,grow:1.5,a:.3*Ft,c:S}),q.off&&!q.air&&mt>5&&Math.random()<$*Math.min(44,mt*2.2)&&d.puff(ht,Et+.1,At,lt[0]*.2+(Math.random()-.5)*1.5,.6+Math.random(),lt[1]*.2+(Math.random()-.5)*1.5,{life:.9+Math.random()*.9,r:.35,grow:1.7,a:.3,c:M}),i.wet>.25&&!q.off&&!q.air&&mt>7&&Math.random()<$*Math.min(50,mt*2.4)*i.wet&&d.puff(ht-at*.3,Et+.18,At-rt*.3,lt[0]*.45+(Math.random()-.5)*1.6,.9+Math.random()*1.1,lt[1]*.45+(Math.random()-.5)*1.6,{life:.45+Math.random()*.45,r:.25,grow:2.1,a:.34*Math.min(1,mt/16),c:D,g:1.5}),q.boosting)for(let Q=0;Q<2;Q++)L.set(.32*pt,.34,-2.15-Math.random()*.25).applyMatrix4(s.matrixWorld),d.puff(L.x,L.y,L.z,lt[0]-at*5,0,lt[1]-rt*5,{life:.09,r:.19,grow:-.9,a:.8,hot:1,c:[.25,.5,1]})}}return{set weather(q){f=q},hitFx:H,world:i,garage:_,trails:d,cam:m,snd:u,get actor(){return A},get on(){return g},reset:U,pose:X,control(q){A=q,m.cut(q)},start(q,$,at){g=!0,A.place(q,$,at),m.cut(A),w=0,d.clear(),u.start(),document.body.classList.remove("calm"),clearTimeout(k),k=setTimeout(()=>document.body.classList.add("calm"),14e3)},stop(){g=!1,u.stop(),t.up.set(0,1,0),o.hand=o.boost=0,j.dr.classList.remove("on"),b=0},update(q,$){v+=q;let at=p();for(y=!!r.KeyB,w=Math.min(.1,w+q);w>=Ph;)A.step(Ph,at),w-=Ph;let rt=V(A,w/Ph);return s.position.set(rt.X,rt.Y-rt.heave,rt.Z),s.quaternion.copy(C.setFromUnitVectors(z,P.set(rt.nx,rt.ny,rt.nz).normalize())).multiply(N.setFromAxisAngle(z,rt.h)),s.updateMatrixWorld(),s.userData.pose(q,rt.u,rt.steer,rt.roll,rt.pitch,rt.heave,A.hand?0:1,at.gas>.9&&rt.u<6&&!A.rev?1:0),s.userData.sun(h()),l.brake.value=A.braking?1:0,l.hp.value.set(rt.X,rt.Z,Math.sin(rt.h),Math.cos(rt.h)),l.hy.value=rt.Y,nt(A,q),d.step(q,e.height*.5,$),m.update(q,rt,s,y,at.lx,at.ly),u.update(A),u.weather(i.rain||0,A.off?0:i.wet||0,Math.hypot(rt.u,rt.v)),J(A,q),A}}}var Ei,wo,Ih,Ch,Ph,_0=mn(()=>{Dn();m0();x0();Ei=n=>document.querySelector(n),wo=(n,t,e)=>Math.max(t,Math.min(e,n)),Ih=n=>Math.atan2(Math.sin(n),Math.cos(n)),Ch=(n,t,e)=>n+(t-n)*e,Ph=1/120});function y0(n,t){let e=new kt,i=new vr(-1,1,1,-1,0,1),s=new ye;s.setAttribute("position",new ne([-1,-1,0,3,-1,0,-1,3,0],3)),s.setAttribute("uv",new ne([0,0,2,0,0,2],2));let r=new de(s),o=new as;r.frustumCulled=!1,o.add(r);let a=(lt,pt,ht={})=>new Mn({vertexShader:pb,fragmentShader:`varying vec2 v;
`+lt,uniforms:pt,depthTest:!1,depthWrite:!1,toneMapped:!1,...ht}),l=lt=>({value:lt}),c=l(new Fe),h=l(null),f=a(`${To}uniform vec2 px;uniform float fl;void main(){float d0=texture2D(tD,v).r;if(d0>.99999){gl_FragColor=vec4(1.);return;}vec3 P=vp(v);float z=-P.z;if(z>140.){gl_FragColor=vec4(1.);return;}
vec3 a=vp(v+vec2(px.x,0.))-P,b=P-vp(v-vec2(px.x,0.)),c=vp(v+vec2(0.,px.y))-P,d=P-vp(v-vec2(0.,px.y));vec3 N=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
float R=1.15,rp=min(R*fl/z,.16),an=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,s=0.;
for(int i=0;i<7;i++){float t=(float(i)+.6)/7.,g=an+float(i)*2.39996;vec3 q=vp(v+vec2(cos(g)*px.x/px.y,sin(g))*rp*t)-P;float l=dot(q,q);s+=max(0.,dot(q,N)-.012*z*.12-.02)/(l+.06)*step(l,R*R*1.6)*(1.-l/(R*R*1.6));}
gl_FragColor=vec4(mix(clamp(1.-s*.38,0.,1.),1.,smoothstep(70.,140.,z)));}`,{tD:h,iP:c,px:l(new kt),fl:l(1)}),u=a(`${To}uniform sampler2D tA;uniform vec2 px;void main(){float z=lz(texture2D(tD,v).r),s=0.,w=0.;for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){vec2 u=v+(vec2(i,j)-.5)*px;float k=1./(1.+abs(lz(texture2D(tD,u).r)-z)*6./(1.-z*.04));s+=texture2D(tA,u).r*k;w+=k;}gl_FragColor=vec4(s/w);}`,{tD:h,iP:c,tA:l(null),px:l(new kt)}),p=a("uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i%2,i/2)*2.-1.;vec3 q=min(texture2D(t,v+o*px).rgb,vec3(24.));float l=max(q.r,max(q.g,q.b));if(th>0.)q*=smoothstep(th,th*2.2,l)/(1.+l*.12);c+=q*.25;}gl_FragColor=vec4(c,1.);}",{t:l(null),px:l(new kt),th:l(1)}),d=a("uniform sampler2D t;uniform vec2 px;uniform float k;void main(){vec3 c=texture2D(t,v).rgb*.25;for(int i=0;i<4;i++){vec2 o=vec2(i%2,i/2)*2.-1.;c+=texture2D(t,v+o*px).rgb*.125;}c+=(texture2D(t,v+vec2(px.x,0.)*1.5).rgb+texture2D(t,v-vec2(px.x,0.)*1.5).rgb)*.125;gl_FragColor=vec4(c*k,1.);}",{t:l(null),px:l(new kt),k:l(1)},{blending:Rs,transparent:!0}),_=a("uniform sampler2D tD,t;uniform vec2 s;uniform vec3 c;uniform float k;void main(){vec2 d=(s-v)/18.;float n=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),a=0.,w=1.;vec2 u=v+d*n;for(int i=0;i<18;i++){vec2 q=clamp(u,.001,.999);a+=step(.99999,texture2D(tD,q).r)*w;w*=.945;u+=d;}float r=length((s-v)*vec2(1.7,1.));gl_FragColor=vec4(c*a/11.*k*exp(-r*1.9),1.);}",{tD:h,t:l(null),s:l(new kt),c:Ut.sunC,k:l(0)}),m=a(`${To}uniform sampler2D t,tH;uniform vec2 px;uniform mat4 toPrev,toPrevCar,toCar;uniform float k;
vec3 tm(vec3 c){return c/(1.+max(c.r,max(c.g,c.b)));}vec3 it(vec3 c){return c/max(1e-3,1.-max(c.r,max(c.g,c.b)));}
void main(){vec2 o=vec2(0.);float n=1.;for(int i=0;i<4;i++){vec2 q=(vec2(i%2,i/2)*2.-1.)*px;float d=texture2D(tD,v+q).r;if(d<n){n=d;o=q;}}float d0=texture2D(tD,v).r;if(d0<=n)o=vec2(0.);vec3 P=vp(v+o),C=(toCar*vec4(P,1.)).xyz;bool car=abs(C.x)<1.2&&abs(C.z)<2.65&&C.y>.04&&C.y<1.6;vec4 q=(car?toPrevCar:toPrev)*vec4(P,1.);vec2 u=q.xy/q.w*.5+.5-o;
vec3 c=tm(texture2D(t,v).rgb),a=tm(texture2D(t,v+vec2(px.x,0.)).rgb),b=tm(texture2D(t,v-vec2(px.x,0.)).rgb),e=tm(texture2D(t,v+vec2(0.,px.y)).rgb),f=tm(texture2D(t,v-vec2(0.,px.y)).rgb);vec3 m=(a+b+c+e+f)*.2,s=sqrt(max(vec3(0.),(a*a+b*b+c*c+e*e+f*f)*.2-m*m));vec3 lo=max(min(c,min(min(a,b),min(e,f))),m-s*1.5),hi=min(max(c,max(max(a,b),max(e,f))),m+s*1.5);
float w=k;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)w=1.;vec3 h=clamp(tm(texture2D(tH,u).rgb),lo,hi);w=max(w,min(.35,length((u-v)/px)*.006));gl_FragColor=vec4(it(mix(h,c,w)),1.);}`,{tD:h,iP:c,t:l(null),tH:l(null),px:l(new kt),toPrev:l(new xe),toPrevCar:l(new xe),toCar:l(new xe),k:l(.1)}),g=a(`${To}uniform sampler2D uNz;uniform sampler2DShadow uSh;uniform mat4 cW,sM;uniform vec3 sd,sc,am,cp;uniform vec4 uHP,lp[8];uniform float dn,y0,uNight,uHY,tm,shOn,hk;
${db}
void main(){vec3 Q=vp(v);float D=min(length(Q),150.);vec3 rd=normalize((cW*vec4(Q,0.)).xyz),S=vec3(0.);float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),T=1.,t0=.5,mu=dot(rd,sd),ph=.30+1.9*pow(max(0.,mu*.5+.5),9.);
for(int i=0;i<STEPS;i++){float a=(float(i)+1.)/float(STEPS),t1=.5+D*a*sqrt(a),dt=t1-t0,t=t0+dt*j;t0=t1;vec3 p=cp+rd*t;float n=texture2D(uNz,p.xz/95.+vec2(tm*.011,p.y*.02)).r*.65+texture2D(uNz,p.xz/23.-vec2(tm*.03,-p.y*.05)).r*.35,d=dn*exp(-max(0.,p.y-y0)*.075)*(.35+1.3*n),vis=1.;
if(shOn>.5){vec4 s=sM*vec4(p,1.);vec3 q=s.xyz/s.w;if(q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.)vis=texture(uSh,vec3(q.xy,q.z-.0005));}
vec3 l=am+sc*vis*ph+headl(p)*hk;float e=exp(-d*dt);S+=l*T*(1.-e);T*=e;}
for(int i=0;i<8;i++){if(lp[i].w<.5)continue;vec3 q=lp[i].xyz-cp;float b=dot(q,rd),h=sqrt(max(.3,dot(q,q)-b*b+.5));S+=vec3(1.,.64,.30)*uNight*dn*1.5*(atan((D-b)/h)+atan(b/h))/h*exp(-dot(q,q)*.00022);}
gl_FragColor=vec4(S,T);}`.replaceAll("STEPS",t?"8":"13"),{tD:h,iP:c,uNz:Ut.nz,uSh:l(null),cW:l(new xe),sM:l(new xe),sd:Ut.sunD,sc:l(new ae),am:l(new ae),cp:l(new tt),uHP:Ut.hp,lp:l(Array.from({length:8},()=>new Fe)),dn:l(0),y0:l(0),uNight:Ut.night,uHY:Ut.hy,tm:Ut.time,shOn:l(0),hk:l(.3)}),w=a(`${To}uniform sampler2D tA;uniform vec2 px;void main(){float z=lz(texture2D(tD,v).r),w=0.;vec4 s=vec4(0.);for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){vec2 u=v+(vec2(i,j)-.5)*px;float k=1./(1.+abs(lz(texture2D(tD,u).r)-z)*4./(1.-z*.05));s+=texture2D(tA,u)*k;w+=k;}gl_FragColor=s/w;}`,{tD:h,iP:c,tA:l(null),px:l(new kt)}),A=a(`vec2 vv;vec2 v0(){return v;}
#define v vv
${To}uniform sampler2D t,tA,tB,tR,tV,uNz;uniform vec2 vpx;uniform vec3 gS,gH,gG;uniform float lens,asp,con,uRt;uniform vec2 px;uniform float ex,uAO,uB,uM,ng,tm,sat,uV;uniform mat4 toPrev,toCar;uniform vec3 gr;
vec3 aces(vec3 x){const mat3 a=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*(x/.6);x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(b*x,0.,1.);}
bool own(vec3 p){vec3 q=(toCar*vec4(p,1.)).xyz;return abs(q.x)<1.25&&abs(q.z)<2.75&&q.y>.03&&q.y<1.7;}
float h1(vec2 p){return fract(sin(dot(p,vec2(12.99,78.23)))*43758.5);}
// rain on the lens: round drops that appear, sit and dry, each showing the view upside down
vec3 drops(vec2 u,float n,float s){vec2 q=u*vec2(asp,1.)*n+s,c=floor(q),f=fract(q)-.5;float a=h1(c+s),b=h1(c*1.7+3.+s),t=fract(uRt*(.10+.10*b)+a),e=floor(uRt*(.10+.10*b)+a),g=h1(c+e*3.1+s);vec2 o=vec2(h1(c+e+1.),h1(c+e+5.))-.5;f-=o*.62+vec2(0.,-.10*t*b);f.y*=.86;float r=.05+.075*h1(c+e+9.),d=length(f)/r,m=smoothstep(1.,.72,d)*step(g,lens*.42)*smoothstep(0.,.03,t)*smoothstep(1.,.7,t);return vec3(f/r*m,m);}
void main(){vv=v0();float dm=0.;if(lens>.01){vec3 a=drops(vv,8.,0.)+drops(vv,15.,4.7);vv=clamp(vv-a.xy*.034,.002,.998);dm=min(1.,a.z);}vec3 c=texture2D(t,v).rgb;vec3 P=vp(v);float sky=step(.99999,texture2D(tD,v).r);
if(uM>.01&&sky<.5&&!own(P)){vec4 q=toPrev*vec4(P,1.);vec2 m=(v-(q.xy/q.w*.5+.5))*uM;float l=length(m);m*=min(1.,.035/max(l,1e-5));if(l>.0012){float n=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),w=1.;for(int i=0;i<5;i++){vec2 u=v-m*((float(i)+n)/5.-.5);if(u.x<0.||u.y<0.||u.x>1.||u.y>1.||own(vp(u)))continue;c+=texture2D(t,u).rgb;w++;}c/=w;}}
else{vec3 n=texture2D(t,v+vec2(px.x,0.)).rgb+texture2D(t,v-vec2(px.x,0.)).rgb+texture2D(t,v+vec2(0.,px.y)).rgb+texture2D(t,v-vec2(0.,px.y)).rgb;vec3 k=c-n*.25;c=max(vec3(0.),c+clamp(k*.9,-.2*(c+.02),.2*(c+.02)));}
float A=mix(1.,texture2D(tA,v).r,uAO);float lum=dot(c,vec3(.3,.6,.1));c*=mix(vec3(A*.92+.08),vec3(1.),smoothstep(.5,2.4,lum));
{vec2 g=v/vpx-.5,f=fract(g);g=(floor(g)+.5)*vpx;float z=lz(texture2D(tD,v).r),w=0.;vec4 s=vec4(0.);for(int i=0;i<4;i++){vec2 o=vec2(i%2,i/2),u=g+o*vpx;vec2 b=mix(1.-f,f,o);float k=(b.x*b.y+.002)/(1.+abs(lz(texture2D(tD,u).r)-z)*3./(1.-z*.05));s+=texture2D(tV,u)*k;w+=k;}s/=w;c=c*s.a+s.rgb;}c*=1.+dm*.16;c+=texture2D(tB,v).rgb*uB+texture2D(tR,v).rgb;c=aces(c*ex);
float g=dot(c,vec3(.2627,.678,.0593));c=mix(vec3(g),c,sat);c=mix(c,c*c*(3.-2.*c),con);c=pow(max(vec3(0.),c*gH+gS*(1.-c)),gG);
vec2 e=v-.5;c*=1.-dot(e,e)*uV;c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(.41666))-.055,step(.0031308,c));c+=(fract(sin(dot(gl_FragCoord.xy+tm,vec2(12.9898,78.233)))*43758.5)-.5)*.014;gl_FragColor=vec4(c,1.);}`,{tD:h,iP:c,t:l(null),tA:l(null),tB:l(null),tR:l(null),tV:l(null),uNz:Ut.nz,vpx:l(new kt),gS:l(new tt),gH:l(new tt(1,1,1)),gG:l(new tt(1,1,1)),lens:l(0),asp:l(1),con:l(.22),uRt:Ut.time,px:l(new kt),ex:l(1),uAO:l(1),uB:l(.1),uM:l(0),ng:Ut.night,tm:l(0),sat:l(1.08),uV:l(.55),toPrev:l(new xe),toCar:l(new xe),gr:l(new tt(.95,1,1.07))}),v={samples:0,type:Er,format:wr},b=null,E=null,x=null,y=[],z=null,P=null,C=null,N=null,S=null,D=0,M=1,T=0,L=0,H=new cs(new Uint8Array([255,255,255,255]),1,1),X=new cs(new Uint8Array([0,0,0,255]),1,1);H.needsUpdate=X.needsUpdate=!0;let V=(lt,pt,ht={})=>new Vn(Math.max(2,Math.round(lt)),Math.max(2,Math.round(pt)),{type:Mi,depthBuffer:!1,generateMipmaps:!1,...ht});function U(){n.getDrawingBufferSize(e);let lt=Math.round(e.x*M),pt=Math.round(e.y*M);if(lt===T&&pt===L&&v.s===v.samples+"_"+v.type)return;v.s=v.samples+"_"+v.type,T=lt,L=pt;for(let Et of[b,E,x,P,C,z,N,S,...y])Et?.dispose();b?.depthTexture?.dispose(),b=V(lt,pt,{type:v.type,format:v.format,samples:v.samples,depthBuffer:!0,stencilBuffer:!0}),b.depthTexture=new Vi(lt,pt,Ps),b.depthTexture.format=Ni,k=!1;let ht={type:v.type,format:v.format};N=V(lt,pt,ht),S=V(lt,pt,ht);let At={type:ti};E=V(lt/2,pt/2,At),x=V(lt/2,pt/2,At),z=V(lt/4,pt/4,ht),P=V(lt/4,pt/4),C=V(lt/4,pt/4),y=[2,4,8,16,32].map(Et=>V(lt/Et,pt/Et,ht))}let R=(lt,pt)=>{r.material=lt,n.setRenderTarget(pt),n.render(o,i)},et=new xe,B=new xe,G=new xe,F=new xe,j=new tt,k=!1,Z=16,st=0,J=0,nt=4,q=0,$=0,at=0;function rt(lt){lt>120||(Z+=(lt-Z)*.05,Z>27?(st+=lt,J=0):Z<18.5?(J+=lt,st=0):st=J=0,st>900&&(st=0,q?(Z>q*.93&&(M=Math.min(1,M+.1),$++,st=-15e3*$),q=0):M>.62?(q=Z,M=Math.max(.6,M-.1)):Z>34&&(at=Math.min(2,at+1)),nt+=4),J>nt*1e3&&M<1&&(J=0,M=Math.min(1,M+.1),nt*=2,Z=22))}function mt(lt,pt,ht){U();let At=n.autoClear,Et=n.toneMapping,Ft=n.outputColorSpace;n.toneMapping=On,pt.updateMatrixWorld(),B.multiplyMatrices(pt.projectionMatrix,pt.matrixWorldInverse);let Q=pt.projectionMatrix.elements,Vt=(I,ut)=>{let Rt=1,vt=0;for(;I;)Rt/=ut,vt+=Rt*(I%ut),I=I/ut|0;return vt-.5};D=D%8+1;let Bt=Vt(D,2)*2/T,Lt=Vt(D,3)*2/L;Q[8]+=Bt,Q[9]+=Lt,pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),n.setRenderTarget(b),n.render(lt,pt),Q[8]-=Bt,Q[9]-=Lt,pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert();let Mt={calls:n.info.render.calls,tris:n.info.render.triangles};h.value=b.depthTexture;{let I=pt.projectionMatrix.elements;c.value.set(1/I[0],1/I[5],I[10],-I[14])}n.shadowMap.needsUpdate=!1;let ie=at<1;ie&&(f.uniforms.px.value.set(1/E.width,1/E.height),f.uniforms.fl.value=pt.projectionMatrix.elements[5]*.5,R(f,E),u.uniforms.tA.value=E.texture,u.uniforms.px.value.set(1/E.width,1/E.height),R(u,x));{let I=m.uniforms;I.t.value=b.texture,I.tH.value=N.texture,I.px.value.set(1/T,1/L),I.toPrev.value.multiplyMatrices(et,pt.matrixWorld),I.toCar.value.copy(ht.car.matrixWorld).invert().multiply(pt.matrixWorld),I.toPrevCar.value.multiplyMatrices(et,G).multiply(I.toCar.value),I.k.value=k?.1:1,R(m,S),[N,S]=[S,N]}let Pt=N;y.forEach((I,ut)=>{p.uniforms.t.value=Pt.texture,p.uniforms.px.value.set(.5/Pt.width*1,.5/Pt.height),p.uniforms.th.value=ut?0:ht.night?.55:1.5,R(p,I),Pt=I}),n.autoClear=!1;for(let I=y.length-1;I>0;I--)d.uniforms.t.value=y[I].texture,d.uniforms.px.value.set(1/y[I].width,1/y[I].height),d.uniforms.k.value=.9,R(d,y[I-1]);n.autoClear=At,j.copy(Ut.sunD.value).multiplyScalar(1e3).add(pt.position).project(pt);let ee=0;if(j.z<1&&!ht.night){let I=Math.max(Math.abs(j.x),Math.abs(j.y));ee=Math.max(0,1-Math.max(0,I-.8)/.9)*(ht.dusk?.55:.25)}ee>.01&&ie&&(_.uniforms.s.value.set(j.x*.5+.5,j.y*.5+.5),_.uniforms.k.value=ee,R(_,z));{let I=g.uniforms,ut=ht.sun.shadow;I.cW.value.copy(pt.matrixWorld),I.cp.value.copy(pt.position),I.dn.value=ht.density,I.y0.value=ht.car.position.y,I.sc.value.copy(ht.scatter),I.am.value.copy(ht.ambient),I.hk.value=.16+.25*ht.mist,ht.lamps&&(I.lp.value=ht.lamps);let Rt=ut.map?.depthTexture;I.shOn.value=Rt&&ht.sunny?1:0,Rt&&(I.uSh.value=Rt,I.sM.value.copy(ut.matrix)),R(g,P),w.uniforms.tA.value=P.texture,w.uniforms.px.value.set(1/P.width,1/P.height),R(w,C)}let W=A.uniforms;if(W.tV.value=C.texture,W.vpx.value.set(1/C.width,1/C.height),W.asp.value=T/L,W.lens.value=ht.lens,W.gS.value.copy(ht.grade.S),W.gH.value.copy(ht.grade.H),W.gG.value.copy(ht.grade.G),W.con.value=ht.grade.con,W.t.value=N.texture,W.tA.value=ie?x.texture:H,W.tB.value=y[0].texture,W.tR.value=ee>.01&&ie?z.texture:X,W.px.value.set(1/T,1/L),W.ex.value=ht.exposure,W.uB.value=ht.night?.22:ht.dusk?.12:.07,W.tm.value=performance.now()%977,W.sat.value=ht.grade.sat,W.uM.value=k&&at<2?ht.blur:0,W.toPrev.value.multiplyMatrices(et,pt.matrixWorld),W.toCar.value.copy(ht.car.matrixWorld).invert().multiply(pt.matrixWorld),et.copy(B),G.copy(ht.car.matrixWorld),k=!0,R(A,null),ht.over?.visible){ht.res.set(e.x,e.y);let I=n.autoClear;n.autoClear=!1,n.setRenderTarget(null),n.render(ht.over,pt),n.autoClear=I}return n.toneMapping=Et,n.outputColorSpace=Ft,Mt}return{opt:v,depth:h,iP:c,set lite(lt){at=lt},render:mt,pace:rt,cut(){k=!1},get scale(){return M},set scale(lt){M=lt},get avg(){return Z},get lite(){return at}}}var db,pb,To,M0=mn(()=>{Dn();Si();db=Fi.match(/vec3 headl[^\n]*/)[0],pb="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",To="uniform sampler2D tD;uniform vec4 iP;float lz(float d){return iP.w/(d*2.-1.+iP.z);}vec3 vp(vec2 u){float z=lz(texture2D(tD,u).r);return vec3((u*2.-1.)*iP.xy*-z,z);}"});function gb(){let n=[],t=[],e=[],i=[],s=[],r=(a,l,c,h=9,f=0)=>{let u=n.length/3;c.forEach(([p,d,_,m,g])=>{for(let w=0;w<h;w++){let A=w/h*6.2832;n.push(d+f+Math.cos(A)*m,p,_+Math.sin(A)*g),t.push(Math.cos(A)/m,0,Math.sin(A)/g),e.push(a),i.push(typeof l=="function"?l(p,Math.sin(A)):l)}});for(let p=1;p<c.length;p++)for(let d=0;d<h;d++){let _=u+(p-1)*h+d,m=u+(p-1)*h+(d+1)%h;s.push(_,_+h,m,m,_+h,m+h)}};r(0,1,[[.9,0,0,.01,.01],[.9,0,0,.165,.115],[1,0,0,.155,.11],[1.16,0,.005,.165,.115],[1.32,0,.01,.19,.12],[1.42,0,0,.185,.1],[1.475,0,-.01,.1,.075],[1.49,0,-.01,.05,.05]],12),r(0,0,[[1.45,0,-.005,.055,.055],[1.54,0,.005,.052,.055]],8),r(0,(a,l)=>a>1.69||l<-.15&&a>1.57?3:0,[[1.52,0,.03,.03,.04],[1.545,0,.025,.058,.075],[1.6,0,.012,.072,.092],[1.66,0,.005,.078,.098],[1.71,0,-.005,.078,.098],[1.755,0,-.01,.06,.078],[1.785,0,-.012,.012,.015]],12);for(let a of[-1,1]){let l=a>0?0:2;r(1+l,2,[[.97,0,0,.085,.1],[.9,0,0,.088,.1],[.72,0,0,.075,.085],[.5,0,.005,.056,.062],[.46,0,.005,.05,.055]],9,a*.088),r(2+l,c=>c<.1?4:2,[[.52,0,.005,.055,.062],[.4,0,-.012,.056,.065],[.2,0,-.005,.047,.05],[.1,0,0,.05,.056],[.099,0,.035,.046,.1],[.05,0,.05,.052,.135],[0,0,.05,.05,.13],[0,0,.05,.001,.001]],9,a*.088),r(5+l,1,[[1.455,-a*.02,0,.03,.03],[1.43,0,0,.056,.06],[1.3,a*.012,0,.047,.052],[1.15,a*.02,0,.042,.046]],8,a*.205),r(6+l,c=>c>1.06?1:0,[[1.17,a*.02,0,.04,.044],[1.061,a*.024,.004,.037,.04],[1.059,a*.024,.004,.032,.036],[.93,a*.028,.01,.026,.03],[.89,a*.03,.015,.034,.043],[.8,a*.03,.02,.022,.032],[.785,a*.03,.02,.002,.002]],8,a*.205)}let o=new ye;return o.setAttribute("position",new ne(n,3)),o.setIndex(s),o.computeVertexNormals(),o.setAttribute("pj",new ne(e,1)),o.setAttribute("pk",new ne(i,1)),o}function vb(){let n=new Ze({side:ke});return n.onBeforeCompile=t=>{ni(t),Is(t),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
`+xb).replace("#include <beginnormal_vertex>","vec3 objectNormal=normal;vec3 bp_=position;bend(bp_,objectNormal);").replace("#include <begin_vertex>","vec3 transformed=bp_;vPC=pk<.5?cs:pk<1.5?ct:pk<2.5?ch:pk<3.5?cs*cs*.16:vec3(.06,.055,.05);"),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vPC;`).replace("#include <color_fragment>","diffuseColor.rgb=vPC;").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*headl(vGW);`)},n.customProgramCacheKey=()=>"ks-person",n}function b0({scene:n,world:t,segsAt:e,hs:i,small:s,actor:r}){let o=s?12:34,a=gb(),l=vb(),c=new yn(a,l,o),h=M=>new ae(M),f=(M,T)=>{let L=new Wn(new Float32Array(o*T),T);return a.setAttribute(M,L),L},u=f("pa",4),p=f("cs",3),d=f("ct",3),_=f("ch",3),m=["#d9a884","#c68f68","#e3b896","#a8714c","#8a5a3c"].map(h),g=["#e8e6e0","#3b5f8a","#8c2f2f","#2f3236","#c9b27c","#4f7a5a","#b8c4cf","#d47f4a","#6a4f7d"].map(h),w=["#2c3a52","#3a3a3c","#8a7a5e","#1f2226","#5d6f86"].map(h);c.frustumCulled=!1,c.visible=!1,c.castShadow=!1,c.receiveShadow=!0,n.add(c);for(let M=0;M<o;M++){let T=(L,H)=>L[i(M*3.1+H)*L.length|0];T(m,1).toArray(p.array,M*3),T(g,5).toArray(d.array,M*3),T(w,9).toArray(_.array,M*3)}let A=new Wi(.34,14);A.rotateX(-Math.PI/2);let v=new yn(A,new gn({color:0,transparent:!0,opacity:.32,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-16}),o);v.frustumCulled=!1,v.visible=!1,n.add(v);let b=Array.from({length:o},(M,T)=>({on:!1,i:T,k:.95+i(T*7.3)*.14,sp:1.05+i(T*1.9)*.5,ph:i(T)*6})),E=new xe,x=new We,y=new tt(0,1,0),z=new tt,P=new tt,C=!1,N=M=>{let T=M.s,L=(T.bx-T.ax)/T.len,H=(T.bz-T.az)/T.len,X=(T.w.w/2+1)*M.side;return[T.ax+L*M.d-H*X,T.az+H*M.d+L*X,Math.atan2(L*M.dir,H*M.dir)]};function S(M,T){let L=r();for(let H=0;H<10;H++){let X=Math.random()*6.283,V=(T?12:75)+Math.random()*65,U=e(L.x+Math.sin(X)*V,L.z+Math.cos(X)*V).filter(G=>G.w.walk&&G.w.drive&&G.w.w<12&&G.len>5);if(!U.length)continue;M.s=U[Math.random()*U.length|0],M.side=Math.random()<.5?-1:1,M.dir=Math.random()<.5?-1:1,M.d=Math.random()*M.s.len;let[R,et,B]=N(M);if(!t.push(R,et,.3)){Object.assign(M,{on:!0,x:R,z:et,h:B,ox:0,oz:0,go:1,scare:0});return}}M.on=!1}function D(M,T){let L=Math.sin(T.h),H=Math.cos(T.h),X=Math.hypot(T.u,T.v),V=L*T.u+H*T.v,U=H*T.u-L*T.v;for(let R of b){let et=R.i;if(R.on&&Math.hypot(R.x-T.x,R.z-T.z)>150&&(R.on=!1),!R.on&&Math.random()<.1&&S(R),!R.on){E.makeScale(0,0,0),c.setMatrixAt(et,E),v.setMatrixAt(et,E);continue}if(R.d+=R.sp*R.go*R.dir*M,R.d<0||R.d>R.s.len){let ht=R.d>0,At=ht?R.s.b:R.s.a,Et=ht?R.s.bx:R.s.ax,Ft=ht?R.s.bz:R.s.az,Q=e(Et,Ft).filter(Vt=>Vt!==R.s&&Vt.w===R.s.w&&Vt.len>1&&(Vt.a===At||Vt.b===At));if(Q.length){let Vt=Q[0],Bt=Vt.b===At,Lt=(Bt?-1:1)===R.dir;R.s=Vt,Lt||(R.side=-R.side),R.dir=Bt?-1:1,R.d=Bt?Vt.len:0}else R.dir=-R.dir,R.d=Math.max(0,Math.min(R.s.len,R.d))}let[B,G,F]=N(R),j=1-Math.exp(-M*4),k=R.x-T.x,Z=R.z-T.z,st=k*L+Z*H,J=k*H-Z*L,nt=st*Math.sign(T.u||1);if(X>1.5&&nt>-2.5&&nt<3+X*1.1&&Math.abs(J)<2.1){let ht=Math.sign(J)||1;R.ox+=H*ht*M*(5+X*.35),R.oz-=L*ht*M*(5+X*.35),R.scare=1.3}let q=Math.hypot(Math.max(0,Math.abs(st)-2),Math.max(0,Math.abs(J)-.8));if(q<.55){let ht=Math.sign(J)||1;R.ox+=H*ht*(.55-q),R.oz-=L*ht*(.55-q)}if(R.scare=Math.max(0,R.scare-M),!R.scare){let ht=Math.exp(-M*.8);R.ox*=ht,R.oz*=ht}let $=R.x,at=R.z;R.x+=(B+R.ox-R.x)*(R.scare?1-Math.exp(-M*12):j),R.z+=(G+R.oz-R.z)*(R.scare?1-Math.exp(-M*12):j);let rt=t.push(R.x,R.z,.25);rt&&rt.kind!=="mover"&&(R.x+=rt.nx*rt.d,R.z+=rt.nz*rt.d);let mt=Math.hypot(R.x-$,R.z-at)/Math.max(M,.001);R.h+=mb((mt>.4?Math.atan2(R.x-$,R.z-at):F)-R.h)*(1-Math.exp(-M*7)),R.ph+=Math.min(mt,6)*M*4.3/R.k;let lt=Math.min(1.5,mt/1.25),pt=t.height(R.x,R.z)-.06;u.setXYZW(et,R.ph,lt,et*1.7,0),x.setFromAxisAngle(y,R.h),c.setMatrixAt(et,E.compose(z.set(R.x,pt,R.z),x,P.setScalar(R.k))),v.setMatrixAt(et,E.compose(z.set(R.x,pt+.03,R.z),x,P.setScalar(1)))}u.needsUpdate=c.instanceMatrix.needsUpdate=v.instanceMatrix.needsUpdate=!0}return{A:b,step(M,T){C&&D(M,T)},set(M){if(C=M,c.visible=v.visible=M,M)for(let T of b)T.on=!1,S(T,!0)}}}var mb,xb,S0=mn(()=>{Dn();Si();mb=n=>Math.atan2(Math.sin(n),Math.cos(n));xb=`uniform float uTime;attribute float pj,pk;attribute vec4 pa;attribute vec3 cs,ct,ch;varying vec3 vPC;
mat2 rt(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
void bend(inout vec3 p,inout vec3 n){float ph=pa.x,k=pa.y,sd=(pj>2.5&&pj<4.5)||pj>6.5?-1.:1.,sw=sin(ph)*sd,arm=step(4.5,pj),low=mod(pj,2.)<.5&&pj>.5?1.:0.;
if(pj>.5&&arm<.5){float hip=sw*.52*k,kn=(max(0.,cos(ph)*sd)*.95+.10)*k;if(low>.5){p.yz-=vec2(.49,.005);p.yz=rt(-kn)*p.yz;n.yz=rt(-kn)*n.yz;p.yz+=vec2(.49,.005);}p.y-=.93;p.yz=rt(hip)*p.yz;n.yz=rt(hip)*n.yz;p.y+=.93;}
if(arm>.5){float sh=-sw*.50*k+.03*sin(uTime*1.3+pa.z),el=(.25+.25*max(0.,-sw))*k+.12;if(low>.5){p.y-=1.16;p.yz=rt(el)*p.yz;n.yz=rt(el)*n.yz;p.y+=1.16;}p.y-=1.43;p.yz=rt(sh)*p.yz;n.yz=rt(sh)*n.yz;p.y+=1.43;}
if(pj<.5){float t=sin(ph)*.07*k*smoothstep(.9,1.4,p.y);p.xz=rt(t)*p.xz;n.xz=rt(t)*n.xz;}p.y+=(abs(cos(ph))*.045-.03)*k;}`});function E0(n,t,e,i){let s=new Gn,r=new Vn(4,4,{type:Er,format:wr,generateMipmaps:!0,minFilter:Qn});Ut.ref.value=r.texture,s.layers.set(1);let o=new tt,a=new tt(0,1,0),l=new tt,c=new xe,h=new tt,f=new tt,u=new Hn,p=new Fe,d=new Fe,_=new kt,m=0,g=.42;function w(v){v-m<2500||(m=v,t.traverse(b=>{if(b.isLight||b.userData.mirror)b.layers.enable(1);else if(b.isMesh||b.isPoints){let E=b.material.customProgramCacheKey?.()||"";/ks-(wall|bill|parked|person)/.test(E)&&!(b.isInstancedMesh&&/wall/.test(E))&&b.layers.enable(1)}}))}let A={rt:r,off(){Ut.refK.value=0},set k(v){g=v},render(v,b,E,x,y){w(E),n.getDrawingBufferSize(_);let z=Math.round(_.x*g),P=Math.round(_.y*g);if((r.width!==z||r.height!==P)&&r.setSize(z,P),v.updateMatrixWorld(),o.set(b.X,b.Y-.02,b.Z),a.set(b.nx,b.ny,b.nz).normalize(),l.setFromMatrixPosition(v.matrixWorld),c.extractRotation(v.matrixWorld),h.subVectors(o,l),h.dot(a)>0){Ut.refK.value=0;return}h.reflect(a).negate().add(o),f.set(0,0,-1).applyMatrix4(c).add(l),f.subVectors(o,f).reflect(a).negate().add(o),s.position.copy(h),s.up.set(0,1,0).applyMatrix4(c).reflect(a),s.lookAt(f),s.near=v.near,s.far=i?150:190,s.fov=v.fov,s.aspect=v.aspect,s.updateProjectionMatrix(),s.updateMatrixWorld(),Ut.refM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(s.projectionMatrix).multiply(s.matrixWorldInverse),u.setFromNormalAndCoplanarPoint(a,o).applyMatrix4(s.matrixWorldInverse),p.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let C=s.projectionMatrix.elements;d.set((Math.sign(p.x)+C[8])/C[0],(Math.sign(p.y)+C[9])/C[5],-1,(1+C[10])/C[14]),p.multiplyScalar(2/p.dot(d)),C[2]=p.x,C[6]=p.y,C[10]=p.z+1,C[14]=p.w;let N=e.scale.x,S=n.shadowMap.needsUpdate,D=n.toneMapping,M=n.getRenderTarget();e.scale.setScalar(s.far*.97/5e4),e.updateMatrixWorld(),n.shadowMap.needsUpdate=!1,n.toneMapping=On;let T=Ut.refK.value;Ut.refK.value=0;let L=[];for(let X of y)if(X.swap&&X.group.visible)for(let[V,,,U]of X.swap)V.geometry!==U&&(L.push(V,V.geometry),V.geometry=U);let H=x?x.value.z:0;x&&(x.value.z=0),n.setRenderTarget(r),n.clear(),n.render(t,s),n.setRenderTarget(M),x&&(x.value.z=H);for(let X=0;X<L.length;X+=2)L[X].geometry=L[X+1];A.tris=n.info.render.triangles,A.calls=n.info.render.calls,e.scale.setScalar(N),e.updateMatrixWorld(),n.shadowMap.needsUpdate=S,n.toneMapping=D,Ut.refK.value=1}};return A}var w0=mn(()=>{Dn();Si()});function A0({world:n,small:t,depth:e,iP:i}){let s={k:"clear",rain:0,ov:0,fog:0,wet:0,flash:0},r=t?900:2600,o=t?60:170,a=new as,l=9,c=null,h=!1,f=new _r;f.setAttribute("position",new ne([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),f.setIndex([0,1,2,0,2,3]),f.setAttribute("sd",new Wn(new Float32Array(r*4).map(()=>Math.random()),4));let u={tD:e,iP:i,t:{value:0},cam:{value:new tt},vel:{value:new tt},fwd:{value:new tt},am:{value:new ae},uNight:Ut.night,uHP:Ut.hp,uHY:Ut.hy,res:{value:new kt},k:{value:1}},p=Fi.match(/vec3 headl[^\n]*/)[0],d="uniform sampler2D tD;uniform vec4 iP;uniform vec2 res;float gap(float z){return iP.w/(texture2D(tD,gl_FragCoord.xy/res).r*2.-1.+iP.z)+z;}",_=new Mn({transparent:!0,depthTest:!1,depthWrite:!1,side:ke,uniforms:u,vertexShader:`attribute vec4 sd;uniform vec3 cam,vel,fwd;uniform float t;varying float vz,va,vy;varying vec3 wp;
void main(){vec3 B=vec3(30.,17.,30.),w=vec3(1.5,-(10.+sd.w*3.5),.9);vec3 c=cam+fwd*9.,p=sd.xyz*B+w*t;p=mod(p-c+B*.5,B)-B*.5+c;vec3 v=w-vel*.8,d=normalize(v),o=p-cam;float r=length(o);vec3 s=normalize(cross(d,o));p+=d*position.y*(.28+length(v)*.021)+s*position.x*(.0035+r*.0009);wp=p;vec4 q=viewMatrix*vec4(p,1.);vz=-q.z;va=smoothstep(.5,2.2,r)*(1.-smoothstep(9.,24.,r)*.6);vy=position.y;gl_Position=projectionMatrix*q;}`,fragmentShader:`varying float vz,va,vy;varying vec3 wp;uniform vec3 am;uniform float k,uNight,uHY;uniform vec4 uHP;${d}
${p}
void main(){if(gap(vz)>0.)discard;gl_FragColor=vec4(am+headl(wp)*.5,k*va*(.10+.16*sin(vy*3.14))*(1.+uNight*.2));}`}),m=new de(f,_);m.frustumCulled=!1,a.add(m);let g=new Float32Array(o*3),w=new Float32Array(o),A=new ye,v=[new Be(g,3),new Be(w,1)];A.setAttribute("position",v[0]),A.setAttribute("a",v[1]);let b=new Mn({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{...u,h:{value:600}},vertexShader:"attribute float a;varying float va,vz;varying vec3 wp;uniform float h;void main(){va=a;wp=position;vec4 p=viewMatrix*vec4(position,1.);vz=-p.z;gl_Position=projectionMatrix*p;gl_PointSize=a<=0.?0.:min(26.,h*projectionMatrix[1][1]/max(1.,vz)*(.10+.16*a));}",fragmentShader:`varying float va,vz;varying vec3 wp;uniform vec3 am;uniform float k,uNight,uHY;uniform vec4 uHP;${d}
${p}
void main(){if(gap(vz)>.25)discard;vec2 p=gl_PointCoord*2.-1.;p.y=-p.y;float y=p.y+.55,r=abs(p.x),c=va;float crown=smoothstep(.16,.0,abs(r-(.25+c*.55+y*.25)))*step(0.,y)*smoothstep(1.1*(1.-c*.6),.0,y);float ring=smoothstep(.14,0.,abs(length(vec2(p.x,y*3.2))-c*.9));gl_FragColor=vec4(am*1.25+headl(wp)*.6,(crown*.8+ring*.5)*(1.-c)*k*.7);}`}),E=new As(A,b);E.frustumCulled=!1,a.add(E);let x=new Float32Array(o).fill(1).map(()=>Math.random()),y=new tt,z=new tt,P=!0;return{s,stage:a,res:u.res.value,am:u.am.value,set onThunder(C){c=C},get moved(){return h},cut(){P=!0},set(C,N){s.k=C,N&&(Object.assign(s,T0[C]),s.wet=s.rain)},step(C,N,S,D,M){let T=T0[M?s.k:"clear"],L=1-Math.exp(-C*(M?.9:99)),H=s.ov,X=s.fog;for(let V of["rain","ov","fog"])s[V]+=(T[V]-s[V])*L,Math.abs(T[V]-s[V])<.004&&(s[V]=T[V]);if(s.wet+=((T.rain?1:0)-s.wet)*(1-Math.exp(-C*(M?T.rain?.55:.11:99))),s.wet<.01&&!T.rain&&(s.wet=0),s.wet>.99&&T.rain&&(s.wet=1),h=H!==s.ov||X!==s.fog||s.flash>0,s.flash=Math.max(0,s.flash-C*(s.flash>.5?6:2.2)),s.rain>.8&&(l-=C,l<0)){l=14+Math.random()*26,s.flash=1;let V=.6+Math.random()*2.6;setTimeout(()=>c?.(1-V/4),V*1e3)}if(Ut.wet.value=s.wet,Ut.rain.value=s.rain,Ut.ov.value=s.ov,Ut.flash.value=s.flash,m.visible=E.visible=s.rain>.02,!m.visible){P=!0;return}z.copy(N.position),P&&y.copy(z),P=!1,u.vel.value.lerp(y.subVectors(z,y).divideScalar(Math.max(C,.004)).clampLength(0,45),.25),y.copy(z),u.cam.value.copy(z),N.getWorldDirection(u.fwd.value),u.t.value=(u.t.value+C)%3600,f.instanceCount=r*s.rain|0,u.k.value=Math.min(1,s.rain*1.4),b.uniforms.h.value=D*.5;for(let V=0;V<o;V++){if(x[V]+=C*6.5,x[V]>=1){x[V]=Math.random()*.2;let U=4.5+Math.random()*14,R=(Math.random()-.5)*2.2+Math.atan2(u.fwd.value.x,u.fwd.value.z),et=z.x+Math.sin(R)*U,B=z.z+Math.cos(R)*U;g[V*3]=et,g[V*3+1]=n.height(et,B)+.02,g[V*3+2]=B}w[V]=V<o*s.rain?x[V]:0}v[0].needsUpdate=v[1].needsUpdate=!0}}}var T0,R0=mn(()=>{Dn();Si();T0={clear:{rain:0,ov:0,fog:0},rain:{rain:1,ov:1,fog:.22},fog:{rain:0,ov:.92,fog:1}}});function C0({scene:n,ground:t,lamps:e,small:i}){let s=i?90:220,r=new Float32Array(s*3),o=new Float32Array(s*4),a=new ye,l=new Be(r,3),c=new Be(o,4);a.setAttribute("position",l),a.setAttribute("c",c);let h=new Mn({transparent:!0,depthWrite:!1,blending:Rs,uniforms:{h:{value:400},mist:{value:0}},vertexShader:"attribute vec4 c;varying vec4 k;varying float s;uniform float h,mist;void main(){k=c;vec4 p=modelViewMatrix*vec4(position,1.);float d=max(.5,-p.z);p.xyz*=1.-min(.5,.45/d);gl_Position=projectionMatrix*p;s=c.w*(1.+mist*1.6);gl_PointSize=c.w<=0.||p.z>-.3?0.:clamp(s*h*projectionMatrix[1][1]/d+4.,0.,220.);k.rgb*=exp(-d*(.0022+mist*.008));}",fragmentShader:"varying vec4 k;varying float s;uniform float mist;void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p);if(r>1.)discard;float e=1.-r,a=atan(p.y,p.x),st=pow(abs(cos(a*3.)),26.)*.35+pow(abs(cos(a*2.+.6)),60.)*.2;float v=pow(e,7.)*3.2+pow(e,2.6)*(.20+mist*.34)+st*pow(e,3.2)*.55;gl_FragColor=vec4(k.rgb*v,1.);}"}),f=new As(a,h);f.frustumCulled=!1,f.renderOrder=7,f.visible=!1,f.userData.mirror=!0,n.add(f);let u=90,p=new Map;for(let A of e){let v=Math.floor(A[0]/u)+","+Math.floor(A[2]/u);p.has(v)||p.set(v,[]),p.get(v).push(A)}let d=[],_=-1e9,m=0,g=Array.from({length:8},()=>new Fe),w=(A,v,b,E,x,y,z)=>{m>=s||(r.set([A,v,b],m*3),o.set([E,x,y,z],m++*4))};return{pts:f,near8:g,step(A,v,b,E,x,y,z,P){if(f.visible=z,!z)return;let C=v.position,N=Ut.night.value,S=N>.2||Ut.ov.value>.6;if(h.uniforms.h.value=b*.5,h.uniforms.mist.value=P,m=0,A-_>400){_=A,d=[];let M=3;for(let T=-M;T<=M;T++)for(let L=-M;L<=M;L++)for(let H of p.get(Math.floor(C.x/u)+T+","+(Math.floor(C.z/u)+L))||[])d.push([Math.hypot(H[0]-C.x,H[2]-C.z),H]);d.sort((T,L)=>T[0]-L[0]),d.length=Math.min(d.length,s-70);for(let T=0;T<8;T++){let L=d[T]?.[1];L?g[T].set(L[0],L[1],L[2],1):g[T].set(0,0,0,0)}}let D=N<.2?.35:1;for(let M of y){if(!M.on)continue;let T=Math.sin(M.H),L=Math.cos(M.H),H=C.x-M.X,X=C.z-M.Z,V=Math.hypot(H,X)||1,U=(H*T+X*L)/V,R=t(M.X,M.Z)+.19,et=U>0?Math.pow(U,3):0,B=U<0?-U:0;for(let G of[-.57,.57])et>.02&&w(M.X+T*2.22+L*G,R+.66,M.Z+L*2.22-T*G,1.5*et*D,1.42*et*D,1.2*et*D,.55+et*N),B>.1&&S&&w(M.X-T*2.2+L*G,R+.86,M.Z-L*2.2-T*G,.8*B,.05*B,.03*B,.42)}{let M=Math.sin(x.h),T=Math.cos(x.h),L=C.x-E.position.x,H=C.z-E.position.z,X=Math.hypot(L,H)||1,V=(L*M+H*T)/X,U=x.braking?1:0,R=new tt;for(let et of[-.62,.62])V<-.2&&(S||U)&&(R.set(et*.9,.99,-2.02).applyMatrix4(E.matrixWorld),w(R.x,R.y,R.z,.3+U*1.1,.015+U*.05,.01+U*.03,.26+U*.36)),V>.3&&S&&X>4&&(R.set(et,.62,2.2).applyMatrix4(E.matrixWorld),w(R.x,R.y,R.z,1.6*V,1.5*V,1.3*V,.9))}if(N>.2)for(let[,M]of d)w(M[0],M[1],M[2],1.25*N,.86*N,.48*N,1.25);a.setDrawRange(0,m),l.needsUpdate=c.needsUpdate=!0}}}var P0=mn(()=>{Dn();Si()});function L0({D:n,KIND:t,RANK:e,ground:i,segsAt:s,tiles:r,cellOf:o,roadM:a,hs:l,inside:c}){let h=new Map,f=new Map,u=4,p=.115,d=(m,g,w,A)=>{for(let v of s(m,g)){if(!v.w.drive||v.w.f===A)continue;let b=v.bx-v.ax,E=v.bz-v.az,x=I0(((m-v.ax)*b+(g-v.az)*E)/(v.len*v.len),0,1);if(Math.hypot(v.ax+b*x-m,v.az+E*x-g)<v.w.w/2+.9)return!0}return!1};for(let[m,g,w,A,v,b,,E]of n.r){if(!(t[m]<2&&(b||m==="residential")&&!v)||A)continue;let x=m.replace("_link",""),y=.1+(e[x]||1)*.014,z=x==="tertiary"||x==="secondary"||l(E[0])<.22?2:1,P=[];for(let D=0;D<E.length;D+=2){let M=E[D]/10,T=E[D+1]/10;if(!c([M,T]))continue;let L=P[P.length-1];if(!L){P.push([M,T]);continue}let H=Math.hypot(M-L[0],T-L[1]),X=Math.max(1,Math.ceil(H/2.5));if(!(H<.05))for(let V=1;V<=X;V++)P.push([L[0]+(M-L[0])*V/X,L[1]+(T-L[1])*V/X])}let C=P.length;if(C<3)continue;let N=[0];for(let D=1;D<C;D++)N.push(N[D-1]+Math.hypot(P[D][0]-P[D-1][0],P[D][1]-P[D-1][1]));let S=N[C-1];for(let D of[-1,1]){let M=[];for(let T=0;T<C;T++){let L=P[Math.max(0,T-1)],H=P[Math.min(C-1,T+1)],X=H[0]-L[0],V=H[1]-L[1],U=Math.hypot(X,V)||1;X/=U,V/=U;let R=1;if(T&&T<C-1){let G=P[T],F=[G[0]-L[0],G[1]-L[1]],j=Math.hypot(...F)||1;R=Math.min(1.6,1/Math.max(.5,Math.abs((F[0]*X+F[1]*V)/j)))}let et=G=>[P[T][0]-V*D*G*R,P[T][1]+X*D*G*R],B=et(g/2+.85);M.push({X:et,nx:-V*D,nz:X*D,bad:T<2||T>C-3||d(B[0],B[1],g,E)})}for(let T=0;T<C;T++)M[T].up=M[T].bad||M[T-1]?.bad||M[T+1]?.bad?.012:p;for(let T=1;T<C;T++){let L=M[T-1],H=M[T];if(L.bad&&H.bad||L.bad||H.bad)continue;let X=L.X(g/2),V=H.X(g/2),U=L.X(g/2+1.7),R=H.X(g/2+1.7),et=o(...X),B=h.get(et);B||h.set(et,B={p:[],a:[],b:[],n:[],i:[]});let G=i(...X)+y,F=i(...V)+y,j=i(...U)+y,k=i(...R)+y,Z=g/2+1.7,st=(rt,mt,lt,pt,ht,At,Et)=>{B.p.push(rt[0],mt,rt[1]),B.a.push(lt*D,pt,Z,Math.min(pt,S-pt)),B.b.push(5,z),B.n.push(ht,At,Et)},J=rt=>{let mt=B.p.length/3;for(let lt of rt)st(...lt);D>0?B.i.push(mt,mt+1,mt+2,mt,mt+2,mt+3):B.i.push(mt,mt+2,mt+1,mt,mt+3,mt+2)},nt=Z-1.72;J([[X,G-.05,nt,N[T-1],-L.nx,0,-L.nz],[V,F-.05,nt,N[T],-H.nx,0,-H.nz],[V,F+H.up,nt,N[T],-H.nx,0,-H.nz],[X,G+L.up,nt,N[T-1],-L.nx,0,-L.nz]]),J([[X,G+L.up,Z-1.63,N[T-1],0,1,0],[V,F+H.up,Z-1.63,N[T],0,1,0],[R,k+H.up,Z,N[T],0,1,0],[U,j+L.up,Z,N[T-1],0,1,0]]),J([[U,j+L.up,Z,N[T-1],L.nx,0,L.nz],[R,k+H.up,Z,N[T],H.nx,0,H.nz],[R,k-.25,Z,N[T],H.nx,0,H.nz],[U,j-.25,Z,N[T-1],L.nx,0,L.nz]]);let q={ax:X[0],az:X[1],bx:V[0],bz:V[1],nx:L.nx,nz:L.nz,u:L.up+y-.19,v:H.up+y-.19},$=[X[0],V[0],U[0],R[0]],at=[X[1],V[1],U[1],R[1]];for(let rt=Math.floor((Math.min(...$)-.2)/u);rt<=(Math.max(...$)+.2)/u;rt++)for(let mt=Math.floor((Math.min(...at)-.2)/u);mt<=(Math.max(...at)+.2)/u;mt++){let lt=rt*100003+mt,pt=f.get(lt);pt||f.set(lt,pt=[]),pt.push(q)}}}}let _=0;for(let[m,g]of h){let w=new ye;for(let[v,b,E]of[["position",g.p,3],["normal",g.n,3],["ra",g.a,4],["rb",g.b,2]])w.setAttribute(v,new ne(b,E));w.setIndex(g.i),_+=g.i.length/3;let A=new de(w,a);A.receiveShadow=!0,A.visible=!1,m.group.add(A),m.near.push([A,380])}return{tris:_,lift(m,g){let w=f.get(Math.floor(m/u)*100003+Math.floor(g/u));if(!w)return 0;let A=0;for(let v of w){let b=v.bx-v.ax,E=v.bz-v.az,x=b*b+E*E||1,y=((m-v.ax)*b+(g-v.az)*E)/x;if(y<-.02||y>1.02)continue;let z=(m-v.ax-b*y)*v.nx+(g-v.az-E*y)*v.nz;z<-.14||z>1.85||(A=Math.max(A,(v.u+(v.v-v.u)*y)*Math.min(1,(z+.14)/.28,(1.85-z)/.2)))}return A}}}function _b(){let n=document.createElement("canvas");n.width=1024,n.height=256;let t=n.getContext("2d"),e=(r,o)=>{t.save(),t.translate(r*256+128,128),o(),t.restore()},i=(r,o,a=0)=>{t.beginPath();for(let l=0;l<r;l++)t.lineTo(Math.cos(a+l/r*6.2832)*o,Math.sin(a+l/r*6.2832)*o);t.closePath()};e(0,()=>{t.fillStyle="#f2f2ee",i(8,124,Math.PI/8),t.fill(),t.fillStyle="#b8141c",i(8,114,Math.PI/8),t.fill(),t.fillStyle="#f6f6f2",t.strokeStyle="#f6f6f2",t.lineCap=t.lineJoin="round",t.lineWidth=17;for(let[r,o]of[[-27,-44],[-9,-66],[9,-70],[27,-56]])t.beginPath(),t.moveTo(r,20),t.lineTo(r,o),t.stroke();t.beginPath(),t.moveTo(-34,30),t.lineTo(-56,-4),t.stroke(),t.beginPath(),t.roundRect(-36,6,72,66,22),t.fill()}),e(1,()=>{t.fillStyle="#b8141c",i(3,126,Math.PI/2),t.fill(),t.fillStyle="#f6f6f2",i(3,76,Math.PI/2),t.fill()}),e(2,()=>{t.fillStyle="#f2f2ee",t.fillRect(-104,-104,208,208),t.fillStyle="#12489b",t.fillRect(-97,-97,194,194),t.fillStyle="#f6f6f2",i(3,84,-Math.PI/2),t.fill(),t.fillStyle="#111",t.strokeStyle="#111",t.lineWidth=9,t.lineCap="round",t.beginPath(),t.arc(2,-30,9,0,7),t.fill(),t.beginPath(),t.moveTo(2,-18),t.lineTo(-2,8),t.lineTo(-18,34),t.moveTo(-2,8),t.lineTo(16,34),t.moveTo(-18,2),t.lineTo(2,-12),t.lineTo(18,4),t.stroke()}),e(3,()=>{t.fillStyle="#b8141c",i(40,120),t.fill(),t.fillStyle="#f6f6f2",i(40,92),t.fill(),t.fillStyle="#111",t.font="bold 104px Arial",t.textAlign="center",t.textBaseline="middle",t.fillText("50",0,8)});let s=new jn(n);return s.colorSpace=Je,s.anisotropy=4,s}function D0({D:n,scene:t,world:e,Buf:i,C:s,wallM:r,hs:o,segsAt:a,KIND:l,RANK:c,ground:h,hit:f,small:u,trails:p}){let d=()=>new i,_=s("#ffffff"),m=s("#2f5d3a"),g=s("#22282a"),w=s("#8b9294"),A=s("#8a6138"),v=s("#9aa09c"),b=s("#d6a91e"),E=d();E.box(0,.12,0,1.32,.82,.84,0,m),E.box(0,.94,0,1.4,.09,.92,0,g),E.box(0,.78,.44,1.4,.07,.06,0,m);for(let $ of[-.52,.52])for(let at of[-.3,.3])E.box($,0,at,.1,.13,.13,0,g);for(let $ of[-.4,0,.4])E.box($,.2,.43,.05,.56,.03,0,m);let x=d();x.box(0,0,0,.07,1.05,.07,0,g),x.box(0,.42,.17,.34,.52,.28,0,s("#3f4a3e")),x.box(0,.94,.17,.38,.05,.32,0,g);let y=d();for(let $ of[-.72,.72])y.box($,0,0,.07,.44,.46,0,g),y.box($,.44,-.2,.07,.44,.07,0,g);for(let $=0;$<4;$++)y.box(0,.44,-.15+$*.12,1.75,.045,.1,0,A);for(let $=0;$<3;$++)y.box(0,.58+$*.13,-.235,1.75,.1,.04,0,A);let z=d();z.box(0,0,0,.11,.82,.11,0,g),z.box(0,.62,0,.118,.1,.118,0,_),z.box(0,.82,0,.14,.04,.14,0,g);let P=d();P.box(0,0,0,.9,.12,.44,0,v),P.box(0,.12,0,.82,1.12,.36,0,s("#b9bcb2")),P.box(0,1.24,0,.9,.06,.44,0,v),P.box(0,.2,.185,.015,.95,.015,0,g),P.box(-.2,.8,.185,.14,.16,.01,0,b);let C=d();C.box(0,0,0,.06,2.75,.06,0,w);let N=new qn(.64,.64),S=new Ze({map:_b(),alphaTest:.5,side:ke});S.customProgramCacheKey=()=>"ks-prop",N.translate(0,2.42,.045),S.onBeforeCompile=$=>{ni($),Is($),$.vertexShader=$.vertexShader.replace("#include <common>",`#include <common>
attribute float sk;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=vec2((uv.x+sk)*.25,uv.y);`),$.fragmentShader=$.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
if(!gl_FrontFacing)diffuseColor.rgb=vec3(.28);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*headl(vGW)*2.2;`)};let D={bin:[E.geo(),.62,9,40],can:[x.geo(),.2,1,40],ben:[y.geo(),.7,4,30],bol:[z.geo(),.1,1.5,120],box:[P.geo(),.42,7,30],sign:[C.geo(),.12,1,60]},M={};for(let $ in D){let at=u?D[$][3]>>1:D[$][3],rt=M[$]=new yn(D[$][0],r,at);for(let mt=0;mt<at;mt++)rt.setColorAt(mt,_);rt.frustumCulled=!1,rt.castShadow=$!=="sign",rt.receiveShadow=!0,rt.count=0,t.add(rt)}let T=new yn(N,S,M.sign.instanceMatrix.count),L=new Wn(new Float32Array(T.instanceMatrix.count),1);N.setAttribute("sk",L),T.frustumCulled=!1,T.castShadow=!0,T.count=0,t.add(T);let H=[],X=64,V=new Map,U=($,at,rt,mt,lt=0)=>{if(f(at,rt))return;for(let At of a(at,rt)){if(!At.w.drive)continue;let Et=At.bx-At.ax,Ft=At.bz-At.az,Q=I0(((at-At.ax)*Et+(rt-At.az)*Ft)/(At.len*At.len),0,1);if(Math.hypot(At.ax+Et*Q-at,At.az+Ft*Q-rt)<At.w.w/2+.2)return}if(e.push(at,rt,D[$][1]*.8))return;let pt={k:$,x:at,z:rt,h:mt,s:lt,y:0,px:at,pz:rt,ph:mt};H.push(pt);let ht=Math.floor(at/X)+","+Math.floor(rt/X);V.has(ht)||V.set(ht,[]),V.get(ht).push(pt)},R=new Map;for(let $ of n.r)if(l[$[0]]<3&&!$[4])for(let at=0;at<$[7].length;at+=2){let rt=$[7][at]+","+$[7][at+1];R.has(rt)||R.set(rt,[]),R.get(rt).push([$,at])}for(let[$,at,rt,mt,lt,pt,,ht]of n.r){if(!(l[$]<2&&(pt||$==="residential")&&!lt)||mt)continue;let At=o(ht[0]*.7)*40;for(let Ft=2;Ft<ht.length;Ft+=2){let Q=ht[Ft-2]/10,Vt=ht[Ft-1]/10,Bt=ht[Ft]/10,Lt=ht[Ft+1]/10,Mt=Math.hypot(Bt-Q,Lt-Vt);if(Mt<1)continue;let ie=(Bt-Q)/Mt,Pt=(Lt-Vt)/Mt,ee=Math.atan2(ie,Pt);for(let W=0;W<Mt;W+=7){At+=7;let I=o(Q*1.3+Vt+W*.37),ut=I<.5?-1:1,Rt=at/2,vt=(St,Tt=0)=>[Q+ie*(W+Tt)-Pt*ut*(Rt+St),Vt+Pt*(W+Tt)+ie*ut*(Rt+St)],Dt=Math.atan2(Pt*ut,-ie*ut),Ht=o(At*3.3+Q);if(Ht<.045)U("bin",...vt(1.25),Dt),o(At)<.5&&U("bin",...vt(1.25,1.55),Dt);else if(Ht<.1)U("can",...vt(1.4),Dt);else if(Ht<.13)U("ben",...vt(1.3),Dt);else if(Ht<.155)U("box",...vt(1.45),Dt);else if(Ht<.2)for(let St=0;St<5;St++)U("bol",...vt(.3,St*1.35),0)}}let Et=c[$.replace("_link","")]||1;for(let[Ft,Q,Vt]of[[0,2,1],[ht.length-2,ht.length-4,0]]){let Bt=R.get(ht[Ft]+","+ht[Ft+1])||[],Lt=0,Mt=0;for(let[Dt]of Bt)Dt[7]!==ht&&(Lt=Math.max(Lt,c[Dt[0].replace("_link","")]||1),Mt=Math.max(Mt,Dt[1]));if(!Lt||rt&&Vt)continue;let ie=ht[Ft]/10,Pt=ht[Ft+1]/10,ee=Math.hypot(ht[Q]/10-ie,ht[Q+1]/10-Pt)||1,W=(ht[Q]/10-ie)/ee,I=(ht[Q+1]/10-Pt)/ee,ut=Mt/2+2.6;if(ut>ee)continue;let Rt=ie+W*ut-I*-1*(at/2+.45),vt=Pt+I*ut+W*-1*(at/2+.45);if(U("sign",Rt,vt,Math.atan2(W,I),Lt>Et&&o(ie)<.6?0:1),at>5){let Dt=ut+22;Dt<ee&&U("sign",ie+W*Dt+I*(at/2+.45),Pt+I*Dt-W*(at/2+.45),Math.atan2(W,I),o(Pt)<.5?2:3)}}}let et=new xe,B=new We,G=new vi(0,0,0,"YXZ"),F=new tt,j=new tt(1,1,1),k=-1e9,Z=[],st=!1,J=new Set,nt=$=>{et.compose(F.set($.x,$.Y,$.z),B.setFromEuler(G.set($.rx||0,$.h,$.rz||0)),j),M[$.k].setMatrixAt($.i,et),$.k==="sign"&&(T.setMatrixAt($.i,et),L.array[$.i]=$.s)},q=()=>{for(let $ in M)M[$].instanceMatrix.needsUpdate=!0;T.instanceMatrix.needsUpdate=L.needsUpdate=!0};return{all:H,set($){st=$;for(let at in M)M[at].visible=$;if(T.visible=$,!$){for(let at of H)at.hitT&&Object.assign(at,{x:at.px,z:at.pz,h:at.ph,rx:0,rz:0,hitT:0});J.clear()}k=-1e9},step($,at,rt,mt){if(!st)return;if($-k>350){k=$,Z=[];let Et=u?1:2;for(let Q=-Et;Q<=Et;Q++)for(let Vt=-Et;Vt<=Et;Vt++)for(let Bt of V.get(Math.floor(rt.x/X)+Q+","+(Math.floor(rt.z/X)+Vt))||[])Z.push(Bt);for(let Q of Z)Q.d=Math.hypot(Q.x-rt.x,Q.z-rt.z);Z.sort((Q,Vt)=>Q.d-Vt.d);let Ft={};Z=Z.filter(Q=>(Ft[Q.k]??=0,Ft[Q.k]>=M[Q.k].instanceMatrix.count?(Q.i=-1,!1):(Q.i=Ft[Q.k]++,Q.Y===void 0&&(Q.Y=e.height(Q.x,Q.z)-.03),nt(Q),!0)));for(let Q in M)M[Q].count=Ft[Q]||0;T.count=M.sign.count,q()}let lt=Math.sin(rt.h),pt=Math.cos(rt.h),ht=Math.hypot(rt.u,rt.v),At=!1;for(let Et of Z){let Ft=Et.x-rt.x,Q=Et.z-rt.z;if(Math.abs(Ft)>4||Math.abs(Q)>4||Et.vy!==void 0&&Et.hitT>$-250)continue;let Vt=D[Et.k][1],Bt=Ft*lt+Q*pt,Lt=Ft*pt-Q*lt;if(Math.abs(Bt)>2.15+Vt||Math.abs(Lt)>.95+Vt||ht<.4)continue;let Mt=D[Et.k][2],ie=1/(1+Mt*.12),Pt=lt*rt.u+pt*rt.v,ee=pt*rt.u-lt*rt.v;Et.hitT=$,Et.vx=Pt*(1.05*ie+.15)+pt*Lt*1.3,Et.vz=ee*(1.05*ie+.15)-lt*Lt*1.3,Et.vy=Math.min(6.5,ht*.24*ie+.6),Et.wx=(Math.random()*.6+.5)*ht*.28*ie*(Bt>0?1:-1),Et.wz=(Math.random()-.5)*ht*.5*ie,Et.wy=(Math.random()-.5)*ht*.4*ie;let W=1-Math.min(.3,Mt*.018);rt.u*=W,rt.v*=W,J.add(Et),mt(Math.min(7,1.3+ht*.13*(1+Mt*.12)),Et.x,Et.z)}for(let Et of J){Et.vy-=9.8*at,Et.x+=Et.vx*at,Et.z+=Et.vz*at,Et.Y+=Et.vy*at,Et.rx=(Et.rx||0)+Et.wx*at,Et.rz=(Et.rz||0)+Et.wz*at,Et.h+=Et.wy*at;let Ft=e.height(Et.x,Et.z)-.03,Q=Math.max(Math.abs(Math.sin(Et.rx)),Math.abs(Math.sin(Et.rz)))*Math.min(.45,D[Et.k][1]+.06);if(Et.Y<Ft+Q){Et.Y=Ft+Q,Et.vy=Math.abs(Et.vy)>1.2?-Et.vy*.32:0;let Vt=Math.exp(-at*5);Et.vx*=Vt,Et.vz*=Vt,Et.wy*=Vt;for(let Lt of["x","z"]){let Mt="r"+Lt,ie=Math.round(Et[Mt]/1.5708)*1.5708;Et["w"+Lt]*=Math.exp(-at*7),Et[Mt]+=(ie-Et[Mt])*(1-Math.exp(-at*5))}let Bt=e.push(Et.x,Et.z,.2);Bt&&Bt.kind!=="mover"&&(Et.x+=Bt.nx*Bt.d,Et.z+=Bt.nz*Bt.d)}Et.i>=0&&(nt(Et),At=!0),$-Et.hitT>5e3&&Math.hypot(Et.vx,Et.vz)<.1&&J.delete(Et)}At&&q()}}}var I0,N0=mn(()=>{Dn();Si();I0=(n,t,e)=>Math.max(t,Math.min(e,n))});var h2=xg(()=>{Dn();Lm();Ym();Si();jm();i0();r0();c0();f0();p0();_0();M0();S0();w0();R0();P0();N0();var Te=window.KS,be=Te.grid,en=be.cs,ps=be.seg,kn=be.nx,pi=be.ny,le=n=>document.querySelector(n),od=n=>{let t=atob(n),e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return new Int16Array(e.buffer)},Ue=n=>{let t=Math.sin(n*127.1+11.7)*43758.5453;return t-Math.floor(t)},yb=od(Te.h),Jh=kn*ps+1,ad=pi*ps+1,Fs=en/ps,Ns=(n,t)=>yb[t*Jh+n]/20;function Ne(n,t){let e=(n-be.x)/Fs,i=(t-be.z)/Fs;e=Math.max(0,Math.min(Jh-1.001,e)),i=Math.max(0,Math.min(ad-1.001,i));let s=e|0,r=i|0;e-=s,i-=r;let o=Ns(s+1,r),a=Ns(s,r+1);if(e+i<=1){let c=Ns(s,r);return c+(o-c)*e+(a-c)*i}let l=Ns(s+1,r+1);return l+(a-l)*(1-e)+(o-l)*(1-i)}var rn=new mh({antialias:!0,stencil:!0,powerPreference:"high-performance"});rn.setPixelRatio(Math.min(devicePixelRatio,matchMedia("(pointer:coarse)").matches?1.6:1.25));rn.shadowMap.enabled=!0;rn.shadowMap.type=Mr;rn.shadowMap.autoUpdate=!1;rn.toneMapping=On;le("#stage").appendChild(rn.domElement);var Ge=new as,Ee=new Gn(50,1,2,6e4);Ge.fog=new ea(13228258,9e3,34e3);var Do=new xa(14674677,9078386,1.75),si=new _a(16773596,2.5);si.castShadow=!0;si.shadow.mapSize.set(...matchMedia("(pointer:coarse)").matches?[1024,1024]:[2048,2048]);si.shadow.bias=-6e-4;si.shadow.normalBias=.6;Ge.add(Do,si,si.target);var td={night:Ut.night},zh=4,dn=(n=3)=>{zh=Math.max(zh,n)},ka=Nm(),ja=new de(new qi(5e4,24,14),ka);ja.frustumCulled=!1;Ge.add(ja);var jh=(n,t)=>new Promise((e,i)=>{let s=new Image;t&&(s.crossOrigin="anonymous"),s.onload=()=>e(s),s.onerror=i,s.src=n}),Us;async function Mb(){let n=Te.hz,t=od(n.h),e=n.n+1,i=new Float32Array(e*e*3),s=new Float32Array(e*e*2),r=[],o=be.x+kn*en,a=be.z+pi*en,l=2*n.b/n.n;for(let d=0;d<e;d++)for(let _=0;_<e;_++){let m=d*e+_,g=-n.b+_*l,w=-n.b+d*l,A=t[m]/10;g>be.x-10&&g<o+10&&w>be.z-10&&w<a+10&&(A=Ne(g,w)-70),i.set([g,A,w],m*3),s.set([_/n.n,1-d/n.n],m*2),_<n.n&&d<n.n&&r.push(m,m+e,m+1,m+1,m+e,m+e+1)}let c=new ye;c.setAttribute("position",new Be(i,3)),c.setAttribute("uv",new Be(s,2)),c.setIndex(r),c.computeVertexNormals();let h=new Cn(await jh(n.img));h.colorSpace=Je,h.needsUpdate=!0,Ge.add(new de(c,new Ze({map:h})));let f=[],u=(d,_,m,g)=>{let w=Ne(d,_),A=Ne(m,g);f.push(d,w,_,d,w-220,_,m,A,g,m,A,g,d,w-220,_,m,A-220,g)};for(let d=0;d<Jh-1;d++){let _=be.x+d*Fs,m=_+Fs;u(_,be.z,m,be.z),u(_,a,m,a)}for(let d=0;d<ad-1;d++){let _=be.z+d*Fs,m=_+Fs;u(be.x,_,be.x,m),u(o,_,o,m)}let p=new ye;p.setAttribute("position",new ne(f,3)),p.computeVertexNormals(),Ge.add(new de(p,new Ze({color:7829594,side:ke})))}var ri=[],bb=(n,t)=>ri[t*kn+n],Qh=(n,t)=>bb(Math.max(0,Math.min(kn-1,Math.floor((n-be.x)/en))),Math.max(0,Math.min(pi-1,Math.floor((t-be.z)/en)))),Po=4,No=en/Po,Os=[],Ha=(n,t)=>Os[Math.max(0,Math.min(pi*Po-1,Math.floor((t-be.z)/No)))*kn*Po+Math.max(0,Math.min(kn*Po-1,Math.floor((n-be.x)/No)))];for(let n=0;n<pi*Po;n++)for(let t=0;t<kn*Po;t++){let e=be.x+(t+.5)*No,i=be.z+(n+.5)*No,s=new _n;Ge.add(s),Os.push({x:e,z:i,y:Ne(e,i),id:Os.length,group:s,near:[],lit:[],tr:[]})}function Sb(){let n=[],t=ps+1;for(let i=0;i<ps;i++)for(let s=0;s<ps;s++){let r=i*t+s;n.push(r,r+t,r+1,r+1,r+t,r+t+1)}let e=(i,s)=>{let r=Ns(Math.max(0,i-1),s),o=Ns(Math.min(Jh-1,i+1),s),a=Ns(i,Math.max(0,s-1)),l=Ns(i,Math.min(ad-1,s+1)),c=[r-o,2*Fs,a-l],h=Math.hypot(...c);return c.map(f=>f/h)};for(let i=0;i<pi;i++)for(let s=0;s<kn;s++){let r=[],o=[],a=[];for(let p=0;p<t;p++)for(let d=0;d<t;d++){let _=s*ps+d,m=i*ps+p;r.push(be.x+_*Fs,Ns(_,m),be.z+m*Fs),o.push(d/ps,1-p/ps),a.push(...e(_,m))}let l=new ye;l.setAttribute("position",new ne(r,3)),l.setAttribute("uv",new ne(o,2)),l.setAttribute("normal",new ne(a,3)),l.setIndex(n);let c=Um(),h=Fm(),f=new de(l,c);f.receiveShadow=!0,Ge.add(f);let u={i:s,j:i,x:be.x+(s+.5)*en,z:be.z+(i+.5)*en,mesh:f,mat:c,rmat:h,lvl:0,want:0,group:new _n,trees:null,near:[],lit:[],id:i*kn+s};u.y=Ne(u.x,u.z),Ge.add(u.group),ri.push(u),Dh(u,ed(u,128),0)}}function Dh(n,t,e){let i=new jn(t);i.colorSpace=Je,i.anisotropy=4,i.generateMipmaps=!0,i.minFilter=Qn;let s=n.mat.map;n.mat.map=n.rmat.map=i,n.mat.needsUpdate=n.rmat.needsUpdate=!s,s&&s.dispose(),n.lvl=e,dn()}var hi="sat",U0=!1,Bh=!1,Kn=matchMedia("(pointer:coarse)").matches;function ed(n,t){let e=document.createElement("canvas");e.width=e.height=t;let i=e.getContext("2d"),s=Us.width/kn,r=Us.height/pi;return i.imageSmoothingQuality="high",i.drawImage(Us,n.i*s,n.j*r,s,r,0,0,t,t),e}var Q0={forest:"#5d7340",wood:"#5d7340",scrub:"#7f8450",orchard:"#7d8a4c",farmland:"#a8935f",meadow:"#8f9455",grass:"#6d8a3e",park:"#66873c",recreation_ground:"#66873c",pitch:"#4f8038",track:"#a2563c",playground:"#b98d58",cemetery:"#a49c80",water:"#3f6f80",swimming_pool:"#4aa3c0",parking:"#77756f",industrial:"#98928a",retail:"#9b958b",residential:"#99885f",heath:"#8f8550"},hT=Object.keys(Q0),F0=n=>({residential:0,industrial:1,retail:1,heath:1,farmland:1,meadow:1,forest:2,wood:2,scrub:2,orchard:2,park:3,recreation_ground:3,cemetery:3,grass:4,parking:5,pitch:6,track:5,playground:6,water:7,swimming_pool:8})[n]??0,O0;function Eb(n,t){let e=document.createElement("canvas");e.width=e.height=t;let i=e.getContext("2d"),s=t/en,r=be.x+n.i*en,o=be.z+n.j*en;i.imageSmoothingQuality="high",i.drawImage(Us,n.i*Us.width/kn,n.j*Us.height/pi,Us.width/kn,Us.height/pi,0,0,t,t),i.globalAlpha=.38,i.fillStyle="#958a5c",i.fillRect(0,0,t,t),O0??=Te.a.map(a=>{let l=1e9,c=-1e9,h=1e9,f=-1e9;for(let u=0;u<a[2].length;u+=2)l=Math.min(l,a[2][u]),c=Math.max(c,a[2][u]),h=Math.min(h,a[2][u+1]),f=Math.max(f,a[2][u+1]);return{a,x0:l/10,x1:c/10,z0:h/10,z1:f/10}}).sort((a,l)=>F0(a.a[0])-F0(l.a[0]));for(let{a,x0:l,x1:c,z0:h,z1:f}of O0)if(!(c<r||l>r+en||f<o||h>o+en)){i.beginPath();for(let u of[a[2],...a[3]]){for(let p=0;p<u.length;p+=2)i[p?"lineTo":"moveTo"]((u[p]/10-r)*s,(u[p+1]/10-o)*s);i.closePath()}i.globalAlpha=/pitch|water|pool|parking|play|track/.test(a[0])?1:.62,i.fillStyle=Q0[a[0]],i.fill("evenodd"),a[0]==="pitch"&&(i.strokeStyle="#eef3e6",i.lineWidth=.3*s,i.stroke())}return e}var tg=(n,t,e)=>`https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${n}/${e}/${t}`,Ya=0,eg=0;async function wb(n,t){n.busy=!0,Ya++;let e=hi;try{if(e==="map"){Dh(n,Eb(n,[256,512,1024,2048][t]),t);return}if(Bh){Dh(n,ed(n,512),t);return}let i=t,s=1<<i,r=ed(n,256*s),o=r.getContext("2d"),a=0;if(await Promise.all(Array.from({length:s*s},async(l,c)=>{let h=c%s,f=c/s|0;try{o.drawImage(await jh(tg(15+i,(be.tx+n.i)*s+h,(be.ty+n.j)*s+f),!0),h*256,f*256),a++}catch{eg++}})),e!==hi)return;a?(U0=!1,Dh(n,r,t)):(U0=!0,n.retry=performance.now()+2e4,sr("אין חיבור לצילום המפורט. מוצג צילום Sentinel-2 ברזולוציה של 10 מטר."))}finally{n.busy=!1,Ya--}}function Tb(){if(Ya>=6)return;let n=$a(),t=[];for(let e of ri){let i=Math.max(0,Math.abs(Ee.position.x-e.x)-en/2),s=Math.max(0,Math.abs(Ee.position.z-e.z)-en/2),r=Math.hypot(i,s,Math.max(0,Ee.position.y-e.y)),o=Math.hypot(n.x-e.x,n.z-e.z),a=e.lvl?r<(Kn?60:900)?3:r<(Kn?1500:2600)?2:1:1;!e.busy&&!(e.retry>performance.now())&&(e.lvl<a||e.lvl===3&&r>(Kn?500:2200)||e.m!==hi)&&t.push([r+o*.5+(e.lvl?5e3:0),e,a])}t.sort((e,i)=>e[0]-i[0]);for(let[,e,i]of t.slice(0,6-Ya))e.m=hi,wb(e,i)}var ii=new Ze({vertexColors:!0,side:ke});ii.customProgramCacheKey=()=>"ks-wall"+!!Ut.fc.value;ii.onBeforeCompile=n=>{ni(n),Is(n),Ua(n),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 wuv;attribute vec2 wst;varying vec2 vW;varying vec2 vS;flat varying vec3 vN0;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=wuv;vS=wst;vN0=normal;
#ifdef USE_INSTANCING
vN0=mat3(instanceMatrix)*normal;
#endif`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vW;varying vec2 vS;flat varying vec3 vN0;
float hh(vec2 p){return fract(sin(dot(p,vec2(12.99,78.23)))*43758.5);}
float bx(vec2 c,vec2 a,vec2 b,vec2 f){vec2 q=smoothstep(a-f,a+f,c)*(1.-smoothstep(b-f,b+f,c));return q.x*q.y;}`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 gl0=vec3(0.),nb_=vec3(-9.);float spk=0.,spr=1.;
#ifdef KS_TX
{float st=floor(vS.x+.5),cw=max(.6,(vS.x-st)*20.),bk=floor(fract(vS.y)*997.+.5),b1=hh(vec2(bk,1.)),b2=hh(vec2(bk,7.));vec2 c=fract(vW),id=floor(vW);
vec3 V=vGW-cameraPosition;float dist=length(V);V/=dist;vec3 N=normalize(vN0);if(dot(N,V)>0.)N=-N;bool vert=abs(N.y)<.5;vec3 T=vert?normalize(vec3(N.z,0.,-N.x)):vec3(1.,0.,0.),Bt=vert?vec3(0.,1.,0.):vec3(0.,0.,-1.);
vec2 wp=vert?vec2(dot(vGW.xz,T.xz),vGW.y):vec2(vGW.x,-vGW.z);float nr=1.-smoothstep(50.,190.,dist);vec4 n1=texture2D(uNz,wp/9.),n2=texture2D(uNz,wp/1.3);float strk=texture2D(uNz,vec2(wp.x/3.1,wp.y/41.)).r;
vec3 col=diffuseColor.rgb*(st<2.5||st>8.5?1.38:1.);bool win=st<2.5||st>4.5&&st<5.5||st>9.5,clad=(st>.5&&st<2.5||st>4.5&&st<5.5||st>11.5||st>9.5&&st<10.5)&&b1>.66||st>8.5&&st<9.5&&vS.y>199.;
float ly=st>3.5&&st<4.5?9.:clad||st>2.5&&st<3.5?4.:3.;vec2 tuv=wp/(ly>8.?2.7:ly>3.5?3.:2.3);vec3 t=tx(tuv,ly);vec2 tnn=tn(tuv,ly);
vec3 dw_=td(tuv,ly);t*=mix(1.,.45+.75*dw_.b,nr);spr=st>5.5&&st<7.5?1.:dw_.r;if(st>5.5&&st<7.5)t=vec3(1.);if(!vert&&st>8.5)t=tx(wp/2.2,6.);
if(ly>8.)col*=mix(t,vec3(1.),.3)*1.12;else col*=mix(vec3(1.),t,(st<8.5?.55:.45)*mix(.35,1.,nr));
if(clad){vec2 pg=vec2(wp.x/.92,wp.y/.56);pg.x+=.5*mod(floor(pg.y),2.);vec2 g=fract(pg),fp=clamp(fwidth(pg),.004,1.);vec2 e=smoothstep(vec2(.0),vec2(.018)+fp,g)*(1.-smoothstep(vec2(.982)-fp,vec2(1.),g));float fr=smoothstep(.3,.9,max(fp.x,fp.y));col*=mix((.88+.2*hh(floor(pg)))*mix(st>8.5&&st<9.5?.80:.62,1.,e.x*e.y),.97,fr);col=mix(col,vec3(dot(col,vec3(.33)))*vec3(1.05,1.,.92),.35);}
if(vert&&(win||st>8.5)){col*=1.-(.15*(1.-n1.r)+.06*(1.-n2.g)-.09);col*=1.-.20*smoothstep(.5,.85,strk)*(.4+.6*nr);}
if(st>2.5&&st<3.5){float rb=abs(fract(wp.x*3.2)-.5)*2.,fa=clamp(fwidth(wp.x)*3.2,0.,1.);col*=mix(.74+.36*rb,.94,fa)*(.8+.35*n1.r);col=mix(col,vec3(.24,.13,.07),.35*smoothstep(.62,.9,strk)*nr);tnn+=vec2((rb-.5)*1.1*(1.-fa),0.);}
if(st>5.5&&st<6.5){vec3 q=tx(vec2(wp.x,vW.y)/2.6,5.);col=q*(vS.y>.5?vec3(.19,.075,.05):vec3(.36,.165,.095));}
if(st>6.5&&st<7.5){vec4 l=texture2D(uNz,wp*1.1),l2=texture2D(uNz,wp.yx*2.7);col*=.22+1.05*l.g*(.45+1.1*l2.g);tnn=vec2(l.g-.5,l2.g-.5)*2.4;}
float m=-1.;vec2 sc=vec2(cw,3.1)/2.56,q=vec2((c.x-.5)*sc.x+.5,c.y*sc.y);float r=hh(id+floor(vS.y)*17.+bk*.13),r2=hh(id*3.1+floor(vS.y)*5.+bk*.31);
if(win){if(st<.5){m=b2>.6?(r<.4?4.:r<.75?10.:r<.88?5.:1.):(r<.34?0.:r<.56?1.:r<.70?2.:r<.86?10.:5.);if(id.y<.5){if(r2>.88)m=11.;else if(r2>.5)m=3.;}}
 else if(st<1.5){m=r<.34?(b2>.6?4.:0.):r<.60?1.:r<.72?2.:r<.86?5.:0.;if(id.y<.5){if(r2>.88)m=15.;else if(r2>.62)m=3.;}}
 else if(st<2.5||st<5.5&&st>4.5){m=14.;q.x=c.x;sc.x=1.;if(id.y<.5&&r2>.84){m=15.;sc.x=cw/2.56;q.x=(c.x-.5)*sc.x+.5;}}
 else if(st<10.5)m=b2>.5?7.:6.;else if(st<11.5){m=b2>.42?8.:9.;sc=vec2(1.03,1.);q=vec2((c.x-.5)*1.03+.5,c.y*1.02-.02);}
 else{if(id.y<.5){m=r<.72?12.:13.;sc.x=1.04;q.x=(c.x-.5)*1.04+.5;}else m=b2>.5?14.:0.;}}
if(st>2.5&&st<3.5&&id.y<.5&&r>.72){m=13.;q.y=c.y*4.5/3.3;sc.y=4.5/3.3;}
vec2 gx=dFdx(vW)*sc*.25,gy=dFdy(vW)*sc*.25;float ld=max(length(gx),length(gy))*2048.,cl=min(1.,40./ld);gx*=cl;gy*=cl;float far=smoothstep(30.,110.,ld);
float a=0.,gs=0.;if(m>-.5&&q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){vec2 u=(vec2(mod(m,4.),3.-floor(m/4.))+clamp(q,.006,.994))*.25;vec4 f=textureGrad(uFC,u,gx,gy);vec3 fb=textureGrad(uFN,u,gx,gy).xyz;a=f.a;gs=smoothstep(.35,.85,fb.z)*a;
 float un=0.;{vec2 uo=(vec2(mod(m,4.),3.-floor(m/4.))+clamp(q+vec2(.012,.05),.006,.994))*.25;un=textureGrad(uFC,uo,gx*3.,gy*3.).a;}col*=1.-.34*un*(1.-a)*nr;
 vec3 fc=f.rgb*(st>10.5&&st<11.5?1.05:1.12);col=mix(col,fc,a);float sg=sign(dFdx(vW.x)*dFdx(wp.x)+dFdy(vW.x)*dFdy(wp.x)+1e-9);tnn=mix(tnn,(fb.xy*2.-1.)*vec2(sg,1.)*1.2*(1.-gs),step(.5,a));}
if(st>11.5&&vW.y>.86&&vW.y<1.02){float sgk=hh(vec2(floor(wp.x/6.5),bk));vec3 sc_=sgk<.25?vec3(.62,.05,.04):sgk<.5?vec3(.03,.13,.42):sgk<.72?vec3(.75,.48,.03):vec3(.04,.33,.14);float gp=step(.03,fract(wp.x/6.5))*step(fract(wp.x/6.5),.97);col=mix(col,sc_,gp);gl0+=sc_*gp*uNight*1.6;a=max(a,gp);}
col=mix(col,vec3(.15,.17,.18),win?far*.30*(1.-a):0.);if(vert&&st<9.5&&st!=7.)col*=.70+.30*smoothstep(0.,.9,vW.y*(st>3.5&&st<4.5?1.:3.));
{float w_=uWet*(vert?.16+.34*smoothstep(.45,.75,strk)+.25*(1.-smoothstep(0.,1.4,vW.y*3.)):.38);col*=1.-w_;spr=mix(spr,.35,w_);}diffuseColor.rgb=col;if(st<8.5||win||vert)nb_=normalize(N+(T*tnn.x+Bt*tnn.y)*mix(.25,.95,nr)*(1.-far));
if(st>8.5&&st<9.5&&vS.y>99.&&vS.y<199.){vec2 g=fract(vW),fp=clamp(fwidth(vW),.002,.45);g=min(g,1.-g);float mu=max(1.-smoothstep(.025,.025+fp.x,g.x),1.-smoothstep(.02,.02+fp.y,g.y))*(1.-smoothstep(.2,.45,max(fp.x,fp.y)));diffuseColor.rgb=mix(vec3(.018,.026,.028)+.03*n1.r,vec3(.10,.12,.115),mu);gs=1.-mu;gl0+=vec3(1.,.68,.36)*(step(.4,hh(floor(vW)+floor(wp/4.)))*.42*(.5+.5*c.y))*gs*uNight;}
if(gs>.02){vec3 Rf=reflect(V,normalize(N+T*(n1.g-.5)*.035+Bt*(n2.r-.5)*.02));float fr=.09+.8*pow(1.-clamp(-dot(V,N),0.,1.),3.5);vec3 rc=Rf.y<.10?mix(vec3(.10,.115,.10)*(1.-uNight*.9),skyr(vec3(Rf.x,.1,Rf.z)),smoothstep(-.02,.1,Rf.y)):skyr(Rf);gl0+=rc*fr*gs*1.15;spk=pow(max(0.,dot(Rf,uSunD)),300.)*gs*5.;}
if(win){float on=step(.46,hh(id*1.7+floor(vS.y)+bk))*(st>11.5&&id.y<.5?0.:1.)+(st>11.5&&id.y<.5?1.:0.);float lu=dot(diffuseColor.rgb,vec3(.33));gl0+=mix(vec3(1.,.62,.28),vec3(.85,.9,1.),step(.82,r2))*(gs*on*(.30+lu*2.2)+far*.10*(1.-a))*uNight;}
gl0+=diffuseColor.rgb*headl(vGW);}
#else
{float st=floor(vS.x+.5);vec2 c=fract(vW),id=floor(vW),f=clamp(fwidth(vW),.004,.5)*.7;float far=smoothstep(.35,1.1,max(f.x,f.y)/.7),nr=1.-far;
vec3 V=vGW-cameraPosition;float dist=length(V);V/=dist;vec3 N=normalize(cross(dFdx(vGW),dFdy(vGW)));if(dot(N,V)>0.)N=-N;float hz=vW.x*3.3+vS.y*7.;
vec4 n1=texture2D(uNz,vec2(hz,vGW.y)/9.),n2=texture2D(uNz,vec2(hz,vGW.y)/1.3);float strk=texture2D(uNz,vec2(hz/3.1,vGW.y/41.)).r;
bool pl=abs(N.y)<.5&&(st<2.5||st>4.5&&st<5.5||st>8.5);if(pl){float a=1.-smoothstep(60.,260.,dist)*.6;diffuseColor.rgb*=1.-a*(.26*(1.-n1.r)+.14*(1.-n2.g)-.14)-a*.13*smoothstep(.5,.85,strk);}
float r=hh(id+vS.y*17.),r2=hh(id*3.1+vS.y*5.);float w=0.,avg=0.,shut=0.,fram=0.;vec3 glass=mix(vec3(.025,.032,.038),vec3(.09,.10,.10),r2*r2),wc=glass;vec2 A=vec2(0.),B=vec2(0.);vec3 slat=mix(vec3(.62,.60,.55),vec3(.46,.40,.32),step(.8,hh(vec2(vS.y,1.))));
if(st<.5||(st>.5&&st<1.5)||(st>9.5&&st<10.5)){
 bool door=st>9.5;bool house=st<.5;A=door?vec2(.14,.02):house?vec2(.27,.33):vec2(.22,.33);B=door?vec2(.86,.75):house?vec2(.73,.77):vec2(.78,.78);avg=door?.34:.2;
 if(house&&id.y<.5&&r2>.9){A=vec2(.36,.01);B=vec2(.64,.70);}
 if(door){float o=bx(c,vec2(.03,.0),vec2(.97,.90),f);diffuseColor.rgb*=mix(1.,.40+.22*c.y*0.+.18*smoothstep(.9,.1,c.y),o*nr);}
 w=bx(c,A,B,f);fram=bx(c,A-vec2(.017,.02),B+vec2(.017,.02),f)-w;vec2 q=(c-A)/(B-A);float mu=1.-smoothstep(.012,.012+f.x*2.,abs(q.x-.5)*(B.x-A.x));fram=max(fram,mu*w);
 float low=r>.68?1.:r2*r2*.6;shut=w*smoothstep(1.-low-.02,1.-low+.02,q.y+.0001)*step(.03,low);float sl=fract(vGW.y*17.);wc=mix(wc,slat*(.70+.36*mix(smoothstep(0.,.5,sl),.7,smoothstep(12.,45.,dist))),shut);
 wc*=mix(.45,1.,smoothstep(1.,.90,q.y))*mix(.75,1.,smoothstep(0.,.05,q.x));
 float sill=bx(c,vec2(A.x-.04,A.y-.045),vec2(B.x+.04,A.y-.02),f);if(!door)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.60,.58,.54),sill*nr*.8);
 float un=step(A.x-.03,c.x)*step(c.x,B.x+.03)*step(c.y,A.y-.045);if(!door)diffuseColor.rgb*=1.-un*nr*(.05+.22*smoothstep(.4,.75,strk));
 if(!house){float slb=smoothstep(.0,.0+f.y,c.y)*(1.-smoothstep(.05,.05+f.y,c.y));diffuseColor.rgb*=1.-.13*slb*nr;}}
else if(st<2.5){if(id.y<.5){A=vec2(.05,.04);B=vec2(.95,.80);}else{A=vec2(.10,.30);B=vec2(.90,.80);}w=bx(c,A,B,f);float mu=abs(fract((c.x-A.x)/(B.x-A.x)*3.)-.5);fram=max(bx(c,A-.015,B+.015,f)-w,w*smoothstep(.47,.49,mu));avg=.42;}
else if(st<3.5){float rb=abs(fract(vW.x*9.)-.5)*2.;diffuseColor.rgb*=mix(.80+.28*rb,.94,far)*(.84+.3*n1.r);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.24,.13,.07),.35*smoothstep(.62,.9,strk)*nr);if(vW.y>1.2)w=bx(c,vec2(.0,.55),vec2(1.,.75),f)*step(.5,hh(vec2(vS.y,3.)));avg=.06;}
else if(st<4.5){vec2 p=vec2(vW.x/.62,vW.y/.31);p.x+=.5*mod(floor(p.y),2.);vec2 g=fract(p),fp=clamp(fwidth(p),.01,1.);float fr=smoothstep(.4,1.2,max(fp.x,fp.y));vec2 e=smoothstep(vec2(.05)-fp,vec2(.05)+fp,g)*(1.-smoothstep(vec2(.95)-fp,vec2(.95)+fp,g));diffuseColor.rgb*=mix((.70+.46*hh(floor(p)))*mix(.52,1.,e.x*e.y),.88,fr)*(.72+.5*n2.g);}
else if(st<5.5){float pier=bx(vec2(fract(vW.x/2.),.5),vec2(.05,0.),vec2(.95,1.),vec2(f.x*.5,.01));w=smoothstep(.42-f.y,.42+f.y,c.y)*(1.-smoothstep(.80-f.y,.80+f.y,c.y))*pier;wc=mix(wc,vec3(.12,.17,.23),.5);if(vW.y<1.)w=max(w,bx(c,vec2(.05,.05),vec2(.95,.8),f));avg=.36;}
else if(st<6.5){float t=fract(vW.x*3.6);diffuseColor.rgb*=mix(.78+.34*sin(t*3.14),1.,clamp(fwidth(vW.x)*3.6,0.,1.))*(.92+.1*hh(floor(vW*vec2(3.6,2.5))));}
else if(st<7.5){vec4 l=texture2D(uNz,vec2(hz,vGW.y)*2.3+vGW.zx*.7);diffuseColor.rgb*=.30+.85*l.g*(.6+.8*n2.a);}
fram*=nr;w*=nr;vec3 base=diffuseColor.rgb;if(pl&&vS.x<8.5)base*=.80+.20*smoothstep(0.,.45,vW.y);
diffuseColor.rgb=mix(mix(mix(base,wc,w),vec3(.66,.66,.64),fram),vec3(.14,.17,.19),far*avg);
float gls=w*(1.-shut)*(1.-fram)+far*avg*.6;
if(gls>.01){vec3 Rf=reflect(V,N);float fr=.10+.65*pow(1.-clamp(-dot(V,N),0.,1.),3.);gl0+=skyc(Rf+vec3(0.,(n1.g-.5)*.06,0.))*fr*gls;gl0+=uSunC*pow(max(0.,dot(Rf,uSunD)),260.)*2.*gls;}
if(st<2.5||st>4.5&&st<5.5||st>9.5){float on=step(.52,hh(id*1.7+vS.y));gl0+=vec3(1.,.66,.32)*(w*(1.-shut*.85)*(1.-fram)*on*.85+far*avg*.45)*uNight;}
gl0+=diffuseColor.rgb*headl(vGW);}
#endif`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse+=uSunC*spk*min(1.,reflectedLight.directDiffuse.g*4.);
#ifdef KS_TX
if(nb_.x>-8.&&spr<.97){vec3 V=normalize(cameraPosition-vGW);reflectedLight.directDiffuse+=uSunC*uSI*shine(nb_,reflectedLight.directDiffuse,diffuseColor.g)*ggx(nb_,V,spr,.04);}
#endif
`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=gl0;`)};var Xn=class{constructor(){this.p=[],this.c=[],this.w=[],this.s=[]}tri(t,e,i,s,r,o){this.p.push(...t,...e,...i);for(let a=0;a<3;a++)this.c.push(s.r,s.g,s.b),this.w.push(...r[a]),this.s.push(...o)}quad(t,e,i,s,r,o,a,l,c,h){this.tri(t,e,i,r,[[o,a],[l,a],[l,c]],h),this.tri(t,i,s,r,[[o,a],[l,c],[o,c]],h)}box(t,e,i,s,r,o,a,l,c=[9,0]){let h=Math.cos(a),f=Math.sin(a),u=(d,_,m)=>[t+d*h*s/2-m*f*o/2,e+_*r,i+d*f*s/2+m*h*o/2],p=[[-1,1],[1,1],[1,-1],[-1,-1]];for(let d=0;d<4;d++){let[_,m]=p[d],[g,w]=p[(d+1)%4];this.quad(u(_,0,m),u(g,0,w),u(g,1,w),u(_,1,m),l,0,0,1,1,c)}this.quad(u(-1,1,1),u(1,1,1),u(1,1,-1),u(-1,1,-1),l,0,0,1,1,c)}geo(){let t=new ye;return t.setAttribute("position",new ne(this.p,3)),t.setAttribute("color",new ne(this.c,3)),t.setAttribute("wuv",new ne(this.w,2)),t.setAttribute("wst",new ne(this.s,2)),t.computeVertexNormals(),t}},Qe=n=>new ae(n),Ga={house:["#ece3d0","#e6d7bb","#f1ece0","#dcc9a8","#e9dccb"],apt:["#e9e2d2","#dcd0b8","#f1ede3","#d3cbbb","#e6d3b3","#d9d8d2","#eadfd0","#dfc7a6"],pub:["#e2d9c8","#d4c8b2","#e9e4da","#c9c2b4"],ind:["#d5d6d2","#c2c8c8","#dedbd0","#b9bfbd"],shed:["#bfc3bf","#a9b0ac","#cbc9c0"],hut:["#cfc6b3","#bdb6a6"]},Io={tile:["#d07a55","#c46a48","#d98a63","#b86a50","#cc7750"],flat:["#b9b4a8","#a7a298","#c9c5bb","#96928a"],metal:["#a4abae","#c3c6c4","#8f979b"]};for(let n in Io)Io[n]=Io[n].map(t=>new ae(t));for(let n in Ga)Ga[n]=Ga[n].map(Qe);var Ab={house:0,apt:1,pub:2,ind:3,shed:3,hut:9},kh=Qe("#eef0ee"),Rb=Qe("#27323c"),ng=Qe("#a8a69e"),Ir=new Map,ig=0,nd=[],Dr=[],xs=n=>n[4][0]+"_"+n[4][1],ui={};try{ui=JSON.parse(localStorage.getItem("ks-floors")||"{}")}catch{}var sg={580998228:[5,"#dbc6b2"],98094028:[5,"#cdbd9f"],838936530:[4,"#cda878"],581857754:[2,"#e8c5a0"],8923973:[4,"#ead6a4"]},Hh=n=>Math.max(1,Math.round((n[1]-.6)/3.05)),Gh=n=>ui[xs(n)]?ui[xs(n)]*3.05+.6:n[1],Vh=new Set,uT=Qe("#a83227"),Cb=["#a83227","#c98a2b","#2f5f86","#3f6e4c"].map(Qe),z0=Qe("#b9b1a2");function Pb(){ri.forEach(()=>Dr.push([])),Te.b.forEach((n,t)=>{let e=n[4],i=0,s=0;for(let h=0;h<e.length;h+=2)i+=e[h],s+=e[h+1];if(i/=e.length*5,s/=e.length*5,i<be.x||s<be.z||i>be.x+kn*en||s>be.z+pi*en||Hm.some(h=>Math.hypot(h[0]-i,h[1]-s)<3.5))return;ig++,Dr[Qh(i,s).id].push(t);let r=[],o=1e9,a=-1e9,l=1e9,c=-1e9;for(let h=0;h<e.length;h+=2){let f=e[h]/10,u=e[h+1]/10;r.push([f,u]),o=Math.min(o,f),a=Math.max(a,f),l=Math.min(l,u),c=Math.max(c,u)}r.n=t;for(let h=Math.floor(o/30);h<=a/30;h++)for(let f=Math.floor(l/30);f<=c/30;f++){let u=h+","+f;Ir.has(u)||Ir.set(u,[]),Ir.get(u).push(r)}});for(let n of Te.pl)if(/קניות|אוכל/.test(n[1])){let t=Zn(n[2],n[3],!0);if(t<0){let e=14;for(let i=-1;i<=1;i++)for(let s=-1;s<=1;s++)for(let r of Ir.get(Math.floor(n[2]/30)+i+","+(Math.floor(n[3]/30)+s))||[])for(let[o,a]of r){let l=Math.hypot(o-n[2],a-n[3]);l<e&&(e=l,t=r.n)}}t>=0&&/apt|pub|ind/.test(Te.b[t][0])&&!sg[Te.b[t][6]]&&Vh.add(t)}Vh.add(Te.b.findIndex(n=>n[6]===580998191)),ri.forEach(n=>tu(n,!0))}function tu(n,t){let e=new Xn,i={p:[],c:[]},s={p:[],uv:[],c:[]},r=new Map,o=(l,c,h,f)=>{let u=Ha(c,h),p=r.get(u);p||r.set(u,p={b:[],a:[],x:[]}),p[l].push(f)};Dr[n.id].forEach(l=>{let c=Te.b[l],[h,,,f,u,p]=c,d=c[6]===581857754?6.4:Sh[c[6]]?.[2]??Gh(c),_=Sh[c[6]]||sg[c[6]],m=[];for(let k=0;k<u.length;k+=2)m.push([u[k]/10,u[k+1]/10]);let g=0,w=0,A=1e9,v=-1e9;for(let[k,Z]of m){g+=k,w+=Z;let st=Ne(k,Z);A=Math.min(A,st),v=Math.max(v,st)}g/=m.length,w/=m.length;let b=Ue(l),E=_?Qe(_[1]):Ga[h][b*97%Ga[h].length|0],x=Vh.has(l),y=[_?_[0]:x?12:Ab[h],_?.[3]??b*50],z=h==="apt"&&Ue(l+.77)<.45,P=A+(v-A)*(Vh.has(l)?.1:.5),C=P+d;if(Bf.has(c[6])){t&&f&&nd.push([g,w,C]);return}let N=Math.max(1,Math.round(d/(h==="ind"||h==="shed"?4.5:3.05))),S=Math.abs(us.area(m.map(k=>new kt(...k)))),D=m.length===4,M=h==="house"&&D&&S>70&&Ue(l+.3)<.8,T=!M&&h!=="shed",L=T&&h!=="hut"?.7:0,H=C+L,X=d/N,V=Math.sign(us.area(m.map(k=>new kt(...k)))),U=M?Io.tile:h==="ind"||h==="shed"?Io.metal:Io.flat,R=U[b*131%U.length|0],et=!_&&(h==="apt"||h==="house"),B=m.length,G=(k,Z)=>{for(let st=0;st<k.length;st++){let J=k[st],nt=k[(st+1)%k.length];Z&&([J,nt]=[nt,J]);let q=Math.hypot(nt[0]-J[0],nt[1]-J[1]);if(q<.15)continue;let $=q<2?0:Math.max(1,Math.round(q/3.3)),at=q<2?[9,0]:[y[0]+Math.min(.49,q/$/20),y[1]+st];e.quad([J[0],A-1.5,J[1]],[nt[0],A-1.5,nt[1]],[nt[0],P,nt[1]],[J[0],P,J[1]],E,0,0,q,P-A+1.5,[y[0]===4?4:9,0]);let rt=(nt[1]-J[1])/q*V,mt=-(nt[0]-J[0])/q*V;if(!Z&&q>1){let lt=Math.ceil(q/6);for(let pt=0;pt<lt;pt++){let ht=Lt=>[J[0]+(nt[0]-J[0])*Lt,J[1]+(nt[1]-J[1])*Lt],At=ht(pt/lt),Et=ht((pt+1)/lt),Ft=1.35,Q=(Lt,Mt,ie)=>{i.p.push(Lt,Math.max(Ne(Lt,Mt),0)+.045,Mt),i.c.push(0,0,0,ie)},Vt=[At[0]+rt*Ft,At[1]+mt*Ft],Bt=[Et[0]+rt*Ft,Et[1]+mt*Ft];Q(...At,.5),Q(...Et,.5),Q(...Bt,0),Q(...At,.5),Q(...Bt,0),Q(...Vt,0)}}if(x&&c[6]!==580998185&&q>6&&Ue(l+st*3.1)<.55){let lt=P+2.62,pt=Cb[Ue(l+st)*4|0],ht=1.5,At=0;for(;At<q-3;){let Et=Math.min(3.2+Ue(At+l)*3,q-At),Ft=At/q,Q=(At+Et-.3)/q,Vt=[J[0]+(nt[0]-J[0])*Ft,J[1]+(nt[1]-J[1])*Ft],Bt=[J[0]+(nt[0]-J[0])*Q,J[1]+(nt[1]-J[1])*Q];if(Ue(l+At)<.75&&!Zn(Vt[0]+rt*2,Vt[1]+mt*2)){let Lt=[Vt[0]+rt*ht,lt-.55,Vt[1]+mt*ht],Mt=[Bt[0]+rt*ht,lt-.55,Bt[1]+mt*ht];e.quad([Vt[0],lt,Vt[1]],[Bt[0],lt,Bt[1]],Mt,Lt,pt,0,0,1,1,[9,0]),e.quad(Lt,Mt,[Mt[0],lt-.8,Mt[2]],[Lt[0],lt-.8,Lt[2]],pt,0,0,1,1,[9,0])}At+=Et}}if(y[0]===4)e.quad([J[0],P,J[1]],[nt[0],P,nt[1]],[nt[0],C,nt[1]],[J[0],C,J[1]],E,0,0,q,d,at);else if(et&&$){let lt=(nt[1]-J[1])/q*V,pt=-(nt[0]-J[0])/q*V,ht=Math.atan2(lt,pt),At=q/$,Et=0,Ft=(Q,Vt,Bt)=>{Bt+=Math.min(.49,At/20);let Lt=Pt=>[J[0]+(nt[0]-J[0])*Pt/$,J[1]+(nt[1]-J[1])*Pt/$],Mt=Lt(Q),ie=Lt(Vt);e.quad([Mt[0],P,Mt[1]],[ie[0],P,ie[1]],[ie[0],C,ie[1]],[Mt[0],C,Mt[1]],E,Q,0,Vt,N-.001,[Bt,at[1]])};for(let Q=0;Q<$;Q++){let Vt=(Q+.5)/$,Bt=J[0]+(nt[0]-J[0])*Vt,Lt=J[1]+(nt[1]-J[1])*Vt,Mt=Ue(l*3.7+st*11.3+Q*1.9);if(h==="apt"&&q>6&&Mt>.62&&!Zn(Bt+lt*1.7,Lt+pt*1.7))if(Et<Q&&Ft(Et,Q,y[0]),Ft(Q,Q+1,10),Et=Q+1,z&&N>1){let Pt=At*.49,ee=(nt[0]-J[0])/q,W=(nt[1]-J[1])/q,I=1.25,ut=P+X,Rt=(Dt,Ht)=>[Bt+ee*Pt*Dt+lt*Ht,Lt+W*Pt*Dt+pt*Ht],vt=[Rt(-1,0),Rt(-1,I),Rt(1,I),Rt(1,0)];e.quad([vt[1][0],ut,vt[1][1]],[vt[2][0],ut,vt[2][1]],[vt[2][0],C,vt[2][1]],[vt[1][0],C,vt[1][1]],E,0,1,1,N-.001,[11+Math.min(.49,At/20),at[1]]);for(let[Dt,Ht]of[[vt[0],vt[1]],[vt[2],vt[3]]])e.quad([Dt[0],ut,Dt[1]],[Ht[0],ut,Ht[1]],[Ht[0],C,Ht[1]],[Dt[0],C,Dt[1]],E,0,0,1,1,[9,0]);for(let Dt of[ut,C])e.quad([vt[0][0],Dt,vt[0][1]],[vt[1][0],Dt,vt[1][1]],[vt[2][0],Dt,vt[2][1]],[vt[3][0],Dt,vt[3][1]],z0,0,0,1,1,[9,0]);for(let Dt=1;Dt<N;Dt++)e.box(Bt+lt*(I/2+.03),P+Dt*X-.06,Lt+pt*(I/2+.03),At*1.02,.13,I+.1,Math.atan2(W,ee),z0)}else for(let Pt=1;Pt<N;Pt++)o("b",Bt,Lt,[Bt,P+Pt*X,Lt,ht,At*.96,Ue(l)*4|0]);else for(let Pt=0;Pt<N;Pt++)Ue(l+st*5.1+Q*2.3+Pt*9.7)<(h==="apt"?.2:.1)&&!Zn(Bt+lt*.6,Lt+pt*.6)&&o("a",Bt,Lt,[Bt+(nt[0]-J[0])/q*At*.36,P+Pt*X+.35,Lt+(nt[1]-J[1])/q*At*.36,ht])}Et<$&&Ft(Et,$,y[0])}else e.quad([J[0],P,J[1]],[nt[0],P,nt[1]],[nt[0],C,nt[1]],[J[0],C,J[1]],E,0,0,$,N-.001,at);if(!Z&&q>1.2&&h!=="hut"&&!_){let lt=Math.atan2(-(nt[1]-J[1]),nt[0]-J[0]),pt=(J[0]+nt[0])/2,ht=(J[1]+nt[1])/2,At=(Ft,Q,Vt,Bt,Lt,Mt,ie)=>o("x",pt,ht,[Ft,Q,Vt,lt,Bt,ie,Lt,Mt]),Et=(Ft,Q)=>[J[0]+(nt[0]-J[0])*Ft/q+rt*Q,J[1]+(nt[1]-J[1])*Ft/q+mt*Q];if(L&&At(pt-rt*.07,H-.03,ht-mt*.07,q+.12,.11,.34,b<.6?0:4),h!=="shed"&&q>3&&At(pt+rt*.03,Math.max(Ne(pt,ht),A)-.2,ht+mt*.03,q+.04,P-A+.55,.1,4),q>5&&Ue(l*1.3+st*7.7)<.7){let Ft=Et(.35+Ue(l+st)*.3,.07);At(Ft[0],A,Ft[1],.11,C-A+.05,.11,b<.5?0:2),At(Ft[0],C-.22,Ft[1],.24,.22,.18,b<.5?0:2)}if(h==="apt"&&q>7&&Ue(l*2.1+st)<.6)for(let Ft=1;Ft<N;Ft++)At(pt+rt*.02,P+Ft*X-.05,ht+mt*.02,q,.13,.1,b<.5?3:0);if(st===(b*7|0)%B&&(h==="apt"||h==="house"||h==="pub")&&q>4&&!x){let Ft=Et(q*.5,.65),Q=P+2.45;if(!Zn(Ft[0]+rt*.9,Ft[1]+mt*.9)){At(Ft[0],Q,Ft[1],h==="apt"?3:1.9,.14,1.35,3);for(let Vt of[-1,1]){let Bt=Et(q*.5+Vt*(h==="apt"?1.35:.85),1.22);At(Bt[0],A-.1,Bt[1],.1,Q-A+.1,.1,2)}}}}L&&e.quad([J[0],C,J[1]],[nt[0],C,nt[1]],[nt[0],H,nt[1]],[J[0],H,J[1]],E,0,0,1,1,[9,0])}};G(m,!1);let F=p.map(k=>{let Z=[];for(let st=0;st<k.length;st+=2)Z.push([k[st]/10,k[st+1]/10]);return Z});F.forEach(k=>G(k,!1));let j=(k,Z,st)=>{for(let J of[k,Z,st])s.p.push(...J),s.uv.push((J[0]-be.x)/en-n.i,1-((J[2]-be.z)/en-n.j)),s.c.push(R.r,R.g,R.b,M?1:0)};if(M){let k=m;Math.hypot(k[1][0]-k[0][0],k[1][1]-k[0][1])<Math.hypot(k[2][0]-k[1][0],k[2][1]-k[1][1])&&(k=[k[1],k[2],k[3],k[0]]);let Z=.5,st=k.map(([pt,ht])=>{let At=Math.hypot(pt-g,ht-w);return[pt+(pt-g)/At*Z,C,ht+(ht-w)/At*Z]}),J=Math.hypot(k[2][0]-k[1][0],k[2][1]-k[1][1]),nt=Math.hypot(k[1][0]-k[0][0],k[1][1]-k[0][1]),q=C+J*.2,$=Math.min(.5,J/2/nt),at=[(k[0][0]+k[3][0])/2,(k[0][1]+k[3][1])/2],rt=[(k[1][0]+k[2][0])/2,(k[1][1]+k[2][1])/2],mt=[at[0]+(rt[0]-at[0])*$,q,at[1]+(rt[1]-at[1])*$],lt=[rt[0]+(at[0]-rt[0])*$,q,rt[1]+(at[1]-rt[1])*$];j(st[0],st[1],lt),j(st[0],lt,mt),j(st[2],st[3],mt),j(st[2],mt,lt),j(st[1],st[2],lt),j(st[3],st[0],mt)}else{let k=m.map(J=>new kt(...J)),Z=F.map(J=>J.map(nt=>new kt(...nt))),st=[...m,...F.flat()];for(let J of us.triangulateShape(k,Z)){let nt=J.map($=>[st[$][0],C,st[$][1]]);(nt[1][0]-nt[0][0])*(nt[2][2]-nt[0][2])-(nt[1][2]-nt[0][2])*(nt[2][0]-nt[0][0])>0?j(nt[0],nt[2],nt[1]):j(...nt)}}if(h==="house"||h==="apt"){let k=h==="house"?1:Math.min(6,Math.max(2,S/90|0)),Z=m[1][0]-m[0][0],st=m[1][1]-m[0][1],J=Math.hypot(Z,st)||1,nt=Math.min(2.6,J*.7/k),q=M?C+.9:C;for(let $=0;$<k;$++){let at=($-(k-1)/2)*nt,rt=g+Z/J*at,mt=w+st/J*at;e.box(rt,q+.7,mt-.5,1.3,.55,.55,0,kh),e.quad([rt-.8,q+.15,mt+1.1],[rt+.8,q+.15,mt+1.1],[rt+.8,q+1,mt-.1],[rt-.8,q+1,mt-.1],Rb,0,0,1,1,[9,0])}h==="apt"&&S>180&&e.box(g+Z/J*0,C,w-3,3.2,2.3,3.6,Math.atan2(st,Z),E)}else if(h==="pub"&&S>250)for(let k=0;k<Math.min(5,S/250);k++)e.box(g+(Ue(l+k)-.5)*6,C,w+(Ue(l+k+.5)-.5)*6,1.6,1.1,1.1,0,ng);if(!_&&(h==="apt"||h==="house")){let k=(nt,q)=>[g+(Ue(l+nt)-.5)*q,w+(Ue(l+nt+.5)-.5)*q],Z=(nt,q,$,at,rt,mt,lt=0)=>o("x",g,w,[nt[0],q,nt[1],lt,$,mt,at,rt]),st=Math.min(5,Math.sqrt(S)*.4),J=M?C+.8:C;{let nt=k(1,st);Z(nt,J,.05,2.6,.05,2);for(let q=0;q<4;q++)Z(nt,J+1.5+q*.28,.9-q*.15,.03,.03,2,b*6)}if(T){for(let nt=0;nt<(h==="apt"?3:1);nt++){let q=k(3+nt,st*1.6);Z(q,J,.8,.7,.8,0,b),Z(q,J+.7,.9,.06,.9,4,b)}if(h==="apt")for(let nt=0;nt<3;nt++){let q=k(9+nt,st*1.8);Z(q,J,.16,.9,.16,1),Z(q,J+.9,.3,.08,.3,2)}}}t&&f&&nd.push([g,w,C])});for(let l of n.bm||[])n.group.remove(l),l.geometry.dispose();n.bm=[];let a=(l,c)=>{let h=new de(l,c);h.castShadow=h.receiveShadow=!0,n.group.add(h),n.bm.push(h)};if(e.p.length&&a(e.geo(),ii),s.p.length){let l=new ye;l.setAttribute("position",new ne(s.p,3)),l.setAttribute("uv",new ne(s.uv,2)),l.setAttribute("rc",new ne(s.c,4)),l.computeVertexNormals(),a(l,n.rmat)}if(n.ao&&(n.group.remove(n.ao),n.ao.geometry.dispose(),n.near=n.near.filter(l=>l[0]!==n.ao)),i.p.length){let l=new ye;l.setAttribute("position",new ne(i.p,3)),l.setAttribute("color",new ne(i.c,4)),n.ao=new de(l,Ib),n.ao.renderOrder=1,n.group.add(n.ao),n.near.push([n.ao,500])}Nb(n,r)}var Ib=new gn({color:16777215,vertexColors:!0,transparent:!0,depthWrite:!1,side:ke,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),B0=new We,k0=new xe,H0=new tt,G0=new tt,V0=new tt(0,1,0),Lb=["#e4dccb","#d6ccb6","#efeae0","#cbbfa8"].map(Qe),Zf,W0,Kf,Db=["#d9d3c6","#8d8f8c","#54595b","#c9c1b0","#a5a29a"].map(Qe);function Nb(n,t){if(!Zf){let e=new Xn,i=Qe("#ffffff"),s=Qe("#8f8a80"),r=Qe("#5a5f60");e.box(0,-.02,.6,1,.15,1.2,0,s),e.box(0,.12,1.15,1,.86,.09,0,i);for(let c of[-.485,.485])e.box(c,.12,.58,.03,.86,1.1,0,i);e.box(0,1.03,1.15,1,.045,.05,0,r),Zf=e.geo();let o=new Xn,a=Qe("#e9e9e4"),l=Qe("#34383a");o.box(0,0,.24,.82,.56,.32,0,a),o.box(-.1,.06,.405,.46,.44,.012,0,l),o.box(-.28,-.1,.2,.04,.1,.36,0,l),o.box(.28,-.1,.2,.04,.1,.36,0,l),W0=o.geo()}if(!Kf){let e=new Xn;e.box(0,0,0,1,1,1,0,Qe("#ffffff")),Kf=e.geo()}for(let[e,i]of n.dm||[])e.group.remove(i),e.near=e.near.filter(s=>s[0]!==i),i.dispose();n.dm=[];for(let[e,i]of t)for(let[s,r,o]of[["b",Zf,420],["a",W0,190],["x",Kf,400]]){let a=i[s];if(!a.length)continue;let l=new yn(r,ii,a.length);a.forEach(([c,h,f,u,p,d,_,m],g)=>{if(s==="x"){l.setMatrixAt(g,k0.compose(H0.set(c,h,f),B0.setFromAxisAngle(V0,u),G0.set(p,_,m))),l.setColorAt(g,d.isColor?d:Db[d]);return}l.setMatrixAt(g,k0.compose(H0.set(c,h,f),B0.setFromAxisAngle(V0,u),G0.set(s==="b"?p:1,1,1))),s==="b"?l.setColorAt(g,Lb[d]):l.setColorAt(g,kh)}),l.computeBoundingSphere(),l.castShadow=s==="b",l.receiveShadow=!0,l.visible=!1,e.group.add(l),e.near.push([l,o]),n.dm.push([e,l])}}function Zn(n,t,e){for(let i of Ir.get(Math.floor(n/30)+","+Math.floor(t/30))||[]){let s=0;for(let r=0,o=i.length-1;r<i.length;o=r++)i[r][1]>t!=i[o][1]>t&&n<(i[o][0]-i[r][0])*(t-i[r][1])/(i[o][1]-i[r][1])+i[r][0]&&(s^=1);if(s)return e?i.n:!0}return e?-1:!1}var Za=new Ze({polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});Za.customProgramCacheKey=()=>"ks-road"+!!Ut.fc.value;Za.onBeforeCompile=n=>{ni(n),Is(n),Ua(n),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ra;attribute vec2 rb;varying vec4 vA;varying vec2 vB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vA=ra;vB=rb;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vA;varying vec2 vB;float hr(vec2 p){return fract(sin(dot(p,vec2(12.99,78.23)))*43758.5);}
float ln(float d,float w,float a){return (1.-smoothstep(w-a,w+a,abs(d)))*min(1.,w/a);}`).replace("#include <color_fragment>",`vec3 nb_=vec3(-9.);float rgh=.9,f0_=0.,pud=0.;
{float x=vA.x,y=vA.y,hw=vA.z,k=floor(vB.x+.5),e=vA.w,a=max(fwidth(x),.02),ay=max(fwidth(y),.02),dist=length(vViewPosition),nr=1.-smoothstep(12.,75.,dist);vec2 p=vGW.xz;
vec4 n1=texture2D(uNz,p/37.),n2=texture2D(uNz,p/5.3),n3=texture2D(uNz,p.yx/.83);float n=n1.r*.6+n2.r*.4;
vec3 c=vec3(.088,.088,.090)*(.62+.62*n1.r)*(.80+.40*n2.g);c*=mix(1.,.55+.9*n3.g,nr);
#ifdef KS_TX
vec2 rq=mat2(.8,.6,-.6,.8)*p;float bl=smoothstep(.42,.58,n2.r*.6+n1.r*.4);bool wk=k>3.5&&k<5.5,di=k>2.5&&k<3.5;float ly=wk?(k>4.5&&hr(vec2(floor(hw*31.),2.))>.45?1.:2.):di?6.:0.;vec2 ua=wk?vec2(x,y)/(ly<1.5?2.1:2.6):p/4.7,ub=wk?ua:rq/6.9;
vec3 tt=mix(tx(ua,ly),tx(ub,ly),bl);vec2 tq=wk?tn(ua,ly):mix(tn(ua,ly),tn(ub,ly),bl);if(!wk&&!di)tt=mix(vec3(1.),max(tt,vec3(.74)),.7);c=vec3(.112,.112,.114)*mix(vec3(1.),tt,mix(.45,1.,nr))*(.74+.48*n1.r)*(.88+.24*n2.g);vec3 dd_=mix(td(ua,ly),td(ub,ly),wk?0.:bl);tt*=mix(1.,.55+.6*dd_.b,nr);rgh=mix(.86,dd_.r,nr);f0_=k<5.5&&!di?.04:0.;
float lo_=n1.r*.55+n2.r*.30+(k<2.5?.10*smoothstep(hw-1.1,hw-.3,abs(x))+.045*(1.-smoothstep(.2,.55,abs(abs(abs(x)-hw*.5)-.78))):-.05);pud=uWet*(di?0.:1.)*smoothstep(.0,.055,lo_-(dd_.g-.5)*.05*nr-mix(.86,.545,uWet));vec2 rp_=ripple(p)*nr;
nb_=normalize(vec3(tq.x*mix(.75,.30,uWet)*nr,1.,-tq.y*mix(.75,.30,uWet)*nr));nb_=normalize(mix(nb_,vec3(0.,1.,0.),pud*.97)+vec3(rp_.x,0.,rp_.y)*(.05+.16*pud));rgh=mix(mix(rgh,.30+.12*dd_.r,uWet),.03,pud);
#else
c=mix(c,vec3(.30,.29,.27),step(.90,n3.a)*nr*.38);
#endif

float wear=.45+.55*smoothstep(.30,.62,n2.g*.5+n3.g*.5);vec3 wh=vec3(.62,.62,.59);
if(k<2.5){float ck=smoothstep(.72,1.,texture2D(uNz,p/17.).b)*smoothstep(.55,.75,n1.r);c*=1.-.28*ck*(1.-smoothstep(30.,110.,dist));
 vec2 pc=vec2(floor(x/hw*1.01+1.),floor(y/11.));float pr=hr(pc+floor(hw*7.)),pa=step(.90,pr)*step(.12,fract(y/11.))*step(fract(y/11.),.12+.7*hr(pc+3.));c*=1.-.30*pa;
 float lane=abs(abs(x)-hw*.5);c*=1.-.13*(ln(lane-.78,.26,.16));c=mix(c,vec3(.19,.165,.125),smoothstep(hw-.55,hw,abs(x))*(.35+.4*n2.r));}
if(k<.5){c=mix(c,wh,ln(abs(x)-(hw-.35),.075,a)*.9*wear);if(vB.y<.5)c=mix(c,wh,ln(x,.07,a)*step(fract(y/9.),.4)*step(9.,e)*wear);else c=mix(c,wh,ln(x,.06,a)*step(fract(y/9.),.35)*step(9.,e)*step(3.2,hw)*wear);}
else if(k<1.5){if(vB.y<.5)c=mix(c,wh,ln(x,.06,a)*step(fract(y/6.),.5)*step(11.,e)*.8*wear);}
else if(k<2.5)c*=1.12;
else if(k<3.5){c=vec3(.36,.27,.17)*(.55+.7*n)*(.7+.6*n3.g);c=mix(c,vec3(.13,.15,.06),smoothstep(.55,.8,n2.r)*(1.-smoothstep(.1,.5,abs(x)))*.8);}
else if(k<4.5){c=vec3(.40,.375,.33)*(.62+.6*n)*(.8+.4*n3.g);
#ifdef KS_TX
c=vec3(.36,.34,.30)*tt*(.7+.5*n1.r);
#endif
}
else if(k<5.5){vec2 g=vec2(x/.2,y/.1);float rw=floor(g.y);g.x+=.5*mod(rw,2.);vec2 fg=fract(g),fw=clamp(fwidth(g),.01,1.);float fz=smoothstep(.35,1.,max(fw.x,fw.y));float jt=smoothstep(.0,.10+fw.x,fg.x)*smoothstep(.0,.16+fw.y,fg.y);float id=hr(vec2(floor(g.x),rw));
 vec3 pv=mix(vec3(.36,.335,.30),vec3(.36,.22,.17),step(.5,hr(vec2(floor(hw*31.),2.)))*.75);c=pv*mix((.72+.5*id)*mix(.5,1.,jt),.92,fz)*(.62+.62*n1.r)*(.85+.3*n2.g);
#ifdef KS_TX
c=mix(pv,vec3(dot(pv,vec3(.33))),.25)*tt*(.70+.5*n1.r);
#endif

 float ax=abs(x)-(hw-1.62),cb=ln(ax,.13,a),alt=step(.5,fract(y/2.));vec3 kc=e<13.?mix(vec3(.58),vec3(.50,.045,.04),alt):vB.y>1.5?mix(vec3(.58),vec3(.04,.14,.37),alt):vec3(.46,.45,.43);kc*=.62+.55*n2.g;kc*=ax<-.02?.52:1.12;kc*=1.-.5*ln(fract(y+.5)-.5,.012,ay)*nr;c=mix(c,kc,cb);c*=1.-.5*ln(ax-.17,.05,a);}
else if(k<6.5)c=mix(vec3(.05,.11,.12),vec3(.11,.17,.13),n)+skyc(vec3(0.,.4,0.))*.10;
else c=vec3(.5,.49,.46);
if(k<2.5&&vB.y<1.5){float mh=floor(y/38.),h_=hr(vec2(mh,floor(hw*13.)+3.));vec2 q=vec2(x-(h_-.5)*hw,mod(y,38.)-10.-h_*14.);float r=length(q),on=step(.35,hr(vec2(mh,7.)))*step(6.,e);if(r<.5&&on>.5){float g=step(.5,fract(q.x*9.))*step(.5,fract(q.y*9.));c=mix(c,mix(vec3(.055,.052,.05),vec3(.10,.095,.09),g),(1.-smoothstep(.33,.34+a,r)));c*=1.-.6*ln(r-.345,.018,a);rgh=mix(rgh,.45,1.-smoothstep(.33,.35,r));}}
c*=1.-uWet*(k<2.5?.50:.36)*(1.-.2*pud);diffuseColor.rgb=c;}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
if(f0_>.0){vec3 V=normalize(cameraPosition-vGW),N=nb_.x>-8.?nb_:vec3(0.,1.,0.);float nv=max(dot(N,V),0.),F=f0_+(max(1.-rgh,f0_)-f0_)*pow(1.-nv,5.);vec3 R=reflect(-V,N);R.y=abs(R.y);vec3 rf=uWet>.02?refl(vGW,R,rgh):skyq(vec3(R.x,R.y+.01,R.z),rgh);float sh=shine(N,reflectedLight.directDiffuse,diffuseColor.g);reflectedLight.directDiffuse=reflectedLight.directDiffuse*(1.-F)+uSunC*uSI*sh*ggx(N,V,rgh,f0_)*cshd(vGW);reflectedLight.indirectDiffuse=reflectedLight.indirectDiffuse*(1.-F)+rf*F*mix(.55,1.,uWet);}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*headl(vGW);`)};var Va={trunk:0,trunk_link:0,primary:0,primary_link:0,secondary:0,secondary_link:0,tertiary:1,tertiary_link:1,residential:1,unclassified:1,living_street:2,service:2,construction:3,track:3,path:3,footway:4,steps:4,pedestrian:4,cycleway:4,via_ferrata:4},Wh={trunk:9,primary:8,secondary:7,tertiary:6,unclassified:5,residential:5,living_street:4,service:3},rg=[];function Ba(n,t,e,i,s,r,o){let a=[t[0]];for(let u=1;u<t.length;u++){let p=t[u-1],d=t[u],_=Math.hypot(d[0]-p[0],d[1]-p[1]),m=Math.max(1,Math.ceil(_/5));if(!(_<.05))for(let g=1;g<=m;g++)a.push([p[0]+(d[0]-p[0])*g/m,p[1]+(d[1]-p[1])*g/m])}let l=a.length;if(l<2)return;let c=[0];for(let u=1;u<l;u++)c.push(c[u-1]+Math.hypot(a[u][0]-a[u-1][0],a[u][1]-a[u-1][1]));let h=c[l-1],f=n.p.length/3;for(let u=0;u<l;u++){let p=a[Math.max(0,u-1)],d=a[Math.min(l-1,u+1)],_=d[0]-p[0],m=d[1]-p[1],g=Math.hypot(_,m)||1;_/=g,m/=g;let w=1;if(u&&u<l-1){let A=a[u],v=[A[0]-p[0],A[1]-p[1]],b=Math.hypot(...v)||1;w=Math.min(1.6,1/Math.max(.5,Math.abs((v[0]*_+v[1]*m)/b)))}for(let A of[-1,0,1]){let v=a[u][0]-m*A*e*w,b=a[u][1]+_*A*e*w;n.p.push(v,(o?o(c[u]/h):Ne(v,b))+r,b),n.a.push(A*e,c[u],e,Math.min(c[u],h-c[u])),n.b.push(i,s)}if(u){let A=f+(u-1)*3;for(let v of[0,1])n.i.push(A+v,A+v+1,A+v+3,A+v+1,A+v+4,A+v+3)}}if(n.f)for(let u=0;u<l-1;u+=3){let p=f+u*3,d=f+Math.min(l-1,u+3)*3;n.f.push(p,p+2,d,p+2,d+2,d)}}function Ub(n,t,e,i,s,r){let o=n.p.length/3;n.p.push(t,Ne(t,e)+r,e),n.a.push(0,0,i,0),n.b.push(s,1);for(let a=0;a<12;a++){let l=a/12*6.2832,c=t+Math.cos(l)*i,h=e+Math.sin(l)*i;n.p.push(c,Ne(c,h)+r,h),n.a.push(0,0,i,0),n.b.push(s,1),n.i.push(o,o+1+(a+1)%12,o+1+a)}}function Fb(){let n=new Map,t=(s,r)=>{let o=Qh(s,r),a=o.j*kn+o.i;return n.has(a)||n.set(a,{p:[],a:[],b:[],i:[],f:[]}),n.get(a)},e=new Xn,i=s=>s[0]>be.x+3&&s[1]>be.z+3&&s[0]<be.x+kn*en-3&&s[1]<be.z+pi*en-3;for(let[s,r,o,a,l,c,h,f]of Te.r){let u=[];for(let A=0;A<f.length;A+=2){let v=[f[A]/10,f[A+1]/10];i(v)&&u.push(v)}if(u.length<2||a===2)continue;let p=u[u.length>>1],d=t(...p),_=l?3:Va[s],m=s.replace("_link",""),g=Wh[m]||1,w=.1+g*.014;if(Va[s]<2&&(c||s==="residential")&&!l&&Ba(d,u,r/2+1.7,5,m==="tertiary"||m==="secondary"||Ue(f[0])<.22?2:1,.08),a===1){let A=u[0],v=u[u.length-1],b=Ne(...A),E=Ne(...v),x=Math.hypot(v[0]-A[0],v[1]-A[1]),y=C=>Math.max(b+(E-b)*C);Ba(d,u,r/2,_,o,.3,y);let z=-(v[1]-A[1])/x*r/2,P=(v[0]-A[0])/x*r/2;for(let C of[-1,1])for(let[N,S]of[[-.9,1.1]])e.quad([A[0]+z*C,b+N,A[1]+P*C],[v[0]+z*C,E+N,v[1]+P*C],[v[0]+z*C,E+S,v[1]+P*C],[A[0]+z*C,b+S,A[1]+P*C],ng,0,0,1,1,[9,0]);continue}if(Ba(d,u,r/2,_,o,w),_<3)for(let A of[u[0],u[u.length-1]])Ub(d,...A,r/2,2,w-.012);Wh[m]>4&&rg.push(u)}for(let[s,,r]of Te.st){let o=[];for(let a=0;a<r.length;a+=2){let l=[r[a]/10,r[a+1]/10];i(l)&&o.push(l)}o.length>1&&Ba(t(...o[o.length>>1]),o,s==="river"?3.5:s==="canal"?1.6:.8,6,1,.07)}for(let[s,r]of n){let o=new ye;o.setAttribute("position",new ne(r.p,3)),o.setAttribute("ra",new ne(r.a,4)),o.setAttribute("rb",new ne(r.b,2)),o.setIndex(r.i),o.computeVertexNormals();let a=new de(o,Za);a.receiveShadow=!0,ri[s].group.add(a);let l=new ye;for(let c in o.attributes)l.setAttribute(c,o.attributes[c]);l.setIndex(r.f),o.computeBoundingSphere(),l.boundingSphere=o.boundingSphere,ri[s].road=[a,o,l]}e.p.length&&Ge.add(new de(e.geo(),ii))}var Ob=(n,t)=>{let i=Te.geo.k,s=r=>6378137*Math.asinh(Math.tan(r*Math.PI/180));return[(n-Te.geo.lon)*Math.PI/180*6378137*i,-(s(t)-s(Te.geo.lat))*i]};function zb(){let n=[];for(let[e,,i]of Te.a){if(e!=="water"&&e!=="swimming_pool")continue;let s=[],r=1e9;for(let o=0;o<i.length;o+=2)s.push(new kt(i[o]/10,i[o+1]/10)),r=Math.min(r,Ne(i[o]/10,i[o+1]/10));for(let o of us.triangulateShape(s,[])){let a=o.map(c=>s[c]);(a[1].x-a[0].x)*(a[2].y-a[0].y)-(a[1].y-a[0].y)*(a[2].x-a[0].x)>0&&a.reverse();for(let c of a)n.push(c.x,Math.max(r,Ne(c.x,c.y))+.15,c.y)}}let t=new ye;t.setAttribute("position",new ne(n,3)),t.computeVertexNormals(),Ge.add(new de(t,new pa({color:4026758,specular:10070715,shininess:60,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6})))}var id=null,Ao=[];function Bb(){let n=od(Te.t),t=(e,i,s,r)=>Ao.push([e,i,s,r]);for(let e=0;e<n.length;e+=4){let i=n[e]/4,s=n[e+1]/4,r=n[e+2]/100,o=Ue(i*1.3+s*.7),a=n[e+3],l=i<-1500;t(i,s,r*(a?1:.95),a===1?o<.7?3:6:a===2?o<.55?7:8:l?o<.5?3:o<.8?4:1:o<.34?0:o<.58?1:o<.7?2:o<.86?4:3)}Dr.forEach(e=>e.forEach(i=>{let s=Te.b[i];if(!/house|apt|pub/.test(s[0]))return;let r=s[4],o=s[0]==="house"?5:10;for(let a=0;a<o;a++){let l=(Ue(i+a*7.1)*r.length/2|0)*2,c=(l+2)%r.length,h=Ue(i*1.7+a),f=a>=o*.45,u=f?1.5+Ue(i+a*3.3)*2.2:3.4+Ue(i+a*3.3)*4,p=r[l]/10,d=r[l+1]/10,_=r[c]/10-p,m=r[c+1]/10-d,g=Math.hypot(_,m)||1,w=Ue(i+a)<.5?-1:1,A=p+_*h+m/g*u*w,v=d+m*h-_/g*u*w,b=f?.9:2.3;if(Ue(i*2.3+a)<.25||Zn(A,v)||Zn(A+b,v)||Zn(A-b,v)||Zn(A,v+b)||Zn(A,v-b)||!bn.clear(A,v,f?.3:.5))continue;let E=Ue(i*5.1+a);t(A,v,f?.55+E*.6:.62+Ue(i+a*9)*.45,f?5:E<.1?6:E<.16?7:E<.23?8:E<.5?0:E<.74?1:E<.9?4:2)}}))}async function kb(){let[n,t,e,i]=await Promise.all([Ar("tr.webp",!0,Kn?1024:2048),Ar("tm.webp",!1),Ar("lf.webp",!0,Kn?768:1536),Wf("trees.bin")]);id=s0({scene:Ge,wood:Ao,tiles:Os,cellOf:Ha,ground:Ne,hs:Ue,small:Kn,tr:n,tm:t,lf:e,bin:i}),Nr="",dn()}var Ka=[];function Hb(){let n=new Xn,t=Qe("#cfc3a8"),e=Qe("#7d8588"),i=Qe("#3a4043"),s=Qe("#a9412f");for(let[a,l,c]of Te.pt){let h=Ne(l,c);if(a==="street_lamp")n.box(l,h,c,.14,7,.14,0,e),n.box(l+.6,h+6.9,c,1.3,.12,.25,0,e);else if(a==="bus_stop"){let f=Ue(l);n.box(l,h+2.4,c,3.6,.15,1.6,f,i),n.box(l-1.6,h,c,.1,2.4,.1,f,e),n.box(l+1.6,h,c,.1,2.4,.1,f,e)}else a==="traffic_signals"?(n.box(l+4,h,c,.16,4.2,.16,0,e),n.box(l+4,h+3.2,c,.4,1.1,.35,0,i)):a==="pylon"?(n.box(l,h,c,1.1,14,1.1,0,e),n.box(l,h+14,c,.7,.5,6.4,0,e)):a==="tower"?(n.box(l,h,c,1.6,22,1.6,0,e),n.box(l,h+18,c,9,.4,.4,.4,e)):a==="antenna"?n.box(l,h,c,.7,28,.7,0,s):a==="storage_tank"&&n.box(l,h,c,9,6,9,.3,kh)}for(let a of Te.pl)if(a[4]==="fuel"){let l=Ne(a[2],a[3]);n.box(a[2],l+5,a[3],16,.8,9,.15,kh);for(let c of[-5,5])n.box(a[2]+c,l,a[3],.5,5,.5,.15,e)}let r=new de(n.geo(),ii);r.castShadow=!0,Ge.add(r);let o=$m(Xn,Qe);for(let a of Te.cb){let l=[];for(let p=0;p<a.length;p+=2){let d=a[p]/10,_=a[p+1]/10;l.push(new tt(d,Ne(d,_)+(p&&p<a.length-2?14:5),_))}if(l.length<2)continue;let c=l[0],h=l[l.length-1],f=new tt(h.z-c.z,0,c.x-h.x).normalize().multiplyScalar(2.8);for(let p of[-1,1]){let d=[];for(let v=1;v<l.length;v++)for(let b=0;b<=12;b++){let E=b/12,x=l[v-1].clone().lerp(l[v],E);x.y-=Math.sin(E*Math.PI)*l[v-1].distanceTo(l[v])*.018,x.addScaledVector(f,p),x.y=Math.max(x.y,Ne(x.x,x.z)+4),d.push(x)}Ge.add(new mr(new ye().setFromPoints(d),new Ks({color:2238506})));let _=new la;for(let v=1;v<d.length;v++)d[v].distanceTo(d[v-1])>.01&&_.add(new ao(d[v-1],d[v]));let m=_.getLength(),g=Math.max(2,m/240|0),w=new yn(o,ii,g*3),A=Math.atan2(h.z-c.z,h.x-c.x);w.frustumCulled=!1,Ge.add(w);for(let v=0;v<g*3;v++){let b=new Fn;b.rotation.y=-A,Ka.push({c:b,cv:_,L:m,im:w,i:v,t:((v/3|0)/g+v%3*6.5/m)%1,s:p})}}let u=new Xn;for(let p=1;p<l.length-1;p++)Jm(u,Qe,l[p].x,Ne(l[p].x,l[p].z),l[p].z,Math.atan2(h.z-c.z,h.x-c.x));if(u.p.length){let p=new de(u.geo(),ii);p.castShadow=!0,Ge.add(p)}}for(let a of Te.pw){let l=[];for(let c=0;c<a.length;c+=2){let h=a[c]/10,f=a[c+1]/10;Math.abs(h)<4600&&Math.abs(f)<4600&&l.push(new tt(h,Ne(h,f)+18,f))}l.length>1&&Ge.add(new mr(new ye().setFromPoints(l),new Ks({color:4870226,transparent:!0,opacity:.6})))}}function og(n){for(let t of Ka)n&&(t.t=(t.t+n*5/t.L*t.s+1)%1),t.cv.getPoint(Math.min(.9999,Math.max(1e-4,t.t)),t.c.position),t.c.position.y-=1.75,t.c.updateMatrix(),t.im.setMatrixAt(t.i,t.c.matrix),t.im.instanceMatrix.needsUpdate=!0}var Gb={day:{el:48.2,az:215,u0:.5947,sun:16774112,si:2.6,hc:14674677,gc:11576460,hi:2.15,top:4160703,bot:12835046,n:0,sc:16774368},dusk:{el:8.6,az:262,u0:.6064,sun:16753500,si:2.7,hc:13223132,gc:10849656,hi:1.75,top:4612239,bot:15777164,n:.35,sc:16756838},night:{el:40,az:150,sun:10335456,si:.75,hc:7373997,gc:3817289,hi:.85,top:660006,bot:2437708,n:1,sc:9414352}},ag={day:[4.9,1.75,.74],dusk:[4.8,2.1,.9],night:[.95,.72,1.15]},Vb={day:.8,dusk:.9,night:1.15},ms=y0(rn,Kn),qe,$f,Wb=new _o(rn);function qh(){let n=hi==="map"||Sn==="drive",[t,e,i]=ag[Yn];Ut.map.value=n?1:0,si.intensity=n?t:qe.si,Do.intensity=n?e:qe.hi,Do.groundColor.set(n&&Yn!=="night"?9077880:qe.gc),rn.toneMapping=n?ba:On,rn.toneMappingExposure=i;let s=Sn==="drive";Ge.fog.near=s?120:9e3,Ge.fog.far=s?qe.n===1?5200:9500:34e3,ld(),dn()}var za;function qb(){if(za)return za;let n=document.createElement("canvas");n.width=1024,n.height=64;let t=n.getContext("2d");for(let e=0,i=0;i<1024;e++){let s=18+Ue(e)*60,r=14+Ue(e+.5)*42,o=Ue(e+.2);if(t.fillStyle=o<.3?"#3c4a2a":["#b9ab90","#a39a88","#8f8672"][e%3],t.fillRect(i,64-r*(o<.3?.7:1),s,r),o>=.3){t.fillStyle="#37393a";for(let a=4;a<s-6;a+=9)for(let l=5;l<r-8;l+=10)t.fillRect(i+a,64-r+l,5,5)}i+=s+Ue(e+.9)*14}return za=new jn(n),za.colorSpace=Je,za}function Xh(){ka.uniforms.hd.value=1;let n=new as,t=new de(new qi(40,32,20),ka),e=new de(new Wi(39,24),new gn({color:qe.n===1?723982:4867646}));e.rotation.x=-Math.PI/2,e.position.y=-1.2;let i=new de(new Li(37,37,11,40,1,!0),new gn({map:qb(),color:qe.n===1?1711138:16777215,side:Pn,transparent:!0}));i.position.y=4,n.add(t,e,i);let s=rn.toneMapping;rn.toneMapping=On;let r=$f;$f=Wb.fromScene(n,.01,.1,100),rn.toneMapping=s,ka.uniforms.hd.value=0,xn.userData.env($f.texture),r?.dispose()}function Yh(n){Yn=n,qe=Gb[n],si.color.set(qe.sun),Do.color.set(qe.hc),Ut.top.value.set(qe.top),Ut.bot.value.set(qe.bot),Ut.sunC.value.set(qe.sc),Ge.fog.color.set(qe.bot),td.night.value=qe.n;let t=qe.el*Math.PI/180,e=qe.az*Math.PI/180;qe.d=new tt(Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)),Ut.sunD.value.copy(qe.d),Nr="",Lr("time",n),Ut.sk.value=0,qh(),Xh(),Ut.sk.value=0,qe.u0&&n0(n).then(i=>{Yn===n&&(Ut.sky.value=i,Ut.su.value=qe.u0-qe.az/360,Ut.sk.value=1,Xh(),dn())}).catch(()=>{}),dn()}var Nr="",Yn="day",Xb=n=>Math.hypot(Math.max(0,Math.abs(Ee.position.x-n.x)-en/2),Math.max(0,Math.abs(Ee.position.z-n.z)-en/2),Math.max(0,Ee.position.y-n.y-60)),Yb=new tt;function Zb(){let n=Sn==="drive"?Yb.set(xn.position.x+Math.sin(sn.actor.h)*42,0,xn.position.z+Math.cos(sn.actor.h)*42):$a(),t=Sn==="drive"?88:Math.min(1500,Math.max(90,Ee.position.distanceTo(n)*.9)),e=Math.pow(2,Math.ceil(Math.log2(t)*2)/2),i=e/6,s=[Math.round(n.x/i),Math.round(n.z/i),e|0].join();if(s===Nr)return;Nr=s;let r=si.shadow.camera;r.left=r.bottom=-e,r.right=r.top=e,r.near=10,r.far=6e3,r.updateProjectionMatrix(),si.target.position.set(Math.round(n.x/i)*i,Ne(n.x,n.z),Math.round(n.z/i)*i),si.position.copy(si.target.position).addScaledVector(qe.d,3e3),si.shadow.normalBias=e/700,rn.shadowMap.needsUpdate=!0}var ln=new Mh(Ee,rn.domElement);ln.enableDamping=!0;ln.dampingFactor=.09;ln.maxPolarAngle=1.5;ln.minDistance=25;ln.maxDistance=14e3;ln.zoomToCursor=!0;ln.addEventListener("change",()=>dn(2));ln.addEventListener("start",()=>{wi=null,Fo()});var Sn="fly",wi=null,$a=()=>Sn==="drive"?xn.position:ln.target;function Qa(n,t,e=260,i=32,s=null,r=1900){Sn==="drive"&&tl("fly");let o=s===null?Math.atan2(Ee.position.x-ln.target.x,Ee.position.z-ln.target.z):s*Math.PI/180,a=i*Math.PI/180,l=new tt(n,Ne(n,t)+5,t);wi={t0:performance.now(),ms:matchMedia("(prefers-reduced-motion: reduce)").matches?1:r,a:Ee.position.clone(),b:l.clone().add(new tt(Math.sin(o)*Math.cos(a),Math.sin(a),Math.cos(o)*Math.cos(a)).multiplyScalar(e)),c:ln.target.clone(),d:l},dn()}var xn=l0(),bn=null,sn=null,Zh=null,Ro=null,Uo={};xn.visible=!1;Ge.add(xn);var Nh=new Map;function Kb(){for(let n of Te.cr){let t=bn.road(n[0]/10,n[1]/10,n[2]/100);if(!t||t.s.w.k==="service"||t.d<.6||t.d>t.s.w.w/2)continue;let e=(t.s.w.w/2+.42)/t.d;n[0]=Math.round((t.px+(n[0]/10-t.px)*e)*10),n[1]=Math.round((t.pz+(n[1]/10-t.pz)*e)*10)}for(let[n,t,e]of Te.cr){let i=Math.floor(n/80)+","+Math.floor(t/80);Nh.has(i)||Nh.set(i,[]),Nh.get(i).push([n/10,t/10,e/100])}}function $b(n,t){let e=1e9,i=[n,t,0];for(let s of rg)for(let r=1;r<s.length;r++){let[o,a]=s[r-1],[l,c]=s[r],h=l-o,f=c-a,u=h*h+f*f;if(!u)continue;let p=Math.max(0,Math.min(1,((n-o)*h+(t-a)*f)/u)),d=o+h*p,_=a+f*p,m=Math.hypot(d-n,_-t);m<e&&(e=m,i=[d,_,Math.atan2(h,f)])}return i}function tl(n){if(n!==Sn){if(n==="drive"&&eu&&fd(!1),Sn=n,Lr("nav",n),document.body.classList.toggle("drive",n==="drive"),document.body.classList.toggle("open",n!=="drive"&&innerWidth>=760),Ja(),wi=null,Fo(),n==="drive"){let[t,e,i]=$b(ln.target.x,ln.target.z),s=bn.road(t,e,i);if(s&&!s.s.w.one){let r=Math.min(2,s.s.w.w*.2);t-=Math.cos(i)*r,e+=Math.sin(i)*r}xn.visible=!0,ln.enabled=!1,Ro=hi,rd("map"),sn.start(t,e,i),le("#info").hidden=!0,rn.domElement.focus?.(),document.activeElement?.blur?.()}else{xn.visible=!1,ln.enabled=!0,ln.target.copy(xn.position);{let t=sn.actor.h;Ee.position.set(xn.position.x-Math.sin(t)*160,xn.position.y+110,xn.position.z-Math.cos(t)*160)}sn.stop(),Ro&&rd(Ro),Ro=null}bn.set(n==="drive"),Zh.set(n==="drive"),qa.set(n==="drive"),n!=="drive"&&(fn.step(.1,Ee,null,600,!1),Wa.off(),Kh.pts.visible=!1),fn.cut(),ms.cut(),qh(),Ja(),Nr="",dn()}}function Jb(n,t){let e=sn.update(n,(qe.n===1?.16:Yn==="dusk"?.75:1)*(1-.4*fn.s.ov)),i=Math.hypot(e.u,e.v);Zh.step(n,e,t),bn.step(n,e.u,t),qa.step(t,n,e,(r,o,a)=>sn.hitFx(r,"prop",o,a)),e2(n,t),dn(2);let s=Math.round(i*3.6);s!==q0&&(le("#speed").textContent=q0=s)}var q0=0;addEventListener("keydown",n=>{/INPUT|SELECT/.test(n.target.tagName)||(Uo[n.code]=1,Sn==="drive"&&/Arrow|Space/.test(n.code)&&n.preventDefault(),dn())});addEventListener("keyup",n=>{Uo[n.code]=0});addEventListener("blur",()=>{for(let n in Uo)Uo[n]=0});var fn=A0({world:{height:(n,t)=>sn.world.height(n,t)},small:Kn,depth:ms.depth,iP:ms.iP}),Wa=E0(rn,Ge,ja,Kn),Kh=null,qa=null,X0=-1,Ds={X:0,Y:0,Z:0,nx:0,ny:1,nz:0};ja.userData.mirror=!0;xn.traverse(n=>n.userData.mirror=!0);var Bn=(...n)=>new tt(...n),Jf={day:{S:Bn(.002,.008,.016),H:Bn(1.03,1,.955),G:Bn(1,1,1),con:.26,sat:1.1},dusk:{S:Bn(.016,.008,.03),H:Bn(1.07,.985,.9),G:Bn(1,1,1),con:.25,sat:1.14},night:{S:Bn(.002,.008,.022),H:Bn(.97,1,1.06),G:Bn(1,1,1),con:.24,sat:1.04},rain:{S:Bn(.004,.012,.018),H:Bn(.965,1,1.02),G:Bn(1,1,1),con:.22,sat:.9},fog:{S:Bn(.014,.018,.022),H:Bn(.98,1,1),G:Bn(1,1,1),con:.1,sat:.82}},Uh={S:Bn(),H:Bn(),G:Bn(),con:0,sat:1},jb=new ae,lg=new ae,cg=new ae,fT=new kt;function ld(){let n=fn.s,t=n.ov,e=Sn==="drive",[i,s,r]=hi==="map"||e?ag[Yn]:[qe.si,qe.hi,.74],o=qe.n===1,a=(d,_,m)=>{if(d.set(_),!t)return d;let g=(d.r*.3+d.g*.55+d.b*.15)*m;return d.lerp(jb.setRGB(g*.95,g,g*1.06),t*.94)};if(a(Ut.top.value,qe.top,1),a(Ut.bot.value,qe.bot,o?1.55:Yn==="dusk"?.62:.8),a(Do.color,qe.hc,1),si.intensity=i*(1-.93*t)+n.flash*3*t,Do.intensity=s*(1+(o?.45:Yn==="dusk"?.02:.12)*t)+n.flash*2,Ut.si.value=Math.max(.05,si.intensity),Ut.cs.value=e&&!Kn?{day:.5,dusk:.25,night:0}[Yn]*(1-t):0,Ge.fog.color.copy(Ut.bot.value),e){let d=n.fog,_=o?5200:9500,m=d>.22?1500*Math.pow(340/1500,(d-.22)/.78):_*Math.pow(1500/_,d/.22);Ge.fog.far=m,Ge.fog.near=Math.min(120,m*.04)}rn.toneMappingExposure=r,xn.userData.sunOn((o?.16:.5)*(1-t));let l=n.fog>.22?(n.fog-.22)/.78:0,c=Jf[Yn],h=Jf.rain,f=Jf.fog,u=(d,_,m)=>(d+(_-d)*t*.75)*(1-l)+m*l;for(let d of["S","H","G"])Uh[d].set(u(c[d].x,h[d].x,f[d].x),u(c[d].y,h[d].y,f[d].y),u(c[d].z,h[d].z,f[d].z));Uh.con=u(c.con,h.con,f.con),Uh.sat=u(c.sat,h.sat,f.sat),fn.am.fromArray(o?[.3,.34,.4]:Yn==="dusk"?[.56,.54,.56]:[.74,.78,.82]),lg.copy(Ut.bot.value).multiplyScalar(.78),cg.copy(Ut.sunC.value).multiplyScalar({day:.3,dusk:.62,night:.03}[Yn]*(1-.95*t));let p=Math.round(t*2);p!==X0&&(X0=p,Xh())}var Qb=()=>{let n=fn.s,t=n.fog>.22?(n.fog-.22)/.78:0;return{day:6e-4,dusk:.0016,night:.0022}[Yn]*(1-t)+.0045*n.rain+.02*t};function t2(n){if(n===1)return Yh({day:"dusk",dusk:"night",night:"day"}[Yn]);cd({clear:"rain",rain:"fog",fog:"clear"}[fn.s.k])}function cd(n,t){fn.set(n,t),Lr("weather",n),sr({clear:"מתבהר",rain:"יורד גשם. הכביש רטוב ומחליק יותר",fog:"יורד ערפל"}[n],3500),dn()}function e2(n,t){let e=sn.actor,i=sn.world;fn.step(n,Ee,e,rn.domElement.height,Sn==="drive"),i.wet=fn.s.wet,i.rain=fn.s.rain,fn.moved&&ld();let s=Math.sin(e.h),r=Math.cos(e.h),o=xn.position.x,a=xn.position.z,l=(m,g)=>i.height(o+s*m+r*g,a+r*m-s*g),c=l(14,0),h=l(-4,0),f=l(3,3),u=l(3,-3),p=(h-c)/18,d=(u-f)/6,_=1-Math.exp(-n*6);Ds.X=o,Ds.Z=a,Ds.Y=l(0,0)-.02,Ds.nx+=(s*p+r*d-Ds.nx)*_,Ds.nz+=(r*p-s*d-Ds.nz)*_,Ds.ny=1}var hg=[...new Set(Te.pl.map(n=>n[1]))],Pr=new Set(hg.filter(n=>n!=="אוכל"&&n!=="מבנים")),n2=le("#labels"),nr=null,Xa=!0,i2={שכונות:5,"שירותי ציבור":4,"תיירות וטבע":4,קניות:2,תעשייה:3,חינוך:2,"פארקים וספורט":2},Ki=Te.pl.map(([n,t,e,i,s])=>({n,c:t,x:e,z:i,t:s,y:0,p:(i2[t]||1)+(/bus_station|townhall|mall|museum/.test(s)?4:0)}));function s2(){for(let t of Ki){let e=5;for(let s of nd)Math.hypot(s[0]-t.x,s[1]-t.z)<45&&(e=Math.max(e,s[2]-Ne(t.x,t.z)+3));t.y=Ne(t.x,t.z)+e;let i=t.e=document.createElement("button");i.className="lb",i.textContent=t.n,i.tabIndex=-1,i.onclick=()=>hd(t),n2.append(i)}let n=le("#cats");for(let t of hg){let e=document.createElement("button");e.className="chip",e.append(t,Object.assign(document.createElement("i"),{textContent:Ki.filter(i=>i.c===t).length})),e.setAttribute("aria-pressed",Pr.has(t)),e.onclick=()=>{Pr.has(t)?Pr.delete(t):Pr.add(t),e.setAttribute("aria-pressed",Pr.has(t)),sd(),dn()},n.append(e)}sd()}function hd(n){if(Sn==="drive"){bn.setDest(n),document.body.classList.remove("open"),le("#q").blur();return}nr=n,Qa(n.x,n.z,n.c==="שכונות"?700:230),le("#info").hidden=!1,le("#info b").textContent=n.n,le("#info span").textContent=n.c,innerWidth<760&&document.body.classList.remove("open")}var jf=n=>n.replace(/["'״׳\-־]/g,"").replace(/קריית/g,"קרית").toLowerCase();function sd(){let n=jf(le("#q").value.trim()),t=le("#list");t.textContent="";let e=Ki.filter(i=>n?jf(i.n).includes(n):Pr.has(i.c)).sort((i,s)=>s.p-i.p||i.n.localeCompare(s.n,"he"));n&&(e=e.concat(Te.sr.filter(i=>jf(i[0]).includes(n)).map(([i,s,r])=>({n:i,c:"רחוב",x:s,z:r}))));for(let i of e.slice(0,250)){let s=document.createElement("button");s.append(Object.assign(document.createElement("span"),{textContent:i.n}),Object.assign(document.createElement("small"),{textContent:i.c})),s.onclick=()=>hd(i);let r=document.createElement("li");r.append(s),t.append(r)}e.length||(t.innerHTML='<li class="none">לא נמצא מקום או רחוב בשם הזה במפה.</li>')}var Ls=new tt,Qf=[];function r2(){Qf.length=0;let n=innerWidth,t=innerHeight,e=[],i=dg+26;if(Sn==="drive"){for(let r of Ki)r.s&&(r.e.style.display="none",r.s=r.v=!1);bn.drawPins(Xa,i);return}if(Xa)for(let r of Ki){if(r.v=!1,!Pr.has(r.c)&&r!==nr)continue;Ls.set(r.x,r.y,r.z);let o=Ls.distanceTo(Ee.position);o>1500+r.p*900&&r!==nr||(Ls.project(Ee),!(Ls.z>1||Math.abs(Ls.x)>1||Math.abs(Ls.y)>1||(1-Ls.y)*t/2<i)&&e.push([r===nr?1e9:r.p*1e3-o,r,(Ls.x+1)*n/2,(1-Ls.y)*t/2]))}else for(let r of Ki)r.v=!1;e.sort((r,o)=>o[0]-r[0]);let s=0;for(let[,r,o,a]of e){if(s>45)break;let l=r.n.length*3.6+12;Qf.some(c=>Math.abs(c[0]-o)<c[2]+l&&Math.abs(c[1]-a)<25)||(Qf.push([o,a,l]),s++,r.v=!0,r.e.style.transform=`translate(${o.toFixed(1)}px,${a.toFixed(1)}px) translate(-50%,-100%)`,r.e.classList.toggle("on",r===nr))}for(let r of Ki)r.s!==r.v&&(r.e.style.display=r.v?"block":"none",r.s=r.v)}var eu=!1,zs=null,Lh=new yr,ir=new ia(new ye,new Ks({color:16734774,depthTest:!1}));ir.visible=!1;ir.frustumCulled=!1;Ge.add(ir);function o2(n){let t=n[4],e=[],i=1e9,s=-1e9;for(let a=0;a<t.length;a+=2){let l=Ne(t[a]/10,t[a+1]/10);i=Math.min(i,l),s=Math.max(s,l)}let r=(i+s)/2,o=r+Gh(n)+.8;for(let a=0;a<t.length;a+=2){let l=(a+2)%t.length,c=[t[a]/10,t[a+1]/10],h=[t[l]/10,t[l+1]/10];for(let f of[r,o])e.push(c[0],f,c[1],h[0],f,h[1]);e.push(c[0],r,c[1],c[0],o,c[1])}ir.geometry.dispose(),ir.geometry=new ye,ir.geometry.setAttribute("position",new ne(e,3)),ir.visible=!0,dn()}function el(){let n=zs===null?null:Te.b[zs];le("#ed-pick").hidden=!!n,le("#ed-row").hidden=!n;let t=Object.keys(ui).length;if(le("#ed-n").textContent=t?`${t===1?"תיקון אחד שמור":t+" תיקונים שמורים"} בדפדפן`:"עוד אין תיקונים",le("#ed-save").disabled=le("#ed-reset").disabled=!t,n){le("#fl").textContent=ui[xs(n)]||Hh(n),le("#ed-src").textContent=ui[xs(n)]?"תוקן על ידך":["הערכה","גובה ידוע מהמפה","לפי בניין זהה בעיר"][n[2]];let e=ug().length,i=le("#ed-all");i.hidden=!gs&&!e,i.textContent=gs?`ביטול השינוי ב־${gs.length} הבניינים`:e===1?"להחיל גם על בניין דומה בסביבה":`להחיל גם על ${e} בניינים דומים בסביבה`,o2(n)}else ir.visible=!1,dn()}function ud(n){gs=null;let t=Te.b[zs];if(Bf.has(t[6])||Sh[t[6]])return sr("המבנה הזה עוצב לפי תמונה, ולכן הגובה שלו קבוע.");n=Math.max(1,Math.min(25,n)),n===Hh(t)?delete ui[xs(t)]:ui[xs(t)]=n,$h(),tu(Qh(t[4][0]/10,t[4][1]/10).bm&&ri.find(e=>Dr[e.id].includes(zs))),Nr="",el()}var Y0=n=>{let t=n[4],e=0;for(let i=0,s=t.length-2;i<t.length;s=i,i+=2)e+=t[s]*t[i+1]-t[i]*t[s+1];return Math.abs(e)/200},Z0=n=>{let t=n[4],e=0,i=0;for(let s=0;s<t.length;s+=2)e+=t[s],i+=t[s+1];return[e/t.length/5,i/t.length/5]},gs=null;function ug(){let n=Te.b[zs],t=Y0(n),[e,i]=Z0(n),s=ui[xs(n)]||Hh(n),r=[];for(let o of Dr)for(let a of o){let l=Te.b[a];if(a===zs||l[2]||l[0]!==n[0]||ui[xs(l)]||Hh(l)===s)continue;let c=Y0(l),[h,f]=Z0(l);c>t*.7&&c<t*1.4&&Math.hypot(h-e,f-i)<250&&r.push(a)}return r}function K0(n){let t=new Set(n);ri.forEach(e=>{Dr[e.id].some(i=>t.has(i))&&tu(e)}),Nr=""}function $h(){try{localStorage.setItem("ks-floors",JSON.stringify(ui))}catch{sr("הדפדפן לא מאפשר לשמור תיקונים. אפשר להעתיק אותם.")}}function fd(n){eu=n,n&&(tl("fly"),Fo(),le("#info").hidden=!0,nr=null),zs=null,le("#edit").setAttribute("aria-pressed",n),le("#editor").hidden=!n,el()}var Fh=null;rn.domElement.addEventListener("pointerdown",n=>{Fh=[n.clientX,n.clientY]});rn.domElement.addEventListener("pointerup",n=>{if(!eu||!Fh||Math.hypot(n.clientX-Fh[0],n.clientY-Fh[1])>6)return;Lh.setFromCamera(new kt(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),Ee),Lh.far=6e3;let t=Lh.intersectObjects(ri.flatMap(s=>s.bm||[]),!1)[0];if(!t)return;let e=Lh.ray.direction,i=-1;for(let s of[.05,.3,.7,1.2])if((i=Zn(t.point.x+e.x*s,t.point.z+e.z*s,!0))>=0)break;i>=0&&(zs=i,gs=null,el())});le("#edit").onclick=()=>fd(!eu);le("#ed-x").onclick=()=>fd(!1);le("#up").onclick=()=>ud(+le("#fl").textContent+1);le("#dn").onclick=()=>ud(+le("#fl").textContent-1);le("#ed-all").onclick=()=>{if(gs){let n=gs;gs=null;for(let t of n)delete ui[xs(Te.b[t])];$h(),K0(n)}else{let n=ug(),t=+le("#fl").textContent;for(let e of n)ui[xs(Te.b[e])]=t;$h(),K0(n),gs=n}el()};le("#ed-reset").onclick=()=>{let n=le("#ed-reset");if(!n.dataset.sure){n.dataset.sure=1,n.textContent="למחוק הכול? לחצו שוב",setTimeout(()=>{delete n.dataset.sure,n.textContent="מחיקת הכול"},4e3);return}ui={},gs=null,$h(),ri.forEach(t=>tu(t)),el()};le("#ed-save").onclick=async()=>{try{await navigator.clipboard.writeText("תיקוני גובה לקריית שמונה: "+JSON.stringify(ui)),sr("התיקונים הועתקו. אפשר להדביק אותם בשיחה עם Claude.")}catch{sr("הדפדפן לא אפשר להעתיק.")}};var Lo=null,Fo=()=>{Lo&&(clearTimeout(Lo),Lo=null,le("#tour").setAttribute("aria-pressed",!1),le("#tour").textContent="סיור אוטומטי")};function a2(){if(Lo)return Fo();tl("fly");let t=[/תחנה מרכזית/,/עיריית/,/היכל התרבות/,/טגארט/,/שוק עירוני/,/הזהב/,/דנציגר/,/ביג/,/רכבל|מצוק רמים-אתר/,/אזור תעשיה צפוני/,/אצטדיון/,/לתולדות העיר/,/מוזיאון תל חי/,/האריה השואג/].map(s=>Ki.find(r=>s.test(r.n))).filter(Boolean),e=0;le("#tour").setAttribute("aria-pressed",!0),le("#tour").textContent="עצירת הסיור";let i=()=>{if(e>=t.length)return Fo();let s=t[e++];nr=s,le("#info").hidden=!1,le("#info b").textContent=s.n,le("#info span").textContent=s.c,Qa(s.x,s.z,290,30,20+e*47,3600),Lo=setTimeout(i,6800)};Lo=1,i()}function Lr(n,t){document.querySelectorAll(`[data-${n}]`).forEach(e=>e.setAttribute("aria-pressed",e.dataset[n]===t))}var $0;function sr(n,t=7e3){let e=le("#note");e.textContent=n,e.hidden=!1,clearTimeout($0),$0=setTimeout(()=>e.hidden=!0,t)}document.querySelectorAll("[data-time]").forEach(n=>n.onclick=()=>Yh(n.dataset.time));document.querySelectorAll("[data-weather]").forEach(n=>n.onclick=()=>cd(n.dataset.weather));document.querySelectorAll("[data-nav]").forEach(n=>n.onclick=()=>tl(n.dataset.nav));function rd(n){if(Bh&&n==="sat"&&Sn==="drive"&&(n="map"),n===hi)return qh();hi=n,Lr("ground",hi),le("#esri").hidden=hi!=="sat"||Bh;for(let t of ri)t.retry=0;qh()}document.querySelectorAll("[data-ground]").forEach(n=>n.onclick=()=>{Ro=n.dataset.ground,rd(Ro)});le("#q").oninput=sd;le("#tour").onclick=a2;le("#lbl").onclick=n=>{Xa=!Xa,n.currentTarget.setAttribute("aria-pressed",Xa),dn()};le("#home").onclick=()=>{Fo(),fg(1800)};le("#x").onclick=()=>{nr=null,le("#info").hidden=!0,dn()};le("#menu").onclick=()=>{let n=document.body.classList.toggle("open");le("#menu").setAttribute("aria-expanded",n)};le("#about").onclick=()=>le("#dlg").showModal();le("#north").onclick=()=>{if(Sn==="fly"){let n=Ee.position.distanceTo(ln.target);Qa(ln.target.x,ln.target.z,n,45,0,700)}};var fg=n=>Qa(-600,-100,3300,27,118,n),dg=100;function Ja(){dg=le("#bar").getBoundingClientRect().bottom,rn.setSize(innerWidth,innerHeight),Ee.aspect=innerWidth/innerHeight,Sn!=="drive"&&(Ee.fov=50);let n=innerWidth>=760&&document.body.classList.contains("open")?166:0;n?Ee.setViewOffset(innerWidth,innerHeight,n,0,innerWidth,innerHeight):Ee.clearViewOffset(),Ee.updateProjectionMatrix(),dn()}addEventListener("resize",Ja);var J0=0,j0=0,Co={frames:0,ms:0};function pg(n){requestAnimationFrame(pg),mg(n)}function mg(n){let t=n-J0,e=Math.min(.1,t/1e3||.016);if(J0=n,wi){let l=Math.min(1,(n-wi.t0)/wi.ms),c=l<.5?4*l**3:1-(-2*l+2)**3/2;Ee.position.lerpVectors(wi.a,wi.b,c),ln.target.lerpVectors(wi.c,wi.d,c),Ee.position.y+=Math.sin(c*Math.PI)*Math.min(500,wi.a.distanceTo(wi.b)*.12),l>=1&&(wi=null),dn()}if(Sn==="drive")Jb(e,n),ms.pace(t);else{let l=Ne(Ee.position.x,Ee.position.z)+4;ln.update(),Ee.position.y<l&&(Ee.position.y=l)}if(n-j0>180&&(j0=n,Tb()),Ka.length&&Ee.position.distanceTo(Ka[0].c.position)<2600&&(og(e),dn(1)),zh<=0)return;zh--;let s=Ee.position.y-Ne(Ee.position.x,Ee.position.z);Ee.near=Sn==="drive"?sn.cam.s.near||.5:Math.max(.6,Math.min(30,s*.06)),Ee.updateProjectionMatrix(),ja.position.copy(Ee.position),ka.uniforms.tm.value=Ut.time.value=n/1e3;let r=(Sn==="drive"?.5:1)*(Kn?.65:1),o=Ee.position;for(let l of ri){let c=Xb(l),h=Math.hypot(o.x-l.x,o.z-l.z,o.y-l.y);for(let[f,u]of l.near)f.visible=c<u*r;for(let f of l.lit)f.visible=f.visible&&qe.n>.2;l.road&&(l.road[0].geometry=c<420?l.road[1]:l.road[2])}for(let l of Os){let c=Math.hypot(Math.max(0,Math.abs(o.x-l.x)-No/2),Math.max(0,Math.abs(o.z-l.z)-No/2),Math.max(0,o.y-l.y-30));if(l.group.visible=c<2400,l.wood){let h=l.wood;h.visible=c<6500*r,h.geometry.instanceCount=Math.ceil(h.userData.n*(c<1e3*r?1:c<2600*r?.6:.35)),h.castShadow=c<260}if(l.group.visible){for(let[h,f]of l.near)h.visible=c<f*r;if(l.swap)for(let[h,f,u,p]of l.swap)h.geometry=c<f?u:p}}id?.(o,qe.d),Zb(),Sn==="drive"&&(Kh.step(n,Ee,rn.domElement.height,xn,sn.actor,bn.T_,ms.lite<2,fn.s.rain*.45+fn.s.fog*.9),fn.s.wet>.03&&!Kn?(Wa.k=[.42,.34,.25][ms.lite],(ms.avg<27||Co.frames&1||!Ut.refK.value)&&Wa.render(Ee,Ds,n,id?.near,Os)):Wa.off());let a=performance.now();Sn==="drive"?Object.assign(Co,ms.render(Ge,Ee,{exposure:Vb[Yn],blur:Math.min(1,Math.max(0,(Math.hypot(sn.actor.u,sn.actor.v)-9)/18))*.42,car:xn,night:qe.n===1,dusk:Yn==="dusk",sun:si,density:Qb(),scatter:cg,ambient:lg,mist:fn.s.fog,lamps:Kh.near8,sunny:fn.s.ov<.5&&qe.n<1,lens:fn.s.rain*(sn.cam.s.mode===2?.8:.14),grade:Uh,over:fn.s.rain>.02?fn.stage:null,res:fn.res})):rn.render(Ge,Ee),Co.ms=performance.now()-a,Co.frames++,r2(),le("#north i").style.transform=`rotate(${Math.atan2(Ee.position.x-$a().x,Ee.position.z-$a().z)}rad)`}var l2=Promise.race([jh(tg(15,be.tx+4,be.ty+4),!0).then(()=>!0,()=>!1),new Promise(n=>setTimeout(n,6e3,!1))]),Oh=self.claude?.hot,c2=new Promise(n=>{Oh?.ready?Oh.ready(t=>n(t||{})):n(Oh?.data||{}),setTimeout(n,1500,{})});(async()=>{let n=async r=>{le("#load span").textContent=r,await new Promise(o=>setTimeout(o,20))};await n("פורש את השטח"),Us=await jh(Te.s2),Sb(),await Mb(),await n("סולל רחובות"),Fb(),zb(),await n("מקים מבנים"),Pb(),bn=u0({D:Te,G:be,CS:en,NX:kn,NY:pi,ground:Ne,hit:Zn,cells:Ir,scene:Ge,camera:Ee,car:xn,places:Ki,ribbon:Ba,wake:dn,note:sr,KIND:Va,hs:Ue,heightOf:Gh,small:Kn,wallM:ii,Buf:Xn,C:Qe,parkedGeo:Oa(),trafficMat:Th(!0)}),await n("שותל עצים"),Bb(),Hb(),Gm({Buf:Xn,C:Qe,ground:Ne,scene:Ge,wallM:ii,geo:Ob,U:td}),Km({D:Te,Buf:Xn,C:Qe,ground:Ne,scene:Ge,wallM:ii,wood:Ao,hit:Zn,clear:bn.clear}),Xm({D:Te,Buf:Xn,C:Qe,ground:Ne,scene:Ge,wallM:ii,wood:Ao,hit:Zn,clear:bn.clear});let t,e=qm({D:Te,Buf:Xn,C:Qe,ground:Ne,hs:Ue,wood:Ao,tiles:Os,cellOf:Ha,wallM:ii,clear:bn.clear});await n("מסדר רחובות"),Kb();{let r=(a,l)=>{let c=bn.nearSeg(a,l);return c?{x:c[0],z:c[1],a:c[2],w:c[3],one:c[4].w.one}:{x:a,z:l,a:0,w:6,one:0}},o=d0({D:Te,ground:Ne,hit:Zn,cells:Ir,road:bn.road,wood:Ao,rails:e,parked:[...Nh.values()].flat(),hs:Ue,X0:be.x+20,Z0:be.z+20,X1:be.x+kn*en-20,Z1:be.z+pi*en-20});o.near=r,o.doors=bn.doors,o.movers.push(bn.movers),sn=v0({scene:Ge,camera:Ee,dom:rn.domElement,world:o,car:xn,keys:Uo,touch:bn.input,small:Kn,L:Ut,note:sr,sunDir:()=>qe.d}),sn.weather=t2,fn.onThunder=a=>sn.snd.thunder(a);{let a=L0({D:Te,KIND:Va,RANK:Wh,ground:Ne,segsAt:bn.segsAt,tiles:Os,cellOf:Ha,roadM:Za,hs:Ue,inside:([l,c])=>l>be.x+30&&c>be.z+30&&l<be.x+kn*en-30&&c<be.z+pi*en-30});o.lift=a.lift,t=a.lift,Co.kerb=a.tris,qa=D0({D:Te,scene:Ge,world:o,Buf:Xn,C:Qe,wallM:ii,hs:Ue,segsAt:bn.segsAt,KIND:Va,RANK:Wh,ground:Ne,hit:Zn,small:Kn}),qa.set(!1),Kh=C0({scene:Ge,ground:Ne,lamps:[...Te.lp.map(([l,c,h])=>[l/10+Math.sin(h/100)*1.7,Ne(l/10,c/10)+7.22,c/10+Math.cos(h/100)*1.7]),...e.lamps],small:Kn})}Zh=b0({D:Te,scene:Ge,world:o,segsAt:bn.segsAt,hs:Ue,small:Kn,actor:()=>sn.actor})}Vm({lift:t,D:Te,Buf:Xn,C:Qe,ground:Ne,chunks:ri,chunkOf:Qh,cells:Os,cellOf:Ha,wallM:ii,U:td,hs:Ue,parkedGeo:Oa(),parkedFar:Oa(!0),parkedMat:Th(!1)}),og(0),s2(),le("#dest").onclick=()=>{document.body.classList.add("open"),le("#q").focus()},le("#more").onclick=r=>r.currentTarget.setAttribute("aria-expanded",document.body.classList.toggle("more")),le("#p-x").onclick=()=>document.body.classList.remove("open"),le("#stats").textContent=`${ig.toLocaleString("he")} מבנים, ${Te.sr.length} רחובות ו־${Ki.length} מקומות`,le("#date").textContent=Te.date.slice(0,10).split("-").reverse().join("."),await l2||(Bh=!0,hi="map",le("#esri").hidden=!0,le("[data-ground=sat]").textContent="צילום כללי",le("#nosat").hidden=!1);let i=await c2;(i.mode==="sat"||i.mode==="map")&&(hi=i.mode),Yh(i.time||"day"),Lr("nav","fly"),Lr("ground",hi),Ja(),ln.target.set(-600,100,-100),Ee.position.set(3500,2600,1500),i.cam?(Ee.position.fromArray(i.cam),ln.target.fromArray(i.at),dn()):fg(1),innerWidth>=760&&document.body.classList.add("open"),Ja(),Oh?.snapshot?.(()=>({cam:Ee.position.toArray(),at:$a().toArray(),time:Yn,mode:hi})),le("#load").remove(),requestAnimationFrame(pg);let s=[e0().then(()=>{Dm();for(let r of[ii,Za,...ri.flatMap(o=>[o.mat,o.rmat])])r.needsUpdate=!0;dn(4)}).catch(r=>console.warn("materials",r)),xn.userData.load(Wf).then(()=>{Xh(),dn()}).catch(r=>console.warn("car",r))];Promise.allSettled(s).then(kb).catch(r=>console.warn("trees",r)),Lr("weather","clear"),window.KSV={D:Te,wx:fn,setWx:cd,mirror:Wa,get props(){return qa},L:Ut,air:ld,cabins:Ka,get drv(){return bn},get play(){return sn},get people(){return Zh},post:ms,put(r,o,a=sn.actor.h){sn.actor.place(r,o,a),sn.cam.cut(sn.actor),ms.cut()},get head(){return sn.actor.h},get spd(){return sn.actor.u},setFloors:ud,get cur(){return zs},heightOf:Gh,camera:Ee,ctl:ln,renderer:rn,chunks:ri,goTo:Qa,setNav:tl,setTime:Yh,tick:mg,stat:Co,car:xn,keys:Uo,places:Ki,pick:hd,ground:Ne,hit:Zn,get jobs(){return Ya},get fails(){return eg}}})().catch(n=>{console.error(n),le("#load span").textContent="ההדמיה לא נטענה: "+n.message})});h2();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
