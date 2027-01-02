(()=>{var pn=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var Hg=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function Gg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Wg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $p(){let n=aa("canvas");return n.style.display="block",n}function pf(...n){let t="THREE."+n.shift();oo?oo("log",t,...n):console.log(t,...n)}function Jp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Me(...n){n=Jp(n);let t="THREE."+n.shift();if(oo)oo("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Se(...n){n=Jp(n);let t="THREE."+n.shift();if(oo)oo("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ii(...n){let t=n.join(" ");t in Ad||(Ad[t]=!0,Me(...n))}function jp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function So(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kn[n&255]+Kn[n>>8&255]+Kn[n>>16&255]+Kn[n>>24&255]+"-"+Kn[t&255]+Kn[t>>8&255]+"-"+Kn[t>>16&15|64]+Kn[t>>24&255]+"-"+Kn[e&63|128]+Kn[e>>8&255]+"-"+Kn[e>>16&255]+Kn[e>>24&255]+Kn[i&255]+Kn[i>>8&255]+Kn[i>>16&255]+Kn[i>>24&255]).toLowerCase()}function Ie(n,t,e){return Math.max(t,Math.min(e,n))}function mf(n,t){return(n%t+t)%t}function qg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Xg(n,t,e){return n!==t?(e-n)/(t-n):0}function ea(n,t,e){return(1-e)*n+e*t}function Yg(n,t,e,i){return ea(n,t,1-Math.exp(-e*i))}function Zg(n,t=1){return t-Math.abs(mf(n,t*2)-t)}function Kg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function $g(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Jg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function jg(n,t){return n+Math.random()*(t-n)}function Qg(n){return n*(.5-Math.random())}function t1(n){n!==void 0&&(Rd=n);let t=Rd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function e1(n){return n*ta}function n1(n){return n*ao}function i1(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function s1(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function ka(n){return Math.pow(2,Math.floor(Math.log2(n)))}function r1(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),p=r((i-t)/2),d=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*d,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*d,a*c);break;case"ZYZ":n.set(l*d,l*p,a*h,a*c);break;default:Me("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tm(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=gf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function em(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=gf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}function o1(){let n={enabled:!0,workingColorSpace:ra,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Qe&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Qe&&(s.r=io(s.r),s.g=io(s.g),s.b=io(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ra]:{primaries:t,whitePoint:i,transfer:oa,toXYZ:Pd,fromXYZ:Id,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:i,transfer:Qe,toXYZ:Pd,fromXYZ:Id,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),n}function Ts(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function io(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function hu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?oc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Me("Texture: Unable to serialize Texture."),{})}function mu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function Su(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){xr.fromArray(n,r);let a=s.x*Math.abs(xr.x)+s.y*Math.abs(xr.y)+s.z*Math.abs(xr.z),l=t.dot(xr),c=e.dot(xr),h=i.dot(xr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function S1(n,t,e,i,s,r,o,a){let l;if(t.side===Nn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Qs,a),l===null)return null;Ul.copy(a),Ul.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ul);return c<e.near||c>e.far?null:{distance:c,point:Ul.clone(),object:n}}function Fl(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Rl),n.getVertexAttribute("position",l,Cl),n.getVertexAttribute("position",c,Pl);let h=S1(n,t,e,i,Rl,Cl,Pl,qd);if(h){let f=new tt;ca.getBarycoord(qd,Rl,Cl,Pl,f),s&&(n.getVertexAttribute("uv",a,Il),n.getVertexAttribute("uv",l,Ll),n.getVertexAttribute("uv",c,Dl),h.uv=new Gt().addScaledVector(Il,f.x).addScaledVector(Ll,f.y).addScaledVector(Dl,f.z)),r&&(n.getVertexAttribute("uv1",a,Il),n.getVertexAttribute("uv1",l,Ll),n.getVertexAttribute("uv1",c,Dl),h.uv1=new Gt().addScaledVector(Il,f.x).addScaledVector(Ll,f.y).addScaledVector(Dl,f.z)),o&&(n.getVertexAttribute("normal",a,Gd),n.getVertexAttribute("normal",l,Vd),n.getVertexAttribute("normal",c,Wd),h.normal=new tt().addScaledVector(Gd,f.x).addScaledVector(Vd,f.y).addScaledVector(Wd,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new tt,materialIndex:0};ca.getNormal(Rl,Cl,Pl,u.normal),h.face=u,h.barycoord=f}return h}function kl(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(hc.fromBufferAttribute(a,s),uc.fromBufferAttribute(a,r),e.distanceSqToSegment(hc,uc,Cu,$d)>i)return;Cu.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Cu);if(!(c<t.near||c>t.far))return{distance:c,point:$d.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}function tp(n,t,e,i,s,r,o){let a=Ou.distanceSqToPoint(n);if(a<e){let l=new tt;Ou.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}function xf(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}function ip(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function T1(n,t){let e=1-n;return e*e*t}function A1(n,t){return 2*(1-n)*n*t}function R1(n,t){return n*n*t}function na(n,t,e,i){return T1(n,t)+A1(n,e)+R1(n,i)}function C1(n,t){let e=1-n;return e*e*e*t}function P1(n,t){let e=1-n;return 3*e*e*n*t}function I1(n,t){return 3*(1-n)*n*n*t}function L1(n,t){return n*n*n*t}function ia(n,t,e,i,s){return C1(n,t)+P1(n,e)+I1(n,i)+L1(n,s)}function D1(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=im(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=O1(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,f=l;for(let u=e;u<s;u+=e){let p=n[u],d=n[u+1];p<a&&(a=p),d<l&&(l=d),p>h&&(h=p),d>f&&(f=d)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return ga(r,o,e,a,l,c,0),o}function im(n,t,e,i,s){let r;if(s===K1(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=rp(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=rp(o/i|0,n[o],n[o+1],r);return r&&mo(r,r.next)&&(va(r),r=r.next),r}function br(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(mo(e,e.next)||mn(e.prev,e,e.next)===0)){if(va(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ga(n,t,e,i,s,r,o){if(!n)return;!o&&r&&V1(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?U1(n,i,s,r):N1(n)){t.push(l.i,n.i,c.i),va(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=F1(br(n),t),ga(n,t,e,i,s,r,2)):o===2&&z1(n,t,e,i,s,r):ga(br(n),t,e,i,s,r,1);break}}}function N1(n){let t=n.prev,e=n,i=n.next;if(mn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),p=Math.max(a,l,c),d=i.next;for(;d!==t;){if(d.x>=h&&d.x<=u&&d.y>=f&&d.y<=p&&Qo(s,a,r,l,o,c,d.x,d.y)&&mn(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function U1(n,t,e,i){let s=n.prev,r=n,o=n.next;if(mn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,p=Math.min(a,l,c),d=Math.min(h,f,u),_=Math.max(a,l,c),g=Math.max(h,f,u),m=Bu(p,d,t,e,i),E=Bu(_,g,t,e,i),R=n.prevZ,v=n.nextZ;for(;R&&R.z>=m&&v&&v.z<=E;){if(R.x>=p&&R.x<=_&&R.y>=d&&R.y<=g&&R!==s&&R!==o&&Qo(a,h,l,f,c,u,R.x,R.y)&&mn(R.prev,R,R.next)>=0||(R=R.prevZ,v.x>=p&&v.x<=_&&v.y>=d&&v.y<=g&&v!==s&&v!==o&&Qo(a,h,l,f,c,u,v.x,v.y)&&mn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;R&&R.z>=m;){if(R.x>=p&&R.x<=_&&R.y>=d&&R.y<=g&&R!==s&&R!==o&&Qo(a,h,l,f,c,u,R.x,R.y)&&mn(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;v&&v.z<=E;){if(v.x>=p&&v.x<=_&&v.y>=d&&v.y<=g&&v!==s&&v!==o&&Qo(a,h,l,f,c,u,v.x,v.y)&&mn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function F1(n,t){let e=n;do{let i=e.prev,s=e.next.next;!mo(i,s)&&rm(i,e,e.next,s)&&xa(i,s)&&xa(s,i)&&(t.push(i.i,e.i,s.i),va(e),va(e.next),e=n=s),e=e.next}while(e!==n);return br(e)}function z1(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&X1(o,a)){let l=om(o,a);o=br(o,o.next),l=br(l,l.next),ga(o,t,e,i,s,r,0),ga(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function O1(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=im(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(q1(c))}s.sort(B1);for(let r=0;r<s.length;r++)e=k1(s[r],e);return e}function B1(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function k1(n,t){let e=H1(n,t);if(!e)return t;let i=om(e,n);return br(i,i.next),br(e,e.next)}function H1(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(mo(n,e))return e;do{if(mo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&sm(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);xa(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&G1(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function G1(n,t){return mn(n.prev,n,t.prev)<0&&mn(t.next,n,n.next)<0}function V1(n,t,e,i){let s=n;do s.z===0&&(s.z=Bu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,W1(s)}function W1(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Bu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function q1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function sm(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Qo(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&sm(n,t,e,i,s,r,o,a)}function X1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Y1(n,t)&&(xa(n,t)&&xa(t,n)&&Z1(n,t)&&(mn(n.prev,n,t.prev)||mn(n,t.prev,t))||mo(n,t)&&mn(n.prev,n,n.next)>0&&mn(t.prev,t,t.next)>0)}function mn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function mo(n,t){return n.x===t.x&&n.y===t.y}function rm(n,t,e,i){let s=Wl(mn(n,t,e)),r=Wl(mn(n,t,i)),o=Wl(mn(e,i,n)),a=Wl(mn(e,i,t));return!!(s!==r&&o!==a||s===0&&Vl(n,e,t)||r===0&&Vl(n,i,t)||o===0&&Vl(e,n,i)||a===0&&Vl(e,t,i))}function Vl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Wl(n){return n>0?1:n<0?-1:0}function Y1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&rm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function xa(n,t){return mn(n.prev,n,n.next)<0?mn(n,t,n.next)>=0&&mn(n,n.prev,t)>=0:mn(n,t,n.prev)<0||mn(n,n.next,t)<0}function Z1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function om(n,t){let e=ku(n.i,n.x,n.y),i=ku(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function rp(n,t,e,i){let s=ku(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function va(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ku(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function K1(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}function op(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ap(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}function Lr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(lp(s))s.isRenderTargetTexture?(Me("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(lp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ti(n){let t={};for(let e=0;e<n.length;e++){let i=Lr(n[e]);for(let s in i)t[s]=i[s]}return t}function lp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function $1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function vf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:He.workingColorSpace}function to(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ql(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function lm(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Q1(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function tx(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=lm(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Q1(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function cp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function hp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}function gp(n,t){return n.distance-t.distance}function Wu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Wu(r[o],t,e,!0)}}function Mf(n,t,e,i){let s=cx(i);switch(e){case cf:return n*t;case kc:return n*t/s.components*s.byteLength;case Hc:return n*t/s.components*s.byteLength;case er:return n*t*2/s.components*s.byteLength;case Gc:return n*t*2/s.components*s.byteLength;case Ir:return n*t*3/s.components*s.byteLength;case wi:return n*t*4/s.components*s.byteLength;case Vc:return n*t*4/s.components*s.byteLength;case La:case Da:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Na:case Ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qc:case Yc:return Math.max(n,16)*Math.max(t,8)/4;case Wc:case Xc:return Math.max(n,8)*Math.max(t,8)/2;case Zc:case Kc:case Jc:case jc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $c:case Fa:case Qc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case th:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case eh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case nh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ih:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case sh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case rh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case oh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ah:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case lh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ch:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case hh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case uh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case fh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case dh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ph:case mh:case gh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case xh:case vh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case za:case _h:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cx(n){switch(n){case Qn:case of:return{byteLength:1,components:1};case Mo:case af:case Ei:return{byteLength:2,components:1};case Oc:case Bc:return{byteLength:2,components:4};case Ki:case zc:case ci:return{byteLength:4,components:1};case lf:case Pr:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var Ui,Zi,xp,Xu,vp,Ar,_p,_o,Qs,Nn,Oe,Rr,yo,Ps,Yu,Zu,yp,Cr,Mp,bp,Sp,Ep,wp,Tp,Ap,Rp,Ku,$u,Cp,Pp,Ip,Lp,Dp,Np,Up,Fp,zp,Jl,jl,Ql,so,tc,ec,nc,ic,Ra,Op,Bp,Bn,Ju,ju,Qu,Ca,tf,ef,nf,sf,Is,tr,Pa,Ia,As,os,sc,gn,Fc,rf,Pn,kp,jn,Qn,of,af,Mo,zc,Ki,ci,Ei,Oc,Bc,Ls,lf,Pr,cf,Ir,wi,as,Fi,kc,Hc,er,Gc,Vc,La,Da,Na,Ua,Wc,qc,Xc,Yc,Zc,Kc,$c,Jc,jc,Fa,Qc,th,eh,nh,ih,sh,rh,oh,ah,lh,ch,hh,uh,fh,dh,ph,mh,gh,xh,vh,za,_h,sa,rc,Kl,Nu,Uu,Fu,zu,Hp,bo,Gp,zi,je,ra,oa,Qe,$l,Oa,Ba,Vp,Wp,qp,Xp,hf,Yp,Zp,uf,ff,Kp,df,Pi,ro,Vg,Ad,oo,Qp,qi,Kn,Rd,ta,ao,yh,Gt,ze,tt,lu,Cd,Ce,cu,Pd,Id,He,Vr,oc,a1,lo,l1,uu,In,Fe,ac,qn,yr,lc,pe,Wr,Hi,c1,h1,Ws,xl,vi,Ld,Dd,yi,co,u1,Nd,qr,Ms,vl,Xo,f1,d1,Ud,Fd,zd,Od,p1,Xr,fu,du,pu,Ln,hn,m1,ho,nm,Gi,mr,re,$n,la,ls,Vi,bs,gu,Ss,Yr,Zr,Bd,xu,vu,_u,yu,Mu,bu,ca,cs,Es,Wi,_l,Kr,$r,Jr,qs,Xs,gr,Yo,yl,Ml,xr,g1,Tn,bl,x1,Ge,uo,fo,ne,v1,Zo,Eu,Li,_1,Ci,wu,jr,_i,Ko,ss,Sl,El,ye,Tu,y1,M1,Vn,b1,Di,ws,Au,wl,Tl,Rs,on,kd,vr,Al,Hd,Rl,Cl,Pl,Gd,Vd,Wd,Il,Ll,Dl,Ru,Nl,qd,Ul,ae,hs,An,Qr,Xd,zl,Yd,E1,$o,Jo,un,_r,w1,Ol,Zs,Zd,cc,Ks,hc,uc,Kd,jo,Bl,Cu,$d,Mr,Jd,jd,ha,fc,Qd,Ou,Hl,Gl,Cs,ua,Jn,Xi,fa,da,us,Mi,Ni,dc,bi,pa,pc,ep,np,Pu,Iu,Lu,mc,gc,xc,vc,po,_c,yc,Mc,sp,ma,Hu,fs,_a,Dn,Yi,am,J1,j1,Sn,bc,go,ya,Ma,Ke,Sr,Sc,$s,Ec,wc,Tc,Ac,Si,Js,Rc,Cc,Pc,ba,js,Ic,Lc,cm,Dc,Sa,Ea,Du,up,fp,Nc,Xl,Yl,rs,wa,Ys,dp,pp,Wn,Er,Gu,Ta,wr,eo,no,xo,Uc,_f,ex,yf,nx,ix,sx,rx,ox,ax,lx,Zl,Vu,cn,U2,mp,Tr,vo,qu,Aa,bf=pn(()=>{Ui={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Zi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},xp=0,Xu=1,vp=2,Ar=1,_p=2,_o=3,Qs=0,Nn=1,Oe=2,Rr=0,yo=1,Ps=2,Yu=3,Zu=4,yp=5,Cr=100,Mp=101,bp=102,Sp=103,Ep=104,wp=200,Tp=201,Ap=202,Rp=203,Ku=204,$u=205,Cp=206,Pp=207,Ip=208,Lp=209,Dp=210,Np=211,Up=212,Fp=213,zp=214,Jl=0,jl=1,Ql=2,so=3,tc=4,ec=5,nc=6,ic=7,Ra=0,Op=1,Bp=2,Bn=0,Ju=1,ju=2,Qu=3,Ca=4,tf=5,ef=6,nf=7,sf=300,Is=301,tr=302,Pa=303,Ia=304,As=1e3,os=1001,sc=1002,gn=1003,Fc=1004,rf=1005,Pn=1006,kp=1007,jn=1008,Qn=1009,of=1010,af=1011,Mo=1012,zc=1013,Ki=1014,ci=1015,Ei=1016,Oc=1017,Bc=1018,Ls=1020,lf=35902,Pr=35899,cf=1021,Ir=1022,wi=1023,as=1026,Fi=1027,kc=1028,Hc=1029,er=1030,Gc=1031,Vc=1033,La=33776,Da=33777,Na=33778,Ua=33779,Wc=35840,qc=35841,Xc=35842,Yc=35843,Zc=36196,Kc=37492,$c=37496,Jc=37488,jc=37489,Fa=37490,Qc=37491,th=37808,eh=37809,nh=37810,ih=37811,sh=37812,rh=37813,oh=37814,ah=37815,lh=37816,ch=37817,hh=37818,uh=37819,fh=37820,dh=37821,ph=36492,mh=36494,gh=36495,xh=36283,vh=36284,za=36285,_h=36286,sa=2300,rc=2301,Kl=2302,Nu=2303,Uu=2400,Fu=2401,zu=2402,Hp=3200,bo=0,Gp=1,zi="",je="srgb",ra="srgb-linear",oa="linear",Qe="srgb",$l=7680,Oa=7682,Ba=514,Vp=519,Wp=512,qp=513,Xp=514,hf=515,Yp=516,Zp=517,uf=518,ff=519,Kp=35044,df="300 es",Pi=2e3,ro=2001;Vg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Vg.Float16Array=Float16Array);Ad={},oo=null;Qp={[Jl]:Jl,[Ql]:nc,[tc]:tc,[so]:ec,[jl]:jl,[nc]:Ql,[ic]:ic,[ec]:so},qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rd=1234567,ta=Math.PI/180,ao=180/Math.PI;yh={DEG2RAD:ta,RAD2DEG:ao,generateUUID:So,clamp:Ie,euclideanModulo:mf,mapLinear:qg,inverseLerp:Xg,lerp:ea,damp:Yg,pingpong:Zg,smoothstep:Kg,smootherstep:$g,randInt:Jg,randFloat:jg,randFloatSpread:Qg,seededRandom:t1,degToRad:e1,radToDeg:n1,isPowerOfTwo:i1,ceilPowerOfTwo:s1,floorPowerOfTwo:ka,setQuaternionFromProperEuler:r1,normalize:em,denormalize:tm},Gt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],p=r[o+1],d=r[o+2],_=r[o+3];if(f!==_||l!==u||c!==p||h!==d){let g=l*u+c*p+h*d+f*_;g<0&&(u=-u,p=-p,d=-d,_=-_,g=-g);let m=1-a;if(g<.9995){let E=Math.acos(g),R=Math.sin(E);m=Math.sin(m*E)/R,a=Math.sin(a*E)/R,l=l*m+u*a,c=c*m+p*a,h=h*m+d*a,f=f*m+_*a}else{l=l*m+u*a,c=c*m+p*a,h=h*m+d*a,f=f*m+_*a;let E=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=E,c*=E,h*=E,f*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],p=r[o+2],d=r[o+3];return t[e]=a*d+h*f+l*p-c*u,t[e+1]=l*d+h*u+c*f-a*p,t[e+2]=c*d+h*p+a*u-l*f,t[e+3]=h*d-a*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),p=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f-u*p*d;break;case"YXZ":this._x=u*h*f+c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f+u*p*d;break;case"ZXY":this._x=u*h*f-c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f-u*p*d;break;case"ZYX":this._x=u*h*f-c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f+u*p*d;break;case"YZX":this._x=u*h*f+c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f-u*p*d;break;case"XZY":this._x=u*h*f-c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f+u*p*d;break;default:Me("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},tt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return lu.copy(this).projectOnVector(t),this.sub(lu)}reflect(t){return this.sub(lu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lu=new tt,Cd=new ze,Ce=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],p=i[5],d=i[8],_=s[0],g=s[3],m=s[6],E=s[1],R=s[4],v=s[7],T=s[2],M=s[5],x=s[8];return r[0]=o*_+a*E+l*T,r[3]=o*g+a*R+l*M,r[6]=o*m+a*v+l*x,r[1]=c*_+h*E+f*T,r[4]=c*g+h*R+f*M,r[7]=c*m+h*v+f*x,r[2]=u*_+p*E+d*T,r[5]=u*g+p*R+d*M,r[8]=u*m+p*v+d*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,p=c*r-o*l,d=e*f+i*u+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return t[0]=f*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cu.makeScale(t,e)),this}rotate(t){return Ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cu.makeRotation(-t)),this}translate(t,e){return Ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},cu=new Ce,Pd=new Ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Id=new Ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);He=o1();oc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Vr===void 0&&(Vr=aa("canvas")),Vr.width=t.width,Vr.height=t.height;let s=Vr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Vr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=aa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ts(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ts(e[i]/255)*255):e[i]=Ts(e[i]);return{data:e,width:t.width,height:t.height}}else return Me("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},a1=0,lo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=So(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(hu(s[o].image)):r.push(hu(s[o]))}else r=hu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};l1=0,uu=new tt,In=class n extends qi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=os,s=os,r=Pn,o=jn,a=wi,l=Qn,c=n.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=So(),this.name="",this.source=new lo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uu).x}get height(){return this.source.getSize(uu).y}get depth(){return this.source.getSize(uu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Me(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Me(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case As:t.x=t.x-Math.floor(t.x);break;case os:t.x=t.x<0?0:1;break;case sc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case As:t.y=t.y-Math.floor(t.y);break;case os:t.y=t.y<0?0:1;break;case sc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=sf;In.DEFAULT_ANISOTROPY=1;Fe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ie(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],d=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(d+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,v=(p+1)/2,T=(m+1)/2,M=(h+u)/4,x=(f+_)/4,b=(d+g)/4;return R>v&&R>T?R<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(R),s=M/i,r=x/i):v>T?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=M/s,r=b/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=x/r,s=b/r),this.set(i,s,r,e),this}let E=Math.sqrt((g-d)*(g-d)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(g-d)/E,this.y=(f-_)/E,this.z=(u-h)/E,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this.w=Ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this.w=Ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ac=class extends qi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new In({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new lo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends ac{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},yr=class extends In{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},lc=class extends In{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},pe=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,f,u,p,d,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,u,p,d,_,g)}set(t,e,i,s,r,o,a,l,c,h,f,u,p,d,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=p,m[7]=d,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Wr.setFromMatrixColumn(t,0).length(),r=1/Wr.setFromMatrixColumn(t,1).length(),o=1/Wr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*f,d=a*h,_=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+d*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=d+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,d=c*h,_=c*f;e[0]=u+_*a,e[4]=d*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-d,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,d=c*h,_=c*f;e[0]=u-_*a,e[4]=-o*f,e[8]=d+p*a,e[1]=p+d*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*f,d=a*h,_=a*f;e[0]=l*h,e[4]=d*c-p,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=p*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,d=a*l,_=a*c;e[0]=l*h,e[4]=_-u*f,e[8]=d*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+d,e[10]=u-_*f}else if(t.order==="XZY"){let u=o*l,p=o*c,d=a*l,_=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=o*h,e[9]=p*f-d,e[2]=d*f-p,e[6]=a*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(c1,t,h1)}lookAt(t,e,i){let s=this.elements;return vi.subVectors(t,e),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),Ws.crossVectors(i,vi),Ws.lengthSq()===0&&(Math.abs(i.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),Ws.crossVectors(i,vi)),Ws.normalize(),xl.crossVectors(vi,Ws),s[0]=Ws.x,s[4]=xl.x,s[8]=vi.x,s[1]=Ws.y,s[5]=xl.y,s[9]=vi.y,s[2]=Ws.z,s[6]=xl.z,s[10]=vi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],p=i[13],d=i[2],_=i[6],g=i[10],m=i[14],E=i[3],R=i[7],v=i[11],T=i[15],M=s[0],x=s[4],b=s[8],O=s[12],C=s[1],F=s[5],W=s[9],w=s[13],P=s[2],y=s[6],S=s[10],L=s[14],V=s[3],G=s[7],B=s[11],D=s[15];return r[0]=o*M+a*C+l*P+c*V,r[4]=o*x+a*F+l*y+c*G,r[8]=o*b+a*W+l*S+c*B,r[12]=o*O+a*w+l*L+c*D,r[1]=h*M+f*C+u*P+p*V,r[5]=h*x+f*F+u*y+p*G,r[9]=h*b+f*W+u*S+p*B,r[13]=h*O+f*w+u*L+p*D,r[2]=d*M+_*C+g*P+m*V,r[6]=d*x+_*F+g*y+m*G,r[10]=d*b+_*W+g*S+m*B,r[14]=d*O+_*w+g*L+m*D,r[3]=E*M+R*C+v*P+T*V,r[7]=E*x+R*F+v*y+T*G,r[11]=E*b+R*W+v*S+T*B,r[15]=E*O+R*w+v*L+T*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],d=t[3],_=t[7],g=t[11],m=t[15],E=l*p-c*u,R=a*p-c*f,v=a*u-l*f,T=o*p-c*h,M=o*u-l*h,x=o*f-a*h;return e*(_*E-g*R+m*v)-i*(d*E-g*T+m*M)+s*(d*R-_*T+m*x)-r*(d*v-_*M+g*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],d=t[12],_=t[13],g=t[14],m=t[15],E=e*a-i*o,R=e*l-s*o,v=e*c-r*o,T=i*l-s*a,M=i*c-r*a,x=s*c-r*l,b=h*_-f*d,O=h*g-u*d,C=h*m-p*d,F=f*g-u*_,W=f*m-p*_,w=u*m-p*g,P=E*w-R*W+v*F+T*C-M*O+x*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/P;return t[0]=(a*w-l*W+c*F)*y,t[1]=(s*W-i*w-r*F)*y,t[2]=(_*x-g*M+m*T)*y,t[3]=(u*M-f*x-p*T)*y,t[4]=(l*C-o*w-c*O)*y,t[5]=(e*w-s*C+r*O)*y,t[6]=(g*v-d*x-m*R)*y,t[7]=(h*x-u*v+p*R)*y,t[8]=(o*W-a*C+c*b)*y,t[9]=(i*C-e*W-r*b)*y,t[10]=(d*M-_*v+m*E)*y,t[11]=(f*v-h*M-p*E)*y,t[12]=(a*O-o*F-l*b)*y,t[13]=(e*F-i*O+s*b)*y,t[14]=(_*R-d*T-g*E)*y,t[15]=(h*T-f*R+u*E)*y,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,p=r*h,d=r*f,_=o*h,g=o*f,m=a*f,E=l*c,R=l*h,v=l*f,T=i.x,M=i.y,x=i.z;return s[0]=(1-(_+m))*T,s[1]=(p+v)*T,s[2]=(d-R)*T,s[3]=0,s[4]=(p-v)*M,s[5]=(1-(u+m))*M,s[6]=(g+E)*M,s[7]=0,s[8]=(d+R)*x,s[9]=(g-E)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Wr.set(s[0],s[1],s[2]).length(),a=Wr.set(s[4],s[5],s[6]).length(),l=Wr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Hi.copy(this);let c=1/o,h=1/a,f=1/l;return Hi.elements[0]*=c,Hi.elements[1]*=c,Hi.elements[2]*=c,Hi.elements[4]*=h,Hi.elements[5]*=h,Hi.elements[6]*=h,Hi.elements[8]*=f,Hi.elements[9]*=f,Hi.elements[10]*=f,e.setFromRotationMatrix(Hi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Pi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),p=(i+s)/(i-s),d,_;if(l)d=r/(o-r),_=o*r/(o-r);else if(a===Pi)d=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ro)d=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Pi,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),p=-(i+s)/(i-s),d,_;if(l)d=1/(o-r),_=o/(o-r);else if(a===Pi)d=-2/(o-r),_=-(o+r)/(o-r);else if(a===ro)d=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Wr=new tt,Hi=new pe,c1=new tt(0,0,0),h1=new tt(1,1,1),Ws=new tt,xl=new tt,vi=new tt,Ld=new pe,Dd=new ze,yi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ie(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Me("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ld.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ld,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dd.setFromEuler(this),this.setFromQuaternion(Dd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";co=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},u1=0,Nd=new tt,qr=new ze,Ms=new pe,vl=new tt,Xo=new tt,f1=new tt,d1=new ze,Ud=new tt(1,0,0),Fd=new tt(0,1,0),zd=new tt(0,0,1),Od={type:"added"},p1={type:"removed"},Xr={type:"childadded",child:null},fu={type:"childremoved",child:null},du=!0,pu=!0,Ln=class n extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:u1++}),this.uuid=So(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new tt,e=new yi,i=new ze,s=new tt(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new Ce}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=du,this.matrixWorldAutoUpdate=pu,this.matrixWorldNeedsUpdate=!1,this.layers=new co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qr.setFromAxisAngle(t,e),this.quaternion.multiply(qr),this}rotateOnWorldAxis(t,e){return qr.setFromAxisAngle(t,e),this.quaternion.premultiply(qr),this}rotateX(t){return this.rotateOnAxis(Ud,t)}rotateY(t){return this.rotateOnAxis(Fd,t)}rotateZ(t){return this.rotateOnAxis(zd,t)}translateOnAxis(t,e){return Nd.copy(t).applyQuaternion(this.quaternion),this.position.add(Nd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ud,t)}translateY(t){return this.translateOnAxis(Fd,t)}translateZ(t){return this.translateOnAxis(zd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ms.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?vl.copy(t):vl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ms.lookAt(Xo,vl,this.up):Ms.lookAt(vl,Xo,this.up),this.quaternion.setFromRotationMatrix(Ms),s&&(Ms.extractRotation(s.matrixWorld),qr.setFromRotationMatrix(Ms),this.quaternion.premultiply(qr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Od),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null):Se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(p1),fu.child=t,this.dispatchEvent(fu),fu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ms.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ms.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ms),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Od),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,t,f1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,d1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),d=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),d.length>0&&(i.nodes=d)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),du}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),du=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),pu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),pu=t}};Ln.DEFAULT_UP=new tt(0,1,0);hn=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},m1={type:"move"},ho=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,d=.005;c.inputState.pinching&&u>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(m1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new hn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},nm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},mr={h:0,s:0,l:0};re=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,He.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=He.workingColorSpace){return this.r=t,this.g=e,this.b=i,He.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=He.workingColorSpace){if(t=mf(t,1),e=Ie(e,0,1),i=Ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=mu(o,r,t+1/3),this.g=mu(o,r,t),this.b=mu(o,r,t-1/3)}return He.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function i(r){r!==void 0&&parseFloat(r)<1&&Me("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Me("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Me("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let i=nm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Me("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}copyLinearToSRGB(t){return this.r=io(t.r),this.g=io(t.g),this.b=io(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return He.workingToColorSpace($n.copy(this),t),Math.round(Ie($n.r*255,0,255))*65536+Math.round(Ie($n.g*255,0,255))*256+Math.round(Ie($n.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=He.workingColorSpace){He.workingToColorSpace($n.copy(this),e);let i=$n.r,s=$n.g,r=$n.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=He.workingColorSpace){return He.workingToColorSpace($n.copy(this),e),t.r=$n.r,t.g=$n.g,t.b=$n.b,t}getStyle(t=je){He.workingToColorSpace($n.copy(this),t);let e=$n.r,i=$n.g,s=$n.b;return t!==je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(mr),Gi.s===0&&(Gi.h=mr.h),mr.s===0&&(mr.h=Gi.h);let i=ea(Gi.h,mr.h,e),s=ea(Gi.s,mr.s,e),r=ea(Gi.l,mr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$n=new re;re.NAMES=nm;la=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new re(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ls=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vi=new tt,bs=new tt,gu=new tt,Ss=new tt,Yr=new tt,Zr=new tt,Bd=new tt,xu=new tt,vu=new tt,_u=new tt,yu=new Fe,Mu=new Fe,bu=new Fe,ca=class n{constructor(t=new tt,e=new tt,i=new tt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Vi.subVectors(t,e),s.cross(Vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Vi.subVectors(s,e),bs.subVectors(i,e),gu.subVectors(t,e);let o=Vi.dot(Vi),a=Vi.dot(bs),l=Vi.dot(gu),c=bs.dot(bs),h=bs.dot(gu),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-a*h)*u,d=(o*h-a*l)*u;return r.set(1-p-d,d,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ss)===null?!1:Ss.x>=0&&Ss.y>=0&&Ss.x+Ss.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ss.x),l.addScaledVector(o,Ss.y),l.addScaledVector(a,Ss.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return yu.setScalar(0),Mu.setScalar(0),bu.setScalar(0),yu.fromBufferAttribute(t,e),Mu.fromBufferAttribute(t,i),bu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(yu,r.x),o.addScaledVector(Mu,r.y),o.addScaledVector(bu,r.z),o}static isFrontFacing(t,e,i,s){return Vi.subVectors(i,e),bs.subVectors(t,e),Vi.cross(bs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vi.subVectors(this.c,this.b),bs.subVectors(this.a,this.b),Vi.cross(bs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Yr.subVectors(s,i),Zr.subVectors(r,i),xu.subVectors(t,i);let l=Yr.dot(xu),c=Zr.dot(xu);if(l<=0&&c<=0)return e.copy(i);vu.subVectors(t,s);let h=Yr.dot(vu),f=Zr.dot(vu);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Yr,o);_u.subVectors(t,r);let p=Yr.dot(_u),d=Zr.dot(_u);if(d>=0&&p<=d)return e.copy(r);let _=p*c-l*d;if(_<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(i).addScaledVector(Zr,a);let g=h*d-p*f;if(g<=0&&f-h>=0&&p-d>=0)return Bd.subVectors(r,s),a=(f-h)/(f-h+(p-d)),e.copy(s).addScaledVector(Bd,a);let m=1/(g+_+u);return o=_*m,a=u*m,e.copy(i).addScaledVector(Yr,o).addScaledVector(Zr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cs=class{constructor(t=new tt(1/0,1/0,1/0),e=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Wi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Wi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Wi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wi):Wi.fromBufferAttribute(r,o),Wi.applyMatrix4(t.matrixWorld),this.expandByPoint(Wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_l.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_l.copy(i.boundingBox)),_l.applyMatrix4(t.matrixWorld),this.union(_l)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Wi),Wi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Yo),yl.subVectors(this.max,Yo),Kr.subVectors(t.a,Yo),$r.subVectors(t.b,Yo),Jr.subVectors(t.c,Yo),!Su(g1,Kr,$r,Jr,yl)))return!1;qs.subVectors($r,Kr),Xs.subVectors(Jr,$r),gr.subVectors(Kr,Jr);let e=[0,-qs.z,qs.y,0,-Xs.z,Xs.y,0,-gr.z,gr.y,qs.z,0,-qs.x,Xs.z,0,-Xs.x,gr.z,0,-gr.x,-qs.y,qs.x,0,-Xs.y,Xs.x,0,-gr.y,gr.x,0];return Su(e,Kr,$r,Jr,yl)?(Ml.crossVectors(qs,Xs),e=[Ml.x,Ml.y,Ml.z],Su(e,Kr,$r,Jr,yl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Es=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],Wi=new tt,_l=new cs,Kr=new tt,$r=new tt,Jr=new tt,qs=new tt,Xs=new tt,gr=new tt,Yo=new tt,yl=new tt,Ml=new tt,xr=new tt,g1=[1,0,0,0,1,0,0,0,1];Tn=new tt,bl=new Gt,x1=0,Ge=class extends qi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:x1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Kp,this.updateRanges=[],this.gpuType=ci,this.version=0,this._normalizationScale=t!==void 0?gf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)bl.fromBufferAttribute(this,e),bl.applyMatrix3(t),this.setXY(e,bl.x,bl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix3(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):em(t,this.array)}},uo=class extends Ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}},fo=class extends Ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}},ne=class extends Ge{constructor(t,e,i){super(new Float32Array(t),e,i)}},v1=new cs,Zo=new tt,Eu=new tt,Li=class{constructor(t=new tt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):v1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zo.subVectors(t,this.center);let e=Zo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Zo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Eu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zo.copy(t.center).add(Eu)),this.expandByPoint(Zo.copy(t.center).sub(Eu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_1=0,Ci=new pe,wu=new Ln,jr=new tt,_i=new cs,Ko=new cs,ss=new tt,Sl=new tt,El=new tt,ye=class n extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=So(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gg(t)?fo:uo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ce().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ci.makeRotationFromQuaternion(t),this.applyMatrix4(Ci),this}rotateX(t){return Ci.makeRotationX(t),this.applyMatrix4(Ci),this}rotateY(t){return Ci.makeRotationY(t),this.applyMatrix4(Ci),this}rotateZ(t){return Ci.makeRotationZ(t),this.applyMatrix4(Ci),this}translate(t,e,i){return Ci.makeTranslation(t,e,i),this.applyMatrix4(Ci),this}scale(t,e,i){return Ci.makeScale(t,e,i),this.applyMatrix4(Ci),this}lookAt(t){return wu.lookAt(t),wu.updateMatrix(),this.applyMatrix4(wu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Me("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];_i.setFromBufferAttribute(r),this.morphTargetsRelative?(Sl.addVectors(this.boundingBox.min,_i.min),El.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(Sl),this.boundingBox.expandByPoint(El)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(t){let i=this.boundingSphere.center;if(_i.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ko.setFromBufferAttribute(a),this.morphTargetsRelative?(Sl.addVectors(_i.min,Ko.min),El.addVectors(_i.max,Ko.max),_i.expandByPoint(Sl),_i.expandByPoint(El)):(_i.expandByPoint(Ko.min),_i.expandByPoint(Ko.max))}_i.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)ss.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ss));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ss.fromBufferAttribute(a,c),l&&(jr.fromBufferAttribute(t,c),ss.add(jr)),s=Math.max(s,i.distanceToSquared(ss))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ge(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let O=0;O<i.count;O++)a[O]=new tt,l[O]=new tt;let h=new tt,f=new tt,u=new tt,p=new Gt,d=new Gt,_=new Gt,g=new tt,m=new tt;function E(O,C,F){c[O]=c[C]=c[F]=1,h.fromBufferAttribute(i,O),f.fromBufferAttribute(i,C),u.fromBufferAttribute(i,F),p.fromBufferAttribute(r,O),d.fromBufferAttribute(r,C),_.fromBufferAttribute(r,F),f.sub(h),u.sub(h),d.sub(p),_.sub(p);let W=1/(d.x*_.y-_.x*d.y);isFinite(W)&&(g.copy(f).multiplyScalar(_.y).addScaledVector(u,-d.y).multiplyScalar(W),m.copy(u).multiplyScalar(d.x).addScaledVector(f,-_.x).multiplyScalar(W),a[O].add(g),a[C].add(g),a[F].add(g),l[O].add(m),l[C].add(m),l[F].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let O=0,C=R.length;O<C;++O){let F=R[O],W=F.start,w=F.count;for(let P=W,y=Math.min(t.count,W+w);P<y;P+=3)E(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let v=new tt,T=new tt,M=new tt,x=new tt;function b(O){M.fromBufferAttribute(s,O),x.copy(M);let C=a[O];v.copy(C),v.sub(M.multiplyScalar(M.dot(C))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),T.crossVectors(x,C);let W=T.dot(l[O])<0?-1:1;o.setXYZW(O,v.x,v.y,v.z,W)}for(let O=0,C=i.count;O<C;++O)c[O]&&b(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new tt,r=new tt,o=new tt,a=new tt,l=new tt,c=new tt,h=new tt,f=new tt;if(t)for(let u=0,p=t.count;u<p;u+=3){let d=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,d),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(d,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ss.fromBufferAttribute(t,e),ss.normalize(),t.setXYZ(e,ss.x,ss.y,ss.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),p=0,d=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let m=0;m<h;m++)u[d++]=c[p++]}return new Ge(u,h,f)}if(this.index===null)return Me("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tu=new tt,y1=new tt,M1=new Ce,Vn=class{constructor(t=new tt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Tu.subVectors(i,e).cross(y1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Tu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||M1.getNormalMatrix(t),s=this.coplanarPoint(Tu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},b1=0,Di=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:b1++}),this.uuid=So(),this.name="",this.type="Material",this.blending=yo,this.side=Qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ku,this.blendDst=$u,this.blendEquation=Cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=so,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$l,this.stencilZFail=$l,this.stencilZPass=$l,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Me(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Me(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Vn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Gt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ws=new tt,Au=new tt,wl=new tt,Tl=new tt,Rs=class{constructor(t=new tt,e=new tt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ws)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ws.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ws.copy(this.origin).addScaledVector(this.direction,e),ws.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Au.copy(t).add(e).multiplyScalar(.5),wl.copy(e).sub(t).normalize(),Tl.copy(this.origin).sub(Au);let r=t.distanceTo(e)*.5,o=-this.direction.dot(wl),a=Tl.dot(this.direction),l=-Tl.dot(wl),c=Tl.lengthSq(),h=Math.abs(1-o*o),f,u,p,d;if(h>0)if(f=o*l-a,u=o*a-l,d=r*h,f>=0)if(u>=-d)if(u<=d){let _=1/h;f*=_,u*=_,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-d?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=d?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Au).addScaledVector(wl,u),p}intersectSphere(t,e){if(t.radius<0)return null;ws.subVectors(t.center,this.origin);let i=ws.dot(this.direction),s=ws.dot(ws)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ws)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,p=t.z-o.z,d=e.x-o.x,_=e.y-o.y,g=e.z-o.z,m=i.x-o.x,E=i.y-o.y,R=i.z-o.z,v=Math.abs(l),T=Math.abs(c),M=Math.abs(h),x,b,O,C,F,W,w,P,y,S,L,V;if(v>=T&&v>=M?(O=l,W=f,y=d,V=m,l>=0?(x=c,b=h,C=u,F=p,w=_,P=g,S=E,L=R):(x=h,b=c,C=p,F=u,w=g,P=_,S=R,L=E)):T>=M?(O=c,W=u,y=_,V=E,c>=0?(x=h,b=l,C=p,F=f,w=g,P=d,S=R,L=m):(x=l,b=h,C=f,F=p,w=d,P=g,S=m,L=R)):(O=h,W=p,y=g,V=R,h>=0?(x=l,b=c,C=f,F=u,w=d,P=_,S=m,L=E):(x=c,b=l,C=u,F=f,w=_,P=d,S=E,L=m)),O===0)return null;let G=x/O,B=b/O,D=1/O,A=C-G*W,Q=F-B*W,U=w-G*y,H=P-B*y,N=S-G*V,K=L-B*V,k=N*H-K*U,Y=A*K-Q*N,rt=U*Q-H*A;if(s){if(k<0||Y<0||rt<0)return null}else if((k<0||Y<0||rt<0)&&(k>0||Y>0||rt>0))return null;let X=k+Y+rt;if(X===0)return null;let nt=D*(k*W+Y*y+rt*V);return(X>0?nt<0:nt>0)?null:this.at(nt/X,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},on=class extends Di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=Ra,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},kd=new pe,vr=new Rs,Al=new Li,Hd=new tt,Rl=new tt,Cl=new tt,Pl=new tt,Gd=new tt,Vd=new tt,Wd=new tt,Il=new Gt,Ll=new Gt,Dl=new Gt,Ru=new Fe,Nl=new Fe,qd=new tt,Ul=new tt,ae=class extends Ln{constructor(t=new ye,e=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Nl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(Ru.fromBufferAttribute(o[c],e),a?Nl.addScaledVector(Ru,f):Nl.addScaledVector(Ru.sub(i),f))}i.add(Nl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Al.copy(i.boundingSphere),Al.applyMatrix4(r),vr.copy(t.ray).recast(t.near),!(Al.containsPoint(vr.origin)===!1&&(vr.intersectSphere(Al,Hd)===null||vr.origin.distanceToSquared(Hd)>(t.far-t.near)**2))&&(kd.copy(r).invert(),vr.copy(t.ray).applyMatrix4(kd),!(i.boundingBox!==null&&vr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,vr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,_=u.length;d<_;d++){let g=u[d],m=o[g.materialIndex],E=Math.max(g.start,p.start),R=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let v=E,T=R;v<T;v+=3){let M=a.getX(v),x=a.getX(v+1),b=a.getX(v+2);s=Fl(this,m,t,i,c,h,f,M,x,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let g=d,m=_;g<m;g+=3){let E=a.getX(g),R=a.getX(g+1),v=a.getX(g+2);s=Fl(this,o,t,i,c,h,f,E,R,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,_=u.length;d<_;d++){let g=u[d],m=o[g.materialIndex],E=Math.max(g.start,p.start),R=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let v=E,T=R;v<T;v+=3){let M=v,x=v+1,b=v+2;s=Fl(this,m,t,i,c,h,f,M,x,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=d,m=_;g<m;g+=3){let E=g,R=g+1,v=g+2;s=Fl(this,o,t,i,c,h,f,E,R,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};hs=class extends In{constructor(t=null,e=1,i=1,s,r,o,a,l,c=gn,h=gn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},An=class extends Ge{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qr=new pe,Xd=new pe,zl=[],Yd=new cs,E1=new pe,$o=new ae,Jo=new Li,un=class extends ae{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new An(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,E1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new cs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qr),Yd.copy(t.boundingBox).applyMatrix4(Qr),this.boundingBox.union(Yd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qr),Jo.copy(t.boundingSphere).applyMatrix4(Qr),this.boundingSphere.union(Jo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if($o.geometry=this.geometry,$o.material=this.material,$o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jo.copy(this.boundingSphere),Jo.applyMatrix4(i),t.ray.intersectsSphere(Jo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qr),Xd.multiplyMatrices(i,Qr),$o.matrixWorld=Xd,$o.raycast(t,zl);for(let o=0,a=zl.length;o<a;o++){let l=zl[o];l.instanceId=r,l.object=this,e.push(l)}zl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new An(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new hs(new Float32Array(s*this.count),s,this.count,kc,ci));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_r=new Li,w1=new Gt(.5,.5),Ol=new tt,Zs=class{constructor(t=new Vn,e=new Vn,i=new Vn,s=new Vn,r=new Vn,o=new Vn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Pi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],d=r[8],_=r[9],g=r[10],m=r[11],E=r[12],R=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-o,p-h,m-d,T-E).normalize(),s[1].setComponents(c+o,p+h,m+d,T+E).normalize(),s[2].setComponents(c+a,p+f,m+_,T+R).normalize(),s[3].setComponents(c-a,p-f,m-_,T-R).normalize(),i)s[4].setComponents(l,u,g,v).normalize(),s[5].setComponents(c-l,p-u,m-g,T-v).normalize();else if(s[4].setComponents(c-l,p-u,m-g,T-v).normalize(),e===Pi)s[5].setComponents(c+l,p+u,m+g,T+v).normalize();else if(e===ro)s[5].setComponents(l,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_r.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_r.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_r)}intersectsSprite(t){_r.center.set(0,0,0);let e=w1.distanceTo(t.center);return _r.radius=.7071067811865476+e,_r.applyMatrix4(t.matrixWorld),this.intersectsSphere(_r)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ol.x=s.normal.x>0?t.max.x:t.min.x,Ol.y=s.normal.y>0?t.max.y:t.min.y,Ol.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ol)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zd=new pe,cc=class n{constructor(){this.coordinateSystem=Pi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Zd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Zs),i[s].setFromProjectionMatrix(Zd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Zs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}},Ks=class extends Di{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},hc=new tt,uc=new tt,Kd=new pe,jo=new Rs,Bl=new Li,Cu=new tt,$d=new tt,Mr=class extends Ln{constructor(t=new ye,e=new Ks){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)hc.fromBufferAttribute(e,s-1),uc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=hc.distanceTo(uc);t.setAttribute("lineDistance",new ne(i,1))}else Me("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Bl.copy(i.boundingSphere),Bl.applyMatrix4(s),Bl.radius+=r,t.ray.intersectsSphere(Bl)===!1)return;Kd.copy(s).invert(),jo.copy(t.ray).applyMatrix4(Kd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let p=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let _=p,g=d-1;_<g;_+=c){let m=h.getX(_),E=h.getX(_+1),R=kl(this,t,jo,l,m,E,_);R&&e.push(R)}if(this.isLineLoop){let _=h.getX(d-1),g=h.getX(p),m=kl(this,t,jo,l,_,g,d-1);m&&e.push(m)}}else{let p=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let _=p,g=d-1;_<g;_+=c){let m=kl(this,t,jo,l,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){let _=kl(this,t,jo,l,d-1,p,d-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Jd=new tt,jd=new tt,ha=class extends Mr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Jd.fromBufferAttribute(e,s),jd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Jd.distanceTo(jd);t.setAttribute("lineDistance",new ne(i,1))}else Me("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},fc=class extends Di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qd=new pe,Ou=new Rs,Hl=new Li,Gl=new tt,Cs=class extends Ln{constructor(t=new ye,e=new fc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hl.copy(i.boundingSphere),Hl.applyMatrix4(s),Hl.radius+=r,t.ray.intersectsSphere(Hl)===!1)return;Qd.copy(s).invert(),Ou.copy(t.ray).applyMatrix4(Qd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let d=u,_=p;d<_;d++){let g=c.getX(d);Gl.fromBufferAttribute(f,g),tp(Gl,g,l,s,t,e,this)}}else{let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let d=u,_=p;d<_;d++)Gl.fromBufferAttribute(f,d),tp(Gl,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};ua=class extends In{constructor(t=[],e=Is,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jn=class extends In{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xi=class extends In{constructor(t,e,i=Ki,s,r,o,a=gn,l=gn,c,h=as,f=1){if(h!==as&&h!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new lo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},fa=class extends Xi{constructor(t,e=Ki,i=Is,s,r,o=gn,a=gn,l,c=as){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},da=class extends In{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},us=class n extends ye{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,p=0;d("z","y","x",-1,-1,i,e,t,o,r,0),d("z","y","x",1,-1,i,e,-t,o,r,1),d("x","z","y",1,1,t,i,e,s,o,2),d("x","z","y",1,-1,t,i,-e,s,o,3),d("x","y","z",1,-1,t,e,i,s,r,4),d("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(f,2));function d(_,g,m,E,R,v,T,M,x,b,O){let C=v/x,F=T/b,W=v/2,w=T/2,P=M/2,y=x+1,S=b+1,L=0,V=0,G=new tt;for(let B=0;B<S;B++){let D=B*F-w;for(let A=0;A<y;A++){let Q=A*C-W;G[_]=Q*E,G[g]=D*R,G[m]=P,c.push(G.x,G.y,G.z),G[_]=0,G[g]=0,G[m]=M>0?1:-1,h.push(G.x,G.y,G.z),f.push(A/x),f.push(1-B/b),L+=1}}for(let B=0;B<b;B++)for(let D=0;D<x;D++){let A=u+D+y*B,Q=u+D+y*(B+1),U=u+(D+1)+y*(B+1),H=u+(D+1)+y*B;l.push(A,Q,H),l.push(Q,U,H),V+=6}a.addGroup(p,V,O),p+=V,u+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Mi=class n extends ye{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new tt,h=new Gt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let p=i+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ni=class n extends ye{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],d=0,_=[],g=i/2,m=0;E(),o===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(p,2));function E(){let v=new tt,T=new tt,M=0,x=(e-t)/i;for(let b=0;b<=r;b++){let O=[],C=b/r,F=C*(e-t)+t;for(let W=0;W<=s;W++){let w=W/s,P=w*l+a,y=Math.sin(P),S=Math.cos(P);T.x=F*y,T.y=-C*i+g,T.z=F*S,f.push(T.x,T.y,T.z),v.set(y,x,S).normalize(),u.push(v.x,v.y,v.z),p.push(w,1-C),O.push(d++)}_.push(O)}for(let b=0;b<s;b++)for(let O=0;O<r;O++){let C=_[O][b],F=_[O+1][b],W=_[O+1][b+1],w=_[O][b+1];(t>0||O!==0)&&(h.push(C,F,w),M+=3),(e>0||O!==r-1)&&(h.push(F,W,w),M+=3)}c.addGroup(m,M,0),m+=M}function R(v){let T=d,M=new Gt,x=new tt,b=0,O=v===!0?t:e,C=v===!0?1:-1;for(let W=1;W<=s;W++)f.push(0,g*C,0),u.push(0,C,0),p.push(.5,.5),d++;let F=d;for(let W=0;W<=s;W++){let P=W/s*l+a,y=Math.cos(P),S=Math.sin(P);x.x=O*S,x.y=g*C,x.z=O*y,f.push(x.x,x.y,x.z),u.push(0,C,0),M.x=y*.5+.5,M.y=S*.5*C+.5,p.push(M.x,M.y),d++}for(let W=0;W<s;W++){let w=T+W,P=F+W;v===!0?h.push(P,P+1,w):h.push(P+1,P,w),b+=3}c.addGroup(m,b,v===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dc=class n extends ye{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let R=new tt,v=new tt,T=new tt;for(let M=0;M<e.length;M+=3)p(e[M+0],R),p(e[M+1],v),p(e[M+2],T),l(R,v,T,E)}function l(E,R,v,T){let M=T+1,x=[];for(let b=0;b<=M;b++){x[b]=[];let O=E.clone().lerp(v,b/M),C=R.clone().lerp(v,b/M),F=M-b;for(let W=0;W<=F;W++)W===0&&b===M?x[b][W]=O:x[b][W]=O.clone().lerp(C,W/F)}for(let b=0;b<M;b++)for(let O=0;O<2*(M-b)-1;O++){let C=Math.floor(O/2);O%2===0?(u(x[b][C+1]),u(x[b+1][C]),u(x[b][C])):(u(x[b][C+1]),u(x[b+1][C+1]),u(x[b+1][C]))}}function c(E){let R=new tt;for(let v=0;v<r.length;v+=3)R.x=r[v+0],R.y=r[v+1],R.z=r[v+2],R.normalize().multiplyScalar(E),r[v+0]=R.x,r[v+1]=R.y,r[v+2]=R.z}function h(){let E=new tt;for(let R=0;R<r.length;R+=3){E.x=r[R+0],E.y=r[R+1],E.z=r[R+2];let v=g(E)/2/Math.PI+.5,T=m(E)/Math.PI+.5;o.push(v,1-T)}d(),f()}function f(){for(let E=0;E<o.length;E+=6){let R=o[E+0],v=o[E+2],T=o[E+4],M=Math.max(R,v,T),x=Math.min(R,v,T);M>.9&&x<.1&&(R<.2&&(o[E+0]+=1),v<.2&&(o[E+2]+=1),T<.2&&(o[E+4]+=1))}}function u(E){r.push(E.x,E.y,E.z)}function p(E,R){let v=E*3;R.x=t[v+0],R.y=t[v+1],R.z=t[v+2]}function d(){let E=new tt,R=new tt,v=new tt,T=new tt,M=new Gt,x=new Gt,b=new Gt;for(let O=0,C=0;O<r.length;O+=9,C+=6){E.set(r[O+0],r[O+1],r[O+2]),R.set(r[O+3],r[O+4],r[O+5]),v.set(r[O+6],r[O+7],r[O+8]),M.set(o[C+0],o[C+1]),x.set(o[C+2],o[C+3]),b.set(o[C+4],o[C+5]),T.copy(E).add(R).add(v).divideScalar(3);let F=g(T);_(M,C+0,E,F),_(x,C+2,R,F),_(b,C+4,v,F)}}function _(E,R,v,T){T<0&&E.x===1&&(o[R]=E.x-1),v.x===0&&v.z===0&&(o[R]=T/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function m(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Me("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Gt:new tt);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new tt,s=[],r=[],o=[],a=new tt,l=new pe;for(let p=0;p<=t;p++){let d=p/t;s[p]=this.getTangentAt(d,new tt)}r[0]=new tt,o[0]=new tt;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(Ie(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,d))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ie(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],p*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},pa=class extends bi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Gt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},pc=class extends pa{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};ep=new tt,np=new tt,Pu=new xf,Iu=new xf,Lu=new xf,mc=class extends bi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new tt){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(np.subVectors(s[0],s[1]).add(s[0]),c=np);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ep.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ep),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(h),p);_<1e-4&&(_=1),d<1e-4&&(d=_),g<1e-4&&(g=_),Pu.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,d,_,g),Iu.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,d,_,g),Lu.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,d,_,g)}else this.curveType==="catmullrom"&&(Pu.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Iu.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Lu.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Pu.calc(l),Iu.calc(l),Lu.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new tt().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};gc=class extends bi{constructor(t=new Gt,e=new Gt,i=new Gt,s=new Gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Gt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ia(t,s.x,r.x,o.x,a.x),ia(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xc=class extends bi{constructor(t=new tt,e=new tt,i=new tt,s=new tt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new tt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ia(t,s.x,r.x,o.x,a.x),ia(t,s.y,r.y,o.y,a.y),ia(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vc=class extends bi{constructor(t=new Gt,e=new Gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Gt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},po=class extends bi{constructor(t=new tt,e=new tt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new tt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_c=class extends bi{constructor(t=new Gt,e=new Gt,i=new Gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Gt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(na(t,s.x,r.x,o.x),na(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yc=class extends bi{constructor(t=new tt,e=new tt,i=new tt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new tt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(na(t,s.x,r.x,o.x),na(t,s.y,r.y,o.y),na(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mc=class extends bi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Gt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(ip(a,l.x,c.x,h.x,f.x),ip(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Gt().fromArray(s))}return this}},sp=Object.freeze({__proto__:null,ArcCurve:pc,CatmullRomCurve3:mc,CubicBezierCurve:gc,CubicBezierCurve3:xc,EllipseCurve:pa,LineCurve:vc,LineCurve3:po,QuadraticBezierCurve:_c,QuadraticBezierCurve3:yc,SplineCurve:Mc}),ma=class extends bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sp[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new sp[s.type]().fromJSON(s))}return this.cacheLengths=null,this}};Hu=class{static triangulate(t,e,i=2){return D1(t,e,i)}},fs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];op(t),ap(i,t);let o=t.length;e.forEach(op);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,ap(i,e[l]);let a=Hu.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};_a=class n extends dc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Dn=class n extends ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,p=[],d=[],_=[],g=[];for(let m=0;m<h;m++){let E=m*u-o;for(let R=0;R<c;R++){let v=R*f-r;d.push(v,-E,0),_.push(0,0,1),g.push(R/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let E=0;E<a;E++){let R=E+c*m,v=E+c*(m+1),T=E+1+c*(m+1),M=E+1+c*m;p.push(R,v,M),p.push(v,T,M)}this.setIndex(p),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Yi=class n extends ye{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new tt,u=new tt,p=[],d=[],_=[],g=[];for(let m=0;m<=i;m++){let E=[],R=m/i,v=o+R*a,T=t*Math.cos(v),M=Math.sqrt(t*t-T*T),x=0;m===0&&o===0?x=.5/e:m===i&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let O=b/e,C=s+O*r;f.x=-M*Math.cos(C),f.y=T,f.z=M*Math.sin(C),d.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),g.push(O+x,1-R),E.push(c++)}h.push(E)}for(let m=0;m<i;m++)for(let E=0;E<e;E++){let R=h[m][E+1],v=h[m][E],T=h[m+1][E],M=h[m+1][E+1];(m!==0||o>0)&&p.push(R,v,M),(m!==i-1||l<Math.PI)&&p.push(v,T,M)}this.setIndex(p),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};am={clone:Lr,merge:ti},J1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,j1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sn=class extends Di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=J1,this.fragmentShader=j1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Lr(t.uniforms),this.uniformsGroups=$1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new re().setHex(s.value);break;case"v2":this.uniforms[i].value=new Gt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new tt().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Fe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ce().fromArray(s.value);break;case"m4":this.uniforms[i].value=new pe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},bc=class extends Sn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},go=class extends Di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ya=class extends go{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Gt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Ie(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ii('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ii('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Ma=class extends Di{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new re(16777215),this.specular=new re(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=Ra,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ke=class extends Di{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=Ra,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Sr=class extends Di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Sc=class extends Di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};$s=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ec=class extends $s{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uu,endingEnd:Uu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fu:r=t,a=2*e-i;break;case zu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Fu:o=t,l=2*i-e;break;case zu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,d=(i-e)/(s-e),_=d*d,g=_*d,m=-u*g+2*u*_-u*d,E=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*d+1,R=(-1-p)*g+(1.5+p)*_+.5*d,v=p*g-p*_;for(let T=0;T!==a;++T)r[T]=m*o[h+T]+E*o[c+T]+R*o[l+T]+v*o[f+T];return r}},wc=class extends $s{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Tc=class extends $s{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ac=class extends $s{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(i-e)/(s-e),_=1-d;for(let g=0;g!==a;++g)r[g]=o[c+g]*_+o[l+g]*d;return r}let u=a*2,p=t-1;for(let d=0;d!==a;++d){let _=o[c+d],g=o[l+d],m=p*u+d*2,E=f[m],R=f[m+1],v=t*u+d*2,T=h[v],M=h[v+1],x=tx(i,e,E,T,s);r[d]=lm(x,_,R,M,g)}return r}};Si=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=to(e,this.TimeBufferType),this.values=to(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:to(t.times,Array),values:to(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ql(t.settings)&&(i.settings={inTangents:to(t.settings.inTangents,Array),outTangents:to(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ac(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case sa:e=this.InterpolantFactoryMethodDiscrete;break;case rc:e=this.InterpolantFactoryMethodLinear;break;case Kl:e=this.InterpolantFactoryMethodSmooth;break;case Nu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Me("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return rc;case this.InterpolantFactoryMethodSmooth:return Kl;case this.InterpolantFactoryMethodBezier:return Nu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;ql(this.settings)&&(cp(this.settings.inTangents,t),cp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ql(this.settings)&&(hp(this.settings.inTangents,t),hp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Se("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Se("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Se("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Se("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Wg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Se("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Kl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,p=f+i;for(let d=0;d!==i;++d){let _=e[f+d];if(_!==e[u+d]||_!==e[p+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let p=0;p!==i;++p)e[u+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ql(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Si.prototype.ValueTypeName="";Si.prototype.TimeBufferType=Float32Array;Si.prototype.ValueBufferType=Float32Array;Si.prototype.DefaultInterpolation=rc;Js=class extends Si{constructor(t,e,i){super(t,e,i)}};Js.prototype.ValueTypeName="bool";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=sa;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;Rc=class extends Si{constructor(t,e,i,s){super(t,e,i,s)}};Rc.prototype.ValueTypeName="color";Cc=class extends Si{constructor(t,e,i,s){super(t,e,i,s)}};Cc.prototype.ValueTypeName="number";Pc=class extends $s{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ze.slerpFlat(r,0,o,c-a,o,c,l);return r}},ba=class extends Si{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Pc(this.times,this.values,this.getValueSize(),t)}};ba.prototype.ValueTypeName="quaternion";ba.prototype.InterpolantFactoryMethodSmooth=void 0;js=class extends Si{constructor(t,e,i){super(t,e,i)}};js.prototype.ValueTypeName="string";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=sa;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;Ic=class extends Si{constructor(t,e,i,s){super(t,e,i,s)}};Ic.prototype.ValueTypeName="vector";Lc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],d=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cm=new Lc,Dc=class{constructor(t){this.manager=t!==void 0?t:cm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Dc.DEFAULT_MATERIAL_NAME="__DEFAULT";Sa=class extends Ln{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ea=class extends Sa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Du=new pe,up=new tt,fp=new tt,Nc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zs,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;up.setFromMatrixPosition(t.matrixWorld),e.position.copy(up),fp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Du.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Du,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ro||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Du)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Xl=new tt,Yl=new ze,rs=new tt,wa=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Xl,Yl,rs),rs.x===1&&rs.y===1&&rs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xl,Yl,rs.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Xl,Yl,rs),rs.x===1&&rs.y===1&&rs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xl,Yl,rs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ys=new tt,dp=new Gt,pp=new Gt,Wn=class extends wa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ao*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ta*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ao*2*Math.atan(Math.tan(ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ys.x,Ys.y).multiplyScalar(-t/Ys.z),Ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ys.x,Ys.y).multiplyScalar(-t/Ys.z)}getViewSize(t,e){return this.getViewBounds(t,dp,pp),e.subVectors(pp,dp)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ta*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Er=class extends wa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gu=class extends Nc{constructor(){super(new Er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ta=class extends Sa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new Gu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},wr=class extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},eo=-90,no=1,xo=class extends Ln{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wn(eo,no,t,e);s.layers=this.layers,this.add(s);let r=new Wn(eo,no,t,e);r.layers=this.layers,this.add(r);let o=new Wn(eo,no,t,e);o.layers=this.layers,this.add(o);let a=new Wn(eo,no,t,e);a.layers=this.layers,this.add(a);let l=new Wn(eo,no,t,e);l.layers=this.layers,this.add(l);let c=new Wn(eo,no,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ro)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},Uc=class extends Wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},_f="\\[\\]\\.:\\/",ex=new RegExp("["+_f+"]","g"),yf="[^"+_f+"]",nx="[^"+_f.replace("\\.","")+"]",ix=/((?:WC+[\/:])*)/.source.replace("WC",yf),sx=/(WCOD+)?/.source.replace("WCOD",nx),rx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yf),ox=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yf),ax=new RegExp("^"+ix+sx+rx+ox+"$"),lx=["material","materials","bones","map"],Zl=["__proto__","constructor","prototype"],Vu=class{constructor(t,e,i){let s=i||cn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},cn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ex,"")}static parseTrackName(t){let e=ax.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);lx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Me("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zl.includes(i)||Zl.includes(e.objectIndex)||Zl.includes(s)||Zl.includes(r)){Se("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Se("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Se("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};cn.Composite=Vu;cn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};cn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};cn.prototype.GetterByBindingType=[cn.prototype._getValue_direct,cn.prototype._getValue_array,cn.prototype._getValue_arrayElement,cn.prototype._getValue_toArray];cn.prototype.SetterByBindingTypeAndVersioning=[[cn.prototype._setValue_direct,cn.prototype._setValue_direct_setNeedsUpdate,cn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_array,cn.prototype._setValue_array_setNeedsUpdate,cn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_arrayElement,cn.prototype._setValue_arrayElement_setNeedsUpdate,cn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_fromArray,cn.prototype._setValue_fromArray_setNeedsUpdate,cn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];U2=new Float32Array(1),mp=new pe,Tr=class{constructor(t,e,i=0,s=1/0){this.ray=new Rs(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new co,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Se("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return mp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mp),this}intersectObject(t,e=!0,i=[]){return Wu(t,this,i,e),i.sort(gp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Wu(t[s],this,i,e);return i.sort(gp),i}};vo=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ie(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Ie(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},qu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}},Aa=class extends qi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Me("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Im(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function gx(n){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,h,f),l.onUploadCallback();let d;if(h instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=n.HALF_FLOAT;else if(h instanceof Uint16Array)d=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=n.SHORT;else if(h instanceof Uint32Array)d=n.UNSIGNED_INT;else if(h instanceof Int32Array)d=n.INT;else if(h instanceof Int8Array)d=n.BYTE;else if(h instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,f);else{u.sort(s);let p=0;for(let d=1;d<u.length;d++){let _=u[p],g=u[d];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++p,u[p]=g)}u.length=p+1;for(let d=0,_=u.length;d<_;d++){let g=u[d];n.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}function Eh(n,t,e){return new Va(n,{minFilter:jn,generateMipmaps:t,type:Ei,colorSpace:ra,depthBuffer:e})}function To(n,t,e){return new Sn({name:n,uniforms:t,vertexShader:Le.cube_vert,fragmentShader:e,side:Nn,blending:Rr,depthTest:!1,depthWrite:!1})}function hm(n){return To(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function um(n){return To(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function j_(){return To("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function ty(n,t,e,i,s,r){let o=new re(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,p=new WeakMap,d=null;function _(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let x=M.mapping;(x===Is||x===tr||x===Pa||x===Ia)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(T):M=t.get(M)}return M}function g(T){let M=T.background,x=p.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(T,x));let b=T.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==b){let O=M.image;if(!(O&&(M.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;d===null&&(d=new wf(n)),x.renderTarget=d.fromTexture(M,b,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function m(T){let M=!1,x=_(T);x===null?R(o,a):x&&x.isColor&&(R(x,1),M=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function E(T,M){let x=_(M);x&&x.isCubeTexture?(c===void 0&&(c=new ae(new us(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:Lr(ps.backgroundCube.uniforms),vertexShader:ps.backgroundCube.vertexShader,fragmentShader:ps.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,O,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Q_.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lm),c.material.toneMapped=He.getTransfer(x.colorSpace)!==Qe,(h!==x||f!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ae(new Dn(2,2),new Sn({name:"BackgroundMaterial",uniforms:Lr(ps.background.uniforms),vertexShader:ps.background.vertexShader,fragmentShader:ps.background.fragmentShader,side:Qs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=He.getTransfer(x.colorSpace)!==Qe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function R(T,M){T.getRGB(Mh,vf(n)),e.buffers.color.setClear(Mh.r,Mh.g,Mh.b,M,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(T,M=1){o.set(T),a=M,R(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,R(o,a)},render:m,addToRenderList:E,dispose:v}}function ey(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(F,W,w,P,y){let S=!1,L=f(F,P,w,W);r!==L&&(r=L,c(r.object)),S=p(F,P,w,y),S&&d(F,P,w,y),y!==null&&t.update(y,n.ELEMENT_ARRAY_BUFFER),(S||o)&&(o=!1,v(F,W,w,P),y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(y).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function h(F){return n.deleteVertexArray(F)}function f(F,W,w,P){let y=P.wireframe===!0,S=i[W.id];S===void 0&&(S={},i[W.id]=S);let L=F.isInstancedMesh===!0?F.id:0,V=S[L];V===void 0&&(V={},S[L]=V);let G=V[w.id];G===void 0&&(G={},V[w.id]=G);let B=G[y];return B===void 0&&(B=u(l()),G[y]=B),B}function u(F){let W=[],w=[],P=[];for(let y=0;y<e;y++)W[y]=0,w[y]=0,P[y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:w,attributeDivisors:P,object:F,attributes:{},index:null}}function p(F,W,w,P){let y=r.attributes,S=W.attributes,L=0,V=w.getAttributes();for(let G in V)if(V[G].location>=0){let D=y[G],A=S[G];if(A===void 0&&(G==="instanceMatrix"&&F.instanceMatrix&&(A=F.instanceMatrix),G==="instanceColor"&&F.instanceColor&&(A=F.instanceColor)),D===void 0||D.attribute!==A||A&&D.data!==A.data)return!0;L++}return r.attributesNum!==L||r.index!==P}function d(F,W,w,P){let y={},S=W.attributes,L=0,V=w.getAttributes();for(let G in V)if(V[G].location>=0){let D=S[G];D===void 0&&(G==="instanceMatrix"&&F.instanceMatrix&&(D=F.instanceMatrix),G==="instanceColor"&&F.instanceColor&&(D=F.instanceColor));let A={};A.attribute=D,D&&D.data&&(A.data=D.data),y[G]=A,L++}r.attributes=y,r.attributesNum=L,r.index=P}function _(){let F=r.newAttributes;for(let W=0,w=F.length;W<w;W++)F[W]=0}function g(F){m(F,0)}function m(F,W){let w=r.newAttributes,P=r.enabledAttributes,y=r.attributeDivisors;w[F]=1,P[F]===0&&(n.enableVertexAttribArray(F),P[F]=1),y[F]!==W&&(n.vertexAttribDivisor(F,W),y[F]=W)}function E(){let F=r.newAttributes,W=r.enabledAttributes;for(let w=0,P=W.length;w<P;w++)W[w]!==F[w]&&(n.disableVertexAttribArray(w),W[w]=0)}function R(F,W,w,P,y,S,L){L===!0?n.vertexAttribIPointer(F,W,w,y,S):n.vertexAttribPointer(F,W,w,P,y,S)}function v(F,W,w,P){_();let y=P.attributes,S=w.getAttributes(),L=W.defaultAttributeValues;for(let V in S){let G=S[V];if(G.location>=0){let B=y[V];if(B===void 0&&(V==="instanceMatrix"&&F.instanceMatrix&&(B=F.instanceMatrix),V==="instanceColor"&&F.instanceColor&&(B=F.instanceColor)),B!==void 0){let D=B.normalized,A=B.itemSize,Q=t.get(B);if(Q===void 0)continue;let U=Q.buffer,H=Q.type,N=Q.bytesPerElement,K=H===n.INT||H===n.UNSIGNED_INT||B.gpuType===zc;if(B.isInterleavedBufferAttribute){let k=B.data,Y=k.isInterleavedBuffer===!0?k.stride:k.itemSize,rt=B.offset;if(k.isInstancedInterleavedBuffer||k.isInstancedBufferAttribute){for(let X=0;X<G.locationSize;X++)m(G.location+X,k.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let X=0;X<G.locationSize;X++)g(G.location+X);n.bindBuffer(n.ARRAY_BUFFER,U);for(let X=0;X<G.locationSize;X++)R(G.location+X,A/G.locationSize,H,D,Y*N,(rt+A/G.locationSize*X)*N,K)}else{if(B.isInstancedBufferAttribute){for(let k=0;k<G.locationSize;k++)m(G.location+k,B.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let k=0;k<G.locationSize;k++)g(G.location+k);n.bindBuffer(n.ARRAY_BUFFER,U);for(let k=0;k<G.locationSize;k++)R(G.location+k,A/G.locationSize,H,D,A*N,A/G.locationSize*k*N,K)}}else if(L!==void 0){let D=L[V];if(D!==void 0)switch(D.length){case 2:n.vertexAttrib2fv(G.location,D);break;case 3:n.vertexAttrib3fv(G.location,D);break;case 4:n.vertexAttrib4fv(G.location,D);break;default:n.vertexAttrib1fv(G.location,D)}}}}E()}function T(){O();for(let F in i){let W=i[F];for(let w in W){let P=W[w];for(let y in P){let S=P[y];for(let L in S)h(S[L].object),delete S[L];delete P[y]}}delete i[F]}}function M(F){if(i[F.id]===void 0)return;let W=i[F.id];for(let w in W){let P=W[w];for(let y in P){let S=P[y];for(let L in S)h(S[L].object),delete S[L];delete P[y]}}delete i[F.id]}function x(F){for(let W in i){let w=i[W];for(let P in w){let y=w[P];if(y[F.id]===void 0)continue;let S=y[F.id];for(let L in S)h(S[L].object),delete S[L];delete y[F.id]}}}function b(F){for(let W in i){let w=i[W],P=F.isInstancedMesh===!0?F.id:0,y=w[P];if(y!==void 0){for(let S in y){let L=y[S];for(let V in L)h(L[V].object),delete L[V];delete y[S]}delete w[P],Object.keys(w).length===0&&delete i[W]}}}function O(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:E}}function ny(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function iy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==wi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let b=x===Ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Qn&&x!==ci&&!b&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Me("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Me("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Me("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:d,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:E,maxVaryings:R,maxFragmentUniforms:v,maxSamples:T,samples:M}}function sy(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Vn,a=new Ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||i!==0||s;return s=u,i=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let d=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!s||d===null||d.length===0||r&&!g)r?h(null):c();else{let E=r?0:i,R=E*4,v=m.clippingState||null;l.value=v,v=h(d,u,R,p);for(let T=0;T!==R;++T)v[T]=e[T];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,p,d){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=l.value,d!==!0||g===null){let m=p+_*4,E=u.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<m)&&(g=new Float32Array(m));for(let R=0,v=p;R!==_;++R,v+=4)o.copy(f[R]).applyMatrix4(E,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function hy(){return To("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dm}u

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
	`)}function uy(){return To("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nm}},`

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
	`)}function fy(){return To("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${oy}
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
	`)}function dy(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Pa||p===Ia)if(t.has(u)){let d=t.get(u).texture;return a(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let _=new Va(d.height);return _.fromEquirectangularTexture(n,u),t.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,d=p===Pa||p===Ia,_=p===Is||p===tr;if(d||_){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new wo(n)),g=d?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let E=u.image;return d&&E&&E.height>0||_&&E&&l(E)?(i===null&&(i=new wo(n)),g=d?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,p){return p===Pa?u.mapping=Is:p===Ia&&(u.mapping=tr),u}function l(u){let p=0,d=6;for(let _=0;_<d;_++)u[_]!==void 0&&p++;return p===d}function c(u){let p=u.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function py(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ii("WebGLRenderer: "+i+" extension not supported."),s}}}function my(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let _=r.get(d);_&&(t.remove(_),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(d){let _=d.attributes;for(let g in _)t.update(_[g],n.ARRAY_BUFFER)}function f(d){let _=d.index,g=d.attributes.position,m=0;if(g===void 0)return;let E=_!==null?_.count:g.count-1,R=g.count>=65535?fo:uo,v=new R(Math.ceil(E/3)*6,1),T=v.array;if(_!==null){let x=_.array;m=_.version;for(let b=0,O=0;b<E;b+=3){let C=x[b+0],F=x[b+1],W=x[b+2];T[O++]=C,T[O++]=F,T[O++]=F,T[O++]=W,T[O++]=W,T[O++]=C}}else{m=g.version;for(let x=0,b=0;x<E;x+=3){let O=x+0,C=x+1,F=x+2;T[b++]=O,T[b++]=C,T[b++]=C,T[b++]=F,T[b++]=F,T[b++]=O}}v.version=m;let M=r.get(d);M&&t.remove(M),r.set(d,v)}function u(d){let _=r.get(d);if(_){let g=d.index;g!==null&&_.version<g.version&&f(d)}else f(d);return r.get(d)}function p(){for(let d in s){let _=s[d].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function gy(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*o),e.update(u,i,1)}function c(f,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,f*o,p),e.update(u,i,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,p);let _=0;for(let g=0;g<p;g++)_+=u[g];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function xy(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Se("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function vy(n,t,e){let i=new WeakMap,s=new Fe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let O=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",O)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],R=0;p===!0&&(R=1),d===!0&&(R=2),_===!0&&(R=3);let v=a.attributes.position.count*R,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*T*4*f),x=new yr(M,v,T,f);x.type=ci,x.needsUpdate=!0;let b=R*4;for(let C=0;C<f;C++){let F=g[C],W=m[C],w=E[C],P=v*T*4*C;for(let y=0;y<F.count;y++){let S=y*b;p===!0&&(s.fromBufferAttribute(F,y),M[P+S+0]=s.x,M[P+S+1]=s.y,M[P+S+2]=s.z,M[P+S+3]=0),d===!0&&(s.fromBufferAttribute(W,y),M[P+S+4]=s.x,M[P+S+5]=s.y,M[P+S+6]=s.z,M[P+S+7]=0),_===!0&&(s.fromBufferAttribute(w,y),M[P+S+8]=s.x,M[P+S+9]=s.y,M[P+S+10]=s.z,M[P+S+11]=w.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new Gt(v,T)},i.set(a,u),a.addEventListener("dispose",O)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let d=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function _y(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}function My(n,t,e,i,s,r){let o=new qn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ye;h.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ne([0,2,0,0,2,0],2));let f=new bc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ae(h,f),p=new Er(-1,1,1,-1,0,1),d=null,_=null,g=!1,m,E=null,R=[],v=!1,T=performance.now();this.setSize=function(M,x){o.setSize(M,x),a!==null&&a.setSize(M,x),l!==null&&l.setSize(M,x);for(let b=0;b<R.length;b++){let O=R[b];O.setSize&&O.setSize(M,x)}},this.setEffects=function(M){R=M,v=R.length>0&&R[0].isRenderPass===!0;let x=o.width,b=o.height;R.length>0&&a===null&&(a=new qn(x,b,{type:Ei,depthBuffer:!1,stencilBuffer:!1}),l=new qn(x,b,{type:Ei,depthBuffer:!1,stencilBuffer:!1}));let O=s===!0&&R.some(C=>C.needsDepthTexture===!0);O!==(o.depthTexture!==null)&&(O===!0&&c===null&&(c=new Xi(x,b),r===!0&&(c.format=Fi,c.type=Ls)),o.dispose(),o.depthTexture=O?c:null,o.resolveDepthBuffer=O,o.storeMultisampledDepthBuffer=O);for(let C=0;C<R.length;C++){let F=R[C];F.setSize&&F.setSize(x,b),O&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(M,x){if(g||M.toneMapping===Bn&&R.length===0)return!1;if(E=x,x!==null){let b=x.width,O=x.height;(o.width!==b||o.height!==O)&&this.setSize(b,O)}return v===!1&&M.setRenderTarget(o),m=M.toneMapping,M.toneMapping=Bn,!0},this.hasRenderPass=function(){return v},this.end=function(M){M.toneMapping=m,g=!0;let x=performance.now(),b=(x-T)/1e3;T=x;let O=o,C=a;for(let F=0;F<R.length;F++){let W=R[F];W.enabled!==!1&&(W.render(M,C,O,b),W.needsSwap!==!1&&(O=C,C=C===a?l:a))}if(d!==M.outputColorSpace||_!==M.toneMapping){d=M.outputColorSpace,_=M.toneMapping,f.defines={},He.getTransfer(d)===Qe&&(f.defines.SRGB_TRANSFER="");let F=yy[_];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=O.texture,M.setRenderTarget(E),M.render(u,p),E=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}function Ao(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=pm[s];if(r===void 0&&(r=new Float32Array(s),pm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Un(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Fn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Th(n,t){let e=mm[t];e===void 0&&(e=new Int32Array(t),mm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function by(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Sy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Un(e,t))return;n.uniform2fv(this.addr,t),Fn(e,t)}}function Ey(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Un(e,t))return;n.uniform3fv(this.addr,t),Fn(e,t)}}function wy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Un(e,t))return;n.uniform4fv(this.addr,t),Fn(e,t)}}function Ty(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Un(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Fn(e,t)}else{if(Un(e,i))return;vm.set(i),n.uniformMatrix2fv(this.addr,!1,vm),Fn(e,i)}}function Ay(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Un(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Fn(e,t)}else{if(Un(e,i))return;xm.set(i),n.uniformMatrix3fv(this.addr,!1,xm),Fn(e,i)}}function Ry(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Un(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Fn(e,t)}else{if(Un(e,i))return;gm.set(i),n.uniformMatrix4fv(this.addr,!1,gm),Fn(e,i)}}function Cy(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Py(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Un(e,t))return;n.uniform2iv(this.addr,t),Fn(e,t)}}function Iy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Un(e,t))return;n.uniform3iv(this.addr,t),Fn(e,t)}}function Ly(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Un(e,t))return;n.uniform4iv(this.addr,t),Fn(e,t)}}function Dy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ny(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Un(e,t))return;n.uniform2uiv(this.addr,t),Fn(e,t)}}function Uy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Un(e,t))return;n.uniform3uiv(this.addr,t),Fn(e,t)}}function Fy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Un(e,t))return;n.uniform4uiv(this.addr,t),Fn(e,t)}}function Ah(n){return n.version===0&&(n.compareFunction=ff,n.needsUpdate=!0),n}function zy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ah(Fm):r=Um,e.setTexture2D(t||r,s)}function Oy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Bm,s)}function By(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ah(zm):r=km,e.setTextureCube(t||r,s)}function ky(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Om,s)}function Hy(n){switch(n){case 5126:return by;case 35664:return Sy;case 35665:return Ey;case 35666:return wy;case 35674:return Ty;case 35675:return Ay;case 35676:return Ry;case 5124:case 35670:return Cy;case 35667:case 35671:return Py;case 35668:case 35672:return Iy;case 35669:case 35673:return Ly;case 5125:return Dy;case 36294:return Ny;case 36295:return Uy;case 36296:return Fy;case 35678:case 36198:case 36298:case 36306:case 35682:return zy;case 35679:case 36299:case 36307:return Oy;case 35680:case 36300:case 36308:case 36293:return By;case 36289:case 36303:case 36311:case 36292:return ky}}function Gy(n,t){n.uniform1fv(this.addr,t)}function Vy(n,t){let e=Ao(t,this.size,2);n.uniform2fv(this.addr,e)}function Wy(n,t){let e=Ao(t,this.size,3);n.uniform3fv(this.addr,e)}function qy(n,t){let e=Ao(t,this.size,4);n.uniform4fv(this.addr,e)}function Xy(n,t){let e=Ao(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Yy(n,t){let e=Ao(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Zy(n,t){let e=Ao(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ky(n,t){n.uniform1iv(this.addr,t)}function $y(n,t){n.uniform2iv(this.addr,t)}function Jy(n,t){n.uniform3iv(this.addr,t)}function jy(n,t){n.uniform4iv(this.addr,t)}function Qy(n,t){n.uniform1uiv(this.addr,t)}function tM(n,t){n.uniform2uiv(this.addr,t)}function eM(n,t){n.uniform3uiv(this.addr,t)}function nM(n,t){n.uniform4uiv(this.addr,t)}function iM(n,t,e){let i=this.cache,s=t.length,r=Th(e,s);Un(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Ah(Fm):o=Um;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function sM(n,t,e){let i=this.cache,s=t.length,r=Th(e,s);Un(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Bm,r[o])}function rM(n,t,e){let i=this.cache,s=t.length,r=Th(e,s);Un(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Ah(zm):o=km;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function oM(n,t,e){let i=this.cache,s=t.length,r=Th(e,s);Un(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Om,r[o])}function aM(n){switch(n){case 5126:return Gy;case 35664:return Vy;case 35665:return Wy;case 35666:return qy;case 35674:return Xy;case 35675:return Yy;case 35676:return Zy;case 5124:case 35670:return Ky;case 35667:case 35671:return $y;case 35668:case 35672:return Jy;case 35669:case 35673:return jy;case 5125:return Qy;case 36294:return tM;case 36295:return eM;case 36296:return nM;case 35678:case 36198:case 36298:case 36306:case 35682:return iM;case 35679:case 36299:case 36307:return sM;case 35680:case 36300:case 36308:case 36293:return rM;case 36289:case 36303:case 36311:case 36292:return oM}}function _m(n,t){n.seq.push(t),n.map[t.id]=t}function lM(n,t,e){let i=n.name,s=i.length;for(Sf.lastIndex=0;;){let r=Sf.exec(i),o=Sf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){_m(e,c===void 0?new Tf(a,n,t):new Af(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Rf(a),_m(e,f)),e=f}}}function ym(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function uM(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function fM(n){He._getMatrix(Mm,He.workingColorSpace,n);let t=`mat3( ${Mm.elements.map(e=>e.toFixed(4))} )`;switch(He.getTransfer(n)){case oa:return[t,"LinearTransferOETF"];case Qe:return[t,"sRGBTransferOETF"];default:return Me("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function bm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+uM(n.getShaderSource(t),a)}else return r}function dM(n,t){let e=fM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function mM(n,t){let e=pM[t];return e===void 0?(Me("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function gM(){He.getLuminanceCoefficients(bh);let n=bh.x.toFixed(4),t=bh.y.toFixed(4),e=bh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function vM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function _M(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ga(n){return n!==""}function Sm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Em(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Cf(n){return n.replace(yM,MM)}function MM(n,t){let e=Le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Cf(e)}function wm(n){return n.replace(bM,SM)}function SM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function wM(n){return EM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function AM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":TM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function CM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":RM[n.combine]||"ENVMAP_BLENDING_NONE"}function PM(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=wM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=AM(e),f=CM(e),u=xM(e),p=vM(r),d=s.createProgram(),_,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ga).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ga).join(`
`),g.length>0&&(g+=`
`)):(_=[Tm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),g=[Tm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bn?"#define TONE_MAPPING":"",e.toneMapping!==Bn?Le.tonemapping_pars_fragment:"",e.toneMapping!==Bn?mM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Le.colorspace_pars_fragment,dM("linearToOutputTexel",e.outputColorSpace),gM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ga).join(`
`)),o=Cf(o),o=Sm(o,e),o=Em(o,e),a=Cf(a),a=Sm(a,e),a=Em(a,e),o=wm(o),a=wm(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===df?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===df?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let E=m+_+o,R=m+g+a,v=ym(s,s.VERTEX_SHADER,E),T=ym(s,s.FRAGMENT_SHADER,R);s.attachShader(d,v),s.attachShader(d,T),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function M(C){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(d)||"",W=s.getShaderInfoLog(v)||"",w=s.getShaderInfoLog(T)||"",P=F.trim(),y=W.trim(),S=w.trim(),L=!0,V=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,v,T);else{let G=bm(s,v,"vertex"),B=bm(s,T,"fragment");Se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+G+`
`+B)}else P!==""?Me("WebGLProgram: Program Info Log:",P):(y===""||S==="")&&(V=!1);V&&(C.diagnostics={runnable:L,programLog:P,vertexShader:{log:y,prefix:_},fragmentShader:{log:S,prefix:g}})}s.deleteShader(v),s.deleteShader(T),x=new Eo(s,d),b=_M(s,d)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(d,cM)),O},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hM++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=v,this.fragmentShader=T,this}function LM(n){return n===er||n===Fa||n===za}function DM(n,t,e,i,s,r){let o=new co,a=new Pf,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,b,O,C,F,W){let w=C.fog,P=F.geometry,y=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,S=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,L=t.get(x.envMap||y,S),V=u[x.type],G=i.precision;x.precision!==null&&(G=i.getMaxPrecision(x.precision),G!==x.precision&&Me("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let B=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,D=B!==void 0?B.length:0,A=0;P.morphAttributes.position!==void 0&&(A=1),P.morphAttributes.normal!==void 0&&(A=2),P.morphAttributes.color!==void 0&&(A=3);let Q,U,H,N;if(V){let Kt=ps[V];Q=Kt.vertexShader,U=Kt.fragmentShader}else{Q=x.vertexShader,U=x.fragmentShader;let Kt=a.getVertexShaderStage(x),Re=a.getFragmentShaderStage(x);a.update(x,Kt,Re),H=Kt.id,N=Re.id}let K=n.getRenderTarget(),k=n.state.buffers.depth.getReversed(),Y=F.isInstancedMesh===!0,rt=F.isBatchedMesh===!0,X=!!x.map,nt=!!x.matcap,it=!!L,et=it&&L.isPMREMTexture===!0,mt=!!x.aoMap,ft=!!x.lightMap,Mt=!!x.bumpMap&&x.wireframe===!1,at=!!x.normalMap,xt=!!x.displacementMap,pt=!!x.emissiveMap,Nt=!!x.metalnessMap,St=!!x.roughnessMap,Ht=x.anisotropy>0,J=x.clearcoat>0,Wt=x.diffuseRoughness>0,Bt=x.dispersion>0,Lt=x.retroreflectivity>0,At=x.iridescence>0,se=x.sheen>0,Ct=x.transmission>0,te=Ht&&!!x.anisotropyMap,q=J&&!!x.clearcoatMap,I=J&&!!x.clearcoatNormalMap,lt=J&&!!x.clearcoatRoughnessMap,It=Wt&&!!x.diffuseRoughnessMap,j=At&&!!x.iridescenceMap,dt=At&&!!x.iridescenceThicknessMap,_t=se&&!!x.sheenColorMap,ht=se&&!!x.sheenRoughnessMap,yt=!!x.specularMap,Pt=!!x.specularColorMap,$t=!!x.specularIntensityMap,st=Ct&&!!x.transmissionMap,Tt=Ct&&!!x.thicknessMap,zt=!!x.gradientMap,Vt=!!x.alphaMap,Xt=x.alphaTest>0,jt=!!x.alphaHash,_e=!!x.extensions,kt=Bn;x.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(kt=n.toneMapping);let Ae=et?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,ge={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:Q,fragmentShader:U,defines:x.defines,customVertexShaderID:H,customFragmentShaderID:N,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:rt,batchingColor:rt&&F._colorsTexture!==null,instancing:Y,instancingColor:Y&&F.instanceColor!==null,instancingMorph:Y&&F.morphTexture!==null,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:He.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:X,matcap:nt,envMap:it,envMapMode:it&&L.mapping,envMapPMREM:et,envMapMaxLod:et?Ae.length-1:null,envMapSize:et?Ae[0].width:null,aoMap:mt,lightMap:ft,bumpMap:Mt,normalMap:at,displacementMap:xt,emissiveMap:pt,normalMapObjectSpace:at&&x.normalMapType===Gp,normalMapTangentSpace:at&&x.normalMapType===bo,packedNormalMap:at&&x.normalMapType===bo&&LM(x.normalMap.format),metalnessMap:Nt,roughnessMap:St,anisotropy:Ht,anisotropyMap:te,clearcoat:J,clearcoatMap:q,clearcoatNormalMap:I,clearcoatRoughnessMap:lt,diffuseRoughness:Wt,diffuseRoughnessMap:It,dispersion:Bt,retroreflection:Lt,iridescence:At,iridescenceMap:j,iridescenceThicknessMap:dt,sheen:se,sheenColorMap:_t,sheenRoughnessMap:ht,specularMap:yt,specularColorMap:Pt,specularIntensityMap:$t,transmission:Ct,transmissionMap:st,thicknessMap:Tt,gradientMap:zt,opaque:x.transparent===!1&&x.blending===yo&&x.alphaToCoverage===!1,alphaMap:Vt,alphaTest:Xt,alphaHash:jt,combine:x.combine,mapUv:X&&p(x.map.channel),aoMapUv:mt&&p(x.aoMap.channel),lightMapUv:ft&&p(x.lightMap.channel),bumpMapUv:Mt&&p(x.bumpMap.channel),normalMapUv:at&&p(x.normalMap.channel),displacementMapUv:xt&&p(x.displacementMap.channel),emissiveMapUv:pt&&p(x.emissiveMap.channel),metalnessMapUv:Nt&&p(x.metalnessMap.channel),roughnessMapUv:St&&p(x.roughnessMap.channel),anisotropyMapUv:te&&p(x.anisotropyMap.channel),clearcoatMapUv:q&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:I&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:It&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:ht&&p(x.sheenRoughnessMap.channel),specularMapUv:yt&&p(x.specularMap.channel),specularColorMapUv:Pt&&p(x.specularColorMap.channel),specularIntensityMapUv:$t&&p(x.specularIntensityMap.channel),transmissionMapUv:st&&p(x.transmissionMap.channel),thicknessMapUv:Tt&&p(x.thicknessMap.channel),alphaMapUv:Vt&&p(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(at||Ht),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!P.attributes.uv&&(X||Vt),fog:!!w,useFog:x.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&at===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:k,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:A,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(Kt=>Kt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:kt,decodeVideoTexture:X&&x.map.isVideoTexture===!0&&He.getTransfer(x.map.colorSpace)===Qe,decodeVideoTextureEmissive:pt&&x.emissiveMap.isVideoTexture===!0&&He.getTransfer(x.emissiveMap.colorSpace)===Qe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Oe,flipSided:x.side===Nn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:_e&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&x.extensions.multiDraw===!0||rt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ge.vertexUv1s=l.has(1),ge.vertexUv2s=l.has(2),ge.vertexUv3s=l.has(3),l.clear(),ge}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let O in x.defines)b.push(O),b.push(x.defines[O]);return x.isRawShaderMaterial===!1&&(g(b,x),m(b,x)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function E(x){let b=u[x.type],O;if(b){let C=ps[b];O=am.clone(C.uniforms)}else O=x.uniforms;return O}function R(x,b){let O=h.get(b);return O!==void 0?++O.usedTimes:(O=new PM(n,b,x,s),c.push(O),h.set(b,O)),O}function v(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function M(){a.dispose()}return{getParameters:d,getProgramCacheKey:_,getUniforms:E,acquireProgram:R,releaseProgram:v,releaseShaderCache:T,programs:c,dispose:M}}function NM(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function UM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Am(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Rm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,d,_,g,m){let E=n[t];return E===void 0?(E={id:u.id,object:u,geometry:p,material:d,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:m},n[t]=E):(E.id=u.id,E.object=u,E.geometry=p,E.material=d,E.materialVariant=o(u),E.groupOrder=_,E.renderOrder=u.renderOrder,E.z=g,E.group=m),t++,E}function l(u,p,d,_,g,m,E){E.reversedDepth===!0&&(g=-g);let R=a(u,p,d,_,g,m);d.transmission>0?i.push(R):d.transparent===!0?s.push(R):e.push(R)}function c(u,p,d,_,g,m){let E=a(u,p,d,_,g,m);d.transmission>0?i.unshift(E):d.transparent===!0?s.unshift(E):e.unshift(E)}function h(u,p){e.length>1&&e.sort(u||UM),i.length>1&&i.sort(p||Am),s.length>1&&s.sort(p||Am)}function f(){for(let u=t,p=n.length;u<p;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function FM(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Rm,n.set(i,[o])):s>=r.length?(o=new Rm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function zM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new tt,color:new re};break;case"SpotLight":e={position:new tt,direction:new tt,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new tt,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new tt,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return n[t.id]=e,e}}}function OM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function kM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function HM(n){let t=new zM,e=OM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new tt,r=new pe,o=new pe;function a(c){let h=0,f=0,u=0,p=0,d=0,_=0,g=0,m=0,E=0,R=0,v=0,T=0,M=0,x=0,b=0,O=0;c.sort(kM);for(let F=0,W=c.length;F<W;F++){let w=c[F],P=w.color,y=w.intensity,S=w.distance,L=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===er?L=w.shadow.map.texture:L=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)h+=P.r*y,f+=P.g*y,u+=P.b*y;else if(w.isSunLight){let V=t.get(w);if(V.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let G=w.shadow,B=e.get(w);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[d]=B,i.sunShadowMap[d]=L;let D=G.getViewportCount();for(let A=0;A<D;A++)i.sunShadowMatrix[_+A]=G.getMatrix(A),i.sunShadowCascade[_+A]=G._cascadeData[A];_+=D,d++}i.sun[p]=V,p++}else if(w.isDirectionalLight){let V=t.get(w);if(V.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let G=w.shadow,B=e.get(w);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,i.directionalShadow[g]=B,i.directionalShadowMap[g]=L,i.directionalShadowMatrix[g]=w.shadow.matrix,T++}i.directional[g]=V,g++}else if(w.isSpotLight){let V=t.get(w);V.position.setFromMatrixPosition(w.matrixWorld),V.color.copy(P).multiplyScalar(y),V.distance=S,V.coneCos=Math.cos(w.angle),V.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),V.decay=w.decay,i.spot[E]=V;let G=w.shadow;if(w.map&&(i.spotLightMap[b]=w.map,b++,G.updateMatrices(w),w.castShadow&&O++),i.spotLightMatrix[E]=G.matrix,w.castShadow){let B=e.get(w);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,i.spotShadow[E]=B,i.spotShadowMap[E]=L,x++}E++}else if(w.isRectAreaLight){let V=t.get(w);V.color.copy(P).multiplyScalar(y),V.halfWidth.set(w.width*.5,0,0),V.halfHeight.set(0,w.height*.5,0),i.rectArea[R]=V,R++}else if(w.isPointLight){let V=t.get(w);if(V.color.copy(w.color).multiplyScalar(w.intensity),V.distance=w.distance,V.decay=w.decay,w.castShadow){let G=w.shadow,B=e.get(w);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,B.shadowCameraNear=G.camera.near,B.shadowCameraFar=G.camera.far,i.pointShadow[m]=B,i.pointShadowMap[m]=L,i.pointShadowMatrix[m]=w.shadow.matrix,M++}i.point[m]=V,m++}else if(w.isHemisphereLight){let V=t.get(w);V.skyColor.copy(w.color).multiplyScalar(y),V.groundColor.copy(w.groundColor).multiplyScalar(y),i.hemi[v]=V,v++}}R>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ie.LTC_FLOAT_1,i.rectAreaLTC2=ie.LTC_FLOAT_2):(i.rectAreaLTC1=ie.LTC_HALF_1,i.rectAreaLTC2=ie.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let C=i.hash;(C.sunLength!==p||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==E||C.rectAreaLength!==R||C.hemiLength!==v||C.numSunShadows!==d||C.numDirectionalShadows!==T||C.numPointShadows!==M||C.numSpotShadows!==x||C.numSpotMaps!==b)&&(i.sun.length=p,i.directional.length=g,i.spot.length=E,i.rectArea.length=R,i.point.length=m,i.hemi.length=v,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-O,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=O,C.sunLength=p,C.directionalLength=g,C.pointLength=m,C.spotLength=E,C.rectAreaLength=R,C.hemiLength=v,C.numSunShadows=d,C.numDirectionalShadows=T,C.numPointShadows=M,C.numSpotShadows=x,C.numSpotMaps=b,i.version=BM++)}function l(c,h){let f=0,u=0,p=0,d=0,_=0,g=0,m=h.matrixWorldInverse;for(let E=0,R=c.length;E<R;E++){let v=c[E];if(v.isSunLight){let T=i.sun[f];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(m),f++}else if(v.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),u++}else if(v.isSpotLight){let T=i.spot[d];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let T=i.rectArea[_];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let T=i.point[p];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function Cm(n){let t=new HM(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){i.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function GM(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Cm(n),t.set(s,[a])):r>=o.length?(a=new Cm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}function YM(n,t,e){let i=new Zs,s=new Gt,r=new Gt,o=new Fe,a=new Sr,l=new Sc,c={},h=e.maxTextureSize,f={[Qs]:Nn,[Nn]:Qs,[Oe]:Oe},u=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:VM,fragmentShader:WM}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let d=new ye;d.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ae(d,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ar;let m=this.type;this.render=function(M,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===_p&&(Me("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ar);let O=n.getRenderTarget(),C=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),W=n.state;W.setBlending(Rr),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let w=m!==this.type;w&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(y=>y.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,y=M.length;P<y;P++){let S=M[P],L=S.shadow;if(L===void 0){Me("WebGLShadowMap:",S,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let V=L.getFrameExtents();s.multiply(V),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,L.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(L.camera._reversedDepth=G,L.map===null||w===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===_o){if(S.isPointLight){Me("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new qn(s.x,s.y,{format:er,type:Ei,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),L.map.texture.name=S.name+".shadowMap",L.map.depthTexture=new Xi(s.x,s.y,ci),L.map.depthTexture.name=S.name+".shadowMapDepth",L.map.depthTexture.format=as,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=gn,L.map.depthTexture.magFilter=gn}else S.isPointLight?(L.map=new Va(s.x),L.map.depthTexture=new fa(s.x,Ki)):(L.map=new qn(s.x,s.y),L.map.depthTexture=new Xi(s.x,s.y,Ki)),L.map.depthTexture.name=S.name+".shadowMap",L.map.depthTexture.format=as,this.type===Ar?(L.map.depthTexture.compareFunction=G?uf:hf,L.map.depthTexture.minFilter=Pn,L.map.depthTexture.magFilter=Pn):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=gn,L.map.depthTexture.magFilter=gn);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let B=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();S.isPointLight!==!0&&L.updateMatrices(S,b);let D=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:b.layers;for(let A=0;A<B;A++){let Q=L.getCamera(A);if(S.isPointLight){let U=L.camera,H=L.matrix,N=S.distance||U.far;N!==U.far&&(U.far=N,U.updateProjectionMatrix()),Ha.setFromMatrixPosition(S.matrixWorld),U.position.copy(Ha),Ef.copy(U.position),Ef.add(qM[A]),U.up.copy(XM[A]),U.lookAt(Ef),U.updateMatrixWorld(),H.makeTranslation(-Ha.x,-Ha.y,-Ha.z),Pm.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),L._frustum.setFromProjectionMatrix(Pm,U.coordinateSystem,U.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)n.setRenderTarget(L.map,A),n.clear();else{A===0&&(n.setRenderTarget(L.map),n.clear());let U=L.getViewport(A);o.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),W.viewport(o)}i=L.getFrustum(A),v(x,b,Q,S,D,this.type)}L.isPointLightShadow!==!0&&this.type===_o&&E(L,b),L.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(O,C,F)};function E(M,x){let b=t.update(_);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new qn(s.x,s.y,{format:er,type:Ei}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(x,null,b,u,_,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(x,null,b,p,_,null)}function R(M,x,b,O){let C=null,F=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(F!==void 0)C=F;else if(C=b.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let W=C.uuid,w=x.uuid,P=c[W];P===void 0&&(P={},c[W]=P);let y=P[w];y===void 0&&(y=C.clone(),P[w]=y,x.addEventListener("dispose",T)),C=y}if(C.visible=x.visible,C.wireframe=x.wireframe,O===_o?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:f[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let W=n.properties.get(C);W.light=b}return C}function v(M,x,b,O,C,F){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&F===_o)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let P=t.update(M),y=M.material;if(Array.isArray(y)){let S=P.groups;for(let L=0,V=S.length;L<V;L++){let G=S[L],B=y[G.materialIndex];if(B&&B.visible){let D=R(M,B,O,F);M.onBeforeShadow(n,M,x,b,P,D,G),n.renderBufferDirect(b,null,P,D,M,G),M.onAfterShadow(n,M,x,b,P,D,G)}}}else if(y.visible){let S=R(M,y,O,F);M.onBeforeShadow(n,M,x,b,P,S,null),n.renderBufferDirect(b,null,P,S,M,null),M.onAfterShadow(n,M,x,b,P,S,null)}}let w=M.children;for(let P=0,y=w.length;P<y;P++)v(w[P],x,b,O,C,F)}function T(M){M.target.removeEventListener("dispose",T);for(let b in c){let O=c[b],C=M.target.uuid;C in O&&(O[C].dispose(),delete O[C])}}}function ZM(n,t){function e(){let st=!1,Tt=new Fe,zt=null,Vt=new Fe(0,0,0,0);return{setMask:function(Xt){zt!==Xt&&!st&&(n.colorMask(Xt,Xt,Xt,Xt),zt=Xt)},setLocked:function(Xt){st=Xt},setClear:function(Xt,jt,_e,kt,Ae){Ae===!0&&(Xt*=kt,jt*=kt,_e*=kt),Tt.set(Xt,jt,_e,kt),Vt.equals(Tt)===!1&&(n.clearColor(Xt,jt,_e,kt),Vt.copy(Tt))},reset:function(){st=!1,zt=null,Vt.set(-1,0,0,0)}}}function i(){let st=!1,Tt=!1,zt=null,Vt=null,Xt=null;return{setReversed:function(jt){if(Tt!==jt){let _e=t.get("EXT_clip_control");jt?_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT):_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT),Tt=jt;let kt=Xt;Xt=null,this.setClear(kt)}},getReversed:function(){return Tt},setTest:function(jt){jt?k(n.DEPTH_TEST):Y(n.DEPTH_TEST)},setMask:function(jt){zt!==jt&&!st&&(n.depthMask(jt),zt=jt)},setFunc:function(jt){if(Tt&&(jt=Qp[jt]),Vt!==jt){switch(jt){case Jl:n.depthFunc(n.NEVER);break;case jl:n.depthFunc(n.ALWAYS);break;case Ql:n.depthFunc(n.LESS);break;case so:n.depthFunc(n.LEQUAL);break;case tc:n.depthFunc(n.EQUAL);break;case ec:n.depthFunc(n.GEQUAL);break;case nc:n.depthFunc(n.GREATER);break;case ic:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Vt=jt}},setLocked:function(jt){st=jt},setClear:function(jt){Xt!==jt&&(Xt=jt,Tt&&(jt=1-jt),n.clearDepth(jt))},reset:function(){st=!1,zt=null,Vt=null,Xt=null,Tt=!1}}}function s(){let st=!1,Tt=null,zt=null,Vt=null,Xt=null,jt=null,_e=null,kt=null,Ae=null;return{setTest:function(ge){st||(ge?k(n.STENCIL_TEST):Y(n.STENCIL_TEST))},setMask:function(ge){Tt!==ge&&!st&&(n.stencilMask(ge),Tt=ge)},setFunc:function(ge,Kt,Re){(zt!==ge||Vt!==Kt||Xt!==Re)&&(n.stencilFunc(ge,Kt,Re),zt=ge,Vt=Kt,Xt=Re)},setOp:function(ge,Kt,Re){(jt!==ge||_e!==Kt||kt!==Re)&&(n.stencilOp(ge,Kt,Re),jt=ge,_e=Kt,kt=Re)},setLocked:function(ge){st=ge},setClear:function(ge){Ae!==ge&&(n.clearStencil(ge),Ae=ge)},reset:function(){st=!1,Tt=null,zt=null,Vt=null,Xt=null,jt=null,_e=null,kt=null,Ae=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,d=[],_=null,g=!1,m=null,E=null,R=null,v=null,T=null,M=null,x=null,b=new re(0,0,0),O=0,C=!1,F=null,W=null,w=null,P=null,y=null,S=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,V=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(G)[1]),L=V>=1):G.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),L=V>=2);let B=null,D={},A=n.getParameter(n.SCISSOR_BOX),Q=n.getParameter(n.VIEWPORT),U=new Fe().fromArray(A),H=new Fe().fromArray(Q);function N(st,Tt,zt,Vt){let Xt=new Uint8Array(4),jt=n.createTexture();n.bindTexture(st,jt),n.texParameteri(st,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(st,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let _e=0;_e<zt;_e++)st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?n.texImage3D(Tt,0,n.RGBA,1,1,Vt,0,n.RGBA,n.UNSIGNED_BYTE,Xt):n.texImage2D(Tt+_e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Xt);return jt}let K={};K[n.TEXTURE_2D]=N(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=N(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=N(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=N(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),k(n.DEPTH_TEST),o.setFunc(so),at(!1),xt(Xu),k(n.CULL_FACE),ft(Rr);function k(st){h[st]!==!0&&(n.enable(st),h[st]=!0)}function Y(st){h[st]!==!1&&(n.disable(st),h[st]=!1)}function rt(st,Tt){return st===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===Tt&&u[n.READ_FRAMEBUFFER]===Tt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Tt),u[n.DRAW_FRAMEBUFFER]=Tt,u[n.READ_FRAMEBUFFER]=Tt,!0):u[st]===Tt?!1:(n.bindFramebuffer(st,Tt),u[st]=Tt,!0)}function X(st){return st===n.FRAMEBUFFER&&(st=n.DRAW_FRAMEBUFFER),u[st]||null}function nt(st,Tt){let zt=d,Vt=!1;if(st){zt=p.get(Tt),zt===void 0&&(zt=[],p.set(Tt,zt));let Xt=st.textures;if(zt.length!==Xt.length||zt[0]!==n.COLOR_ATTACHMENT0){for(let jt=0,_e=Xt.length;jt<_e;jt++)zt[jt]=n.COLOR_ATTACHMENT0+jt;zt.length=Xt.length,Vt=!0}}else zt[0]!==n.BACK&&(zt[0]=n.BACK,Vt=!0);Vt&&n.drawBuffers(zt)}function it(st){return _!==st?(n.useProgram(st),_=st,!0):!1}let et={[Cr]:n.FUNC_ADD,[Mp]:n.FUNC_SUBTRACT,[bp]:n.FUNC_REVERSE_SUBTRACT};et[Sp]=n.MIN,et[Ep]=n.MAX;let mt={[wp]:n.ZERO,[Tp]:n.ONE,[Ap]:n.SRC_COLOR,[Ku]:n.SRC_ALPHA,[Dp]:n.SRC_ALPHA_SATURATE,[Ip]:n.DST_COLOR,[Cp]:n.DST_ALPHA,[Rp]:n.ONE_MINUS_SRC_COLOR,[$u]:n.ONE_MINUS_SRC_ALPHA,[Lp]:n.ONE_MINUS_DST_COLOR,[Pp]:n.ONE_MINUS_DST_ALPHA,[Np]:n.CONSTANT_COLOR,[Up]:n.ONE_MINUS_CONSTANT_COLOR,[Fp]:n.CONSTANT_ALPHA,[zp]:n.ONE_MINUS_CONSTANT_ALPHA};function ft(st,Tt,zt,Vt,Xt,jt,_e,kt,Ae,ge){if(st===Rr){g===!0&&(Y(n.BLEND),g=!1);return}if(g===!1&&(k(n.BLEND),g=!0),st!==yp){if(st!==m||ge!==C){if((E!==Cr||T!==Cr)&&(n.blendEquation(n.FUNC_ADD),E=Cr,T=Cr),ge)switch(st){case yo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ps:n.blendFunc(n.ONE,n.ONE);break;case Yu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Se("WebGLState: Invalid blending: ",st);break}else switch(st){case yo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ps:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Yu:Se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zu:Se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Se("WebGLState: Invalid blending: ",st);break}R=null,v=null,M=null,x=null,b.set(0,0,0),O=0,m=st,C=ge}return}Xt=Xt||Tt,jt=jt||zt,_e=_e||Vt,(Tt!==E||Xt!==T)&&(n.blendEquationSeparate(et[Tt],et[Xt]),E=Tt,T=Xt),(zt!==R||Vt!==v||jt!==M||_e!==x)&&(n.blendFuncSeparate(mt[zt],mt[Vt],mt[jt],mt[_e]),R=zt,v=Vt,M=jt,x=_e),(kt.equals(b)===!1||Ae!==O)&&(n.blendColor(kt.r,kt.g,kt.b,Ae),b.copy(kt),O=Ae),m=st,C=!1}function Mt(st,Tt){st.side===Oe?Y(n.CULL_FACE):k(n.CULL_FACE);let zt=st.side===Nn;Tt&&(zt=!zt),at(zt),st.blending===yo&&st.transparent===!1?ft(Rr):ft(st.blending,st.blendEquation,st.blendSrc,st.blendDst,st.blendEquationAlpha,st.blendSrcAlpha,st.blendDstAlpha,st.blendColor,st.blendAlpha,st.premultipliedAlpha),o.setFunc(st.depthFunc),o.setTest(st.depthTest),o.setMask(st.depthWrite),r.setMask(st.colorWrite);let Vt=st.stencilWrite;a.setTest(Vt),Vt&&(a.setMask(st.stencilWriteMask),a.setFunc(st.stencilFunc,st.stencilRef,st.stencilFuncMask),a.setOp(st.stencilFail,st.stencilZFail,st.stencilZPass)),Nt(st.polygonOffset,st.polygonOffsetFactor,st.polygonOffsetUnits),st.alphaToCoverage===!0?k(n.SAMPLE_ALPHA_TO_COVERAGE):Y(n.SAMPLE_ALPHA_TO_COVERAGE)}function at(st){F!==st&&(st?n.frontFace(n.CW):n.frontFace(n.CCW),F=st)}function xt(st){st!==xp?(k(n.CULL_FACE),st!==W&&(st===Xu?n.cullFace(n.BACK):st===vp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Y(n.CULL_FACE),W=st}function pt(st){st!==w&&(L&&n.lineWidth(st),w=st)}function Nt(st,Tt,zt){st?(k(n.POLYGON_OFFSET_FILL),(P!==Tt||y!==zt)&&(P=Tt,y=zt,o.getReversed()&&(Tt=-Tt,zt=-zt),n.polygonOffset(Tt,zt))):Y(n.POLYGON_OFFSET_FILL)}function St(st){st?k(n.SCISSOR_TEST):Y(n.SCISSOR_TEST)}function Ht(st){st===void 0&&(st=n.TEXTURE0+S-1),B!==st&&(n.activeTexture(st),B=st)}function J(st,Tt,zt){zt===void 0&&(B===null?zt=n.TEXTURE0+S-1:zt=B);let Vt=D[zt];Vt===void 0&&(Vt={type:void 0,texture:void 0},D[zt]=Vt),(Vt.type!==st||Vt.texture!==Tt)&&(B!==zt&&(n.activeTexture(zt),B=zt),n.bindTexture(st,Tt||K[st]),Vt.type=st,Vt.texture=Tt)}function Wt(){let st=D[B];st!==void 0&&st.type!==void 0&&(n.bindTexture(st.type,null),st.type=void 0,st.texture=void 0)}function Bt(){try{n.compressedTexImage2D(...arguments)}catch(st){Se("WebGLState:",st)}}function Lt(){try{n.compressedTexImage3D(...arguments)}catch(st){Se("WebGLState:",st)}}function At(){try{n.texSubImage2D(...arguments)}catch(st){Se("WebGLState:",st)}}function se(){try{n.texSubImage3D(...arguments)}catch(st){Se("WebGLState:",st)}}function Ct(){try{n.compressedTexSubImage2D(...arguments)}catch(st){Se("WebGLState:",st)}}function te(){try{n.compressedTexSubImage3D(...arguments)}catch(st){Se("WebGLState:",st)}}function q(){try{n.texStorage2D(...arguments)}catch(st){Se("WebGLState:",st)}}function I(){try{n.texStorage3D(...arguments)}catch(st){Se("WebGLState:",st)}}function lt(){try{n.texImage2D(...arguments)}catch(st){Se("WebGLState:",st)}}function It(){try{n.texImage3D(...arguments)}catch(st){Se("WebGLState:",st)}}function j(st){return f[st]!==void 0?f[st]:n.getParameter(st)}function dt(st,Tt){f[st]!==Tt&&(n.pixelStorei(st,Tt),f[st]=Tt)}function _t(st){U.equals(st)===!1&&(n.scissor(st.x,st.y,st.z,st.w),U.copy(st))}function ht(st){H.equals(st)===!1&&(n.viewport(st.x,st.y,st.z,st.w),H.copy(st))}function yt(st,Tt){let zt=c.get(Tt);zt===void 0&&(zt=new WeakMap,c.set(Tt,zt));let Vt=zt.get(st);Vt===void 0&&(Vt=n.getUniformBlockIndex(Tt,st.name),n.uniformBlockBinding(Tt,Vt,Vt),zt.set(st,Vt))}function Pt(st,Tt,zt){let Xt=c.get(Tt).get(st);l[Xt]!==zt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Xt,zt),l[Xt]=zt)}function $t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},B=null,D={},u={},l={},p=new WeakMap,d=[],_=null,g=!1,m=null,E=null,R=null,v=null,T=null,M=null,x=null,b=new re(0,0,0),O=0,C=!1,F=null,W=null,w=null,P=null,y=null,U.set(0,0,n.canvas.width,n.canvas.height),H.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:k,disable:Y,bindFramebuffer:rt,getBoundFramebuffer:X,drawBuffers:nt,useProgram:it,setBlending:ft,setMaterial:Mt,setFlipSided:at,setCullFace:xt,setLineWidth:pt,setPolygonOffset:Nt,setScissorTest:St,activeTexture:Ht,bindTexture:J,unbindTexture:Wt,compressedTexImage2D:Bt,compressedTexImage3D:Lt,texImage2D:lt,texImage3D:It,pixelStorei:dt,getParameter:j,updateUBOMapping:yt,uniformBlockBinding:Pt,texStorage2D:q,texStorage3D:I,texSubImage2D:At,texSubImage3D:se,compressedTexSubImage2D:Ct,compressedTexSubImage3D:te,scissor:_t,viewport:ht,reset:$t}}function KM(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Gt,h=new WeakMap,f=new Set,u,p=new WeakMap,d=new Set,_=new FinalizationRegistry(q=>d.delete(q)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(q,I){return g?new OffscreenCanvas(q,I):aa("canvas")}function E(q,I,lt){let It=1,j=te(q);if((j.width>lt||j.height>lt)&&(It=lt/Math.max(j.width,j.height)),It<1)if(typeof HTMLImageElement<"u"&&q instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&q instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&q instanceof ImageBitmap||typeof VideoFrame<"u"&&q instanceof VideoFrame){let dt=Math.floor(It*j.width),_t=Math.floor(It*j.height);u===void 0&&(u=m(dt,_t));let ht=I?m(dt,_t):u;return ht.width=dt,ht.height=_t,ht.getContext("2d").drawImage(q,0,0,dt,_t),Me("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+dt+"x"+_t+")."),ht}else return"data"in q&&Me("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),q;return q}function R(q){return q.type===ci&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:q.generateMipmaps}function v(q){n.generateMipmap(q)}function T(q){return q.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:q.isWebGL3DRenderTarget?n.TEXTURE_3D:q.isWebGLArrayRenderTarget||q.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(q,I,lt,It,j,dt=!1){if(q!==null){if(n[q]!==void 0)return n[q];Me("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+q+"'")}let _t;It&&(_t=t.get("EXT_texture_norm16"),_t||Me("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=I;if(I===n.RED&&(lt===n.FLOAT&&(ht=n.R32F),lt===n.HALF_FLOAT&&(ht=n.R16F),lt===n.UNSIGNED_BYTE&&(ht=n.R8),lt===n.UNSIGNED_SHORT&&_t&&(ht=_t.R16_EXT),lt===n.SHORT&&_t&&(ht=_t.R16_SNORM_EXT)),I===n.RED_INTEGER&&(lt===n.UNSIGNED_BYTE&&(ht=n.R8UI),lt===n.UNSIGNED_SHORT&&(ht=n.R16UI),lt===n.UNSIGNED_INT&&(ht=n.R32UI),lt===n.BYTE&&(ht=n.R8I),lt===n.SHORT&&(ht=n.R16I),lt===n.INT&&(ht=n.R32I)),I===n.RG&&(lt===n.FLOAT&&(ht=n.RG32F),lt===n.HALF_FLOAT&&(ht=n.RG16F),lt===n.UNSIGNED_BYTE&&(ht=n.RG8),lt===n.UNSIGNED_SHORT&&_t&&(ht=_t.RG16_EXT),lt===n.SHORT&&_t&&(ht=_t.RG16_SNORM_EXT)),I===n.RG_INTEGER&&(lt===n.UNSIGNED_BYTE&&(ht=n.RG8UI),lt===n.UNSIGNED_SHORT&&(ht=n.RG16UI),lt===n.UNSIGNED_INT&&(ht=n.RG32UI),lt===n.BYTE&&(ht=n.RG8I),lt===n.SHORT&&(ht=n.RG16I),lt===n.INT&&(ht=n.RG32I)),I===n.RGB_INTEGER&&(lt===n.UNSIGNED_BYTE&&(ht=n.RGB8UI),lt===n.UNSIGNED_SHORT&&(ht=n.RGB16UI),lt===n.UNSIGNED_INT&&(ht=n.RGB32UI),lt===n.BYTE&&(ht=n.RGB8I),lt===n.SHORT&&(ht=n.RGB16I),lt===n.INT&&(ht=n.RGB32I)),I===n.RGBA_INTEGER&&(lt===n.UNSIGNED_BYTE&&(ht=n.RGBA8UI),lt===n.UNSIGNED_SHORT&&(ht=n.RGBA16UI),lt===n.UNSIGNED_INT&&(ht=n.RGBA32UI),lt===n.BYTE&&(ht=n.RGBA8I),lt===n.SHORT&&(ht=n.RGBA16I),lt===n.INT&&(ht=n.RGBA32I)),I===n.RGB&&(lt===n.UNSIGNED_SHORT&&_t&&(ht=_t.RGB16_EXT),lt===n.SHORT&&_t&&(ht=_t.RGB16_SNORM_EXT),lt===n.UNSIGNED_INT_5_9_9_9_REV&&(ht=n.RGB9_E5),lt===n.UNSIGNED_INT_10F_11F_11F_REV&&(ht=n.R11F_G11F_B10F)),I===n.RGBA){let yt=dt?oa:He.getTransfer(j);lt===n.FLOAT&&(ht=n.RGBA32F),lt===n.HALF_FLOAT&&(ht=n.RGBA16F),lt===n.UNSIGNED_BYTE&&(ht=yt===Qe?n.SRGB8_ALPHA8:n.RGBA8),lt===n.UNSIGNED_SHORT&&_t&&(ht=_t.RGBA16_EXT),lt===n.SHORT&&_t&&(ht=_t.RGBA16_SNORM_EXT),lt===n.UNSIGNED_SHORT_4_4_4_4&&(ht=n.RGBA4),lt===n.UNSIGNED_SHORT_5_5_5_1&&(ht=n.RGB5_A1)}return(ht===n.R16F||ht===n.R32F||ht===n.RG16F||ht===n.RG32F||ht===n.RGBA16F||ht===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function x(q,I){let lt;return q?I===null||I===Ki||I===Ls?lt=n.DEPTH24_STENCIL8:I===ci?lt=n.DEPTH32F_STENCIL8:I===Mo&&(lt=n.DEPTH24_STENCIL8,Me("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Ki||I===Ls?lt=n.DEPTH_COMPONENT24:I===ci?lt=n.DEPTH_COMPONENT32F:I===Mo&&(lt=n.DEPTH_COMPONENT16),lt}function b(q,I){return R(q)===!0||q.isFramebufferTexture&&q.minFilter!==gn&&q.minFilter!==Pn?Math.log2(Math.max(I.width,I.height))+1:q.mipmaps.length>0?q.mipmaps.length:q.isCompressedTexture&&Array.isArray(q.image)?I.mipmaps.length:1}function O(q){let I=new WeakRef(q);i.get(q).__ref=I,d.add(I),_.register(q,I,I)}function C(q){let I=i.get(q).__ref;I!==void 0&&(d.delete(I),_.unregister(I))}function F(q){w(q.target)}function W(q){P(q.target)}function w(q){q.removeEventListener("dispose",F),C(q),S(q),q.isVideoTexture&&h.delete(q),q.isHTMLTexture&&f.delete(q)}function P(q){q.removeEventListener("dispose",W),C(q),V(q)}function y(){for(let q of d){let I=q.deref();I!==void 0&&(I.isRenderTarget===!0?P(I):w(I))}d.clear(),f.clear()}function S(q){let I=i.get(q);if(I.__webglInit===void 0)return;let lt=q.source,It=p.get(lt);if(It){let j=It[I.__cacheKey];j.usedTimes--,j.usedTimes===0&&L(q),Object.keys(It).length===0&&p.delete(lt)}i.remove(q)}function L(q){let I=i.get(q);n.deleteTexture(I.__webglTexture);let lt=q.source,It=p.get(lt);delete It[I.__cacheKey],o.memory.textures--}function V(q){let I=i.get(q);I.__depthDisposeCallback&&I.__depthDisposeCallback();let lt=q.depthTexture;if(lt&&lt.renderTarget===q&&w(lt),q.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(I.__webglFramebuffer[j]))for(let dt=0;dt<I.__webglFramebuffer[j].length;dt++)n.deleteFramebuffer(I.__webglFramebuffer[j][dt]);else n.deleteFramebuffer(I.__webglFramebuffer[j]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[j])}else{if(Array.isArray(I.__webglFramebuffer))for(let j=0;j<I.__webglFramebuffer.length;j++)n.deleteFramebuffer(I.__webglFramebuffer[j]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let j=0;j<I.__webglColorRenderbuffer.length;j++)I.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[j]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let It=q.textures;for(let j=0,dt=It.length;j<dt;j++){let _t=i.get(It[j]);_t.__webglTexture&&(n.deleteTexture(_t.__webglTexture),o.memory.textures--),i.remove(It[j])}i.remove(q)}let G=0;function B(){G=0}function D(){return G}function A(q){G=q}function Q(){let q=G;return q>=s.maxTextures&&Me("WebGLTextures: Trying to use "+(q+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,q}function U(q){let I=[];return I.push(q.wrapS),I.push(q.wrapT),I.push(q.wrapR||0),I.push(q.magFilter),I.push(q.minFilter),I.push(q.anisotropy),I.push(q.internalFormat),I.push(q.format),I.push(q.type),I.push(q.generateMipmaps),I.push(q.mipmapsAutoUpdate),I.push(q.premultiplyAlpha),I.push(q.flipY),I.push(q.unpackAlignment),I.push(q.colorSpace),I.join()}function H(q,I){let lt=i.get(q);if(q.isVideoTexture&&se(q),q.isRenderTargetTexture===!1&&q.isExternalTexture!==!0&&q.version>0&&lt.__version!==q.version){let It=q.image;if(It===null)Me("WebGLRenderer: Texture marked for update but no image data found.");else if(It.complete===!1)Me("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(lt,q,I);return}}else q.isExternalTexture&&(lt.__webglTexture=q.sourceTexture?q.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,lt.__webglTexture,n.TEXTURE0+I)}function N(q,I){let lt=i.get(q);if(q.isRenderTargetTexture===!1&&q.version>0&&lt.__version!==q.version){ft(lt,q,I);return}else q.isExternalTexture&&(lt.__webglTexture=q.sourceTexture?q.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,lt.__webglTexture,n.TEXTURE0+I)}function K(q,I){let lt=i.get(q);if(q.isRenderTargetTexture===!1&&q.version>0&&lt.__version!==q.version){ft(lt,q,I);return}e.bindTexture(n.TEXTURE_3D,lt.__webglTexture,n.TEXTURE0+I)}function k(q,I){let lt=i.get(q);if(q.version>0&&lt.__version!==q.version){Mt(lt,q,I);return}e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture,n.TEXTURE0+I)}let Y={[As]:n.REPEAT,[os]:n.CLAMP_TO_EDGE,[sc]:n.MIRRORED_REPEAT},rt={[gn]:n.NEAREST,[Fc]:n.NEAREST_MIPMAP_NEAREST,[rf]:n.NEAREST_MIPMAP_LINEAR,[Pn]:n.LINEAR,[kp]:n.LINEAR_MIPMAP_NEAREST,[jn]:n.LINEAR_MIPMAP_LINEAR},X={[Wp]:n.NEVER,[ff]:n.ALWAYS,[qp]:n.LESS,[hf]:n.LEQUAL,[Xp]:n.EQUAL,[uf]:n.GEQUAL,[Yp]:n.GREATER,[Zp]:n.NOTEQUAL};function nt(q,I){let lt=I.magFilter,It=I.minFilter;if(I.type===ci&&I.format!==as&&I.format!==Fi&&t.has("OES_texture_float_linear")===!1&&((lt!==gn||It!==gn&&It!==Fc)&&Ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),lt=gn,It=It!==gn&&It!==Pn&&I.mipmaps.length>0?Fc:gn),n.texParameteri(q,n.TEXTURE_WRAP_S,Y[I.wrapS]),n.texParameteri(q,n.TEXTURE_WRAP_T,Y[I.wrapT]),(q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY)&&n.texParameteri(q,n.TEXTURE_WRAP_R,Y[I.wrapR]),n.texParameteri(q,n.TEXTURE_MAG_FILTER,rt[lt]),n.texParameteri(q,n.TEXTURE_MIN_FILTER,rt[It]),I.compareFunction&&(n.texParameteri(q,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(q,n.TEXTURE_COMPARE_FUNC,X[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===gn||I.minFilter!==rf&&I.minFilter!==jn||I.type===ci&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");n.texParameterf(q,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function it(q,I){let lt=!1;q.__webglInit===void 0&&(q.__webglInit=!0,I.addEventListener("dispose",F),O(I));let It=I.source,j=p.get(It);j===void 0&&(j={},p.set(It,j));let dt=U(I);if(dt!==q.__cacheKey){j[dt]===void 0&&(j[dt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,lt=!0),j[dt].usedTimes++;let _t=j[q.__cacheKey];_t!==void 0&&(j[q.__cacheKey].usedTimes--,_t.usedTimes===0&&L(I)),q.__cacheKey=dt,q.__webglTexture=j[dt].texture}return lt}function et(q,I,lt){return Math.floor(Math.floor(q/lt)/I)}function mt(q,I,lt,It){let dt=q.updateRanges;if(dt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,lt,It,I.data);else{dt.sort(($t,st)=>$t.start-st.start);let _t=0;for(let $t=1;$t<dt.length;$t++){let st=dt[_t],Tt=dt[$t],zt=st.start+st.count,Vt=et(Tt.start,I.width,4),Xt=et(st.start,I.width,4);Tt.start<=zt+1&&Vt===Xt&&et(Tt.start+Tt.count-1,I.width,4)===Vt?st.count=Math.max(st.count,Tt.start+Tt.count-st.start):(++_t,dt[_t]=Tt)}dt.length=_t+1;let ht=e.getParameter(n.UNPACK_ROW_LENGTH),yt=e.getParameter(n.UNPACK_SKIP_PIXELS),Pt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let $t=0,st=dt.length;$t<st;$t++){let Tt=dt[$t],zt=Math.floor(Tt.start/4),Vt=Math.ceil(Tt.count/4),Xt=zt%I.width,jt=Math.floor(zt/I.width),_e=Vt,kt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Xt),e.pixelStorei(n.UNPACK_SKIP_ROWS,jt),e.texSubImage2D(n.TEXTURE_2D,0,Xt,jt,_e,kt,lt,It,I.data)}q.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ht),e.pixelStorei(n.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Pt)}}function ft(q,I,lt){let It=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(It=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(It=n.TEXTURE_3D);let j=it(q,I),dt=I.source;e.bindTexture(It,q.__webglTexture,n.TEXTURE0+lt);let _t=i.get(dt);if(dt.version!==_t.__version||j===!0){if(e.activeTexture(n.TEXTURE0+lt),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let kt=He.getPrimaries(He.workingColorSpace),Ae=I.colorSpace===zi?null:He.getPrimaries(I.colorSpace),ge=I.colorSpace===zi||kt===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge)}e.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment);let yt=E(I.image,!1,s.maxTextureSize);yt=Ct(I,yt);let Pt=r.convert(I.format,I.colorSpace),$t=r.convert(I.type),st=M(I.internalFormat,Pt,$t,I.normalized,I.colorSpace,I.isVideoTexture);nt(It,I);let Tt,zt=I.mipmaps,Vt=I.isVideoTexture!==!0,Xt=_t.__version===void 0||j===!0,jt=dt.dataReady,_e=b(I,yt);if(I.isDepthTexture)st=x(I.format===Fi,I.type),Xt&&(Vt?e.texStorage2D(n.TEXTURE_2D,1,st,yt.width,yt.height):e.texImage2D(n.TEXTURE_2D,0,st,yt.width,yt.height,0,Pt,$t,null));else if(I.isDataTexture)if(zt.length>0){Vt&&Xt&&e.texStorage2D(n.TEXTURE_2D,_e,st,zt[0].width,zt[0].height);for(let kt=0,Ae=zt.length;kt<Ae;kt++)Tt=zt[kt],Vt?jt&&e.texSubImage2D(n.TEXTURE_2D,kt,0,0,Tt.width,Tt.height,Pt,$t,Tt.data):e.texImage2D(n.TEXTURE_2D,kt,st,Tt.width,Tt.height,0,Pt,$t,Tt.data);I.generateMipmaps=!1}else Vt?(Xt&&e.texStorage2D(n.TEXTURE_2D,_e,st,yt.width,yt.height),jt&&mt(I,yt,Pt,$t)):e.texImage2D(n.TEXTURE_2D,0,st,yt.width,yt.height,0,Pt,$t,yt.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Vt&&Xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_e,st,zt[0].width,zt[0].height,yt.depth);for(let kt=0,Ae=zt.length;kt<Ae;kt++)if(Tt=zt[kt],I.format!==wi)if(Pt!==null)if(Vt){if(jt)if(I.layerUpdates.size>0){let ge=Mf(Tt.width,Tt.height,I.format,I.type);for(let Kt of I.layerUpdates){let Re=Tt.data.subarray(Kt*ge/Tt.data.BYTES_PER_ELEMENT,(Kt+1)*ge/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,kt,0,0,Kt,Tt.width,Tt.height,1,Pt,Re)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,kt,0,0,0,Tt.width,Tt.height,yt.depth,Pt,Tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,kt,st,Tt.width,Tt.height,yt.depth,0,Tt.data,0,0);else Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?jt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,kt,0,0,0,Tt.width,Tt.height,yt.depth,Pt,$t,Tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,kt,st,Tt.width,Tt.height,yt.depth,0,Pt,$t,Tt.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{Vt&&Xt&&e.texStorage2D(n.TEXTURE_2D,_e,st,zt[0].width,zt[0].height);for(let kt=0,Ae=zt.length;kt<Ae;kt++)Tt=zt[kt],I.format!==wi?Pt!==null?Vt?jt&&e.compressedTexSubImage2D(n.TEXTURE_2D,kt,0,0,Tt.width,Tt.height,Pt,Tt.data):e.compressedTexImage2D(n.TEXTURE_2D,kt,st,Tt.width,Tt.height,0,Tt.data):Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?jt&&e.texSubImage2D(n.TEXTURE_2D,kt,0,0,Tt.width,Tt.height,Pt,$t,Tt.data):e.texImage2D(n.TEXTURE_2D,kt,st,Tt.width,Tt.height,0,Pt,$t,Tt.data)}else if(I.isDataArrayTexture)if(Vt){if(Xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_e,st,yt.width,yt.height,yt.depth),jt)if(I.layerUpdates.size>0){let kt=Mf(yt.width,yt.height,I.format,I.type);for(let Ae of I.layerUpdates){let ge=yt.data.subarray(Ae*kt/yt.data.BYTES_PER_ELEMENT,(Ae+1)*kt/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ae,yt.width,yt.height,1,Pt,$t,ge)}I.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Pt,$t,yt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,st,yt.width,yt.height,yt.depth,0,Pt,$t,yt.data);else if(I.isData3DTexture)Vt?(Xt&&e.texStorage3D(n.TEXTURE_3D,_e,st,yt.width,yt.height,yt.depth),jt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Pt,$t,yt.data)):e.texImage3D(n.TEXTURE_3D,0,st,yt.width,yt.height,yt.depth,0,Pt,$t,yt.data);else if(I.isFramebufferTexture){if(Xt)if(Vt)e.texStorage2D(n.TEXTURE_2D,_e,st,yt.width,yt.height);else{let kt=yt.width,Ae=yt.height;for(let ge=0;ge<_e;ge++)e.texImage2D(n.TEXTURE_2D,ge,st,kt,Ae,0,Pt,$t,null),kt>>=1,Ae>>=1}}else if(I.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let kt=n.canvas;if(kt.getAttribute("content")!=="drawable"&&kt.setAttribute("content","drawable"),yt.hasAttribute("drawable")||yt.setAttribute("drawable",""),yt.parentNode!==kt){kt.appendChild(yt),f.add(I),kt.onpaint=Re=>{let dn=Re.changedElements;for(let xi of f)dn.includes(xi.image)&&(xi.needsUpdate=!0)},kt.requestPaint();return}let Ae;try{Ae=kt.getElementImageDefaultSize(yt)}catch(Re){if(Re.name!=="InvalidStateError")throw Re;kt.requestPaint();return}let ge=Math.ceil(Ae.width),Kt=Math.ceil(Ae.height);if(ge===0||Kt===0)return;(Xt||q.__width!==ge||q.__height!==Kt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ge,Kt,0,n.RGBA,n.UNSIGNED_BYTE,null),q.__width=ge,q.__height=Kt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,yt,{width:ge,height:Kt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(zt.length>0){if(Vt&&Xt){let kt=te(zt[0]);e.texStorage2D(n.TEXTURE_2D,_e,st,kt.width,kt.height)}for(let kt=0,Ae=zt.length;kt<Ae;kt++)Tt=zt[kt],Vt?jt&&e.texSubImage2D(n.TEXTURE_2D,kt,0,0,Pt,$t,Tt):e.texImage2D(n.TEXTURE_2D,kt,st,Pt,$t,Tt);I.generateMipmaps=!1}else if(Vt){if(Xt){let kt=te(yt);e.texStorage2D(n.TEXTURE_2D,_e,st,kt.width,kt.height)}jt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Pt,$t,yt)}else e.texImage2D(n.TEXTURE_2D,0,st,Pt,$t,yt);R(I)&&I.mipmapsAutoUpdate===!0&&v(It),_t.__version=dt.version,I.onUpdate&&I.onUpdate(I)}q.__version=I.version}function Mt(q,I,lt){if(I.image.length!==6)return;let It=it(q,I),j=I.source;e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+lt);let dt=i.get(j);if(j.version!==dt.__version||It===!0){e.activeTexture(n.TEXTURE0+lt);let _t=He.getPrimaries(He.workingColorSpace),ht=I.colorSpace===zi?null:He.getPrimaries(I.colorSpace),yt=I.colorSpace===zi||_t===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Pt=I.isCompressedTexture||I.image[0].isCompressedTexture,$t=I.image[0]&&I.image[0].isDataTexture,st=[];for(let Kt=0;Kt<6;Kt++)!Pt&&!$t?st[Kt]=E(I.image[Kt],!0,s.maxCubemapSize):st[Kt]=$t?I.image[Kt].image:I.image[Kt],st[Kt]=Ct(I,st[Kt]);let Tt=st[0],zt=r.convert(I.format,I.colorSpace),Vt=r.convert(I.type),Xt=M(I.internalFormat,zt,Vt,I.normalized,I.colorSpace),jt=I.isVideoTexture!==!0,_e=dt.__version===void 0||It===!0,kt=j.dataReady,Ae=b(I,Tt);nt(n.TEXTURE_CUBE_MAP,I);let ge;if(I.isDepthTexture){if(Xt=x(I.format===Fi,I.type),_e)if(jt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Xt,Tt.width,Tt.height);else for(let Kt=0;Kt<6;Kt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,0,Xt,Tt.width,Tt.height,0,zt,Vt,null)}else if(Pt){jt&&_e&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,Xt,Tt.width,Tt.height);for(let Kt=0;Kt<6;Kt++){ge=st[Kt].mipmaps;for(let Re=0;Re<ge.length;Re++){let dn=ge[Re];I.format!==wi?zt!==null?jt?kt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,Re,0,0,dn.width,dn.height,zt,dn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,Re,Xt,dn.width,dn.height,0,dn.data):Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?kt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,Re,0,0,dn.width,dn.height,zt,Vt,dn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,Re,Xt,dn.width,dn.height,0,zt,Vt,dn.data)}}}else{if(ge=I.mipmaps,jt&&_e){ge.length>0&&Ae++;let Kt=te(st[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,Xt,Kt.width,Kt.height)}for(let Kt=0;Kt<6;Kt++)if($t){jt?kt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,0,0,0,st[Kt].width,st[Kt].height,zt,Vt,st[Kt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,0,Xt,st[Kt].width,st[Kt].height,0,zt,Vt,st[Kt].data);for(let Re=0;Re<ge.length;Re++){let xi=ge[Re].image[Kt].image;jt?kt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,Re+1,0,0,xi.width,xi.height,zt,Vt,xi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,Re+1,Xt,xi.width,xi.height,0,zt,Vt,xi.data)}}else{jt?kt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,0,0,0,zt,Vt,st[Kt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,0,Xt,zt,Vt,st[Kt]);for(let Re=0;Re<ge.length;Re++){let dn=ge[Re];jt?kt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,Re+1,0,0,zt,Vt,dn.image[Kt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,Re+1,Xt,zt,Vt,dn.image[Kt])}}}R(I)&&I.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),dt.__version=j.version,I.onUpdate&&I.onUpdate(I)}q.__version=I.version}function at(q,I,lt,It,j,dt){let _t=r.convert(lt.format,lt.colorSpace),ht=r.convert(lt.type),yt=M(lt.internalFormat,_t,ht,lt.normalized,lt.colorSpace),Pt=i.get(I),$t=i.get(lt);if($t.__renderTarget=I,!Pt.__hasExternalTextures){let st=Math.max(1,I.width>>dt),Tt=Math.max(1,I.height>>dt);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,dt,yt,st,Tt,I.depth,0,_t,ht,null):e.texImage2D(j,dt,yt,st,Tt,0,_t,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,q),At(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,It,j,$t.__webglTexture,0,Lt(I)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,It,j,$t.__webglTexture,dt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(q,I,lt){if(n.bindRenderbuffer(n.RENDERBUFFER,q),I.depthBuffer){let It=I.depthTexture,j=It&&It.isDepthTexture?It.type:null,dt=x(I.stencilBuffer,j),_t=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;At(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt(I),dt,I.width,I.height):lt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt(I),dt,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,dt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,q)}else{let It=I.textures;for(let j=0;j<It.length;j++){let dt=It[j],_t=r.convert(dt.format,dt.colorSpace),ht=r.convert(dt.type),yt=M(dt.internalFormat,_t,ht,dt.normalized,dt.colorSpace);At(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt(I),yt,I.width,I.height):lt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt(I),yt,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,yt,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pt(q,I,lt){let It=I.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,q),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(I.depthTexture);j.__renderTarget=I;let dt=It?I.depthTexture.image[0]:I.depthTexture.image;(!j.__webglTexture||dt.width!==I.width||dt.height!==I.height)&&(dt.width=I.width,dt.height=I.height,I.depthTexture.needsUpdate=!0),It?k(I.depthTexture,0):H(I.depthTexture,0);let _t=j.__webglTexture,ht=Lt(I),yt=It?n.TEXTURE_CUBE_MAP_POSITIVE_X+lt:n.TEXTURE_2D,Pt=I.depthTexture.format===Fi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(I.depthTexture.format===as)At(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Pt,yt,_t,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,Pt,yt,_t,0);else if(I.depthTexture.format===Fi)At(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Pt,yt,_t,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,Pt,yt,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Nt(q){let I=i.get(q),lt=q.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==q.depthTexture){let It=q.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),It){let j=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,It.removeEventListener("dispose",j)};It.addEventListener("dispose",j),I.__depthDisposeCallback=j}I.__boundDepthTexture=It}if(q.depthTexture&&!I.__autoAllocateDepthBuffer)if(lt)for(let It=0;It<6;It++)pt(I.__webglFramebuffer[It],q,It);else q.texture.mipmaps.length>0?pt(I.__webglFramebuffer[0],q,0):pt(I.__webglFramebuffer,q,0);else if(lt){I.__webglDepthbuffer=[];for(let It=0;It<6;It++)if(e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[It]),I.__webglDepthbuffer[It]===void 0)I.__webglDepthbuffer[It]=n.createRenderbuffer(),xt(I.__webglDepthbuffer[It],q,!1);else{let j=q.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=I.__webglDepthbuffer[It];n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,dt)}}else if(q.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),xt(I.__webglDepthbuffer,q,!1);else{let j=q.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,dt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function St(q,I,lt){let It=i.get(q);I!==void 0&&at(It.__webglFramebuffer,q,q.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),lt!==void 0&&Nt(q)}function Ht(q){let I=q.texture,lt=i.get(q),It=i.get(I);q.addEventListener("dispose",W),O(q);let j=q.textures,dt=q.isWebGLCubeRenderTarget===!0,_t=j.length>1;if(_t||(It.__webglTexture===void 0&&(It.__webglTexture=n.createTexture()),It.__version=I.version,o.memory.textures++),dt){lt.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(I.mipmaps.length>0){lt.__webglFramebuffer[ht]=[];for(let yt=0;yt<I.mipmaps.length;yt++)lt.__webglFramebuffer[ht][yt]=n.createFramebuffer()}else lt.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(I.mipmaps.length>0){lt.__webglFramebuffer=[];for(let ht=0;ht<I.mipmaps.length;ht++)lt.__webglFramebuffer[ht]=n.createFramebuffer()}else lt.__webglFramebuffer=n.createFramebuffer();if(_t)for(let ht=0,yt=j.length;ht<yt;ht++){let Pt=i.get(j[ht]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=n.createTexture(),o.memory.textures++)}if(q.samples>0&&At(q)===!1){lt.__webglMultisampledFramebuffer=n.createFramebuffer(),lt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer);for(let ht=0;ht<j.length;ht++){let yt=j[ht];lt.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,lt.__webglColorRenderbuffer[ht]);let Pt=r.convert(yt.format,yt.colorSpace),$t=r.convert(yt.type),st=M(yt.internalFormat,Pt,$t,yt.normalized,yt.colorSpace,q.isXRRenderTarget===!0),Tt=Lt(q);n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt,st,q.width,q.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,lt.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),q.depthBuffer&&(lt.__webglDepthRenderbuffer=n.createRenderbuffer(),xt(lt.__webglDepthRenderbuffer,q,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(dt){e.bindTexture(n.TEXTURE_CUBE_MAP,It.__webglTexture),nt(n.TEXTURE_CUBE_MAP,I);for(let ht=0;ht<6;ht++)if(I.mipmaps.length>0)for(let yt=0;yt<I.mipmaps.length;yt++)at(lt.__webglFramebuffer[ht][yt],q,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,yt);else at(lt.__webglFramebuffer[ht],q,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);R(I)?v(n.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let ht=0,yt=j.length;ht<yt;ht++){let Pt=j[ht],$t=i.get(Pt),st=n.TEXTURE_2D;(q.isWebGL3DRenderTarget||q.isWebGLArrayRenderTarget)&&(st=q.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(st,$t.__webglTexture),nt(st,Pt),at(lt.__webglFramebuffer,q,Pt,n.COLOR_ATTACHMENT0+ht,st,0),R(Pt)&&v(st)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((q.isWebGL3DRenderTarget||q.isWebGLArrayRenderTarget)&&(ht=q.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,It.__webglTexture),nt(ht,I),I.mipmaps.length>0)for(let yt=0;yt<I.mipmaps.length;yt++)at(lt.__webglFramebuffer[yt],q,I,n.COLOR_ATTACHMENT0,ht,yt);else at(lt.__webglFramebuffer,q,I,n.COLOR_ATTACHMENT0,ht,0);R(I)?v(ht):I.mipmaps.length>0&&n.texParameteri(ht,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}q.depthBuffer&&Nt(q)}function J(q){let I=q.textures;for(let lt=0,It=I.length;lt<It;lt++){let j=I[lt];if(R(j)&&j.mipmapsAutoUpdate===!0){let dt=T(q),_t=i.get(j).__webglTexture;e.bindTexture(dt,_t),v(dt),e.unbindTexture()}}}let Wt=[];function Bt(q){if(q.samples>0){if(At(q)===!1){let I=q.textures,lt=q.width,It=q.height,j=n.COLOR_BUFFER_BIT,dt=q.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=i.get(q),ht=I.length>1;if(ht)for(let Pt=0;Pt<I.length;Pt++)e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),q.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Pt=0;Pt<I.length;Pt++){if(q.resolveDepthBuffer&&(q.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),q.stencilBuffer&&q.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_t.__webglColorRenderbuffer[Pt]);let $t=i.get(I[Pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,$t,0)}n.blitFramebuffer(0,0,lt,It,0,0,lt,It,j,n.NEAREST),l===!0&&(Wt.length=0,Wt.push(n.COLOR_ATTACHMENT0+Pt),q.depthBuffer&&q.storeMultisampledDepthBuffer===!1&&Wt.push(dt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Wt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let Pt=0;Pt<I.length;Pt++){e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,_t.__webglColorRenderbuffer[Pt]);let $t=i.get(I[Pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,$t,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(q.depthBuffer&&q.storeMultisampledDepthBuffer===!1&&l){let I=q.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function Lt(q){return Math.min(s.maxSamples,q.samples)}function At(q){let I=i.get(q);return q.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function se(q){let I=o.render.frame;h.get(q)!==I&&(h.set(q,I),q.update())}function Ct(q,I){let lt=q.colorSpace,It=q.format,j=q.type;return q.isCompressedTexture===!0||q.isVideoTexture===!0||lt!==ra&&lt!==zi&&(He.getTransfer(lt)===Qe?(It!==wi||j!==Qn)&&Me("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Se("WebGLTextures: Unsupported texture color space:",lt)),I}function te(q){return typeof HTMLImageElement<"u"&&q instanceof HTMLImageElement?(c.width=q.naturalWidth||q.width,c.height=q.naturalHeight||q.height):typeof VideoFrame<"u"&&q instanceof VideoFrame?(c.width=q.displayWidth,c.height=q.displayHeight):(c.width=q.width,c.height=q.height),c}this.allocateTextureUnit=Q,this.resetTextureUnits=B,this.getTextureUnits=D,this.setTextureUnits=A,this.setTexture2D=H,this.setTexture2DArray=N,this.setTexture3D=K,this.setTextureCube=k,this.rebindTextures=St,this.setupRenderTarget=Ht,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=At,this.dispose=y}function $M(n,t){function e(i,s=zi){let r,o=He.getTransfer(s);if(i===Qn)return n.UNSIGNED_BYTE;if(i===Oc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Bc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===lf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Pr)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===of)return n.BYTE;if(i===af)return n.SHORT;if(i===Mo)return n.UNSIGNED_SHORT;if(i===zc)return n.INT;if(i===Ki)return n.UNSIGNED_INT;if(i===ci)return n.FLOAT;if(i===Ei)return n.HALF_FLOAT;if(i===cf)return n.ALPHA;if(i===Ir)return n.RGB;if(i===wi)return n.RGBA;if(i===as)return n.DEPTH_COMPONENT;if(i===Fi)return n.DEPTH_STENCIL;if(i===kc)return n.RED;if(i===Hc)return n.RED_INTEGER;if(i===er)return n.RG;if(i===Gc)return n.RG_INTEGER;if(i===Vc)return n.RGBA_INTEGER;if(i===La||i===Da||i===Na||i===Ua)if(o===Qe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===La)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===La)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wc||i===qc||i===Xc||i===Yc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Zc||i===Kc||i===$c||i===Jc||i===jc||i===Fa||i===Qc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Zc||i===Kc)return o===Qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===$c)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Jc)return r.COMPRESSED_R11_EAC;if(i===jc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Fa)return r.COMPRESSED_RG11_EAC;if(i===Qc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===th||i===eh||i===nh||i===ih||i===sh||i===rh||i===oh||i===ah||i===lh||i===ch||i===hh||i===uh||i===fh||i===dh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===th)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===eh)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nh)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ih)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sh)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rh)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===oh)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ah)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lh)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ch)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hh)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uh)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fh)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===dh)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ph||i===mh||i===gh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ph)return o===Qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xh||i===vh||i===za||i===_h)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===xh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_h)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ls?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}function tb(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,vf(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,E,R,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&p(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),d(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,E,R):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Nn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Nn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let E=t.get(m),R=E.envMap,v=E.envMapRotation;R&&(g.envMap.value=R,g.envMapRotation.value.setFromMatrix4(QM.makeRotationFromEuler(v)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Hm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,E,R){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*E,g.scale.value=R*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,E){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Nn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let E=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function eb(n,t,e,i){let s={},r={};function o(E,R){let v=R.program;i.uniformBlockBinding(E,v,s[E.id])}function a(E,R){let v=s[E.id];v===void 0&&(d(E),v=l(E),s[E.id]=v,E.addEventListener("dispose",g));let T=R.program;i.updateUBOMapping(E,T);let M=t.render.frame;r[E.id]!==M&&(c(E),r[E.id]=M)}function l(E){let R=n.createBuffer(),v=E.__size,T=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,R),n.bufferData(n.UNIFORM_BUFFER,v,T),n.bindBuffer(n.UNIFORM_BUFFER,null),R}function c(E){let R=s[E.id],v=E.uniforms,T=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let M=0,x=v.length;M<x;M++){let b=v[M];if(Array.isArray(b))for(let O=0,C=b.length;O<C;O++)h(b[O],M,O,T);else h(b,M,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(E,R,v,T){if(u(E,R,v,T)===!0){let M=E.__offset,x=E.value;if(Array.isArray(x)){let b=0;for(let O=0;O<x.length;O++){let C=x[O],F=_(C,!0);f(C,E.__data,b),b+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,E.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,E.__data)}}function f(E,R,v){typeof E=="number"||typeof E=="boolean"?R[v]=E:E.isMatrix3?(R[v]=E.elements[0],R[v+1]=E.elements[1],R[v+2]=E.elements[2],R[v+3]=0,R[v+4]=E.elements[3],R[v+5]=E.elements[4],R[v+6]=E.elements[5],R[v+7]=0,R[v+8]=E.elements[6],R[v+9]=E.elements[7],R[v+10]=E.elements[8],R[v+11]=0):ArrayBuffer.isView(E)?R.set(E.subarray(0,R.length-v),v):E.toArray(R,v)}function u(E,R,v,T){let M=E.value,x=R+"_"+v;if(Array.isArray(M)){T[x]===void 0&&(T[x]=[]);let b=T[x],O=!1;for(let C=0;C<M.length;C++)p(M[C],b,C)===!0&&(O=!0);return O}return p(M,T,x)}function p(E,R,v){if(R[v]===void 0)return typeof E=="number"||typeof E=="boolean"?R[v]=E:ArrayBuffer.isView(E)?R[v]=E.slice():R[v]=E.clone(),!0;{let T=R[v];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return R[v]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(T.equals(E)===!1)return T.copy(E),!0}}return!1}function d(E){let R=E.uniforms,v=0,T=16;for(let x=0,b=R.length;x<b;x++){let O=Array.isArray(R[x])?R[x]:[R[x]];for(let C=0,F=O.length;C<F;C++){let W=O[C],w=Array.isArray(W.value)?W.value:[W.value],P=Array.isArray(R[x])||Array.isArray(W.value),y=v;for(let L=0,V=w.length;L<V;L++){let G=w[L],B=_(G,P),D=v%T,A=D%B.boundary,Q=D+A;v+=A,Q!==0&&T-Q<B.storage&&(v+=T-Q),L===0&&(y=v),v+=B.storage}let S=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new S((v-y)/Float32Array.BYTES_PER_ELEMENT),W.__offset=y}}let M=v%T;return M>0&&(v+=T-M),E.__size=v,E.__cache={},this}function _(E,R){let v={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(v.boundary=4,v.storage=4):E.isVector2?(v.boundary=8,v.storage=8):E.isVector3||E.isColor?(v.boundary=16,v.storage=12):E.isVector4?(v.boundary=16,v.storage=16):E.isMatrix3?(v.boundary=16,v.storage=48):E.isMatrix4?(v.boundary=16,v.storage=64):E.isTexture?Me("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(v.boundary=16,v.storage=E.byteLength):Me("WebGLRenderer: Unsupported uniform value type.",E),R===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(E){let R=E.target;R.removeEventListener("dispose",g),n.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let E in s)n.deleteBuffer(s[E]);s={},r={}}return{bind:o,update:a,dispose:m}}function ib(){return ds===null&&(ds=new hs(nb,16,16,er,Ei),ds.name="DFG_LUT",ds.minFilter=Pn,ds.magFilter=Pn,ds.wrapS=os,ds.wrapT=os,ds.generateMipmaps=!1,ds.needsUpdate=!0),ds}var xx,vx,_x,yx,Mx,bx,Sx,Ex,wx,Tx,Ax,Rx,Cx,Px,Ix,Lx,Dx,Nx,Ux,Fx,zx,Ox,Bx,kx,Hx,Gx,Vx,Wx,qx,Xx,Yx,Zx,Kx,$x,Jx,jx,Qx,tv,ev,nv,iv,sv,rv,ov,av,lv,cv,hv,uv,fv,dv,pv,mv,gv,xv,vv,_v,yv,Mv,bv,Sv,Ev,wv,Tv,Av,Rv,Cv,Pv,Iv,Lv,Dv,Nv,Uv,Fv,zv,Ov,Bv,kv,Hv,Gv,Vv,Wv,qv,Xv,Yv,Zv,Kv,$v,Jv,jv,Qv,t_,e_,n_,i_,s_,r_,o_,a_,l_,c_,h_,u_,f_,d_,p_,m_,g_,x_,v_,__,y_,M_,b_,S_,E_,w_,T_,A_,R_,C_,P_,I_,L_,D_,N_,U_,F_,z_,O_,B_,k_,H_,G_,V_,W_,q_,X_,Y_,Z_,K_,Le,Va,Sh,$_,fm,J_,wf,ie,ps,Mh,Q_,Lm,dm,ry,oy,Dm,Nm,ay,ly,cy,wo,yy,Um,Fm,zm,Om,Bm,km,pm,mm,gm,xm,vm,Tf,Af,Rf,Sf,Eo,cM,hM,Mm,pM,bh,yM,bM,EM,TM,RM,IM,Pf,If,BM,VM,WM,qM,XM,Pm,Ha,Ef,JM,jM,Lf,Df,QM,Hm,nb,ds,wh,Rn=pn(()=>{bf();bf();xx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vx=`#ifdef USE_ALPHAHASH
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
#endif`,_x=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sx=`#ifdef USE_AOMAP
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
#endif`,Ex=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wx=`#ifdef USE_BATCHING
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
#endif`,Tx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ax=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Px=`#ifdef USE_IRIDESCENCE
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
#endif`,Ix=`#ifdef USE_BUMPMAP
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
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kx=`#define PI 3.141592653589793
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
} // validated`,Hx=`vec3 transformedNormal = objectNormal;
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
#endif`,Gx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$x=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jx=`#ifdef USE_ENVMAP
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
#endif`,Qx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ev=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iv=`#ifdef USE_GRADIENTMAP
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
}`,sv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,av=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lv=`#ifdef USE_ANISOTROPY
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
#endif`,cv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dv=`PhysicalMaterial material;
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
#endif`,pv=`uniform sampler2D dfgLUT;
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
}`,mv=`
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
#endif`,gv=`#if defined( RE_IndirectDiffuse )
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
#endif`,xv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_v=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ev=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tv=`#if defined( USE_POINTS_UV )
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
#endif`,Av=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Iv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lv=`#ifdef USE_MORPHTARGETS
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
#endif`,Dv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Uv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ov=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bv=`#ifdef USE_NORMALMAP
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
#endif`,kv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$v=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e_=`float getShadowMask() {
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
}`,n_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i_=`#ifdef USE_SKINNING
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
#endif`,s_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r_=`#ifdef USE_SKINNING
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
#endif`,o_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h_=`#ifdef USE_TRANSMISSION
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
#endif`,u_=`#ifdef USE_TRANSMISSION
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
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x_=`uniform sampler2D t2D;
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
}`,v_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,__=`uniform float backgroundBlurriness;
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
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b_=`#include <common>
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
}`,S_=`#if DEPTH_PACKING == 3200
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
}`,E_=`#define DISTANCE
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
}`,w_=`#define DISTANCE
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
}`,T_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R_=`uniform float scale;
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
}`,C_=`uniform vec3 diffuse;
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
}`,P_=`#include <common>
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
}`,I_=`uniform vec3 diffuse;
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
}`,L_=`#define LAMBERT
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
}`,D_=`#define LAMBERT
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
}`,N_=`#define MATCAP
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
}`,U_=`#define MATCAP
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
}`,F_=`#define NORMAL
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
}`,z_=`#define NORMAL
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
}`,O_=`#define PHONG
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
}`,B_=`#define PHONG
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
}`,k_=`#define STANDARD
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
}`,H_=`#define STANDARD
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
}`,G_=`#define TOON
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
}`,V_=`#define TOON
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
}`,W_=`uniform float size;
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
}`,q_=`uniform vec3 diffuse;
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
}`,X_=`#include <common>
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
}`,Y_=`uniform vec3 color;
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
}`,Z_=`uniform float rotation;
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
}`,K_=`uniform vec3 diffuse;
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
}`,Le={alphahash_fragment:xx,alphahash_pars_fragment:vx,alphamap_fragment:_x,alphamap_pars_fragment:yx,alphatest_fragment:Mx,alphatest_pars_fragment:bx,aomap_fragment:Sx,aomap_pars_fragment:Ex,batching_pars_vertex:wx,batching_vertex:Tx,begin_vertex:Ax,beginnormal_vertex:Rx,bsdfs:Cx,iridescence_fragment:Px,bumpmap_pars_fragment:Ix,clipping_planes_fragment:Lx,clipping_planes_pars_fragment:Dx,clipping_planes_pars_vertex:Nx,clipping_planes_vertex:Ux,color_fragment:Fx,color_pars_fragment:zx,color_pars_vertex:Ox,color_vertex:Bx,common:kx,defaultnormal_vertex:Hx,displacementmap_pars_vertex:Gx,displacementmap_vertex:Vx,emissivemap_fragment:Wx,emissivemap_pars_fragment:qx,colorspace_fragment:Xx,colorspace_pars_fragment:Yx,envmap_fragment:Zx,envmap_common_pars_fragment:Kx,envmap_pars_fragment:$x,envmap_pars_vertex:Jx,envmap_physical_pars_fragment:lv,envmap_vertex:jx,fog_vertex:Qx,fog_pars_vertex:tv,fog_fragment:ev,fog_pars_fragment:nv,gradientmap_pars_fragment:iv,lightmap_pars_fragment:sv,lights_lambert_fragment:rv,lights_lambert_pars_fragment:ov,lights_pars_begin:av,lights_toon_fragment:cv,lights_toon_pars_fragment:hv,lights_phong_fragment:uv,lights_phong_pars_fragment:fv,lights_physical_fragment:dv,lights_physical_pars_fragment:pv,lights_fragment_begin:mv,lights_fragment_maps:gv,lights_fragment_end:xv,lightprobes_pars_fragment:vv,logdepthbuf_fragment:_v,logdepthbuf_pars_fragment:yv,logdepthbuf_pars_vertex:Mv,logdepthbuf_vertex:bv,map_fragment:Sv,map_pars_fragment:Ev,map_particle_fragment:wv,map_particle_pars_fragment:Tv,metalnessmap_fragment:Av,metalnessmap_pars_fragment:Rv,morphinstance_vertex:Cv,morphcolor_vertex:Pv,morphnormal_vertex:Iv,morphtarget_pars_vertex:Lv,morphtarget_vertex:Dv,normal_fragment_begin:Nv,normal_fragment_maps:Uv,normal_pars_fragment:Fv,normal_pars_vertex:zv,normal_vertex:Ov,normalmap_pars_fragment:Bv,clearcoat_normal_fragment_begin:kv,clearcoat_normal_fragment_maps:Hv,clearcoat_pars_fragment:Gv,iridescence_pars_fragment:Vv,opaque_fragment:Wv,packing:qv,premultiplied_alpha_fragment:Xv,project_vertex:Yv,dithering_fragment:Zv,dithering_pars_fragment:Kv,roughnessmap_fragment:$v,roughnessmap_pars_fragment:Jv,shadowmap_pars_fragment:jv,shadowmap_pars_vertex:Qv,shadowmap_vertex:t_,shadowmask_pars_fragment:e_,skinbase_vertex:n_,skinning_pars_vertex:i_,skinning_vertex:s_,skinnormal_vertex:r_,specularmap_fragment:o_,specularmap_pars_fragment:a_,tonemapping_fragment:l_,tonemapping_pars_fragment:c_,transmission_fragment:h_,transmission_pars_fragment:u_,uv_pars_fragment:f_,uv_pars_vertex:d_,uv_vertex:p_,worldpos_vertex:m_,background_vert:g_,background_frag:x_,backgroundCube_vert:v_,backgroundCube_frag:__,cube_vert:y_,cube_frag:M_,depth_vert:b_,depth_frag:S_,distance_vert:E_,distance_frag:w_,equirect_vert:T_,equirect_frag:A_,linedashed_vert:R_,linedashed_frag:C_,meshbasic_vert:P_,meshbasic_frag:I_,meshlambert_vert:L_,meshlambert_frag:D_,meshmatcap_vert:N_,meshmatcap_frag:U_,meshnormal_vert:F_,meshnormal_frag:z_,meshphong_vert:O_,meshphong_frag:B_,meshphysical_vert:k_,meshphysical_frag:H_,meshtoon_vert:G_,meshtoon_frag:V_,points_vert:W_,points_frag:q_,shadow_vert:X_,shadow_frag:Y_,sprite_vert:Z_,sprite_frag:K_},Va=class extends qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ua(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new us(5,5,5),r=new Sn({name:"CubemapFromEquirect",uniforms:Lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:Rr});r.uniforms.tEquirect.value=e;let o=new ae(s,r),a=e.minFilter;return e.minFilter===jn&&(e.minFilter=Pn),new xo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Sh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new xo(1,10,null),this._boxMesh=new ae(new us(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Is||t.mapping===tr?(this._cubemapMaterial===null&&(this._cubemapMaterial=um(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hm(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=um(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};$_=256,fm=256,J_=512,wf=class{constructor(t){this._cubeMapGenerator=new Sh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ka(6/r),16),$_),a=Math.min(2*o,fm),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Eh(o,!1,!1),i.texture.minFilter=Pn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=j_());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Is||t.mapping===tr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ka(s),fm),J_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Eh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};ie={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ce}},envmap:{envMap:{value:null},envMapRotation:{value:new Ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ce},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0},uvTransform:{value:new Ce}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}}},ps={basic:{uniforms:ti([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:ti([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:ti([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:ti([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:ti([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new re(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:ti([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:ti([ie.points,ie.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:ti([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:ti([ie.common,ie.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:ti([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:ti([ie.sprite,ie.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new Ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ce}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distance:{uniforms:ti([ie.common,ie.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distance_vert,fragmentShader:Le.distance_frag},shadow:{uniforms:ti([ie.lights,ie.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};ps.physical={uniforms:ti([ps.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ce},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ce},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ce},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ce},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ce},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ce}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};Mh={r:0,b:0,g:0},Q_=new pe,Lm=new Ce;Lm.set(-1,0,0,0,1,0,0,0,1);dm=256,ry=3,oy=20,Dm=256,Nm=16,ay=3,ly=new tt,cy=new re,wo=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Sh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=ly}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(cy));let g=new xo(i,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=d,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(dm,ka(t))}_fromTexture(t,e){t.mapping===Is||t.mapping===tr?this._setSize(t.image.length===0?dm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Eh(t,!1,!1),i=Math.log2(t)-ry;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Eh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hy(),this._integrationMaterial=uy());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Nm);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-ay)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Dm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=fy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};yy={[Ju]:"LINEAR_TONE_MAPPING",[ju]:"REINHARD_TONE_MAPPING",[Qu]:"CINEON_TONE_MAPPING",[Ca]:"ACES_FILMIC_TONE_MAPPING",[ef]:"AGX_TONE_MAPPING",[nf]:"NEUTRAL_TONE_MAPPING",[tf]:"CUSTOM_TONE_MAPPING"};Um=new In,Fm=new Xi(1,1),zm=new fa(1),Om=new yr,Bm=new lc,km=new ua,pm=[],mm=[],gm=new Float32Array(16),xm=new Float32Array(9),vm=new Float32Array(4);Tf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Hy(e.type)}},Af=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=aM(e.type)}},Rf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Sf=/(\w+)(\])?(\[|\.)?/g;Eo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);lM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};cM=37297,hM=0;Mm=new Ce;pM={[Ju]:"Linear",[ju]:"Reinhard",[Qu]:"Cineon",[Ca]:"ACESFilmic",[ef]:"AgX",[nf]:"Neutral",[tf]:"Custom"};bh=new tt;yM=/^[ \t]*#include +<([\w\d./]+)>/gm;bM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;EM={[Ar]:"SHADOWMAP_TYPE_PCF",[_o]:"SHADOWMAP_TYPE_VSM"};TM={[tr]:"ENVMAP_MODE_REFRACTION"};RM={[Ra]:"ENVMAP_BLENDING_MULTIPLY",[Op]:"ENVMAP_BLENDING_MIX",[Bp]:"ENVMAP_BLENDING_ADD"};IM=0,Pf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new If(t),e.set(t,i)),i}},If=class{constructor(t){this.id=IM++,this.code=t,this.usedTimes=0}};BM=0;VM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WM=`uniform sampler2D shadow_pass;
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
}`,qM=[new tt(1,0,0),new tt(-1,0,0),new tt(0,1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1)],XM=[new tt(0,-1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1),new tt(0,-1,0),new tt(0,-1,0)],Pm=new pe,Ha=new tt,Ef=new tt;JM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jM=`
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

}`,Lf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new da(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Sn({vertexShader:JM,fragmentShader:jM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new Dn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Df=class extends qi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,d=null,_=typeof XRWebGLBinding<"u",g=new Lf,m={},E=e.getContextAttributes(),R=null,v=null,T=[],M=[],x=new Gt,b=null,O=null,C=new Wn;C.viewport=new Fe;let F=new Wn;F.viewport=new Fe;let W=[C,F],w=new Uc,P=null,y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let H=T[U];return H===void 0&&(H=new ho,T[U]=H),H.getTargetRaySpace()},this.getControllerGrip=function(U){let H=T[U];return H===void 0&&(H=new ho,T[U]=H),H.getGripSpace()},this.getHand=function(U){let H=T[U];return H===void 0&&(H=new ho,T[U]=H),H.getHandSpace()};function S(U){let H=M.indexOf(U.inputSource);if(H===-1)return;let N=T[H];N!==void 0&&(N.update(U.inputSource,U.frame,c||o),N.dispatchEvent({type:U.type,data:U.inputSource}))}function L(){s.removeEventListener("select",S),s.removeEventListener("selectstart",S),s.removeEventListener("selectend",S),s.removeEventListener("squeeze",S),s.removeEventListener("squeezestart",S),s.removeEventListener("squeezeend",S),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",V);for(let U=0;U<T.length;U++){let H=M[U];H!==null&&(M[U]=null,T[U].disconnect(H))}P=null,y=null,g.reset();for(let U in m)delete m[U];if(t.setRenderTarget(R),p=null,u=null,f=null,s=null,v=null,Q.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),O!==null){let U=O.camera;U.fov=O.fov,U.zoom=O.zoom,U.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,i.isPresenting===!0&&Me("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,i.isPresenting===!0&&Me("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",S),s.addEventListener("selectstart",S),s.addEventListener("selectend",S),s.addEventListener("squeeze",S),s.addEventListener("squeezestart",S),s.addEventListener("squeezeend",S),s.addEventListener("end",L),s.addEventListener("inputsourceschange",V),E.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let N=null,K=null,k=null;E.depth&&(k=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,N=E.stencil?Fi:as,K=E.stencil?Ls:Ki);let Y={colorFormat:e.RGBA8,depthFormat:k,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Y),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new qn(u.textureWidth,u.textureHeight,{format:wi,type:Qn,depthTexture:new Xi(u.textureWidth,u.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,N),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let N={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,N),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new qn(p.framebufferWidth,p.framebufferHeight,{format:wi,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Q.setContext(s),Q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(U){for(let H=0;H<U.removed.length;H++){let N=U.removed[H],K=M.indexOf(N);K>=0&&(M[K]=null,T[K].disconnect(N))}for(let H=0;H<U.added.length;H++){let N=U.added[H],K=M.indexOf(N);if(K===-1){for(let Y=0;Y<T.length;Y++)if(Y>=M.length){M.push(N),K=Y;break}else if(M[Y]===null){M[Y]=N,K=Y;break}if(K===-1)break}let k=T[K];k&&k.connect(N)}}function G(U,H){H===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(H.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let H=U.near,N=U.far;g.texture!==null&&(g.depthNear>0&&(H=g.depthNear),g.depthFar>0&&(N=g.depthFar)),w.near=F.near=C.near=H,w.far=F.far=C.far=N,(P!==w.near||y!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),P=w.near,y=w.far),w.layers.mask=U.layers.mask|6,C.layers.mask=w.layers.mask&-5,F.layers.mask=w.layers.mask&-3;let K=U.parent,k=w.cameras;G(w,K);for(let Y=0;Y<k.length;Y++)G(k[Y],K);w.projectionMatrix.copy(C.projectionMatrix),w.projectionMatrixInverse.copy(C.projectionMatrixInverse),O===null&&U.isPerspectiveCamera&&(O={camera:U,fov:U.fov,zoom:U.zoom}),B(U,w,K)};function B(U,H,N){N===null?U.matrix.copy(H.matrixWorld):(U.matrix.copy(N.matrixWorld),U.matrix.invert(),U.matrix.multiply(H.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(H.projectionMatrix),U.projectionMatrixInverse.copy(H.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=ao*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(U){l=U,u!==null&&(u.fixedFoveation=U),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=U)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(w)},this.getCameraTexture=function(U){return m[U]};let D=null;function A(U,H){if(h=H.getViewerPose(c||o),d=H,h!==null){let N=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let K=!1;N.length!==w.cameras.length&&(w.cameras.length=0,K=!0);for(let X=0;X<N.length;X++){let nt=N[X],it=null;if(p!==null)it=p.getViewport(nt);else{let mt=f.getViewSubImage(u,nt);it=mt.viewport,X===0&&(t.setRenderTargetTextures(v,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(v))}let et=W[X];et===void 0&&(et=new Wn,et.layers.enable(X),et.viewport=new Fe,W[X]=et),et.matrix.fromArray(nt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(nt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(it.x,it.y,it.width,it.height),X===0&&(w.matrix.copy(et.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),K===!0&&w.cameras.push(et)}let k=s.enabledFeatures;if(k&&k.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let X=f.getDepthInformation(N[0]);X&&X.isValid&&X.texture&&g.init(X,s.renderState)}if(k&&k.includes("camera-access")&&_){t.state.unbindTexture(),f=i.getBinding();for(let X=0;X<N.length;X++){let nt=N[X].camera;if(nt){let it=m[nt];it||(it=new da,m[nt]=it);let et=f.getCameraImage(nt);it.sourceTexture=et}}}}for(let N=0;N<T.length;N++){let K=M[N],k=T[N];K!==null&&k!==void 0&&k.update(K,H,c||o)}D&&D(U,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),d=null}let Q=new Im;Q.setAnimationLoop(A),this.setAnimationLoop=function(U){D=U},this.dispose=function(){}}},QM=new pe,Hm=new Ce;Hm.set(-1,0,0,0,1,0,0,0,1);nb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ds=null;wh=class{constructor(t={}){let{canvas:e=$p(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Qn}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let _=p,g=new Set([Vc,Gc,Hc]),m=new Set([Qn,Ki,Mo,Ls,Oc,Bc]),E=new Uint32Array(4),R=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,x=[],b=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,F=!1,W=null,w=null,P=null,y=null;this._outputColorSpace=je;let S=0,L=0,V=null,G=-1,B=null,D=new Fe,A=new Fe,Q=null,U=new re(0),H=0,N=e.width,K=e.height,k=1,Y=null,rt=null,X=new Fe(0,0,N,K),nt=new Fe(0,0,N,K),it=!1,et=new Zs,mt=new cc,ft=!1,Mt=!1,at=new pe,xt=new tt,pt=new Fe,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},St=!1;function Ht(){return V===null?k:1}let J=i;function Wt(z,ot){return e.getContext(z,ot)}let Bt,Lt,At,se,Ct,te,q,I,lt,It,j,dt,_t,ht,yt,Pt,$t,st,Tt,zt,Vt,Xt,jt;try{let z={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ae,!1),e.addEventListener("webglcontextrestored",ge,!1),e.addEventListener("webglcontextcreationerror",Kt,!1),J===null){let ot="webgl2";if(J=Wt(ot,z),J===null)throw Wt(ot)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_e()}catch(z){throw e.removeEventListener("webglcontextlost",Ae,!1),e.removeEventListener("webglcontextrestored",ge,!1),e.removeEventListener("webglcontextcreationerror",Kt,!1),Se("WebGLRenderer: "+z.message),z}function _e(){Bt=new py(J),Bt.init(),Vt=new $M(J,Bt),Lt=new iy(J,Bt,t,Vt),At=new ZM(J,Bt),Lt.reversedDepthBuffer&&u&&At.buffers.depth.setReversed(!0),w=J.createFramebuffer(),P=J.createFramebuffer(),y=J.createFramebuffer(),se=new xy(J),Ct=new NM,te=new KM(J,Bt,At,Ct,Lt,Vt,se),q=new dy(C),I=new gx(J),Xt=new ey(J,I),lt=new my(J,I,se,Xt),It=new _y(J,lt,I,Xt,se),st=new vy(J,Lt,te),yt=new sy(Ct),j=new DM(C,q,Bt,Lt,Xt,yt),dt=new tb(C,Ct),_t=new FM,ht=new GM(Bt),$t=new ty(C,q,At,It,d,l),Pt=new YM(C,It,Lt),jt=new eb(J,se,Lt,At),Tt=new ny(J,Bt,se),zt=new gy(J,Bt,se),se.programs=j.programs,C.capabilities=Lt,C.extensions=Bt,C.properties=Ct,C.renderLists=_t,C.shadowMap=Pt,C.state=At,C.info=se}_!==Qn&&(O=new My(_,e.width,e.height,a,s,r));let kt=new Df(C,J);this.xr=kt,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let z=Bt.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=Bt.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(z){z===void 0||z===k||(k=z,this.setSize(N,K,!1))},this.getSize=function(z){return z.set(N,K)},this.setSize=function(z,ot,Et=!0){if(kt.isPresenting){Me("WebGLRenderer: Can't change size while VR device is presenting.");return}N=z,K=ot,e.width=Math.floor(z*k),e.height=Math.floor(ot*k),Et===!0&&(e.style.width=z+"px",e.style.height=ot+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,z,ot)},this.getDrawingBufferSize=function(z){return z.set(N*k,K*k).floor()},this.setDrawingBufferSize=function(z,ot,Et){N=z,K=ot,k=Et,e.width=Math.floor(z*Et),e.height=Math.floor(ot*Et),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,z,ot)},this.setEffects=function(z){if(_===Qn){Se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(z){for(let ot=0;ot<z.length;ot++)if(z[ot].isOutputPass===!0){Me("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(z||[])},this.getCurrentViewport=function(z){return z.copy(D)},this.getViewport=function(z){return z.copy(X)},this.setViewport=function(z,ot,Et,vt){z.isVector4?X.set(z.x,z.y,z.z,z.w):X.set(z,ot,Et,vt),At.viewport(D.copy(X).multiplyScalar(Ht()).round())},this.getScissor=function(z){return z.copy(nt)},this.setScissor=function(z,ot,Et,vt){z.isVector4?nt.set(z.x,z.y,z.z,z.w):nt.set(z,ot,Et,vt),At.scissor(A.copy(nt).multiplyScalar(Ht()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(z){At.setScissorTest(it=z)},this.setOpaqueSort=function(z){Y=z},this.setTransparentSort=function(z){rt=z},this.getClearColor=function(z){return z.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor(...arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha(...arguments)},this.clear=function(z=!0,ot=!0,Et=!0){let vt=0;if(z){let bt=!1;if(V!==null){let Jt=V.texture.format;bt=g.has(Jt)}if(bt){let Jt=V.texture.type,ue=m.has(Jt),Qt=$t.getClearColor(),ee=$t.getClearAlpha(),ve=Qt.r,me=Qt.g,Pe=Qt.b;ue?(E[0]=ve,E[1]=me,E[2]=Pe,E[3]=ee,J.clearBufferuiv(J.COLOR,0,E)):(R[0]=ve,R[1]=me,R[2]=Pe,R[3]=ee,J.clearBufferiv(J.COLOR,0,R))}else vt|=J.COLOR_BUFFER_BIT}ot&&(vt|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Et&&(vt|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),vt!==0&&J.clear(vt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(z){z.setRenderer(this),W=z},this.dispose=function(){e.removeEventListener("webglcontextlost",Ae,!1),e.removeEventListener("webglcontextrestored",ge,!1),e.removeEventListener("webglcontextcreationerror",Kt,!1),O!==null&&O.dispose(),$t.dispose(),_t.dispose(),ht.dispose(),te.dispose(),Ct.dispose(),q.dispose(),It.dispose(),lt.dispose(),Xt.dispose(),jt.dispose(),j.dispose(),kt.dispose(),kt.removeEventListener("sessionstart",Qi),kt.removeEventListener("sessionend",Hs),ts.stop()};function Ae(z){z.preventDefault(),pf("WebGLRenderer: Context Lost."),F=!0}function ge(){pf("WebGLRenderer: Context Restored."),F=!1;let z=se.autoReset,ot=Pt.enabled,Et=Pt.autoUpdate,vt=Pt.needsUpdate,bt=Pt.type;_e(),se.autoReset=z,Pt.enabled=ot,Pt.autoUpdate=Et,Pt.needsUpdate=vt,Pt.type=bt}function Kt(z){Se("WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function Re(z){let ot=z.target;ot.removeEventListener("dispose",Re),dn(ot)}function dn(z){xi(z),Ct.remove(z)}function xi(z){let ot=Ct.get(z).programs;ot!==void 0&&(ot.forEach(function(Et){j.releaseProgram(Et)}),(z.isShaderMaterial||z.isNodeMaterial)&&j.releaseShaderCache(z))}this.renderBufferDirect=function(z,ot,Et,vt,bt,Jt){ot===null&&(ot=Nt);let ue=bt.isMesh&&bt.matrixWorld.determinantAffine()<0,Qt=Gr(z,ot,Et,vt,bt);At.setMaterial(vt,ue);let ee=Et.index,ve=1;if(vt.wireframe===!0){if(ee=lt.getWireframeAttribute(Et),ee===void 0)return;ve=2}let me=Et.drawRange,Pe=Et.attributes.position,le=me.start*ve,De=(me.start+me.count)*ve;Jt!==null&&(le=Math.max(le,Jt.start*ve),De=Math.min(De,(Jt.start+Jt.count)*ve)),ee!==null?(le=Math.max(le,0),De=Math.min(De,ee.count)):Pe!=null&&(le=Math.max(le,0),De=Math.min(De,Pe.count));let en=De-le;if(en<0||en===1/0)return;Xt.setup(bt,vt,Qt,Et,ee);let Je,Ze=Tt;if(ee!==null&&(Je=I.get(ee),Ze=zt,Ze.setIndex(Je)),bt.isMesh)vt.wireframe===!0?(At.setLineWidth(vt.wireframeLinewidth*Ht()),Ze.setMode(J.LINES)):Ze.setMode(J.TRIANGLES);else if(bt.isLine){let Mn=vt.linewidth;Mn===void 0&&(Mn=1),At.setLineWidth(Mn*Ht()),bt.isLineSegments?Ze.setMode(J.LINES):bt.isLineLoop?Ze.setMode(J.LINE_LOOP):Ze.setMode(J.LINE_STRIP)}else bt.isPoints?Ze.setMode(J.POINTS):bt.isSprite&&Ze.setMode(J.TRIANGLES);if(bt.isBatchedMesh)if(Bt.get("WEBGL_multi_draw"))Ze.renderMultiDraw(bt._multiDrawStarts,bt._multiDrawCounts,bt._multiDrawCount);else{let Mn=bt._multiDrawStarts,fe=bt._multiDrawCounts,Gn=bt._multiDrawCount,ke=ee?I.get(ee).bytesPerElement:1,ns=Ct.get(vt).currentProgram.getUniforms();for(let Cn=0;Cn<Gn;Cn++)ns.setValue(J,"_gl_DrawID",Cn),Ze.render(Mn[Cn]/ke,fe[Cn])}else if(bt.isInstancedMesh)Ze.renderInstances(le,en,bt.count);else if(Et.isInstancedBufferGeometry){let Mn=Et._maxInstanceCount!==void 0?Et._maxInstanceCount:1/0,fe=Math.min(Et.instanceCount,Mn);Ze.renderInstances(le,en,fe)}else Ze.render(le,en)};function fl(z,ot,Et,vt){W!==null&&z.isNodeMaterial&&W.setObject(vt,z),ft===!0&&yt.setState(z,Et,!1),z.transparent===!0&&z.side===Oe&&z.forceSinglePass===!1?(z.side=Nn,z.needsUpdate=!0,dr(z,ot,vt),z.side=Qs,z.needsUpdate=!0,dr(z,ot,vt),z.side=Oe):dr(z,ot,vt)}this.compile=function(z,ot,Et=null){Et===null&&(Et=z),W!==null&&W.renderStart(z,ot,Et),M=ht.get(Et),M.init(ot),b.push(M),Et.traverseVisible(function(bt){bt.isLight&&bt.layers.test(ot.layers)&&(M.pushLight(bt),bt.castShadow&&M.pushShadow(bt))}),z!==Et&&z.traverseVisible(function(bt){bt.isLight&&bt.layers.test(ot.layers)&&(M.pushLight(bt),bt.castShadow&&M.pushShadow(bt))}),M.setupLights(),W!==null&&W.updateLights(M.state.lightsArray),Mt=this.localClippingEnabled,ft=yt.init(this.clippingPlanes,Mt),ft===!0&&yt.setGlobalState(this.clippingPlanes,ot),W!==null&&Pt.render(M.state.shadowsArray,Et,ot);let vt=new Set;return z.traverse(function(bt){if(!(bt.isMesh||bt.isPoints||bt.isLine||bt.isSprite))return;let Jt=bt.material;if(Jt)if(Array.isArray(Jt))for(let ue=0;ue<Jt.length;ue++){let Qt=Jt[ue];fl(Qt,Et,ot,bt),vt.add(Qt)}else fl(Jt,Et,ot,bt),vt.add(Jt)}),M=b.pop(),W!==null&&W.renderEnd(),vt},this.compileAsync=function(z,ot,Et=null){let vt=this.compile(z,ot,Et);return new Promise(bt=>{function Jt(){if(vt.forEach(function(ue){let ee=Ct.get(ue).currentProgram;(ee===void 0||ee.isReady())&&vt.delete(ue)}),vt.size===0){bt(z);return}setTimeout(Jt,10)}Bt.get("KHR_parallel_shader_compile")!==null?Jt():setTimeout(Jt,10)})};let ji=null;function ks(z){ji&&ji(z)}function Qi(){ts.stop()}function Hs(){ts.start()}let ts=new Im;ts.setAnimationLoop(ks),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(z){ji=z,kt.setAnimationLoop(z),z===null?ts.stop():ts.start()},kt.addEventListener("sessionstart",Qi),kt.addEventListener("sessionend",Hs),this.render=function(z,ot){if(ot!==void 0&&ot.isCamera!==!0){Se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;W!==null&&W.renderStart(z,ot);let Et=kt.enabled===!0&&kt.isPresenting===!0,vt=O!==null&&(V===null||Et)&&O.begin(C,V);if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ot.parent===null&&ot.matrixWorldAutoUpdate===!0&&ot.updateMatrixWorld(),kt.enabled===!0&&kt.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(kt.cameraAutoUpdate===!0&&kt.updateCamera(ot),ot=kt.getCamera()),z.isScene===!0&&z.onBeforeRender(C,z,ot,V),M=ht.get(z,b.length),M.init(ot),M.state.textureUnits=te.getTextureUnits(),b.push(M),at.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),ot.isArrayCamera?mt.setFromArrayCamera(ot):et.setFromProjectionMatrix(at,Pi,ot.reversedDepth),Mt=this.localClippingEnabled,ft=yt.init(this.clippingPlanes,Mt),T=_t.get(z,x.length),T.init(),x.push(T),this.info.render.frame++,kt.enabled===!0&&kt.isPresenting===!0){let ue=C.xr.getDepthSensingMesh();ue!==null&&Gs(ue,ot,-1/0,C.sortObjects)}Gs(z,ot,0,C.sortObjects),T.finish(),W!==null&&W.updateLights(M.state.lightsArray),C.sortObjects===!0&&T.sort(Y,rt),St=kt.enabled===!1||kt.isPresenting===!1||kt.hasDepthSensing()===!1,St&&$t.addToRenderList(T,z),this.info.autoReset===!0&&this.info.reset(),ft===!0&&yt.beginShadows();let bt=M.state.shadowsArray;if(Pt.render(bt,z,ot),ft===!0&&yt.endShadows(),(vt&&O.hasRenderPass())===!1){let ue=T.opaque,Qt=T.transmissive;if(M.setupLights(),ot.isArrayCamera){let ee=ot.cameras;if(Qt.length>0)for(let ve=0,me=ee.length;ve<me;ve++){let Pe=ee[ve];ur(ue,Qt,z,Pe)}St&&$t.render(z);for(let ve=0,me=ee.length;ve<me;ve++){let Pe=ee[ve];hr(T,z,Pe,Pe.viewport)}}else Qt.length>0&&ur(ue,Qt,z,ot),St&&$t.render(z),hr(T,z,ot)}V!==null&&L===0&&(te.updateMultisampleRenderTarget(V),te.updateRenderTargetMipmap(V)),vt&&O.end(C),z.isScene===!0&&z.onAfterRender(C,z,ot),Xt.resetDefaultState(),G=-1,B=null,b.pop(),b.length>0?(M=b[b.length-1],te.setTextureUnits(M.state.textureUnits),ft===!0&&yt.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,W!==null&&W.renderEnd()};function Gs(z,ot,Et,vt){if(z.visible===!1)return;if(z.layers.test(ot.layers)){if(z.isGroup)Et=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(ot);else if(z.isLight)M.pushLight(z),z.castShadow&&M.pushShadow(z);else if(z.isSprite){let ue=ot.isArrayCamera?mt:et;if(!z.frustumCulled||z.intersectsFrustum(ue)){vt&&pt.setFromMatrixPosition(z.matrixWorld).applyMatrix4(at);let Qt=It.update(z),ee=z.material;ee.visible&&T.push(z,Qt,ee,Et,pt.z,null,ot)}}else if(z.isMesh||z.isLine||z.isPoints){let ue=ot.isArrayCamera?mt:et;if(!z.frustumCulled||z.intersectsFrustum(ue)){let Qt=It.update(z),ee=z.material;if(vt&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),pt.copy(z.boundingSphere.center)):(Qt.boundingSphere===null&&Qt.computeBoundingSphere(),pt.copy(Qt.boundingSphere.center)),pt.applyMatrix4(z.matrixWorld).applyMatrix4(at)),Array.isArray(ee)){let ve=Qt.groups;for(let me=0,Pe=ve.length;me<Pe;me++){let le=ve[me],De=ee[le.materialIndex];De&&De.visible&&T.push(z,Qt,De,Et,pt.z,le,ot)}}else ee.visible&&T.push(z,Qt,ee,Et,pt.z,null,ot)}}}let Jt=z.children;for(let ue=0,Qt=Jt.length;ue<Qt;ue++)Gs(Jt[ue],ot,Et,vt)}function hr(z,ot,Et,vt){let{opaque:bt,transmissive:Jt,transparent:ue}=z;M.setupLightsView(Et),ft===!0&&yt.setGlobalState(C.clippingPlanes,Et),vt&&At.viewport(D.copy(vt)),bt.length>0&&fr(bt,ot,Et),Jt.length>0&&fr(Jt,ot,Et),ue.length>0&&fr(ue,ot,Et),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function ur(z,ot,Et,vt){if((Et.isScene===!0?Et.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[vt.id]===void 0){let le=Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[vt.id]=new qn(1,1,{generateMipmaps:!0,type:le?Ei:Qn,minFilter:jn,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:He.workingColorSpace})}let Jt=M.state.transmissionRenderTarget[vt.id],ue=vt.viewport||D;Jt.setSize(ue.z*C.transmissionResolutionScale,ue.w*C.transmissionResolutionScale);let Qt=C.getRenderTarget(),ee=C.getActiveCubeFace(),ve=C.getActiveMipmapLevel();C.setRenderTarget(Jt),C.getClearColor(U),H=C.getClearAlpha(),H<1&&C.setClearColor(16777215,.5),C.clear(),St&&$t.render(Et);let me=C.toneMapping;C.toneMapping=Bn;let Pe=vt.viewport;if(vt.viewport!==void 0&&(vt.viewport=void 0),M.setupLightsView(vt),ft===!0&&yt.setGlobalState(C.clippingPlanes,vt),fr(z,Et,vt),te.updateMultisampleRenderTarget(Jt),te.updateRenderTargetMipmap(Jt),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let De=0,en=ot.length;De<en;De++){let Je=ot[De],{object:Ze,geometry:Mn,material:fe,group:Gn}=Je;if(fe.side===Oe&&Ze.layers.test(vt.layers)){let ke=fe.side;fe.side=Nn,fe.needsUpdate=!0,Hr(Ze,Et,vt,Mn,fe,Gn),fe.side=ke,fe.needsUpdate=!0,le=!0}}le===!0&&(te.updateMultisampleRenderTarget(Jt),te.updateRenderTargetMipmap(Jt))}C.setRenderTarget(Qt,ee,ve),C.setClearColor(U,H),Pe!==void 0&&(vt.viewport=Pe),C.toneMapping=me}function fr(z,ot,Et){let vt=ot.isScene===!0?ot.overrideMaterial:null;for(let bt=0,Jt=z.length;bt<Jt;bt++){let ue=z[bt],{object:Qt,geometry:ee,group:ve}=ue,me=ue.material;me.allowOverride===!0&&vt!==null&&(me=vt),Qt.layers.test(Et.layers)&&Hr(Qt,ot,Et,ee,me,ve)}}function Hr(z,ot,Et,vt,bt,Jt){W!==null&&bt.isNodeMaterial&&W.setObject(z,bt),z.onBeforeRender(C,ot,Et,vt,bt,Jt),z.modelViewMatrix.multiplyMatrices(Et.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),bt.onBeforeRender(C,ot,Et,vt,z,Jt),bt.transparent===!0&&bt.side===Oe&&bt.forceSinglePass===!1?(bt.side=Nn,bt.needsUpdate=!0,C.renderBufferDirect(Et,ot,vt,bt,z,Jt),bt.side=Qs,bt.needsUpdate=!0,C.renderBufferDirect(Et,ot,vt,bt,z,Jt),bt.side=Oe):C.renderBufferDirect(Et,ot,vt,bt,z,Jt),z.onAfterRender(C,ot,Et,vt,bt,Jt)}function dl(z){let ot=0;for(let Et of z)Et.texture!==null&&ot++;return ot}function dr(z,ot,Et){ot.isScene!==!0&&(ot=Nt);let vt=Ct.get(z),bt=M.state.lights,Jt=M.state.shadowsArray,ue=bt.state.version,Qt=j.getParameters(z,bt.state,Jt,ot,Et,M.state.lightProbeGridArray),ee=j.getProgramCacheKey(Qt),ve=vt.programs;vt.environment=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?ot.environment:null,vt.fog=ot.fog;let me=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap;vt.envMap=q.get(z.envMap||vt.environment,me),vt.envMapRotation=vt.environment!==null&&z.envMap===null?ot.environmentRotation:z.envMapRotation,ve===void 0&&(z.addEventListener("dispose",Re),ve=new Map,vt.programs=ve,vt.programVariants=new Map);let Pe=ve.get(ee);if(Pe!==void 0){if(vt.currentProgram===Pe&&vt.lightsStateVersion===ue)return pl(z,Qt),Pe}else Qt.uniforms=j.getUniforms(z),W!==null&&z.isNodeMaterial&&W.build(z,Et,Qt),z.onBeforeCompile(Qt,C),Pe=j.acquireProgram(Qt,ee),ve.set(ee,Pe),vt.uniforms=Qt.uniforms;let le=vt.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(le.clippingPlanes=yt.uniform),pl(z,Qt),vt.needsLights=ml(z),vt.lightsStateVersion=ue,vt.needsLights&&(le.ambientLightColor.value=bt.state.ambient,le.sunLights.value=bt.state.sun,le.sunLightShadows.value=bt.state.sunShadow,le.directionalLights.value=bt.state.directional,le.directionalLightShadows.value=bt.state.directionalShadow,le.spotLights.value=bt.state.spot,le.spotLightShadows.value=bt.state.spotShadow,le.rectAreaLights.value=bt.state.rectArea,le.ltc_1.value=bt.state.rectAreaLTC1,le.ltc_2.value=bt.state.rectAreaLTC2,le.pointLights.value=bt.state.point,le.pointLightShadows.value=bt.state.pointShadow,le.hemisphereLights.value=bt.state.hemi,le.sunShadowMatrix.value=bt.state.sunShadowMatrix,le.sunShadowCascade.value=bt.state.sunShadowCascade,le.directionalShadowMatrix.value=bt.state.directionalShadowMatrix,le.spotLightMatrix.value=bt.state.spotLightMatrix,le.spotLightMap.value=bt.state.spotLightMap,le.pointShadowMatrix.value=bt.state.pointShadowMatrix),vt.numLightProbeGrids=dl(M.state.lightProbeGridArray),vt.currentProgram=Pe,vt.uniformsList=null,Pe}function Wo(z,ot,Et,vt,bt){let Jt=Ct.get(z),ue=Jt.currentProgram.id+","+vt+","+bt,Qt=Jt.programVariants.get(ue);return Qt===void 0?(Qt=dr(z,ot,Et),Jt.programVariants.set(ue,Qt)):(Jt.currentProgram=Qt,Jt.uniformsList=null,Jt.outputColorSpace=vt,Jt.toneMapping=bt),Qt}function qo(z){if(z.uniformsList===null){let ot=z.currentProgram.getUniforms();z.uniformsList=Eo.seqWithValue(ot.seq,z.uniforms)}return z.uniformsList}function pl(z,ot){let Et=Ct.get(z);Et.outputColorSpace=ot.outputColorSpace,Et.batching=ot.batching,Et.batchingColor=ot.batchingColor,Et.instancing=ot.instancing,Et.instancingColor=ot.instancingColor,Et.instancingMorph=ot.instancingMorph,Et.skinning=ot.skinning,Et.morphTargets=ot.morphTargets,Et.morphNormals=ot.morphNormals,Et.morphColors=ot.morphColors,Et.morphTargetsCount=ot.morphTargetsCount,Et.numClippingPlanes=ot.numClippingPlanes,Et.numIntersection=ot.numClipIntersection,Et.vertexAlphas=ot.vertexAlphas,Et.vertexTangents=ot.vertexTangents,Et.toneMapping=ot.toneMapping}function Gr(z,ot,Et,vt,bt){ot.isScene!==!0&&(ot=Nt),te.resetTextureUnits();let Jt=ot.fog,ue=vt.isMeshStandardMaterial||vt.isMeshLambertMaterial||vt.isMeshPhongMaterial?ot.environment:null,Qt=V===null?C.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:He.workingColorSpace,ee=vt.isMeshStandardMaterial||vt.isMeshLambertMaterial&&!vt.envMap||vt.isMeshPhongMaterial&&!vt.envMap,ve=q.get(vt.envMap||ue,ee),me=vt.vertexColors===!0&&!!Et.attributes.color&&Et.attributes.color.itemSize===4,Pe=!!Et.attributes.tangent&&(!!vt.normalMap||vt.anisotropy>0),le=!!Et.morphAttributes.position,De=!!Et.morphAttributes.normal,en=!!Et.morphAttributes.color,Je=Bn;vt.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Je=C.toneMapping);let Ze=Et.morphAttributes.position||Et.morphAttributes.normal||Et.morphAttributes.color,Mn=Ze!==void 0?Ze.length:0,fe=Ct.get(vt),Gn=M.state.lights;if(ft===!0&&(Mt===!0||z!==B)){let ut=z===B&&vt.id===G;yt.setState(vt,z,ut)}let ke=!1,ns=!1;vt.version===fe.__version?fe.needsLights&&fe.lightsStateVersion!==Gn.state.version||bt.isBatchedMesh&&fe.batching===!1||!bt.isBatchedMesh&&fe.batching===!0||bt.isBatchedMesh&&fe.batchingColor===!0&&bt._colorsTexture===null||bt.isBatchedMesh&&fe.batchingColor===!1&&bt._colorsTexture!==null||bt.isInstancedMesh&&fe.instancing===!1||!bt.isInstancedMesh&&fe.instancing===!0||bt.isSkinnedMesh&&fe.skinning===!1||!bt.isSkinnedMesh&&fe.skinning===!0||bt.isInstancedMesh&&fe.instancingColor===!0&&bt.instanceColor===null||bt.isInstancedMesh&&fe.instancingColor===!1&&bt.instanceColor!==null||bt.isInstancedMesh&&fe.instancingMorph===!0&&bt.morphTexture===null||bt.isInstancedMesh&&fe.instancingMorph===!1&&bt.morphTexture!==null||fe.envMap!==ve||vt.fog===!0&&fe.fog!==Jt||fe.numClippingPlanes!==void 0&&(fe.numClippingPlanes!==yt.numPlanes||fe.numIntersection!==yt.numIntersection)||fe.vertexAlphas!==me||fe.vertexTangents!==Pe||fe.morphTargets!==le||fe.morphNormals!==De||fe.morphColors!==en||fe.morphTargetsCount!==Mn||fe.numLightProbeGrids!==dl(M.state.lightProbeGridArray)?ke=!0:(fe.outputColorSpace!==Qt||fe.toneMapping!==Je)&&(ns=!0):(ke=!0,fe.__version=vt.version);let Cn=fe.currentProgram;(ke===!0||ns===!0)&&(Cn=ns===!0?Wo(vt,ot,bt,Qt,Je):dr(vt,ot,bt),W&&vt.isNodeMaterial&&W.onUpdateProgram(vt,Cn,fe));let pr=!1,Ai=!1,ys=!1,Ve=Cn.getUniforms(),wn=fe.uniforms;if(At.useProgram(Cn.program)&&(pr=!0,Ai=!0,ys=!0),vt.id!==G&&(G=vt.id,Ai=!0),pr||B!==z){At.buffers.depth.getReversed()&&z.reversedDepth!==!0&&(z._reversedDepth=!0,z.updateProjectionMatrix()),Ve.setValue(J,"projectionMatrix",z.projectionMatrix),Ve.setValue(J,"viewMatrix",z.matrixWorldInverse);let ct=Ve.map.cameraPosition;ct!==void 0&&ct.setValue(J,xt.setFromMatrixPosition(z.matrixWorld)),Lt.logarithmicDepthBuffer&&Ve.setValue(J,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(vt.isMeshPhongMaterial||vt.isMeshToonMaterial||vt.isMeshLambertMaterial||vt.isMeshBasicMaterial||vt.isMeshStandardMaterial||vt.isShaderMaterial)&&Ve.setValue(J,"isOrthographic",z.isOrthographicCamera===!0),B!==z&&(B=z,Ai=!0,ys=!0)}if(fe.needsLights&&(Gn.state.sunShadowMap.length>0&&Ve.setValue(J,"sunShadowMap",Gn.state.sunShadowMap,te),Gn.state.directionalShadowMap.length>0&&Ve.setValue(J,"directionalShadowMap",Gn.state.directionalShadowMap,te),Gn.state.spotShadowMap.length>0&&Ve.setValue(J,"spotShadowMap",Gn.state.spotShadowMap,te),Gn.state.pointShadowMap.length>0&&Ve.setValue(J,"pointShadowMap",Gn.state.pointShadowMap,te)),bt.isSkinnedMesh){Ve.setOptional(J,bt,"bindMatrix"),Ve.setOptional(J,bt,"bindMatrixInverse");let ut=bt.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),Ve.setValue(J,"boneTexture",ut.boneTexture,te))}bt.isBatchedMesh&&(Ve.setOptional(J,bt,"batchingTexture"),Ve.setValue(J,"batchingTexture",bt._matricesTexture,te),Ve.setOptional(J,bt,"batchingIdTexture"),Ve.setValue(J,"batchingIdTexture",bt._indirectTexture,te),Ve.setOptional(J,bt,"batchingColorTexture"),bt._colorsTexture!==null&&Ve.setValue(J,"batchingColorTexture",bt._colorsTexture,te));let $=Et.morphAttributes;if(($.position!==void 0||$.normal!==void 0||$.color!==void 0)&&st.update(bt,Et,Cn),(Ai||fe.receiveShadow!==bt.receiveShadow)&&(fe.receiveShadow=bt.receiveShadow,Ve.setValue(J,"receiveShadow",bt.receiveShadow)),(vt.isMeshStandardMaterial||vt.isMeshLambertMaterial||vt.isMeshPhongMaterial)&&vt.envMap===null&&ot.environment!==null&&(wn.envMapIntensity.value=ot.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=ib()),Ai){if(Ve.setValue(J,"toneMappingExposure",C.toneMappingExposure),fe.needsLights&&es(wn,ys),Jt&&vt.fog===!0&&dt.refreshFogUniforms(wn,Jt),dt.refreshMaterialUniforms(wn,vt,k,K,M.state.transmissionRenderTarget[z.id]),fe.needsLights&&fe.numLightProbeGrids>0){let ut=v,ct=0;for(let Z of M.state.lightProbeGridArray)Z.texture!==null&&(ut.textures[ct]=Z.texture,ut.min[ct]=Z.boundingBox.min,ut.max[ct]=Z.boundingBox.max,ut.resolution[ct]=Z.resolution,ut.intensity[ct]=Z.intensity,ct++);for(let Z in ut)ut[Z].length=ct;wn.probesSH.value=ut.textures,wn.probesMin.value=ut.min,wn.probesMax.value=ut.max,wn.probesResolution.value=ut.resolution,wn.probesIntensity.value=ut.intensity}Eo.upload(J,qo(fe),wn,te)}if(vt.isShaderMaterial&&vt.uniformsNeedUpdate===!0&&(Eo.upload(J,qo(fe),wn,te),vt.uniformsNeedUpdate=!1),vt.isSpriteMaterial&&Ve.setValue(J,"center",bt.center),Ve.setValue(J,"modelViewMatrix",bt.modelViewMatrix),Ve.setValue(J,"normalMatrix",bt.normalMatrix),Ve.setValue(J,"modelMatrix",bt.matrixWorld),vt.uniformsGroups!==void 0){let ut=vt.uniformsGroups;for(let ct=0,Z=ut.length;ct<Z;ct++){let gt=ut[ct];jt.update(gt,Cn),jt.bind(gt,Cn)}}return Cn}function es(z,ot){z.ambientLightColor.needsUpdate=ot,z.sunLights.needsUpdate=ot,z.sunLightShadows.needsUpdate=ot,z.directionalLights.needsUpdate=ot,z.directionalLightShadows.needsUpdate=ot,z.pointLights.needsUpdate=ot,z.pointLightShadows.needsUpdate=ot,z.spotLights.needsUpdate=ot,z.spotLightShadows.needsUpdate=ot,z.rectAreaLights.needsUpdate=ot,z.hemisphereLights.needsUpdate=ot}function ml(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(z,ot,Et){let vt=Ct.get(z);vt.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,vt.__autoAllocateDepthBuffer===!1&&(vt.__useRenderToTexture=!1),Ct.get(z.texture).__webglTexture=ot,Ct.get(z.depthTexture).__webglTexture=vt.__autoAllocateDepthBuffer?void 0:Et,vt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,ot){let Et=Ct.get(z);Et.__webglFramebuffer=ot,Et.__useDefaultFramebuffer=ot===void 0},this.setRenderTarget=function(z,ot=0,Et=0){V=z,S=ot,L=Et;let vt=null,bt=!1,Jt=!1;if(z){let Qt=Ct.get(z);if(Qt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(J.FRAMEBUFFER,Qt.__webglFramebuffer),D.copy(z.viewport),A.copy(z.scissor),Q=z.scissorTest,At.viewport(D),At.scissor(A),At.setScissorTest(Q),G=-1;return}else if(Qt.__webglFramebuffer===void 0)te.setupRenderTarget(z);else if(Qt.__hasExternalTextures)te.rebindTextures(z,Ct.get(z.texture).__webglTexture,Ct.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let me=z.depthTexture;if(Qt.__boundDepthTexture!==me){if(me!==null&&Ct.has(me)&&(z.width!==me.image.width||z.height!==me.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(z)}}let ee=z.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(Jt=!0);let ve=Ct.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(ve[ot])?vt=ve[ot][Et]:vt=ve[ot],bt=!0):z.samples>0&&te.useMultisampledRTT(z)===!1?vt=Ct.get(z).__webglMultisampledFramebuffer:Array.isArray(ve)?vt=ve[Et]:vt=ve,D.copy(z.viewport),A.copy(z.scissor),Q=z.scissorTest}else D.copy(X).multiplyScalar(k).round(),A.copy(nt).multiplyScalar(k).round(),Q=it;if(Et!==0&&(vt=w),At.bindFramebuffer(J.FRAMEBUFFER,vt)&&At.drawBuffers(z,vt),At.viewport(D),At.scissor(A),At.setScissorTest(Q),bt){let Qt=Ct.get(z.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Qt.__webglTexture,Et)}else if(Jt){let Qt=ot;for(let ee=0;ee<z.textures.length;ee++){let ve=Ct.get(z.textures[ee]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+ee,ve.__webglTexture,Et,Qt)}}else if(z!==null&&Et!==0){let Qt=Ct.get(z.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Qt.__webglTexture,Et)}G=-1};function Vs(z){let ot=Ct.get(z);return(ot.__readFormat!==z.format||ot.__readType!==z.type)&&(ot.__readFormat=z.format,ot.__readType=z.type,ot.__formatReadable=Lt.textureFormatReadable(z.format),ot.__typeReadable=Lt.textureTypeReadable(z.type)),ot}this.readRenderTargetPixels=function(z,ot,Et,vt,bt,Jt,ue,Qt=0){if(!(z&&z.isWebGLRenderTarget)){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ee=Ct.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&ue!==void 0&&(ee=ee[ue]),Array.isArray(ee)&&(ee=ee[0]),ee){let ve=At.getBoundFramebuffer(J.READ_FRAMEBUFFER);At.bindFramebuffer(J.READ_FRAMEBUFFER,ee);try{let me=z.textures[Qt],Pe=me.format,le=me.type;z.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Qt);let De=Vs(me);if(De.__formatReadable===!1){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ot>=0&&ot<=z.width-vt&&Et>=0&&Et<=z.height-bt&&J.readPixels(ot,Et,vt,bt,Vt.convert(Pe),Vt.convert(le),Jt)}finally{At.bindFramebuffer(J.READ_FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(z,ot,Et,vt,bt,Jt,ue,Qt=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ee=Ct.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&ue!==void 0&&(ee=ee[ue]),Array.isArray(ee)&&(ee=ee[0]),ee)if(ot>=0&&ot<=z.width-vt&&Et>=0&&Et<=z.height-bt){let ve=At.getBoundFramebuffer(J.READ_FRAMEBUFFER);At.bindFramebuffer(J.READ_FRAMEBUFFER,ee);let me=z.textures[Qt],Pe=me.format,le=me.type;z.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Qt);let De=Vs(me);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let en=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,en),J.bufferData(J.PIXEL_PACK_BUFFER,Jt.byteLength,J.STREAM_READ),J.readPixels(ot,Et,vt,bt,Vt.convert(Pe),Vt.convert(le),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),At.bindFramebuffer(J.READ_FRAMEBUFFER,ve);let Je=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await jp(J,Je,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,en),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,Jt),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(en),J.deleteSync(Je),Jt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,ot=null,Et=0){let vt=Math.pow(2,-Et),bt=Math.floor(z.image.width*vt),Jt=Math.floor(z.image.height*vt),ue=ot!==null?ot.x:0,Qt=ot!==null?ot.y:0;te.setTexture2D(z,0),At.activeTexture(J.TEXTURE0),J.copyTexSubImage2D(J.TEXTURE_2D,Et,0,0,ue,Qt,bt,Jt),At.unbindTexture()},this.copyTextureToTexture=function(z,ot,Et=null,vt=null,bt=0,Jt=0){let ue,Qt,ee,ve,me,Pe,le,De,en,Je=z.isCompressedTexture?z.mipmaps[Jt]:z.image;if(Et!==null)ue=Et.max.x-Et.min.x,Qt=Et.max.y-Et.min.y,ee=Et.isBox3?Et.max.z-Et.min.z:1,ve=Et.min.x,me=Et.min.y,Pe=Et.isBox3?Et.min.z:0;else{let Ve=Math.pow(2,-bt);ue=Math.floor(z.width*Ve),Qt=Math.floor(z.height*Ve),z.isDataArrayTexture?ee=Je.depth:z.isData3DTexture?ee=Math.floor(Je.depth*Ve):ee=1,ve=0,me=0,Pe=0}vt!==null?(le=vt.x,De=vt.y,en=vt.z):(le=0,De=0,en=0);let Ze=Vt.convert(ot.format),Mn=Vt.convert(ot.type),fe;ot.isData3DTexture?(te.setTexture3D(ot,0),fe=J.TEXTURE_3D):ot.isDataArrayTexture||ot.isCompressedArrayTexture?(te.setTexture2DArray(ot,0),fe=J.TEXTURE_2D_ARRAY):(te.setTexture2D(ot,0),fe=J.TEXTURE_2D),At.activeTexture(J.TEXTURE0),At.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,ot.flipY),At.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ot.premultiplyAlpha),At.pixelStorei(J.UNPACK_ALIGNMENT,ot.unpackAlignment);let Gn=At.getParameter(J.UNPACK_ROW_LENGTH),ke=At.getParameter(J.UNPACK_IMAGE_HEIGHT),ns=At.getParameter(J.UNPACK_SKIP_PIXELS),Cn=At.getParameter(J.UNPACK_SKIP_ROWS),pr=At.getParameter(J.UNPACK_SKIP_IMAGES);At.pixelStorei(J.UNPACK_ROW_LENGTH,Je.width),At.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Je.height),At.pixelStorei(J.UNPACK_SKIP_PIXELS,ve),At.pixelStorei(J.UNPACK_SKIP_ROWS,me),At.pixelStorei(J.UNPACK_SKIP_IMAGES,Pe);let Ai=z.isDataArrayTexture||z.isData3DTexture,ys=ot.isDataArrayTexture||ot.isData3DTexture;if(z.isDepthTexture){let Ve=Ct.get(z),wn=Ct.get(ot),$=Ct.get(Ve.__renderTarget),ut=Ct.get(wn.__renderTarget);At.bindFramebuffer(J.READ_FRAMEBUFFER,$.__webglFramebuffer),At.bindFramebuffer(J.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ct=0;ct<ee;ct++)Ai&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Ct.get(z).__webglTexture,bt,Pe+ct),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Ct.get(ot).__webglTexture,Jt,en+ct)),J.blitFramebuffer(ve,me,ve+ue,me+Qt,le,De,le+ue,De+Qt,J.DEPTH_BUFFER_BIT,J.NEAREST);At.bindFramebuffer(J.READ_FRAMEBUFFER,null),At.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(bt!==0||z.isRenderTargetTexture||Ct.has(z)){let Ve=Ct.get(z),wn=Ct.get(ot);At.bindFramebuffer(J.READ_FRAMEBUFFER,P),At.bindFramebuffer(J.DRAW_FRAMEBUFFER,y);for(let $=0;$<ee;$++)Ai?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Ve.__webglTexture,bt,Pe+$):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Ve.__webglTexture,bt),ys?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,wn.__webglTexture,Jt,en+$):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,wn.__webglTexture,Jt),bt!==0?J.blitFramebuffer(ve,me,ve+ue,me+Qt,le,De,le+ue,De+Qt,J.COLOR_BUFFER_BIT,J.NEAREST):ys?J.copyTexSubImage3D(fe,Jt,le,De,en+$,ve,me,ue,Qt):J.copyTexSubImage2D(fe,Jt,le,De,ve,me,ue,Qt);At.bindFramebuffer(J.READ_FRAMEBUFFER,null),At.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else ys?z.isDataTexture||z.isData3DTexture?J.texSubImage3D(fe,Jt,le,De,en,ue,Qt,ee,Ze,Mn,Je.data):ot.isCompressedArrayTexture?J.compressedTexSubImage3D(fe,Jt,le,De,en,Je.width,Je.height,ee,Ze,Je.data):J.texSubImage3D(fe,Jt,le,De,en,ue,Qt,ee,Ze,Mn,Je):z.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,Jt,le,De,ue,Qt,Ze,Mn,Je.data):z.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,Jt,le,De,Je.width,Je.height,Ze,Je.data):J.texSubImage2D(J.TEXTURE_2D,Jt,le,De,ue,Qt,Ze,Mn,Je);At.pixelStorei(J.UNPACK_ROW_LENGTH,Gn),At.pixelStorei(J.UNPACK_IMAGE_HEIGHT,ke),At.pixelStorei(J.UNPACK_SKIP_PIXELS,ns),At.pixelStorei(J.UNPACK_SKIP_ROWS,Cn),At.pixelStorei(J.UNPACK_SKIP_IMAGES,pr),Jt===0&&ot.generateMipmaps===!0&&ot.mipmapsAutoUpdate===!0&&J.generateMipmap(fe),At.unbindTexture()},this.initRenderTarget=function(z){Ct.get(z).__webglFramebuffer===void 0&&te.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?te.setTextureCube(z,0):z.isData3DTexture?te.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?te.setTexture2DArray(z,0):te.setTexture2D(z,0),At.unbindTexture()},this.resetState=function(){S=0,L=0,V=null,At.reset(),Xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=He._getDrawingBufferColorSpace(t),e.unpackColorSpace=He._getUnpackColorSpace()}}});function rb(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function ob(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function ab(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Wm),this.state=$e.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function lb(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ui.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=$e.DOLLY;break;case Ui.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=$e.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=$e.ROTATE}break;case Ui.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=$e.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=$e.PAN}break;default:this.state=$e.NONE}this.state!==$e.NONE&&this.dispatchEvent(Uf)}function cb(n){switch(this.state){case $e.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case $e.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case $e.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function hb(n){this.enabled===!1||this.enableZoom===!1||this.state!==$e.NONE||(n.preventDefault(),this.dispatchEvent(Uf),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Wm))}function ub(n){this.enabled!==!1&&this._handleKeyDown(n)}function fb(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Zi.ROTATE:if(this.enableRotate===!1){this.state=$e.NONE;break}this._handleTouchStartRotate(n),this.state=$e.TOUCH_ROTATE;break;case Zi.PAN:if(this.enablePan===!1){this.state=$e.NONE;break}this._handleTouchStartPan(n),this.state=$e.TOUCH_PAN;break;default:this.state=$e.NONE}break;case 2:switch(this.touches.TWO){case Zi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=$e.TOUCH_DOLLY_PAN;break;case Zi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=$e.TOUCH_DOLLY_ROTATE;break;default:this.state=$e.NONE}break;default:this.state=$e.NONE}this.state!==$e.NONE&&this.dispatchEvent(Uf)}function db(n){switch(this._trackPointer(n),this.state){case $e.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case $e.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case $e.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case $e.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=$e.NONE}}function pb(n){this.enabled!==!1&&n.preventDefault()}function mb(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function gb(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Gm,Uf,Wm,Rh,Vm,sb,zn,di,$e,Nf,Ch,qm=pn(()=>{Rn();Gm={type:"change"},Uf={type:"start"},Wm={type:"end"},Rh=new Rs,Vm=new Vn,sb=Math.cos(70*yh.DEG2RAD),zn=new tt,di=2*Math.PI,$e={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Nf=1e-6,Ch=class extends Aa{constructor(t,e=null){super(t,e),this.state=$e.NONE,this.target=new tt,this.cursor=new tt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ui.ROTATE,MIDDLE:Ui.DOLLY,RIGHT:Ui.PAN},this.touches={ONE:Zi.ROTATE,TWO:Zi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new tt,this._lastQuaternion=new ze,this._lastTargetPosition=new tt,this._quat=new ze().setFromUnitVectors(t.up,new tt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new vo,this._sphericalDelta=new vo,this._scale=1,this._panOffset=new tt,this._rotateStart=new Gt,this._rotateEnd=new Gt,this._rotateDelta=new Gt,this._panStart=new Gt,this._panEnd=new Gt,this._panDelta=new Gt,this._dollyStart=new Gt,this._dollyEnd=new Gt,this._dollyDelta=new Gt,this._dollyDirection=new tt,this._mouse=new Gt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ob.bind(this),this._onPointerDown=rb.bind(this),this._onPointerUp=ab.bind(this),this._onContextMenu=pb.bind(this),this._onMouseWheel=hb.bind(this),this._onKeyDown=ub.bind(this),this._onTouchStart=fb.bind(this),this._onTouchMove=db.bind(this),this._onMouseDown=lb.bind(this),this._onMouseMove=cb.bind(this),this._interceptControlDown=mb.bind(this),this._interceptControlUp=gb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=$e.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Gm),this.update(),this.state=$e.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;zn.copy(e).sub(this.target),zn.applyQuaternion(this._quat),this._spherical.setFromVector3(zn),this.autoRotate&&this.state===$e.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=di:i>Math.PI&&(i-=di),s<-Math.PI?s+=di:s>Math.PI&&(s-=di),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(zn.setFromSpherical(this._spherical),zn.applyQuaternion(this._quatInverse),e.copy(this.target).add(zn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=zn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new tt(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new tt(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=zn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Rh.origin.copy(this.object.position),Rh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Rh.direction))<sb?this.object.lookAt(this.target):(Vm.setFromNormalAndCoplanarPoint(this.object.up,this.target),Rh.intersectPlane(Vm,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Nf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Nf||this._lastTargetPosition.distanceToSquared(this.target)>Nf?(this.dispatchEvent(Gm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?di/60*this.autoRotateSpeed*t:di/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){zn.setFromMatrixColumn(e,0),zn.multiplyScalar(-t),this._panOffset.add(zn)}_panUp(t,e){this.screenSpacePanning===!0?zn.setFromMatrixColumn(e,1):(zn.setFromMatrixColumn(e,0),zn.crossVectors(this.object.up,zn)),zn.multiplyScalar(t),this._panOffset.add(zn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;zn.copy(s).sub(this.target);let r=zn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(di*this._rotateDelta.x/e.clientHeight),this._rotateUp(di*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(di*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-di*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(di*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-di*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(di*this._rotateDelta.x/e.clientHeight),this._rotateUp(di*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Gt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}});var Ff,Ph,Ro,zf,Ih,Xm=pn(()=>{Rn();qm();Ff=new Vn,Ph=new Tr,Ro=new Gt,zf=new tt,Ih=class extends Ch{constructor(t,e){super(t,e),this.screenSpacePanning=!1,this.mouseButtons={LEFT:Ui.PAN,MIDDLE:Ui.DOLLY,RIGHT:Ui.ROTATE},this.touches={ONE:Zi.PAN,TWO:Zi.DOLLY_ROTATE},this._panWorldStart=new tt}_handleMouseDownPan(t){if(super._handleMouseDownPan(t),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;Ff.setFromNormalAndCoplanarPoint(this.object.up,this.target);let i=this.domElement.getBoundingClientRect();Ro.x=(t.clientX-i.left)/i.width*2-1,Ro.y=-((t.clientY-i.top)/i.height)*2+1,Ph.setFromCamera(Ro,this.object),Ph.ray.intersectPlane(Ff,this._panWorldStart)}_handleMouseMovePan(t){if(this.screenSpacePanning===!0){super._handleMouseMovePan(t);return}let i=this.domElement.getBoundingClientRect();Ro.x=(t.clientX-i.left)/i.width*2-1,Ro.y=-((t.clientY-i.top)/i.height)*2+1,Ph.setFromCamera(Ro,this.object),Ph.ray.intersectPlane(Ff,zf)&&(zf.sub(this._panWorldStart),this._panOffset.copy(zf).negate(),this.update())}}});function xb(){let t=new Uint8Array(262144),e=h=>h*h*(3-2*h),i=(h,f)=>{let u=new Float32Array(h*h);for(let p=0;p<u.length;p++)u[p]=On(p%h,p/h|0,f);return(p,d)=>{p*=h/256,d*=h/256;let _=p|0,g=d|0,m=e(p-_),E=e(d-g),R=_%h,v=(_+1)%h,T=g%h*h,M=(g+1)%h*h;return(u[T+R]*(1-m)+u[T+v]*m)*(1-E)+(u[M+R]*(1-m)+u[M+v]*m)*E}},s=[[4,.5],[9,.27],[21,.15],[47,.08]].map(([h,f],u)=>[i(h,u),f]),r=[[32,.3],[64,.35],[128,.35]].map(([h,f],u)=>[i(h,u+9),f]),o=[[5,.6],[13,.4]].map(([h,f],u)=>[i(h,u+20),f]),a=(h,f,u)=>{let p=0;for(let[d,_]of h)p+=d(f,u)*_;return p},l=h=>Math.max(0,Math.min(255,h*255));for(let h=0;h<256;h++)for(let f=0;f<256;f++){let u=(h*256+f)*4;t[u]=l((a(s,f,h)-.5)*1.5+.5),t[u+1]=l((a(r,f,h)-.5)*1.5+.5),t[u+2]=l(Math.pow(1-Math.min(1,Math.abs(a(o,f,h)-.5)*9),6)),t[u+3]=On(f,h,77)*255}let c=new hs(t,256,256);return c.wrapS=c.wrapT=As,c.magFilter=Pn,c.minFilter=jn,c.generateMipmaps=!0,c.anisotropy=4,c.needsUpdate=!0,c}function Zm(){return new Sn({side:Nn,depthWrite:!1,fog:!1,uniforms:{uNz:Ot.nz,top:Ot.top,bot:Ot.bot,sd:Ot.sunD,sc:Ot.sunC,ng:Ot.night,tm:{value:0},uSky:Ot.sky,uSk:Ot.sk,uSu:Ot.su,uOv:Ot.ov,uTime:Ot.time,uFl:Ot.flash,hd:{value:0}},vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform sampler2D uNz;uniform vec3 top,bot,sd,sc;uniform float ng,tm,uSk,uSu,hd,uOv,uTime,uFl;uniform sampler2D uSky;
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
}`})}function Km(){let n=new Ke({color:16777215});return n.onBeforeCompile=t=>{ni(t),Ds(t),Wa(t),t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`vec3 nb_=vec3(-9.);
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
totalEmissiveRadiance+=diffuseColor.rgb*headl(vGW);`)},n.customProgramCacheKey=()=>"ks-ground"+Lh.on,n}function $m(){let n=new Ke({color:16777215});return n.onBeforeCompile=t=>{ni(t),Ds(t),Wa(t),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
 diffuseColor.rgb=c;}`)},n.customProgramCacheKey=()=>"ks-roof"+Lh.on,n}function Jm(){return Bf(Of(512,256,n=>{for(let t=0;t<900;t++){let e=On(t,1,1)*6.283,i=Math.pow(On(t,2,1),.62)*112,s=128+Math.cos(e)*i,r=128+Math.sin(e)*i,o=60+On(t,3,1)*42+t/900*38-18;n.save(),n.translate(s,r),n.rotate(On(t,4,1)*6.28),n.fillStyle=`hsl(${74+On(t,5,1)*22},${20+On(t,6,1)*14}%,${o*.47}%)`,n.beginPath(),n.ellipse(0,0,8+On(t,7,1)*4,3.4+On(t,8,1)*1.8,0,0,7),n.fill(),n.restore()}n.strokeStyle="#8d9b62",n.lineWidth=6,n.beginPath(),n.moveTo(384,254),n.lineTo(384,8),n.stroke();for(let t=0;t<40;t++){let e=246-t*6,i=92*Math.sin(Math.min(1,(t+5)/24)*1.57)*(1-Math.max(0,t-24)/22);for(let s of[-1,1])n.strokeStyle=`hsl(${76+On(t,s,3)*14},30%,${36+On(t,s,4)*16}%)`,n.lineWidth=4.6,n.beginPath(),n.moveTo(384,e),n.quadraticCurveTo(384+s*i*.6,e-14,384+s*i,e+6),n.stroke()}}))}function kf(n,t=.42){let e=new Ke({map:n,vertexColors:!0,side:Oe,alphaTest:t});return e.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;")},e.customProgramCacheKey=()=>"ks-leaf",e}function jm(){return Bf(Of(256,256,n=>{n.lineCap="round";for(let t=0;t<150;t++){let e=On(t,1,9)-.5,i=(.35+On(t,2,9)*.62)*245*(1-Math.abs(e)*.7),s=128+e*70,r=128+e*235+(On(t,3,9)-.5)*40,o=34+On(t,6,9)*34,a=n.createLinearGradient(0,256,0,256-i);a.addColorStop(0,`hsl(${46+On(t,4,9)*22},26%,${o*.5}%)`),a.addColorStop(1,`hsl(${44+On(t,4,9)*34},32%,${o+16}%)`),n.fillStyle=a;let l=2.2+On(t,7,9)*2.2;n.beginPath(),n.moveTo(s-l,256),n.quadraticCurveTo(s+(r-s)*.25-l,256-i*.6,r,256-i),n.quadraticCurveTo(s+(r-s)*.25+l,256-i*.6,s+l,256),n.fill(),t%9===0&&(n.fillStyle="hsl(44,36%,66%)",n.beginPath(),n.ellipse(r,256-i+6,3,9,(r-s)/260,0,7),n.fill())}}))}function nr(){return Bf(Of(64,128,(n,t,e)=>{let i=n.createImageData(t,e);for(let s=0;s<e;s++)for(let r=0;r<t;r++){let o=Math.max(0,Math.abs(r/t-.5)*2-.45)/.55,a=Math.max(0,Math.abs(s/e-.5)*2-.6)/.4,l=Math.max(0,1-Math.hypot(o,a));i.data[(s*t+r)*4+3]=215*l*l*(3-2*l)}n.putImageData(i,0,0)}))}function Hf(n,{half:t=0,trunk:e}={}){let i=[],s=[],r=[],o=[],a=new ze,l=new tt,c=new tt(0,0,1),h=new tt;if(n.forEach(({at:u,dir:p,s:d,w:_=d,roll:g=0,tint:m=1,nrm:E},R)=>{a.setFromUnitVectors(c,h.copy(p).normalize());let v=(E||p).clone().normalize(),T=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,b])=>{let O=x*Math.cos(g)-b*Math.sin(g),C=x*Math.sin(g)+b*Math.cos(g);return l.set(O*_,C*d,0).applyQuaternion(a).add(u).toArray()}),M=[[0,0],[1,0],[1,1],[0,1]].map(([x,b])=>[t*.5+x*.5,b]);for(let x of[0,1,2,0,2,3])i.push(...T[x]),s.push(v.x,v.y,v.z),r.push(...M[x]),o.push(m,m,m*.95)}),e){let u=e.toNonIndexed(),p=u.attributes.position;for(let d=0;d<p.count;d++)i.push(p.getX(d),p.getY(d),p.getZ(d)),s.push(u.attributes.normal.getX(d),u.attributes.normal.getY(d),u.attributes.normal.getZ(d)),r.push(.25,.5),o.push(.62,.47,.36)}let f=new ye;return f.setAttribute("position",new ne(i,3)),f.setAttribute("normal",new ne(s,3)),f.setAttribute("uv",new ne(r,2)),f.setAttribute("color",new ne(o,3)),f}var On,Ot,Lh,Ym,ni,Oi,Wa,Ds,Of,Bf,pi=pn(()=>{Rn();On=(n,t,e)=>{let i=Math.sin(n*127.1+t*311.7+e*74.7)*43758.5453;return i-Math.floor(i)};Ot={nz:{value:xb()},map:{value:0},top:{value:new re},bot:{value:new re},sunD:{value:new tt(0,1,0)},sunC:{value:new re},night:{value:0},brake:{value:0},hp:{value:new Fe},hy:{value:-9999},tc:{value:null},tn:{value:null},fc:{value:null},fn:{value:null},td:{value:null},wet:{value:0},rain:{value:0},ov:{value:0},cs:{value:0},si:{value:3},ref:{value:null},refM:{value:new pe},refK:{value:0},sky:{value:null},sk:{value:0},su:{value:0},time:{value:0},flash:{value:0}},Lh={on:!1},Ym=()=>{Lh.on=!0};Le.fog_fragment=`#ifdef USE_FOG
#ifdef KSFOG
{vec3 fd=normalize((vec4(-vViewPosition,0.)*viewMatrix).xyz);float ff=fogNear>5000.?smoothstep(fogNear,fogFar,vFogDepth):1.-exp(-pow(max(0.,vFogDepth-20.)/(fogFar*.42),1.15));float sg=pow(max(0.,dot(normalize(fd.xz+1e-5),normalize(uSunD.xz))),5.)*(1.-uNight*.8);gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(fogColor,min(vec3(1.),fogColor*.55+uSunC*.5),sg*.55),ff);}
#else
gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,smoothstep(fogNear,fogFar,vFogDepth));
#endif
#endif`;ni=n=>{n.uniforms.uNz=Ot.nz,n.uniforms.uMap=Ot.map,n.uniforms.uTop=Ot.top,n.uniforms.uBot=Ot.bot,n.uniforms.uSunD=Ot.sunD,n.uniforms.uSunC=Ot.sunC,n.uniforms.uNight=Ot.night,n.uniforms.uBrake=Ot.brake,n.uniforms.uHP=Ot.hp,n.uniforms.uHY=Ot.hy;for(let[t,e]of[["uTC",Ot.tc],["uTN",Ot.tn],["uFC",Ot.fc],["uFN",Ot.fn],["uTD",Ot.td],["uWet",Ot.wet],["uRain",Ot.rain],["uOv",Ot.ov],["uCs",Ot.cs],["uSI",Ot.si],["uRef",Ot.ref],["uRefM",Ot.refM],["uRefK",Ot.refK],["uSky",Ot.sky],["uSk",Ot.sk],["uSu",Ot.su],["uTime",Ot.time]])n.uniforms[t]=e;Lh.on&&(n.fragmentShader=`#define KS_TX 1
`+n.fragmentShader)},Oi=`#define KSFOG 1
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
`,Wa=n=>{n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
#ifdef KS_TX
if(nb_.x>-8.)normal=normalize((viewMatrix*vec4(nb_,0.)).xyz);
#endif`)},Ds=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGW;`).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 g_=vec4(transformed,1.);
#ifdef USE_INSTANCING
g_=instanceMatrix*g_;
#endif
vGW=(modelMatrix*g_).xyz;}`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGW;
`+Oi).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse*=cshd(vGW);`)};Of=(n,t,e)=>{let i=document.createElement("canvas");return i.width=n,i.height=t,e(i.getContext("2d"),n,t),i},Bf=n=>{let t=new Jn(n);return t.colorSpace=je,t.anisotropy=2,t}});function Gf(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new ye;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let f=n[h],u=0,p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[d].length!==n[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let u=0;u<n.length;++u){let p=n[u].index;for(let d=0;d<p.count;++d)f.push(p.getX(d)+h);h+=n[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Qm(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let _=0;_<o[h].length;++_)p.push(o[h][_][u]);let d=Qm(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function Qm(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?ci:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ge(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,p=h.count;u<p;u++)for(let d=0;d<e;d++){let _=h.getComponent(u,d);a.setComponent(u+f,d,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var vb,zw,t0=pn(()=>{Rn();vb=new Float64Array(1),zw=new Int32Array(vb.buffer)});function n0({Buf:n,C:t,ground:e,scene:i,wallM:s,geo:r,U:o}){let a=new n,l=t("#77736b"),c=t("#d9c79c"),h=t("#a9583f"),f=t("#efeee8"),u=t("#ded8ca"),p=t("#6b4a33"),d=t("#32383a"),_=t("#9aa3a5"),g=t("#c23b2c"),m=t("#2f62b5"),E=t("#d98a34"),R=t("#a9aca8"),v=t("#138a78"),T=4,M=(w,P,y,S,L)=>{let V=Math.hypot(P[0]-w[0],P[1]-w[1]);a.quad([w[0],y,w[1]],[P[0],y,P[1]],[P[0],S,P[1]],[w[0],S,w[1]],L,0,0,V,S-y,[T,1])},x=(w,P,y=9)=>{let S=e(w,P);a.box(w,S,P,.12,y,.12,0,_),a.box(w+.95,S+y-1.3,P,1.8,1.2,.05,0,f);for(let L of[.12,.92])a.box(w+.95,S+y-1.3+L,P,1.8,.16,.07,0,m);a.box(w+.95,S+y-.85,P,.35,.32,.08,.78,m)},b=(w,P,y,S,L,V)=>{let G=Math.hypot(P[0]-w[0],P[1]-w[1]),B=[(P[0]-w[0])/G,(P[1]-w[1])/G],D=[-B[1],B[0]],A=Math.max(e(...w),e(...P)),Q=(Y,rt,X=0)=>{let nt=Y?P:w,it=Y?X:-X;return[nt[0]+D[0]*rt*(y/2+X)+B[0]*it,nt[1]+D[1]*rt*(y/2+X)+B[1]*it]},U=[Q(0,-1),Q(1,-1),Q(1,1),Q(0,1)];for(let Y=0;Y<4;Y++)M(U[Y],U[(Y+1)%4],A-2,A+S,V);let H=.45,N=[w[0]-B[0]*H,A+S+L,w[1]-B[1]*H],K=[P[0]+B[0]*H,A+S+L,P[1]+B[1]*H],k=Y=>[Y[0],A+S-.12,Y[1]];a.quad(k(Q(0,1,H)),k(Q(1,1,H)),K,N,h,0,0,G,y/2,[6,0]),a.quad(k(Q(1,-1,H)),k(Q(0,-1,H)),N,K,h,0,0,G,y/2,[6,0]);for(let Y of[0,1]){let rt=Q(Y,-1),X=Q(Y,1),nt=Y?P:w;a.tri([rt[0],A+S,rt[1]],[X[0],A+S,X[1]],[nt[0],A+S+L,nt[1]],V,[[0,0],[y,0],[y/2,L]],[T,1])}for(let Y=3;Y<G-2;Y+=4.2)for(let rt of[-1,1]){let X=w[0]+B[0]*Y+D[0]*rt*y/2,nt=w[1]+B[1]*Y+D[1]*rt*y/2;a.box(X,A+1.3,nt,.9,1.5,.14,Math.atan2(B[1],B[0]),d),a.box(X,A+2.8,nt,1.2,.22,.2,Math.atan2(B[1],B[0]),c)}return A};b([68.5,-2485.5],[108,-2478.7],9.5,4,2,l),b([68.4,-2479.5],[66.4,-2466],6.6,4,1.7,l),b([104.6,-2474],[102.6,-2458.6],9.2,4,2,l),b([123.5,-2469],[131,-2467.6],6.6,3.6,1.5,l);{let w=e(127,-2482),P=[[122.9,-2490.7],[132.8,-2490.7],[132.8,-2473.2],[122.9,-2473.2]].reverse();for(let y=0;y<4;y++)M(P[y],P[(y+1)%4],w-2,w+7.8,l);a.box(127.85,w+7,-2482,9.4,.2,17,0,u),a.box(121.9,w+3.6,-2482,2,.18,15,0,p);for(let y=-2489;y<=-2475;y+=3.5)a.box(121,w,y,.16,6.4,.16,0,p);a.box(121,w+4.5,-2482,.08,.1,15,0,p),a.box(121.8,w+6.4,-2482,2.6,.16,15.6,0,h),a.box(127.8,w+7.8,-2489,.1,5,.1,0,_),a.box(128.8,w+11.4,-2489,1.8,1.2,.05,0,f),a.box(128.8,w+11.5,-2489,1.8,.16,.07,0,m),a.box(128.8,w+12.3,-2489,1.8,.16,.07,0,m)}{let w=e(-173,461),P=[[-179.2,466.3],[-167.2,466.3],[-167.2,455.3],[-179.2,455.3]];for(let S=0;S<4;S++)M(P[S],P[(S+1)%4],w-1.5,w+1.7,l),M(P[S],P[(S+1)%4],w+1.7,w+4.6,c);a.box(-173.2,w+4.6,460.8,12.7,.4,11.7,0,u);for(let[S,L,V]of[[-176.4,466.35,0],[-170,466.35,0],[-167.1,463,1.57],[-167.1,458.6,1.57],[-176.2,455.25,0],[-170.2,455.25,0]])a.box(S,w+1.2,L,1.25,2.4,.16,V,c),a.box(S,w+1.3,L,.85,2.1,.24,V,d);a.box(-173.2,w+.2,455.25,1.4,2.8,.22,0,m);for(let S of[-179,-175.1,-171.3,-167.4])a.box(S,w,452.3,.4,4.2,.4,0,f);a.box(-173.2,w+4.2,452.3,12.6,.35,.4,0,f);for(let S=-179;S<=-167;S+=1.5)a.box(S,w+4.3,453.8,.22,.25,3.4,0,f);let y=(S,L,V,G,B,D=8)=>{for(let A=0;A<D;A++){let Q=A/D*6.2832,U=(A+1)/D*6.2832;a.quad([-181+Math.cos(U)*S,V,457+Math.sin(U)*S],[-181+Math.cos(Q)*S,V,457+Math.sin(Q)*S],[-181+Math.cos(Q)*L,V+G,457+Math.sin(Q)*L],[-181+Math.cos(U)*L,V+G,457+Math.sin(U)*L],B,0,0,1,G,[T,1])}};for(let S=0;S<9;S++)y(1.45-S*.03,1.42-S*.03,w-.5+S*.85,.85,S%2?c:l);y(1.2,1.95,w+7.15,.5,c),y(1.95,0,w+7.65,.02,u),y(.75,.7,w+7.65,2,l),y(.85,.1,w+9.65,.9,l)}{let[w,P]=r(35.57668,33.238),y=e(w,P),S=[],L=-.6;for(let[A,Q,U]of[[5.4,5.4,.9],[4.6,4.6,.5],[3.7,3.4,1.5],[3,2.1,3.1],[2.3,2.3,.22]]){let H=new Ni(Q/1.4142,A/1.4142,U,4,1);H.rotateY(Math.PI/4),H.scale(1,1,.82),H.translate(0,L+U/2,0);let N=H.toNonIndexed();N.computeVertexNormals(),S.push(N),L+=U}let V=(A,Q,U,H,N=1,K=1,k=1)=>{let Y=new _a(A,2);Y.scale(N,K,k),Y.translate(Q,L+U,H),S.push(Y)};V(.72,0,.75,-.25,1,1.05,1.1),V(.62,0,1.45,.1,1,1.25,.95),V(.55,0,2.15,.22,1.05,1,1),V(.33,0,2.62,.42,.9,1.25,.9);for(let A of[-1,1])V(.24,A*.38,.75,.62,1,3,1),V(.36,A*.62,.4,.2,.8,1,1.5),V(.22,A*.4,.12,.85,1,.6,1.4),V(.13,A*.27,2.62,.16);for(let A of S)A.deleteAttribute("uv");let G=new ae(Gf(S),new Ke({color:15327954}));G.position.set(w,y,P),G.rotation.y=1.9,G.castShadow=G.receiveShadow=!0,i.add(G);let B=[];for(let[A,Q]of[[2.6,6],[3.3,7],[4,6.5],[4.7,7.5],[5.4,6.5]]){let U=new Yi(1.15,9,9).scale(1,4.4,1),H=w+Math.cos(A)*Q,N=P+Math.sin(A)*Q;U.translate(H,e(H,N)+4.9,N),B.push(U)}let D=new ae(Gf(B),new Ke({color:3954230}));D.castShadow=!0,i.add(D)}{let w=(P,y,S,L,V,G)=>{let B=e(P,y);for(let D=0;D<V;D++)for(let A=0;A<6;A++){let Q=G(D,A);a.box(P+S*D*.85,B-1,y+(A-2.5)*L/6,.85,1.4+D*.45,L/6-(A===2||A===3?.1:.5),0,Q)}a.box(P+S*V*.85,B,y,.12,2+V*.45,L,0,_)};w(-20.5,419.5,1,94,18,()=>R),w(-101.5,397,-1,54,13,(P,y)=>P>8?f:y===1||y===4?E:m);{let P=e(-114,397);a.box(-114.6,P,397,2.6,7.4,18,0,R),a.box(-114.6,P+7.2,397,3.4,2.8,20,0,f),a.box(-112.8,P+7.9,397,.1,1.3,18,0,d)}for(let[P,y]of[[-106,372],[-112,470],[-12,372],[-18,478]]){let S=e(P,y);for(let L=0;L<6;L++)a.box(P,S+L*5,y,.7,5,.7,0,L%2?g:f);a.box(P,S+28.5,y,4.6,2.4,.5,P<-50?-.7:.7,f)}for(let P of[361,474.5]){let S=e(-62,P);for(let L of[-3.66,3.66])a.box(-62+L,S,P,.14,2.44,.14,0,f);a.box(-62,S+2.44,P,7.4,.14,.14,0,f)}}{let P=e(-665,243);a.box(-665,P+4.6,243,9.5,.7,56,-.08,u);for(let y=-25;y<=25;y+=6.2)for(let S of[-2.6,2.6]){let L=-665+S+y*.08,V=243+y;a.box(L,e(L,V),V,.45,4.8,.45,0,u)}for(let y=0;y<6;y++){let S=-652+y*.3,L=222+y*7.6,V=e(S,L);a.box(S,V+.4,L,11.6,1,2.5,.22,v),a.box(S,V+1.4,L,11.5,1.2,2.46,.22,d),a.box(S,V+2.6,L,11.6,.4,2.5,.22,f);for(let G of[-3.8,3.6])a.box(S+G,V,L+G*.22,.95,.9,2.55,.22,t("#141617"))}}{let y=e(-817.5,581);a.box(-817.5,y-.6,581,2.4,1.1,14,0,t("#a8987c")),a.box(-817.5,y+.5,581,.4,2.7,9.5,0,f);for(let S=0;S<6;S++)a.box(-817.5+.23,y+.9,581-3.95+S*1.58,.06,2,1.2,0,t("#cfcabd"));for(let S of[0,1.7,3.4])x(-817.5+.4,570+S)}let O=t("#4d6156"),C=t("#b98f63"),F=t("#6f6b64");{let y=e(6,-2826);a.box(6,y-.4,-2826,2.6,.8,2.6,.3,u),a.box(6,y+.4,-2826,1.5,1.3,1.5,.3,O);let S=(L,V,G,B,D=0,A=0)=>{for(let Q=0;Q<9;Q++){let U=Q/9*6.2832,H=(Q+1)/9*6.2832;a.quad([6+D+Math.cos(H)*L,y+G,-2826+A+Math.sin(H)*L],[6+D+Math.cos(U)*L,y+G,-2826+A+Math.sin(U)*L],[6+D+Math.cos(U)*V,y+B,-2826+A+Math.sin(U)*V],[6+D+Math.cos(H)*V,y+B,-2826+A+Math.sin(H)*V],O,0,0,1,1,[9,0])}};S(.62,.5,1.7,3.2),S(.5,.56,3.2,4.1),S(.56,.16,4.1,4.45),S(.16,.24,4.4,4.65),S(.24,.22,4.65,4.95),S(.3,.05,4.95,5.15),a.box(6+.1,y+3.2,-2826+.52,.75,1,.14,.3,O),a.box(6-.7,y+1.7,-2826+.2,.09,3.1,.09,0,O)}{for(let y=0;y<3;y++)for(let S=0;S<11;S++){let L=Math.PI+.35+S*.22,V=6.2+y*1.5,G=-10+Math.cos(L)*V,B=-2794+Math.sin(L)*V,D=e(G,B);a.box(G,D-1,B,1.35,1.45+y*.5,V*.235,-L,F),a.box(G,D+.45+y*.5,B,1.2,.1,V*.235,-L,u)}for(let[y,S,L]of[[3.4,1.5,1.5],[4.6,-.6,1]]){let V=e(-10+y,-2794+S);a.box(-10+y,V-.2,-2794+S,L,L*1.1,.7,1.2,C)}}{let w=t("#b3a48b"),P=(y,S,L,V,G,B,D=0)=>a.box(y,e(y,S)+D-.3,S,L,V,G,B,w);P(32,-2694,.55,3.4,.55,.2),P(34.4,-2693.2,.6,3.4,.6,.1),P(33.2,-2693.6,3.6,.55,1.3,-.3,3.3),P(31,-2694.6,2,.4,.6,-.3,1.6);for(let[y,S,L]of[[29.4,-2697,2],[27.8,-2699.4,1.8],[26.4,-2701.8,1.6]])P(y,S,.5,L,.5,y)}{let y=e(-66.5,-3066);a.box(-66.5+1.6,y-.5,-3066,.5,2.1,13,0,F),a.box(-66.5,y-.3,-3066,2.2,.5,8,0,u);for(let[S,L,V]of[[-2.4,2.2,1.2],[0,2.7,1.6],[2.2,2.2,1.2]])a.box(-66.5+.3,y+.2,-3066+S,.3,L,V,0,f);a.box(-66.5-.8,y-.1,-3062,.5,2,.6,.3,C)}let W=new ae(a.geo(),s);W.castShadow=W.receiveShadow=!0,i.add(W)}function i0({D:n,Buf:t,C:e,ground:i,chunks:s,chunkOf:r,cells:o,cellOf:a,wallM:l,U:c,hs:h,lift:f=()=>0,parkedGeo:u,parkedFar:p,parkedMat:d}){let _=o.map(()=>new t),g=["#cdbf9f","#b9ab8d","#d9d0bd","#8b867b"].map(e),m=["#5f7a3f","#6d8647"].map(e),E=e("#4b5753");n.wl.forEach(([H,N,K,k,Y],rt)=>{H/=10,N/=10,K/=10,k/=10;let X=_[a(H,N).id],nt=i(H,N),it=i(K,k),et=Math.hypot(K-H,k-N),mt=-(k-N)/et*.13,ft=(K-H)/et*.13,Mt=Y===3?.75:Y===1?1:1.3,at=g[(Y+(rt>>5))%4],xt=(pt,Nt,St,Ht,J)=>{let Wt=[mt*St,ft*St],Bt=[H+Wt[0],N+Wt[1]],Lt=[K+Wt[0],k+Wt[1]],At=[K-Wt[0],k-Wt[1]],se=[H-Wt[0],N-Wt[1]];X.quad([Bt[0],nt+pt,Bt[1]],[Lt[0],it+pt,Lt[1]],[Lt[0],it+Nt,Lt[1]],[Bt[0],nt+Nt,Bt[1]],Ht,0,0,et,Nt-pt,J),X.quad([At[0],it+pt,At[1]],[se[0],nt+pt,se[1]],[se[0],nt+Nt,se[1]],[At[0],it+Nt,At[1]],Ht,0,0,et,Nt-pt,J),X.quad([Bt[0],nt+Nt,Bt[1]],[Lt[0],it+Nt,Lt[1]],[At[0],it+Nt,At[1]],[se[0],nt+Nt,se[1]],Ht,0,0,1,1,[9,0])};if(xt(-.4,Mt,1,at,[4,1]),Y===1&&xt(Mt,Mt+.85+h(rt)*.4,3.2,m[rt%2],[7,0]),Y===3){xt(Mt+.9,Mt+.97,.35,E,[9,0]);for(let pt=0;pt<5;pt++){let Nt=pt/5;X.box(H+(K-H)*Nt,nt+(it-nt)*Nt+Mt,N+(k-N)*Nt,.05,.95,.05,0,E)}}}),o.forEach((H,N)=>{if(_[N].p.length){let K=new ae(_[N].geo(),l);K.castShadow=K.receiveShadow=!0,H.group.add(K),H.near.push([K,1100])}});let R=new Ke({vertexColors:!0,side:Oe}),v=["#f1f1ee","#e9e9e6","#c9ccce","#8c9196","#3f454a","#1f2326","#a9372c","#31557d","#b9ad97"].map(e),T=(H,N,K,k,Y,rt,X=o,nt=a)=>{let it=X.map(()=>[]);for(let et of typeof H=="string"?n[H]:H)it[nt(et[0]/10,et[1]/10).id].push(et);X.forEach((et,mt)=>{if(!it[mt].length)return;let ft=new un(N,K,it[mt].length);it[mt].forEach((Mt,at)=>{Y(ft,Mt,at),H==="cr"&&(Mt.m??=[]).push([ft,at])}),ft.computeBoundingSphere(),ft.castShadow=rt,et.group.add(ft),et.near.push([ft,k]),N===u&&p&&(et.swap??=[]).push([ft,70,u,p]),(K===P||K===y)&&et.lit.push(ft)})},M=new pe,x=new ze,b=new ze,O=new tt(0,1,0),C=new tt,F=new tt(1,1,1),W=new tt,w=new tt,P=new on({color:16767392,fog:!1}),y=new on({color:16758889,transparent:!0,depthWrite:!1,blending:Ps,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-12,vertexColors:!0});T("cr",u,d,1e3,(H,[N,K,k,Y],rt)=>{N/=10,K/=10,k/=100;let X=Math.cos(k)*.8,nt=-Math.sin(k)*.8,it=f(N+X,K+nt),et=f(N-X,K-nt),mt=(et-it)/1.6;w.set(i(N-1.5,K)-i(N+1.5,K)+3*mt*X/.8,3,i(N,K-1.5)-i(N,K+1.5)+3*mt*nt/.8).normalize(),x.setFromUnitVectors(O,w).multiply(b.setFromAxisAngle(O,k)),H.setMatrixAt(rt,M.compose(C.set(N,i(N,K)+.16+(it+et)/2,K),x,(ft=>ft<.34?W.set(.96,1.03,.88):ft<.58?W.set(1.04,1.17,1.02):ft<.65?W.set(1.04,1.36,1.06):W.set(1,.97,1.03))(h(rt*3.7+N)))),H.setColorAt(rt,v[Y])},!0);{let H=new Dn(2.7,5.3);H.rotateX(-Math.PI/2);let N=new on({map:nr(),transparent:!0,opacity:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-7,polygonOffsetUnits:-14});T("cr",H,N,260,(K,[k,Y,rt],X)=>{k/=10,Y/=10,w.set(i(k-1.5,Y)-i(k+1.5,Y),3,i(k,Y-1.5)-i(k,Y+1.5)).normalize(),x.setFromUnitVectors(O,w).multiply(b.setFromAxisAngle(O,rt/100)),K.setMatrixAt(X,M.compose(C.set(k,i(k,Y)+.19,Y),x,F))},!1)}let S=new t,L=e("#234f4b");S.box(0,0,0,.17,1.1,.17,0,L),S.box(0,1.1,0,.11,6.5,.11,.78,L),S.box(0,7.4,.9,.07,.07,1.9,0,L),S.box(0,7.32,1.7,.3,.12,.7,0,e("#cfd3cf"));let V=new us(.32,.1,.7);V.translate(0,7.28,1.7);let G=new Mi(11,20);G.rotateX(-Math.PI/2),G.translate(0,.35,3.2);{let H=G.attributes.position.count,N=new Float32Array(H*3);N.set([.27,.27,.27],0),G.setAttribute("color",new Ge(N,3))}let B=(H,[N,K,k],Y)=>{N/=10,K/=10,H.setMatrixAt(Y,M.compose(C.set(N,i(N,K),K),x.setFromAxisAngle(O,k/100),F))},D=(H,[N,K,k],Y)=>{N/=10,K/=10,w.set(i(N-5,K)-i(N+5,K),10,i(N,K-5)-i(N,K+5)).normalize(),x.setFromUnitVectors(O,w).multiply(b.setFromAxisAngle(O,k/100)),H.setMatrixAt(Y,M.compose(C.set(N,i(N,K),K),x,F))};T("lp",S.geo(),R,800,B,!0),T("lp",V,P,5200,B,!1,s,r),T("lp",G,y,4200,D,!1,s,r),Q(),U();function A(H,N,K){let k=!1;for(let Y=0,rt=H.length-2;Y<H.length;rt=Y,Y+=2)H[Y+1]>K!=H[rt+1]>K&&N<(H[rt]-H[Y])*(K-H[Y+1])/(H[rt+1]-H[Y+1])+H[Y]&&(k=!k);return k}function Q(){let H=[],N=[];for(let[X,,nt]of n.a){if(X!=="cemetery")continue;let it=1e9,et=-1e9,mt=1e9,ft=-1e9;for(let Mt=0;Mt<nt.length;Mt+=2)it=Math.min(it,nt[Mt]),et=Math.max(et,nt[Mt]),mt=Math.min(mt,nt[Mt+1]),ft=Math.max(ft,nt[Mt+1]);for(let Mt=mt+30;Mt<ft;Mt+=34)for(let at=it+30;at<et;at+=21){let xt=H.length,pt=Math.round((Mt-mt)/34),Nt=Math.round((at-it)/21);pt%9===4||Nt%14===7||h(at*.7+Mt)<.22||[[-25,0],[25,0],[0,-25],[0,25]].every(([St,Ht])=>A(nt,at+St,Mt+Ht))&&H.push([at,Mt,0,h(xt)*4|0])}for(let Mt=0;Mt<nt.length;Mt+=2){let at=(Mt+2)%nt.length,xt=Math.hypot(nt[at]-nt[Mt],nt[at+1]-nt[Mt+1]);for(let pt=40;pt<xt;pt+=95)N.push([nt[Mt]+(nt[at]-nt[Mt])*pt/xt,nt[Mt+1]+(nt[at+1]-nt[Mt+1])*pt/xt,0,0])}}let K=new t,k=e("#ffffff");K.box(0,0,0,.85,.45,1.8,0,k),K.box(0,.4,-.8,.75,.85,.16,0,k);let Y=["#e6e1d6","#d6cfc0","#8d8b88","#f0ede6"].map(e);T(H,K.geo(),R,420,(X,[nt,it,,et],mt)=>{B(X,[nt,it,0],mt),X.setColorAt(mt,Y[et])},!0);let rt=new Yi(1,6,6).toNonIndexed();rt.scale(1,5,1),rt.translate(0,4.8,0),rt.setAttribute("color",new ne(new Float32Array(rt.attributes.position.count*3).map((X,nt)=>[.045,.095,.035][nt%3]),3)),T(N,rt,R,2200,B,!0)}function U(){let H=new t,N=e("#c8352f"),K=e("#2a62c4"),k=e("#e58a2c"),Y=e("#29406b"),rt=(nt,it)=>{let et=[[nt-1.1,3.6,-1.1],[nt+1.1,3.6,-1.1],[nt+1.1,3.6,1.1],[nt-1.1,3.6,1.1]],mt=[nt,4.9,0];for(let ft=0;ft<4;ft++)H.tri(et[(ft+1)%4],et[ft],mt,it,[[0,0],[1,0],[0,1]],[9,0])};for(let nt of[-1.5,1.5]){for(let it of[-.85,.85])for(let et of[-.85,.85])H.box(nt+it,0,et,.12,3.7,.12,0,Y);H.box(nt,1.5,0,1.8,.12,1.8,0,k);for(let it of[-.85,.85])H.box(nt,1.6,it,1.7,.75,.06,0,nt<0?k:N)}rt(-1.5,k),rt(1.5,N),H.box(0,1.5,0,1.4,.1,.9,0,Y);for(let nt=0;nt<7;nt++)H.box(-2.6-nt*.42,1.35-nt*.2,0,.5,.12,.75,0,N),H.box(1.5,1.35-nt*.2,1.15+nt*.42,.8,.3,.5,0,K);for(let nt of[-3.2,-5.6])H.box(4.6,0,nt,.12,2.4,.12,0,Y);H.box(4.6,2.3,-4.4,.12,.12,2.6,0,Y);for(let nt of[-3.9,-4.9]){H.box(4.6,.5,nt,.5,.08,.3,0,N);for(let it of[-.13,.13])H.box(4.6,.55,nt+it,.03,1.8,.03,0,Y)}let X=[];for(let[nt,,it]of n.a)if(nt==="playground"){let et=0,mt=0;for(let ft=0;ft<it.length;ft+=2)et+=it[ft],mt+=it[ft+1];et*=2/it.length,mt*=2/it.length,X.push([et,mt,h(et)*628,0])}T(X,H.geo(),R,1e3,B,!0)}}function r0({D:n,Buf:t,C:e,ground:i,hs:s,wood:r,tiles:o,cellOf:a,wallM:l,clear:c}){let h=[],f=[];h.lamps=[];let u=new Map,p=(b,O)=>{let C=a(b,O);return u.has(C)||u.set(C,new t),u.get(C)},d=e("#a9b0b2"),_=e("#1f4b49"),g=e("#7d1c22"),m=e("#e9e7e0"),E=e("#a3a39e"),R=e("#54483a"),v=e("#dfe5e2"),T=e("#b5afa3");for(let b of n.r)if(b[0]==="trunk"&&b[2]){let O=b[7];for(let C=2;C<O.length;C+=2){let F=[O[C-2]/10,O[C-1]/10],W=[O[C]/10,O[C+1]/10],w=Math.hypot(W[0]-F[0],W[1]-F[1]);w>.5&&f.push({a:F,d:[(W[0]-F[0])/w,(W[1]-F[1])/w],L:w,w:b[1],town:!!b[5]})}}let M=0,x=0;for(let b of f){let C=Math.atan2(b.d[1],b.d[0]),F=[b.d[1],-b.d[0]];for(let W=2.5/2;W<b.L;W+=2.5,M++){let w=b.a[0]+b.d[0]*W,P=b.a[1]+b.d[1]*W;if(b.d[1]<0){let y=99;for(let S of f){if(S.d[0]*b.d[0]+S.d[1]*b.d[1]>-.8)continue;let L=w-S.a[0],V=P-S.a[1],G=L*S.d[0]+V*S.d[1];if(G<0||G>S.L)continue;let B=-(L-S.d[0]*G),D=-(V-S.d[1]*G),A=B*F[0]+D*F[1];A>0&&A<30&&(y=Math.min(y,A-b.w/2-S.w/2))}if(y>1&&y<16){let S=b.w/2+y/2,L=w+F[0]*S,V=P+F[1]*S;if(c(L,V,-1.5)&&c(L+b.d[0]*3,V+b.d[1]*3,-1.5)&&c(L-b.d[0]*3,V-b.d[1]*3,-1.5)){let G=p(L,V),B=i(L,V),D=Math.max(.35,y/2-.25);x++;for(let A of[-1,1])h.push([L+F[0]*D*A-b.d[0]*2.5/2,V+F[1]*D*A-b.d[1]*2.5/2,L+F[0]*D*A+b.d[0]*2.5/2,V+F[1]*D*A+b.d[1]*2.5/2]);y<5.5&&G.box(L,B-.3,V,2.5+.3,.46,D*2-.3,C,R);for(let A of[-1,1])G.box(L+F[0]*D*A,B-.3,V+F[1]*D*A,2.5+.02,.5,.2,C,x%2?m:E);if(b.town){let A=D-.3>.3?D-.35:0,Q=L-F[0]*A,U=V-F[1]*A,H=B+.15;G.box(Q,H+1,U,2.5,.045,.045,C,d),G.box(Q,H+.14,U,2.5,.035,.035,C,d);for(let N of[-.5,.5])G.box(Q+b.d[0]*2.5*N*.98,H,U+b.d[1]*2.5*N*.98,.05,1.08,.05,C,d);for(let N=1;N<9;N++)G.box(Q+b.d[0]*2.5*(N/9-.5),H+.14,U+b.d[1]*2.5*(N/9-.5),.014,.86,.014,C,d)}for(let A=0;A<(y>3?5:3);A++){let Q=(s(M*3+A)-.5)*(D*1.3);r.push([L+F[0]*Q+(s(M+A)-.5)*1.6*b.d[0],V+F[1]*Q+(s(M+A)-.5)*1.6*b.d[1],.3+s(M*7+A)*.26,5])}if(x%9===4&&r.push([L,V,.34,6]),y>5&&x%14===9&&r.push([L,V,.8+s(M)*.2,s(M)<.6?8:7]),x%13===0){G.box(L,B,V,.26,1,.26,C,_),G.box(L,B+1,V,.15,7.8,.15,C,_);for(let A of[-1,1]){let Q=[L,B+8.2,V];for(let U=1;U<=7;U++){let H=U/7,N=1.75*A*(1-Math.cos(H*1.57)),K=[L+F[0]*N,B+8.2+1.05*Math.sin(H*1.57),V+F[1]*N];s0(G,Q,K,.035,_),Q=K}h.lamps.push([L+F[0]*2.1*A,B+9.1,V+F[1]*2.1*A]),G.box(L+F[0]*2.1*A,B+9.2,V+F[1]*2.1*A,.26,.12,.85,C,_),G.box(L+F[0]*2.1*A,B+9.17,V+F[1]*2.1*A,.2,.04,.7,C,v)}}}}}if(b.town&&P>-760&&P<700){let y=b.w/2+1.98,S=w-F[0]*y,L=P-F[1]*y;if(c(S,L,-1.62)&&c(S+b.d[0]*7,L+b.d[1]*7,-1.62)&&c(S-b.d[0]*7,L-b.d[1]*7,-1.62)&&s(Math.floor(M/9)*1.7)<.72){h.push([S-b.d[0]*2.5/2,L-b.d[1]*2.5/2,S+b.d[0]*2.5/2,L+b.d[1]*2.5/2]);let V=p(S,L),G=i(S,L);for(let B of[.18,.92,1.06])V.box(S,G+B,L,2.5,.05,.05,C,g);for(let B=0;B<10;B++)V.box(S+b.d[0]*2.5*(B/10-.45),G+(B?.18:0),L+b.d[1]*2.5*(B/10-.45),B?.022:.08,B?.76:1.15,B?.022:.08,C,g)}}}}for(let[b,O]of u){let C=new ae(O.geo(),l);C.castShadow=C.receiveShadow=!0,b.group.add(C),b.near.push([C,700])}return h}function o0({D:n,Buf:t,C:e,ground:i,scene:s,wallM:r,wood:o,hit:a,clear:l}){let c=new t,h=p=>{let d=Math.sin(p*12.9898)*43758.5;return d-Math.floor(d)};{let p=i(-815,533),d=e("#efc39d"),_=e("#f3e2bf"),g=e("#a9b4c0"),m=e("#e8e8e4"),E=e("#30353a"),R=e("#c98d33"),v=e("#a9b1b5"),T=-815.8,M=518,x=549;c.box((T-6+T)/2-.1,p+3.4,(M+x)/2,6.6,.5,x-M+.8,0,d);let b=y=>p+9.6-(y-M)/(x-M)*2.1;c.quad([T,p+4.6,x],[T,p+4.6,M],[T,b(M),M],[T,b(x),x],d,0,0,1,1,[9,0]);for(let y of[M,x])c.quad([T,p+3,y],[T-11,p+3,y],[T-11,b(y),y],[T,b(y),y],d,0,0,1,1,[9,0]);c.quad([T,b(M),M],[T,b(x),x],[T-11,b(x),x],[T-11,b(M),M],e("#b9b4a8"),0,0,1,1,[9,0]);for(let y=1;y<7;y++)c.box(T+.01,p+4.6+y*.66,(M+x)/2,.02,.015,x-M-.1,0,e("#c99b78"));c.quad([T+.02,p+3.4,x-5],[T+.02,p+3.4,M+9],[T+.02,p+4.62,M+9],[T+.02,p+4.62,x-5],_,0,.28,5,.62,[2.16,4]);let O=T+3.4,C=513,F=552;c.quad([O,p-1,F],[O,p-1,C],[O,p,C],[O,p,F],_,0,0,1,1,[9,0]),c.quad([O,p,F],[O,p,C],[O,p+3.05,C],[O,p+3.05,F],_,0,0,1,1,[9,0]);for(let[y,S]of[[549,1.9],[546.4,1.9],[543.8,1.9],[539.5,1.7],[530,1.5],[526.5,1.3],[523.5,1.5],[520,1.5],[516.5,1.5]]){c.box(O+.02,p+1.2,y,.06,1.1,S,0,m),c.box(O+.04,p+1.27,y,.06,.96,S-.14,0,E);for(let L=1;L<S/.16;L++)c.box(O+.1,p+1.2,y-S/2+L*.16,.025,1.1,.025,0,m)}c.box(O+.03,p+.02,534,.06,2.15,1,0,m),c.box(O+.07,p+1.05,534.38,.05,.05,.14,0,E);for(let y of[C,F])c.quad([O,p-1,y],[O-5,p-1,y],[O-5,p+3.1,y],[O,p+3.1,y],_,0,0,1,1,[9,0]);c.box(O-2.4,p+3.05,(C+F)/2,5.4,.28,F-C+.7,0,g),c.box(O-1.2,p+3.33,(C+F)/2,.5,.75,F-C+.5,0,d);for(let y of[515.5,523,528,539,545.5,550])c.box(O+.3,p+2.25,y,.4,.62,.95,0,m),c.box(O+.51,p+2.31,y+.1,.02,.5,.5,0,E);let W=["#7d2f3a","#a8623a","#b98a35","#8c4638","#96572f","#6f2b3f"].map(e),w=["#8fc0bf","#e8dcc0","#d9b04a"].map(e);[[5,1],[3,6],[1,9],[0,11],[1,10],[3,7],[7,2]].forEach(([y,S],L)=>{for(let V=0;V<S;V++){let G=L*17+V,B=M+4.2+(y+V)*1.05,D=p+8.45-L*.52-(y+V)*.07,A=w[h(G+9)*3|0];c.box(T+.05,D,B,.1,.51,1.03,0,W[h(G)*6|0]);let Q=h(G+3);if(Q<.34){c.box(T+.12,D+.2,B,.05,.15,.5,0,A),c.box(T+.12,D+.3,B+.26,.05,.14,.14,0,A);for(let U of[-.18,.16])c.box(T+.12,D+.06,B+U,.05,.16,.06,0,A)}else if(Q<.6){c.box(T+.12,D+.05,B,.05,.38,.05,0,A);for(let U of[.16,.3])c.box(T+.12,D+U,B,.05,.07,.4-U*.5,0,A)}else Q<.78&&(c.box(T+.12,D+.12,B,.05,.1,.62,0,A),c.box(T+.12,D+.2,B,.05,.22,.2,0,A))}});for(let y=0;y<8;y++){let S=y/8*6.283,L=[x-4,p+6.55];c.quad([T+.1,L[1]+Math.sin(S-.2)*.3,L[0]+Math.cos(S-.2)*.3],[T+.1,L[1]+Math.sin(S+.2)*.3,L[0]+Math.cos(S+.2)*.3],[T+.12,L[1]+Math.sin(S+.05)*.85,L[0]+Math.cos(S+.05)*.85],[T+.12,L[1]+Math.sin(S-.05)*.85,L[0]+Math.cos(S-.05)*.85],R,0,0,1,1,[9,0])}c.box(T+.1,p+6.25,x-4,.14,.6,.6,0,R);for(let y=M+5;y<x;y+=3.4){let S=b(y);c.quad([T-1,S+.1,y+1.3],[T-8,S+.1,y+1.3],[T-8,S+1.05,y-.5],[T-1,S+1.05,y-.5],e("#1c2a3c"),0,0,1,1,[9,0])}for(let y of[524,544]){let S=O+1.9,L=i(S,y);c.box(S,L,y,.16,3.2,.16,0,v);for(let V of[-1,1]){{let G=[S,L+3.1,y];for(let B=1;B<=6;B++){let D=B/6,A=[S,L+3.1+2.8*D,y+V*1.2*D*D];s0(c,G,A,.055,v),G=A}}c.box(S,L+5.85,y+V*1.35,.22,.09,.8,0,E)}}}for(let p=0,d=0;p<60&&d<9;p++){let _=p*2.4,g=2.5*Math.sqrt(p),m=-431+Math.sin(_)*g,E=-807+Math.cos(_)*g;l(m,E,1.2)&&!a(m,E)&&!o.some(R=>Math.hypot(R[0]-m,R[1]-E)<5)&&(o.push([m,E,.85+h(p)*.3,7]),d++)}let f=n.b.find(p=>p[6]===8923973);if(f){let p=f[4],d=[],_=e("#ead6a4"),g=e("#2f62a8"),m=e("#2a2e31"),E=e("#efeee8"),R=e("#b4402f");for(let W=0;W<p.length;W+=2)d.push([p[W]/10,p[W+1]/10]);let v=d.reduce((W,w)=>W+w[0],0)/d.length,T=d.reduce((W,w)=>W+w[1],0)/d.length,M=i(v,T),x=f[1],b=(W,w,P,y,S,L)=>{let V=Math.cos(L),G=Math.sin(L),B=(A,Q)=>[W+A*V*P/2-Q*G*y/2,w+A*G*P/2+Q*V*y/2],D=[B(-1,1),B(1,1),B(1,-1),B(-1,-1)];for(let A=0;A<4;A++){let Q=D[A],U=D[(A+1)%4],H=A%2?y:P;c.quad([Q[0],M-2,Q[1]],[U[0],M-2,U[1]],[U[0],M+S,U[1]],[Q[0],M+S,Q[1]],_,0,0,H,S+2,[4,3])}c.quad(...D.map(A=>[A[0],M+S,A[1]]),e("#b9b4a8"),0,0,1,1,[9,0])},O=Math.atan2(d[1][1]-d[0][1],d[1][0]-d[0][0]),C=[...d].sort((W,w)=>Math.hypot(w[0]-v,w[1]-T)-Math.hypot(W[0]-v,W[1]-T)),F=[];for(let W of C)F.length<2&&F.every(w=>Math.hypot(W[0]-w[0],W[1]-w[1])>40)&&F.push(W);F.forEach((W,w)=>{let P=W[0]+(v-W[0])*.12,y=W[1]+(T-W[1])*.12;b(P,y,8.5,8.5,x+5.2,O),b(P+2,y+1,4.8,4.8,x+8,O+.5);for(let S=0;S<3;S++)c.box(P,M+x+5.2+S*4,y,.35,4,.35,0,S%2?E:R);c.box(P,M+x+14,y,2.6,.1,.1,w,R)});for(let W=0;W<d.length;W++){let w=d[W],P=d[(W+1)%d.length],y=Math.hypot(P[0]-w[0],P[1]-w[1]),S=Math.atan2(P[1]-w[1],P[0]-w[0]);if(y<6)continue;for(let B=2.4;B<y-1;B+=2.6){let D=w[0]+(P[0]-w[0])*B/y,A=w[1]+(P[1]-w[1])*B/y;for(let Q of[x*.62,x*.2])if(h(B+W+Q)<.85){c.box(D,M+Q,A,.5,1.35,.1,S,m);for(let U of[-.14,.14])c.box(D+Math.cos(S)*U,M+Q,A+Math.sin(S)*U,.04,1.35,.22,S,h(B)<.5?g:E)}}let L=Math.sign((P[0]-w[0])*(T-w[1])-(P[1]-w[1])*(v-w[0])),V=(P[1]-w[1])/y*L,G=-(P[0]-w[0])/y*L;if(V>.5)for(let[B,D,A,Q]of[[.25,4,8,.62],[.45,4.5,8,.55],[.62,7,6,1.35],[.67,9,6,1.5],[.72,6.5,6,1.3],[.7,11,6,1.45],[.35,3,5,.8],[.4,2.6,5,.6],[.55,3,5,.75]]){let U=w[0]+(P[0]-w[0])*B+V*D,H=w[1]+(P[1]-w[1])*B+G*D;a(U,H)||o.push([U,H,Q,A])}}}let u=new ae(c.geo(),r);u.castShadow=u.receiveShadow=!0,s.add(u)}var e0,s0,a0=pn(()=>{Rn();pi();t0();e0=[[86,-2472],[127,-2482],[127,-2469],[-173,461],[-109.5,396.8],[-11.6,419.6],[-112,434.5]];s0=(n,t,e,i,s)=>{let r=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],o=Math.hypot(...r)||1,a=Math.abs(r[1]/o)>.9?[1,0,0]:[0,1,0],l=(d,_)=>[d[1]*_[2]-d[2]*_[1],d[2]*_[0]-d[0]*_[2],d[0]*_[1]-d[1]*_[0]],c=d=>{let _=Math.hypot(...d);return d.map(g=>g/_*i)},h=c(l(r,a)),f=c(l(r,h)),u=(d,_,g)=>[0,1,2].map(m=>d[m]+h[m]*_+f[m]*g),p=[[1,1],[-1,1],[-1,-1],[1,-1]];for(let d=0;d<4;d++){let[_,g]=[p[d],p[(d+1)%4]];n.quad(u(t,..._),u(t,...g),u(e,...g),u(e,..._),s,0,0,1,1,[9,0])}}});function c0({Buf:n,C:t,ground:e,scene:i,wallM:s,wood:r,hit:o,clear:a,D:l}){let c=new n,h=new n,f=Object.fromEntries(Object.entries({white:"#efeee8",stone:"#e9e4d6",pink:"#dcc6b2",jer:"#dcc597",grey:"#9aa0a2",dark:"#20282b",steel:"#8f979a",lintel:"#6d7370",green:"#1d6b4c",red:"#8a1816",roof:"#b9b4a8",tile:"#633629",blue:"#2f6fae",conc:"#c9c3b6",black:"#17191b",teal:"#1f4b49"}).map(([D,A])=>[D,t(A)])),u=[9,0],p=D=>l.b.find(A=>A[6]===D),d=D=>{let A=p(D)[4],Q=[];for(let U=0;U<A.length;U+=2)Q.push([A[U]/10,A[U+1]/10]);return g(Q)},_=D=>D.reduce((A,Q,U)=>{let H=D[(U+1)%D.length];return A+Q[0]*H[1]-H[0]*Q[1]},0)/2;function g(D){return _(D)>0?[...D].reverse():D}let m=(D,A)=>{let Q=Math.hypot(A[0]-D[0],A[1]-D[1]),U=[(A[0]-D[0])/Q,(A[1]-D[1])/Q],H=[-U[1],U[0]];return{a:D,b:A,L:Q,r:U,n:H,at:(N,K=0)=>[D[0]+U[0]*N+H[0]*K,D[1]+U[1]*N+H[1]*K]}},E=D=>{let A=1e9,Q=-1e9;for(let[U,H]of D){let N=e(U,H);A=Math.min(A,N),Q=Math.max(Q,N)}return[A,Q]},R=(D,A,Q,U,H,N,K,k=u,Y=[0,0,1,1],rt=c)=>{let X=D.at(A,N),nt=D.at(Q,N);rt.quad([X[0],U,X[1]],[nt[0],U,nt[1]],[nt[0],H,nt[1]],[X[0],H,X[1]],K,...Y,k)},v=(D,A,Q,U,H,N,K,k,Y=u)=>{let rt=D.at(A,K+N/2);c.box(rt[0],Q,rt[1],U,H,N,Math.atan2(D.r[1],D.r[0]),k,Y)},T=(D,A,Q,U,H,N=1,K=1,k=.05)=>R(D,A,Q,U,H,k,f.dark,_b,[0,0,N,K]),M=(D,A,Q,U,H)=>R(D,A-U/2,A+U/2,Q,Q+H,.05,f.white,[5.05,3.4],[0,1.26,.999,1.665]),x=(D,A,Q,U=u)=>{for(let H of fs.triangulateShape(D.map(N=>new Gt(...N)),[])){let[N,K,k]=H.map(rt=>[D[rt][0],typeof A=="function"?A(...D[rt]):A,D[rt][1]]),Y=(K[2]-N[2])*(k[0]-N[0])-(K[0]-N[0])*(k[2]-N[2])>0;c.tri(N,Y?K:k,Y?k:K,Q,[[0,0],[1,0],[0,1]],U)}},b=(D,A,Q,U,H=$i,N=!0)=>{for(let K=0;K<D.length;K++){let k=m(D[K],D[(K+1)%D.length]);if(k.L<.05)continue;let Y=typeof Q=="function"?Q(...k.a):Q,rt=typeof Q=="function"?Q(...k.b):Q;c.quad([k.a[0],A,k.a[1]],[k.b[0],A,k.b[1]],[k.b[0],rt,k.b[1]],[k.a[0],Y,k.a[1]],U,0,0,1,1,H)}N&&x(D,typeof Q=="function"?Q:Q-.5,f.roof)},O=(D,A,Q,U,H,N=10)=>{let K=new tt(A[0]-D[0],A[1]-D[1],A[2]-D[2]).normalize(),k=new tt(0,Math.abs(K.y)>.9?0:1,Math.abs(K.y)>.9?1:0).cross(K).normalize(),Y=K.clone().cross(k),rt=(X,nt,it)=>[0,1,2].map(et=>X[et]+(k.getComponent(et)*Math.cos(it)+Y.getComponent(et)*Math.sin(it))*nt);for(let X=0;X<N;X++){let nt=X/N*6.2832,it=(X+1)/N*6.2832;c.quad(rt(D,Q,nt),rt(D,Q,it),rt(A,U,it),rt(A,U,nt),H,0,0,1,1,u),c.tri(A,rt(A,U,nt),rt(A,U,it),H,[[0,0],[0,0],[0,0]],u),c.tri(D,rt(D,Q,it),rt(D,Q,nt),H,[[0,0],[0,0],[0,0]],u)}},C=(D,A,Q)=>{for(let U=r.length;U--;)Math.hypot(r[U][0]-D,r[U][1]-A)<Q&&r.splice(U,1)},F=[["בית החייל קריית שמונה","#1d2b5a","#f1efe9"],["פארק בנצי","#ffffff","#b4b9be"],["אודיטוריום Auditorium","#3a3d3e",null],["בית קנדה   Canada House","#2a2d2e",null],["המכללה האקדמית תל-חי","#33302b",null],["ברוכים הבאים עיריית קריית שמונה","#1c4f9c","#f6f6f3"],["סופר בשר","#ffffff","#2b1a18"],["מחסני אופנה","#141414",null],["בית המדרש","#4a3d28",null]],W=96,w=document.createElement("canvas");w.width=1024,w.height=1024;let P=w.getContext("2d");P.direction="rtl",P.textAlign="center",P.textBaseline="middle",F.forEach(([D,A,Q],U)=>{Q&&(P.fillStyle=Q,P.fillRect(0,U*W+2,1024,W-4)),P.fillStyle=A;let H=74;do P.font=`700 ${H}px Arial, sans-serif`;while(P.measureText(D).width>990&&(H-=2));P.save();let N=P.measureText(D).width;P.translate(512,U*W+W/2+4),P.scale(Math.min(1.9,985/N),1),P.fillText(D,0,0),P.restore()});let y=(D,A,Q,U,H,N,K)=>R(A,Q,U,H,N,K,f.white,u,[0,1-((D+1)*W-3)/1024,1,1-(D*W+3)/1024],h);{let D=(A,Q,U,H)=>{let N=e(A,Q)+.04,K=c.p.length,k=Math.cos(U),Y=Math.sin(U),rt=(at,xt,pt)=>[A+k*at-Y*pt,N+xt,Q+Y*at+k*pt],X=(at,xt,pt,Nt,St,Ht,J=H)=>{let Wt=rt(at,xt,pt);c.box(Wt[0],Wt[1],Wt[2],Nt,St,Ht,U,J)},nt=(at,xt,pt,Nt,St=H)=>c.quad(rt(...at),rt(...xt),rt(...pt),rt(...Nt),St,0,0,1,1,u),it=t("#3a3430");X(0,.45,0,5.7,.55,1.9);for(let at of[-1,1]){X(0,.98,at*1.27,6,.07,.6),X(0,0,at*1.27,4.3,.08,.5,it),X(0,.86,at*1.27,5.3,.08,.5,it);for(let[xt,pt]of[[1,2.55],[-1,2.55]])nt([xt*2.15,.02,at*1.02],[xt*2.15,.02,at*1.52],[xt*(pt+.42),.5,at*1.52],[xt*(pt+.42),.5,at*1.02],it),nt([xt*(pt+.42),.5,at*1.02],[xt*(pt+.42),.5,at*1.52],[xt*pt,.94,at*1.52],[xt*pt,.94,at*1.02],it);for(let xt of[-1.9,-.98,0,.92,1.8])O(rt(xt,.47,at*1),rt(xt,.47,at*1.5),.41,.41,H,14),O(rt(xt,.47,at*1.5),rt(xt,.47,at*1.56),.13,.1,H,8);for(let xt of[-2.6,2.6])O(rt(xt,.58,at*1.05),rt(xt,.58,at*1.48),.3,.3,H,12);O(rt(-2.7,1.2,at*1.35),rt(-1.6,1.2,at*1.35),.16,.16,H,8)}let et=[[2.75,.95],[.95,1.98],[-1.15,1.98],[-1.5,1.05]],mt=[1.3,.92,.92,1.25];for(let at=0;at<3;at++)nt([et[at][0],et[at][1],mt[at]],[et[at][0],et[at][1],-mt[at]],[et[at+1][0],et[at+1][1],-mt[at+1]],[et[at+1][0],et[at+1][1],mt[at+1]]);for(let at of[-1,1])nt(...et.map((xt,pt)=>[...xt,at*mt[pt]]));nt([2.75,.95,1.3],[2.95,.5,1],[2.95,.5,-1],[2.75,.95,-1.3]),nt([-1.4,1.3,1.2],[-1.4,1.3,-1.2],[-2.95,1,-1.2],[-2.95,1,1.2]),nt([-2.95,1,1.2],[-2.95,1,-1.2],[-3.05,.5,-.95],[-3.05,.5,.95]),O(rt(-.45,1.9,.62),rt(-.45,2.25,.62),.42,.4,H,12),O(rt(1.5,1.55,.12),rt(2.3,1.66,.12),.46,.3,H,12),O(rt(2.2,1.65,.12),rt(6.1,2.2,.12),.115,.085,H,10),O(rt(5.9,2.17,.12),rt(6.12,2.2,.12),.1,.1,H,10);let ft=(e(A+2.5,Q)-e(A-2.5,Q))/5,Mt=(e(A,Q+1.5)-e(A,Q-1.5))/3;for(let at=K;at<c.p.length;at+=3)c.p[at+1]+=(c.p[at]-A)*ft+(c.p[at+2]-Q)*Mt};for(let[A,Q,U,H]of[[-681.3,1025,.34,"#cf2a23"],[-682.3,1020,.28,"#1c7cc0"],[-680.4,1015.2,.16,"#ead558"]])C(A,Q,5.5),C(A+5,Q+1.5,3.5),D(A,Q,U,t(H))}{let D=[-23,-15],A=Math.hypot(...D),Q=D.map(Mt=>Mt/A),U=[-Q[1],Q[0]],H=[-150+Q[0]*8.5,476+Q[1]*8.5],N=e(...H);C(H[0],H[1],4);let K=(Mt,at,xt=0)=>[H[0]+U[0]*Mt-Q[0]*xt,N+at,H[1]+U[1]*Mt-Q[1]*xt],k=18,Y=4.7,rt=t("#c6cacf"),X=.28,nt=(Mt,at)=>{let xt=.08+Mt/k*1.62;return[-2.9+Math.cos(xt)*at*1.16,Math.sin(xt)*at*.92]};for(let Mt=0;Mt<k;Mt++){let at=.34+.16*Mt/k,xt=.34+.16*(Mt+1)/k,pt=nt(Mt,Y-at),Nt=nt(Mt+1,Y-xt),St=nt(Mt+1,Y+xt),Ht=nt(Mt,Y+at);for(let J of[-X/2,X/2])c.quad(K(...pt,J),K(...Nt,J),K(...St,J),K(...Ht,J),rt,0,0,1,1,u);for(let[J,Wt]of[[pt,Nt],[Ht,St]])c.quad(K(...J,-X/2),K(...Wt,-X/2),K(...Wt,X/2),K(...J,X/2),rt,0,0,1,1,u);if(Mt>9){let J=1-(Mt-10)/8,Wt=1-(Mt-9)/8,Bt=[1-(2*W-8)/1024,1-(W+8)/1024],Lt=X/2+.02;h.tri(K(...Nt,Lt),K(...pt,Lt),K(...Ht,Lt),f.white,[[Wt,Bt[0]],[J,Bt[0]],[J,Bt[1]]],u),h.tri(K(...Nt,Lt),K(...Ht,Lt),K(...St,Lt),f.white,[[Wt,Bt[0]],[J,Bt[1]],[Wt,Bt[1]]],u)}}let it=Math.atan2(U[1],U[0]),et=K(.35,0,.35);c.box(et[0],N-.2,et[2],.75,4.1,.45,it,f.black);let mt=K(.35,0,.6);c.box(mt[0],N+.9,mt[2],.58,1.6,.03,it,t("#c9ccce"));let ft=K(1.1,0,0);c.box(ft[0],N-.3,ft[2],4.8,.42,1.9,it,t("#5c5a55"));for(let Mt=0;Mt<110;Mt++){let at=Math.sin(Mt*91.7)*437.5,xt=Math.sin(Mt*37.3)*251.9,pt=K(1.1+(at-Math.floor(at)-.5)*4.6,0,(xt-Math.floor(xt)-.5)*1.75);c.box(pt[0],N+.08,pt[2],.24,.14,.19,Mt,f.white)}}{let D=d(580998228),[A,Q]=E(D),U=(A+Q)/2,H=21.5;b(D,A-1.5,U+4.1,t("#e2d6c6"),$i);let N=g([[-608.7,64],[-610,96.4],[-623,95.8],[-621.7,63.4]]);b(N,U+3,U+H+1,f.pink,$i);for(let K=0;K<4;K++){let k=m(N[K],N[(K+1)%4]);if(k.L>20)for(let Y=0;Y<6;Y++)for(let rt=0;rt<5;rt++){let X=k.L*(rt+.5)/5;T(k,X-2.4,X+2.4,U+5+Y*2.85,U+6.5+Y*2.85,4,1)}else for(let Y=0;Y<6;Y++)T(k,k.L/2-1.2,k.L/2+1.2,U+5+Y*2.85,U+6.3+Y*2.85,2,1);if(k.n[0]>.8){v(k,k.L/2,U+3.1,k.L+.6,1.3,.5,1.6,t("#eeece5")),y(0,k,6,k.L-6,U+3.2,U+4.3,2.14),T(k,1,k.L-8,U+.3,U+3,9,1,1.7);for(let Y=0;Y<9;Y++){let rt=Y/9*3.1416,X=(Y+1)/9*3.1416,nt=(it,et)=>{let mt=k.at(k.L-4+Math.cos(it)*2.5,et);return[mt[0],U+2.5+Math.sin(it)*1.7,mt[1]]};c.quad(nt(rt,1.6),nt(X,1.6),nt(X,9),nt(rt,9),f.green,0,0,1,1,u)}for(let Y of[-2.5,2.5])for(let rt of[3,6,8.9]){let X=k.at(k.L-4+Y,rt);c.box(X[0],e(...X),X[1],.12,U+2.5-e(...X),.12,0,f.steel)}v(k,k.L/2-6,U+H+1,12,1,.12,-.2,t("#e6e3dc"))}}for(let[K,k,Y]of[[-610,66,4],[-611,94,3],[-621,65,5]])c.box(K,U+H+.8,k,.12,Y,.12,0,f.steel);c.box(-616,U+H+.5,79,5,2.6,6,0,f.pink)}{let D=d(580998224),A=D.findIndex(k=>k[1]>0&&k[0]<-650),Q=g([[-641.4,1.3],[-656,-3.7],[-648.6,-28],[-647,-33],[-644.6,-36],[-641.6,-37.2],[-638.8,-36],[-637.6,-32.5]]),[U,H]=E(Q),N=(U+H)/2;b(Q,U-1.5,N+3.6,t("#8e2a26"),u,!1),b(Q,N+3.4,N+12.2,t("#aab0b2"),l0);for(let k=0;k<Q.length;k++){let Y=m(Q[k],Q[(k+1)%Q.length]),rt=Math.max(1,Math.round(Y.L/2.2));if(!(Y.n[1]>.9&&Y.L>10)){T(Y,0,Y.L,N+.5,N+3,rt,1,.08);for(let X of[5.1,8.6])T(Y,.05,Y.L-.05,N+X,N+X+1.5,rt,1,.1);R(Y,0,Y.L,N+3.2,N+3.8,.14,f.red)}}let K=m([-641.4,1.3],[-637.6,-32.5]);v(K,K.L-3,N-1,3.4,14.2,.4,0,t("#cfc9bd"))}{let D=[[-659.9,-69.6],[-661.2,-65.1],[-651.8,-62.4],[-657,-44.4]],A=e(-655,-66),Q=A+8.2,U=t("#8d979b");for(let H=1;H<3;H++){let N=m(D[H],D[H+1]),K=N.n[0]*1+N.n[1]*-.3>0?N:m(D[H+1],D[H]);R(K,0,K.L,A+3.6,Q,.16,U,l0,[0,1,K.L/3.3,1.99]),R(K,0,K.L,A-1,A+3.6,.12,t("#d3c19c"),$i);let k=K.at(-.3,.1),Y=K.at(K.L+.3,.1),rt=K.at(K.L+.3,2.6),X=K.at(-.3,2.6);c.quad([k[0],A+4.3,k[1]],[Y[0],A+4.3,Y[1]],[rt[0],A+3.4,rt[1]],[X[0],A+3.4,X[1]],U,0,0,1,1,u),K.L<12&&(v(K,K.L/2,Q-1.5,7,2,.3,.3,t("#2b1a18")),y(6,K,K.L/2-3.3,K.L/2+3.3,Q-1.2,Q+.3,.64))}}{let D=m([-692.8,-80],[-675.7,-75.4]),A=D.n[1]<0?D:m([-675.7,-75.4],[-692.8,-80]),Q=e(-684,-78)+10.3;y(7,A,2.2,A.L-2.2,Q,Q+2.3,-.6);for(let U=2.6;U<A.L-2;U+=2){let H=A.at(U,-.7);c.box(H[0],Q-.3,H[1],.07,2.4,.07,0,f.steel)}}{let D=[[[-695.6,-106.7],[-675,-100.6]],[[-675,-100.6],[-667.4,-126.4]],[[-660.2,-94.6],[-638.4,-88.1]],[[-638.4,-88.1],[-630.4,-114.9]]],A=[-650,-121];for(let[U,H]of D){let N=m(U,H),K=N.at(N.L/2,1.5);o(...K)&&(N=m(H,U));let k=Math.round(N.L/4.6),Y=N.L/k;for(let rt=0;rt<k;rt++){let X=(rt+.5)*Y,nt=Math.max(e(...N.at(X,1)),e(...N.at(X,3)))+.1,it=Y/2-.12,et=(mt,ft)=>{let Mt=N.at(X+Math.cos(mt)*it,ft);return[Mt[0],nt+3+Math.sin(mt)*it*.72,Mt[1]]};C(...N.at(X,1.5),3);for(let mt=0;mt<8;mt++){let ft=mt/8*3.1416,Mt=(mt+1)/8*3.1416;c.quad(et(ft,-.1),et(Mt,-.1),et(Mt,3.2),et(ft,3.2),f.red,0,0,1,1,u);let at=et(ft,3.2),xt=et(Mt,3.2),pt=N.at(X+Math.cos(Mt)*Y/2,3.2),Nt=N.at(X+Math.cos(ft)*Y/2,3.2);c.quad(at,xt,[pt[0],nt+4.95,pt[1]],[Nt[0],nt+4.95,Nt[1]],f.red,0,0,1,1,u)}for(let mt of[0,Y]){let ft=N.at(rt*Y+mt,3.05);(!rt||mt)&&c.box(ft[0],nt-.6,ft[1],.28,3.7,.28,0,f.red)}}}let Q=m([-692,-100.6],[-618,-78.4]);for(let U=0;U<Q.L;U+=3){let H=Q.at(U,1.6);if(!(!a(H[0],H[1],.9)||o(...H)))for(let[N,K]of[[0,1.05],[1,1.05]])for(let k=0;k<2;k++){let Y=Q.at(U+(N?1.1:k*.75),1.6+(N?(k-.5)*.9:k*.75));c.box(Y[0],e(...Y)+.02,Y[1],K,.26,.3,Math.atan2(Q.r[1],Q.r[0])+(N?1.571:.785),(k+N)%2?f.white:f.blue)}}}let S=(D,A,Q,U,H)=>{b(D,A,Q+U,f.stone,$i);for(let N=0;N<D.length;N++){let K=m(D[N],D[(N+1)%D.length]);if(K.L<5||H?.(K))continue;let k=Math.max(1,Math.floor(K.L/3.7)),Y=K.L/k;for(let rt=0;rt<k;rt++){let X=(rt+.5)*Y;if(!(K.L>12&&rt%7===6)){T(K,X-1.2,X+1.2,Q+.25,Q+3.35,2,1),R(K,X-1.2,X+1.2,Q+3.35,Q+4,.06,t("#566a5e")),T(K,X-1.2,X+1.2,Q+4,Q+6.9,2,1),v(K,X,Q+6.95,3,.34,.62,0,f.lintel);for(let et of[-1.34,1.34])v(K,X+et,Q-.3,.26,7.2,.3,0,f.stone)}let it=(N*7+rt*5)%4;for(let et of it===0?[-.9,.1]:it===1?[-.6,.9]:[0])T(K,X+et-.3,X+et+.3,Q+8-(U<10?.6:0),Q+9.8-(U<10?.9:0),1,1)}}};{let D=d(603472160),A=d(603472161),Q=E(D),U=E(A),H=Q[0]*.5+Q[1]*.5,N=U[0]*.5+U[1]*.5;S(D,Q[0]-1.5,H,11.8),S(A,U[0]-1.5,N,11.8);{let it=m([524,-2094],[535,-2099.5]),et=Math.max(H,N)+4.4;for(let[ft,Mt]of[[et,0],[et+3.4,0]])for(let at of[-1.6,1.6]){let xt=it.at(it.L/2,at);c.box(xt[0],ft-.2,xt[1],it.L,.35,.3,Math.atan2(it.r[1],it.r[0]),f.lintel)}let mt=it.at(it.L/2,0);c.box(mt[0],et-.1,mt[1],it.L,.15,3.2,Math.atan2(it.r[1],it.r[0]),f.lintel),c.box(mt[0],et+3.4,mt[1],it.L,.2,3.6,Math.atan2(it.r[1],it.r[0]),f.lintel),T(it,0,it.L,et,et+1.2,6,1,1.6),T(m(it.b,it.a),0,it.L,et,et+1.2,6,1,1.6)}let K=d(551070572),k=E(K),Y=(k[0]+k[1])/2,rt=it=>it.b[0]<434&&it.a[1]<-2078||it.a[0]<434&&it.b[1]<-2078;S(K,k[0]-1.5,Y,9.4,it=>rt(it));let X=g([[418.4,-2079.6],[415.2,-2101.3],[432.9,-2104.6],[447.4,-2078.8]]),nt=(it,et)=>Y+9.6+Math.max(0,(-2079-et)/25.6)*8.4;b(X,k[0]-1.5,nt,f.stone,$i);for(let it=0;it<4;it++){let et=m(X[it],X[(it+1)%4]);if(et.n[0]>.6){T(et,1,et.L-3,Y+.2,Y+3.2,10,1),T(et,1,et.L-6,Y+4,Y+7.2,9,1),v(et,et.L/2,Y+3.3,et.L,.5,1.8,0,f.lintel);for(let ft=1;ft<et.L-2;ft+=2.8)v(et,ft,Y,.4,7.4,.5,0,f.stone);let mt=et.a[1]<et.b[1];{let at=mt?15.2:9.2,xt=mt?9.9:15.2,pt=et.at(3,.08),Nt=et.at(17,.08),St=[1-(3*W-3)/1024,1-(2*W+3)/1024];h.quad([pt[0],Y+at-1.4,pt[1]],[Nt[0],Y+xt-1.4,Nt[1]],[Nt[0],Y+xt,Nt[1]],[pt[0],Y+at,pt[1]],f.white,0,St[0],1,St[1],u)}}if(et.n[1]<-.8){T(et,3,et.L-3.4,Y+.3,Y+3.4,5,1),T(et,3,et.L-3.4,Y+4.4,Y+8.4,5,2);let mt=et.at(et.n[1]<0?.4:et.L,2);c.box(mt[0],Y-1,mt[1],.5,19.5,5,Math.atan2(et.r[1],et.r[0]),f.stone,$i)}}for(let it=0;it<K.length;it++){let et=m(K[it],K[(it+1)%K.length]);et.L>11&&et.L<16&&et.n[1]<-.8&&et.a[0]>440&&(v(et,et.L-5,Y+7.15,9.4,2.2,.1,0,f.stone,$i),y(3,et,et.L-9,et.L-1.2,Y+7.6,Y+8.8,.14))}for(let[it,et]of[[440,-2112],[455,-2100],[470,-2104],[488,-2112],[508,-2122],[527,-2132],[500,-2050],[520,-2060],[540,-2072]]){if(o(it,et))continue;let mt=e(it,et);c.box(it,mt,et,.42,.9,.42,0,f.conc),c.box(it,mt,et,.13,4.6,.13,0,f.green),c.box(it+.4,mt+4.5,et,1.1,.2,.4,0,f.green),c.box(it+3,mt+.42,et+1,1.9,.08,.5,.3,t("#7c2026")),c.box(it+2.9,mt+.5,et+1.3,1.9,.5,.07,.3,t("#7c2026"));for(let ft of[2.3,3.7])c.box(it+ft,mt,et+1,.07,.45,.4,.3,f.steel)}}{let D=d(140001004),[A,Q]=E(D),U=A+(Q-A)*.5+9.5,H=(N,K,k,Y,rt,X)=>{let nt=Math.cos(rt),it=Math.sin(rt),et=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([Mt,at])=>[N+Mt*nt*k/2-at*it*Y/2,U,K+Mt*it*k/2+at*nt*Y/2]),mt=Math.max(0,k-Y)/2,ft=[[N-nt*mt,U+X,K-it*mt],[N+nt*mt,U+X,K+it*mt]];for(let Mt of[[et[1],et[0],ft[0],ft[1]],[et[3],et[2],ft[1],ft[0]]])c.quad(...Mt,f.tile,0,0,k,Y/2,[6,1]);c.tri(et[0],et[3],ft[0],f.tile,[[0,0],[Y,0],[Y/2,X]],[6,1]),c.tri(et[2],et[1],ft[1],f.tile,[[0,0],[Y,0],[Y/2,X]],[6,1])};H(225.5,-2689,17,13,1.45,2.6),H(213.5,-2713,24,12,.98,2.4),H(211,-2663.5,22,11,-.62,2.4),H(199,-2723,10,11,-.5,2.1);for(let N=0;N<D.length;N++){let K=m(D[N],D[(N+1)%D.length]);K.L>21&&K.n[0]>.5&&y(4,K,2,K.L-2,U-2.1,U-.4,.12)}}{let D=e(43,879)+.6,A=g([[33,870.5],[55.5,869.5],[55,886],[33,887.5]]);b(A,D+7,D+13,t("#f4f4f1"),u,!1);for(let U=0;U<4;U++){let H=m(A[U],A[(U+1)%4]);T(H,1,H.L-1,D+9.4,D+12.2,Math.round(H.L/1.6),2,.06)}let Q=t("#4d7fb5");c.quad([32.2,D+13,888.3],[56.2,D+13,886.6],[55.6,D+16,877.7],[32.6,D+16,879],Q,0,0,8,1,[3,.1]),c.quad([56.2,D+13,868.7],[32.2,D+13,869.8],[32.6,D+16,879],[55.6,D+16,877.7],Q,0,0,8,1,[3,.1]),c.tri([33,D+13,870.5],[33,D+13,887.5],[32.8,D+16,879],f.white,[[0,0],[1,0],[0,1]],u),c.tri([55,D+13,886],[55.5,D+13,869.5],[55.4,D+16,877.7],f.white,[[0,0],[1,0],[0,1]],u)}C(-1229,797,11);{let D=d(581846515),[A,Q]=E(D),U=A+(Q-A)*.5,H=U+9.6,N=(Y,rt)=>{b(g(Y),H-.5,H+rt,f.jer,$i);for(let X=0;X<Y.length;X++){let nt=g(Y),it=m(nt[X],nt[(X+1)%Y.length]);v(it,it.L/2,H+rt-.1,it.L+.5,.55,.35,-.05,f.jer,$i)}};N([[-1243.5,769],[-1227,751],[-1218.5,760],[-1234.5,777.5]],4.2),N([[-1229,781],[-1219,771.5],[-1212,779],[-1221,787]],5.6),N([[-1203,758],[-1194,765],[-1201,773],[-1210,766]],2.6);let K=m([-1235.4,786.3],[-1222.6,786.3]),k=e(-1229,790);v(K,K.L/2,U+5.6,K.L+2,2.3,4.4,0,f.jer,$i),y(8,K,2,K.L-2,U+6.2,U+7.3,4.46);for(let Y of[.6,4.4,8.4,12.2]){let rt=K.at(Y,3.8);O([rt[0],e(...rt)-.5,rt[1]],[rt[0],U+5.7,rt[1]],.42,.42,f.jer,14)}T(K,4.4,8.4,k,k+2.9,4,2,.1);for(let Y of[1.4,3.4,9.6,11.6])T(K,Y-.7,Y+.7,U+3.6,U+4.7,3,1,.1)}{let D=m([-840.05,519.3],[-840.05,547.2]),A=e(-841,533),Q=t("#d9cbb0"),U=H=>A+7.4+H/D.L*1.5;{let H=D.at(0,.02),N=D.at(D.L,.02);c.quad([H[0],A-1.5,H[1]],[N[0],A-1.5,N[1]],[N[0],U(D.L),N[1]],[H[0],U(0),H[1]],Q,0,0,1,1,u);for(let[k,Y]of[[0,H],[D.L,N]])c.quad([Y[0],A-1,Y[1]],[Y[0]+13,A-1,Y[1]],[Y[0]+13,U(k),Y[1]],[Y[0],U(k),Y[1]],Q,0,0,1,1,u);let K=[-841.1,-826.7];c.quad([K[0],U(0)+.35,518.6],[K[0],U(D.L)+.35,547.9],[K[1],U(D.L)+.35,547.9],[K[1],U(0)+.35,518.6],f.roof,0,0,1,1,u),c.quad([K[0],U(0)-.2,518.6],[K[0],U(D.L)-.2,547.9],[K[0],U(D.L)+.35,547.9],[K[0],U(0)+.35,518.6],t("#b7a88d"),0,0,1,1,u)}for(let H of[6.8,9.6,12.4,15.2])M(D,H,A+5.3,2.5,1.25);for(let H of[20.8,24.2])M(D,H,A+6.5,3.2,1.15);for(let H of[2.4,5.2,13.8,17.2,20.6,24.4])M(D,H,A+2.2,2.6,1);T(D,8.6,10.6,A,A+2.6,2,1,.06),v(D,10.4,A+3.65,16,1.15,.25,.1,f.white),y(5,D,2.7,18.1,A+3.72,A+4.72,.38)}for(let[D,A,Q,U]of[[-434,-796,"#7c5a2f","#d9c9a4"],[-440,-799,"#4b3a66","#8d3f58"],[-437,-802,"#2d6f6a","#d9d2c4"],[-427,-797,"#e6e3da","#6a7f8c"]]){if(o(D,A)||!a(D,A,.3))continue;let H=e(D,A),N=t(Q),K=t(U);C(D,A,2),O([D,H-.2,A],[D,H+.35,A],.8,.7,f.conc,12),O([D,H+.35,A],[D,H+.95,A],.62,.8,N),O([D,H+.95,A],[D,H+1.6,A],.8,.42,N),O([D,H+1.6,A],[D,H+1.85,A],.4,.22,K),O([D,H+1.85,A],[D,H+2.2,A],.2,.32,K),O([D,H+2.2,A],[D,H+2.5,A],.32,.1,K)}let L=new ae(c.geo(),s);L.castShadow=L.receiveShadow=!0,i.add(L);let V=h.geo();V.setAttribute("uv",V.attributes.wuv);let G=new Jn(w);G.colorSpace=je,G.anisotropy=8;let B=new ae(V,new Ke({map:G,emissive:16777215,emissiveMap:G,emissiveIntensity:.22,transparent:!0,alphaTest:.25,side:Oe}));B.receiveShadow=!0,i.add(B)}function h0(n,t){let e=new n,i=t("#f2f2ef"),s=t("#22282b"),r=t("#3f7fb8"),o=t("#d9a531");e.box(0,-2.1,0,1.95,.8,1.75,0,i),e.box(0,-2.2,0,1.5,.12,1.4,0,o),e.box(0,-1.3,0,2.02,.95,1.8,0,s,[9,100.3]);for(let a of[-1,1])for(let l of[-1,1])e.box(a*.98,-1.3,l*.87,.12,.95,.12,0,i);return e.box(0,-.35,0,1.9,.2,1.7,0,i),e.box(0,-.15,0,.1,1.9,.1,0,r),e.box(0,1.65,0,1,.18,.22,0,s),e.geo()}function u0(n,t,e,i,s,r,o=14){let a=t("#8c9290"),l=12;for(let c=0;c<l;c++){let h=c/l*6.2832,f=(c+1)/l*6.2832,u=(p,d,_)=>[e+Math.cos(p)*d,i+_,s+Math.sin(p)*d];n.quad(u(f,.85,-2),u(h,.85,-2),u(h,.55,o+.4),u(f,.55,o+.4),a,0,0,1,1,[9,0])}n.box(e,i+o+.3,s,.6,.55,7.6,r,a);for(let c of[-2.8,2.8])n.box(e-Math.sin(r)*c,i+o+.05,s+Math.cos(r)*c,4.4,.3,.35,r,t("#3b4144"))}var Vf,Dh,$i,_b,l0,f0=pn(()=>{Rn();Vf=new Set([580998228,580998224,551070572,603472160,603472161]),Dh={580465289:[2,"#f3f3ef",8.4,.0231],140001004:[2,"#e0cba6",8.9,.04112],140001008:[2,"#e0cba6",10,.04112],581846515:[2,"#dfc797",9.6,.02106]},$i=[9,200.04112],_b=[9,100.3],l0=[3,.5]});async function Sb(n){Xf++;let t=[],e=0;try{let i=n.body.getReader();for(;;){let{done:s,value:r}=await i.read();if(s)break;t.push(r),e+=r.length,qf+=r.length,Mb()}return new Blob(t)}catch(i){throw qf-=e,i}finally{Xf--,bb()}}async function Xa(n,t=!0,e=4096){let i=await Eb(n);i.width>e&&(i=await createImageBitmap(i,{resizeWidth:e,resizeHeight:Math.round(i.height*e/i.width),resizeQuality:"high",premultiplyAlpha:"none"}));let s=new In(i);return s.flipY=!1,s.colorSpace=t?je:zi,s.generateMipmaps=!0,s.minFilter=jn,s.anisotropy=4,s.needsUpdate=!0,s}async function Wf(n,t,e){let i=await Promise.all(n.map(async h=>createImageBitmap(await $f(h),{colorSpaceConversion:"none"}))),s=e?256:512,r=i[0].width,o=new Uint8Array(s*s*4*12),a=document.createElement("canvas");a.width=a.height=s;let l=a.getContext("2d",{willReadFrequently:!0});for(let h=0;h<12;h++)l.save(),l.translate(0,s),l.scale(1,-1),l.drawImage(i[h/6|0],0,h%6*r,r,r,0,0,s,s),l.restore(),o.set(l.getImageData(0,0,s,s).data,h*s*s*4);let c=new yr(o,s,s,12);return c.format=wi,c.colorSpace=t?je:zi,c.wrapS=c.wrapT=As,c.magFilter=Pn,c.minFilter=jn,c.generateMipmaps=!0,c.anisotropy=8,c.needsUpdate=!0,c}async function m0(n){let t=!!n,[e,i,s,r,o]=await Promise.all([Wf([n+"tc0.webp",n+"tc1.webp"],!0,t),Wf([n+"tn0.webp",n+"tn1.webp"],!1,t),Wf([n+"td0.webp",n+"td1.webp"],!1,t),Xa(n+"fc.webp"),Xa(n+"fn.webp",!1)]);for(let[a,l]of[[Ot.tc,e],[Ot.tn,i],[Ot.td,s],[Ot.fc,r],[Ot.fn,o]])a.value?.dispose(),a.value=l}async function Nh(n){await m0("s_"),n(),Zf||(Nh.full=()=>m0(""))}var d0,Zf,qa,yb,qf,Xf,Yf,p0,Mb,bb,g0,Eb,x0,Kf,$f,wb,Jf,Tb,v0,_0=pn(()=>{Rn();pi();d0=window.KSA||{},Zf=matchMedia("(pointer:coarse)").matches,qa=document.getElementById("hq"),yb=Zf?1835e3:417e4,qf=0,Xf=0,Yf=!1,p0=0,Mb=()=>{!Yf&&qa&&(qa.hidden=!1,qa.textContent=`טוען גרפיקה מלאה ${Math.min(99,Math.round(qf/yb*100))}%`)},bb=()=>{clearTimeout(p0),p0=setTimeout(()=>{!Xf&&!Yf&&(Yf=!0,qa&&(qa.hidden=!0))},2500)};g0=async(n,t=2)=>{try{let e=await fetch(`a/${n}${d0[n]?"?"+d0[n]:""}`);if(!e.ok)throw Error(e.status);return await Sb(e)}catch(e){if(!t)throw e;return await new Promise(i=>setTimeout(i,1500)),g0(n,t-1)}},Eb=async n=>createImageBitmap(await $f(n),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),x0={},Kf=n=>x0[n]??=g0(n),$f=async n=>{let t=await Kf(n);return delete x0[n],t},wb=["tc0","tc1","fc","tn0","tn1","td0","td1","fn"].map(n=>`s_${n}.webp`);Kf("car2.bin").catch(()=>{});for(let n of wb)Kf(n).catch(()=>{});Jf=async n=>new DataView(await new Response((await $f(n)).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());Tb={},v0=n=>Tb[n]??=Xa(`sky_${n}.webp`,!0,Zf?2048:4096).then(t=>(t.wrapS=As,t))});function y0({scene:n,wood:t,tiles:e,cellOf:i,ground:s,hs:r,small:o,tr:a,tm:l,lf:c,bin:h}){let f=h.getUint32(0,!0),u=JSON.parse(new TextDecoder().decode(new Uint8Array(h.buffer,4,f))),p=4+f,d=(N,K)=>{let k=new N(h.buffer.slice(p,p+K*N.BYTES_PER_ELEMENT));return p+=K*N.BYTES_PER_ELEMENT,p+=-p&3,k};p+=-p&3;let _={value:new Fe(0,0,0,0)},g=new Ke({map:c,side:Oe,alphaTest:.42,vertexColors:!0});g.customProgramCacheKey=()=>"ks-twig";let m="vBk=bk;{float w=smoothstep(1.5,9.,position.y)*(1.-bk*.6);vec3 o=instanceMatrix[3].xyz;transformed.x+=w*(sin(uTime*1.3+o.x+position.y*.5)*.06+sin(uTime*3.1+position.x*2.+o.z)*.022);transformed.z+=w*cos(uTime*1.1+o.z+position.z)*.05;}";g.onBeforeCompile=N=>{ni(N),N.vertexShader=N.vertexShader.replace("#include <common>",`#include <common>
attribute float bk;varying float vBk;varying vec3 vGW;uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
`+m+"vGW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;"),N.fragmentShader=N.fragmentShader.replace("#include <common>",`#include <common>
varying float vBk;varying vec3 vGW;
`+Oi).replace("#include <map_fragment>","vec2 u_=vBk>.5?vec2((2.+.02+.96*fract(vMapUv.x))/3.,(1.+.02+.96*fract(vMapUv.y))/2.):vMapUv;vec4 lc=vBk>.5?textureGrad(map,u_,dFdx(vMapUv)*vec2(.33,.5),dFdy(vMapUv)*vec2(.33,.5)):texture2D(map,u_);if(vBk>.5)lc.a=1.;diffuseColor*=lc;").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{vec3 V=normalize(vGW-cameraPosition);reflectedLight.directDiffuse+=diffuseColor.rgb*uSunC*(1.-vBk)*(.10+.85*pow(max(0.,dot(V,uSunD)),3.))*(1.-uNight*.9);}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*headl(vGW);`)};let E=new Sr({map:c,alphaTest:.42,side:Oe});E.onBeforeCompile=N=>{N.uniforms.uTime=Ot.time,N.vertexShader=N.vertexShader.replace("#include <common>",`#include <common>
attribute float bk;varying float vBk;uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
`+m),N.fragmentShader=N.fragmentShader.replace("#include <common>",`#include <common>
varying float vBk;`).replace("#include <map_fragment>","diffuseColor.a*=vBk>.5?1.:texture2D(map,vMapUv).a;")};let R=o?16:44,v=o?26:46,T=u.map(N=>{let K=d(Int16Array,N.q*12),k=d(Int8Array,N.q*3),Y=d(Int16Array,N.v*3),rt=d(Int8Array,N.v*3),X=d(Int16Array,N.v*2),nt=d(Uint16Array,N.i),it=o&&!N.strip?N.q>>1:N.q,et=it*4+N.v,mt=new Float32Array(et*3),ft=new Float32Array(et*3),Mt=new Float32Array(et*2),at=new Float32Array(et*3),xt=new Float32Array(et),pt=[],Nt=N.slot%3,St=1-(N.slot/3|0);for(let Lt=0;Lt<it;Lt++){let At=.58+r(Lt+N.q)*.42,se=[0,1,2].map(te=>(K[Lt*12+te]+K[Lt*12+6+te])/800),Ct=o&&!N.strip?1.35:1;for(let te=0;te<4;te++){let q=Lt*4+te;for(let lt=0;lt<3;lt++)mt[q*3+lt]=se[lt]+(K[Lt*12+te*3+lt]/400-se[lt])*Ct,ft[q*3+lt]=k[Lt*3+lt]/127,at[q*3+lt]=N.tint[lt]*At*[1.12,.98,.8][lt]*(N.n==="cypress"?1.05:1);let I=te===0||te===3?1:0;N.strip&&(I=(Lt%N.strip+I)/N.strip),Mt[q*2]=(Nt+(te>1?.985:.015))/3,Mt[q*2+1]=(St+.015+I*.97)/2}pt.push(Lt*4,Lt*4+1,Lt*4+2,Lt*4,Lt*4+2,Lt*4+3)}let Ht=it*4;for(let Lt=0;Lt<N.v;Lt++){for(let At=0;At<3;At++)mt[(Ht+Lt)*3+At]=Y[Lt*3+At]/400,ft[(Ht+Lt)*3+At]=rt[Lt*3+At]/127,at[(Ht+Lt)*3+At]=N.n==="eucalyptus"?[1.9,1.85,1.75][At]:N.n==="fan"?[1.25,1.2,1.1][At]:.95;Mt[(Ht+Lt)*2]=X[Lt*2]/250,Mt[(Ht+Lt)*2+1]=X[Lt*2+1]/250,xt[Ht+Lt]=1}for(let Lt of nt)pt.push(Ht+Lt);let J=new ye,Wt=(Lt,At,se)=>J.setAttribute(Lt,new Ge(At,se));Wt("position",mt,3),Wt("normal",ft,3),Wt("uv",Mt,2),Wt("color",at,3),Wt("bk",xt,1),J.setIndex(pt);let Bt=new un(J,g,R);return Bt.customDepthMaterial=E,Bt.count=0,Bt.castShadow=Bt.receiveShadow=!0,Bt.frustumCulled=!1,n.add(Bt),Bt}),M="attribute vec4 ip;attribute vec4 it;varying vec2 vQ;varying vec3 vR,vF,vTn;uniform vec4 uNear;uniform vec3 uEye;uniform float uTime;",x=`vec3 f_=normalize(uEye-ip.xyz),h_=normalize(vec3(f_.x,0.,f_.z)+1e-5),r_=vec3(h_.z,0.,-h_.x),u_=normalize(mix(vec3(0.,1.,0.),cross(f_,r_),smoothstep(.35,.95,f_.y)));float in_=ip.w>1.7&&distance(ip.xz,uNear.xy)<uNear.z?0.:1.;
vec3 transformed=ip.xyz+(r_*position.x+u_*(position.y-.004))*ip.w*in_;transformed+=r_*sin(uTime*1.2+ip.x)*.05*position.y*position.y;vQ=vec2(mod(it.x,4.)+(it.w>.5?.5-position.x:.5+position.x),3.-floor(it.x/4.)+position.y)*.25;vR=it.w>.5?-r_:r_;vF=h_;vTn=vec3(it.y,it.z,1.);`,b={value:new tt},O={value:new tt},C=new Ke({map:a,alphaTest:.4,side:Oe});C.customProgramCacheKey=()=>"ks-bill";let F={value:l};C.onBeforeCompile=N=>{ni(N),N.uniforms.uNear=_,N.uniforms.uEye=b,N.uniforms.uNm=F,N.vertexShader=N.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGW;`+M).replace("#include <begin_vertex>",x+"vGW=transformed;"),N.fragmentShader=N.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vQ;varying vec3 vR,vF,vTn,vGW;uniform sampler2D uNm;
`+Oi).replace("#include <map_fragment>",`vec4 tc_=texture2D(map,vQ);float lod_=max(length(dFdx(vQ)),length(dFdy(vQ)))*${o?1024:2048}.;tc_.a*=1.+.28*log2(max(1.,lod_));diffuseColor*=vec4(tc_.rgb*vec3(1.30,1.16,.92)*vTn,tc_.a);`).replace("#include <normal_fragment_begin>","vec3 nt_=texture2D(uNm,vQ).xyz*2.-1.;vec3 wn_=normalize(vR*nt_.x+vec3(0.,nt_.y+.25,0.)+vF*nt_.z);vec3 normal=normalize((viewMatrix*vec4(wn_,0.)).xyz);vec3 nonPerturbedNormal=normal;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{vec3 V=normalize(vGW-cameraPosition);reflectedLight.directDiffuse+=diffuseColor.rgb*uSunC*(.07+.55*pow(max(0.,dot(V,uSunD)),3.))*(1.-uNight*.9);}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*headl(vGW);`)};let W=new Sr({map:a,alphaTest:.4,side:Oe});W.onBeforeCompile=N=>{N.uniforms.uNear=_,N.uniforms.uEye=O,N.uniforms.uTime=Ot.time,N.vertexShader=N.vertexShader.replace("#include <common>",`#include <common>
`+M).replace("#include <begin_vertex>",x),N.fragmentShader=N.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vQ;`).replace("#include <map_fragment>","diffuseColor*=texture2D(map,vQ);")};let w=new Dn(1,1);w.translate(0,.5,0);let P=new Map,y=new Map,S=24;for(let N of t){let[K,k,Y,rt]=N,X=u[rt],nt=r(K*.3+k),it=s(K,k)-.08;N.y=it,N.h=nt;let et=Y*X.size*(.92+nt*.2);N.s=et/X.size;let mt=i(K,k);P.has(mt)||P.set(mt,[]),P.get(mt).push([K,it,k,et,X.tiles[nt*7.7%1*X.tiles.length|0],.86+r(K+k*.3)*.3,.88+r(k+K*.3)*.22,nt>.5?1:0]);let ft=Math.floor(K/S)+","+Math.floor(k/S);y.has(ft)||y.set(ft,[]),y.get(ft).push(N)}for(let[N,K]of P){K.sort((nt,it)=>r(nt[0]+nt[2])-r(it[0]+it[2]));let k=new wr;k.index=w.index,k.setAttribute("position",w.attributes.position),k.setAttribute("normal",w.attributes.normal),k.setAttribute("uv",w.attributes.uv),k.setAttribute("ip",new An(new Float32Array(K.flatMap(nt=>nt.slice(0,4))),4)),k.setAttribute("it",new An(new Float32Array(K.flatMap(nt=>nt.slice(4))),4)),k.instanceCount=K.length;let Y=1e9,rt=-1e9;for(let nt of K)Y=Math.min(Y,nt[1]),rt=Math.max(rt,nt[1]);k.boundingSphere=new Li(new tt(N.x,(Y+rt)/2+5,N.z),200+(rt-Y)/2);let X=new ae(k,C);X.customDepthMaterial=W,X.castShadow=X.receiveShadow=!0,X.userData.n=K.length,X.matrixAutoUpdate=!1,n.add(X),N.wood=X}let L=new pe,V=new ze,G=new tt(0,1,0),B=new tt,D=new tt,A=1e9,Q=1e9,U=1e9,H=(N,K)=>{if(b.value.copy(N),O.value.copy(N).addScaledVector(K,4e4),Math.hypot(N.x-A,N.z-Q,N.y-U)<3)return;A=N.x,Q=N.z,U=N.y;let k=N.y-s(N.x,N.z),Y=[];if(k<60)for(let X=-2;X<=2;X++)for(let nt=-2;nt<=2;nt++)for(let it of y.get(Math.floor(N.x/S)+X+","+(Math.floor(N.z/S)+nt))||[]){let et=Math.hypot(it[0]-N.x,it[1]-N.z);et<v&&it.s*u[it[3]].size>1.7&&Y.push([et,it])}Y.sort((X,nt)=>X[0]-nt[0]),_.value.set(N.x,N.z,Y.length>R?Y[R][0]:v,0),k>=60&&(_.value.z=0),Y=Y.slice(0,R);let rt=T.map(()=>0);for(let[,X]of Y){let nt=X[3];T[nt].setMatrixAt(rt[nt]++,L.compose(B.set(X[0],X.y,X[1]),V.setFromAxisAngle(G,X.h*6.283),D.setScalar(X.s)))}T.forEach((X,nt)=>{X.count=rt[nt],X.visible=rt[nt]>0,X.instanceMatrix.needsUpdate=!0})};return H.near=_,H}var M0=pn(()=>{Rn();pi()});function b0(n,t){let e=[],i=[],s=[],r=c=>{let h=Qf(Cb,c),f=Qf(Rb,c),u=Qf(Ab,c,.05),p=Math.min(.95-c*.022,u-.035),d=u-p,_=h*(.93-.2*Math.min(1,d/.5));return[d,m=>{let E=[[0,0,f],[.1,h*.8,f],[.18,h*.945,f+.06],[.27,h*.988,f+.2],[.38,h,f+(p-f)*.62],[.46,h*.985,p-.07],[.52,h*.95,p],[.69,(h*.95+_)/2+.018*Math.min(1,d*2),p+(d-.06)*.5],[.86,_,u-Math.min(.06,d*.7)],[.91,_*.9,u-Math.min(.022,d*.3)],[.96,_*.55,u],[1,0,u+.006]];for(let R=1;R<E.length;R++)if(m<=E[R][0]+1e-6){let v=(m-E[R-1][0])/(E[R][0]-E[R-1][0]);return[E[R-1][1]+(E[R][1]-E[R-1][1])*v,E[R-1][2]+(E[R][2]-E[R-1][2])*v]}}]},o=t.length,a=2*o-1;for(let c of n){let[h,f]=r(c);for(let u=0;u<a;u++){let p=u<o?t[u]:t[a-1-u],[d,_]=f(p);e.push(u<o?d:-d,_,c),i.push(p,h)}}for(let c=1;c<n.length;c++)for(let h=0;h<a-1;h++){let f=(c-1)*a+h,u=f+1,p=f+a,d=p+1;s.push(f,u,p,u,d,p)}for(let[c,h]of[[0,1],[n.length-1,-1]]){let f=e.length/3;e.push(0,(e[c*a*3+1]+e[(c*a+o-1)*3+1])/2,n[c]+(c?.02:-.02)),i.push(.3,0);for(let u=0;u<a-1;u++)h>0?s.push(f,c*a+u+1,c*a+u):s.push(f,c*a+u,c*a+u+1)}let l=new ye;return l.setAttribute("position",new ne(e,3)),l.setAttribute("ka",new ne(i,2)),l.setIndex(s),l.computeVertexNormals(),l}function Nr(n=!1){let t=(n?b0([-2.2,-1.95,-1.62,-.1,.37,1.06,2,2.2],[.1,.38,.52,.86,1]):b0([-2.2,-2.1,-1.95,-1.62,-1,-.1,.37,1.06,1.6,2,2.13,2.2],[0,.1,.27,.38,.52,.69,.86,.91,1])).toNonIndexed(),e=[...t.attributes.position.array],i=[...t.attributes.normal.array],s=[...t.attributes.ka.array];for(let o of[-1,1])for(let a of[-ir,ir]){let l=n?new Mi(Dr,7).toNonIndexed():new Ni(Dr,Dr,.22,14).toNonIndexed();n?l.rotateY(o*Math.PI/2):l.rotateZ(Math.PI/2),l.translate(o*(n?.885:.775),Dr,a),e.push(...l.attributes.position.array),i.push(...l.attributes.normal.array);for(let c=0;c<l.attributes.position.count;c++)s.push(-1,0)}if(!n)for(let o of[-1,1]){let a=new Yi(.1,6,5).toNonIndexed();a.scale(1.1,.8,.7),a.translate(o*.96,1,.72),e.push(...a.attributes.position.array),i.push(...a.attributes.normal.array);for(let l=0;l<a.attributes.position.count;l++)s.push(.4,0)}let r=new ye;return r.setAttribute("position",new ne(e,3)),r.setAttribute("normal",new ne(i,3)),r.setAttribute("ka",new ne(s,2)),r}function Co(n){let t=new Ke({side:Oe});return t.onBeforeCompile=e=>{ni(e),Pb(e),n&&(e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 ib;varying vec2 vIB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vIB=ib.xy;if(ka.x<-.5&&position.z>0.){vec2 w_=vec2(sign(position.x)*.79,${ir});float a_=ib.z,c_=cos(a_),s_=sin(a_);transformed.xz-=w_;transformed.xz=mat2(c_,-s_,s_,c_)*transformed.xz+w_;}`)),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGW;varying vec3 vWN;`).replace("#include <project_vertex>",`#include <project_vertex>
{mat4 I=modelMatrix;
#ifdef USE_INSTANCING
I=modelMatrix*instanceMatrix;
#endif
vGW=(I*vec4(transformed,1.)).xyz;vWN=mat3(I)*normal;}`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGW;varying vec3 vWN;varying vec2 vIB;
`+Oi+(n?S0.replaceAll("uBrake","vIB.x").replace(`abs(z)-${ir});float sp`,`abs(z)-${ir})+vIB.y*sign(z);float sp`):S0)).replace("#include <color_fragment>",`vec3 em_,rf_;{float g_;vec3 b_=diffuseColor.rgb;
#ifdef USE_COLOR
b_*=vColor.rgb;
#endif
vec4 q_=carPaint(b_,em_,g_);if(!gl_FrontFacing)q_=vec4(.01);diffuseColor.rgb=q_.rgb;vec3 V=normalize(vGW-cameraPosition),N=normalize(vWN);float fr=pow(1.-clamp(-dot(V,N),0.,1.),4.);vec3 R=reflect(V,N);
rf_=(skyc(R)*mix(vec3(.05+.55*fr),vec3(.13,.115,.10)+.6*fr,g_)+uSunC*pow(max(0.,dot(R,uSunD)),160.)*1.6)*(1.-q_.a*1.4)*step(-.5,vK.x);if(!gl_FrontFacing)rf_=vec3(0.);}`).replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=rf_+em_*${n?"1.":"0."};`)},t.customProgramCacheKey=()=>"ks-parked"+!!n,t}function E0(){let n=new hn,t=new hn,e=.94;n.add(t),t.scale.setScalar(e);let i=v=>new go(v),s=v=>new ya(v),r=Oe,o={paint:s({color:"#0d2440",metalness:.62,roughness:.3,clearcoat:1,clearcoatRoughness:.02,side:r}),trim:s({color:"#0a0b0d",metalness:.2,roughness:.3,clearcoat:1,clearcoatRoughness:.05,side:r}),glass:i({color:"#06090b",roughness:.03,metalness:.1,transparent:!0,opacity:.62,side:r,depthWrite:!1}),head:i({color:"#dfe6ea",emissive:"#fff4dc",emissiveIntensity:1.2,roughness:.2}),brake:i({color:"#5a0505",emissive:"#ff1408",emissiveIntensity:.5,roughness:.25}),sign:i({color:"#5c1a06",emissive:"#ff3a10",emissiveIntensity:.15,roughness:.25}),mirror:i({color:"#ccd2d6",metalness:1,roughness:.04}),rim:i({color:"#b9bdc2",metalness:.95,roughness:.22,side:r}),rimd:i({color:"#17191b",metalness:.8,roughness:.35,side:r}),tyre:i({color:"#101112",roughness:.88}),disc:i({color:"#6b6e72",metalness:.9,roughness:.35}),cal:i({color:"#d6a400",roughness:.4}),chrome:i({color:"#c8ccd0",metalness:1,roughness:.15}),dash:i({color:"#0b1418",emissive:"#4cc3ff",emissiveIntensity:.25,roughness:.3}),leather:i({color:"#7a4a2c",roughness:.62,side:r}),seat:i({color:"#1b1c1e",roughness:.75,side:r}),black:i({color:"#0c0d0e",roughness:.6,side:r})},a=new ae(Nr(),Co(!0));a.material.color.set("#8c1016"),n.add(a);let l=document.createElement("canvas");l.width=520,l.height=112;let c=l.getContext("2d");c.fillStyle="#f7c500",c.fillRect(0,0,520,112),c.strokeStyle="#111",c.lineWidth=7,c.strokeRect(5,5,510,102),c.fillStyle="#1d4ba0",c.fillRect(9,9,46,94),c.fillStyle="#fff",c.font="bold 26px Arial",c.textAlign="center",c.fillText("IL",32,92),c.fillStyle="#111",c.font="bold 78px Arial",c.fillText("KS · 8 · 90",288,84);let h=new Jn(l);h.colorSpace=je,h.anisotropy=4,o.plate=i({map:h,roughness:.55});let f=new ae(new Dn(2.9,5.2),new on({map:nr(),transparent:!0,depthWrite:!1,opacity:.92,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-16}));f.rotation.x=-Math.PI/2,f.position.y=.03,f.renderOrder=2,n.add(f);let u=new on({color:0,transparent:!0,opacity:.5,depthWrite:!1,side:r,polygonOffset:!0,polygonOffsetFactor:-7,polygonOffsetUnits:-14,stencilWrite:!0,stencilFunc:Ba,stencilRef:0,stencilZPass:Oa}),p=[],d=(v,T=1)=>{let M=new ae(v,u);M.matrixAutoUpdate=!1,M.renderOrder=1,M.frustumCulled=!1,M.userData.k=T,n.add(M),p.push(M)};d(a.geometry);let _=[],g=new tt,m=new ze,E=new pe,R=.36;return n.userData={paint:o.paint,sun(v){g.copy(v).applyQuaternion(m.copy(n.quaternion).invert());let T=Math.max(.2,g.y);for(let M of p)M.matrix.set(1,-g.x/T,0,0,0,0,0,.025,0,-g.z/T,1,0,0,0,0,1).multiply(E.makeScale(M.userData.k,M.userData.k,M.userData.k))},sunOn(v){u.opacity=v;for(let T of p)T.visible=v>.03},pose(v,T,M,x,b,O=0,C=1,F=0){for(let W of _)W.spin.rotation.x+=(T*(W.front?1:C)+(W.front?0:F*9))*v/R,W.front&&(W.steer.rotation.y=M);t.rotation.set(b,0,x),t.position.y=O,a.rotation.copy(t.rotation),o.brake.emissiveIntensity=.35+Ot.night.value*.8+Ot.brake.value*5,o.sign.emissiveIntensity=.1+Ot.brake.value*1.2,o.head.emissiveIntensity=1+Ot.night.value*5,o.dash.emissiveIntensity=.2+Ot.night.value},env(v){for(let T in o)o[T].envMap=v;o.paint.envMapIntensity=1.15,o.glass.envMapIntensity=1.5},async load(v){let T=await v("car2.bin"),M=T.getUint32(4,!0),x=JSON.parse(new TextDecoder().decode(new Uint8Array(T.buffer,8,M))),b={},O=G=>x.reduce((B,D)=>B+D[G],0),C=new Uint8Array(T.buffer),F=8+M,W=0,w=0,P=(G,B)=>{let D=new Int32Array(G);for(let A=0;A<B;A++)for(let Q=0;Q<G;Q++)D[Q]|=C[F++]<<8*A;for(let A=0;A<G;A++)D[A]=D[A]>>>1^-(D[A]&1);return D},y=P(O(1)*3,3),S=P(O(1)*3,2),L=P(O(2),3),V=(G,B,D,A)=>{let Q=new Int32Array(D*A);for(let U=0;U<A;U++)for(let H=0,N=0;H<D;H++)Q[H*A+U]=N+=G[B+U*D+H];return Q};for(let[G,B,D,A]of x){let[Q,U]=G.split(":"),H=V(y,W,B,3),N=V(S,W,B,3),K=new(A===4?Uint32Array:Uint16Array)(V(L,w,D,1));W+=B*3,w+=D;let k=new ye,Y=new Float32Array(B*3),rt=new Float32Array(B*3);for(let X=0;X<B*3;X++)Y[X]=H[X]/8e3,rt[X]=N[X]/127;if(k.setAttribute("position",new Ge(Y,3)),k.setAttribute("normal",new Ge(rt,3)),k.setIndex(new Ge(K,1)),Q)(b[Q]??=[]).push([U,k]);else{let X=new ae(k,o[U]);X.receiveShadow=U!=="glass",U==="glass"&&(X.renderOrder=4),t.add(X),/paint|trim|black/.test(U)&&d(k,e)}}for(let G in b){let B=b[G].find(rt=>rt[0]==="tyre")[1],D=G[0]==="F";B.computeBoundingBox();let A=B.boundingBox.getCenter(new tt),Q=B.attributes.position,U=0,H=0,N=0;for(let rt=0;rt<Q.count;rt++){let X=Q.getX(rt)-A.x,nt=Q.getZ(rt)-A.z;U+=X*X,H+=nt*nt,N+=X*nt}let K=.5*Math.atan2(2*N,U-H);K=Math.PI/2-K,K>Math.PI/2&&(K-=Math.PI),K<-Math.PI/2&&(K+=Math.PI);let k=new hn,Y=new hn;k.scale.setScalar(e),k.position.copy(A).multiplyScalar(e),k.add(Y),R=A.y*e;for(let[rt,X]of b[G])X.translate(-A.x,-A.y,-A.z),X.rotateY(-K),(rt==="cal"?k:Y).add(new ae(X,o[rt]));n.add(k),_.push({steer:k,spin:Y,front:D})}for(let[G,B,D,A]of[[-2,.37,Math.PI,.12],[2.4,.33,0,-.1]]){let Q=new ae(new Dn(.5,.11),o.plate);Q.position.set(0,B,G),Q.rotation.set(A,D,0,"YXZ"),t.add(Q)}n.remove(a,p[0]),p.shift()}},n}var Ab,Rb,Cb,jf,Qf,ir,Dr,S0,Pb,td=pn(()=>{Rn();pi();Ab=[[-2.2,.84],[-2.15,.96],[-2.05,1.03],[-1.62,1.4],[-1.2,1.475],[-.5,1.51],[.1,1.49],[.36,1.45],[1.08,1],[1.5,.945],[1.92,.86],[2.1,.76],[2.2,.6]],Rb=[[-2.2,.36],[-2.08,.28],[-1.6,.24],[1.6,.22],[2.05,.27],[2.2,.4]],Cb=[[-2.2,.81],[-2.12,.86],[-1.8,.89],[-1.2,.905],[1.1,.9],[1.7,.875],[2,.8],[2.12,.7],[2.2,.52]],jf=(n,t)=>{if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++)if(t<=n[e][0]){let[i,s]=n[e-1],[r,o]=n[e];return s+(o-s)*(t-i)/(r-i)}return n[n.length-1][1]},Qf=(n,t,e=.06)=>(jf(n,t-e)+jf(n,t)*2+jf(n,t+e))/4,ir=1.33,Dr=.335;S0=`varying vec2 vK;varying vec3 vL;
float Se(float a,float x){float f=fwidth(x)*.8+1e-4;return smoothstep(a-f,a+f,x);}
float Bd(float x,float c,float w){float f=fwidth(x)*.8+1e-4;return (1.-smoothstep(w-f,w+f,abs(x-c)))*min(1.,w/f);}
vec4 carPaint(vec3 body,out vec3 em,out float gls){em=vec3(0.);gls=0.;float k=vK.x,gh=vK.y,z=vL.z,y=vL.y,ax=abs(vL.x);
if(k<-.5){float r=length(vec2(abs(z)-${ir},y-${Dr})),a=atan(y-${Dr},abs(z)-${ir});float sp=smoothstep(.18,.34,abs(fract(a/6.2832*5.)-.5)*2.*(.55+r*2.2));vec3 c=mix(vec3(.022),mix(vec3(.05),vec3(.50,.51,.53),max(sp*step(.055,r),step(.195,r))),1.-step(.232,r));return vec4(c,.4);}
float dw=length(vec2(abs(z)-${ir},y-${Dr}));if(ax>.52&&dw<.385){discard;return vec4(0.);}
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
gls=max(gls,0.);return vec4(c,mix(rg,.04,gls));}`,Pb=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 ka;varying vec2 vK;varying vec3 vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vK=ka;vL=position;`)}});function T0({D:n,G:t,CS:e,NX:i,NY:s,ground:r,hit:o,cells:a,scene:l,camera:c,car:h,places:f,ribbon:u,wake:p,note:d,KIND:_,hs:g,heightOf:m,small:E,wallM:R,Buf:v,C:T,parkedGeo:M,trafficMat:x}){let b=($,ut)=>$>t.x+3&&ut>t.z+3&&$<t.x+i*e-3&&ut<t.z+s*e-3,O=new Map,C=25,F=($,ut)=>$*100003+ut,W=new Map,w=[],P=[],y=[],S=[],L=[],V=($,ut)=>{let ct=$+","+ut,Z=W.get(ct);return Z===void 0&&(W.set(ct,Z=w.length),w.push($/10),P.push(ut/10),y.push([]),S.push([])),Z},G=n.r.map(([$,ut,ct,Z,gt,wt,Ft,Rt])=>{let Ut=Rt.length,qt=Rt[0]===Rt[Ut-2]&&Rt[1]===Rt[Ut-1],Dt=0;for(let de=2;de<Ut;de+=2)Dt+=Math.hypot(Rt[de]-Rt[de-2],Rt[de+1]-Rt[de-1])/10;return{k:$,w:ut,one:ct,name:wt||"",ref:Ft||"",drive:_[$]<3&&!gt&&Z!==2,circle:qt&&ct&&Dt<260,walk:_[$]<2&&(wt||$==="residential")&&!gt,f:Rt}});G.forEach(($,ut)=>{let ct=$.f;for(let Z=2;Z<ct.length;Z+=2){let gt=ct[Z-2]/10,wt=ct[Z-1]/10,Ft=ct[Z]/10,Rt=ct[Z+1]/10,Ut=Math.hypot(Ft-gt,Rt-wt);if(!Ut||!b(gt,wt)||!b(Ft,Rt))continue;let qt={ax:gt,az:wt,bx:Ft,bz:Rt,len:Ut,w:$,a:-1,b:-1};if($.drive){let de=V(ct[Z-2],ct[Z-1]),Yt=V(ct[Z],ct[Z+1]),Zt=Ut/(Uh($.k)*($.k==="service"?.55:1)/3.6);qt.a=de,qt.b=Yt,y[de].push({to:Yt,len:Ut,c:Zt,w:$}),$.one||y[Yt].push({to:de,len:Ut,c:Zt,w:$}),S[de].push(Yt),S[Yt].push(de)}let Dt=9;for(let de=Math.floor((Math.min(gt,Ft)-Dt)/C);de<=(Math.max(gt,Ft)+Dt)/C;de++)for(let Yt=Math.floor((Math.min(wt,Rt)-Dt)/C);Yt<=(Math.max(wt,Rt)+Dt)/C;Yt++){let Zt=F(de,Yt),xe=O.get(Zt);xe||O.set(Zt,xe=[]),xe.push(qt)}}});let B=($,ut)=>O.get(F(Math.floor($/C),Math.floor(ut/C)))||[];function D($,ut,ct=null){let Z=null,gt=1e9;for(let wt of B($,ut)){if(!wt.w.drive)continue;let Ft=wt.bx-wt.ax,Rt=wt.bz-wt.az,Ut=hi((($-wt.ax)*Ft+(ut-wt.az)*Rt)/(wt.len*wt.len),0,1),qt=wt.ax+Ft*Ut,Dt=wt.az+Rt*Ut,de=Math.hypot(qt-$,Dt-ut),Yt=Math.atan2(Ft,Rt),Zt=de;if(ct!==null){let xe=Math.abs(Po(Yt-ct)),Te=Math.min(xe,Math.PI-xe);Zt+=Te*5,xe>Math.PI/2&&!wt.w.one&&(Yt+=Math.PI)}wt.w.k==="service"&&(Zt+=1.5),Zt<gt&&(gt=Zt,Z={s:wt,d:de,px:qt,pz:Dt,a:Yt,t:Ut})}return Z}let A=new Map;n.wl.forEach(([$,ut,ct,Z])=>{let gt=Math.ceil(Math.hypot(ct-$,Z-ut)/8);for(let wt=0;wt<=gt;wt++){let Ft=($+(ct-$)*wt/gt)/10,Rt=(ut+(Z-ut)*wt/gt)/10,Ut=F(Math.floor(Ft/2),Math.floor(Rt/2));A.has(Ut)||A.set(Ut,[]),A.get(Ut).push(Ft,Rt)}});let Q=($,ut)=>{for(let ct=-1;ct<=1;ct++)for(let Z=-1;Z<=1;Z++){let gt=A.get(F(Math.floor($/2)+ct,Math.floor(ut/2)+Z));if(gt){for(let wt=0;wt<gt.length;wt+=2)if(Math.hypot(gt[wt]-$,gt[wt+1]-ut)<.8)return!0}}return!1},U=($,ut,ct)=>{for(let Z of B($,ut)){let gt=Z.bx-Z.ax,wt=Z.bz-Z.az,Ft=hi((($-Z.ax)*gt+(ut-Z.az)*wt)/(Z.len*Z.len),0,1);if(Math.hypot(Z.ax+gt*Ft-$,Z.az+wt*Ft-ut)<Z.w.w/2+(Z.w.walk?1.75:.15)+ct)return!1}return!0};function H($){let ut=new Float64Array(w.length).fill(1e18),ct=new Int32Array(w.length).fill(-1),Z=new Array(w.length),gt=[],wt=(Rt,Ut)=>{let qt=gt.length;for(gt.push([Rt,Ut]);qt;){let Dt=qt-1>>1;if(gt[Dt][0]<=Rt)break;gt[qt]=gt[Dt],qt=Dt}gt[qt]=[Rt,Ut]},Ft=()=>{let Rt=gt[0],Ut=gt.pop();if(gt.length){let qt=0;for(;;){let Dt=2*qt+1;if(Dt>=gt.length||(Dt+1<gt.length&&gt[Dt+1][0]<gt[Dt][0]&&Dt++,gt[Dt][0]>=Ut[0]))break;gt[qt]=gt[Dt],qt=Dt}gt[qt]=Ut}return Rt};for(let[Rt,Ut]of $)ut[Rt]=Ut,wt(Ut,Rt);for(;gt.length;){let[Rt,Ut]=Ft();if(!(Rt>ut[Ut]))for(let qt of y[Ut]){let Dt=Rt+qt.c+(S[Ut].length>2?1.2:0);Dt<ut[qt.to]&&(ut[qt.to]=Dt,ct[qt.to]=Ut,Z[qt.to]=qt,wt(Dt,qt.to))}}return{cost:ut,prev:ct,via:Z}}let N=null,K=new on({color:8015359,transparent:!0,opacity:.86,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-10});K.onBeforeCompile=$=>{$.uniforms.uT=k,$.vertexShader=$.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ra;varying vec4 vA;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vA=ra;`),$.fragmentShader=$.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vA;uniform float uT;`).replace("#include <color_fragment>","{float e=abs(vA.x)/vA.z,v=fract((vA.y+abs(vA.x)*1.1)/7.-uT);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.70,1.),smoothstep(.0,.04,v)*(1.-smoothstep(.16,.20,v))*step(e,.72));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.05,.42),smoothstep(.80,.88,e));}")};let k={value:0},Y=null;function rt(){Y&&(l.remove(Y),Y.geometry.dispose(),Y=null),N=null}function X($,ut){if(rt(),!$)return Bt(),!0;let ct=et(),Z=D(h.position.x,h.position.z,ct)||nt(h.position.x,h.position.z),gt=[];if(Z.s){let oe=Math.cos(Po(Math.atan2(Z.s.bx-Z.s.ax,Z.s.bz-Z.s.az)-ct))>=0;gt.push([Z.s.b,(1-Z.t)*Z.s.len/10+(oe?0:25)]),Z.s.w.one||gt.push([Z.s.a,Z.t*Z.s.len/10+(oe?25:0)])}else gt.push([Z.n,0]);let{cost:wt,prev:Ft,via:Rt}=H(gt),Ut=-1,qt=1e9;for(let oe=0;oe<w.length;oe++)if(wt[oe]<1e17){let _n=Math.hypot(w[oe]-$.x,P[oe]-$.z);_n<qt&&(qt=_n,Ut=oe)}if(Ut<0)return d("לא נמצאה דרך לשם מהמקום הזה."),!1;let Dt=[],de=[];for(let oe=Ut;oe>=0;oe=Ft[oe])Dt.unshift(oe),de.unshift(Rt[oe]);let Yt=[[h.position.x,h.position.z],...Dt.map(oe=>[w[oe],P[oe]])],Zt=[null,...de];Zt[1]??={w:Z.s?Z.s.w:G[0],len:0};let xe=[0];for(let oe=1;oe<Yt.length;oe++)xe.push(xe[oe-1]+Math.hypot(Yt[oe][0]-Yt[oe-1][0],Yt[oe][1]-Yt[oe-1][1]));let Te=(oe,_n,Ri=11)=>{let ki=oe,li=Yt[oe];for(;Yt[ki+_n]&&Math.abs(xe[ki]-xe[oe])<Ri;)ki+=_n;let fi=Yt[ki];return _n>0?Math.atan2(fi[0]-li[0],fi[1]-li[1]):Math.atan2(li[0]-fi[0],li[1]-fi[1])},ce=oe=>{for(let _n=oe;_n<Yt.length&&xe[_n]-xe[oe]<90;_n++)if(Zt[_n]?.w.name)return Zt[_n].w.name;return""},Be=[];for(let oe=1;oe<Yt.length-1;oe++){let _n=Dt[oe-1],Ri=Zt[oe].w.circle;if(Zt[oe+1].w.circle&&!Ri){let gl=0,is=oe+1;for(;is<Yt.length-1&&(y[Dt[is-1]].some(kg=>!kg.w.circle)&&gl++,!!Zt[is+1].w.circle);is++);Be.push({s:xe[oe],t:"round",n:Math.max(1,gl),a:Po(Te(Math.min(is,Yt.length-2),1)-Te(oe,-1)),to:ce(is+1)}),oe=is;continue}if(new Set(S[_n]).size<3)continue;let li=Po(Te(oe,1)-Te(oe,-1));if(Math.abs(li)<.55||Zt[oe].w.name&&Zt[oe].w.name===Zt[oe+1].w.name&&Math.abs(li)<1.25)continue;let fi=Be[Be.length-1];if(fi&&xe[oe]-fi.s<18&&fi.t===(li>0?"left":"right")){fi.to=ce(oe+1)||fi.to,fi.slight=!1;continue}Be.push({s:xe[oe],a:li,t:Math.abs(li)>2.7?"u":li>0?"left":"right",slight:Math.abs(li)<.85,to:ce(oe+1)})}Be.push({s:xe[xe.length-1],t:"end",a:0,to:$.n});let Ye=0;for(let oe=1;oe<Zt.length;oe++)Ye+=(xe[oe]-xe[oe-1])/(Uh(Zt[oe].w.k)*.72/3.6);N={p:$,P:Yt,S:xe,man:Be,i:1,s:0,len:xe[xe.length-1],T:Ye+Be.length*3,off:0,said:{}};let bn={p:[],a:[],b:[],i:[]};u(bn,Yt,1.15,1,1,.27);let ln=new ye;return ln.setAttribute("position",new ne(bn.p,3)),ln.setAttribute("ra",new ne(bn.a,4)),ln.setIndex(bn.i),Y=new ae(ln,K),Y.renderOrder=1,l.add(Y),ut||at(`יוצאים אל ${$.n}`),Bt(),p(),!0}let nt=($,ut)=>{let ct=0,Z=1e9;for(let gt=0;gt<w.length;gt++){let wt=Math.hypot(w[gt]-$,P[gt]-ut);wt<Z&&(Z=wt,ct=gt)}return{n:ct}},it=new tt,et=()=>(it.set(0,0,1).applyQuaternion(h.quaternion),Math.atan2(it.x,it.z)),mt=!1,ft=()=>window.speechSynthesis?.getVoices().find($=>/^he|^iw/i.test($.lang)),Mt=()=>{nn("#voice").hidden=!ft()};window.speechSynthesis&&(Mt(),speechSynthesis.addEventListener?.("voiceschanged",Mt)),nn("#voice").onclick=$=>{mt=!mt,$.currentTarget.setAttribute("aria-pressed",mt),mt&&at("הקול פועל")};let at=$=>{if(!mt)return;let ut=new SpeechSynthesisUtterance($);ut.lang="he-IL",ut.voice=ft()||null,speechSynthesis.cancel(),speechSynthesis.speak(ut)},xt={};try{xt=JSON.parse(localStorage.getItem("ks-stops")||"{}")}catch{}let pt=Lb.map(([$,ut])=>({n:ut,p:f.find(ct=>$.test(ct.n))})).filter($=>$.p),Nt=()=>pt.filter($=>!xt[$.n]);nn("#sv").onclick=()=>{let ut=n.geo.k,ct=6378137*Math.asinh(Math.tan(n.geo.lat*Math.PI/180)),Z=Math.atan(Math.sinh((ct-h.position.z/ut)/6378137))*180/Math.PI,gt=n.geo.lon+h.position.x/(6378137*ut)*180/Math.PI,wt=new tt(0,0,1).applyQuaternion(h.quaternion),Ft=(Math.atan2(wt.x,-wt.z)*180/Math.PI+360)%360;window.open(`https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${Z.toFixed(6)},${gt.toFixed(6)}&heading=${Ft.toFixed(0)}`,"_blank","noopener")},nn("#stops").onclick=()=>{let $=Nt();if(!$.length){xt={};try{localStorage.removeItem("ks-stops")}catch{}Bt(),d("המסע אופס. אפשר לצאת אליו שוב.");return}$.sort((ut,ct)=>Math.hypot(ut.p.x-h.position.x,ut.p.z-h.position.z)-Math.hypot(ct.p.x-h.position.x,ct.p.z-h.position.z)),X({...$[0].p,n:$[0].n})};let St={left:"M34 56V34a10 10 0 0 0-10-10H12m0 0 9-9m-9 9 9 9",right:"M22 56V34a10 10 0 0 1 10-10h12m0 0-9-9m9 9-9 9",u:"M40 56V26a11 11 0 0 0-22 0v16m0 0-8-8m8 8 8-8",round:"M28 58V46m0 0a13 13 0 1 1 13-13m0 0-8-3m8 3 4-8",end:"M16 58V8h24l-5 9 5 9H16",go:"M28 58V10m0 0L16 22m12-12 12 12",sl:"M34 58V38L18 18m0 0v13m0-13h13",sr:"M22 58V38l16-20m0 0v13m0-13H25"},Ht=$=>$>=1e3?($/1e3).toFixed(1)+" ק״מ":Math.max(10,Math.round($/10)*10)+" מ׳",J=["","ראשונה","שנייה","שלישית","רביעית","חמישית"],Wt=$=>$.t==="end"?"הגעה ליעד":$.t==="u"?"פניית פרסה":$.t==="round"?`בכיכר, יציאה ${J[$.n]||$.n}`:($.slight?"היצמדו ":"פנו ")+($.t==="left"?"שמאלה":"ימינה");function Bt(){let $=N;nn("#route").hidden=!$,nn("#dest").hidden=!!$;let ut=Nt().length;if(nn("#stops b").textContent=`${pt.length-ut}/${pt.length}`,!$)return;let ct=$.man.find(Rt=>Rt.s>$.s-3)||$.man[$.man.length-1],Z=Math.max(0,ct.s-$.s),gt=Math.max(0,$.len-$.s),wt=Z>600&&ct.t!=="end",Ft=$.T*gt/$.len;nn("#arrow").setAttribute("d",wt?St.go:ct.slight?St[ct.t==="left"?"sl":"sr"]:St[ct.t]),nn("#r-d").textContent=Ht(Z),nn("#r-t").textContent=Wt(ct),nn("#r-n").textContent=ct.to,nn("#r-e").textContent=`${Math.max(1,Math.round(Ft/60))} דק׳ · ${Ht(gt)} · הגעה ${new Date(Date.now()+Ft*1e3).toLocaleTimeString("he",{hour:"2-digit",minute:"2-digit"})}`;for(let Rt of[160,35]){let Ut=ct.s+"_"+Rt;Z<Rt&&!$.said[Ut]&&Z>8&&($.said[Ut]=1,Rt===35&&($.said[ct.s+"_160"]=1),at((Rt===160?`בעוד ${Math.round(Z/10)*10} מטר, `:"")+Wt(ct)+(ct.to&&ct.t!=="end"?` אל ${ct.to}`:"")))}}nn("#r-x").onclick=()=>X(null);let Lt,At=($,ut)=>{let ct=nn("#banner");ct.querySelector("small").textContent=$,ct.querySelector("b").textContent=ut,ct.classList.add("on"),clearTimeout(Lt),Lt=setTimeout(()=>ct.classList.remove("on"),3600)},se=nn("#mini"),Ct=se.getContext("2d");se.width=se.height=300;function te($){let ct=.7894736842105263,Z=h.position.x,gt=h.position.z;Ct.setTransform(1,0,0,1,0,0),Ct.fillStyle="#e8ebe2",Ct.fillRect(0,0,300,300),Ct.translate(150,175),Ct.rotate($+Math.PI),Ct.scale(ct,ct),Ct.lineCap="round";let wt=new Set,Ft=[];for(let Rt=-8;Rt<=8;Rt++)for(let Ut=-8;Ut<=8;Ut++)for(let qt of B(Z+Rt*C,gt+Ut*C))qt.w.drive&&!wt.has(qt)&&(wt.add(qt),Ft.push(qt));for(let[Rt,Ut]of[["#a9b3b0",5],["#ffffff",1.5]])for(let qt of[0,1]){Ct.strokeStyle=Rt,Ct.beginPath();for(let Dt of Ft)Dt.w.w>8==!!qt&&(Ct.moveTo(Dt.ax-Z,Dt.az-gt),Ct.lineTo(Dt.bx-Z,Dt.bz-gt));Ct.lineWidth=(qt?11:6.5)+Ut,Ct.stroke()}if(N){Ct.strokeStyle="#7a4dff",Ct.lineWidth=8,Ct.beginPath(),Ct.moveTo(0,0);for(let Ut=N.i;Ut<N.P.length;Ut++)Ct.lineTo(N.P[Ut][0]-Z,N.P[Ut][1]-gt);Ct.stroke();let Rt=N.P[N.P.length-1];Ct.fillStyle="#c8472f",Ct.beginPath(),Ct.arc(Rt[0]-Z,Rt[1]-gt,11,0,7),Ct.fill()}Ct.setTransform(1,0,0,1,150,175),Ct.fillStyle="#1b7fe0",Ct.strokeStyle="#fff",Ct.lineWidth=5,Ct.beginPath(),Ct.moveTo(0,-19),Ct.lineTo(14,15),Ct.lineTo(0,7),Ct.lineTo(-14,15),Ct.closePath(),Ct.stroke(),Ct.fill()}let q=$=>{let ut=new Ke($);return ut.onBeforeCompile=ct=>{ni(ct),ct.fragmentShader=ct.fragmentShader.replace("#include <common>",`#include <common>
`+Oi).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*(.10+uNight*.75);`)},ut.customProgramCacheKey=()=>"ks-sign",ut},I=($,ut,ct)=>{let Z=document.createElement("canvas");Z.width=$,Z.height=ut;let gt=Z.getContext("2d");gt.direction="rtl",gt.textAlign="center",gt.textBaseline="middle",ct(gt);let wt=new Jn(Z);return wt.colorSpace=je,wt.anisotropy=4,q({map:wt})},lt='"Segoe UI",Arial,sans-serif',It=($,ut,ct,Z)=>{do $.font=`700 ${Z}px ${lt}`;while($.measureText(ut).width>ct&&--Z>12)},j=new Dn(1,1),dt=new Ke({color:7173752}),_t=new Ke({color:9147030}),ht=new Ni(.045,.045,1,8),yt=new us(1,1,1);ht.translate(0,.5,0);let Pt=[],$t=[],st=new Map;{let $=new Map;G.forEach(ut=>{if(!(!ut.drive||!ut.name))for(let ct=0;ct<ut.f.length;ct+=2){let Z=W.get(ut.f[ct]+","+ut.f[ct+1]);if(Z===void 0)continue;let gt=ct+2<ut.f.length?ct+2:ct-2,wt=$.get(Z);wt||$.set(Z,wt=new Map),wt.has(ut.name)||wt.set(ut.name,[Math.atan2(ut.f[gt]-ut.f[ct],ut.f[gt+1]-ut.f[ct+1]),ut.w])}});for(let[ut,ct]of $)if(ct.size>1){let Z=null,gt=Math.max(...[...ct.values()].map(wt=>wt[1]))/2;for(let wt of[2.6,4,6,8]){for(let Ft=0;Ft<8&&!Z;Ft++){let Rt=g(ut)*6.28+Ft*.785,Ut=w[ut]+Math.sin(Rt)*(gt+wt),qt=P[ut]+Math.cos(Rt)*(gt+wt);U(Ut,qt,-1.1)&&!o(Ut,qt)&&(Z=[Ut,qt])}if(Z)break}Z&&Pt.push({x:Z[0],z:Z[1],far:130,make:()=>{let wt=new hn,Ft=new ae(ht,dt);return Ft.scale.set(1,3.1,1),wt.add(Ft),[...ct].slice(0,3).forEach(([Rt,[Ut]],qt)=>{let Dt=st.get(Rt);Dt||st.set(Rt,Dt=I(512,104,Yt=>{Yt.fillStyle="#f4f6f4",Yt.fillRect(0,0,512,104),Yt.fillStyle="#1c4f9c",Yt.fillRect(5,5,502,94),Yt.fillStyle="#fff",It(Yt,Rt,470,58),Yt.fillText(Rt,256,55)}));let de=2.92-qt*.34;for(let Yt of[0,Math.PI]){let Zt=new ae(j,Dt),xe=Ut+Math.PI/2+Yt;Zt.scale.set(1.5,.3,1),Zt.position.set(Math.sin(Ut)*.8+Math.sin(xe)*.012,de,Math.cos(Ut)*.8+Math.cos(xe)*.012),Zt.rotation.y=xe,wt.add(Zt)}}),wt}})}}let Tt=($,ut)=>{let ct=null,Z=30;for(let gt=-1;gt<=1;gt++)for(let wt=-1;wt<=1;wt++)for(let Ft of a.get(Math.floor($/30)+gt+","+(Math.floor(ut/30)+wt))||[])for(let Rt=0;Rt<Ft.length;Rt++){let Ut=Ft[(Rt+1)%Ft.length],qt=Math.hypot((Ft[Rt][0]+Ut[0])/2-$,(Ft[Rt][1]+Ut[1])/2-ut);qt<Z&&(Z=qt,ct=Ft)}return ct},zt=[];for(let $ of f){if($.c==="שכונות"||/wild_swimming/.test($.t))continue;let ut=o($.x,$.z,!0),ct=ut>=0?(a.get(Math.floor($.x/30)+","+Math.floor($.z/30))||[]).find(qt=>qt.n===ut):Tt($.x,$.z),Z=Vt($.x,$.z),[gt,wt]=w0[$.c]||["","#1f5c4a"],Ft=/אוכל|קניות|בריאות|דלק/.test($.c),Rt=$.c==="תיירות וטבע",Ut=(qt,Dt)=>I(qt,Dt,de=>{de.fillStyle=Rt?"#6b3f1d":Ft?wt:"#f3f1ea",de.fillRect(0,0,qt,Dt),Ft||(de.strokeStyle=Rt?"#fff":wt,de.lineWidth=6,de.strokeRect(7,7,qt-14,Dt-14)),de.fillStyle=Ft||Rt?"#fff":wt;let Yt=(gt?gt+" ":"")+$.n;It(de,Yt,qt-50,Dt*.56),de.fillText(Yt,qt/2,Dt*.54)});if(ct&&Z){let qt=0;for(let Yt=0;Yt<ct.length;Yt++){let Zt=ct[Yt],xe=ct[(Yt+1)%ct.length];qt+=Zt[0]*xe[1]-xe[0]*Zt[1]}let Dt=null,de=1e9;for(let Yt=0;Yt<ct.length;Yt++){let Zt=ct[Yt],xe=ct[(Yt+1)%ct.length],Te=Math.hypot(xe[0]-Zt[0],xe[1]-Zt[1]);if(Te<2.4)continue;let ce=(xe[0]-Zt[0])/Te,Be=(xe[1]-Zt[1])/Te,Ye=Math.sign(qt),bn=Be*Ye,ln=-ce*Ye,oe=hi(($.x-Zt[0])*ce+($.z-Zt[1])*Be,1.3,Te-1.3),_n=Zt[0]+ce*oe,Ri=Zt[1]+Be*oe,ki=Z[0]-_n,li=Z[1]-Ri,fi=Math.hypot(ki,li)||1,gl=(ki*bn+li*ln)/fi;if(o(_n+bn*1.2,Ri+ln*1.2))continue;let is=Math.hypot(_n-$.x,Ri-$.z)+fi*.6-gl*14;is<de&&(de=is,Dt={x:_n,z:Ri,nx:bn,nz:ln,l:Te,u:oe,dx:ce,dz:Be})}if(Dt){let Yt=n.b[ct.n],Zt=Yt?m(Yt):4,xe=Math.min(Dt.l*.92,hi($.n.length*.36+1.2,2.6,7)),Te=xe>4.5?.95:.8,ce=Math.min(3,Zt-.7);for(;zt.some(ln=>Math.hypot(ln[0]-Dt.x,ln[1]-Dt.z)<3&&Math.abs(ln[2]-ce)<.9)&&ce<14;)ce+=1;zt.push([Dt.x,Dt.z,ce]);let Be=1e9,Ye=-1e9;for(let ln of ct){let oe=r(ln[0],ln[1]);Be=Math.min(Be,oe),Ye=Math.max(Ye,oe)}let bn=Math.max((Be+Ye)/2+ce,r(Dt.x,Dt.z)+2.5);(Ft||Rt||/ציבור/.test($.c))&&$t.push({x:Dt.x,z:Dt.z,nx:Dt.nx,nz:Dt.nz,place:$,building:ct.n}),Pt.push({x:Dt.x,z:Dt.z,far:240,place:$,make:()=>{let ln=new hn,oe=Math.atan2(Dt.nx,Dt.nz),_n=new ae(yt,_t);_n.scale.set(xe,Te,.16),ln.add(_n);let Ri=new ae(j,Ut(Math.round(hi(xe/Te,2,8)*110),110));Ri.scale.set(xe*.985,Te*.94,1),Ri.position.z=.085,ln.add(Ri),ln.rotation.y=oe,ln.position.set(Dt.nx*.1,bn-r(Dt.x,Dt.z),Dt.nz*.1);let ki=new hn;return ki.add(ln),ki}});continue}}if(Z&&Math.hypot(Z[0]-$.x,Z[1]-$.z)<160){let qt=Math.hypot($.x-Z[0],$.z-Z[1])||1,Dt=0,de=0,Yt=!1;for(let Zt=2.2;Zt<12&&!Yt;Zt+=1)Dt=Z[0]+($.x-Z[0])/qt*(Z[3]/2+Zt),de=Z[1]+($.z-Z[1])/qt*(Z[3]/2+Zt),Yt=U(Dt,de,-.9)&&!o(Dt,de);Yt&&Pt.push({x:Dt,z:de,far:200,place:$,make:()=>{let Zt=new hn,xe=Ut(560,130);for(let Te of[-1,1]){let ce=new ae(ht,dt);ce.scale.set(1.3,2.5,1.3),ce.position.set(Math.sin(Z[2])*Te,0,Math.cos(Z[2])*Te),Zt.add(ce)}for(let Te of[0,Math.PI]){let ce=new ae(j,xe),Be=Z[2]+Math.PI/2+Te;ce.scale.set(3,.72,1),ce.position.set(Math.sin(Be)*.07,2.2,Math.cos(Be)*.07),ce.rotation.y=Be,Zt.add(ce)}return Zt}})}}function Vt($,ut){let ct=1e9,Z=null;for(let gt=0;gt<7&&(!Z||ct>(gt-1)*C);gt++)for(let wt=-gt;wt<=gt;wt++)for(let Ft=-gt;Ft<=gt;Ft++)if(Math.max(Math.abs(wt),Math.abs(Ft))===gt)for(let Rt of B($+wt*C,ut+Ft*C)){if(!Rt.w.drive)continue;let Ut=Rt.bx-Rt.ax,qt=Rt.bz-Rt.az,Dt=hi((($-Rt.ax)*Ut+(ut-Rt.az)*qt)/(Rt.len*Rt.len),0,1),de=Rt.ax+Ut*Dt,Yt=Rt.az+qt*Dt,Zt=Math.hypot(de-$,Yt-ut);Zt<ct&&(ct=Zt,Z=[de,Yt,Math.atan2(Ut,qt),Rt.w.w,Rt])}return Z}for(let[$,ut]of[[2350,"ברוכים הבאים לקריית שמונה"],[-1750,"ברוכים הבאים לקריית שמונה"]]){let ct=null,Z=1e9;for(let gt of G)if(/^(trunk|primary)$/.test(gt.k)&&gt.drive)for(let wt=2;wt<gt.f.length;wt+=2){let Ft=Math.abs(gt.f[wt+1]/10-$)+Math.abs(gt.f[wt]/10+300)*.1;Ft<Z&&(Z=Ft,ct=[gt.f[wt]/10,gt.f[wt+1]/10,Math.atan2(gt.f[wt]-gt.f[wt-2],gt.f[wt+1]-gt.f[wt-1]),gt.w])}!ct||Z>700||(L.push(ct),Pt.push({x:ct[0],z:ct[1],far:520,make:()=>{let gt=new hn,wt=ct[2],Ft=11,Rt=new v,Ut=T("#d8cdb4"),qt=T("#2d6b52"),Dt=Math.cos(wt),de=-Math.sin(wt),Yt=r(ct[0],ct[1]);for(let Te of[-1,1]){let ce=Dt*Ft*Te,Be=de*Ft*Te,Ye=r(ct[0]+ce,ct[1]+Be)-Yt;Rt.box(ce,Ye-.5,Be,1.3,8,1.3,-wt,Ut,[4,1]),Rt.box(ce,Ye+7.5,Be,1.6,.3,1.6,-wt,qt)}Rt.box(0,6.1,0,Ft*2,1.7,.35,-wt,qt);let Zt=new ae(Rt.geo(),R);Zt.castShadow=!0,gt.add(Zt);let xe=I(1400,150,Te=>{Te.fillStyle="#2d6b52",Te.fillRect(0,0,1400,150),Te.fillStyle="#f6efdc",It(Te,ut,1200,92),Te.fillText(ut,700,80)});for(let Te of[0,Math.PI]){let ce=new ae(j,xe);ce.scale.set(15.5,1.66,1),ce.position.set(Math.sin(wt+Te)*.19,6.95,Math.cos(wt+Te)*.19),ce.rotation.y=wt+Te,gt.add(ce)}return gt}}))}function Xt(){let $=h.position.x,ut=h.position.z,ct=0;for(let Z of Pt){let gt=Math.hypot(Z.x-$,Z.z-ut),wt=ke&&gt<Z.far;if(wt&&!Z.g){if(ct>3)continue;ct++,Z.g=Z.make(),Z.g.position.x+=Z.x,Z.g.position.z+=Z.z,Z.g.position.y+=r(Z.x,Z.z),l.add(Z.g),p()}Z.g&&Z.g.visible!==wt&&(Z.g.visible=wt),Z.g&&gt>1500&&Z.place&&(l.remove(Z.g),Z.g.traverse(Ft=>{Ft.material?.map&&(Ft.material.map.dispose(),Ft.material.dispose())}),Z.g=null)}}let jt=Array.from({length:7},()=>{let $=document.createElement("div");return $.className="pin",$.innerHTML="<i></i><b></b><small></small>",nn("#labels").append($),$}),_e=new tt;function kt($,ut){nn("#banner").classList.contains("on")&&($=!1),N&&innerWidth<760&&(ut+=120);let ct=innerWidth,Z=innerHeight,gt=[];if($&&ke)for(let Rt of f){if(Rt.c==="שכונות"||Rt.c==="מבנים"||!Rt.p)continue;let Ut=Math.hypot(Rt.x-h.position.x,Rt.z-h.position.z),qt=N&&Math.hypot(N.p.x-Rt.x,N.p.z-Rt.z)<2;if((Ut<55||Ut>150+Rt.p*55)&&!qt||(_e.set(Rt.x,Rt.y+2,Rt.z).project(c),_e.z>1||Math.abs(_e.x)>(innerWidth<760?.74:.93)))continue;let Dt=Math.max(ut+58,(1-_e.y)*Z/2);Dt>Z*.62||gt.push([qt?1e6:Rt.p*160-Ut,Rt,(_e.x+1)*ct/2,Dt,Ut,qt])}gt.sort((Rt,Ut)=>Ut[0]-Rt[0]);let wt=[],Ft=0;for(let[,Rt,Ut,qt,Dt,de]of gt){if(Ft>=(E?3:4))break;let Yt=Math.max(26,Rt.n.length*4.1);if(wt.some(ce=>Math.abs(ce[0]-Ut)<ce[2]+Yt&&Math.abs(ce[1]-qt)<62))continue;wt.push([Ut,qt,Yt]);let Zt=jt[Ft++],[xe,Te]=w0[Rt.c]||["","#1f5c4a"];Zt.p!==Rt&&(Zt.p=Rt,Zt.children[0].textContent=xe||Rt.n[0],Zt.children[1].textContent=Rt.n),Zt.children[0].style.background=de?"#7a4dff":Te,Zt.children[2].textContent=Ht(Dt),Zt.style.opacity=de?1:hi((150+Rt.p*55-Dt)/60,0,1),Zt.style.transform=`translate(${Ut.toFixed(1)}px,${qt.toFixed(1)}px) translate(-50%,-100%)`,Zt.style.display="block"}for(;Ft<7;Ft++)jt[Ft].style.display="none"}let Ae=kf(jm(),.34),ge=Ae.onBeforeCompile;Ae.onBeforeCompile=$=>{ge($),$.uniforms.uTime=Ot.time,$.uniforms.uHP=Ot.hp,$.vertexShader=$.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;uniform vec4 uHP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{vec3 o=instanceMatrix[3].xyz;float h=position.y*position.y*4.;transformed.x+=h*(sin(uTime*1.9+o.x*.35+o.z*.2)*.05+sin(uTime*5.3+o.x*2.)*.018);vec2 d=o.xz-uHP.xy;float n=exp(-dot(d,d)*.16);transformed.y*=1.-.72*n;}`)},Ae.customProgramCacheKey=()=>"ks-grass";let Kt=E?26:42,Re=E?1.35:.95,dn=E?900:4200,xi=(()=>{let $=[];for(let Z=0;Z<3;Z++){let gt=Z*1.047;$.push({at:new tt(Math.cos(Z*2.1)*.07,.23,Math.sin(Z*2.1)*.07),dir:new tt(Math.sin(gt),0,Math.cos(gt)),nrm:new tt(0,1,0),s:.24,w:.3,tint:1})}let ut=Hf($),ct=ut.attributes.uv;for(let Z=0;Z<ct.count;Z++)ct.setX(Z,ct.getX(Z)*2);return ut})(),fl=(()=>{let $=[];for(let ut=0;ut<16;ut++){let ct=1-(ut+.5)/16,Z=Math.sqrt(1-ct*ct),gt=ut*2.4,wt=new tt(Math.cos(gt)*Z,ct,Math.sin(gt)*Z);$.push({at:wt.clone().multiplyScalar(.42).add(new tt(0,.2,0)),dir:wt,nrm:wt.clone().add(new tt(0,.5,0)),s:.42,roll:ut,tint:.55+ct*.4})}return Hf($)})(),ji=new un(xi,Ae,dn),ks=new un(fl,kf(Jm()),130),Qi=new pe,Hs=new ze,ts=new ze,Gs=new tt(0,1,0),hr=new tt,ur=new tt,fr=new tt,Hr=new re;for(let $ of[ji,ks])$.frustumCulled=!1,$.visible=!1,$.receiveShadow=!0,$.setColorAt(0,Hr),l.add($);let dl=n.a.filter($=>/parking|water|pool|pitch|playground|track/.test($[0])).map($=>{let ut=$[2],ct=1e9,Z=-1e9,gt=1e9,wt=-1e9;for(let Ft=0;Ft<ut.length;Ft+=2)ct=Math.min(ct,ut[Ft]),Z=Math.max(Z,ut[Ft]),gt=Math.min(gt,ut[Ft+1]),wt=Math.max(wt,ut[Ft+1]);return{r:ut,x0:ct,x1:Z,z0:gt,z1:wt}}),dr=($,ut,ct)=>{let Z=!1;for(let gt=0,wt=$.length-2;gt<$.length;wt=gt,gt+=2)$[gt+1]>ct!=$[wt+1]>ct&&ut<($[wt]-$[gt])*(ct-$[gt+1])/($[wt+1]-$[gt+1])+$[gt]&&(Z=!Z);return Z},Wo=1e9,qo=1e9;function pl(){let $=h.position.x,ut=h.position.z;if(Math.hypot($-Wo,ut-qo)<5)return;Wo=$,qo=ut;let ct=dl.filter(Ut=>Ut.x1/10>$-Kt&&Ut.x0/10<$+Kt&&Ut.z1/10>ut-Kt&&Ut.z0/10<ut+Kt),Z=0,gt=0,wt=Math.floor(($-Kt)/Re),Ft=Math.floor((ut-Kt)/Re),Rt=Math.ceil(2*Kt/Re);for(let Ut=wt;Ut<wt+Rt;Ut++)for(let qt=Ft;qt<Ft+Rt;qt++){let Dt=g(Ut*1.37+qt*57.31),de=g(Ut*7.7+qt*3.1),Yt=g(Math.floor(Ut/6)*3.3+Math.floor(qt/6)*9.1);if(Dt>.35+Yt*.6)continue;let Zt=(Ut+de)*Re,xe=(qt+Dt*1.3%1)*Re,Te=Math.hypot(Zt-$,xe-ut);if(Te>Kt||!U(Zt,xe,.12)||o(Zt,xe)||Q(Zt,xe)||ct.some(Ye=>dr(Ye.r,Zt*10,xe*10)))continue;let ce=Math.min(1,(Kt-Te)/9),Be=r(Zt,xe);if(de>.986&&gt<130&&U(Zt,xe,.6)){let Ye=(.8+Dt*1.6)*ce;ks.setMatrixAt(gt,Qi.compose(hr.set(Zt,Be-.1,xe),Hs.setFromAxisAngle(Gs,Dt*6),ur.set(Ye*(.8+Dt*.7),Ye*(.55+de*Dt*.5),Ye*(1.3-Dt*.5)))),ks.setColorAt(gt++,Hr.setHSL(.16+Dt*.1,.22,.55+Dt*.2))}else if(Z<dn){let Ye=(.55+de*de*1.25)*ce,bn=Yt;ji.setMatrixAt(Z,Qi.compose(hr.set(Zt,Be-.04,xe),Hs.setFromAxisAngle(Gs,Dt*9),ur.set(Ye*1.15,Ye*(.6+bn*.6),Ye*1.15))),ji.setColorAt(Z++,Hr.setHSL(.1+bn*.09+de*.03,.2+bn*.14,.4+Dt*.28-bn*.14))}}ji.count=Z,ks.count=gt;for(let Ut of[ji,ks])Ut.instanceMatrix.needsUpdate=!0,Ut.instanceColor.needsUpdate=!0}let Gr=E?8:14,es=new un(M,x,Gr),ml=new Dn(2.7,5.4);ml.rotateX(-Math.PI/2);let Vs=new un(ml,new on({map:nr(),transparent:!0,opacity:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-16}),Gr);for(let $ of[es,Vs])$.frustumCulled=!1,$.visible=!1,l.add($);let z=["#f2f2ef","#d9dbdc","#9fa5aa","#44494e","#1d2124","#9b3328","#2d4f77","#c9b99c"].map(T),ot=Array.from({length:Gr},($,ut)=>{es.setColorAt(ut,z[ut*5%8]);let ct={on:!1,vx:0,vz:0,kx:0,kz:0,kr:0,ko:0,stun:0,ph:0,pt:0};return ct.bump=(Z,gt)=>{ct.kx+=Z*.8,ct.kz+=gt*.8,ct.kr=hi(ct.kr+(Math.random()-.5)*Math.hypot(Z,gt)*.5,-2.5,2.5),ct.stun=2.2,ct.v=0},ct}),Et=[],vt=new An(new Float32Array(Gr*2),2);es.geometry=M.clone(),es.geometry.setAttribute("ib",vt);function bt(){if(Et.length=0,ke){for(let $ of ot)if($.on)for(let ut of[-1.2,1.2])Et.push([$.X+Math.sin($.H)*ut,$.Z+Math.cos($.H)*ut,.9,$])}return Et}function Jt($,ut){let ct=h.position.x,Z=h.position.z;for(let gt=0;gt<14;gt++){let wt=Math.random()*6.283,Ft=(ut?45:110)+Math.random()*130,Rt=B(ct+Math.sin(wt)*Ft,Z+Math.cos(wt)*Ft).filter(Dt=>Dt.w.drive&&Dt.w.k!=="service"&&Dt.len>6);if(!Rt.length)continue;let Ut=Rt[Math.random()*Rt.length|0],qt=!Ut.w.one&&Math.random()<.5;if(Object.assign($,{on:!0,a:qt?Ut.b:Ut.a,b:qt?Ut.a:Ut.b,d:Math.random()*Ut.len,w:Ut.w,v:7,h:null,kx:0,kz:0,kr:0,ko:0,ox:0,oz:0,stun:0,next:void 0,one:Ut.w.one}),ue($,1),ot.some(Dt=>Dt!==$&&Dt.on&&Math.hypot(Dt.x-$.x,Dt.z-$.z)<14)||Math.hypot($.x-ct,$.z-Z)<30){$.on=!1;continue}return}$.on=!1}function ue($,ut){let ct=w[$.b]-w[$.a],Z=P[$.b]-P[$.a],gt=Math.hypot(ct,Z)||1,wt=$.one?0:Math.min(2,$.w.w*.2),Ft=w[$.a]+ct/gt*$.d-Z/gt*wt,Rt=P[$.a]+Z/gt*$.d+ct/gt*wt,Ut=Math.atan2(ct,Z);$.h===null?($.X=$.x=Ft,$.Z=$.z=Rt,$.H=$.h=Ut):($.x+=(Ft-$.x)*ut,$.z+=(Rt-$.z)*ut,$.h+=Po(Ut-$.h)*ut)}let Qt=new tt(1,0,0),ee=[];function ve($){let ut=h.position.x,ct=h.position.z;ot.forEach((Z,gt)=>{if(Z.on&&Math.hypot(Z.x-ut,Z.z-ct)>290&&(Z.on=!1),!Z.on&&Math.random()<.08&&Jt(Z),!Z.on){Qi.makeScale(0,0,0),es.setMatrixAt(gt,Qi),Vs.setMatrixAt(gt,Qi);return}let wt=Uh(Z.w.k)/3.6*.72,Ft=Math.sin(Z.h),Rt=Math.cos(Z.h),Ut=(ce,Be)=>{let Ye=ce-Z.x,bn=Be-Z.z,ln=Ye*Ft+bn*Rt,oe=Math.abs(Ye*Rt-bn*Ft);ln>0&&ln<6+Z.v*1.5&&oe<1.9&&(wt=Math.min(wt,Math.max(0,(ln-6.2)*.8)))};Ut(ut,ct);for(let ce of ee)Ut(ce.x,ce.z);for(let ce of ot)ce!==Z&&ce.on&&Ut(ce.x,ce.z);let qt=Math.hypot(w[Z.b]-w[Z.a],P[Z.b]-P[Z.a]);if(Z.next===void 0||Z.next.from!==Z.b){let ce=y[Z.b].filter(Ye=>Ye.to!==Z.a&&Ye.w.k!=="service"),Be=ce.length?ce[Math.random()*ce.length|0]:null;Z.next={from:Z.b,e:Be,a:Be?Math.abs(Po(Math.atan2(w[Be.to]-w[Z.b],P[Be.to]-P[Z.b])-Math.atan2(w[Z.b]-w[Z.a],P[Z.b]-P[Z.a]))):3}}Z.next.a>.5&&(wt=Math.min(wt,4+Math.max(0,qt-Z.d)*.35)),Z.stun>0&&(Z.stun-=$,wt=0);let Dt=Z.v;Z.v+=hi(wt-Z.v,-9*$,2.6*$);let de=(Z.v-Dt)/Math.max($,.004);if(Z.br=(Z.br||0)+((de<-.6||Z.v<.4?1:0)-(Z.br||0))*.25,Z.pt+=(hi(-de*.006,-.02,.045)-Z.pt)*(1-Math.exp(-$*7)),Z.ph+=Z.v*$/.335,Z.d+=Z.v*$,Z.d>=qt){let ce=Z.next.e;ce?(Z.d-=qt,Z.a=Z.b,Z.b=ce.to,Z.w=ce.w,Z.one=ce.w.one):Z.on=!1}ue(Z,1-Math.exp(-$*(3+Z.v*.35)));let Yt=Math.exp(-$*3.2);if(Z.kx*=Yt,Z.kz*=Yt,Z.kr*=Yt,Z.ox+=Z.kx*$,Z.oz+=Z.kz*$,Z.ko+=Z.kr*$,Z.stun<=0){let ce=Math.exp(-$*.9);Z.ox*=ce,Z.oz*=ce,Z.ko*=ce}let Zt=Z.X,xe=Z.Z;Z.X=Z.x+Z.ox,Z.Z=Z.z+Z.oz,Z.H=Z.h+Z.ko,Zt!==void 0&&$>0&&(Z.vx=hi((Z.X-Zt)/$,-25,25),Z.vz=hi((Z.Z-xe)/$,-25,25)),vt.setXY(gt,Z.br,Z.ph);let Te=r(Z.X,Z.Z);fr.set(r(Z.X-1.5,Z.Z)-r(Z.X+1.5,Z.Z),3,r(Z.X,Z.Z-1.5)-r(Z.X,Z.Z+1.5)).normalize(),Hs.setFromUnitVectors(Gs,fr).multiply(ts.setFromAxisAngle(Gs,Z.H)).multiply(ts.setFromAxisAngle(Qt,Z.pt)),es.setMatrixAt(gt,Qi.compose(hr.set(Z.X,Te+.19,Z.Z),Hs,ur.set(1,.97+gt%4*.06,1))),Vs.setMatrixAt(gt,Qi.compose(hr.set(Z.X,Te+.22,Z.Z),Hs,ur.set(1,1,1)))}),vt.needsUpdate=es.instanceMatrix.needsUpdate=Vs.instanceMatrix.needsUpdate=!0}let me={x:0,y:0,wx:0,wy:0,gas:0,brake:0,hand:0,boost:0,touch:!1},Pe=nn("#zone"),le=nn("#stick"),De=nn("#stick i"),en=null,Je=0,Ze=0,Mn=56;Pe.addEventListener("pointerdown",$=>{$.preventDefault(),en=$.pointerId;try{Pe.setPointerCapture(en)}catch{}let ut=Pe.getBoundingClientRect();Je=hi($.clientX,ut.left+70,ut.right-60),Ze=hi($.clientY,ut.top+60,ut.bottom-64),le.style.left=Je-ut.left+"px",le.style.top=Ze-ut.top+"px",le.classList.add("on"),fe($)});let fe=$=>{if($.pointerId!==en)return;let ut=($.clientX-Je)/Mn,ct=(Ze-$.clientY)/Mn,Z=Math.hypot(ut,ct);Z>1&&(ut/=Z,ct/=Z),De.style.transform=`translate(${ut*Mn}px,${-ct*Mn}px)`;let gt=(wt,Ft)=>Math.abs(wt)<Ft?0:(wt-Math.sign(wt)*Ft)/(1-Ft);me.wx=ut,me.wy=ct,me.x=Math.sign(ut)*Math.pow(Math.abs(gt(ut,.07)),1.25),me.y=gt(ct,.42),me.touch=!0,p()},Gn=$=>{$.pointerId===en&&(en=null,me.x=me.y=me.wx=me.wy=0,De.style.transform="",le.classList.remove("on"),le.style.left=le.style.top="",p())};Pe.addEventListener("pointermove",fe);for(let $ of["pointerup","pointercancel"])Pe.addEventListener($,Gn);for(let[$,ut]of[["#gas","gas"],["#brk","brake"],["#hnd","hand"],["#bst","boost"]]){let ct=nn($),Z=gt=>wt=>{if(wt.preventDefault(),gt)try{ct.setPointerCapture(wt.pointerId)}catch{}me[ut]=gt,ct.classList.toggle("on",!!gt),me.touch=!0,p()};ct.addEventListener("pointerdown",Z(1));for(let gt of["pointerup","pointercancel"])ct.addEventListener(gt,Z(0))}for(let $ of["contextmenu","touchstart"])for(let ut of[Pe,nn("#gas"),nn("#brk"),nn("#hnd"),nn("#bst")])ut.addEventListener($,ct=>ct.preventDefault(),{passive:!1});let ke=!1,ns=0,Cn=0,pr=null,Ai="",ys=f.filter($=>$.c==="שכונות"&&!/^קרי?ית שמונה$/.test($.n));function Ve($,ut,ct){k.value=ct/1400%1;let Z=h.position.x,gt=h.position.z,wt=et();if(ve($),pl(),N){let Ft=N,Rt=1e9,Ut=Ft.i,qt=0;for(let Dt=Math.max(1,Ft.i-2);Dt<Math.min(Ft.P.length,Ft.i+14);Dt++){let[de,Yt]=Ft.P[Dt-1],[Zt,xe]=Ft.P[Dt],Te=Zt-de,ce=xe-Yt,Be=Te*Te+ce*ce,Ye=Be?hi(((Z-de)*Te+(gt-Yt)*ce)/Be,0,1):0,bn=Math.hypot(de+Te*Ye-Z,Yt+ce*Ye-gt);bn<Rt&&(Rt=bn,Ut=Dt,qt=Ye)}if(Ft.i=Ut,Ft.s=Ft.S[Ut-1]+(Ft.S[Ut]-Ft.S[Ut-1])*qt,Ft.off=Rt>20?Ft.off+$:0,Ft.off>1.3){let Dt=Ft.p;X(Dt,!0),N&&at("מחשב מסלול מחדש")}else Ft.len-Ft.s<18&&Math.abs(ut)<14&&(At("הגעתם",Ft.p.n),at(`הגעתם אל ${Ft.p.n}`),X(null))}if(ct-ns>110&&(ns=ct,te(wt),Bt()),ct-Cn>350){Cn=ct,Xt();let Ft=D(Z,gt,wt),Rt=Ft&&Ft.d<Ft.s.w.w/2+4?Ft.s.w:null,Ut=Rt?Rt.name||(Rt.ref?"כביש "+Rt.ref:Rt.k==="service"?"דרך שירות":"רחוב ללא שם"):"מחוץ לכביש";Ut!==pr&&(pr=Ut,nn("#street").textContent=Ut);let qt=Rt?Uh(Rt.k):0;nn("#limit").textContent=qt||"–",nn("#gauge").classList.toggle("over",!!qt&&Math.abs(ut)*3.6>qt+8);let Dt=null,de=420;for(let Yt of ys){let Zt=Math.hypot(Yt.x-Z,Yt.z-gt);Zt<de&&(de=Zt,Dt=Yt.n)}Dt&&Dt!==Ai&&(Ai=Dt,At("נכנסים אל",Dt));for(let Yt of pt)if(!xt[Yt.n]&&Math.hypot(Yt.p.x-Z,Yt.p.z-gt)<95){xt[Yt.n]=1;try{localStorage.setItem("ks-stops",JSON.stringify(xt))}catch{}let Zt=pt.length-Nt().length;At(Zt===pt.length?"השלמתם את המסע בעיר!":`תחנה ${Zt} מתוך ${pt.length} במסע בעיר`,Yt.n),navigator.vibrate?.(60),Bt()}}}function wn($){ke=$;for(let ut of[ji,ks,es,Vs])ut.visible=$;if(Y&&(Y.visible=$),$)Wo=1e9,Ai="",ot.forEach(ut=>{ut.on=!1,Jt(ut,!0)}),Bt();else{Xt();for(let ut of jt)ut.style.display="none";rt(),me.x=me.y=me.gas=me.brake=0}}return{input:me,blocks:ee,segsAt:B,nearSeg:Vt,doors:$t,movers:bt,road:D,clear:U,step:Ve,set:wn,setDest:X,drawPins:kt,signs:Xt,jobs:Pt,stops:pt,T_:ot,gates:L,get route(){return N}}}var nn,hi,Po,Ib,Uh,w0,Lb,A0=pn(()=>{Rn();pi();nn=n=>document.querySelector(n),hi=(n,t,e)=>Math.max(t,Math.min(e,n)),Po=n=>Math.atan2(Math.sin(n),Math.cos(n)),Ib={trunk:80,trunk_link:60,primary:70,primary_link:50,living_street:20,service:30},Uh=n=>Ib[n]||50,w0={אוכל:["🍴","#c8472f"],קניות:["🛍️","#b0417e"],בריאות:["✚","#1f8f5c"],חינוך:["🎓","#2a64b8"],דת:["","#7a5a2e"],דלק:["⛽","#c77a12"],"שירותי ציבור":["🏛️","#33557a"],"תיירות וטבע":["⛰️","#7a4a22"],"פארקים וספורט":["🌳","#3c7a35"],תעשייה:["🏭","#5d6670"],מבנים:["🏢","#5d6670"],שכונות:["🏘️","#1f5c4a"]},Lb=[[/תחנה מרכזית/,"התחנה המרכזית"],[/עיריית/,"העירייה"],[/היכל התרבות/,"היכל התרבות"],[/טגארט/,"מצודת טגארט"],[/שוק עירוני/,"השוק העירוני"],[/רכבל|מצוק רמים-אתר/,"הרכבל"],[/לתולדות העיר/,"המוזיאון לתולדות העיר"],[/האריה השואג/,"האריה השואג"]]});function R0({D:n,ground:t,hit:e,cells:i,road:s,wood:r,rails:o,parked:a,hs:l,X0:c,Z0:h,X1:f,Z1:u,small:p}){let d=new Map,_=(w,P,y,S,L)=>{for(let V=Math.floor(w/8);V<=y/8;V++)for(let G=Math.floor(P/8);G<=S/8;G++){let B=Ya(V,G),D=d.get(B);D||d.set(B,D=[]),D.push(L)}},g=(w,P,y)=>{let S=s(w,P);return!S||S.d>S.s.w.w/2+y-.25},m=(w,P,y,S)=>{g(w,P,y)&&_(w-y,P-y,w+y,P+y,{x:w,z:P,r:y,kind:S})},E=(w,P,y,S,L,V)=>{let G=Math.max(1,Math.ceil(Math.hypot(y-w,S-P)/3));for(let B=0;B<G;B++){let D=w+(y-w)*B/G,A=P+(S-P)*B/G,Q=w+(y-w)*(B+1)/G,U=P+(S-P)*(B+1)/G;g((D+Q)/2,(A+U)/2,L)&&_(Math.min(D,Q)-L,Math.min(A,U)-L,Math.max(D,Q)+L,Math.max(A,U)+L,{ax:D,az:A,bx:Q,bz:U,r:L,kind:V})}};for(let[w,P,y,S,L]of n.wl)E(w/10,P/10,y/10,S/10,L===1?.42:.14,"wall");for(let[w,P]of n.lp)m(w/10,P/10,.1,"pole");for(let[w,P,y,S]of r)S!==5&&y>.28&&m(w,P,Math.min(.42,.24*y+.05),"tree");for(let w of o)w.length===2?m(w[0],w[1],.14,"pole"):E(w[0],w[1],w[2],w[3],.1,"rail");for(let w of a){let[P,y,S]=w;w.o=[];for(let L of[-1.25,0,1.25]){let V=P+Math.sin(S)*L,G=y+Math.cos(S)*L,B={x:V,z:G,r:.86,kind:"car",P:w};w.o.push(B),_(V-.88,G-.88,V+.88,G+.88,B)}}let R=new Set;for(let w of n.r){let P=w[7];if(/trunk|primary|secondary|tertiary|residential|unclassified|living_street|service/.test(w[0]))for(let y=2;y<P.length;y+=2){let S=Math.hypot(P[y]-P[y-2],P[y+1]-P[y-1])/10,L=Math.ceil(S/4);for(let V=0;V<=L;V++){let G=e((P[y-2]+(P[y]-P[y-2])*V/L)/10,(P[y-1]+(P[y+1]-P[y-1])*V/L)/10,!0);G>=0&&R.add(G)}}}let v=[];for(let w of n.r)if(w[3]===1){let P=w[7],y=P.length,S=Math.hypot(P[y-2]-P[0],P[y-1]-P[1])/10;S>1&&v.push({ax:P[0]/10,az:P[1]/10,dx:(P[y-2]-P[0])/10/S,dz:(P[y-1]-P[1])/10/S,L:S,w:w[1]/2,y0:t(P[0]/10,P[1]/10),y1:t(P[y-2]/10,P[y-1]/10)})}function T(w,P){let y=t(w,P)+.19;for(let S of v){let L=w-S.ax,V=P-S.az,G=L*S.dx+V*S.dz;G>0&&G<S.L&&Math.abs(L*S.dz-V*S.dx)<S.w&&(y=Math.max(y,S.y0+(S.y1-S.y0)*G/S.L+.31))}return y+(x.lift?x.lift(w,P):0)}let M=[],x={nx:0,nz:0,d:0,kind:"",who:null},b=(w,P,y,S,L)=>{y>x.d&&(x.nx=w,x.nz=P,x.d=y,x.kind=S,x.who=L||null)};function O(w,P,y,S){x.d=0,x.who=null;for(let V of d.get(Ya(Math.floor(w/8),Math.floor(P/8)))||[])W(V,w,P,y);for(let[V,G]of[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]]){let B=w+V*y,D=P+G*y,A=Math.floor(B/8),Q=Math.floor(D/8);if(A!==Math.floor(w/8)||Q!==Math.floor(P/8))for(let U of d.get(Ya(A,Q))||[])W(U,w,P,y)}let L=[];for(let V of[-y,y])for(let G of[-y,y])for(let B of i.get(Math.floor((w+V)/30)+","+Math.floor((P+G)/30))||[]){if(L.includes(B)||R.has(B.n))continue;L.push(B);let D=!1,A=1e9,Q=0,U=0;for(let H=0,N=B.length-1;H<B.length;N=H++){let[K,k]=B[N],[Y,rt]=B[H];rt>P!=k>P&&w<(K-Y)*(P-rt)/(k-rt)+Y&&(D=!D);let X=Y-K,nt=rt-k,it=Math.max(0,Math.min(1,((w-K)*X+(P-k)*nt)/(X*X+nt*nt||1))),et=w-K-X*it,mt=P-k-nt*it,ft=Math.hypot(et,mt);ft<A&&(A=ft,Q=et,U=mt)}if(D){let H=A||1;b(-Q/H,-U/H,A+y,"building")}else A<y&&A>0&&b(Q/A,U/A,y-A,"building")}for(let V of M)for(let[G,B,D,A]of V()){if(A===S)continue;let Q=w-G,U=P-B,H=Math.hypot(Q,U);H<y+D&&H>0&&b(Q/H,U/H,y+D-H,"mover",A)}return w-y<c&&b(1,0,c-w+y,"edge"),w+y>f&&b(-1,0,w+y-f,"edge"),P-y<h&&b(0,1,h-P+y,"edge"),P+y>u&&b(0,-1,P+y-u,"edge"),x.d>0?x:null}function C(w,P,y){let S=y,L=null;for(let V=-1;V<=1;V++)for(let G=-1;G<=1;G++)for(let B of d.get(Ya(Math.floor(w/8)+V,Math.floor(P/8)+G))||[])if(B.P){let D=Math.hypot(B.x-w,B.z-P)-.86;D<S&&(S=D,L=B.P)}return L&&{P:L,d:S}}function F(w){for(let P of w.o)for(let y=Math.floor((P.x-.88)/8);y<=(P.x+.88)/8;y++)for(let S=Math.floor((P.z-.88)/8);S<=(P.z+.88)/8;S++){let L=d.get(Ya(y,S)),V=L?L.indexOf(P):-1;V>=0&&L.splice(V,1)}}function W(w,P,y,S){let L,V;if(w.ax===void 0)L=P-w.x,V=y-w.z;else{let B=w.bx-w.ax,D=w.bz-w.az,A=Math.max(0,Math.min(1,((P-w.ax)*B+(y-w.az)*D)/(B*B+D*D||1)));L=P-w.ax-B*A,V=y-w.az-D*A}let G=Math.hypot(L,V);G<S+w.r&&(G>1e-4?b(L/G,V/G,S+w.r-G,w.kind):b(1,0,S+w.r,w.kind))}return{get lift(){return x.lift},set lift(w){x.lift=w},push:O,parkedAt:C,unpark:F,height:T,ground:t,road:s,movers:M,hit:e,open:R}}var Ya,C0=pn(()=>{Ya=(n,t)=>n*100003+t});var xn,P0,ed,Io,nd=pn(()=>{xn=(n,t,e)=>Math.max(t,Math.min(e,n)),P0=n=>Math.atan2(Math.sin(n),Math.cos(n)),ed={wb:2.66,half:1.33,body:.93,inertia:1.7,grip:1.42,power:128,push:7.4,brake:12.5,corner:12.5,drag:.0011,lock:.6,tops:[13,21,30,40,51,64]},Io=class{constructor(t,e=ed){this.w_=t,this.s=e,this.place(0,0,0),this.onHit=null}place(t,e,i){Object.assign(this,{x:t,z:e,h:i,u:0,v:0,r:0,y:this.w_.height(t,e),vy:0,heave:0,steer:0,in:0,gas:0,gear:0,rpm:.12,shift:0,pitch:0,pv:0,roll:0,rv:0,nx:0,ny:1,nz:0,slip:0,skid:0,beta:0,air:0,off:!1,ax:0,ay:0,boost:this.boost??.6,boosting:!1,drift:0,hand:!1,braking:!1,rev:!1}),this.prev={x:t,z:e,h:i,y:this.y,heave:0,pitch:0,roll:0,steer:0}}step(t,e){let i=this.s,s=this.w_;for(let St in this.prev)this.prev[St]=this[St];let r=s.road(this.x,this.z,this.h);this.off=!r||r.d>r.s.w.w/2+2.2,this.rd=r;let o=e.analog?14:Math.abs(e.steer)<.01||e.steer*this.in<0?10:5.2/(1+Math.max(0,this.u-8)*.022);this.in+=xn(e.steer-this.in,-o*t,o*t),this.gas+=xn(e.gas-this.gas,-9*t,5*t);let a=this.gas,l=e.brake,c=Math.abs(this.u);this.hand=!!e.hand,this.stop=c<.5&&e.brake>.05?(this.stop||0)+t:this.u<-.3&&e.brake>.05?1:0,this.stop>.22&&(this.rev=!0),(e.gas>.05||this.u>1.5)&&(this.rev=!1);let h=this.rev&&l>.05;this.braking=e.brake>.05&&!h||this.hand&&c>.5;let f=Math.abs(this.in)>.7&&!this.hand&&!(e.boost&&i.nos!==!1)&&!this.rev&&Math.abs(this.beta)<.25;this.hold=xn((this.hold||0)+(f?t:-t*4),0,.9);let u=0;if(e.assist&&this.hold>.25){let St=this.u-i.corner*Math.sqrt(1-.2*(s.wet||0))/Math.sqrt(Math.abs(this.in));u=xn((this.hold-.25)*2.5,0,1)*xn(St/3+.6,0,1),a*=1-u,St>0&&(l=Math.max(l,u*Math.min(.55,St*.09)))}let p=(this.off?.74:1)*(1-.17*(s.wet||0)),d=i.grip*p*(this.air?.05:1),_=Math.hypot(this.u,this.v);this.beta=_>3?Math.atan2(this.v,Math.max(.1,this.u)):0;let g=Math.min(i.lock,Math.atan(i.wb*d*9.81*.92/Math.max(1,this.u*this.u))+.075),m=this.in*g;if(this.u>5&&Math.abs(this.beta)>.1)m+=(this.beta-Math.sign(this.beta)*.1)*.68;else if(e.assist&&Math.abs(e.steer)<.04&&this.u>5&&r&&!this.off&&r.s.w.k!=="service"){let St=P0(r.a-this.h);Math.abs(St)<.6&&(m+=xn(St*.6-this.r*.06,-.09,.09)*Math.min(1,e.assist*1.4)*xn(1-Math.abs(this.in)*5,0,1))}this.steer+=(xn(m,-i.lock,i.lock)-this.steer)*(1-Math.exp(-t*16)),this.boosting=!!e.boost&&i.nos!==!1&&this.boost>.01&&a>.1&&!h,this.boosting?this.boost=Math.max(0,this.boost-t*.24):this.boost=Math.min(1,this.boost+t*.018),this.shift=Math.max(0,this.shift-t);let E=a*Math.min(i.push*Math.min(1,p+.1),i.power/Math.max(6,this.u))*(this.shift>0?.35:1);this.boosting&&(E+=5.5),h&&(E=-4.6*l*(this.u>-9?1:0)),this.air&&(E=0);let R=i.tops,v=R[this.gear];this.u>v*.97&&this.gear<5?(this.gear++,this.shift=.16):this.gear&&this.u<R[this.gear-1]*.68&&(this.gear--,this.shift=.08);let T=xn(h?c/9*.6+.15:c/v*.97,.12+a*.1,1);this.rpm+=(T-this.rpm)*(1-Math.exp(-t*(this.shift?22:14)));let M=(!h&&!this.hand?l*i.brake*Math.min(1,d):0)+(this.hand?4.6*p:0)+.22+(a<.05&&!h?.75:0)+(this.off?.7+c*.045:0)+i.drag*c*c;this.air&&(M=0);let x=i.half,b=Math.max(2.5,c),O=xn(Math.abs(E)/(d*9.81+.1),0,1),C=d*9.81*.5,F=C*1.06*(this.hand?.3:Math.sqrt(1-.45*O*O))*(Math.abs(this.beta)>.2&&a>.5&&this.in*this.beta<-.05?.76:1),W=Math.sign(this.u)||1,w=Math.atan2(this.v+x*this.r,b)-this.steer*W,P=Math.atan2(this.v-x*this.r,b),y=St=>Math.sin(1.42*Math.atan(9.5*St)),S=-C*y(w),L=-F*y(P),V=1.4,G=Math.sin(this.h),B=Math.cos(this.h),D=s.height(this.x+G*x,this.z+B*x),A=s.height(this.x-G*x,this.z-B*x),Q=s.height(this.x+B*.8,this.z-G*.8),U=s.height(this.x-B*.8,this.z+G*.8),H=(D-A)/(2*x),N=(Q-U)/1.6,K=c<.5&&a<.05&&!h,k=this.u,Y=E-S*Math.sin(this.steer)*W*.55+this.v*this.r-(K||this.air?0:9.81*xn(H,-.35,.35)*.8);this.u+=Y*t;let rt=M*t;this.u=Math.abs(this.u)<=rt&&!(h||a>.05)?0:this.u-Math.sign(this.u)*rt,K&&(this.u=0),this.v+=(S*Math.cos(this.steer)+L-this.u*this.r)*t,this.r+=(x*S*Math.cos(this.steer)-x*L)/i.inertia*t,this.r*=1-(this.hand?.7:Math.abs(e.steer)<.04?3.6:2.1)*t;let X=this.u<0&&Math.abs(this.v)<4?1:1-xn((c-1.5)/4,0,1);if(X>0){let St=this.u*Math.tan(this.steer)/i.wb;this.r+=(St-this.r)*X,this.v+=(St*x*0-this.v)*X}this.ax=(this.u-k)/t,this.ay=this.u*this.r,this.slip=Math.max(Math.abs(P)*Math.min(1,c/6),this.hand&&c>2?.5:0);let nt=this.air?0:xn((Math.abs(P)-.15)*4,0,1)*xn(c/7,0,1);this.skid=Math.max(nt,this.hand?xn(c/8,0,1):0,this.braking&&l>.8?xn((c-8)/20,0,.6):0,!this.off&&a>.9&&c<5&&this.u>.3?.45:0),this.drift=Math.abs(this.beta)>.2&&_>7&&!this.air?this.drift+t:0,this.drift&&(this.boost=Math.min(1,this.boost+t*.16)),this.h+=this.r*t,this.x+=(Math.sin(this.h)*this.u+Math.cos(this.h)*this.v)*t,this.z+=(Math.cos(this.h)*this.u-Math.sin(this.h)*this.v)*t,this.contact(t);let it=(D+A+Q+U)/4,et=this.gy0===void 0?0:xn((it-this.gy0)/t,-12,12);this.gy0=it,this.gv=(this.gv||0)+(et-(this.gv||0))*(1-Math.exp(-t*30));let mt=this.y-it;Math.abs(mt)>3&&(this.y=it,this.vy=0),mt>.13?(this.vy-=9.81*1.25*t,this.air+=t):(this.air>.25&&this.vy<-2.2&&this.onHit?.(Math.min(6,-this.vy),"land"),this.air=0,this.vy+=(-mt*190-(this.vy-this.gv)*15)*t,this.off&&c>3?this.vy+=Math.sin(this.x*3.1+this.z*2.3)*Math.min(1,c/14)*26*t:c>3&&(this.vy+=Math.sin(this.x*1.7+this.z*2.1)*Math.min(1,c/25)*5*t)),this.y+=this.vy*t,this.y<it-.09&&(this.y=it-.09,this.vy=Math.max(this.vy,this.gv)),this.heave=xn(this.y-it,-.09,.07);let ft=xn(-this.ax*.0052,-.05,.055),Mt=xn(this.ay*.0062,-.075,.075);this.pv+=((ft-this.pitch)*120-this.pv*11)*t,this.pitch+=this.pv*t,this.rv+=((Mt-this.roll)*105-this.rv*10)*t,this.roll+=this.rv*t;let at=1-Math.exp(-t*(this.air?1.2:13)),xt=Math.hypot(H,N,1),pt=-(H*G+N*B)/xt,Nt=-(H*B-N*G)/xt;if(this.nx+=(pt-this.nx)*at,this.nz+=(Nt-this.nz)*at,this.ny=Math.sqrt(Math.max(.2,1-this.nx*this.nx-this.nz*this.nz)),!Number.isFinite(this.x+this.z+this.h+this.u+this.v+this.r+this.y)){let St=this.prev;this.place(St.x||0,St.z||0,St.h||0)}}contact(){for(let t=0;t<2;t++)for(let e of[1.25,-1.25,0]){let i=Math.sin(this.h),s=Math.cos(this.h),r=this.w_.push(this.x+i*e,this.z+s*e,this.s.body,this);if(!r)continue;let{nx:o,nz:a,kind:l,who:c}=r;this.x+=o*(r.d+.002),this.z+=a*(r.d+.002);let h=i*this.u+s*this.v,f=s*this.u-i*this.v,u=i*e-o*.9,p=s*e-a*.9,d=h+this.r*p,_=f-this.r*u,g=c?.vx||0,m=c?.vz||0,E=(d-g)*o+(_-m)*a;if(E>=0)continue;let R=p*o-u*a,v=c?.55:1,T=-(1+(l==="car"?.25:.18))*E/(1+R*R/this.s.inertia)*v,M=-a,x=o,b=d*M+_*x,O=xn(-b*.5,-T*.16,T*.16),C=o*T+M*O,F=a*T+x*O;if(h+=C,f+=F,this.r=xn(this.r+(p*C-u*F)/this.s.inertia*.75,-2.6,2.6),this.u=h*i+f*s,this.v=h*s-f*i,-E>1.2&&this.onHit?.(-E,l,this.x+i*e-o,this.z+s*e-a),c?.bump?.(-o*T,-a*T),!c&&e>0&&this.u>1){let W=Math.atan2(M,x),w=P0(Math.cos(W-this.h)>=0?W-this.h:W+Math.PI-this.h);Math.abs(w)<1&&(this.r+=xn(w*2.2,-1.1,1.1))}}}}});function Nb(){let n=[],t=[],e=[],i=[],s=[],r=(a,l,c,h=9,f=0)=>{let u=n.length/3;c.forEach(([p,d,_,g,m])=>{for(let E=0;E<h;E++){let R=E/h*6.2832;n.push(d+f+Math.cos(R)*g,p,_+Math.sin(R)*m),t.push(Math.cos(R)/g,0,Math.sin(R)/m),e.push(a),i.push(typeof l=="function"?l(p,Math.sin(R)):l)}});for(let p=1;p<c.length;p++)for(let d=0;d<h;d++){let _=u+(p-1)*h+d,g=u+(p-1)*h+(d+1)%h;s.push(_,_+h,g,g,_+h,g+h)}};r(0,1,[[.9,0,0,.01,.01],[.9,0,0,.165,.115],[1,0,0,.155,.11],[1.16,0,.005,.165,.115],[1.32,0,.01,.19,.12],[1.42,0,0,.185,.1],[1.475,0,-.01,.1,.075],[1.49,0,-.01,.05,.05]],12),r(0,0,[[1.45,0,-.005,.055,.055],[1.54,0,.005,.052,.055]],8),r(0,(a,l)=>a>1.69||l<-.15&&a>1.57?3:0,[[1.52,0,.03,.03,.04],[1.545,0,.025,.058,.075],[1.6,0,.012,.072,.092],[1.66,0,.005,.078,.098],[1.71,0,-.005,.078,.098],[1.755,0,-.01,.06,.078],[1.785,0,-.012,.012,.015]],12);for(let a of[-1,1]){let l=a>0?0:2;r(1+l,2,[[.97,0,0,.085,.1],[.9,0,0,.088,.1],[.72,0,0,.075,.085],[.5,0,.005,.056,.062],[.46,0,.005,.05,.055]],9,a*.088),r(2+l,c=>c<.1?4:2,[[.52,0,.005,.055,.062],[.4,0,-.012,.056,.065],[.2,0,-.005,.047,.05],[.1,0,0,.05,.056],[.099,0,.035,.046,.1],[.05,0,.05,.052,.135],[0,0,.05,.05,.13],[0,0,.05,.001,.001]],9,a*.088),r(5+l,1,[[1.455,-a*.02,0,.03,.03],[1.43,0,0,.056,.06],[1.3,a*.012,0,.047,.052],[1.15,a*.02,0,.042,.046]],8,a*.205),r(6+l,c=>c>1.06?1:0,[[1.17,a*.02,0,.04,.044],[1.061,a*.024,.004,.037,.04],[1.059,a*.024,.004,.032,.036],[.93,a*.028,.01,.026,.03],[.89,a*.03,.015,.034,.043],[.8,a*.03,.02,.022,.032],[.785,a*.03,.02,.002,.002]],8,a*.205)}let o=new ye;return o.setAttribute("position",new ne(n,3)),o.setIndex(s),o.computeVertexNormals(),o.setAttribute("pj",new ne(e,1)),o.setAttribute("pk",new ne(i,1)),o}function I0(){let n=[],t=[],e=[],i=[],s=(a,l)=>Math.sign(a)*Math.pow(Math.abs(a),l),r=(a,l,c,{n:h=16,sx:f=0,e:u=1,hair:p=1}={})=>{let d=n.length/3;c.forEach(([_,g,m,E,R])=>{for(let v=0;v<h;v++){let T=v/h*6.2832,M=typeof l=="function"?l(_,Math.sin(T)):l,x=M===3?p:1;n.push(g+f+s(Math.cos(T),u)*E*x,_,m+s(Math.sin(T),u)*R*x),t.push(a),e.push(M)}});for(let _=1;_<c.length;_++)for(let g=0;g<h;g++){let m=d+(_-1)*h+g,E=d+(_-1)*h+(g+1)%h;i.push(m,m+h,E,E,m+h,E+h)}};r(0,2,[[.84,0,0,.02,.02],[.845,0,0,.12,.09],[.9,0,0,.152,.108],[.97,0,0,.15,.104]],{n:20,e:.9}),r(0,1,[[.89,0,0,.148,.102],[.875,0,0,.164,.118],[.92,0,0,.165,.118],[1,0,.002,.159,.112],[1.08,0,.004,.158,.11],[1.16,0,.006,.164,.114],[1.25,0,.008,.177,.121],[1.33,0,.008,.187,.123],[1.385,0,.004,.187,.117],[1.425,0,0,.174,.105],[1.455,0,-.004,.143,.09],[1.478,0,-.006,.104,.075],[1.494,0,-.006,.074,.065],[1.5,0,-.006,.066,.061],[1.494,0,-.006,.058,.054]],{n:24,e:.88}),r(0,0,[[1.44,0,-.006,.064,.06],[1.5,0,-.004,.053,.055],[1.56,0,.004,.052,.056]],{n:14}),r(0,(a,l)=>a>1.725||l<.25&&a>1.665||l<-.25&&a>1.585?3:0,[[1.525,0,.045,.008,.01],[1.53,0,.042,.03,.034],[1.545,0,.032,.046,.06],[1.565,0,.022,.058,.076],[1.59,0,.014,.066,.088],[1.62,0,.008,.071,.095],[1.65,0,.004,.074,.098],[1.68,0,.001,.076,.099],[1.71,0,-.002,.075,.097],[1.74,0,-.004,.069,.089],[1.765,0,-.006,.055,.072],[1.782,0,-.008,.034,.045],[1.789,0,-.008,.003,.004]],{n:24,hair:1.075}),r(0,0,[[1.606,0,.1,.004,.004],[1.612,0,.106,.013,.013],[1.625,0,.104,.01,.012],[1.655,0,.096,.006,.006]],{n:8});for(let a of[-1,1]){let l=a>0?0:2;r(0,4,[[1.65,0,.0905,.002,.001],[1.655,0,.0925,.009,.004],[1.66,0,.0905,.002,.001]],{n:8,sx:a*.03}),r(0,3,[[1.674,0,.0905,.004,.002],[1.679,0,.0935,.016,.003],[1.684,0,.0905,.004,.002]],{n:8,sx:a*.031}),r(0,0,[[1.612,0,0,.003,.006],[1.625,a*.004,0,.008,.015],[1.655,a*.006,-.004,.009,.018],[1.672,0,-.006,.003,.008]],{n:8,sx:a*.073}),r(1+l,2,[[.99,-a*.01,0,.06,.08],[.95,-a*.008,0,.064,.088],[.9,-a*.004,0,.068,.092],[.865,0,0,.076,.098],[.78,0,.002,.078,.093],[.66,0,.004,.07,.08],[.55,0,.006,.062,.07],[.49,0,.006,.06,.067],[.45,0,.004,.056,.062]],{sx:a*.086}),r(2+l,2,[[.53,0,.006,.056,.062],[.49,0,.006,.06,.067],[.42,0,-.002,.058,.067],[.34,0,-.01,.057,.067],[.22,0,-.006,.052,.06],[.12,0,0,.05,.06],[.075,0,.004,.053,.066],[.072,0,.004,.042,.052]],{sx:a*.086}),r(2+l,4,[[.13,0,.004,.036,.044],[.105,0,.012,.042,.062],[.085,0,.038,.045,.094],[.06,0,.052,.048,.118],[.035,0,.056,.05,.128]],{sx:a*.086,n:18}),r(2+l,5,[[.036,0,.056,.053,.133],[.012,0,.056,.054,.134],[.002,0,.054,.05,.126],[.002,0,.05,.002,.002]],{sx:a*.086,n:18}),r(5+l,1,[[1.468,-a*.045,-.002,.004,.004],[1.46,-a*.038,-.002,.028,.038],[1.44,-a*.022,0,.045,.054],[1.405,-a*.008,0,.055,.061],[1.35,0,.002,.056,.062],[1.28,a*.006,.002,.056,.061],[1.215,a*.01,.002,.057,.062],[1.214,a*.01,.002,.046,.05]],{sx:a*.196}),r(5+l,0,[[1.26,a*.008,.002,.044,.048],[1.2,a*.011,0,.042,.046],[1.15,a*.014,0,.039,.042],[1.11,a*.016,.001,.037,.039]],{sx:a*.196,n:14}),r(6+l,0,[[1.19,a*.013,0,.036,.038],[1.15,a*.014,0,.039,.042],[1.1,a*.018,.002,.04,.043],[1.03,a*.022,.005,.035,.038],[.95,a*.026,.009,.027,.031],[.915,a*.028,.011,.023,.029],[.88,a*.03,.013,.021,.038],[.845,a*.03,.016,.019,.042],[.825,a*.03,.016,.014,.038]],{sx:a*.196,n:14});for(let c=0;c<4;c++){let h=.045-c*.0195,f=[.066,.076,.072,.056][c];r(6+l,0,[[.845,a*.03,h,.009,.009],[.82,a*.029,h,.0095,.0095],[.82-f*.6,a*.022,h+.002,.0085,.0085],[.82-f,a*.012,h+.003,.006,.006],[.818-f,a*.012,h+.003,.001,.001]],{sx:a*.196,n:7})}r(6+l,0,[[.89,a*.026,.035,.01,.011],[.86,a*.02,.055,.011,.011],[.825,a*.014,.064,.009,.009],[.805,a*.012,.066,.002,.002]],{sx:a*.196,n:7})}let o=new ye;return o.setAttribute("position",new ne(n,3)),o.setIndex(i),o.computeVertexNormals(),o.setAttribute("pj",new ne(t,1)),o.setAttribute("pk",new ne(e,1)),o}function sd(){let n=new Ke({side:Oe});return n.onBeforeCompile=t=>{ni(t),Ds(t),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
`+id).replace("#include <beginnormal_vertex>","vec3 objectNormal=normal;vec3 bp_=position;bend(bp_,objectNormal);").replace("#include <begin_vertex>","vec3 transformed=bp_;vPC=pk<.5?cs:pk<1.5?ct:pk<2.5?ch:pk<3.5?cs*cs*.16:pk<4.5?vec3(.06,.055,.05):vec3(.62,.61,.58);"),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vPC;`).replace("#include <color_fragment>","diffuseColor.rgb=vPC;").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*headl(vGW);`)},n.customProgramCacheKey=()=>"ks-person",n}function L0({scene:n,world:t,segsAt:e,hs:i,small:s,actor:r}){let o=s?12:34,a=Nb(),l=sd(),c=new un(a,l,o),h=y=>new re(y),f=(y,S)=>{let L=new An(new Float32Array(o*S),S);return a.setAttribute(y,L),L},u=f("pa",4),p=f("cs",3),d=f("ct",3),_=f("ch",3),g=["#d9a884","#c68f68","#e3b896","#a8714c","#8a5a3c"].map(h),m=["#e8e6e0","#3b5f8a","#8c2f2f","#2f3236","#c9b27c","#4f7a5a","#b8c4cf","#d47f4a","#6a4f7d"].map(h),E=["#2c3a52","#3a3a3c","#8a7a5e","#1f2226","#5d6f86"].map(h);c.frustumCulled=!1,c.visible=!1,c.castShadow=!1,c.receiveShadow=!0,n.add(c);for(let y=0;y<o;y++){let S=(L,V)=>L[i(y*3.1+V)*L.length|0];S(g,1).toArray(p.array,y*3),S(m,5).toArray(d.array,y*3),S(E,9).toArray(_.array,y*3)}let R=new Mi(.34,14);R.rotateX(-Math.PI/2);let v=new un(R,new on({color:0,transparent:!0,opacity:.32,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-16}),o);v.frustumCulled=!1,v.visible=!1,n.add(v);let T=Array.from({length:o},(y,S)=>({on:!1,i:S,k:.95+i(S*7.3)*.14,sp:1.05+i(S*1.9)*.5,ph:i(S)*6})),M=new pe,x=new ze,b=new tt(0,1,0),O=new tt,C=new tt,F=!1,W=y=>{let S=y.s,L=(S.bx-S.ax)/S.len,V=(S.bz-S.az)/S.len,G=(S.w.w/2+1)*y.side;return[S.ax+L*y.d-V*G,S.az+V*y.d+L*G,Math.atan2(L*y.dir,V*y.dir)]};function w(y,S){let L=r();for(let V=0;V<10;V++){let G=Math.random()*6.283,B=(S?12:75)+Math.random()*65,D=e(L.x+Math.sin(G)*B,L.z+Math.cos(G)*B).filter(H=>H.w.walk&&H.w.drive&&H.w.w<12&&H.len>5);if(!D.length)continue;y.s=D[Math.random()*D.length|0],y.side=Math.random()<.5?-1:1,y.dir=Math.random()<.5?-1:1,y.d=Math.random()*y.s.len;let[A,Q,U]=W(y);if(!t.push(A,Q,.3)){Object.assign(y,{on:!0,x:A,z:Q,h:U,ox:0,oz:0,go:1,scare:0});return}}y.on=!1}function P(y,S){let L=Math.sin(S.h),V=Math.cos(S.h),G=Math.hypot(S.u,S.v),B=L*S.u+V*S.v,D=V*S.u-L*S.v;for(let A of T){let Q=A.i;if(A.on&&Math.hypot(A.x-S.x,A.z-S.z)>150&&(A.on=!1),!A.on&&Math.random()<.1&&w(A),!A.on){M.makeScale(0,0,0),c.setMatrixAt(Q,M),v.setMatrixAt(Q,M);continue}if(A.d+=A.sp*A.go*A.dir*y,A.d<0||A.d>A.s.len){let pt=A.d>0,Nt=pt?A.s.b:A.s.a,St=pt?A.s.bx:A.s.ax,Ht=pt?A.s.bz:A.s.az,J=e(St,Ht).filter(Wt=>Wt!==A.s&&Wt.w===A.s.w&&Wt.len>1&&(Wt.a===Nt||Wt.b===Nt));if(J.length){let Wt=J[0],Bt=Wt.b===Nt,Lt=(Bt?-1:1)===A.dir;A.s=Wt,Lt||(A.side=-A.side),A.dir=Bt?-1:1,A.d=Bt?Wt.len:0}else A.dir=-A.dir,A.d=Math.max(0,Math.min(A.s.len,A.d))}let[U,H,N]=W(A),K=1-Math.exp(-y*4),k=A.x-S.x,Y=A.z-S.z,rt=k*L+Y*V,X=k*V-Y*L,nt=rt*Math.sign(S.u||1);if(!S.foot&&G>1.5&&nt>-2.5&&nt<3+G*1.1&&Math.abs(X)<2.1){let pt=Math.sign(X)||1;A.ox+=V*pt*y*(5+G*.35),A.oz-=L*pt*y*(5+G*.35),A.scare=1.3}let it=S.foot?Math.hypot(rt,X):Math.hypot(Math.max(0,Math.abs(rt)-2),Math.max(0,Math.abs(X)-.8));if(it<.55){let pt=Math.sign(X)||1;A.ox+=V*pt*(.55-it),A.oz-=L*pt*(.55-it)}if(A.scare=Math.max(0,A.scare-y),!A.scare){let pt=Math.exp(-y*.8);A.ox*=pt,A.oz*=pt}let et=A.x,mt=A.z;A.x+=(U+A.ox-A.x)*(A.scare?1-Math.exp(-y*12):K),A.z+=(H+A.oz-A.z)*(A.scare?1-Math.exp(-y*12):K);let ft=t.push(A.x,A.z,.25);ft&&ft.kind!=="mover"&&(A.x+=ft.nx*ft.d,A.z+=ft.nz*ft.d);let Mt=Math.hypot(A.x-et,A.z-mt)/Math.max(y,.001);A.h+=Db((Mt>.4?Math.atan2(A.x-et,A.z-mt):N)-A.h)*(1-Math.exp(-y*7)),A.ph+=Math.min(Mt,6)*y*4.3/A.k;let at=Math.min(1.5,Mt/1.25),xt=t.height(A.x,A.z)-.06;u.setXYZW(Q,A.ph,at,Q*1.7,0),x.setFromAxisAngle(b,A.h),c.setMatrixAt(Q,M.compose(O.set(A.x,xt,A.z),x,C.setScalar(A.k))),v.setMatrixAt(Q,M.compose(O.set(A.x,xt+.03,A.z),x,C.setScalar(1)))}u.needsUpdate=c.instanceMatrix.needsUpdate=v.instanceMatrix.needsUpdate=!0}return{A:T,step(y,S){F&&P(y,S)},set(y){if(F=y,c.visible=v.visible=y,y)for(let S of T)S.on=!1,w(S,!0)}}}var Db,id,rd=pn(()=>{Rn();pi();Db=n=>Math.atan2(Math.sin(n),Math.cos(n));id=`uniform float uTime;attribute float pj,pk;attribute vec4 pa;attribute vec3 cs,ct,ch;varying vec3 vPC;
mat2 rt(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
void bend(inout vec3 p,inout vec3 n){float ph=pa.x,k=pa.y,sd=(pj>2.5&&pj<4.5)||pj>6.5?-1.:1.,sw=sin(ph)*sd,arm=step(4.5,pj),low=mod(pj,2.)<.5&&pj>.5?1.:0.;
if(pj>.5&&arm<.5){float hip=sw*.52*k,kn=(max(0.,cos(ph)*sd)*.95+.10)*k;if(low>.5){p.yz-=vec2(.49,.005);p.yz=rt(-kn)*p.yz;n.yz=rt(-kn)*n.yz;p.yz+=vec2(.49,.005);}p.y-=.93;p.yz=rt(hip)*p.yz;n.yz=rt(hip)*n.yz;p.y+=.93;}
if(arm>.5){float sh=-sw*.50*k+.03*sin(uTime*1.3+pa.z),el=(.25+.25*max(0.,-sw))*k+.12;if(low>.5){p.y-=1.16;p.yz=rt(el)*p.yz;n.yz=rt(el)*n.yz;p.y+=1.16;}p.y-=1.43;p.yz=rt(sh)*p.yz;n.yz=rt(sh)*n.yz;p.y+=1.43;}
if(pj<.5){float t=sin(ph)*.07*k*smoothstep(.9,1.4,p.y);p.xz=rt(t)*p.xz;n.xz=rt(t)*n.xz;}p.y+=(abs(cos(ph))*.045-.03)*k;}`});function O0(n){let t=I0(),e=(_,g)=>{let m=new An(new Float32Array(g),g.length);return t.setAttribute(_,m),m},i=e("pa",[0,0,0,0]),s=_=>new re(_).toArray();e("cs",s("#c8956d")),e("ct",s("#3c6e71")),e("ch",s("#2b3648"));let r=new un(t,sd(),1),o=new pe;r.setMatrixAt(0,o),r.frustumCulled=!1,r.receiveShadow=!0,r.userData.mirror=!0;let a=F0();a.onBeforeCompile=_=>{_.uniforms.uTime={value:0},_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
`+id).replace("#include <begin_vertex>","vec3 transformed=position,no_=vec3(0.,1.,0.);bend(transformed,no_);")},a.customProgramCacheKey=()=>"ks-walkshade";let l=new un(t,a,1);l.setMatrixAt(0,o),l.frustumCulled=!1,l.matrixAutoUpdate=!1,l.renderOrder=1;let c=new Mi(.36,16);c.rotateX(-Math.PI/2);let h=new ae(c,new on({color:0,transparent:!0,opacity:.3,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-16})),f=new hn,u=new hn;u.add(r),f.add(u,l,h),f.visible=!1,n.add(f);let p=new tt,d=new ze;return{obj:f,sunOn(_){a.opacity=_,l.visible=_>.03},pose(_,g,m,E){let R=_.prev,v=(M,x)=>M+(x-M)*g;f.position.set(v(R.x,_.x),v(R.y,_.y)-.055,v(R.z,_.z)),f.rotation.set(0,R.h+ad(_.h-R.h)*g,0),i.setXYZW(0,v(R.ph,_.ph),v(R.amp,_.amp),0,0),i.needsUpdate=!0,u.rotation.x=Ub((_.sp-1.6)*.03,0,.15);let T=m-f.position.y-.055;h.position.y=.03+Math.min(0,T),z0(l,p,d.copy(f.quaternion),E),l.matrix.elements[13]=.025+Math.min(0,T),f.updateMatrixWorld()}}}function B0(n,t,{scale:e,color:i,kind:s}){od??=Nr(),N0??=Co(!0),U0??=nr();let r=od.clone(),o=new An(new Float32Array(3),3);r.setAttribute("ib",o);let a=new un(r,N0,1),l=new pe;a.setMatrixAt(0,l),a.setColorAt(0,i),a.frustumCulled=!1,a.receiveShadow=!0,a.userData.mirror=!0,a.scale.copy(e);let c=F0(),h=new ae(od,c);h.matrixAutoUpdate=!1,h.frustumCulled=!1,h.renderOrder=1;let f=new ae(new Dn(2.7,5.1),new on({map:U0,transparent:!0,depthWrite:!1,opacity:.9,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-16}));f.rotation.x=-Math.PI/2,f.position.y=.03,f.renderOrder=2;let u=new hn;u.userData.hood=[1.08*e.y+.1,1*e.z],u.add(a,h,f),n.add(u);let p=new tt,d=new ze,_=new pe().makeScale(e.x,e.y,e.z),g=new Io(t,D0[s]);return{v:g,obj:u,name:D0[s].name,sunOn(m){c.opacity=m,h.visible=m>.03},sun(m){z0(h,p,d.copy(u.quaternion),m),h.matrix.multiply(_)},pose(m,E,R,v,T,M){a.rotation.set(T,0,v),a.position.y=M*.5,o.setXYZ(0,g.braking?1:0,(o.getY(0)+E*m/.335)%6.2832,R),o.needsUpdate=!0},free(){n.remove(u),r.dispose(),a.dispose()}}}var ad,Ub,Fb,D0,F0,z0,Fh,od,N0,U0,k0=pn(()=>{Rn();nd();td();rd();pi();ad=n=>Math.atan2(Math.sin(n),Math.cos(n)),Ub=(n,t,e)=>Math.max(t,Math.min(e,n)),Fb=Oe,D0=[{name:"רכב קטן",grip:1.16,power:52,push:4.3,tone:1.12},{name:"רכב משפחתי",grip:1.14,power:68,push:4.9,tone:.95},{name:"רכב פנאי",grip:1.06,power:74,push:4.6,tone:.8}].map(n=>({...ed,inertia:1.9,brake:10.5,corner:11,drag:.0017,tops:[10,17,25,33,41,48],nos:!1,...n})),F0=n=>new on({color:0,transparent:!0,opacity:.5,depthWrite:!1,side:Fb,polygonOffset:!0,polygonOffsetFactor:-7,polygonOffsetUnits:-14,stencilWrite:!0,stencilFunc:Ba,stencilRef:0,stencilZPass:Oa,...n}),z0=(n,t,e,i)=>{t.copy(i).applyQuaternion(e.invert());let s=Math.max(.2,t.y);n.matrix.set(1,-t.x/s,0,0,0,0,0,.025,0,-t.z/s,1,0,0,0,0,1)},Fh=class{constructor(t){this.w=t,this.foot=!0,this.place(0,0,0),this.onStep=null}place(t,e,i){Object.assign(this,{x:t,z:e,h:i,y:this.w.height(t,e),u:0,v:0,r:0,vx:0,vz:0,vy:0,up:!1,ph:0,amp:0,sp:0,was:!1,beta:0,ax:0,ay:0,nx:0,ny:1,nz:0,air:0,off:!1,heave:0,pitch:0,roll:0,steer:0,rpm:0,gear:0,drift:0,skid:0,hand:!1,rev:!1,braking:!1,boosting:!1}),this.prev={x:t,z:e,h:i,y:this.y,ph:0,amp:0}}step(t,e){for(let _ in this.prev)this.prev[_]=this[_];let i=Math.min(1,Math.hypot(e.mx,e.my)),s=e.boost||e.analog&&i>.92,r=(e.analog?i*3.4:3.1)*(s?2:1),o=e.yaw+Math.atan2(e.mx,e.my),a=i>.08?Math.sin(o)*r:0,l=i>.08?Math.cos(o)*r:0,c=1-Math.exp(-t*(this.up?2:i>.08?9:13));this.vx+=(a-this.vx)*c,this.vz+=(l-this.vz)*c,i>.08&&(this.h=ad(this.h+ad(o-this.h)*(1-Math.exp(-t*11)))),e.hand&&!this.was&&!this.up&&(this.vy=4.3,this.up=!0),this.was=e.hand;let h=this.x,f=this.z;this.x+=this.vx*t,this.z+=this.vz*t;for(let _=0;_<3;_++){let g=this.w.push(this.x,this.z,.27,this);if(!g)break;this.x+=g.nx*(g.d+.001),this.z+=g.nz*(g.d+.001);let m=this.vx*g.nx+this.vz*g.nz;m<0&&(this.vx-=g.nx*m,this.vz-=g.nz*m)}let u=this.w.height(this.x,this.z);this.up?(this.vy-=12.5*t,this.y+=this.vy*t,this.y<=u&&this.vy<0&&(this.y=u,this.up=!1,this.vy=0,this.onStep?.(1.6))):this.y+=(u-this.y)*(1-Math.exp(-t*20)),Math.abs(this.y-u)>4&&(this.y=u,this.up=!1);let p=Math.min(8,Math.hypot(this.x-h,this.z-f)/t);this.sp+=(p-this.sp)*(1-Math.exp(-t*12)),this.u=this.sp;let d=this.ph;this.ph+=this.up?0:this.sp*t*4.3/(1+Math.max(0,this.sp-1.4)*.31),this.amp+=((this.up?1.1:Math.min(1.65,this.sp/1.5))-this.amp)*(1-Math.exp(-t*10)),this.sp>.5&&Math.floor(d/Math.PI+.5)!==Math.floor(this.ph/Math.PI+.5)&&this.onStep?.(Math.min(1.2,.35+this.sp*.13)),Number.isFinite(this.x+this.z+this.y+this.h)||this.place(this.prev.x||0,this.prev.z||0,0)}};od=null,N0=null,U0=null});function H0(){let n=null,t=!0,e={};try{t=localStorage.getItem("ks-sound")!=="0"}catch{}function i(){n=new(window.AudioContext||window.webkitAudioContext);let r=n.createGain(),o=n.createDynamicsCompressor();r.gain.value=0,r.connect(o).connect(n.destination);let a=n.createBuffer(1,n.sampleRate*2,n.sampleRate),l=a.getChannelData(0);for(let E=0;E<l.length;E++)l[E]=Math.random()*2-1;let c=(E,R,v)=>{let T=n.createBufferSource(),M=n.createBiquadFilter(),x=n.createGain();return T.buffer=a,T.loop=!0,M.type=E,M.frequency.value=R,M.Q.value=v,x.gain.value=0,T.connect(M).connect(x).connect(r),T.start(0,Math.random()),{b:M,g:x,s:T}},h=n.createGain(),f=n.createBiquadFilter(),u=n.createWaveShaper(),p=n.createGain();f.type="lowpass",f.Q.value=1.2;let d=new Float32Array(257);for(let E=0;E<257;E++)d[E]=Math.tanh((E/128-1)*2.4);u.curve=d,h.connect(u).connect(f).connect(p).connect(r),p.gain.value=0;let _=[["sawtooth",1,.34],["sawtooth",1.006,.26],["square",.5,.22],["triangle",2,.18],["sawtooth",1.5,.1]].map(([E,R,v])=>{let T=n.createOscillator(),M=n.createGain();return T.type=E,M.gain.value=v,T.connect(M).connect(h),T.start(),[T,R]}),g=n.createOscillator(),m=n.createGain();g.frequency.value=20,m.gain.value=.12,g.connect(m).connect(h.gain),g.start(),e={out:r,osc:_,lp:f,eg:p,am:g,air:c("highpass",3200,.4),skid:c("bandpass",1050,2.6),skid2:c("bandpass",2100,4),wind:c("lowpass",520,.3),dirt:c("lowpass",260,.7),rain:c("bandpass",2600,.25),rain2:c("lowpass",700,.3),spray:c("highpass",1900,.3),nb:a}}let s=(r,o,a=.05)=>r.setTargetAtTime(o,n.currentTime,a);return{get on(){return t},start(){if(!n)try{i()}catch{return}n.resume?.(),s(e.out.gain,t?.55:0,.2)},stop(){n&&s(e.out.gain,0,.1)},toggle(){t=!t;try{localStorage.setItem("ks-sound",t?"1":"0")}catch{}return this.start(),t},update(r){if(!n||!t)return;let o=(26+r.rpm*148)*(r.s?.tone||1),a=r.gas,l=Math.hypot(r.u,r.v);for(let[h,f]of e.osc)s(h.frequency,o*f,.025);s(e.am.frequency,o*.5,.03),s(e.lp.frequency,260+r.rpm*1500+a*1500,.05),s(e.eg.gain,.1+r.rpm*.1+a*.13-(r.shift>0?.08:0),.04),s(e.air.g.gain,r.boosting?.11:0,.08);let c=r.off?0:r.skid;s(e.skid.g.gain,c*c*.34,.05),s(e.skid2.g.gain,c*c*.1,.05),s(e.skid.b.frequency,850+Math.min(500,l*14),.08),s(e.wind.g.gain,Math.min(.34,l*l*22e-5)+Math.min(.06,l*.004),.15),s(e.dirt.g.gain,r.off&&!r.air?Math.min(.7,l*.05):Math.min(.1,l*.004),.06)},quiet(){if(!(!n||!t))for(let r of[e.eg,e.air.g,e.skid.g,e.skid2.g,e.wind.g,e.dirt.g])s(r.gain,0,.12)},step(r,o){if(!n||!t)return;let a=n.currentTime,l=n.createBufferSource(),c=n.createBiquadFilter(),h=n.createGain();l.buffer=e.nb,c.type=o?"lowpass":"bandpass",c.frequency.value=(o?420:900)*(.85+Math.random()*.3),c.Q.value=.8,h.gain.setValueAtTime(1e-4,a),h.gain.linearRampToValueAtTime(r*(o?.3:.22),a+.008),h.gain.exponentialRampToValueAtTime(.001,a+.1),l.connect(c).connect(h).connect(e.out),l.start(a,Math.random(),.13)},door(){if(!n||!t)return;let r=n.currentTime;for(let[o,a,l]of[[0,1900,.1],[.05,240,.55]]){let c=n.createBufferSource(),h=n.createBiquadFilter(),f=n.createGain();c.buffer=e.nb,h.type="lowpass",h.frequency.value=a,f.gain.setValueAtTime(l,r+o),f.gain.exponentialRampToValueAtTime(.001,r+o+.14),c.connect(h).connect(f).connect(e.out),c.start(r+o,Math.random(),.2)}},weather(r,o,a){!n||!t||(s(e.rain.g.gain,r*.1,.4),s(e.rain2.g.gain,r*.13,.4),s(e.spray.g.gain,o*Math.min(.13,a*.0055),.12))},thunder(r){if(!n||!t)return;let o=n.currentTime,a=n.createBufferSource(),l=n.createBiquadFilter(),c=n.createGain(),h=.35+r*.6;a.buffer=e.nb,a.loop=!0,l.type="lowpass",l.frequency.setValueAtTime(180+r*700,o),l.frequency.exponentialRampToValueAtTime(70,o+3.4),c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(h,o+.05);for(let f=1;f<7;f++)c.gain.linearRampToValueAtTime(h*(1-f/7)*(.45+Math.random()*.7),o+f*.5);c.gain.linearRampToValueAtTime(0,o+4),a.connect(l).connect(c).connect(e.out),a.start(o,Math.random()),a.stop(o+4.1)},hit(r){if(!n||!t)return;let o=n.currentTime,a=n.createGain(),l=n.createBufferSource(),c=n.createBiquadFilter(),h=n.createOscillator(),f=n.createGain(),u=Math.min(.9,.12+r*.07);l.buffer=e.nb,c.type="lowpass",c.frequency.value=500+r*220,a.gain.setValueAtTime(u,o),a.gain.exponentialRampToValueAtTime(.001,o+.28),l.connect(c).connect(a).connect(e.out),l.start(o,Math.random(),.3),h.frequency.setValueAtTime(110,o),h.frequency.exponentialRampToValueAtTime(38,o+.2),f.gain.setValueAtTime(u,o),f.gain.exponentialRampToValueAtTime(.001,o+.25),h.connect(f).connect(e.out),h.start(o),h.stop(o+.3)},horn(){if(!n||!t)return;let r=n.currentTime;for(let o of[415,520]){let a=n.createOscillator(),l=n.createGain();a.type="square",a.frequency.value=o,l.gain.setValueAtTime(0,r),l.gain.linearRampToValueAtTime(.07,r+.02),l.gain.setValueAtTime(.07,r+.35),l.gain.linearRampToValueAtTime(0,r+.42),a.connect(l).connect(e.out),a.start(r),a.stop(r+.45)}}}}var G0=pn(()=>{});function zb(n,t,e){let i={steer:0,gas:0,brake:0,hand:!1,boost:!1,analog:!1,assist:e?1:.6,lx:0,ly:0,mx:0,my:0,yaw:0};return()=>{let s=(...a)=>a.some(l=>n[l]),r=[...navigator.getGamepads?.()||[]].find(a=>a?.connected&&a.mapping==="standard"),o=a=>Math.abs(a||0)<.14?0:(a-Math.sign(a)*.14)/.86;if(i.steer=(s("ArrowLeft","KeyA")?1:0)-(s("ArrowRight","KeyD")?1:0),i.gas=s("ArrowUp","KeyW")?1:0,i.brake=s("ArrowDown","KeyS")?1:0,i.hand=s("Space")||t.hand,i.boost=s("ShiftLeft","ShiftRight")||t.boost,i.analog=!1,i.lx=i.ly=0,Math.abs(t.x)>.01&&(i.steer=-t.x,i.analog=!0),i.gas=Math.max(i.gas,t.gas,t.brake?0:t.y),i.brake=Math.max(i.brake,t.brake,t.gas?0:-t.y),r){let a=o(r.axes[0]),l=c=>r.buttons[c]?.value||0;a&&(i.steer=-Math.sign(a)*Math.pow(Math.abs(a),1.4),i.analog=!0),i.gas=Math.max(i.gas,l(7)),i.brake=Math.max(i.brake,l(6)),i.hand||=l(0)>.5,i.boost||=l(1)>.5,i.lx=o(r.axes[2]),i.ly=o(r.axes[3])}if(i.steer=rr(i.steer,-1,1),i.mx=t.wx?-t.wx:i.steer,i.my=t.wy||i.gas-i.brake,r){let a=o(r.axes[0]),l=o(r.axes[1]);(a||l)&&(i.mx=-a,i.my=-l,i.analog=!0)}return(t.wx||t.wy)&&(i.analog=!0),i}}function Ob(n,t){let e=t?300:800,i=new Float32Array(e*18),s=new Float32Array(e*24),r=new ye,o=new Ge(i,3),a=new Ge(s,4);r.setAttribute("position",o),r.setAttribute("color",a);let l=new ae(r,new on({color:16777215,vertexColors:!0,transparent:!0,depthWrite:!1,side:Oe,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-12}));l.frustumCulled=!1,l.renderOrder=1,n.add(l);let c=0,h={};function f(x,b,O,C,F,W,w){let P=h[x],y=.115;if(!w){h[x]=null;return}if(P&&Math.hypot(b-P.x,C-P.z)<.22)return;let S={x:b,y:O,z:C,a:[b+F*y,O,C+W*y],b:[b-F*y,O,C-W*y],k:w};if(P&&Math.hypot(b-P.x,C-P.z)<3){let L=[P.a,P.b,S.a,S.a,P.b,S.b],V=[P.k,P.k,w,w,P.k,w];L.forEach((G,B)=>{i.set(G,c*18+B*3),s.set([.012,.012,.013,V[B]],c*24+B*4)}),c=(c+1)%e,o.needsUpdate=a.needsUpdate=!0}h[x]=S}let u=t?70:170,p=new Float32Array(u*3),d=new Float32Array(u*4),_=new Float32Array(u*3),g=new ye,m=[new Ge(p,3),new Ge(d,4),new Ge(_,3)];g.setAttribute("position",m[0]),g.setAttribute("q",m[1]),g.setAttribute("c",m[2]);let E=new Sn({transparent:!0,depthWrite:!1,uniforms:{h:{value:600},l:{value:1}},vertexShader:"attribute vec4 q;attribute vec3 c;varying vec4 k;varying vec3 o;uniform float h;void main(){k=q;o=c;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(420.,q.x*h*projectionMatrix[1][1]/max(.3,-p.z));if(q.y<=0.)gl_Position=vec4(9.);}",fragmentShader:"varying vec4 k;varying vec3 o;uniform float l;void main(){vec2 p=gl_PointCoord-.5;float d=length(p)*2.;if(d>1.)discard;float n=sin(p.x*9.+k.w*7.)*sin(p.y*8.+k.w*3.)*.3+.8;float a=k.z>.5?1.-d:pow(1.-d,1.4)*n;gl_FragColor=vec4(k.z>.5?o*6.:o*l*(1.15-.35*p.y),a*k.y);}"}),R=new Cs(g,E);R.frustumCulled=!1,R.renderOrder=6,n.add(R);let v=Array.from({length:u},()=>({t:0})),T=0;return{mark:f,puff:(x,b,O,C,F,W,w)=>{let P=v[T=(T+1)%u];Object.assign(P,{x,y:b,z:O,vx:C,vy:F,vz:W,t:w.life,life:w.life,r:w.r,grow:w.grow,a:w.a,hot:w.hot||0,g:w.g||0,c:w.c,s:Math.random()*9})},mesh:l,pts:R,clear(){for(let x in h)h[x]=null},step(x,b,O){E.uniforms.h.value=b,E.uniforms.l.value=O,v.forEach((C,F)=>{if(C.t<=0){d[F*4+1]=0;return}C.t-=x,C.vy-=C.g*x;let W=Math.exp(-x*(C.hot?.5:1.8));C.vx*=W,C.vz*=W,C.hot||(C.vy*=W),C.x+=C.vx*x,C.y+=C.vy*x,C.z+=C.vz*x,C.r+=C.grow*x;let w=Math.max(0,C.t/C.life);p.set([C.x,C.y,C.z],F*3),d.set([C.r,C.a*w*Math.min(1,(1-w)*8+.2),C.hot,C.s],F*4),_.set(C.c,F*3)});for(let C of m)C.needsUpdate=!0}}}function Bb(n,t,e,i){let s={yaw:0,ox:0,oy:0,idle:9,dist:6.6,mode:0,fov:55,trauma:0,y:0,pull:0,look:new tt,t:0},r=new tt,o=new tt,a=null,l=0,c=0;t.addEventListener("pointerdown",f=>{!i()||a!==null||(a=f.pointerId,l=f.clientX,c=f.clientY)}),addEventListener("pointermove",f=>{if(f.pointerId!==a)return;let u=f.pointerType==="touch"?.0085:.0055;s.ox=Ur(s.ox-(f.clientX-l)*u),s.oy=rr(s.oy+(f.clientY-c)*u*.7,-.28,.85),l=f.clientX,c=f.clientY,s.idle=0});for(let f of["pointerup","pointercancel"])addEventListener(f,u=>{u.pointerId===a&&(a=null)});let h=f=>{s.near=f};return{s,blend(f=.6){s.from={p:n.position.clone(),q:n.quaternion.clone(),t:f,T:f}},ease(f){let u=s.from;if(!u)return;if(u.t-=f,u.t<=0){s.from=null;return}let p=u.t/u.T,d=p*p*(3-2*p);n.position.lerp(u.p,d),n.quaternion.slerp(u.q,d)},walk(f,u,p,d,_){let g=innerHeight>innerWidth;s.t+=f,(d||_)&&(s.ox-=d*f*2.6,s.oy+=_*f*1.4,s.idle=0),s.yaw=Ur(s.yaw+s.ox),s.ox=0,s.oy=rr(s.oy,-.35,.9),s.idle+=f;let m=Ur(u.h-s.yaw);a===null&&s.idle>.8&&u.sp>.6&&Math.abs(m)<2.3&&(s.yaw=Ur(s.yaw+m*(1-Math.exp(-f*1.5)))),s.fov+=((g?62:52)+rr((u.sp-3.2)*2.4,0,8)-s.fov)*(1-Math.exp(-f*4)),Math.abs(n.fov-s.fov)>.02&&(n.fov=s.fov,n.updateProjectionMatrix()),s.trauma=Math.max(0,s.trauma-f*2),s.y+=(u.Y-s.y)*(1-Math.exp(-f*12)),Math.abs(s.y-u.Y)>2&&(s.y=u.Y);let E=s.yaw+(p?Math.PI:0),R=(g?4.3:3.5)*[1,1.7,.01][s.mode],v=.1+s.oy,T=Math.cos(v),M=-Math.sin(E),x=-Math.cos(E),b=Math.cos(E)*-.32,O=Math.sin(E)*.32,C=e.push(u.X+b*1.6,u.Z+O*1.6,.12)?0:1,F=u.X+b*C,W=u.Z+O*C,w=s.trauma*s.trauma*.1,P=Math.sin(s.t*31)*w,y=.5,S=(L,V)=>{if(e.hit(L,V))return!0;let G=s.oy<.42&&e.push(L,V,.12);return G&&(G.kind==="wall"||G.kind==="building")};for(;y<R&&!S(F+M*(y+.3),W+x*(y+.3));)y+=.2;y=Math.min(y,R),s.dist+=(y-s.dist)*(1-Math.exp(-f*(y<s.dist?20:4))),s.cut&&(s.dist=y,s.cut=!1),s.mode===2?(r.set(u.X-M*.16,s.y+1.62,u.Z-x*.16),o.set(r.x-M*T,r.y-Math.sin(v-.1),r.z-x*T)):(r.set(F+M*s.dist*T,s.y+1.5+Math.sin(v)*s.dist,W+x*s.dist*T),r.y=Math.max(r.y,e.ground(r.x,r.z)+.45),o.set(F-M*2,s.y+1.45-Math.sin(v)*2,W-x*2)),n.up.set(0,1,0),n.position.copy(r),n.position.y+=P,n.lookAt(o),s.near=s.mode===2?.15:.3},next(){return s.mode=(s.mode+1)%3,s.mode},cut(f){s.yaw=f.h,s.ox=s.oy=0,s.y=f.y,s.cut=!0},shake(f){s.trauma=Math.min(1,s.trauma+f)},update(f,u,p,d,_,g){let m=innerHeight>innerWidth,E=Math.hypot(u.u,u.v),R=u.u>-1;if(s.t+=f,(_||g)&&(s.ox=_*-2.6,s.oy=g*.5,s.idle=0),s.idle+=f,a===null&&s.idle>.9){let D=Math.exp(-f*(E>2?2.6:0));s.ox*=D,s.oy*=D}let v=u.h+(R?rr(u.beta,-.9,.9)*.62+u.r*.1:0);s.yaw+=Ur(v-s.yaw)*(1-Math.exp(-f*(3.4+Math.min(4,E*.16))));let T=rr(E/42,0,1);s.fov+=((m?64:54)+T*15+(u.boosting?8:0)-s.fov)*(1-Math.exp(-f*3)),Math.abs(n.fov-s.fov)>.02&&(n.fov=s.fov,n.updateProjectionMatrix()),s.pull+=(rr(u.ax*.045,-.5,.55)-s.pull)*(1-Math.exp(-f*3.5)),s.trauma=Math.max(0,s.trauma-f*1.9);let M=s.trauma*s.trauma,x=(E>24?(E-24)*45e-5:0)+(u.off?Math.min(.02,E*.0011):0)+(u.boosting?.004:0),b=D=>Math.sin(s.t*D)*.6+Math.sin(s.t*D*1.71+1)*.4,O=b(31)*M*.22+b(23)*x,C=b(37)*M*.2+b(29)*x;if(s.y+=(u.Y-s.y)*(1-Math.exp(-f*16)),Math.abs(s.y-u.Y)>2&&(s.y=u.Y),s.mode===2){if(r.set(0,...p.userData.hood||[1.12,1]),o.set(0,.95-s.oy*3,12),d||s.ox){let D=s.ox+(d?Math.PI:0);o.set(Math.sin(D)*12,1,Math.cos(D)*12)}p.updateMatrixWorld(),n.position.copy(p.localToWorld(r)),n.up.set(u.nx*.7,1,u.nz*.7).normalize(),n.lookAt(p.localToWorld(o)),s.near=.25;return}let F=s.mode===1,W=s.yaw+s.ox+(d?Math.PI:0),w=(m?7.6:5.9)*(F?1.55:1)+s.pull+T*.7,P=(F?.26:.185)+s.oy,y=Math.cos(P),S=-Math.sin(W),L=-Math.cos(W),V=1.5;for(;V<w&&!e.hit(u.X+S*(V+.5),u.Z+L*(V+.5));)V+=.35;V=Math.min(V,w),s.dist+=(V-s.dist)*(1-Math.exp(-f*(V<s.dist?18:3.5))),s.cut&&(s.dist=V,s.cut=!1),r.set(u.X+S*s.dist*y,s.y+.95+Math.sin(P)*s.dist,u.Z+L*s.dist*y),r.y=Math.max(r.y,e.ground(r.x,r.z)+.75);let G=Math.sin(W),B=Math.cos(W);n.position.set(r.x+B*O,r.y+C,r.z-G*O),n.up.set(0,1,0),o.set(u.X+G*3.2,s.y+(m?-.55:1.22)-s.oy*.6,u.Z+B*3.2),n.lookAt(o),n.rotateZ(rr(-u.ay*.0016,-.03,.03)+O*.12),s.near=.5}}}function V0({scene:n,camera:t,dom:e,world:i,car:s,me:r,keys:o,touch:a,small:l,L:c,note:h,sunDir:f,blocks:u,cars:p}){let d=null,_=H0(),g=zb(o,a,l),m=Ob(n,l),E={v:new Io(i),obj:s,name:"הרכב שלכם",sunOn:s.userData.sunOn,sun:s.userData.sun,pose:(j,dt,_t,ht,yt,Pt,$t,st)=>s.userData.pose(j,dt,_t,ht,yt,Pt,$t,st)},R=[E],v=new Fh(i),T=O0(n),M=Bb(t,e,i,()=>x),x=!1,b=0,O=E,C=E.v,F=null,W=0,w=.5,P=0,y=0,S=0,L=0,V=!1;try{S=+localStorage.getItem("ks-drift")||0}catch{}let G=new tt(0,1,0),B=new tt,D=new ze,A=new ze,Q=[.62,.62,.64],U=[.58,.62,.66],H=[.36,.29,.2],N=[1,.62,.22],K=new tt,k=(j,dt,_t,ht)=>{if(_.hit(j),M.shake(Math.min(.9,j*.075)),j>2.5&&navigator.vibrate?.(Math.min(90,j*9|0)),_t!==void 0&&dt!=="tree"&&j>2)for(let yt=0;yt<Math.min(16,j*2);yt++)m.puff(_t,C.y+.45,ht,(Math.random()-.5)*6,Math.random()*3.5,(Math.random()-.5)*6,{life:.25+Math.random()*.4,r:.035,grow:0,a:1,hot:1,g:9,c:N});y&&(y=Math.max(0,y*.4))};E.v.onHit=k,v.onStep=j=>_.step(j,i.height(v.x,v.z)<i.ground(v.x,v.z)+.2&&!i.road(v.x,v.z));let Y=[];i.movers.push(()=>{if(Y.length=0,x){for(let j of R)if(j.v!==C)for(let dt of[-1.25,0,1.25])Y.push([j.v.x+Math.sin(j.v.h)*dt,j.v.z+Math.cos(j.v.h)*dt,.88,null])}return Y});let rt={X:0,Z:0,Y:0};function X(j,dt){let _t=j.prev;rt.X=zh(_t.x,j.x,dt),rt.Z=zh(_t.z,j.z,dt),rt.Y=zh(_t.y,j.y,dt),rt.h=_t.h+Ur(j.h-_t.h)*dt;for(let ht of["heave","pitch","roll","steer"])rt[ht]=j.foot?0:zh(_t[ht],j[ht],dt);for(let ht of["u","v","r","nx","nz","ny","beta","ax","ay","off","boosting","air","rpm"])rt[ht]=j[ht];return rt}function nt(j){if(C.foot){let yt=i.near(C.x,C.z),Pt=yt.one?0:Math.min(2,yt.w*.2);E.v.place(yt.x-Math.cos(yt.a)*Pt,yt.z+Math.sin(yt.a)*Pt,yt.a),at(E),h("הרכב שלכם מחכה על הכביש הקרוב",2600);return}let dt=i.near(C.x,C.z),_t=j===void 0&&dt.a!==void 0&&Math.abs(Ur(dt.a-C.h))>Math.PI/2&&!dt.one?dt.a+Math.PI:dt.a,ht=dt.one?0:Math.min(2,dt.w*.2);C.place(dt.x+Math.cos(_t)*-ht,dt.z+Math.sin(_t)*ht,_t),M.cut(C),m.clear()}let it=["#0d2440","#7d070d","#16181a","#c9cdd0","#0f3b2a","#b8650a","#e8e4da"],et=0;try{et=(+localStorage.getItem("ks-paint")||0)%it.length}catch{}let mt=()=>{s.userData.paint.color.set(it[et]);try{localStorage.setItem("ks-paint",et)}catch{}};mt();let ft={KeyR:()=>nt(),KeyC:()=>{let j=M.next();h(["מצלמה מאחור","מצלמה רחוקה","מצלמה מהמכסה"][j],1400)},KeyH:()=>_.horn(),KeyP:()=>{et=(et+1)%it.length,mt()},KeyM:()=>Mt(),KeyE:()=>Wt(),KeyF:()=>Wt(),Enter:()=>Wt(),KeyT:()=>d?.(0),KeyN:()=>d?.(1)},Mt=()=>{let j=_.toggle();mi("#snd").setAttribute("aria-pressed",j)};addEventListener("keydown",j=>{!x||j.repeat||j.ctrlKey||j.metaKey||j.altKey||/INPUT|SELECT|TEXTAREA/.test(j.target.tagName)||ft[j.code]?.()}),addEventListener("pointerdown",()=>{x&&_.start()}),addEventListener("visibilitychange",()=>{document.hidden?_.stop():x&&_.start()}),mi("#snd").setAttribute("aria-pressed",_.on),mi("#snd").onclick=Mt,mi("#cam").onclick=ft.KeyC,mi("#paint").onclick=ft.KeyP,mi("#rst").onclick=ft.KeyR,mi("#wx").onclick=ft.KeyT,mi("#tod").onclick=ft.KeyN,mi("#horn").onclick=ft.KeyH;for(let j of document.querySelectorAll(".use"))j.onclick=dt=>{Wt(),dt.currentTarget.blur()};let at=j=>{let dt=j.v;Object.assign(dt,{u:0,v:0,r:0,gas:0,steer:0,in:0,skid:0,drift:0,braking:!1,boosting:!1,rev:!1});for(let _t in dt.prev)dt.prev[_t]=dt[_t];pt(j,dt,1,0)},xt=()=>{u.length=0;for(let j of R)j.v!==C&&u.push(j.v)};function pt(j,dt,_t,ht,yt=0){let Pt=X(dt,_t);return j.obj.position.set(Pt.X,Pt.Y-Pt.heave,Pt.Z),j.obj.quaternion.copy(D.setFromUnitVectors(G,B.set(Pt.nx,Pt.ny,Pt.nz).normalize())).multiply(A.setFromAxisAngle(G,Pt.h)),j.obj.updateMatrixWorld(),j.pose(ht,Pt.u,Pt.steer,Pt.roll,Pt.pitch,Pt.heave,dt.hand?0:1,yt),j.sun(f()),Pt}let Nt=()=>{let j=!!C.foot;document.body.classList.toggle("foot",j),document.body.classList.toggle("plain",!j&&O!==E),T.obj.visible=x&&j,mi("#hnd").textContent=j?"קפיצה":"דריפט",a.hand=a.boost=a.gas=a.brake=0,F=void 0};function St(){let j=O.v,dt=Math.sin(j.h),_t=Math.cos(j.h),ht=null;C=v;for(let[yt,Pt]of[[.25,1.42],[.25,-1.42],[-3,0],[3,0],[1.6,1.7],[-1.6,1.7],[0,2.4]]){let $t=j.x+dt*yt+_t*Pt,st=j.z+_t*yt-dt*Pt,Tt=i.push($t,st,.27,v),zt=Tt?Tt.d:0;if((!ht||zt<ht[2]-.02)&&(ht=[$t,st,zt]),!zt)break}at(O),v.place(ht[0],ht[1],j.h),M.blend(),M.s.yaw=j.h,M.s.ox=0,M.s.oy=.05,M.s.y=v.y,M.s.dist=3,_.door(),m.clear(),W=0,Nt(),xt(),I="",y=0,Ct.dr.classList.remove("on"),St.told||(St.told=1,h(l?"הג׳ויסטיק מזיז את הדמות. לחיצה עד הקצה היא ריצה":"WASD הליכה, Shift ריצה, רווח קפיצה. גרירה בעכבר מסובבת את המבט",5e3))}function Ht(j){C=j.v,O=j,at(j),j.v.boost??=.6,M.blend(),M.s.yaw=C.h,M.s.ox=M.s.oy=0,M.s.y=C.y,_.door(),m.clear(),Nt(),xt(),b=0,h(j===E?"חזרתם לרכב שלכם":j.name,1800);for(let dt=R.length-1;R.length>9&&dt>0;dt--){let _t=R[dt];_t!==j&&Math.hypot(_t.v.x-C.x,_t.v.z-C.z)>120&&(_t.free(),R.splice(dt,1))}}function J(){let j=1.25,dt=null;for(let ht of R){let yt=ht.v,Pt=v.x-yt.x,$t=v.z-yt.z,st=Math.sin(yt.h),Tt=Math.cos(yt.h),zt=Math.hypot(Math.max(0,Math.abs(Pt*st+$t*Tt)-2.2),Math.max(0,Math.abs(Pt*Tt-$t*st)-.9));zt<j&&(j=zt,dt={r:ht})}let _t=i.parkedAt(v.x,v.z,j);return _t?{P:_t.P}:dt}function Wt(){if(!x)return;if(!C.foot){Math.abs(C.u)<1.2?St():(W=W?0:1,W&&h("עוצרים ויוצאים",1200));return}let j=J();if(!j){h("התקרבו לרכב כדי להיכנס",1600);return}if(j.r)return Ht(j.r);let dt=j.P,_t=p(dt);if(!_t)return;i.unpark(dt);let ht=B0(n,i,_t);ht.v.onHit=k,ht.v.place(dt[0],dt[1],dt[2]),ht.sunOn(w),R.push(ht),Ht(ht)}let Bt=document.querySelectorAll(".use"),Lt="",At=0;function se(j){if(j-At<.12)return;At=j;let dt="";if(C.foot?(F=J(),F&&(dt=F.r===E?"כניסה לרכב שלכם":"כניסה לרכב")):Math.abs(C.u)<2.2&&(dt="יציאה מהרכב"),dt!==Lt){Lt=dt;for(let _t of Bt)_t.hidden=!dt,_t.lastElementChild.textContent=dt}}let Ct={rpm:mi("#rpm"),gear:mi("#gear"),nos:mi("#nos"),dr:mi("#drift")},te=0,q="",I="";function lt(j,dt){Ct.rpm.style.strokeDashoffset=100-j.rpm*100,Ct.nos.style.strokeDashoffset=100-j.boost*100,Ct.nos.classList.toggle("on",j.boosting);let _t=j.rev?"R":Math.abs(j.u)<.3?"N":String(j.gear+1);if(_t!==q&&(Ct.gear.textContent=q=_t),j.drift>.25)y+=Math.abs(j.beta)*Math.hypot(j.u,j.v)*dt*42,L=1.1;else if(y&&j.drift===0&&(L-=dt,L<=0)){if(y>S&&y>300){S=y;try{localStorage.setItem("ks-drift",Math.round(S))}catch{}I="",Ct.dr.textContent=`שיא חדש! ${Math.round(y).toLocaleString("he")}`,setTimeout(()=>{y||Ct.dr.classList.remove("on")},1600)}else Ct.dr.classList.remove("on");y=0}if(y>60){let ht=`דריפט ${(Math.round(y/10)*10).toLocaleString("he")}`;ht!==I&&(Ct.dr.textContent=I=ht,Ct.dr.classList.add("on"))}}function It(j,dt){let _t=Math.sin(j.h),ht=Math.cos(j.h),yt=Math.hypot(j.u,j.v),Pt=[_t*j.u+ht*j.v,ht*j.u-_t*j.v];for(let $t of[-1,1]){let st=j.x-_t*1.33+ht*.78*$t,Tt=j.z-ht*1.33-_t*.78*$t,zt=i.height(st,Tt),Vt=j.air?0:j.skid;if(m.mark("r"+$t,st,zt+.035,Tt,ht,-_t,Vt>.12&&!j.off?Math.min(.62,Vt*.7):j.off&&yt>4?.16:0),j.braking&&Vt>.3){let Xt=st+_t*2.66,jt=Tt+ht*2.66;m.mark("f"+$t,Xt,i.height(Xt,jt)+.035,jt,ht,-_t,j.off?0:Vt*.4)}else m.mark("f"+$t,0,0,0,0,0,0);if(!j.off&&Vt>.3&&Math.random()<dt*46*Vt&&m.puff(st,zt+.12,Tt,Pt[0]*.25+(Math.random()-.5),.5+Math.random()*.7,Pt[1]*.25+(Math.random()-.5),{life:.9+Math.random()*.8,r:.35,grow:1.5,a:.3*Vt,c:Q}),j.off&&!j.air&&yt>5&&Math.random()<dt*Math.min(44,yt*2.2)&&m.puff(st,zt+.1,Tt,Pt[0]*.2+(Math.random()-.5)*1.5,.6+Math.random(),Pt[1]*.2+(Math.random()-.5)*1.5,{life:.9+Math.random()*.9,r:.35,grow:1.7,a:.3,c:H}),i.wet>.25&&!j.off&&!j.air&&yt>7&&Math.random()<dt*Math.min(50,yt*2.4)*i.wet&&m.puff(st-_t*.3,zt+.18,Tt-ht*.3,Pt[0]*.45+(Math.random()-.5)*1.6,.9+Math.random()*1.1,Pt[1]*.45+(Math.random()-.5)*1.6,{life:.45+Math.random()*.45,r:.25,grow:2.1,a:.34*Math.min(1,yt/16),c:U,g:1.5}),j.boosting)for(let Xt=0;Xt<2;Xt++)K.set(.32*$t,.34,-2.15-Math.random()*.25).applyMatrix4(O.obj.matrixWorld),m.puff(K.x,K.y,K.z,Pt[0]-_t*5,0,Pt[1]-ht*5,{life:.09,r:.19,grow:-.9,a:.8,hot:1,c:[.25,.5,1]})}}return{set weather(j){d=j},hitFx:k,world:i,garage:R,trails:m,cam:M,snd:_,get actor(){return C},get on(){return x},reset:nt,pose:rt,get ride(){return O},man:v,use:Wt,sunOn(j){w=j;for(let dt of R)dt.sunOn(j);T.sunOn(j)},start(j,dt,_t){x=!0,C.foot&&(O=E,C=E.v),C.place(j,dt,_t);for(let ht of R)ht.obj.visible=!0,pt(ht,ht.v,1,0);Nt(),xt(),M.cut(C),b=0,m.clear(),_.start(),document.body.classList.remove("calm"),clearTimeout(te),te=setTimeout(()=>document.body.classList.add("calm"),14e3)},stop(){x=!1,W=0;for(let j of R)j.obj.visible=!1;T.obj.visible=!1,document.body.classList.remove("foot","plain"),Lt="";for(let j of Bt)j.hidden=!0;_.stop(),t.up.set(0,1,0),a.hand=a.boost=0,Ct.dr.classList.remove("on"),y=0},update(j,dt){P+=j;let _t=g();if(V=!!o.KeyB,b=Math.min(.1,b+j),se(P),W&&(C.foot||(W+=j)>6?W=0:(_t.gas=0,_t.boost=_t.hand=!1,_t.brake=C.u>0?1:0,C.u<0&&(_t.gas=.6),Math.abs(C.u)<.9&&St())),C.foot){for(_t.yaw=M.s.yaw+M.s.ox;b>=sr;)v.step(sr,_t),b-=sr;let yt=b/sr,Pt=X(v,yt);Pt.sp=v.sp,T.pose(v,yt,i.height(Pt.X,Pt.Z),f()),r.position.copy(T.obj.position),r.quaternion.copy(T.obj.quaternion),r.updateMatrixWorld();for(let $t of R)$t.sun(f());return c.brake.value=0,m.step(j,e.height*.5,dt),M.walk(j,Pt,V,_t.lx,_t.ly),M.ease(j),T.obj.visible=M.s.mode!==2&&M.s.dist>.95,_.quiet(),_.weather(i.rain||0,0,0),v}for(;b>=sr;)C.step(sr,_t),b-=sr;let ht=pt(O,C,b/sr,j,_t.gas>.9&&C.u<6&&!C.rev?1:0);return r.position.copy(O.obj.position),r.quaternion.copy(O.obj.quaternion),r.updateMatrixWorld(),c.brake.value=C.braking?1:0,c.hp.value.set(ht.X,ht.Z,Math.sin(ht.h),Math.cos(ht.h)),c.hy.value=ht.Y,It(C,j),m.step(j,e.height*.5,dt),M.update(j,ht,O.obj,V,_t.lx,_t.ly),M.ease(j),_.update(C),_.weather(i.rain||0,C.off?0:i.wet||0,Math.hypot(ht.u,ht.v)),lt(C,j),C}}}var mi,rr,Ur,zh,sr,W0=pn(()=>{Rn();nd();k0();G0();mi=n=>document.querySelector(n),rr=(n,t,e)=>Math.max(t,Math.min(e,n)),Ur=n=>Math.atan2(Math.sin(n),Math.cos(n)),zh=(n,t,e)=>n+(t-n)*e,sr=1/120});function q0(n,t){let e=new Gt,i=new Er(-1,1,1,-1,0,1),s=new ye;s.setAttribute("position",new ne([-1,-1,0,3,-1,0,-1,3,0],3)),s.setAttribute("uv",new ne([0,0,2,0,0,2],2));let r=new ae(s),o=new ls;r.frustumCulled=!1,o.add(r);let a=(at,xt,pt={})=>new Sn({vertexShader:Hb,fragmentShader:`varying vec2 v;
`+at,uniforms:xt,depthTest:!1,depthWrite:!1,toneMapped:!1,...pt}),l=at=>({value:at}),c=l(new Fe),h=l(null),f=a(`${Lo}uniform vec2 px;uniform float fl;void main(){float d0=texture2D(tD,v).r;if(d0>.99999){gl_FragColor=vec4(1.);return;}vec3 P=vp(v);float z=-P.z;if(z>140.){gl_FragColor=vec4(1.);return;}
vec3 a=vp(v+vec2(px.x,0.))-P,b=P-vp(v-vec2(px.x,0.)),c=vp(v+vec2(0.,px.y))-P,d=P-vp(v-vec2(0.,px.y));vec3 N=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
float R=1.15,rp=min(R*fl/z,.16),an=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,s=0.;
for(int i=0;i<7;i++){float t=(float(i)+.6)/7.,g=an+float(i)*2.39996;vec3 q=vp(v+vec2(cos(g)*px.x/px.y,sin(g))*rp*t)-P;float l=dot(q,q);s+=max(0.,dot(q,N)-.012*z*.12-.02)/(l+.06)*step(l,R*R*1.6)*(1.-l/(R*R*1.6));}
gl_FragColor=vec4(mix(clamp(1.-s*.38,0.,1.),1.,smoothstep(70.,140.,z)));}`,{tD:h,iP:c,px:l(new Gt),fl:l(1)}),u=a(`${Lo}uniform sampler2D tA;uniform vec2 px;void main(){float z=lz(texture2D(tD,v).r),s=0.,w=0.;for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){vec2 u=v+(vec2(i,j)-.5)*px;float k=1./(1.+abs(lz(texture2D(tD,u).r)-z)*6./(1.-z*.04));s+=texture2D(tA,u).r*k;w+=k;}gl_FragColor=vec4(s/w);}`,{tD:h,iP:c,tA:l(null),px:l(new Gt)}),p=a("uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i%2,i/2)*2.-1.;vec3 q=min(texture2D(t,v+o*px).rgb,vec3(24.));float l=max(q.r,max(q.g,q.b));if(th>0.)q*=smoothstep(th,th*2.2,l)/(1.+l*.12);c+=q*.25;}gl_FragColor=vec4(c,1.);}",{t:l(null),px:l(new Gt),th:l(1)}),d=a("uniform sampler2D t;uniform vec2 px;uniform float k;void main(){vec3 c=texture2D(t,v).rgb*.25;for(int i=0;i<4;i++){vec2 o=vec2(i%2,i/2)*2.-1.;c+=texture2D(t,v+o*px).rgb*.125;}c+=(texture2D(t,v+vec2(px.x,0.)*1.5).rgb+texture2D(t,v-vec2(px.x,0.)*1.5).rgb)*.125;gl_FragColor=vec4(c*k,1.);}",{t:l(null),px:l(new Gt),k:l(1)},{blending:Ps,transparent:!0}),_=a("uniform sampler2D tD,t;uniform vec2 s;uniform vec3 c;uniform float k;void main(){vec2 d=(s-v)/18.;float n=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),a=0.,w=1.;vec2 u=v+d*n;for(int i=0;i<18;i++){vec2 q=clamp(u,.001,.999);a+=step(.99999,texture2D(tD,q).r)*w;w*=.945;u+=d;}float r=length((s-v)*vec2(1.7,1.));gl_FragColor=vec4(c*a/11.*k*exp(-r*1.9),1.);}",{tD:h,t:l(null),s:l(new Gt),c:Ot.sunC,k:l(0)}),g=a(`${Lo}uniform sampler2D t,tH;uniform vec2 px;uniform mat4 toPrev,toPrevCar,toCar;uniform float k;
vec3 tm(vec3 c){return c/(1.+max(c.r,max(c.g,c.b)));}vec3 it(vec3 c){return c/max(1e-3,1.-max(c.r,max(c.g,c.b)));}
void main(){vec2 o=vec2(0.);float n=1.;for(int i=0;i<4;i++){vec2 q=(vec2(i%2,i/2)*2.-1.)*px;float d=texture2D(tD,v+q).r;if(d<n){n=d;o=q;}}float d0=texture2D(tD,v).r;if(d0<=n)o=vec2(0.);vec3 P=vp(v+o),C=(toCar*vec4(P,1.)).xyz;bool car=abs(C.x)<1.2&&abs(C.z)<2.65&&C.y>.04&&C.y<1.6;vec4 q=(car?toPrevCar:toPrev)*vec4(P,1.);vec2 u=q.xy/q.w*.5+.5-o;
vec3 c=tm(texture2D(t,v).rgb),a=tm(texture2D(t,v+vec2(px.x,0.)).rgb),b=tm(texture2D(t,v-vec2(px.x,0.)).rgb),e=tm(texture2D(t,v+vec2(0.,px.y)).rgb),f=tm(texture2D(t,v-vec2(0.,px.y)).rgb);vec3 m=(a+b+c+e+f)*.2,s=sqrt(max(vec3(0.),(a*a+b*b+c*c+e*e+f*f)*.2-m*m));vec3 lo=max(min(c,min(min(a,b),min(e,f))),m-s*1.5),hi=min(max(c,max(max(a,b),max(e,f))),m+s*1.5);
float w=k;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)w=1.;vec3 h=clamp(tm(texture2D(tH,u).rgb),lo,hi);w=max(w,min(.35,length((u-v)/px)*.006));gl_FragColor=vec4(it(mix(h,c,w)),1.);}`,{tD:h,iP:c,t:l(null),tH:l(null),px:l(new Gt),toPrev:l(new pe),toPrevCar:l(new pe),toCar:l(new pe),k:l(.1)}),m=a(`${Lo}uniform sampler2D uNz;uniform sampler2DShadow uSh;uniform mat4 cW,sM;uniform vec3 sd,sc,am,cp;uniform vec4 uHP,lp[8];uniform float dn,y0,uNight,uHY,tm,shOn,hk;
${kb}
void main(){vec3 Q=vp(v);float D=min(length(Q),150.);vec3 rd=normalize((cW*vec4(Q,0.)).xyz),S=vec3(0.);float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),T=1.,t0=.5,mu=dot(rd,sd),ph=.30+1.9*pow(max(0.,mu*.5+.5),9.);
for(int i=0;i<STEPS;i++){float a=(float(i)+1.)/float(STEPS),t1=.5+D*a*sqrt(a),dt=t1-t0,t=t0+dt*j;t0=t1;vec3 p=cp+rd*t;float n=texture2D(uNz,p.xz/95.+vec2(tm*.011,p.y*.02)).r*.65+texture2D(uNz,p.xz/23.-vec2(tm*.03,-p.y*.05)).r*.35,d=dn*exp(-max(0.,p.y-y0)*.075)*(.35+1.3*n),vis=1.;
if(shOn>.5){vec4 s=sM*vec4(p,1.);vec3 q=s.xyz/s.w;if(q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.)vis=texture(uSh,vec3(q.xy,q.z-.0005));}
vec3 l=am+sc*vis*ph+headl(p)*hk;float e=exp(-d*dt);S+=l*T*(1.-e);T*=e;}
for(int i=0;i<8;i++){if(lp[i].w<.5)continue;vec3 q=lp[i].xyz-cp;float b=dot(q,rd),h=sqrt(max(.3,dot(q,q)-b*b+.5));S+=vec3(1.,.64,.30)*uNight*dn*1.5*(atan((D-b)/h)+atan(b/h))/h*exp(-dot(q,q)*.00022);}
gl_FragColor=vec4(S,T);}`.replaceAll("STEPS",t?"8":"13"),{tD:h,iP:c,uNz:Ot.nz,uSh:l(null),cW:l(new pe),sM:l(new pe),sd:Ot.sunD,sc:l(new re),am:l(new re),cp:l(new tt),uHP:Ot.hp,lp:l(Array.from({length:8},()=>new Fe)),dn:l(0),y0:l(0),uNight:Ot.night,uHY:Ot.hy,tm:Ot.time,shOn:l(0),hk:l(.3)}),E=a(`${Lo}uniform sampler2D tA;uniform vec2 px;void main(){float z=lz(texture2D(tD,v).r),w=0.;vec4 s=vec4(0.);for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){vec2 u=v+(vec2(i,j)-.5)*px;float k=1./(1.+abs(lz(texture2D(tD,u).r)-z)*4./(1.-z*.05));s+=texture2D(tA,u)*k;w+=k;}gl_FragColor=s/w;}`,{tD:h,iP:c,tA:l(null),px:l(new Gt)}),R=a(`vec2 vv;vec2 v0(){return v;}
#define v vv
${Lo}uniform sampler2D t,tA,tB,tR,tV,uNz;uniform vec2 vpx;uniform vec3 gS,gH,gG;uniform float lens,asp,con,uRt;uniform vec2 px;uniform float ex,uAO,uB,uM,ng,tm,sat,uV;uniform mat4 toPrev,toCar;uniform vec3 gr;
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
vec2 e=v-.5;c*=1.-dot(e,e)*uV;c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(.41666))-.055,step(.0031308,c));c+=(fract(sin(dot(gl_FragCoord.xy+tm,vec2(12.9898,78.233)))*43758.5)-.5)*.014;gl_FragColor=vec4(c,1.);}`,{tD:h,iP:c,t:l(null),tA:l(null),tB:l(null),tR:l(null),tV:l(null),uNz:Ot.nz,vpx:l(new Gt),gS:l(new tt),gH:l(new tt(1,1,1)),gG:l(new tt(1,1,1)),lens:l(0),asp:l(1),con:l(.22),uRt:Ot.time,px:l(new Gt),ex:l(1),uAO:l(1),uB:l(.1),uM:l(0),ng:Ot.night,tm:l(0),sat:l(1.08),uV:l(.55),toPrev:l(new pe),toCar:l(new pe),gr:l(new tt(.95,1,1.07))}),v={samples:0,type:Pr,format:Ir},T=null,M=null,x=null,b=[],O=null,C=null,F=null,W=null,w=null,P=0,y=1,S=0,L=0,V=new hs(new Uint8Array([255,255,255,255]),1,1),G=new hs(new Uint8Array([0,0,0,255]),1,1);V.needsUpdate=G.needsUpdate=!0;let B=(at,xt,pt={})=>new qn(Math.max(2,Math.round(at)),Math.max(2,Math.round(xt)),{type:Ei,depthBuffer:!1,generateMipmaps:!1,...pt});function D(){n.getDrawingBufferSize(e);let at=Math.round(e.x*y),xt=Math.round(e.y*y);if(at===S&&xt===L&&v.s===v.samples+"_"+v.type)return;v.s=v.samples+"_"+v.type,S=at,L=xt;for(let St of[T,M,x,C,F,O,W,w,...b])St?.dispose();T?.depthTexture?.dispose(),T=B(at,xt,{type:v.type,format:v.format,samples:v.samples,depthBuffer:!0,stencilBuffer:!0}),T.depthTexture=new Xi(at,xt,Ls),T.depthTexture.format=Fi,k=!1;let pt={type:v.type,format:v.format};W=B(at,xt,pt),w=B(at,xt,pt);let Nt={type:Qn};M=B(at/2,xt/2,Nt),x=B(at/2,xt/2,Nt),O=B(at/4,xt/4,pt),C=B(at/4,xt/4),F=B(at/4,xt/4),b=[2,4,8,16,32].map(St=>B(at/St,xt/St,pt))}let A=(at,xt)=>{r.material=at,n.setRenderTarget(xt),n.render(o,i)},Q=new pe,U=new pe,H=new pe,N=new pe,K=new tt,k=!1,Y=16,rt=0,X=0,nt=4,it=0,et=0,mt=0;function ft(at){at>120||(Y+=(at-Y)*.05,Y>27?(rt+=at,X=0):Y<18.5?(X+=at,rt=0):rt=X=0,rt>900&&(rt=0,it?(Y>it*.93&&(y=Math.min(1,y+.1),et++,rt=-15e3*et),it=0):y>.62?(it=Y,y=Math.max(.6,y-.1)):Y>34&&(mt=Math.min(2,mt+1)),nt+=4),X>nt*1e3&&y<1&&(X=0,y=Math.min(1,y+.1),nt*=2,Y=22))}function Mt(at,xt,pt){D();let Nt=n.autoClear,St=n.toneMapping,Ht=n.outputColorSpace;n.toneMapping=Bn,xt.updateMatrixWorld(),U.multiplyMatrices(xt.projectionMatrix,xt.matrixWorldInverse);let J=xt.projectionMatrix.elements,Wt=(I,lt)=>{let It=1,j=0;for(;I;)It/=lt,j+=It*(I%lt),I=I/lt|0;return j-.5};P=P%8+1;let Bt=Wt(P,2)*2/S,Lt=Wt(P,3)*2/L;J[8]+=Bt,J[9]+=Lt,xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),n.setRenderTarget(T),n.render(at,xt),J[8]-=Bt,J[9]-=Lt,xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert();let At={calls:n.info.render.calls,tris:n.info.render.triangles};h.value=T.depthTexture;{let I=xt.projectionMatrix.elements;c.value.set(1/I[0],1/I[5],I[10],-I[14])}n.shadowMap.needsUpdate=!1;let se=mt<1;se&&(f.uniforms.px.value.set(1/M.width,1/M.height),f.uniforms.fl.value=xt.projectionMatrix.elements[5]*.5,A(f,M),u.uniforms.tA.value=M.texture,u.uniforms.px.value.set(1/M.width,1/M.height),A(u,x));{let I=g.uniforms;I.t.value=T.texture,I.tH.value=W.texture,I.px.value.set(1/S,1/L),I.toPrev.value.multiplyMatrices(Q,xt.matrixWorld),I.toCar.value.copy(pt.car.matrixWorld).invert().multiply(xt.matrixWorld),I.toPrevCar.value.multiplyMatrices(Q,H).multiply(I.toCar.value),I.k.value=k?.1:1,A(g,w),[W,w]=[w,W]}let Ct=W;b.forEach((I,lt)=>{p.uniforms.t.value=Ct.texture,p.uniforms.px.value.set(.5/Ct.width*1,.5/Ct.height),p.uniforms.th.value=lt?0:pt.night?.55:1.5,A(p,I),Ct=I}),n.autoClear=!1;for(let I=b.length-1;I>0;I--)d.uniforms.t.value=b[I].texture,d.uniforms.px.value.set(1/b[I].width,1/b[I].height),d.uniforms.k.value=.9,A(d,b[I-1]);n.autoClear=Nt,K.copy(Ot.sunD.value).multiplyScalar(1e3).add(xt.position).project(xt);let te=0;if(K.z<1&&!pt.night){let I=Math.max(Math.abs(K.x),Math.abs(K.y));te=Math.max(0,1-Math.max(0,I-.8)/.9)*(pt.dusk?.55:.25)}te>.01&&se&&(_.uniforms.s.value.set(K.x*.5+.5,K.y*.5+.5),_.uniforms.k.value=te,A(_,O));{let I=m.uniforms,lt=pt.sun.shadow;I.cW.value.copy(xt.matrixWorld),I.cp.value.copy(xt.position),I.dn.value=pt.density,I.y0.value=pt.car.position.y,I.sc.value.copy(pt.scatter),I.am.value.copy(pt.ambient),I.hk.value=.16+.25*pt.mist,pt.lamps&&(I.lp.value=pt.lamps);let It=lt.map?.depthTexture;I.shOn.value=It&&pt.sunny?1:0,It&&(I.uSh.value=It,I.sM.value.copy(lt.matrix)),A(m,C),E.uniforms.tA.value=C.texture,E.uniforms.px.value.set(1/C.width,1/C.height),A(E,F)}let q=R.uniforms;if(q.tV.value=F.texture,q.vpx.value.set(1/F.width,1/F.height),q.asp.value=S/L,q.lens.value=pt.lens,q.gS.value.copy(pt.grade.S),q.gH.value.copy(pt.grade.H),q.gG.value.copy(pt.grade.G),q.con.value=pt.grade.con,q.t.value=W.texture,q.tA.value=se?x.texture:V,q.tB.value=b[0].texture,q.tR.value=te>.01&&se?O.texture:G,q.px.value.set(1/S,1/L),q.ex.value=pt.exposure,q.uB.value=pt.night?.22:pt.dusk?.12:.07,q.tm.value=performance.now()%977,q.sat.value=pt.grade.sat,q.uM.value=k&&mt<2?pt.blur:0,q.toPrev.value.multiplyMatrices(Q,xt.matrixWorld),q.toCar.value.copy(pt.car.matrixWorld).invert().multiply(xt.matrixWorld),Q.copy(U),H.copy(pt.car.matrixWorld),k=!0,A(R,null),pt.over?.visible){pt.res.set(e.x,e.y);let I=n.autoClear;n.autoClear=!1,n.setRenderTarget(null),n.render(pt.over,xt),n.autoClear=I}return n.toneMapping=St,n.outputColorSpace=Ht,At}return{opt:v,depth:h,iP:c,set lite(at){mt=at},render:Mt,pace:ft,cut(){k=!1},get scale(){return y},set scale(at){y=at},get avg(){return Y},get lite(){return mt}}}var kb,Hb,Lo,X0=pn(()=>{Rn();pi();kb=Oi.match(/vec3 headl[^\n]*/)[0],Hb="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",Lo="uniform sampler2D tD;uniform vec4 iP;float lz(float d){return iP.w/(d*2.-1.+iP.z);}vec3 vp(vec2 u){float z=lz(texture2D(tD,u).r);return vec3((u*2.-1.)*iP.xy*-z,z);}"});function Y0(n,t,e,i){let s=new Wn,r=new qn(4,4,{type:Pr,format:Ir,generateMipmaps:!0,minFilter:jn});Ot.ref.value=r.texture,s.layers.set(1);let o=new tt,a=new tt(0,1,0),l=new tt,c=new pe,h=new tt,f=new tt,u=new Vn,p=new Fe,d=new Fe,_=new Gt,g=0,m=.42;function E(v){v-g<2500||(g=v,t.traverse(T=>{if(T.isLight||T.userData.mirror)T.layers.enable(1);else if(T.isMesh||T.isPoints){let M=T.material.customProgramCacheKey?.()||"";/ks-(wall|bill|parked|person)/.test(M)&&!(T.isInstancedMesh&&/wall/.test(M))&&T.layers.enable(1)}}))}let R={rt:r,off(){Ot.refK.value=0},set k(v){m=v},render(v,T,M,x,b){E(M),n.getDrawingBufferSize(_);let O=Math.round(_.x*m),C=Math.round(_.y*m);if((r.width!==O||r.height!==C)&&r.setSize(O,C),v.updateMatrixWorld(),o.set(T.X,T.Y-.02,T.Z),a.set(T.nx,T.ny,T.nz).normalize(),l.setFromMatrixPosition(v.matrixWorld),c.extractRotation(v.matrixWorld),h.subVectors(o,l),h.dot(a)>0){Ot.refK.value=0;return}h.reflect(a).negate().add(o),f.set(0,0,-1).applyMatrix4(c).add(l),f.subVectors(o,f).reflect(a).negate().add(o),s.position.copy(h),s.up.set(0,1,0).applyMatrix4(c).reflect(a),s.lookAt(f),s.near=v.near,s.far=i?150:190,s.fov=v.fov,s.aspect=v.aspect,s.updateProjectionMatrix(),s.updateMatrixWorld(),Ot.refM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(s.projectionMatrix).multiply(s.matrixWorldInverse),u.setFromNormalAndCoplanarPoint(a,o).applyMatrix4(s.matrixWorldInverse),p.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let F=s.projectionMatrix.elements;d.set((Math.sign(p.x)+F[8])/F[0],(Math.sign(p.y)+F[9])/F[5],-1,(1+F[10])/F[14]),p.multiplyScalar(2/p.dot(d)),F[2]=p.x,F[6]=p.y,F[10]=p.z+1,F[14]=p.w;let W=e.scale.x,w=n.shadowMap.needsUpdate,P=n.toneMapping,y=n.getRenderTarget();e.scale.setScalar(s.far*.97/5e4),e.updateMatrixWorld(),n.shadowMap.needsUpdate=!1,n.toneMapping=Bn;let S=Ot.refK.value;Ot.refK.value=0;let L=[];for(let G of b)if(G.swap&&G.group.visible)for(let[B,,,D]of G.swap)B.geometry!==D&&(L.push(B,B.geometry),B.geometry=D);let V=x?x.value.z:0;x&&(x.value.z=0),n.setRenderTarget(r),n.clear(),n.render(t,s),n.setRenderTarget(y),x&&(x.value.z=V);for(let G=0;G<L.length;G+=2)L[G].geometry=L[G+1];R.tris=n.info.render.triangles,R.calls=n.info.render.calls,e.scale.setScalar(W),e.updateMatrixWorld(),n.shadowMap.needsUpdate=w,n.toneMapping=P,Ot.refK.value=1}};return R}var Z0=pn(()=>{Rn();pi()});function $0({world:n,small:t,depth:e,iP:i}){let s={k:"clear",rain:0,ov:0,fog:0,wet:0,flash:0},r=t?900:2600,o=t?60:170,a=new ls,l=9,c=null,h=!1,f=new wr;f.setAttribute("position",new ne([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),f.setIndex([0,1,2,0,2,3]),f.setAttribute("sd",new An(new Float32Array(r*4).map(()=>Math.random()),4));let u={tD:e,iP:i,t:{value:0},cam:{value:new tt},vel:{value:new tt},fwd:{value:new tt},am:{value:new re},uNight:Ot.night,uHP:Ot.hp,uHY:Ot.hy,res:{value:new Gt},k:{value:1}},p=Oi.match(/vec3 headl[^\n]*/)[0],d="uniform sampler2D tD;uniform vec4 iP;uniform vec2 res;float gap(float z){return iP.w/(texture2D(tD,gl_FragCoord.xy/res).r*2.-1.+iP.z)+z;}",_=new Sn({transparent:!0,depthTest:!1,depthWrite:!1,side:Oe,uniforms:u,vertexShader:`attribute vec4 sd;uniform vec3 cam,vel,fwd;uniform float t;varying float vz,va,vy;varying vec3 wp;
void main(){vec3 B=vec3(30.,17.,30.),w=vec3(1.5,-(10.+sd.w*3.5),.9);vec3 c=cam+fwd*9.,p=sd.xyz*B+w*t;p=mod(p-c+B*.5,B)-B*.5+c;vec3 v=w-vel*.8,d=normalize(v),o=p-cam;float r=length(o);vec3 s=normalize(cross(d,o));p+=d*position.y*(.28+length(v)*.021)+s*position.x*(.0035+r*.0009);wp=p;vec4 q=viewMatrix*vec4(p,1.);vz=-q.z;va=smoothstep(.5,2.2,r)*(1.-smoothstep(9.,24.,r)*.6);vy=position.y;gl_Position=projectionMatrix*q;}`,fragmentShader:`varying float vz,va,vy;varying vec3 wp;uniform vec3 am;uniform float k,uNight,uHY;uniform vec4 uHP;${d}
${p}
void main(){if(gap(vz)>0.)discard;gl_FragColor=vec4(am+headl(wp)*.5,k*va*(.10+.16*sin(vy*3.14))*(1.+uNight*.2));}`}),g=new ae(f,_);g.frustumCulled=!1,a.add(g);let m=new Float32Array(o*3),E=new Float32Array(o),R=new ye,v=[new Ge(m,3),new Ge(E,1)];R.setAttribute("position",v[0]),R.setAttribute("a",v[1]);let T=new Sn({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{...u,h:{value:600}},vertexShader:"attribute float a;varying float va,vz;varying vec3 wp;uniform float h;void main(){va=a;wp=position;vec4 p=viewMatrix*vec4(position,1.);vz=-p.z;gl_Position=projectionMatrix*p;gl_PointSize=a<=0.?0.:min(26.,h*projectionMatrix[1][1]/max(1.,vz)*(.10+.16*a));}",fragmentShader:`varying float va,vz;varying vec3 wp;uniform vec3 am;uniform float k,uNight,uHY;uniform vec4 uHP;${d}
${p}
void main(){if(gap(vz)>.25)discard;vec2 p=gl_PointCoord*2.-1.;p.y=-p.y;float y=p.y+.55,r=abs(p.x),c=va;float crown=smoothstep(.16,.0,abs(r-(.25+c*.55+y*.25)))*step(0.,y)*smoothstep(1.1*(1.-c*.6),.0,y);float ring=smoothstep(.14,0.,abs(length(vec2(p.x,y*3.2))-c*.9));gl_FragColor=vec4(am*1.25+headl(wp)*.6,(crown*.8+ring*.5)*(1.-c)*k*.7);}`}),M=new Cs(R,T);M.frustumCulled=!1,a.add(M);let x=new Float32Array(o).fill(1).map(()=>Math.random()),b=new tt,O=new tt,C=!0;return{s,stage:a,res:u.res.value,am:u.am.value,set onThunder(F){c=F},get moved(){return h},cut(){C=!0},set(F,W){s.k=F,W&&(Object.assign(s,K0[F]),s.wet=s.rain)},step(F,W,w,P,y){let S=K0[y?s.k:"clear"],L=1-Math.exp(-F*(y?.9:99)),V=s.ov,G=s.fog;for(let B of["rain","ov","fog"])s[B]+=(S[B]-s[B])*L,Math.abs(S[B]-s[B])<.004&&(s[B]=S[B]);if(s.wet+=((S.rain?1:0)-s.wet)*(1-Math.exp(-F*(y?S.rain?.55:.11:99))),s.wet<.01&&!S.rain&&(s.wet=0),s.wet>.99&&S.rain&&(s.wet=1),h=V!==s.ov||G!==s.fog||s.flash>0,s.flash=Math.max(0,s.flash-F*(s.flash>.5?6:2.2)),s.rain>.8&&(l-=F,l<0)){l=14+Math.random()*26,s.flash=1;let B=.6+Math.random()*2.6;setTimeout(()=>c?.(1-B/4),B*1e3)}if(Ot.wet.value=s.wet,Ot.rain.value=s.rain,Ot.ov.value=s.ov,Ot.flash.value=s.flash,g.visible=M.visible=s.rain>.02,!g.visible){C=!0;return}O.copy(W.position),C&&b.copy(O),C=!1,u.vel.value.lerp(b.subVectors(O,b).divideScalar(Math.max(F,.004)).clampLength(0,45),.25),b.copy(O),u.cam.value.copy(O),W.getWorldDirection(u.fwd.value),u.t.value=(u.t.value+F)%3600,f.instanceCount=r*s.rain|0,u.k.value=Math.min(1,s.rain*1.4),T.uniforms.h.value=P*.5;for(let B=0;B<o;B++){if(x[B]+=F*6.5,x[B]>=1){x[B]=Math.random()*.2;let D=4.5+Math.random()*14,A=(Math.random()-.5)*2.2+Math.atan2(u.fwd.value.x,u.fwd.value.z),Q=O.x+Math.sin(A)*D,U=O.z+Math.cos(A)*D;m[B*3]=Q,m[B*3+1]=n.height(Q,U)+.02,m[B*3+2]=U}E[B]=B<o*s.rain?x[B]:0}v[0].needsUpdate=v[1].needsUpdate=!0}}}var K0,J0=pn(()=>{Rn();pi();K0={clear:{rain:0,ov:0,fog:0},rain:{rain:1,ov:1,fog:.22},fog:{rain:0,ov:.92,fog:1}}});function j0({scene:n,ground:t,lamps:e,small:i}){let s=i?90:220,r=new Float32Array(s*3),o=new Float32Array(s*4),a=new ye,l=new Ge(r,3),c=new Ge(o,4);a.setAttribute("position",l),a.setAttribute("c",c);let h=new Sn({transparent:!0,depthWrite:!1,blending:Ps,uniforms:{h:{value:400},mist:{value:0}},vertexShader:"attribute vec4 c;varying vec4 k;varying float s;uniform float h,mist;void main(){k=c;vec4 p=modelViewMatrix*vec4(position,1.);float d=max(.5,-p.z);p.xyz*=1.-min(.5,.45/d);gl_Position=projectionMatrix*p;s=c.w*(1.+mist*1.6);gl_PointSize=c.w<=0.||p.z>-.3?0.:clamp(s*h*projectionMatrix[1][1]/d+4.,0.,220.);k.rgb*=exp(-d*(.0022+mist*.008));}",fragmentShader:"varying vec4 k;varying float s;uniform float mist;void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p);if(r>1.)discard;float e=1.-r,a=atan(p.y,p.x),st=pow(abs(cos(a*3.)),26.)*.35+pow(abs(cos(a*2.+.6)),60.)*.2;float v=pow(e,7.)*3.2+pow(e,2.6)*(.20+mist*.34)+st*pow(e,3.2)*.55;gl_FragColor=vec4(k.rgb*v,1.);}"}),f=new Cs(a,h);f.frustumCulled=!1,f.renderOrder=7,f.visible=!1,f.userData.mirror=!0,n.add(f);let u=90,p=new Map;for(let R of e){let v=Math.floor(R[0]/u)+","+Math.floor(R[2]/u);p.has(v)||p.set(v,[]),p.get(v).push(R)}let d=[],_=-1e9,g=0,m=Array.from({length:8},()=>new Fe),E=(R,v,T,M,x,b,O)=>{g>=s||(r.set([R,v,T],g*3),o.set([M,x,b,O],g++*4))};return{pts:f,near8:m,step(R,v,T,M,x,b,O,C){if(f.visible=O,!O)return;let F=v.position,W=Ot.night.value,w=W>.2||Ot.ov.value>.6;if(h.uniforms.h.value=T*.5,h.uniforms.mist.value=C,g=0,R-_>400){_=R,d=[];let y=3;for(let S=-y;S<=y;S++)for(let L=-y;L<=y;L++)for(let V of p.get(Math.floor(F.x/u)+S+","+(Math.floor(F.z/u)+L))||[])d.push([Math.hypot(V[0]-F.x,V[2]-F.z),V]);d.sort((S,L)=>S[0]-L[0]),d.length=Math.min(d.length,s-70);for(let S=0;S<8;S++){let L=d[S]?.[1];L?m[S].set(L[0],L[1],L[2],1):m[S].set(0,0,0,0)}}let P=W<.2?.35:1;for(let y of b){if(!y.on)continue;let S=Math.sin(y.H),L=Math.cos(y.H),V=F.x-y.X,G=F.z-y.Z,B=Math.hypot(V,G)||1,D=(V*S+G*L)/B,A=t(y.X,y.Z)+.19,Q=D>0?Math.pow(D,3):0,U=D<0?-D:0;for(let H of[-.57,.57])Q>.02&&E(y.X+S*2.22+L*H,A+.66,y.Z+L*2.22-S*H,1.5*Q*P,1.42*Q*P,1.2*Q*P,.55+Q*W),U>.1&&w&&E(y.X-S*2.2+L*H,A+.86,y.Z-L*2.2-S*H,.8*U,.05*U,.03*U,.42)}{let y=Math.sin(x.h),S=Math.cos(x.h),L=F.x-M.position.x,V=F.z-M.position.z,G=Math.hypot(L,V)||1,B=(L*y+V*S)/G,D=x.braking?1:0,A=new tt;for(let Q of[-.62,.62])B<-.2&&(w||D)&&(A.set(Q*.9,.99,-2.02).applyMatrix4(M.matrixWorld),E(A.x,A.y,A.z,.3+D*1.1,.015+D*.05,.01+D*.03,.26+D*.36)),B>.3&&w&&G>4&&(A.set(Q,.62,2.2).applyMatrix4(M.matrixWorld),E(A.x,A.y,A.z,1.6*B,1.5*B,1.3*B,.9))}if(W>.2)for(let[,y]of d)E(y[0],y[1],y[2],1.25*W,.86*W,.48*W,1.25);a.setDrawRange(0,g),l.needsUpdate=c.needsUpdate=!0}}}var Q0=pn(()=>{Rn();pi()});function eg({D:n,KIND:t,RANK:e,ground:i,segsAt:s,tiles:r,cellOf:o,roadM:a,hs:l,inside:c}){let h=new Map,f=new Map,u=4,p=.115,d=(g,m,E,R)=>{for(let v of s(g,m)){if(!v.w.drive||v.w.f===R)continue;let T=v.bx-v.ax,M=v.bz-v.az,x=tg(((g-v.ax)*T+(m-v.az)*M)/(v.len*v.len),0,1);if(Math.hypot(v.ax+T*x-g,v.az+M*x-m)<v.w.w/2+.9)return!0}return!1};for(let[g,m,E,R,v,T,,M]of n.r){if(!(t[g]<2&&(T||g==="residential")&&!v)||R)continue;let x=g.replace("_link",""),b=.1+(e[x]||1)*.014,O=x==="tertiary"||x==="secondary"||l(M[0])<.22?2:1,C=[];for(let P=0;P<M.length;P+=2){let y=M[P]/10,S=M[P+1]/10;if(!c([y,S]))continue;let L=C[C.length-1];if(!L){C.push([y,S]);continue}let V=Math.hypot(y-L[0],S-L[1]),G=Math.max(1,Math.ceil(V/2.5));if(!(V<.05))for(let B=1;B<=G;B++)C.push([L[0]+(y-L[0])*B/G,L[1]+(S-L[1])*B/G])}let F=C.length;if(F<3)continue;let W=[0];for(let P=1;P<F;P++)W.push(W[P-1]+Math.hypot(C[P][0]-C[P-1][0],C[P][1]-C[P-1][1]));let w=W[F-1];for(let P of[-1,1]){let y=[];for(let S=0;S<F;S++){let L=C[Math.max(0,S-1)],V=C[Math.min(F-1,S+1)],G=V[0]-L[0],B=V[1]-L[1],D=Math.hypot(G,B)||1;G/=D,B/=D;let A=1;if(S&&S<F-1){let H=C[S],N=[H[0]-L[0],H[1]-L[1]],K=Math.hypot(...N)||1;A=Math.min(1.6,1/Math.max(.5,Math.abs((N[0]*G+N[1]*B)/K)))}let Q=H=>[C[S][0]-B*P*H*A,C[S][1]+G*P*H*A],U=Q(m/2+.85);y.push({X:Q,nx:-B*P,nz:G*P,bad:S<2||S>F-3||d(U[0],U[1],m,M)})}for(let S=0;S<F;S++)y[S].up=y[S].bad||y[S-1]?.bad||y[S+1]?.bad?.012:p;for(let S=1;S<F;S++){let L=y[S-1],V=y[S];if(L.bad&&V.bad||L.bad||V.bad)continue;let G=L.X(m/2),B=V.X(m/2),D=L.X(m/2+1.7),A=V.X(m/2+1.7),Q=o(...G),U=h.get(Q);U||h.set(Q,U={p:[],a:[],b:[],n:[],i:[]});let H=i(...G)+b,N=i(...B)+b,K=i(...D)+b,k=i(...A)+b,Y=m/2+1.7,rt=(ft,Mt,at,xt,pt,Nt,St)=>{U.p.push(ft[0],Mt,ft[1]),U.a.push(at*P,xt,Y,Math.min(xt,w-xt)),U.b.push(5,O),U.n.push(pt,Nt,St)},X=ft=>{let Mt=U.p.length/3;for(let at of ft)rt(...at);P>0?U.i.push(Mt,Mt+1,Mt+2,Mt,Mt+2,Mt+3):U.i.push(Mt,Mt+2,Mt+1,Mt,Mt+3,Mt+2)},nt=Y-1.72;X([[G,H-.05,nt,W[S-1],-L.nx,0,-L.nz],[B,N-.05,nt,W[S],-V.nx,0,-V.nz],[B,N+V.up,nt,W[S],-V.nx,0,-V.nz],[G,H+L.up,nt,W[S-1],-L.nx,0,-L.nz]]),X([[G,H+L.up,Y-1.63,W[S-1],0,1,0],[B,N+V.up,Y-1.63,W[S],0,1,0],[A,k+V.up,Y,W[S],0,1,0],[D,K+L.up,Y,W[S-1],0,1,0]]),X([[D,K+L.up,Y,W[S-1],L.nx,0,L.nz],[A,k+V.up,Y,W[S],V.nx,0,V.nz],[A,k-.25,Y,W[S],V.nx,0,V.nz],[D,K-.25,Y,W[S-1],L.nx,0,L.nz]]);let it={ax:G[0],az:G[1],bx:B[0],bz:B[1],nx:L.nx,nz:L.nz,u:L.up+b-.19,v:V.up+b-.19},et=[G[0],B[0],D[0],A[0]],mt=[G[1],B[1],D[1],A[1]];for(let ft=Math.floor((Math.min(...et)-.2)/u);ft<=(Math.max(...et)+.2)/u;ft++)for(let Mt=Math.floor((Math.min(...mt)-.2)/u);Mt<=(Math.max(...mt)+.2)/u;Mt++){let at=ft*100003+Mt,xt=f.get(at);xt||f.set(at,xt=[]),xt.push(it)}}}}let _=0;for(let[g,m]of h){let E=new ye;for(let[v,T,M]of[["position",m.p,3],["normal",m.n,3],["ra",m.a,4],["rb",m.b,2]])E.setAttribute(v,new ne(T,M));E.setIndex(m.i),_+=m.i.length/3;let R=new ae(E,a);R.receiveShadow=!0,R.visible=!1,g.group.add(R),g.near.push([R,380])}return{tris:_,lift(g,m){let E=f.get(Math.floor(g/u)*100003+Math.floor(m/u));if(!E)return 0;let R=0;for(let v of E){let T=v.bx-v.ax,M=v.bz-v.az,x=T*T+M*M||1,b=((g-v.ax)*T+(m-v.az)*M)/x;if(b<-.02||b>1.02)continue;let O=(g-v.ax-T*b)*v.nx+(m-v.az-M*b)*v.nz;O<-.14||O>1.85||(R=Math.max(R,(v.u+(v.v-v.u)*b)*Math.min(1,(O+.14)/.28,(1.85-O)/.2)))}return R}}}function Gb(){let n=document.createElement("canvas");n.width=1024,n.height=256;let t=n.getContext("2d"),e=(r,o)=>{t.save(),t.translate(r*256+128,128),o(),t.restore()},i=(r,o,a=0)=>{t.beginPath();for(let l=0;l<r;l++)t.lineTo(Math.cos(a+l/r*6.2832)*o,Math.sin(a+l/r*6.2832)*o);t.closePath()};e(0,()=>{t.fillStyle="#f2f2ee",i(8,124,Math.PI/8),t.fill(),t.fillStyle="#b8141c",i(8,114,Math.PI/8),t.fill(),t.fillStyle="#f6f6f2",t.strokeStyle="#f6f6f2",t.lineCap=t.lineJoin="round",t.lineWidth=17;for(let[r,o]of[[-27,-44],[-9,-66],[9,-70],[27,-56]])t.beginPath(),t.moveTo(r,20),t.lineTo(r,o),t.stroke();t.beginPath(),t.moveTo(-34,30),t.lineTo(-56,-4),t.stroke(),t.beginPath(),t.roundRect(-36,6,72,66,22),t.fill()}),e(1,()=>{t.fillStyle="#b8141c",i(3,126,Math.PI/2),t.fill(),t.fillStyle="#f6f6f2",i(3,76,Math.PI/2),t.fill()}),e(2,()=>{t.fillStyle="#f2f2ee",t.fillRect(-104,-104,208,208),t.fillStyle="#12489b",t.fillRect(-97,-97,194,194),t.fillStyle="#f6f6f2",i(3,84,-Math.PI/2),t.fill(),t.fillStyle="#111",t.strokeStyle="#111",t.lineWidth=9,t.lineCap="round",t.beginPath(),t.arc(2,-30,9,0,7),t.fill(),t.beginPath(),t.moveTo(2,-18),t.lineTo(-2,8),t.lineTo(-18,34),t.moveTo(-2,8),t.lineTo(16,34),t.moveTo(-18,2),t.lineTo(2,-12),t.lineTo(18,4),t.stroke()}),e(3,()=>{t.fillStyle="#b8141c",i(40,120),t.fill(),t.fillStyle="#f6f6f2",i(40,92),t.fill(),t.fillStyle="#111",t.font="bold 104px Arial",t.textAlign="center",t.textBaseline="middle",t.fillText("50",0,8)});let s=new Jn(n);return s.colorSpace=je,s.anisotropy=4,s}function ng({D:n,scene:t,world:e,Buf:i,C:s,wallM:r,hs:o,segsAt:a,KIND:l,RANK:c,ground:h,hit:f,small:u,trails:p}){let d=()=>new i,_=s("#ffffff"),g=s("#2f5d3a"),m=s("#22282a"),E=s("#8b9294"),R=s("#8a6138"),v=s("#9aa09c"),T=s("#d6a91e"),M=d();M.box(0,.12,0,1.32,.82,.84,0,g),M.box(0,.94,0,1.4,.09,.92,0,m),M.box(0,.78,.44,1.4,.07,.06,0,g);for(let et of[-.52,.52])for(let mt of[-.3,.3])M.box(et,0,mt,.1,.13,.13,0,m);for(let et of[-.4,0,.4])M.box(et,.2,.43,.05,.56,.03,0,g);let x=d();x.box(0,0,0,.07,1.05,.07,0,m),x.box(0,.42,.17,.34,.52,.28,0,s("#3f4a3e")),x.box(0,.94,.17,.38,.05,.32,0,m);let b=d();for(let et of[-.72,.72])b.box(et,0,0,.07,.44,.46,0,m),b.box(et,.44,-.2,.07,.44,.07,0,m);for(let et=0;et<4;et++)b.box(0,.44,-.15+et*.12,1.75,.045,.1,0,R);for(let et=0;et<3;et++)b.box(0,.58+et*.13,-.235,1.75,.1,.04,0,R);let O=d();O.box(0,0,0,.11,.82,.11,0,m),O.box(0,.62,0,.118,.1,.118,0,_),O.box(0,.82,0,.14,.04,.14,0,m);let C=d();C.box(0,0,0,.9,.12,.44,0,v),C.box(0,.12,0,.82,1.12,.36,0,s("#b9bcb2")),C.box(0,1.24,0,.9,.06,.44,0,v),C.box(0,.2,.185,.015,.95,.015,0,m),C.box(-.2,.8,.185,.14,.16,.01,0,T);let F=d();F.box(0,0,0,.06,2.75,.06,0,E);let W=new Dn(.64,.64),w=new Ke({map:Gb(),alphaTest:.5,side:Oe});w.customProgramCacheKey=()=>"ks-prop",W.translate(0,2.42,.045),w.onBeforeCompile=et=>{ni(et),Ds(et),et.vertexShader=et.vertexShader.replace("#include <common>",`#include <common>
attribute float sk;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=vec2((uv.x+sk)*.25,uv.y);`),et.fragmentShader=et.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
if(!gl_FrontFacing)diffuseColor.rgb=vec3(.28);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*headl(vGW)*2.2;`)};let P={bin:[M.geo(),.62,9,40],can:[x.geo(),.2,1,40],ben:[b.geo(),.7,4,30],bol:[O.geo(),.1,1.5,120],box:[C.geo(),.42,7,30],sign:[F.geo(),.12,1,60]},y={};for(let et in P){let mt=u?P[et][3]>>1:P[et][3],ft=y[et]=new un(P[et][0],r,mt);for(let Mt=0;Mt<mt;Mt++)ft.setColorAt(Mt,_);ft.frustumCulled=!1,ft.castShadow=et!=="sign",ft.receiveShadow=!0,ft.count=0,t.add(ft)}let S=new un(W,w,y.sign.instanceMatrix.count),L=new An(new Float32Array(S.instanceMatrix.count),1);W.setAttribute("sk",L),S.frustumCulled=!1,S.castShadow=!0,S.count=0,t.add(S);let V=[],G=64,B=new Map,D=(et,mt,ft,Mt,at=0)=>{if(f(mt,ft))return;for(let Nt of a(mt,ft)){if(!Nt.w.drive)continue;let St=Nt.bx-Nt.ax,Ht=Nt.bz-Nt.az,J=tg(((mt-Nt.ax)*St+(ft-Nt.az)*Ht)/(Nt.len*Nt.len),0,1);if(Math.hypot(Nt.ax+St*J-mt,Nt.az+Ht*J-ft)<Nt.w.w/2+.2)return}if(e.push(mt,ft,P[et][1]*.8))return;let xt={k:et,x:mt,z:ft,h:Mt,s:at,y:0,px:mt,pz:ft,ph:Mt};V.push(xt);let pt=Math.floor(mt/G)+","+Math.floor(ft/G);B.has(pt)||B.set(pt,[]),B.get(pt).push(xt)},A=new Map;for(let et of n.r)if(l[et[0]]<3&&!et[4])for(let mt=0;mt<et[7].length;mt+=2){let ft=et[7][mt]+","+et[7][mt+1];A.has(ft)||A.set(ft,[]),A.get(ft).push([et,mt])}for(let[et,mt,ft,Mt,at,xt,,pt]of n.r){if(!(l[et]<2&&(xt||et==="residential")&&!at)||Mt)continue;let Nt=o(pt[0]*.7)*40;for(let Ht=2;Ht<pt.length;Ht+=2){let J=pt[Ht-2]/10,Wt=pt[Ht-1]/10,Bt=pt[Ht]/10,Lt=pt[Ht+1]/10,At=Math.hypot(Bt-J,Lt-Wt);if(At<1)continue;let se=(Bt-J)/At,Ct=(Lt-Wt)/At,te=Math.atan2(se,Ct);for(let q=0;q<At;q+=7){Nt+=7;let I=o(J*1.3+Wt+q*.37),lt=I<.5?-1:1,It=mt/2,j=(ht,yt=0)=>[J+se*(q+yt)-Ct*lt*(It+ht),Wt+Ct*(q+yt)+se*lt*(It+ht)],dt=Math.atan2(Ct*lt,-se*lt),_t=o(Nt*3.3+J);if(_t<.045)D("bin",...j(1.25),dt),o(Nt)<.5&&D("bin",...j(1.25,1.55),dt);else if(_t<.1)D("can",...j(1.4),dt);else if(_t<.13)D("ben",...j(1.3),dt);else if(_t<.155)D("box",...j(1.45),dt);else if(_t<.2)for(let ht=0;ht<5;ht++)D("bol",...j(.3,ht*1.35),0)}}let St=c[et.replace("_link","")]||1;for(let[Ht,J,Wt]of[[0,2,1],[pt.length-2,pt.length-4,0]]){let Bt=A.get(pt[Ht]+","+pt[Ht+1])||[],Lt=0,At=0;for(let[dt]of Bt)dt[7]!==pt&&(Lt=Math.max(Lt,c[dt[0].replace("_link","")]||1),At=Math.max(At,dt[1]));if(!Lt||ft&&Wt)continue;let se=pt[Ht]/10,Ct=pt[Ht+1]/10,te=Math.hypot(pt[J]/10-se,pt[J+1]/10-Ct)||1,q=(pt[J]/10-se)/te,I=(pt[J+1]/10-Ct)/te,lt=At/2+2.6;if(lt>te)continue;let It=se+q*lt-I*-1*(mt/2+.45),j=Ct+I*lt+q*-1*(mt/2+.45);if(D("sign",It,j,Math.atan2(q,I),Lt>St&&o(se)<.6?0:1),mt>5){let dt=lt+22;dt<te&&D("sign",se+q*dt+I*(mt/2+.45),Ct+I*dt-q*(mt/2+.45),Math.atan2(q,I),o(Ct)<.5?2:3)}}}let Q=new pe,U=new ze,H=new yi(0,0,0,"YXZ"),N=new tt,K=new tt(1,1,1),k=-1e9,Y=[],rt=!1,X=new Set,nt=et=>{Q.compose(N.set(et.x,et.Y,et.z),U.setFromEuler(H.set(et.rx||0,et.h,et.rz||0)),K),y[et.k].setMatrixAt(et.i,Q),et.k==="sign"&&(S.setMatrixAt(et.i,Q),L.array[et.i]=et.s)},it=()=>{for(let et in y)y[et].instanceMatrix.needsUpdate=!0;S.instanceMatrix.needsUpdate=L.needsUpdate=!0};return{all:V,set(et){rt=et;for(let mt in y)y[mt].visible=et;if(S.visible=et,!et){for(let mt of V)mt.hitT&&Object.assign(mt,{x:mt.px,z:mt.pz,h:mt.ph,rx:0,rz:0,hitT:0});X.clear()}k=-1e9},step(et,mt,ft,Mt){if(!rt)return;if(et-k>350){k=et,Y=[];let St=u?1:2;for(let J=-St;J<=St;J++)for(let Wt=-St;Wt<=St;Wt++)for(let Bt of B.get(Math.floor(ft.x/G)+J+","+(Math.floor(ft.z/G)+Wt))||[])Y.push(Bt);for(let J of Y)J.d=Math.hypot(J.x-ft.x,J.z-ft.z);Y.sort((J,Wt)=>J.d-Wt.d);let Ht={};Y=Y.filter(J=>(Ht[J.k]??=0,Ht[J.k]>=y[J.k].instanceMatrix.count?(J.i=-1,!1):(J.i=Ht[J.k]++,J.Y===void 0&&(J.Y=e.height(J.x,J.z)-.03),nt(J),!0)));for(let J in y)y[J].count=Ht[J]||0;S.count=y.sign.count,it()}let at=Math.sin(ft.h),xt=Math.cos(ft.h),pt=Math.hypot(ft.u,ft.v),Nt=!1;for(let St of Y){let Ht=St.x-ft.x,J=St.z-ft.z;if(Math.abs(Ht)>4||Math.abs(J)>4||St.vy!==void 0&&St.hitT>et-250)continue;let Wt=P[St.k][1],Bt=Ht*at+J*xt,Lt=Ht*xt-J*at;if(Math.abs(Bt)>(ft.foot?.3:2.15)+Wt||Math.abs(Lt)>(ft.foot?.28:.95)+Wt||pt<.4)continue;let At=P[St.k][2],se=1/(1+At*.12),Ct=at*ft.u+xt*ft.v,te=xt*ft.u-at*ft.v;St.hitT=et,St.vx=Ct*(1.05*se+.15)+xt*Lt*1.3,St.vz=te*(1.05*se+.15)-at*Lt*1.3,St.vy=Math.min(6.5,pt*.24*se+.6),St.wx=(Math.random()*.6+.5)*pt*.28*se*(Bt>0?1:-1),St.wz=(Math.random()-.5)*pt*.5*se,St.wy=(Math.random()-.5)*pt*.4*se;let q=1-Math.min(.3,At*.018);ft.u*=q,ft.v*=q,X.add(St),Mt(Math.min(7,1.3+pt*.13*(1+At*.12)),St.x,St.z)}for(let St of X){St.vy-=9.8*mt,St.x+=St.vx*mt,St.z+=St.vz*mt,St.Y+=St.vy*mt,St.rx=(St.rx||0)+St.wx*mt,St.rz=(St.rz||0)+St.wz*mt,St.h+=St.wy*mt;let Ht=e.height(St.x,St.z)-.03,J=Math.max(Math.abs(Math.sin(St.rx)),Math.abs(Math.sin(St.rz)))*Math.min(.45,P[St.k][1]+.06);if(St.Y<Ht+J){St.Y=Ht+J,St.vy=Math.abs(St.vy)>1.2?-St.vy*.32:0;let Wt=Math.exp(-mt*5);St.vx*=Wt,St.vz*=Wt,St.wy*=Wt;for(let Lt of["x","z"]){let At="r"+Lt,se=Math.round(St[At]/1.5708)*1.5708;St["w"+Lt]*=Math.exp(-mt*7),St[At]+=(se-St[At])*(1-Math.exp(-mt*5))}let Bt=e.push(St.x,St.z,.2);Bt&&Bt.kind!=="mover"&&(St.x+=Bt.nx*Bt.d,St.z+=Bt.nz*Bt.d)}St.i>=0&&(nt(St),Nt=!0),et-St.hitT>5e3&&Math.hypot(St.vx,St.vz)<.1&&X.delete(St)}Nt&&it()}}}var tg,ig=pn(()=>{Rn();pi();tg=(n,t,e)=>Math.max(t,Math.min(e,n))});var D2=Hg(()=>{Rn();Xm();a0();pi();f0();_0();M0();td();A0();C0();W0();X0();rd();Z0();J0();Q0();ig();var Ee=window.KS,be=Ee.grid,sn=be.cs,ms=be.seg,Hn=be.nx,gi=be.ny,he=n=>document.querySelector(n),yd=n=>{if(typeof n!="string")return n;let t=atob(n),e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return new Int16Array(e.buffer)},Ue=n=>{let t=Math.sin(n*127.1+11.7)*43758.5453;return t-Math.floor(t)},Vb=yd(Ee.h),su=Hn*ms+1,Md=gi*ms+1,zs=sn/ms,Fs=(n,t)=>Vb[t*su+n]/20;function Ne(n,t){let e=(n-be.x)/zs,i=(t-be.z)/zs;e=Math.max(0,Math.min(su-1.001,e)),i=Math.max(0,Math.min(Md-1.001,i));let s=e|0,r=i|0;e-=s,i-=r;let o=Fs(s+1,r),a=Fs(s,r+1);if(e+i<=1){let c=Fs(s,r);return c+(o-c)*e+(a-c)*i}let l=Fs(s+1,r+1);return l+(a-l)*(1-e)+(o-l)*(1-i)}var an=new wh({antialias:!0,stencil:!0,powerPreference:"high-performance"});an.setPixelRatio(Math.min(devicePixelRatio,matchMedia("(pointer:coarse)").matches?1.6:1.25));an.shadowMap.enabled=!0;an.shadowMap.type=Ar;an.shadowMap.autoUpdate=!1;an.toneMapping=Bn;he("#stage").appendChild(an.domElement);var We=new ls,we=new Wn(50,1,2,6e4);We.fog=new la(13228258,9e3,34e3);var Bo=new Ea(14674677,9078386,1.75),si=new Ta(16773596,2.5);si.castShadow=!0;si.shadow.mapSize.set(...matchMedia("(pointer:coarse)").matches?[1024,1024]:[2048,2048]);si.shadow.bias=-6e-4;si.shadow.normalBias=.6;We.add(Bo,si,si.target);var pd={night:Ot.night},Wh=4,rn=(n=3)=>{Wh=Math.max(Wh,n)},$a=Zm(),ll=new ae(new Yi(5e4,24,14),$a);ll.frustumCulled=!1;We.add(ll);var ko=(n,t)=>new Promise((e,i)=>{let s=new Image;t&&(s.crossOrigin="anonymous"),s.onload=()=>e(s),s.onerror=i,s.src=n}),gs,md=0;async function Wb(){let n=Ee.hz,t=yd(n.h),e=n.n+1,i=new Float32Array(e*e*3),s=new Float32Array(e*e*2),r=[],o=be.x+Hn*sn,a=be.z+gi*sn,l=2*n.b/n.n;for(let d=0;d<e;d++)for(let _=0;_<e;_++){let g=d*e+_,m=-n.b+_*l,E=-n.b+d*l,R=t[g]/10;m>be.x-10&&m<o+10&&E>be.z-10&&E<a+10&&(R=Ne(m,E)-70),i.set([m,R,E],g*3),s.set([_/n.n,1-d/n.n],g*2),_<n.n&&d<n.n&&r.push(g,g+e,g+1,g+1,g+e,g+e+1)}let c=new ye;c.setAttribute("position",new Ge(i,3)),c.setAttribute("uv",new Ge(s,2)),c.setIndex(r),c.computeVertexNormals();let h=new In(await ko(n.tiny||n.img));n.tiny&&ko(n.img).then(d=>{h.dispose(),h.image=d,h.needsUpdate=!0,rn()}).catch(()=>{}),h.colorSpace=je,h.needsUpdate=!0,We.add(new ae(c,new Ke({map:h})));let f=[],u=(d,_,g,m)=>{let E=Ne(d,_),R=Ne(g,m);f.push(d,E,_,d,E-220,_,g,R,m,g,R,m,d,E-220,_,g,R-220,m)};for(let d=0;d<su-1;d++){let _=be.x+d*zs,g=_+zs;u(_,be.z,g,be.z),u(_,a,g,a)}for(let d=0;d<Md-1;d++){let _=be.z+d*zs,g=_+zs;u(be.x,_,be.x,g),u(o,_,o,g)}let p=new ye;p.setAttribute("position",new ne(f,3)),p.computeVertexNormals(),We.add(new ae(p,new Ke({color:7829594,side:Oe})))}var ai=[],qb=(n,t)=>ai[t*Hn+n],ru=(n,t)=>qb(Math.max(0,Math.min(Hn-1,Math.floor((n-be.x)/sn))),Math.max(0,Math.min(gi-1,Math.floor((t-be.z)/sn)))),Fo=4,Ho=sn/Fo,Os=[],Ja=(n,t)=>Os[Math.max(0,Math.min(gi*Fo-1,Math.floor((t-be.z)/Ho)))*Hn*Fo+Math.max(0,Math.min(Hn*Fo-1,Math.floor((n-be.x)/Ho)))];for(let n=0;n<gi*Fo;n++)for(let t=0;t<Hn*Fo;t++){let e=be.x+(t+.5)*Ho,i=be.z+(n+.5)*Ho,s=new hn;We.add(s),Os.push({x:e,z:i,y:Ne(e,i),id:Os.length,group:s,near:[],lit:[],tr:[]})}function Xb(){let n=[],t=ms+1;for(let i=0;i<ms;i++)for(let s=0;s<ms;s++){let r=i*t+s;n.push(r,r+t,r+1,r+1,r+t,r+t+1)}let e=(i,s)=>{let r=Fs(Math.max(0,i-1),s),o=Fs(Math.min(su-1,i+1),s),a=Fs(i,Math.max(0,s-1)),l=Fs(i,Math.min(Md-1,s+1)),c=[r-o,2*zs,a-l],h=Math.hypot(...c);return c.map(f=>f/h)};for(let i=0;i<gi;i++)for(let s=0;s<Hn;s++){let r=[],o=[],a=[];for(let p=0;p<t;p++)for(let d=0;d<t;d++){let _=s*ms+d,g=i*ms+p;r.push(be.x+_*zs,Fs(_,g),be.z+g*zs),o.push(d/ms,1-p/ms),a.push(...e(_,g))}let l=new ye;l.setAttribute("position",new ne(r,3)),l.setAttribute("uv",new ne(o,2)),l.setAttribute("normal",new ne(a,3)),l.setIndex(n);let c=Km(),h=$m(),f=new ae(l,c);f.receiveShadow=!0,We.add(f);let u={i:s,j:i,x:be.x+(s+.5)*sn,z:be.z+(i+.5)*sn,mesh:f,mat:c,rmat:h,lvl:0,want:0,group:new hn,trees:null,near:[],lit:[],id:i*Hn+s};u.y=Ne(u.x,u.z),We.add(u.group),ai.push(u),Bh(u,gd(u,128),0)}}function Bh(n,t,e){let i=new Jn(t);i.colorSpace=je,i.anisotropy=4,i.generateMipmaps=!0,i.minFilter=jn;let s=n.mat.map;n.mat.map=n.rmat.map=i,n.mat.needsUpdate=n.rmat.needsUpdate=!s,s&&s.dispose(),n.lvl=e,rn()}var ri="sat",sg=!1,qh=!1,oi=matchMedia("(pointer:coarse)").matches;function gd(n,t){let e=document.createElement("canvas");e.width=e.height=t;let i=e.getContext("2d"),s=gs.width/Hn,r=gs.height/gi;return i.imageSmoothingQuality="high",i.drawImage(gs,n.i*s,n.j*r,s,r,0,0,t,t),e}var Sg={forest:"#5d7340",wood:"#5d7340",scrub:"#7f8450",orchard:"#7d8a4c",farmland:"#a8935f",meadow:"#8f9455",grass:"#6d8a3e",park:"#66873c",recreation_ground:"#66873c",pitch:"#4f8038",track:"#a2563c",playground:"#b98d58",cemetery:"#a49c80",water:"#3f6f80",swimming_pool:"#4aa3c0",parking:"#77756f",industrial:"#98928a",retail:"#9b958b",residential:"#99885f",heath:"#8f8550"},BT=Object.keys(Sg),rg=n=>({residential:0,industrial:1,retail:1,heath:1,farmland:1,meadow:1,forest:2,wood:2,scrub:2,orchard:2,park:3,recreation_ground:3,cemetery:3,grass:4,parking:5,pitch:6,track:5,playground:6,water:7,swimming_pool:8})[n]??0,og;function Yb(n,t){let e=document.createElement("canvas");e.width=e.height=t;let i=e.getContext("2d"),s=t/sn,r=be.x+n.i*sn,o=be.z+n.j*sn;i.imageSmoothingQuality="high",i.drawImage(gs,n.i*gs.width/Hn,n.j*gs.height/gi,gs.width/Hn,gs.height/gi,0,0,t,t),i.globalAlpha=.38,i.fillStyle="#958a5c",i.fillRect(0,0,t,t),og??=Ee.a.map(a=>{let l=1e9,c=-1e9,h=1e9,f=-1e9;for(let u=0;u<a[2].length;u+=2)l=Math.min(l,a[2][u]),c=Math.max(c,a[2][u]),h=Math.min(h,a[2][u+1]),f=Math.max(f,a[2][u+1]);return{a,x0:l/10,x1:c/10,z0:h/10,z1:f/10}}).sort((a,l)=>rg(a.a[0])-rg(l.a[0]));for(let{a,x0:l,x1:c,z0:h,z1:f}of og)if(!(c<r||l>r+sn||f<o||h>o+sn)){i.beginPath();for(let u of[a[2],...a[3]]){for(let p=0;p<u.length;p+=2)i[p?"lineTo":"moveTo"]((u[p]/10-r)*s,(u[p+1]/10-o)*s);i.closePath()}i.globalAlpha=/pitch|water|pool|parking|play|track/.test(a[0])?1:.62,i.fillStyle=Sg[a[0]],i.fill("evenodd"),a[0]==="pitch"&&(i.strokeStyle="#eef3e6",i.lineWidth=.3*s,i.stroke())}return e}var Eg=(n,t,e)=>`https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${n}/${e}/${t}`,il=0,wg=0;async function Zb(n,t){n.busy=!0,il++;let e=ri;try{if(e==="map"){Bh(n,Yb(n,[256,512,1024,2048][t]),t);return}if(qh){Bh(n,gd(n,512),t);return}let i=t,s=1<<i,r=gd(n,256*s),o=r.getContext("2d"),a=0;if(await Promise.all(Array.from({length:s*s},async(l,c)=>{let h=c%s,f=c/s|0;try{o.drawImage(await ko(Eg(15+i,(be.tx+n.i)*s+h,(be.ty+n.j)*s+f),!0),h*256,f*256),a++}catch{wg++}})),e!==ri)return;a?(sg=!1,Bh(n,r,t)):(sg=!0,n.retry=performance.now()+2e4,cr("אין חיבור לצילום המפורט. מוצג צילום Sentinel-2 ברזולוציה של 10 מטר."))}finally{n.busy=!1,il--}}function Kb(){if(il>=6)return;let n=ol(),t=[];for(let e of ai){let i=Math.max(0,Math.abs(we.position.x-e.x)-sn/2),s=Math.max(0,Math.abs(we.position.z-e.z)-sn/2),r=Math.hypot(i,s,Math.max(0,we.position.y-e.y)),o=Math.hypot(n.x-e.x,n.z-e.z),a=e.lvl?r<(oi?60:900)?3:r<(oi?1500:2600)?2:1:1;!e.busy&&!(e.retry>performance.now())&&(e.lvl<a||e.lvl===3&&r>(oi?500:2200)||e.m!==ri+md)&&t.push([r+o*.5+(e.lvl?5e3:0),e,a])}t.sort((e,i)=>e[0]-i[0]);for(let[,e,i]of t.slice(0,6-il))e.m=ri+md,Zb(e,i)}var ii=new Ke({vertexColors:!0,side:Oe});ii.customProgramCacheKey=()=>"ks-wall"+!!Ot.fc.value;ii.onBeforeCompile=n=>{ni(n),Ds(n),Wa(n),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
totalEmissiveRadiance+=gl0;`)};var Xn=class{constructor(){this.p=[],this.c=[],this.w=[],this.s=[]}tri(t,e,i,s,r,o){this.p.push(...t,...e,...i);for(let a=0;a<3;a++)this.c.push(s.r,s.g,s.b),this.w.push(...r[a]),this.s.push(...o)}quad(t,e,i,s,r,o,a,l,c,h){this.tri(t,e,i,r,[[o,a],[l,a],[l,c]],h),this.tri(t,i,s,r,[[o,a],[l,c],[o,c]],h)}box(t,e,i,s,r,o,a,l,c=[9,0]){let h=Math.cos(a),f=Math.sin(a),u=(d,_,g)=>[t+d*h*s/2-g*f*o/2,e+_*r,i+d*f*s/2+g*h*o/2],p=[[-1,1],[1,1],[1,-1],[-1,-1]];for(let d=0;d<4;d++){let[_,g]=p[d],[m,E]=p[(d+1)%4];this.quad(u(_,0,g),u(m,0,E),u(m,1,E),u(_,1,g),l,0,0,1,1,c)}this.quad(u(-1,1,1),u(1,1,1),u(1,1,-1),u(-1,1,-1),l,0,0,1,1,c)}geo(){let t=new ye;return t.setAttribute("position",new ne(this.p,3)),t.setAttribute("color",new ne(this.c,3)),t.setAttribute("wuv",new ne(this.w,2)),t.setAttribute("wst",new ne(this.s,2)),t.computeVertexNormals(),t}},tn=n=>new re(n),ja={house:["#ece3d0","#e6d7bb","#f1ece0","#dcc9a8","#e9dccb"],apt:["#e9e2d2","#dcd0b8","#f1ede3","#d3cbbb","#e6d3b3","#d9d8d2","#eadfd0","#dfc7a6"],pub:["#e2d9c8","#d4c8b2","#e9e4da","#c9c2b4"],ind:["#d5d6d2","#c2c8c8","#dedbd0","#b9bfbd"],shed:["#bfc3bf","#a9b0ac","#cbc9c0"],hut:["#cfc6b3","#bdb6a6"]},zo={tile:["#d07a55","#c46a48","#d98a63","#b86a50","#cc7750"],flat:["#b9b4a8","#a7a298","#c9c5bb","#96928a"],metal:["#a4abae","#c3c6c4","#8f979b"]};for(let n in zo)zo[n]=zo[n].map(t=>new re(t));for(let n in ja)ja[n]=ja[n].map(tn);var $b={house:0,apt:1,pub:2,ind:3,shed:3,hut:9},Xh=tn("#eef0ee"),Jb=tn("#27323c"),Tg=tn("#a8a69e"),zr=new Map,Ag=0,xd=[],kr=[],_s=n=>n[4][0]+"_"+n[4][1],ui={};try{ui=JSON.parse(localStorage.getItem("ks-floors")||"{}")}catch{}var Rg={580998228:[5,"#dbc6b2"],98094028:[5,"#cdbd9f"],838936530:[4,"#cda878"],581857754:[2,"#e8c5a0"],8923973:[4,"#ead6a4"]},Yh=n=>Math.max(1,Math.round((n[1]-.6)/3.05)),Zh=n=>ui[_s(n)]?ui[_s(n)]*3.05+.6:n[1],Kh=new Set,kT=tn("#a83227"),jb=["#a83227","#c98a2b","#2f5f86","#3f6e4c"].map(tn),ag=tn("#b9b1a2");function Qb(){ai.forEach(()=>kr.push([])),Ee.b.forEach((n,t)=>{let e=n[4],i=0,s=0;for(let h=0;h<e.length;h+=2)i+=e[h],s+=e[h+1];if(i/=e.length*5,s/=e.length*5,i<be.x||s<be.z||i>be.x+Hn*sn||s>be.z+gi*sn||e0.some(h=>Math.hypot(h[0]-i,h[1]-s)<3.5))return;Ag++,kr[ru(i,s).id].push(t);let r=[],o=1e9,a=-1e9,l=1e9,c=-1e9;for(let h=0;h<e.length;h+=2){let f=e[h]/10,u=e[h+1]/10;r.push([f,u]),o=Math.min(o,f),a=Math.max(a,f),l=Math.min(l,u),c=Math.max(c,u)}r.n=t;for(let h=Math.floor(o/30);h<=a/30;h++)for(let f=Math.floor(l/30);f<=c/30;f++){let u=h+","+f;zr.has(u)||zr.set(u,[]),zr.get(u).push(r)}});for(let n of Ee.pl)if(/קניות|אוכל/.test(n[1])){let t=Zn(n[2],n[3],!0);if(t<0){let e=14;for(let i=-1;i<=1;i++)for(let s=-1;s<=1;s++)for(let r of zr.get(Math.floor(n[2]/30)+i+","+(Math.floor(n[3]/30)+s))||[])for(let[o,a]of r){let l=Math.hypot(o-n[2],a-n[3]);l<e&&(e=l,t=r.n)}}t>=0&&/apt|pub|ind/.test(Ee.b[t][0])&&!Rg[Ee.b[t][6]]&&Kh.add(t)}Kh.add(Ee.b.findIndex(n=>n[6]===580998191)),ai.forEach(n=>ou(n,!0))}function ou(n,t){let e=new Xn,i={p:[],c:[]},s={p:[],uv:[],c:[]},r=new Map,o=(l,c,h,f)=>{let u=Ja(c,h),p=r.get(u);p||r.set(u,p={b:[],a:[],x:[]}),p[l].push(f)};kr[n.id].forEach(l=>{let c=Ee.b[l],[h,,,f,u,p]=c,d=c[6]===581857754?6.4:Dh[c[6]]?.[2]??Zh(c),_=Dh[c[6]]||Rg[c[6]],g=[];for(let k=0;k<u.length;k+=2)g.push([u[k]/10,u[k+1]/10]);let m=0,E=0,R=1e9,v=-1e9;for(let[k,Y]of g){m+=k,E+=Y;let rt=Ne(k,Y);R=Math.min(R,rt),v=Math.max(v,rt)}m/=g.length,E/=g.length;let T=Ue(l),M=_?tn(_[1]):ja[h][T*97%ja[h].length|0],x=Kh.has(l),b=[_?_[0]:x?12:$b[h],_?.[3]??T*50],O=h==="apt"&&Ue(l+.77)<.45,C=R+(v-R)*(Kh.has(l)?.1:.5),F=C+d;if(Vf.has(c[6])){t&&f&&xd.push([m,E,F]);return}let W=Math.max(1,Math.round(d/(h==="ind"||h==="shed"?4.5:3.05))),w=Math.abs(fs.area(g.map(k=>new Gt(...k)))),P=g.length===4,y=h==="house"&&P&&w>70&&Ue(l+.3)<.8,S=!y&&h!=="shed",L=S&&h!=="hut"?.7:0,V=F+L,G=d/W,B=Math.sign(fs.area(g.map(k=>new Gt(...k)))),D=y?zo.tile:h==="ind"||h==="shed"?zo.metal:zo.flat,A=D[T*131%D.length|0],Q=!_&&(h==="apt"||h==="house"),U=g.length,H=(k,Y)=>{for(let rt=0;rt<k.length;rt++){let X=k[rt],nt=k[(rt+1)%k.length];Y&&([X,nt]=[nt,X]);let it=Math.hypot(nt[0]-X[0],nt[1]-X[1]);if(it<.15)continue;let et=it<2?0:Math.max(1,Math.round(it/3.3)),mt=it<2?[9,0]:[b[0]+Math.min(.49,it/et/20),b[1]+rt];e.quad([X[0],R-1.5,X[1]],[nt[0],R-1.5,nt[1]],[nt[0],C,nt[1]],[X[0],C,X[1]],M,0,0,it,C-R+1.5,[b[0]===4?4:9,0]);let ft=(nt[1]-X[1])/it*B,Mt=-(nt[0]-X[0])/it*B;if(!Y&&it>1){let at=Math.ceil(it/6);for(let xt=0;xt<at;xt++){let pt=Lt=>[X[0]+(nt[0]-X[0])*Lt,X[1]+(nt[1]-X[1])*Lt],Nt=pt(xt/at),St=pt((xt+1)/at),Ht=1.35,J=(Lt,At,se)=>{i.p.push(Lt,Math.max(Ne(Lt,At),0)+.045,At),i.c.push(0,0,0,se)},Wt=[Nt[0]+ft*Ht,Nt[1]+Mt*Ht],Bt=[St[0]+ft*Ht,St[1]+Mt*Ht];J(...Nt,.5),J(...St,.5),J(...Bt,0),J(...Nt,.5),J(...Bt,0),J(...Wt,0)}}if(x&&c[6]!==580998185&&it>6&&Ue(l+rt*3.1)<.55){let at=C+2.62,xt=jb[Ue(l+rt)*4|0],pt=1.5,Nt=0;for(;Nt<it-3;){let St=Math.min(3.2+Ue(Nt+l)*3,it-Nt),Ht=Nt/it,J=(Nt+St-.3)/it,Wt=[X[0]+(nt[0]-X[0])*Ht,X[1]+(nt[1]-X[1])*Ht],Bt=[X[0]+(nt[0]-X[0])*J,X[1]+(nt[1]-X[1])*J];if(Ue(l+Nt)<.75&&!Zn(Wt[0]+ft*2,Wt[1]+Mt*2)){let Lt=[Wt[0]+ft*pt,at-.55,Wt[1]+Mt*pt],At=[Bt[0]+ft*pt,at-.55,Bt[1]+Mt*pt];e.quad([Wt[0],at,Wt[1]],[Bt[0],at,Bt[1]],At,Lt,xt,0,0,1,1,[9,0]),e.quad(Lt,At,[At[0],at-.8,At[2]],[Lt[0],at-.8,Lt[2]],xt,0,0,1,1,[9,0])}Nt+=St}}if(b[0]===4)e.quad([X[0],C,X[1]],[nt[0],C,nt[1]],[nt[0],F,nt[1]],[X[0],F,X[1]],M,0,0,it,d,mt);else if(Q&&et){let at=(nt[1]-X[1])/it*B,xt=-(nt[0]-X[0])/it*B,pt=Math.atan2(at,xt),Nt=it/et,St=0,Ht=(J,Wt,Bt)=>{Bt+=Math.min(.49,Nt/20);let Lt=Ct=>[X[0]+(nt[0]-X[0])*Ct/et,X[1]+(nt[1]-X[1])*Ct/et],At=Lt(J),se=Lt(Wt);e.quad([At[0],C,At[1]],[se[0],C,se[1]],[se[0],F,se[1]],[At[0],F,At[1]],M,J,0,Wt,W-.001,[Bt,mt[1]])};for(let J=0;J<et;J++){let Wt=(J+.5)/et,Bt=X[0]+(nt[0]-X[0])*Wt,Lt=X[1]+(nt[1]-X[1])*Wt,At=Ue(l*3.7+rt*11.3+J*1.9);if(h==="apt"&&it>6&&At>.62&&!Zn(Bt+at*1.7,Lt+xt*1.7))if(St<J&&Ht(St,J,b[0]),Ht(J,J+1,10),St=J+1,O&&W>1){let Ct=Nt*.49,te=(nt[0]-X[0])/it,q=(nt[1]-X[1])/it,I=1.25,lt=C+G,It=(dt,_t)=>[Bt+te*Ct*dt+at*_t,Lt+q*Ct*dt+xt*_t],j=[It(-1,0),It(-1,I),It(1,I),It(1,0)];e.quad([j[1][0],lt,j[1][1]],[j[2][0],lt,j[2][1]],[j[2][0],F,j[2][1]],[j[1][0],F,j[1][1]],M,0,1,1,W-.001,[11+Math.min(.49,Nt/20),mt[1]]);for(let[dt,_t]of[[j[0],j[1]],[j[2],j[3]]])e.quad([dt[0],lt,dt[1]],[_t[0],lt,_t[1]],[_t[0],F,_t[1]],[dt[0],F,dt[1]],M,0,0,1,1,[9,0]);for(let dt of[lt,F])e.quad([j[0][0],dt,j[0][1]],[j[1][0],dt,j[1][1]],[j[2][0],dt,j[2][1]],[j[3][0],dt,j[3][1]],ag,0,0,1,1,[9,0]);for(let dt=1;dt<W;dt++)e.box(Bt+at*(I/2+.03),C+dt*G-.06,Lt+xt*(I/2+.03),Nt*1.02,.13,I+.1,Math.atan2(q,te),ag)}else for(let Ct=1;Ct<W;Ct++)o("b",Bt,Lt,[Bt,C+Ct*G,Lt,pt,Nt*.96,Ue(l)*4|0]);else for(let Ct=0;Ct<W;Ct++)Ue(l+rt*5.1+J*2.3+Ct*9.7)<(h==="apt"?.2:.1)&&!Zn(Bt+at*.6,Lt+xt*.6)&&o("a",Bt,Lt,[Bt+(nt[0]-X[0])/it*Nt*.36,C+Ct*G+.35,Lt+(nt[1]-X[1])/it*Nt*.36,pt])}St<et&&Ht(St,et,b[0])}else e.quad([X[0],C,X[1]],[nt[0],C,nt[1]],[nt[0],F,nt[1]],[X[0],F,X[1]],M,0,0,et,W-.001,mt);if(!Y&&it>1.2&&h!=="hut"&&!_){let at=Math.atan2(-(nt[1]-X[1]),nt[0]-X[0]),xt=(X[0]+nt[0])/2,pt=(X[1]+nt[1])/2,Nt=(Ht,J,Wt,Bt,Lt,At,se)=>o("x",xt,pt,[Ht,J,Wt,at,Bt,se,Lt,At]),St=(Ht,J)=>[X[0]+(nt[0]-X[0])*Ht/it+ft*J,X[1]+(nt[1]-X[1])*Ht/it+Mt*J];if(L&&Nt(xt-ft*.07,V-.03,pt-Mt*.07,it+.12,.11,.34,T<.6?0:4),h!=="shed"&&it>3&&Nt(xt+ft*.03,Math.max(Ne(xt,pt),R)-.2,pt+Mt*.03,it+.04,C-R+.55,.1,4),it>5&&Ue(l*1.3+rt*7.7)<.7){let Ht=St(.35+Ue(l+rt)*.3,.07);Nt(Ht[0],R,Ht[1],.11,F-R+.05,.11,T<.5?0:2),Nt(Ht[0],F-.22,Ht[1],.24,.22,.18,T<.5?0:2)}if(h==="apt"&&it>7&&Ue(l*2.1+rt)<.6)for(let Ht=1;Ht<W;Ht++)Nt(xt+ft*.02,C+Ht*G-.05,pt+Mt*.02,it,.13,.1,T<.5?3:0);if(rt===(T*7|0)%U&&(h==="apt"||h==="house"||h==="pub")&&it>4&&!x){let Ht=St(it*.5,.65),J=C+2.45;if(!Zn(Ht[0]+ft*.9,Ht[1]+Mt*.9)){Nt(Ht[0],J,Ht[1],h==="apt"?3:1.9,.14,1.35,3);for(let Wt of[-1,1]){let Bt=St(it*.5+Wt*(h==="apt"?1.35:.85),1.22);Nt(Bt[0],R-.1,Bt[1],.1,J-R+.1,.1,2)}}}}L&&e.quad([X[0],F,X[1]],[nt[0],F,nt[1]],[nt[0],V,nt[1]],[X[0],V,X[1]],M,0,0,1,1,[9,0])}};H(g,!1);let N=p.map(k=>{let Y=[];for(let rt=0;rt<k.length;rt+=2)Y.push([k[rt]/10,k[rt+1]/10]);return Y});N.forEach(k=>H(k,!1));let K=(k,Y,rt)=>{for(let X of[k,Y,rt])s.p.push(...X),s.uv.push((X[0]-be.x)/sn-n.i,1-((X[2]-be.z)/sn-n.j)),s.c.push(A.r,A.g,A.b,y?1:0)};if(y){let k=g;Math.hypot(k[1][0]-k[0][0],k[1][1]-k[0][1])<Math.hypot(k[2][0]-k[1][0],k[2][1]-k[1][1])&&(k=[k[1],k[2],k[3],k[0]]);let Y=.5,rt=k.map(([xt,pt])=>{let Nt=Math.hypot(xt-m,pt-E);return[xt+(xt-m)/Nt*Y,F,pt+(pt-E)/Nt*Y]}),X=Math.hypot(k[2][0]-k[1][0],k[2][1]-k[1][1]),nt=Math.hypot(k[1][0]-k[0][0],k[1][1]-k[0][1]),it=F+X*.2,et=Math.min(.5,X/2/nt),mt=[(k[0][0]+k[3][0])/2,(k[0][1]+k[3][1])/2],ft=[(k[1][0]+k[2][0])/2,(k[1][1]+k[2][1])/2],Mt=[mt[0]+(ft[0]-mt[0])*et,it,mt[1]+(ft[1]-mt[1])*et],at=[ft[0]+(mt[0]-ft[0])*et,it,ft[1]+(mt[1]-ft[1])*et];K(rt[0],rt[1],at),K(rt[0],at,Mt),K(rt[2],rt[3],Mt),K(rt[2],Mt,at),K(rt[1],rt[2],at),K(rt[3],rt[0],Mt)}else{let k=g.map(X=>new Gt(...X)),Y=N.map(X=>X.map(nt=>new Gt(...nt))),rt=[...g,...N.flat()];for(let X of fs.triangulateShape(k,Y)){let nt=X.map(et=>[rt[et][0],F,rt[et][1]]);(nt[1][0]-nt[0][0])*(nt[2][2]-nt[0][2])-(nt[1][2]-nt[0][2])*(nt[2][0]-nt[0][0])>0?K(nt[0],nt[2],nt[1]):K(...nt)}}if(h==="house"||h==="apt"){let k=h==="house"?1:Math.min(6,Math.max(2,w/90|0)),Y=g[1][0]-g[0][0],rt=g[1][1]-g[0][1],X=Math.hypot(Y,rt)||1,nt=Math.min(2.6,X*.7/k),it=y?F+.9:F;for(let et=0;et<k;et++){let mt=(et-(k-1)/2)*nt,ft=m+Y/X*mt,Mt=E+rt/X*mt;e.box(ft,it+.7,Mt-.5,1.3,.55,.55,0,Xh),e.quad([ft-.8,it+.15,Mt+1.1],[ft+.8,it+.15,Mt+1.1],[ft+.8,it+1,Mt-.1],[ft-.8,it+1,Mt-.1],Jb,0,0,1,1,[9,0])}h==="apt"&&w>180&&e.box(m+Y/X*0,F,E-3,3.2,2.3,3.6,Math.atan2(rt,Y),M)}else if(h==="pub"&&w>250)for(let k=0;k<Math.min(5,w/250);k++)e.box(m+(Ue(l+k)-.5)*6,F,E+(Ue(l+k+.5)-.5)*6,1.6,1.1,1.1,0,Tg);if(!_&&(h==="apt"||h==="house")){let k=(nt,it)=>[m+(Ue(l+nt)-.5)*it,E+(Ue(l+nt+.5)-.5)*it],Y=(nt,it,et,mt,ft,Mt,at=0)=>o("x",m,E,[nt[0],it,nt[1],at,et,Mt,mt,ft]),rt=Math.min(5,Math.sqrt(w)*.4),X=y?F+.8:F;{let nt=k(1,rt);Y(nt,X,.05,2.6,.05,2);for(let it=0;it<4;it++)Y(nt,X+1.5+it*.28,.9-it*.15,.03,.03,2,T*6)}if(S){for(let nt=0;nt<(h==="apt"?3:1);nt++){let it=k(3+nt,rt*1.6);Y(it,X,.8,.7,.8,0,T),Y(it,X+.7,.9,.06,.9,4,T)}if(h==="apt")for(let nt=0;nt<3;nt++){let it=k(9+nt,rt*1.8);Y(it,X,.16,.9,.16,1),Y(it,X+.9,.3,.08,.3,2)}}}t&&f&&xd.push([m,E,F])});for(let l of n.bm||[])n.group.remove(l),l.geometry.dispose();n.bm=[];let a=(l,c)=>{let h=new ae(l,c);h.castShadow=h.receiveShadow=!0,n.group.add(h),n.bm.push(h)};if(e.p.length&&a(e.geo(),ii),s.p.length){let l=new ye;l.setAttribute("position",new ne(s.p,3)),l.setAttribute("uv",new ne(s.uv,2)),l.setAttribute("rc",new ne(s.c,4)),l.computeVertexNormals(),a(l,n.rmat)}if(n.ao&&(n.group.remove(n.ao),n.ao.geometry.dispose(),n.near=n.near.filter(l=>l[0]!==n.ao)),i.p.length){let l=new ye;l.setAttribute("position",new ne(i.p,3)),l.setAttribute("color",new ne(i.c,4)),n.ao=new ae(l,t2),n.ao.renderOrder=1,n.group.add(n.ao),n.near.push([n.ao,500])}i2(n,r)}var t2=new on({color:16777215,vertexColors:!0,transparent:!0,depthWrite:!1,side:Oe,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),lg=new ze,cg=new pe,hg=new tt,ug=new tt,fg=new tt(0,1,0),e2=["#e4dccb","#d6ccb6","#efeae0","#cbbfa8"].map(tn),ld,dg,cd,n2=["#d9d3c6","#8d8f8c","#54595b","#c9c1b0","#a5a29a"].map(tn);function i2(n,t){if(!ld){let e=new Xn,i=tn("#ffffff"),s=tn("#8f8a80"),r=tn("#5a5f60");e.box(0,-.02,.6,1,.15,1.2,0,s),e.box(0,.12,1.15,1,.86,.09,0,i);for(let c of[-.485,.485])e.box(c,.12,.58,.03,.86,1.1,0,i);e.box(0,1.03,1.15,1,.045,.05,0,r),ld=e.geo();let o=new Xn,a=tn("#e9e9e4"),l=tn("#34383a");o.box(0,0,.24,.82,.56,.32,0,a),o.box(-.1,.06,.405,.46,.44,.012,0,l),o.box(-.28,-.1,.2,.04,.1,.36,0,l),o.box(.28,-.1,.2,.04,.1,.36,0,l),dg=o.geo()}if(!cd){let e=new Xn;e.box(0,0,0,1,1,1,0,tn("#ffffff")),cd=e.geo()}for(let[e,i]of n.dm||[])e.group.remove(i),e.near=e.near.filter(s=>s[0]!==i),i.dispose();n.dm=[];for(let[e,i]of t)for(let[s,r,o]of[["b",ld,420],["a",dg,190],["x",cd,400]]){let a=i[s];if(!a.length)continue;let l=new un(r,ii,a.length);a.forEach(([c,h,f,u,p,d,_,g],m)=>{if(s==="x"){l.setMatrixAt(m,cg.compose(hg.set(c,h,f),lg.setFromAxisAngle(fg,u),ug.set(p,_,g))),l.setColorAt(m,d.isColor?d:n2[d]);return}l.setMatrixAt(m,cg.compose(hg.set(c,h,f),lg.setFromAxisAngle(fg,u),ug.set(s==="b"?p:1,1,1))),s==="b"?l.setColorAt(m,e2[d]):l.setColorAt(m,Xh)}),l.computeBoundingSphere(),l.castShadow=s==="b",l.receiveShadow=!0,l.visible=!1,e.group.add(l),e.near.push([l,o]),n.dm.push([e,l])}}function Zn(n,t,e){for(let i of zr.get(Math.floor(n/30)+","+Math.floor(t/30))||[]){let s=0;for(let r=0,o=i.length-1;r<i.length;o=r++)i[r][1]>t!=i[o][1]>t&&n<(i[o][0]-i[r][0])*(t-i[r][1])/(i[o][1]-i[r][1])+i[r][0]&&(s^=1);if(s)return e?i.n:!0}return e?-1:!1}var sl=new Ke({polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});sl.customProgramCacheKey=()=>"ks-road"+!!Ot.fc.value;sl.onBeforeCompile=n=>{ni(n),Ds(n),Wa(n),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
totalEmissiveRadiance+=diffuseColor.rgb*headl(vGW);`)};var Qa={trunk:0,trunk_link:0,primary:0,primary_link:0,secondary:0,secondary_link:0,tertiary:1,tertiary_link:1,residential:1,unclassified:1,living_street:2,service:2,construction:3,track:3,path:3,footway:4,steps:4,pedestrian:4,cycleway:4,via_ferrata:4},$h={trunk:9,primary:8,secondary:7,tertiary:6,unclassified:5,residential:5,living_street:4,service:3},Cg=[];function Ka(n,t,e,i,s,r,o){let a=[t[0]];for(let u=1;u<t.length;u++){let p=t[u-1],d=t[u],_=Math.hypot(d[0]-p[0],d[1]-p[1]),g=Math.max(1,Math.ceil(_/5));if(!(_<.05))for(let m=1;m<=g;m++)a.push([p[0]+(d[0]-p[0])*m/g,p[1]+(d[1]-p[1])*m/g])}let l=a.length;if(l<2)return;let c=[0];for(let u=1;u<l;u++)c.push(c[u-1]+Math.hypot(a[u][0]-a[u-1][0],a[u][1]-a[u-1][1]));let h=c[l-1],f=n.p.length/3;for(let u=0;u<l;u++){let p=a[Math.max(0,u-1)],d=a[Math.min(l-1,u+1)],_=d[0]-p[0],g=d[1]-p[1],m=Math.hypot(_,g)||1;_/=m,g/=m;let E=1;if(u&&u<l-1){let R=a[u],v=[R[0]-p[0],R[1]-p[1]],T=Math.hypot(...v)||1;E=Math.min(1.6,1/Math.max(.5,Math.abs((v[0]*_+v[1]*g)/T)))}for(let R of[-1,0,1]){let v=a[u][0]-g*R*e*E,T=a[u][1]+_*R*e*E;n.p.push(v,(o?o(c[u]/h):Ne(v,T))+r,T),n.a.push(R*e,c[u],e,Math.min(c[u],h-c[u])),n.b.push(i,s)}if(u){let R=f+(u-1)*3;for(let v of[0,1])n.i.push(R+v,R+v+1,R+v+3,R+v+1,R+v+4,R+v+3)}}if(n.f)for(let u=0;u<l-1;u+=3){let p=f+u*3,d=f+Math.min(l-1,u+3)*3;n.f.push(p,p+2,d,p+2,d+2,d)}}function s2(n,t,e,i,s,r){let o=n.p.length/3;n.p.push(t,Ne(t,e)+r,e),n.a.push(0,0,i,0),n.b.push(s,1);for(let a=0;a<12;a++){let l=a/12*6.2832,c=t+Math.cos(l)*i,h=e+Math.sin(l)*i;n.p.push(c,Ne(c,h)+r,h),n.a.push(0,0,i,0),n.b.push(s,1),n.i.push(o,o+1+(a+1)%12,o+1+a)}}function r2(){let n=new Map,t=(s,r)=>{let o=ru(s,r),a=o.j*Hn+o.i;return n.has(a)||n.set(a,{p:[],a:[],b:[],i:[],f:[]}),n.get(a)},e=new Xn,i=s=>s[0]>be.x+3&&s[1]>be.z+3&&s[0]<be.x+Hn*sn-3&&s[1]<be.z+gi*sn-3;for(let[s,r,o,a,l,c,h,f]of Ee.r){let u=[];for(let R=0;R<f.length;R+=2){let v=[f[R]/10,f[R+1]/10];i(v)&&u.push(v)}if(u.length<2||a===2)continue;let p=u[u.length>>1],d=t(...p),_=l?3:Qa[s],g=s.replace("_link",""),m=$h[g]||1,E=.1+m*.014;if(Qa[s]<2&&(c||s==="residential")&&!l&&Ka(d,u,r/2+1.7,5,g==="tertiary"||g==="secondary"||Ue(f[0])<.22?2:1,.08),a===1){let R=u[0],v=u[u.length-1],T=Ne(...R),M=Ne(...v),x=Math.hypot(v[0]-R[0],v[1]-R[1]),b=F=>Math.max(T+(M-T)*F);Ka(d,u,r/2,_,o,.3,b);let O=-(v[1]-R[1])/x*r/2,C=(v[0]-R[0])/x*r/2;for(let F of[-1,1])for(let[W,w]of[[-.9,1.1]])e.quad([R[0]+O*F,T+W,R[1]+C*F],[v[0]+O*F,M+W,v[1]+C*F],[v[0]+O*F,M+w,v[1]+C*F],[R[0]+O*F,T+w,R[1]+C*F],Tg,0,0,1,1,[9,0]);continue}if(Ka(d,u,r/2,_,o,E),_<3)for(let R of[u[0],u[u.length-1]])s2(d,...R,r/2,2,E-.012);$h[g]>4&&Cg.push(u)}for(let[s,,r]of Ee.st){let o=[];for(let a=0;a<r.length;a+=2){let l=[r[a]/10,r[a+1]/10];i(l)&&o.push(l)}o.length>1&&Ka(t(...o[o.length>>1]),o,s==="river"?3.5:s==="canal"?1.6:.8,6,1,.07)}for(let[s,r]of n){let o=new ye;o.setAttribute("position",new ne(r.p,3)),o.setAttribute("ra",new ne(r.a,4)),o.setAttribute("rb",new ne(r.b,2)),o.setIndex(r.i),o.computeVertexNormals();let a=new ae(o,sl);a.receiveShadow=!0,ai[s].group.add(a);let l=new ye;for(let c in o.attributes)l.setAttribute(c,o.attributes[c]);l.setIndex(r.f),o.computeBoundingSphere(),l.boundingSphere=o.boundingSphere,ai[s].road=[a,o,l]}e.p.length&&We.add(new ae(e.geo(),ii))}var o2=(n,t)=>{let i=Ee.geo.k,s=r=>6378137*Math.asinh(Math.tan(r*Math.PI/180));return[(n-Ee.geo.lon)*Math.PI/180*6378137*i,-(s(t)-s(Ee.geo.lat))*i]};function a2(){let n=[];for(let[e,,i]of Ee.a){if(e!=="water"&&e!=="swimming_pool")continue;let s=[],r=1e9;for(let o=0;o<i.length;o+=2)s.push(new Gt(i[o]/10,i[o+1]/10)),r=Math.min(r,Ne(i[o]/10,i[o+1]/10));for(let o of fs.triangulateShape(s,[])){let a=o.map(c=>s[c]);(a[1].x-a[0].x)*(a[2].y-a[0].y)-(a[1].y-a[0].y)*(a[2].x-a[0].x)>0&&a.reverse();for(let c of a)n.push(c.x,Math.max(r,Ne(c.x,c.y))+.15,c.y)}}let t=new ye;t.setAttribute("position",new ne(n,3)),t.computeVertexNormals(),We.add(new ae(t,new Ma({color:4026758,specular:10070715,shininess:60,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6})))}var vd=null,Do=[];function l2(){let n=yd(Ee.t),t=(e,i,s,r)=>Do.push([e,i,s,r]);for(let e=0;e<n.length;e+=4){let i=n[e]/4,s=n[e+1]/4,r=n[e+2]/100,o=Ue(i*1.3+s*.7),a=n[e+3],l=i<-1500;t(i,s,r*(a?1:.95),a===1?o<.7?3:6:a===2?o<.55?7:8:l?o<.5?3:o<.8?4:1:o<.34?0:o<.58?1:o<.7?2:o<.86?4:3)}kr.forEach(e=>e.forEach(i=>{let s=Ee.b[i];if(!/house|apt|pub/.test(s[0]))return;let r=s[4],o=s[0]==="house"?5:10;for(let a=0;a<o;a++){let l=(Ue(i+a*7.1)*r.length/2|0)*2,c=(l+2)%r.length,h=Ue(i*1.7+a),f=a>=o*.45,u=f?1.5+Ue(i+a*3.3)*2.2:3.4+Ue(i+a*3.3)*4,p=r[l]/10,d=r[l+1]/10,_=r[c]/10-p,g=r[c+1]/10-d,m=Math.hypot(_,g)||1,E=Ue(i+a)<.5?-1:1,R=p+_*h+g/m*u*E,v=d+g*h-_/m*u*E,T=f?.9:2.3;if(Ue(i*2.3+a)<.25||Zn(R,v)||Zn(R+T,v)||Zn(R-T,v)||Zn(R,v+T)||Zn(R,v-T)||!yn.clear(R,v,f?.3:.5))continue;let M=Ue(i*5.1+a);t(R,v,f?.55+M*.6:.62+Ue(i+a*9)*.45,f?5:M<.1?6:M<.16?7:M<.23?8:M<.5?0:M<.74?1:M<.9?4:2)}}))}async function c2(){let[n,t,e,i]=await Promise.all([...["tr","tm","lf"].map(s=>Xa(`${oi?"s_":""}${s}.webp`,s!=="tm")),Jf("trees.bin")]);vd=y0({scene:We,wood:Do,tiles:Os,cellOf:Ja,ground:Ne,hs:Ue,small:oi,tr:n,tm:t,lf:e,bin:i}),lr="",rn()}var rl=[];function h2(){let n=new Xn,t=tn("#cfc3a8"),e=tn("#7d8588"),i=tn("#3a4043"),s=tn("#a9412f");for(let[a,l,c]of Ee.pt){let h=Ne(l,c);if(a==="street_lamp")n.box(l,h,c,.14,7,.14,0,e),n.box(l+.6,h+6.9,c,1.3,.12,.25,0,e);else if(a==="bus_stop"){let f=Ue(l);n.box(l,h+2.4,c,3.6,.15,1.6,f,i),n.box(l-1.6,h,c,.1,2.4,.1,f,e),n.box(l+1.6,h,c,.1,2.4,.1,f,e)}else a==="traffic_signals"?(n.box(l+4,h,c,.16,4.2,.16,0,e),n.box(l+4,h+3.2,c,.4,1.1,.35,0,i)):a==="pylon"?(n.box(l,h,c,1.1,14,1.1,0,e),n.box(l,h+14,c,.7,.5,6.4,0,e)):a==="tower"?(n.box(l,h,c,1.6,22,1.6,0,e),n.box(l,h+18,c,9,.4,.4,.4,e)):a==="antenna"?n.box(l,h,c,.7,28,.7,0,s):a==="storage_tank"&&n.box(l,h,c,9,6,9,.3,Xh)}for(let a of Ee.pl)if(a[4]==="fuel"){let l=Ne(a[2],a[3]);n.box(a[2],l+5,a[3],16,.8,9,.15,Xh);for(let c of[-5,5])n.box(a[2]+c,l,a[3],.5,5,.5,.15,e)}let r=new ae(n.geo(),ii);r.castShadow=!0,We.add(r);let o=h0(Xn,tn);for(let a of Ee.cb){let l=[];for(let p=0;p<a.length;p+=2){let d=a[p]/10,_=a[p+1]/10;l.push(new tt(d,Ne(d,_)+(p&&p<a.length-2?14:5),_))}if(l.length<2)continue;let c=l[0],h=l[l.length-1],f=new tt(h.z-c.z,0,c.x-h.x).normalize().multiplyScalar(2.8);for(let p of[-1,1]){let d=[];for(let v=1;v<l.length;v++)for(let T=0;T<=12;T++){let M=T/12,x=l[v-1].clone().lerp(l[v],M);x.y-=Math.sin(M*Math.PI)*l[v-1].distanceTo(l[v])*.018,x.addScaledVector(f,p),x.y=Math.max(x.y,Ne(x.x,x.z)+4),d.push(x)}We.add(new Mr(new ye().setFromPoints(d),new Ks({color:2238506})));let _=new ma;for(let v=1;v<d.length;v++)d[v].distanceTo(d[v-1])>.01&&_.add(new po(d[v-1],d[v]));let g=_.getLength(),m=Math.max(2,g/240|0),E=new un(o,ii,m*3),R=Math.atan2(h.z-c.z,h.x-c.x);E.frustumCulled=!1,We.add(E);for(let v=0;v<m*3;v++){let T=new Ln;T.rotation.y=-R,rl.push({c:T,cv:_,L:g,im:E,i:v,t:((v/3|0)/m+v%3*6.5/g)%1,s:p})}}let u=new Xn;for(let p=1;p<l.length-1;p++)u0(u,tn,l[p].x,Ne(l[p].x,l[p].z),l[p].z,Math.atan2(h.z-c.z,h.x-c.x));if(u.p.length){let p=new ae(u.geo(),ii);p.castShadow=!0,We.add(p)}}for(let a of Ee.pw){let l=[];for(let c=0;c<a.length;c+=2){let h=a[c]/10,f=a[c+1]/10;Math.abs(h)<4600&&Math.abs(f)<4600&&l.push(new tt(h,Ne(h,f)+18,f))}l.length>1&&We.add(new Mr(new ye().setFromPoints(l),new Ks({color:4870226,transparent:!0,opacity:.6})))}}function Pg(n){for(let t of rl)n&&(t.t=(t.t+n*5/t.L*t.s+1)%1),t.cv.getPoint(Math.min(.9999,Math.max(1e-4,t.t)),t.c.position),t.c.position.y-=1.75,t.c.updateMatrix(),t.im.setMatrixAt(t.i,t.c.matrix),t.im.instanceMatrix.needsUpdate=!0}var u2={day:{el:48.2,az:215,u0:.5947,sun:16774112,si:2.6,hc:14674677,gc:11576460,hi:2.15,top:4160703,bot:12835046,n:0,sc:16774368},dusk:{el:8.6,az:262,u0:.6064,sun:16753500,si:2.7,hc:13223132,gc:10849656,hi:1.75,top:4612239,bot:15777164,n:.35,sc:16756838},night:{el:40,az:150,sun:10335456,si:.75,hc:7373997,gc:3817289,hi:.85,top:660006,bot:2437708,n:1,sc:9414352}},Ig={day:[4.9,1.75,.74],dusk:[4.8,2.1,.9],night:[.95,.72,1.15]},f2={day:.8,dusk:.9,night:1.15},xs=q0(an,oi),qe,hd,d2=new wo(an);function Jh(){let n=ri==="map"||En==="drive",[t,e,i]=Ig[Yn];Ot.map.value=n?1:0,si.intensity=n?t:qe.si,Bo.intensity=n?e:qe.hi,Bo.groundColor.set(n&&Yn!=="night"?9077880:qe.gc),an.toneMapping=n?Ca:Bn,an.toneMappingExposure=i;let s=En==="drive";We.fog.near=s?120:9e3,We.fog.far=s?qe.n===1?5200:9500:34e3,bd(),rn()}var Za;function p2(){if(Za)return Za;let n=document.createElement("canvas");n.width=1024,n.height=64;let t=n.getContext("2d");for(let e=0,i=0;i<1024;e++){let s=18+Ue(e)*60,r=14+Ue(e+.5)*42,o=Ue(e+.2);if(t.fillStyle=o<.3?"#3c4a2a":["#b9ab90","#a39a88","#8f8672"][e%3],t.fillRect(i,64-r*(o<.3?.7:1),s,r),o>=.3){t.fillStyle="#37393a";for(let a=4;a<s-6;a+=9)for(let l=5;l<r-8;l+=10)t.fillRect(i+a,64-r+l,5,5)}i+=s+Ue(e+.9)*14}return Za=new Jn(n),Za.colorSpace=je,Za}function jh(){$a.uniforms.hd.value=1;let n=new ls,t=new ae(new Yi(40,32,20),$a),e=new ae(new Mi(39,24),new on({color:qe.n===1?723982:4867646}));e.rotation.x=-Math.PI/2,e.position.y=-1.2;let i=new ae(new Ni(37,37,11,40,1,!0),new on({map:p2(),color:qe.n===1?1711138:16777215,side:Nn,transparent:!0}));i.position.y=4,n.add(t,e,i);let s=an.toneMapping;an.toneMapping=Bn;let r=hd;hd=d2.fromScene(n,.01,.1,100),an.toneMapping=s,$a.uniforms.hd.value=0,Or.userData.env(hd.texture),r?.dispose()}function Qh(n){Yn=n,qe=u2[n],si.color.set(qe.sun),Bo.color.set(qe.hc),Ot.top.value.set(qe.top),Ot.bot.value.set(qe.bot),Ot.sunC.value.set(qe.sc),We.fog.color.set(qe.bot),pd.night.value=qe.n;let t=qe.el*Math.PI/180,e=qe.az*Math.PI/180;qe.d=new tt(Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)),Ot.sunD.value.copy(qe.d),lr="",Br("time",n),Ot.sk.value=0,Jh(),jh(),Ot.sk.value=0,qe.u0&&v0(n).then(i=>{Yn===n&&(Ot.sky.value=i,Ot.su.value=qe.u0-qe.az/360,Ot.sk.value=1,jh(),rn())}).catch(()=>{}),rn()}var lr="",Yn="day",m2=n=>Math.hypot(Math.max(0,Math.abs(we.position.x-n.x)-sn/2),Math.max(0,Math.abs(we.position.z-n.z)-sn/2),Math.max(0,we.position.y-n.y-60)),g2=new tt;function x2(){let n=En==="drive"?g2.set(Bi.position.x+Math.sin(Xe.actor.foot?Xe.cam.s.yaw:Xe.actor.h)*(Xe.actor.foot?25:42),0,Bi.position.z+Math.cos(Xe.actor.foot?Xe.cam.s.yaw:Xe.actor.h)*(Xe.actor.foot?25:42)):ol(),t=En==="drive"?88:Math.min(1500,Math.max(90,we.position.distanceTo(n)*.9)),e=Math.pow(2,Math.ceil(Math.log2(t)*2)/2),i=e/6,s=[Math.round(n.x/i),Math.round(n.z/i),e|0].join();if(s===lr)return;lr=s;let r=si.shadow.camera;r.left=r.bottom=-e,r.right=r.top=e,r.near=10,r.far=6e3,r.updateProjectionMatrix(),si.target.position.set(Math.round(n.x/i)*i,Ne(n.x,n.z),Math.round(n.z/i)*i),si.position.copy(si.target.position).addScaledVector(qe.d,3e3),si.shadow.normalBias=e/700,an.shadowMap.needsUpdate=!0}var fn=new Ih(we,an.domElement);fn.enableDamping=!0;fn.dampingFactor=.09;fn.maxPolarAngle=1.5;fn.minDistance=25;fn.maxDistance=14e3;fn.zoomToCursor=!0;fn.addEventListener("change",()=>rn(2));fn.addEventListener("start",()=>{Ti=null,Vo()});var En="fly",Ti=null,ol=()=>En==="drive"?Bi.position:fn.target;function cl(n,t,e=260,i=32,s=null,r=1900){En==="drive"&&hl("fly");let o=s===null?Math.atan2(we.position.x-fn.target.x,we.position.z-fn.target.z):s*Math.PI/180,a=i*Math.PI/180,l=new tt(n,Ne(n,t)+5,t);Ti={t0:performance.now(),ms:matchMedia("(prefers-reduced-motion: reduce)").matches?1:r,a:we.position.clone(),b:l.clone().add(new tt(Math.sin(o)*Math.cos(a),Math.sin(a),Math.cos(o)*Math.cos(a)).multiplyScalar(e)),c:fn.target.clone(),d:l},rn()}var Or=E0(),Bi=new Ln,yn=null,Xe=null,tu=null,No=null,Go={};Or.visible=!1;We.add(Or);var kh=new Map;function v2(){for(let n of Ee.cr){let t=yn.road(n[0]/10,n[1]/10,n[2]/100);if(!t||t.s.w.k==="service"||t.d<.6||t.d>t.s.w.w/2)continue;let e=(t.s.w.w/2+.42)/t.d;n[0]=Math.round((t.px+(n[0]/10-t.px)*e)*10),n[1]=Math.round((t.pz+(n[1]/10-t.pz)*e)*10)}for(let n of Ee.cr){let[t,e,i]=n,s=Math.floor(t/80)+","+Math.floor(e/80);kh.has(s)||kh.set(s,[]),kh.get(s).push([t/10,e/10,i/100,n])}}function _2(n){let t=n[3].m;if(!t)return null;let[e,i]=t[0],s=new pe,r=new tt,o=new ze,a=new tt,l=new re;e.getMatrixAt(i,s),s.decompose(r,o,a),e.getColorAt(i,l);for(let[c,h]of t)c.setMatrixAt(h,s.makeScale(0,0,0)),c.instanceMatrix.needsUpdate=!0;return lr="",rn(),{scale:a,color:l,kind:a.z<.95?0:a.y>1.1?2:1}}function y2(n,t){let e=1e9,i=[n,t,0];for(let s of Cg)for(let r=1;r<s.length;r++){let[o,a]=s[r-1],[l,c]=s[r],h=l-o,f=c-a,u=h*h+f*f;if(!u)continue;let p=Math.max(0,Math.min(1,((n-o)*h+(t-a)*f)/u)),d=o+h*p,_=a+f*p,g=Math.hypot(d-n,_-t);g<e&&(e=g,i=[d,_,Math.atan2(h,f)])}return i}function hl(n){if(n!==En){if(n==="drive"&&au&&Td(!1),En=n,Br("nav",n),document.body.classList.toggle("drive",n==="drive"),document.body.classList.toggle("open",n!=="drive"&&innerWidth>=760),al(),Ti=null,Vo(),n==="drive"){let[t,e,i]=y2(fn.target.x,fn.target.z),s=yn.road(t,e,i);if(s&&!s.s.w.one){let r=Math.min(2,s.s.w.w*.2);t-=Math.cos(i)*r,e+=Math.sin(i)*r}fn.enabled=!1,No=ri,iu("map"),Xe.start(t,e,i),he("#info").hidden=!0,an.domElement.focus?.(),document.activeElement?.blur?.()}else{fn.enabled=!0,fn.target.copy(Bi.position);{let t=Xe.actor.h;we.position.set(Bi.position.x-Math.sin(t)*160,Bi.position.y+110,Bi.position.z-Math.cos(t)*160)}Xe.stop(),No&&iu(No),No=null}yn.set(n==="drive"),tu.set(n==="drive"),el.set(n==="drive"),n!=="drive"&&(vn.step(.1,we,null,600,!1),tl.off(),eu.pts.visible=!1),vn.cut(),xs.cut(),Jh(),al(),lr="",rn()}}function M2(n,t){let e=Xe.update(n,(qe.n===1?.16:Yn==="dusk"?.75:1)*(1-.4*vn.s.ov)),i=Math.hypot(e.u,e.v);tu.step(n,e,t),yn.step(n,e.u,t),el.step(t,n,e,(r,o,a)=>Xe.hitFx(r,"prop",o,a)),w2(n,t),rn(2);let s=Math.round(i*3.6);s!==pg&&(he("#speed").textContent=pg=s)}var pg=0;addEventListener("keydown",n=>{/INPUT|SELECT/.test(n.target.tagName)||(Go[n.code]=1,En==="drive"&&/Arrow|Space/.test(n.code)&&n.preventDefault(),rn())});addEventListener("keyup",n=>{Go[n.code]=0});addEventListener("blur",()=>{for(let n in Go)Go[n]=0});var vn=$0({world:{height:(n,t)=>Xe.world.height(n,t)},small:oi,depth:xs.depth,iP:xs.iP}),tl=Y0(an,We,ll,oi),eu=null,el=null,mg=-1,Us={X:0,Y:0,Z:0,nx:0,ny:1,nz:0};ll.userData.mirror=!0;Or.traverse(n=>n.userData.mirror=!0);var kn=(...n)=>new tt(...n),ud={day:{S:kn(.002,.008,.016),H:kn(1.03,1,.955),G:kn(1,1,1),con:.26,sat:1.1},dusk:{S:kn(.016,.008,.03),H:kn(1.07,.985,.9),G:kn(1,1,1),con:.25,sat:1.14},night:{S:kn(.002,.008,.022),H:kn(.97,1,1.06),G:kn(1,1,1),con:.24,sat:1.04},rain:{S:kn(.004,.012,.018),H:kn(.965,1,1.02),G:kn(1,1,1),con:.22,sat:.9},fog:{S:kn(.014,.018,.022),H:kn(.98,1,1),G:kn(1,1,1),con:.1,sat:.82}},Hh={S:kn(),H:kn(),G:kn(),con:0,sat:1},b2=new re,Lg=new re,Dg=new re,HT=new Gt;function bd(){let n=vn.s,t=n.ov,e=En==="drive",[i,s,r]=ri==="map"||e?Ig[Yn]:[qe.si,qe.hi,.74],o=qe.n===1,a=(d,_,g)=>{if(d.set(_),!t)return d;let m=(d.r*.3+d.g*.55+d.b*.15)*g;return d.lerp(b2.setRGB(m*.95,m,m*1.06),t*.94)};if(a(Ot.top.value,qe.top,1),a(Ot.bot.value,qe.bot,o?1.55:Yn==="dusk"?.62:.8),a(Bo.color,qe.hc,1),si.intensity=i*(1-.93*t)+n.flash*3*t,Bo.intensity=s*(1+(o?.45:Yn==="dusk"?.02:.12)*t)+n.flash*2,Ot.si.value=Math.max(.05,si.intensity),Ot.cs.value=e&&!oi?{day:.5,dusk:.25,night:0}[Yn]*(1-t):0,We.fog.color.copy(Ot.bot.value),e){let d=n.fog,_=o?5200:9500,g=d>.22?1500*Math.pow(340/1500,(d-.22)/.78):_*Math.pow(1500/_,d/.22);We.fog.far=g,We.fog.near=Math.min(120,g*.04)}an.toneMappingExposure=r,Xe?.sunOn((o?.16:.5)*(1-t));let l=n.fog>.22?(n.fog-.22)/.78:0,c=ud[Yn],h=ud.rain,f=ud.fog,u=(d,_,g)=>(d+(_-d)*t*.75)*(1-l)+g*l;for(let d of["S","H","G"])Hh[d].set(u(c[d].x,h[d].x,f[d].x),u(c[d].y,h[d].y,f[d].y),u(c[d].z,h[d].z,f[d].z));Hh.con=u(c.con,h.con,f.con),Hh.sat=u(c.sat,h.sat,f.sat),vn.am.fromArray(o?[.3,.34,.4]:Yn==="dusk"?[.56,.54,.56]:[.74,.78,.82]),Lg.copy(Ot.bot.value).multiplyScalar(.78),Dg.copy(Ot.sunC.value).multiplyScalar({day:.3,dusk:.62,night:.03}[Yn]*(1-.95*t));let p=Math.round(t*2);p!==mg&&(mg=p,jh())}var S2=()=>{let n=vn.s,t=n.fog>.22?(n.fog-.22)/.78:0;return{day:6e-4,dusk:.0016,night:.0022}[Yn]*(1-t)+.0045*n.rain+.02*t};function E2(n){if(n===1)return Qh({day:"dusk",dusk:"night",night:"day"}[Yn]);Sd({clear:"rain",rain:"fog",fog:"clear"}[vn.s.k])}function Sd(n,t){vn.set(n,t),Br("weather",n),cr({clear:"מתבהר",rain:"יורד גשם. הכביש רטוב ומחליק יותר",fog:"יורד ערפל"}[n],3500),rn()}function w2(n,t){let e=Xe.actor,i=Xe.world;vn.step(n,we,e,an.domElement.height,En==="drive"),i.wet=vn.s.wet,i.rain=vn.s.rain,vn.moved&&bd();let s=Math.sin(e.h),r=Math.cos(e.h),o=Bi.position.x,a=Bi.position.z,l=(g,m)=>i.height(o+s*g+r*m,a+r*g-s*m),c=l(14,0),h=l(-4,0),f=l(3,3),u=l(3,-3),p=(h-c)/18,d=(u-f)/6,_=1-Math.exp(-n*6);Us.X=o,Us.Z=a,Us.Y=l(0,0)-.02,Us.nx+=(s*p+r*d-Us.nx)*_,Us.nz+=(r*p-s*d-Us.nz)*_,Us.ny=1}var Ng=[...new Set(Ee.pl.map(n=>n[1]))],Fr=new Set(Ng.filter(n=>n!=="אוכל"&&n!=="מבנים")),T2=he("#labels"),or=null,nl=!0,A2={שכונות:5,"שירותי ציבור":4,"תיירות וטבע":4,קניות:2,תעשייה:3,חינוך:2,"פארקים וספורט":2},Ji=Ee.pl.map(([n,t,e,i,s])=>({n,c:t,x:e,z:i,t:s,y:0,p:(A2[t]||1)+(/bus_station|townhall|mall|museum/.test(s)?4:0)}));function R2(){for(let t of Ji){let e=5;for(let s of xd)Math.hypot(s[0]-t.x,s[1]-t.z)<45&&(e=Math.max(e,s[2]-Ne(t.x,t.z)+3));t.y=Ne(t.x,t.z)+e;let i=t.e=document.createElement("button");i.className="lb",i.textContent=t.n,i.tabIndex=-1,i.onclick=()=>Ed(t),T2.append(i)}let n=he("#cats");for(let t of Ng){let e=document.createElement("button");e.className="chip",e.append(t,Object.assign(document.createElement("i"),{textContent:Ji.filter(i=>i.c===t).length})),e.setAttribute("aria-pressed",Fr.has(t)),e.onclick=()=>{Fr.has(t)?Fr.delete(t):Fr.add(t),e.setAttribute("aria-pressed",Fr.has(t)),_d(),rn()},n.append(e)}_d()}function Ed(n){if(En==="drive"){yn.setDest(n),document.body.classList.remove("open"),he("#q").blur();return}or=n,cl(n.x,n.z,n.c==="שכונות"?700:230),he("#info").hidden=!1,he("#info b").textContent=n.n,he("#info span").textContent=n.c,innerWidth<760&&document.body.classList.remove("open")}var fd=n=>n.replace(/["'״׳\-־]/g,"").replace(/קריית/g,"קרית").toLowerCase();function _d(){let n=fd(he("#q").value.trim()),t=he("#list");t.textContent="";let e=Ji.filter(i=>n?fd(i.n).includes(n):Fr.has(i.c)).sort((i,s)=>s.p-i.p||i.n.localeCompare(s.n,"he"));n&&(e=e.concat(Ee.sr.filter(i=>fd(i[0]).includes(n)).map(([i,s,r])=>({n:i,c:"רחוב",x:s,z:r}))));for(let i of e.slice(0,250)){let s=document.createElement("button");s.append(Object.assign(document.createElement("span"),{textContent:i.n}),Object.assign(document.createElement("small"),{textContent:i.c})),s.onclick=()=>Ed(i);let r=document.createElement("li");r.append(s),t.append(r)}e.length||(t.innerHTML='<li class="none">לא נמצא מקום או רחוב בשם הזה במפה.</li>')}var Ns=new tt,dd=[];function C2(){dd.length=0;let n=innerWidth,t=innerHeight,e=[],i=zg+26;if(En==="drive"){for(let r of Ji)r.s&&(r.e.style.display="none",r.s=r.v=!1);yn.drawPins(nl,i);return}if(nl)for(let r of Ji){if(r.v=!1,!Fr.has(r.c)&&r!==or)continue;Ns.set(r.x,r.y,r.z);let o=Ns.distanceTo(we.position);o>1500+r.p*900&&r!==or||(Ns.project(we),!(Ns.z>1||Math.abs(Ns.x)>1||Math.abs(Ns.y)>1||(1-Ns.y)*t/2<i)&&e.push([r===or?1e9:r.p*1e3-o,r,(Ns.x+1)*n/2,(1-Ns.y)*t/2]))}else for(let r of Ji)r.v=!1;e.sort((r,o)=>o[0]-r[0]);let s=0;for(let[,r,o,a]of e){if(s>45)break;let l=r.n.length*3.6+12;dd.some(c=>Math.abs(c[0]-o)<c[2]+l&&Math.abs(c[1]-a)<25)||(dd.push([o,a,l]),s++,r.v=!0,r.e.style.transform=`translate(${o.toFixed(1)}px,${a.toFixed(1)}px) translate(-50%,-100%)`,r.e.classList.toggle("on",r===or))}for(let r of Ji)r.s!==r.v&&(r.e.style.display=r.v?"block":"none",r.s=r.v)}var au=!1,Bs=null,Oh=new Tr,ar=new ha(new ye,new Ks({color:16734774,depthTest:!1}));ar.visible=!1;ar.frustumCulled=!1;We.add(ar);function P2(n){let t=n[4],e=[],i=1e9,s=-1e9;for(let a=0;a<t.length;a+=2){let l=Ne(t[a]/10,t[a+1]/10);i=Math.min(i,l),s=Math.max(s,l)}let r=(i+s)/2,o=r+Zh(n)+.8;for(let a=0;a<t.length;a+=2){let l=(a+2)%t.length,c=[t[a]/10,t[a+1]/10],h=[t[l]/10,t[l+1]/10];for(let f of[r,o])e.push(c[0],f,c[1],h[0],f,h[1]);e.push(c[0],r,c[1],c[0],o,c[1])}ar.geometry.dispose(),ar.geometry=new ye,ar.geometry.setAttribute("position",new ne(e,3)),ar.visible=!0,rn()}function ul(){let n=Bs===null?null:Ee.b[Bs];he("#ed-pick").hidden=!!n,he("#ed-row").hidden=!n;let t=Object.keys(ui).length;if(he("#ed-n").textContent=t?`${t===1?"תיקון אחד שמור":t+" תיקונים שמורים"} בדפדפן`:"עוד אין תיקונים",he("#ed-save").disabled=he("#ed-reset").disabled=!t,n){he("#fl").textContent=ui[_s(n)]||Yh(n),he("#ed-src").textContent=ui[_s(n)]?"תוקן על ידך":["הערכה","גובה ידוע מהמפה","לפי בניין זהה בעיר"][n[2]];let e=Ug().length,i=he("#ed-all");i.hidden=!vs&&!e,i.textContent=vs?`ביטול השינוי ב־${vs.length} הבניינים`:e===1?"להחיל גם על בניין דומה בסביבה":`להחיל גם על ${e} בניינים דומים בסביבה`,P2(n)}else ar.visible=!1,rn()}function wd(n){vs=null;let t=Ee.b[Bs];if(Vf.has(t[6])||Dh[t[6]])return cr("המבנה הזה עוצב לפי תמונה, ולכן הגובה שלו קבוע.");n=Math.max(1,Math.min(25,n)),n===Yh(t)?delete ui[_s(t)]:ui[_s(t)]=n,nu(),ou(ru(t[4][0]/10,t[4][1]/10).bm&&ai.find(e=>kr[e.id].includes(Bs))),lr="",ul()}var gg=n=>{let t=n[4],e=0;for(let i=0,s=t.length-2;i<t.length;s=i,i+=2)e+=t[s]*t[i+1]-t[i]*t[s+1];return Math.abs(e)/200},xg=n=>{let t=n[4],e=0,i=0;for(let s=0;s<t.length;s+=2)e+=t[s],i+=t[s+1];return[e/t.length/5,i/t.length/5]},vs=null;function Ug(){let n=Ee.b[Bs],t=gg(n),[e,i]=xg(n),s=ui[_s(n)]||Yh(n),r=[];for(let o of kr)for(let a of o){let l=Ee.b[a];if(a===Bs||l[2]||l[0]!==n[0]||ui[_s(l)]||Yh(l)===s)continue;let c=gg(l),[h,f]=xg(l);c>t*.7&&c<t*1.4&&Math.hypot(h-e,f-i)<250&&r.push(a)}return r}function vg(n){let t=new Set(n);ai.forEach(e=>{kr[e.id].some(i=>t.has(i))&&ou(e)}),lr=""}function nu(){try{localStorage.setItem("ks-floors",JSON.stringify(ui))}catch{cr("הדפדפן לא מאפשר לשמור תיקונים. אפשר להעתיק אותם.")}}function Td(n){au=n,n&&(hl("fly"),Vo(),he("#info").hidden=!0,or=null),Bs=null,he("#edit").setAttribute("aria-pressed",n),he("#editor").hidden=!n,ul()}var Gh=null;an.domElement.addEventListener("pointerdown",n=>{Gh=[n.clientX,n.clientY]});an.domElement.addEventListener("pointerup",n=>{if(!au||!Gh||Math.hypot(n.clientX-Gh[0],n.clientY-Gh[1])>6)return;Oh.setFromCamera(new Gt(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),we),Oh.far=6e3;let t=Oh.intersectObjects(ai.flatMap(s=>s.bm||[]),!1)[0];if(!t)return;let e=Oh.ray.direction,i=-1;for(let s of[.05,.3,.7,1.2])if((i=Zn(t.point.x+e.x*s,t.point.z+e.z*s,!0))>=0)break;i>=0&&(Bs=i,vs=null,ul())});he("#edit").onclick=()=>Td(!au);he("#ed-x").onclick=()=>Td(!1);he("#up").onclick=()=>wd(+he("#fl").textContent+1);he("#dn").onclick=()=>wd(+he("#fl").textContent-1);he("#ed-all").onclick=()=>{if(vs){let n=vs;vs=null;for(let t of n)delete ui[_s(Ee.b[t])];nu(),vg(n)}else{let n=Ug(),t=+he("#fl").textContent;for(let e of n)ui[_s(Ee.b[e])]=t;nu(),vg(n),vs=n}ul()};he("#ed-reset").onclick=()=>{let n=he("#ed-reset");if(!n.dataset.sure){n.dataset.sure=1,n.textContent="למחוק הכול? לחצו שוב",setTimeout(()=>{delete n.dataset.sure,n.textContent="מחיקת הכול"},4e3);return}ui={},vs=null,nu(),ai.forEach(t=>ou(t)),ul()};he("#ed-save").onclick=async()=>{try{await navigator.clipboard.writeText("תיקוני גובה לקריית שמונה: "+JSON.stringify(ui)),cr("התיקונים הועתקו. אפשר להדביק אותם בשיחה עם Claude.")}catch{cr("הדפדפן לא אפשר להעתיק.")}};var Oo=null,Vo=()=>{Oo&&(clearTimeout(Oo),Oo=null,he("#tour").setAttribute("aria-pressed",!1),he("#tour").textContent="סיור אוטומטי")};function I2(){if(Oo)return Vo();hl("fly");let t=[/תחנה מרכזית/,/עיריית/,/היכל התרבות/,/טגארט/,/שוק עירוני/,/הזהב/,/דנציגר/,/ביג/,/רכבל|מצוק רמים-אתר/,/אזור תעשיה צפוני/,/אצטדיון/,/לתולדות העיר/,/מוזיאון תל חי/,/האריה השואג/].map(s=>Ji.find(r=>s.test(r.n))).filter(Boolean),e=0;he("#tour").setAttribute("aria-pressed",!0),he("#tour").textContent="עצירת הסיור";let i=()=>{if(e>=t.length)return Vo();let s=t[e++];or=s,he("#info").hidden=!1,he("#info b").textContent=s.n,he("#info span").textContent=s.c,cl(s.x,s.z,290,30,20+e*47,3600),Oo=setTimeout(i,6800)};Oo=1,i()}function Br(n,t){document.querySelectorAll(`[data-${n}]`).forEach(e=>e.setAttribute("aria-pressed",e.dataset[n]===t))}var _g;function cr(n,t=7e3){let e=he("#note");e.textContent=n,e.hidden=!1,clearTimeout(_g),_g=setTimeout(()=>e.hidden=!0,t)}document.querySelectorAll("[data-time]").forEach(n=>n.onclick=()=>Qh(n.dataset.time));document.querySelectorAll("[data-weather]").forEach(n=>n.onclick=()=>Sd(n.dataset.weather));document.querySelectorAll("[data-nav]").forEach(n=>n.onclick=()=>hl(n.dataset.nav));function iu(n){if(qh&&n==="sat"&&En==="drive"&&(n="map"),n===ri)return Jh();ri=n,Br("ground",ri),he("#esri").hidden=ri!=="sat"||qh;for(let t of ai)t.retry=0;Jh()}document.querySelectorAll("[data-ground]").forEach(n=>n.onclick=()=>{No=n.dataset.ground,iu(No)});he("#q").oninput=_d;he("#tour").onclick=I2;he("#lbl").onclick=n=>{nl=!nl,n.currentTarget.setAttribute("aria-pressed",nl),rn()};he("#home").onclick=()=>{Vo(),Fg(1800)};he("#x").onclick=()=>{or=null,he("#info").hidden=!0,rn()};he("#menu").onclick=()=>{let n=document.body.classList.toggle("open");he("#menu").setAttribute("aria-expanded",n)};he("#about").onclick=()=>he("#dlg").showModal();he("#north").onclick=()=>{if(En==="fly"){let n=we.position.distanceTo(fn.target);cl(fn.target.x,fn.target.z,n,45,0,700)}};var Fg=n=>cl(-600,-100,3300,27,118,n),zg=100;function al(){zg=he("#bar").getBoundingClientRect().bottom,an.setSize(innerWidth,innerHeight),we.aspect=innerWidth/innerHeight,En!=="drive"&&(we.fov=50);let n=innerWidth>=760&&document.body.classList.contains("open")?166:0;n?we.setViewOffset(innerWidth,innerHeight,n,0,innerWidth,innerHeight):we.clearViewOffset(),we.updateProjectionMatrix(),rn()}addEventListener("resize",al);var yg=0,Mg=0,Uo={frames:0,ms:0};function Og(n){requestAnimationFrame(Og),Bg(n)}function Bg(n){let t=n-yg,e=Math.min(.1,t/1e3||.016);if(yg=n,Ti){let l=Math.min(1,(n-Ti.t0)/Ti.ms),c=l<.5?4*l**3:1-(-2*l+2)**3/2;we.position.lerpVectors(Ti.a,Ti.b,c),fn.target.lerpVectors(Ti.c,Ti.d,c),we.position.y+=Math.sin(c*Math.PI)*Math.min(500,Ti.a.distanceTo(Ti.b)*.12),l>=1&&(Ti=null),rn()}if(En==="drive")M2(e,n),xs.pace(t);else{let l=Ne(we.position.x,we.position.z)+4;fn.update(),we.position.y<l&&(we.position.y=l)}if(n-Mg>180&&(Mg=n,Kb()),rl.length&&we.position.distanceTo(rl[0].c.position)<2600&&(Pg(e),rn(1)),Wh<=0)return;Wh--;let s=we.position.y-Ne(we.position.x,we.position.z);we.near=En==="drive"?Xe.cam.s.near||.5:Math.max(.6,Math.min(30,s*.06)),we.updateProjectionMatrix(),ll.position.copy(we.position),$a.uniforms.tm.value=Ot.time.value=n/1e3;let r=(En==="drive"?.5:1)*(oi?.65:1),o=we.position;for(let l of ai){let c=m2(l),h=Math.hypot(o.x-l.x,o.z-l.z,o.y-l.y);for(let[f,u]of l.near)f.visible=c<u*r;for(let f of l.lit)f.visible=f.visible&&qe.n>.2;l.road&&(l.road[0].geometry=c<420?l.road[1]:l.road[2])}for(let l of Os){let c=Math.hypot(Math.max(0,Math.abs(o.x-l.x)-Ho/2),Math.max(0,Math.abs(o.z-l.z)-Ho/2),Math.max(0,o.y-l.y-30));if(l.group.visible=c<2400,l.wood){let h=l.wood;h.visible=c<6500*r,h.geometry.instanceCount=Math.ceil(h.userData.n*(c<1e3*r?1:c<2600*r?.6:.35)),h.castShadow=c<260}if(l.group.visible){for(let[h,f]of l.near)h.visible=c<f*r;if(l.swap)for(let[h,f,u,p]of l.swap)h.geometry=c<f?u:p}}vd?.(o,qe.d),x2(),En==="drive"&&(eu.step(n,we,an.domElement.height,Xe.ride.obj,Xe.ride.v,yn.T_,xs.lite<2,vn.s.rain*.45+vn.s.fog*.9),vn.s.wet>.03&&!oi?(tl.k=[.42,.34,.25][xs.lite],(xs.avg<27||Uo.frames&1||!Ot.refK.value)&&tl.render(we,Us,n,vd?.near,Os)):tl.off());let a=performance.now();En==="drive"?Object.assign(Uo,xs.render(We,we,{exposure:f2[Yn],blur:Math.min(1,Math.max(0,(Math.hypot(Xe.actor.u,Xe.actor.v)-9)/18))*.42,car:Bi,night:qe.n===1,dusk:Yn==="dusk",sun:si,density:S2(),scatter:Dg,ambient:Lg,mist:vn.s.fog,lamps:eu.near8,sunny:vn.s.ov<.5&&qe.n<1,lens:vn.s.rain*(Xe.cam.s.mode===2?.8:.14),grade:Hh,over:vn.s.rain>.02?vn.stage:null,res:vn.res})):an.render(We,we),Uo.ms=performance.now()-a,Uo.frames++,C2(),he("#north i").style.transform=`rotate(${Math.atan2(we.position.x-ol().x,we.position.z-ol().z)}rad)`}var bg=Promise.race([ko(Eg(15,be.tx+4,be.ty+4),!0).then(()=>!0,()=>!1),new Promise(n=>setTimeout(n,9e3,!1))]),Vh=self.claude?.hot,L2=new Promise(n=>{Vh?.ready?Vh.ready(t=>n(t||{})):n(Vh?.data||{}),setTimeout(n,1500,{})});(async()=>{let n=async a=>{he("#load span").textContent=a,await new Promise(l=>setTimeout(l,20))};await n("פורש את השטח"),gs=await ko(Ee.tiny||Ee.s2),Ee.tiny&&ko(Ee.s2).then(a=>{gs=a,md++,rn()}).catch(()=>{}),Xb(),await Wb(),await n("סולל רחובות"),r2(),a2(),await n("מקים מבנים"),Qb(),yn=T0({D:Ee,G:be,CS:sn,NX:Hn,NY:gi,ground:Ne,hit:Zn,cells:zr,scene:We,camera:we,car:Bi,places:Ji,ribbon:Ka,wake:rn,note:cr,KIND:Qa,hs:Ue,heightOf:Zh,small:oi,wallM:ii,Buf:Xn,C:tn,parkedGeo:Nr(),trafficMat:Co(!0)}),await n("שותל עצים"),l2(),h2(),n0({Buf:Xn,C:tn,ground:Ne,scene:We,wallM:ii,geo:o2,U:pd}),c0({D:Ee,Buf:Xn,C:tn,ground:Ne,scene:We,wallM:ii,wood:Do,hit:Zn,clear:yn.clear}),o0({D:Ee,Buf:Xn,C:tn,ground:Ne,scene:We,wallM:ii,wood:Do,hit:Zn,clear:yn.clear});let t,e=r0({D:Ee,Buf:Xn,C:tn,ground:Ne,hs:Ue,wood:Do,tiles:Os,cellOf:Ja,wallM:ii,clear:yn.clear});await n("מסדר רחובות"),v2();{let a=(c,h)=>{let f=yn.nearSeg(c,h);return f?{x:f[0],z:f[1],a:f[2],w:f[3],one:f[4].w.one}:{x:c,z:h,a:0,w:6,one:0}},l=R0({D:Ee,ground:Ne,hit:Zn,cells:zr,road:yn.road,wood:Do,rails:e,parked:[...kh.values()].flat(),hs:Ue,X0:be.x+20,Z0:be.z+20,X1:be.x+Hn*sn-20,Z1:be.z+gi*sn-20});l.near=a,l.doors=yn.doors,l.movers.push(yn.movers),Xe=V0({scene:We,camera:we,dom:an.domElement,world:l,car:Or,me:Bi,keys:Go,touch:yn.input,small:oi,L:Ot,note:cr,sunDir:()=>qe.d,blocks:yn.blocks,cars:_2}),Xe.weather=E2,vn.onThunder=c=>Xe.snd.thunder(c);{let c=eg({D:Ee,KIND:Qa,RANK:$h,ground:Ne,segsAt:yn.segsAt,tiles:Os,cellOf:Ja,roadM:sl,hs:Ue,inside:([h,f])=>h>be.x+30&&f>be.z+30&&h<be.x+Hn*sn-30&&f<be.z+gi*sn-30});l.lift=c.lift,t=c.lift,Uo.kerb=c.tris,el=ng({D:Ee,scene:We,world:l,Buf:Xn,C:tn,wallM:ii,hs:Ue,segsAt:yn.segsAt,KIND:Qa,RANK:$h,ground:Ne,hit:Zn,small:oi}),el.set(!1),eu=j0({scene:We,ground:Ne,lamps:[...Ee.lp.map(([h,f,u])=>[h/10+Math.sin(u/100)*1.7,Ne(h/10,f/10)+7.22,f/10+Math.cos(u/100)*1.7]),...e.lamps],small:oi})}tu=L0({D:Ee,scene:We,world:l,segsAt:yn.segsAt,hs:Ue,small:oi,actor:()=>Xe.actor})}i0({lift:t,D:Ee,Buf:Xn,C:tn,ground:Ne,chunks:ai,chunkOf:ru,cells:Os,cellOf:Ja,wallM:ii,U:pd,hs:Ue,parkedGeo:Nr(),parkedFar:Nr(!0),parkedMat:Co(!1)}),Pg(0),R2(),he("#dest").onclick=()=>{document.body.classList.add("open"),he("#q").focus()},he("#more").onclick=a=>a.currentTarget.setAttribute("aria-expanded",document.body.classList.toggle("more")),he("#p-x").onclick=()=>document.body.classList.remove("open"),he("#stats").textContent=`${Ag.toLocaleString("he")} מבנים, ${Ee.sr.length} רחובות ו־${Ji.length} מקומות`,he("#date").textContent=Ee.date.slice(0,10).split("-").reverse().join(".");let i=()=>{qh=!0,he("#esri").hidden=!0,he("[data-ground=sat]").textContent="צילום כללי",he("#nosat").hidden=!1},s=await Promise.race([bg,new Promise(a=>setTimeout(a,400,null))]);s===!1?(i(),ri="map"):s===null&&bg.then(a=>{a||(i(),ri==="sat"&&iu("map"))});let r=await L2;(r.mode==="sat"||r.mode==="map")&&(ri=r.mode),Qh(r.time||"day"),Br("nav","fly"),Br("ground",ri),al(),fn.target.set(-600,100,-100),we.position.set(3500,2600,1500),r.cam?(we.position.fromArray(r.cam),fn.target.fromArray(r.at),rn()):Fg(1),innerWidth>=760&&document.body.classList.add("open"),al(),Vh?.snapshot?.(()=>({cam:we.position.toArray(),at:ol().toArray(),time:Yn,mode:ri})),he("#load").remove(),requestAnimationFrame(Og);let o=[Nh(()=>{Ym();for(let a of[ii,sl,...ai.flatMap(l=>[l.mat,l.rmat])])a.needsUpdate=!0;rn(4)}).catch(a=>console.warn("materials",a)),Or.userData.load(Jf).then(()=>{jh(),rn()}).catch(a=>console.warn("car",a))];Promise.allSettled(o).then(c2).catch(a=>console.warn("trees",a)).then(()=>Nh.full?.()).then(()=>rn(4)).catch(a=>console.warn("full materials",a)),Br("weather","clear"),window.KSV={D:Ee,wx:vn,setWx:Sd,mirror:tl,get props(){return el},L:Ot,air:bd,cabins:rl,get drv(){return yn},get play(){return Xe},get people(){return tu},post:xs,put(a,l,c=Xe.actor.h){Xe.actor.place(a,l,c),Xe.cam.cut(Xe.actor),xs.cut()},get head(){return Xe.actor.h},get spd(){return Xe.actor.u},setFloors:wd,get cur(){return Bs},heightOf:Zh,camera:we,ctl:fn,renderer:an,chunks:ai,goTo:cl,setNav:hl,setTime:Qh,tick:Bg,stat:Uo,car:Or,keys:Go,places:Ji,pick:Ed,ground:Ne,hit:Zn,get jobs(){return il},get fails(){return wg}}})().catch(n=>{console.error(n),he("#load span").textContent="ההדמיה לא נטענה: "+n.message})});D2();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
