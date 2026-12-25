(()=>{var bi=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var jm=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function Qm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function e0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function wo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kd(){let i=wo("canvas");return i.style.display="block",i}function wu(...i){let t="THREE."+i.shift();Cr?Cr("log",t,...i):console.log(t,...i)}function Jd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function de(...i){i=Jd(i);let t="THREE."+i.shift();if(Cr)Cr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function _e(...i){i=Jd(i);let t="THREE."+i.shift();if(Cr)Cr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function hi(...i){let t=i.join(" ");t in Cf||(Cf[t]=!0,de(...i))}function jd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function qr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function we(i,t,e){return Math.max(t,Math.min(e,i))}function Tu(i,t){return(i%t+t)%t}function n0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function i0(i,t,e){return i!==t?(e-i)/(t-i):0}function vo(i,t,e){return(1-e)*i+e*t}function s0(i,t,e,n){return vo(i,t,1-Math.exp(-e*n))}function r0(i,t=1){return t-Math.abs(Tu(i,t*2)-t)}function o0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function a0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function l0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function c0(i,t){return i+Math.random()*(t-i)}function h0(i){return i*(.5-Math.random())}function u0(i){i!==void 0&&(Pf=i);let t=Pf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function f0(i){return i*_o}function d0(i){return i*Pr}function p0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function m0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ra(i){return Math.pow(2,Math.floor(Math.log2(i)))}function g0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:de("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Au(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Au(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ep(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Au(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function x0(){let i={enabled:!0,workingColorSpace:So,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ge&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ge&&(s.r=Tr(s.r),s.g=Tr(s.g),s.b=Tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mi?Eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[So]:{primaries:t,whitePoint:n,transfer:Eo,toXYZ:Lf,fromXYZ:Df,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:n,transfer:Ge,toXYZ:Lf,fromXYZ:Df,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}function ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function vh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(de("Texture: Unable to serialize Texture."),{})}function Eh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Lh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ks.fromArray(i,r);let a=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),l=t.dot(ks),c=e.dot(ks),h=n.dot(ks);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function N0(i,t,e,n,s,r,o,a){let l;if(t.side===yn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Rs,a),l===null)return null;Za.copy(a),Za.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Za);return c<e.near||c>e.far?null:{distance:c,point:Za.clone(),object:i}}function $a(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Ha),i.getVertexAttribute("position",l,Ga),i.getVertexAttribute("position",c,Va);let h=N0(i,t,e,n,Ha,Ga,Va,Yf);if(h){let f=new z;Ao.getBarycoord(Yf,Ha,Ga,Va,f),s&&(i.getVertexAttribute("uv",a,Wa),i.getVertexAttribute("uv",l,Xa),i.getVertexAttribute("uv",c,qa),h.uv=new Ft().addScaledVector(Wa,f.x).addScaledVector(Xa,f.y).addScaledVector(qa,f.z)),r&&(i.getVertexAttribute("uv1",a,Wa),i.getVertexAttribute("uv1",l,Xa),i.getVertexAttribute("uv1",c,qa),h.uv1=new Ft().addScaledVector(Wa,f.x).addScaledVector(Xa,f.y).addScaledVector(qa,f.z)),o&&(i.getVertexAttribute("normal",a,Wf),i.getVertexAttribute("normal",l,Xf),i.getVertexAttribute("normal",c,qf),h.normal=new z().addScaledVector(Wf,f.x).addScaledVector(Xf,f.y).addScaledVector(qf,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new z,materialIndex:0};Ao.getNormal(Ha,Ga,Va,u.normal),h.face=u,h.barycoord=f}return h}function Qa(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Ml.fromBufferAttribute(a,s),bl.fromBufferAttribute(a,r),e.distanceSqToSegment(Ml,bl,Bh,jf)>n)return;Bh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Bh);if(!(c<t.near||c>t.far))return{distance:c,point:jf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}function Ru(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}function id(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function O0(i,t){let e=1-i;return e*e*t}function B0(i,t){return 2*(1-i)*i*t}function z0(i,t){return i*i*t}function yo(i,t,e,n){return O0(i,t)+B0(i,e)+z0(i,n)}function k0(i,t){let e=1-i;return e*e*e*t}function H0(i,t){let e=1-i;return 3*e*e*i*t}function G0(i,t){return 3*(1-i)*i*i*t}function V0(i,t){return i*i*i*t}function Mo(i,t,e,n,s){return k0(i,t)+H0(i,e)+G0(i,n)+V0(i,s)}function W0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ip(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=$0(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=i[u],p=i[u+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return No(r,o,e,a,l,c,0),o}function ip(i,t,e,n,s){let r;if(s===og(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=rd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=rd(o/n|0,i[o],i[o+1],r);return r&&Br(r,r.next)&&(Fo(r),r=r.next),r}function Ys(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Br(e,e.next)||an(e.prev,e,e.next)===0)){if(Fo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function No(i,t,e,n,s,r,o){if(!i)return;!o&&r&&tg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?q0(i,n,s,r):X0(i)){t.push(l.i,i.i,c.i),Fo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Y0(Ys(i),t),No(i,t,e,n,s,r,2)):o===2&&Z0(i,t,e,n,s,r):No(Ys(i),t,e,n,s,r,1);break}}}function X0(i){let t=i.prev,e=i,n=i.next;if(an(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&xo(s,a,r,l,o,c,p.x,p.y)&&an(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function q0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(an(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),p=Math.min(h,f,u),_=Math.max(a,l,c),g=Math.max(h,f,u),x=Yh(d,p,t,e,n),y=Yh(_,g,t,e,n),S=i.prevZ,v=i.nextZ;for(;S&&S.z>=x&&v&&v.z<=y;){if(S.x>=d&&S.x<=_&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&xo(a,h,l,f,c,u,S.x,S.y)&&an(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=d&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&xo(a,h,l,f,c,u,v.x,v.y)&&an(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=x;){if(S.x>=d&&S.x<=_&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&xo(a,h,l,f,c,u,S.x,S.y)&&an(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&xo(a,h,l,f,c,u,v.x,v.y)&&an(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Y0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Br(n,s)&&rp(n,e,e.next,s)&&Uo(n,s)&&Uo(s,n)&&(t.push(n.i,e.i,s.i),Fo(e),Fo(e.next),e=i=s),e=e.next}while(e!==i);return Ys(e)}function Z0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ig(o,a)){let l=op(o,a);o=Ys(o,o.next),l=Ys(l,l.next),No(o,t,e,n,s,r,0),No(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function $0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=ip(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(ng(c))}s.sort(K0);for(let r=0;r<s.length;r++)e=J0(s[r],e);return e}function K0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function J0(i,t){let e=j0(i,t);if(!e)return t;let n=op(e,i);return Ys(n,n.next),Ys(e,e.next)}function j0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Br(i,e))return e;do{if(Br(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&sp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Uo(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Q0(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Q0(i,t){return an(i.prev,i,t.prev)<0&&an(t.next,i,i.next)<0}function tg(i,t,e,n){let s=i;do s.z===0&&(s.z=Yh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,eg(s)}function eg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Yh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ng(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function sp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function xo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&sp(i,t,e,n,s,r,o,a)}function ig(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!sg(i,t)&&(Uo(i,t)&&Uo(t,i)&&rg(i,t)&&(an(i.prev,i,t.prev)||an(i,t.prev,t))||Br(i,t)&&an(i.prev,i,i.next)>0&&an(t.prev,t,t.next)>0)}function an(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Br(i,t){return i.x===t.x&&i.y===t.y}function rp(i,t,e,n){let s=el(an(i,t,e)),r=el(an(i,t,n)),o=el(an(e,n,i)),a=el(an(e,n,t));return!!(s!==r&&o!==a||s===0&&tl(i,e,t)||r===0&&tl(i,n,t)||o===0&&tl(e,i,n)||a===0&&tl(e,t,n))}function tl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function el(i){return i>0?1:i<0?-1:0}function sg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&rp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Uo(i,t){return an(i.prev,i,i.next)<0?an(i,t,i.next)>=0&&an(i,i.prev,t)>=0:an(i,t,i.prev)<0||an(i,i.next,t)<0}function rg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function op(i,t){let e=Zh(i.i,i.x,i.y),n=Zh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function rd(i,t,e,n){let s=Zh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Fo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Zh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function og(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function od(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ad(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function tr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ld(s))s.isRenderTargetTexture?(de("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ld(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ln(i){let t={};for(let e=0;e<i.length;e++){let n=tr(i[e]);for(let s in n)t[s]=n[s]}return t}function ld(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ag(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Cu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Fe.workingColorSpace}function Sr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function nl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function lp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function hg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ug(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=lp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=hg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function cd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function hd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function gd(i,t){return i.distance-t.distance}function jh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)jh(r[o],t,e,!0)}}function Lu(i,t,e,n){let s=yg(n);switch(e){case xu:return i*t;case Kl:return i*t/s.components*s.byteLength;case Jl:return i*t/s.components*s.byteLength;case Ps:return i*t*2/s.components*s.byteLength;case jl:return i*t*2/s.components*s.byteLength;case _u:return i*t*3/s.components*s.byteLength;case ei:return i*t*4/s.components*s.byteLength;case Ql:return i*t*4/s.components*s.byteLength;case Qo:case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ea:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ec:case ic:return Math.max(i,16)*Math.max(t,8)/4;case tc:case nc:return Math.max(i,8)*Math.max(t,8)/2;case sc:case rc:case ac:case lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oc:case ia:case cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ec:case wc:case Tc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ac:case Rc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case sa:case Cc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yg(i){switch(i){case qn:case du:return{byteLength:1,components:1};case Wr:case pu:case Ui:return{byteLength:2,components:1};case Zl:case $l:return{byteLength:2,components:4};case Ni:case Yl:case Bn:return{byteLength:4,components:1};case mu:case gu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var pi,Di,xd,tu,_d,Ks,vd,Gr,Rs,yn,Ke,Js,Vr,Zo,eu,nu,yd,js,Md,bd,Sd,Ed,wd,Td,Ad,Rd,iu,su,Cd,Pd,Id,Ld,Dd,Nd,Ud,Fd,Od,ll,cl,hl,Ar,ul,fl,dl,pl,$o,Bd,zd,Wn,ru,ou,au,Ko,lu,cu,hu,uu,ls,Cs,Jo,jo,rs,Gi,ml,ln,ql,fu,_n,kd,Xn,qn,du,pu,Wr,Yl,Ni,Bn,Ui,Zl,$l,Qs,mu,gu,xu,_u,ei,Vi,Xi,Kl,Jl,Ps,jl,Ql,Qo,ta,ea,na,tc,ec,nc,ic,sc,rc,oc,ac,lc,ia,cc,hc,uc,fc,dc,pc,mc,gc,xc,_c,vc,yc,Mc,bc,Sc,Ec,wc,Tc,Ac,Rc,sa,Cc,bo,gl,ol,Vh,Wh,Xh,qh,Hd,Xr,Gd,mi,nn,So,Eo,Ge,al,vu,yu,Vd,Wd,Xd,qd,Mu,Yd,Zd,bu,Su,$d,Eu,ci,Rr,t0,Cf,Cr,Qd,Ai,Pn,Pf,_o,Pr,Pc,Ft,qe,z,xh,If,be,_h,Lf,Df,Fe,fr,xl,_0,Ir,v0,yh,vn,Be,_l,jn,Vs,vl,Pe,dr,Si,y0,M0,xs,Pa,Kn,Nf,Uf,Ri,Lr,b0,Ff,pr,Qi,Ia,co,S0,E0,Of,Bf,zf,kf,w0,mr,Mh,bh,Sh,Fn,pn,T0,Dr,np,Ei,Bs,ae,In,To,Nr,wi,ts,wh,es,gr,xr,Hf,Th,Ah,Rh,Ch,Ph,Ih,Ao,Wi,ns,Ti,La,_r,vr,yr,_s,vs,zs,ho,Da,Na,ks,A0,gn,Ua,R0,rn,Ur,Fr,ne,C0,uo,Dh,Ci,P0,li,Nh,Mr,Jn,fo,ki,Fa,Oa,De,Uh,I0,L0,Nn,D0,Pi,is,Fh,Ba,za,Ms,Tn,Gf,Hs,ka,Vf,Ha,Ga,Va,Wf,Xf,qf,Wa,Xa,qa,Oh,Ya,Yf,Za,fe,Ws,os,br,Zf,Ka,$f,U0,po,mo,Vn,Gs,F0,Ja,bs,Kf,yl,Ss,Ml,bl,Jf,go,ja,Bh,jf,Xs,Qf,td,Ro,Co,Ii,as,Po,Io,ui,qs,fi,Sl,Qn,Lo,El,ed,nd,zh,kh,Hh,wl,Tl,Al,Rl,Or,Cl,Pl,Il,sd,Do,$h,Es,Oo,On,Li,ap,lg,cg,di,Ll,zr,Bo,zo,$e,Zs,Dl,ws,Nl,Ul,Fl,Ol,ti,Ts,Bl,zl,kl,ko,As,Hl,Gl,cp,Vl,Ho,Go,Gh,ud,fd,Wl,il,sl,Hi,Vo,ys,dd,pd,Un,Wo,Kh,Xo,qo,Er,wr,kr,Xl,Pu,fg,Iu,dg,pg,mg,gg,xg,_g,vg,rl,Jh,en,BM,md,$s,Hr,Qh,Yo,Du=bi(()=>{pi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Di={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},xd=0,tu=1,_d=2,Ks=1,vd=2,Gr=3,Rs=0,yn=1,Ke=2,Js=0,Vr=1,Zo=2,eu=3,nu=4,yd=5,js=100,Md=101,bd=102,Sd=103,Ed=104,wd=200,Td=201,Ad=202,Rd=203,iu=204,su=205,Cd=206,Pd=207,Id=208,Ld=209,Dd=210,Nd=211,Ud=212,Fd=213,Od=214,ll=0,cl=1,hl=2,Ar=3,ul=4,fl=5,dl=6,pl=7,$o=0,Bd=1,zd=2,Wn=0,ru=1,ou=2,au=3,Ko=4,lu=5,cu=6,hu=7,uu=300,ls=301,Cs=302,Jo=303,jo=304,rs=1e3,Gi=1001,ml=1002,ln=1003,ql=1004,fu=1005,_n=1006,kd=1007,Xn=1008,qn=1009,du=1010,pu=1011,Wr=1012,Yl=1013,Ni=1014,Bn=1015,Ui=1016,Zl=1017,$l=1018,Qs=1020,mu=35902,gu=35899,xu=1021,_u=1022,ei=1023,Vi=1026,Xi=1027,Kl=1028,Jl=1029,Ps=1030,jl=1031,Ql=1033,Qo=33776,ta=33777,ea=33778,na=33779,tc=35840,ec=35841,nc=35842,ic=35843,sc=36196,rc=37492,oc=37496,ac=37488,lc=37489,ia=37490,cc=37491,hc=37808,uc=37809,fc=37810,dc=37811,pc=37812,mc=37813,gc=37814,xc=37815,_c=37816,vc=37817,yc=37818,Mc=37819,bc=37820,Sc=37821,Ec=36492,wc=36494,Tc=36495,Ac=36283,Rc=36284,sa=36285,Cc=36286,bo=2300,gl=2301,ol=2302,Vh=2303,Wh=2400,Xh=2401,qh=2402,Hd=3200,Xr=0,Gd=1,mi="",nn="srgb",So="srgb-linear",Eo="linear",Ge="srgb",al=7680,vu=7682,yu=514,Vd=519,Wd=512,Xd=513,qd=514,Mu=515,Yd=516,Zd=517,bu=518,Su=519,$d=35044,Eu="300 es",ci=2e3,Rr=2001;t0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(t0.Float16Array=Float16Array);Cf={},Cr=null;Qd={[ll]:ll,[hl]:dl,[ul]:ul,[Ar]:fl,[cl]:cl,[dl]:hl,[pl]:pl,[fl]:Ar},Ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pf=1234567,_o=Math.PI/180,Pr=180/Math.PI;Pc={DEG2RAD:_o,RAD2DEG:Pr,generateUUID:qr,clamp:we,euclideanModulo:Tu,mapLinear:n0,inverseLerp:i0,lerp:vo,damp:s0,pingpong:r0,smoothstep:o0,smootherstep:a0,randInt:l0,randFloat:c0,randFloatSpread:h0,seededRandom:u0,degToRad:f0,radToDeg:d0,isPowerOfTwo:p0,ceilPowerOfTwo:m0,floorPowerOfTwo:ra,setQuaternionFromProperEuler:g0,normalize:ep,denormalize:tp},Ft=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(f!==_||l!==u||c!==d||h!==p){let g=l*u+c*d+h*p+f*_;g<0&&(u=-u,d=-d,p=-p,_=-_,g=-g);let x=1-a;if(g<.9995){let y=Math.acos(g),S=Math.sin(y);x=Math.sin(x*y)/S,a=Math.sin(a*y)/S,l=l*x+u*a,c=c*x+d*a,h=h*x+p*a,f=f*x+_*a}else{l=l*x+u*a,c=c*x+d*a,h=h*x+p*a,f=f*x+_*a;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-a*d,t[e+2]=c*p+h*d+a*u-l*f,t[e+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:de("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(If.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(If.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xh.copy(this).projectOnVector(t),this.sub(xh)}reflect(t){return this.sub(xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xh=new z,If=new qe,be=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],_=s[0],g=s[3],x=s[6],y=s[1],S=s[4],v=s[7],w=s[2],M=s[5],m=s[8];return r[0]=o*_+a*y+l*w,r[3]=o*g+a*S+l*M,r[6]=o*x+a*v+l*m,r[1]=c*_+h*y+f*w,r[4]=c*g+h*S+f*M,r[7]=c*x+h*v+f*m,r[2]=u*_+d*y+p*w,r[5]=u*g+d*S+p*M,r[8]=u*x+d*v+p*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_h.makeScale(t,e)),this}rotate(t){return hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_h.makeRotation(-t)),this}translate(t,e){return hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_h.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_h=new be,Lf=new be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Df=new be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Fe=x0();xl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fr===void 0&&(fr=wo("canvas")),fr.width=t.width,fr.height=t.height;let s=fr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=fr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ss(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ss(e[n]/255)*255):e[n]=ss(e[n]);return{data:e,width:t.width,height:t.height}}else return de("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_0=0,Ir=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=qr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(vh(s[o].image)):r.push(vh(s[o]))}else r=vh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};v0=0,yh=new z,vn=class i extends Ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Gi,s=Gi,r=_n,o=Xn,a=ei,l=qn,c=i.DEFAULT_ANISOTROPY,h=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=qr(),this.name="",this.source=new Ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yh).x}get height(){return this.source.getSize(yh).y}get depth(){return this.source.getSize(yh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){de(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rs:t.x=t.x-Math.floor(t.x);break;case Gi:t.x=t.x<0?0:1;break;case ml:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rs:t.y=t.y-Math.floor(t.y);break;case Gi:t.y=t.y<0?0:1;break;case ml:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=uu;vn.DEFAULT_ANISOTROPY=1;Be=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=we(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],_=l[2],g=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,v=(d+1)/2,w=(x+1)/2,M=(h+u)/4,m=(f+_)/4,E=(p+g)/4;return S>v&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=M/n,r=m/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=M/s,r=E/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=m/r,s=E/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(f-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_l=class extends Ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ir(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends _l{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Vs=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},vl=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Pe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,_,g)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,_,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=u,x[3]=d,x[7]=p,x[11]=_,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/dr.setFromMatrixColumn(t,0).length(),r=1/dr.setFromMatrixColumn(t,1).length(),o=1/dr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,_=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,_=c*f;e[0]=u+_*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,_=c*f;e[0]=u-_*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,_=a*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=_-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-_*f}else if(t.order==="XZY"){let u=o*l,d=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(y0,t,M0)}lookAt(t,e,n){let s=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),xs.crossVectors(n,Kn),xs.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),xs.crossVectors(n,Kn)),xs.normalize(),Pa.crossVectors(Kn,xs),s[0]=xs.x,s[4]=Pa.x,s[8]=Kn.x,s[1]=xs.y,s[5]=Pa.y,s[9]=Kn.y,s[2]=xs.z,s[6]=Pa.z,s[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],_=n[6],g=n[10],x=n[14],y=n[3],S=n[7],v=n[11],w=n[15],M=s[0],m=s[4],E=s[8],P=s[12],R=s[1],F=s[5],k=s[9],A=s[13],L=s[2],C=s[6],I=s[10],N=s[14],V=s[3],W=s[7],Y=s[11],it=s[15];return r[0]=o*M+a*R+l*L+c*V,r[4]=o*m+a*F+l*C+c*W,r[8]=o*E+a*k+l*I+c*Y,r[12]=o*P+a*A+l*N+c*it,r[1]=h*M+f*R+u*L+d*V,r[5]=h*m+f*F+u*C+d*W,r[9]=h*E+f*k+u*I+d*Y,r[13]=h*P+f*A+u*N+d*it,r[2]=p*M+_*R+g*L+x*V,r[6]=p*m+_*F+g*C+x*W,r[10]=p*E+_*k+g*I+x*Y,r[14]=p*P+_*A+g*N+x*it,r[3]=y*M+S*R+v*L+w*V,r[7]=y*m+S*F+v*C+w*W,r[11]=y*E+S*k+v*I+w*Y,r[15]=y*P+S*A+v*N+w*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],_=t[7],g=t[11],x=t[15],y=l*d-c*u,S=a*d-c*f,v=a*u-l*f,w=o*d-c*h,M=o*u-l*h,m=o*f-a*h;return e*(_*y-g*S+x*v)-n*(p*y-g*w+x*M)+s*(p*S-_*w+x*m)-r*(p*v-_*M+g*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],_=t[13],g=t[14],x=t[15],y=e*a-n*o,S=e*l-s*o,v=e*c-r*o,w=n*l-s*a,M=n*c-r*a,m=s*c-r*l,E=h*_-f*p,P=h*g-u*p,R=h*x-d*p,F=f*g-u*_,k=f*x-d*_,A=u*x-d*g,L=y*A-S*k+v*F+w*R-M*P+m*E;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/L;return t[0]=(a*A-l*k+c*F)*C,t[1]=(s*k-n*A-r*F)*C,t[2]=(_*m-g*M+x*w)*C,t[3]=(u*M-f*m-d*w)*C,t[4]=(l*R-o*A-c*P)*C,t[5]=(e*A-s*R+r*P)*C,t[6]=(g*v-p*m-x*S)*C,t[7]=(h*m-u*v+d*S)*C,t[8]=(o*k-a*R+c*E)*C,t[9]=(n*R-e*k-r*E)*C,t[10]=(p*M-_*v+x*y)*C,t[11]=(f*v-h*M-d*y)*C,t[12]=(a*P-o*F-l*E)*C,t[13]=(e*F-n*P+s*E)*C,t[14]=(_*S-p*w-g*y)*C,t[15]=(h*w-f*S+u*y)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,p=r*f,_=o*h,g=o*f,x=a*f,y=l*c,S=l*h,v=l*f,w=n.x,M=n.y,m=n.z;return s[0]=(1-(_+x))*w,s[1]=(d+v)*w,s[2]=(p-S)*w,s[3]=0,s[4]=(d-v)*M,s[5]=(1-(u+x))*M,s[6]=(g+y)*M,s[7]=0,s[8]=(p+S)*m,s[9]=(g-y)*m,s[10]=(1-(u+_))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=dr.set(s[0],s[1],s[2]).length(),a=dr.set(s[4],s[5],s[6]).length(),l=dr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Si.copy(this);let c=1/o,h=1/a,f=1/l;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=h,Si.elements[5]*=h,Si.elements[6]*=h,Si.elements[8]*=f,Si.elements[9]*=f,Si.elements[10]*=f,e.setFromRotationMatrix(Si),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=ci,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===ci)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Rr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ci,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===ci)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Rr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},dr=new z,Si=new Pe,y0=new z(0,0,0),M0=new z(1,1,1),xs=new z,Pa=new z,Kn=new z,Nf=new Pe,Uf=new qe,Ri=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-we(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:de("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Nf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uf.setFromEuler(this),this.setFromQuaternion(Uf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";Lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},b0=0,Ff=new z,pr=new qe,Qi=new Pe,Ia=new z,co=new z,S0=new z,E0=new qe,Of=new z(1,0,0),Bf=new z(0,1,0),zf=new z(0,0,1),kf={type:"added"},w0={type:"removed"},mr={type:"childadded",child:null},Mh={type:"childremoved",child:null},bh=!0,Sh=!0,Fn=class i extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new Ri,n=new qe,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new be}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=bh,this.matrixWorldAutoUpdate=Sh,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.multiply(pr),this}rotateOnWorldAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.premultiply(pr),this}rotateX(t){return this.rotateOnAxis(Of,t)}rotateY(t){return this.rotateOnAxis(Bf,t)}rotateZ(t){return this.rotateOnAxis(zf,t)}translateOnAxis(t,e){return Ff.copy(t).applyQuaternion(this.quaternion),this.position.add(Ff.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Of,t)}translateY(t){return this.translateOnAxis(Bf,t)}translateZ(t){return this.translateOnAxis(zf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ia.copy(t):Ia.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(co,Ia,this.up):Qi.lookAt(Ia,co,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(Qi),this.quaternion.premultiply(pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(_e("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kf),mr.child=t,this.dispatchEvent(mr),mr.child=null):_e("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(w0),Mh.child=t,this.dispatchEvent(Mh),Mh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kf),mr.child=t,this.dispatchEvent(mr),mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,t,S0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,E0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sh=t}};Fn.DEFAULT_UP=new z(0,1,0);pn=class extends Fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},T0={type:"move"},Dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),x=this._getHandJoint(c,_);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(T0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},Bs={h:0,s:0,l:0};ae=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Fe.workingColorSpace){if(t=Tu(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Eh(o,r,t+1/3),this.g=Eh(o,r,t),this.b=Eh(o,r,t-1/3)}return Fe.colorSpaceToWorking(this,s),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&de("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:de("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);de("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let n=np[t.toLowerCase()];return n!==void 0?this.setHex(n,e):de("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=Tr(t.r),this.g=Tr(t.g),this.b=Tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return Fe.workingToColorSpace(In.copy(this),t),Math.round(we(In.r*255,0,255))*65536+Math.round(we(In.g*255,0,255))*256+Math.round(we(In.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Fe.workingColorSpace){Fe.workingToColorSpace(In.copy(this),e);let n=In.r,s=In.g,r=In.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Fe.workingColorSpace){return Fe.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=nn){Fe.workingToColorSpace(In.copy(this),t);let e=In.r,n=In.g,s=In.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(Bs),Ei.s===0&&(Ei.h=Bs.h),Bs.s===0&&(Bs.h=Ei.h);let n=vo(Ei.h,Bs.h,e),s=vo(Ei.s,Bs.s,e),r=vo(Ei.l,Bs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new ae;ae.NAMES=np;To=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ae(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Nr=class extends Fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},wi=new z,ts=new z,wh=new z,es=new z,gr=new z,xr=new z,Hf=new z,Th=new z,Ah=new z,Rh=new z,Ch=new Be,Ph=new Be,Ih=new Be,Ao=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),wi.subVectors(t,e),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){wi.subVectors(s,e),ts.subVectors(n,e),wh.subVectors(t,e);let o=wi.dot(wi),a=wi.dot(ts),l=wi.dot(wh),c=ts.dot(ts),h=ts.dot(wh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,es)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,es.x),l.addScaledVector(o,es.y),l.addScaledVector(a,es.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ch.setScalar(0),Ph.setScalar(0),Ih.setScalar(0),Ch.fromBufferAttribute(t,e),Ph.fromBufferAttribute(t,n),Ih.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ch,r.x),o.addScaledVector(Ph,r.y),o.addScaledVector(Ih,r.z),o}static isFrontFacing(t,e,n,s){return wi.subVectors(n,e),ts.subVectors(t,e),wi.cross(ts).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wi.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),wi.cross(ts).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;gr.subVectors(s,n),xr.subVectors(r,n),Th.subVectors(t,n);let l=gr.dot(Th),c=xr.dot(Th);if(l<=0&&c<=0)return e.copy(n);Ah.subVectors(t,s);let h=gr.dot(Ah),f=xr.dot(Ah);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(gr,o);Rh.subVectors(t,r);let d=gr.dot(Rh),p=xr.dot(Rh);if(p>=0&&d<=p)return e.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(xr,a);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return Hf.subVectors(r,s),a=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(Hf,a);let x=1/(g+_+u);return o=_*x,a=u*x,e.copy(n).addScaledVector(gr,o).addScaledVector(xr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wi=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ti):Ti.fromBufferAttribute(r,o),Ti.applyMatrix4(t.matrixWorld),this.expandByPoint(Ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),La.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),La.copy(n.boundingBox)),La.applyMatrix4(t.matrixWorld),this.union(La)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ti),Ti.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ho),Da.subVectors(this.max,ho),_r.subVectors(t.a,ho),vr.subVectors(t.b,ho),yr.subVectors(t.c,ho),!Lh(A0,_r,vr,yr,Da)))return!1;_s.subVectors(vr,_r),vs.subVectors(yr,vr),zs.subVectors(_r,yr);let e=[0,-_s.z,_s.y,0,-vs.z,vs.y,0,-zs.z,zs.y,_s.z,0,-_s.x,vs.z,0,-vs.x,zs.z,0,-zs.x,-_s.y,_s.x,0,-vs.y,vs.x,0,-zs.y,zs.x,0];return Lh(e,_r,vr,yr,Da)?(Na.crossVectors(_s,vs),e=[Na.x,Na.y,Na.z],Lh(e,_r,vr,yr,Da)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ns),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ns=[new z,new z,new z,new z,new z,new z,new z,new z],Ti=new z,La=new Wi,_r=new z,vr=new z,yr=new z,_s=new z,vs=new z,zs=new z,ho=new z,Da=new z,Na=new z,ks=new z,A0=[1,0,0,0,1,0,0,0,1];gn=new z,Ua=new Ft,R0=0,rn=class extends Ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:R0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$d,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=t!==void 0?Au(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ua.fromBufferAttribute(this,e),Ua.applyMatrix3(t),this.setXY(e,Ua.x,Ua.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix3(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ep(t,this.array)}},Ur=class extends rn{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Fr=class extends rn{constructor(t,e,n){super(new Uint32Array(t),e,n)}},ne=class extends rn{constructor(t,e,n){super(new Float32Array(t),e,n)}},C0=new Wi,uo=new z,Dh=new z,Ci=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):C0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;uo.subVectors(t,this.center);let e=uo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(uo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(uo.copy(t.center).add(Dh)),this.expandByPoint(uo.copy(t.center).sub(Dh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},P0=0,li=new Pe,Nh=new Fn,Mr=new z,Jn=new Wi,fo=new Wi,ki=new z,Fa=new z,Oa=new z,De=class i extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qm(t)?Fr:Ur)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new be().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return li.makeRotationFromQuaternion(t),this.applyMatrix4(li),this}rotateX(t){return li.makeRotationX(t),this.applyMatrix4(li),this}rotateY(t){return li.makeRotationY(t),this.applyMatrix4(li),this}rotateZ(t){return li.makeRotationZ(t),this.applyMatrix4(li),this}translate(t,e,n){return li.makeTranslation(t,e,n),this.applyMatrix4(li),this}scale(t,e,n){return li.makeScale(t,e,n),this.applyMatrix4(li),this}lookAt(t){return Nh.lookAt(t),Nh.updateMatrix(),this.applyMatrix4(Nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&de("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fa.addVectors(this.boundingBox.min,Jn.min),Oa.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(Fa),this.boundingBox.expandByPoint(Oa)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];fo.setFromBufferAttribute(a),this.morphTargetsRelative?(Fa.addVectors(Jn.min,fo.min),Oa.addVectors(Jn.max,fo.max),Jn.expandByPoint(Fa),Jn.expandByPoint(Oa)):(Jn.expandByPoint(fo.min),Jn.expandByPoint(fo.max))}Jn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ki.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ki));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ki.fromBufferAttribute(a,c),l&&(Mr.fromBufferAttribute(t,c),ki.add(Mr)),s=Math.max(s,n.distanceToSquared(ki))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&_e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){_e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new rn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new z,l[P]=new z;let h=new z,f=new z,u=new z,d=new Ft,p=new Ft,_=new Ft,g=new z,x=new z;function y(P,R,F){c[P]=c[R]=c[F]=1,h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,R),u.fromBufferAttribute(n,F),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,R),_.fromBufferAttribute(r,F),f.sub(h),u.sub(h),p.sub(d),_.sub(d);let k=1/(p.x*_.y-_.x*p.y);isFinite(k)&&(g.copy(f).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(k),x.copy(u).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(k),a[P].add(g),a[R].add(g),a[F].add(g),l[P].add(x),l[R].add(x),l[F].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,R=S.length;P<R;++P){let F=S[P],k=F.start,A=F.count;for(let L=k,C=Math.min(t.count,k+A);L<C;L+=3)y(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let v=new z,w=new z,M=new z,m=new z;function E(P){M.fromBufferAttribute(s,P),m.copy(M);let R=a[P];v.copy(R),v.sub(M.multiplyScalar(M.dot(R))).normalize(),v.lengthSq()===0&&(Math.abs(m.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(m,v).normalize()),w.crossVectors(m,R);let k=w.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,k)}for(let P=0,R=n.count;P<R;++P)c[P]&&E(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,f=new z;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ki.fromBufferAttribute(t,e),ki.normalize(),t.setXYZ(e,ki.x,ki.y,ki.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let x=0;x<h;x++)u[p++]=c[d++]}return new rn(u,h,f)}if(this.index===null)return de("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uh=new z,I0=new z,L0=new be,Nn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Uh.subVectors(n,e).cross(I0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Uh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||L0.getNormalMatrix(t),s=this.coplanarPoint(Uh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},D0=0,Pi=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=qr(),this.name="",this.type="Material",this.blending=Vr,this.side=Rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=iu,this.blendDst=su,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=al,this.stencilZFail=al,this.stencilZPass=al,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){de(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ae().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Nn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},is=new z,Fh=new z,Ba=new z,za=new z,Ms=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(is.copy(this.origin).addScaledVector(this.direction,e),is.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fh.copy(t).add(e).multiplyScalar(.5),Ba.copy(e).sub(t).normalize(),za.copy(this.origin).sub(Fh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ba),a=za.dot(this.direction),l=-za.dot(Ba),c=za.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let _=1/h;f*=_,u*=_,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Fh).addScaledVector(Ba,u),d}intersectSphere(t,e){if(t.radius<0)return null;is.subVectors(t.center,this.origin);let n=is.dot(this.direction),s=is.dot(is)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,is)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,p=e.x-o.x,_=e.y-o.y,g=e.z-o.z,x=n.x-o.x,y=n.y-o.y,S=n.z-o.z,v=Math.abs(l),w=Math.abs(c),M=Math.abs(h),m,E,P,R,F,k,A,L,C,I,N,V;if(v>=w&&v>=M?(P=l,k=f,C=p,V=x,l>=0?(m=c,E=h,R=u,F=d,A=_,L=g,I=y,N=S):(m=h,E=c,R=d,F=u,A=g,L=_,I=S,N=y)):w>=M?(P=c,k=u,C=_,V=y,c>=0?(m=h,E=l,R=d,F=f,A=g,L=p,I=S,N=x):(m=l,E=h,R=f,F=d,A=p,L=g,I=x,N=S)):(P=h,k=d,C=g,V=S,h>=0?(m=l,E=c,R=f,F=u,A=p,L=_,I=x,N=y):(m=c,E=l,R=u,F=f,A=_,L=p,I=y,N=x)),P===0)return null;let W=m/P,Y=E/P,it=1/P,Q=R-W*k,at=F-Y*k,G=A-W*C,B=L-Y*C,ot=I-W*V,$=N-Y*V,ht=ot*B-$*G,lt=Q*$-at*ot,Z=G*at-B*Q;if(s){if(ht<0||lt<0||Z<0)return null}else if((ht<0||lt<0||Z<0)&&(ht>0||lt>0||Z>0))return null;let K=ht+lt+Z;if(K===0)return null;let yt=it*(ht*k+lt*C+Z*V);return(K>0?yt<0:yt>0)?null:this.at(yt/K,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tn=class extends Pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=$o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Gf=new Pe,Hs=new Ms,ka=new Ci,Vf=new z,Ha=new z,Ga=new z,Va=new z,Wf=new z,Xf=new z,qf=new z,Wa=new Ft,Xa=new Ft,qa=new Ft,Oh=new Be,Ya=new Be,Yf=new z,Za=new z,fe=class extends Fn{constructor(t=new De,e=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ya.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(Oh.fromBufferAttribute(o[c],e),a?Ya.addScaledVector(Oh,f):Ya.addScaledVector(Oh.sub(n),f))}n.add(Ya)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(r),Hs.copy(t.ray).recast(t.near),!(ka.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(ka,Vf)===null||Hs.origin.distanceToSquared(Vf)>(t.far-t.near)**2))&&(Gf.copy(r).invert(),Hs.copy(t.ray).applyMatrix4(Gf),!(n.boundingBox!==null&&Hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=u.length;p<_;p++){let g=u[p],x=o[g.materialIndex],y=Math.max(g.start,d.start),S=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,w=S;v<w;v+=3){let M=a.getX(v),m=a.getX(v+1),E=a.getX(v+2);s=$a(this,x,t,n,c,h,f,M,m,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=p,x=_;g<x;g+=3){let y=a.getX(g),S=a.getX(g+1),v=a.getX(g+2);s=$a(this,o,t,n,c,h,f,y,S,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=u.length;p<_;p++){let g=u[p],x=o[g.materialIndex],y=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,w=S;v<w;v+=3){let M=v,m=v+1,E=v+2;s=$a(this,x,t,n,c,h,f,M,m,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=p,x=_;g<x;g+=3){let y=g,S=g+1,v=g+2;s=$a(this,o,t,n,c,h,f,y,S,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};Ws=class extends vn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=ln,h=ln,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},os=class extends rn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},br=new Pe,Zf=new Pe,Ka=[],$f=new Wi,U0=new Pe,po=new fe,mo=new Ci,Vn=class extends fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new os(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,U0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,br),$f.copy(t.boundingBox).applyMatrix4(br),this.boundingBox.union($f)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,br),mo.copy(t.boundingSphere).applyMatrix4(br),this.boundingSphere.union(mo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(po.geometry=this.geometry,po.material=this.material,po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mo.copy(this.boundingSphere),mo.applyMatrix4(n),t.ray.intersectsSphere(mo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,br),Zf.multiplyMatrices(n,br),po.matrixWorld=Zf,po.raycast(t,Ka);for(let o=0,a=Ka.length;o<a;o++){let l=Ka[o];l.instanceId=r,l.object=this,e.push(l)}Ka.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ws(new Float32Array(s*this.count),s,this.count,Kl,Bn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gs=new Ci,F0=new Ft(.5,.5),Ja=new z,bs=class{constructor(t=new Nn,e=new Nn,n=new Nn,s=new Nn,r=new Nn,o=new Nn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ci,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],_=r[9],g=r[10],x=r[11],y=r[12],S=r[13],v=r[14],w=r[15];if(s[0].setComponents(c-o,d-h,x-p,w-y).normalize(),s[1].setComponents(c+o,d+h,x+p,w+y).normalize(),s[2].setComponents(c+a,d+f,x+_,w+S).normalize(),s[3].setComponents(c-a,d-f,x-_,w-S).normalize(),n)s[4].setComponents(l,u,g,v).normalize(),s[5].setComponents(c-l,d-u,x-g,w-v).normalize();else if(s[4].setComponents(c-l,d-u,x-g,w-v).normalize(),e===ci)s[5].setComponents(c+l,d+u,x+g,w+v).normalize();else if(e===Rr)s[5].setComponents(l,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(t){Gs.center.set(0,0,0);let e=F0.distanceTo(t.center);return Gs.radius=.7071067811865476+e,Gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ja.x=s.normal.x>0?t.max.x:t.min.x,Ja.y=s.normal.y>0?t.max.y:t.min.y,Ja.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kf=new Pe,yl=class i{constructor(){this.coordinateSystem=ci,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Kf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new bs),n[s].setFromProjectionMatrix(Kf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new bs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},Ss=class extends Pi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ml=new z,bl=new z,Jf=new Pe,go=new Ms,ja=new Ci,Bh=new z,jf=new z,Xs=class extends Fn{constructor(t=new De,e=new Ss){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ml.fromBufferAttribute(e,s-1),bl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ml.distanceTo(bl);t.setAttribute("lineDistance",new ne(n,1))}else de("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(s),ja.radius+=r,t.ray.intersectsSphere(ja)===!1)return;Jf.copy(s).invert(),go.copy(t.ray).applyMatrix4(Jf);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=d,g=p-1;_<g;_+=c){let x=h.getX(_),y=h.getX(_+1),S=Qa(this,t,go,l,x,y,_);S&&e.push(S)}if(this.isLineLoop){let _=h.getX(p-1),g=h.getX(d),x=Qa(this,t,go,l,_,g,p-1);x&&e.push(x)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=d,g=p-1;_<g;_+=c){let x=Qa(this,t,go,l,_,_+1,_);x&&e.push(x)}if(this.isLineLoop){let _=Qa(this,t,go,l,p-1,d,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Qf=new z,td=new z,Ro=class extends Xs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Qf.fromBufferAttribute(e,s),td.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Qf.distanceTo(td);t.setAttribute("lineDistance",new ne(n,1))}else de("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Co=class extends vn{constructor(t=[],e=ls,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ii=class extends vn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},as=class extends vn{constructor(t,e,n=Ni,s,r,o,a=ln,l=ln,c,h=Vi,f=1){if(h!==Vi&&h!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Po=class extends as{constructor(t,e=Ni,n=ls,s,r,o=ln,a=ln,l,c=Vi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Io=class extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ui=class i extends De{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(f,2));function p(_,g,x,y,S,v,w,M,m,E,P){let R=v/m,F=w/E,k=v/2,A=w/2,L=M/2,C=m+1,I=E+1,N=0,V=0,W=new z;for(let Y=0;Y<I;Y++){let it=Y*F-A;for(let Q=0;Q<C;Q++){let at=Q*R-k;W[_]=at*y,W[g]=it*S,W[x]=L,c.push(W.x,W.y,W.z),W[_]=0,W[g]=0,W[x]=M>0?1:-1,h.push(W.x,W.y,W.z),f.push(Q/m),f.push(1-Y/E),N+=1}}for(let Y=0;Y<E;Y++)for(let it=0;it<m;it++){let Q=u+it+C*Y,at=u+it+C*(Y+1),G=u+(it+1)+C*(Y+1),B=u+(it+1)+C*Y;l.push(Q,at,B),l.push(at,G,B),V+=6}a.addGroup(d,V,P),d+=V,u+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},qs=class i extends De{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new z,h=new Ft;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},fi=class i extends De{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,_=[],g=n/2,x=0;y(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(d,2));function y(){let v=new z,w=new z,M=0,m=(e-t)/n;for(let E=0;E<=r;E++){let P=[],R=E/r,F=R*(e-t)+t;for(let k=0;k<=s;k++){let A=k/s,L=A*l+a,C=Math.sin(L),I=Math.cos(L);w.x=F*C,w.y=-R*n+g,w.z=F*I,f.push(w.x,w.y,w.z),v.set(C,m,I).normalize(),u.push(v.x,v.y,v.z),d.push(A,1-R),P.push(p++)}_.push(P)}for(let E=0;E<s;E++)for(let P=0;P<r;P++){let R=_[P][E],F=_[P+1][E],k=_[P+1][E+1],A=_[P][E+1];(t>0||P!==0)&&(h.push(R,F,A),M+=3),(e>0||P!==r-1)&&(h.push(F,k,A),M+=3)}c.addGroup(x,M,0),x+=M}function S(v){let w=p,M=new Ft,m=new z,E=0,P=v===!0?t:e,R=v===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,g*R,0),u.push(0,R,0),d.push(.5,.5),p++;let F=p;for(let k=0;k<=s;k++){let L=k/s*l+a,C=Math.cos(L),I=Math.sin(L);m.x=P*I,m.y=g*R,m.z=P*C,f.push(m.x,m.y,m.z),u.push(0,R,0),M.x=C*.5+.5,M.y=I*.5*R+.5,d.push(M.x,M.y),p++}for(let k=0;k<s;k++){let A=w+k,L=F+k;v===!0?h.push(L,L+1,A):h.push(L+1,L,A),E+=3}c.addGroup(x,E,v===!0?1:2),x+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sl=class i extends De{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let S=new z,v=new z,w=new z;for(let M=0;M<e.length;M+=3)d(e[M+0],S),d(e[M+1],v),d(e[M+2],w),l(S,v,w,y)}function l(y,S,v,w){let M=w+1,m=[];for(let E=0;E<=M;E++){m[E]=[];let P=y.clone().lerp(v,E/M),R=S.clone().lerp(v,E/M),F=M-E;for(let k=0;k<=F;k++)k===0&&E===M?m[E][k]=P:m[E][k]=P.clone().lerp(R,k/F)}for(let E=0;E<M;E++)for(let P=0;P<2*(M-E)-1;P++){let R=Math.floor(P/2);P%2===0?(u(m[E][R+1]),u(m[E+1][R]),u(m[E][R])):(u(m[E][R+1]),u(m[E+1][R+1]),u(m[E+1][R]))}}function c(y){let S=new z;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(y),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function h(){let y=new z;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let v=g(y)/2/Math.PI+.5,w=x(y)/Math.PI+.5;o.push(v,1-w)}p(),f()}function f(){for(let y=0;y<o.length;y+=6){let S=o[y+0],v=o[y+2],w=o[y+4],M=Math.max(S,v,w),m=Math.min(S,v,w);M>.9&&m<.1&&(S<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,S){let v=y*3;S.x=t[v+0],S.y=t[v+1],S.z=t[v+2]}function p(){let y=new z,S=new z,v=new z,w=new z,M=new Ft,m=new Ft,E=new Ft;for(let P=0,R=0;P<r.length;P+=9,R+=6){y.set(r[P+0],r[P+1],r[P+2]),S.set(r[P+3],r[P+4],r[P+5]),v.set(r[P+6],r[P+7],r[P+8]),M.set(o[R+0],o[R+1]),m.set(o[R+2],o[R+3]),E.set(o[R+4],o[R+5]),w.copy(y).add(S).add(v).divideScalar(3);let F=g(w);_(M,R+0,y,F),_(m,R+2,S,F),_(E,R+4,v,F)}}function _(y,S,v,w){w<0&&y.x===1&&(o[S]=y.x-1),v.x===0&&v.z===0&&(o[S]=w/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){de("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Ft:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,s=[],r=[],o=[],a=new z,l=new Pe;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(we(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(we(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Lo=class extends Qn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},El=class extends Lo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};ed=new z,nd=new z,zh=new Ru,kh=new Ru,Hh=new Ru,wl=class extends Qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(nd.subVectors(s[0],s[1]).add(s[0]),c=nd);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ed.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ed),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),zh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,_,g),kh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,_,g),Hh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(zh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),kh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Hh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(zh.calc(l),kh.calc(l),Hh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Tl=class extends Qn{constructor(t=new Ft,e=new Ft,n=new Ft,s=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Mo(t,s.x,r.x,o.x,a.x),Mo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Al=class extends Qn{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Mo(t,s.x,r.x,o.x,a.x),Mo(t,s.y,r.y,o.y,a.y),Mo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Rl=class extends Qn{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Or=class extends Qn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cl=class extends Qn{constructor(t=new Ft,e=new Ft,n=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(yo(t,s.x,r.x,o.x),yo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pl=class extends Qn{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(yo(t,s.x,r.x,o.x),yo(t,s.y,r.y,o.y),yo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Il=class extends Qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(id(a,l.x,c.x,h.x,f.x),id(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ft().fromArray(s))}return this}},sd=Object.freeze({__proto__:null,ArcCurve:El,CatmullRomCurve3:wl,CubicBezierCurve:Tl,CubicBezierCurve3:Al,EllipseCurve:Lo,LineCurve:Rl,LineCurve3:Or,QuadraticBezierCurve:Cl,QuadraticBezierCurve3:Pl,SplineCurve:Il}),Do=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sd[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new sd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}};$h=class{static triangulate(t,e,n=2){return W0(t,e,n)}},Es=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];od(t),ad(n,t);let o=t.length;e.forEach(od);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,ad(n,e[l]);let a=$h.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};Oo=class i extends Sl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},On=class i extends De{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],p=[],_=[],g=[];for(let x=0;x<h;x++){let y=x*u-o;for(let S=0;S<c;S++){let v=S*f-r;p.push(v,-y,0),_.push(0,0,1),g.push(S/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<a;y++){let S=y+c*x,v=y+c*(x+1),w=y+1+c*(x+1),M=y+1+c*x;d.push(S,v,M),d.push(v,w,M)}this.setIndex(d),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Li=class i extends De{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new z,u=new z,d=[],p=[],_=[],g=[];for(let x=0;x<=n;x++){let y=[],S=x/n,v=o+S*a,w=t*Math.cos(v),M=Math.sqrt(t*t-w*w),m=0;x===0&&o===0?m=.5/e:x===n&&l===Math.PI&&(m=-.5/e);for(let E=0;E<=e;E++){let P=E/e,R=s+P*r;f.x=-M*Math.cos(R),f.y=w,f.z=M*Math.sin(R),p.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),g.push(P+m,1-S),y.push(c++)}h.push(y)}for(let x=0;x<n;x++)for(let y=0;y<e;y++){let S=h[x][y+1],v=h[x][y],w=h[x+1][y],M=h[x+1][y+1];(x!==0||o>0)&&d.push(S,v,M),(x!==n-1||l<Math.PI)&&d.push(v,w,M)}this.setIndex(d),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};ap={clone:tr,merge:Ln},lg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,di=class extends Pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lg,this.fragmentShader=cg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=tr(t.uniforms),this.uniformsGroups=ag(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ae().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new be().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ll=class extends di{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zr=class extends Pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xr,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Bo=class extends zr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ft(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return we(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return hi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){hi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},zo=class extends Pi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ae(16777215),this.specular=new ae(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xr,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=$o,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$e=class extends Pi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xr,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=$o,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Zs=class extends Pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Dl=class extends Pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};ws=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Nl=class extends ws{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wh,endingEnd:Wh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xh:r=t,a=2*e-n;break;case qh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xh:o=t,l=2*n-e;break;case qh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,g=_*p,x=-u*g+2*u*_-u*p,y=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*p+1,S=(-1-d)*g+(1.5+d)*_+.5*p,v=d*g-d*_;for(let w=0;w!==a;++w)r[w]=x*o[h+w]+y*o[c+w]+S*o[l+w]+v*o[f+w];return r}},Ul=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Fl=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ol=class extends ws{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),_=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*_+o[l+g]*p;return r}let u=a*2,d=t-1;for(let p=0;p!==a;++p){let _=o[c+p],g=o[l+p],x=d*u+p*2,y=f[x],S=f[x+1],v=t*u+p*2,w=h[v],M=h[v+1],m=ug(n,e,y,w,s);r[p]=lp(m,_,S,M,g)}return r}};ti=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Sr(e,this.TimeBufferType),this.values=Sr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Sr(t.times,Array),values:Sr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),nl(t.settings)&&(n.settings={inTangents:Sr(t.settings.inTangents,Array),outTangents:Sr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ol(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case bo:e=this.InterpolantFactoryMethodDiscrete;break;case gl:e=this.InterpolantFactoryMethodLinear;break;case ol:e=this.InterpolantFactoryMethodSmooth;break;case Vh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return de("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bo;case this.InterpolantFactoryMethodLinear:return gl;case this.InterpolantFactoryMethodSmooth:return ol;case this.InterpolantFactoryMethodBezier:return Vh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;nl(this.settings)&&(cd(this.settings.inTangents,t),cd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;nl(this.settings)&&(hd(this.settings.inTangents,t),hd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(_e("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(_e("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){_e("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){_e("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&e0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){_e("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ol,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let _=e[f+p];if(_!==e[u+p]||_!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,nl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=gl;Ts=class extends ti{constructor(t,e,n){super(t,e,n)}};Ts.prototype.ValueTypeName="bool";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=bo;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;Bl=class extends ti{constructor(t,e,n,s){super(t,e,n,s)}};Bl.prototype.ValueTypeName="color";zl=class extends ti{constructor(t,e,n,s){super(t,e,n,s)}};zl.prototype.ValueTypeName="number";kl=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)qe.slerpFlat(r,0,o,c-a,o,c,l);return r}},ko=class extends ti{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}};ko.prototype.ValueTypeName="quaternion";ko.prototype.InterpolantFactoryMethodSmooth=void 0;As=class extends ti{constructor(t,e,n){super(t,e,n)}};As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=bo;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;Hl=class extends ti{constructor(t,e,n,s){super(t,e,n,s)}};Hl.prototype.ValueTypeName="vector";Gl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cp=new Gl,Vl=class{constructor(t){this.manager=t!==void 0?t:cp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Vl.DEFAULT_MATERIAL_NAME="__DEFAULT";Ho=class extends Fn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Go=class extends Ho{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Gh=new Pe,ud=new z,fd=new z,Wl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ud.setFromMatrixPosition(t.matrixWorld),e.position.copy(ud),fd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Gh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Gh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Rr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Gh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},il=new z,sl=new qe,Hi=new z,Vo=class extends Fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(il,sl,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,sl,Hi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(il,sl,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,sl,Hi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ys=new z,dd=new Ft,pd=new Ft,Un=class extends Vo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Pr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_o*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pr*2*Math.atan(Math.tan(_o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ys.x,ys.y).multiplyScalar(-t/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ys.x,ys.y).multiplyScalar(-t/ys.z)}getViewSize(t,e){return this.getViewBounds(t,dd,pd),e.subVectors(pd,dd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_o*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Wo=class extends Vo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Kh=class extends Wl{constructor(){super(new Wo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xo=class extends Ho{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.target=new Fn,this.shadow=new Kh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},qo=class extends De{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Er=-90,wr=1,kr=class extends Fn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Un(Er,wr,t,e);s.layers=this.layers,this.add(s);let r=new Un(Er,wr,t,e);r.layers=this.layers,this.add(r);let o=new Un(Er,wr,t,e);o.layers=this.layers,this.add(o);let a=new Un(Er,wr,t,e);a.layers=this.layers,this.add(a);let l=new Un(Er,wr,t,e);l.layers=this.layers,this.add(l);let c=new Un(Er,wr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Xl=class extends Un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Pu="\\[\\]\\.:\\/",fg=new RegExp("["+Pu+"]","g"),Iu="[^"+Pu+"]",dg="[^"+Pu.replace("\\.","")+"]",pg=/((?:WC+[\/:])*)/.source.replace("WC",Iu),mg=/(WCOD+)?/.source.replace("WCOD",dg),gg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Iu),xg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Iu),_g=new RegExp("^"+pg+mg+gg+xg+"$"),vg=["material","materials","bones","map"],rl=["__proto__","constructor","prototype"],Jh=class{constructor(t,e,n){let s=n||en.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},en=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fg,"")}static parseTrackName(t){let e=_g.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);vg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){de("PropertyBinding: No target node found for track: "+this.path+".");return}if(rl.includes(n)||rl.includes(e.objectIndex)||rl.includes(s)||rl.includes(r)){_e("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){_e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){_e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){_e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){_e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){_e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){_e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){_e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;_e("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){_e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){_e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){_e("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=Jh;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];BM=new Float32Array(1),md=new Pe,$s=class{constructor(t,e,n=0,s=1/0){this.ray=new Ms(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):_e("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return md.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(md),this}intersectObject(t,e=!0,n=[]){return jh(t,this,n,e),n.sort(gd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)jh(t[s],this,n,e);return n.sort(gd),n}};Hr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=we(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(we(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Qh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}},Yo=class extends Ai{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?de("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Ip(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ag(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let _=u[d],g=u[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,_=u.length;p<_;p++){let g=u[p];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}function Nc(i,t,e){return new la(i,{minFilter:Xn,generateMipmaps:t,type:Ui,colorSpace:So,depthBuffer:e})}function $r(i,t,e){return new di({name:i,uniforms:t,vertexShader:Te.cube_vert,fragmentShader:e,side:yn,blending:Js,depthTest:!1,depthWrite:!1})}function hp(i){return $r(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function up(i){return $r(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function cv(){return $r("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function uv(i,t,e,n,s,r){let o=new ae(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function _(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let m=M.mapping;(m===ls||m===Cs||m===Jo||m===jo)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(w):M=t.get(M)}return M}function g(w){let M=w.background,m=d.get(w);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},d.set(w,m));let E=w.backgroundBlurriness;if(m.texture!==M||m.version!==M.pmremVersion||m.blurriness!==E){let P=M.image;if(!(P&&(M.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new Fu(i)),m.renderTarget=p.fromTexture(M,E,m.renderTarget),m.texture!==M&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),M.addEventListener("dispose",m.onTextureDispose),m.texture=M),m.version=M.pmremVersion,m.blurriness=E}return m.renderTarget.texture}function x(w){let M=!1,m=_(w);m===null?S(o,a):m&&m.isColor&&(S(m,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,M){let m=_(M);m&&m.isCubeTexture?(c===void 0&&(c=new fe(new ui(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:tr(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hv.makeRotationFromEuler(M.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lp),c.material.toneMapped=Fe.getTransfer(m.colorSpace)!==Ge,(h!==m||f!==m.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,f=m.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new fe(new On(2,2),new di({name:"BackgroundMaterial",uniforms:tr(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Fe.getTransfer(m.colorSpace)!==Ge,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||f!==m.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,f=m.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function S(w,M){w.getRGB(Ic,Cu(i)),e.buffers.color.setClear(Ic.r,Ic.g,Ic.b,M,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,M=1){o.set(w),a=M,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,S(o,a)},render:x,addToRenderList:y,dispose:v}}function fv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(F,k,A,L,C){let I=!1,N=f(F,L,A,k);r!==N&&(r=N,c(r.object)),I=d(F,L,A,C),I&&p(F,L,A,C),C!==null&&t.update(C,i.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,v(F,k,A,L),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function f(F,k,A,L){let C=L.wireframe===!0,I=n[k.id];I===void 0&&(I={},n[k.id]=I);let N=F.isInstancedMesh===!0?F.id:0,V=I[N];V===void 0&&(V={},I[N]=V);let W=V[A.id];W===void 0&&(W={},V[A.id]=W);let Y=W[C];return Y===void 0&&(Y=u(l()),W[C]=Y),Y}function u(F){let k=[],A=[],L=[];for(let C=0;C<e;C++)k[C]=0,A[C]=0,L[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:A,attributeDivisors:L,object:F,attributes:{},index:null}}function d(F,k,A,L){let C=r.attributes,I=k.attributes,N=0,V=A.getAttributes();for(let W in V)if(V[W].location>=0){let it=C[W],Q=I[W];if(Q===void 0&&(W==="instanceMatrix"&&F.instanceMatrix&&(Q=F.instanceMatrix),W==="instanceColor"&&F.instanceColor&&(Q=F.instanceColor)),it===void 0||it.attribute!==Q||Q&&it.data!==Q.data)return!0;N++}return r.attributesNum!==N||r.index!==L}function p(F,k,A,L){let C={},I=k.attributes,N=0,V=A.getAttributes();for(let W in V)if(V[W].location>=0){let it=I[W];it===void 0&&(W==="instanceMatrix"&&F.instanceMatrix&&(it=F.instanceMatrix),W==="instanceColor"&&F.instanceColor&&(it=F.instanceColor));let Q={};Q.attribute=it,it&&it.data&&(Q.data=it.data),C[W]=Q,N++}r.attributes=C,r.attributesNum=N,r.index=L}function _(){let F=r.newAttributes;for(let k=0,A=F.length;k<A;k++)F[k]=0}function g(F){x(F,0)}function x(F,k){let A=r.newAttributes,L=r.enabledAttributes,C=r.attributeDivisors;A[F]=1,L[F]===0&&(i.enableVertexAttribArray(F),L[F]=1),C[F]!==k&&(i.vertexAttribDivisor(F,k),C[F]=k)}function y(){let F=r.newAttributes,k=r.enabledAttributes;for(let A=0,L=k.length;A<L;A++)k[A]!==F[A]&&(i.disableVertexAttribArray(A),k[A]=0)}function S(F,k,A,L,C,I,N){N===!0?i.vertexAttribIPointer(F,k,A,C,I):i.vertexAttribPointer(F,k,A,L,C,I)}function v(F,k,A,L){_();let C=L.attributes,I=A.getAttributes(),N=k.defaultAttributeValues;for(let V in I){let W=I[V];if(W.location>=0){let Y=C[V];if(Y===void 0&&(V==="instanceMatrix"&&F.instanceMatrix&&(Y=F.instanceMatrix),V==="instanceColor"&&F.instanceColor&&(Y=F.instanceColor)),Y!==void 0){let it=Y.normalized,Q=Y.itemSize,at=t.get(Y);if(at===void 0)continue;let G=at.buffer,B=at.type,ot=at.bytesPerElement,$=B===i.INT||B===i.UNSIGNED_INT||Y.gpuType===Yl;if(Y.isInterleavedBufferAttribute){let ht=Y.data,lt=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,Z=Y.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let K=0;K<W.locationSize;K++)x(W.location+K,ht.meshPerAttribute);F.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let K=0;K<W.locationSize;K++)g(W.location+K);i.bindBuffer(i.ARRAY_BUFFER,G);for(let K=0;K<W.locationSize;K++)S(W.location+K,Q/W.locationSize,B,it,lt*ot,(Z+Q/W.locationSize*K)*ot,$)}else{if(Y.isInstancedBufferAttribute){for(let ht=0;ht<W.locationSize;ht++)x(W.location+ht,Y.meshPerAttribute);F.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ht=0;ht<W.locationSize;ht++)g(W.location+ht);i.bindBuffer(i.ARRAY_BUFFER,G);for(let ht=0;ht<W.locationSize;ht++)S(W.location+ht,Q/W.locationSize,B,it,Q*ot,Q/W.locationSize*ht*ot,$)}}else if(N!==void 0){let it=N[V];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(W.location,it);break;case 3:i.vertexAttrib3fv(W.location,it);break;case 4:i.vertexAttrib4fv(W.location,it);break;default:i.vertexAttrib1fv(W.location,it)}}}}y()}function w(){P();for(let F in n){let k=n[F];for(let A in k){let L=k[A];for(let C in L){let I=L[C];for(let N in I)h(I[N].object),delete I[N];delete L[C]}}delete n[F]}}function M(F){if(n[F.id]===void 0)return;let k=n[F.id];for(let A in k){let L=k[A];for(let C in L){let I=L[C];for(let N in I)h(I[N].object),delete I[N];delete L[C]}}delete n[F.id]}function m(F){for(let k in n){let A=n[k];for(let L in A){let C=A[L];if(C[F.id]===void 0)continue;let I=C[F.id];for(let N in I)h(I[N].object),delete I[N];delete C[F.id]}}}function E(F){for(let k in n){let A=n[k],L=F.isInstancedMesh===!0?F.id:0,C=A[L];if(C!==void 0){for(let I in C){let N=C[I];for(let V in N)h(N[V].object),delete N[V];delete C[I]}delete A[L],Object.keys(A).length===0&&delete n[k]}}}function P(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:E,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function dv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function pv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==ei&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let E=m===Ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==qn&&m!==Bn&&!E&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(de("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&de("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&de("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:v,maxSamples:w,samples:M}}function mv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Nn,a=new be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,x=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,S=y*4,v=x.clippingState||null;l.value=v,v=h(p,u,S,d);for(let w=0;w!==S;++w)v[w]=e[w];x.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let x=d+_*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<x)&&(g=new Float32Array(x));for(let S=0,v=d;S!==_;++S,v+=4)o.copy(f[S]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function Mv(){return $r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dp}u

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
	`)}function bv(){return $r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Np}},`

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
	`)}function Sv(){return $r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xv}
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
	`)}function Ev(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Jo||d===jo)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new la(p.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Jo||d===jo,_=d===ls||d===Cs;if(p||_){let g=e.get(u),x=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new Zr(i)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return p&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Zr(i)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,d){return d===Jo?u.mapping=ls:d===jo&&(u.mapping=Cs),u}function l(u){let d=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function wv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&hi("WebGLRenderer: "+n+" extension not supported."),s}}}function Tv(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function f(p){let _=p.index,g=p.attributes.position,x=0;if(g===void 0)return;let y=_!==null?_.count:g.count-1,S=g.count>=65535?Fr:Ur,v=new S(Math.ceil(y/3)*6,1),w=v.array;if(_!==null){let m=_.array;x=_.version;for(let E=0,P=0;E<y;E+=3){let R=m[E+0],F=m[E+1],k=m[E+2];w[P++]=R,w[P++]=F,w[P++]=F,w[P++]=k,w[P++]=k,w[P++]=R}}else{x=g.version;for(let m=0,E=0;m<y;m+=3){let P=m+0,R=m+1,F=m+2;w[E++]=P,w[E++]=R,w[E++]=R,w[E++]=F,w[E++]=F,w[E++]=P}}v.version=x;let M=r.get(p);M&&t.remove(M),r.set(p,v)}function u(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Av(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let _=0;for(let g=0;g<d;g++)_+=u[g];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Rv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:_e("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Cv(i,t,e){let n=new WeakMap,s=new Be;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let P=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),_===!0&&(S=3);let v=a.attributes.position.count*S,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*w*4*f),m=new Vs(M,v,w,f);m.type=Bn,m.needsUpdate=!0;let E=S*4;for(let R=0;R<f;R++){let F=g[R],k=x[R],A=y[R],L=v*w*4*R;for(let C=0;C<F.count;C++){let I=C*E;d===!0&&(s.fromBufferAttribute(F,C),M[L+I+0]=s.x,M[L+I+1]=s.y,M[L+I+2]=s.z,M[L+I+3]=0),p===!0&&(s.fromBufferAttribute(k,C),M[L+I+4]=s.x,M[L+I+5]=s.y,M[L+I+6]=s.z,M[L+I+7]=0),_===!0&&(s.fromBufferAttribute(A,C),M[L+I+8]=s.x,M[L+I+9]=s.y,M[L+I+10]=s.z,M[L+I+11]=A.itemSize===4?s.w:1)}}u={count:f,texture:m,size:new Ft(v,w)},n.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Pv(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}function Lv(i,t,e,n,s,r){let o=new jn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new De;h.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ne([0,2,0,0,2,0],2));let f=new Ll({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new fe(h,f),d=new Wo(-1,1,1,-1,0,1),p=null,_=null,g=!1,x,y=null,S=[],v=!1,w=performance.now();this.setSize=function(M,m){o.setSize(M,m),a!==null&&a.setSize(M,m),l!==null&&l.setSize(M,m);for(let E=0;E<S.length;E++){let P=S[E];P.setSize&&P.setSize(M,m)}},this.setEffects=function(M){S=M,v=S.length>0&&S[0].isRenderPass===!0;let m=o.width,E=o.height;S.length>0&&a===null&&(a=new jn(m,E,{type:Ui,depthBuffer:!1,stencilBuffer:!1}),l=new jn(m,E,{type:Ui,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&S.some(R=>R.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new as(m,E),r===!0&&(c.format=Xi,c.type=Qs)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let R=0;R<S.length;R++){let F=S[R];F.setSize&&F.setSize(m,E),P&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(M,m){if(g||M.toneMapping===Wn&&S.length===0)return!1;if(y=m,m!==null){let E=m.width,P=m.height;(o.width!==E||o.height!==P)&&this.setSize(E,P)}return v===!1&&M.setRenderTarget(o),x=M.toneMapping,M.toneMapping=Wn,!0},this.hasRenderPass=function(){return v},this.end=function(M){M.toneMapping=x,g=!0;let m=performance.now(),E=(m-w)/1e3;w=m;let P=o,R=a;for(let F=0;F<S.length;F++){let k=S[F];k.enabled!==!1&&(k.render(M,R,P,E),k.needsSwap!==!1&&(P=R,R=R===a?l:a))}if(p!==M.outputColorSpace||_!==M.toneMapping){p=M.outputColorSpace,_=M.toneMapping,f.defines={},Fe.getTransfer(p)===Ge&&(f.defines.SRGB_TRANSFER="");let F=Iv[_];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(y),M.render(u,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}function Kr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=pp[s];if(r===void 0&&(r=new Float32Array(s),pp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Mn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function bn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Fc(i,t){let e=mp[t];e===void 0&&(e=new Int32Array(t),mp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Dv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2fv(this.addr,t),bn(e,t)}}function Uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Mn(e,t))return;i.uniform3fv(this.addr,t),bn(e,t)}}function Fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4fv(this.addr,t),bn(e,t)}}function Ov(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),bn(e,t)}else{if(Mn(e,n))return;_p.set(n),i.uniformMatrix2fv(this.addr,!1,_p),bn(e,n)}}function Bv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),bn(e,t)}else{if(Mn(e,n))return;xp.set(n),i.uniformMatrix3fv(this.addr,!1,xp),bn(e,n)}}function zv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),bn(e,t)}else{if(Mn(e,n))return;gp.set(n),i.uniformMatrix4fv(this.addr,!1,gp),bn(e,n)}}function kv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2iv(this.addr,t),bn(e,t)}}function Gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;i.uniform3iv(this.addr,t),bn(e,t)}}function Vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4iv(this.addr,t),bn(e,t)}}function Wv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Xv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2uiv(this.addr,t),bn(e,t)}}function qv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;i.uniform3uiv(this.addr,t),bn(e,t)}}function Yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4uiv(this.addr,t),bn(e,t)}}function Oc(i){return i.version===0&&(i.compareFunction=Su,i.needsUpdate=!0),i}function Zv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Oc(Fp):r=Up,e.setTexture2D(t||r,s)}function $v(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zp,s)}function Kv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Oc(Op):r=kp,e.setTextureCube(t||r,s)}function Jv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Bp,s)}function jv(i){switch(i){case 5126:return Dv;case 35664:return Nv;case 35665:return Uv;case 35666:return Fv;case 35674:return Ov;case 35675:return Bv;case 35676:return zv;case 5124:case 35670:return kv;case 35667:case 35671:return Hv;case 35668:case 35672:return Gv;case 35669:case 35673:return Vv;case 5125:return Wv;case 36294:return Xv;case 36295:return qv;case 36296:return Yv;case 35678:case 36198:case 36298:case 36306:case 35682:return Zv;case 35679:case 36299:case 36307:return $v;case 35680:case 36300:case 36308:case 36293:return Kv;case 36289:case 36303:case 36311:case 36292:return Jv}}function Qv(i,t){i.uniform1fv(this.addr,t)}function ty(i,t){let e=Kr(t,this.size,2);i.uniform2fv(this.addr,e)}function ey(i,t){let e=Kr(t,this.size,3);i.uniform3fv(this.addr,e)}function ny(i,t){let e=Kr(t,this.size,4);i.uniform4fv(this.addr,e)}function iy(i,t){let e=Kr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function sy(i,t){let e=Kr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ry(i,t){let e=Kr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function oy(i,t){i.uniform1iv(this.addr,t)}function ay(i,t){i.uniform2iv(this.addr,t)}function ly(i,t){i.uniform3iv(this.addr,t)}function cy(i,t){i.uniform4iv(this.addr,t)}function hy(i,t){i.uniform1uiv(this.addr,t)}function uy(i,t){i.uniform2uiv(this.addr,t)}function fy(i,t){i.uniform3uiv(this.addr,t)}function dy(i,t){i.uniform4uiv(this.addr,t)}function py(i,t,e){let n=this.cache,s=t.length,r=Fc(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Oc(Fp):o=Up;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function my(i,t,e){let n=this.cache,s=t.length,r=Fc(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||zp,r[o])}function gy(i,t,e){let n=this.cache,s=t.length,r=Fc(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Oc(Op):o=kp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function xy(i,t,e){let n=this.cache,s=t.length,r=Fc(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Bp,r[o])}function _y(i){switch(i){case 5126:return Qv;case 35664:return ty;case 35665:return ey;case 35666:return ny;case 35674:return iy;case 35675:return sy;case 35676:return ry;case 5124:case 35670:return oy;case 35667:case 35671:return ay;case 35668:case 35672:return ly;case 35669:case 35673:return cy;case 5125:return hy;case 36294:return uy;case 36295:return fy;case 36296:return dy;case 35678:case 36198:case 36298:case 36306:case 35682:return py;case 35679:case 36299:case 36307:return my;case 35680:case 36300:case 36308:case 36293:return gy;case 36289:case 36303:case 36311:case 36292:return xy}}function vp(i,t){i.seq.push(t),i.map[t.id]=t}function vy(i,t,e){let n=i.name,s=n.length;for(Nu.lastIndex=0;;){let r=Nu.exec(n),o=Nu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){vp(e,c===void 0?new Ou(a,i,t):new Bu(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new zu(a),vp(e,f)),e=f}}}function yp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function by(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Sy(i){Fe._getMatrix(Mp,Fe.workingColorSpace,i);let t=`mat3( ${Mp.elements.map(e=>e.toFixed(4))} )`;switch(Fe.getTransfer(i)){case Eo:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return de("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function bp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+by(i.getShaderSource(t),a)}else return r}function Ey(i,t){let e=Sy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function Ty(i,t){let e=wy[t];return e===void 0?(de("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Ay(){Fe.getLuminanceCoefficients(Lc);let i=Lc.x.toFixed(4),t=Lc.y.toFixed(4),e=Lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ry(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function Cy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Py(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function aa(i){return i!==""}function Sp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ep(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function ku(i){return i.replace(Iy,Ly)}function Ly(i,t){let e=Te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ku(e)}function wp(i){return i.replace(Dy,Ny)}function Ny(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tp(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Fy(i){return Uy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function By(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Oy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function ky(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":zy[i.combine]||"ENVMAP_BLENDING_NONE"}function Hy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Fy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=By(e),f=ky(e),u=Ry(e),d=Cy(r),p=s.createProgram(),_,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(aa).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(aa).join(`
`),g.length>0&&(g+=`
`)):(_=[Tp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),g=[Tp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wn?"#define TONE_MAPPING":"",e.toneMapping!==Wn?Te.tonemapping_pars_fragment:"",e.toneMapping!==Wn?Ty("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Te.colorspace_pars_fragment,Ey("linearToOutputTexel",e.outputColorSpace),Ay(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(aa).join(`
`)),o=ku(o),o=Sp(o,e),o=Ep(o,e),a=ku(a),a=Sp(a,e),a=Ep(a,e),o=wp(o),a=wp(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===Eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=x+_+o,S=x+g+a,v=yp(s,s.VERTEX_SHADER,y),w=yp(s,s.FRAGMENT_SHADER,S);s.attachShader(p,v),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(R){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(p)||"",k=s.getShaderInfoLog(v)||"",A=s.getShaderInfoLog(w)||"",L=F.trim(),C=k.trim(),I=A.trim(),N=!0,V=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,w);else{let W=bp(s,v,"vertex"),Y=bp(s,w,"fragment");_e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+W+`
`+Y)}else L!==""?de("WebGLProgram: Program Info Log:",L):(C===""||I==="")&&(V=!1);V&&(R.diagnostics={runnable:N,programLog:L,vertexShader:{log:C,prefix:_},fragmentShader:{log:I,prefix:g}})}s.deleteShader(v),s.deleteShader(w),m=new Yr(s,p),E=Py(s,p)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let E;this.getAttributes=function(){return E===void 0&&M(this),E};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,yy)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=My++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=w,this}function Vy(i){return i===Ps||i===ia||i===sa}function Wy(i,t,e,n,s,r){let o=new Lr,a=new Hu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return l.add(m),m===0?"uv":`uv${m}`}function p(m,E,P,R,F,k){let A=R.fog,L=F.geometry,C=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,I=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,N=t.get(m.envMap||C,I),V=u[m.type],W=n.precision;m.precision!==null&&(W=n.getMaxPrecision(m.precision),W!==m.precision&&de("WebGLProgram.getParameters:",m.precision,"not supported, using",W,"instead."));let Y=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,it=Y!==void 0?Y.length:0,Q=0;L.morphAttributes.position!==void 0&&(Q=1),L.morphAttributes.normal!==void 0&&(Q=2),L.morphAttributes.color!==void 0&&(Q=3);let at,G,B,ot;if(V){let Gt=Yi[V];at=Gt.vertexShader,G=Gt.fragmentShader}else{at=m.vertexShader,G=m.fragmentShader;let Gt=a.getVertexShaderStage(m),Se=a.getFragmentShaderStage(m);a.update(m,Gt,Se),B=Gt.id,ot=Se.id}let $=i.getRenderTarget(),ht=i.state.buffers.depth.getReversed(),lt=F.isInstancedMesh===!0,Z=F.isBatchedMesh===!0,K=!!m.map,yt=!!m.matcap,Nt=!!N,Ut=Nt&&N.isPMREMTexture===!0,Ot=!!m.aoMap,jt=!!m.lightMap,pe=!!m.bumpMap&&m.wireframe===!1,Xt=!!m.normalMap,le=!!m.displacementMap,re=!!m.emissiveMap,Ne=!!m.metalnessMap,Ie=!!m.roughnessMap,he=m.anisotropy>0,X=m.clearcoat>0,xe=m.diffuseRoughness>0,At=m.dispersion>0,Qt=m.retroreflectivity>0,wt=m.iridescence>0,Ce=m.sheen>0,Et=m.transmission>0,oe=he&&!!m.anisotropyMap,D=X&&!!m.clearcoatMap,b=X&&!!m.clearcoatNormalMap,st=X&&!!m.clearcoatRoughnessMap,vt=xe&&!!m.diffuseRoughnessMap,dt=wt&&!!m.iridescenceMap,Tt=wt&&!!m.iridescenceThicknessMap,Bt=Ce&&!!m.sheenColorMap,gt=Ce&&!!m.sheenRoughnessMap,_t=!!m.specularMap,Ct=!!m.specularColorMap,qt=!!m.specularIntensityMap,H=Et&&!!m.transmissionMap,mt=Et&&!!m.thicknessMap,bt=!!m.gradientMap,Rt=!!m.alphaMap,zt=m.alphaTest>0,kt=!!m.alphaHash,me=!!m.extensions,St=Wn;m.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(St=i.toneMapping);let ge=Ut?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Kt={shaderID:V,shaderType:m.type,shaderName:m.name,vertexShader:at,fragmentShader:G,defines:m.defines,customVertexShaderID:B,customFragmentShaderID:ot,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:W,batching:Z,batchingColor:Z&&F._colorsTexture!==null,instancing:lt,instancingColor:lt&&F.instanceColor!==null,instancingMorph:lt&&F.morphTexture!==null,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Fe.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:K,matcap:yt,envMap:Nt,envMapMode:Nt&&N.mapping,envMapPMREM:Ut,envMapMaxLod:Ut?ge.length-1:null,envMapSize:Ut?ge[0].width:null,aoMap:Ot,lightMap:jt,bumpMap:pe,normalMap:Xt,displacementMap:le,emissiveMap:re,normalMapObjectSpace:Xt&&m.normalMapType===Gd,normalMapTangentSpace:Xt&&m.normalMapType===Xr,packedNormalMap:Xt&&m.normalMapType===Xr&&Vy(m.normalMap.format),metalnessMap:Ne,roughnessMap:Ie,anisotropy:he,anisotropyMap:oe,clearcoat:X,clearcoatMap:D,clearcoatNormalMap:b,clearcoatRoughnessMap:st,diffuseRoughness:xe,diffuseRoughnessMap:vt,dispersion:At,retroreflection:Qt,iridescence:wt,iridescenceMap:dt,iridescenceThicknessMap:Tt,sheen:Ce,sheenColorMap:Bt,sheenRoughnessMap:gt,specularMap:_t,specularColorMap:Ct,specularIntensityMap:qt,transmission:Et,transmissionMap:H,thicknessMap:mt,gradientMap:bt,opaque:m.transparent===!1&&m.blending===Vr&&m.alphaToCoverage===!1,alphaMap:Rt,alphaTest:zt,alphaHash:kt,combine:m.combine,mapUv:K&&d(m.map.channel),aoMapUv:Ot&&d(m.aoMap.channel),lightMapUv:jt&&d(m.lightMap.channel),bumpMapUv:pe&&d(m.bumpMap.channel),normalMapUv:Xt&&d(m.normalMap.channel),displacementMapUv:le&&d(m.displacementMap.channel),emissiveMapUv:re&&d(m.emissiveMap.channel),metalnessMapUv:Ne&&d(m.metalnessMap.channel),roughnessMapUv:Ie&&d(m.roughnessMap.channel),anisotropyMapUv:oe&&d(m.anisotropyMap.channel),clearcoatMapUv:D&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:gt&&d(m.sheenRoughnessMap.channel),specularMapUv:_t&&d(m.specularMap.channel),specularColorMapUv:Ct&&d(m.specularColorMap.channel),specularIntensityMapUv:qt&&d(m.specularIntensityMap.channel),transmissionMapUv:H&&d(m.transmissionMap.channel),thicknessMapUv:mt&&d(m.thicknessMap.channel),alphaMapUv:Rt&&d(m.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Xt||he),vertexNormals:!!L.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!L.attributes.uv&&(K||Rt),fog:!!A,useFog:m.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||L.attributes.normal===void 0&&Xt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ht,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:Q,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Gt=>Gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:St,decodeVideoTexture:K&&m.map.isVideoTexture===!0&&Fe.getTransfer(m.map.colorSpace)===Ge,decodeVideoTextureEmissive:re&&m.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(m.emissiveMap.colorSpace)===Ge,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ke,flipSided:m.side===yn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:me&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&m.extensions.multiDraw===!0||Z)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function _(m){let E=[];if(m.shaderID?E.push(m.shaderID):(E.push(m.customVertexShaderID),E.push(m.customFragmentShaderID)),m.defines!==void 0)for(let P in m.defines)E.push(P),E.push(m.defines[P]);return m.isRawShaderMaterial===!1&&(g(E,m),x(E,m)),E.push(m.customProgramCacheKey),E.join()}function g(m,E){m.push(E.precision),m.push(E.outputColorSpace),m.push(E.envMapMode),m.push(E.envMapPMREM),m.push(E.envMapMaxLod),m.push(E.envMapSize),m.push(E.mapUv),m.push(E.alphaMapUv),m.push(E.lightMapUv),m.push(E.aoMapUv),m.push(E.bumpMapUv),m.push(E.normalMapUv),m.push(E.displacementMapUv),m.push(E.emissiveMapUv),m.push(E.metalnessMapUv),m.push(E.roughnessMapUv),m.push(E.anisotropyMapUv),m.push(E.clearcoatMapUv),m.push(E.clearcoatNormalMapUv),m.push(E.clearcoatRoughnessMapUv),m.push(E.diffuseRoughnessMapUv),m.push(E.iridescenceMapUv),m.push(E.iridescenceThicknessMapUv),m.push(E.sheenColorMapUv),m.push(E.sheenRoughnessMapUv),m.push(E.specularMapUv),m.push(E.specularColorMapUv),m.push(E.specularIntensityMapUv),m.push(E.transmissionMapUv),m.push(E.thicknessMapUv),m.push(E.combine),m.push(E.fogExp2),m.push(E.sizeAttenuation),m.push(E.morphTargetsCount),m.push(E.numSunLights),m.push(E.numDirLights),m.push(E.numPointLights),m.push(E.numSpotLights),m.push(E.numSpotLightMaps),m.push(E.numHemiLights),m.push(E.numRectAreaLights),m.push(E.numSunLightShadows),m.push(E.numDirLightShadows),m.push(E.numPointLightShadows),m.push(E.numSpotLightShadows),m.push(E.numSpotLightShadowsWithMaps),m.push(E.numLightProbeGrids),m.push(E.shadowMapType),m.push(E.toneMapping),m.push(E.numClippingPlanes),m.push(E.numClipIntersection),m.push(E.depthPacking)}function x(m,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function y(m){let E=u[m.type],P;if(E){let R=Yi[E];P=ap.clone(R.uniforms)}else P=m.uniforms;return P}function S(m,E){let P=h.get(E);return P!==void 0?++P.usedTimes:(P=new Hy(i,E,m,s),c.push(P),h.set(E,P)),P}function v(m){if(--m.usedTimes===0){let E=c.indexOf(m);c[E]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function w(m){a.remove(m)}function M(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:S,releaseProgram:v,releaseShaderCache:w,programs:c,dispose:M}}function Xy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function qy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ap(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Rp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,p,_,g,x){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:d,material:p,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:x},i[t]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=p,y.materialVariant=o(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=g,y.group=x),t++,y}function l(u,d,p,_,g,x,y){y.reversedDepth===!0&&(g=-g);let S=a(u,d,p,_,g,x);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function c(u,d,p,_,g,x){let y=a(u,d,p,_,g,x);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,d){e.length>1&&e.sort(u||qy),n.length>1&&n.sort(d||Ap),s.length>1&&s.sort(d||Ap)}function f(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Yy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Rp,i.set(n,[o])):s>=r.length?(o=new Rp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Zy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new ae};break;case"SpotLight":e={position:new z,direction:new z,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function $y(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function Jy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function jy(i){let t=new Zy,e=$y(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new Pe,o=new Pe;function a(c){let h=0,f=0,u=0,d=0,p=0,_=0,g=0,x=0,y=0,S=0,v=0,w=0,M=0,m=0,E=0,P=0;c.sort(Jy);for(let F=0,k=c.length;F<k;F++){let A=c[F],L=A.color,C=A.intensity,I=A.distance,N=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Ps?N=A.shadow.map.texture:N=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=L.r*C,f+=L.g*C,u+=L.b*C;else if(A.isSunLight){let V=t.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let W=A.shadow,Y=e.get(A);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=Y,n.sunShadowMap[p]=N;let it=W.getViewportCount();for(let Q=0;Q<it;Q++)n.sunShadowMatrix[_+Q]=W.getMatrix(Q),n.sunShadowCascade[_+Q]=W._cascadeData[Q];_+=it,p++}n.sun[d]=V,d++}else if(A.isDirectionalLight){let V=t.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let W=A.shadow,Y=e.get(A);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,n.directionalShadow[g]=Y,n.directionalShadowMap[g]=N,n.directionalShadowMatrix[g]=A.shadow.matrix,w++}n.directional[g]=V,g++}else if(A.isSpotLight){let V=t.get(A);V.position.setFromMatrixPosition(A.matrixWorld),V.color.copy(L).multiplyScalar(C),V.distance=I,V.coneCos=Math.cos(A.angle),V.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),V.decay=A.decay,n.spot[y]=V;let W=A.shadow;if(A.map&&(n.spotLightMap[E]=A.map,E++,W.updateMatrices(A),A.castShadow&&P++),n.spotLightMatrix[y]=W.matrix,A.castShadow){let Y=e.get(A);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,n.spotShadow[y]=Y,n.spotShadowMap[y]=N,m++}y++}else if(A.isRectAreaLight){let V=t.get(A);V.color.copy(L).multiplyScalar(C),V.halfWidth.set(A.width*.5,0,0),V.halfHeight.set(0,A.height*.5,0),n.rectArea[S]=V,S++}else if(A.isPointLight){let V=t.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),V.distance=A.distance,V.decay=A.decay,A.castShadow){let W=A.shadow,Y=e.get(A);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,Y.shadowCameraNear=W.camera.near,Y.shadowCameraFar=W.camera.far,n.pointShadow[x]=Y,n.pointShadowMap[x]=N,n.pointShadowMatrix[x]=A.shadow.matrix,M++}n.point[x]=V,x++}else if(A.isHemisphereLight){let V=t.get(A);V.skyColor.copy(A.color).multiplyScalar(C),V.groundColor.copy(A.groundColor).multiplyScalar(C),n.hemi[v]=V,v++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Wt.LTC_FLOAT_1,n.rectAreaLTC2=Wt.LTC_FLOAT_2):(n.rectAreaLTC1=Wt.LTC_HALF_1,n.rectAreaLTC2=Wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let R=n.hash;(R.sunLength!==d||R.directionalLength!==g||R.pointLength!==x||R.spotLength!==y||R.rectAreaLength!==S||R.hemiLength!==v||R.numSunShadows!==p||R.numDirectionalShadows!==w||R.numPointShadows!==M||R.numSpotShadows!==m||R.numSpotMaps!==E)&&(n.sun.length=d,n.directional.length=g,n.spot.length=y,n.rectArea.length=S,n.point.length=x,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+E-P,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=P,R.sunLength=d,R.directionalLength=g,R.pointLength=x,R.spotLength=y,R.rectAreaLength=S,R.hemiLength=v,R.numSunShadows=p,R.numDirectionalShadows=w,R.numPointShadows=M,R.numSpotShadows=m,R.numSpotMaps=E,n.version=Ky++)}function l(c,h){let f=0,u=0,d=0,p=0,_=0,g=0,x=h.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let v=c[y];if(v.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(x),f++}else if(v.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),u++}else if(v.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),p++}else if(v.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(x),o.identity(),r.copy(v.matrixWorld),r.premultiply(x),o.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(x),d++}else if(v.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:n}}function Cp(i){let t=new jy(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Qy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Cp(i),t.set(s,[a])):r>=o.length?(a=new Cp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function s1(i,t,e){let n=new bs,s=new Ft,r=new Ft,o=new Be,a=new Zs,l=new Dl,c={},h=e.maxTextureSize,f={[Rs]:yn,[yn]:Rs,[Ke]:Ke},u=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:t1,fragmentShader:e1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new De;p.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new fe(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ks;let x=this.type;this.render=function(M,m,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===vd&&(de("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ks);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Js),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let A=x!==this.type;A&&m.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(C=>C.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,C=M.length;L<C;L++){let I=M[L],N=I.shadow;if(N===void 0){de("WebGLShadowMap:",I,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let V=N.getFrameExtents();s.multiply(V),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,N.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=W,N.map===null||A===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Gr){if(I.isPointLight){de("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new jn(s.x,s.y,{format:Ps,type:Ui,minFilter:_n,magFilter:_n,generateMipmaps:!1}),N.map.texture.name=I.name+".shadowMap",N.map.depthTexture=new as(s.x,s.y,Bn),N.map.depthTexture.name=I.name+".shadowMapDepth",N.map.depthTexture.format=Vi,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=ln,N.map.depthTexture.magFilter=ln}else I.isPointLight?(N.map=new la(s.x),N.map.depthTexture=new Po(s.x,Ni)):(N.map=new jn(s.x,s.y),N.map.depthTexture=new as(s.x,s.y,Ni)),N.map.depthTexture.name=I.name+".shadowMap",N.map.depthTexture.format=Vi,this.type===Ks?(N.map.depthTexture.compareFunction=W?bu:Mu,N.map.depthTexture.minFilter=_n,N.map.depthTexture.magFilter=_n):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=ln,N.map.depthTexture.magFilter=ln);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let Y=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();I.isPointLight!==!0&&N.updateMatrices(I,E);let it=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:E.layers;for(let Q=0;Q<Y;Q++){let at=N.getCamera(Q);if(I.isPointLight){let G=N.camera,B=N.matrix,ot=I.distance||G.far;ot!==G.far&&(G.far=ot,G.updateProjectionMatrix()),oa.setFromMatrixPosition(I.matrixWorld),G.position.copy(oa),Uu.copy(G.position),Uu.add(n1[Q]),G.up.copy(i1[Q]),G.lookAt(Uu),G.updateMatrixWorld(),B.makeTranslation(-oa.x,-oa.y,-oa.z),Pp.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Pp,G.coordinateSystem,G.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(N.map),i.clear());let G=N.getViewport(Q);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),k.viewport(o)}n=N.getFrustum(Q),v(m,E,at,I,it,this.type)}N.isPointLightShadow!==!0&&this.type===Gr&&y(N,E),N.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(P,R,F)};function y(M,m){let E=t.update(_);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new jn(s.x,s.y,{format:Ps,type:Ui}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(m,null,E,u,_,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(m,null,E,d,_,null)}function S(M,m,E,P){let R=null,F=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(F!==void 0)R=F;else if(R=E.isPointLight===!0?l:a,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let k=R.uuid,A=m.uuid,L=c[k];L===void 0&&(L={},c[k]=L);let C=L[A];C===void 0&&(C=R.clone(),L[A]=C,m.addEventListener("dispose",w)),R=C}if(R.visible=m.visible,R.wireframe=m.wireframe,P===Gr?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:f[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let k=i.properties.get(R);k.light=E}return R}function v(M,m,E,P,R,F){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&F===Gr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let L=t.update(M),C=M.material;if(Array.isArray(C)){let I=L.groups;for(let N=0,V=I.length;N<V;N++){let W=I[N],Y=C[W.materialIndex];if(Y&&Y.visible){let it=S(M,Y,P,F);M.onBeforeShadow(i,M,m,E,L,it,W),i.renderBufferDirect(E,null,L,it,M,W),M.onAfterShadow(i,M,m,E,L,it,W)}}}else if(C.visible){let I=S(M,C,P,F);M.onBeforeShadow(i,M,m,E,L,I,null),i.renderBufferDirect(E,null,L,I,M,null),M.onAfterShadow(i,M,m,E,L,I,null)}}let A=M.children;for(let L=0,C=A.length;L<C;L++)v(A[L],m,E,P,R,F)}function w(M){M.target.removeEventListener("dispose",w);for(let E in c){let P=c[E],R=M.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function r1(i,t){function e(){let H=!1,mt=new Be,bt=null,Rt=new Be(0,0,0,0);return{setMask:function(zt){bt!==zt&&!H&&(i.colorMask(zt,zt,zt,zt),bt=zt)},setLocked:function(zt){H=zt},setClear:function(zt,kt,me,St,ge){ge===!0&&(zt*=St,kt*=St,me*=St),mt.set(zt,kt,me,St),Rt.equals(mt)===!1&&(i.clearColor(zt,kt,me,St),Rt.copy(mt))},reset:function(){H=!1,bt=null,Rt.set(-1,0,0,0)}}}function n(){let H=!1,mt=!1,bt=null,Rt=null,zt=null;return{setReversed:function(kt){if(mt!==kt){let me=t.get("EXT_clip_control");kt?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT),mt=kt;let St=zt;zt=null,this.setClear(St)}},getReversed:function(){return mt},setTest:function(kt){kt?ht(i.DEPTH_TEST):lt(i.DEPTH_TEST)},setMask:function(kt){bt!==kt&&!H&&(i.depthMask(kt),bt=kt)},setFunc:function(kt){if(mt&&(kt=Qd[kt]),Rt!==kt){switch(kt){case ll:i.depthFunc(i.NEVER);break;case cl:i.depthFunc(i.ALWAYS);break;case hl:i.depthFunc(i.LESS);break;case Ar:i.depthFunc(i.LEQUAL);break;case ul:i.depthFunc(i.EQUAL);break;case fl:i.depthFunc(i.GEQUAL);break;case dl:i.depthFunc(i.GREATER);break;case pl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Rt=kt}},setLocked:function(kt){H=kt},setClear:function(kt){zt!==kt&&(zt=kt,mt&&(kt=1-kt),i.clearDepth(kt))},reset:function(){H=!1,bt=null,Rt=null,zt=null,mt=!1}}}function s(){let H=!1,mt=null,bt=null,Rt=null,zt=null,kt=null,me=null,St=null,ge=null;return{setTest:function(Kt){H||(Kt?ht(i.STENCIL_TEST):lt(i.STENCIL_TEST))},setMask:function(Kt){mt!==Kt&&!H&&(i.stencilMask(Kt),mt=Kt)},setFunc:function(Kt,Gt,Se){(bt!==Kt||Rt!==Gt||zt!==Se)&&(i.stencilFunc(Kt,Gt,Se),bt=Kt,Rt=Gt,zt=Se)},setOp:function(Kt,Gt,Se){(kt!==Kt||me!==Gt||St!==Se)&&(i.stencilOp(Kt,Gt,Se),kt=Kt,me=Gt,St=Se)},setLocked:function(Kt){H=Kt},setClear:function(Kt){ge!==Kt&&(i.clearStencil(Kt),ge=Kt)},reset:function(){H=!1,mt=null,bt=null,Rt=null,zt=null,kt=null,me=null,St=null,ge=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],_=null,g=!1,x=null,y=null,S=null,v=null,w=null,M=null,m=null,E=new ae(0,0,0),P=0,R=!1,F=null,k=null,A=null,L=null,C=null,I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,V=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(W)[1]),N=V>=1):W.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),N=V>=2);let Y=null,it={},Q=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),G=new Be().fromArray(Q),B=new Be().fromArray(at);function ot(H,mt,bt,Rt){let zt=new Uint8Array(4),kt=i.createTexture();i.bindTexture(H,kt),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let me=0;me<bt;me++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,zt):i.texImage2D(mt+me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,zt);return kt}let $={};$[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(i.DEPTH_TEST),o.setFunc(Ar),Xt(!1),le(tu),ht(i.CULL_FACE),jt(Js);function ht(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function lt(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function Z(H,mt){return H===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===mt&&u[i.READ_FRAMEBUFFER]===mt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,mt),u[i.DRAW_FRAMEBUFFER]=mt,u[i.READ_FRAMEBUFFER]=mt,!0):u[H]===mt?!1:(i.bindFramebuffer(H,mt),u[H]=mt,!0)}function K(H){return H===i.FRAMEBUFFER&&(H=i.DRAW_FRAMEBUFFER),u[H]||null}function yt(H,mt){let bt=p,Rt=!1;if(H){bt=d.get(mt),bt===void 0&&(bt=[],d.set(mt,bt));let zt=H.textures;if(bt.length!==zt.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let kt=0,me=zt.length;kt<me;kt++)bt[kt]=i.COLOR_ATTACHMENT0+kt;bt.length=zt.length,Rt=!0}}else bt[0]!==i.BACK&&(bt[0]=i.BACK,Rt=!0);Rt&&i.drawBuffers(bt)}function Nt(H){return _!==H?(i.useProgram(H),_=H,!0):!1}let Ut={[js]:i.FUNC_ADD,[Md]:i.FUNC_SUBTRACT,[bd]:i.FUNC_REVERSE_SUBTRACT};Ut[Sd]=i.MIN,Ut[Ed]=i.MAX;let Ot={[wd]:i.ZERO,[Td]:i.ONE,[Ad]:i.SRC_COLOR,[iu]:i.SRC_ALPHA,[Dd]:i.SRC_ALPHA_SATURATE,[Id]:i.DST_COLOR,[Cd]:i.DST_ALPHA,[Rd]:i.ONE_MINUS_SRC_COLOR,[su]:i.ONE_MINUS_SRC_ALPHA,[Ld]:i.ONE_MINUS_DST_COLOR,[Pd]:i.ONE_MINUS_DST_ALPHA,[Nd]:i.CONSTANT_COLOR,[Ud]:i.ONE_MINUS_CONSTANT_COLOR,[Fd]:i.CONSTANT_ALPHA,[Od]:i.ONE_MINUS_CONSTANT_ALPHA};function jt(H,mt,bt,Rt,zt,kt,me,St,ge,Kt){if(H===Js){g===!0&&(lt(i.BLEND),g=!1);return}if(g===!1&&(ht(i.BLEND),g=!0),H!==yd){if(H!==x||Kt!==R){if((y!==js||w!==js)&&(i.blendEquation(i.FUNC_ADD),y=js,w=js),Kt)switch(H){case Vr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zo:i.blendFunc(i.ONE,i.ONE);break;case eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:_e("WebGLState: Invalid blending: ",H);break}else switch(H){case Vr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case eu:_e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nu:_e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_e("WebGLState: Invalid blending: ",H);break}S=null,v=null,M=null,m=null,E.set(0,0,0),P=0,x=H,R=Kt}return}zt=zt||mt,kt=kt||bt,me=me||Rt,(mt!==y||zt!==w)&&(i.blendEquationSeparate(Ut[mt],Ut[zt]),y=mt,w=zt),(bt!==S||Rt!==v||kt!==M||me!==m)&&(i.blendFuncSeparate(Ot[bt],Ot[Rt],Ot[kt],Ot[me]),S=bt,v=Rt,M=kt,m=me),(St.equals(E)===!1||ge!==P)&&(i.blendColor(St.r,St.g,St.b,ge),E.copy(St),P=ge),x=H,R=!1}function pe(H,mt){H.side===Ke?lt(i.CULL_FACE):ht(i.CULL_FACE);let bt=H.side===yn;mt&&(bt=!bt),Xt(bt),H.blending===Vr&&H.transparent===!1?jt(Js):jt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Rt=H.stencilWrite;a.setTest(Rt),Rt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ne(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(H){F!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),F=H)}function le(H){H!==xd?(ht(i.CULL_FACE),H!==k&&(H===tu?i.cullFace(i.BACK):H===_d?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):lt(i.CULL_FACE),k=H}function re(H){H!==A&&(N&&i.lineWidth(H),A=H)}function Ne(H,mt,bt){H?(ht(i.POLYGON_OFFSET_FILL),(L!==mt||C!==bt)&&(L=mt,C=bt,o.getReversed()&&(mt=-mt,bt=-bt),i.polygonOffset(mt,bt))):lt(i.POLYGON_OFFSET_FILL)}function Ie(H){H?ht(i.SCISSOR_TEST):lt(i.SCISSOR_TEST)}function he(H){H===void 0&&(H=i.TEXTURE0+I-1),Y!==H&&(i.activeTexture(H),Y=H)}function X(H,mt,bt){bt===void 0&&(Y===null?bt=i.TEXTURE0+I-1:bt=Y);let Rt=it[bt];Rt===void 0&&(Rt={type:void 0,texture:void 0},it[bt]=Rt),(Rt.type!==H||Rt.texture!==mt)&&(Y!==bt&&(i.activeTexture(bt),Y=bt),i.bindTexture(H,mt||$[H]),Rt.type=H,Rt.texture=mt)}function xe(){let H=it[Y];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function At(){try{i.compressedTexImage2D(...arguments)}catch(H){_e("WebGLState:",H)}}function Qt(){try{i.compressedTexImage3D(...arguments)}catch(H){_e("WebGLState:",H)}}function wt(){try{i.texSubImage2D(...arguments)}catch(H){_e("WebGLState:",H)}}function Ce(){try{i.texSubImage3D(...arguments)}catch(H){_e("WebGLState:",H)}}function Et(){try{i.compressedTexSubImage2D(...arguments)}catch(H){_e("WebGLState:",H)}}function oe(){try{i.compressedTexSubImage3D(...arguments)}catch(H){_e("WebGLState:",H)}}function D(){try{i.texStorage2D(...arguments)}catch(H){_e("WebGLState:",H)}}function b(){try{i.texStorage3D(...arguments)}catch(H){_e("WebGLState:",H)}}function st(){try{i.texImage2D(...arguments)}catch(H){_e("WebGLState:",H)}}function vt(){try{i.texImage3D(...arguments)}catch(H){_e("WebGLState:",H)}}function dt(H){return f[H]!==void 0?f[H]:i.getParameter(H)}function Tt(H,mt){f[H]!==mt&&(i.pixelStorei(H,mt),f[H]=mt)}function Bt(H){G.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),G.copy(H))}function gt(H){B.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),B.copy(H))}function _t(H,mt){let bt=c.get(mt);bt===void 0&&(bt=new WeakMap,c.set(mt,bt));let Rt=bt.get(H);Rt===void 0&&(Rt=i.getUniformBlockIndex(mt,H.name),i.uniformBlockBinding(mt,Rt,Rt),bt.set(H,Rt))}function Ct(H,mt,bt){let zt=c.get(mt).get(H);l[zt]!==bt&&(i.bindBufferBase(i.UNIFORM_BUFFER,zt,bt),l[zt]=bt)}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Y=null,it={},u={},l={},d=new WeakMap,p=[],_=null,g=!1,x=null,y=null,S=null,v=null,w=null,M=null,m=null,E=new ae(0,0,0),P=0,R=!1,F=null,k=null,A=null,L=null,C=null,G.set(0,0,i.canvas.width,i.canvas.height),B.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:lt,bindFramebuffer:Z,getBoundFramebuffer:K,drawBuffers:yt,useProgram:Nt,setBlending:jt,setMaterial:pe,setFlipSided:Xt,setCullFace:le,setLineWidth:re,setPolygonOffset:Ne,setScissorTest:Ie,activeTexture:he,bindTexture:X,unbindTexture:xe,compressedTexImage2D:At,compressedTexImage3D:Qt,texImage2D:st,texImage3D:vt,pixelStorei:Tt,getParameter:dt,updateUBOMapping:_t,uniformBlockBinding:Ct,texStorage2D:D,texStorage3D:b,texSubImage2D:wt,texSubImage3D:Ce,compressedTexSubImage2D:Et,compressedTexSubImage3D:oe,scissor:Bt,viewport:gt,reset:qt}}function o1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,_=new FinalizationRegistry(D=>p.delete(D)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,b){return g?new OffscreenCanvas(D,b):wo("canvas")}function y(D,b,st){let vt=1,dt=oe(D);if((dt.width>st||dt.height>st)&&(vt=st/Math.max(dt.width,dt.height)),vt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Tt=Math.floor(vt*dt.width),Bt=Math.floor(vt*dt.height);u===void 0&&(u=x(Tt,Bt));let gt=b?x(Tt,Bt):u;return gt.width=Tt,gt.height=Bt,gt.getContext("2d").drawImage(D,0,0,Tt,Bt),de("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+Tt+"x"+Bt+")."),gt}else return"data"in D&&de("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),D;return D}function S(D){return D.type===Bn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function v(D){i.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(D,b,st,vt,dt,Tt=!1){if(D!==null){if(i[D]!==void 0)return i[D];de("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Bt;vt&&(Bt=t.get("EXT_texture_norm16"),Bt||de("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let gt=b;if(b===i.RED&&(st===i.FLOAT&&(gt=i.R32F),st===i.HALF_FLOAT&&(gt=i.R16F),st===i.UNSIGNED_BYTE&&(gt=i.R8),st===i.UNSIGNED_SHORT&&Bt&&(gt=Bt.R16_EXT),st===i.SHORT&&Bt&&(gt=Bt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(st===i.UNSIGNED_BYTE&&(gt=i.R8UI),st===i.UNSIGNED_SHORT&&(gt=i.R16UI),st===i.UNSIGNED_INT&&(gt=i.R32UI),st===i.BYTE&&(gt=i.R8I),st===i.SHORT&&(gt=i.R16I),st===i.INT&&(gt=i.R32I)),b===i.RG&&(st===i.FLOAT&&(gt=i.RG32F),st===i.HALF_FLOAT&&(gt=i.RG16F),st===i.UNSIGNED_BYTE&&(gt=i.RG8),st===i.UNSIGNED_SHORT&&Bt&&(gt=Bt.RG16_EXT),st===i.SHORT&&Bt&&(gt=Bt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(st===i.UNSIGNED_BYTE&&(gt=i.RG8UI),st===i.UNSIGNED_SHORT&&(gt=i.RG16UI),st===i.UNSIGNED_INT&&(gt=i.RG32UI),st===i.BYTE&&(gt=i.RG8I),st===i.SHORT&&(gt=i.RG16I),st===i.INT&&(gt=i.RG32I)),b===i.RGB_INTEGER&&(st===i.UNSIGNED_BYTE&&(gt=i.RGB8UI),st===i.UNSIGNED_SHORT&&(gt=i.RGB16UI),st===i.UNSIGNED_INT&&(gt=i.RGB32UI),st===i.BYTE&&(gt=i.RGB8I),st===i.SHORT&&(gt=i.RGB16I),st===i.INT&&(gt=i.RGB32I)),b===i.RGBA_INTEGER&&(st===i.UNSIGNED_BYTE&&(gt=i.RGBA8UI),st===i.UNSIGNED_SHORT&&(gt=i.RGBA16UI),st===i.UNSIGNED_INT&&(gt=i.RGBA32UI),st===i.BYTE&&(gt=i.RGBA8I),st===i.SHORT&&(gt=i.RGBA16I),st===i.INT&&(gt=i.RGBA32I)),b===i.RGB&&(st===i.UNSIGNED_SHORT&&Bt&&(gt=Bt.RGB16_EXT),st===i.SHORT&&Bt&&(gt=Bt.RGB16_SNORM_EXT),st===i.UNSIGNED_INT_5_9_9_9_REV&&(gt=i.RGB9_E5),st===i.UNSIGNED_INT_10F_11F_11F_REV&&(gt=i.R11F_G11F_B10F)),b===i.RGBA){let _t=Tt?Eo:Fe.getTransfer(dt);st===i.FLOAT&&(gt=i.RGBA32F),st===i.HALF_FLOAT&&(gt=i.RGBA16F),st===i.UNSIGNED_BYTE&&(gt=_t===Ge?i.SRGB8_ALPHA8:i.RGBA8),st===i.UNSIGNED_SHORT&&Bt&&(gt=Bt.RGBA16_EXT),st===i.SHORT&&Bt&&(gt=Bt.RGBA16_SNORM_EXT),st===i.UNSIGNED_SHORT_4_4_4_4&&(gt=i.RGBA4),st===i.UNSIGNED_SHORT_5_5_5_1&&(gt=i.RGB5_A1)}return(gt===i.R16F||gt===i.R32F||gt===i.RG16F||gt===i.RG32F||gt===i.RGBA16F||gt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function m(D,b){let st;return D?b===null||b===Ni||b===Qs?st=i.DEPTH24_STENCIL8:b===Bn?st=i.DEPTH32F_STENCIL8:b===Wr&&(st=i.DEPTH24_STENCIL8,de("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ni||b===Qs?st=i.DEPTH_COMPONENT24:b===Bn?st=i.DEPTH_COMPONENT32F:b===Wr&&(st=i.DEPTH_COMPONENT16),st}function E(D,b){return S(D)===!0||D.isFramebufferTexture&&D.minFilter!==ln&&D.minFilter!==_n?Math.log2(Math.max(b.width,b.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?b.mipmaps.length:1}function P(D){let b=new WeakRef(D);n.get(D).__ref=b,p.add(b),_.register(D,b,b)}function R(D){let b=n.get(D).__ref;b!==void 0&&(p.delete(b),_.unregister(b))}function F(D){A(D.target)}function k(D){L(D.target)}function A(D){D.removeEventListener("dispose",F),R(D),I(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&f.delete(D)}function L(D){D.removeEventListener("dispose",k),R(D),V(D)}function C(){for(let D of p){let b=D.deref();b!==void 0&&(b.isRenderTarget===!0?L(b):A(b))}p.clear(),f.clear()}function I(D){let b=n.get(D);if(b.__webglInit===void 0)return;let st=D.source,vt=d.get(st);if(vt){let dt=vt[b.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&N(D),Object.keys(vt).length===0&&d.delete(st)}n.remove(D)}function N(D){let b=n.get(D);i.deleteTexture(b.__webglTexture);let st=D.source,vt=d.get(st);delete vt[b.__cacheKey],o.memory.textures--}function V(D){let b=n.get(D);b.__depthDisposeCallback&&b.__depthDisposeCallback();let st=D.depthTexture;if(st&&st.renderTarget===D&&A(st),D.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(b.__webglFramebuffer[dt]))for(let Tt=0;Tt<b.__webglFramebuffer[dt].length;Tt++)i.deleteFramebuffer(b.__webglFramebuffer[dt][Tt]);else i.deleteFramebuffer(b.__webglFramebuffer[dt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[dt])}else{if(Array.isArray(b.__webglFramebuffer))for(let dt=0;dt<b.__webglFramebuffer.length;dt++)i.deleteFramebuffer(b.__webglFramebuffer[dt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let dt=0;dt<b.__webglColorRenderbuffer.length;dt++)b.__webglColorRenderbuffer[dt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[dt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let vt=D.textures;for(let dt=0,Tt=vt.length;dt<Tt;dt++){let Bt=n.get(vt[dt]);Bt.__webglTexture&&(i.deleteTexture(Bt.__webglTexture),o.memory.textures--),n.remove(vt[dt])}n.remove(D)}let W=0;function Y(){W=0}function it(){return W}function Q(D){W=D}function at(){let D=W;return D>=s.maxTextures&&de("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,D}function G(D){let b=[];return b.push(D.wrapS),b.push(D.wrapT),b.push(D.wrapR||0),b.push(D.magFilter),b.push(D.minFilter),b.push(D.anisotropy),b.push(D.internalFormat),b.push(D.format),b.push(D.type),b.push(D.generateMipmaps),b.push(D.mipmapsAutoUpdate),b.push(D.premultiplyAlpha),b.push(D.flipY),b.push(D.unpackAlignment),b.push(D.colorSpace),b.join()}function B(D,b){let st=n.get(D);if(D.isVideoTexture&&Ce(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&st.__version!==D.version){let vt=D.image;if(vt===null)de("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)de("WebGLRenderer: Texture marked for update but image is incomplete");else{jt(st,D,b);return}}else D.isExternalTexture&&(st.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,st.__webglTexture,i.TEXTURE0+b)}function ot(D,b){let st=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&st.__version!==D.version){jt(st,D,b);return}else D.isExternalTexture&&(st.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,st.__webglTexture,i.TEXTURE0+b)}function $(D,b){let st=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&st.__version!==D.version){jt(st,D,b);return}e.bindTexture(i.TEXTURE_3D,st.__webglTexture,i.TEXTURE0+b)}function ht(D,b){let st=n.get(D);if(D.version>0&&st.__version!==D.version){pe(st,D,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture,i.TEXTURE0+b)}let lt={[rs]:i.REPEAT,[Gi]:i.CLAMP_TO_EDGE,[ml]:i.MIRRORED_REPEAT},Z={[ln]:i.NEAREST,[ql]:i.NEAREST_MIPMAP_NEAREST,[fu]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[kd]:i.LINEAR_MIPMAP_NEAREST,[Xn]:i.LINEAR_MIPMAP_LINEAR},K={[Wd]:i.NEVER,[Su]:i.ALWAYS,[Xd]:i.LESS,[Mu]:i.LEQUAL,[qd]:i.EQUAL,[bu]:i.GEQUAL,[Yd]:i.GREATER,[Zd]:i.NOTEQUAL};function yt(D,b){let st=b.magFilter,vt=b.minFilter;if(b.type===Bn&&b.format!==Vi&&b.format!==Xi&&t.has("OES_texture_float_linear")===!1&&((st!==ln||vt!==ln&&vt!==ql)&&hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),st=ln,vt=vt!==ln&&vt!==_n&&b.mipmaps.length>0?ql:ln),i.texParameteri(D,i.TEXTURE_WRAP_S,lt[b.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,lt[b.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,lt[b.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Z[st]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Z[vt]),b.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,K[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ln||b.minFilter!==fu&&b.minFilter!==Xn||b.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let dt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Nt(D,b){let st=!1;D.__webglInit===void 0&&(D.__webglInit=!0,b.addEventListener("dispose",F),P(b));let vt=b.source,dt=d.get(vt);dt===void 0&&(dt={},d.set(vt,dt));let Tt=G(b);if(Tt!==D.__cacheKey){dt[Tt]===void 0&&(dt[Tt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,st=!0),dt[Tt].usedTimes++;let Bt=dt[D.__cacheKey];Bt!==void 0&&(dt[D.__cacheKey].usedTimes--,Bt.usedTimes===0&&N(b)),D.__cacheKey=Tt,D.__webglTexture=dt[Tt].texture}return st}function Ut(D,b,st){return Math.floor(Math.floor(D/st)/b)}function Ot(D,b,st,vt){let Tt=D.updateRanges;if(Tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,st,vt,b.data);else{Tt.sort((qt,H)=>qt.start-H.start);let Bt=0;for(let qt=1;qt<Tt.length;qt++){let H=Tt[Bt],mt=Tt[qt],bt=H.start+H.count,Rt=Ut(mt.start,b.width,4),zt=Ut(H.start,b.width,4);mt.start<=bt+1&&Rt===zt&&Ut(mt.start+mt.count-1,b.width,4)===Rt?H.count=Math.max(H.count,mt.start+mt.count-H.start):(++Bt,Tt[Bt]=mt)}Tt.length=Bt+1;let gt=e.getParameter(i.UNPACK_ROW_LENGTH),_t=e.getParameter(i.UNPACK_SKIP_PIXELS),Ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let qt=0,H=Tt.length;qt<H;qt++){let mt=Tt[qt],bt=Math.floor(mt.start/4),Rt=Math.ceil(mt.count/4),zt=bt%b.width,kt=Math.floor(bt/b.width),me=Rt,St=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,zt),e.pixelStorei(i.UNPACK_SKIP_ROWS,kt),e.texSubImage2D(i.TEXTURE_2D,0,zt,kt,me,St,st,vt,b.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,gt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function jt(D,b,st){let vt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(vt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(vt=i.TEXTURE_3D);let dt=Nt(D,b),Tt=b.source;e.bindTexture(vt,D.__webglTexture,i.TEXTURE0+st);let Bt=n.get(Tt);if(Tt.version!==Bt.__version||dt===!0){if(e.activeTexture(i.TEXTURE0+st),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let St=Fe.getPrimaries(Fe.workingColorSpace),ge=b.colorSpace===mi?null:Fe.getPrimaries(b.colorSpace),Kt=b.colorSpace===mi||St===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let _t=y(b.image,!1,s.maxTextureSize);_t=Et(b,_t);let Ct=r.convert(b.format,b.colorSpace),qt=r.convert(b.type),H=M(b.internalFormat,Ct,qt,b.normalized,b.colorSpace,b.isVideoTexture);yt(vt,b);let mt,bt=b.mipmaps,Rt=b.isVideoTexture!==!0,zt=Bt.__version===void 0||dt===!0,kt=Tt.dataReady,me=E(b,_t);if(b.isDepthTexture)H=m(b.format===Xi,b.type),zt&&(Rt?e.texStorage2D(i.TEXTURE_2D,1,H,_t.width,_t.height):e.texImage2D(i.TEXTURE_2D,0,H,_t.width,_t.height,0,Ct,qt,null));else if(b.isDataTexture)if(bt.length>0){Rt&&zt&&e.texStorage2D(i.TEXTURE_2D,me,H,bt[0].width,bt[0].height);for(let St=0,ge=bt.length;St<ge;St++)mt=bt[St],Rt?kt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,mt.width,mt.height,Ct,qt,mt.data):e.texImage2D(i.TEXTURE_2D,St,H,mt.width,mt.height,0,Ct,qt,mt.data);b.generateMipmaps=!1}else Rt?(zt&&e.texStorage2D(i.TEXTURE_2D,me,H,_t.width,_t.height),kt&&Ot(b,_t,Ct,qt)):e.texImage2D(i.TEXTURE_2D,0,H,_t.width,_t.height,0,Ct,qt,_t.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Rt&&zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,me,H,bt[0].width,bt[0].height,_t.depth);for(let St=0,ge=bt.length;St<ge;St++)if(mt=bt[St],b.format!==ei)if(Ct!==null)if(Rt){if(kt)if(b.layerUpdates.size>0){let Kt=Lu(mt.width,mt.height,b.format,b.type);for(let Gt of b.layerUpdates){let Se=mt.data.subarray(Gt*Kt/mt.data.BYTES_PER_ELEMENT,(Gt+1)*Kt/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,Gt,mt.width,mt.height,1,Ct,Se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,mt.width,mt.height,_t.depth,Ct,mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,St,H,mt.width,mt.height,_t.depth,0,mt.data,0,0);else de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?kt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,mt.width,mt.height,_t.depth,Ct,qt,mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,St,H,mt.width,mt.height,_t.depth,0,Ct,qt,mt.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Rt&&zt&&e.texStorage2D(i.TEXTURE_2D,me,H,bt[0].width,bt[0].height);for(let St=0,ge=bt.length;St<ge;St++)mt=bt[St],b.format!==ei?Ct!==null?Rt?kt&&e.compressedTexSubImage2D(i.TEXTURE_2D,St,0,0,mt.width,mt.height,Ct,mt.data):e.compressedTexImage2D(i.TEXTURE_2D,St,H,mt.width,mt.height,0,mt.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?kt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,mt.width,mt.height,Ct,qt,mt.data):e.texImage2D(i.TEXTURE_2D,St,H,mt.width,mt.height,0,Ct,qt,mt.data)}else if(b.isDataArrayTexture)if(Rt){if(zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,me,H,_t.width,_t.height,_t.depth),kt)if(b.layerUpdates.size>0){let St=Lu(_t.width,_t.height,b.format,b.type);for(let ge of b.layerUpdates){let Kt=_t.data.subarray(ge*St/_t.data.BYTES_PER_ELEMENT,(ge+1)*St/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,_t.width,_t.height,1,Ct,qt,Kt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Ct,qt,_t.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,H,_t.width,_t.height,_t.depth,0,Ct,qt,_t.data);else if(b.isData3DTexture)Rt?(zt&&e.texStorage3D(i.TEXTURE_3D,me,H,_t.width,_t.height,_t.depth),kt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Ct,qt,_t.data)):e.texImage3D(i.TEXTURE_3D,0,H,_t.width,_t.height,_t.depth,0,Ct,qt,_t.data);else if(b.isFramebufferTexture){if(zt)if(Rt)e.texStorage2D(i.TEXTURE_2D,me,H,_t.width,_t.height);else{let St=_t.width,ge=_t.height;for(let Kt=0;Kt<me;Kt++)e.texImage2D(i.TEXTURE_2D,Kt,H,St,ge,0,Ct,qt,null),St>>=1,ge>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let St=i.canvas;if(St.getAttribute("content")!=="drawable"&&St.setAttribute("content","drawable"),_t.hasAttribute("drawable")||_t.setAttribute("drawable",""),_t.parentNode!==St){St.appendChild(_t),f.add(b),St.onpaint=Se=>{let hn=Se.changedElements;for(let wn of f)hn.includes(wn.image)&&(wn.needsUpdate=!0)},St.requestPaint();return}let ge;try{ge=St.getElementImageDefaultSize(_t)}catch(Se){if(Se.name!=="InvalidStateError")throw Se;St.requestPaint();return}let Kt=Math.ceil(ge.width),Gt=Math.ceil(ge.height);if(Kt===0||Gt===0)return;(zt||D.__width!==Kt||D.__height!==Gt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Kt,Gt,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Kt,D.__height=Gt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,_t,{width:Kt,height:Gt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(bt.length>0){if(Rt&&zt){let St=oe(bt[0]);e.texStorage2D(i.TEXTURE_2D,me,H,St.width,St.height)}for(let St=0,ge=bt.length;St<ge;St++)mt=bt[St],Rt?kt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,Ct,qt,mt):e.texImage2D(i.TEXTURE_2D,St,H,Ct,qt,mt);b.generateMipmaps=!1}else if(Rt){if(zt){let St=oe(_t);e.texStorage2D(i.TEXTURE_2D,me,H,St.width,St.height)}kt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,qt,_t)}else e.texImage2D(i.TEXTURE_2D,0,H,Ct,qt,_t);S(b)&&b.mipmapsAutoUpdate===!0&&v(vt),Bt.__version=Tt.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function pe(D,b,st){if(b.image.length!==6)return;let vt=Nt(D,b),dt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+st);let Tt=n.get(dt);if(dt.version!==Tt.__version||vt===!0){e.activeTexture(i.TEXTURE0+st);let Bt=Fe.getPrimaries(Fe.workingColorSpace),gt=b.colorSpace===mi?null:Fe.getPrimaries(b.colorSpace),_t=b.colorSpace===mi||Bt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let Ct=b.isCompressedTexture||b.image[0].isCompressedTexture,qt=b.image[0]&&b.image[0].isDataTexture,H=[];for(let Gt=0;Gt<6;Gt++)!Ct&&!qt?H[Gt]=y(b.image[Gt],!0,s.maxCubemapSize):H[Gt]=qt?b.image[Gt].image:b.image[Gt],H[Gt]=Et(b,H[Gt]);let mt=H[0],bt=r.convert(b.format,b.colorSpace),Rt=r.convert(b.type),zt=M(b.internalFormat,bt,Rt,b.normalized,b.colorSpace),kt=b.isVideoTexture!==!0,me=Tt.__version===void 0||vt===!0,St=dt.dataReady,ge=E(b,mt);yt(i.TEXTURE_CUBE_MAP,b);let Kt;if(b.isDepthTexture){if(zt=m(b.format===Xi,b.type),me)if(kt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,zt,mt.width,mt.height);else for(let Gt=0;Gt<6;Gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,zt,mt.width,mt.height,0,bt,Rt,null)}else if(Ct){kt&&me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ge,zt,mt.width,mt.height);for(let Gt=0;Gt<6;Gt++){Kt=H[Gt].mipmaps;for(let Se=0;Se<Kt.length;Se++){let hn=Kt[Se];b.format!==ei?bt!==null?kt?St&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Se,0,0,hn.width,hn.height,bt,hn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Se,zt,hn.width,hn.height,0,hn.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Se,0,0,hn.width,hn.height,bt,Rt,hn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Se,zt,hn.width,hn.height,0,bt,Rt,hn.data)}}}else{if(Kt=b.mipmaps,kt&&me){Kt.length>0&&ge++;let Gt=oe(H[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ge,zt,Gt.width,Gt.height)}for(let Gt=0;Gt<6;Gt++)if(qt){kt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,H[Gt].width,H[Gt].height,bt,Rt,H[Gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,zt,H[Gt].width,H[Gt].height,0,bt,Rt,H[Gt].data);for(let Se=0;Se<Kt.length;Se++){let wn=Kt[Se].image[Gt].image;kt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Se+1,0,0,wn.width,wn.height,bt,Rt,wn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Se+1,zt,wn.width,wn.height,0,bt,Rt,wn.data)}}else{kt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,bt,Rt,H[Gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,zt,bt,Rt,H[Gt]);for(let Se=0;Se<Kt.length;Se++){let hn=Kt[Se];kt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Se+1,0,0,bt,Rt,hn.image[Gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Se+1,zt,bt,Rt,hn.image[Gt])}}}S(b)&&b.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Tt.__version=dt.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function Xt(D,b,st,vt,dt,Tt){let Bt=r.convert(st.format,st.colorSpace),gt=r.convert(st.type),_t=M(st.internalFormat,Bt,gt,st.normalized,st.colorSpace),Ct=n.get(b),qt=n.get(st);if(qt.__renderTarget=b,!Ct.__hasExternalTextures){let H=Math.max(1,b.width>>Tt),mt=Math.max(1,b.height>>Tt);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,Tt,_t,H,mt,b.depth,0,Bt,gt,null):e.texImage2D(dt,Tt,_t,H,mt,0,Bt,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),wt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,dt,qt.__webglTexture,0,Qt(b)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,vt,dt,qt.__webglTexture,Tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function le(D,b,st){if(i.bindRenderbuffer(i.RENDERBUFFER,D),b.depthBuffer){let vt=b.depthTexture,dt=vt&&vt.isDepthTexture?vt.type:null,Tt=m(b.stencilBuffer,dt),Bt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;wt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt(b),Tt,b.width,b.height):st?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt(b),Tt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Bt,i.RENDERBUFFER,D)}else{let vt=b.textures;for(let dt=0;dt<vt.length;dt++){let Tt=vt[dt],Bt=r.convert(Tt.format,Tt.colorSpace),gt=r.convert(Tt.type),_t=M(Tt.internalFormat,Bt,gt,Tt.normalized,Tt.colorSpace);wt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt(b),_t,b.width,b.height):st?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt(b),_t,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,_t,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function re(D,b,st){let vt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=n.get(b.depthTexture);dt.__renderTarget=b;let Tt=vt?b.depthTexture.image[0]:b.depthTexture.image;(!dt.__webglTexture||Tt.width!==b.width||Tt.height!==b.height)&&(Tt.width=b.width,Tt.height=b.height,b.depthTexture.needsUpdate=!0),vt?ht(b.depthTexture,0):B(b.depthTexture,0);let Bt=dt.__webglTexture,gt=Qt(b),_t=vt?i.TEXTURE_CUBE_MAP_POSITIVE_X+st:i.TEXTURE_2D,Ct=b.depthTexture.format===Xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Vi)wt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,_t,Bt,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,_t,Bt,0);else if(b.depthTexture.format===Xi)wt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,_t,Bt,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,_t,Bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ne(D){let b=n.get(D),st=D.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==D.depthTexture){let vt=D.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),vt){let dt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,vt.removeEventListener("dispose",dt)};vt.addEventListener("dispose",dt),b.__depthDisposeCallback=dt}b.__boundDepthTexture=vt}if(D.depthTexture&&!b.__autoAllocateDepthBuffer)if(st)for(let vt=0;vt<6;vt++)re(b.__webglFramebuffer[vt],D,vt);else D.texture.mipmaps.length>0?re(b.__webglFramebuffer[0],D,0):re(b.__webglFramebuffer,D,0);else if(st){b.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[vt]),b.__webglDepthbuffer[vt]===void 0)b.__webglDepthbuffer[vt]=i.createRenderbuffer(),le(b.__webglDepthbuffer[vt],D,!1);else{let dt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=b.__webglDepthbuffer[vt];i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,Tt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),le(b.__webglDepthbuffer,D,!1);else{let dt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,Tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(D,b,st){let vt=n.get(D);b!==void 0&&Xt(vt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),st!==void 0&&Ne(D)}function he(D){let b=D.texture,st=n.get(D),vt=n.get(b);D.addEventListener("dispose",k),P(D);let dt=D.textures,Tt=D.isWebGLCubeRenderTarget===!0,Bt=dt.length>1;if(Bt||(vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture()),vt.__version=b.version,o.memory.textures++),Tt){st.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(b.mipmaps.length>0){st.__webglFramebuffer[gt]=[];for(let _t=0;_t<b.mipmaps.length;_t++)st.__webglFramebuffer[gt][_t]=i.createFramebuffer()}else st.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(b.mipmaps.length>0){st.__webglFramebuffer=[];for(let gt=0;gt<b.mipmaps.length;gt++)st.__webglFramebuffer[gt]=i.createFramebuffer()}else st.__webglFramebuffer=i.createFramebuffer();if(Bt)for(let gt=0,_t=dt.length;gt<_t;gt++){let Ct=n.get(dt[gt]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&wt(D)===!1){st.__webglMultisampledFramebuffer=i.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let gt=0;gt<dt.length;gt++){let _t=dt[gt];st.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,st.__webglColorRenderbuffer[gt]);let Ct=r.convert(_t.format,_t.colorSpace),qt=r.convert(_t.type),H=M(_t.internalFormat,Ct,qt,_t.normalized,_t.colorSpace,D.isXRRenderTarget===!0),mt=Qt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,H,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,st.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(st.__webglDepthRenderbuffer=i.createRenderbuffer(),le(st.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(i.TEXTURE_CUBE_MAP,vt.__webglTexture),yt(i.TEXTURE_CUBE_MAP,b);for(let gt=0;gt<6;gt++)if(b.mipmaps.length>0)for(let _t=0;_t<b.mipmaps.length;_t++)Xt(st.__webglFramebuffer[gt][_t],D,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,_t);else Xt(st.__webglFramebuffer[gt],D,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);S(b)?v(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(Bt){for(let gt=0,_t=dt.length;gt<_t;gt++){let Ct=dt[gt],qt=n.get(Ct),H=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(H=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(H,qt.__webglTexture),yt(H,Ct),Xt(st.__webglFramebuffer,D,Ct,i.COLOR_ATTACHMENT0+gt,H,0),S(Ct)&&v(H)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(gt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,vt.__webglTexture),yt(gt,b),b.mipmaps.length>0)for(let _t=0;_t<b.mipmaps.length;_t++)Xt(st.__webglFramebuffer[_t],D,b,i.COLOR_ATTACHMENT0,gt,_t);else Xt(st.__webglFramebuffer,D,b,i.COLOR_ATTACHMENT0,gt,0);S(b)?v(gt):b.mipmaps.length>0&&i.texParameteri(gt,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&Ne(D)}function X(D){let b=D.textures;for(let st=0,vt=b.length;st<vt;st++){let dt=b[st];if(S(dt)&&dt.mipmapsAutoUpdate===!0){let Tt=w(D),Bt=n.get(dt).__webglTexture;e.bindTexture(Tt,Bt),v(Tt),e.unbindTexture()}}}let xe=[];function At(D){if(D.samples>0){if(wt(D)===!1){let b=D.textures,st=D.width,vt=D.height,dt=i.COLOR_BUFFER_BIT,Tt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=n.get(D),gt=b.length>1;if(gt)for(let Ct=0;Ct<b.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Ct=0;Ct<b.length;Ct++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[Ct]);let qt=n.get(b[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qt,0)}i.blitFramebuffer(0,0,st,vt,0,0,st,vt,dt,i.NEAREST),l===!0&&(xe.length=0,xe.push(i.COLOR_ATTACHMENT0+Ct),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&xe.push(Tt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let Ct=0;Ct<b.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[Ct]);let qt=n.get(b[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let b=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Qt(D){return Math.min(s.maxSamples,D.samples)}function wt(D){let b=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ce(D){let b=o.render.frame;h.get(D)!==b&&(h.set(D,b),D.update())}function Et(D,b){let st=D.colorSpace,vt=D.format,dt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||st!==So&&st!==mi&&(Fe.getTransfer(st)===Ge?(vt!==ei||dt!==qn)&&de("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_e("WebGLTextures: Unsupported texture color space:",st)),b}function oe(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=at,this.resetTextureUnits=Y,this.getTextureUnits=it,this.setTextureUnits=Q,this.setTexture2D=B,this.setTexture2DArray=ot,this.setTexture3D=$,this.setTextureCube=ht,this.rebindTextures=Ie,this.setupRenderTarget=he,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=Xt,this.useMultisampledRTT=wt,this.dispose=C}function a1(i,t){function e(n,s=mi){let r,o=Fe.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===Zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===du)return i.BYTE;if(n===pu)return i.SHORT;if(n===Wr)return i.UNSIGNED_SHORT;if(n===Yl)return i.INT;if(n===Ni)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===Ui)return i.HALF_FLOAT;if(n===xu)return i.ALPHA;if(n===_u)return i.RGB;if(n===ei)return i.RGBA;if(n===Vi)return i.DEPTH_COMPONENT;if(n===Xi)return i.DEPTH_STENCIL;if(n===Kl)return i.RED;if(n===Jl)return i.RED_INTEGER;if(n===Ps)return i.RG;if(n===jl)return i.RG_INTEGER;if(n===Ql)return i.RGBA_INTEGER;if(n===Qo||n===ta||n===ea||n===na)if(o===Ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tc||n===ec||n===nc||n===ic)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sc||n===rc||n===oc||n===ac||n===lc||n===ia||n===cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sc||n===rc)return o===Ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ac)return r.COMPRESSED_R11_EAC;if(n===lc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ia)return r.COMPRESSED_RG11_EAC;if(n===cc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===_c||n===vc||n===yc||n===Mc||n===bc||n===Sc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_c)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ec||n===wc||n===Tc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ec)return o===Ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ac||n===Rc||n===sa||n===Cc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ac)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function u1(i,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,Cu(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,y,S,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),u(g,x),x.isMeshPhysicalMaterial&&d(g,x,v)):x.isMeshMatcapMaterial?(r(g,x),p(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),_(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,y,S):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===yn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===yn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let y=t.get(x),S=y.envMap,v=y.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(h1.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Hp),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,y,S){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*y,g.scale.value=S*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function u(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function d(g,x,y){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===yn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,x){x.matcap&&(g.matcap.value=x.matcap)}function _(g,x){let y=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function f1(i,t,e,n){let s={},r={};function o(y,S){let v=S.program;n.uniformBlockBinding(y,v,s[y.id])}function a(y,S){let v=s[y.id];v===void 0&&(p(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",g));let w=S.program;n.updateUBOMapping(y,w);let M=t.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let S=i.createBuffer(),v=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,v,w),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(y){let S=s[y.id],v=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let M=0,m=v.length;M<m;M++){let E=v[M];if(Array.isArray(E))for(let P=0,R=E.length;P<R;P++)h(E[P],M,P,w);else h(E,M,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,S,v,w){if(u(y,S,v,w)===!0){let M=y.__offset,m=y.value;if(Array.isArray(m)){let E=0;for(let P=0;P<m.length;P++){let R=m[P],F=_(R,!0);f(R,y.__data,E),E+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(m,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function f(y,S,v){typeof y=="number"||typeof y=="boolean"?S[v]=y:y.isMatrix3?(S[v]=y.elements[0],S[v+1]=y.elements[1],S[v+2]=y.elements[2],S[v+3]=0,S[v+4]=y.elements[3],S[v+5]=y.elements[4],S[v+6]=y.elements[5],S[v+7]=0,S[v+8]=y.elements[6],S[v+9]=y.elements[7],S[v+10]=y.elements[8],S[v+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-v),v):y.toArray(S,v)}function u(y,S,v,w){let M=y.value,m=S+"_"+v;if(Array.isArray(M)){w[m]===void 0&&(w[m]=[]);let E=w[m],P=!1;for(let R=0;R<M.length;R++)d(M[R],E,R)===!0&&(P=!0);return P}return d(M,w,m)}function d(y,S,v){if(S[v]===void 0)return typeof y=="number"||typeof y=="boolean"?S[v]=y:ArrayBuffer.isView(y)?S[v]=y.slice():S[v]=y.clone(),!0;{let w=S[v];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return S[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){let S=y.uniforms,v=0,w=16;for(let m=0,E=S.length;m<E;m++){let P=Array.isArray(S[m])?S[m]:[S[m]];for(let R=0,F=P.length;R<F;R++){let k=P[R],A=Array.isArray(k.value)?k.value:[k.value],L=Array.isArray(S[m])||Array.isArray(k.value),C=v;for(let N=0,V=A.length;N<V;N++){let W=A[N],Y=_(W,L),it=v%w,Q=it%Y.boundary,at=it+Q;v+=Q,at!==0&&w-at<Y.storage&&(v+=w-at),N===0&&(C=v),v+=Y.storage}let I=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new I((v-C)/Float32Array.BYTES_PER_ELEMENT),k.__offset=C}}let M=v%w;return M>0&&(v+=w-M),y.__size=v,y.__cache={},this}function _(y,S){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?de("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):de("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(y){let S=y.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function x(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:x}}function p1(){return qi===null&&(qi=new Ws(d1,16,16,Ps,Ui),qi.name="DFG_LUT",qi.minFilter=_n,qi.magFilter=_n,qi.wrapS=Gi,qi.wrapT=Gi,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var Rg,Cg,Pg,Ig,Lg,Dg,Ng,Ug,Fg,Og,Bg,zg,kg,Hg,Gg,Vg,Wg,Xg,qg,Yg,Zg,$g,Kg,Jg,jg,Qg,tx,ex,nx,ix,sx,rx,ox,ax,lx,cx,hx,ux,fx,dx,px,mx,gx,xx,_x,vx,yx,Mx,bx,Sx,Ex,wx,Tx,Ax,Rx,Cx,Px,Ix,Lx,Dx,Nx,Ux,Fx,Ox,Bx,zx,kx,Hx,Gx,Vx,Wx,Xx,qx,Yx,Zx,$x,Kx,Jx,jx,Qx,t_,e_,n_,i_,s_,r_,o_,a_,l_,c_,h_,u_,f_,d_,p_,m_,g_,x_,__,v_,y_,M_,b_,S_,E_,w_,T_,A_,R_,C_,P_,I_,L_,D_,N_,U_,F_,O_,B_,z_,k_,H_,G_,V_,W_,X_,q_,Y_,Z_,$_,K_,J_,j_,Q_,tv,ev,nv,iv,sv,rv,ov,Te,la,Dc,av,fp,lv,Fu,Wt,Yi,Ic,hv,Lp,dp,gv,xv,Dp,Np,_v,vv,yv,Zr,Iv,Up,Fp,Op,Bp,zp,kp,pp,mp,gp,xp,_p,Ou,Bu,zu,Nu,Yr,yy,My,Mp,wy,Lc,Iy,Dy,Uy,Oy,zy,Gy,Hu,Gu,Ky,t1,e1,n1,i1,Pp,oa,Uu,l1,c1,Vu,Wu,h1,Hp,d1,qi,Uc,Fi=bi(()=>{Du();Du();Rg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cg=`#ifdef USE_ALPHAHASH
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
#endif`,Pg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ig=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ng=`#ifdef USE_AOMAP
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
#endif`,Ug=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fg=`#ifdef USE_BATCHING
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
#endif`,Og=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hg=`#ifdef USE_IRIDESCENCE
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
#endif`,Gg=`#ifdef USE_BUMPMAP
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
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jg=`#define PI 3.141592653589793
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
} // validated`,jg=`vec3 transformedNormal = objectNormal;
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
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ex=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ix="gl_FragColor = linearToOutputTexel( gl_FragColor );",sx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rx=`#ifdef USE_ENVMAP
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
#endif`,ox=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ax=`#ifdef USE_ENVMAP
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
#endif`,lx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cx=`#ifdef USE_ENVMAP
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
#endif`,hx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ux=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,px=`#ifdef USE_GRADIENTMAP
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
}`,mx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_x=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vx=`#ifdef USE_ANISOTROPY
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
#endif`,yx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ex=`PhysicalMaterial material;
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
#endif`,wx=`uniform sampler2D dfgLUT;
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
}`,Tx=`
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
#endif`,Ax=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Px=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ux=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ox=`#if defined( USE_POINTS_UV )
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
#endif`,Bx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vx=`#ifdef USE_MORPHTARGETS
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
#endif`,Wx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$x=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kx=`#ifdef USE_NORMALMAP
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
#endif`,Jx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,e_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,n_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,i_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,a_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,l_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,c_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,f_=`float getShadowMask() {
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
}`,d_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,p_=`#ifdef USE_SKINNING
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
#endif`,m_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,g_=`#ifdef USE_SKINNING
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
#endif`,x_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,__=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,M_=`#ifdef USE_TRANSMISSION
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
#endif`,b_=`#ifdef USE_TRANSMISSION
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
#endif`,S_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,A_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,R_=`uniform sampler2D t2D;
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
}`,C_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P_=`uniform float backgroundBlurriness;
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D_=`#include <common>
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
}`,N_=`#if DEPTH_PACKING == 3200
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
}`,U_=`#define DISTANCE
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
}`,F_=`#define DISTANCE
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
}`,O_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z_=`uniform float scale;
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
}`,k_=`uniform vec3 diffuse;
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
}`,H_=`#include <common>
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
}`,G_=`uniform vec3 diffuse;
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
}`,V_=`#define LAMBERT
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
}`,W_=`#define LAMBERT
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
}`,X_=`#define MATCAP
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
}`,q_=`#define MATCAP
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
}`,Y_=`#define NORMAL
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
}`,Z_=`#define NORMAL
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
}`,$_=`#define PHONG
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
}`,K_=`#define PHONG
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
}`,J_=`#define STANDARD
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
}`,j_=`#define STANDARD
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
}`,Q_=`#define TOON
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
}`,tv=`#define TOON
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
}`,ev=`uniform float size;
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
}`,nv=`uniform vec3 diffuse;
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
}`,iv=`#include <common>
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
}`,sv=`uniform vec3 color;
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
}`,rv=`uniform float rotation;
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
}`,ov=`uniform vec3 diffuse;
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
}`,Te={alphahash_fragment:Rg,alphahash_pars_fragment:Cg,alphamap_fragment:Pg,alphamap_pars_fragment:Ig,alphatest_fragment:Lg,alphatest_pars_fragment:Dg,aomap_fragment:Ng,aomap_pars_fragment:Ug,batching_pars_vertex:Fg,batching_vertex:Og,begin_vertex:Bg,beginnormal_vertex:zg,bsdfs:kg,iridescence_fragment:Hg,bumpmap_pars_fragment:Gg,clipping_planes_fragment:Vg,clipping_planes_pars_fragment:Wg,clipping_planes_pars_vertex:Xg,clipping_planes_vertex:qg,color_fragment:Yg,color_pars_fragment:Zg,color_pars_vertex:$g,color_vertex:Kg,common:Jg,defaultnormal_vertex:jg,displacementmap_pars_vertex:Qg,displacementmap_vertex:tx,emissivemap_fragment:ex,emissivemap_pars_fragment:nx,colorspace_fragment:ix,colorspace_pars_fragment:sx,envmap_fragment:rx,envmap_common_pars_fragment:ox,envmap_pars_fragment:ax,envmap_pars_vertex:lx,envmap_physical_pars_fragment:vx,envmap_vertex:cx,fog_vertex:hx,fog_pars_vertex:ux,fog_fragment:fx,fog_pars_fragment:dx,gradientmap_pars_fragment:px,lightmap_pars_fragment:mx,lights_lambert_fragment:gx,lights_lambert_pars_fragment:xx,lights_pars_begin:_x,lights_toon_fragment:yx,lights_toon_pars_fragment:Mx,lights_phong_fragment:bx,lights_phong_pars_fragment:Sx,lights_physical_fragment:Ex,lights_physical_pars_fragment:wx,lights_fragment_begin:Tx,lights_fragment_maps:Ax,lights_fragment_end:Rx,lightprobes_pars_fragment:Cx,logdepthbuf_fragment:Px,logdepthbuf_pars_fragment:Ix,logdepthbuf_pars_vertex:Lx,logdepthbuf_vertex:Dx,map_fragment:Nx,map_pars_fragment:Ux,map_particle_fragment:Fx,map_particle_pars_fragment:Ox,metalnessmap_fragment:Bx,metalnessmap_pars_fragment:zx,morphinstance_vertex:kx,morphcolor_vertex:Hx,morphnormal_vertex:Gx,morphtarget_pars_vertex:Vx,morphtarget_vertex:Wx,normal_fragment_begin:Xx,normal_fragment_maps:qx,normal_pars_fragment:Yx,normal_pars_vertex:Zx,normal_vertex:$x,normalmap_pars_fragment:Kx,clearcoat_normal_fragment_begin:Jx,clearcoat_normal_fragment_maps:jx,clearcoat_pars_fragment:Qx,iridescence_pars_fragment:t_,opaque_fragment:e_,packing:n_,premultiplied_alpha_fragment:i_,project_vertex:s_,dithering_fragment:r_,dithering_pars_fragment:o_,roughnessmap_fragment:a_,roughnessmap_pars_fragment:l_,shadowmap_pars_fragment:c_,shadowmap_pars_vertex:h_,shadowmap_vertex:u_,shadowmask_pars_fragment:f_,skinbase_vertex:d_,skinning_pars_vertex:p_,skinning_vertex:m_,skinnormal_vertex:g_,specularmap_fragment:x_,specularmap_pars_fragment:__,tonemapping_fragment:v_,tonemapping_pars_fragment:y_,transmission_fragment:M_,transmission_pars_fragment:b_,uv_pars_fragment:S_,uv_pars_vertex:E_,uv_vertex:w_,worldpos_vertex:T_,background_vert:A_,background_frag:R_,backgroundCube_vert:C_,backgroundCube_frag:P_,cube_vert:I_,cube_frag:L_,depth_vert:D_,depth_frag:N_,distance_vert:U_,distance_frag:F_,equirect_vert:O_,equirect_frag:B_,linedashed_vert:z_,linedashed_frag:k_,meshbasic_vert:H_,meshbasic_frag:G_,meshlambert_vert:V_,meshlambert_frag:W_,meshmatcap_vert:X_,meshmatcap_frag:q_,meshnormal_vert:Y_,meshnormal_frag:Z_,meshphong_vert:$_,meshphong_frag:K_,meshphysical_vert:J_,meshphysical_frag:j_,meshtoon_vert:Q_,meshtoon_frag:tv,points_vert:ev,points_frag:nv,shadow_vert:iv,shadow_frag:sv,sprite_vert:rv,sprite_frag:ov},la=class extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Co(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ui(5,5,5),r=new di({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:Js});r.uniforms.tEquirect.value=e;let o=new fe(s,r),a=e.minFilter;return e.minFilter===Xn&&(e.minFilter=_n),new kr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Dc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new kr(1,10,null),this._boxMesh=new fe(new ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ls||t.mapping===Cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=up(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=up(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};av=256,fp=256,lv=512,Fu=class{constructor(t){this._cubeMapGenerator=new Dc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ra(6/r),16),av),a=Math.min(2*o,fp),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Nc(o,!1,!1),n.texture.minFilter=_n);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=cv());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ls||t.mapping===Cs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ra(s),fp),lv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Nc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Wt={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new be}},envmap:{envMap:{value:null},envMapRotation:{value:new be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new be},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0},uvTransform:{value:new be}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}}},Yi={basic:{uniforms:Ln([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:Te.meshbasic_vert,fragmentShader:Te.meshbasic_frag},lambert:{uniforms:Ln([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new ae(0)},envMapIntensity:{value:1}}]),vertexShader:Te.meshlambert_vert,fragmentShader:Te.meshlambert_frag},phong:{uniforms:Ln([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Te.meshphong_vert,fragmentShader:Te.meshphong_frag},standard:{uniforms:Ln([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag},toon:{uniforms:Ln([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new ae(0)}}]),vertexShader:Te.meshtoon_vert,fragmentShader:Te.meshtoon_frag},matcap:{uniforms:Ln([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:Te.meshmatcap_vert,fragmentShader:Te.meshmatcap_frag},points:{uniforms:Ln([Wt.points,Wt.fog]),vertexShader:Te.points_vert,fragmentShader:Te.points_frag},dashed:{uniforms:Ln([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Te.linedashed_vert,fragmentShader:Te.linedashed_frag},depth:{uniforms:Ln([Wt.common,Wt.displacementmap]),vertexShader:Te.depth_vert,fragmentShader:Te.depth_frag},normal:{uniforms:Ln([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:Te.meshnormal_vert,fragmentShader:Te.meshnormal_frag},sprite:{uniforms:Ln([Wt.sprite,Wt.fog]),vertexShader:Te.sprite_vert,fragmentShader:Te.sprite_frag},background:{uniforms:{uvTransform:{value:new be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Te.background_vert,fragmentShader:Te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new be}},vertexShader:Te.backgroundCube_vert,fragmentShader:Te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Te.cube_vert,fragmentShader:Te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Te.equirect_vert,fragmentShader:Te.equirect_frag},distance:{uniforms:Ln([Wt.common,Wt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Te.distance_vert,fragmentShader:Te.distance_frag},shadow:{uniforms:Ln([Wt.lights,Wt.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:Te.shadow_vert,fragmentShader:Te.shadow_frag}};Yi.physical={uniforms:Ln([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new be},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new be},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new be},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new be},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new be},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new be}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag};Ic={r:0,b:0,g:0},hv=new Pe,Lp=new be;Lp.set(-1,0,0,0,1,0,0,0,1);dp=256,gv=3,xv=20,Dp=256,Np=16,_v=3,vv=new z,yv=new ae,Zr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Dc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=vv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(yv));let g=new kr(n,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(dp,ra(t))}_fromTexture(t,e){t.mapping===ls||t.mapping===Cs?this._setSize(t.image.length===0?dp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Nc(t,!1,!1),n=Math.log2(t)-gv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Nc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Mv(),this._integrationMaterial=bv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Np);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-_v)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Dp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Sv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};Iv={[ru]:"LINEAR_TONE_MAPPING",[ou]:"REINHARD_TONE_MAPPING",[au]:"CINEON_TONE_MAPPING",[Ko]:"ACES_FILMIC_TONE_MAPPING",[cu]:"AGX_TONE_MAPPING",[hu]:"NEUTRAL_TONE_MAPPING",[lu]:"CUSTOM_TONE_MAPPING"};Up=new vn,Fp=new as(1,1),Op=new Po(1),Bp=new Vs,zp=new vl,kp=new Co,pp=[],mp=[],gp=new Float32Array(16),xp=new Float32Array(9),_p=new Float32Array(4);Ou=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=jv(e.type)}},Bu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_y(e.type)}},zu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Nu=/(\w+)(\])?(\[|\.)?/g;Yr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);vy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};yy=37297,My=0;Mp=new be;wy={[ru]:"Linear",[ou]:"Reinhard",[au]:"Cineon",[Ko]:"ACESFilmic",[cu]:"AgX",[hu]:"Neutral",[lu]:"Custom"};Lc=new z;Iy=/^[ \t]*#include +<([\w\d./]+)>/gm;Dy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Uy={[Ks]:"SHADOWMAP_TYPE_PCF",[Gr]:"SHADOWMAP_TYPE_VSM"};Oy={[Cs]:"ENVMAP_MODE_REFRACTION"};zy={[$o]:"ENVMAP_BLENDING_MULTIPLY",[Bd]:"ENVMAP_BLENDING_MIX",[zd]:"ENVMAP_BLENDING_ADD"};Gy=0,Hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Gu(t),e.set(t,n)),n}},Gu=class{constructor(t){this.id=Gy++,this.code=t,this.usedTimes=0}};Ky=0;t1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e1=`uniform sampler2D shadow_pass;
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
}`,n1=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],i1=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Pp=new Pe,oa=new z,Uu=new z;l1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c1=`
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

}`,Vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Io(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new di({vertexShader:l1,fragmentShader:c1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new On(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wu=class extends Ai{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,_=typeof XRWebGLBinding<"u",g=new Vu,x={},y=e.getContextAttributes(),S=null,v=null,w=[],M=[],m=new Ft,E=null,P=null,R=new Un;R.viewport=new Be;let F=new Un;F.viewport=new Be;let k=[R,F],A=new Xl,L=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let B=w[G];return B===void 0&&(B=new Dr,w[G]=B),B.getTargetRaySpace()},this.getControllerGrip=function(G){let B=w[G];return B===void 0&&(B=new Dr,w[G]=B),B.getGripSpace()},this.getHand=function(G){let B=w[G];return B===void 0&&(B=new Dr,w[G]=B),B.getHandSpace()};function I(G){let B=M.indexOf(G.inputSource);if(B===-1)return;let ot=w[B];ot!==void 0&&(ot.update(G.inputSource,G.frame,c||o),ot.dispatchEvent({type:G.type,data:G.inputSource}))}function N(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",V);for(let G=0;G<w.length;G++){let B=M[G];B!==null&&(M[G]=null,w[G].disconnect(B))}L=null,C=null,g.reset();for(let G in x)delete x[G];if(t.setRenderTarget(S),d=null,u=null,f=null,s=null,v=null,at.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(m.width,m.height,!1),P!==null){let G=P.camera;G.fov=P.fov,G.zoom=P.zoom,G.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&de("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&de("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",N),s.addEventListener("inputsourceschange",V),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,$=null,ht=null;y.depth&&(ht=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=y.stencil?Xi:Vi,$=y.stencil?Qs:Ni);let lt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(lt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new jn(u.textureWidth,u.textureHeight,{format:ei,type:qn,depthTexture:new as(u.textureWidth,u.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ot={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new jn(d.framebufferWidth,d.framebufferHeight,{format:ei,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),at.setContext(s),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(G){for(let B=0;B<G.removed.length;B++){let ot=G.removed[B],$=M.indexOf(ot);$>=0&&(M[$]=null,w[$].disconnect(ot))}for(let B=0;B<G.added.length;B++){let ot=G.added[B],$=M.indexOf(ot);if($===-1){for(let lt=0;lt<w.length;lt++)if(lt>=M.length){M.push(ot),$=lt;break}else if(M[lt]===null){M[lt]=ot,$=lt;break}if($===-1)break}let ht=w[$];ht&&ht.connect(ot)}}function W(G,B){B===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(B.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let B=G.near,ot=G.far;g.texture!==null&&(g.depthNear>0&&(B=g.depthNear),g.depthFar>0&&(ot=g.depthFar)),A.near=F.near=R.near=B,A.far=F.far=R.far=ot,(L!==A.near||C!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),L=A.near,C=A.far),A.layers.mask=G.layers.mask|6,R.layers.mask=A.layers.mask&-5,F.layers.mask=A.layers.mask&-3;let $=G.parent,ht=A.cameras;W(A,$);for(let lt=0;lt<ht.length;lt++)W(ht[lt],$);A.projectionMatrix.copy(R.projectionMatrix),A.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&G.isPerspectiveCamera&&(P={camera:G,fov:G.fov,zoom:G.zoom}),Y(G,A,$)};function Y(G,B,ot){ot===null?G.matrix.copy(B.matrixWorld):(G.matrix.copy(ot.matrixWorld),G.matrix.invert(),G.matrix.multiply(B.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(B.projectionMatrix),G.projectionMatrixInverse.copy(B.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Pr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(G){l=G,u!==null&&(u.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)},this.getCameraTexture=function(G){return x[G]};let it=null;function Q(G,B){if(h=B.getViewerPose(c||o),p=B,h!==null){let ot=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let $=!1;ot.length!==A.cameras.length&&(A.cameras.length=0,$=!0);for(let K=0;K<ot.length;K++){let yt=ot[K],Nt=null;if(d!==null)Nt=d.getViewport(yt);else{let Ot=f.getViewSubImage(u,yt);Nt=Ot.viewport,K===0&&(t.setRenderTargetTextures(v,Ot.colorTexture,Ot.depthStencilTexture),t.setRenderTarget(v))}let Ut=k[K];Ut===void 0&&(Ut=new Un,Ut.layers.enable(K),Ut.viewport=new Be,k[K]=Ut),Ut.matrix.fromArray(yt.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(yt.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),K===0&&(A.matrix.copy(Ut.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),$===!0&&A.cameras.push(Ut)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let K=f.getDepthInformation(ot[0]);K&&K.isValid&&K.texture&&g.init(K,s.renderState)}if(ht&&ht.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let K=0;K<ot.length;K++){let yt=ot[K].camera;if(yt){let Nt=x[yt];Nt||(Nt=new Io,x[yt]=Nt);let Ut=f.getCameraImage(yt);Nt.sourceTexture=Ut}}}}for(let ot=0;ot<w.length;ot++){let $=M[ot],ht=w[ot];$!==null&&ht!==void 0&&ht.update($,B,c||o)}it&&it(G,B),B.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:B}),p=null}let at=new Ip;at.setAnimationLoop(Q),this.setAnimationLoop=function(G){it=G},this.dispose=function(){}}},h1=new Pe,Hp=new be;Hp.set(-1,0,0,0,1,0,0,0,1);d1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;Uc=class{constructor(t={}){let{canvas:e=Kd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=qn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=d,g=new Set([Ql,jl,Jl]),x=new Set([qn,Ni,Wr,Qs,Zl,$l]),y=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,m=[],E=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,k=null,A=null,L=null,C=null;this._outputColorSpace=nn;let I=0,N=0,V=null,W=-1,Y=null,it=new Be,Q=new Be,at=null,G=new ae(0),B=0,ot=e.width,$=e.height,ht=1,lt=null,Z=null,K=new Be(0,0,ot,$),yt=new Be(0,0,ot,$),Nt=!1,Ut=new bs,Ot=new yl,jt=!1,pe=!1,Xt=new Pe,le=new z,re=new Be,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function he(){return V===null?ht:1}let X=n;function xe(T,q){return e.getContext(T,q)}let At,Qt,wt,Ce,Et,oe,D,b,st,vt,dt,Tt,Bt,gt,_t,Ct,qt,H,mt,bt,Rt,zt,kt;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ge,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",Gt,!1),X===null){let q="webgl2";if(X=xe(q,T),X===null)throw xe(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}me()}catch(T){throw e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),_e("WebGLRenderer: "+T.message),T}function me(){At=new wv(X),At.init(),Rt=new a1(X,At),Qt=new pv(X,At,t,Rt),wt=new r1(X,At),Qt.reversedDepthBuffer&&u&&wt.buffers.depth.setReversed(!0),A=X.createFramebuffer(),L=X.createFramebuffer(),C=X.createFramebuffer(),Ce=new Rv(X),Et=new Xy,oe=new o1(X,At,wt,Et,Qt,Rt,Ce),D=new Ev(R),b=new Ag(X),zt=new fv(X,b),st=new Tv(X,b,Ce,zt),vt=new Pv(X,st,b,zt,Ce),H=new Cv(X,Qt,oe),_t=new mv(Et),dt=new Wy(R,D,At,Qt,zt,_t),Tt=new u1(R,Et),Bt=new Yy,gt=new Qy(At),qt=new uv(R,D,wt,vt,p,l),Ct=new s1(R,vt,Qt),kt=new f1(X,Ce,Qt,wt),mt=new dv(X,At,Ce),bt=new Av(X,At,Ce),Ce.programs=dt.programs,R.capabilities=Qt,R.extensions=At,R.properties=Et,R.renderLists=Bt,R.shadowMap=Ct,R.state=wt,R.info=Ce}_!==qn&&(P=new Lv(_,e.width,e.height,a,s,r));let St=new Wu(R,X);this.xr=St,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let T=At.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=At.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(T){T===void 0||T===ht||(ht=T,this.setSize(ot,$,!1))},this.getSize=function(T){return T.set(ot,$)},this.setSize=function(T,q,ut=!0){if(St.isPresenting){de("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=T,$=q,e.width=Math.floor(T*ht),e.height=Math.floor(q*ht),ut===!0&&(e.style.width=T+"px",e.style.height=q+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,q)},this.getDrawingBufferSize=function(T){return T.set(ot*ht,$*ht).floor()},this.setDrawingBufferSize=function(T,q,ut){ot=T,$=q,ht=ut,e.width=Math.floor(T*ut),e.height=Math.floor(q*ut),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,q)},this.setEffects=function(T){if(_===qn){_e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let q=0;q<T.length;q++)if(T[q].isOutputPass===!0){de("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(it)},this.getViewport=function(T){return T.copy(K)},this.setViewport=function(T,q,ut,tt){T.isVector4?K.set(T.x,T.y,T.z,T.w):K.set(T,q,ut,tt),wt.viewport(it.copy(K).multiplyScalar(he()).round())},this.getScissor=function(T){return T.copy(yt)},this.setScissor=function(T,q,ut,tt){T.isVector4?yt.set(T.x,T.y,T.z,T.w):yt.set(T,q,ut,tt),wt.scissor(Q.copy(yt).multiplyScalar(he()).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(T){wt.setScissorTest(Nt=T)},this.setOpaqueSort=function(T){lt=T},this.setTransparentSort=function(T){Z=T},this.getClearColor=function(T){return T.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor(...arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha(...arguments)},this.clear=function(T=!0,q=!0,ut=!0){let tt=0;if(T){let rt=!1;if(V!==null){let Lt=V.texture.format;rt=g.has(Lt)}if(rt){let Lt=V.texture.type,$t=x.has(Lt),Dt=qt.getClearColor(),Vt=qt.getClearAlpha(),ie=Dt.r,ue=Dt.g,Le=Dt.b;$t?(y[0]=ie,y[1]=ue,y[2]=Le,y[3]=Vt,X.clearBufferuiv(X.COLOR,0,y)):(S[0]=ie,S[1]=ue,S[2]=Le,S[3]=Vt,X.clearBufferiv(X.COLOR,0,S))}else tt|=X.COLOR_BUFFER_BIT}q&&(tt|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ut&&(tt|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&X.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),k=T},this.dispose=function(){e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),P!==null&&P.dispose(),qt.dispose(),Bt.dispose(),gt.dispose(),oe.dispose(),Et.dispose(),D.dispose(),vt.dispose(),st.dispose(),zt.dispose(),kt.dispose(),dt.dispose(),St.dispose(),St.removeEventListener("sessionstart",Ta),St.removeEventListener("sessionend",Fs),oi.stop()};function ge(T){T.preventDefault(),wu("WebGLRenderer: Context Lost."),F=!0}function Kt(){wu("WebGLRenderer: Context Restored."),F=!1;let T=Ce.autoReset,q=Ct.enabled,ut=Ct.autoUpdate,tt=Ct.needsUpdate,rt=Ct.type;me(),Ce.autoReset=T,Ct.enabled=q,Ct.autoUpdate=ut,Ct.needsUpdate=tt,Ct.type=rt}function Gt(T){_e("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Se(T){let q=T.target;q.removeEventListener("dispose",Se),hn(q)}function hn(T){wn(T),Et.remove(T)}function wn(T){let q=Et.get(T).programs;q!==void 0&&(q.forEach(function(ut){dt.releaseProgram(ut)}),(T.isShaderMaterial||T.isNodeMaterial)&&dt.releaseShaderCache(T))}this.renderBufferDirect=function(T,q,ut,tt,rt,Lt){q===null&&(q=Ne);let $t=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Dt=Ra(T,q,ut,tt,rt);wt.setMaterial(tt,$t);let Vt=ut.index,ie=1;if(tt.wireframe===!0){if(Vt=st.getWireframeAttribute(ut),Vt===void 0)return;ie=2}let ue=ut.drawRange,Le=ut.attributes.position,te=ue.start*ie,Ee=(ue.start+ue.count)*ie;Lt!==null&&(te=Math.max(te,Lt.start*ie),Ee=Math.min(Ee,(Lt.start+Lt.count)*ie)),Vt!==null?(te=Math.max(te,0),Ee=Math.min(Ee,Vt.count)):Le!=null&&(te=Math.max(te,0),Ee=Math.min(Ee,Le.count));let tn=Ee-te;if(tn<0||tn===1/0)return;zt.setup(rt,tt,Dt,ut,Vt);let Xe,ke=mt;if(Vt!==null&&(Xe=b.get(Vt),ke=bt,ke.setIndex(Xe)),rt.isMesh)tt.wireframe===!0?(wt.setLineWidth(tt.wireframeLinewidth*he()),ke.setMode(X.LINES)):ke.setMode(X.TRIANGLES);else if(rt.isLine){let mn=tt.linewidth;mn===void 0&&(mn=1),wt.setLineWidth(mn*he()),rt.isLineSegments?ke.setMode(X.LINES):rt.isLineLoop?ke.setMode(X.LINE_LOOP):ke.setMode(X.LINE_STRIP)}else rt.isPoints?ke.setMode(X.POINTS):rt.isSprite&&ke.setMode(X.TRIANGLES);if(rt.isBatchedMesh)if(At.get("WEBGL_multi_draw"))ke.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let mn=rt._multiDrawStarts,Jt=rt._multiDrawCounts,An=rt._multiDrawCount,Oe=Vt?b.get(Vt).bytesPerElement:1,U=Et.get(tt).currentProgram.getUniforms();for(let j=0;j<An;j++)U.setValue(X,"_gl_DrawID",j),ke.render(mn[j]/Oe,Jt[j])}else if(rt.isInstancedMesh)ke.renderInstances(te,tn,rt.count);else if(ut.isInstancedBufferGeometry){let mn=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Jt=Math.min(ut.instanceCount,mn);ke.renderInstances(te,tn,Jt)}else ke.render(te,tn)};function Ji(T,q,ut,tt){k!==null&&T.isNodeMaterial&&k.setObject(tt,T),jt===!0&&_t.setState(T,ut,!1),T.transparent===!0&&T.side===Ke&&T.forceSinglePass===!1?(T.side=yn,T.needsUpdate=!0,ms(T,q,tt),T.side=Rs,T.needsUpdate=!0,ms(T,q,tt),T.side=Ke):ms(T,q,tt)}this.compile=function(T,q,ut=null){ut===null&&(ut=T),k!==null&&k.renderStart(T,q,ut),M=gt.get(ut),M.init(q),E.push(M),ut.traverseVisible(function(rt){rt.isLight&&rt.layers.test(q.layers)&&(M.pushLight(rt),rt.castShadow&&M.pushShadow(rt))}),T!==ut&&T.traverseVisible(function(rt){rt.isLight&&rt.layers.test(q.layers)&&(M.pushLight(rt),rt.castShadow&&M.pushShadow(rt))}),M.setupLights(),k!==null&&k.updateLights(M.state.lightsArray),pe=this.localClippingEnabled,jt=_t.init(this.clippingPlanes,pe),jt===!0&&_t.setGlobalState(this.clippingPlanes,q),k!==null&&Ct.render(M.state.shadowsArray,ut,q);let tt=new Set;return T.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let Lt=rt.material;if(Lt)if(Array.isArray(Lt))for(let $t=0;$t<Lt.length;$t++){let Dt=Lt[$t];Ji(Dt,ut,q,rt),tt.add(Dt)}else Ji(Lt,ut,q,rt),tt.add(Lt)}),M=E.pop(),k!==null&&k.renderEnd(),tt},this.compileAsync=function(T,q,ut=null){let tt=this.compile(T,q,ut);return new Promise(rt=>{function Lt(){if(tt.forEach(function($t){let Vt=Et.get($t).currentProgram;(Vt===void 0||Vt.isReady())&&tt.delete($t)}),tt.size===0){rt(T);return}setTimeout(Lt,10)}At.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let yi=null;function Us(T){yi&&yi(T)}function Ta(){oi.stop()}function Fs(){oi.start()}let oi=new Ip;oi.setAnimationLoop(Us),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(T){yi=T,St.setAnimationLoop(T),T===null?oi.stop():oi.start()},St.addEventListener("sessionstart",Ta),St.addEventListener("sessionend",Fs),this.render=function(T,q){if(q!==void 0&&q.isCamera!==!0){_e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;k!==null&&k.renderStart(T,q);let ut=St.enabled===!0&&St.isPresenting===!0,tt=P!==null&&(V===null||ut)&&P.begin(R,V);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(St.cameraAutoUpdate===!0&&St.updateCamera(q),q=St.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,q,V),M=gt.get(T,E.length),M.init(q),M.state.textureUnits=oe.getTextureUnits(),E.push(M),Xt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Ot.setFromArrayCamera(q):Ut.setFromProjectionMatrix(Xt,ci,q.reversedDepth),pe=this.localClippingEnabled,jt=_t.init(this.clippingPlanes,pe),w=Bt.get(T,m.length),w.init(),m.push(w),this.info.render.frame++,St.enabled===!0&&St.isPresenting===!0){let $t=R.xr.getDepthSensingMesh();$t!==null&&ps($t,q,-1/0,R.sortObjects)}ps(T,q,0,R.sortObjects),w.finish(),k!==null&&k.updateLights(M.state.lightsArray),R.sortObjects===!0&&w.sort(lt,Z),Ie=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,Ie&&qt.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),jt===!0&&_t.beginShadows();let rt=M.state.shadowsArray;if(Ct.render(rt,T,q),jt===!0&&_t.endShadows(),(tt&&P.hasRenderPass())===!1){let $t=w.opaque,Dt=w.transmissive;if(M.setupLights(),q.isArrayCamera){let Vt=q.cameras;if(Dt.length>0)for(let ie=0,ue=Vt.length;ie<ue;ie++){let Le=Vt[ie];lr($t,Dt,T,Le)}Ie&&qt.render(T);for(let ie=0,ue=Vt.length;ie<ue;ie++){let Le=Vt[ie];lo(w,T,Le,Le.viewport)}}else Dt.length>0&&lr($t,Dt,T,q),Ie&&qt.render(T),lo(w,T,q)}V!==null&&N===0&&(oe.updateMultisampleRenderTarget(V),oe.updateRenderTargetMipmap(V)),tt&&P.end(R),T.isScene===!0&&T.onAfterRender(R,T,q),zt.resetDefaultState(),W=-1,Y=null,E.pop(),E.length>0?(M=E[E.length-1],oe.setTextureUnits(M.state.textureUnits),jt===!0&&_t.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?w=m[m.length-1]:w=null,k!==null&&k.renderEnd()};function ps(T,q,ut,tt){if(T.visible===!1)return;if(T.layers.test(q.layers)){if(T.isGroup)ut=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(q);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let $t=q.isArrayCamera?Ot:Ut;if(!T.frustumCulled||T.intersectsFrustum($t)){tt&&re.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Xt);let Dt=vt.update(T),Vt=T.material;Vt.visible&&w.push(T,Dt,Vt,ut,re.z,null,q)}}else if(T.isMesh||T.isLine||T.isPoints){let $t=q.isArrayCamera?Ot:Ut;if(!T.frustumCulled||T.intersectsFrustum($t)){let Dt=vt.update(T),Vt=T.material;if(tt&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),re.copy(T.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),re.copy(Dt.boundingSphere.center)),re.applyMatrix4(T.matrixWorld).applyMatrix4(Xt)),Array.isArray(Vt)){let ie=Dt.groups;for(let ue=0,Le=ie.length;ue<Le;ue++){let te=ie[ue],Ee=Vt[te.materialIndex];Ee&&Ee.visible&&w.push(T,Dt,Ee,ut,re.z,te,q)}}else Vt.visible&&w.push(T,Dt,Vt,ut,re.z,null,q)}}}let Lt=T.children;for(let $t=0,Dt=Lt.length;$t<Dt;$t++)ps(Lt[$t],q,ut,tt)}function lo(T,q,ut,tt){let{opaque:rt,transmissive:Lt,transparent:$t}=T;M.setupLightsView(ut),jt===!0&&_t.setGlobalState(R.clippingPlanes,ut),tt&&wt.viewport(it.copy(tt)),rt.length>0&&cr(rt,q,ut),Lt.length>0&&cr(Lt,q,ut),$t.length>0&&cr($t,q,ut),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function lr(T,q,ut,tt){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[tt.id]===void 0){let te=At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[tt.id]=new jn(1,1,{generateMipmaps:!0,type:te?Ui:qn,minFilter:Xn,samples:Math.max(4,Qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Fe.workingColorSpace})}let Lt=M.state.transmissionRenderTarget[tt.id],$t=tt.viewport||it;Lt.setSize($t.z*R.transmissionResolutionScale,$t.w*R.transmissionResolutionScale);let Dt=R.getRenderTarget(),Vt=R.getActiveCubeFace(),ie=R.getActiveMipmapLevel();R.setRenderTarget(Lt),R.getClearColor(G),B=R.getClearAlpha(),B<1&&R.setClearColor(16777215,.5),R.clear(),Ie&&qt.render(ut);let ue=R.toneMapping;R.toneMapping=Wn;let Le=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),M.setupLightsView(tt),jt===!0&&_t.setGlobalState(R.clippingPlanes,tt),cr(T,ut,tt),oe.updateMultisampleRenderTarget(Lt),oe.updateRenderTargetMipmap(Lt),At.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Ee=0,tn=q.length;Ee<tn;Ee++){let Xe=q[Ee],{object:ke,geometry:mn,material:Jt,group:An}=Xe;if(Jt.side===Ke&&ke.layers.test(tt.layers)){let Oe=Jt.side;Jt.side=yn,Jt.needsUpdate=!0,Aa(ke,ut,tt,mn,Jt,An),Jt.side=Oe,Jt.needsUpdate=!0,te=!0}}te===!0&&(oe.updateMultisampleRenderTarget(Lt),oe.updateRenderTargetMipmap(Lt))}R.setRenderTarget(Dt,Vt,ie),R.setClearColor(G,B),Le!==void 0&&(tt.viewport=Le),R.toneMapping=ue}function cr(T,q,ut){let tt=q.isScene===!0?q.overrideMaterial:null;for(let rt=0,Lt=T.length;rt<Lt;rt++){let $t=T[rt],{object:Dt,geometry:Vt,group:ie}=$t,ue=$t.material;ue.allowOverride===!0&&tt!==null&&(ue=tt),Dt.layers.test(ut.layers)&&Aa(Dt,q,ut,Vt,ue,ie)}}function Aa(T,q,ut,tt,rt,Lt){k!==null&&rt.isNodeMaterial&&k.setObject(T,rt),T.onBeforeRender(R,q,ut,tt,rt,Lt),T.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),rt.onBeforeRender(R,q,ut,tt,T,Lt),rt.transparent===!0&&rt.side===Ke&&rt.forceSinglePass===!1?(rt.side=yn,rt.needsUpdate=!0,R.renderBufferDirect(ut,q,tt,rt,T,Lt),rt.side=Rs,rt.needsUpdate=!0,R.renderBufferDirect(ut,q,tt,rt,T,Lt),rt.side=Ke):R.renderBufferDirect(ut,q,tt,rt,T,Lt),T.onAfterRender(R,q,ut,tt,rt,Lt)}function hr(T){let q=0;for(let ut of T)ut.texture!==null&&q++;return q}function ms(T,q,ut){q.isScene!==!0&&(q=Ne);let tt=Et.get(T),rt=M.state.lights,Lt=M.state.shadowsArray,$t=rt.state.version,Dt=dt.getParameters(T,rt.state,Lt,q,ut,M.state.lightProbeGridArray),Vt=dt.getProgramCacheKey(Dt),ie=tt.programs;tt.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?q.environment:null,tt.fog=q.fog;let ue=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;tt.envMap=D.get(T.envMap||tt.environment,ue),tt.envMapRotation=tt.environment!==null&&T.envMap===null?q.environmentRotation:T.envMapRotation,ie===void 0&&(T.addEventListener("dispose",Se),ie=new Map,tt.programs=ie,tt.programVariants=new Map);let Le=ie.get(Vt);if(Le!==void 0){if(tt.currentProgram===Le&&tt.lightsStateVersion===$t)return ji(T,Dt),Le}else Dt.uniforms=dt.getUniforms(T),k!==null&&T.isNodeMaterial&&k.build(T,ut,Dt),T.onBeforeCompile(Dt,R),Le=dt.acquireProgram(Dt,Vt),ie.set(Vt,Le),tt.uniforms=Dt.uniforms;let te=tt.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(te.clippingPlanes=_t.uniform),ji(T,Dt),tt.needsLights=gh(T),tt.lightsStateVersion=$t,tt.needsLights&&(te.ambientLightColor.value=rt.state.ambient,te.sunLights.value=rt.state.sun,te.sunLightShadows.value=rt.state.sunShadow,te.directionalLights.value=rt.state.directional,te.directionalLightShadows.value=rt.state.directionalShadow,te.spotLights.value=rt.state.spot,te.spotLightShadows.value=rt.state.spotShadow,te.rectAreaLights.value=rt.state.rectArea,te.ltc_1.value=rt.state.rectAreaLTC1,te.ltc_2.value=rt.state.rectAreaLTC2,te.pointLights.value=rt.state.point,te.pointLightShadows.value=rt.state.pointShadow,te.hemisphereLights.value=rt.state.hemi,te.sunShadowMatrix.value=rt.state.sunShadowMatrix,te.sunShadowCascade.value=rt.state.sunShadowCascade,te.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,te.spotLightMatrix.value=rt.state.spotLightMatrix,te.spotLightMap.value=rt.state.spotLightMap,te.pointShadowMatrix.value=rt.state.pointShadowMatrix),tt.numLightProbeGrids=hr(M.state.lightProbeGridArray),tt.currentProgram=Le,tt.uniformsList=null,Le}function mh(T,q,ut,tt,rt){let Lt=Et.get(T),$t=Lt.currentProgram.id+","+tt+","+rt,Dt=Lt.programVariants.get($t);return Dt===void 0?(Dt=ms(T,q,ut),Lt.programVariants.set($t,Dt)):(Lt.currentProgram=Dt,Lt.uniformsList=null,Lt.outputColorSpace=tt,Lt.toneMapping=rt),Dt}function ur(T){if(T.uniformsList===null){let q=T.currentProgram.getUniforms();T.uniformsList=Yr.seqWithValue(q.seq,T.uniforms)}return T.uniformsList}function ji(T,q){let ut=Et.get(T);ut.outputColorSpace=q.outputColorSpace,ut.batching=q.batching,ut.batchingColor=q.batchingColor,ut.instancing=q.instancing,ut.instancingColor=q.instancingColor,ut.instancingMorph=q.instancingMorph,ut.skinning=q.skinning,ut.morphTargets=q.morphTargets,ut.morphNormals=q.morphNormals,ut.morphColors=q.morphColors,ut.morphTargetsCount=q.morphTargetsCount,ut.numClippingPlanes=q.numClippingPlanes,ut.numIntersection=q.numClipIntersection,ut.vertexAlphas=q.vertexAlphas,ut.vertexTangents=q.vertexTangents,ut.toneMapping=q.toneMapping}function Ra(T,q,ut,tt,rt){q.isScene!==!0&&(q=Ne),oe.resetTextureUnits();let Lt=q.fog,$t=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?q.environment:null,Dt=V===null?R.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Fe.workingColorSpace,Vt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,ie=D.get(tt.envMap||$t,Vt),ue=tt.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,Le=!!ut.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),te=!!ut.morphAttributes.position,Ee=!!ut.morphAttributes.normal,tn=!!ut.morphAttributes.color,Xe=Wn;tt.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Xe=R.toneMapping);let ke=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,mn=ke!==void 0?ke.length:0,Jt=Et.get(tt),An=M.state.lights;if(jt===!0&&(pe===!0||T!==Y)){let ft=T===Y&&tt.id===W;_t.setState(tt,T,ft)}let Oe=!1,U=!1;tt.version===Jt.__version?Jt.needsLights&&Jt.lightsStateVersion!==An.state.version||rt.isBatchedMesh&&Jt.batching===!1||!rt.isBatchedMesh&&Jt.batching===!0||rt.isBatchedMesh&&Jt.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&Jt.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&Jt.instancing===!1||!rt.isInstancedMesh&&Jt.instancing===!0||rt.isSkinnedMesh&&Jt.skinning===!1||!rt.isSkinnedMesh&&Jt.skinning===!0||rt.isInstancedMesh&&Jt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&Jt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&Jt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&Jt.instancingMorph===!1&&rt.morphTexture!==null||Jt.envMap!==ie||tt.fog===!0&&Jt.fog!==Lt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==_t.numPlanes||Jt.numIntersection!==_t.numIntersection)||Jt.vertexAlphas!==ue||Jt.vertexTangents!==Le||Jt.morphTargets!==te||Jt.morphNormals!==Ee||Jt.morphColors!==tn||Jt.morphTargetsCount!==mn||Jt.numLightProbeGrids!==hr(M.state.lightProbeGridArray)?Oe=!0:(Jt.outputColorSpace!==Dt||Jt.toneMapping!==Xe)&&(U=!0):(Oe=!0,Jt.__version=tt.version);let j=Jt.currentProgram;(Oe===!0||U===!0)&&(j=U===!0?mh(tt,q,rt,Dt,Xe):ms(tt,q,rt),k&&tt.isNodeMaterial&&k.onUpdateProgram(tt,j,Jt));let nt=!1,O=!1,et=!1,J=j.getUniforms(),pt=Jt.uniforms;if(wt.useProgram(j.program)&&(nt=!0,O=!0,et=!0),tt.id!==W&&(W=tt.id,O=!0),nt||Y!==T){wt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),J.setValue(X,"projectionMatrix",T.projectionMatrix),J.setValue(X,"viewMatrix",T.matrixWorldInverse);let Mt=J.map.cameraPosition;Mt!==void 0&&Mt.setValue(X,le.setFromMatrixPosition(T.matrixWorld)),Qt.logarithmicDepthBuffer&&J.setValue(X,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&J.setValue(X,"isOrthographic",T.isOrthographicCamera===!0),Y!==T&&(Y=T,O=!0,et=!0)}if(Jt.needsLights&&(An.state.sunShadowMap.length>0&&J.setValue(X,"sunShadowMap",An.state.sunShadowMap,oe),An.state.directionalShadowMap.length>0&&J.setValue(X,"directionalShadowMap",An.state.directionalShadowMap,oe),An.state.spotShadowMap.length>0&&J.setValue(X,"spotShadowMap",An.state.spotShadowMap,oe),An.state.pointShadowMap.length>0&&J.setValue(X,"pointShadowMap",An.state.pointShadowMap,oe)),rt.isSkinnedMesh){J.setOptional(X,rt,"bindMatrix"),J.setOptional(X,rt,"bindMatrixInverse");let ft=rt.skeleton;ft&&(ft.boneTexture===null&&ft.computeBoneTexture(),J.setValue(X,"boneTexture",ft.boneTexture,oe))}rt.isBatchedMesh&&(J.setOptional(X,rt,"batchingTexture"),J.setValue(X,"batchingTexture",rt._matricesTexture,oe),J.setOptional(X,rt,"batchingIdTexture"),J.setValue(X,"batchingIdTexture",rt._indirectTexture,oe),J.setOptional(X,rt,"batchingColorTexture"),rt._colorsTexture!==null&&J.setValue(X,"batchingColorTexture",rt._colorsTexture,oe));let ct=ut.morphAttributes;if((ct.position!==void 0||ct.normal!==void 0||ct.color!==void 0)&&H.update(rt,ut,j),(O||Jt.receiveShadow!==rt.receiveShadow)&&(Jt.receiveShadow=rt.receiveShadow,J.setValue(X,"receiveShadow",rt.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&q.environment!==null&&(pt.envMapIntensity.value=q.environmentIntensity),pt.dfgLUT!==void 0&&(pt.dfgLUT.value=p1()),O){if(J.setValue(X,"toneMappingExposure",R.toneMappingExposure),Jt.needsLights&&Os(pt,et),Lt&&tt.fog===!0&&Tt.refreshFogUniforms(pt,Lt),Tt.refreshMaterialUniforms(pt,tt,ht,$,M.state.transmissionRenderTarget[T.id]),Jt.needsLights&&Jt.numLightProbeGrids>0){let ft=v,Mt=0;for(let xt of M.state.lightProbeGridArray)xt.texture!==null&&(ft.textures[Mt]=xt.texture,ft.min[Mt]=xt.boundingBox.min,ft.max[Mt]=xt.boundingBox.max,ft.resolution[Mt]=xt.resolution,ft.intensity[Mt]=xt.intensity,Mt++);for(let xt in ft)ft[xt].length=Mt;pt.probesSH.value=ft.textures,pt.probesMin.value=ft.min,pt.probesMax.value=ft.max,pt.probesResolution.value=ft.resolution,pt.probesIntensity.value=ft.intensity}Yr.upload(X,ur(Jt),pt,oe)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Yr.upload(X,ur(Jt),pt,oe),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&J.setValue(X,"center",rt.center),J.setValue(X,"modelViewMatrix",rt.modelViewMatrix),J.setValue(X,"normalMatrix",rt.normalMatrix),J.setValue(X,"modelMatrix",rt.matrixWorld),tt.uniformsGroups!==void 0){let ft=tt.uniformsGroups;for(let Mt=0,xt=ft.length;Mt<xt;Mt++){let Ht=ft[Mt];kt.update(Ht,j),kt.bind(Ht,j)}}return j}function Os(T,q){T.ambientLightColor.needsUpdate=q,T.sunLights.needsUpdate=q,T.sunLightShadows.needsUpdate=q,T.directionalLights.needsUpdate=q,T.directionalLightShadows.needsUpdate=q,T.pointLights.needsUpdate=q,T.pointLightShadows.needsUpdate=q,T.spotLights.needsUpdate=q,T.spotLightShadows.needsUpdate=q,T.rectAreaLights.needsUpdate=q,T.hemisphereLights.needsUpdate=q}function gh(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(T,q,ut){let tt=Et.get(T);tt.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),Et.get(T.texture).__webglTexture=q,Et.get(T.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:ut,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,q){let ut=Et.get(T);ut.__webglFramebuffer=q,ut.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(T,q=0,ut=0){V=T,I=q,N=ut;let tt=null,rt=!1,Lt=!1;if(T){let Dt=Et.get(T);if(Dt.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(X.FRAMEBUFFER,Dt.__webglFramebuffer),it.copy(T.viewport),Q.copy(T.scissor),at=T.scissorTest,wt.viewport(it),wt.scissor(Q),wt.setScissorTest(at),W=-1;return}else if(Dt.__webglFramebuffer===void 0)oe.setupRenderTarget(T);else if(Dt.__hasExternalTextures)oe.rebindTextures(T,Et.get(T.texture).__webglTexture,Et.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ue=T.depthTexture;if(Dt.__boundDepthTexture!==ue){if(ue!==null&&Et.has(ue)&&(T.width!==ue.image.width||T.height!==ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(T)}}let Vt=T.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Lt=!0);let ie=Et.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ie[q])?tt=ie[q][ut]:tt=ie[q],rt=!0):T.samples>0&&oe.useMultisampledRTT(T)===!1?tt=Et.get(T).__webglMultisampledFramebuffer:Array.isArray(ie)?tt=ie[ut]:tt=ie,it.copy(T.viewport),Q.copy(T.scissor),at=T.scissorTest}else it.copy(K).multiplyScalar(ht).round(),Q.copy(yt).multiplyScalar(ht).round(),at=Nt;if(ut!==0&&(tt=A),wt.bindFramebuffer(X.FRAMEBUFFER,tt)&&wt.drawBuffers(T,tt),wt.viewport(it),wt.scissor(Q),wt.setScissorTest(at),rt){let Dt=Et.get(T.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+q,Dt.__webglTexture,ut)}else if(Lt){let Dt=q;for(let Vt=0;Vt<T.textures.length;Vt++){let ie=Et.get(T.textures[Vt]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Vt,ie.__webglTexture,ut,Dt)}}else if(T!==null&&ut!==0){let Dt=Et.get(T.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Dt.__webglTexture,ut)}W=-1};function gs(T){let q=Et.get(T);return(q.__readFormat!==T.format||q.__readType!==T.type)&&(q.__readFormat=T.format,q.__readType=T.type,q.__formatReadable=Qt.textureFormatReadable(T.format),q.__typeReadable=Qt.textureTypeReadable(T.type)),q}this.readRenderTargetPixels=function(T,q,ut,tt,rt,Lt,$t,Dt=0){if(!(T&&T.isWebGLRenderTarget)){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=Et.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&$t!==void 0&&(Vt=Vt[$t]),Array.isArray(Vt)&&(Vt=Vt[0]),Vt){let ie=wt.getBoundFramebuffer(X.READ_FRAMEBUFFER);wt.bindFramebuffer(X.READ_FRAMEBUFFER,Vt);try{let ue=T.textures[Dt],Le=ue.format,te=ue.type;T.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Dt);let Ee=gs(ue);if(Ee.__formatReadable===!1){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=T.width-tt&&ut>=0&&ut<=T.height-rt&&X.readPixels(q,ut,tt,rt,Rt.convert(Le),Rt.convert(te),Lt)}finally{wt.bindFramebuffer(X.READ_FRAMEBUFFER,ie)}}},this.readRenderTargetPixelsAsync=async function(T,q,ut,tt,rt,Lt,$t,Dt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=Et.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&$t!==void 0&&(Vt=Vt[$t]),Array.isArray(Vt)&&(Vt=Vt[0]),Vt)if(q>=0&&q<=T.width-tt&&ut>=0&&ut<=T.height-rt){let ie=wt.getBoundFramebuffer(X.READ_FRAMEBUFFER);wt.bindFramebuffer(X.READ_FRAMEBUFFER,Vt);let ue=T.textures[Dt],Le=ue.format,te=ue.type;T.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Dt);let Ee=gs(ue);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tn=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,tn),X.bufferData(X.PIXEL_PACK_BUFFER,Lt.byteLength,X.STREAM_READ),X.readPixels(q,ut,tt,rt,Rt.convert(Le),Rt.convert(te),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),wt.bindFramebuffer(X.READ_FRAMEBUFFER,ie);let Xe=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await jd(X,Xe,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,tn),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Lt),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(tn),X.deleteSync(Xe),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,q=null,ut=0){let tt=Math.pow(2,-ut),rt=Math.floor(T.image.width*tt),Lt=Math.floor(T.image.height*tt),$t=q!==null?q.x:0,Dt=q!==null?q.y:0;oe.setTexture2D(T,0),wt.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,ut,0,0,$t,Dt,rt,Lt),wt.unbindTexture()},this.copyTextureToTexture=function(T,q,ut=null,tt=null,rt=0,Lt=0){let $t,Dt,Vt,ie,ue,Le,te,Ee,tn,Xe=T.isCompressedTexture?T.mipmaps[Lt]:T.image;if(ut!==null)$t=ut.max.x-ut.min.x,Dt=ut.max.y-ut.min.y,Vt=ut.isBox3?ut.max.z-ut.min.z:1,ie=ut.min.x,ue=ut.min.y,Le=ut.isBox3?ut.min.z:0;else{let J=Math.pow(2,-rt);$t=Math.floor(T.width*J),Dt=Math.floor(T.height*J),T.isDataArrayTexture?Vt=Xe.depth:T.isData3DTexture?Vt=Math.floor(Xe.depth*J):Vt=1,ie=0,ue=0,Le=0}tt!==null?(te=tt.x,Ee=tt.y,tn=tt.z):(te=0,Ee=0,tn=0);let ke=Rt.convert(q.format),mn=Rt.convert(q.type),Jt;q.isData3DTexture?(oe.setTexture3D(q,0),Jt=X.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(oe.setTexture2DArray(q,0),Jt=X.TEXTURE_2D_ARRAY):(oe.setTexture2D(q,0),Jt=X.TEXTURE_2D),wt.activeTexture(X.TEXTURE0),wt.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,q.flipY),wt.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),wt.pixelStorei(X.UNPACK_ALIGNMENT,q.unpackAlignment);let An=wt.getParameter(X.UNPACK_ROW_LENGTH),Oe=wt.getParameter(X.UNPACK_IMAGE_HEIGHT),U=wt.getParameter(X.UNPACK_SKIP_PIXELS),j=wt.getParameter(X.UNPACK_SKIP_ROWS),nt=wt.getParameter(X.UNPACK_SKIP_IMAGES);wt.pixelStorei(X.UNPACK_ROW_LENGTH,Xe.width),wt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Xe.height),wt.pixelStorei(X.UNPACK_SKIP_PIXELS,ie),wt.pixelStorei(X.UNPACK_SKIP_ROWS,ue),wt.pixelStorei(X.UNPACK_SKIP_IMAGES,Le);let O=T.isDataArrayTexture||T.isData3DTexture,et=q.isDataArrayTexture||q.isData3DTexture;if(T.isDepthTexture){let J=Et.get(T),pt=Et.get(q),ct=Et.get(J.__renderTarget),ft=Et.get(pt.__renderTarget);wt.bindFramebuffer(X.READ_FRAMEBUFFER,ct.__webglFramebuffer),wt.bindFramebuffer(X.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let Mt=0;Mt<Vt;Mt++)O&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Et.get(T).__webglTexture,rt,Le+Mt),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Et.get(q).__webglTexture,Lt,tn+Mt)),X.blitFramebuffer(ie,ue,ie+$t,ue+Dt,te,Ee,te+$t,Ee+Dt,X.DEPTH_BUFFER_BIT,X.NEAREST);wt.bindFramebuffer(X.READ_FRAMEBUFFER,null),wt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(rt!==0||T.isRenderTargetTexture||Et.has(T)){let J=Et.get(T),pt=Et.get(q);wt.bindFramebuffer(X.READ_FRAMEBUFFER,L),wt.bindFramebuffer(X.DRAW_FRAMEBUFFER,C);for(let ct=0;ct<Vt;ct++)O?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,J.__webglTexture,rt,Le+ct):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,J.__webglTexture,rt),et?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,pt.__webglTexture,Lt,tn+ct):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,pt.__webglTexture,Lt),rt!==0?X.blitFramebuffer(ie,ue,ie+$t,ue+Dt,te,Ee,te+$t,Ee+Dt,X.COLOR_BUFFER_BIT,X.NEAREST):et?X.copyTexSubImage3D(Jt,Lt,te,Ee,tn+ct,ie,ue,$t,Dt):X.copyTexSubImage2D(Jt,Lt,te,Ee,ie,ue,$t,Dt);wt.bindFramebuffer(X.READ_FRAMEBUFFER,null),wt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else et?T.isDataTexture||T.isData3DTexture?X.texSubImage3D(Jt,Lt,te,Ee,tn,$t,Dt,Vt,ke,mn,Xe.data):q.isCompressedArrayTexture?X.compressedTexSubImage3D(Jt,Lt,te,Ee,tn,Xe.width,Xe.height,Vt,ke,Xe.data):X.texSubImage3D(Jt,Lt,te,Ee,tn,$t,Dt,Vt,ke,mn,Xe):T.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Lt,te,Ee,$t,Dt,ke,mn,Xe.data):T.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Lt,te,Ee,Xe.width,Xe.height,ke,Xe.data):X.texSubImage2D(X.TEXTURE_2D,Lt,te,Ee,$t,Dt,ke,mn,Xe);wt.pixelStorei(X.UNPACK_ROW_LENGTH,An),wt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Oe),wt.pixelStorei(X.UNPACK_SKIP_PIXELS,U),wt.pixelStorei(X.UNPACK_SKIP_ROWS,j),wt.pixelStorei(X.UNPACK_SKIP_IMAGES,nt),Lt===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&X.generateMipmap(Jt),wt.unbindTexture()},this.initRenderTarget=function(T){Et.get(T).__webglFramebuffer===void 0&&oe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?oe.setTextureCube(T,0):T.isData3DTexture?oe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?oe.setTexture2DArray(T,0):oe.setTexture2D(T,0),wt.unbindTexture()},this.resetState=function(){I=0,N=0,V=null,wt.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Fe._getUnpackColorSpace()}}});function g1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function x1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function _1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Wp),this.state=ze.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function v1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case pi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ze.DOLLY;break;case pi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ze.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ze.ROTATE}break;case pi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ze.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ze.PAN}break;default:this.state=ze.NONE}this.state!==ze.NONE&&this.dispatchEvent(qu)}function y1(i){switch(this.state){case ze.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ze.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ze.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function M1(i){this.enabled===!1||this.enableZoom===!1||this.state!==ze.NONE||(i.preventDefault(),this.dispatchEvent(qu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Wp))}function b1(i){this.enabled!==!1&&this._handleKeyDown(i)}function S1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Di.ROTATE:if(this.enableRotate===!1){this.state=ze.NONE;break}this._handleTouchStartRotate(i),this.state=ze.TOUCH_ROTATE;break;case Di.PAN:if(this.enablePan===!1){this.state=ze.NONE;break}this._handleTouchStartPan(i),this.state=ze.TOUCH_PAN;break;default:this.state=ze.NONE}break;case 2:switch(this.touches.TWO){case Di.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ze.TOUCH_DOLLY_PAN;break;case Di.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ze.TOUCH_DOLLY_ROTATE;break;default:this.state=ze.NONE}break;default:this.state=ze.NONE}this.state!==ze.NONE&&this.dispatchEvent(qu)}function E1(i){switch(this._trackPointer(i),this.state){case ze.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ze.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ze.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ze.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ze.NONE}}function w1(i){this.enabled!==!1&&i.preventDefault()}function T1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function A1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Gp,qu,Wp,Bc,Vp,m1,Sn,Yn,ze,Xu,zc,Xp=bi(()=>{Fi();Gp={type:"change"},qu={type:"start"},Wp={type:"end"},Bc=new Ms,Vp=new Nn,m1=Math.cos(70*Pc.DEG2RAD),Sn=new z,Yn=2*Math.PI,ze={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Xu=1e-6,zc=class extends Yo{constructor(t,e=null){super(t,e),this.state=ze.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:pi.ROTATE,MIDDLE:pi.DOLLY,RIGHT:pi.PAN},this.touches={ONE:Di.ROTATE,TWO:Di.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new qe,this._lastTargetPosition=new z,this._quat=new qe().setFromUnitVectors(t.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Hr,this._sphericalDelta=new Hr,this._scale=1,this._panOffset=new z,this._rotateStart=new Ft,this._rotateEnd=new Ft,this._rotateDelta=new Ft,this._panStart=new Ft,this._panEnd=new Ft,this._panDelta=new Ft,this._dollyStart=new Ft,this._dollyEnd=new Ft,this._dollyDelta=new Ft,this._dollyDirection=new z,this._mouse=new Ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=x1.bind(this),this._onPointerDown=g1.bind(this),this._onPointerUp=_1.bind(this),this._onContextMenu=w1.bind(this),this._onMouseWheel=M1.bind(this),this._onKeyDown=b1.bind(this),this._onTouchStart=S1.bind(this),this._onTouchMove=E1.bind(this),this._onMouseDown=v1.bind(this),this._onMouseMove=y1.bind(this),this._interceptControlDown=T1.bind(this),this._interceptControlUp=A1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ze.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Gp),this.update(),this.state=ze.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Sn.copy(e).sub(this.target),Sn.applyQuaternion(this._quat),this._spherical.setFromVector3(Sn),this.autoRotate&&this.state===ze.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Yn:n>Math.PI&&(n-=Yn),s<-Math.PI?s+=Yn:s>Math.PI&&(s-=Yn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Sn.setFromSpherical(this._spherical),Sn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Sn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new z(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new z(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Bc.origin.copy(this.object.position),Bc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Bc.direction))<m1?this.object.lookAt(this.target):(Vp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Bc.intersectPlane(Vp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Xu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Xu||this._lastTargetPosition.distanceToSquared(this.target)>Xu?(this.dispatchEvent(Gp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Yn/60*this.autoRotateSpeed*t:Yn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Sn.setFromMatrixColumn(e,0),Sn.multiplyScalar(-t),this._panOffset.add(Sn)}_panUp(t,e){this.screenSpacePanning===!0?Sn.setFromMatrixColumn(e,1):(Sn.setFromMatrixColumn(e,0),Sn.crossVectors(this.object.up,Sn)),Sn.multiplyScalar(t),this._panOffset.add(Sn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Sn.copy(s).sub(this.target);let r=Sn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ft,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});var Yu,kc,Jr,Zu,Hc,qp=bi(()=>{Fi();Xp();Yu=new Nn,kc=new $s,Jr=new Ft,Zu=new z,Hc=class extends zc{constructor(t,e){super(t,e),this.screenSpacePanning=!1,this.mouseButtons={LEFT:pi.PAN,MIDDLE:pi.DOLLY,RIGHT:pi.ROTATE},this.touches={ONE:Di.PAN,TWO:Di.DOLLY_ROTATE},this._panWorldStart=new z}_handleMouseDownPan(t){if(super._handleMouseDownPan(t),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;Yu.setFromNormalAndCoplanarPoint(this.object.up,this.target);let n=this.domElement.getBoundingClientRect();Jr.x=(t.clientX-n.left)/n.width*2-1,Jr.y=-((t.clientY-n.top)/n.height)*2+1,kc.setFromCamera(Jr,this.object),kc.ray.intersectPlane(Yu,this._panWorldStart)}_handleMouseMovePan(t){if(this.screenSpacePanning===!0){super._handleMouseMovePan(t);return}let n=this.domElement.getBoundingClientRect();Jr.x=(t.clientX-n.left)/n.width*2-1,Jr.y=-((t.clientY-n.top)/n.height)*2+1,kc.setFromCamera(Jr,this.object),kc.ray.intersectPlane(Yu,Zu)&&(Zu.sub(this._panWorldStart),this._panOffset.copy(Zu).negate(),this.update())}}});function R1(){let t=new Uint8Array(262144),e=h=>h*h*(3-2*h),n=(h,f)=>{let u=new Float32Array(h*h);for(let d=0;d<u.length;d++)u[d]=En(d%h,d/h|0,f);return(d,p)=>{d*=h/256,p*=h/256;let _=d|0,g=p|0,x=e(d-_),y=e(p-g),S=_%h,v=(_+1)%h,w=g%h*h,M=(g+1)%h*h;return(u[w+S]*(1-x)+u[w+v]*x)*(1-y)+(u[M+S]*(1-x)+u[M+v]*x)*y}},s=[[4,.5],[9,.27],[21,.15],[47,.08]].map(([h,f],u)=>[n(h,u),f]),r=[[32,.3],[64,.35],[128,.35]].map(([h,f],u)=>[n(h,u+9),f]),o=[[5,.6],[13,.4]].map(([h,f],u)=>[n(h,u+20),f]),a=(h,f,u)=>{let d=0;for(let[p,_]of h)d+=p(f,u)*_;return d},l=h=>Math.max(0,Math.min(255,h*255));for(let h=0;h<256;h++)for(let f=0;f<256;f++){let u=(h*256+f)*4;t[u]=l((a(s,f,h)-.5)*1.5+.5),t[u+1]=l((a(r,f,h)-.5)*1.5+.5),t[u+2]=l(Math.pow(1-Math.min(1,Math.abs(a(o,f,h)-.5)*9),6)),t[u+3]=En(f,h,77)*255}let c=new Ws(t,256,256);return c.wrapS=c.wrapT=rs,c.magFilter=_n,c.minFilter=Xn,c.generateMipmaps=!0,c.anisotropy=4,c.needsUpdate=!0,c}function Zp(){return new di({side:yn,depthWrite:!1,fog:!1,uniforms:{uNz:se.nz,top:se.top,bot:se.bot,sd:se.sunD,sc:se.sunC,ng:se.night,tm:{value:0},uSky:se.sky,uSk:se.sk,uSu:se.su,hd:{value:0}},vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform sampler2D uNz;uniform vec3 top,bot,sd,sc;uniform float ng,tm,uSk,uSu,hd;uniform sampler2D uSky;
void main(){vec3 d=normalize(p);
if(uSk>.5){float e=asin(clamp(d.y,-1.,1.))*57.2958;vec3 c=textureLod(uSky,vec2(atan(d.x,-d.z)*.159155+uSu,(max(e,-5.)+5.625)/95.625),0.).rgb;float hz=1.-smoothstep(-.5,9.,e);float sg=pow(max(0.,dot(normalize(d.xz+1e-5),normalize(sd.xz))),5.);
c=mix(vec3(dot(c,vec3(.3,.6,.1))),c,1.12)*vec3(1.06,1.16,1.17);c=mix(c,mix(bot,min(vec3(1.),bot*.55+sc*.5),sg*.55),hz*.85);c+=hd*pow(max(vec3(0.),c-.55),vec3(1.4))*14.;gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
return;}
float h=clamp(d.y,0.,1.);vec3 c=mix(bot,top,pow(clamp(h*1.6,0.,1.),.55));float s=max(0.,dot(d,sd));
c+=sc*(pow(s,900.)*3.+pow(s,60.)*.16+pow(s,7.)*.10)*(1.-ng*.75);
vec2 q=d.xz/(h+.16);float n=texture2D(uNz,q*.055+tm*.0006).r*.62+texture2D(uNz,q*.19-tm*.0009).r*.28+texture2D(uNz,q*.6).g*.10;
float k=smoothstep(.54,.78,n)*smoothstep(.015,.22,h),lit=smoothstep(.85,.5,n)*.5+.5;
c=mix(c,mix(bot*.82,sc*.55+bot*.5,lit)*(1.-ng*.72),k*.78);
if(ng>.6){float t=texture2D(uNz,d.xz/(h+.4)*1.9).a;c+=vec3(.8)*smoothstep(.985,1.,t)*h*(1.-k);}
gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`})}function $p(){let i=new $e({color:16777215});return i.onBeforeCompile=t=>{gi(t),ha(t),ca(t),t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`vec3 nb_=vec3(-9.);
#include <map_fragment>
{vec3 vWNr=normalize((vec4(vNormal,0.)*viewMatrix).xyz);vec2 p=vGW.xz;float d=length(vViewPosition),nr=1.-smoothstep(25.,170.,d);vec4 a=texture2D(uNz,p/83.),b=texture2D(uNz,p/11.3),c=texture2D(uNz,p.yx/1.9);
#ifdef KS_TX
if(uMap>.5){vec3 g=diffuseColor.rgb;float gr=smoothstep(.02,.24,(g.g-g.r)/max(g.g,.02)),soil=smoothstep(.0,.12,(g.r-g.b)/max(g.r,.02)),lm=dot(g,vec3(.3,.6,.1));
 float h=a.r*.5+b.r*.35+c.g*.15,pt=smoothstep(.44,.60,h+gr*.16);vec2 q=mat2(.8,.6,-.6,.8)*p;float mx=smoothstep(.4,.6,b.r);
 vec3 so=mix(tx(p/3.6,6.),tx(q/5.3,6.),mx)*vec3(.285,.25,.185),sp=mix(tx(p/3.1,7.),tx(q/4.3,7.),mx)*vec3(.205,.195,.105),lu=mix(tx(p/2.7,8.),tx(q/3.9,8.),mx)*vec3(.115,.150,.055);
 vec3 t=mix(mix(so,sp,smoothstep(.36,.52,h+gr*.2)),lu,pt*(.35+.65*gr));t=mix(t,t*.35+t*lm*2.6,.35);g=mix(g*(.75+.5*b.g),mix(t,g*tx(p/3.6,6.),clamp(1.-soil*1.6-gr*2.,0.,1.)),mix(.55,.96,nr));g*=.78+.44*a.r;
 vec3 gn=normalize(cross(dFdy(vGW),dFdx(vGW)));if(gn.y<0.)gn=-gn;float rk=smoothstep(.86,.70,gn.y+(b.r-.5)*.16);if(rk>.01){vec2 rp=vec2(p.x+p.y,vGW.y*1.3);vec3 rt=tx(rp/9.,10.)*.6+tx(rp/31.,9.)*.4;g=mix(g,vec3(.30,.255,.205)*rt*(.7+.6*a.r),rk);}
 vec2 nn=mix(tn(p/3.6,6.),tn(p/2.7,8.),pt)*nr*.9;g=mix(vec3(dot(g,vec3(.35,.5,.15))),g,.66)*vec3(.94,.95,.96);nb_=normalize(vWNr+vec3(nn.x,0.,-nn.y));diffuseColor.rgb=g;}else
#endif
if(uMap>.5){vec3 g=diffuseColor.rgb;float gr=smoothstep(.02,.24,(g.g-g.r)/max(g.g,.02)),soil=smoothstep(.0,.12,(g.r-g.b)/max(g.r,.02));
 float pt=smoothstep(.40,.62,a.r*.55+b.r*.45);vec3 dry=vec3(.30,.245,.145),lush=vec3(.125,.185,.055);
 g=mix(g,mix(dry,lush,pt),soil*(.30+.22*gr));g*=.70+.60*mix(.5,b.g,.55)*1.0;g*=mix(1.,.55+.9*c.g,.35+.45*nr);
 float st=smoothstep(.93,.99,texture2D(uNz,p/3.1).a)*(1.-gr)*nr;g=mix(g,vec3(.42,.39,.33),st*.55);
 vec2 bl=p*vec2(5.,1.7)+b.r*3.;g*=mix(1.,.72+.56*texture2D(uNz,bl).g,nr*.55*max(gr,pt));diffuseColor.rgb=g;}
else diffuseColor.rgb*=mix(1.,(.72+.56*c.g)*(.86+.28*b.g),nr*.6);}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*headl(vGW);`)},i.customProgramCacheKey=()=>"ks-ground"+Gc.on,i}function Kp(){let i=new $e({color:16777215});return i.onBeforeCompile=t=>{gi(t),ha(t),ca(t),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 rc;varying vec4 vRC;varying vec3 vRN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRC=rc;vRN=normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vRC;varying vec3 vRN;`).replace("#include <map_fragment>",`vec3 nb_=vec3(-9.);
#include <map_fragment>
#ifdef KS_TX
if(uMap>.5){vec3 c=vRC.rgb;vec4 a=texture2D(uNz,vGW.xz/7.);vec3 N=normalize(vRN);vec2 h=normalize(vRN.xz+1e-4),uv=vRC.a>.5?vec2(dot(vGW.xz,vec2(-h.y,h.x)),vGW.y/max(.12,length(N.xz)))/2.6:vGW.xz/3.4;float l=vRC.a>.5?5.:3.;vec3 t=tx(uv,l);vec2 n=tn(uv,l);
 c=vRC.a>.5?mix(t*vec3(.36,.165,.095),t*c*.8,.4):c*mix(vec3(1.),t,.8)*(.72+.55*a.r);c*=.80+.4*a.r;nb_=vRC.a>.5?normalize(N+vec3(-h.y,0.,h.x)*n.x*.8+normalize(vec3(-h.x*N.y,length(N.xz),-h.y*N.y))*n.y*.8):normalize(vec3(n.x*.5,1.,-n.y*.5));diffuseColor.rgb=c;}else
#endif
if(uMap>.5){vec3 c=vRC.rgb;vec4 a=texture2D(uNz,vGW.xz/7.),b=texture2D(uNz,vGW.xz/1.7);
 if(vRC.a>.5){vec2 h=normalize(vRN.xz+1e-4);float u=dot(vGW.xz,vec2(-h.y,h.x))/.24,v=vGW.y/.115,fu=clamp(fwidth(u),0.,1.),fv=clamp(fwidth(v),0.,1.);
  float t=.62+.38*sin(fract(u)*3.1416);c*=mix(t,.86,fu);c*=mix(.72+.28*smoothstep(0.,.35,fract(v)),.92,fv);c*=mix(.82+.36*fract(sin(dot(floor(vec2(u,v)),vec2(12.99,78.23)))*43758.5),1.,max(fu,fv));c*=.82+.36*a.r;}
 else{c*=.70+.6*a.r;c*=.85+.3*b.g;}
 diffuseColor.rgb=c;}`)},i.customProgramCacheKey=()=>"ks-roof"+Gc.on,i}function Jp(){return Ku($u(512,256,i=>{for(let t=0;t<900;t++){let e=En(t,1,1)*6.283,n=Math.pow(En(t,2,1),.62)*112,s=128+Math.cos(e)*n,r=128+Math.sin(e)*n,o=60+En(t,3,1)*42+t/900*38-18;i.save(),i.translate(s,r),i.rotate(En(t,4,1)*6.28),i.fillStyle=`hsl(${74+En(t,5,1)*22},${20+En(t,6,1)*14}%,${o*.47}%)`,i.beginPath(),i.ellipse(0,0,8+En(t,7,1)*4,3.4+En(t,8,1)*1.8,0,0,7),i.fill(),i.restore()}i.strokeStyle="#8d9b62",i.lineWidth=6,i.beginPath(),i.moveTo(384,254),i.lineTo(384,8),i.stroke();for(let t=0;t<40;t++){let e=246-t*6,n=92*Math.sin(Math.min(1,(t+5)/24)*1.57)*(1-Math.max(0,t-24)/22);for(let s of[-1,1])i.strokeStyle=`hsl(${76+En(t,s,3)*14},30%,${36+En(t,s,4)*16}%)`,i.lineWidth=4.6,i.beginPath(),i.moveTo(384,e),i.quadraticCurveTo(384+s*n*.6,e-14,384+s*n,e+6),i.stroke()}}))}function Ju(i,t=.42){let e=new $e({map:i,vertexColors:!0,side:Ke,alphaTest:t});return e.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;")},e.customProgramCacheKey=()=>"ks-leaf",e}function jp(){return Ku($u(256,128,i=>{for(let t=0;t<210;t++){let e=8+En(t,1,9)*240,n=34+En(t,2,9)*84,s=(En(t,3,9)-.5)*46;i.strokeStyle=`hsl(${50+En(t,4,9)*38},${30+En(t,5,9)*14}%,${48+En(t,6,9)*28}%)`,i.lineWidth=1.6+En(t,7,9)*2,i.beginPath(),i.moveTo(e,128),i.quadraticCurveTo(e+s*.2,128-n*.6,e+s,128-n),i.stroke()}}))}function jr(){return Ku($u(64,128,(i,t,e)=>{let n=i.createImageData(t,e);for(let s=0;s<e;s++)for(let r=0;r<t;r++){let o=Math.max(0,Math.abs(r/t-.5)*2-.45)/.55,a=Math.max(0,Math.abs(s/e-.5)*2-.6)/.4,l=Math.max(0,1-Math.hypot(o,a));n.data[(s*t+r)*4+3]=215*l*l*(3-2*l)}i.putImageData(n,0,0)}))}function ju(i,{half:t=0,trunk:e}={}){let n=[],s=[],r=[],o=[],a=new qe,l=new z,c=new z(0,0,1),h=new z;if(i.forEach(({at:u,dir:d,s:p,w:_=p,roll:g=0,tint:x=1,nrm:y},S)=>{a.setFromUnitVectors(c,h.copy(d).normalize());let v=(y||d).clone().normalize(),w=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([m,E])=>{let P=m*Math.cos(g)-E*Math.sin(g),R=m*Math.sin(g)+E*Math.cos(g);return l.set(P*_,R*p,0).applyQuaternion(a).add(u).toArray()}),M=[[0,0],[1,0],[1,1],[0,1]].map(([m,E])=>[t*.5+m*.5,E]);for(let m of[0,1,2,0,2,3])n.push(...w[m]),s.push(v.x,v.y,v.z),r.push(...M[m]),o.push(x,x,x*.95)}),e){let u=e.toNonIndexed(),d=u.attributes.position;for(let p=0;p<d.count;p++)n.push(d.getX(p),d.getY(p),d.getZ(p)),s.push(u.attributes.normal.getX(p),u.attributes.normal.getY(p),u.attributes.normal.getZ(p)),r.push(.25,.5),o.push(.62,.47,.36)}let f=new De;return f.setAttribute("position",new ne(n,3)),f.setAttribute("normal",new ne(s,3)),f.setAttribute("uv",new ne(r,2)),f.setAttribute("color",new ne(o,3)),f}var En,se,Gc,Yp,gi,Is,ca,ha,$u,Ku,nr=bi(()=>{Fi();En=(i,t,e)=>{let n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)};se={nz:{value:R1()},map:{value:0},top:{value:new ae},bot:{value:new ae},sunD:{value:new z(0,1,0)},sunC:{value:new ae},night:{value:0},brake:{value:0},hp:{value:new Be},hy:{value:-9999},tc:{value:null},tn:{value:null},fc:{value:null},fn:{value:null},sky:{value:null},sk:{value:0},su:{value:0},time:{value:0}},Gc={on:!1},Yp=()=>{Gc.on=!0};Te.fog_fragment=`#ifdef USE_FOG
#ifdef KSFOG
{vec3 fd=normalize((vec4(-vViewPosition,0.)*viewMatrix).xyz);float ff=fogNear>5000.?smoothstep(fogNear,fogFar,vFogDepth):1.-exp(-pow(max(0.,vFogDepth-20.)/(fogFar*.42),1.15));float sg=pow(max(0.,dot(normalize(fd.xz+1e-5),normalize(uSunD.xz))),5.)*(1.-uNight*.8);gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(fogColor,min(vec3(1.),fogColor*.55+uSunC*.5),sg*.55),ff);}
#else
gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,smoothstep(fogNear,fogFar,vFogDepth));
#endif
#endif`;gi=i=>{i.uniforms.uNz=se.nz,i.uniforms.uMap=se.map,i.uniforms.uTop=se.top,i.uniforms.uBot=se.bot,i.uniforms.uSunD=se.sunD,i.uniforms.uSunC=se.sunC,i.uniforms.uNight=se.night,i.uniforms.uBrake=se.brake,i.uniforms.uHP=se.hp,i.uniforms.uHY=se.hy;for(let[t,e]of[["uTC",se.tc],["uTN",se.tn],["uFC",se.fc],["uFN",se.fn],["uSky",se.sky],["uSk",se.sk],["uSu",se.su],["uTime",se.time]])i.uniforms[t]=e;Gc.on&&(i.fragmentShader=`#define KS_TX 1
`+i.fragmentShader)},Is=`#define KSFOG 1
uniform sampler2D uNz,uSky,uFC,uFN;uniform highp sampler2DArray uTC,uTN;uniform float uSk,uSu,uTime;uniform float uMap,uNight,uBrake;uniform vec3 uTop,uBot,uSunD,uSunC;uniform vec4 uHP;uniform float uHY;
vec3 headl(vec3 p){if(uNight<.2)return vec3(0.);vec2 q=p.xz-uHP.xy;float f=dot(q,uHP.zw)-1.8,s=abs(q.x*uHP.w-q.y*uHP.z);return vec3(1.,.90,.70)*(uNight*2.6*smoothstep(0.,5.,f)*exp(-f*.042)*(1.-smoothstep(.35,1.,s/(1.5+f*.36)))*(1.-smoothstep(.4,3.2,abs(p.y-uHY))));}
vec3 skyc(vec3 r){vec3 c=mix(uBot,uTop,pow(clamp(r.y*1.5,0.,1.),.6));return r.y<0.?mix(uBot*.75,vec3(.10,.095,.08)*(1.-uNight*.9),clamp(-r.y*5.,0.,1.)):c;}
vec3 skyr(vec3 r){if(uSk<.5||r.y<.0)return skyc(r);float e=asin(clamp(r.y,0.,1.))*57.2958;return textureLod(uSky,vec2(atan(r.x,-r.z)*.159155+uSu,(e+5.625)/95.625),2.5).rgb;}
#ifdef KS_TX
vec3 tx(vec2 p,float l){return texture(uTC,vec3(p,l)).rgb*3.333;}
vec2 tn(vec2 p,float l){return texture(uTN,vec3(p,l)).xy*2.-1.;}
#endif
`,ca=i=>{i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
#ifdef KS_TX
if(nb_.x>-8.)normal=normalize((viewMatrix*vec4(nb_,0.)).xyz);
#endif`)},ha=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGW;`).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 g_=vec4(transformed,1.);
#ifdef USE_INSTANCING
g_=instanceMatrix*g_;
#endif
vGW=(modelMatrix*g_).xyz;}`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGW;
`+Is)};$u=(i,t,e)=>{let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n},Ku=i=>{let t=new Ii(i);return t.colorSpace=nn,t.anisotropy=2,t}});function Qu(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new De;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Qp(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][u]);let p=Qp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Qp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Bn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new rn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){let _=h.getComponent(u,p);a.setComponent(u+f,p,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var C1,GE,tm=bi(()=>{Fi();C1=new Float64Array(1),GE=new Int32Array(C1.buffer)});function nm({Buf:i,C:t,ground:e,scene:n,wallM:s,geo:r,U:o}){let a=new i,l=t("#77736b"),c=t("#d9c79c"),h=t("#a9583f"),f=t("#efeee8"),u=t("#ded8ca"),d=t("#6b4a33"),p=t("#32383a"),_=t("#9aa3a5"),g=t("#c23b2c"),x=t("#2f62b5"),y=t("#d98a34"),S=t("#a9aca8"),v=t("#138a78"),w=4,M=(A,L,C,I,N)=>{let V=Math.hypot(L[0]-A[0],L[1]-A[1]);a.quad([A[0],C,A[1]],[L[0],C,L[1]],[L[0],I,L[1]],[A[0],I,A[1]],N,0,0,V,I-C,[w,1])},m=(A,L,C=9)=>{let I=e(A,L);a.box(A,I,L,.12,C,.12,0,_),a.box(A+.95,I+C-1.3,L,1.8,1.2,.05,0,f);for(let N of[.12,.92])a.box(A+.95,I+C-1.3+N,L,1.8,.16,.07,0,x);a.box(A+.95,I+C-.85,L,.35,.32,.08,.78,x)},E=(A,L,C,I,N,V)=>{let W=Math.hypot(L[0]-A[0],L[1]-A[1]),Y=[(L[0]-A[0])/W,(L[1]-A[1])/W],it=[-Y[1],Y[0]],Q=Math.max(e(...A),e(...L)),at=(lt,Z,K=0)=>{let yt=lt?L:A,Nt=lt?K:-K;return[yt[0]+it[0]*Z*(C/2+K)+Y[0]*Nt,yt[1]+it[1]*Z*(C/2+K)+Y[1]*Nt]},G=[at(0,-1),at(1,-1),at(1,1),at(0,1)];for(let lt=0;lt<4;lt++)M(G[lt],G[(lt+1)%4],Q-2,Q+I,V);let B=.45,ot=[A[0]-Y[0]*B,Q+I+N,A[1]-Y[1]*B],$=[L[0]+Y[0]*B,Q+I+N,L[1]+Y[1]*B],ht=lt=>[lt[0],Q+I-.12,lt[1]];a.quad(ht(at(0,1,B)),ht(at(1,1,B)),$,ot,h,0,0,W,C/2,[6,0]),a.quad(ht(at(1,-1,B)),ht(at(0,-1,B)),ot,$,h,0,0,W,C/2,[6,0]);for(let lt of[0,1]){let Z=at(lt,-1),K=at(lt,1),yt=lt?L:A;a.tri([Z[0],Q+I,Z[1]],[K[0],Q+I,K[1]],[yt[0],Q+I+N,yt[1]],V,[[0,0],[C,0],[C/2,N]],[w,1])}for(let lt=3;lt<W-2;lt+=4.2)for(let Z of[-1,1]){let K=A[0]+Y[0]*lt+it[0]*Z*C/2,yt=A[1]+Y[1]*lt+it[1]*Z*C/2;a.box(K,Q+1.3,yt,.9,1.5,.14,Math.atan2(Y[1],Y[0]),p),a.box(K,Q+2.8,yt,1.2,.22,.2,Math.atan2(Y[1],Y[0]),c)}return Q};E([68.5,-2485.5],[108,-2478.7],9.5,4,2,l),E([68.4,-2479.5],[66.4,-2466],6.6,4,1.7,l),E([104.6,-2474],[102.6,-2458.6],9.2,4,2,l),E([123.5,-2469],[131,-2467.6],6.6,3.6,1.5,l);{let A=e(127,-2482),L=[[122.9,-2490.7],[132.8,-2490.7],[132.8,-2473.2],[122.9,-2473.2]].reverse();for(let C=0;C<4;C++)M(L[C],L[(C+1)%4],A-2,A+7.8,l);a.box(127.85,A+7,-2482,9.4,.2,17,0,u),a.box(121.9,A+3.6,-2482,2,.18,15,0,d);for(let C=-2489;C<=-2475;C+=3.5)a.box(121,A,C,.16,6.4,.16,0,d);a.box(121,A+4.5,-2482,.08,.1,15,0,d),a.box(121.8,A+6.4,-2482,2.6,.16,15.6,0,h),a.box(127.8,A+7.8,-2489,.1,5,.1,0,_),a.box(128.8,A+11.4,-2489,1.8,1.2,.05,0,f),a.box(128.8,A+11.5,-2489,1.8,.16,.07,0,x),a.box(128.8,A+12.3,-2489,1.8,.16,.07,0,x)}{let A=e(-173,461),L=[[-179.2,466.3],[-167.2,466.3],[-167.2,455.3],[-179.2,455.3]];for(let I=0;I<4;I++)M(L[I],L[(I+1)%4],A-1.5,A+1.7,l),M(L[I],L[(I+1)%4],A+1.7,A+4.6,c);a.box(-173.2,A+4.6,460.8,12.7,.4,11.7,0,u);for(let[I,N,V]of[[-176.4,466.35,0],[-170,466.35,0],[-167.1,463,1.57],[-167.1,458.6,1.57],[-176.2,455.25,0],[-170.2,455.25,0]])a.box(I,A+1.2,N,1.25,2.4,.16,V,c),a.box(I,A+1.3,N,.85,2.1,.24,V,p);a.box(-173.2,A+.2,455.25,1.4,2.8,.22,0,x);for(let I of[-179,-175.1,-171.3,-167.4])a.box(I,A,452.3,.4,4.2,.4,0,f);a.box(-173.2,A+4.2,452.3,12.6,.35,.4,0,f);for(let I=-179;I<=-167;I+=1.5)a.box(I,A+4.3,453.8,.22,.25,3.4,0,f);let C=(I,N,V,W,Y,it=8)=>{for(let Q=0;Q<it;Q++){let at=Q/it*6.2832,G=(Q+1)/it*6.2832;a.quad([-181+Math.cos(G)*I,V,457+Math.sin(G)*I],[-181+Math.cos(at)*I,V,457+Math.sin(at)*I],[-181+Math.cos(at)*N,V+W,457+Math.sin(at)*N],[-181+Math.cos(G)*N,V+W,457+Math.sin(G)*N],Y,0,0,1,W,[w,1])}};for(let I=0;I<9;I++)C(1.45-I*.03,1.42-I*.03,A-.5+I*.85,.85,I%2?c:l);C(1.2,1.95,A+7.15,.5,c),C(1.95,0,A+7.65,.02,u),C(.75,.7,A+7.65,2,l),C(.85,.1,A+9.65,.9,l)}{let[A,L]=r(35.57668,33.238),C=e(A,L),I=[],N=-.6;for(let[Q,at,G]of[[5.4,5.4,.9],[4.6,4.6,.5],[3.7,3.4,1.5],[3,2.1,3.1],[2.3,2.3,.22]]){let B=new fi(at/1.4142,Q/1.4142,G,4,1);B.rotateY(Math.PI/4),B.scale(1,1,.82),B.translate(0,N+G/2,0);let ot=B.toNonIndexed();ot.computeVertexNormals(),I.push(ot),N+=G}let V=(Q,at,G,B,ot=1,$=1,ht=1)=>{let lt=new Oo(Q,2);lt.scale(ot,$,ht),lt.translate(at,N+G,B),I.push(lt)};V(.72,0,.75,-.25,1,1.05,1.1),V(.62,0,1.45,.1,1,1.25,.95),V(.55,0,2.15,.22,1.05,1,1),V(.33,0,2.62,.42,.9,1.25,.9);for(let Q of[-1,1])V(.24,Q*.38,.75,.62,1,3,1),V(.36,Q*.62,.4,.2,.8,1,1.5),V(.22,Q*.4,.12,.85,1,.6,1.4),V(.13,Q*.27,2.62,.16);for(let Q of I)Q.deleteAttribute("uv");let W=new fe(Qu(I),new $e({color:15327954}));W.position.set(A,C,L),W.rotation.y=1.9,W.castShadow=W.receiveShadow=!0,n.add(W);let Y=[];for(let[Q,at]of[[2.6,6],[3.3,7],[4,6.5],[4.7,7.5],[5.4,6.5]]){let G=new Li(1.15,9,9).scale(1,4.4,1),B=A+Math.cos(Q)*at,ot=L+Math.sin(Q)*at;G.translate(B,e(B,ot)+4.9,ot),Y.push(G)}let it=new fe(Qu(Y),new $e({color:3954230}));it.castShadow=!0,n.add(it)}{let A=(L,C,I,N,V,W)=>{let Y=e(L,C);for(let it=0;it<V;it++)for(let Q=0;Q<6;Q++){let at=W(it,Q);a.box(L+I*it*.85,Y-1,C+(Q-2.5)*N/6,.85,1.4+it*.45,N/6-(Q===2||Q===3?.1:.5),0,at)}a.box(L+I*V*.85,Y,C,.12,2+V*.45,N,0,_)};A(-20.5,419.5,1,94,18,()=>S),A(-101.5,397,-1,54,13,(L,C)=>L>8?f:C===1||C===4?y:x);{let L=e(-114,397);a.box(-114.6,L,397,2.6,7.4,18,0,S),a.box(-114.6,L+7.2,397,3.4,2.8,20,0,f),a.box(-112.8,L+7.9,397,.1,1.3,18,0,p)}for(let[L,C]of[[-106,372],[-112,470],[-12,372],[-18,478]]){let I=e(L,C);for(let N=0;N<6;N++)a.box(L,I+N*5,C,.7,5,.7,0,N%2?g:f);a.box(L,I+28.5,C,4.6,2.4,.5,L<-50?-.7:.7,f)}for(let L of[361,474.5]){let I=e(-62,L);for(let N of[-3.66,3.66])a.box(-62+N,I,L,.14,2.44,.14,0,f);a.box(-62,I+2.44,L,7.4,.14,.14,0,f)}}{let L=e(-665,243);a.box(-665,L+4.6,243,9.5,.7,56,-.08,u);for(let C=-25;C<=25;C+=6.2)for(let I of[-2.6,2.6]){let N=-665+I+C*.08,V=243+C;a.box(N,e(N,V),V,.45,4.8,.45,0,u)}for(let C=0;C<6;C++){let I=-652+C*.3,N=222+C*7.6,V=e(I,N);a.box(I,V+.4,N,11.6,1,2.5,.22,v),a.box(I,V+1.4,N,11.5,1.2,2.46,.22,p),a.box(I,V+2.6,N,11.6,.4,2.5,.22,f);for(let W of[-3.8,3.6])a.box(I+W,V,N+W*.22,.95,.9,2.55,.22,t("#141617"))}}{let C=e(-817.5,581);a.box(-817.5,C-.6,581,2.4,1.1,14,0,t("#a8987c")),a.box(-817.5,C+.5,581,.4,2.7,9.5,0,f);for(let I=0;I<6;I++)a.box(-817.5+.23,C+.9,581-3.95+I*1.58,.06,2,1.2,0,t("#cfcabd"));for(let I of[0,1.7,3.4])m(-817.5+.4,570+I)}let P=t("#4d6156"),R=t("#b98f63"),F=t("#6f6b64");{let C=e(6,-2826);a.box(6,C-.4,-2826,2.6,.8,2.6,.3,u),a.box(6,C+.4,-2826,1.5,1.3,1.5,.3,P);let I=(N,V,W,Y,it=0,Q=0)=>{for(let at=0;at<9;at++){let G=at/9*6.2832,B=(at+1)/9*6.2832;a.quad([6+it+Math.cos(B)*N,C+W,-2826+Q+Math.sin(B)*N],[6+it+Math.cos(G)*N,C+W,-2826+Q+Math.sin(G)*N],[6+it+Math.cos(G)*V,C+Y,-2826+Q+Math.sin(G)*V],[6+it+Math.cos(B)*V,C+Y,-2826+Q+Math.sin(B)*V],P,0,0,1,1,[9,0])}};I(.62,.5,1.7,3.2),I(.5,.56,3.2,4.1),I(.56,.16,4.1,4.45),I(.16,.24,4.4,4.65),I(.24,.22,4.65,4.95),I(.3,.05,4.95,5.15),a.box(6+.1,C+3.2,-2826+.52,.75,1,.14,.3,P),a.box(6-.7,C+1.7,-2826+.2,.09,3.1,.09,0,P)}{for(let C=0;C<3;C++)for(let I=0;I<11;I++){let N=Math.PI+.35+I*.22,V=6.2+C*1.5,W=-10+Math.cos(N)*V,Y=-2794+Math.sin(N)*V,it=e(W,Y);a.box(W,it-1,Y,1.35,1.45+C*.5,V*.235,-N,F),a.box(W,it+.45+C*.5,Y,1.2,.1,V*.235,-N,u)}for(let[C,I,N]of[[3.4,1.5,1.5],[4.6,-.6,1]]){let V=e(-10+C,-2794+I);a.box(-10+C,V-.2,-2794+I,N,N*1.1,.7,1.2,R)}}{let A=t("#b3a48b"),L=(C,I,N,V,W,Y,it=0)=>a.box(C,e(C,I)+it-.3,I,N,V,W,Y,A);L(32,-2694,.55,3.4,.55,.2),L(34.4,-2693.2,.6,3.4,.6,.1),L(33.2,-2693.6,3.6,.55,1.3,-.3,3.3),L(31,-2694.6,2,.4,.6,-.3,1.6);for(let[C,I,N]of[[29.4,-2697,2],[27.8,-2699.4,1.8],[26.4,-2701.8,1.6]])L(C,I,.5,N,.5,C)}{let C=e(-66.5,-3066);a.box(-66.5+1.6,C-.5,-3066,.5,2.1,13,0,F),a.box(-66.5,C-.3,-3066,2.2,.5,8,0,u);for(let[I,N,V]of[[-2.4,2.2,1.2],[0,2.7,1.6],[2.2,2.2,1.2]])a.box(-66.5+.3,C+.2,-3066+I,.3,N,V,0,f);a.box(-66.5-.8,C-.1,-3062,.5,2,.6,.3,R)}let k=new fe(a.geo(),s);k.castShadow=k.receiveShadow=!0,n.add(k)}function im({D:i,Buf:t,C:e,ground:n,chunks:s,chunkOf:r,cells:o,cellOf:a,wallM:l,U:c,hs:h,parkedGeo:f,parkedMat:u}){let d=o.map(()=>new t),p=["#cdbf9f","#b9ab8d","#d9d0bd","#8b867b"].map(e),_=["#5f7a3f","#6d8647"].map(e),g=e("#4b5753");i.wl.forEach(([at,G,B,ot,$],ht)=>{at/=10,G/=10,B/=10,ot/=10;let lt=d[a(at,G).id],Z=n(at,G),K=n(B,ot),yt=Math.hypot(B-at,ot-G),Nt=-(ot-G)/yt*.13,Ut=(B-at)/yt*.13,Ot=$===3?.75:$===1?1:1.3,jt=p[($+(ht>>5))%4],pe=(Xt,le,re,Ne,Ie)=>{let he=[Nt*re,Ut*re],X=[at+he[0],G+he[1]],xe=[B+he[0],ot+he[1]],At=[B-he[0],ot-he[1]],Qt=[at-he[0],G-he[1]];lt.quad([X[0],Z+Xt,X[1]],[xe[0],K+Xt,xe[1]],[xe[0],K+le,xe[1]],[X[0],Z+le,X[1]],Ne,0,0,yt,le-Xt,Ie),lt.quad([At[0],K+Xt,At[1]],[Qt[0],Z+Xt,Qt[1]],[Qt[0],Z+le,Qt[1]],[At[0],K+le,At[1]],Ne,0,0,yt,le-Xt,Ie),lt.quad([X[0],Z+le,X[1]],[xe[0],K+le,xe[1]],[At[0],K+le,At[1]],[Qt[0],Z+le,Qt[1]],Ne,0,0,1,1,[9,0])};if(pe(-.4,Ot,1,jt,[4,1]),$===1&&pe(Ot,Ot+.85+h(ht)*.4,3.2,_[ht%2],[7,0]),$===3){pe(Ot+.9,Ot+.97,.35,g,[9,0]);for(let Xt=0;Xt<5;Xt++){let le=Xt/5;lt.box(at+(B-at)*le,Z+(K-Z)*le+Ot,G+(ot-G)*le,.05,.95,.05,0,g)}}}),o.forEach((at,G)=>{if(d[G].p.length){let B=new fe(d[G].geo(),l);B.castShadow=B.receiveShadow=!0,at.group.add(B),at.near.push([B,1100])}});let x=new $e({vertexColors:!0,side:Ke}),y=["#f1f1ee","#e9e9e6","#c9ccce","#8c9196","#3f454a","#1f2326","#a9372c","#31557d","#b9ad97"].map(e),S=(at,G,B,ot,$,ht,lt=o,Z=a)=>{let K=lt.map(()=>[]);for(let yt of typeof at=="string"?i[at]:at)K[Z(yt[0]/10,yt[1]/10).id].push(yt);lt.forEach((yt,Nt)=>{if(!K[Nt].length)return;let Ut=new Vn(G,B,K[Nt].length);K[Nt].forEach((Ot,jt)=>$(Ut,Ot,jt)),Ut.computeBoundingSphere(),Ut.castShadow=ht,yt.group.add(Ut),yt.near.push([Ut,ot]),(B===k||B===A)&&yt.lit.push(Ut)})},v=new Pe,w=new qe,M=new qe,m=new z(0,1,0),E=new z,P=new z(1,1,1),R=new z,F=new z,k=new Tn({color:16767392,fog:!1}),A=new Tn({color:16758889,transparent:!0,depthWrite:!1,blending:Zo,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-12,vertexColors:!0});S("cr",f,u,1e3,(at,[G,B,ot,$],ht)=>{G/=10,B/=10,F.set(n(G-1.5,B)-n(G+1.5,B),3,n(G,B-1.5)-n(G,B+1.5)).normalize(),w.setFromUnitVectors(m,F).multiply(M.setFromAxisAngle(m,ot/100)),at.setMatrixAt(ht,v.compose(E.set(G,n(G,B)+.16,B),w,(lt=>lt<.34?R.set(.96,1.03,.88):lt<.58?R.set(1.04,1.17,1.02):lt<.65?R.set(1.04,1.36,1.06):R.set(1,.97,1.03))(h(ht*3.7+G)))),at.setColorAt(ht,y[$])},!0);{let at=new On(2.7,5.3);at.rotateX(-Math.PI/2);let G=new Tn({map:jr(),transparent:!0,opacity:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-7,polygonOffsetUnits:-14});S("cr",at,G,260,(B,[ot,$,ht],lt)=>{ot/=10,$/=10,F.set(n(ot-1.5,$)-n(ot+1.5,$),3,n(ot,$-1.5)-n(ot,$+1.5)).normalize(),w.setFromUnitVectors(m,F).multiply(M.setFromAxisAngle(m,ht/100)),B.setMatrixAt(lt,v.compose(E.set(ot,n(ot,$)+.19,$),w,P))},!1)}let L=new t,C=e("#234f4b");L.box(0,0,0,.17,1.1,.17,0,C),L.box(0,1.1,0,.11,6.5,.11,.78,C),L.box(0,7.4,.9,.07,.07,1.9,0,C),L.box(0,7.32,1.7,.3,.12,.7,0,e("#cfd3cf"));let I=new ui(.32,.1,.7);I.translate(0,7.28,1.7);let N=new qs(11,20);N.rotateX(-Math.PI/2),N.translate(0,.35,3.2);{let at=N.attributes.position.count,G=new Float32Array(at*3);G.set([.27,.27,.27],0),N.setAttribute("color",new rn(G,3))}let V=(at,[G,B,ot],$)=>{G/=10,B/=10,at.setMatrixAt($,v.compose(E.set(G,n(G,B),B),w.setFromAxisAngle(m,ot/100),P))},W=(at,[G,B,ot],$)=>{G/=10,B/=10,F.set(n(G-5,B)-n(G+5,B),10,n(G,B-5)-n(G,B+5)).normalize(),w.setFromUnitVectors(m,F).multiply(M.setFromAxisAngle(m,ot/100)),at.setMatrixAt($,v.compose(E.set(G,n(G,B),B),w,P))};S("lp",L.geo(),x,800,V,!0),S("lp",I,k,5200,V,!1,s,r),S("lp",N,A,4200,W,!1,s,r),it(),Q();function Y(at,G,B){let ot=!1;for(let $=0,ht=at.length-2;$<at.length;ht=$,$+=2)at[$+1]>B!=at[ht+1]>B&&G<(at[ht]-at[$])*(B-at[$+1])/(at[ht+1]-at[$+1])+at[$]&&(ot=!ot);return ot}function it(){let at=[],G=[];for(let[lt,,Z]of i.a){if(lt!=="cemetery")continue;let K=1e9,yt=-1e9,Nt=1e9,Ut=-1e9;for(let Ot=0;Ot<Z.length;Ot+=2)K=Math.min(K,Z[Ot]),yt=Math.max(yt,Z[Ot]),Nt=Math.min(Nt,Z[Ot+1]),Ut=Math.max(Ut,Z[Ot+1]);for(let Ot=Nt+30;Ot<Ut;Ot+=34)for(let jt=K+30;jt<yt;jt+=21){let pe=at.length,Xt=Math.round((Ot-Nt)/34),le=Math.round((jt-K)/21);Xt%9===4||le%14===7||h(jt*.7+Ot)<.22||[[-25,0],[25,0],[0,-25],[0,25]].every(([re,Ne])=>Y(Z,jt+re,Ot+Ne))&&at.push([jt,Ot,0,h(pe)*4|0])}for(let Ot=0;Ot<Z.length;Ot+=2){let jt=(Ot+2)%Z.length,pe=Math.hypot(Z[jt]-Z[Ot],Z[jt+1]-Z[Ot+1]);for(let Xt=40;Xt<pe;Xt+=95)G.push([Z[Ot]+(Z[jt]-Z[Ot])*Xt/pe,Z[Ot+1]+(Z[jt+1]-Z[Ot+1])*Xt/pe,0,0])}}let B=new t,ot=e("#ffffff");B.box(0,0,0,.85,.45,1.8,0,ot),B.box(0,.4,-.8,.75,.85,.16,0,ot);let $=["#e6e1d6","#d6cfc0","#8d8b88","#f0ede6"].map(e);S(at,B.geo(),x,420,(lt,[Z,K,,yt],Nt)=>{V(lt,[Z,K,0],Nt),lt.setColorAt(Nt,$[yt])},!0);let ht=new Li(1,6,6).toNonIndexed();ht.scale(1,5,1),ht.translate(0,4.8,0),ht.setAttribute("color",new ne(new Float32Array(ht.attributes.position.count*3).map((lt,Z)=>[.045,.095,.035][Z%3]),3)),S(G,ht,x,2200,V,!0)}function Q(){let at=new t,G=e("#c8352f"),B=e("#2a62c4"),ot=e("#e58a2c"),$=e("#29406b"),ht=(Z,K)=>{let yt=[[Z-1.1,3.6,-1.1],[Z+1.1,3.6,-1.1],[Z+1.1,3.6,1.1],[Z-1.1,3.6,1.1]],Nt=[Z,4.9,0];for(let Ut=0;Ut<4;Ut++)at.tri(yt[(Ut+1)%4],yt[Ut],Nt,K,[[0,0],[1,0],[0,1]],[9,0])};for(let Z of[-1.5,1.5]){for(let K of[-.85,.85])for(let yt of[-.85,.85])at.box(Z+K,0,yt,.12,3.7,.12,0,$);at.box(Z,1.5,0,1.8,.12,1.8,0,ot);for(let K of[-.85,.85])at.box(Z,1.6,K,1.7,.75,.06,0,Z<0?ot:G)}ht(-1.5,ot),ht(1.5,G),at.box(0,1.5,0,1.4,.1,.9,0,$);for(let Z=0;Z<7;Z++)at.box(-2.6-Z*.42,1.35-Z*.2,0,.5,.12,.75,0,G),at.box(1.5,1.35-Z*.2,1.15+Z*.42,.8,.3,.5,0,B);for(let Z of[-3.2,-5.6])at.box(4.6,0,Z,.12,2.4,.12,0,$);at.box(4.6,2.3,-4.4,.12,.12,2.6,0,$);for(let Z of[-3.9,-4.9]){at.box(4.6,.5,Z,.5,.08,.3,0,G);for(let K of[-.13,.13])at.box(4.6,.55,Z+K,.03,1.8,.03,0,$)}let lt=[];for(let[Z,,K]of i.a)if(Z==="playground"){let yt=0,Nt=0;for(let Ut=0;Ut<K.length;Ut+=2)yt+=K[Ut],Nt+=K[Ut+1];yt*=2/K.length,Nt*=2/K.length,lt.push([yt,Nt,h(yt)*628,0])}S(lt,at.geo(),x,1e3,V,!0)}}function rm({D:i,Buf:t,C:e,ground:n,hs:s,wood:r,tiles:o,cellOf:a,wallM:l,clear:c}){let h=[],f=new Map,u=(m,E)=>{let P=a(m,E);return f.has(P)||f.set(P,new t),f.get(P)},d=e("#a9b0b2"),p=e("#1f4b49"),_=e("#7d1c22"),g=e("#e9e7e0"),x=e("#a3a39e"),y=e("#54483a"),S=e("#dfe5e2"),v=e("#b5afa3");for(let m of i.r)if(m[0]==="trunk"&&m[2]){let E=m[7];for(let P=2;P<E.length;P+=2){let R=[E[P-2]/10,E[P-1]/10],F=[E[P]/10,E[P+1]/10],k=Math.hypot(F[0]-R[0],F[1]-R[1]);k>.5&&h.push({a:R,d:[(F[0]-R[0])/k,(F[1]-R[1])/k],L:k,w:m[1],town:!!m[5]})}}let w=0,M=0;for(let m of h){let P=Math.atan2(m.d[1],m.d[0]),R=[m.d[1],-m.d[0]];for(let F=2.5/2;F<m.L;F+=2.5,w++){let k=m.a[0]+m.d[0]*F,A=m.a[1]+m.d[1]*F;if(m.d[1]<0){let L=99;for(let C of h){if(C.d[0]*m.d[0]+C.d[1]*m.d[1]>-.8)continue;let I=k-C.a[0],N=A-C.a[1],V=I*C.d[0]+N*C.d[1];if(V<0||V>C.L)continue;let W=-(I-C.d[0]*V),Y=-(N-C.d[1]*V),it=W*R[0]+Y*R[1];it>0&&it<30&&(L=Math.min(L,it-m.w/2-C.w/2))}if(L>1&&L<16){let C=m.w/2+L/2,I=k+R[0]*C,N=A+R[1]*C;if(c(I,N,-1.5)&&c(I+m.d[0]*3,N+m.d[1]*3,-1.5)&&c(I-m.d[0]*3,N-m.d[1]*3,-1.5)){let V=u(I,N),W=n(I,N),Y=Math.max(.35,L/2-.25);M++,L<5.5&&V.box(I,W-.3,N,2.5+.3,.46,Y*2-.3,P,y);for(let it of[-1,1])V.box(I+R[0]*Y*it,W-.3,N+R[1]*Y*it,2.5+.02,.5,.2,P,M%2?g:x);if(m.town){let it=Y-.3>.3?Y-.35:0,Q=I-R[0]*it,at=N-R[1]*it,G=W+.15;V.box(Q,G+1,at,2.5,.045,.045,P,d),V.box(Q,G+.14,at,2.5,.035,.035,P,d);for(let B of[-.5,.5])V.box(Q+m.d[0]*2.5*B*.98,G,at+m.d[1]*2.5*B*.98,.05,1.08,.05,P,d);for(let B=1;B<9;B++)V.box(Q+m.d[0]*2.5*(B/9-.5),G+.14,at+m.d[1]*2.5*(B/9-.5),.014,.86,.014,P,d)}for(let it=0;it<(L>3?5:3);it++){let Q=(s(w*3+it)-.5)*(Y*1.3);r.push([I+R[0]*Q+(s(w+it)-.5)*1.6*m.d[0],N+R[1]*Q+(s(w+it)-.5)*1.6*m.d[1],.3+s(w*7+it)*.26,5])}if(M%9===4&&r.push([I,N,.34,6]),L>5&&M%14===9&&r.push([I,N,.8+s(w)*.2,s(w)<.6?8:7]),M%13===0){V.box(I,W,N,.26,1,.26,P,p),V.box(I,W+1,N,.15,7.8,.15,P,p);for(let it of[-1,1]){let Q=[I,W+8.2,N];for(let at=1;at<=7;at++){let G=at/7,B=1.75*it*(1-Math.cos(G*1.57)),ot=[I+R[0]*B,W+8.2+1.05*Math.sin(G*1.57),N+R[1]*B];sm(V,Q,ot,.035,p),Q=ot}V.box(I+R[0]*2.1*it,W+9.2,N+R[1]*2.1*it,.26,.12,.85,P,p),V.box(I+R[0]*2.1*it,W+9.17,N+R[1]*2.1*it,.2,.04,.7,P,S)}}}}}if(m.town&&A>-760&&A<700){let L=m.w/2+1.98,C=k-R[0]*L,I=A-R[1]*L;if(c(C,I,-1.62)&&c(C+m.d[0]*7,I+m.d[1]*7,-1.62)&&c(C-m.d[0]*7,I-m.d[1]*7,-1.62)&&s(Math.floor(w/9)*1.7)<.72){let N=u(C,I),V=n(C,I);for(let W of[.18,.92,1.06])N.box(C,V+W,I,2.5,.05,.05,P,_);for(let W=0;W<10;W++)N.box(C+m.d[0]*2.5*(W/10-.45),V+(W?.18:0),I+m.d[1]*2.5*(W/10-.45),W?.022:.08,W?.76:1.15,W?.022:.08,P,_)}}}}for(let[m,E]of f){let P=new fe(E.geo(),l);P.castShadow=P.receiveShadow=!0,m.group.add(P),m.near.push([P,700])}}function om({D:i,Buf:t,C:e,ground:n,scene:s,wallM:r,wood:o,hit:a,clear:l}){let c=new t,h=d=>{let p=Math.sin(d*12.9898)*43758.5;return p-Math.floor(p)};{let d=n(-815,533),p=e("#efc39d"),_=e("#f3e2bf"),g=e("#a9b4c0"),x=e("#e8e8e4"),y=e("#30353a"),S=e("#c98d33"),v=e("#a9b1b5"),w=-815.8,M=518,m=549;c.box((w-6+w)/2-.1,d+3.4,(M+m)/2,6.6,.5,m-M+.8,0,p);let E=C=>d+9.6-(C-M)/(m-M)*2.1;c.quad([w,d+4.6,m],[w,d+4.6,M],[w,E(M),M],[w,E(m),m],p,0,0,1,1,[9,0]);for(let C of[M,m])c.quad([w,d+3,C],[w-11,d+3,C],[w-11,E(C),C],[w,E(C),C],p,0,0,1,1,[9,0]);c.quad([w,E(M),M],[w,E(m),m],[w-11,E(m),m],[w-11,E(M),M],e("#b9b4a8"),0,0,1,1,[9,0]);for(let C=1;C<7;C++)c.box(w+.01,d+4.6+C*.66,(M+m)/2,.02,.015,m-M-.1,0,e("#c99b78"));c.quad([w+.02,d+3.4,m-5],[w+.02,d+3.4,M+9],[w+.02,d+4.62,M+9],[w+.02,d+4.62,m-5],_,0,.28,5,.62,[2.16,4]);let P=w+3.4,R=513,F=552;c.quad([P,d-1,F],[P,d-1,R],[P,d,R],[P,d,F],_,0,0,1,1,[9,0]),c.quad([P,d,F],[P,d,R],[P,d+3.05,R],[P,d+3.05,F],_,0,0,1,1,[9,0]);for(let[C,I]of[[549,1.9],[546.4,1.9],[543.8,1.9],[539.5,1.7],[530,1.5],[526.5,1.3],[523.5,1.5],[520,1.5],[516.5,1.5]]){c.box(P+.02,d+1.2,C,.06,1.1,I,0,x),c.box(P+.04,d+1.27,C,.06,.96,I-.14,0,y);for(let N=1;N<I/.16;N++)c.box(P+.1,d+1.2,C-I/2+N*.16,.025,1.1,.025,0,x)}c.box(P+.03,d+.02,534,.06,2.15,1,0,x),c.box(P+.07,d+1.05,534.38,.05,.05,.14,0,y);for(let C of[R,F])c.quad([P,d-1,C],[P-5,d-1,C],[P-5,d+3.1,C],[P,d+3.1,C],_,0,0,1,1,[9,0]);c.box(P-2.4,d+3.05,(R+F)/2,5.4,.28,F-R+.7,0,g),c.box(P-1.2,d+3.33,(R+F)/2,.5,.75,F-R+.5,0,p);for(let C of[515.5,523,528,539,545.5,550])c.box(P+.3,d+2.25,C,.4,.62,.95,0,x),c.box(P+.51,d+2.31,C+.1,.02,.5,.5,0,y);let k=["#7d2f3a","#a8623a","#b98a35","#8c4638","#96572f","#6f2b3f"].map(e),A=["#8fc0bf","#e8dcc0","#d9b04a"].map(e);[[5,1],[3,6],[1,9],[0,11],[1,10],[3,7],[7,2]].forEach(([C,I],N)=>{for(let V=0;V<I;V++){let W=N*17+V,Y=M+4.2+(C+V)*1.05,it=d+8.45-N*.52-(C+V)*.07,Q=A[h(W+9)*3|0];c.box(w+.05,it,Y,.1,.51,1.03,0,k[h(W)*6|0]);let at=h(W+3);if(at<.34){c.box(w+.12,it+.2,Y,.05,.15,.5,0,Q),c.box(w+.12,it+.3,Y+.26,.05,.14,.14,0,Q);for(let G of[-.18,.16])c.box(w+.12,it+.06,Y+G,.05,.16,.06,0,Q)}else if(at<.6){c.box(w+.12,it+.05,Y,.05,.38,.05,0,Q);for(let G of[.16,.3])c.box(w+.12,it+G,Y,.05,.07,.4-G*.5,0,Q)}else at<.78&&(c.box(w+.12,it+.12,Y,.05,.1,.62,0,Q),c.box(w+.12,it+.2,Y,.05,.22,.2,0,Q))}});for(let C=0;C<8;C++){let I=C/8*6.283,N=[m-4,d+6.55];c.quad([w+.1,N[1]+Math.sin(I-.2)*.3,N[0]+Math.cos(I-.2)*.3],[w+.1,N[1]+Math.sin(I+.2)*.3,N[0]+Math.cos(I+.2)*.3],[w+.12,N[1]+Math.sin(I+.05)*.85,N[0]+Math.cos(I+.05)*.85],[w+.12,N[1]+Math.sin(I-.05)*.85,N[0]+Math.cos(I-.05)*.85],S,0,0,1,1,[9,0])}c.box(w+.1,d+6.25,m-4,.14,.6,.6,0,S);for(let C=M+5;C<m;C+=3.4){let I=E(C);c.quad([w-1,I+.1,C+1.3],[w-8,I+.1,C+1.3],[w-8,I+1.05,C-.5],[w-1,I+1.05,C-.5],e("#1c2a3c"),0,0,1,1,[9,0])}for(let C of[524,544]){let I=P+1.9,N=n(I,C);c.box(I,N,C,.16,3.2,.16,0,v);for(let V of[-1,1]){{let W=[I,N+3.1,C];for(let Y=1;Y<=6;Y++){let it=Y/6,Q=[I,N+3.1+2.8*it,C+V*1.2*it*it];sm(c,W,Q,.055,v),W=Q}}c.box(I,N+5.85,C+V*1.35,.22,.09,.8,0,y)}}}for(let d=0,p=0;d<60&&p<9;d++){let _=d*2.4,g=2.5*Math.sqrt(d),x=-431+Math.sin(_)*g,y=-807+Math.cos(_)*g;l(x,y,1.2)&&!a(x,y)&&!o.some(S=>Math.hypot(S[0]-x,S[1]-y)<5)&&(o.push([x,y,.85+h(d)*.3,7]),p++)}let f=i.b.find(d=>d[6]===8923973);if(f){let d=f[4],p=[],_=e("#ead6a4"),g=e("#2f62a8"),x=e("#2a2e31"),y=e("#efeee8"),S=e("#b4402f");for(let k=0;k<d.length;k+=2)p.push([d[k]/10,d[k+1]/10]);let v=p.reduce((k,A)=>k+A[0],0)/p.length,w=p.reduce((k,A)=>k+A[1],0)/p.length,M=n(v,w),m=f[1],E=(k,A,L,C,I,N)=>{let V=Math.cos(N),W=Math.sin(N),Y=(Q,at)=>[k+Q*V*L/2-at*W*C/2,A+Q*W*L/2+at*V*C/2],it=[Y(-1,1),Y(1,1),Y(1,-1),Y(-1,-1)];for(let Q=0;Q<4;Q++){let at=it[Q],G=it[(Q+1)%4],B=Q%2?C:L;c.quad([at[0],M-2,at[1]],[G[0],M-2,G[1]],[G[0],M+I,G[1]],[at[0],M+I,at[1]],_,0,0,B,I+2,[4,3])}c.quad(...it.map(Q=>[Q[0],M+I,Q[1]]),e("#b9b4a8"),0,0,1,1,[9,0])},P=Math.atan2(p[1][1]-p[0][1],p[1][0]-p[0][0]),R=[...p].sort((k,A)=>Math.hypot(A[0]-v,A[1]-w)-Math.hypot(k[0]-v,k[1]-w)),F=[];for(let k of R)F.length<2&&F.every(A=>Math.hypot(k[0]-A[0],k[1]-A[1])>40)&&F.push(k);F.forEach((k,A)=>{let L=k[0]+(v-k[0])*.12,C=k[1]+(w-k[1])*.12;E(L,C,8.5,8.5,m+5.2,P),E(L+2,C+1,4.8,4.8,m+8,P+.5);for(let I=0;I<3;I++)c.box(L,M+m+5.2+I*4,C,.35,4,.35,0,I%2?y:S);c.box(L,M+m+14,C,2.6,.1,.1,A,S)});for(let k=0;k<p.length;k++){let A=p[k],L=p[(k+1)%p.length],C=Math.hypot(L[0]-A[0],L[1]-A[1]),I=Math.atan2(L[1]-A[1],L[0]-A[0]);if(C<6)continue;for(let Y=2.4;Y<C-1;Y+=2.6){let it=A[0]+(L[0]-A[0])*Y/C,Q=A[1]+(L[1]-A[1])*Y/C;for(let at of[m*.62,m*.2])if(h(Y+k+at)<.85){c.box(it,M+at,Q,.5,1.35,.1,I,x);for(let G of[-.14,.14])c.box(it+Math.cos(I)*G,M+at,Q+Math.sin(I)*G,.04,1.35,.22,I,h(Y)<.5?g:y)}}let N=Math.sign((L[0]-A[0])*(w-A[1])-(L[1]-A[1])*(v-A[0])),V=(L[1]-A[1])/C*N,W=-(L[0]-A[0])/C*N;if(V>.5)for(let[Y,it,Q,at]of[[.25,4,8,.62],[.45,4.5,8,.55],[.62,7,6,1.35],[.67,9,6,1.5],[.72,6.5,6,1.3],[.7,11,6,1.45],[.35,3,5,.8],[.4,2.6,5,.6],[.55,3,5,.75]]){let G=A[0]+(L[0]-A[0])*Y+V*it,B=A[1]+(L[1]-A[1])*Y+W*it;a(G,B)||o.push([G,B,at,Q])}}}let u=new fe(c.geo(),r);u.castShadow=u.receiveShadow=!0,s.add(u)}var em,sm,am=bi(()=>{Fi();nr();tm();em=[[86,-2472],[127,-2482],[127,-2469],[-173,461],[-109.5,396.8],[-11.6,419.6],[-112,434.5]];sm=(i,t,e,n,s)=>{let r=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],o=Math.hypot(...r)||1,a=Math.abs(r[1]/o)>.9?[1,0,0]:[0,1,0],l=(p,_)=>[p[1]*_[2]-p[2]*_[1],p[2]*_[0]-p[0]*_[2],p[0]*_[1]-p[1]*_[0]],c=p=>{let _=Math.hypot(...p);return p.map(g=>g/_*n)},h=c(l(r,a)),f=c(l(r,h)),u=(p,_,g)=>[0,1,2].map(x=>p[x]+h[x]*_+f[x]*g),d=[[1,1],[-1,1],[-1,-1],[1,-1]];for(let p=0;p<4;p++){let[_,g]=[d[p],d[(p+1)%4]];i.quad(u(t,..._),u(t,...g),u(e,...g),u(e,..._),s,0,0,1,1,[9,0])}}});async function D1(i){ef++;let t=[],e=0;try{let n=i.body.getReader();for(;;){let{done:s,value:r}=await n.read();if(s)break;t.push(r),e+=r.length,tf+=r.length,I1()}return new Blob(t)}catch(n){throw tf-=e,n}finally{ef--,L1()}}async function ir(i,t=!0,e=4096){let n=await N1(i);n.width>e&&(n=await createImageBitmap(n,{resizeWidth:e,resizeHeight:Math.round(n.height*e/n.width),resizeQuality:"high",premultiplyAlpha:"none"}));let s=new vn(n);return s.flipY=!1,s.colorSpace=t?nn:mi,s.generateMipmaps=!0,s.minFilter=Xn,s.anisotropy=4,s.needsUpdate=!0,s}async function hm(i,t){let e=await Promise.all(i.map(async l=>createImageBitmap(await Wc(l),{colorSpaceConversion:"none"}))),n=Vc?256:512,s=new Uint8Array(n*n*4*12),r=document.createElement("canvas");r.width=r.height=n;let o=r.getContext("2d",{willReadFrequently:!0});for(let l=0;l<12;l++)o.save(),o.translate(0,n),o.scale(1,-1),o.drawImage(e[l/6|0],0,l%6*512,512,512,0,0,n,n),o.restore(),s.set(o.getImageData(0,0,n,n).data,l*n*n*4);let a=new Vs(s,n,n,12);return a.format=ei,a.colorSpace=t?nn:mi,a.wrapS=a.wrapT=rs,a.magFilter=_n,a.minFilter=Xn,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}async function um(){let[i,t,e,n]=await Promise.all([hm(["tc0.webp","tc1.webp"],!0),hm(["tn0.webp","tn1.webp"],!1),ir("fc.webp",!0,Vc?1024:2048),ir("fn.webp",!1,Vc?1024:2048)]);se.tc.value=i,se.tn.value=t,se.fc.value=e,se.fn.value=n}var lm,Vc,ua,P1,tf,ef,nf,cm,I1,L1,Wc,N1,sf,U1,fm,dm=bi(()=>{Fi();nr();lm=window.KSA||{},Vc=matchMedia("(pointer:coarse)").matches,ua=document.getElementById("hq"),P1=3614072,tf=0,ef=0,nf=!1,cm=0,I1=()=>{!nf&&ua&&(ua.hidden=!1,ua.textContent=`טוען גרפיקה מלאה ${Math.min(99,Math.round(tf/P1*100))}%`)},L1=()=>{clearTimeout(cm),cm=setTimeout(()=>{!ef&&!nf&&(nf=!0,ua&&(ua.hidden=!0))},2500)};Wc=async(i,t=2)=>{try{let e=await fetch(`a/${i}${lm[i]?"?"+lm[i]:""}`);if(!e.ok)throw Error(e.status);return await D1(e)}catch(e){if(!t)throw e;return await new Promise(n=>setTimeout(n,1500)),Wc(i,t-1)}},N1=async i=>createImageBitmap(await Wc(i),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),sf=async i=>new DataView(await new Response((await Wc(i)).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());U1={},fm=i=>U1[i]??=ir(`sky_${i}.webp`,!0,Vc?2048:4096).then(t=>(t.wrapS=rs,t))});function pm({scene:i,wood:t,tiles:e,cellOf:n,ground:s,hs:r,small:o,tr:a,tm:l,lf:c,bin:h}){let f=h.getUint32(0,!0),u=JSON.parse(new TextDecoder().decode(new Uint8Array(h.buffer,4,f))),d=4+f,p=(B,ot)=>{let $=new B(h.buffer.slice(d,d+ot*B.BYTES_PER_ELEMENT));return d+=ot*B.BYTES_PER_ELEMENT,d+=-d&3,$};d+=-d&3;let _={value:new Be(0,0,0,0)},g=new $e({map:c,side:Ke,alphaTest:.42,vertexColors:!0});g.customProgramCacheKey=()=>"ks-twig";let x="vBk=bk;{float w=smoothstep(1.5,9.,position.y)*(1.-bk*.6);vec3 o=instanceMatrix[3].xyz;transformed.x+=w*(sin(uTime*1.3+o.x+position.y*.5)*.06+sin(uTime*3.1+position.x*2.+o.z)*.022);transformed.z+=w*cos(uTime*1.1+o.z+position.z)*.05;}";g.onBeforeCompile=B=>{gi(B),B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
attribute float bk;varying float vBk;varying vec3 vGW;uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
`+x+"vGW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;"),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
varying float vBk;varying vec3 vGW;
`+Is).replace("#include <map_fragment>","vec2 u_=vBk>.5?vec2((2.+.02+.96*fract(vMapUv.x))/3.,(1.+.02+.96*fract(vMapUv.y))/2.):vMapUv;vec4 lc=vBk>.5?textureGrad(map,u_,dFdx(vMapUv)*vec2(.33,.5),dFdy(vMapUv)*vec2(.33,.5)):texture2D(map,u_);if(vBk>.5)lc.a=1.;diffuseColor*=lc;").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{vec3 V=normalize(vGW-cameraPosition);reflectedLight.directDiffuse+=diffuseColor.rgb*uSunC*(1.-vBk)*(.10+.85*pow(max(0.,dot(V,uSunD)),3.))*(1.-uNight*.9);}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*headl(vGW);`)};let y=new Zs({map:c,alphaTest:.42,side:Ke});y.onBeforeCompile=B=>{B.uniforms.uTime=se.time,B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
attribute float bk;varying float vBk;uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
`+x),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
varying float vBk;`).replace("#include <map_fragment>","diffuseColor.a*=vBk>.5?1.:texture2D(map,vMapUv).a;")};let S=o?16:44,v=o?26:46,w=u.map(B=>{let ot=p(Int16Array,B.q*12),$=p(Int8Array,B.q*3),ht=p(Int16Array,B.v*3),lt=p(Int8Array,B.v*3),Z=p(Int16Array,B.v*2),K=p(Uint16Array,B.i),yt=o&&!B.strip?B.q>>1:B.q,Nt=yt*4+B.v,Ut=new Float32Array(Nt*3),Ot=new Float32Array(Nt*3),jt=new Float32Array(Nt*2),pe=new Float32Array(Nt*3),Xt=new Float32Array(Nt),le=[],re=B.slot%3,Ne=1-(B.slot/3|0);for(let At=0;At<yt;At++){let Qt=.58+r(At+B.q)*.42,wt=[0,1,2].map(Et=>(ot[At*12+Et]+ot[At*12+6+Et])/800),Ce=o&&!B.strip?1.35:1;for(let Et=0;Et<4;Et++){let oe=At*4+Et;for(let b=0;b<3;b++)Ut[oe*3+b]=wt[b]+(ot[At*12+Et*3+b]/400-wt[b])*Ce,Ot[oe*3+b]=$[At*3+b]/127,pe[oe*3+b]=B.tint[b]*Qt*[1.12,.98,.8][b]*(B.n==="cypress"?1.05:1);let D=Et===0||Et===3?1:0;B.strip&&(D=(At%B.strip+D)/B.strip),jt[oe*2]=(re+(Et>1?.985:.015))/3,jt[oe*2+1]=(Ne+.015+D*.97)/2}le.push(At*4,At*4+1,At*4+2,At*4,At*4+2,At*4+3)}let Ie=yt*4;for(let At=0;At<B.v;At++){for(let Qt=0;Qt<3;Qt++)Ut[(Ie+At)*3+Qt]=ht[At*3+Qt]/400,Ot[(Ie+At)*3+Qt]=lt[At*3+Qt]/127,pe[(Ie+At)*3+Qt]=B.n==="eucalyptus"?[1.9,1.85,1.75][Qt]:B.n==="fan"?[1.25,1.2,1.1][Qt]:.95;jt[(Ie+At)*2]=Z[At*2]/250,jt[(Ie+At)*2+1]=Z[At*2+1]/250,Xt[Ie+At]=1}for(let At of K)le.push(Ie+At);let he=new De,X=(At,Qt,wt)=>he.setAttribute(At,new rn(Qt,wt));X("position",Ut,3),X("normal",Ot,3),X("uv",jt,2),X("color",pe,3),X("bk",Xt,1),he.setIndex(le);let xe=new Vn(he,g,S);return xe.customDepthMaterial=y,xe.count=0,xe.castShadow=xe.receiveShadow=!0,xe.frustumCulled=!1,i.add(xe),xe}),M="attribute vec4 ip;attribute vec4 it;varying vec2 vQ;varying vec3 vR,vF,vTn;uniform vec4 uNear;uniform vec3 uEye;uniform float uTime;",m=`vec3 f_=normalize(uEye-ip.xyz),h_=normalize(vec3(f_.x,0.,f_.z)+1e-5),r_=vec3(h_.z,0.,-h_.x),u_=normalize(mix(vec3(0.,1.,0.),cross(f_,r_),smoothstep(.35,.95,f_.y)));float in_=ip.w>1.7&&distance(ip.xz,uNear.xy)<uNear.z?0.:1.;
vec3 transformed=ip.xyz+(r_*position.x+u_*(position.y-.004))*ip.w*in_;transformed+=r_*sin(uTime*1.2+ip.x)*.05*position.y*position.y;vQ=vec2(mod(it.x,4.)+(it.w>.5?.5-position.x:.5+position.x),3.-floor(it.x/4.)+position.y)*.25;vR=it.w>.5?-r_:r_;vF=h_;vTn=vec3(it.y,it.z,1.);`,E={value:new z},P={value:new z},R=new $e({map:a,alphaTest:.4,side:Ke});R.customProgramCacheKey=()=>"ks-bill";let F={value:l};R.onBeforeCompile=B=>{gi(B),B.uniforms.uNear=_,B.uniforms.uEye=E,B.uniforms.uNm=F,B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGW;`+M).replace("#include <begin_vertex>",m+"vGW=transformed;"),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vQ;varying vec3 vR,vF,vTn,vGW;uniform sampler2D uNm;
`+Is).replace("#include <map_fragment>",`vec4 tc_=texture2D(map,vQ);float lod_=max(length(dFdx(vQ)),length(dFdy(vQ)))*${o?1024:2048}.;tc_.a*=1.+.28*log2(max(1.,lod_));diffuseColor*=vec4(tc_.rgb*vec3(1.30,1.16,.92)*vTn,tc_.a);`).replace("#include <normal_fragment_begin>","vec3 nt_=texture2D(uNm,vQ).xyz*2.-1.;vec3 wn_=normalize(vR*nt_.x+vec3(0.,nt_.y+.25,0.)+vF*nt_.z);vec3 normal=normalize((viewMatrix*vec4(wn_,0.)).xyz);vec3 nonPerturbedNormal=normal;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{vec3 V=normalize(vGW-cameraPosition);reflectedLight.directDiffuse+=diffuseColor.rgb*uSunC*(.07+.55*pow(max(0.,dot(V,uSunD)),3.))*(1.-uNight*.9);}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*headl(vGW);`)};let k=new Zs({map:a,alphaTest:.4,side:Ke});k.onBeforeCompile=B=>{B.uniforms.uNear=_,B.uniforms.uEye=P,B.uniforms.uTime=se.time,B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
`+M).replace("#include <begin_vertex>",m),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vQ;`).replace("#include <map_fragment>","diffuseColor*=texture2D(map,vQ);")};let A=new On(1,1);A.translate(0,.5,0);let L=new Map,C=new Map,I=24;for(let B of t){let[ot,$,ht,lt]=B,Z=u[lt],K=r(ot*.3+$),yt=s(ot,$)-.08;B.y=yt,B.h=K;let Nt=ht*Z.size*(.92+K*.2);B.s=Nt/Z.size;let Ut=n(ot,$);L.has(Ut)||L.set(Ut,[]),L.get(Ut).push([ot,yt,$,Nt,Z.tiles[K*7.7%1*Z.tiles.length|0],.86+r(ot+$*.3)*.3,.88+r($+ot*.3)*.22,K>.5?1:0]);let Ot=Math.floor(ot/I)+","+Math.floor($/I);C.has(Ot)||C.set(Ot,[]),C.get(Ot).push(B)}for(let[B,ot]of L){ot.sort((K,yt)=>r(K[0]+K[2])-r(yt[0]+yt[2]));let $=new qo;$.index=A.index,$.setAttribute("position",A.attributes.position),$.setAttribute("normal",A.attributes.normal),$.setAttribute("uv",A.attributes.uv),$.setAttribute("ip",new os(new Float32Array(ot.flatMap(K=>K.slice(0,4))),4)),$.setAttribute("it",new os(new Float32Array(ot.flatMap(K=>K.slice(4))),4)),$.instanceCount=ot.length;let ht=1e9,lt=-1e9;for(let K of ot)ht=Math.min(ht,K[1]),lt=Math.max(lt,K[1]);$.boundingSphere=new Ci(new z(B.x,(ht+lt)/2+5,B.z),200+(lt-ht)/2);let Z=new fe($,R);Z.customDepthMaterial=k,Z.castShadow=Z.receiveShadow=!0,Z.userData.n=ot.length,Z.matrixAutoUpdate=!1,i.add(Z),B.wood=Z}let N=new Pe,V=new qe,W=new z(0,1,0),Y=new z,it=new z,Q=1e9,at=1e9,G=1e9;return(B,ot)=>{if(E.value.copy(B),P.value.copy(B).addScaledVector(ot,4e4),Math.hypot(B.x-Q,B.z-at,B.y-G)<3)return;Q=B.x,at=B.z,G=B.y;let $=B.y-s(B.x,B.z),ht=[];if($<60)for(let Z=-2;Z<=2;Z++)for(let K=-2;K<=2;K++)for(let yt of C.get(Math.floor(B.x/I)+Z+","+(Math.floor(B.z/I)+K))||[]){let Nt=Math.hypot(yt[0]-B.x,yt[1]-B.z);Nt<v&&yt.s*u[yt[3]].size>1.7&&ht.push([Nt,yt])}ht.sort((Z,K)=>Z[0]-K[0]),_.value.set(B.x,B.z,ht.length>S?ht[S][0]:v,0),$>=60&&(_.value.z=0),ht=ht.slice(0,S);let lt=w.map(()=>0);for(let[,Z]of ht){let K=Z[3];w[K].setMatrixAt(lt[K]++,N.compose(Y.set(Z[0],Z.y,Z[1]),V.setFromAxisAngle(W,Z.h*6.283),it.setScalar(Z.s)))}w.forEach((Z,K)=>{Z.count=lt[K],Z.visible=lt[K]>0,Z.instanceMatrix.needsUpdate=!0})}}var mm=bi(()=>{Fi();nr()});function z1(i,t){let e=[],n=[],s=[],r=c=>{let h=of(B1,c),f=of(O1,c),u=of(F1,c,.05),d=Math.min(.95-c*.022,u-.035),p=u-d,_=h*(.93-.2*Math.min(1,p/.5));return[p,x=>{let y=[[0,0,f],[.1,h*.8,f],[.18,h*.945,f+.06],[.27,h*.988,f+.2],[.38,h,f+(d-f)*.62],[.46,h*.985,d-.07],[.52,h*.95,d],[.69,(h*.95+_)/2+.018*Math.min(1,p*2),d+(p-.06)*.5],[.86,_,u-Math.min(.06,p*.7)],[.91,_*.9,u-Math.min(.022,p*.3)],[.96,_*.55,u],[1,0,u+.006]];for(let S=1;S<y.length;S++)if(x<=y[S][0]+1e-6){let v=(x-y[S-1][0])/(y[S][0]-y[S-1][0]);return[y[S-1][1]+(y[S][1]-y[S-1][1])*v,y[S-1][2]+(y[S][2]-y[S-1][2])*v]}}]},o=t.length,a=2*o-1;for(let c of i){let[h,f]=r(c);for(let u=0;u<a;u++){let d=u<o?t[u]:t[a-1-u],[p,_]=f(d);e.push(u<o?p:-p,_,c),n.push(d,h)}}for(let c=1;c<i.length;c++)for(let h=0;h<a-1;h++){let f=(c-1)*a+h,u=f+1,d=f+a,p=d+1;s.push(f,u,d,u,p,d)}for(let[c,h]of[[0,1],[i.length-1,-1]]){let f=e.length/3;e.push(0,(e[c*a*3+1]+e[(c*a+o-1)*3+1])/2,i[c]+(c?.02:-.02)),n.push(.3,0);for(let u=0;u<a-1;u++)h>0?s.push(f,c*a+u+1,c*a+u):s.push(f,c*a+u,c*a+u+1)}let l=new De;return l.setAttribute("position",new ne(e,3)),l.setAttribute("ka",new ne(n,2)),l.setIndex(s),l.computeVertexNormals(),l}function Xc(){let i=z1([-2.2,-2.1,-1.95,-1.62,-1,-.1,.37,1.06,1.6,2,2.13,2.2],[0,.1,.27,.38,.52,.69,.86,.91,1]).toNonIndexed(),t=[...i.attributes.position.array],e=[...i.attributes.normal.array],n=[...i.attributes.ka.array];for(let r of[-1,1])for(let o of[-fa,fa]){let a=new fi(Qr,Qr,.22,14).toNonIndexed();a.rotateZ(Math.PI/2),a.translate(r*.775,Qr,o),t.push(...a.attributes.position.array),e.push(...a.attributes.normal.array);for(let l=0;l<a.attributes.position.count;l++)n.push(-1,0)}for(let r of[-1,1]){let o=new Li(.1,6,5).toNonIndexed();o.scale(1.1,.8,.7),o.translate(r*.96,1,.72),t.push(...o.attributes.position.array),e.push(...o.attributes.normal.array);for(let a=0;a<o.attributes.position.count;a++)n.push(.4,0)}let s=new De;return s.setAttribute("position",new ne(t,3)),s.setAttribute("normal",new ne(e,3)),s.setAttribute("ka",new ne(n,2)),s}function qc(i){let t=new $e({side:Ke});return t.onBeforeCompile=e=>{gi(e),H1(e),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGW;varying vec3 vWN;`).replace("#include <project_vertex>",`#include <project_vertex>
{mat4 I=modelMatrix;
#ifdef USE_INSTANCING
I=modelMatrix*instanceMatrix;
#endif
vGW=(I*vec4(transformed,1.)).xyz;vWN=mat3(I)*normal;}`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGW;varying vec3 vWN;
`+Is+k1).replace("#include <color_fragment>",`vec3 em_,rf_;{float g_;vec3 b_=diffuseColor.rgb;
#ifdef USE_COLOR
b_*=vColor.rgb;
#endif
vec4 q_=carPaint(b_,em_,g_);if(!gl_FrontFacing)q_=vec4(.01);diffuseColor.rgb=q_.rgb;vec3 V=normalize(vGW-cameraPosition),N=normalize(vWN);float fr=pow(1.-clamp(-dot(V,N),0.,1.),4.);vec3 R=reflect(V,N);
rf_=(skyc(R)*mix(vec3(.05+.55*fr),vec3(.13,.115,.10)+.6*fr,g_)+uSunC*pow(max(0.,dot(R,uSunD)),160.)*1.6)*(1.-q_.a*1.4)*step(-.5,vK.x);if(!gl_FrontFacing)rf_=vec3(0.);}`).replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=rf_+em_*${i?"1.":"0."};`)},t.customProgramCacheKey=()=>"ks-parked"+!!i,t}function gm(){let i=new pn,t=new pn,e=.94;i.add(t),t.scale.setScalar(e);let n=v=>new zr(v),s=v=>new Bo(v),r=Ke,o={paint:s({color:"#a30d14",metalness:.55,roughness:.34,clearcoat:1,clearcoatRoughness:.03,side:r}),trim:s({color:"#0a0b0d",metalness:.2,roughness:.3,clearcoat:1,clearcoatRoughness:.05,side:r}),glass:n({color:"#06090b",roughness:.03,metalness:.1,transparent:!0,opacity:.62,side:r,depthWrite:!1}),head:n({color:"#dfe6ea",emissive:"#fff4dc",emissiveIntensity:1.2,roughness:.2}),brake:n({color:"#5a0505",emissive:"#ff1408",emissiveIntensity:.5,roughness:.25}),sign:n({color:"#5c1a06",emissive:"#ff3a10",emissiveIntensity:.15,roughness:.25}),mirror:n({color:"#ccd2d6",metalness:1,roughness:.04}),rim:n({color:"#b9bdc2",metalness:.95,roughness:.22,side:r}),rimd:n({color:"#17191b",metalness:.8,roughness:.35,side:r}),tyre:n({color:"#101112",roughness:.88}),disc:n({color:"#6b6e72",metalness:.9,roughness:.35}),cal:n({color:"#d6a400",roughness:.4}),chrome:n({color:"#c8ccd0",metalness:1,roughness:.15}),dash:n({color:"#0b1418",emissive:"#4cc3ff",emissiveIntensity:.25,roughness:.3}),leather:n({color:"#7a4a2c",roughness:.62,side:r}),seat:n({color:"#1b1c1e",roughness:.75,side:r}),black:n({color:"#0c0d0e",roughness:.6,side:r})},a=new fe(Xc(),qc(!0));a.material.color.set("#8c1016"),i.add(a);let l=document.createElement("canvas");l.width=520,l.height=112;let c=l.getContext("2d");c.fillStyle="#f7c500",c.fillRect(0,0,520,112),c.strokeStyle="#111",c.lineWidth=7,c.strokeRect(5,5,510,102),c.fillStyle="#1d4ba0",c.fillRect(9,9,46,94),c.fillStyle="#fff",c.font="bold 26px Arial",c.textAlign="center",c.fillText("IL",32,92),c.fillStyle="#111",c.font="bold 78px Arial",c.fillText("KS · 8 · 90",288,84);let h=new Ii(l);h.colorSpace=nn,h.anisotropy=4,o.plate=n({map:h,roughness:.55});let f=new fe(new On(2.9,5.2),new Tn({map:jr(),transparent:!0,depthWrite:!1,opacity:.92,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-16}));f.rotation.x=-Math.PI/2,f.position.y=.03,f.renderOrder=2,i.add(f);let u=new Tn({color:0,transparent:!0,opacity:.5,depthWrite:!1,side:r,polygonOffset:!0,polygonOffsetFactor:-7,polygonOffsetUnits:-14,stencilWrite:!0,stencilFunc:yu,stencilRef:0,stencilZPass:vu}),d=[],p=(v,w=1)=>{let M=new fe(v,u);M.matrixAutoUpdate=!1,M.renderOrder=1,M.frustumCulled=!1,M.userData.k=w,i.add(M),d.push(M)};p(a.geometry);let _=[],g=new z,x=new qe,y=new Pe,S=.36;return i.userData={paint:o.paint,sun(v){g.copy(v).applyQuaternion(x.copy(i.quaternion).invert());let w=Math.max(.2,g.y);for(let M of d)M.matrix.set(1,-g.x/w,0,0,0,0,0,.025,0,-g.z/w,1,0,0,0,0,1).multiply(y.makeScale(M.userData.k,M.userData.k,M.userData.k))},sunOn(v){u.opacity=v},pose(v,w,M,m,E){for(let P of _)P.spin.rotation.x+=w*v/S,P.front&&(P.steer.rotation.y=M);t.rotation.set(E,0,m),a.rotation.copy(t.rotation),o.brake.emissiveIntensity=.35+se.night.value*.8+se.brake.value*5,o.sign.emissiveIntensity=.1+se.brake.value*1.2,o.head.emissiveIntensity=1+se.night.value*5,o.dash.emissiveIntensity=.2+se.night.value},env(v){for(let w in o)o[w].envMap=v;o.paint.envMapIntensity=.85,o.glass.envMapIntensity=1.5},async load(v){let w=await v("car.bin"),M=w.getUint32(0,!0),m=JSON.parse(new TextDecoder().decode(new Uint8Array(w.buffer,4,M))),E={},P=4+M;for(let[R,F,k,A]of m){let[L,C]=R.split(":"),I=new Int16Array(w.buffer.slice(P,P+F*6)),N=new Int8Array(w.buffer.slice(P+F*6,P+F*9));P+=F*9,P+=(4-F*9%4)%4;let V=new(A===4?Uint32Array:Uint16Array)(w.buffer.slice(P,P+k*A));if(P+=k*A,P+=(4-k*A%4)%4,C==="lic")continue;let W=new De,Y=new Float32Array(F*3),it=new Float32Array(F*3);for(let Q=0;Q<F*3;Q++)Y[Q]=I[Q]/8e3,it[Q]=N[Q]/127;if(W.setAttribute("position",new rn(Y,3)),W.setAttribute("normal",new rn(it,3)),W.setIndex(new rn(V,1)),L)(E[L]??=[]).push([C,W]);else{let Q=new fe(W,o[C]);C==="glass"&&(Q.renderOrder=4),t.add(Q),/paint|trim|black/.test(C)&&p(W,e)}}for(let R in E){let F=E[R].find(it=>it[0]==="tyre")[1],k=R[0]==="F";F.computeBoundingBox();let A=F.boundingBox.getCenter(new z),L=F.attributes.position,C=0,I=0,N=0;for(let it=0;it<L.count;it++){let Q=L.getX(it)-A.x,at=L.getZ(it)-A.z;C+=Q*Q,I+=at*at,N+=Q*at}let V=.5*Math.atan2(2*N,C-I);V=Math.PI/2-V,V>Math.PI/2&&(V-=Math.PI),V<-Math.PI/2&&(V+=Math.PI);let W=new pn,Y=new pn;W.scale.setScalar(e),W.position.copy(A).multiplyScalar(e),W.add(Y),S=A.y*e;for(let[it,Q]of E[R])Q.translate(-A.x,-A.y,-A.z),Q.rotateY(-V),(it==="cal"?W:Y).add(new fe(Q,o[it]));i.add(W),_.push({steer:W,spin:Y,front:k})}for(let[R,F,k,A]of[[-2,.37,Math.PI,.12],[2.4,.33,0,-.1]]){let L=new fe(new On(.5,.11),o.plate);L.position.set(0,F,R),L.rotation.set(A,k,0,"YXZ"),t.add(L)}i.remove(a,d[0]),d.shift()}},i}var F1,O1,B1,rf,of,fa,Qr,k1,H1,xm=bi(()=>{Fi();nr();F1=[[-2.2,.84],[-2.15,.96],[-2.05,1.03],[-1.62,1.4],[-1.2,1.475],[-.5,1.51],[.1,1.49],[.36,1.45],[1.08,1],[1.5,.945],[1.92,.86],[2.1,.76],[2.2,.6]],O1=[[-2.2,.36],[-2.08,.28],[-1.6,.24],[1.6,.22],[2.05,.27],[2.2,.4]],B1=[[-2.2,.81],[-2.12,.86],[-1.8,.89],[-1.2,.905],[1.1,.9],[1.7,.875],[2,.8],[2.12,.7],[2.2,.52]],rf=(i,t)=>{if(t<=i[0][0])return i[0][1];for(let e=1;e<i.length;e++)if(t<=i[e][0]){let[n,s]=i[e-1],[r,o]=i[e];return s+(o-s)*(t-n)/(r-n)}return i[i.length-1][1]},of=(i,t,e=.06)=>(rf(i,t-e)+rf(i,t)*2+rf(i,t+e))/4,fa=1.33,Qr=.335;k1=`varying vec2 vK;varying vec3 vL;
float Se(float a,float x){float f=fwidth(x)*.8+1e-4;return smoothstep(a-f,a+f,x);}
float Bd(float x,float c,float w){float f=fwidth(x)*.8+1e-4;return (1.-smoothstep(w-f,w+f,abs(x-c)))*min(1.,w/f);}
vec4 carPaint(vec3 body,out vec3 em,out float gls){em=vec3(0.);gls=0.;float k=vK.x,gh=vK.y,z=vL.z,y=vL.y,ax=abs(vL.x);
if(k<-.5){float r=length(vec2(abs(z)-${fa},y-${Qr})),a=atan(y-${Qr},abs(z)-${fa});float sp=smoothstep(.18,.34,abs(fract(a/6.2832*5.)-.5)*2.*(.55+r*2.2));vec3 c=mix(vec3(.022),mix(vec3(.05),vec3(.50,.51,.53),max(sp*step(.055,r),step(.195,r))),1.-step(.232,r));return vec4(c,.4);}
float dw=length(vec2(abs(z)-${fa},y-${Qr}));if(ax>.52&&dw<.385){discard;return vec4(0.);}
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
gls=max(gls,0.);return vec4(c,mix(rg,.04,gls));}`,H1=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 ka;varying vec2 vK;varying vec3 vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vK=ka;vL=position;`)}});function vm({D:i,G:t,CS:e,NX:n,NY:s,ground:r,hit:o,cells:a,scene:l,camera:c,car:h,places:f,ribbon:u,wake:d,note:p,KIND:_,hs:g,heightOf:x,small:y,wallM:S,Buf:v,C:w,parkedGeo:M,trafficMat:m}){let E=(U,j)=>U>t.x+3&&j>t.z+3&&U<t.x+n*e-3&&j<t.z+s*e-3,P=new Map,R=25,F=(U,j)=>U*100003+j,k=new Map,A=[],L=[],C=[],I=[],N=[],V=(U,j)=>{let nt=U+","+j,O=k.get(nt);return O===void 0&&(k.set(nt,O=A.length),A.push(U/10),L.push(j/10),C.push([]),I.push([])),O},W=i.r.map(([U,j,nt,O,et,J,pt,ct])=>{let ft=ct.length,Mt=ct[0]===ct[ft-2]&&ct[1]===ct[ft-1],xt=0;for(let Ht=2;Ht<ft;Ht+=2)xt+=Math.hypot(ct[Ht]-ct[Ht-2],ct[Ht+1]-ct[Ht-1])/10;return{k:U,w:j,one:nt,name:J||"",ref:pt||"",drive:_[U]<3&&!et&&O!==2,circle:Mt&&nt&&xt<260,walk:_[U]<2&&(J||U==="residential")&&!et,f:ct}});W.forEach((U,j)=>{let nt=U.f;for(let O=2;O<nt.length;O+=2){let et=nt[O-2]/10,J=nt[O-1]/10,pt=nt[O]/10,ct=nt[O+1]/10,ft=Math.hypot(pt-et,ct-J);if(!ft||!E(et,J)||!E(pt,ct))continue;let Mt={ax:et,az:J,bx:pt,bz:ct,len:ft,w:U,a:-1,b:-1};if(U.drive){let Ht=V(nt[O-2],nt[O-1]),Pt=V(nt[O],nt[O+1]),It=ft/(Yc(U.k)*(U.k==="service"?.55:1)/3.6);Mt.a=Ht,Mt.b=Pt,C[Ht].push({to:Pt,len:ft,c:It,w:U}),U.one||C[Pt].push({to:Ht,len:ft,c:It,w:U}),I[Ht].push(Pt),I[Pt].push(Ht)}let xt=9;for(let Ht=Math.floor((Math.min(et,pt)-xt)/R);Ht<=(Math.max(et,pt)+xt)/R;Ht++)for(let Pt=Math.floor((Math.min(J,ct)-xt)/R);Pt<=(Math.max(J,ct)+xt)/R;Pt++){let It=F(Ht,Pt),ee=P.get(It);ee||P.set(It,ee=[]),ee.push(Mt)}}});let Y=(U,j)=>P.get(F(Math.floor(U/R),Math.floor(j/R)))||[];function it(U,j,nt=null){let O=null,et=1e9;for(let J of Y(U,j)){if(!J.w.drive)continue;let pt=J.bx-J.ax,ct=J.bz-J.az,ft=Oi(((U-J.ax)*pt+(j-J.az)*ct)/(J.len*J.len),0,1),Mt=J.ax+pt*ft,xt=J.az+ct*ft,Ht=Math.hypot(Mt-U,xt-j),Pt=Math.atan2(pt,ct),It=Ht;if(nt!==null){let ee=Math.abs(to(Pt-nt)),ve=Math.min(ee,Math.PI-ee);It+=ve*5,ee>Math.PI/2&&!J.w.one&&(Pt+=Math.PI)}J.w.k==="service"&&(It+=1.5),It<et&&(et=It,O={s:J,d:Ht,px:Mt,pz:xt,a:Pt,t:ft})}return O}let Q=new Map;i.wl.forEach(([U,j,nt,O])=>{let et=Math.ceil(Math.hypot(nt-U,O-j)/8);for(let J=0;J<=et;J++){let pt=(U+(nt-U)*J/et)/10,ct=(j+(O-j)*J/et)/10,ft=F(Math.floor(pt/2),Math.floor(ct/2));Q.has(ft)||Q.set(ft,[]),Q.get(ft).push(pt,ct)}});let at=(U,j)=>{for(let nt=-1;nt<=1;nt++)for(let O=-1;O<=1;O++){let et=Q.get(F(Math.floor(U/2)+nt,Math.floor(j/2)+O));if(et){for(let J=0;J<et.length;J+=2)if(Math.hypot(et[J]-U,et[J+1]-j)<.8)return!0}}return!1},G=(U,j,nt)=>{for(let O of Y(U,j)){let et=O.bx-O.ax,J=O.bz-O.az,pt=Oi(((U-O.ax)*et+(j-O.az)*J)/(O.len*O.len),0,1);if(Math.hypot(O.ax+et*pt-U,O.az+J*pt-j)<O.w.w/2+(O.w.walk?1.75:.15)+nt)return!1}return!0};function B(U){let j=new Float64Array(A.length).fill(1e18),nt=new Int32Array(A.length).fill(-1),O=new Array(A.length),et=[],J=(ct,ft)=>{let Mt=et.length;for(et.push([ct,ft]);Mt;){let xt=Mt-1>>1;if(et[xt][0]<=ct)break;et[Mt]=et[xt],Mt=xt}et[Mt]=[ct,ft]},pt=()=>{let ct=et[0],ft=et.pop();if(et.length){let Mt=0;for(;;){let xt=2*Mt+1;if(xt>=et.length||(xt+1<et.length&&et[xt+1][0]<et[xt][0]&&xt++,et[xt][0]>=ft[0]))break;et[Mt]=et[xt],Mt=xt}et[Mt]=ft}return ct};for(let[ct,ft]of U)j[ct]=ft,J(ft,ct);for(;et.length;){let[ct,ft]=pt();if(!(ct>j[ft]))for(let Mt of C[ft]){let xt=ct+Mt.c+(I[ft].length>2?1.2:0);xt<j[Mt.to]&&(j[Mt.to]=xt,nt[Mt.to]=ft,O[Mt.to]=Mt,J(xt,Mt.to))}}return{cost:j,prev:nt,via:O}}let ot=null,$=new Tn({color:8015359,transparent:!0,opacity:.86,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-10});$.onBeforeCompile=U=>{U.uniforms.uT=ht,U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ra;varying vec4 vA;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vA=ra;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vA;uniform float uT;`).replace("#include <color_fragment>","{float e=abs(vA.x)/vA.z,v=fract((vA.y+abs(vA.x)*1.1)/7.-uT);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.70,1.),smoothstep(.0,.04,v)*(1.-smoothstep(.16,.20,v))*step(e,.72));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.05,.42),smoothstep(.80,.88,e));}")};let ht={value:0},lt=null;function Z(){lt&&(l.remove(lt),lt.geometry.dispose(),lt=null),ot=null}function K(U,j){if(Z(),!U)return At(),!0;let nt=Ut(),O=it(h.position.x,h.position.z,nt)||yt(h.position.x,h.position.z),et=[];if(O.s){let Yt=Math.cos(to(Math.atan2(O.s.bx-O.s.ax,O.s.bz-O.s.az)-nt))>=0;et.push([O.s.b,(1-O.t)*O.s.len/10+(Yt?0:25)]),O.s.w.one||et.push([O.s.a,O.t*O.s.len/10+(Yt?25:0)])}else et.push([O.n,0]);let{cost:J,prev:pt,via:ct}=B(et),ft=-1,Mt=1e9;for(let Yt=0;Yt<A.length;Yt++)if(J[Yt]<1e17){let un=Math.hypot(A[Yt]-U.x,L[Yt]-U.z);un<Mt&&(Mt=un,ft=Yt)}if(ft<0)return p("לא נמצאה דרך לשם מהמקום הזה."),!1;let xt=[],Ht=[];for(let Yt=ft;Yt>=0;Yt=pt[Yt])xt.unshift(Yt),Ht.unshift(ct[Yt]);let Pt=[[h.position.x,h.position.z],...xt.map(Yt=>[A[Yt],L[Yt]])],It=[null,...Ht];It[1]??={w:O.s?O.s.w:W[0],len:0};let ee=[0];for(let Yt=1;Yt<Pt.length;Yt++)ee.push(ee[Yt-1]+Math.hypot(Pt[Yt][0]-Pt[Yt-1][0],Pt[Yt][1]-Pt[Yt-1][1]));let ve=(Yt,un,ai=11)=>{let Mi=Yt,Dn=Pt[Yt];for(;Pt[Mi+un]&&Math.abs(ee[Mi]-ee[Yt])<ai;)Mi+=un;let Gn=Pt[Mi];return un>0?Math.atan2(Gn[0]-Dn[0],Gn[1]-Dn[1]):Math.atan2(Dn[0]-Gn[0],Dn[1]-Gn[1])},Me=Yt=>{for(let un=Yt;un<Pt.length&&ee[un]-ee[Yt]<90;un++)if(It[un]?.w.name)return It[un].w.name;return""},He=[];for(let Yt=1;Yt<Pt.length-1;Yt++){let un=xt[Yt-1],ai=It[Yt].w.circle;if(It[Yt+1].w.circle&&!ai){let Ca=0,zi=Yt+1;for(;zi<Pt.length-1&&(C[xt[zi-1]].some(Jm=>!Jm.w.circle)&&Ca++,!!It[zi+1].w.circle);zi++);He.push({s:ee[Yt],t:"round",n:Math.max(1,Ca),a:to(ve(Math.min(zi,Pt.length-2),1)-ve(Yt,-1)),to:Me(zi+1)}),Yt=zi;continue}if(new Set(I[un]).size<3)continue;let Dn=to(ve(Yt,1)-ve(Yt,-1));if(Math.abs(Dn)<.55||It[Yt].w.name&&It[Yt].w.name===It[Yt+1].w.name&&Math.abs(Dn)<1.25)continue;let Gn=He[He.length-1];if(Gn&&ee[Yt]-Gn.s<18&&Gn.t===(Dn>0?"left":"right")){Gn.to=Me(Yt+1)||Gn.to,Gn.slight=!1;continue}He.push({s:ee[Yt],a:Dn,t:Math.abs(Dn)>2.7?"u":Dn>0?"left":"right",slight:Math.abs(Dn)<.85,to:Me(Yt+1)})}He.push({s:ee[ee.length-1],t:"end",a:0,to:U.n});let Ze=0;for(let Yt=1;Yt<It.length;Yt++)Ze+=(ee[Yt]-ee[Yt-1])/(Yc(It[Yt].w.k)*.72/3.6);ot={p:U,P:Pt,S:ee,man:He,i:1,s:0,len:ee[ee.length-1],T:Ze+He.length*3,off:0,said:{}};let Rn={p:[],a:[],b:[],i:[]};u(Rn,Pt,1.15,1,1,.27);let dn=new De;return dn.setAttribute("position",new ne(Rn.p,3)),dn.setAttribute("ra",new ne(Rn.a,4)),dn.setIndex(Rn.i),lt=new fe(dn,$),lt.renderOrder=1,l.add(lt),j||Xt(`יוצאים אל ${U.n}`),At(),d(),!0}let yt=(U,j)=>{let nt=0,O=1e9;for(let et=0;et<A.length;et++){let J=Math.hypot(A[et]-U,L[et]-j);J<O&&(O=J,nt=et)}return{n:nt}},Nt=new z,Ut=()=>(Nt.set(0,0,1).applyQuaternion(h.quaternion),Math.atan2(Nt.x,Nt.z)),Ot=!1,jt=()=>window.speechSynthesis?.getVoices().find(U=>/^he|^iw/i.test(U.lang)),pe=()=>{Je("#voice").hidden=!jt()};window.speechSynthesis&&(pe(),speechSynthesis.addEventListener?.("voiceschanged",pe)),Je("#voice").onclick=U=>{Ot=!Ot,U.currentTarget.setAttribute("aria-pressed",Ot),Ot&&Xt("הקול פועל")};let Xt=U=>{if(!Ot)return;let j=new SpeechSynthesisUtterance(U);j.lang="he-IL",j.voice=jt()||null,speechSynthesis.cancel(),speechSynthesis.speak(j)},le={};try{le=JSON.parse(localStorage.getItem("ks-stops")||"{}")}catch{}let re=V1.map(([U,j])=>({n:j,p:f.find(nt=>U.test(nt.n))})).filter(U=>U.p),Ne=()=>re.filter(U=>!le[U.n]);Je("#sv").onclick=()=>{let j=i.geo.k,nt=6378137*Math.asinh(Math.tan(i.geo.lat*Math.PI/180)),O=Math.atan(Math.sinh((nt-h.position.z/j)/6378137))*180/Math.PI,et=i.geo.lon+h.position.x/(6378137*j)*180/Math.PI,J=new z(0,0,1).applyQuaternion(h.quaternion),pt=(Math.atan2(J.x,-J.z)*180/Math.PI+360)%360;window.open(`https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${O.toFixed(6)},${et.toFixed(6)}&heading=${pt.toFixed(0)}`,"_blank","noopener")},Je("#stops").onclick=()=>{let U=Ne();if(!U.length){le={};try{localStorage.removeItem("ks-stops")}catch{}At(),p("המסע אופס. אפשר לצאת אליו שוב.");return}U.sort((j,nt)=>Math.hypot(j.p.x-h.position.x,j.p.z-h.position.z)-Math.hypot(nt.p.x-h.position.x,nt.p.z-h.position.z)),K({...U[0].p,n:U[0].n})};let Ie={left:"M34 56V34a10 10 0 0 0-10-10H12m0 0 9-9m-9 9 9 9",right:"M22 56V34a10 10 0 0 1 10-10h12m0 0-9-9m9 9-9 9",u:"M40 56V26a11 11 0 0 0-22 0v16m0 0-8-8m8 8 8-8",round:"M28 58V46m0 0a13 13 0 1 1 13-13m0 0-8-3m8 3 4-8",end:"M16 58V8h24l-5 9 5 9H16",go:"M28 58V10m0 0L16 22m12-12 12 12",sl:"M34 58V38L18 18m0 0v13m0-13h13",sr:"M22 58V38l16-20m0 0v13m0-13H25"},he=U=>U>=1e3?(U/1e3).toFixed(1)+" ק״מ":Math.max(10,Math.round(U/10)*10)+" מ׳",X=["","ראשונה","שנייה","שלישית","רביעית","חמישית"],xe=U=>U.t==="end"?"הגעה ליעד":U.t==="u"?"פניית פרסה":U.t==="round"?`בכיכר, יציאה ${X[U.n]||U.n}`:(U.slight?"היצמדו ":"פנו ")+(U.t==="left"?"שמאלה":"ימינה");function At(){let U=ot;Je("#route").hidden=!U,Je("#dest").hidden=!!U;let j=Ne().length;if(Je("#stops b").textContent=`${re.length-j}/${re.length}`,!U)return;let nt=U.man.find(ct=>ct.s>U.s-3)||U.man[U.man.length-1],O=Math.max(0,nt.s-U.s),et=Math.max(0,U.len-U.s),J=O>600&&nt.t!=="end",pt=U.T*et/U.len;Je("#arrow").setAttribute("d",J?Ie.go:nt.slight?Ie[nt.t==="left"?"sl":"sr"]:Ie[nt.t]),Je("#r-d").textContent=he(O),Je("#r-t").textContent=xe(nt),Je("#r-n").textContent=nt.to,Je("#r-e").textContent=`${Math.max(1,Math.round(pt/60))} דק׳ · ${he(et)} · הגעה ${new Date(Date.now()+pt*1e3).toLocaleTimeString("he",{hour:"2-digit",minute:"2-digit"})}`;for(let ct of[160,35]){let ft=nt.s+"_"+ct;O<ct&&!U.said[ft]&&O>8&&(U.said[ft]=1,ct===35&&(U.said[nt.s+"_160"]=1),Xt((ct===160?`בעוד ${Math.round(O/10)*10} מטר, `:"")+xe(nt)+(nt.to&&nt.t!=="end"?` אל ${nt.to}`:"")))}}Je("#r-x").onclick=()=>K(null);let Qt,wt=(U,j)=>{let nt=Je("#banner");nt.querySelector("small").textContent=U,nt.querySelector("b").textContent=j,nt.classList.add("on"),clearTimeout(Qt),Qt=setTimeout(()=>nt.classList.remove("on"),3600)},Ce=Je("#mini"),Et=Ce.getContext("2d");Ce.width=Ce.height=300;function oe(U){let nt=.7894736842105263,O=h.position.x,et=h.position.z;Et.setTransform(1,0,0,1,0,0),Et.fillStyle="#e8ebe2",Et.fillRect(0,0,300,300),Et.translate(150,175),Et.rotate(U+Math.PI),Et.scale(nt,nt),Et.lineCap="round";let J=new Set,pt=[];for(let ct=-8;ct<=8;ct++)for(let ft=-8;ft<=8;ft++)for(let Mt of Y(O+ct*R,et+ft*R))Mt.w.drive&&!J.has(Mt)&&(J.add(Mt),pt.push(Mt));for(let[ct,ft]of[["#a9b3b0",5],["#ffffff",1.5]])for(let Mt of[0,1]){Et.strokeStyle=ct,Et.beginPath();for(let xt of pt)xt.w.w>8==!!Mt&&(Et.moveTo(xt.ax-O,xt.az-et),Et.lineTo(xt.bx-O,xt.bz-et));Et.lineWidth=(Mt?11:6.5)+ft,Et.stroke()}if(ot){Et.strokeStyle="#7a4dff",Et.lineWidth=8,Et.beginPath(),Et.moveTo(0,0);for(let ft=ot.i;ft<ot.P.length;ft++)Et.lineTo(ot.P[ft][0]-O,ot.P[ft][1]-et);Et.stroke();let ct=ot.P[ot.P.length-1];Et.fillStyle="#c8472f",Et.beginPath(),Et.arc(ct[0]-O,ct[1]-et,11,0,7),Et.fill()}Et.setTransform(1,0,0,1,150,175),Et.fillStyle="#1b7fe0",Et.strokeStyle="#fff",Et.lineWidth=5,Et.beginPath(),Et.moveTo(0,-19),Et.lineTo(14,15),Et.lineTo(0,7),Et.lineTo(-14,15),Et.closePath(),Et.stroke(),Et.fill()}let D=U=>{let j=new $e(U);return j.onBeforeCompile=nt=>{gi(nt),nt.fragmentShader=nt.fragmentShader.replace("#include <common>",`#include <common>
`+Is).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*(.10+uNight*.75);`)},j.customProgramCacheKey=()=>"ks-sign",j},b=(U,j,nt)=>{let O=document.createElement("canvas");O.width=U,O.height=j;let et=O.getContext("2d");et.direction="rtl",et.textAlign="center",et.textBaseline="middle",nt(et);let J=new Ii(O);return J.colorSpace=nn,J.anisotropy=4,D({map:J})},st='"Segoe UI",Arial,sans-serif',vt=(U,j,nt,O)=>{do U.font=`700 ${O}px ${st}`;while(U.measureText(j).width>nt&&--O>12)},dt=new On(1,1),Tt=new $e({color:7173752}),Bt=new $e({color:9147030}),gt=new fi(.045,.045,1,8),_t=new ui(1,1,1);gt.translate(0,.5,0);let Ct=[],qt=new Map;{let U=new Map;W.forEach(j=>{if(!(!j.drive||!j.name))for(let nt=0;nt<j.f.length;nt+=2){let O=k.get(j.f[nt]+","+j.f[nt+1]);if(O===void 0)continue;let et=nt+2<j.f.length?nt+2:nt-2,J=U.get(O);J||U.set(O,J=new Map),J.has(j.name)||J.set(j.name,[Math.atan2(j.f[et]-j.f[nt],j.f[et+1]-j.f[nt+1]),j.w])}});for(let[j,nt]of U)if(nt.size>1){let O=null,et=Math.max(...[...nt.values()].map(J=>J[1]))/2;for(let J of[2.6,4,6,8]){for(let pt=0;pt<8&&!O;pt++){let ct=g(j)*6.28+pt*.785,ft=A[j]+Math.sin(ct)*(et+J),Mt=L[j]+Math.cos(ct)*(et+J);G(ft,Mt,-1.1)&&!o(ft,Mt)&&(O=[ft,Mt])}if(O)break}O&&Ct.push({x:O[0],z:O[1],far:130,make:()=>{let J=new pn,pt=new fe(gt,Tt);return pt.scale.set(1,3.1,1),J.add(pt),[...nt].slice(0,3).forEach(([ct,[ft]],Mt)=>{let xt=qt.get(ct);xt||qt.set(ct,xt=b(512,104,Pt=>{Pt.fillStyle="#f4f6f4",Pt.fillRect(0,0,512,104),Pt.fillStyle="#1c4f9c",Pt.fillRect(5,5,502,94),Pt.fillStyle="#fff",vt(Pt,ct,470,58),Pt.fillText(ct,256,55)}));let Ht=2.92-Mt*.34;for(let Pt of[0,Math.PI]){let It=new fe(dt,xt),ee=ft+Math.PI/2+Pt;It.scale.set(1.5,.3,1),It.position.set(Math.sin(ft)*.8+Math.sin(ee)*.012,Ht,Math.cos(ft)*.8+Math.cos(ee)*.012),It.rotation.y=ee,J.add(It)}}),J}})}}let H=(U,j)=>{let nt=null,O=30;for(let et=-1;et<=1;et++)for(let J=-1;J<=1;J++)for(let pt of a.get(Math.floor(U/30)+et+","+(Math.floor(j/30)+J))||[])for(let ct=0;ct<pt.length;ct++){let ft=pt[(ct+1)%pt.length],Mt=Math.hypot((pt[ct][0]+ft[0])/2-U,(pt[ct][1]+ft[1])/2-j);Mt<O&&(O=Mt,nt=pt)}return nt},mt=[];for(let U of f){if(U.c==="שכונות"||/wild_swimming/.test(U.t))continue;let j=o(U.x,U.z,!0),nt=j>=0?(a.get(Math.floor(U.x/30)+","+Math.floor(U.z/30))||[]).find(Mt=>Mt.n===j):H(U.x,U.z),O=bt(U.x,U.z),[et,J]=_m[U.c]||["","#1f5c4a"],pt=/אוכל|קניות|בריאות|דלק/.test(U.c),ct=U.c==="תיירות וטבע",ft=(Mt,xt)=>b(Mt,xt,Ht=>{Ht.fillStyle=ct?"#6b3f1d":pt?J:"#f3f1ea",Ht.fillRect(0,0,Mt,xt),pt||(Ht.strokeStyle=ct?"#fff":J,Ht.lineWidth=6,Ht.strokeRect(7,7,Mt-14,xt-14)),Ht.fillStyle=pt||ct?"#fff":J;let Pt=(et?et+" ":"")+U.n;vt(Ht,Pt,Mt-50,xt*.56),Ht.fillText(Pt,Mt/2,xt*.54)});if(nt&&O){let Mt=0;for(let Pt=0;Pt<nt.length;Pt++){let It=nt[Pt],ee=nt[(Pt+1)%nt.length];Mt+=It[0]*ee[1]-ee[0]*It[1]}let xt=null,Ht=1e9;for(let Pt=0;Pt<nt.length;Pt++){let It=nt[Pt],ee=nt[(Pt+1)%nt.length],ve=Math.hypot(ee[0]-It[0],ee[1]-It[1]);if(ve<2.4)continue;let Me=(ee[0]-It[0])/ve,He=(ee[1]-It[1])/ve,Ze=Math.sign(Mt),Rn=He*Ze,dn=-Me*Ze,Yt=Oi((U.x-It[0])*Me+(U.z-It[1])*He,1.3,ve-1.3),un=It[0]+Me*Yt,ai=It[1]+He*Yt,Mi=O[0]-un,Dn=O[1]-ai,Gn=Math.hypot(Mi,Dn)||1,Ca=(Mi*Rn+Dn*dn)/Gn;if(o(un+Rn*1.2,ai+dn*1.2))continue;let zi=Math.hypot(un-U.x,ai-U.z)+Gn*.6-Ca*14;zi<Ht&&(Ht=zi,xt={x:un,z:ai,nx:Rn,nz:dn,l:ve,u:Yt,dx:Me,dz:He})}if(xt){let Pt=i.b[nt.n],It=Pt?x(Pt):4,ee=Math.min(xt.l*.92,Oi(U.n.length*.36+1.2,2.6,7)),ve=ee>4.5?.95:.8,Me=Math.min(3,It-.7);for(;mt.some(dn=>Math.hypot(dn[0]-xt.x,dn[1]-xt.z)<3&&Math.abs(dn[2]-Me)<.9)&&Me<14;)Me+=1;mt.push([xt.x,xt.z,Me]);let He=1e9,Ze=-1e9;for(let dn of nt){let Yt=r(dn[0],dn[1]);He=Math.min(He,Yt),Ze=Math.max(Ze,Yt)}let Rn=Math.max((He+Ze)/2+Me,r(xt.x,xt.z)+2.5);Ct.push({x:xt.x,z:xt.z,far:240,place:U,make:()=>{let dn=new pn,Yt=Math.atan2(xt.nx,xt.nz),un=new fe(_t,Bt);un.scale.set(ee,ve,.16),dn.add(un);let ai=new fe(dt,ft(Math.round(Oi(ee/ve,2,8)*110),110));ai.scale.set(ee*.985,ve*.94,1),ai.position.z=.085,dn.add(ai),dn.rotation.y=Yt,dn.position.set(xt.nx*.1,Rn-r(xt.x,xt.z),xt.nz*.1);let Mi=new pn;return Mi.add(dn),Mi}});continue}}if(O&&Math.hypot(O[0]-U.x,O[1]-U.z)<160){let Mt=Math.hypot(U.x-O[0],U.z-O[1])||1,xt=0,Ht=0,Pt=!1;for(let It=2.2;It<12&&!Pt;It+=1)xt=O[0]+(U.x-O[0])/Mt*(O[3]/2+It),Ht=O[1]+(U.z-O[1])/Mt*(O[3]/2+It),Pt=G(xt,Ht,-.9)&&!o(xt,Ht);Pt&&Ct.push({x:xt,z:Ht,far:200,place:U,make:()=>{let It=new pn,ee=ft(560,130);for(let ve of[-1,1]){let Me=new fe(gt,Tt);Me.scale.set(1.3,2.5,1.3),Me.position.set(Math.sin(O[2])*ve,0,Math.cos(O[2])*ve),It.add(Me)}for(let ve of[0,Math.PI]){let Me=new fe(dt,ee),He=O[2]+Math.PI/2+ve;Me.scale.set(3,.72,1),Me.position.set(Math.sin(He)*.07,2.2,Math.cos(He)*.07),Me.rotation.y=He,It.add(Me)}return It}})}}function bt(U,j){let nt=1e9,O=null;for(let et=0;et<7&&(!O||nt>(et-1)*R);et++)for(let J=-et;J<=et;J++)for(let pt=-et;pt<=et;pt++)if(Math.max(Math.abs(J),Math.abs(pt))===et)for(let ct of Y(U+J*R,j+pt*R)){if(!ct.w.drive)continue;let ft=ct.bx-ct.ax,Mt=ct.bz-ct.az,xt=Oi(((U-ct.ax)*ft+(j-ct.az)*Mt)/(ct.len*ct.len),0,1),Ht=ct.ax+ft*xt,Pt=ct.az+Mt*xt,It=Math.hypot(Ht-U,Pt-j);It<nt&&(nt=It,O=[Ht,Pt,Math.atan2(ft,Mt),ct.w.w,ct])}return O}for(let[U,j]of[[2350,"ברוכים הבאים לקריית שמונה"],[-1750,"ברוכים הבאים לקריית שמונה"]]){let nt=null,O=1e9;for(let et of W)if(/^(trunk|primary)$/.test(et.k)&&et.drive)for(let J=2;J<et.f.length;J+=2){let pt=Math.abs(et.f[J+1]/10-U)+Math.abs(et.f[J]/10+300)*.1;pt<O&&(O=pt,nt=[et.f[J]/10,et.f[J+1]/10,Math.atan2(et.f[J]-et.f[J-2],et.f[J+1]-et.f[J-1]),et.w])}!nt||O>700||(N.push(nt),Ct.push({x:nt[0],z:nt[1],far:520,make:()=>{let et=new pn,J=nt[2],pt=11,ct=new v,ft=w("#d8cdb4"),Mt=w("#2d6b52"),xt=Math.cos(J),Ht=-Math.sin(J),Pt=r(nt[0],nt[1]);for(let ve of[-1,1]){let Me=xt*pt*ve,He=Ht*pt*ve,Ze=r(nt[0]+Me,nt[1]+He)-Pt;ct.box(Me,Ze-.5,He,1.3,8,1.3,-J,ft,[4,1]),ct.box(Me,Ze+7.5,He,1.6,.3,1.6,-J,Mt)}ct.box(0,6.1,0,pt*2,1.7,.35,-J,Mt);let It=new fe(ct.geo(),S);It.castShadow=!0,et.add(It);let ee=b(1400,150,ve=>{ve.fillStyle="#2d6b52",ve.fillRect(0,0,1400,150),ve.fillStyle="#f6efdc",vt(ve,j,1200,92),ve.fillText(j,700,80)});for(let ve of[0,Math.PI]){let Me=new fe(dt,ee);Me.scale.set(15.5,1.66,1),Me.position.set(Math.sin(J+ve)*.19,6.95,Math.cos(J+ve)*.19),Me.rotation.y=J+ve,et.add(Me)}return et}}))}function Rt(){let U=h.position.x,j=h.position.z,nt=0;for(let O of Ct){let et=Math.hypot(O.x-U,O.z-j),J=Ee&&et<O.far;if(J&&!O.g){if(nt>3)continue;nt++,O.g=O.make(),O.g.position.x+=O.x,O.g.position.z+=O.z,O.g.position.y+=r(O.x,O.z),l.add(O.g),d()}O.g&&O.g.visible!==J&&(O.g.visible=J),O.g&&et>1500&&O.place&&(l.remove(O.g),O.g.traverse(pt=>{pt.material?.map&&(pt.material.map.dispose(),pt.material.dispose())}),O.g=null)}}let zt=Array.from({length:7},()=>{let U=document.createElement("div");return U.className="pin",U.innerHTML="<i></i><b></b><small></small>",Je("#labels").append(U),U}),kt=new z;function me(U,j){Je("#banner").classList.contains("on")&&(U=!1),ot&&innerWidth<760&&(j+=120);let nt=innerWidth,O=innerHeight,et=[];if(U&&Ee)for(let ct of f){if(ct.c==="שכונות"||ct.c==="מבנים"||!ct.p)continue;let ft=Math.hypot(ct.x-h.position.x,ct.z-h.position.z),Mt=ot&&Math.hypot(ot.p.x-ct.x,ot.p.z-ct.z)<2;if((ft<55||ft>150+ct.p*55)&&!Mt||(kt.set(ct.x,ct.y+2,ct.z).project(c),kt.z>1||Math.abs(kt.x)>(innerWidth<760?.74:.93)))continue;let xt=Math.max(j+58,(1-kt.y)*O/2);xt>O*.62||et.push([Mt?1e6:ct.p*160-ft,ct,(kt.x+1)*nt/2,xt,ft,Mt])}et.sort((ct,ft)=>ft[0]-ct[0]);let J=[],pt=0;for(let[,ct,ft,Mt,xt,Ht]of et){if(pt>=(y?3:4))break;let Pt=Math.max(26,ct.n.length*4.1);if(J.some(Me=>Math.abs(Me[0]-ft)<Me[2]+Pt&&Math.abs(Me[1]-Mt)<62))continue;J.push([ft,Mt,Pt]);let It=zt[pt++],[ee,ve]=_m[ct.c]||["","#1f5c4a"];It.p!==ct&&(It.p=ct,It.children[0].textContent=ee||ct.n[0],It.children[1].textContent=ct.n),It.children[0].style.background=Ht?"#7a4dff":ve,It.children[2].textContent=he(xt),It.style.opacity=Ht?1:Oi((150+ct.p*55-xt)/60,0,1),It.style.transform=`translate(${ft.toFixed(1)}px,${Mt.toFixed(1)}px) translate(-50%,-100%)`,It.style.display="block"}for(;pt<7;pt++)zt[pt].style.display="none"}let St=Ju(jp(),.38),ge=y?26:42,Kt=y?1.35:.95,Gt=y?900:4200,Se=(()=>{let U=[];for(let O=0;O<3;O++){let et=O*1.047;U.push({at:new z(0,.19,0),dir:new z(Math.sin(et),0,Math.cos(et)),nrm:new z(0,1,0),s:.2,w:.5,tint:1})}let j=ju(U),nt=j.attributes.uv;for(let O=0;O<nt.count;O++)nt.setX(O,nt.getX(O)*2);return j})(),hn=(()=>{let U=[];for(let j=0;j<16;j++){let nt=1-(j+.5)/16,O=Math.sqrt(1-nt*nt),et=j*2.4,J=new z(Math.cos(et)*O,nt,Math.sin(et)*O);U.push({at:J.clone().multiplyScalar(.42).add(new z(0,.2,0)),dir:J,nrm:J.clone().add(new z(0,.5,0)),s:.42,roll:j,tint:.55+nt*.4})}return ju(U)})(),wn=new Vn(Se,St,Gt),Ji=new Vn(hn,Ju(Jp()),130),yi=new Pe,Us=new qe,Ta=new qe,Fs=new z(0,1,0),oi=new z,ps=new z,lo=new z,lr=new ae;for(let U of[wn,Ji])U.frustumCulled=!1,U.visible=!1,U.receiveShadow=!0,U.setColorAt(0,lr),l.add(U);let cr=i.a.filter(U=>/parking|water|pool|pitch|playground|track/.test(U[0])).map(U=>{let j=U[2],nt=1e9,O=-1e9,et=1e9,J=-1e9;for(let pt=0;pt<j.length;pt+=2)nt=Math.min(nt,j[pt]),O=Math.max(O,j[pt]),et=Math.min(et,j[pt+1]),J=Math.max(J,j[pt+1]);return{r:j,x0:nt,x1:O,z0:et,z1:J}}),Aa=(U,j,nt)=>{let O=!1;for(let et=0,J=U.length-2;et<U.length;J=et,et+=2)U[et+1]>nt!=U[J+1]>nt&&j<(U[J]-U[et])*(nt-U[et+1])/(U[J+1]-U[et+1])+U[et]&&(O=!O);return O},hr=1e9,ms=1e9;function mh(){let U=h.position.x,j=h.position.z;if(Math.hypot(U-hr,j-ms)<5)return;hr=U,ms=j;let nt=cr.filter(ft=>ft.x1/10>U-ge&&ft.x0/10<U+ge&&ft.z1/10>j-ge&&ft.z0/10<j+ge),O=0,et=0,J=Math.floor((U-ge)/Kt),pt=Math.floor((j-ge)/Kt),ct=Math.ceil(2*ge/Kt);for(let ft=J;ft<J+ct;ft++)for(let Mt=pt;Mt<pt+ct;Mt++){let xt=g(ft*1.37+Mt*57.31),Ht=g(ft*7.7+Mt*3.1),Pt=g(Math.floor(ft/6)*3.3+Math.floor(Mt/6)*9.1);if(xt>.35+Pt*.6)continue;let It=(ft+Ht)*Kt,ee=(Mt+xt*1.3%1)*Kt,ve=Math.hypot(It-U,ee-j);if(ve>ge||!G(It,ee,.12)||o(It,ee)||at(It,ee)||nt.some(Ze=>Aa(Ze.r,It*10,ee*10)))continue;let Me=Math.min(1,(ge-ve)/9),He=r(It,ee);if(Ht>.986&&et<130&&G(It,ee,.6)){let Ze=(.8+xt*1.6)*Me;Ji.setMatrixAt(et,yi.compose(oi.set(It,He-.1,ee),Us.setFromAxisAngle(Fs,xt*6),ps.set(Ze*(.8+xt*.7),Ze*(.55+Ht*xt*.5),Ze*(1.3-xt*.5)))),Ji.setColorAt(et++,lr.setHSL(.16+xt*.1,.22,.55+xt*.2))}else if(O<Gt){let Ze=(.32+Ht*Ht*.7)*Me,Rn=Pt;wn.setMatrixAt(O,yi.compose(oi.set(It,He-.04,ee),Us.setFromAxisAngle(Fs,xt*9),ps.set(Ze,Ze*(.55+Rn*.6),Ze))),wn.setColorAt(O++,lr.setHSL(.065+Rn*.08+Ht*.03,.3-Rn*.1,.2+xt*.15))}}wn.count=O,Ji.count=et;for(let ft of[wn,Ji])ft.instanceMatrix.needsUpdate=!0,ft.instanceColor.needsUpdate=!0}let ur=y?8:14,ji=new Vn(M,m,ur),Ra=new On(2.7,5.4);Ra.rotateX(-Math.PI/2);let Os=new Vn(Ra,new Tn({map:jr(),transparent:!0,opacity:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-16}),ur);for(let U of[ji,Os])U.frustumCulled=!1,U.visible=!1,l.add(U);let gh=["#f2f2ef","#d9dbdc","#9fa5aa","#44494e","#1d2124","#9b3328","#2d4f77","#c9b99c"].map(w),gs=Array.from({length:ur},(U,j)=>(ji.setColorAt(j,gh[j*5%8]),{on:!1}));function T(U,j){let nt=h.position.x,O=h.position.z;for(let et=0;et<14;et++){let J=Math.random()*6.283,pt=(j?45:110)+Math.random()*130,ct=Y(nt+Math.sin(J)*pt,O+Math.cos(J)*pt).filter(xt=>xt.w.drive&&xt.w.k!=="service"&&xt.len>6);if(!ct.length)continue;let ft=ct[Math.random()*ct.length|0],Mt=!ft.w.one&&Math.random()<.5;if(Object.assign(U,{on:!0,a:Mt?ft.b:ft.a,b:Mt?ft.a:ft.b,d:Math.random()*ft.len,w:ft.w,v:7,h:null,one:ft.w.one}),q(U,1),gs.some(xt=>xt!==U&&xt.on&&Math.hypot(xt.x-U.x,xt.z-U.z)<14)||Math.hypot(U.x-nt,U.z-O)<30){U.on=!1;continue}return}U.on=!1}function q(U,j){let nt=A[U.b]-A[U.a],O=L[U.b]-L[U.a],et=Math.hypot(nt,O)||1,J=U.one?0:Math.min(2,U.w.w*.2),pt=A[U.a]+nt/et*U.d-O/et*J,ct=L[U.a]+O/et*U.d+nt/et*J,ft=Math.atan2(nt,O);U.h===null?(U.x=pt,U.z=ct,U.h=ft):(U.x+=(pt-U.x)*j,U.z+=(ct-U.z)*j,U.h+=to(ft-U.h)*j)}function ut(U){let j=h.position.x,nt=h.position.z;gs.forEach((O,et)=>{if(O.on&&Math.hypot(O.x-j,O.z-nt)>290&&(O.on=!1),!O.on&&Math.random()<.08&&T(O),!O.on){yi.makeScale(0,0,0),ji.setMatrixAt(et,yi),Os.setMatrixAt(et,yi);return}let J=Yc(O.w.k)/3.6*.72,pt=Math.sin(O.h),ct=Math.cos(O.h),ft=(Ht,Pt)=>{let It=Ht-O.x,ee=Pt-O.z,ve=It*pt+ee*ct,Me=Math.abs(It*ct-ee*pt);ve>0&&ve<6+O.v*1.5&&Me<1.9&&(J=Math.min(J,Math.max(0,(ve-6.2)*.8)))};ft(j,nt);for(let Ht of gs)Ht!==O&&Ht.on&&ft(Ht.x,Ht.z);let Mt=Math.hypot(A[O.b]-A[O.a],L[O.b]-L[O.a]);if(O.next===void 0||O.next.from!==O.b){let Ht=C[O.b].filter(It=>It.to!==O.a&&It.w.k!=="service"),Pt=Ht.length?Ht[Math.random()*Ht.length|0]:null;O.next={from:O.b,e:Pt,a:Pt?Math.abs(to(Math.atan2(A[Pt.to]-A[O.b],L[Pt.to]-L[O.b])-Math.atan2(A[O.b]-A[O.a],L[O.b]-L[O.a]))):3}}if(O.next.a>.5&&(J=Math.min(J,4+Math.max(0,Mt-O.d)*.35)),O.v+=Oi(J-O.v,-9*U,2.6*U),O.d+=O.v*U,O.d>=Mt){let Ht=O.next.e;Ht?(O.d-=Mt,O.a=O.b,O.b=Ht.to,O.w=Ht.w,O.one=Ht.w.one):O.on=!1}q(O,1-Math.exp(-U*(3+O.v*.35)));let xt=r(O.x,O.z);lo.set(r(O.x-1.5,O.z)-r(O.x+1.5,O.z),3,r(O.x,O.z-1.5)-r(O.x,O.z+1.5)).normalize(),Us.setFromUnitVectors(Fs,lo).multiply(Ta.setFromAxisAngle(Fs,O.h)),ji.setMatrixAt(et,yi.compose(oi.set(O.x,xt+.19,O.z),Us,ps.set(1,.97+et%4*.06,1))),Os.setMatrixAt(et,yi.compose(oi.set(O.x,xt+.22,O.z),Us,ps.set(1,1,1)))}),ji.instanceMatrix.needsUpdate=Os.instanceMatrix.needsUpdate=!0}let tt={x:0,y:0,gas:0,brake:0,touch:!1},rt=Je("#zone"),Lt=Je("#stick"),$t=Je("#stick i"),Dt=null,Vt=0,ie=0,ue=56;rt.addEventListener("pointerdown",U=>{U.preventDefault(),Dt=U.pointerId;try{rt.setPointerCapture(Dt)}catch{}let j=rt.getBoundingClientRect();Vt=Oi(U.clientX,j.left+70,j.right-60),ie=Oi(U.clientY,j.top+60,j.bottom-64),Lt.style.left=Vt-j.left+"px",Lt.style.top=ie-j.top+"px",Lt.classList.add("on"),Le(U)});let Le=U=>{if(U.pointerId!==Dt)return;let j=(U.clientX-Vt)/ue,nt=(ie-U.clientY)/ue,O=Math.hypot(j,nt);O>1&&(j/=O,nt/=O),$t.style.transform=`translate(${j*ue}px,${-nt*ue}px)`;let et=(J,pt)=>Math.abs(J)<pt?0:(J-Math.sign(J)*pt)/(1-pt);tt.x=Math.sign(j)*Math.pow(Math.abs(et(j,.1)),1.35),tt.y=et(nt,.18),tt.touch=!0,d()},te=U=>{U.pointerId===Dt&&(Dt=null,tt.x=tt.y=0,$t.style.transform="",Lt.classList.remove("on"),Lt.style.left=Lt.style.top="",d())};rt.addEventListener("pointermove",Le);for(let U of["pointerup","pointercancel"])rt.addEventListener(U,te);for(let[U,j]of[["#gas","gas"],["#brk","brake"]]){let nt=Je(U),O=et=>J=>{if(J.preventDefault(),et)try{nt.setPointerCapture(J.pointerId)}catch{}tt[j]=et,nt.classList.toggle("on",!!et),tt.touch=!0,d()};nt.addEventListener("pointerdown",O(1));for(let et of["pointerup","pointercancel"])nt.addEventListener(et,O(0))}for(let U of["contextmenu","touchstart"])for(let j of[rt,Je("#gas"),Je("#brk")])j.addEventListener(U,nt=>nt.preventDefault(),{passive:!1});let Ee=!1,tn=0,Xe=0,ke=null,mn="",Jt=f.filter(U=>U.c==="שכונות"&&!/^קרי?ית שמונה$/.test(U.n));function An(U,j,nt){ht.value=nt/1400%1;let O=h.position.x,et=h.position.z,J=Ut();if(ut(U),mh(),ot){let pt=ot,ct=1e9,ft=pt.i,Mt=0;for(let xt=Math.max(1,pt.i-2);xt<Math.min(pt.P.length,pt.i+14);xt++){let[Ht,Pt]=pt.P[xt-1],[It,ee]=pt.P[xt],ve=It-Ht,Me=ee-Pt,He=ve*ve+Me*Me,Ze=He?Oi(((O-Ht)*ve+(et-Pt)*Me)/He,0,1):0,Rn=Math.hypot(Ht+ve*Ze-O,Pt+Me*Ze-et);Rn<ct&&(ct=Rn,ft=xt,Mt=Ze)}if(pt.i=ft,pt.s=pt.S[ft-1]+(pt.S[ft]-pt.S[ft-1])*Mt,pt.off=ct>20?pt.off+U:0,pt.off>1.3){let xt=pt.p;K(xt,!0),ot&&Xt("מחשב מסלול מחדש")}else pt.len-pt.s<18&&Math.abs(j)<14&&(wt("הגעתם",pt.p.n),Xt(`הגעתם אל ${pt.p.n}`),K(null))}if(nt-tn>110&&(tn=nt,oe(J),At()),nt-Xe>350){Xe=nt,Rt();let pt=it(O,et,J),ct=pt&&pt.d<pt.s.w.w/2+4?pt.s.w:null,ft=ct?ct.name||(ct.ref?"כביש "+ct.ref:ct.k==="service"?"דרך שירות":"רחוב ללא שם"):"מחוץ לכביש";ft!==ke&&(ke=ft,Je("#street").textContent=ft);let Mt=ct?Yc(ct.k):0;Je("#limit").textContent=Mt||"–",Je("#gauge").classList.toggle("over",!!Mt&&Math.abs(j)*3.6>Mt+8);let xt=null,Ht=420;for(let Pt of Jt){let It=Math.hypot(Pt.x-O,Pt.z-et);It<Ht&&(Ht=It,xt=Pt.n)}xt&&xt!==mn&&(mn=xt,wt("נכנסים אל",xt));for(let Pt of re)if(!le[Pt.n]&&Math.hypot(Pt.p.x-O,Pt.p.z-et)<95){le[Pt.n]=1;try{localStorage.setItem("ks-stops",JSON.stringify(le))}catch{}let It=re.length-Ne().length;wt(It===re.length?"השלמתם את המסע בעיר!":`תחנה ${It} מתוך ${re.length} במסע בעיר`,Pt.n),navigator.vibrate?.(60),At()}}}function Oe(U){Ee=U;for(let j of[wn,Ji,ji,Os])j.visible=U;if(lt&&(lt.visible=U),U)hr=1e9,mn="",gs.forEach(j=>{j.on=!1,T(j,!0)}),At();else{Rt();for(let j of zt)j.style.display="none";Z(),tt.x=tt.y=tt.gas=tt.brake=0}}return{input:tt,road:it,clear:G,step:An,set:Oe,setDest:K,drawPins:me,signs:Rt,jobs:Ct,stops:re,T_:gs,gates:N,get route(){return ot}}}var Je,Oi,to,G1,Yc,_m,V1,ym=bi(()=>{Fi();nr();Je=i=>document.querySelector(i),Oi=(i,t,e)=>Math.max(t,Math.min(e,i)),to=i=>Math.atan2(Math.sin(i),Math.cos(i)),G1={trunk:80,trunk_link:60,primary:70,primary_link:50,living_street:20,service:30},Yc=i=>G1[i]||50,_m={אוכל:["🍴","#c8472f"],קניות:["🛍️","#b0417e"],בריאות:["✚","#1f8f5c"],חינוך:["🎓","#2a64b8"],דת:["","#7a5a2e"],דלק:["⛽","#c77a12"],"שירותי ציבור":["🏛️","#33557a"],"תיירות וטבע":["⛰️","#7a4a22"],"פארקים וספורט":["🌳","#3c7a35"],תעשייה:["🏭","#5d6670"],מבנים:["🏢","#5d6670"],שכונות:["🏘️","#1f5c4a"]},V1=[[/תחנה מרכזית/,"התחנה המרכזית"],[/עיריית/,"העירייה"],[/היכל התרבות/,"היכל התרבות"],[/טגארט/,"מצודת טגארט"],[/שוק עירוני/,"השוק העירוני"],[/רכבל|מצוק רמים-אתר/,"הרכבל"],[/לתולדות העיר/,"המוזיאון לתולדות העיר"],[/האריה השואג/,"האריה השואג"]]});var FM=jm(()=>{Fi();qp();am();nr();dm();mm();xm();ym();var Ae=window.KS,ye=Ae.grid,Qe=ye.cs,Zi=ye.seg,Cn=ye.nx,ri=ye.ny,Zt=i=>document.querySelector(i),Mf=i=>{let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return new Int16Array(e.buffer)},Ye=i=>{let t=Math.sin(i*127.1+11.7)*43758.5453;return t-Math.floor(t)},W1=Mf(Ae.h),ch=Cn*Zi+1,bf=ri*Zi+1,fs=Qe/Zi,hs=(i,t)=>W1[t*ch+i]/20;function Re(i,t){let e=(i-ye.x)/fs,n=(t-ye.z)/fs;e=Math.max(0,Math.min(ch-1.001,e)),n=Math.max(0,Math.min(bf-1.001,n));let s=e|0,r=n|0;e-=s,n-=r;let o=hs(s+1,r),a=hs(s,r+1);if(e+n<=1){let c=hs(s,r);return c+(o-c)*e+(a-c)*n}let l=hs(s+1,r+1);return l+(a-l)*(1-e)+(o-l)*(1-n)}var xn=new Uc({antialias:!0,stencil:!0,powerPreference:"high-performance"});xn.setPixelRatio(Math.min(devicePixelRatio,matchMedia("(pointer:coarse)").matches?1.6:1.25));xn.shadowMap.enabled=!0;xn.shadowMap.type=Ks;xn.shadowMap.autoUpdate=!1;xn.toneMapping=Wn;Zt("#stage").appendChild(xn.domElement);var on=new Nr,ce=new Un(50,1,2,6e4);on.fog=new To(13228258,9e3,34e3);var Qc=new Go(14674677,9078386,1.75),ii=new Xo(16773596,2.5);ii.castShadow=!0;ii.shadow.mapSize.set(...matchMedia("(pointer:coarse)").matches?[1024,1024]:[2048,2048]);ii.shadow.bias=-6e-4;ii.shadow.normalBias=.6;on.add(Qc,ii,ii.target);var df={night:se.night},th=4,fn=(i=3)=>{th=Math.max(th,i)},pa=Zp(),Sf=new fe(new Li(5e4,24,14),pa);Sf.frustumCulled=!1;on.add(Sf);var hh=(i,t)=>new Promise((e,n)=>{let s=new Image;t&&(s.crossOrigin="anonymous"),s.onload=()=>e(s),s.onerror=n,s.src=i}),us;async function X1(){let i=Ae.hz,t=Mf(i.h),e=i.n+1,n=new Float32Array(e*e*3),s=new Float32Array(e*e*2),r=[],o=ye.x+Cn*Qe,a=ye.z+ri*Qe,l=2*i.b/i.n;for(let p=0;p<e;p++)for(let _=0;_<e;_++){let g=p*e+_,x=-i.b+_*l,y=-i.b+p*l,S=t[g]/10;x>ye.x-10&&x<o+10&&y>ye.z-10&&y<a+10&&(S=Re(x,y)-70),n.set([x,S,y],g*3),s.set([_/i.n,1-p/i.n],g*2),_<i.n&&p<i.n&&r.push(g,g+e,g+1,g+1,g+e,g+e+1)}let c=new De;c.setAttribute("position",new rn(n,3)),c.setAttribute("uv",new rn(s,2)),c.setIndex(r),c.computeVertexNormals();let h=new vn(await hh(i.img));h.colorSpace=nn,h.needsUpdate=!0,on.add(new fe(c,new $e({map:h})));let f=[],u=(p,_,g,x)=>{let y=Re(p,_),S=Re(g,x);f.push(p,y,_,p,y-220,_,g,S,x,g,S,x,p,y-220,_,g,S-220,x)};for(let p=0;p<ch-1;p++){let _=ye.x+p*fs,g=_+fs;u(_,ye.z,g,ye.z),u(_,a,g,a)}for(let p=0;p<bf-1;p++){let _=ye.z+p*fs,g=_+fs;u(ye.x,_,ye.x,g),u(o,_,o,g)}let d=new De;d.setAttribute("position",new ne(f,3)),d.computeVertexNormals(),on.add(new fe(d,new $e({color:7829594,side:Ke})))}var kn=[],q1=(i,t)=>kn[t*Cn+i],uh=(i,t)=>q1(Math.max(0,Math.min(Cn-1,Math.floor((i-ye.x)/Qe))),Math.max(0,Math.min(ri-1,Math.floor((t-ye.z)/Qe)))),io=4,oo=Qe/io,rr=[],eh=(i,t)=>rr[Math.max(0,Math.min(ri*io-1,Math.floor((t-ye.z)/oo)))*Cn*io+Math.max(0,Math.min(Cn*io-1,Math.floor((i-ye.x)/oo)))];for(let i=0;i<ri*io;i++)for(let t=0;t<Cn*io;t++){let e=ye.x+(t+.5)*oo,n=ye.z+(i+.5)*oo,s=new pn;on.add(s),rr.push({x:e,z:n,y:Re(e,n),id:rr.length,group:s,near:[],lit:[],tr:[]})}function Y1(){let i=[],t=Zi+1;for(let n=0;n<Zi;n++)for(let s=0;s<Zi;s++){let r=n*t+s;i.push(r,r+t,r+1,r+1,r+t,r+t+1)}let e=(n,s)=>{let r=hs(Math.max(0,n-1),s),o=hs(Math.min(ch-1,n+1),s),a=hs(n,Math.max(0,s-1)),l=hs(n,Math.min(bf-1,s+1)),c=[r-o,2*fs,a-l],h=Math.hypot(...c);return c.map(f=>f/h)};for(let n=0;n<ri;n++)for(let s=0;s<Cn;s++){let r=[],o=[],a=[];for(let d=0;d<t;d++)for(let p=0;p<t;p++){let _=s*Zi+p,g=n*Zi+d;r.push(ye.x+_*fs,hs(_,g),ye.z+g*fs),o.push(p/Zi,1-d/Zi),a.push(...e(_,g))}let l=new De;l.setAttribute("position",new ne(r,3)),l.setAttribute("uv",new ne(o,2)),l.setAttribute("normal",new ne(a,3)),l.setIndex(i);let c=$p(),h=Kp(),f=new fe(l,c);f.receiveShadow=!0,on.add(f);let u={i:s,j:n,x:ye.x+(s+.5)*Qe,z:ye.z+(n+.5)*Qe,mesh:f,mat:c,rmat:h,lvl:0,want:0,group:new pn,trees:null,near:[],lit:[],id:n*Cn+s};u.y=Re(u.x,u.z),on.add(u.group),kn.push(u),$c(u,pf(u,128),0)}}function $c(i,t,e){let n=new Ii(t);n.colorSpace=nn,n.anisotropy=4,n.generateMipmaps=!0,n.minFilter=Xn;let s=i.mat.map;i.mat.map=i.rmat.map=n,i.mat.needsUpdate=i.rmat.needsUpdate=!s,s&&s.dispose(),i.lvl=e,fn()}var vi="sat",Mm=!1,Ef=!1,Ns=matchMedia("(pointer:coarse)").matches;function pf(i,t){let e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d"),s=us.width/Cn,r=us.height/ri;return n.imageSmoothingQuality="high",n.drawImage(us,i.i*s,i.j*r,s,r,0,0,t,t),e}var Um={forest:"#5d7340",wood:"#5d7340",scrub:"#7f8450",orchard:"#7d8a4c",farmland:"#a8935f",meadow:"#8f9455",grass:"#6d8a3e",park:"#66873c",recreation_ground:"#66873c",pitch:"#4f8038",track:"#a2563c",playground:"#b98d58",cemetery:"#a49c80",water:"#3f6f80",swimming_pool:"#4aa3c0",parking:"#77756f",industrial:"#98928a",retail:"#9b958b",residential:"#99885f",heath:"#8f8550"},hw=Object.keys(Um),bm=i=>({residential:0,industrial:1,retail:1,heath:1,farmland:1,meadow:1,forest:2,wood:2,scrub:2,orchard:2,park:3,recreation_ground:3,cemetery:3,grass:4,parking:5,pitch:6,track:5,playground:6,water:7,swimming_pool:8})[i]??0,Sm;function Z1(i,t){let e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d"),s=t/Qe,r=ye.x+i.i*Qe,o=ye.z+i.j*Qe;n.imageSmoothingQuality="high",n.drawImage(us,i.i*us.width/Cn,i.j*us.height/ri,us.width/Cn,us.height/ri,0,0,t,t),n.globalAlpha=.38,n.fillStyle="#958a5c",n.fillRect(0,0,t,t),Sm??=Ae.a.map(a=>{let l=1e9,c=-1e9,h=1e9,f=-1e9;for(let u=0;u<a[2].length;u+=2)l=Math.min(l,a[2][u]),c=Math.max(c,a[2][u]),h=Math.min(h,a[2][u+1]),f=Math.max(f,a[2][u+1]);return{a,x0:l/10,x1:c/10,z0:h/10,z1:f/10}}).sort((a,l)=>bm(a.a[0])-bm(l.a[0]));for(let{a,x0:l,x1:c,z0:h,z1:f}of Sm)if(!(c<r||l>r+Qe||f<o||h>o+Qe)){n.beginPath();for(let u of[a[2],...a[3]]){for(let d=0;d<u.length;d+=2)n[d?"lineTo":"moveTo"]((u[d]/10-r)*s,(u[d+1]/10-o)*s);n.closePath()}n.globalAlpha=/pitch|water|pool|parking|play|track/.test(a[0])?1:.62,n.fillStyle=Um[a[0]],n.fill("evenodd"),a[0]==="pitch"&&(n.strokeStyle="#eef3e6",n.lineWidth=.3*s,n.stroke())}return e}var Fm=(i,t,e)=>`https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${i}/${e}/${t}`,xa=0,Om=0;async function $1(i,t){i.busy=!0,xa++;let e=vi;try{if(e==="map"){$c(i,Z1(i,[256,512,1024,2048][t]),t);return}if(Ef){$c(i,pf(i,512),t);return}let n=t,s=1<<n,r=pf(i,256*s),o=r.getContext("2d"),a=0;if(await Promise.all(Array.from({length:s*s},async(l,c)=>{let h=c%s,f=c/s|0;try{o.drawImage(await hh(Fm(15+n,(ye.tx+i.i)*s+h,(ye.ty+i.j)*s+f),!0),h*256,f*256),a++}catch{Om++}})),e!==vi)return;a?(Mm=!1,$c(i,r,t)):(Mm=!0,i.retry=performance.now()+2e4,Ma("אין חיבור לצילום המפורט. מוצג צילום Sentinel-2 ברזולוציה של 10 מטר."))}finally{i.busy=!1,xa--}}function K1(){if(xa>=6)return;let i=va(),t=[];for(let e of kn){let n=Math.max(0,Math.abs(ce.position.x-e.x)-Qe/2),s=Math.max(0,Math.abs(ce.position.z-e.z)-Qe/2),r=Math.hypot(n,s,Math.max(0,ce.position.y-e.y)),o=Math.hypot(i.x-e.x,i.z-e.z),a=e.lvl?r<(Ns?60:900)?3:r<(Ns?1500:2600)?2:1:1;!e.busy&&!(e.retry>performance.now())&&(e.lvl<a||e.lvl===3&&r>(Ns?500:2200)||e.m!==vi)&&t.push([r+o*.5+(e.lvl?5e3:0),e,a])}t.sort((e,n)=>e[0]-n[0]);for(let[,e,n]of t.slice(0,6-xa))e.m=vi,$1(e,n)}var xi=new $e({vertexColors:!0,side:Ke});xi.customProgramCacheKey=()=>"ks-wall"+!!se.fc.value;xi.onBeforeCompile=i=>{gi(i),ha(i),ca(i),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 wuv;attribute vec2 wst;varying vec2 vW;varying vec2 vS;flat varying vec3 vN0;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=wuv;vS=wst;vN0=normal;
#ifdef USE_INSTANCING
vN0=mat3(instanceMatrix)*normal;
#endif`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vW;varying vec2 vS;flat varying vec3 vN0;
float hh(vec2 p){return fract(sin(dot(p,vec2(12.99,78.23)))*43758.5);}
float bx(vec2 c,vec2 a,vec2 b,vec2 f){vec2 q=smoothstep(a-f,a+f,c)*(1.-smoothstep(b-f,b+f,c));return q.x*q.y;}`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 gl0=vec3(0.),nb_=vec3(-9.);float spk=0.;
#ifdef KS_TX
{float st=floor(vS.x+.5),cw=max(.6,(vS.x-st)*20.),bk=floor(fract(vS.y)*997.+.5),b1=hh(vec2(bk,1.)),b2=hh(vec2(bk,7.));vec2 c=fract(vW),id=floor(vW);
vec3 V=vGW-cameraPosition;float dist=length(V);V/=dist;vec3 N=normalize(vN0);if(dot(N,V)>0.)N=-N;bool vert=abs(N.y)<.5;vec3 T=vert?normalize(vec3(N.z,0.,-N.x)):vec3(1.,0.,0.),Bt=vert?vec3(0.,1.,0.):vec3(0.,0.,-1.);
vec2 wp=vert?vec2(dot(vGW.xz,T.xz),vGW.y):vec2(vGW.x,-vGW.z);float nr=1.-smoothstep(50.,190.,dist);vec4 n1=texture2D(uNz,wp/9.),n2=texture2D(uNz,wp/1.3);float strk=texture2D(uNz,vec2(wp.x/3.1,wp.y/41.)).r;
vec3 col=diffuseColor.rgb*(st<2.5||st>8.5?1.38:1.);bool win=st<2.5||st>4.5&&st<5.5||st>9.5,clad=(st>.5&&st<2.5||st>4.5&&st<5.5||st>11.5||st>9.5&&st<10.5)&&b1>.66;
float ly=st>3.5&&st<4.5?9.:clad||st>2.5&&st<3.5?4.:3.;vec2 tuv=wp/(ly>8.?2.7:ly>3.5?3.:2.3);vec3 t=tx(tuv,ly);vec2 tnn=tn(tuv,ly);
if(st>5.5&&st<7.5)t=vec3(1.);if(!vert&&st>8.5)t=tx(wp/2.2,6.);
if(ly>8.)col*=mix(t,vec3(1.),.3)*1.12;else col*=mix(vec3(1.),t,(st<8.5?.55:.45)*mix(.35,1.,nr));
if(clad){vec2 pg=vec2(wp.x/.92,wp.y/.56);pg.x+=.5*mod(floor(pg.y),2.);vec2 g=fract(pg),fp=clamp(fwidth(pg),.004,1.);vec2 e=smoothstep(vec2(.0),vec2(.018)+fp,g)*(1.-smoothstep(vec2(.982)-fp,vec2(1.),g));float fr=smoothstep(.3,.9,max(fp.x,fp.y));col*=mix((.88+.2*hh(floor(pg)))*mix(.62,1.,e.x*e.y),.97,fr);col=mix(col,vec3(dot(col,vec3(.33)))*vec3(1.05,1.,.92),.35);}
if(vert&&(win||st>8.5)){col*=1.-(.15*(1.-n1.r)+.06*(1.-n2.g)-.09);col*=1.-.20*smoothstep(.5,.85,strk)*(.4+.6*nr);}
if(st>2.5&&st<3.5){float rb=abs(fract(wp.x*3.2)-.5)*2.,fa=clamp(fwidth(wp.x)*3.2,0.,1.);col*=mix(.74+.36*rb,.94,fa)*(.8+.35*n1.r);col=mix(col,vec3(.24,.13,.07),.35*smoothstep(.62,.9,strk)*nr);tnn+=vec2((rb-.5)*1.1*(1.-fa),0.);}
if(st>5.5&&st<6.5){vec3 q=tx(vec2(wp.x,vW.y)/2.6,5.);col=q*vec3(.36,.165,.095);}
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
diffuseColor.rgb=col;if(st<8.5||win||vert)nb_=normalize(N+(T*tnn.x+Bt*tnn.y)*mix(.25,.95,nr)*(1.-far));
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
reflectedLight.directDiffuse+=uSunC*spk*min(1.,reflectedLight.directDiffuse.g*4.);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=gl0;`)};var _i=class{constructor(){this.p=[],this.c=[],this.w=[],this.s=[]}tri(t,e,n,s,r,o){this.p.push(...t,...e,...n);for(let a=0;a<3;a++)this.c.push(s.r,s.g,s.b),this.w.push(...r[a]),this.s.push(...o)}quad(t,e,n,s,r,o,a,l,c,h){this.tri(t,e,n,r,[[o,a],[l,a],[l,c]],h),this.tri(t,n,s,r,[[o,a],[l,c],[o,c]],h)}box(t,e,n,s,r,o,a,l,c=[9,0]){let h=Math.cos(a),f=Math.sin(a),u=(p,_,g)=>[t+p*h*s/2-g*f*o/2,e+_*r,n+p*f*s/2+g*h*o/2],d=[[-1,1],[1,1],[1,-1],[-1,-1]];for(let p=0;p<4;p++){let[_,g]=d[p],[x,y]=d[(p+1)%4];this.quad(u(_,0,g),u(x,0,y),u(x,1,y),u(_,1,g),l,0,0,1,1,c)}this.quad(u(-1,1,1),u(1,1,1),u(1,1,-1),u(-1,1,-1),l,0,0,1,1,c)}geo(){let t=new De;return t.setAttribute("position",new ne(this.p,3)),t.setAttribute("color",new ne(this.c,3)),t.setAttribute("wuv",new ne(this.w,2)),t.setAttribute("wst",new ne(this.s,2)),t.computeVertexNormals(),t}},cn=i=>new ae(i),ma={house:["#ece3d0","#e6d7bb","#f1ece0","#dcc9a8","#e9dccb"],apt:["#e9e2d2","#dcd0b8","#f1ede3","#d3cbbb","#e6d3b3","#d9d8d2","#eadfd0","#dfc7a6"],pub:["#e2d9c8","#d4c8b2","#e9e4da","#c9c2b4"],ind:["#d5d6d2","#c2c8c8","#dedbd0","#b9bfbd"],shed:["#bfc3bf","#a9b0ac","#cbc9c0"],hut:["#cfc6b3","#bdb6a6"]},so={tile:["#d07a55","#c46a48","#d98a63","#b86a50","#cc7750"],flat:["#b9b4a8","#a7a298","#c9c5bb","#96928a"],metal:["#a4abae","#c3c6c4","#8f979b"]};for(let i in so)so[i]=so[i].map(t=>new ae(t));for(let i in ma)ma[i]=ma[i].map(cn);var J1={house:0,apt:1,pub:2,ind:3,shed:3,hut:9},nh=cn("#eef0ee"),j1=cn("#27323c"),Bm=cn("#a8a69e"),no=new Map,zm=0,km=[],or=[],Ki=i=>i[4][0]+"_"+i[4][1],Hn={};try{Hn=JSON.parse(localStorage.getItem("ks-floors")||"{}")}catch{}var Hm={580998228:[5,"#dbc6b2"],98094028:[5,"#cdbd9f"],838936530:[4,"#cda878"],581857754:[2,"#e8c5a0"],8923973:[4,"#ead6a4"]},ih=i=>Math.max(1,Math.round((i[1]-.6)/3.05)),sh=i=>Hn[Ki(i)]?Hn[Ki(i)]*3.05+.6:i[1],rh=new Set,uw=cn("#a83227"),Q1=["#a83227","#c98a2b","#2f5f86","#3f6e4c"].map(cn),Em=cn("#b9b1a2");function tM(){kn.forEach(()=>or.push([])),Ae.b.forEach((i,t)=>{let e=i[4],n=0,s=0;for(let h=0;h<e.length;h+=2)n+=e[h],s+=e[h+1];if(n/=e.length*5,s/=e.length*5,n<ye.x||s<ye.z||n>ye.x+Cn*Qe||s>ye.z+ri*Qe||em.some(h=>Math.hypot(h[0]-n,h[1]-s)<3.5))return;zm++,or[uh(n,s).id].push(t);let r=[],o=1e9,a=-1e9,l=1e9,c=-1e9;for(let h=0;h<e.length;h+=2){let f=e[h]/10,u=e[h+1]/10;r.push([f,u]),o=Math.min(o,f),a=Math.max(a,f),l=Math.min(l,u),c=Math.max(c,u)}r.n=t;for(let h=Math.floor(o/30);h<=a/30;h++)for(let f=Math.floor(l/30);f<=c/30;f++){let u=h+","+f;no.has(u)||no.set(u,[]),no.get(u).push(r)}});for(let i of Ae.pl)if(/קניות|אוכל/.test(i[1])){let t=zn(i[2],i[3],!0);if(t<0){let e=14;for(let n=-1;n<=1;n++)for(let s=-1;s<=1;s++)for(let r of no.get(Math.floor(i[2]/30)+n+","+(Math.floor(i[3]/30)+s))||[])for(let[o,a]of r){let l=Math.hypot(o-i[2],a-i[3]);l<e&&(e=l,t=r.n)}}t>=0&&/apt|pub|ind/.test(Ae.b[t][0])&&!Hm[Ae.b[t][6]]&&rh.add(t)}rh.add(Ae.b.findIndex(i=>i[6]===580998191)),kn.forEach(i=>fh(i,!0))}function fh(i,t){let e=new _i,n={p:[],c:[]},s={p:[],uv:[],c:[]},r=new Map,o=(l,c,h,f)=>{let u=eh(c,h),d=r.get(u);d||r.set(u,d={b:[],a:[]}),d[l].push(f)};or[i.id].forEach(l=>{let c=Ae.b[l],[h,,,f,u,d]=c,p=c[6]===581857754?6.4:sh(c),_=Hm[c[6]],g=[];for(let $=0;$<u.length;$+=2)g.push([u[$]/10,u[$+1]/10]);let x=0,y=0,S=1e9,v=-1e9;for(let[$,ht]of g){x+=$,y+=ht;let lt=Re($,ht);S=Math.min(S,lt),v=Math.max(v,lt)}x/=g.length,y/=g.length;let w=Ye(l),M=_?cn(_[1]):ma[h][w*97%ma[h].length|0],m=rh.has(l),E=[_?_[0]:m?12:J1[h],w*50],P=h==="apt"&&Ye(l+.77)<.45,R=S+(v-S)*(rh.has(l)?.1:.5),F=R+p,k=Math.max(1,Math.round(p/(h==="ind"||h==="shed"?4.5:3.05))),A=Math.abs(Es.area(g.map($=>new Ft(...$)))),L=g.length===4,C=h==="house"&&L&&A>70&&Ye(l+.3)<.8,N=!C&&h!=="shed"&&h!=="hut"?.7:0,V=F+N,W=p/k,Y=Math.sign(Es.area(g.map($=>new Ft(...$)))),it=C?so.tile:h==="ind"||h==="shed"?so.metal:so.flat,Q=it[w*131%it.length|0],at=!_&&(h==="apt"||h==="house"),G=($,ht)=>{for(let lt=0;lt<$.length;lt++){let Z=$[lt],K=$[(lt+1)%$.length];ht&&([Z,K]=[K,Z]);let yt=Math.hypot(K[0]-Z[0],K[1]-Z[1]);if(yt<.15)continue;let Nt=yt<2?0:Math.max(1,Math.round(yt/3.3)),Ut=yt<2?[9,0]:[E[0]+Math.min(.49,yt/Nt/20),E[1]+lt];e.quad([Z[0],S-1.5,Z[1]],[K[0],S-1.5,K[1]],[K[0],R,K[1]],[Z[0],R,Z[1]],M,0,0,yt,R-S+1.5,[E[0]===4?4:9,0]);let Ot=(K[1]-Z[1])/yt*Y,jt=-(K[0]-Z[0])/yt*Y;if(!ht&&yt>1){let pe=Math.ceil(yt/6);for(let Xt=0;Xt<pe;Xt++){let le=At=>[Z[0]+(K[0]-Z[0])*At,Z[1]+(K[1]-Z[1])*At],re=le(Xt/pe),Ne=le((Xt+1)/pe),Ie=1.35,he=(At,Qt,wt)=>{n.p.push(At,Math.max(Re(At,Qt),0)+.045,Qt),n.c.push(0,0,0,wt)},X=[re[0]+Ot*Ie,re[1]+jt*Ie],xe=[Ne[0]+Ot*Ie,Ne[1]+jt*Ie];he(...re,.5),he(...Ne,.5),he(...xe,0),he(...re,.5),he(...xe,0),he(...X,0)}}if(m&&yt>6&&Ye(l+lt*3.1)<.55){let pe=R+2.62,Xt=Q1[Ye(l+lt)*4|0],le=1.5,re=0;for(;re<yt-3;){let Ne=Math.min(3.2+Ye(re+l)*3,yt-re),Ie=re/yt,he=(re+Ne-.3)/yt,X=[Z[0]+(K[0]-Z[0])*Ie,Z[1]+(K[1]-Z[1])*Ie],xe=[Z[0]+(K[0]-Z[0])*he,Z[1]+(K[1]-Z[1])*he];if(Ye(l+re)<.75&&!zn(X[0]+Ot*2,X[1]+jt*2)){let At=[X[0]+Ot*le,pe-.55,X[1]+jt*le],Qt=[xe[0]+Ot*le,pe-.55,xe[1]+jt*le];e.quad([X[0],pe,X[1]],[xe[0],pe,xe[1]],Qt,At,Xt,0,0,1,1,[9,0]),e.quad(At,Qt,[Qt[0],pe-.8,Qt[2]],[At[0],pe-.8,At[2]],Xt,0,0,1,1,[9,0])}re+=Ne}}if(E[0]===4)e.quad([Z[0],R,Z[1]],[K[0],R,K[1]],[K[0],F,K[1]],[Z[0],F,Z[1]],M,0,0,yt,p,Ut);else if(at&&Nt){let pe=(K[1]-Z[1])/yt*Y,Xt=-(K[0]-Z[0])/yt*Y,le=Math.atan2(pe,Xt),re=yt/Nt,Ne=0,Ie=(he,X,xe)=>{xe+=Math.min(.49,re/20);let At=Ce=>[Z[0]+(K[0]-Z[0])*Ce/Nt,Z[1]+(K[1]-Z[1])*Ce/Nt],Qt=At(he),wt=At(X);e.quad([Qt[0],R,Qt[1]],[wt[0],R,wt[1]],[wt[0],F,wt[1]],[Qt[0],F,Qt[1]],M,he,0,X,k-.001,[xe,Ut[1]])};for(let he=0;he<Nt;he++){let X=(he+.5)/Nt,xe=Z[0]+(K[0]-Z[0])*X,At=Z[1]+(K[1]-Z[1])*X,Qt=Ye(l*3.7+lt*11.3+he*1.9);if(h==="apt"&&yt>6&&Qt>.62&&!zn(xe+pe*1.7,At+Xt*1.7))if(Ne<he&&Ie(Ne,he,E[0]),Ie(he,he+1,10),Ne=he+1,P&&k>1){let Ce=re*.49,Et=(K[0]-Z[0])/yt,oe=(K[1]-Z[1])/yt,D=1.25,b=R+W,st=(dt,Tt)=>[xe+Et*Ce*dt+pe*Tt,At+oe*Ce*dt+Xt*Tt],vt=[st(-1,0),st(-1,D),st(1,D),st(1,0)];e.quad([vt[1][0],b,vt[1][1]],[vt[2][0],b,vt[2][1]],[vt[2][0],F,vt[2][1]],[vt[1][0],F,vt[1][1]],M,0,1,1,k-.001,[11+Math.min(.49,re/20),Ut[1]]);for(let[dt,Tt]of[[vt[0],vt[1]],[vt[2],vt[3]]])e.quad([dt[0],b,dt[1]],[Tt[0],b,Tt[1]],[Tt[0],F,Tt[1]],[dt[0],F,dt[1]],M,0,0,1,1,[9,0]);for(let dt of[b,F])e.quad([vt[0][0],dt,vt[0][1]],[vt[1][0],dt,vt[1][1]],[vt[2][0],dt,vt[2][1]],[vt[3][0],dt,vt[3][1]],Em,0,0,1,1,[9,0]);for(let dt=1;dt<k;dt++)e.box(xe+pe*(D/2+.03),R+dt*W-.06,At+Xt*(D/2+.03),re*1.02,.13,D+.1,Math.atan2(oe,Et),Em)}else for(let Ce=1;Ce<k;Ce++)o("b",xe,At,[xe,R+Ce*W,At,le,re*.96,Ye(l)*4|0]);else for(let Ce=0;Ce<k;Ce++)Ye(l+lt*5.1+he*2.3+Ce*9.7)<(h==="apt"?.2:.1)&&!zn(xe+pe*.6,At+Xt*.6)&&o("a",xe,At,[xe+(K[0]-Z[0])/yt*re*.36,R+Ce*W+.35,At+(K[1]-Z[1])/yt*re*.36,le])}Ne<Nt&&Ie(Ne,Nt,E[0])}else e.quad([Z[0],R,Z[1]],[K[0],R,K[1]],[K[0],F,K[1]],[Z[0],F,Z[1]],M,0,0,Nt,k-.001,Ut);N&&e.quad([Z[0],F,Z[1]],[K[0],F,K[1]],[K[0],V,K[1]],[Z[0],V,Z[1]],M,0,0,1,1,[9,0])}};G(g,!1);let B=d.map($=>{let ht=[];for(let lt=0;lt<$.length;lt+=2)ht.push([$[lt]/10,$[lt+1]/10]);return ht});B.forEach($=>G($,!1));let ot=($,ht,lt)=>{for(let Z of[$,ht,lt])s.p.push(...Z),s.uv.push((Z[0]-ye.x)/Qe-i.i,1-((Z[2]-ye.z)/Qe-i.j)),s.c.push(Q.r,Q.g,Q.b,C?1:0)};if(C){let $=g;Math.hypot($[1][0]-$[0][0],$[1][1]-$[0][1])<Math.hypot($[2][0]-$[1][0],$[2][1]-$[1][1])&&($=[$[1],$[2],$[3],$[0]]);let ht=.5,lt=$.map(([Xt,le])=>{let re=Math.hypot(Xt-x,le-y);return[Xt+(Xt-x)/re*ht,F,le+(le-y)/re*ht]}),Z=Math.hypot($[2][0]-$[1][0],$[2][1]-$[1][1]),K=Math.hypot($[1][0]-$[0][0],$[1][1]-$[0][1]),yt=F+Z*.2,Nt=Math.min(.5,Z/2/K),Ut=[($[0][0]+$[3][0])/2,($[0][1]+$[3][1])/2],Ot=[($[1][0]+$[2][0])/2,($[1][1]+$[2][1])/2],jt=[Ut[0]+(Ot[0]-Ut[0])*Nt,yt,Ut[1]+(Ot[1]-Ut[1])*Nt],pe=[Ot[0]+(Ut[0]-Ot[0])*Nt,yt,Ot[1]+(Ut[1]-Ot[1])*Nt];ot(lt[0],lt[1],pe),ot(lt[0],pe,jt),ot(lt[2],lt[3],jt),ot(lt[2],jt,pe),ot(lt[1],lt[2],pe),ot(lt[3],lt[0],jt)}else{let $=g.map(Z=>new Ft(...Z)),ht=B.map(Z=>Z.map(K=>new Ft(...K))),lt=[...g,...B.flat()];for(let Z of Es.triangulateShape($,ht)){let K=Z.map(Nt=>[lt[Nt][0],F,lt[Nt][1]]);(K[1][0]-K[0][0])*(K[2][2]-K[0][2])-(K[1][2]-K[0][2])*(K[2][0]-K[0][0])>0?ot(K[0],K[2],K[1]):ot(...K)}}if(h==="house"||h==="apt"){let $=h==="house"?1:Math.min(6,Math.max(2,A/90|0)),ht=g[1][0]-g[0][0],lt=g[1][1]-g[0][1],Z=Math.hypot(ht,lt)||1,K=Math.min(2.6,Z*.7/$),yt=C?F+.9:F;for(let Nt=0;Nt<$;Nt++){let Ut=(Nt-($-1)/2)*K,Ot=x+ht/Z*Ut,jt=y+lt/Z*Ut;e.box(Ot,yt+.7,jt-.5,1.3,.55,.55,0,nh),e.quad([Ot-.8,yt+.15,jt+1.1],[Ot+.8,yt+.15,jt+1.1],[Ot+.8,yt+1,jt-.1],[Ot-.8,yt+1,jt-.1],j1,0,0,1,1,[9,0])}h==="apt"&&A>180&&e.box(x+ht/Z*0,F,y-3,3.2,2.3,3.6,Math.atan2(lt,ht),M)}else if(h==="pub"&&A>250)for(let $=0;$<Math.min(5,A/250);$++)e.box(x+(Ye(l+$)-.5)*6,F,y+(Ye(l+$+.5)-.5)*6,1.6,1.1,1.1,0,Bm);t&&f&&km.push([x,y,F])});for(let l of i.bm||[])i.group.remove(l),l.geometry.dispose();i.bm=[];let a=(l,c)=>{let h=new fe(l,c);h.castShadow=h.receiveShadow=!0,i.group.add(h),i.bm.push(h)};if(e.p.length&&a(e.geo(),xi),s.p.length){let l=new De;l.setAttribute("position",new ne(s.p,3)),l.setAttribute("uv",new ne(s.uv,2)),l.setAttribute("rc",new ne(s.c,4)),l.computeVertexNormals(),a(l,i.rmat)}if(i.ao&&(i.group.remove(i.ao),i.ao.geometry.dispose(),i.near=i.near.filter(l=>l[0]!==i.ao)),n.p.length){let l=new De;l.setAttribute("position",new ne(n.p,3)),l.setAttribute("color",new ne(n.c,4)),i.ao=new fe(l,eM),i.ao.renderOrder=1,i.group.add(i.ao),i.near.push([i.ao,500])}lM(i,r)}var eM=new Tn({color:16777215,vertexColors:!0,transparent:!0,depthWrite:!1,side:Ke,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),nM=new qe,iM=new Pe,sM=new z,rM=new z,oM=new z(0,1,0),aM=["#e4dccb","#d6ccb6","#efeae0","#cbbfa8"].map(cn),af,wm;function lM(i,t){if(!af){let e=new _i,n=cn("#ffffff"),s=cn("#8f8a80"),r=cn("#5a5f60");e.box(0,-.02,.6,1,.15,1.2,0,s),e.box(0,.12,1.15,1,.86,.09,0,n);for(let c of[-.485,.485])e.box(c,.12,.58,.03,.86,1.1,0,n);e.box(0,1.03,1.15,1,.045,.05,0,r),af=e.geo();let o=new _i,a=cn("#e9e9e4"),l=cn("#34383a");o.box(0,0,.24,.82,.56,.32,0,a),o.box(-.1,.06,.405,.46,.44,.012,0,l),o.box(-.28,-.1,.2,.04,.1,.36,0,l),o.box(.28,-.1,.2,.04,.1,.36,0,l),wm=o.geo()}for(let[e,n]of i.dm||[])e.group.remove(n),e.near=e.near.filter(s=>s[0]!==n),n.dispose();i.dm=[];for(let[e,n]of t)for(let[s,r,o]of[["b",af,420],["a",wm,190]]){let a=n[s];if(!a.length)continue;let l=new Vn(r,xi,a.length);a.forEach(([c,h,f,u,d,p],_)=>{l.setMatrixAt(_,iM.compose(sM.set(c,h,f),nM.setFromAxisAngle(oM,u),rM.set(s==="b"?d:1,1,1))),s==="b"?l.setColorAt(_,aM[p]):l.setColorAt(_,nh)}),l.computeBoundingSphere(),l.castShadow=s==="b",l.receiveShadow=!0,l.visible=!1,e.group.add(l),e.near.push([l,o]),i.dm.push([e,l])}}function zn(i,t,e){for(let n of no.get(Math.floor(i/30)+","+Math.floor(t/30))||[]){let s=0;for(let r=0,o=n.length-1;r<n.length;o=r++)n[r][1]>t!=n[o][1]>t&&i<(n[o][0]-n[r][0])*(t-n[r][1])/(n[o][1]-n[r][1])+n[r][0]&&(s^=1);if(s)return e?n.n:!0}return e?-1:!1}var dh=new $e({polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});dh.customProgramCacheKey=()=>"ks-road"+!!se.fc.value;dh.onBeforeCompile=i=>{gi(i),ha(i),ca(i),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ra;attribute vec2 rb;varying vec4 vA;varying vec2 vB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vA=ra;vB=rb;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vA;varying vec2 vB;float hr(vec2 p){return fract(sin(dot(p,vec2(12.99,78.23)))*43758.5);}
float ln(float d,float w,float a){return (1.-smoothstep(w-a,w+a,abs(d)))*min(1.,w/a);}`).replace("#include <color_fragment>",`vec3 nb_=vec3(-9.);float wet=0.;
{float x=vA.x,y=vA.y,hw=vA.z,k=floor(vB.x+.5),e=vA.w,a=max(fwidth(x),.02),ay=max(fwidth(y),.02),dist=length(vViewPosition),nr=1.-smoothstep(12.,75.,dist);vec2 p=vGW.xz;
vec4 n1=texture2D(uNz,p/37.),n2=texture2D(uNz,p/5.3),n3=texture2D(uNz,p.yx/.83);float n=n1.r*.6+n2.r*.4;
vec3 c=vec3(.088,.088,.090)*(.62+.62*n1.r)*(.80+.40*n2.g);c*=mix(1.,.55+.9*n3.g,nr);
#ifdef KS_TX
vec2 rq=mat2(.8,.6,-.6,.8)*p;float bl=smoothstep(.42,.58,n2.r*.6+n1.r*.4);bool wk=k>3.5&&k<5.5,di=k>2.5&&k<3.5;float ly=wk?(k>4.5&&hr(vec2(floor(hw*31.),2.))>.45?1.:2.):di?6.:0.;vec2 ua=wk?vec2(x,y)/(ly<1.5?2.1:2.6):p/4.7,ub=wk?ua:rq/6.9;
vec3 tt=mix(tx(ua,ly),tx(ub,ly),bl);vec2 tq=wk?tn(ua,ly):mix(tn(ua,ly),tn(ub,ly),bl);if(!wk&&!di)tt=mix(vec3(1.),max(tt,vec3(.74)),.7);c=vec3(.112,.112,.114)*mix(vec3(1.),tt,mix(.45,1.,nr))*(.74+.48*n1.r)*(.88+.24*n2.g);nb_=normalize(vec3(tq.x*.75*nr,1.,-tq.y*.75*nr));wet=(k<2.5?1.:.25)*dot(tt,vec3(.33));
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
diffuseColor.rgb=c;}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{vec3 V=normalize(vGW-cameraPosition),Rn=reflect(V,normalize(vec3(nb_.x>-8.?nb_.xz*.5:vec2(0.),1.).xzy));float lit=min(1.,reflectedLight.directDiffuse.g/max(.004,diffuseColor.g)*.9),gz=pow(1.-clamp(-V.y,0.,1.),5.);reflectedLight.directDiffuse+=uSunC*lit*wet*(pow(max(0.,dot(Rn,uSunD)),14.)*.16+pow(max(0.,dot(Rn,uSunD)),90.)*.35);reflectedLight.indirectDiffuse+=skyr(vec3(Rn.x,abs(Rn.y)+.05,Rn.z))*gz*wet*.16;}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*headl(vGW);`)};var mf={trunk:0,trunk_link:0,primary:0,primary_link:0,secondary:0,secondary_link:0,tertiary:1,tertiary_link:1,residential:1,unclassified:1,living_street:2,service:2,construction:3,track:3,path:3,footway:4,steps:4,pedestrian:4,cycleway:4,via_ferrata:4},Tm={trunk:9,primary:8,secondary:7,tertiary:6,unclassified:5,residential:5,living_street:4,service:3},Gm=[];function da(i,t,e,n,s,r,o){let a=[t[0]];for(let u=1;u<t.length;u++){let d=t[u-1],p=t[u],_=Math.hypot(p[0]-d[0],p[1]-d[1]),g=Math.max(1,Math.ceil(_/5));if(!(_<.05))for(let x=1;x<=g;x++)a.push([d[0]+(p[0]-d[0])*x/g,d[1]+(p[1]-d[1])*x/g])}let l=a.length;if(l<2)return;let c=[0];for(let u=1;u<l;u++)c.push(c[u-1]+Math.hypot(a[u][0]-a[u-1][0],a[u][1]-a[u-1][1]));let h=c[l-1],f=i.p.length/3;for(let u=0;u<l;u++){let d=a[Math.max(0,u-1)],p=a[Math.min(l-1,u+1)],_=p[0]-d[0],g=p[1]-d[1],x=Math.hypot(_,g)||1;_/=x,g/=x;let y=1;if(u&&u<l-1){let S=a[u],v=[S[0]-d[0],S[1]-d[1]],w=Math.hypot(...v)||1;y=Math.min(1.6,1/Math.max(.5,Math.abs((v[0]*_+v[1]*g)/w)))}for(let S of[-1,0,1]){let v=a[u][0]-g*S*e*y,w=a[u][1]+_*S*e*y;i.p.push(v,(o?o(c[u]/h):Re(v,w))+r,w),i.a.push(S*e,c[u],e,Math.min(c[u],h-c[u])),i.b.push(n,s)}if(u){let S=f+(u-1)*3;for(let v of[0,1])i.i.push(S+v,S+v+1,S+v+3,S+v+1,S+v+4,S+v+3)}}}function cM(i,t,e,n,s,r){let o=i.p.length/3;i.p.push(t,Re(t,e)+r,e),i.a.push(0,0,n,0),i.b.push(s,1);for(let a=0;a<12;a++){let l=a/12*6.2832,c=t+Math.cos(l)*n,h=e+Math.sin(l)*n;i.p.push(c,Re(c,h)+r,h),i.a.push(0,0,n,0),i.b.push(s,1),i.i.push(o,o+1+(a+1)%12,o+1+a)}}function hM(){let i=new Map,t=(s,r)=>{let o=uh(s,r),a=o.j*Cn+o.i;return i.has(a)||i.set(a,{p:[],a:[],b:[],i:[]}),i.get(a)},e=new _i,n=s=>s[0]>ye.x+3&&s[1]>ye.z+3&&s[0]<ye.x+Cn*Qe-3&&s[1]<ye.z+ri*Qe-3;for(let[s,r,o,a,l,c,h,f]of Ae.r){let u=[];for(let S=0;S<f.length;S+=2){let v=[f[S]/10,f[S+1]/10];n(v)&&u.push(v)}if(u.length<2||a===2)continue;let d=u[u.length>>1],p=t(...d),_=l?3:mf[s],g=s.replace("_link",""),x=Tm[g]||1,y=.1+x*.014;if(mf[s]<2&&(c||s==="residential")&&!l&&da(p,u,r/2+1.7,5,g==="tertiary"||g==="secondary"||Ye(f[0])<.22?2:1,.08),a===1){let S=u[0],v=u[u.length-1],w=Re(...S),M=Re(...v),m=Math.hypot(v[0]-S[0],v[1]-S[1]),E=F=>Math.max(w+(M-w)*F);da(p,u,r/2,_,o,.3,E);let P=-(v[1]-S[1])/m*r/2,R=(v[0]-S[0])/m*r/2;for(let F of[-1,1])for(let[k,A]of[[-.9,1.1]])e.quad([S[0]+P*F,w+k,S[1]+R*F],[v[0]+P*F,M+k,v[1]+R*F],[v[0]+P*F,M+A,v[1]+R*F],[S[0]+P*F,w+A,S[1]+R*F],Bm,0,0,1,1,[9,0]);continue}if(da(p,u,r/2,_,o,y),_<3)for(let S of[u[0],u[u.length-1]])cM(p,...S,r/2,2,y-.012);Tm[g]>4&&Gm.push(u)}for(let[s,,r]of Ae.st){let o=[];for(let a=0;a<r.length;a+=2){let l=[r[a]/10,r[a+1]/10];n(l)&&o.push(l)}o.length>1&&da(t(...o[o.length>>1]),o,s==="river"?3.5:s==="canal"?1.6:.8,6,1,.07)}for(let[s,r]of i){let o=new De;o.setAttribute("position",new ne(r.p,3)),o.setAttribute("ra",new ne(r.a,4)),o.setAttribute("rb",new ne(r.b,2)),o.setIndex(r.i),o.computeVertexNormals();let a=new fe(o,dh);a.receiveShadow=!0,kn[s].group.add(a)}e.p.length&&on.add(new fe(e.geo(),xi))}var uM=(i,t)=>{let n=Ae.geo.k,s=r=>6378137*Math.asinh(Math.tan(r*Math.PI/180));return[(i-Ae.geo.lon)*Math.PI/180*6378137*n,-(s(t)-s(Ae.geo.lat))*n]};function fM(){let i=[];for(let[e,,n]of Ae.a){if(e!=="water"&&e!=="swimming_pool")continue;let s=[],r=1e9;for(let o=0;o<n.length;o+=2)s.push(new Ft(n[o]/10,n[o+1]/10)),r=Math.min(r,Re(n[o]/10,n[o+1]/10));for(let o of Es.triangulateShape(s,[])){let a=o.map(c=>s[c]);(a[1].x-a[0].x)*(a[2].y-a[0].y)-(a[1].y-a[0].y)*(a[2].x-a[0].x)>0&&a.reverse();for(let c of a)i.push(c.x,Math.max(r,Re(c.x,c.y))+.15,c.y)}}let t=new De;t.setAttribute("position",new ne(i,3)),t.computeVertexNormals(),on.add(new fe(t,new zo({color:4026758,specular:10070715,shininess:60,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6})))}var Vm=null,oh=[];function dM(){let i=Mf(Ae.t),t=(e,n,s,r)=>oh.push([e,n,s,r]);for(let e=0;e<i.length;e+=4){let n=i[e]/4,s=i[e+1]/4,r=i[e+2]/100,o=Ye(n*1.3+s*.7),a=i[e+3],l=n<-1500;t(n,s,r*(a?1:.95),a===1?o<.7?3:6:a===2?o<.55?7:8:l?o<.5?3:o<.8?4:1:o<.34?0:o<.58?1:o<.7?2:o<.86?4:3)}or.forEach(e=>e.forEach(n=>{let s=Ae.b[n];if(!/house|apt|pub/.test(s[0]))return;let r=s[4],o=s[0]==="house"?5:10;for(let a=0;a<o;a++){let l=(Ye(n+a*7.1)*r.length/2|0)*2,c=(l+2)%r.length,h=Ye(n*1.7+a),f=a>=o*.45,u=f?1.5+Ye(n+a*3.3)*2.2:3.4+Ye(n+a*3.3)*4,d=r[l]/10,p=r[l+1]/10,_=r[c]/10-d,g=r[c+1]/10-p,x=Math.hypot(_,g)||1,y=Ye(n+a)<.5?-1:1,S=d+_*h+g/x*u*y,v=p+g*h-_/x*u*y,w=f?.9:2.3;if(Ye(n*2.3+a)<.25||zn(S,v)||zn(S+w,v)||zn(S-w,v)||zn(S,v+w)||zn(S,v-w)||!si.clear(S,v,f?.3:.5))continue;let M=Ye(n*5.1+a);t(S,v,f?.55+M*.6:.62+Ye(n+a*9)*.45,f?5:M<.1?6:M<.16?7:M<.23?8:M<.5?0:M<.74?1:M<.9?4:2)}}))}async function pM(){let[i,t,e,n]=await Promise.all([ir("tr.webp",!0,Ns?1024:2048),ir("tm.webp",!1),ir("lf.webp",!0,Ns?768:1536),sf("trees.bin")]);Vm=pm({scene:on,wood:oh,tiles:rr,cellOf:eh,ground:Re,hs:Ye,small:Ns,tr:i,tm:t,lf:e,bin:n}),ar="",fn()}var ah=[];function mM(){let i=new _i,t=cn("#cfc3a8"),e=cn("#7d8588"),n=cn("#3a4043"),s=cn("#a9412f");for(let[o,a,l]of Ae.pt){let c=Re(a,l);if(o==="street_lamp")i.box(a,c,l,.14,7,.14,0,e),i.box(a+.6,c+6.9,l,1.3,.12,.25,0,e);else if(o==="bus_stop"){let h=Ye(a);i.box(a,c+2.4,l,3.6,.15,1.6,h,n),i.box(a-1.6,c,l,.1,2.4,.1,h,e),i.box(a+1.6,c,l,.1,2.4,.1,h,e)}else o==="traffic_signals"?(i.box(a+4,c,l,.16,4.2,.16,0,e),i.box(a+4,c+3.2,l,.4,1.1,.35,0,n)):o==="pylon"?(i.box(a,c,l,1.1,14,1.1,0,e),i.box(a,c+14,l,.7,.5,6.4,0,e)):o==="tower"?(i.box(a,c,l,1.6,22,1.6,0,e),i.box(a,c+18,l,9,.4,.4,.4,e)):o==="antenna"?i.box(a,c,l,.7,28,.7,0,s):o==="storage_tank"&&i.box(a,c,l,9,6,9,.3,nh)}for(let o of Ae.pl)if(o[4]==="fuel"){let a=Re(o[2],o[3]);i.box(o[2],a+5,o[3],16,.8,9,.15,nh);for(let l of[-5,5])i.box(o[2]+l,a,o[3],.5,5,.5,.15,e)}let r=new fe(i.geo(),xi);r.castShadow=!0,on.add(r);for(let o of Ae.cb){let a=[];for(let f=0;f<o.length;f+=2){let u=o[f]/10,d=o[f+1]/10;a.push(new z(u,Re(u,d)+(f&&f<o.length-2?14:5),d))}if(a.length<2)continue;let l=a[0],c=a[a.length-1],h=new z(c.z-l.z,0,l.x-c.x).normalize().multiplyScalar(2.8);for(let f of[-1,1]){let u=[];for(let _=1;_<a.length;_++)for(let g=0;g<=12;g++){let x=g/12,y=a[_-1].clone().lerp(a[_],x);y.y-=Math.sin(x*Math.PI)*a[_-1].distanceTo(a[_])*.018,y.addScaledVector(h,f),y.y=Math.max(y.y,Re(y.x,y.z)+4),u.push(y)}on.add(new Xs(new De().setFromPoints(u),new Ss({color:2238506})));let d=new Do;for(let _=1;_<u.length;_++)u[_].distanceTo(u[_-1])>.01&&d.add(new Or(u[_-1],u[_]));let p=d.getLength();for(let _=0;_<Math.max(2,p/160|0);_++){let g=new fe(new ui(1.7,2,1.7),new $e({color:12075823}));on.add(g),ah.push({c:g,cv:d,L:p,t:_/Math.max(2,p/160|0),s:f})}}}for(let o of Ae.pw){let a=[];for(let l=0;l<o.length;l+=2){let c=o[l]/10,h=o[l+1]/10;Math.abs(c)<4600&&Math.abs(h)<4600&&a.push(new z(c,Re(c,h)+18,h))}a.length>1&&on.add(new Xs(new De().setFromPoints(a),new Ss({color:4870226,transparent:!0,opacity:.6})))}}function Wm(i){for(let t of ah)i&&(t.t=(t.t+i*5/t.L*t.s+1)%1),t.cv.getPoint(Math.min(.9999,Math.max(1e-4,t.t)),t.c.position),t.c.position.y-=2.2}var gM={day:{el:48.2,az:215,u0:.5947,sun:16774112,si:2.6,hc:14674677,gc:11576460,hi:2.15,top:4160703,bot:12835046,n:0,sc:16774368},dusk:{el:8.6,az:262,u0:.6064,sun:16753500,si:2.7,hc:13223132,gc:10849656,hi:1.75,top:4612239,bot:15777164,n:.35,sc:16756838},night:{el:40,az:150,sun:10335456,si:.75,hc:7373997,gc:3817289,hi:.85,top:660006,bot:2437708,n:1,sc:9414352}},xM={day:[4.9,1.75,.74],dusk:[4.8,2.1,.9],night:[.95,.72,1.15]},je,lf,_M=new Zr(xn);function wf(){let i=vi==="map",[t,e,n]=xM[_a];se.map.value=i?1:0,ii.intensity=i?t:je.si,Qc.intensity=i?e:je.hi,Qc.groundColor.set(i&&_a!=="night"?9077880:je.gc),xn.toneMapping=i?Ko:Wn,xn.toneMappingExposure=n;let s=$n==="drive";on.fog.near=s?120:9e3,on.fog.far=s?je.n===1?5200:9500:34e3,fn()}function gf(){pa.uniforms.hd.value=1;let i=new Nr,t=new fe(new Li(40,32,20),pa),e=new fe(new qs(39,24),new Tn({color:je.n===1?723982:4867646}));e.rotation.x=-Math.PI/2,e.position.y=-1.2;let n=new fe(new fi(37,37,5.5,40,1,!0),new Tn({color:je.n===1?526603:5921352,side:yn}));n.position.y=1,i.add(t,e,n);let s=xn.toneMapping;xn.toneMapping=Wn;let r=lf;lf=_M.fromScene(i,.01,.1,100),xn.toneMapping=s,pa.uniforms.hd.value=0,Ue.userData.env(lf.texture),r?.dispose()}function xf(i){_a=i,je=gM[i],ii.color.set(je.sun),Qc.color.set(je.hc),se.top.value.set(je.top),se.bot.value.set(je.bot),se.sunC.value.set(je.sc),on.fog.color.set(je.bot),df.night.value=je.n;let t=je.el*Math.PI/180,e=je.az*Math.PI/180;je.d=new z(Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)),se.sunD.value.copy(je.d),ar="",ya("time",i),wf(),gf(),Ue.userData.sunOn(je.n===1?.16:.5),se.sk.value=0,je.u0&&fm(i).then(n=>{_a===i&&(se.sky.value=n,se.su.value=je.u0-je.az/360,se.sk.value=1,gf(),fn())}).catch(()=>{}),fn()}var ar="",_a="day",vM=i=>Math.hypot(Math.max(0,Math.abs(ce.position.x-i.x)-Qe/2),Math.max(0,Math.abs(ce.position.z-i.z)-Qe/2),Math.max(0,ce.position.y-i.y-60)),yM=new z;function MM(){let i=$n==="drive"?yM.set(Ue.position.x+Math.sin(We)*42,0,Ue.position.z+Math.cos(We)*42):va(),t=$n==="drive"?88:Math.min(1500,Math.max(90,ce.position.distanceTo(i)*.9)),e=Math.pow(2,Math.ceil(Math.log2(t)*2)/2),n=e/6,s=[Math.round(i.x/n),Math.round(i.z/n),e|0].join();if(s===ar)return;ar=s;let r=ii.shadow.camera;r.left=r.bottom=-e,r.right=r.top=e,r.near=10,r.far=6e3,r.updateProjectionMatrix(),ii.target.position.set(Math.round(i.x/n)*n,Re(i.x,i.z),Math.round(i.z/n)*n),ii.position.copy(ii.target.position).addScaledVector(je.d,3e3),ii.shadow.normalBias=e/700,xn.shadowMap.needsUpdate=!0}var sn=new Hc(ce,xn.domElement);sn.enableDamping=!0;sn.dampingFactor=.09;sn.maxPolarAngle=1.5;sn.minDistance=25;sn.maxDistance=14e3;sn.zoomToCursor=!0;sn.addEventListener("change",()=>fn(2));sn.addEventListener("start",()=>{ni=null,ao()});var $n="fly",ni=null,va=()=>$n==="drive"?Ue.position:sn.target;function Sa(i,t,e=260,n=32,s=null,r=1900){$n==="drive"&&Ea("fly");let o=s===null?Math.atan2(ce.position.x-sn.target.x,ce.position.z-sn.target.z):s*Math.PI/180,a=n*Math.PI/180,l=new z(i,Re(i,t)+5,t);ni={t0:performance.now(),ms:matchMedia("(prefers-reduced-motion: reduce)").matches?1:r,a:ce.position.clone(),b:l.clone().add(new z(Math.sin(o)*Math.cos(a),Math.sin(a),Math.cos(o)*Math.cos(a)).multiplyScalar(e)),c:sn.target.clone(),d:l},fn()}var Ue=gm(),Ve=0,We=0,eo=0,cf=0,hf=0,si=null,Zn={};Ue.visible=!1;on.add(Ue);var Kc=new Map;function bM(){for(let i of Ae.cr){let t=si.road(i[0]/10,i[1]/10,i[2]/100);if(!t||t.s.w.k==="service"||t.d<.6||t.d>t.s.w.w/2)continue;let e=(t.s.w.w/2+.42)/t.d;i[0]=Math.round((t.px+(i[0]/10-t.px)*e)*10),i[1]=Math.round((t.pz+(i[1]/10-t.pz)*e)*10)}for(let[i,t,e]of Ae.cr){let n=Math.floor(i/80)+","+Math.floor(t/80);Kc.has(n)||Kc.set(n,[]),Kc.get(n).push([i/10,t/10,e/100])}}function SM(i,t){let e=1e9,n=[i,t,0];for(let s of Gm)for(let r=1;r<s.length;r++){let[o,a]=s[r-1],[l,c]=s[r],h=l-o,f=c-a,u=h*h+f*f;if(!u)continue;let d=Math.max(0,Math.min(1,((i-o)*h+(t-a)*f)/u)),p=o+h*d,_=a+f*d,g=Math.hypot(p-i,_-t);g<e&&(e=g,n=[p,_,Math.atan2(h,f)])}return n}function Ea(i){if(i!==$n){if(i==="drive"&&ph&&Rf(!1),$n=i,ya("nav",i),document.body.classList.toggle("drive",i==="drive"),document.body.classList.toggle("open",i!=="drive"&&innerWidth>=760),ba(),ni=null,ao(),i==="drive"){let[t,e,n]=SM(sn.target.x,sn.target.z),s=si.road(t,e,n);if(s&&!s.s.w.one){let r=Math.min(2,s.s.w.w*.2);t-=Math.cos(n)*r,e+=Math.sin(n)*r}Ue.position.set(t,Re(t,e)+.2,e),We=n,Ve=0,Ue.visible=!0,sn.enabled=!1,ce.position.set(t-Math.sin(n)*9,Re(t,e)+4,e-Math.cos(n)*9),eo=0,Ue.quaternion.setFromAxisAngle(_f,n),Zt("#info").hidden=!0,xn.domElement.focus?.(),document.activeElement?.blur?.()}else Ue.visible=!1,sn.enabled=!0,sn.target.copy(Ue.position),ce.position.set(Ue.position.x-Math.sin(We)*160,Ue.position.y+110,Ue.position.z-Math.cos(We)*160);si.set(i==="drive"),wf(),ba(),ar="",fn()}}var Am=new z,_f=new z(0,1,0),EM=new qe,wM=new qe;function TM(i,t){let e=si.input,n=Math.max(Zn.ArrowUp||Zn.KeyW?1:0,e.gas,e.brake?0:e.y),s=Math.max(Zn.ArrowDown||Zn.KeyS?1:0,e.brake,e.gas?0:-e.y),r=Zn.Space?1:0,o=n-s,a=AM((Zn.ArrowLeft||Zn.KeyA?1:0)-(Zn.ArrowRight||Zn.KeyD?1:0)-e.x),l=Math.abs(Ve),c=Math.sign(Ve)||1,h=Ve;Ve+=o*(o*Ve<0?13:o>0?6.2/(1+l/26):3.4)*i,o||(Ve-=Math.sign(Ve)*Math.min(l,(1.1+l*.05)*i)),r&&(Ve-=Math.sign(Ve)*Math.min(Math.abs(Ve),11*i)),Ve=Math.max(-6,Math.min(34,Ve));let f=.58/(1+l*l*.022),u=a*f;if(Math.abs(a)<.05&&Ve>1.5){let P=3+Ve*.45,R=si.road(Ue.position.x+Math.sin(We)*P,Ue.position.z+Math.cos(We)*P,We);if(R&&R.d<R.s.w.w/2+2.5&&R.s.w.k!=="service"){let F=Math.atan2(Math.sin(R.a-We),Math.cos(R.a-We)),k=R.s.w.one?0:Math.min(2,R.s.w.w*.2),A=Ue.position.x+Math.sin(We)*P-R.px,L=Ue.position.z+Math.cos(We)*P-R.pz,C=-Math.cos(R.a)*A+Math.sin(R.a)*L;Math.abs(F)<.75&&(u=Math.max(-f,Math.min(f,F*.5+(C-k)*1.1/P*.55)))}}eo+=(u-eo)*(1-Math.exp(-i*(a?7:5))),We+=Ve/2.66*Math.tan(eo)*i;let d=Ue.position.x+Math.sin(We)*Ve*i,p=Ue.position.z+Math.cos(We)*Ve*i,_=c*2.1;(zn(d+Math.sin(We)*_,p+Math.cos(We)*_)||d<ye.x+20||p<ye.z+20||d>ye.x+Cn*Qe-20||p>ye.z+ri*Qe-20)&&(Math.abs(Ve)>4&&navigator.vibrate?.(40),Ve=0,d=Ue.position.x,p=Ue.position.z);for(let P=-1;P<=1;P++)for(let R=-1;R<=1;R++)for(let[F,k,A]of Kc.get(Math.floor(d/8)+P+","+(Math.floor(p/8)+R))||[])if(!(Math.abs(F-d)>5.5||Math.abs(k-p)>5.5))for(let L of[-1.2,1.2])for(let C of[-1.2,1.2]){let I=d+Math.sin(We)*L-F-Math.sin(A)*C,N=p+Math.cos(We)*L-k-Math.cos(A)*C,V=Math.hypot(I,N)||1;V<1.82&&(d+=I/V*(1.82-V),p+=N/V*(1.82-V),Ve*=Math.exp(-5*i))}Ue.position.x=d,Ue.position.z=p;let g=d,x=p;Ue.position.y=Re(g,x)+.19,Am.set(Re(g-1.5,x)-Re(g+1.5,x),3,Re(g,x-1.5)-Re(g,x+1.5)).normalize(),Ue.quaternion.copy(EM.setFromUnitVectors(_f,Am)).multiply(wM.setFromAxisAngle(_f,We));let y=(Ve-h)/Math.max(i,.004);hf+=(Math.max(-.035,Math.min(.03,y*-.0032))-hf)*(1-Math.exp(-6*i)),cf+=(Math.max(-.05,Math.min(.05,Ve*Ve*Math.tan(eo)/2.66*.007))-cf)*(1-Math.exp(-6*i)),Ue.userData.pose(i,Ve,eo,cf,hf),Ue.userData.sun(je.d),se.brake.value=s>.05&&Ve>.2||r?1:0,se.hp.value.set(g,x,Math.sin(We),Math.cos(We)),se.hy.value=Ue.position.y;let S=innerHeight>innerWidth,v=(S?8.4:6.9)+l*.055;for(;v>3&&zn(g-Math.sin(We)*v,x-Math.cos(We)*v);)v-=.6;let w=1-Math.exp(-(5+l*.25)*i),M=g-Math.sin(We)*v,m=x-Math.cos(We)*v;ce.position.x+=(M-ce.position.x)*w,ce.position.z+=(m-ce.position.z)*w,ce.position.y=Math.max(Re(ce.position.x,ce.position.z)+1.3,ce.position.y+(Ue.position.y+2.55-ce.position.y)*w),ce.lookAt(g+Math.sin(We)*5,Ue.position.y+(S?.9:1.35),x+Math.cos(We)*5),si.step(i,Ve,t),fn(2);let E=Math.round(Math.abs(Ve)*3.6);E!==Rm&&(Zt("#speed").textContent=Rm=E)}var Rm=0,AM=i=>Math.max(-1,Math.min(1,i));addEventListener("keydown",i=>{/INPUT|SELECT/.test(i.target.tagName)||(Zn[i.code]=1,$n==="drive"&&/Arrow|Space/.test(i.code)&&i.preventDefault(),fn())});addEventListener("keyup",i=>{Zn[i.code]=0});addEventListener("blur",()=>{for(let i in Zn)Zn[i]=0});var Xm=[...new Set(Ae.pl.map(i=>i[1]))],sr=new Set(Xm.filter(i=>i!=="אוכל"&&i!=="מבנים")),RM=Zt("#labels"),Ls=null,ga=!0,CM={שכונות:5,"שירותי ציבור":4,"תיירות וטבע":4,קניות:2,תעשייה:3,חינוך:2,"פארקים וספורט":2},Bi=Ae.pl.map(([i,t,e,n,s])=>({n:i,c:t,x:e,z:n,t:s,y:0,p:(CM[t]||1)+(/bus_station|townhall|mall|museum/.test(s)?4:0)}));function PM(){for(let t of Bi){let e=5;for(let s of km)Math.hypot(s[0]-t.x,s[1]-t.z)<45&&(e=Math.max(e,s[2]-Re(t.x,t.z)+3));t.y=Re(t.x,t.z)+e;let n=t.e=document.createElement("button");n.className="lb",n.textContent=t.n,n.tabIndex=-1,n.onclick=()=>Tf(t),RM.append(n)}let i=Zt("#cats");for(let t of Xm){let e=document.createElement("button");e.className="chip",e.append(t,Object.assign(document.createElement("i"),{textContent:Bi.filter(n=>n.c===t).length})),e.setAttribute("aria-pressed",sr.has(t)),e.onclick=()=>{sr.has(t)?sr.delete(t):sr.add(t),e.setAttribute("aria-pressed",sr.has(t)),vf(),fn()},i.append(e)}vf()}function Tf(i){if($n==="drive"){si.setDest(i),document.body.classList.remove("open"),Zt("#q").blur();return}Ls=i,Sa(i.x,i.z,i.c==="שכונות"?700:230),Zt("#info").hidden=!1,Zt("#info b").textContent=i.n,Zt("#info span").textContent=i.c,innerWidth<760&&document.body.classList.remove("open")}var uf=i=>i.replace(/["'״׳\-־]/g,"").replace(/קריית/g,"קרית").toLowerCase();function vf(){let i=uf(Zt("#q").value.trim()),t=Zt("#list");t.textContent="";let e=Bi.filter(n=>i?uf(n.n).includes(i):sr.has(n.c)).sort((n,s)=>s.p-n.p||n.n.localeCompare(s.n,"he"));i&&(e=e.concat(Ae.sr.filter(n=>uf(n[0]).includes(i)).map(([n,s,r])=>({n,c:"רחוב",x:s,z:r}))));for(let n of e.slice(0,250)){let s=document.createElement("button");s.append(Object.assign(document.createElement("span"),{textContent:n.n}),Object.assign(document.createElement("small"),{textContent:n.c})),s.onclick=()=>Tf(n);let r=document.createElement("li");r.append(s),t.append(r)}e.length||(t.innerHTML='<li class="none">לא נמצא מקום או רחוב בשם הזה במפה.</li>')}var cs=new z,ff=[];function IM(){ff.length=0;let i=innerWidth,t=innerHeight,e=[],n=Zm+26;if($n==="drive"){for(let r of Bi)r.s&&(r.e.style.display="none",r.s=r.v=!1);si.drawPins(ga,n);return}if(ga)for(let r of Bi){if(r.v=!1,!sr.has(r.c)&&r!==Ls)continue;cs.set(r.x,r.y,r.z);let o=cs.distanceTo(ce.position);o>1500+r.p*900&&r!==Ls||(cs.project(ce),!(cs.z>1||Math.abs(cs.x)>1||Math.abs(cs.y)>1||(1-cs.y)*t/2<n)&&e.push([r===Ls?1e9:r.p*1e3-o,r,(cs.x+1)*i/2,(1-cs.y)*t/2]))}else for(let r of Bi)r.v=!1;e.sort((r,o)=>o[0]-r[0]);let s=0;for(let[,r,o,a]of e){if(s>45)break;let l=r.n.length*3.6+12;ff.some(c=>Math.abs(c[0]-o)<c[2]+l&&Math.abs(c[1]-a)<25)||(ff.push([o,a,l]),s++,r.v=!0,r.e.style.transform=`translate(${o.toFixed(1)}px,${a.toFixed(1)}px) translate(-50%,-100%)`,r.e.classList.toggle("on",r===Ls))}for(let r of Bi)r.s!==r.v&&(r.e.style.display=r.v?"block":"none",r.s=r.v)}var ph=!1,ds=null,Zc=new $s,Ds=new Ro(new De,new Ss({color:16734774,depthTest:!1}));Ds.visible=!1;Ds.frustumCulled=!1;on.add(Ds);function LM(i){let t=i[4],e=[],n=1e9,s=-1e9;for(let a=0;a<t.length;a+=2){let l=Re(t[a]/10,t[a+1]/10);n=Math.min(n,l),s=Math.max(s,l)}let r=(n+s)/2,o=r+sh(i)+.8;for(let a=0;a<t.length;a+=2){let l=(a+2)%t.length,c=[t[a]/10,t[a+1]/10],h=[t[l]/10,t[l+1]/10];for(let f of[r,o])e.push(c[0],f,c[1],h[0],f,h[1]);e.push(c[0],r,c[1],c[0],o,c[1])}Ds.geometry.dispose(),Ds.geometry=new De,Ds.geometry.setAttribute("position",new ne(e,3)),Ds.visible=!0,fn()}function wa(){let i=ds===null?null:Ae.b[ds];Zt("#ed-pick").hidden=!!i,Zt("#ed-row").hidden=!i;let t=Object.keys(Hn).length;if(Zt("#ed-n").textContent=t?`${t===1?"תיקון אחד שמור":t+" תיקונים שמורים"} בדפדפן`:"עוד אין תיקונים",Zt("#ed-save").disabled=Zt("#ed-reset").disabled=!t,i){Zt("#fl").textContent=Hn[Ki(i)]||ih(i),Zt("#ed-src").textContent=Hn[Ki(i)]?"תוקן על ידך":["הערכה","גובה ידוע מהמפה","לפי בניין זהה בעיר"][i[2]];let e=qm().length,n=Zt("#ed-all");n.hidden=!$i&&!e,n.textContent=$i?`ביטול השינוי ב־${$i.length} הבניינים`:e===1?"להחיל גם על בניין דומה בסביבה":`להחיל גם על ${e} בניינים דומים בסביבה`,LM(i)}else Ds.visible=!1,fn()}function Af(i){$i=null;let t=Ae.b[ds];i=Math.max(1,Math.min(25,i)),i===ih(t)?delete Hn[Ki(t)]:Hn[Ki(t)]=i,lh(),fh(uh(t[4][0]/10,t[4][1]/10).bm&&kn.find(e=>or[e.id].includes(ds))),ar="",wa()}var Cm=i=>{let t=i[4],e=0;for(let n=0,s=t.length-2;n<t.length;s=n,n+=2)e+=t[s]*t[n+1]-t[n]*t[s+1];return Math.abs(e)/200},Pm=i=>{let t=i[4],e=0,n=0;for(let s=0;s<t.length;s+=2)e+=t[s],n+=t[s+1];return[e/t.length/5,n/t.length/5]},$i=null;function qm(){let i=Ae.b[ds],t=Cm(i),[e,n]=Pm(i),s=Hn[Ki(i)]||ih(i),r=[];for(let o of or)for(let a of o){let l=Ae.b[a];if(a===ds||l[2]||l[0]!==i[0]||Hn[Ki(l)]||ih(l)===s)continue;let c=Cm(l),[h,f]=Pm(l);c>t*.7&&c<t*1.4&&Math.hypot(h-e,f-n)<250&&r.push(a)}return r}function Im(i){let t=new Set(i);kn.forEach(e=>{or[e.id].some(n=>t.has(n))&&fh(e)}),ar=""}function lh(){try{localStorage.setItem("ks-floors",JSON.stringify(Hn))}catch{Ma("הדפדפן לא מאפשר לשמור תיקונים. אפשר להעתיק אותם.")}}function Rf(i){ph=i,i&&(Ea("fly"),ao(),Zt("#info").hidden=!0,Ls=null),ds=null,Zt("#edit").setAttribute("aria-pressed",i),Zt("#editor").hidden=!i,wa()}var Jc=null;xn.domElement.addEventListener("pointerdown",i=>{Jc=[i.clientX,i.clientY]});xn.domElement.addEventListener("pointerup",i=>{if(!ph||!Jc||Math.hypot(i.clientX-Jc[0],i.clientY-Jc[1])>6)return;Zc.setFromCamera(new Ft(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),ce),Zc.far=6e3;let t=Zc.intersectObjects(kn.flatMap(s=>s.bm||[]),!1)[0];if(!t)return;let e=Zc.ray.direction,n=-1;for(let s of[.05,.3,.7,1.2])if((n=zn(t.point.x+e.x*s,t.point.z+e.z*s,!0))>=0)break;n>=0&&(ds=n,$i=null,wa())});Zt("#edit").onclick=()=>Rf(!ph);Zt("#ed-x").onclick=()=>Rf(!1);Zt("#up").onclick=()=>Af(+Zt("#fl").textContent+1);Zt("#dn").onclick=()=>Af(+Zt("#fl").textContent-1);Zt("#ed-all").onclick=()=>{if($i){let i=$i;$i=null;for(let t of i)delete Hn[Ki(Ae.b[t])];lh(),Im(i)}else{let i=qm(),t=+Zt("#fl").textContent;for(let e of i)Hn[Ki(Ae.b[e])]=t;lh(),Im(i),$i=i}wa()};Zt("#ed-reset").onclick=()=>{let i=Zt("#ed-reset");if(!i.dataset.sure){i.dataset.sure=1,i.textContent="למחוק הכול? לחצו שוב",setTimeout(()=>{delete i.dataset.sure,i.textContent="מחיקת הכול"},4e3);return}Hn={},$i=null,lh(),kn.forEach(t=>fh(t)),wa()};Zt("#ed-save").onclick=async()=>{try{await navigator.clipboard.writeText("תיקוני גובה לקריית שמונה: "+JSON.stringify(Hn)),Ma("התיקונים הועתקו. אפשר להדביק אותם בשיחה עם Claude.")}catch{Ma("הדפדפן לא אפשר להעתיק.")}};var ro=null,ao=()=>{ro&&(clearTimeout(ro),ro=null,Zt("#tour").setAttribute("aria-pressed",!1),Zt("#tour").textContent="סיור אוטומטי")};function DM(){if(ro)return ao();Ea("fly");let t=[/תחנה מרכזית/,/עיריית/,/היכל התרבות/,/טגארט/,/שוק עירוני/,/הזהב/,/דנציגר/,/ביג/,/רכבל|מצוק רמים-אתר/,/אזור תעשיה צפוני/,/אצטדיון/,/לתולדות העיר/,/מוזיאון תל חי/,/האריה השואג/].map(s=>Bi.find(r=>s.test(r.n))).filter(Boolean),e=0;Zt("#tour").setAttribute("aria-pressed",!0),Zt("#tour").textContent="עצירת הסיור";let n=()=>{if(e>=t.length)return ao();let s=t[e++];Ls=s,Zt("#info").hidden=!1,Zt("#info b").textContent=s.n,Zt("#info span").textContent=s.c,Sa(s.x,s.z,290,30,20+e*47,3600),ro=setTimeout(n,6800)};ro=1,n()}function ya(i,t){document.querySelectorAll(`[data-${i}]`).forEach(e=>e.setAttribute("aria-pressed",e.dataset[i]===t))}var Lm;function Ma(i){let t=Zt("#note");t.textContent=i,t.hidden=!1,clearTimeout(Lm),Lm=setTimeout(()=>t.hidden=!0,7e3)}document.querySelectorAll("[data-time]").forEach(i=>i.onclick=()=>xf(i.dataset.time));document.querySelectorAll("[data-nav]").forEach(i=>i.onclick=()=>Ea(i.dataset.nav));document.querySelectorAll("[data-ground]").forEach(i=>i.onclick=()=>{vi=i.dataset.ground,ya("ground",vi),Zt("#esri").hidden=vi!=="sat"||Ef;for(let t of kn)t.retry=0;wf()});Zt("#q").oninput=vf;Zt("#tour").onclick=DM;Zt("#lbl").onclick=i=>{ga=!ga,i.currentTarget.setAttribute("aria-pressed",ga),fn()};Zt("#home").onclick=()=>{ao(),Ym(1800)};Zt("#x").onclick=()=>{Ls=null,Zt("#info").hidden=!0,fn()};Zt("#menu").onclick=()=>{let i=document.body.classList.toggle("open");Zt("#menu").setAttribute("aria-expanded",i)};Zt("#about").onclick=()=>Zt("#dlg").showModal();Zt("#north").onclick=()=>{if($n==="fly"){let i=ce.position.distanceTo(sn.target);Sa(sn.target.x,sn.target.z,i,45,0,700)}};var Ym=i=>Sa(-600,-100,3300,27,118,i),Zm=100;function ba(){Zm=Zt("#bar").getBoundingClientRect().bottom,xn.setSize(innerWidth,innerHeight),ce.aspect=innerWidth/innerHeight,ce.fov=$n==="drive"?innerHeight>innerWidth?66:55:50;let i=innerWidth>=760&&document.body.classList.contains("open")?166:0;i?ce.setViewOffset(innerWidth,innerHeight,i,0,innerWidth,innerHeight):ce.clearViewOffset(),ce.updateProjectionMatrix(),fn()}addEventListener("resize",ba);var Dm=0,Nm=0,yf={frames:0,ms:0};function $m(i){requestAnimationFrame($m),Km(i)}function Km(i){let t=Math.min(.05,(i-Dm)/1e3||.016);if(Dm=i,ni){let a=Math.min(1,(i-ni.t0)/ni.ms),l=a<.5?4*a**3:1-(-2*a+2)**3/2;ce.position.lerpVectors(ni.a,ni.b,l),sn.target.lerpVectors(ni.c,ni.d,l),ce.position.y+=Math.sin(l*Math.PI)*Math.min(500,ni.a.distanceTo(ni.b)*.12),a>=1&&(ni=null),fn()}if($n==="drive")TM(t,i);else{let a=Re(ce.position.x,ce.position.z)+4;sn.update(),ce.position.y<a&&(ce.position.y=a)}if(i-Nm>180&&(Nm=i,K1()),ah.length&&ce.position.distanceTo(ah[0].c.position)<2600&&(Wm(t),fn(1)),th<=0)return;th--;let n=ce.position.y-Re(ce.position.x,ce.position.z);ce.near=Math.max(.6,Math.min(30,n*.06)),ce.updateProjectionMatrix(),Sf.position.copy(ce.position),pa.uniforms.tm.value=se.time.value=i/1e3;let s=($n==="drive"?.5:1)*(Ns?.65:1),r=ce.position;for(let a of kn){let l=vM(a),c=Math.hypot(r.x-a.x,r.z-a.z,r.y-a.y);for(let[h,f]of a.near)h.visible=l<f*s;for(let h of a.lit)h.visible=h.visible&&je.n>.2}for(let a of rr){let l=Math.hypot(Math.max(0,Math.abs(r.x-a.x)-oo/2),Math.max(0,Math.abs(r.z-a.z)-oo/2),Math.max(0,r.y-a.y-30));if(a.group.visible=l<2400,a.wood){let c=a.wood;c.visible=l<6500*s,c.geometry.instanceCount=Math.ceil(c.userData.n*(l<1e3*s?1:l<2600*s?.6:.35)),c.castShadow=l<260}if(a.group.visible)for(let[c,h]of a.near)c.visible=l<h*s}Vm?.(r,je.d),MM();let o=performance.now();xn.render(on,ce),yf.ms=performance.now()-o,yf.frames++,IM(),Zt("#north i").style.transform=`rotate(${Math.atan2(ce.position.x-va().x,ce.position.z-va().z)}rad)`}var NM=Promise.race([hh(Fm(15,ye.tx+4,ye.ty+4),!0).then(()=>!0,()=>!1),new Promise(i=>setTimeout(i,6e3,!1))]),jc=self.claude?.hot,UM=new Promise(i=>{jc?.ready?jc.ready(t=>i(t||{})):i(jc?.data||{}),setTimeout(i,1500,{})});(async()=>{let i=async n=>{Zt("#load span").textContent=n,await new Promise(s=>setTimeout(s,20))};await i("פורש את השטח"),us=await hh(Ae.s2),Y1(),await X1(),await i("סולל רחובות"),hM(),fM(),await i("מקים מבנים"),tM(),si=vm({D:Ae,G:ye,CS:Qe,NX:Cn,NY:ri,ground:Re,hit:zn,cells:no,scene:on,camera:ce,car:Ue,places:Bi,ribbon:da,wake:fn,note:Ma,KIND:mf,hs:Ye,heightOf:sh,small:Ns,wallM:xi,Buf:_i,C:cn,parkedGeo:Xc(),trafficMat:qc(!0)}),await i("שותל עצים"),dM(),mM(),nm({Buf:_i,C:cn,ground:Re,scene:on,wallM:xi,geo:uM,U:df}),om({D:Ae,Buf:_i,C:cn,ground:Re,scene:on,wallM:xi,wood:oh,hit:zn,clear:si.clear}),rm({D:Ae,Buf:_i,C:cn,ground:Re,hs:Ye,wood:oh,tiles:rr,cellOf:eh,wallM:xi,clear:si.clear}),await i("מסדר רחובות"),bM(),im({D:Ae,Buf:_i,C:cn,ground:Re,chunks:kn,chunkOf:uh,cells:rr,cellOf:eh,wallM:xi,U:df,hs:Ye,parkedGeo:Xc(),parkedMat:qc(!1)}),Wm(0),PM(),Zt("#dest").onclick=()=>{document.body.classList.add("open"),Zt("#q").focus()},Zt("#more").onclick=n=>n.currentTarget.setAttribute("aria-expanded",document.body.classList.toggle("more")),Zt("#p-x").onclick=()=>document.body.classList.remove("open"),Zt("#stats").textContent=`${zm.toLocaleString("he")} מבנים, ${Ae.sr.length} רחובות ו־${Bi.length} מקומות`,Zt("#date").textContent=Ae.date.slice(0,10).split("-").reverse().join("."),await NM||(Ef=!0,vi="map",Zt("#esri").hidden=!0,Zt("[data-ground=sat]").textContent="צילום כללי",Zt("#nosat").hidden=!1);let t=await UM;(t.mode==="sat"||t.mode==="map")&&(vi=t.mode),xf(t.time||"day"),ya("nav","fly"),ya("ground",vi),ba(),sn.target.set(-600,100,-100),ce.position.set(3500,2600,1500),t.cam?(ce.position.fromArray(t.cam),sn.target.fromArray(t.at),fn()):Ym(1),innerWidth>=760&&document.body.classList.add("open"),ba(),jc?.snapshot?.(()=>({cam:ce.position.toArray(),at:va().toArray(),time:_a,mode:vi})),Zt("#load").remove(),requestAnimationFrame($m);let e=[um().then(()=>{Yp();for(let n of[xi,dh,...kn.flatMap(s=>[s.mat,s.rmat])])n.needsUpdate=!0;fn(4)}).catch(n=>console.warn("materials",n)),Ue.userData.load(sf).then(()=>{gf(),fn()}).catch(n=>console.warn("car",n))];Promise.allSettled(e).then(pM).catch(n=>console.warn("trees",n)),window.KSV={D:Ae,get drv(){return si},put(n,s,r){Ue.position.x=n,Ue.position.z=s,r!==void 0&&(We=r),Ve=0},get head(){return We},get spd(){return Ve},setFloors:Af,get cur(){return ds},heightOf:sh,camera:ce,ctl:sn,renderer:xn,chunks:kn,goTo:Sa,setNav:Ea,setTime:xf,tick:Km,stat:yf,car:Ue,keys:Zn,places:Bi,pick:Tf,ground:Re,hit:zn,get jobs(){return xa},get fails(){return Om}}})().catch(i=>{console.error(i),Zt("#load span").textContent="ההדמיה לא נטענה: "+i.message})});FM();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
